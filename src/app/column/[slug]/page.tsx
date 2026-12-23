import SiteLink from "@/components/SiteLink";
import { getAllColumnSlugs, getColumn } from "@/lib/columns";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { studioCtaFor } from "@/lib/studio-cta";
import PiiCourseAd from "@/components/PiiCourseAd";
import ColumnScrollPing from "@/components/ColumnScrollPing";
import { getPiiAdContent } from "@/lib/pii-ad-content";
import MynumberCourseAd from "@/components/MynumberCourseAd";
import { getMynumberAdContent } from "@/lib/mynumber-ad-content";
import BijihouCourseAd from "@/components/BijihouCourseAd";
import { getBijihouAdContent } from "@/lib/bijihou-ad-content";
import JitsumuCourseAd from "@/components/JitsumuCourseAd";
import { getJitsumuAdContent } from "@/lib/jitsumu-ad-content";
import ChizaiCourseAd from "@/components/ChizaiCourseAd";
import Chizai2CourseAd from "@/components/Chizai2CourseAd";
import { getChizaiAdContent } from "@/lib/chizai-ad-content";
import Fukushi2CourseAd from "@/components/Fukushi2CourseAd";
import { canShowUcanAd } from "@/lib/ucan-policy";
import EcoCourseAd from "@/components/EcoCourseAd";
import BijimaneCourseAd from "@/components/BijimaneCourseAd";
import ItpassCourseAd from "@/components/ItpassCourseAd";
import ChintaiCourseAd from "@/components/ChintaiCourseAd";
import KangyoCourseAd from "@/components/KangyoCourseAd";
import Bijihou2CourseAd from "@/components/Bijihou2CourseAd";
import KashikinCourseAd from "@/components/KashikinCourseAd";
import IsecCourseAd from "@/components/IsecCourseAd";
import HadCourseAd from "@/components/HadCourseAd";
import CcmCourseAd from "@/components/CcmCourseAd";
import TouhanCourseAd from "@/components/TouhanCourseAd";
import HoikushiCourseAd from "@/components/HoikushiCourseAd";
import GaiaCourseAd from "@/components/GaiaCourseAd";
import DxaCourseAd from "@/components/DxaCourseAd";
import CccCourseAd from "@/components/CccCourseAd";
import LlcCourseAd from "@/components/LlcCourseAd";
import CacCourseAd from "@/components/CacCourseAd";
import IbdCourseAd from "@/components/IbdCourseAd";
import DxoCourseAd from "@/components/DxoCourseAd";
import WlcCourseAd from "@/components/WlcCourseAd";
import AiaCourseAd from "@/components/AiaCourseAd";
import XrayCourseAd from "@/components/XrayCourseAd";
import IsfCourseAd from "@/components/IsfCourseAd";
import DxpCourseAd from "@/components/DxpCourseAd";
import TextAffiliateAd from "@/components/TextAffiliateAd";
import CareerCTA from "@/components/CareerCTA";
import type { ExamSlug } from "@/lib/study-progress";
import { EXAM_SCHEDULES, decideCtaPriority } from "@/lib/cta-priority";
import { EXAM_AFFILIATE } from "@/lib/affiliate-links";
import { EXAM_THEME } from "@/lib/exam-theme";

/**
 * コラムのスラッグから資格を引く(カウントダウンの出し分け用)。
 * column/page.tsx の examGroups と同じ規則: 資格接頭辞、貸金だけ旧スラッグを列挙。
 */
const KASHIKIN_LEGACY_SLUGS = new Set([
  "goukakuritsu",
  "benkyouhou",
  "shiken-nittei",
  "kashikingyou-toha",
  "benkyou-jikan",
  "osusume-text",
  "takken-hikaku",
]);
const EXAM_PREFIXES: ExamSlug[] = [
  "pii", "chizai", "chizai2", "mynumber", "jitsumu", "bijihou", "bijihou2",
  "fukushi2", "bijimane", "eco", "itpass", "chintai", "kangyo", "isec", "kyoin", "shakai", "isf", "dxp", "had", "ccm", "xray", "aia", "dxa", "gaia", "hoikushi", "touhan",
  "ccc", "llc", "cac", "ibd", "dxo", "wlc",
];
function examFromColumnSlug(slug: string): ExamSlug | null {
  if (slug.startsWith("kashikin-") || KASHIKIN_LEGACY_SLUGS.has(slug)) return "kashikin";
  const head = slug.split("-")[0] as ExamSlug;
  return EXAM_PREFIXES.includes(head) ? head : null;
}

import ExamCountdown from "@/components/ExamCountdown";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/page-metadata";
import type { UpcomingExam } from "@/lib/exam-dates";
import {
  KASHIKIN_EXAMS,
  CHIZAI_EXAMS,
  FUKUSHI2_EXAMS,
  BIJIHOU_EXAMS,
  BIJIMANE_EXAMS,
  ECO_EXAMS,
  PII_EXAMS,
  MYNUMBER_EXAMS,
  JITSUMU_EXAMS,
  CHINTAI_EXAMS,
  KANGYO_EXAMS,
  ISEC_EXAMS,
  ISF_EXAMS,
  DXP_EXAMS,
  HAD_EXAMS,
  CCM_EXAMS,
  XRAY_EXAMS,
  AIA_EXAMS,
  DXA_EXAMS,
  CCC_EXAMS,
  LLC_EXAMS,
  CAC_EXAMS,
  IBD_EXAMS,
  DXO_EXAMS,
  WLC_EXAMS,
  GAIA_EXAMS,
  HOIKUSHI_EXAMS,
  TOUHAN_EXAMS,
} from "@/lib/exam-dates";
import StudioLink from "@/components/StudioLink";
import InlineQuestion from "@/components/InlineQuestion";
import ShikenmaeEntry from "@/components/ShikenmaeEntry";
import { getInlineQuestion } from "@/lib/inline-questions";

export async function generateStaticParams() {
  return getAllColumnSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const col = await getColumn(slug);
  if (!col) return {};
  return pageMetadata({
    path: `/column/${slug}/`,
    title: col.title,
    description: col.description,
  });
}

export default async function ColumnPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = await getColumn(slug);
  if (!col) notFound();

  // PII関連コラム記事に個人情報保護士講座広告を表示
  const isPiiArticle = slug.startsWith("pii-");
  const piiAdContent = isPiiArticle ? getPiiAdContent(slug) : undefined;

  // マイナンバー関連コラム記事にマイナンバー実務検定講座広告を表示
  const isMynumberArticle = slug.startsWith("mynumber-");
  const mynumberAdContent = isMynumberArticle ? getMynumberAdContent(slug) : undefined;

  // 個人情報保護実務検定関連コラムに個情保実務検定講座広告を表示
  const isJitsumuArticle = slug.startsWith("jitsumu-");
  const jitsumuAdContent = isJitsumuArticle ? getJitsumuAdContent(slug) : undefined;

  // ビジネス実務法務検定関連コラムにビジネス実務法務検定講座広告を表示
  const isBijihouArticle = slug.startsWith("bijihou-");
  const bijihouAdContent = isBijihouArticle ? getBijihouAdContent(slug) : undefined;

  // 貸金系コラム（SMART講座広告が無い記事）にアガルート貸金業務取扱主任者講座を表示。
  // アガルートは貸金業務取扱主任者講座を実際に提供している（agaroot.jp/kashikin）。
  // 知財3級はアガルートに講座が存在しないため広告を設置しない（誤誘導防止）。
  // osusume-text / takken-hikaku は別途アガルート個別素材を設置済みのため除外。
  const kashikinAdSlugs = new Set([
    "goukakuritsu",
    "benkyouhou",
    "shiken-nittei",
    "kashikingyou-toha",
    "benkyou-jikan",
  ]);
  const isKashikinGeneralArticle =
    (slug.startsWith("kashikin-") || kashikinAdSlugs.has(slug)) &&
    slug !== "osusume-text" &&
    slug !== "takken-hikaku";

  // 知財3級コラム。chizai-benrishi-hikaku（知財検定 vs 弁理士）は文脈一致する
  // アガルート弁理士講座（既存提携・高単価）、その他はオンスク知財3級講座（暫定）。
  const isBenrishiArticle = slug === "chizai-benrishi-hikaku";
  const isChizaiGeneralArticle = slug.startsWith("chizai-") && !isBenrishiArticle;
  const chizaiAdContent = isChizaiGeneralArticle ? getChizaiAdContent(slug) : undefined;

  // 知財2級コラム（chizai2-*）。chizai-* とは別扱い（startsWith("chizai-") は false）。
  const isChizai2Article = slug.startsWith("chizai2-");

  // 福祉住環境コーディネーター2級コラム（fukushi2-*）にユーキャン講座広告を表示
  // 資格別 LP がある資格は、その LP へ資格ごとの文言で送る (無ければ従来の汎用)
  const inlineQuestion = await getInlineQuestion(slug);
  // 2026-12-11: 資格の判定を examFromColumnSlug に揃えた。以前の certFromColumnSlug は資格別 LP のある資格しか返さず、
  //   LP の無い資格(協会の試験・賃管・管業など)と貸金の旧スラッグのコラムでは資格名が Studio に渡らず、汎用の文言だった。
  const baseStudioCta = studioCtaFor(examFromColumnSlug(slug), "column_footer");
  // 本文中の1問のカードを置いたページは、Studio 導線の「〜を1問解いてみる」がカードと名前がかぶるので差し替える
  const studioCta = inlineQuestion
    ? { ...baseStudioCta, linkLabel: inlineQuestion.studioLinkLabel }
    : baseStudioCta;

  const isFukushi2Article = slug.startsWith("fukushi2-");

  // 講座広告(ユーキャン)だけは、数値を伴う合格率・合格者数に触れる記事に出さない。
  // 広告主の掲載ルールによる制限で、判定条件と根拠は lib/ucan-policy.ts に集約している。
  // ここを isFukushi2Article 自体に混ぜないこと — 記事末尾の内部導線
  // (「全200問を見る」等) まで消えて、貸金の CTA に落ちる。
  const showFukushi2CourseAd = isFukushi2Article && canShowUcanAd(col);

  // eco検定コラム（eco-*）・ビジマネコラム（bijimane-*）。
  // この2つの分岐が無かったため、20本すべてが末尾の else に落ちて
  // 貸金業務取扱主任者の CTA（/exam/0/「全504問を見る」）を出していた。
  const isEcoArticle = slug.startsWith("eco-");
  const isBijimaneArticle = slug.startsWith("bijimane-");

  // 2026-09-01〜02 に追加した4資格(ITパスポート・賃管士・管業・ビジ法2級)。
  // 分岐が無かったため、17本のコラムが講座広告なし+末尾の内部導線が貸金(全504問)に
  // 落ちていた(コラム一覧は 09-02 に直したが、詳細ページ側が未対応だった)。
  // 各資格の A8 リンクは affiliate-links.ts に揃っているので CourseAd をそのまま使う。
  const isItpassArticle = slug.startsWith("itpass-");
  const isChintaiArticle = slug.startsWith("chintai-");
  const isKangyoArticle = slug.startsWith("kangyo-");
  const isBijihou2Article = slug.startsWith("bijihou2-");
  // 管理士(2026-10-10)・初級・DX(2026-10-09)にコラムを追加。分岐が無いと、講座広告なし+末尾の内部導線が貸金に落ちる。
  const isIsecArticle = slug.startsWith("isec-");
  const isIsfArticle = slug.startsWith("isf-");
  const isDxpArticle = slug.startsWith("dxp-");
  // ハラスメントアドバイザー・企業危機・コンプライアンス管理士(2026-10-10 にコラムを追加)
  const isHadArticle = slug.startsWith("had-");
  const isCcmArticle = slug.startsWith("ccm-");
  const isTouhanArticle = slug.startsWith("touhan-");
  const isHoikushiArticle = slug.startsWith("hoikushi-");
  const isGaiaArticle = slug.startsWith("gaia-");
  const isDxaArticle = slug.startsWith("dxa-");
  const isAiaArticle = slug.startsWith("aia-");
  const isXrayArticle = slug.startsWith("xray-");
  // 協会の6資格(2026-10-31 追加)
  const isCccArticle = slug.startsWith("ccc-");
  const isLlcArticle = slug.startsWith("llc-");
  const isCacArticle = slug.startsWith("cac-");
  const isIbdArticle = slug.startsWith("ibd-");
  const isDxoArticle = slug.startsWith("dxo-");
  const isWlcArticle = slug.startsWith("wlc-");
  // 横断記事(資格接頭辞なし)。column/page.tsx の "ousan" グループと同じ明示列挙
  const isSoumuArticle = slug === "soumu-jinji-shikaku";

  // 本番レベル問題集(基礎編より難しい問題。数は資格で違う)への入口。検索に出すページからのリンクが資格トップの1か所だけだったため、
  // 同じ資格のコラム末尾「練習問題に挑戦する」にも1本足す(2026-12-11 SEO 点検、12-12 に問題集が増えた17資格も追加)。問題集がある資格だけ。
  const honbanHref = isBijihou2Article ? "/bijihou2/honban/"
    : isBijihouArticle ? "/bijihou/honban/"
    : isBijimaneArticle ? "/bijimane/honban/"
    : isEcoArticle ? "/eco/honban/"
    : isFukushi2Article ? "/fukushi2/honban/"
    : isPiiArticle ? "/pii/honban/"
    : isJitsumuArticle ? "/jitsumu/honban/"
    : isChintaiArticle ? "/chintai/honban/"
    : isKangyoArticle ? "/kangyo/honban/"
    : isKashikinGeneralArticle ? "/kashikin/honban/"
    : isMynumberArticle ? "/mynumber/honban/"
    : isIsecArticle ? "/isec/honban/"
    : isHadArticle ? "/had/honban/"
    : isCcmArticle ? "/ccm/honban/"
    : isDxpArticle ? "/dxp/honban/"
    : isDxoArticle ? "/dxo/honban/"
    : isGaiaArticle ? "/gaia/honban/"
    : isAiaArticle ? "/aia/honban/"
    : isCccArticle ? "/ccc/honban/"
    : isCacArticle ? "/cac/honban/"
    : isLlcArticle ? "/llc/honban/"
    : isChizai2Article ? "/chizai2/honban/"
    : slug.startsWith("chizai-") ? "/chizai/honban/"
    : isItpassArticle ? "/itpass/honban/"
    : isHoikushiArticle ? "/hoikushi/honban/"
    : isTouhanArticle ? "/touhan/honban/"
    : isXrayArticle ? "/xray/honban/"
    : null;

  // 資格の価値・使い道を扱う記事(〜は意味ない・〜とは・就職/転職・メリット・活用)には、
  // 講座広告のあとに転職サービスの導線を置く。リンク未設定の間は何も出ない(lib/career-links.ts)。
  const isCareerArticle = isSoumuArticle || /-(iminai|toha|shukatsu|meritto|katsuyou)$/.test(slug);

  // 日程・申込コラム(全日本情報学習振興協会が実施するSMART系資格のみ)には、
  // 講座広告より先に「試験申込」導線を置く。ドリル読者の必然行動(受験申込)が
  // そのまま成果地点になるため。着地は協会公式の各試験ページ(申込ボタンあり)。
  // ビジ法(東商実施)・知財(知財教育協会実施)は協会の試験ではないため対象外。
  const examApplyAds: Record<
    string,
    { course: string; body: string; linkText: string; href: string; pixel: string }
  > = {
    "pii-nittei": {
      course: "pii",
      body: "個人情報保護士認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。公開会場・CBT・オンラインIBTの受験方式ごとに申込期限が定められているため、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fpiip%2F",
      pixel: "https://www11.a8.net/0.gif?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2",
    },
    "mynumber-nittei": {
      course: "mynumber",
      body: "マイナンバー実務検定の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。公開会場・CBT・オンラインIBTの受験方式ごとに申込期限が定められているため、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fnns%2F",
      pixel: "https://www11.a8.net/0.gif?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2",
    },
    "jitsumu-nittei": {
      course: "jitsumu",
      body: "個人情報保護実務検定の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。公開会場・CBT・オンラインIBTの受験方式ごとに申込期限が定められているため、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fpipl%2F",
      pixel: "https://www11.a8.net/0.gif?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2",
    },
    // 直前対策コラム(2026-09-03公開)。本文冒頭で「申込がまだなら先に」と促しているのに
    // 申込リンクが計測なしの直リンクだったため、日程コラムと同じ協会申込のA8導線を添える。
    "pii-chokuzen": {
      course: "pii",
      body: "第85回の申込は11月12日まで延長されています。まだの場合は、直前対策の前に実施団体(全日本情報学習振興協会)の公式サイトで受験方式(公開会場・CBT・オンラインIBT)を選んで申込を済ませておきましょう。",
      linkText: "協会公式サイトで申込方法を確認する",
      href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fpiip%2F",
      pixel: "https://www11.a8.net/0.gif?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2",
    },
    // 初級・DX(2026-10-09 追加)・管理士(2026-10-10 追加)の日程コラム。申込リンクは affiliate-links.ts の
    // applyHref を使う(ここに直書きしない)。
    "isec-nittei": {
      course: "isec",
      body: "情報・サイバーセキュリティ管理士認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.isec.applyHref!,
      pixel: EXAM_AFFILIATE.isec.applyPixel!,
    },
    "isf-nittei": {
      course: "isf",
      body: "情報・サイバーセキュリティ初級認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.isf.applyHref!,
      pixel: EXAM_AFFILIATE.isf.applyPixel!,
    },
    "dxp-nittei": {
      course: "dxp",
      body: "DXパスポート試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.dxp.applyHref!,
      pixel: EXAM_AFFILIATE.dxp.applyPixel!,
    },
    "gaia-nittei": {
      course: "gaia",
      body: "生成AIアドバイザー認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。受験する回を決めたら、締切に余裕をもって手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.gaia.applyHref!,
      pixel: EXAM_AFFILIATE.gaia.applyPixel!,
    },
    "dxa-nittei": {
      course: "dxa",
      body: "DX推進アドバイザー認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。受験する回を決めたら、締切に余裕をもって手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.dxa.applyHref!,
      pixel: EXAM_AFFILIATE.dxa.applyPixel!,
    },
    "aia-nittei": {
      course: "aia",
      body: "AI活用アドバイザー認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。受験する回を決めたら、締切に余裕をもって手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.aia.applyHref!,
      pixel: EXAM_AFFILIATE.aia.applyPixel!,
    },
    // 協会の6資格(2026-10-31 追加)
    "ccc-nittei": {
      course: "ccc",
      body: "民法法務士認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.ccc.applyHref!,
      pixel: EXAM_AFFILIATE.ccc.applyPixel!,
    },
    "llc-nittei": {
      course: "llc",
      body: "労働法務士認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.llc.applyHref!,
      pixel: EXAM_AFFILIATE.llc.applyPixel!,
    },
    "cac-nittei": {
      course: "cac",
      body: "会社法法務士認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.cac.applyHref!,
      pixel: EXAM_AFFILIATE.cac.applyPixel!,
    },
    "ibd-nittei": {
      course: "ibd",
      body: "インバウンド実務主任者認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.ibd.applyHref!,
      pixel: EXAM_AFFILIATE.ibd.applyPixel!,
    },
    "dxo-nittei": {
      course: "dxo",
      body: "DXオフィサー認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.dxo.applyHref!,
      pixel: EXAM_AFFILIATE.dxo.applyPixel!,
    },
    "wlc-nittei": {
      course: "wlc",
      body: "ワークライフ・コーディネーター認定試験の申込みは、実施団体(全日本情報学習振興協会)の公式サイトから行います。締切は試験日の5週間ほど前なので、受験する回を決めたら早めに手続きしておきましょう。",
      linkText: "協会公式サイトで試験日程・申込方法を確認する",
      href: EXAM_AFFILIATE.wlc.applyHref!,
      pixel: EXAM_AFFILIATE.wlc.applyPixel!,
    },
  };
  const examApplyAd = examApplyAds[slug];

  // 日程コラムの本文冒頭に、資格トップと同じ試験カウントダウンを出す。
  // 日程コラムは「(資格名) 試験日/日程」で検索して来る=申込意図が最も強い着地点だが、
  // 本文はmarkdownの静的な表(「申込期間 7月1日〜9月10日」)だけで、締切まで何日かは
  // 読者が自分で数える必要があった。A8実測(2026-08-06)で成果は締切直前に集中すると
  // 分かっているため、残り日数を最初に見せる。試験日リストが尽きれば自動で消える。
  // 2026-09-05: 直前対策コラム(*-chokuzen)にも設置。「直前対策」で検索する読者は
  // 試験日が確定しており、申込期間中なら締切、期間後なら試験日までの残り日数が
  // そのまま行動(申込・講座検討)のきっかけになる。日程データのある資格だけ。
  // lead: 実施団体が広告主でない資格は、締切表示時に無料オファー(資料請求等)を1行添える
  //       (ExamCountdown.tsx 参照)。SMART3資格は examApplyAds の協会申込が優先される。
  const niteiCountdowns: Record<
    string,
    {
      exams: UpcomingExam[];
      accent: string;
      accentSoft: string;
      examWord?: string;
      periodExam?: boolean;
      lead?: ExamSlug;
    }
  > = {
    // 貸金の日程コラムだけ slug に資格接頭辞が無い(サイト初期からある記事のため)
    "shiken-nittei": {
      exams: KASHIKIN_EXAMS,
      accent: "var(--c-kashikin)",
      accentSoft: "var(--c-kashikin-soft)",
      examWord: "次回本試験",
      lead: "kashikin",
    },
    "kashikin-chokuzen": {
      exams: KASHIKIN_EXAMS,
      accent: "var(--c-kashikin)",
      accentSoft: "var(--c-kashikin-soft)",
      examWord: "本試験",
      lead: "kashikin",
    },
    "chintai-chokuzen": {
      exams: CHINTAI_EXAMS,
      accent: "var(--c-kashikin)",
      accentSoft: "var(--c-kashikin-soft)",
      examWord: "本試験",
      lead: "chintai",
    },
    "kangyo-chokuzen": {
      exams: KANGYO_EXAMS,
      accent: "var(--c-kashikin)",
      accentSoft: "var(--c-kashikin-soft)",
      examWord: "本試験",
      lead: "kangyo",
    },
    "pii-chokuzen": {
      exams: PII_EXAMS,
      accent: "var(--c-pii)",
      accentSoft: "var(--c-pii-soft)",
      examWord: "本試験",
    },
    "chizai-nittei": {
      exams: CHIZAI_EXAMS,
      accent: "var(--c-chizai)",
      accentSoft: "var(--c-chizai-soft)",
      lead: "chizai",
    },
    "chizai2-nittei": {
      exams: CHIZAI_EXAMS,
      accent: "var(--c-chizai)",
      accentSoft: "var(--c-chizai-soft)",
      lead: "chizai2",
    },
    // 東商のIBT/CBTは期間制なので periodExam(「試験期間の開始まで」+日付に「〜」)
    "bijihou-nittei": {
      exams: BIJIHOU_EXAMS,
      accent: "var(--c-kashikin)",
      accentSoft: "var(--c-kashikin-soft)",
      periodExam: true,
      lead: "bijihou",
    },
    // ビジマネ×ビジ法の比較記事。本文で「両方とも9/29締切」と書いているのに締切表示が無かった。
    // ビジマネは未提携なので、承認済みのビジ法(SMART無料登録)を lead にする
    "bijimane-bijihou-hikaku": {
      exams: BIJIHOU_EXAMS,
      accent: "var(--c-bijimane)",
      accentSoft: "var(--c-bijimane-soft)",
      periodExam: true,
      lead: "bijihou",
    },
    "bijimane-nittei": {
      exams: BIJIMANE_EXAMS,
      accent: "var(--c-bijimane)",
      accentSoft: "var(--c-bijimane-soft)",
      periodExam: true,
    },
    "fukushi2-nittei": {
      exams: FUKUSHI2_EXAMS,
      accent: "var(--c-fukushi)",
      accentSoft: "var(--c-fukushi-soft)",
      periodExam: true,
    },
    "eco-nittei": {
      exams: ECO_EXAMS,
      accent: "var(--c-eco)",
      accentSoft: "var(--c-eco-soft)",
      periodExam: true,
    },
    "pii-nittei": { exams: PII_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "mynumber-nittei": {
      exams: MYNUMBER_EXAMS,
      accent: "var(--c-pii)",
      accentSoft: "var(--c-pii-soft)",
    },
    "jitsumu-nittei": {
      exams: JITSUMU_EXAMS,
      accent: "var(--c-pii)",
      accentSoft: "var(--c-pii-soft)",
    },
    "isec-nittei": { exams: ISEC_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "isf-nittei": { exams: ISF_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "dxp-nittei": { exams: DXP_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    // had / ccm(2026-10-10)。申込の A8 リンクがまだ無いので、examApplyAds には入れていない(届いたら isf と同じ形で足す)
    "had-nittei": { exams: HAD_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "ccm-nittei": { exams: CCM_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "touhan-nittei": { exams: TOUHAN_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "hoikushi-nittei": { exams: HOIKUSHI_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "gaia-nittei": { exams: GAIA_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "dxa-nittei": { exams: DXA_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "aia-nittei": { exams: AIA_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "xray-nittei": { exams: XRAY_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "ccc-nittei": { exams: CCC_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "llc-nittei": { exams: LLC_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "cac-nittei": { exams: CAC_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "ibd-nittei": { exams: IBD_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "dxo-nittei": { exams: DXO_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
    "wlc-nittei": { exams: WLC_EXAMS, accent: "var(--c-pii)", accentSoft: "var(--c-pii-soft)" },
  };
  const niteiCountdown = niteiCountdowns[slug];

  // 申込締切10日前(= AnswerReveal が講座広告を上に出す窓)だけ、日程・直前コラム以外の
  // 同資格コラムにも本文冒頭に締切カウントダウンを出す。貸金は 9/10、ビジ法/ビジマネは 9/29、
  // 賃管士/管業は 9/30 が締切で、この窓に「意味ない？」「過去問」系の記事へ来た読者にも
  // 締切と無料オファー(または協会申込)を1回だけ見せる。窓の外では何も出ない(2026-09-05)。
  const urgentExam = !niteiCountdown ? examFromColumnSlug(slug) : null;
  const urgentCountdown =
    urgentExam && decideCtaPriority(urgentExam).phase === "apply_urgent" ? urgentExam : null;

  const pageUrl = `https://shikakumon.com/column/${slug}/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: col.title,
      description: col.description,
      url: pageUrl,
      mainEntityOfPage: pageUrl,
      inLanguage: "ja",
      datePublished: col.publishedAt,
      dateModified: col.updatedAt || col.publishedAt,
      author: { "@type": "Person", name: "熊太郎", url: "https://shikakumon.com/about/" },
      publisher: {
        "@type": "Organization",
        "@id": "https://shikakumon.com/#organization",
        name: "シカクモン",
        url: "https://shikakumon.com",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://shikakumon.com/" },
        { "@type": "ListItem", position: 2, name: "コラム", item: "https://shikakumon.com/column/" },
        { "@type": "ListItem", position: 3, name: col.title, item: pageUrl },
      ],
    },
  ];

  return (
    <article className="pb-4">
      <JsonLd data={jsonLd} />

      <nav className="breadcrumb text-xs text-slate-400 mb-4 flex flex-wrap gap-1">
        <SiteLink href="/">ホーム</SiteLink><span>/</span>
        <SiteLink href="/column/">コラム</SiteLink><span>/</span>
        <span className="text-slate-600">{col.title}</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 leading-tight">
        {col.title}
      </h1>

      <div className="flex gap-3 text-xs text-slate-400 mb-8">
        <span>公開: {col.publishedAt}</span>
        {col.updatedAt && col.updatedAt !== col.publishedAt && (
          <span>更新: {col.updatedAt}</span>
        )}
      </div>

      <ColumnScrollPing slug={slug} />

      {/* 日程コラムのみ: 本文より先に「申込締切まであとN日」を出す(締切10日以内は強調) */}
      {niteiCountdown && (
        <ExamCountdown
          exams={niteiCountdown.exams}
          accent={niteiCountdown.accent}
          accentSoft={niteiCountdown.accentSoft}
          examWord={niteiCountdown.examWord}
          periodExam={niteiCountdown.periodExam}
          apply={
            examApplyAd
              ? {
                  href: examApplyAd.href,
                  course: examApplyAd.course,
                  pixel: examApplyAd.pixel,
                }
              : undefined
          }
          applyPlacement="column_countdown_apply"
          lead={niteiCountdown.lead}
          leadPlacement="column_countdown_lead"
        />
      )}

      {urgentCountdown && (
        <ExamCountdown
          exams={EXAM_SCHEDULES[urgentCountdown]}
          accent={EXAM_THEME[urgentCountdown].accent}
          accentSoft={EXAM_THEME[urgentCountdown].soft}
          periodExam={EXAM_THEME[urgentCountdown].period}
          apply={
            EXAM_AFFILIATE[urgentCountdown].applyHref
              ? {
                  href: EXAM_AFFILIATE[urgentCountdown].applyHref!,
                  course: EXAM_AFFILIATE[urgentCountdown].course,
                  pixel: EXAM_AFFILIATE[urgentCountdown].applyPixel ?? "",
                }
              : undefined
          }
          applyPlacement="column_urgent_apply"
          lead={urgentCountdown}
          leadPlacement="column_urgent_lead"
        />
      )}

      {/* 直前対策コラムには「試験前の10問」の入口(窓の間だけ。lib/shikenmae.ts) */}
      {(slug === "chintai-chokuzen" || slug === "kangyo-chokuzen") && (
        <ShikenmaeEntry exam={slug.replace("-chokuzen", "")} placement="column" />
      )}

      {/* 本文中の1問のカード(lib/inline-questions.ts)。最初の見出しの前、最初の段落のすぐ下に置く */}
      {inlineQuestion ? (
        <InlineQuestionBody html={col.content} q={inlineQuestion} />
      ) : (
        <section className="prose max-w-none" dangerouslySetInnerHTML={{ __html: col.content }} />
      )}

      {/* 試験申込導線(日程コラムのみ)。読者の申込意図に最短で応えるため講座広告より上に置く */}
      {examApplyAd && (
        <TextAffiliateAd
          headline="受験する回を決めたら"
          body={examApplyAd.body}
          linkHref={examApplyAd.href}
          linkText={examApplyAd.linkText}
          pixelSrc={examApplyAd.pixel}
          course={examApplyAd.course}
          placement="column_apply"
        />
      )}

      {/* 広告は本文を読み終えた直後（最も関心が高い位置）に配置。免責の注意書きは広告の下へ。 */}
      {isPiiArticle && (
        <PiiCourseAd
          headline={piiAdContent?.headline}
          body={piiAdContent?.body}
        />
      )}

      {/* 個情保×ITパスポートの比較記事。ITパスポート側(同じ SMART 提携)の受け皿を併置 */}
      {slug === "pii-itpassport-hikaku" && (
        <ItpassCourseAd headline="ITパスポートを先に取るなら" />
      )}

      {/* 横断記事(総務・人事が取るべき資格5選)。資格接頭辞が無く広告分岐に当たらなかった。
          扱う5資格のうち個情保・マイナンバー・個情保実務・ビジ法は SMART 合格講座の対象 */}
      {isSoumuArticle && (
        <PiiCourseAd
          headline="総務・人事で使う個人情報系の資格をまとめて対策するなら"
          body="記事で挙げた個人情報保護士・マイナンバー実務検定・個人情報保護実務検定・ビジネス実務法務検定は、いずれも全日本情報学習振興協会の「SMART合格講座」がラインナップに含めています。無料登録で講義を試し見できるので、どの資格から手を付けるか迷っている段階でも比較材料になります。"
        />
      )}

      {isMynumberArticle && (
        <MynumberCourseAd
          headline={mynumberAdContent?.headline}
          body={mynumberAdContent?.body}
        />
      )}

      {isJitsumuArticle && (
        <JitsumuCourseAd
          headline={jitsumuAdContent?.headline}
          body={jitsumuAdContent?.body}
        />
      )}

      {isBijihouArticle && (
        <BijihouCourseAd
          headline={bijihouAdContent?.headline}
          body={bijihouAdContent?.body}
        />
      )}

      {/* GSC上位記事への追加アフィリエイト（アガルートアカデミー）。
          記事本文が「講座は記事末尾の案内へ」と誘導してくる受け皿なので、
          行き先(貸金講座)とやること(講座を見る)を明示する文言にしている */}
      {slug === "osusume-text" && (
        <TextAffiliateAd
          exam="kashikin"
          headline="独学より講義で時短したい方へ"
          course="agaroot-osusume"
          placement="column_osusume"
          body="市販テキストだけでは不安が残る方は、通信講座も選択肢です。アガルートアカデミーは貸金業務取扱主任者講座を提供しており、講義で出題範囲と法改正への対応を体系的に押さえられます。講座の内容は、リンク先の公式サイトで確かめてください。"
          linkHref="https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fkashikin%2F"
          linkText="アガルートの貸金業務取扱主任者講座を見る"
          pixelSrc="https://www14.a8.net/0.gif?a8mat=4B3N6P+AWY41E+44M0+BW8O2"
        />
      )}

      {/* 貸金×宅建の比較記事(GSC上位)。貸金側の講座広告が明示除外されていたため、
          宅建広告の前に貸金の枠(無料CTA付き)を置く。順序は記事の主語=貸金が先 */}
      {slug === "takken-hikaku" && (
        <KashikinCourseAd headline="貸金側の対策をお探しの方へ" />
      )}

      {slug === "takken-hikaku" && (
        <TextAffiliateAd
          headline="宅建側の対策をお探しの方へ"
          course="agaroot-takken"
          body="貸金業務取扱主任者と宅建のダブルライセンスを狙うなら、宅建側もきちんと準備しておく必要があります。フルカラーテキストと動画講義で、ゼロから1年合格を目指せるカリキュラムです。"
          linkHref="https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+61Z82"
          linkText="宅建士講座・ゼロから始めて1年合格！"
          pixelSrc="https://www11.a8.net/0.gif?a8mat=4B3N6P+AWY41E+44M0+61Z82"
        />
      )}

      {/* exam="kashikin" で資料請求・無料体験の無料CTAを併置(他資格のコラムは CourseAd 経由で出ていた) */}
      {isKashikinGeneralArticle && (
        <TextAffiliateAd
          exam="kashikin"
          headline="独学に不安があれば"
          course="kashikin"
          body="貸金業務取扱主任者試験は、貸金業法などの法令、民法などの取引に関する法令と実務、資金需要者等の保護、財務・会計の4科目から出題されます。通信講座のアガルートアカデミーは貸金業務取扱主任者講座を提供しており、講義で範囲と法改正への対応を体系的に押さえられます。"
          linkHref="https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fkashikin%2F"
          linkText="アガルートの貸金業務取扱主任者講座を見る"
          pixelSrc="https://www14.a8.net/0.gif?a8mat=4B3N6P+AWY41E+44M0+BW8O2"
        />
      )}

      {isBenrishiArticle && (
        <TextAffiliateAd
          headline="弁理士を視野に入れている方へ"
          course="agaroot-benrishi"
          body="知財検定3級から弁理士を目指すなら、早い段階で弁理士試験の出題範囲を把握しておくと学習計画が立てやすくなります。アガルートアカデミーは弁理士試験講座を提供しています。"
          linkHref="https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fbenri%2F"
          linkText="アガルートの弁理士試験講座を見る"
          pixelSrc="https://www12.a8.net/0.gif?a8mat=4B3N6P+AWY41E+44M0+BW8O2"
        />
      )}

      {isChizaiGeneralArticle && (
        <ChizaiCourseAd
          headline={chizaiAdContent?.headline}
          body={chizaiAdContent?.body}
        />
      )}

      {/* 「2級と3級どっちから」の記事。2級を選ぶ読者の受け皿として LEC 2級講座(資料請求の無料CTA付き)を併置 */}
      {slug === "chizai-2kyu-hikaku" && (
        <Chizai2CourseAd headline="いきなり2級を狙うなら" />
      )}

      {isChizai2Article && (
        <Chizai2CourseAd headline="2級レンジの論点を体系的に押さえるなら" />
      )}

      {/* 2026-11-22: 講座枠は Studio のカードが主役。ユーキャンの直リンクだけ掲載ルールで出し分ける */}
      {isFukushi2Article && (
        <Fukushi2CourseAd showCourseLink={showFukushi2CourseAd} />
      )}

      {isEcoArticle && (
        <EcoCourseAd headline="公式テキストの範囲を体系的に押さえるなら" />
      )}

      {isBijimaneArticle && (
        <BijimaneCourseAd headline="公式テキストの範囲を体系的に押さえるなら" />
      )}

      {/* ビジマネ×ビジ法の比較記事。ビジマネ側は未提携(収益ゼロの公式案内)なので、
          承認済みのビジ法 SMART 講座(無料登録CTA付き)を併願・選択の受け皿として併置 */}
      {slug === "bijimane-bijihou-hikaku" && (
        <BijihouCourseAd headline="ビジ法側を選ぶ・併願するなら" />
      )}

      {isItpassArticle && (
        <ItpassCourseAd headline="3分野の優先順位を講座で整理するなら" />
      )}

      {isChintaiArticle && (
        <ChintaiCourseAd headline="改正の続く管理業法を体系的に押さえるなら" />
      )}

      {/* 賃管士×宅建の比較記事。takken-hikaku(貸金×宅建)と同じアガルート宅建講座の
          素材(承認済み提携 4B3N6P 系・A8素材リンク)を、宅建側の受け皿として併置する */}
      {slug === "chintai-takken-hikaku" && (
        <TextAffiliateAd
          themeClass="theme-kashikin"
          headline="宅建側の対策をお探しの方へ"
          course="agaroot-takken"
          body="賃貸不動産経営管理士と宅建士は出題範囲(借地借家法・民法・宅建業法)が重なり、同じ年に併願する方が多い組み合わせです。宅建側もきちんと準備するなら、フルカラーテキストと動画講義でゼロから1年合格を目指せるカリキュラムがあります。"
          linkHref="https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+61Z82"
          linkText="宅建士講座・ゼロから始めて1年合格！"
          pixelSrc="https://www11.a8.net/0.gif?a8mat=4B3N6P+AWY41E+44M0+61Z82"
        />
      )}

      {isKangyoArticle && (
        <KangyoCourseAd headline="区分所有法と標準管理規約を体系的に押さえるなら" showUcan={canShowUcanAd(col)} />
      )}

      {isBijihou2Article && (
        <Bijihou2CourseAd headline="2級の「あてはめ」を講座で鍛えるなら" />
      )}

      {isIsecArticle && (
        <IsecCourseAd headline="新しい3課題の範囲を講座で体系的に押さえるなら" />
      )}

      {/* 初級×管理士の比較記事。初級側の受け皿を併置 */}
      {slug === "isec-isf-hikaku" && (
        <IsfCourseAd headline="初級から始めるなら" />
      )}

      {isIsfArticle && (
        <IsfCourseAd headline="4課題を講座で体系的に押さえるなら" />
      )}

      {isDxpArticle && (
        <DxpCourseAd headline="DXの用語と技術を講座で体系的に押さえるなら" />
      )}

      {/* DX×ITパスポートの比較記事。ITパスポート側(同じ SMART 提携)の受け皿を併置 */}
      {slug === "dxp-itpass-hikaku" && (
        <ItpassCourseAd headline="ITパスポートを選ぶ・あわせて受けるなら" />
      )}

      {isHadArticle && (
        <HadCourseAd headline="法律と指針の範囲を講座で体系的に押さえるなら" />
      )}

      {isCcmArticle && (
        <CcmCourseAd headline="広い6課題を講座で体系的に押さえるなら" />
      )}

      {isTouhanArticle && (
        <TouhanCourseAd headline="出題範囲を講座で体系的に押さえるなら" showUcan={canShowUcanAd(col)} />
      )}

      {isHoikushiArticle && (
        <HoikushiCourseAd headline="出題範囲を講座で体系的に押さえるなら" showUcan={canShowUcanAd(col)} />
      )}

      {isGaiaArticle && (
        <GaiaCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isDxaArticle && (
        <DxaCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isAiaArticle && (
        <AiaCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isCccArticle && (
        <CccCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isLlcArticle && (
        <LlcCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isCacArticle && (
        <CacCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isIbdArticle && (
        <IbdCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isDxoArticle && (
        <DxoCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isWlcArticle && (
        <WlcCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isXrayArticle && (
        <XrayCourseAd headline="出題範囲を講座で体系的に押さえるなら" />
      )}

      {isChizaiGeneralArticle && chizaiAdContent?.secondaryBenrishi && (
        <TextAffiliateAd
          themeClass="theme-chizai"
          headline="3級の先に弁理士を狙うなら"
          course="agaroot-benrishi"
          body="知財検定3級の対策はオンスクで十分ですが、将来的に弁理士まで視野に入れているなら、早い段階で出題範囲を把握しておくと学習計画が立てやすくなります。アガルートアカデミーは弁理士試験講座を提供しています。"
          linkHref="https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fbenri%2F"
          linkText="アガルートの弁理士試験講座を見る"
          pixelSrc="https://www12.a8.net/0.gif?a8mat=4B3N6P+AWY41E+44M0+BW8O2"
        />
      )}

      {isCareerArticle && (
        <CareerCTA
          exam={examFromColumnSlug(slug) ?? undefined}
          track={isSoumuArticle ? "kanri" : undefined}
          placement="column"
        />
      )}

      <aside className="mt-8 p-4 rounded border border-[color:var(--c-border)] bg-[color:var(--c-bg-alt)] text-xs text-[color:var(--c-text-sub)] leading-relaxed">
        <p className="mb-1"><span className="font-bold">記事の前提</span></p>
        <p>
          本記事は{col.updatedAt || col.publishedAt}時点の法令・試験制度に基づいて作成しています。
          受験料・試験日程・出題範囲・改正法対応などの最新情報は、各実施機関の公式サイトで必ずご確認ください。
        </p>
      </aside>

      <div className="mt-10 pt-6 border-t border-slate-200">
        <p className="text-sm font-medium text-slate-700 mb-3">練習問題に挑戦する</p>
        <div className="flex flex-wrap gap-3">
          {isPiiArticle ? (
            <>
              <SiteLink href="/pii/q/pii-001/" className="text-sm text-blue-700 no-underline hover:underline">個情保 全337問を見る →</SiteLink>
              <SiteLink href="/pii/mock/" className="text-sm text-slate-500 no-underline hover:underline">腕試しテスト（ランダム20問）→</SiteLink>
              <SiteLink href="/pii/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isMynumberArticle ? (
            <>
              <SiteLink href="/mynumber/q/mynumber-001/" className="text-sm text-blue-700 no-underline hover:underline">マイナンバー 全200問を見る →</SiteLink>
              <SiteLink href="/mynumber/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isJitsumuArticle ? (
            <>
              <SiteLink href="/jitsumu/q/jitsumu-001/" className="text-sm text-blue-700 no-underline hover:underline">個情保実務 全200問を見る →</SiteLink>
              <SiteLink href="/jitsumu/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isBijihouArticle ? (
            <>
              <SiteLink href="/bijihou/q/bijihou-001/" className="text-sm text-blue-700 no-underline hover:underline">ビジ法 全200問を見る →</SiteLink>
              <SiteLink href="/bijihou/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isFukushi2Article ? (
            <>
              <SiteLink href="/fukushi2/" className="text-sm text-blue-700 no-underline hover:underline">福祉住環境2級 全230問を見る →</SiteLink>
              <SiteLink href="/fukushi2/mock/" className="text-sm text-slate-500 no-underline hover:underline">腕試しテスト（ランダム20問）→</SiteLink>
              <SiteLink href="/fukushi2/field/kaigohoken/" className="text-sm text-slate-500 no-underline hover:underline">介護保険と住宅改修の問題から始める →</SiteLink>
            </>
          ) : isEcoArticle ? (
            <>
              <SiteLink href="/eco/" className="text-sm text-blue-700 no-underline hover:underline">eco検定 全276問を見る →</SiteLink>
              <SiteLink href="/eco/mock/" className="text-sm text-slate-500 no-underline hover:underline">腕試しテスト（ランダム20問）→</SiteLink>
              <SiteLink href="/eco/field/climate/" className="text-sm text-slate-500 no-underline hover:underline">気候変動とエネルギーの問題から始める →</SiteLink>
            </>
          ) : isBijimaneArticle ? (
            <>
              <SiteLink href="/bijimane/" className="text-sm text-blue-700 no-underline hover:underline">ビジマネ 全200問を見る →</SiteLink>
              <SiteLink href="/bijimane/mock/" className="text-sm text-slate-500 no-underline hover:underline">腕試しテスト（ランダム20問）→</SiteLink>
              <SiteLink href="/bijimane/field/leadership/" className="text-sm text-slate-500 no-underline hover:underline">部下のマネジメントの問題から始める →</SiteLink>
            </>
          ) : slug.startsWith("chizai2-") ? (
            <>
              <SiteLink href="/chizai2/" className="text-sm text-blue-700 no-underline hover:underline">知財2級の練習問題を見る →</SiteLink>
              <SiteLink href="/chizai2/mock/" className="text-sm text-slate-500 no-underline hover:underline">腕試しテスト（ランダム20問）→</SiteLink>
              <SiteLink href="/chizai/" className="text-sm text-slate-500 no-underline hover:underline">3級から始める →</SiteLink>
            </>
          ) : isSoumuArticle ? (
            <>
              <SiteLink href="/pii/" className="text-sm text-blue-700 no-underline hover:underline">個人情報保護士 全337問を見る →</SiteLink>
              <SiteLink href="/mynumber/" className="text-sm text-slate-500 no-underline hover:underline">マイナンバー実務検定 →</SiteLink>
              <SiteLink href="/bijihou/" className="text-sm text-slate-500 no-underline hover:underline">ビジネス実務法務検定3級 →</SiteLink>
              <a href="https://eisei.shikakumon.com/" className="text-sm text-slate-500 no-underline hover:underline">衛生管理者ドリル（姉妹サイト） →</a>
            </>
          ) : isItpassArticle ? (
            <>
              <SiteLink href="/itpass/q/itpass-001/" className="text-sm text-blue-700 no-underline hover:underline">ITパスポート 全200問を見る →</SiteLink>
              <SiteLink href="/itpass/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（100問・120分）を受ける →</SiteLink>
              <SiteLink href="/itpass/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isChintaiArticle ? (
            <>
              <SiteLink href="/chintai/q/chintai-001/" className="text-sm text-blue-700 no-underline hover:underline">賃管士 全200問を見る →</SiteLink>
              <SiteLink href="/chintai/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（50問・120分）を受ける →</SiteLink>
              <SiteLink href="/chintai/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isKangyoArticle ? (
            <>
              <SiteLink href="/kangyo/q/kangyo-001/" className="text-sm text-blue-700 no-underline hover:underline">管業 全200問を見る →</SiteLink>
              <SiteLink href="/kangyo/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（50問・120分）を受ける →</SiteLink>
              <SiteLink href="/kangyo/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isBijihou2Article ? (
            <>
              <SiteLink href="/bijihou2/q/bijihou2-001/" className="text-sm text-blue-700 no-underline hover:underline">ビジ法2級 全200問を見る →</SiteLink>
              <SiteLink href="/bijihou2/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（50問・90分）を受ける →</SiteLink>
              <SiteLink href="/bijihou/" className="text-sm text-slate-500 no-underline hover:underline">3級から始める →</SiteLink>
            </>
          ) : isHadArticle ? (
            <>
              <SiteLink href="/had/q/had-001/" className="text-sm text-blue-700 no-underline hover:underline">ハラスメントアドバイザー 全160問を見る →</SiteLink>
              <SiteLink href="/had/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（60問・90分）を受ける →</SiteLink>
              <SiteLink href="/had/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isCcmArticle ? (
            <>
              <SiteLink href="/ccm/q/ccm-001/" className="text-sm text-blue-700 no-underline hover:underline">企業危機・コンプライアンス管理士 全160問を見る →</SiteLink>
              <SiteLink href="/ccm/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（80問・120分）を受ける →</SiteLink>
              <SiteLink href="/ccm/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isCccArticle ? (
            <>
              <SiteLink href="/ccc/" className="text-sm text-blue-700 no-underline hover:underline">民法法務士の練習問題・試験の概要 →</SiteLink>
              <SiteLink href="/column/ccc-nittei/" className="text-sm text-slate-500 no-underline hover:underline">試験日程・申込締切を見る →</SiteLink>
            </>
          ) : isLlcArticle ? (
            <>
              <SiteLink href="/llc/" className="text-sm text-blue-700 no-underline hover:underline">労働法務士の練習問題・試験の概要 →</SiteLink>
              <SiteLink href="/column/llc-nittei/" className="text-sm text-slate-500 no-underline hover:underline">試験日程・申込締切を見る →</SiteLink>
            </>
          ) : isCacArticle ? (
            <>
              <SiteLink href="/cac/" className="text-sm text-blue-700 no-underline hover:underline">会社法法務士の練習問題・試験の概要 →</SiteLink>
              <SiteLink href="/column/cac-nittei/" className="text-sm text-slate-500 no-underline hover:underline">試験日程・申込締切を見る →</SiteLink>
            </>
          ) : isIbdArticle ? (
            <>
              <SiteLink href="/ibd/" className="text-sm text-blue-700 no-underline hover:underline">インバウンド実務主任者の練習問題・試験の概要 →</SiteLink>
              <SiteLink href="/column/ibd-nittei/" className="text-sm text-slate-500 no-underline hover:underline">試験日程・申込締切を見る →</SiteLink>
            </>
          ) : isDxoArticle ? (
            <>
              <SiteLink href="/dxo/" className="text-sm text-blue-700 no-underline hover:underline">DXオフィサーの練習問題・試験の概要 →</SiteLink>
              <SiteLink href="/column/dxo-nittei/" className="text-sm text-slate-500 no-underline hover:underline">試験日程・申込締切を見る →</SiteLink>
            </>
          ) : isWlcArticle ? (
            <>
              <SiteLink href="/wlc/" className="text-sm text-blue-700 no-underline hover:underline">ワークライフ・コーディネーターの練習問題・試験の概要 →</SiteLink>
              <SiteLink href="/column/wlc-nittei/" className="text-sm text-slate-500 no-underline hover:underline">試験日程・申込締切を見る →</SiteLink>
            </>
          ) : isXrayArticle ? (
            <>
              <SiteLink href="/xray/q/xray-001/" className="text-sm text-blue-700 no-underline hover:underline">エックス線作業主任者 全160問を見る →</SiteLink>
              <SiteLink href="/xray/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（240分）を受ける →</SiteLink>
              <SiteLink href="/xray/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isAiaArticle ? (
            <>
              <SiteLink href="/aia/q/aia-001/" className="text-sm text-blue-700 no-underline hover:underline">AI活用アドバイザー 全144問を見る →</SiteLink>
              <SiteLink href="/aia/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（105分）を受ける →</SiteLink>
              <SiteLink href="/aia/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isDxaArticle ? (
            <>
              <SiteLink href="/dxa/q/dxa-001/" className="text-sm text-blue-700 no-underline hover:underline">DX推進アドバイザー 全136問を見る →</SiteLink>
              <SiteLink href="/dxa/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（105分）を受ける →</SiteLink>
              <SiteLink href="/dxa/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isGaiaArticle ? (
            <>
              <SiteLink href="/gaia/q/gaia-001/" className="text-sm text-blue-700 no-underline hover:underline">生成AIアドバイザー 全172問を見る →</SiteLink>
              <SiteLink href="/gaia/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（120分）を受ける →</SiteLink>
              <SiteLink href="/gaia/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isHoikushiArticle ? (
            <>
              <SiteLink href="/hoikushi/q/hoikushi-001/" className="text-sm text-blue-700 no-underline hover:underline">保育士試験（筆記） 全210問を見る →</SiteLink>
              <SiteLink href="/hoikushi/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（480分）を受ける →</SiteLink>
              <SiteLink href="/hoikushi/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isTouhanArticle ? (
            <>
              <SiteLink href="/touhan/q/touhan-001/" className="text-sm text-blue-700 no-underline hover:underline">登録販売者 全240問を見る →</SiteLink>
              <SiteLink href="/touhan/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（240分）を受ける →</SiteLink>
              <SiteLink href="/touhan/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isIsecArticle ? (
            <>
              <SiteLink href="/isec/q/isec-001/" className="text-sm text-blue-700 no-underline hover:underline">情報セキュリティ管理士の練習問題を見る →</SiteLink>
              <SiteLink href="/isec/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（90問・60分）を受ける →</SiteLink>
              <SiteLink href="/isec/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isIsfArticle ? (
            <>
              <SiteLink href="/isf/q/isf-001/" className="text-sm text-blue-700 no-underline hover:underline">情報セキュリティ初級 全160問を見る →</SiteLink>
              <SiteLink href="/isf/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（80問・60分）を受ける →</SiteLink>
              <SiteLink href="/isf/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : isDxpArticle ? (
            <>
              <SiteLink href="/dxp/q/dxp-001/" className="text-sm text-blue-700 no-underline hover:underline">DXパスポート 全160問を見る →</SiteLink>
              <SiteLink href="/dxp/moshi/" className="text-sm text-slate-500 no-underline hover:underline">模擬試験（60問・60分）を受ける →</SiteLink>
              <SiteLink href="/dxp/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          ) : slug.startsWith("chizai-") ? (
            <>
              <SiteLink href="/chizai/" className="text-sm text-blue-700 no-underline hover:underline">知財3級の練習問題を見る →</SiteLink>
              <SiteLink href="/chizai/mock/" className="text-sm text-slate-500 no-underline hover:underline">腕試しテスト（ランダム20問）→</SiteLink>
              <SiteLink href="/chizai/field/patent/" className="text-sm text-slate-500 no-underline hover:underline">特許法の問題から始める →</SiteLink>
            </>
          ) : (
            <>
              <SiteLink href="/exam/0/" className="text-sm text-blue-700 no-underline hover:underline">全504問を見る →</SiteLink>
              <SiteLink href="/kashikin/mock/" className="text-sm text-slate-500 no-underline hover:underline">腕試しテスト（ランダム20問）→</SiteLink>
              <SiteLink href="/field/" className="text-sm text-slate-500 no-underline hover:underline">分野別に選ぶ →</SiteLink>
            </>
          )}
          {honbanHref && (
            <SiteLink href={honbanHref} className="text-sm text-slate-500 no-underline hover:underline">本番レベル問題集（基礎編より難しい問題）→</SiteLink>
          )}
        </div>
      </div>

      {/* Studio 関連サービス案内 (記事末固定) */}
      <aside
        className="mt-10 p-4 rounded-lg border"
        style={{
          background: "var(--c-chizai-soft)",
          borderColor: "var(--c-chizai)",
        }}
      >
        <p className="text-xs font-bold mb-1" style={{ color: "var(--c-chizai-ink)" }}>
          {studioCta.heading}
        </p>
        <p className="text-xs leading-relaxed mb-2" style={{ color: "var(--c-chizai-ink)" }}>
          {studioCta.body}
        </p>
        {/* 遷移先・文言・計測の資格は、どれも examFromColumnSlug で決める(2026-12-11 に揃えた)。
            資格別 LP の有無は studioCtaFor の中で出し分ける。 */}
        <StudioLink
          href={studioCta.href}
          placement="column_footer"
          exam={examFromColumnSlug(slug) ?? undefined}
          className="text-xs font-bold inline-flex items-center gap-1 no-underline"
          style={{ color: "var(--c-chizai)" }}
        >
          {studioCta.linkLabel}
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </StudioLink>
      </aside>

      <nav className="mt-6">
        <SiteLink href="/column/" className="text-sm text-slate-500 no-underline hover:underline">← コラム一覧に戻る</SiteLink>
      </nav>
    </article>
  );
}

/** 本文を最初の h2 の前で分け、その間に1問のカードを置く。h2 が無ければ本文の後ろに置く */
function InlineQuestionBody({
  html,
  q,
}: {
  html: string;
  q: NonNullable<Awaited<ReturnType<typeof getInlineQuestion>>>;
}) {
  const at = html.indexOf("<h2");
  const head = at > 0 ? html.slice(0, at) : html;
  const rest = at > 0 ? html.slice(at) : "";
  return (
    <>
      <section className="prose max-w-none" dangerouslySetInnerHTML={{ __html: head }} />
      <InlineQuestion q={q} />
      {rest && <section className="prose max-w-none" dangerouslySetInnerHTML={{ __html: rest }} />}
    </>
  );
}
