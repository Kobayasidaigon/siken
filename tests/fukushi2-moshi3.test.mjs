// 福祉住環境2級 本番レベル模試(第3回)のデータの約束を確かめる。2026-11-30 追加。
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { loadTs } from "./load-ts.mjs";

const { FUKUSHI2_MOSHI_3, FUKUSHI2_MOSHI_3_OX } = loadTs("src/lib/fukushi2-moshi3.ts");
const FIELDS = new Set(
  fs.readdirSync("src/content/fukushi2").map((f) => (fs.readFileSync(`src/content/fukushi2/${f}`, "utf8").match(/^field: "(.+)"$/m) || [])[1])
);

test("択一28問・○×30問で、合計100点になる", () => {
  assert.equal(FUKUSHI2_MOSHI_3.length, 28);
  assert.equal(FUKUSHI2_MOSHI_3_OX.length, 30);
  const pts = FUKUSHI2_MOSHI_3.map((q) => q.points);
  assert.equal(pts.filter((p) => p === 2).length, 14);
  assert.equal(pts.filter((p) => p === 3).length, 14);
  assert.equal(pts.reduce((a, b) => a + b, 0) + FUKUSHI2_MOSHI_3_OX.length, 100);
});

test("id が重複せず、分野名は練習問題と同じ", () => {
  const ids = [...FUKUSHI2_MOSHI_3, ...FUKUSHI2_MOSHI_3_OX].map((q) => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const q of [...FUKUSHI2_MOSHI_3, ...FUKUSHI2_MOSHI_3_OX]) assert.ok(FIELDS.has(q.field), `${q.id}: ${q.field}`);
});

test("4択で、正解の番号が偏らず、解説は番号で語らない", () => {
  const pos = [0, 0, 0, 0];
  for (const q of FUKUSHI2_MOSHI_3) {
    assert.equal(q.choices.length, 4, q.id);
    assert.equal(new Set(q.choices).size, 4, q.id);
    assert.ok(q.correctAnswer >= 1 && q.correctAnswer <= 4, q.id);
    pos[q.correctAnswer - 1]++;
    assert.ok(!/選択肢[0-9１-４]|[1-4１-４]番目の選択肢|肢[1-4１-４]/.test(q.explain), q.id);
    assert.ok(q.explain.length >= 80, q.id);
  }
  assert.ok(Math.max(...pos) <= 9, `正解番号の分布 ${pos}`);
  const t = FUKUSHI2_MOSHI_3_OX.filter((o) => o.answer).length;
  assert.ok(t >= 12 && t <= 18, `○の数 ${t}`);
});

test("事例問題は最後の2問で、図面の画像ファイルがある", () => {
  for (const q of FUKUSHI2_MOSHI_3.slice(-2)) assert.ok(q.questionText.includes("【事例】"), q.id);
  const withImage = FUKUSHI2_MOSHI_3.filter((q) => q.image);
  assert.equal(withImage.length, 2);
  for (const q of withImage) {
    assert.ok(fs.existsSync(`public${q.image.src}`), q.image.src);
    assert.ok(q.image.alt.length > 20, q.id);
  }
});

test("組合せ問題の正解の○×が、解説の正誤と合っている", () => {
  for (const q of FUKUSHI2_MOSHI_3.filter((x) => /^ア：/.test(x.choices[0]))) {
    const marks = [...q.choices[q.correctAnswer - 1].matchAll(/[アイウエ]：([○×])/g)].map((m) => m[1]);
    ["ア", "イ", "ウ", "エ"].forEach((k, i) => {
      const said = new RegExp(`${k}(?:と[アイウエ])?は(正しい|誤り)`).exec(q.explain) || new RegExp(`[アイウエ]と${k}は(正しい|誤り)`).exec(q.explain);
      assert.ok(said, `${q.id} ${k} の正誤が解説に無い`);
      assert.equal(said[1] === "正しい" ? "○" : "×", marks[i], `${q.id} ${k}`);
    });
  }
});
