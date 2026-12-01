import type { ReactNode } from "react";
import SiteLink from "@/components/SiteLink";
import AnswerReveal from "@/components/QuestionAnswer";
import { HONBAN_CERTS, getAllHonbanQuestions, type HonbanQuestion } from "@/lib/honban-questions";

/**
 * 本番レベル問題集の1問のページ。全資格で使い回す。2026-11-30 追加。
 * 学習履歴(メダル・復習ドリル)には残さない: 履歴は基礎編のスラッグを前提にしているため、
 * AnswerReveal に questionSlug を渡していない。
 */
export default async function HonbanQuestionPage({
  certId,
  q,
  courseAd,
}: {
  certId: string;
  q: HonbanQuestion;
  courseAd?: ReactNode;
}) {
  const cert = HONBAN_CERTS[certId];
  const all = await getAllHonbanQuestions(certId);
  const idx = all.findIndex((x) => x.slug === q.slug);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx < all.length - 1 ? all[idx + 1] : null;
  const base = `/${cert.id}/honban`;

  return (
    <article className={`${cert.themeClass} pb-16`}>
      <nav className="breadcrumb text-xs text-[color:var(--c-text-sub)] mb-4 flex flex-wrap gap-1">
        <SiteLink href="/">ホーム</SiteLink><span>/</span>
        <SiteLink href={`/${cert.id}/`}>{cert.name}</SiteLink><span>/</span>
        <SiteLink href={`${base}/`}>本番レベル問題集</SiteLink><span>/</span>
        <span className="text-[color:var(--c-ink)]">問{q.questionNumber}</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-[color:var(--c-ink)] mb-3 leading-tight font-serif">
        本番レベル 問{q.questionNumber}｜{q.title}
      </h1>
      <div className="w-12 h-1 mb-4" style={{ background: "var(--c-accent)" }}></div>

      <div className="flex flex-wrap gap-2 mb-6 items-center">
        <span className="text-xs px-2 py-1 rounded-full font-medium bg-[color:var(--c-surface)] text-[color:var(--c-ink)] border border-[color:var(--c-border)]">
          {q.field}
        </span>
        {q.format && <span className="text-xs px-2 py-1 rounded-full font-medium bg-red-100 text-red-800">{q.format}</span>}
        <span className="text-xs text-[color:var(--c-text-sub)]">{idx + 1}/{all.length}問</span>
      </div>

      <section className="card p-5 mb-6" style={{ borderLeft: "4px solid var(--c-accent)" }}>
        <h2 className="text-sm font-bold mb-3 text-[color:var(--c-ink)]">問題文</h2>
        <p className="text-sm text-[color:var(--c-text)] leading-relaxed whitespace-pre-wrap">{q.questionText}</p>
      </section>

      <AnswerReveal
        nextHref={next ? `${base}/q/${next.slug}/` : undefined}
        nextLabel={next ? `次の問題（問${next.questionNumber}）へ` : undefined}
        choices={q.choices}
        correctAnswer={q.correctAnswer}
        explanationHtml={q.content}
        exam={cert.exam}
        courseAd={courseAd}
      />

      {(q.basis || q.checked) && (
        <p className="text-xs text-[color:var(--c-text-sub)] mt-6 leading-relaxed">
          {q.basis && <>根拠: {q.basis}</>}
          {q.checked && <>（{q.checked} に現行の内容を確認）</>}
        </p>
      )}

      <nav className="mt-8 flex justify-between items-center pt-4 border-t border-[color:var(--c-border)]">
        {prev ? (
          <SiteLink href={`${base}/q/${prev.slug}/`} className="text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-accent)]">← 問{prev.questionNumber}</SiteLink>
        ) : <span />}
        <SiteLink href={`${base}/`} className="text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-accent)]">一覧</SiteLink>
        {next ? (
          <SiteLink href={`${base}/q/${next.slug}/`} className="text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-accent)]">問{next.questionNumber} →</SiteLink>
        ) : <span />}
      </nav>
    </article>
  );
}
