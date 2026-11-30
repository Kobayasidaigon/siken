// ビジ法3級 本番レベル模試(第3回)のデータの約束を確かめる。2026-11-30 追加。
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { loadTs } from "./load-ts.mjs";

const { BIJIHOU_MOSHI_3, BIJIHOU_MOSHI_3_OX } = loadTs("src/lib/bijihou-moshi3.ts");
const FIELDS = new Set(
  fs.readdirSync("src/content/bijihou").map((f) => (fs.readFileSync(`src/content/bijihou/${f}`, "utf8").match(/^field: "(.+)"$/m) || [])[1])
);

test("選択式20問・○×30問で、id が重複せず、分野名は練習問題と同じ", () => {
  assert.equal(BIJIHOU_MOSHI_3.length, 20);
  assert.equal(BIJIHOU_MOSHI_3_OX.length, 30);
  const all = [...BIJIHOU_MOSHI_3, ...BIJIHOU_MOSHI_3_OX];
  assert.equal(new Set(all.map((q) => q.id)).size, all.length);
  for (const q of all) assert.ok(FIELDS.has(q.field), `${q.id}: ${q.field}`);
});

test("4択で、正解の番号が偏らず、解説は番号で語らない。○と×は半々", () => {
  const pos = [0, 0, 0, 0];
  for (const q of BIJIHOU_MOSHI_3) {
    assert.equal(q.choices.length, 4, q.id);
    assert.equal(new Set(q.choices).size, 4, q.id);
    assert.ok(q.correctAnswer >= 1 && q.correctAnswer <= 4, q.id);
    pos[q.correctAnswer - 1]++;
    assert.ok(!/選択肢[0-9１-４]|[1-4１-４]番目の選択肢|肢[1-4１-４]/.test(q.explain), q.id);
    assert.ok(q.explain.length >= 80, q.id);
  }
  assert.deepEqual(pos, [5, 5, 5, 5]);
  assert.equal(BIJIHOU_MOSHI_3_OX.filter((o) => o.answer).length, 15);
  for (const o of BIJIHOU_MOSHI_3_OX) assert.ok(o.explain.startsWith(o.answer ? "正しい。" : "誤り。"), o.id);
});

test("形式の内訳: 適切でないもの4・個数3・記述の組合せ5・穴埋め3・設例5(最後)", () => {
  const t = BIJIHOU_MOSHI_3.map((q) => q.questionText);
  assert.equal(t.slice(0, 4).filter((x) => x.includes("最も適切でないもの")).length, 4);
  assert.equal(t.slice(4, 7).filter((x) => x.includes("適切なものはいくつあるか")).length, 3);
  assert.equal(t.slice(7, 12).filter((x) => x.includes("適切なものの組合せ")).length, 5);
  assert.equal(t.slice(12, 15).filter((x) => x.includes("（ア）〜（ウ）に入る語句の組合せ")).length, 3);
  assert.equal(t.slice(15).filter((x) => x.startsWith("【設例】")).length, 5);
});

const verdicts = (q) =>
  ["ア", "イ", "ウ", "エ"].filter((k) => {
    const m = new RegExp(`${k}は(正しい|誤り)`).exec(q.explain);
    assert.ok(m, `${q.id} ${k} の正誤が解説に無い`);
    return m[1] === "正しい";
  });

test("個数問題の正解が、解説の正誤の数と合っている", () => {
  for (const q of BIJIHOU_MOSHI_3.slice(4, 7)) {
    assert.equal(`${verdicts(q).length}つ`, q.choices[q.correctAnswer - 1], q.id);
  }
});

test("記述の組合せ問題の正解が、解説の正誤と合っている", () => {
  for (const q of BIJIHOU_MOSHI_3.slice(7, 12)) {
    assert.equal(verdicts(q).join("・"), q.choices[q.correctAnswer - 1], q.id);
  }
});

test("穴埋め問題の正解の語句が、解説に出てくる", () => {
  for (const q of BIJIHOU_MOSHI_3.slice(12, 15)) {
    for (const m of q.choices[q.correctAnswer - 1].matchAll(/[アイウ]：([^　]+)/g)) {
      assert.ok(q.explain.includes(m[1]), `${q.id} ${m[1]}`);
    }
  }
});
