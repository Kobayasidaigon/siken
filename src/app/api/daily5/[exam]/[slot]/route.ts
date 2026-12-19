import { DAILY5_EXAMS, isDaily5Exam } from "@/lib/daily5";
import { daily5Slot, daily5SlotCount } from "@/lib/daily5-data";

/**
 * 「今日の5問」の1枠ぶん(5問と解説)を返す。2026-12-19 追加。しくみは lib/daily5.ts。
 * 資格×枠の数だけビルド時に静的に作る(1資格40〜56個、1つ10KB前後)。資格トップの HTML に
 * 全問の解説を埋めると重くなるので、押されたときにその日の枠だけを読みに来る。
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const params: { exam: string; slot: string }[] = [];
  for (const exam of DAILY5_EXAMS) {
    const count = await daily5SlotCount(exam);
    for (let i = 0; i < count; i++) params.push({ exam, slot: String(i) });
  }
  return params;
}

export async function GET(_request: Request, { params }: { params: Promise<{ exam: string; slot: string }> }) {
  const { exam, slot } = await params;
  const n = Number(slot);
  if (!isDaily5Exam(exam) || !Number.isInteger(n) || n < 0 || n >= (await daily5SlotCount(exam))) {
    return Response.json({ error: "not found" }, { status: 404 });
  }
  return Response.json({ exam, slot: n, questions: await daily5Slot(exam, n) });
}
