/**
 * SMART合格講座の受講料(税込)。「講座のみ」と「試験と同時申込」の2本立て。2026-10-06 追加。
 *
 * 協会の講座ページに「試験と同時申込する場合は3,300円(税込)の割引が適用されます。」とあり、
 * 同時申込の金額 = 講座のみ + 受験料(公開会場) − 3,300円 になっている(下の6資格すべてで合う)。
 * A8 の報酬は講座申込 30%・試験申込 10% で、2026年の最大の1件(注文30,800円)は
 * 個人情報保護士の同時申込と金額が一致する(未確定・金額からの推定)。
 * 資格トップの講座広告の下に、この割引と金額を出す(SmartSetNote)。
 *
 * 金額を変えたら、その資格の checked(無ければ SMART_SET_CHECKED)も変える(画面に「◯年◯月時点」と出る)。
 * 出典は各 source の協会ページ。
 * ※2026-10-06 は本環境から協会サイトへ到達できず、金額はユーザーが公式ページで確認した値。
 * ※2026-10-24: isf / dxp を追加。金額は 10/7 と 10/24 の2回の照合(Cowork)で一致した値。
 *   isf 17,600 + 受験料 8,800 − 3,300 = 23,100、dxp 17,600 + 9,350 − 3,300 = 23,650 で式とも合う。
 *   dxp の講座ページは smartinfo/ ではなく協会ドメインにある(affiliate-links.ts の dxp と同じ)。
 * ※受験料の改定で同時申込の金額も変わる見込み: dxp は 2027年5月の回から 9,350→12,100円、
 *   isec は 2027年6月の回から 11,000→14,300円、isf は同じく 8,800→12,100円。改定後の講座ページで金額を確かめて直す。
 */

export type SmartSetExam = "pii" | "jitsumu" | "mynumber" | "isec" | "isf" | "dxp";

interface Price {
  grade?: string; // 級で金額が違う資格だけ
  yen: number;
}

interface SmartSetPrice {
  courseOnly: Price[];
  withExam: Price[];
  source: string;
  /** この資格だけ確かめ直した時点(無ければ SMART_SET_CHECKED)。2026-12-16 追加 */
  checked?: string;
}

export const SMART_SET_DISCOUNT_YEN = 3300;
export const SMART_SET_CHECKED = "2026年10月";

export const SMART_SET_PRICE: Record<SmartSetExam, SmartSetPrice> = {
  // 2026-12-16: 受験料が 2027年3月の第86回から 14,300円になり、講座ページの同時申込も 34,100円
  //   (23,100 + 14,300 − 3,300)。講座ページと協会の /piip/ を開いて確認。
  pii: {
    courseOnly: [{ yen: 23100 }],
    withExam: [{ yen: 34100 }],
    source: "https://www.joho-gakushu.jp/smartinfo/k_piip/",
    checked: "2026年12月",
  },
  jitsumu: {
    courseOnly: [
      { grade: "1級", yen: 19800 },
      { grade: "2級", yen: 17600 },
    ],
    withExam: [
      { grade: "1級", yen: 27500 },
      { grade: "2級", yen: 23100 },
    ],
    source: "https://www.joho-gakushu.jp/smartinfo/k_pipl/",
  },
  // 2026-12-16: 受験料が 2027年3月の第49回から 1級14,300円・2級12,100円になり、同時申込は
  //   1級 28,600円・2級 26,400円(講座ページで確認、式とも合う)。第49回は3級が中止で、講座ページにも3級の金額は無い。
  mynumber: {
    courseOnly: [{ yen: 17600 }],
    withExam: [
      { grade: "1級", yen: 28600 },
      { grade: "2級", yen: 26400 },
    ],
    source: "https://www.joho-gakushu.jp/smartinfo/k_nns/",
    checked: "2026年12月",
  },
  isec: {
    courseOnly: [{ yen: 17600 }],
    withExam: [{ yen: 25300 }],
    source: "https://www.joho-gakushu.jp/smartinfo/k_isme/",
  },
  isf: {
    courseOnly: [{ yen: 17600 }],
    withExam: [{ yen: 23100 }],
    source: "https://www.joho-gakushu.jp/smartinfo/k_isf/",
  },
  dxp: {
    courseOnly: [{ yen: 17600 }],
    withExam: [{ yen: 23650 }],
    source: "https://www.joho-gakushu.or.jp/dx-kentei/dx-passport.php",
  },
};

export function yen(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/** 例: ["30,800円"] / ["1級27,500円", "2級23,100円"]。画面では「・」でつなぐ */
export function formatPrices(rows: Price[]): string[] {
  return rows.map((r) => `${r.grade ?? ""}${yen(r.yen)}円`);
}
