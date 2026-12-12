// 本番レベル問題集(src/content-honban/<資格>/*.md)の約束を確かめる。2026-11-30 追加。
// どの問題も 4択(本試験が5択の資格は5択)・根拠(basis)・確認日(checked)つきで、解説は選択肢の番号に頼らない。
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import matter from "gray-matter";
import { loadTs } from "./load-ts.mjs";

const { HONBAN_CERTS } = loadTs("src/lib/honban-questions.ts");
const FORMATS = new Set(["適切なもの", "適切でないもの", "組合せ", "個数", "事例", "計算", "穴埋め"]);

for (const cert of Object.values(HONBAN_CERTS)) {
  const dir = `src/content-honban/${cert.id}`;
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith(".md")).sort() : [];
  const qs = files.map((f) => ({ f, ...matter(fs.readFileSync(`${dir}/${f}`, "utf8")) }));

  test(`${cert.id}: 番号が連番で、ファイル名と合っている`, () => {
    qs.forEach((q, i) => {
      assert.equal(q.data.questionNumber, i + 1, q.f);
      assert.equal(q.f, `${cert.id}-h${String(i + 1).padStart(3, "0")}.md`);
    });
  });

  const nc = cert.choiceCount ?? 4;
  test(`${cert.id}: ${nc}択・分野・形式・根拠・確認日がそろっている`, () => {
    for (const q of qs) {
      const d = q.data;
      assert.equal(d.choices.length, nc, q.f);
      assert.equal(new Set(d.choices).size, nc, q.f);
      assert.ok(d.correctAnswer >= 1 && d.correctAnswer <= nc, q.f);
      assert.ok(cert.fields.includes(d.field), `${q.f}: ${d.field}`);
      assert.ok(FORMATS.has(d.format), `${q.f}: ${d.format}`);
      assert.ok(typeof d.basis === "string" && d.basis.length >= 8, `${q.f}: basis`);
      assert.match(String(d.checked instanceof Date ? d.checked.toISOString().slice(0, 10) : d.checked), /^\d{4}-\d{2}-\d{2}$/, q.f);
      assert.ok(d.questionText.length >= 20, q.f);
      assert.ok(q.content.trim().length >= 150, `${q.f}: 解説が短い`);
      assert.ok(!/未確認|要確認/.test(q.content + d.basis), `${q.f}: 未確認のものは出さない`);
    }
  });

  test(`${cert.id}: 正解の番号が偏らない`, () => {
    if (qs.length < 20) return;
    const pos = Array(nc).fill(0);
    for (const q of qs) pos[q.data.correctAnswer - 1]++;
    assert.ok(Math.max(...pos) <= qs.length * 0.35, `正解番号の分布 ${pos}`);
  });
}
