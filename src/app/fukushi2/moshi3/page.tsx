import SiteLink from "@/components/SiteLink";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  FUKUSHI2_MOSHI_3,
  FUKUSHI2_MOSHI_3_OX,
  FUKUSHI2_MOSHI3_PASS_POINTS,
  FUKUSHI2_MOSHI3_TIME_LIMIT_MIN,
} from "@/lib/fukushi2-moshi3";
import MoshiExam, { type MoshiQuestion } from "@/components/MoshiExam";

export const metadata: Metadata = pageMetadata({
  path: "/fukushi2/moshi3/",
  title: "福祉住環境コーディネーター2級 本番レベル模試（無料）｜事例・組合せ・図面・計算つき58問・90分",
  description:
    "福祉住環境コーディネーター2級の本番レベル模擬試験。正誤の組合せ・個数・図面・計算・穴埋め・長文の事例問題を入れた58問（○×30問＋四肢択一28問＝100点満点）を、本試験と同じ90分・70点合格の基準で解けます。全問解説・分野別の弱点分析つき。無料・登録不要。",
});

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default function Fukushi2Moshi3Page() {
  // 構成は第1回・第2回と同じ推定(○×30問×1点 → 四肢択一28問=2点×14・3点×14)。
  // 事例問題2問は、受験者の声に合わせて最後に置いている。
  const questions: MoshiQuestion[] = [
    ...FUKUSHI2_MOSHI_3_OX.map((o) => ({
      slug: o.id,
      questionText: `次の記述は正しいか、誤っているか。\n\n${o.statement}`,
      choices: ["正しい", "誤っている"],
      format: "ox" as const,
      correctAnswer: o.answer ? 1 : 2,
      field: o.field,
      explanationHtml: `<p>${escapeHtml(o.explain)}</p>`,
      points: 1,
      noLink: true,
    })),
    ...FUKUSHI2_MOSHI_3.map((q) => ({
      slug: q.id,
      questionText: q.questionText,
      choices: q.choices,
      correctAnswer: q.correctAnswer,
      field: q.field,
      explanationHtml: `<p>${escapeHtml(q.explain)}</p>`,
      points: q.points,
      noLink: true,
      image: q.image,
    })),
  ];

  return (
    <div className="theme-fukushi pb-16">
      <nav className="breadcrumb text-xs text-[color:var(--c-text-sub)] mb-4 flex gap-1">
        <SiteLink href="/">ホーム</SiteLink><span>/</span>
        <SiteLink href="/fukushi2/">福祉住環境コーディネーター2級</SiteLink><span>/</span>
        <span className="text-[color:var(--c-ink)]">本番レベル模試</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-[color:var(--c-ink)] mb-2 font-serif">
        本番レベル模試
      </h1>
      <div className="w-12 h-1 mb-5" style={{ background: "var(--c-accent)" }}></div>

      <p className="text-sm text-[color:var(--c-text)] leading-relaxed mb-5 max-w-2xl">
        練習問題と第1回・第2回の模試（基礎編）で知識を固めた方のための、<strong>本試験の形式と長さに寄せた</strong>模擬試験です。
        受験された方から届いた「問題文が長く読むのに時間がかかる」「最後の2問が事例問題だった」「応用的な問題が多い」という声をもとに、
        <strong>正誤の組合せ・「いくつあるか」・図面・計算・穴埋め・長文の事例問題</strong>を入れています。
        一つひとつの記述の正誤を正確に判断できないと解けない作りです。
      </p>

      <div className="card p-5 mb-6 text-sm text-[color:var(--c-text-sub)] space-y-2 max-w-2xl">
        <p><span className="font-bold text-[color:var(--c-ink)]">出題数</span>　58問＝100点満点（○×30問×1点＋四肢択一14問×2点＋14問×3点）</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">択一の内訳</span>　適切なもの・適切でないもの10問、正誤の組合せ8問、個数3問、図面2問、計算2問、穴埋め1問、事例2問</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">制限時間</span>　{FUKUSHI2_MOSHI3_TIME_LIMIT_MIN}分（自動採点）＝本試験と同じ</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　{FUKUSHI2_MOSHI3_PASS_POINTS}点以上＝本試験と同じ</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　無料・登録不要</p>
      </div>

      <MoshiExam
        exam="fukushi2"
        round={3}
        sessionKey="shikakumon-fukushi2-moshi3-v1"
        questions={questions}
        timeLimitMin={FUKUSHI2_MOSHI3_TIME_LIMIT_MIN}
        passCount={41}
        passLabel="70点／100点満点 以上"
        choiceLabel="○×+四肢択一"
        questionPathPrefix="/fukushi2/q/"
        topPath="/fukushi2/"
        passPoints={FUKUSHI2_MOSHI3_PASS_POINTS}
        sharePath="/fukushi2/moshi3/"
        shareName="福祉住環境コーディネーター2級 本番レベル模試"
      />

      <p className="text-xs text-[color:var(--c-text-sub)] mt-8 max-w-2xl leading-relaxed">
        ※本試験（IBT/CBT）の問題数・出題形式の内訳・配点は公式には公開されていません。本模試の問題数と配点は受験者の体験談をもとにした推定で、
        形式ごとの問題数（組合せ8問・図面2問など）は当サイトが決めた配分です。実際の試験と異なる場合があります。
        当サイトで作成したオリジナル問題で、実際の試験問題の転載ではありません。合格判定はあくまで学習の目安です。
        まず知識を固めたい方は<SiteLink href="/fukushi2/" className="underline hover:no-underline">練習問題</SiteLink>と
        <SiteLink href="/fukushi2/moshi/" className="underline hover:no-underline">模擬試験 第1回</SiteLink>からどうぞ。
      </p>
    </div>
  );
}
