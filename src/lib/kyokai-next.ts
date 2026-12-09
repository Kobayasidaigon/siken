/**
 * 東商の資格 → 内容が近い協会(全日本情報学習振興協会)の試験。2026-12-09 追加。
 *
 * アクセスの大半は東商5資格(福祉住環境・ビジ法・eco・ビジマネ)に集まるが、東商の試験は
 * 申込が成果にならず、次の回も2027年6月以降。協会の試験は SMART(A8 4B1TI0系)の
 * 「試験申込10%・講座30%」が成果になり、1〜3月の回が申込受付中のことが多い。
 * そこで東商の利用者に、出題範囲が重なる協会の試験のドリル(サイト内)と申込を案内する。
 *
 * 組み合わせの根拠は各試験の公式の出題範囲(/mnt/project-files/exam-research/*.md)。
 * 理由の文は公式の課題名に書いてあることだけにする(合格率・難易度などの比較は書かない)。
 * 計画: /mnt/project-files/plans/smart-funnel-2026-12-09.md
 */
import type { ExamSlug } from "./study-progress";

export interface KyokaiNextTarget {
  slug: ExamSlug;
  name: string;
  path: string;
  /** なぜこの資格の人に合うか(1文)。 */
  reason: string;
}

const T = {
  ccc: { slug: "ccc", name: "民法法務士", path: "/ccc/" },
  cac: { slug: "cac", name: "会社法法務士", path: "/cac/" },
  llc: { slug: "llc", name: "労働法務士", path: "/llc/" },
  ccm: { slug: "ccm", name: "企業危機・コンプライアンス管理士", path: "/ccm/" },
  had: { slug: "had", name: "ハラスメントアドバイザー", path: "/had/" },
  pii: { slug: "pii", name: "個人情報保護士", path: "/pii/" },
  wlc: { slug: "wlc", name: "ワークライフ・コーディネーター", path: "/wlc/" },
  dxp: { slug: "dxp", name: "DXパスポート", path: "/dxp/" },
} as const;

export const KYOKAI_NEXT: Partial<Record<ExamSlug, KyokaiNextTarget[]>> = {
  bijihou: [
    { ...T.ccc, reason: "ビジ法の中心だった民法(契約・債権・相続など)を、条文に沿ってもう一段深く学ぶ試験です。" },
    { ...T.cac, reason: "ビジ法で触れた株式会社のしくみ(設立・株式・機関など)を、会社法に絞って学ぶ試験です。" },
    { ...T.ccm, reason: "コンプライアンス・内部統制・リスク管理を、企業の危機対応の実務まで広げて学ぶ試験です。" },
  ],
  bijihou2: [
    { ...T.cac, reason: "2級で学んだ会社法の論点を、会社法だけの60問で掘り下げる試験です。" },
    { ...T.ccc, reason: "債権・担保・相続など、2級で問われる民法を一段深く学ぶ試験です。" },
    { ...T.llc, reason: "2級の範囲にもある労働法を、労働契約・労働時間・ハラスメント対策まで学ぶ試験です。" },
  ],
  bijimane: [
    { ...T.had, reason: "ビジマネでも扱うハラスメントへの対応を、法的な責任と会社が講じる措置まで学ぶ試験です。" },
    { ...T.llc, reason: "労働時間・労働契約など、管理職が知っておく労務の法律を学ぶ試験です。" },
    { ...T.ccm, reason: "ビジマネの「リスクのマネジメント」を、危機管理体制や広報対応まで広げて学ぶ試験です。" },
  ],
  fukushi2: [
    { ...T.pii, reason: "福祉や介護の現場で扱う利用者の個人情報を、個人情報保護法に沿って学ぶ試験です。" },
    { ...T.wlc, reason: "介護と仕事の両立や介護休業など、働く人を支える制度を学ぶ試験です。" },
  ],
  fukushi3: [
    { ...T.pii, reason: "福祉や介護の現場で扱う利用者の個人情報を、個人情報保護法に沿って学ぶ試験です。" },
    { ...T.wlc, reason: "介護と仕事の両立や介護休業など、働く人を支える制度を学ぶ試験です。" },
  ],
  eco: [
    { ...T.ccm, reason: "eco検定でも学ぶ「企業の社会的責任(CSR)」が第1課題で、そこから危機管理まで学ぶ試験です。" },
    { ...T.dxp, reason: "DXの現状と技術の基本を、2択と4択の60問で確かめる入門の試験です。" },
  ],
};
