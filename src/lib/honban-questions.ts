import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import remarkGfm from "remark-gfm";
import html from "remark-html";
import type { ExamSlug } from "./study-progress";

// =============================================================================
// 本番レベル問題集(本番レベル編)。2026-11-30 追加。
//
// 今の練習問題(src/content/<資格>)は「基礎編」として残し、本試験の形式と難しさに
// 寄せた問題を、資格ごとに別の置き場所 src/content-honban/<資格>/*.md に持つ。
// 置き場所を分けるのは、基礎編の問題数・模試の出題・○×の一問一答・学習履歴に
// 混ざらないようにするため。全資格で同じ読み込みと画面(HonbanIndexPage /
// HonbanQuestionPage)を使い回す。
//
// 問題ファイルの形は基礎編と同じ(frontmatter + 解説の本文)。追加の項目:
//   basis:    根拠の法令・資料(条番号まで)。法改正チェックで確かめたもの
//   checked:  確かめた日(YYYY-MM-DD)
// どの問題も、法改正チェック(一次資料で現行の内容を確かめる)を通してから置く。
// =============================================================================

export type HonbanCert = {
  /** URL と置き場所の名前(例 "fukushi2") */
  id: string;
  exam: ExamSlug;
  name: string;
  /** 資格のテーマ用クラス(例 "theme-fukushi") */
  themeClass: string;
  /** 分野の並び順(基礎編と同じ分野名) */
  fields: string[];
  /** 選択肢の数。本試験が5択の資格は 5。省略時は 4 */
  choiceCount?: number;
};

export const HONBAN_CERTS: Record<string, HonbanCert> = {
  fukushi2: {
    id: "fukushi2",
    exam: "fukushi2",
    name: "福祉住環境コーディネーター2級",
    themeClass: "theme-fukushi",
    fields: [
      "高齢社会と住環境整備",
      "相談援助と連携",
      "障害とリハビリテーション",
      "疾患・障害別の特性",
      "住環境整備の基本技術",
      "場所別の住環境整備",
      "福祉用具",
      "介護保険と住宅改修",
      "関連法制度・施策",
    ],
  },
  isec: {
    id: "isec",
    exam: "isec",
    name: "情報・サイバーセキュリティ管理士",
    themeClass: "theme-pii",
    fields: ["情報セキュリティの基礎と管理", "情報セキュリティ関連法規", "脅威と脆弱性", "情報セキュリティ対策", "サイバー攻撃と防御", "インシデント対応とクラウド・IoT"],
  },
  fukushi3: {
    id: "fukushi3",
    exam: "fukushi3",
    name: "福祉住環境コーディネーター3級",
    themeClass: "theme-fukushi",
    fields: [
      "暮らしやすい生活環境",
      "健康と障害のとらえ方",
      "バリアフリーとユニバーサルデザイン",
      "住まいの整備の基本技術",
      "生活行為別の住まいの整備",
      "安心できる住生活とまちづくり",
    ],
  },
  bijihou: {
    id: "bijihou",
    exam: "bijihou",
    name: "ビジネス実務法務検定3級",
    themeClass: "theme-kashikin",
    fields: [
      "法体系・取引の基礎",
      "民法（債権・契約）",
      "民法（物権・担保・相続）",
      "商法・会社法",
      "関連法規",
    ],
  },
  eco: {
    id: "eco",
    exam: "eco",
    name: "eco検定",
    themeClass: "theme-eco",
    fields: [
      "持続可能な社会と環境問題の歴史",
      "地球の基礎知識と生態系",
      "いま地球で起きていること",
      "気候変動とエネルギー",
      "生物多様性と自然共生社会",
      "循環型社会と廃棄物・3R",
      "地域の環境問題と化学物質",
      "国際的な枠組みと条約",
      "環境政策の原則・法体系・アセスメント",
      "各主体の役割(企業の環境経営・行政・市民・金融)",
    ],
  },
  bijimane: {
    id: "bijimane",
    exam: "bijimane",
    name: "ビジネスマネジャー検定",
    themeClass: "theme-bijimane",
    fields: [
      "マネジャーの役割と心構え",
      "マネジャー自身のマネジメントとコミュニケーション",
      "部下のマネジメントとリーダーシップ",
      "人材育成と人事考課",
      "チームのマネジメントと企業組織論",
      "業務のマネジメントと問題解決",
      "経営計画・事業計画と戦略",
      "マーケティング・イノベーションと財務の基礎",
      "リスクマネジメントの考え方と職場のリスク",
      "業務・組織・事故災害のリスクマネジメント",
    ],
  },
  bijihou2: {
    id: "bijihou2",
    exam: "bijihou2",
    name: "ビジネス実務法務検定2級",
    themeClass: "theme-kashikin",
    fields: [
      "企業取引・契約の法務",
      "企業財産の管理と法務",
      "企業間取引の法規制",
      "債権の担保と回収",
      "株式会社の組織と運営",
      "消費者取引と広告・表示の法規制",
      "金融・証券業等に関する法規制",
      "情報の管理・活用とデジタル社会",
      "倒産処理と紛争の予防・解決",
      "企業と従業員・地域社会・国際法務",
    ],
  },
  pii: {
    id: "pii",
    exam: "pii",
    name: "個人情報保護士",
    themeClass: "theme-pii",
    fields: ["個人情報保護法", "マイナンバー法", "情報セキュリティ"],
  },
  gaia: {
    id: "gaia",
    exam: "gaia",
    name: "生成AIアドバイザー",
    themeClass: "theme-pii",
    fields: ["AIの基礎理解", "生成AIの基礎理解", "プロンプトエンジニアリング", "活用ケーススタディ", "リスクと限界・倫理・著作権・情報管理", "AIと人間の役割分担", "AI導入における企業課題", "最新動向・将来展望", "AI事業者ガイドライン・制度"],
  },
  aia: {
    id: "aia",
    exam: "aia",
    name: "AI活用アドバイザー",
    themeClass: "theme-pii",
    fields: ["AIの基礎知識・用語", "AIの技術", "生成AIの基礎知識", "AIプロジェクトの流れ", "企業・団体のAI導入事例", "人材・AIの導入動向", "AIの制度・政策動向"],
  },
  dxp: {
    id: "dxp",
    exam: "dxp",
    name: "DXパスポート",
    themeClass: "theme-pii",
    fields: ["DX総論", "DX企業とビジネスモデル", "業種別DXビジネスの現状", "AI", "ビッグデータ", "IoT", "クラウド", "情報セキュリティ"],
  },
  dxo: {
    id: "dxo",
    exam: "dxo",
    name: "DXオフィサー",
    themeClass: "theme-pii",
    fields: ["DX総論", "業種別DX・DX企業の現状", "DX人材・方法論・制度", "AI", "ビッグデータ・IoT", "クラウド・その他のIT技術", "デジタルマーケティング", "情報セキュリティ"],
  },
  had: {
    id: "had",
    exam: "had",
    name: "ハラスメントアドバイザー",
    themeClass: "theme-pii",
    fields: ["パワーハラスメントの理解", "セクハラ・マタハラなどの理解", "ハラスメントの法的責任", "懲戒処分と紛争の解決", "事業主の措置義務と方針の明確化", "事後の迅速かつ適切な対応", "予防と再発防止", "相談業務"],
  },
  ccm: {
    id: "ccm",
    exam: "ccm",
    name: "企業危機・コンプライアンス管理士",
    themeClass: "theme-pii",
    fields: ["企業の社会的責任とESG", "コーポレートガバナンスと内部統制", "リスクと危機", "危機管理体制の構築", "危機管理広報", "企業不祥事と法令違反", "情報漏えい・労務・製品事故", "自然災害と事業継続"],
  },
  mynumber: {
    id: "mynumber",
    exam: "mynumber",
    name: "マイナンバー実務検定3級",
    themeClass: "theme-pii",
    fields: ["番号法の概要", "個人番号カード・利用", "特定個人情報保護", "事業者の取扱い", "法人番号・罰則・実務"],
  },
  mynumber2: {
    id: "mynumber2",
    exam: "mynumber2",
    name: "マイナンバー実務検定2級",
    themeClass: "theme-pii",
    fields: ["番号法の総則と個人番号", "個人番号カードと本人確認", "特定個人情報の提供と収集・保管", "保護評価・個人情報保護法の特例・監督", "法人番号と罰則", "事業者編ガイドライン"],
  },
  jitsumu: {
    id: "jitsumu",
    exam: "jitsumu",
    name: "個人情報保護実務検定",
    themeClass: "theme-pii",
    fields: ["個人情報保護法の基礎", "取得・利用", "安全管理・第三者提供", "本人の権利・漏えい対応", "実務・関連法"],
  },
  chintai: {
    id: "chintai",
    exam: "chintai",
    name: "賃貸不動産経営管理士",
    themeClass: "theme-kashikin",
    fields: ["賃貸住宅管理業法と登録制度", "管理受託契約", "サブリースと特定賃貸借契約", "賃貸借契約と借地借家法", "契約の終了・更新と原状回復", "金銭の管理と会計", "入居者の募集と広告規制", "賃貸管理の意義と管理士の役割", "建物の維持保全と設備"],
  },
  kangyo: {
    id: "kangyo",
    exam: "kangyo",
    name: "管理業務主任者",
    themeClass: "theme-kashikin",
    fields: ["区分所有法（専有部分・共用部分・敷地・管理者）", "区分所有法（集会・規約・義務違反・復旧建替え）", "マンション管理適正化法", "民法と関連法令", "管理委託契約と標準管理委託契約書", "建築関連法規とその他"],
  },
  kashikin: {
    id: "kashikin",
    exam: "kashikin",
    name: "貸金業務取扱主任者",
    themeClass: "theme-kashikin",
    fields: ["貸金業法", "利息制限法・出資法", "民法・民事訴訟法", "資金需要者等の保護"],
  },
  chizai: {
    id: "chizai",
    exam: "chizai",
    name: "知的財産管理技能検定3級",
    themeClass: "theme-chizai",
    fields: ["特許法", "実用新案法・種苗法", "意匠法", "商標法", "著作権法", "不正競争防止法", "国際出願・国際登録", "関連法規"],
  },
  chizai2: {
    id: "chizai2",
    exam: "chizai2",
    name: "知的財産管理技能検定2級",
    themeClass: "theme-chizai",
    fields: ["特許法", "実用新案法・種苗法", "意匠法", "商標法", "著作権法", "不正競争防止法", "国際出願・国際登録", "関連法規"],
  },
  mynumber1: {
    id: "mynumber1",
    exam: "mynumber1",
    name: "マイナンバー実務検定1級",
    themeClass: "theme-pii",
    fields: ["行政機関等編ガイドライン", "金融業務ガイドライン"],
  },
  kyoin: {
    id: "kyoin",
    exam: "kyoin",
    name: "教員採用試験(教職教養)",
    themeClass: "theme-fukushi",
    fields: ["教育法規（憲法・教育基本法・学校教育法）", "教育法規（教職員の身分・服務）", "教育法規（学校保健・生徒指導・特別支援）"],
  },
  hoikushi: {
    id: "hoikushi",
    exam: "hoikushi",
    name: "保育士試験",
    themeClass: "theme-pii",
    fields: ["子ども家庭福祉", "社会的養護", "社会福祉", "保育原理", "教育原理"],
    choiceCount: 5,
  },
  xray: {
    id: "xray",
    exam: "xray",
    name: "エックス線作業主任者",
    themeClass: "theme-pii",
    fields: ["関係法令"],
    choiceCount: 5,
  },
  shakai: {
    id: "shakai",
    exam: "shakai",
    name: "社会福祉士国家試験",
    choiceCount: 5,
    themeClass: "theme-eco",
    fields: ["社会保障", "権利擁護を支える法制度", "地域福祉と包括的支援体制", "障害者福祉", "刑事司法と福祉"],
  },
  cac: {
    id: "cac",
    exam: "cac",
    name: "会社法法務士認定試験",
    choiceCount: 5,
    themeClass: "theme-pii",
    fields: ["総則・設立", "株式", "新株予約権・社債", "機関", "計算・事業譲渡・解散・清算", "持分会社・訴訟・登記・公告", "組織再編"],
  },
  ccc: {
    id: "ccc",
    exam: "ccc",
    name: "民法法務士認定試験",
    themeClass: "theme-pii",
    fields: ["総則", "物権", "債権総論", "債権各論", "親族・相続"],
  },
  llc: {
    id: "llc",
    exam: "llc",
    name: "労働法務士認定試験",
    choiceCount: 5,
    themeClass: "theme-pii",
    fields: ["労働法総論・労働契約", "労働基準法", "安全衛生・災害補償", "差別の禁止・両立支援・ハラスメント", "労使関係法", "雇用保障法", "紛争解決・賃金の確保・外国人"],
  },
  touhan: {
    id: "touhan",
    exam: "touhan",
    name: "登録販売者試験(薬事関係法規)",
    choiceCount: 5,
    themeClass: "theme-pii",
    fields: ["医薬品の定義と分類", "毒薬・劇薬と表示・記載事項", "薬局と店舗販売業", "配置販売業と卸売販売業", "販売時の情報提供と販売従事者", "登録販売者と販売従事登録", "陳列・掲示・特定販売", "広告規制と行政の監督"],
  },
  itpass: {
    id: "itpass",
    exam: "itpass",
    name: "ITパスポート試験(法務)",
    themeClass: "theme-pii",
    fields: ["知的財産権(著作権)", "知的財産権(産業財産権・不正競争)", "セキュリティ関連法規", "個人情報・情報流通関連法規", "労働・取引関連法規", "その他のビジネス関連法規"],
  },
  wlc: {
    id: "wlc",
    exam: "wlc",
    name: "ワークライフ・コーディネーター",
    themeClass: "theme-pii",
    fields: ["労働時間・休日・年次有給休暇", "労働契約の成立・変更・終了", "非正規雇用と同一労働同一賃金", "育児・介護との両立", "多様な人材の活躍", "健康確保と安全衛生"],
  },
  ibd: {
    id: "ibd",
    exam: "ibd",
    name: "インバウンド実務主任者",
    themeClass: "theme-pii",
    fields: ["旅行業法", "旅館業法と住宅宿泊事業法", "通訳案内士法と国際観光ホテル整備法", "観光政策の基本法", "免税販売・国際観光旅客税・IR", "出入国管理と外国人スタッフの雇用"],
  },
};

export interface HonbanQuestion {
  slug: string;
  questionNumber: number;
  title: string;
  field: string;
  /** 適切なもの / 適切でないもの / 組合せ / 個数 / 事例 / 計算 / 穴埋め */
  format: string;
  questionText: string;
  choices: string[];
  correctAnswer: number;
  basis: string;
  checked: string;
  content: string;
}

const dirOf = (certId: string) => path.join(process.cwd(), "src/content-honban", certId);

export function getHonbanSlugs(certId: string): string[] {
  const dir = dirOf(certId);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort();
}

export async function getHonbanQuestion(certId: string, slug: string): Promise<HonbanQuestion | null> {
  const filePath = path.join(dirOf(certId), `${slug}.md`);
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(filePath)) return null;
  const { data, content } = matter(fs.readFileSync(filePath, "utf-8"));
  const processed = await remark().use(remarkGfm).use(html, { sanitize: false }).process(content);
  return {
    slug,
    questionNumber: data.questionNumber || 0,
    title: data.title || "",
    field: data.field || "",
    format: data.format || "",
    questionText: data.questionText || "",
    choices: data.choices || [],
    correctAnswer: data.correctAnswer || 0,
    basis: data.basis || "",
    checked: data.checked ? String(data.checked instanceof Date ? data.checked.toISOString().slice(0, 10) : data.checked) : "",
    content: processed.toString(),
  };
}

const cache = new Map<string, HonbanQuestion[]>();
export async function getAllHonbanQuestions(certId: string): Promise<HonbanQuestion[]> {
  const hit = cache.get(certId);
  if (hit) return hit;
  const all = (await Promise.all(getHonbanSlugs(certId).map((s) => getHonbanQuestion(certId, s))))
    .filter((q): q is HonbanQuestion => q !== null)
    .sort((a, b) => a.questionNumber - b.questionNumber);
  cache.set(certId, all);
  return all;
}
