"use client";
/**
 * 別の資格のドリルへのサイト内リンク(クリック計測付き)。2026-12-09 追加。
 * 東商の資格 → 協会の資格への送客(KyokaiNextExams)が効いているかを
 * GA4 の cross_exam_click(from_exam=元の資格, course=行き先, placement)で測る。
 */
import { sendGAEvent } from "@next/third-parties/google";
import SiteLink from "@/components/SiteLink";

export default function CrossExamLink({
  href,
  from,
  to,
  placement,
  className,
  children,
}: {
  href: string;
  from: string;
  to: string;
  placement: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <SiteLink
      href={href}
      className={className}
      onClick={() => {
        try {
          sendGAEvent("event", "cross_exam_click", { from_exam: from, course: to, placement });
        } catch {
          /* GA未ロードでも遷移は妨げない */
        }
      }}
    >
      {children}
    </SiteLink>
  );
}
