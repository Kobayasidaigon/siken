import SiteLink from "@/components/SiteLink";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  BIJIMANE_MOSHI_3,
  BIJIMANE_MOSHI3_PASS_COUNT,
  BIJIMANE_MOSHI3_PASS_POINTS,
  BIJIMANE_MOSHI3_TIME_LIMIT_MIN,
} from "@/lib/bijimane-moshi3";
import MoshiExam, { type MoshiQuestion } from "@/components/MoshiExam";

export const metadata: Metadata = pageMetadata({
  path: "/bijimane/moshi3/",
  title: "ビジネスマネジャー検定 本番レベル模試（無料）｜組合せ・個数・計算つき40問・90分",
  description:
    "ビジネスマネジャー検定の本番レベル模擬試験。記述の正誤の組合せ・「いくつあるか」・事例・計算を入れた40問（100点満点）を、本試験と同じ90分・70点合格の基準で解けます。全問解説・分野別の弱点分析つき。無料・登録不要。",
});

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default function BijimaneMoshi3Page() {
  // 前半20問は各3点、後半20問は各2点(当サイトが決めた配点)。
  const questions: MoshiQuestion[] = BIJIMANE_MOSHI_3.map((q) => ({
    slug: q.id,
    questionText: q.questionText,
    choices: q.choices,
    correctAnswer: q.correctAnswer,
    field: q.field,
    explanationHtml: `<p>${escapeHtml(q.explain)}</p>`,
    points: q.points,
    noLink: true,
  }));

  return (
    <div className="theme-bijimane pb-16">
      <nav className="breadcrumb text-xs text-[color:var(--c-text-sub)] mb-4 flex gap-1">
        <SiteLink href="/">ホーム</SiteLink><span>/</span>
        <SiteLink href="/bijimane/">ビジネスマネジャー検定</SiteLink><span>/</span>
        <span className="text-[color:var(--c-ink)]">本番レベル模試</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-[color:var(--c-ink)] mb-2 font-serif">
        本番レベル模試
      </h1>
      <div className="w-12 h-1 mb-5" style={{ background: "var(--c-accent)" }}></div>

      <p className="text-sm text-[color:var(--c-text)] leading-relaxed mb-5 max-w-2xl">
        練習問題と第1回・第2回の模試（基礎編）で知識を固めた方のための、<strong>本試験の形式に寄せた</strong>模擬試験です。
        <strong>記述の正誤の組合せ、「適切なものはいくつあるか」、職場の事例、損益分岐点や財務指標の計算</strong>を入れています。
        労働時間・ハラスメント・個人情報・委託取引などの法律は、2026年12月に現行の条文で確かめた内容で出題しています。
        一つひとつの記述の正誤を正確に判断できないと解けない作りです。
      </p>

      <div className="card p-5 mb-6 text-sm text-[color:var(--c-text-sub)] space-y-2 max-w-2xl">
        <p><span className="font-bold text-[color:var(--c-ink)]">出題数</span>　40問＝100点満点（前半20問×3点＋後半20問×2点）</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">形式の内訳</span>　組合せ25問、個数7問、適切でないもの6問、計算2問（組合せと適切でないものにも計算が1問ずつあります）</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">制限時間</span>　{BIJIMANE_MOSHI3_TIME_LIMIT_MIN}分（自動採点）＝本試験と同じ</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　{BIJIMANE_MOSHI3_PASS_POINTS}点以上＝本試験と同じ</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　無料・登録不要</p>
      </div>

      <MoshiExam
        exam="bijimane"
        round={3}
        sessionKey="shikakumon-bijimane-moshi3-v1"
        questions={questions}
        timeLimitMin={BIJIMANE_MOSHI3_TIME_LIMIT_MIN}
        passCount={BIJIMANE_MOSHI3_PASS_COUNT}
        passLabel="70点／100点満点 以上"
        choiceLabel="四肢択一"
        questionPathPrefix="/bijimane/q/"
        topPath="/bijimane/"
        passPoints={BIJIMANE_MOSHI3_PASS_POINTS}
        sharePath="/bijimane/moshi3/"
        shareName="ビジネスマネジャー検定 本番レベル模試"
      />

      <p className="text-xs text-[color:var(--c-text-sub)] mt-8 max-w-2xl leading-relaxed">
        ※本試験（IBT/CBT）は「多肢選択式・90分・100点満点で70点以上合格」と公表されていますが、<strong>問題数・形式ごとの内訳・配点は公式には公表されていません</strong>。
        本模試の40問・配点は受験者の体験談をもとにした推定で、形式ごとの問題数は当サイトが決めた配分です。実際の試験と異なる場合があります。
        マネジメントの理論の問題は、中小企業基盤整備機構（J-Net21）の解説をもとにしており、公式テキストの記述と言い回しが違う場合があります。
        当サイトで作成したオリジナル問題で、実際の試験問題の転載ではありません。合格判定はあくまで学習の目安です。
        1問ずつ解説を読みながら解きたい方は<SiteLink href="/bijimane/honban/" className="underline hover:no-underline">本番レベル問題集</SiteLink>へ、
        まず知識を固めたい方は<SiteLink href="/bijimane/" className="underline hover:no-underline">練習問題</SiteLink>と
        <SiteLink href="/bijimane/moshi/" className="underline hover:no-underline">模擬試験 第1回</SiteLink>からどうぞ。
      </p>
    </div>
  );
}
