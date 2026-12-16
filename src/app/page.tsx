import SiteLink from "@/components/SiteLink";
import type { Metadata } from "next";
import StudyResumeCard from "@/components/StudyResumeCard";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import {
  nextExamDateLabel,
  KASHIKIN_EXAMS,
  PII_EXAMS,
  CHIZAI_EXAMS,
  MYNUMBER_EXAMS,
  MYNUMBER3_EXAMS,
  JITSUMU_EXAMS,
  BIJIHOU_EXAMS,
  FUKUSHI2_EXAMS,
  BIJIMANE_EXAMS,
  ECO_EXAMS,
  CHINTAI_EXAMS,
  KANGYO_EXAMS,
  TOUHAN_EXAMS,
  HOIKUSHI_EXAMS,
  GAIA_EXAMS,
  DXA_EXAMS,
  AIA_EXAMS,
  XRAY_EXAMS,
  CCC_EXAMS,
  LLC_EXAMS,
  CAC_EXAMS,
  IBD_EXAMS,
  DXO_EXAMS,
  WLC_EXAMS,
} from "@/lib/exam-dates";
import StudioLink from "@/components/StudioLink";
import { SISTER_SITES, sisterSite } from "@/lib/sister-sites";
import { getAllColumnSlugs, getLatestColumnDate } from "@/lib/columns";

// description の資格数・問題数は、下の exams の件数と count の合計(自動集計はしていない)。
// 資格や問題を増やしたら、ここと layout.tsx・about/page.tsx・public/llms.txt を一緒に直す。2026-11-14 時点=36資格6,952問
// コラムを足したときは public/llms.txt の「コラム記事(…時点で165本)」の本数と日付も直す(src/content/columns/*.md の数。2026-10-31 時点=165本)
export const metadata: Metadata = {
  title: { absolute: "シカクモン｜資格試験のオリジナル練習問題を無料で提供" },
  description: "シカクモンは資格試験のオリジナル練習問題を無料で提供するサイトです。貸金業務取扱主任者・賃貸不動産経営管理士・管理業務主任者・個人情報保護士・知的財産管理技能検定・ビジネス実務法務検定・ITパスポート・登録販売者・保育士・エックス線作業主任者など36資格、合計6,952問。全問に解説付き。",
  alternates: { canonical: "/" },
  // openGraphはトップレベルの浅いマージのため、部分指定するとlayout側の
  // siteName/locale/type/imagesが丸ごと消える(page-metadata.tsと同じ理由でフル指定)
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "シカクモン",
    url: "/",
    title: "シカクモン｜資格試験のオリジナル練習問題を無料で提供",
    description: "貸金業務取扱主任者・賃管士・管業・個人情報保護士・知財3級/2級・ビジ法3級/2級・ITパスポート・登録販売者・保育士・エックス線作業主任者など36資格、合計6,952問のオリジナル練習問題を無料公開。",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "シカクモン - 資格試験の練習問題" }],
  },
};

/** 「このサイトでできること」。/hajimete/ と同じ内容を短くしたもの(機能を足したら両方を直す) */
const SITE_FEATURES = [
  { title: "分野別の練習問題", text: "資格ごとに分野で分けた問題を1問ずつ解けます。答えを選ぶと、正誤と解説が出ます。" },
  { title: "腕試しテスト", text: "20問をまとめて解いて採点します。分野別の正答率で、苦手な分野が分かります。" },
  { title: "模擬試験", text: "全員が同じ問題を、制限時間つきで通して解きます。合否の目安と分野別の正答率が出ます。" },
  { title: "復習ドリル", text: "間違えた問題を中心に、20問ずつ続けて解き直せます。" },
  { title: "学習履歴", text: "正誤とブックマークを記録します。記録はお使いのブラウザにだけ保存されます。" },
  { title: "試験カレンダー", text: "日程が公表されている資格の試験日と申込締切を、月ごとにまとめています。締切の見落とし防止に。" },
];

export default function Home() {
  const exams = [
    {
      name: "貸金業務取扱主任者",
      slug: "kashikin",
      count: 504,
      fieldCount: 4,
      desc: "試験は、貸金業法などの法令、民法などの取引に関する法令と実務、資金需要者等の保護、財務・会計の4科目から出題。貸金業者の営業所に設置義務がある国家資格です。",
      date: nextExamDateLabel(KASHIKIN_EXAMS, { fallback: "公式サイトで最新日程を確認" }),
      themeVar: "var(--c-kashikin)",
      softVar: "var(--c-kashikin-soft)",
    },
    {
      name: "賃貸不動産経営管理士",
      slug: "chintai",
      count: 200,
      fieldCount: 10,
      desc: "2021年に国家資格化。賃貸住宅管理業法の登録制度とサブリース規制が主戦場で、借地借家法・建物設備・原状回復まで横断して問われます。",
      date: nextExamDateLabel(CHINTAI_EXAMS, { suffix: "（年1回）", fallback: "毎年11月（年1回）" }),
      themeVar: "var(--c-kashikin)",
      softVar: "var(--c-kashikin-soft)",
    },
    {
      name: "管理業務主任者",
      slug: "kangyo",
      count: 200,
      fieldCount: 10,
      desc: "マンション管理会社の必置資格。区分所有法・標準管理規約・管理委託契約・会計仕訳・建築設備を横断して問われます。2026年4月施行の改正区分所有法に対応。",
      date: nextExamDateLabel(KANGYO_EXAMS, { suffix: "（年1回）", fallback: "毎年12月（年1回）" }),
      themeVar: "var(--c-kashikin)",
      softVar: "var(--c-kashikin-soft)",
    },
    {
      name: "個人情報保護士",
      slug: "pii",
      count: 337,
      fieldCount: 3,
      desc: "個人情報保護法・マイナンバー法・情報セキュリティの3分野。企業のコンプライアンス実務者向けの認定資格。",
      date: nextExamDateLabel(PII_EXAMS, { fallback: "年4回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "知的財産管理技能検定3級",
      slug: "chizai",
      count: 232,
      fieldCount: 9,
      desc: "知的財産の保護・活用と、特許法・著作権法・商標法などの関係法規を問う国家試験。知財の実務で最初に目指す級です。",
      date: nextExamDateLabel(CHIZAI_EXAMS, { fallback: "原則として年3回" }),
      themeVar: "var(--c-chizai)",
      softVar: "var(--c-chizai-soft)",
    },
    {
      name: "知的財産管理技能検定2級",
      slug: "chizai2",
      count: 231,
      fieldCount: 9,
      desc: "3級の保護・活用・関係法規に加えて、戦略・管理なども出題範囲に入る国家試験。合格基準は学科・実技とも満点の80%以上です。",
      date: nextExamDateLabel(CHIZAI_EXAMS, { fallback: "原則として年3回" }),
      themeVar: "var(--c-chizai)",
      softVar: "var(--c-chizai-soft)",
    },
    {
      name: "マイナンバー実務検定3級",
      slug: "mynumber",
      count: 200,
      fieldCount: 5,
      desc: "番号法・個人番号カード・特定個人情報保護を扱う民間資格。実務でマイナンバーを取り扱う方の基礎知識として。",
      date: nextExamDateLabel(MYNUMBER3_EXAMS, { fallback: "2027年3月の回は3級中止" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "マイナンバー実務検定2級",
      slug: "mynumber2",
      count: 150,
      fieldCount: 6,
      desc: "3級と同じ出題項目を、実務での利用と制限まで深く問う級。番号法の条文と事業者編ガイドラインに沿って、提供の制限・本人確認・委託・罰則まで問われます。",
      date: nextExamDateLabel(MYNUMBER_EXAMS, { fallback: "年複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "マイナンバー実務検定1級",
      slug: "mynumber1",
      count: 53,
      fieldCount: 2,
      desc: "2級の範囲に、行政機関等編と金融業務のガイドラインが加わる最上位の級。1級だけの範囲の問題と、2級と共通の範囲をあわせた80問の模擬試験があります。",
      date: nextExamDateLabel(MYNUMBER_EXAMS, { fallback: "年複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "個人情報保護実務検定",
      slug: "jitsumu",
      count: 200,
      fieldCount: 5,
      desc: "個人情報保護法の実務的運用を問う民間資格。コンプライアンス担当者・人事総務向け。改正法対応の実務知識を習得できます。",
      date: nextExamDateLabel(JITSUMU_EXAMS, { fallback: "年複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "ビジネス実務法務検定3級",
      slug: "bijihou",
      count: 200,
      fieldCount: 5,
      desc: "民法・商法・会社法・関連法規（独禁法・消費者法・知財）を扱う検定試験。ビジネス現場の法的リスクを把握するための公的資格。",
      date: nextExamDateLabel(BIJIHOU_EXAMS, { period: true, fallback: "年2回（6〜7月、10〜11月）" }),
      themeVar: "var(--c-kashikin)",
      softVar: "var(--c-kashikin-soft)",
    },
    {
      name: "ビジネス実務法務検定2級",
      slug: "bijihou2",
      count: 200,
      fieldCount: 10,
      desc: "3級の上位級。契約・債権回収・会社法・労働法・国際法務まで、企業法務の実務で必要な要件と効果を問われます。",
      date: nextExamDateLabel(BIJIHOU_EXAMS, { period: true, fallback: "年2回（6〜7月、10〜11月）" }),
      themeVar: "var(--c-kashikin)",
      softVar: "var(--c-kashikin-soft)",
    },
    {
      name: "ITパスポート試験",
      slug: "itpass",
      count: 200,
      fieldCount: 10,
      desc: "IT系の入門にあたる国家試験。経営戦略・法務からセキュリティ・ネットワークまで幅広く問われます。CBT方式で通年実施され、公開される過去問は年100問だけです。",
      date: "CBT方式で通年実施",
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "情報・サイバーセキュリティ管理士",
      slug: "isec",
      count: 200,
      fieldCount: 8,
      desc: "全日本情報学習振興協会の認定試験。情報セキュリティの管理体制と関連法規、脅威と対策、サイバー攻撃とインシデント対応までを、課題Ⅰ〜Ⅲの3課題・180問で問われます。",
      date: "2027年は2月・6月・10月",
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "情報・サイバーセキュリティ初級",
      slug: "isf",
      count: 160,
      fieldCount: 8,
      desc: "全日本情報学習振興協会の認定試験で、管理士の下にあたる入門編。書類やパソコン、メール、スマートフォンの扱い方から外部からの攻撃、コンピュータの基礎までを4課題で問われます。",
      date: "2027年は2月・6月・10月",
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "DXパスポート試験",
      slug: "dxp",
      count: 160,
      fieldCount: 8,
      desc: "全日本情報学習振興協会の試験。DXの考え方と業種別の動き、それを支えるAI・ビッグデータ・IoT・クラウド・情報セキュリティの基礎を、2択と4択で問われます。",
      date: "年4回実施",
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "ハラスメントアドバイザー",
      slug: "had",
      count: 160,
      fieldCount: 8,
      desc: "日本ハラスメントカウンセラー協会の認定試験。パワハラ・セクハラ・カスハラの見分け方から、法的責任と懲戒、事業主が講ずべき措置、相談窓口の対応までを5課題で問われます。",
      date: "年4回実施",
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "企業危機・コンプライアンス管理士",
      slug: "ccm",
      count: 160,
      fieldCount: 8,
      desc: "全日本情報学習振興協会の認定試験。企業の社会的責任と内部統制、リスクと危機、内部通報と危機管理体制、記者会見とSNS炎上、企業不祥事、自然災害とBCPまでを6課題で問われます。",
      date: "次回は2027年1月31日",
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "登録販売者",
      slug: "touhan",
      count: 240,
      fieldCount: 5,
      desc: "薬局やドラッグストアで一般用医薬品（第二類・第三類）を販売できる資格。試験は都道府県ごとに実施され、全国共通の「試験問題作成に関する手引き」に沿ったオリジナル練習問題集です。",
      date: nextExamDateLabel(TOUHAN_EXAMS, { fallback: "年に複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "保育士試験（筆記）",
      slug: "hoikushi",
      count: 210,
      fieldCount: 9,
      desc: "保育所や児童福祉施設で子どもの保育と保護者支援を行う国家資格「保育士」の筆記試験。9科目に沿ったオリジナル練習問題集です。",
      date: nextExamDateLabel(HOIKUSHI_EXAMS, { fallback: "年に複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "生成AIアドバイザー",
      slug: "gaia",
      count: 172,
      fieldCount: 9,
      desc: "生成AIの仕組みとプロンプト、活用ケース、リスク・著作権・情報管理、企業の導入課題までを問う全日本情報学習振興協会の認定試験。8課題に沿った172問のオリジナル練習問題集です（1級・2級共通の範囲）。",
      date: nextExamDateLabel(GAIA_EXAMS, { fallback: "年に複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "DX推進アドバイザー",
      slug: "dxa",
      count: 136,
      fieldCount: 3,
      desc: "DXの現状から技術、人材・制度までを問う全日本情報学習振興協会の認定試験。本試験の3課題に沿った136問のオリジナル練習問題集です（2択と4択を本試験と同じ比率で出題）。",
      date: nextExamDateLabel(DXA_EXAMS, { fallback: "年に複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "AI活用アドバイザー",
      slug: "aia",
      count: 144,
      fieldCount: 7,
      desc: "AIの基礎から生成AI、企業の導入事例、人材・制度の動向までを問う全日本情報学習振興協会の認定試験。本試験の7課題に沿ったオリジナル練習問題集です。",
      date: nextExamDateLabel(AIA_EXAMS, { fallback: "年に複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "民法法務士",
      slug: "ccc",
      count: 160,
      fieldCount: 8,
      desc: "民法総則・物権・債権総論・債権各論・親族・相続まで、民法の全体を問う全日本情報学習振興協会の認定試験。2020年の債権法改正以降の現行法に沿ったオリジナル練習問題集です。",
      date: nextExamDateLabel(CCC_EXAMS, { fallback: "年3回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "労働法務士",
      slug: "llc",
      count: 160,
      fieldCount: 8,
      desc: "労働契約・労働時間と賃金・安全衛生から、労働組合法、雇用保障、労働紛争の解決まで。全日本情報学習振興協会の認定試験に沿ったオリジナル練習問題集です。",
      date: nextExamDateLabel(LLC_EXAMS, { fallback: "年4回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "会社法法務士",
      slug: "cac",
      count: 160,
      fieldCount: 8,
      desc: "会社の設立・株式・株主総会と役員・計算から組織再編・持分会社まで、会社法の条文構成に沿って問う全日本情報学習振興協会の認定試験のオリジナル練習問題集です。",
      date: nextExamDateLabel(CAC_EXAMS, { fallback: "年2回程度実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "インバウンド実務主任者",
      slug: "ibd",
      count: 160,
      fieldCount: 8,
      desc: "観光とインバウンドの基礎から、訪日外国人の理解と対応、集客、まちづくりまで。全13課題に沿ったオリジナル練習問題集です。",
      date: nextExamDateLabel(IBD_EXAMS, { fallback: "年4回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "DXオフィサー",
      slug: "dxo",
      count: 160,
      fieldCount: 8,
      desc: "DXの現状と業種別の事例、AI・ビッグデータ・IoT・クラウドなどの技術、DX人材と制度まで。DX推進アドバイザーの上位にあたる認定試験のオリジナル練習問題集です。",
      date: nextExamDateLabel(DXO_EXAMS, { fallback: "年3回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "ワークライフ・コーディネーター",
      slug: "wlc",
      count: 160,
      fieldCount: 8,
      desc: "ワークライフバランスの考え方から、治療・子育て・介護と仕事の両立、働き方に関する労働法、社会保障と税まで。全日本情報学習振興協会の認定試験のオリジナル練習問題集です。",
      date: nextExamDateLabel(WLC_EXAMS, { fallback: "年3回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "エックス線作業主任者",
      slug: "xray",
      count: 160,
      fieldCount: 4,
      desc: "エックス線装置を使う作業の管理者に必要な国家資格（労働安全衛生法に基づく免許）。本試験の4科目に沿ったオリジナル練習問題集です。",
      date: nextExamDateLabel(XRAY_EXAMS, { fallback: "年に複数回実施" }),
      themeVar: "var(--c-pii)",
      softVar: "var(--c-pii-soft)",
    },
    {
      name: "教員採用試験（教職教養）",
      slug: "kyoin",
      count: 200,
      fieldCount: 8,
      desc: "各教育委員会が実施する採用選考。教育法規・教育原理・教育心理・教育史・教育時事から出題されます。問題は自治体ごとに違うため、全国共通の論点だけに絞った問題集です。",
      date: "一次は夏に実施する自治体が多い",
      themeVar: "var(--c-fukushi)",
      softVar: "var(--c-fukushi-soft)",
    },
    {
      name: "社会福祉士（共通科目）",
      slug: "shakai",
      count: 200,
      fieldCount: 8,
      desc: "福祉系の代表的な国家資格。全19科目129問と範囲が広く、6科目群すべてで得点する必要があります。精神保健福祉士と共通の12科目に絞った問題集です。",
      date: "年1回（2月）",
      themeVar: "var(--c-eco)",
      softVar: "var(--c-eco-soft)",
    },
    {
      name: "福祉住環境コーディネーター2級",
      slug: "fukushi2",
      count: 230,
      fieldCount: 9,
      desc: "高齢者・障害者の暮らしを住まいから支える検定。疾患の特性・住宅改修の技術・介護保険まで、医療×福祉×建築を横断して問われます。",
      date: nextExamDateLabel(FUKUSHI2_EXAMS, { period: true, fallback: "年2回（6〜7月、11〜12月）" }),
      themeVar: "var(--c-fukushi)",
      softVar: "var(--c-fukushi-soft)",
    },
    {
      name: "福祉住環境コーディネーター3級",
      slug: "fukushi3",
      count: 120,
      fieldCount: 6,
      desc: "高齢者や障害のある人が暮らしやすい住まいを考える検定の入門の級。少子高齢社会と介護保険、福祉用具、手すりや段差の整備、まちづくりまで、公式テキストの章に沿って問われます。",
      date: nextExamDateLabel(FUKUSHI2_EXAMS, { period: true, fallback: "年2回（7月、11〜12月）" }),
      themeVar: "var(--c-fukushi)",
      softVar: "var(--c-fukushi-soft)",
    },
    {
      name: "ビジネスマネジャー検定",
      slug: "bijimane",
      count: 200,
      fieldCount: 10,
      desc: "管理職の土台づくりを問う検定。部下の動機づけ・人事考課・事業計画・ハラスメント対応まで、マネジャーの実務判断を横断して問われます。",
      date: nextExamDateLabel(BIJIMANE_EXAMS, { period: true, fallback: "年2回（6〜7月、10〜11月）" }),
      themeVar: "var(--c-bijimane)",
      softVar: "var(--c-bijimane-soft)",
    },
    {
      name: "eco検定（環境社会検定試験）",
      slug: "eco",
      count: 236,
      fieldCount: 10,
      desc: "環境の知識を広く体系的に問う検定。公害の歴史・気候変動・生物多様性・リサイクル・環境法まで、範囲の広さそのものが難所になります。",
      date: nextExamDateLabel(ECO_EXAMS, { period: true, fallback: "年2回（6〜7月、11〜12月）" }),
      themeVar: "var(--c-eco)",
      softVar: "var(--c-eco-soft)",
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://shikakumon.com/#organization",
        name: "シカクモン",
        url: "https://shikakumon.com",
      },
      {
        "@type": "WebSite",
        "@id": "https://shikakumon.com/#website",
        url: "https://shikakumon.com",
        name: "シカクモン",
        description: "資格試験のオリジナル練習問題を無料で提供するサイト。",
        publisher: { "@id": "https://shikakumon.com/#organization" },
        inLanguage: "ja",
      },
    ],
  };

  // 姉妹サイト。フッターのリンクだけでは本文からの導線が無く、検索からも見つかりにくいため
  // トップの本文中で各サイトの中身を1行ずつ紹介する。紹介文と数は lib/sister-sites.ts にまとめた(フッターと共有)。
  const eisei = sisterSite("eisei");
  const setsubi = sisterSite("setsubi");

  // 資格を実施団体・領域ごとにまとめて並べる。
  // 資格を平坦に並べると雑多に見えるが、実際は実施団体で4つの塊になっており、
  // 同じ団体の検定は受験者層と併願パターンが重なる。その関係を見せるための区分。
  const groups = [
    {
      key: "houmu",
      title: "法務・知的財産",
      lead: "契約や権利関係を扱う資格です。条文の要件と例外を確かめながら解くと、知識を整理しやすくなります。貸金業・賃貸管理・マンション管理は受験者層が重なります。",
      slugs: ["kashikin", "chintai", "kangyo", "chizai", "chizai2", "ccc", "cac"],
    },
    {
      key: "joho",
      title: "情報とセキュリティ",
      lead: "個人情報とマイナンバーの取扱いを問う検定群。いずれも全日本情報学習振興協会が実施しており、出題範囲が重なります。",
      slugs: ["pii", "jitsumu", "mynumber", "mynumber2", "mynumber1"],
    },
    {
      key: "jinji",
      title: "人事・総務・コンプライアンス",
      lead: (
        <>
          ハラスメント対策や企業の危機管理など、人事・総務・法務の実務に直結する試験。上の個人情報の検定と同じく、全日本情報学習振興協会のサイトで申し込みます。常時50人以上の事業場で選任が必要な衛生管理者は、姉妹サイトの
          <a href={eisei.href} className="underline hover:no-underline">{eisei.name}</a>
          で扱っています。
        </>
      ),
      slugs: ["had", "ccm", "llc", "wlc"],
    },
    {
      key: "kokka",
      title: "国家資格・公的資格",
      // エックス線作業主任者と同じく安全衛生技術試験協会が実施する労働安全衛生法の免許試験(衛生管理者・二級ボイラー技士)は姉妹サイトにある。
      // 実施団体は eisei-shikaku・setsubi-shikaku の certs.ts の authority と、協会の「【公表試験問題】労働安全衛生法に基づく免許試験」
      // (https://www.exam.or.jp/lckohyo/。2026-10-31 確認・公式ドメインの検索抜粋で照合)で確かめた。
      lead: (
        <>
          労働安全衛生・薬事・児童福祉の法令を土台にした、免許・登録・国家資格の筆記試験です。科目ごとの合格基準があるため、分野別の演習から進められます。エックス線作業主任者と同じ労働安全衛生法の免許試験のうち、衛生管理者は
          <a href={eisei.href} className="underline hover:no-underline">{eisei.name}</a>
          、二級ボイラー技士は
          <a href={`${setsubi.href}boiler2/`} className="underline hover:no-underline">{setsubi.name}</a>
          （いずれも姉妹サイト）にあります。
        </>
      ),
      slugs: ["xray", "hoikushi", "touhan"].filter(Boolean),
    },
    {
      key: "ai-dx",
      title: "AI・DXの認定試験",
      lead: "DX推進アドバイザー・AI活用アドバイザー・生成AIアドバイザーは、いずれも全日本情報学習振興協会の認定試験で、AIとDXの用語・事例・制度を2択と4択で問われます。",
      slugs: ["dxa", "aia", "gaia", "dxo"],
    },
    {
      key: "kankou",
      title: "観光・インバウンド",
      lead: "訪日外国人の動向と受入れ、集客、まちづくりまでを問う全日本情報学習振興協会の認定試験です。",
      slugs: ["ibd"],
    },
    {
      key: "tokyo-cci",
      title: "東京商工会議所の検定",
      lead: "同じ団体が実施する検定で、試験期間が共通のため併願する人が多い組み合わせです。",
      slugs: ["bijihou", "bijihou2", "bijimane", "eco", "fukushi2", "fukushi3"],
    },
    {
      key: "it",
      title: "IT",
      lead: "経営戦略・法務からセキュリティまで横断する試験。上の法務・情報系と出題範囲が重なります。",
      slugs: ["itpass", "isec", "isf", "dxp"],
    },
    {
      key: "kyoin",
      title: "教育",
      lead: "自治体ごとに実施される採用選考。問題が自治体で違うため、全国共通の論点だけを扱っています。",
      slugs: ["kyoin"],
    },
    {
      key: "fukushi",
      title: "福祉",
      lead: "住まいの視点から入る検定と、相談援助の国家資格。介護保険・障害者福祉・バリアフリーの論点が重なります。",
      slugs: ["fukushi3", "fukushi2", "shakai"],
    },
  ];
  const bySlug = Object.fromEntries(exams.map((e) => [e.slug, e]));

  const totalCount = exams.reduce((sum, e) => sum + e.count, 0);
  const totalFieldCount = exams.reduce((sum, e) => sum + e.fieldCount, 0);
  const examCount = exams.length;
  // 「記事の最終更新」は、コラムの更新日・公開日でいちばん新しいもの(実際に中身を直した日)。2026-11-10 に変更。
  // 以前は new Date() の月を「最終更新」と出していて、1時間ごとの作り直しのたびに今月になっていた。
  const latestColumnDate = getLatestColumnDate();
  const updateDate = latestColumnDate
    ? new Date(`${latestColumnDate}T00:00:00+09:00`).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo", year: "numeric", month: "long", day: "numeric" })
    : "";
  const columnCount = getAllColumnSlugs().length;

  return (
    <div className="pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="-mx-4 px-4 py-12 sm:py-16 bg-[color:var(--c-bg-alt)] border-y border-[color:var(--c-border)] mb-12">
        <div className="max-w-2xl">
          <h1 className="text-2xl sm:text-4xl font-bold text-[color:var(--c-ink)] mb-4 font-serif leading-tight">
            資格試験の練習問題を、<br />ひとつずつ。
          </h1>
          <p className="text-[color:var(--c-text-sub)] text-sm sm:text-base leading-relaxed max-w-lg">
            市販の問題集が少ない資格を中心に、オリジナルの練習問題を無料で公開しています。
            どの問題にも、正解の理由と、ほかの選択肢が違う理由を説明した解説をつけています。
          </p>
          <p className="text-[color:var(--c-text-sub)] text-xs mt-5 italic">
            熊太郎と申します。貸金業務取扱主任者の受験勉強で、市販の問題集が見つからずに困ったのがきっかけで作りはじめました。
          </p>
        </div>
      </section>

      {/* 前回の続き(学習履歴がある再訪者にだけ出る) */}
      <StudyResumeCard />

      {/* 前回チェックした講座(講座リンクを踏んだことのある再訪者にだけ出る。Safari の ITP で
          A8 のクッキーが7日で消えるため、戻ってきた人に踏み直してもらう再クリック導線) */}
      <RecentCourseReminder placement="return_home" className="mb-12" />

      {/* Stats Bar */}
      <section className="mb-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-[color:var(--c-ink)] font-serif">{totalCount}</p>
            <p className="text-xs text-[color:var(--c-text-sub)] mt-1">問題数</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[color:var(--c-ink)] font-serif">{totalFieldCount}</p>
            <p className="text-xs text-[color:var(--c-text-sub)] mt-1">分野</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[color:var(--c-ink)] font-serif">{examCount}</p>
            <p className="text-xs text-[color:var(--c-text-sub)] mt-1">対応資格</p>
          </div>
          {updateDate ? (
            <div>
              <p className="text-sm font-bold text-[color:var(--c-ink)] font-serif pt-1.5">{updateDate}</p>
              <p className="text-xs text-[color:var(--c-text-sub)] mt-1">記事の最終更新</p>
            </div>
          ) : (
            <div>
              <p className="text-2xl font-bold text-[color:var(--c-ink)] font-serif">{columnCount}</p>
              <p className="text-xs text-[color:var(--c-text-sub)] mt-1">コラム</p>
            </div>
          )}
        </div>
      </section>

      {/* このサイトでできること(2026-11-10 追加)。問題を解く以外の機能(採点・模試・復習・履歴・日程)が
          トップから見えず、初めての人にも審査にも「リンク集」に見えていたため。詳しい使い方は /hajimete/ */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-2 font-serif">このサイトでできること</h2>
        <p className="text-sm text-[color:var(--c-text-sub)] leading-relaxed mb-5">
          登録はいりません。次の使い方ができます。
        </p>
        <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
          {SITE_FEATURES.map((f) => (
            <div key={f.title} className="border-l-2 border-[color:var(--c-border)] pl-3">
              <dt className="font-bold text-[color:var(--c-ink)]">{f.title}</dt>
              <dd className="text-[color:var(--c-text-sub)] leading-relaxed mt-0.5">{f.text}</dd>
            </div>
          ))}
        </dl>
        <p className="text-sm mt-5">
          <SiteLink href="/hajimete/" className="text-[color:var(--c-ink)] underline hover:no-underline">
            はじめての方へ（使う順番と、問題の作り方）→
          </SiteLink>
        </p>
      </section>

      {/* Exams */}
      <section id="exams" className="mb-12 scroll-mt-20">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-2 font-serif">いま解ける試験</h2>
        <p className="text-sm text-[color:var(--c-text-sub)] mb-5">
          申込締切を見落とさないように、試験日と申込締切を
          <SiteLink href="/calendar/" className="text-[color:var(--c-ink)] underline hover:no-underline mx-1">試験カレンダー</SiteLink>
          にまとめています。
        </p>
        {groups.map((group) => (
        <div key={group.key} className="mb-9 last:mb-0">
          <h3 className="text-sm font-bold text-[color:var(--c-ink)] mb-1">{group.title}</h3>
          <p className="text-xs text-[color:var(--c-text-sub)] leading-relaxed mb-4">{group.lead}</p>
          <div className="space-y-4">
          {group.slugs.map((slug) => bySlug[slug]).filter(Boolean).map((exam) => (
            <SiteLink
              key={exam.slug}
              href={`/${exam.slug}/`}
              className="card p-5 no-underline group block"
              style={{ borderLeft: `4px solid ${exam.themeVar}` }}
            >
              <div className="flex items-start justify-between mb-2 gap-3">
                <p className="text-base font-bold text-[color:var(--c-ink)] font-serif">{exam.name}</p>
                <span
                  className="text-xs px-2.5 py-1 rounded font-bold shrink-0"
                  style={{ background: exam.softVar, color: exam.themeVar }}
                >
                  {exam.count}問
                </span>
              </div>
              <p className="text-sm text-[color:var(--c-text-sub)] leading-relaxed">{exam.desc}</p>
              <p className="text-xs text-[color:var(--c-text-sub)] mt-3">次回試験：{exam.date}</p>
            </SiteLink>
          ))}
          </div>
        </div>
        ))}
      </section>

      {/* Studio 案内 */}
      <section className="mb-12">
        <StudioLink
          href="https://studio.shikakumon.com/?utm_source=shikakumon&utm_medium=referral&utm_content=home_card"
          placement="home_card"
          className="card p-6 no-underline block group"
          style={{ borderLeft: "4px solid var(--c-chizai)" }}
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <p className="text-xs font-bold mb-1" style={{ color: "var(--c-chizai)" }}>関連サービス</p>
              <h2 className="text-lg font-bold text-[color:var(--c-ink)] font-serif">
                シカクモン Studio
              </h2>
            </div>
            <span
              className="text-[10px] px-2 py-1 rounded font-bold shrink-0"
              style={{ background: "var(--c-chizai-soft)", color: "var(--c-chizai-ink)" }}
            >
              AI 学習補助
            </span>
          </div>
          <p className="text-sm text-[color:var(--c-text-sub)] leading-relaxed mb-3">
            シカクモンに無い資格や、自分のテキスト・ノートからも問題を作りたい人向けに、
            AI が出題と解説を生成する学習ツールを別サイトで運営しています。
            忘却曲線に沿った復習や、苦手分野の特訓にも使えます。
          </p>
          <p className="text-sm font-bold inline-flex items-center gap-1" style={{ color: "var(--c-chizai)" }}>
            シカクモン Studio を見る
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </p>
        </StudioLink>
      </section>

      {/* 姉妹サイト */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-2 font-serif">姉妹サイト</h2>
        <p className="text-sm text-[color:var(--c-text-sub)] leading-relaxed mb-5">
          シカクモンに無い分野は、同じ作りの専門サイトで公開しています。
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {SISTER_SITES.map((site) => (
            <a
              key={site.href}
              href={site.href}
              className="card p-5 no-underline block"
              style={{ borderLeft: `4px solid ${site.color}` }}
            >
              <p className="font-bold text-[color:var(--c-ink)] mb-1">{site.name}</p>
              <p className="text-xs text-[color:var(--c-text-sub)] leading-relaxed">{site.homeDesc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="border-t border-[color:var(--c-border)] pt-8">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-3 font-serif">このサイトについて</h2>
        <p className="text-sm text-[color:var(--c-text-sub)] leading-relaxed">
          受験勉強をしていて、市販の問題集が見つからない資格に何度もぶつかりました。
          それならと、問題と解説を作って公開することにしたのがこのサイトです。
          下書きには AI を使い、別の工程で確かめてから載せています。
          すべて無料で使えます。誤りに気づかれたら、お問い合わせから教えてください。確認して直します。
        </p>
        <SiteLink href="/about/" className="text-sm text-[color:var(--c-ink)] mt-3 inline-block no-underline hover:underline">
          運営者について →
        </SiteLink>
      </section>
    </div>
  );
}
