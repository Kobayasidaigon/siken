/**
 * 東商の資格 → 内容が近い協会(全日本情報学習振興協会)の試験。2026-12-09 追加。
 * 2026-12-12: 東商以外の資格(協会の試験どうし・国家試験など)にも広げた(下の R と to())。
 *
 * アクセスの大半は東商5資格(福祉住環境・ビジ法・eco・ビジマネ)に集まるが、東商の試験は
 * 申込が成果にならず、次の回も2027年6月以降。協会の試験は SMART(A8 4B1TI0系)の
 * 「試験申込10%・講座30%」が成果になり、1〜3月の回が申込受付中のことが多い。
 * そこで東商の利用者に、出題範囲が重なる協会の試験のドリル(サイト内)と申込を案内する。
 *
 * 組み合わせの根拠は各試験の公式の出題範囲(/mnt/project-files/exam-research/*.md)。
 * 理由の文は公式の課題名に書いてあることだけにする(合格率・難易度などの比較は書かない)。
 * 計画: /mnt/project-files/plans/smart-funnel-2026-12-09.md
 */
import type { ExamSlug } from "./study-progress";

export interface KyokaiNextTarget {
  slug: ExamSlug;
  name: string;
  path: string;
  /** なぜこの資格の人に合うか(1文)。 */
  reason: string;
}

const T = {
  ccc: { slug: "ccc", name: "民法法務士", path: "/ccc/" },
  cac: { slug: "cac", name: "会社法法務士", path: "/cac/" },
  llc: { slug: "llc", name: "労働法務士", path: "/llc/" },
  ccm: { slug: "ccm", name: "企業危機・コンプライアンス管理士", path: "/ccm/" },
  had: { slug: "had", name: "ハラスメントアドバイザー", path: "/had/" },
  pii: { slug: "pii", name: "個人情報保護士", path: "/pii/" },
  wlc: { slug: "wlc", name: "ワークライフ・コーディネーター", path: "/wlc/" },
  dxp: { slug: "dxp", name: "DXパスポート", path: "/dxp/" },
  // 2026-12-16: 行き先を3級(/mynumber/)から2級(/mynumber2/)に替えた。2027年3月の第49回は3級だけ中止で、
  // 3級のページには申込める回が無い(協会 /nns/)。2級は3級と同じ出題項目で、第49回も実施される。
  mynumber: { slug: "mynumber2", name: "マイナンバー実務検定2級", path: "/mynumber2/" },
  jitsumu: { slug: "jitsumu", name: "個人情報保護実務検定", path: "/jitsumu/" },
  isec: { slug: "isec", name: "情報・サイバーセキュリティ管理士", path: "/isec/" },
  dxa: { slug: "dxa", name: "DX推進アドバイザー", path: "/dxa/" },
  gaia: { slug: "gaia", name: "生成AIアドバイザー", path: "/gaia/" },
  aia: { slug: "aia", name: "AI活用アドバイザー", path: "/aia/" },
} as const;

/**
 * 2026-12-12 追加: 東商以外の資格(協会の試験どうし・国家試験など)から出すときの、行き先ごとの理由の文。
 * 行き先の試験の公式の課題名・出題項目に書いてあることだけを書く(/mnt/project-files/exam-research/*.md)。
 * 出し元の試験について断定しないので、どの資格から出しても同じ文が使える。
 */
const R = {
  pii: "個人情報保護法・マイナンバー法の理解と、個人情報保護の対策・情報セキュリティの2課題で学ぶ試験です。",
  mynumber: "マイナンバー法(番号法)を、総則・個人番号・個人番号カード・特定個人情報の提供の制限と、法の章立てに沿って学ぶ試験です。",
  jitsumu: "個人情報保護法の理解と、個人情報保護の対策・情報セキュリティの2課題で、実務に沿って学ぶ試験です。",
  isec: "情報セキュリティの基礎と管理から、従業員・委託先の管理や入退室管理などの対策までを学ぶ試験です。",
  dxp: "DXの現状と技術の基本を、2択と4択の60問で確かめる入門の試験です。",
  dxa: "DXの現状と技術に、DXの展開を加えた3課題を100問で学ぶ試験です。",
  gaia: "生成AIの仕組み、プロンプトの考え方、ハルシネーションや著作権などのリスクまでを学ぶ試験です。",
  aia: "AIの基礎知識と技術に加え、企業・団体のAI導入事例を多く問う試験です。",
  ccc: "民法を、総則・物権・債権から親族・相続まで通して学ぶ試験です。",
  cac: "株式会社のしくみ(設立・株式・機関など)を、会社法に絞って学ぶ試験です。",
  llc: "労働契約・労働時間・賃金・安全衛生など、働くルールを定める労働法を学ぶ試験です。",
  had: "パワハラ・セクハラなどの理解から、会社が講じる措置、予防と再発防止、相談対応までを学ぶ試験です。",
  ccm: "コンプライアンス・内部統制・リスク管理から、危機管理体制や危機管理広報までを学ぶ試験です。",
  wlc: "働き方を支える制度と、労働基準法・労働契約法などの働くルールを学ぶ試験です。",
} as const;

type RSlug = keyof typeof R;
const to = (...slugs: RSlug[]): KyokaiNextTarget[] =>
  slugs.map((k) => ({ ...(T as Record<string, { slug: ExamSlug; name: string; path: string }>)[k], reason: R[k] }));

export const KYOKAI_NEXT: Partial<Record<ExamSlug, KyokaiNextTarget[]>> = {
  bijihou: [
    { ...T.ccc, reason: "ビジ法の中心だった民法(契約・債権・相続など)を、条文に沿ってもう一段深く学ぶ試験です。" },
    { ...T.cac, reason: "ビジ法で触れた株式会社のしくみ(設立・株式・機関など)を、会社法に絞って学ぶ試験です。" },
    { ...T.ccm, reason: "コンプライアンス・内部統制・リスク管理を、企業の危機対応の実務まで広げて学ぶ試験です。" },
  ],
  bijihou2: [
    { ...T.cac, reason: "2級で学んだ会社法の論点を、会社法だけの60問で掘り下げる試験です。" },
    { ...T.ccc, reason: "債権・担保・相続など、2級で問われる民法を一段深く学ぶ試験です。" },
    { ...T.llc, reason: "2級の範囲にもある労働法を、労働契約・労働時間・ハラスメント対策まで学ぶ試験です。" },
  ],
  bijimane: [
    { ...T.had, reason: "ビジマネでも扱うハラスメントへの対応を、法的な責任と会社が講じる措置まで学ぶ試験です。" },
    { ...T.llc, reason: "労働時間・労働契約など、管理職が知っておく労務の法律を学ぶ試験です。" },
    { ...T.ccm, reason: "ビジマネの「リスクのマネジメント」を、危機管理体制や広報対応まで広げて学ぶ試験です。" },
  ],
  fukushi2: [
    { ...T.pii, reason: "福祉や介護の現場で扱う利用者の個人情報を、個人情報保護法に沿って学ぶ試験です。" },
    { ...T.wlc, reason: "介護と仕事の両立や介護休業など、働く人を支える制度を学ぶ試験です。" },
  ],
  fukushi3: [
    { ...T.pii, reason: "福祉や介護の現場で扱う利用者の個人情報を、個人情報保護法に沿って学ぶ試験です。" },
    { ...T.wlc, reason: "介護と仕事の両立や介護休業など、働く人を支える制度を学ぶ試験です。" },
  ],
  eco: [
    { ...T.ccm, reason: "eco検定でも学ぶ「企業の社会的責任(CSR)」が第1課題で、そこから危機管理まで学ぶ試験です。" },
    { ...T.dxp, reason: "DXの現状と技術の基本を、2択と4択の60問で確かめる入門の試験です。" },
  ],

  // 2026-12-12 追加: 東商以外の資格。協会の試験の申込(SMART 試験申込10%)を、締切前に案内する。
  // 協会の試験どうしは、出題範囲が重なるもの(個人情報・マイナンバー、DX・AI、法務・労務)を組む。
  pii: to("mynumber", "jitsumu", "isec"),
  // 3級のページから: 2027年3月は3級が中止なので、同じ出題項目の2級を先頭に出す(2026-12-16)
  mynumber: [
    { ...T.mynumber, reason: "3級と同じ出題項目を、実務での利活用と制限までより深く問う級です。2027年3月の回も実施されます。" },
    ...to("pii", "jitsumu"),
  ],
  mynumber2: to("pii", "jitsumu"),
  mynumber1: to("pii", "jitsumu"),
  jitsumu: to("pii", "mynumber", "isec"),
  isec: to("pii", "jitsumu"),
  isf: to("isec", "pii"),
  itpass: to("dxp", "isec", "gaia"),
  chizai: to("gaia", "cac"),
  chizai2: to("gaia", "cac"),
  chintai: to("ccc", "pii"),
  kangyo: to("ccc", "pii"),
  kashikin: to("ccc", "pii"),
  shakai: to("had", "wlc", "pii"),
  hoikushi: to("pii", "had"),
  kyoin: to("had", "pii"),
  dxp: to("dxa", "gaia"),
  dxa: to("aia", "gaia"),
  dxo: to("dxa", "aia"),
  gaia: to("aia", "dxa"),
  aia: to("gaia", "dxa"),
  had: to("ccm", "llc", "wlc"),
  llc: to("had", "ccc", "wlc"),
  ccm: to("had", "pii", "cac"),
  ccc: to("cac", "llc"),
  cac: to("ccc", "ccm"),
  wlc: to("llc", "had"),
};
