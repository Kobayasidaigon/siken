"use client";

import SiteLink from "@/components/SiteLink";
/**
 * 模擬試験の受験画面(全資格共通)。
 *
 * /{exam}/mock/ の腕試し(ランダム出題・時間無制限)と違い、こちらは本試験再現:
 * 固定問題・カウントダウン・本試験の合格基準で合否判定。有料化前の需要検証面のため、
 * 開始/完了/時間切れを GA イベントで計測する(判断基準: 4週間で開始30件・完了率50%)。
 *
 * 途中リロード対策として解答状況を localStorage に保存する。制限時間は
 * startedAt 起点の実時間で進む(リロードしても止まらない＝本番と同じ)。
 *
 * - sections: 個人情報保護士のような「課題ごとに70%」の試験用。指定時は
 *   全セクションの基準クリアで合格判定になる。
 * - pointsPerQuestion: ビジ法/福祉住環境のような100点満点試験用の換算点表示。
 * - explanationHtml: 未指定の問題は結果画面で問題ページへのリンクのみ表示
 *   (80問超の試験はページ重量対策で詳解を同梱しない)。
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import AffiliateLink from "@/components/AffiliateLink";
import FreeLeadCTA from "@/components/FreeLeadCTA";
import CareerCTA from "@/components/CareerCTA";
import KyokaiNextExams from "@/components/KyokaiNextExams";
import { EXAM_AFFILIATE } from "@/lib/affiliate-links";
import { decideCtaPriority } from "@/lib/cta-priority";
import { studioMoshiHref } from "@/lib/studio-cta";
import { EXAM_LIST, recordResult, type ExamSlug } from "@/lib/study-progress";
import MoshiFormatFeedback from "@/components/MoshiFormatFeedback";
import MoshiRound2Interest from "@/components/MoshiRound2Interest";
import Moshi2Offer from "@/components/Moshi2Offer";
import MoshiReminderForm from "@/components/MoshiReminderForm";
import { nextExamYmd } from "@/lib/exam-dates";
import { moshi2ProductOf } from "@/lib/moshi2-products";
import StudioLink from "@/components/StudioLink";
import { SHARE_HASHTAGS } from "@/lib/share-hashtags";

export interface MoshiQuestion {
  slug: string;
  questionText: string;
  choices: string[];
  correctAnswer: number; // 1始まり
  points?: number;  // 問別配点(東商IBT型の○×1点/択一2〜3点など)。未指定は pointsPerQuestion
  noLink?: boolean; // 模試専用問題(○×等)は個別問題ページが無いためリンクを出さない
  path?: string; // 問題ページのパス。ほかの級の問題を混ぜる模試(マイナンバー1級)で使う。未指定は questionPathPrefix + slug
  progressExam?: ExamSlug; // 学習履歴に残す資格。未指定は exam
  field: string;
  explanationHtml?: string;
  /** "ox" なら、2つの選択肢(正しい/誤っている)を大きな○×ボタンで出す。2026-11-23 追加 */
  format?: "ox";
  /** 図面の問題で、問題文の下に出す画像(public/ からのパス)。2026-11-30 追加 */
  image?: { src: string; alt: string; width: number; height: number };
}

export interface MoshiSection {
  label: string;     // 例 "課題Ⅰ（個人情報保護の理解）"
  start: number;     // 0始まりの開始index
  count: number;
  passCount: number; // このセクション単独の合格基準(問数)
}

interface Props {
  exam: ExamSlug;
  round: number;
  sessionKey: string;         // localStorage キー(資格・回ごとに一意)
  questions: MoshiQuestion[]; // 固定ペーパー順
  timeLimitMin: number;
  passCount: number;          // 総合の合格基準(問数)
  passLabel: string;          // 例 "70%（30問中21問）以上"
  choiceLabel: string;        // 例 "3肢択一"
  questionPathPrefix: string; // 例 "/chizai/q/"
  topPath: string;            // 例 "/chizai/"
  sections?: MoshiSection[];
  pointsPerQuestion?: number;
  passPoints?: number; // 指定時は問別配点の合計点で合否判定(100点満点70点合格など)
  /** 結果の投稿のリンク先と名前。省略時は topPath + "moshi/" と資格名(生成AIの2級形式のように別ページの模試で使う) */
  sharePath?: string;
  shareName?: string;
}

interface SavedSession {
  startedAt: number;
  answers: (number | null)[];
}

function loadSession(key: string): SavedSession | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const s = JSON.parse(raw) as SavedSession;
    if (typeof s.startedAt !== "number" || !Array.isArray(s.answers)) return null;
    return s;
  } catch {
    return null;
  }
}

function saveSession(key: string, s: SavedSession): void {
  try {
    localStorage.setItem(key, JSON.stringify(s));
  } catch {
    /* quota exceeded etc — silently ignore */
  }
}

function clearSession(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignore */
  }
}

function formatRemaining(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * GA 送信。必ず try/catch で包む。2026-09-07 追加。
 *
 * submit() の GA 送信は submittedRef を立てた後、setResult / clearSession /
 * setPhase("done") より前にある。ここで例外が出ると、採点結果が画面に出ないまま
 * submittedRef だけが立ち、採点ボタンも二度と効かなくなる。
 * この画面は Moshi2Gate 経由で第2回模試にも使われるので、
 * 計測のために答案を落とすことは許容できない。
 */
function track(name: string, params: Record<string, unknown>) {
  try {
    sendGAEvent("event", name, params);
  } catch {
    /* GA未ロードでも受験・採点は妨げない */
  }
}
export default function MoshiExam({
  exam,
  round,
  sessionKey,
  questions,
  timeLimitMin,
  passCount,
  passLabel,
  choiceLabel,
  questionPathPrefix,
  topPath,
  sharePath,
  shareName,
  sections,
  pointsPerQuestion,
  passPoints,
}: Props) {
  const limitMs = timeLimitMin * 60 * 1000;

  const [phase, setPhase] = useState<"intro" | "running" | "done">("intro");
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [idx, setIdx] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [remainingSec, setRemainingSec] = useState(timeLimitMin * 60);
  const [resumable, setResumable] = useState<SavedSession | null>(null);
  const [expiredNote, setExpiredNote] = useState(false);
  const [result, setResult] = useState<{ timeout: boolean; elapsedMin: number } | null>(null);
  const submittedRef = useRef(false);

  // 中断セッションの検出(intro 表示用)。期限切れは破棄して注記だけ出す
  const detectResumable = useCallback(() => {
    const saved = loadSession(sessionKey);
    if (!saved) {
      setResumable(null);
      return;
    }
    if (Date.now() - saved.startedAt < limitMs) {
      setResumable(saved);
    } else {
      clearSession(sessionKey);
      setResumable(null);
      setExpiredNote(true);
    }
  }, [sessionKey, limitMs]);

  useEffect(() => {
    detectResumable();
  }, [detectResumable]);

  // 2026-10-25 追加: /study/ で学習履歴を削除すると途中保存も消える(lib/clear-learning-data.ts)。
  // 戻る操作(bfcache)や別のタブで intro を開いたままだと、消える前の「続きから再開」が残り、押すと解答を書き戻していた。
  // intro の間だけ読み直す(解いている最中に読み直すと、別のタブの内容で自分の解答を上書きしてしまう)。
  useEffect(() => {
    if (phase !== "intro") return;
    const onPageShow = () => detectResumable();
    const onStorage = (e: StorageEvent) => {
      if (e.key === sessionKey || e.key === null) detectResumable();
    };
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("storage", onStorage);
    };
  }, [phase, sessionKey, detectResumable]);

  const isPassed = useCallback(
    (ans: (number | null)[]) => {
      if (sections && sections.length > 0) {
        const sectionsOk = sections.every((sec) => {
          let c = 0;
          for (let i = sec.start; i < sec.start + sec.count; i++) {
            if (ans[i] === questions[i].correctAnswer) c++;
          }
          return c >= sec.passCount;
        });
        if (!sectionsOk) return false;
        if (passPoints == null) return true;
      }
      // 問別配点がある試験(東商IBT型)は合計点で判定
      if (passPoints != null) {
        const pts = questions.reduce(
          (s, q, i) => s + (ans[i] === q.correctAnswer ? (q.points ?? pointsPerQuestion ?? 1) : 0),
          0,
        );
        return pts >= passPoints;
      }
      const score = questions.reduce((s, q, i) => s + (ans[i] === q.correctAnswer ? 1 : 0), 0);
      return score >= passCount;
    },
    [questions, sections, passCount, passPoints, pointsPerQuestion],
  );

  const submit = useCallback(
    (timeout: boolean) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      // 学習履歴へ反映(未解答はスキップ＝腕試しと同じ扱い)
      questions.forEach((q, i) => {
        const sel = answers[i];
        // 模試専用問題(noLink)は問題ページが無いため学習履歴には積まない
        if (sel != null && !q.noLink) recordResult(q.progressExam ?? exam, q.slug, sel === q.correctAnswer);
      });
      const score = questions.reduce(
        (s, q, i) => s + (answers[i] === q.correctAnswer ? 1 : 0),
        0,
      );
      const elapsedMin = startedAt
        ? Math.min(timeLimitMin, Math.round((Date.now() - startedAt) / 60000))
        : timeLimitMin;
      // 出題数は資格・回で30〜100問と幅があり、素点の score だけでは資格をまたいだ
      // 比較も正答率の算出もできなかった。分母(size)と5点刻みに丸めた得点率を併せて送る。
      // score は既存の集計を切らさないため残す。
      track("moshi_complete", {
        exam,
        round,
        score,
        size: questions.length,
        score_bucket: questions.length ? Math.round((score / questions.length) * 20) * 5 : 0,
        passed: isPassed(answers) ? "yes" : "no",
        timeout: timeout ? "yes" : "no",
        minutes: elapsedMin,
      });
      setResult({ timeout, elapsedMin });
      clearSession(sessionKey);
      setPhase("done");
      window.scrollTo({ top: 0 });
    },
    [questions, answers, startedAt, timeLimitMin, exam, round, sessionKey, isPassed],
  );

  // カウントダウン。実時間(startedAt 起点)なのでリロードしても縮み続ける
  useEffect(() => {
    if (phase !== "running" || startedAt == null) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((startedAt + limitMs - Date.now()) / 1000));
      setRemainingSec(left);
      if (left <= 0) submit(true);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [phase, startedAt, limitMs, submit]);

  function start(mode: "new" | "resume") {
    const now = Date.now();
    // 再開は、画面に覚えている内容ではなく保存を読み直して使う。消えていたら(学習履歴の削除・期限切れ)再開しない
    const saved = mode === "resume" ? loadSession(sessionKey) : null;
    if (mode === "resume" && (!saved || now - saved.startedAt >= limitMs)) {
      setResumable(null);
      return;
    }
    if (mode === "resume" && saved) {
      setAnswers(questions.map((_, i) => saved.answers[i] ?? null));
      setStartedAt(saved.startedAt);
      const firstBlank = saved.answers.findIndex((a) => a == null);
      setIdx(firstBlank >= 0 && firstBlank < questions.length ? firstBlank : 0);
    } else {
      const blank = new Array(questions.length).fill(null) as (number | null)[];
      setAnswers(blank);
      setStartedAt(now);
      setIdx(0);
      saveSession(sessionKey, { startedAt: now, answers: blank });
    }
    submittedRef.current = false;
    setResult(null);
    setPhase("running");
    track("moshi_start", { exam, round, mode });
    window.scrollTo({ top: 0 });
  }

  function select(choiceNum: number) {
    setAnswers((prev) => {
      const next = [...prev];
      next[idx] = choiceNum;
      if (startedAt != null) saveSession(sessionKey, { startedAt, answers: next });
      return next;
    });
  }

  function confirmSubmit() {
    const unanswered = answers.filter((a) => a == null).length;
    if (
      unanswered > 0 &&
      !window.confirm(`未解答が${unanswered}問あります。未解答は不正解として採点されます。このまま採点しますか？`)
    ) {
      return;
    }
    submit(false);
  }

  /* ===================== Intro ===================== */
  if (phase === "intro") {
    return (
      <div className="card p-6">
        <h2 className="text-lg font-bold font-serif mb-3" style={{ color: "var(--c-accent-ink)" }}>
          受験上の注意
        </h2>
        <ul className="text-sm text-[color:var(--c-text)] leading-relaxed mb-4 space-y-1.5 list-disc pl-5">
          <li><strong>{questions.length}問・{timeLimitMin}分・{choiceLabel}</strong>です。開始と同時にタイマーが動き出します。</li>
          <li>合格基準は<strong>{passLabel}</strong>。終了後に合否判定と全問の解説が出ます。</li>
          <li>解答中は正解・解説を確認できません。問題番号の一覧からいつでも前の問題に戻れます。</li>
          <li>途中でページを閉じても解答は保存され再開できます。ただし<strong>制限時間は止まりません</strong>(本番と同じ条件です)。</li>
          <li>時間切れになった時点で自動的に採点されます。未解答は不正解扱いです。</li>
        </ul>
        {expiredNote && (
          <p className="text-xs text-amber-700 mb-4">
            前回の途中データは制限時間を過ぎていたため無効になりました。最初からの受験になります。
          </p>
        )}
        {resumable ? (
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => start("resume")} className="btn-accent">
              続きから再開する(残り {formatRemaining(Math.max(0, Math.ceil((resumable.startedAt + limitMs - Date.now()) / 1000)))})→
            </button>
            <button
              onClick={() => {
                clearSession(sessionKey);
                setResumable(null);
                start("new");
              }}
              className="text-sm text-[color:var(--c-text-sub)] underline hover:no-underline"
            >
              破棄して最初から
            </button>
          </div>
        ) : (
          <button onClick={() => start("new")} className="btn-accent">
            試験を開始する({timeLimitMin}分)→
          </button>
        )}
      </div>
    );
  }

  /* ===================== Running ===================== */
  if (phase === "running") {
    const q = questions[idx];
    const selected = answers[idx];
    const answeredCount = answers.filter((a) => a != null).length;
    const isLast = idx === questions.length - 1;
    const timeWarning = remainingSec <= 5 * 60;
    const gridCols = questions.length > 60 ? "grid-cols-10 sm:grid-cols-20" : "grid-cols-10";

    return (
      <div>
        {/* タイマー＋進捗(スクロールしても見えるよう sticky) */}
        <div
          className="sticky top-0 z-10 -mx-4 px-4 py-2 mb-4 border-b border-[color:var(--c-border)]"
          style={{ background: "var(--c-bg)" }}
        >
          <div className="flex items-center justify-between text-sm">
            <span className="text-xs text-[color:var(--c-text-sub)]">
              問 {idx + 1} / {questions.length}　解答済 {answeredCount}
            </span>
            <span
              className="font-bold tabular-nums"
              style={{ color: timeWarning ? "#dc2626" : "var(--c-accent-ink)" }}
            >
              残り {formatRemaining(remainingSec)}
            </span>
          </div>
        </div>

        {/* 問題番号ナビ(マークシート風) */}
        <div className={`grid ${gridCols} gap-1 mb-5`}>
          {questions.map((_, i) => {
            const isCurrent = i === idx;
            const isAnswered = answers[i] != null;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setIdx(i)}
                className="h-7 rounded text-[11px] font-medium border transition-colors"
                style={{
                  background: isAnswered ? "var(--c-accent)" : "var(--c-surface)",
                  color: isAnswered ? "#fff" : "var(--c-text-sub)",
                  borderColor: isCurrent ? "var(--c-accent-ink)" : "var(--c-border)",
                  boxShadow: isCurrent ? "0 0 0 1px var(--c-accent-ink)" : undefined,
                }}
              >
                {i + 1}
              </button>
            );
          })}
        </div>

        <section className="card p-5 mb-6" style={{ borderLeft: "4px solid var(--c-accent)" }}>
          <p className="text-xs text-[color:var(--c-text-sub)] mb-2">{q.field}</p>
          <p className="text-sm text-[color:var(--c-text)] leading-relaxed whitespace-pre-wrap">{q.questionText}</p>
          {q.image && (
            <img
              src={q.image.src}
              alt={q.image.alt}
              width={q.image.width}
              height={q.image.height}
              className="mt-3 w-full max-w-xl h-auto rounded border border-[color:var(--c-border)] bg-white"
            />
          )}
        </section>

        {q.format === "ox" && q.choices.length === 2 ? (
          <div className="grid grid-cols-2 gap-3 mb-6">
            {q.choices.map((choice, i) => {
              const num = i + 1;
              const isSelected = selected === num;
              const color = num === 1 ? "#2563eb" : "#dc2626";
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => select(num)}
                  aria-pressed={isSelected}
                  aria-label={choice}
                  className="rounded-xl border-2 py-4 text-center transition-colors"
                  style={{
                    borderColor: isSelected ? color : "#cbd5e1",
                    background: isSelected ? (num === 1 ? "#dbeafe" : "#fee2e2") : "#fff",
                  }}
                >
                  <span className="block text-4xl font-bold leading-none" style={{ color }}>
                    {num === 1 ? "○" : "×"}
                  </span>
                  <span className="block text-xs mt-1 text-[color:var(--c-text-sub)]">{choice}</span>
                </button>
              );
            })}
          </div>
        ) : (
        <ol className="space-y-2 mb-6">
          {q.choices.map((choice, i) => {
            const num = i + 1;
            const isSelected = selected === num;
            const style = isSelected
              ? "bg-blue-50 border border-blue-300 text-blue-800 font-medium"
              : "bg-slate-50 text-slate-600 border border-transparent cursor-pointer hover:bg-slate-100";
            return (
              <li
                key={i}
                onClick={() => select(num)}
                className={`text-sm px-3 py-2.5 rounded-lg transition-colors flex items-start gap-2 ${style}`}
              >
                <span className="font-bold shrink-0">{num}.</span>
                <span className="flex-1">{choice}</span>
              </li>
            );
          })}
        </ol>
        )}

        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setIdx((v) => Math.max(0, v - 1))}
            disabled={idx === 0}
            className="text-sm text-[color:var(--c-text-sub)] disabled:opacity-40 hover:text-[color:var(--c-accent)]"
          >
            ← 前へ
          </button>
          <div className="flex items-center gap-3">
            {!isLast && (
              <button type="button" onClick={() => setIdx((v) => v + 1)} className="btn-accent">
                次へ →
              </button>
            )}
            <button
              type="button"
              onClick={confirmSubmit}
              className={
                isLast
                  ? "btn-accent"
                  : "text-sm px-3 py-2 rounded-lg border border-[color:var(--c-border)] text-[color:var(--c-text-sub)] hover:text-[color:var(--c-accent)]"
              }
            >
              採点する({answeredCount}/{questions.length})
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ===================== Done (合否判定・詳解) ===================== */
  const score = questions.reduce((s, q, i) => s + (answers[i] === q.correctAnswer ? 1 : 0), 0);
  const pct = Math.round((score / questions.length) * 100);
  const passed = isPassed(answers);
  const passPct = Math.round((passCount / questions.length) * 100);

  const sectionStats = (sections ?? []).map((sec) => {
    let c = 0;
    for (let i = sec.start; i < sec.start + sec.count; i++) {
      if (answers[i] === questions[i].correctAnswer) c++;
    }
    return { ...sec, correct: c, passed: c >= sec.passCount };
  });

  const fieldStats: Record<string, { correct: number; total: number }> = {};
  questions.forEach((q, i) => {
    const fs = fieldStats[q.field] ?? (fieldStats[q.field] = { correct: 0, total: 0 });
    fs.total++;
    if (answers[i] === q.correctAnswer) fs.correct++;
  });
  const fieldsSorted = Object.entries(fieldStats).sort(
    (a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total,
  );
  const weakest = fieldsSorted.find(([, s]) => s.correct < s.total);

  // 第2回オファーの判定用の要約。問別配点の試験(東商IBT型)は点で、それ以外は問数で不足を出す。
  const earnedPoints = questions.reduce(
    (s, q, i) => s + (answers[i] === q.correctAnswer ? (q.points ?? pointsPerQuestion ?? 1) : 0),
    0,
  );
  const fullPoints = questions.reduce((s, q) => s + (q.points ?? pointsPerQuestion ?? 1), 0);
  const offerResult = {
    passed,
    gap: passPoints != null ? passPoints - earnedPoints : passCount - score,
    unit: (passPoints != null ? "点" : "問") as "点" | "問",
    passLine: passPoints ?? passCount,
    scale: passPoints != null ? fullPoints : questions.length,
    worstCategory: weakest?.[0],
    worstPct: weakest ? Math.round((weakest[1].correct / weakest[1].total) * 100) : undefined,
  };

  return (
    <div>
      <section className="card p-6 text-center mb-6">
        {result?.timeout && (
          <p className="text-xs font-bold text-red-600 mb-2">時間切れのため自動採点しました</p>
        )}
        <p className="text-xs text-[color:var(--c-text-sub)] mb-1">あなたの得点</p>
        <p className="text-4xl font-bold font-serif mb-1" style={{ color: "var(--c-accent)" }}>
          {score} <span className="text-2xl text-[color:var(--c-text-sub)]">/ {questions.length}</span>
        </p>
        <p className="text-sm font-bold mb-2" style={{ color: passed ? "#15803d" : "#b45309" }}>
          正答率 {pct}%
          {passPoints != null
            ? `・得点 ${questions.reduce((s, q, i) => s + (answers[i] === q.correctAnswer ? (q.points ?? pointsPerQuestion ?? 1) : 0), 0)}点/${questions.reduce((s, q) => s + (q.points ?? pointsPerQuestion ?? 1), 0)}点`
            : pointsPerQuestion
              ? `・換算 ${score * pointsPerQuestion}点/100点`
              : ""}
        </p>
        <p
          className="inline-block text-sm font-bold px-4 py-1.5 rounded-full"
          style={{
            background: passed ? "#dcfce7" : "#fef3c7",
            color: passed ? "#15803d" : "#b45309",
          }}
        >
          {passed ? "判定: 合格圏" : "判定: あと一歩"}
        </p>
        <p className="text-xs text-[color:var(--c-text-sub)] mt-3">
          合格基準は{passLabel}。所要時間 約{result?.elapsedMin ?? timeLimitMin}分。
          ※この判定はオリジナル問題による目安です。
        </p>
        {/* 結果画面のスクショが広がったときの入口(2026-10-25 追加) */}
        <p className="text-[11px] text-[color:var(--c-text-sub)] mt-2">シカクモン shikakumon.com{sharePath ?? `${topPath}moshi/`}</p>
        {/* 結果のシェア(テキストのみ)。2026-10-25: 宣伝の言い回し(「無料受験中」)と判定の言葉(「合格圏」)を外し、
            資格名を先に書いてサイト名は括弧に下げ、utm を付けた(docs/share-campaign-design.md 案2 の段階0)。
            第2回の結果も同じ文面で、リンク先は第1回(無料)のまま。 */}
        <div className="mt-4">
          <a
            href={`https://x.com/intent/post?text=${encodeURIComponent(
              [
                `${shareName ?? EXAM_LIST.find((e) => e.slug === exam)?.name ?? ""} 模擬試験 第${round}回（シカクモン）`,
                `${questions.length}問中${score}問正解（${pct}%）`,
                ...(SHARE_HASHTAGS[exam] ? [SHARE_HASHTAGS[exam]] : []),
              ].join("\n")
            )}&url=${encodeURIComponent(
              `https://shikakumon.com${sharePath ?? `${topPath}moshi/`}?utm_source=x&utm_medium=social&utm_campaign=moshi_share&utm_content=${exam}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("share_click", { exam, channel: "x", place: "moshi", placement: "moshi_result" })}
            className="inline-block text-xs font-bold border rounded-md px-3 py-1.5 no-underline transition hover:opacity-80"
            style={{ color: "var(--c-accent)", borderColor: "var(--c-accent)" }}
          >
            この結果をXに投稿する
          </a>
        </div>
      </section>

      {/* 本試験経験者への形式アンケート(出題形式の一次情報収集) */}
      <MoshiFormatFeedback exam={exam} round={round} />

      {/* 第2回の案内。第2回がある資格なら受験への導線(2026-11-08 に無料化)、無い資格なら制作判断用のフェイクドア。
          第2回そのものを受けている画面では出さない(round === 1 の条件)。 */}
      {round === 1 &&
        (moshi2ProductOf(exam) ? (
          <Moshi2Offer certId={exam} place="moshi_result" result={offerResult} />
        ) : (
          <MoshiRound2Interest exam={exam} round={round} />
        ))}

      {/* 結果のまとめ + 試験日までの学習リマインド(メール登録)。2026-09-22 追加。
          完了者との再接点をつくる。保存先は Studio の API(lib/moshi-reminder.ts)。
          第2回オファーの直後に置き、オファーの位置(判定の直後)は動かさない。 */}
      {round === 1 && (
        <MoshiReminderForm
          certId={exam}
          certName={EXAM_LIST.find((e) => e.slug === exam)?.name ?? exam}
          round={round}
          score={score}
          result={offerResult}
          topPath={topPath}
          moshi2Path={moshi2ProductOf(exam) ? `/${exam}/moshi2/` : null}
          defaultExamDate={nextExamYmd(exam)}
        />
      )}

      {/* 課題(セクション)別の判定 */}
      {sectionStats.length > 0 && (
        <section className="card p-5 mb-6">
          <h3 className="text-sm font-bold mb-4" style={{ color: "var(--c-accent-ink)" }}>課題別の判定</h3>
          <div className="space-y-3">
            {sectionStats.map((sec) => (
              <div key={sec.label} className="flex items-center justify-between text-sm">
                <span className="text-[color:var(--c-text)]">{sec.label}</span>
                <span className="font-bold" style={{ color: sec.passed ? "#15803d" : "#dc2626" }}>
                  {sec.correct}/{sec.count}(基準 {sec.passCount}) {sec.passed ? "クリア" : "未達"}
                </span>
              </div>
            ))}
          </div>
          <p className="text-xs text-[color:var(--c-text-sub)] mt-3">
            本試験はすべての課題で基準を満たす必要があります。
          </p>
        </section>
      )}

      {/* 分野別の正答率 */}
      <section className="card p-5 mb-6">
        <h3 className="text-sm font-bold mb-4" style={{ color: "var(--c-accent-ink)" }}>分野別の正答率</h3>
        <div className="space-y-3">
          {fieldsSorted.map(([field, s]) => {
            const p = Math.round((s.correct / s.total) * 100);
            return (
              <div key={field}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-[color:var(--c-text)]">{field}</span>
                  <span className="text-[color:var(--c-text-sub)]">{s.correct}/{s.total}・{p}%</span>
                </div>
                <div className="h-2 rounded-full bg-[color:var(--c-bg-alt)] overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${p}%`, background: p >= passPct ? "#15803d" : "#dc2626" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 弱点判定＋送客(最高intent面) */}
      {weakest && (
        <aside className="card p-5 mb-6" style={{ borderLeft: "4px solid var(--c-accent)" }}>
          <p className="text-sm text-[color:var(--c-text)] leading-relaxed mb-3">
            いちばんの弱点は <strong style={{ color: "var(--c-accent-ink)" }}>{weakest[0]}</strong>
            ({weakest[1].correct}/{weakest[1].total}正解)。本試験まで、ここを重点的に固めると得点が伸びます。
          </p>
          <div className="text-xs text-[color:var(--c-text-sub)] flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="tracking-wider border border-[color:var(--c-border)] px-1.5 py-0.5 rounded text-[10px]">広告</span>
            <span>苦手分野を体系的に補うなら</span>
            <FreeLeadCTA exam={exam} placement="moshi_result" />
            <AffiliateLink
              href={EXAM_AFFILIATE[exam].href}
              course={EXAM_AFFILIATE[exam].course}
              placement="moshi_result"
              className="text-blue-700 hover:underline font-medium"
            >
              {EXAM_AFFILIATE[exam].label} →
            </AffiliateLink>
          </div>
          {/* 実施団体が広告主の資格(SMART系)は、申込受付中のときだけ協会申込の導線を添える。
              模試を終えた人が次に取る行動=受験申込がそのまま成果地点になる(2026-09-05) */}
          {EXAM_AFFILIATE[exam].applyHref &&
            ["apply_open", "apply_urgent"].includes(decideCtaPriority(exam).phase) && (
              <div className="mt-3 pt-3 border-t border-[color:var(--c-border)] text-xs text-[color:var(--c-text-sub)] flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="tracking-wider border border-[color:var(--c-border)] px-1.5 py-0.5 rounded text-[10px]">広告</span>
                <span>受験する回を決めたら</span>
                <AffiliateLink
                  href={EXAM_AFFILIATE[exam].applyHref!}
                  course={EXAM_AFFILIATE[exam].course}
                  placement="moshi_result_apply"
                  className="text-blue-700 hover:underline font-medium"
                >
                  {EXAM_AFFILIATE[exam].applyLabel ?? "協会公式サイトで申し込む"} →
                </AffiliateLink>
                {EXAM_AFFILIATE[exam].applyPixel && (
                  <img width={1} height={1} src={EXAM_AFFILIATE[exam].applyPixel} alt="" style={{ position: "absolute", border: 0 }} />
                )}
              </div>
            )}
        </aside>
      )}

      {/* 合格圏の人の次の行動は「資格を仕事に活かす」。転職サービスを1行だけ添える
          (リンク未設定の間は何も出ない。lib/career-links.ts) */}
      {passed && (
        <CareerCTA
          exam={exam}
          placement="moshi_result"
          variant="line"
          lead="本番でも合格したら"
          className="mb-6 px-1 text-xs text-[color:var(--c-text-sub)]"
        />
      )}

      {/* 東商の資格の模試を終えた人へ、内容が近い協会の試験(2026-12-09。lib/kyokai-next.ts)。
          対象外の資格では何も出ない */}
      <KyokaiNextExams exam={exam} placement="moshi_result" heading="次に受けるなら" className="mb-6" />

      {/* Studio 送客。弱点分野が出ていれば、その分野を引き継いで送る
          (着地先で何も入力せずに弱点の問題を作れる状態にする) */}
      <aside className="mb-6 p-4 rounded-lg border border-indigo-200 bg-indigo-50">
        <p className="text-xs font-bold mb-1 text-indigo-900">
          {weakest ? `${weakest[0]}を、いま10問だけ解く` : "間違えた問題だけ、自動で復習"}
        </p>
        <p className="text-xs leading-relaxed mb-2 text-indigo-900/80">
          {weakest
            ? `${weakest[0]}が ${weakest[1].correct}/${weakest[1].total} でした。姉妹サービス「シカクモン Studio」なら、この分野の問題をAIがその場で作ります。間違えた問題は忘却曲線で自動的に再出題されます。`
            : "今回の取りこぼしを忘れる前に。資格名や手元の教材から作った問題を忘却曲線で自動復習できる姉妹サービス「シカクモン Studio」。"}
        </p>
        <StudioLink
          href={studioMoshiHref(exam, weakest?.[0], "moshi_result")}
          placement="moshi_result"
          exam={exam}
          className="text-xs font-bold inline-flex items-center gap-1 no-underline text-indigo-600 hover:underline"
        >
          {weakest ? `${weakest[0]}の問題を作る →` : "シカクモン Studio を無料で試す →"}
        </StudioLink>
      </aside>

      {/* 全問詳解 */}
      <section className="mb-6">
        <h3 className="text-base font-bold mb-4 font-serif" style={{ color: "var(--c-accent-ink)" }}>
          全問詳解
        </h3>
        <div className="space-y-3">
          {questions.map((q, i) => {
            const sel = answers[i];
            const correct = sel === q.correctAnswer;
            return (
              <details key={q.slug} className="card p-4">
                <summary className="cursor-pointer text-sm leading-relaxed list-none">
                  <span
                    className="inline-block font-bold mr-2"
                    style={{ color: correct ? "#15803d" : "#dc2626" }}
                  >
                    {correct ? "○" : "×"} 問{i + 1}
                  </span>
                  <span className="text-xs text-[color:var(--c-text-sub)] mr-2">{q.field}</span>
                  <span className="text-[color:var(--c-text)]">{q.questionText.slice(0, 60)}{q.questionText.length > 60 ? "…" : ""}</span>
                </summary>
                <div className="mt-3 pt-3 border-t border-[color:var(--c-border)]">
                  {/* 見出しは60字で切っているので、長い問題(組合せ・事例・図面)は全文をここに出す。2026-11-30 */}
                  {(q.questionText.length > 60 || q.image) && (
                    <p className="text-sm text-[color:var(--c-text)] leading-relaxed whitespace-pre-wrap mb-3">{q.questionText}</p>
                  )}
                  {q.image && (
                    <img
                      src={q.image.src}
                      alt={q.image.alt}
                      width={q.image.width}
                      height={q.image.height}
                      loading="lazy"
                      className="mb-3 w-full max-w-xl h-auto rounded border border-[color:var(--c-border)] bg-white"
                    />
                  )}
                  <p className="text-xs text-[color:var(--c-text-sub)] mb-3">
                    あなたの解答: {sel != null ? `${sel}. ${q.choices[sel - 1]}` : "未解答"}
                    {!correct && (
                      <>
                        <br />
                        正解: {q.correctAnswer}. {q.choices[q.correctAnswer - 1]}
                      </>
                    )}
                  </p>
                  {q.explanationHtml ? (
                    <>
                      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: q.explanationHtml }} />
                      {!q.noLink && (
                        <a
                          href={q.path ?? `${questionPathPrefix}${q.slug}/`}
                          className="inline-block mt-2 text-xs text-[color:var(--c-text-sub)] underline hover:no-underline"
                        >
                          この問題のページで復習する →
                        </a>
                      )}
                    </>
                  ) : !q.noLink ? (
                    <a
                      href={q.path ?? `${questionPathPrefix}${q.slug}/`}
                      className="inline-block text-xs text-blue-700 underline hover:no-underline"
                    >
                      詳しい解説を読む(問題ページへ)→
                    </a>
                  ) : null}
                </div>
              </details>
            );
          })}
        </div>
      </section>

      {/* 第2回以降の予告。販売中の資格で「制作中」と出すと嘘になるので出さない。 */}
      {!moshi2ProductOf(exam) && (
        <p className="text-xs text-[color:var(--c-text-sub)] mb-6">
          第2回・第3回の模擬試験は現在制作中です。
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={() => start("new")} className="btn-accent">
          もう一度受験する →
        </button>
        <SiteLink href="/study/" className="inline-flex items-center text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-accent)]">
          学習履歴を見る →
        </SiteLink>
        <a href={topPath} className="inline-flex items-center text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-accent)]">
          資格トップへ →
        </a>
      </div>
    </div>
  );
}
