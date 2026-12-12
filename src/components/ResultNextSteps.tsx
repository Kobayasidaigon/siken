import type { ReactNode } from "react";

/**
 * 結果画面(模試・腕試し・一問一答)の「次のステップ」枠。2026-12-12 追加。
 * それまでは講座(広告)・Studio・本番レベル問題集の案内が、別々の枠で結果の下に散らばっていた。
 * 資格トップの「STEP 1 基礎編 → STEP 2 模試 → STEP 3 本番レベル」に合わせ、次にやることを1つの枠に並べる。
 * 中の案内(講座リンク・Studio リンク)のリンク先・計測イベント・placement は元のまま。
 */
export function ResultNextSteps({ children, className = "mb-6" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`card p-5 ${className}`} style={{ borderLeft: "4px solid var(--c-accent)" }}>
      <h3 className="text-sm font-bold mb-4 font-serif" style={{ color: "var(--c-accent-ink)" }}>
        次のステップ
      </h3>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

/** 枠の中の1行。label は「STEP 3」「弱点を補う」などの小さな札 */
export function StepRow({ label, title, children }: { label: string; title?: ReactNode; children: ReactNode }) {
  return (
    <div className="pt-4 first:pt-0 border-t first:border-t-0 border-[color:var(--c-border)]">
      <p className="text-xs font-bold mb-2" style={{ color: "var(--c-accent-ink)" }}>
        <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-accent)" }}>
          {label}
        </span>
        {title}
      </p>
      {children}
    </div>
  );
}
