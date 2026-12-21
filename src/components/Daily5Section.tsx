import Daily5 from "@/components/Daily5";
import type { Daily5Exam } from "@/lib/daily5";
import { daily5SlotCount } from "@/lib/daily5-data";
import { EXAM_LIST } from "@/lib/study-progress";

/**
 * 資格トップに置く「今日の5問」(サーバー側で枠の数を数えて渡す)。2026-12-19 追加。lib/daily5.ts を参照。
 */
export default async function Daily5Section({ exam, honbanHref }: { exam: Daily5Exam; honbanHref?: string }) {
  const e = EXAM_LIST.find((x) => x.slug === exam);
  if (!e) return null;
  const slotCount = await daily5SlotCount(exam);
  if (slotCount === 0) return null;
  return (
    <Daily5
      exam={exam}
      examName={e.name}
      slotCount={slotCount}
      questionPathPrefix={e.questionPathPrefix}
      honbanHref={honbanHref}
    />
  );
}
