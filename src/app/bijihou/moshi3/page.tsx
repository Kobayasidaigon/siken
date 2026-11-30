import SiteLink from "@/components/SiteLink";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import {
  BIJIHOU_MOSHI_3,
  BIJIHOU_MOSHI_3_OX,
  BIJIHOU_MOSHI3_PASS_COUNT,
  BIJIHOU_MOSHI3_TIME_LIMIT_MIN,
} from "@/lib/bijihou-moshi3";
import MoshiExam, { type MoshiQuestion } from "@/components/MoshiExam";

export const metadata: Metadata = pageMetadata({
  path: "/bijihou/moshi3/",
  title: "ビジネス実務法務検定3級 本番レベル模試（無料）｜○×30問＋設例・個数・組合せ20問・90分",
  description:
    "ビジネス実務法務検定3級の本番レベル模擬試験。○×30問と、設例・記述の組合せ・個数・空欄の語句の組合せ・「適切でないもの」を入れた選択式20問の計50問を、本試験と同じ90分・70点合格の基準で解けます。全問解説・分野別の弱点分析つき。無料・登録不要。",
});

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default function BijihouMoshi3Page() {
  // ○×30問 → 選択式20問(適切でないもの・組合せ・穴埋め・設例の順)。各2点。
  const questions: MoshiQuestion[] = [
    ...BIJIHOU_MOSHI_3_OX.map((o) => ({
      slug: o.id,
      questionText: `次の記述は正しいか、誤っているか。\n\n${o.statement}`,
      choices: ["正しい", "誤っている"],
      format: "ox" as const,
      correctAnswer: o.answer ? 1 : 2,
      field: o.field,
      explanationHtml: `<p>${escapeHtml(o.explain)}</p>`,
      noLink: true,
    })),
    ...BIJIHOU_MOSHI_3.map((q) => ({
      slug: q.id,
      questionText: q.questionText,
      choices: q.choices,
      correctAnswer: q.correctAnswer,
      field: q.field,
      explanationHtml: `<p>${escapeHtml(q.explain)}</p>`,
      noLink: true,
    })),
  ];

  return (
    <div className="theme-kashikin pb-16">
      <nav className="breadcrumb text-xs text-[color:var(--c-text-sub)] mb-4 flex gap-1">
        <SiteLink href="/">ホーム</SiteLink><span>/</span>
        <SiteLink href="/bijihou/">ビジネス実務法務検定3級</SiteLink><span>/</span>
        <span className="text-[color:var(--c-ink)]">本番レベル模試</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-[color:var(--c-ink)] mb-2 font-serif">
        本番レベル模試
      </h1>
      <div className="w-12 h-1 mb-5" style={{ background: "var(--c-accent)" }}></div>

      <p className="text-sm text-[color:var(--c-text)] leading-relaxed mb-5 max-w-2xl">
        練習問題と第1回・第2回の模試（基礎編）で知識を固めた方のための、<strong>本試験の形式に寄せた</strong>模擬試験です。
        ○×を30問に増やし、選択式には<strong>会社や人物が登場する設例、記述の組合せ、「適切なものはいくつあるか」、空欄に入る語句の組合せ、「適切でないもの」を選ぶ問題</strong>を入れています。
        数字・主体・要件の1か所だけを変えた記述や、改正点・例外まで問う内容にしてあります。
        一つひとつの記述の正誤を正確に判断できないと解けない作りです。
      </p>

      <div className="card p-5 mb-6 text-sm text-[color:var(--c-text-sub)] space-y-2 max-w-2xl">
        <p><span className="font-bold text-[color:var(--c-ink)]">出題数</span>　50問×2点＝100点満点（○×30問＋選択式20問）</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">選択式の内訳</span>　適切でないもの4問、個数3問、記述の組合せ5問、空欄の語句の組合せ3問、設例5問</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">制限時間</span>　{BIJIHOU_MOSHI3_TIME_LIMIT_MIN}分（自動採点）＝本試験と同じ</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　70点（50問中{BIJIHOU_MOSHI3_PASS_COUNT}問）以上＝本試験と同じ</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　無料・登録不要</p>
      </div>

      <MoshiExam
        exam="bijihou"
        round={3}
        sessionKey="shikakumon-bijihou-moshi3-v1"
        questions={questions}
        timeLimitMin={BIJIHOU_MOSHI3_TIME_LIMIT_MIN}
        passCount={BIJIHOU_MOSHI3_PASS_COUNT}
        passLabel="70点（50問中35問）以上"
        choiceLabel="○×+4肢択一"
        questionPathPrefix="/bijihou/q/"
        topPath="/bijihou/"
        pointsPerQuestion={2}
        sharePath="/bijihou/moshi3/"
        shareName="ビジネス実務法務検定3級 本番レベル模試"
      />

      <p className="text-xs text-[color:var(--c-text-sub)] mt-8 max-w-2xl leading-relaxed">
        ※公式に公表されているのは「多肢選択式・90分・100点満点・70点以上で合格」までで、本試験（IBT/CBT）の問題数・出題形式の内訳・配点は公開されていません。
        本模試の問題数と ○×・選択式の比率は受験者の体験談をもとにした推定で、選択式の内訳（設例5問など）は当サイトが決めた配分です。実際の試験と異なる場合があります。
        当サイトで作成したオリジナル問題で、実際の試験問題の転載ではありません。合格判定はあくまで学習の目安です。
        まず知識を固めたい方は<SiteLink href="/bijihou/" className="underline hover:no-underline">練習問題</SiteLink>と
        <SiteLink href="/bijihou/moshi/" className="underline hover:no-underline">模擬試験 第1回</SiteLink>からどうぞ。
      </p>
    </div>
  );
}
