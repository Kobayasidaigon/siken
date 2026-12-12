// 結果画面で使う本番レベル問題集の ID 一覧(src/lib/honban-ids.ts)が、
// 問題集の本体(src/lib/honban-questions.ts)と食い違っていないかを確かめる。2026-12-12 追加。
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { loadTs } from "./load-ts.mjs";

const { HONBAN_CERTS } = loadTs("src/lib/honban-questions.ts");
const { HONBAN_IDS, honbanPathOf } = loadTs("src/lib/honban-ids.ts");

test("HONBAN_IDS と HONBAN_CERTS の資格が同じ", () => {
  assert.deepEqual([...HONBAN_IDS].sort(), Object.keys(HONBAN_CERTS).sort());
});

test("どの ID にも /<資格>/honban/ のページがある", () => {
  for (const id of HONBAN_IDS) {
    assert.ok(fs.existsSync(`src/app/${id}/honban/page.tsx`), id);
    assert.equal(honbanPathOf(id), `/${id}/honban/`);
  }
  assert.equal(honbanPathOf("no-such-cert"), null);
});
