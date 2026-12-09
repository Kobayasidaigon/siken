import SiteLink from "@/components/SiteLink";
import KyokaiNextExams from "@/components/KyokaiNextExams";
import { getAllFukushi2Slugs, getFukushi2Question, getFukushi2QuestionsByField } from "@/lib/fukushi2-questions";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import AnswerReveal from "@/components/QuestionAnswer";
import BookmarkButton from "@/app/q/[slug]/BookmarkButton";
import Fukushi2CourseAd from "@/components/Fukushi2CourseAd";
import { pageMetadata } from "@/lib/page-metadata";

const fieldSlugMap: Record<string, string> = {
  "高齢社会と住環境整備": "society",
  "相談援助と連携": "consultation",
  "障害とリハビリテーション": "rehabilitation",
  "疾患・障害別の特性": "disease",
  "住環境整備の基本技術": "basic",
  "場所別の住環境整備": "place",
  "福祉用具": "equipment",
  "介護保険と住宅改修": "kaigohoken",
  "関連法制度・施策": "law",
};

export async function generateStaticParams() {
  return getAllFukushi2Slugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const q = await getFukushi2Question(slug);
  if (!q) return {};
  return pageMetadata({
    path: `/fukushi2/q/${slug}/`,
    title: q.title,
    description: q.description,
    // 問題ページは検索の入口にしない(資格トップ・分野・コラムに寄せる)。経緯は CHANGELOG 2026-09-25
    noindex: true,
  });
}

export default async function Fukushi2QuestionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = await getFukushi2Question(slug);
  if (!q) notFound();

  const fieldQuestions = await getFukushi2QuestionsByField(q.field);
  const idx = fieldQuestions.findIndex((x) => x.slug === slug);
  const fieldIndex = idx + 1;
  const fieldTotal = fieldQuestions.length;
  const prevQ = idx > 0 ? fieldQuestions[idx - 1] : null;
  const nextQ = idx < fieldQuestions.length - 1 ? fieldQuestions[idx + 1] : null;
  const fieldSlug = fieldSlugMap[q.field] || "";

  const difficultyLabel = { A: "易しい", B: "標準", C: "難しい" }[q.difficulty];
  const difficultyColor = { A: "bg-green-100 text-green-800", B: "bg-amber-100 text-amber-800", C: "bg-red-100 text-red-800" }[q.difficulty];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: q.title,
    about: { "@type": "Thing", name: "福祉住環境コーディネーター検定試験2級" },
    educationalLevel: q.difficulty === "A" ? "beginner" : q.difficulty === "B" ? "intermediate" : "advanced",
    hasPart: [{
      "@type": "Question",
      name: q.questionText,
      acceptedAnswer: { "@type": "Answer", text: q.choices[q.correctAnswer - 1] },
      suggestedAnswer: q.choices.filter((_, i) => i !== q.correctAnswer - 1).map((c) => ({ "@type": "Answer", text: c })),
    }],
  };

  return (
    <article className="theme-fukushi pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="breadcrumb text-xs text-[color:var(--c-text-sub)] mb-4 flex flex-wrap gap-1">
        <SiteLink href="/">ホーム</SiteLink><span>/</span>
        <SiteLink href="/fukushi2/">福祉住環境コーディネーター2級</SiteLink><span>/</span>
        {fieldSlug && <><SiteLink href={`/fukushi2/field/${fieldSlug}/`}>{q.field}</SiteLink><span>/</span></>}
        <span className="text-[color:var(--c-ink)]">問{fieldIndex}</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-[color:var(--c-ink)] mb-3 leading-tight font-serif">{q.title}</h1>
      <div className="w-12 h-1 mb-4" style={{ background: "var(--c-fukushi)" }}></div>

      <div className="flex flex-wrap gap-2 mb-6 items-center">
        <span
          className="text-xs px-2 py-1 rounded-full font-medium"
          style={{ background: "var(--c-fukushi-soft)", color: "var(--c-fukushi-ink)" }}
        >
          {q.field} 問{fieldIndex}/{fieldTotal}
        </span>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${difficultyColor}`}>難易度{q.difficulty}（{difficultyLabel}）</span>
        <BookmarkButton exam="fukushi2" questionSlug={slug} />
      </div>

      <section className="card p-5 mb-6" style={{ borderLeft: "4px solid var(--c-fukushi)" }}>
        <h2 className="text-sm font-bold mb-3" style={{ color: "var(--c-fukushi-ink)" }}>問題文</h2>
        <p className="text-sm text-[color:var(--c-text)] leading-relaxed whitespace-pre-wrap">{q.questionText}</p>
      </section>

      <AnswerReveal nextHref={nextQ ? `/fukushi2/q/${nextQ.slug}/` : undefined} nextLabel={nextQ ? `次の問題（問${idx + 2}）へ` : undefined} choices={q.choices} correctAnswer={q.correctAnswer} explanationHtml={q.content} exam="fukushi2" questionSlug={slug} courseAd={<Fukushi2CourseAd placement="question_result" />} />

      <nav className="mt-8 flex justify-between items-center pt-4 border-t border-[color:var(--c-border)]">
        {prevQ ? (
          <SiteLink href={`/fukushi2/q/${prevQ.slug}/`} className="text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-fukushi)]">← 問{idx}</SiteLink>
        ) : <span />}
        {fieldSlug && (
          <SiteLink href={`/fukushi2/field/${fieldSlug}/`} className="text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-fukushi)]">
            {q.field}の一覧
          </SiteLink>
        )}
        {nextQ ? (
          <SiteLink href={`/fukushi2/q/${nextQ.slug}/`} className="text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-fukushi)]">問{idx + 2} →</SiteLink>
        ) : <span />}
      </nav>

      {/* 東商の利用者を、内容が近い協会の試験へ(2026-12-09。lib/kyokai-next.ts) */}
      <KyokaiNextExams exam="fukushi2" placement="question" className="mt-10" />
    </article>
  );
}
