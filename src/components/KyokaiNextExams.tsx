/**
 * 「次に受けるなら」カード。東商の資格のページに、内容が近い協会の試験を2〜3つ出す。2026-12-09 追加。
 * 2026-12-12: 協会の試験どうし・国家試験などの資格のページにも出す(組み合わせは lib/kyokai-next.ts)。
 * 組み合わせと理由は lib/kyokai-next.ts。日付は lib/exam-dates.ts から出すので古くならない。
 *
 * - 主はサイト内のドリルへのリンク(CrossExamLink)。
 * - 申込受付中で、A8 の申込リンク(applyHref)がある資格だけ「協会公式サイトで申し込む」を広告表示つきで添える
 *   (協会の試験の申込は SMART の成果=試験申込10%)。
 * - 申込受付中の資格を上に並べる。
 * - "use client" は付けない。サーバーのページでも、模試の結果画面(クライアント)でもそのまま使える。
 */
import AffiliateLink from "@/components/AffiliateLink";
import CrossExamLink from "@/components/CrossExamLink";
import { EXAM_AFFILIATE } from "@/lib/affiliate-links";
import {
  CCM_EXAMS,
  EXAMS_BY_SLUG,
  HAD_EXAMS,
  formatMdJa,
  formatYmdJa,
  nextApplyDeadline,
  nextExam,
  type UpcomingExam,
} from "@/lib/exam-dates";
import { KYOKAI_NEXT } from "@/lib/kyokai-next";
import type { ExamSlug } from "@/lib/study-progress";

// had・ccm は EXAMS_BY_SLUG に入っていない(カレンダー等への影響を避けて、ここだけで補う)
const EXTRA_EXAMS: Record<string, UpcomingExam[]> = { had: HAD_EXAMS, ccm: CCM_EXAMS };

export default function KyokaiNextExams({
  exam,
  placement,
  heading = "次に受けるなら、この試験も近い内容です",
  className = "mb-10",
}: {
  exam: ExamSlug;
  placement: string;
  heading?: string;
  className?: string;
}) {
  const targets = KYOKAI_NEXT[exam];
  if (!targets || targets.length === 0) return null;

  const rows = targets
    .map((t) => {
      const exams = EXAMS_BY_SLUG[t.slug] ?? EXTRA_EXAMS[t.slug] ?? [];
      const open = nextApplyDeadline(exams);
      const next = open ?? nextExam(exams);
      const aff = EXAM_AFFILIATE[t.slug];
      const applyHref = open && aff?.applyHref ? aff.applyHref : undefined;
      return { t, open, next, applyHref, applyPixel: applyHref ? aff.applyPixel : undefined };
    })
    .sort((a, b) => Number(!!b.open) - Number(!!a.open));

  const pixel = rows.find((r) => r.applyPixel)?.applyPixel;
  const pl = `${placement}_${exam}`;

  return (
    <section className={className} aria-label="次に受けるなら">
      <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-3 font-serif">{heading}</h2>
      <div className="card p-4 space-y-4">
        {rows.map(({ t, open, next, applyHref }) => (
          <div key={t.slug} className="text-sm leading-relaxed border-b border-[color:var(--c-border)] last:border-b-0 pb-3 last:pb-0">
            <p className="font-bold text-[color:var(--c-ink)]">
              <CrossExamLink href={t.path} from={exam} to={t.slug} placement={pl} className="underline hover:no-underline">
                {t.name}
              </CrossExamLink>
            </p>
            <p className="text-[color:var(--c-text-sub)] mt-0.5">{t.reason}</p>
            {next && (
              <p className="text-xs text-[color:var(--c-text-sub)] mt-1">
                次回 {formatYmdJa(next.date)}
                {open?.applyEnd && <>　申込締切 <strong className="text-[color:var(--c-ink)]">{formatMdJa(open.applyEnd)}</strong></>}
              </p>
            )}
            <div className="mt-1.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
              <CrossExamLink href={t.path} from={exam} to={t.slug} placement={pl} className="text-blue-700 hover:underline font-medium">
                無料の問題を解いてみる →
              </CrossExamLink>
              {applyHref && (
                <span className="inline-flex items-baseline gap-1.5">
                  <span className="tracking-wider border border-[color:var(--c-border)] px-1 py-0.5 rounded text-[10px] text-[color:var(--c-text-sub)]">広告</span>
                  <AffiliateLink href={applyHref} course={t.slug} placement={pl} className="text-blue-700 hover:underline">
                    協会公式サイトで申し込む →
                  </AffiliateLink>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      {pixel && <img width={1} height={1} src={pixel} alt="" style={{ position: "absolute", border: 0 }} />}
    </section>
  );
}
