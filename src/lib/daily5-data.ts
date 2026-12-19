/**
 * 「今日の5問」の問題の並びと枠(サーバー側。fs を使う)。2026-12-19 追加。しくみは lib/daily5.ts。
 */
import { getAllBijihouQuestions } from "./bijihou-questions";
import { getAllEcoQuestions } from "./eco-questions";
import { getAllFukushi2Questions } from "./fukushi2-questions";
import { DAILY5_SIZE, type Daily5Exam, type Daily5Question } from "./daily5";

type Loaded = { slug: string; field: string; questionText: string; choices: string[]; correctAnswer: number; content: string };

const LOADERS: Record<Daily5Exam, () => Promise<Loaded[]>> = {
  fukushi2: getAllFukushi2Questions,
  bijihou: getAllBijihouQuestions,
  eco: getAllEcoQuestions,
};

/** 文字列から決まる疑似乱数(ビルドのたびに同じ並びにするため。Math.random は使わない) */
function seededRandom(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const orderCache = new Map<Daily5Exam, Daily5Question[]>();

/**
 * 出題の順番。分野ごとに混ぜてから分野を順に回して1問ずつ取るので、続く5問の分野がなるべくばらける。
 * 正解の肢が1〜4のどれでも動かないよう、問題の中身(肢の順番)は変えない。
 */
export async function daily5Order(exam: Daily5Exam): Promise<Daily5Question[]> {
  const cached = orderCache.get(exam);
  if (cached) return cached;
  const all = (await LOADERS[exam]())
    .filter((q) => q.choices.length >= 2 && q.correctAnswer >= 1 && q.correctAnswer <= q.choices.length)
    .sort((a, b) => a.slug.localeCompare(b.slug));
  const rand = seededRandom(`daily5:${exam}`);
  const byField = new Map<string, Loaded[]>();
  for (const q of all) {
    const list = byField.get(q.field) ?? [];
    list.push(q);
    byField.set(q.field, list);
  }
  const queues = shuffle([...byField.keys()].sort(), rand).map((f) => shuffle(byField.get(f)!, rand));
  const order: Daily5Question[] = [];
  while (queues.some((q) => q.length > 0)) {
    for (const q of queues) {
      const item = q.shift();
      if (item) {
        const { slug, field, questionText, choices, correctAnswer, content } = item;
        order.push({ slug, field, questionText, choices, correctAnswer, content });
      }
    }
  }
  orderCache.set(exam, order);
  return order;
}

/** 枠の数。最後の枠が5問に満たないときは先頭から足して5問にする */
export async function daily5SlotCount(exam: Daily5Exam): Promise<number> {
  const order = await daily5Order(exam);
  return Math.ceil(order.length / DAILY5_SIZE);
}

export async function daily5Slot(exam: Daily5Exam, slot: number): Promise<Daily5Question[]> {
  const order = await daily5Order(exam);
  if (order.length === 0) return [];
  return Array.from({ length: Math.min(DAILY5_SIZE, order.length) }, (_, i) => order[(slot * DAILY5_SIZE + i) % order.length]);
}
