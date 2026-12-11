/**
 * ユーキャンの講座リンク(2本目)。2026-12-11 追加。
 * 既に他社の講座広告がある資格の *CourseAd の中に、横に足す形で出す。
 * リンクは src/lib/affiliate-links.ts の EXAM_AFFILIATE[exam].ucanHref を唯一の出典とする。
 * 未設定の資格や show=false(合格率の数値を書いた面。lib/ucan-policy.ts)では何も出さない。
 * A8 の商品リンクなのでインプレッション用の 1x1 gif は無い。
 */
import AffiliateLink from "@/components/AffiliateLink";
import { EXAM_AFFILIATE } from "@/lib/affiliate-links";
import type { ExamSlug } from "@/lib/study-progress";

export default function UcanCourseLink({
  exam,
  placement = "course_ad",
  show = true,
}: {
  exam: ExamSlug;
  placement?: string;
  show?: boolean;
}) {
  const target = EXAM_AFFILIATE[exam];
  if (!show || !target.ucanHref) return null;
  return (
    <AffiliateLink href={target.ucanHref} course={`${exam}_ucan`} placement={placement}>
      {target.ucanLabel ?? "ユーキャンの講座を見る"} →
    </AffiliateLink>
  );
}
