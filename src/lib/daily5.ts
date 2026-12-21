/**
 * 「今日の5問」。2026-12-19 追加。
 *
 * 資格トップに、日本時間の0時で入れ替わる5問を出す。会員登録なし、記録は端末(localStorage)だけ。
 * 目的は再訪(翌日・7日以内にまた来てもらう)。効果の測り方は docs/daily5.md。
 *
 * 出題のしくみ(問題の読み込みは lib/daily5-data.ts):
 *   - 基礎編の問題を、資格ごとに決まった順番(分野が偏らないよう分野ごとに混ぜて交互に並べる)に並べ、
 *     5問ずつの「枠」に切る。日付から枠の番号を決める(全員が同じ日に同じ5問)。
 *   - 枠を一巡するまで(200問なら40日)同じ問題は出ない。これで「同じ問題の連続出題」を抑える。
 *   - 問題を足すと枠の数が変わり並びもずれるが、ページと問題データは同じビルドで作るので食い違わない。
 *
 * このファイルはクライアントからも読むので、fs を使わない。
 */
import type { ExamSlug } from "./study-progress";

/** 「今日の5問」を出す資格。2026-12-19 はアクセスの多い3資格(GA4 の表示回数 上位3)から試す */
export const DAILY5_EXAMS = ["fukushi2", "bijihou", "eco"] as const satisfies readonly ExamSlug[];
export type Daily5Exam = (typeof DAILY5_EXAMS)[number];

export const DAILY5_SIZE = 5;

export function isDaily5Exam(exam: string): exam is Daily5Exam {
  return (DAILY5_EXAMS as readonly string[]).includes(exam);
}

/** 日本時間の今日 "YYYY-MM-DD" */
export function todayJst(nowMs: number = Date.now()): string {
  return new Date(nowMs + 9 * 3600_000).toISOString().slice(0, 10);
}

export function addDays(ymd: string, days: number): string {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

/** a から b まで何日か(b が後なら正) */
export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / 86_400_000);
}

/** その日の枠の番号(0 〜 slotCount-1) */
export function slotFor(ymd: string, slotCount: number): number {
  if (slotCount <= 0) return 0;
  const n = daysBetween("2026-01-01", ymd);
  return ((n % slotCount) + slotCount) % slotCount;
}

/** 問題データの置き場所(静的に作る。app/api/daily5/[exam]/[slot]/route.ts) */
export function daily5DataUrl(exam: Daily5Exam, slot: number): string {
  return `/api/daily5/${exam}/${slot}/`;
}

/** 枠の中の1問(クライアントへ送る形) */
export interface Daily5Question {
  slug: string;
  field: string;
  questionText: string;
  choices: string[];
  correctAnswer: number;
  /** 解説(HTML。問題ページと同じもの) */
  content: string;
}

// ---------------------------------------------------------------------------
// 端末の記録
// ---------------------------------------------------------------------------

const STORAGE_KEY = "shikakumon-daily5-v1";
/** 日ごとの成績を残す日数(画面に出すのは直近7日) */
const KEEP_DAYS = 7;

export interface Daily5DayRecord {
  correct: number;
  size: number;
}

export interface Daily5ExamRecord {
  /** "YYYY-MM-DD" → その日の1回目の成績(2回目以降は記録を変えない) */
  days: Record<string, Daily5DayRecord>;
  /** 最後に5問を解き終えた日 */
  last?: string;
  /** last の日までの連続日数 */
  streak?: number;
}

type Daily5Store = Partial<Record<Daily5Exam, Daily5ExamRecord>>;

function loadStore(): Daily5Store {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? (parsed as Daily5Store) : {};
  } catch {
    return {};
  }
}

function saveStore(s: Daily5Store): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    /* 容量超過・プライベートモード。記録できなくても解くことはできる */
  }
}

export function loadDaily5(exam: Daily5Exam): Daily5ExamRecord {
  const r = loadStore()[exam];
  if (!r || typeof r !== "object") return { days: {} };
  return {
    days: r.days && typeof r.days === "object" ? r.days : {},
    last: typeof r.last === "string" ? r.last : undefined,
    streak: typeof r.streak === "number" ? r.streak : undefined,
  };
}

/** 今日の時点で続いている連続日数。昨日も今日も解いていなければ 0 */
export function currentStreak(r: Daily5ExamRecord, today: string): number {
  if (!r.last || !r.streak) return 0;
  const gap = daysBetween(r.last, today);
  return gap === 0 || gap === 1 ? r.streak : 0;
}

/**
 * 5問を解き終えたときに呼ぶ。その日の1回目だけ成績と連続日数を進める。
 * 戻り値の gapDays は前回解き終えた日から何日空いたか(初めてなら 0、同じ日の2回目も 0)。
 */
export function recordDaily5(
  exam: Daily5Exam,
  today: string,
  correct: number,
  size: number
): { streak: number; gapDays: number; first: boolean } {
  const store = loadStore();
  const r = loadDaily5(exam);
  if (r.days[today]) {
    return { streak: currentStreak(r, today), gapDays: 0, first: false };
  }
  const gapDays = r.last ? daysBetween(r.last, today) : 0;
  const streak = r.last && gapDays === 1 ? (r.streak ?? 0) + 1 : 1;
  const days: Record<string, Daily5DayRecord> = { ...r.days, [today]: { correct, size } };
  const oldest = addDays(today, -(KEEP_DAYS - 1));
  for (const d of Object.keys(days)) if (d < oldest) delete days[d];
  store[exam] = { days, last: today, streak };
  saveStore(store);
  return { streak, gapDays, first: true };
}

/** 直近7日(6日前 → 今日)の成績。解いていない日は null */
export function last7Days(r: Daily5ExamRecord, today: string): { date: string; record: Daily5DayRecord | null }[] {
  return Array.from({ length: KEEP_DAYS }, (_, i) => {
    const date = addDays(today, i - (KEEP_DAYS - 1));
    return { date, record: r.days[date] ?? null };
  });
}

/** 学習履歴の削除(lib/clear-learning-data.ts)から呼ぶ。資格を指定すればその資格の分だけ */
export function clearDaily5Records(exam?: ExamSlug): void {
  if (typeof window === "undefined") return;
  try {
    if (!exam) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }
    const store = loadStore();
    if (!isDaily5Exam(exam) || !store[exam]) return;
    delete store[exam];
    saveStore(store);
  } catch {
    /* 消せなくても学習履歴の本体は消えている */
  }
}
