"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { honbanPathOf } from "@/lib/honban-ids";

/**
 * 基礎の模試・腕試しの結果画面に出す「次は本番レベル問題集」の案内。2026-12-12 追加。
 * それまで結果画面から本番レベル問題集へのリンクが無く、入口は資格トップのボタンだけだった。
 * 本番レベル問題集が無い資格では何も出さない。
 */
export default function HonbanNextLink({
  certId,
  placement,
  className = "",
}: {
  certId: string;
  placement: "moshi_result" | "mock_result";
  className?: string;
}) {
  const href = honbanPathOf(certId);
  if (!href) return null;
  return (
    <aside className={`card p-5 ${className}`} style={{ borderLeft: "4px solid var(--c-accent)" }}>
      <p className="text-sm font-bold mb-1" style={{ color: "var(--c-accent-ink)" }}>
        次のステップ：本番レベル問題集
      </p>
      <p className="text-xs text-[color:var(--c-text-sub)] leading-relaxed mb-3">
        ここまでの問題（基礎編）より難しい、本試験の形式と難しさに寄せた問題です。基礎編の間違えた問題を復習したら、こちらで仕上げてください。
      </p>
      <a
        href={href}
        onClick={() => {
          try {
            sendGAEvent("event", "honban_link_click", { exam: certId, placement });
          } catch {
            /* GA未ロードでも移動は妨げない */
          }
        }}
        className="inline-block text-sm font-bold no-underline hover:underline"
        style={{ color: "var(--c-accent)" }}
      >
        本番レベル問題集を解く →
      </a>
    </aside>
  );
}
