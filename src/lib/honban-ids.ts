// 本番レベル問題集(/<資格>/honban/)がある資格の一覧。2026-12-12 追加。
// honban-questions.ts は fs を読むのでブラウザ側の部品(模試・腕試しの結果画面)からは使えない。
// そこで ID だけをここに持つ。HONBAN_CERTS と食い違わないことは tests/honban-ids.test.mjs で確かめる。
export const HONBAN_IDS: readonly string[] = [
  "fukushi2",
  "isec",
  "fukushi3",
  "bijihou",
  "eco",
  "bijimane",
  "bijihou2",
  "pii",
  "gaia",
  "aia",
  "dxp",
  "dxo",
  "had",
  "ccm",
  "mynumber",
  "mynumber2",
  "jitsumu",
  "chintai",
  "kangyo",
  "kashikin",
  "chizai",
  "chizai2",
  "mynumber1",
  "kyoin",
  "hoikushi",
  "xray",
  "shakai",
  "cac",
  "ccc",
  "llc",
  "touhan",
  "itpass",
  "wlc",
  "ibd",
];

/** 本番レベル問題集があれば、その一覧ページのパス。無ければ null */
export function honbanPathOf(certId: string): string | null {
  return HONBAN_IDS.includes(certId) ? `/${certId}/honban/` : null;
}
