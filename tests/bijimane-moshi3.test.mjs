// ビジネスマネジャー検定 本番レベル模試(第3回)のデータの約束を確かめる。2026-12-02 追加。
import test from "node:test";
import assert from "node:assert/strict";
import { loadTs } from "./load-ts.mjs";

const { BIJIMANE_MOSHI_3: Q, BIJIMANE_MOSHI3_PASS_POINTS } = loadTs("src/lib/bijimane-moshi3.ts");
const { BIJIMANE_MOSHI_2 } = loadTs("src/lib/bijimane-moshi2.ts");
const FIELDS = new Set(BIJIMANE_MOSHI_2.map((q) => q.field));

test("40問・100点満点(前半3点・後半2点)で、id が重複せず、10分野から4問ずつ", () => {
  assert.equal(Q.length, 40);
  assert.equal(new Set(Q.map((q) => q.id)).size, 40);
  assert.equal(Q.reduce((s, q) => s + q.points, 0), 100);
  assert.equal(BIJIMANE_MOSHI3_PASS_POINTS, 70);
  Q.forEach((q, i) => assert.equal(q.points, i < 20 ? 3 : 2, q.id));
  const count = {};
  for (const q of Q) {
    assert.ok(FIELDS.has(q.field), `${q.id}: ${q.field}`);
    count[q.field] = (count[q.field] || 0) + 1;
  }
  assert.equal(Object.keys(count).length, 10);
  for (const [f, n] of Object.entries(count)) assert.equal(n, 4, f);
});

test("4択で、正解の番号が偏らず、解説は番号で語らない", () => {
  const pos = [0, 0, 0, 0];
  for (const q of Q) {
    assert.equal(q.choices.length, 4, q.id);
    assert.equal(new Set(q.choices).size, 4, q.id);
    assert.ok(q.correctAnswer >= 1 && q.correctAnswer <= 4, q.id);
    pos[q.correctAnswer - 1]++;
    assert.ok(!/選択肢[0-9１-４]|[1-4１-４]番目の選択肢|肢[1-4１-４]/.test(q.explain), q.id);
    assert.ok(q.explain.length >= 150, q.id);
    assert.ok(!/未確認|要確認/.test(q.questionText + q.explain), q.id);
  }
  for (const n of pos) assert.ok(n >= 8 && n <= 12, `正解の位置 ${pos}`);
});

const verdicts = (q) =>
  ["ア", "イ", "ウ", "エ"].map((k) => {
    const m = new RegExp(`${k}は(適切である|適切でない)`).exec(q.explain);
    assert.ok(m, `${q.id} ${k} の正誤が解説に無い`);
    return m[1] === "適切である";
  });

test("正誤の組合せと個数の問題は、正解が解説の正誤と合っている", () => {
  let ox = 0;
  let count = 0;
  for (const q of Q) {
    const c = q.choices[q.correctAnswer - 1];
    if (/^ア[○×] /.test(c)) {
      ox++;
      assert.equal(verdicts(q).map((v, i) => "アイウエ"[i] + (v ? "○" : "×")).join(" "), c, q.id);
    } else if (/^[1-4]つ$/.test(c)) {
      count++;
      assert.equal(`${verdicts(q).filter(Boolean).length}つ`, c, q.id);
    }
  }
  assert.equal(ox, 17);
  assert.equal(count, 7);
});
