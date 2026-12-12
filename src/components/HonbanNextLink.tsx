"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { honbanPathOf } from "@/lib/honban-ids";
import { StepRow } from "@/components/ResultNextSteps";

/**
 * 基礎の模試・腕試しの結果画面に出す「次は本番レベル問題集」の案内。2026-12-12 追加。
 * それまで結果画面から本番レベル問題集へのリンクが無く、入口は資格トップのボタンだけだった。
 * 本番レベル問題集が無い資格では何も出さない。
 * 結果画面の「次のステップ」枠(ResultNextSteps)の中の1行として出す。
 */
export default function HonbanNextLink({
  certId,
  placement,
}: {
  certId: string;
  placement: "moshi_result" | "mock_result";
}) {
  const href = honbanPathOf(certId);
  if (!href) return null;
  return (
    <StepRow label="STEP 3" title="本番レベル問題集で仕上げる">
      <p className="text-xs text-[color:var(--c-text-sub)] leading-relaxed mb-2">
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
        className="inline-block text-xs font-bold no-underline hover:underline"
        style={{ color: "var(--c-accent)" }}
      >
        本番レベル問題集を解く →
      </a>
    </StepRow>
  );
}
