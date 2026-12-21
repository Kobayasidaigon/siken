"use client";

/**
 * 資格トップの「今日の5問」。2026-12-19 追加。しくみと記録は lib/daily5.ts、測り方は docs/daily5.md。
 *
 * - 日本時間の0時に5問が入れ替わる(全員が同じ5問)。登録なし。
 * - 1問ずつ選んだらすぐ正誤と解説を出す(所要時間 約2分を目安に、答え合わせボタンを挟まない)。
 * - 連続日数と直近7日の成績を端末に残す。同じ日の2回目は記録も連続日数も変えない。
 * - 正誤は問題ページと同じく学習履歴(/study/ のメダル)にも残す。出しているのは基礎編の4択の問題そのものなので。
 * - GA4 は daily5_start / daily5_complete だけ(docs/ga4-events.md)。問題ごとのイベントは送らない。
 */

import { useCallback, useEffect, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import SiteLink from "@/components/SiteLink";
import StudioLink from "@/components/StudioLink";
import { studioMoshiHref } from "@/lib/studio-cta";
import { recordResult } from "@/lib/study-progress";
import {
  currentStreak,
  daily5DataUrl,
  last7Days,
  loadDaily5,
  recordDaily5,
  slotFor,
  todayJst,
  type Daily5Exam,
  type Daily5ExamRecord,
  type Daily5Question,
} from "@/lib/daily5";

interface Props {
  exam: Daily5Exam;
  examName: string;
  /** 枠の数(サーバーで数えて渡す。lib/daily5-data.ts) */
  slotCount: number;
  /** 問題ページの URL の頭(例 "/bijihou/q/") */
  questionPathPrefix: string;
  /** 本番レベル問題集(無ければ省略) */
  honbanHref?: string;
}

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

function track(name: string, params: Record<string, unknown>) {
  try {
    sendGAEvent("event", name, params);
  } catch {
    /* GA未ロードでも解答は妨げない */
  }
}

type Phase = "intro" | "loading" | "error" | "running" | "done";

export default function Daily5({ exam, examName, slotCount, questionPathPrefix, honbanHref }: Props) {
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState("");
  const [record, setRecord] = useState<Daily5ExamRecord>({ days: {} });
  const [phase, setPhase] = useState<Phase>("intro");
  const [questions, setQuestions] = useState<Daily5Question[]>([]);
  const [setDate, setSetDate] = useState("");
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [summary, setSummary] = useState<{ streak: number; first: boolean } | null>(null);

  const refresh = useCallback(() => {
    setToday(todayJst());
    setRecord(loadDaily5(exam));
    setReady(true);
  }, [exam]);

  useEffect(() => {
    refresh();
    // 開いたまま日付をまたいだときに「今日」を進める
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", onVisible);
    return () => document.removeEventListener("visibilitychange", onVisible);
  }, [refresh]);

  // 次の問題・結果に移ったとき、解説を読んで下まで送った画面を枠の先頭に戻す(枠の先頭が見えていれば動かさない)
  useEffect(() => {
    if (phase !== "running" && phase !== "done") return;
    const el = document.getElementById("daily5");
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ block: "start" });
  }, [idx, phase]);

  const todayRecord = today ? record.days[today] : undefined;
  const streak = today ? currentStreak(record, today) : 0;

  async function start() {
    const date = todayJst();
    const slot = slotFor(date, slotCount);
    setPhase("loading");
    try {
      const res = await fetch(daily5DataUrl(exam, slot));
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json()) as { questions: Daily5Question[] };
      if (!Array.isArray(data.questions) || data.questions.length === 0) throw new Error("empty");
      setQuestions(data.questions);
      setAnswers(data.questions.map(() => null));
      setIdx(0);
      setSetDate(date);
      setSummary(null);
      setPhase("running");
      track("daily5_start", { exam, size: data.questions.length, retry: loadDaily5(exam).days[date] ? 1 : 0 });
    } catch {
      setPhase("error");
    }
  }

  function choose(n: number) {
    if (answers[idx] != null) return;
    const q = questions[idx];
    setAnswers((prev) => prev.map((v, i) => (i === idx ? n : v)));
    recordResult(exam, q.slug, n === q.correctAnswer);
  }

  function next() {
    if (idx + 1 < questions.length) {
      setIdx((v) => v + 1);
      return;
    }
    const correct = questions.filter((q, i) => answers[i] === q.correctAnswer).length;
    const r = recordDaily5(exam, setDate, correct, questions.length);
    setSummary({ streak: r.streak, first: r.first });
    track("daily5_complete", {
      exam,
      size: questions.length,
      correct,
      streak: r.streak,
      gap_days: r.gapDays,
      retry: r.first ? 0 : 1,
    });
    setRecord(loadDaily5(exam));
    setPhase("done");
  }

  /* ===================== 入口(資格トップに常に出る枠) ===================== */
  if (phase === "intro" || phase === "loading" || phase === "error") {
    const days = today ? last7Days(record, today) : [];
    return (
      <section
        id="daily5"
        aria-labelledby="daily5-title"
        className="card p-5 sm:p-6 mb-10 scroll-mt-20"
        style={{ borderTop: "4px solid var(--c-accent)" }}
      >
        <div className="flex items-baseline justify-between gap-3 mb-1">
          <h2 id="daily5-title" className="text-lg font-bold font-serif text-[color:var(--c-ink)]">
            <span aria-hidden="true">📚 </span>今日の5問
          </h2>
          <span className="text-xs text-[color:var(--c-text-sub)] shrink-0">毎日0時に入れ替え</span>
        </div>
        <p className="text-xs text-[color:var(--c-text-sub)] mb-4">{examName}・登録不要</p>

        <p className="text-sm font-bold mb-3 min-h-[1.25rem]" style={{ color: "var(--c-accent-ink)" }}>
          {ready && streak > 0 ? (
            <>
              <span aria-hidden="true">🔥 </span>
              {streak}日連続で挑戦中！
            </>
          ) : ready ? (
            "続けて解くと、連続日数がここに出ます"
          ) : (
            " "
          )}
        </p>

        {/* 直近7日の成績(6日前 → 今日) */}
        <ol className="grid grid-cols-7 gap-1 text-center mb-4" aria-label="直近7日の正解数">
          {(days.length ? days : Array.from({ length: 7 }, () => null)).map((d, i) => {
            const isToday = d != null && d.date === today;
            const label = d ? WEEKDAYS[new Date(`${d.date}T00:00:00Z`).getUTCDay()] : "　";
            return (
              <li
                key={d?.date ?? i}
                className="rounded-md py-1.5"
                style={{
                  background: d?.record ? "var(--c-accent-soft, #eef2ff)" : "transparent",
                  outline: isToday ? "1px solid var(--c-accent)" : undefined,
                }}
              >
                <span className="block text-[11px] text-[color:var(--c-text-sub)]">{isToday ? "今日" : label}</span>
                <span className="block text-sm font-bold text-[color:var(--c-ink)]">
                  {d?.record ? d.record.correct : "―"}
                </span>
                <span className="sr-only">{d?.record ? `${d.record.size}問中${d.record.correct}問正解` : "未挑戦"}</span>
              </li>
            );
          })}
        </ol>

        <p className="text-sm text-[color:var(--c-text)] mb-4 min-h-[1.25rem]">
          {!ready
            ? " "
            : todayRecord
              ? `今日は ${todayRecord.size}問中 ${todayRecord.correct}問 正解でした。次の5問は明日の0時に出ます。`
              : "今日はまだ挑戦していません。"}
        </p>

        {phase === "error" && (
          <p className="text-sm text-red-700 mb-3" role="alert">
            問題を読み込めませんでした。通信を確かめて、もう一度押してください（直らないときはページを再読み込みしてください）。
          </p>
        )}

        <div className="flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={start}
            disabled={phase === "loading"}
            className="btn-accent w-full sm:w-auto text-center disabled:opacity-60"
          >
            {phase === "loading" ? "読み込み中…" : todayRecord ? "今日の5問をもう一度解く" : "今日の5問に挑戦 →"}
          </button>
          <span className="text-xs text-[color:var(--c-text-sub)]">所要時間 約2分</span>
        </div>
      </section>
    );
  }

  /* ===================== 解いている途中 ===================== */
  if (phase === "running") {
    const q = questions[idx];
    const chosen = answers[idx];
    const answered = chosen != null;
    const right = answered && chosen === q.correctAnswer;
    return (
      <section id="daily5" aria-labelledby="daily5-title" className="card p-5 sm:p-6 mb-10 scroll-mt-20" style={{ borderTop: "4px solid var(--c-accent)" }}>
        <div className="flex items-baseline justify-between gap-3 mb-3">
          <h2 id="daily5-title" className="text-base font-bold font-serif text-[color:var(--c-ink)]">今日の5問</h2>
          <span className="text-xs text-[color:var(--c-text-sub)]">
            {idx + 1} / {questions.length}問目
          </span>
        </div>
        <div className="h-1 rounded-full bg-slate-100 mb-4" aria-hidden="true">
          <div
            className="h-1 rounded-full transition-[width]"
            style={{ width: `${((idx + (answered ? 1 : 0)) / questions.length) * 100}%`, background: "var(--c-accent)" }}
          />
        </div>
        <p className="text-xs text-[color:var(--c-text-sub)] mb-1">{q.field}</p>
        <p className="text-sm sm:text-base font-medium text-[color:var(--c-ink)] leading-relaxed mb-4 whitespace-pre-wrap">{q.questionText}</p>

        <ol className="space-y-2 mb-4">
          {q.choices.map((choice, i) => {
            const n = i + 1;
            const isCorrect = n === q.correctAnswer;
            const isChosen = n === chosen;
            let style = "bg-slate-50 text-slate-700 border border-transparent hover:bg-slate-100";
            if (answered) {
              if (isCorrect) style = "bg-green-50 border border-green-300 text-green-800 font-medium";
              else if (isChosen) style = "bg-red-50 border border-red-300 text-red-700";
              else style = "bg-slate-50 text-slate-400 border border-transparent";
            }
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => choose(n)}
                  disabled={answered}
                  className={`w-full text-left text-sm px-3 py-2.5 rounded-lg transition-colors flex items-start gap-2 ${style}`}
                >
                  <span className="font-bold shrink-0">{n}.</span>
                  <span className="flex-1">{choice}</span>
                  {answered && isCorrect && (
                    <span className="shrink-0 text-xs bg-green-600 text-white px-1.5 py-0.5 rounded whitespace-nowrap">正解</span>
                  )}
                  {answered && isChosen && !isCorrect && (
                    <span className="shrink-0 text-xs bg-red-500 text-white px-1.5 py-0.5 rounded whitespace-nowrap">不正解</span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        {answered && (
          <>
            {/* 解説は長いので、正誤と「次へ」を解説の上にも置く(スマホで下まで送らずに進めるように) */}
            <div className="flex items-center justify-between gap-3 mb-4">
              <p className={`text-base font-bold ${right ? "text-green-700" : "text-red-700"}`} role="status">
                {right ? "正解！" : `不正解 — 正解は ${q.correctAnswer}`}
              </p>
              <button type="button" onClick={next} className="btn-accent shrink-0">
                {idx + 1 >= questions.length ? "結果を見る" : "次へ →"}
              </button>
            </div>
            <div className="prose prose-sm max-w-none mb-3 border-t border-[color:var(--c-border)] pt-3" dangerouslySetInnerHTML={{ __html: q.content }} />
            <div className="flex items-center justify-between gap-3">
              <SiteLink href={`${questionPathPrefix}${q.slug}/`} className="text-xs underline text-[color:var(--c-text-sub)]">
                この問題のページを開く
              </SiteLink>
              <button type="button" onClick={next} className="btn-accent">
                {idx + 1 >= questions.length ? "結果を見る" : "次の問題へ →"}
              </button>
            </div>
          </>
        )}
      </section>
    );
  }

  /* ===================== 結果 ===================== */
  // 2026-12-19 ユーザー「下の方が広告過ぎ」「もう少し寄り添ってあげる感じに」を受けて作り直した。
  // 点数に合わせた声かけ → 間違えた問題の見直し(正解と解説をその場で開ける) → 明日の案内、の順にし、
  // 講座の広告は出さない。もっと解きたい人向けの案内は最後に小さく2つだけ(本番レベル問題集と Studio)。
  const correct = questions.filter((q, i) => answers[i] === q.correctAnswer).length;
  const wrong = questions.filter((q, i) => answers[i] !== q.correctAnswer);
  const weakField = wrong[0]?.field;
  return (
    <section id="daily5" aria-labelledby="daily5-title" className="card p-5 sm:p-6 mb-10 scroll-mt-20" style={{ borderTop: "4px solid var(--c-accent)" }}>
      <h2 id="daily5-title" className="text-base font-bold font-serif text-[color:var(--c-ink)] mb-4">今日の5問、おつかれさまでした</h2>
      <p className="text-3xl font-bold text-center mb-2" style={{ color: "var(--c-accent-ink)" }}>
        {correct} <span className="text-base font-normal">/ {questions.length}問 正解</span>
      </p>
      <p className="text-sm leading-relaxed text-[color:var(--c-text)] mb-3">{cheer(correct, questions.length)}</p>
      {summary && (
        <p className="text-sm leading-relaxed mb-5 px-3 py-2 rounded-lg" style={{ background: "var(--c-accent-soft)", color: "var(--c-accent-ink)" }}>
          {summary.first
            ? summary.streak > 1
              ? `${summary.streak}日続けて解けています。毎日少しずつが、いちばん力になります。次の5問は明日の0時に出ます。`
              : "今日の記録をつけました。次の5問は明日の0時に出ます。明日も来てもらえると、連続日数が伸びていきます。"
            : "今日2回目の挑戦です。記録は1回目の成績のままにしています。"}
        </p>
      )}

      {wrong.length > 0 && (
        <div className="mb-5">
          <h3 className="text-sm font-bold text-[color:var(--c-ink)] mb-2">間違えた問題を、もう一度だけ見ておきましょう</h3>
          <ul className="space-y-2">
            {wrong.map((q) => (
              <li key={q.slug} className="rounded-lg border border-[color:var(--c-border)] p-3">
                <p className="text-xs text-[color:var(--c-text-sub)] mb-1">{q.field}</p>
                <p className="text-sm text-[color:var(--c-ink)] leading-relaxed mb-2">{q.questionText}</p>
                <p className="text-sm text-green-800 leading-relaxed mb-1">
                  <span className="font-bold">正解 {q.correctAnswer}.</span> {q.choices[q.correctAnswer - 1]}
                </p>
                <details className="text-sm">
                  <summary className="cursor-pointer text-xs underline text-[color:var(--c-accent-ink)]">解説をもう一度読む</summary>
                  <div className="prose prose-sm max-w-none mt-2" dangerouslySetInnerHTML={{ __html: q.content }} />
                </details>
              </li>
            ))}
          </ul>
        </div>
      )}

      {correct > 0 && (
        <div className="mb-5">
          <h3 className="text-sm font-bold text-[color:var(--c-ink)] mb-2">正解した問題</h3>
          <ul className="space-y-1">
            {questions
              .filter((q, i) => answers[i] === q.correctAnswer)
              .map((q) => (
                <li key={q.slug} className="text-sm flex items-start gap-2">
                  <span className="font-bold shrink-0 text-green-700" aria-label="正解">○</span>
                  <SiteLink href={`${questionPathPrefix}${q.slug}/`} className="flex-1 text-[color:var(--c-text-sub)] no-underline hover:underline line-clamp-1">
                    {q.questionText}
                  </SiteLink>
                </li>
              ))}
          </ul>
        </div>
      )}

      <Daily5More exam={exam} weakField={weakField} honbanHref={honbanHref} />

      <div className="flex justify-center mt-5">
        <button
          type="button"
          onClick={() => {
            refresh();
            setPhase("intro");
          }}
          className="text-sm underline text-[color:var(--c-text-sub)]"
        >
          今日の5問の画面に戻る
        </button>
      </div>
    </section>
  );
}

/** 点数に合わせた声かけ。できなかった日ほど、責めずに「見直せば十分」と伝える */
function cheer(correct: number, size: number): string {
  if (correct === size) return "全問正解です。しっかり身についていますね。この調子で明日も続けましょう。";
  if (correct >= size - 1) return "あと1問でした。間違えた1問だけ見直せば、今日の分は十分です。";
  if (correct >= Math.ceil(size / 2)) return "半分以上できています。間違えた問題は、正解と解説を読み直すだけでも記憶に残りやすくなります。";
  if (correct > 0) return "今日は難しい問題が多かったかもしれません。間違えた問題は下にまとめたので、解説を一度読んでおけば大丈夫です。";
  return "今日は難しかったですね。でも、間違えた問題こそ覚えるチャンスです。下の正解と解説を一度読んでおきましょう。";
}

/**
 * 結果のいちばん下に小さく置く「もっと解きたいとき」の案内。2026-12-19 に広告(講座)を外し、この2つだけにした。
 * 計測: 本番レベルは next_step_click(placement=daily5_result, to=honban)、Studio は studio_click(placement=daily5_result)。
 * Studio は模試の結果と同じくトップへ送り、間違えた分野を ?theme= で運ぶ(lib/studio-cta.ts の studioMoshiHref)。
 */
function Daily5More({ exam, weakField, honbanHref }: { exam: Daily5Exam; weakField?: string; honbanHref?: string }) {
  return (
    <div className="border-t border-[color:var(--c-border)] pt-4">
      <p className="text-xs text-[color:var(--c-text-sub)] mb-2">明日まで待たずに、もう少し解きたいときは</p>
      <ul className="text-sm space-y-1.5">
        {honbanHref && (
          <li>
            <a
              href={honbanHref}
              onClick={() => track("next_step_click", { exam, placement: "daily5_result", to: "honban" })}
              className="no-underline hover:underline"
              style={{ color: "var(--c-accent-ink)" }}
            >
              本番レベル問題集（基礎編より少し難しい問題）→
            </a>
          </li>
        )}
        <li>
          <StudioLink
            href={studioMoshiHref(exam, weakField, "daily5_result")}
            placement="daily5_result"
            exam={exam}
            className="no-underline hover:underline text-indigo-700"
          >
            {weakField ? `${weakField}の問題を AI で作って解く（シカクモン Studio・登録不要）→` : "AI が作る問題で続きを解く（シカクモン Studio・登録不要）→"}
          </StudioLink>
        </li>
      </ul>
    </div>
  );
}
