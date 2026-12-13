/**
 * 模試(MoshiExam)・腕試しテスト(MockExam)の結果画面の Studio 案内。2026-12-11 に両画面の同じ枠を1つにまとめた。
 *
 * 2026-12-11 の直し(導線点検):
 *   以前の見出しは「〇〇を、いま10問だけ解く」、リンクは「〇〇の問題を作る」だった。
 *   ところが資格別 LP がある資格(福祉住環境2級・個人情報保護士など12資格)は LP へ送っていて、
 *   Studio の LP(components/CertificationLP.tsx)は ?theme= を読まないため弱点分野が捨てられ、
 *   着いた先は「登録なしで1問解いてみる」(作り置きのサンプル)だった。約束と着地がずれていた。
 *   → 行き先を Studio のトップに揃え(lib/studio-cta.ts の studioMoshiHref)、文言も着地で起きることに合わせた。
 *     トップは ?exam= を入力済みにして登録なしで1問作らせ、登録リンクに ?exam=&theme= を載せて
 *     作成画面まで弱点分野を運ぶ(Studio 側 app/page.tsx の Sample)。
 *
 * 書いてよいこと(Studio のコードで確認済み 2026-12-11): 登録なしで資格名から1問作って試せる・
 * 登録は無料・登録すると資格と分野を指定して問題集を作れる・間違えた問題は忘却曲線で再出題。
 * 「10問」のような数は書かない(無料プランの上限は Studio 側で変わりうる)。
 *
 * 2026-12-12: 結果画面の「次のステップ」枠(ResultNextSteps)の中の1行にした。文言・リンク先は変えていない。
 *
 * 計測: studio_click / studio_cta_impression の placement は従来どおり moshi_result / mock_result。
 */
import StudioLink from "@/components/StudioLink";
import { StepRow } from "@/components/ResultNextSteps";
import { studioMoshiHref } from "@/lib/studio-cta";
import type { ExamSlug } from "@/lib/study-progress";

export default function ResultStudioBox({
  exam,
  weakest,
  placement,
}: {
  exam: ExamSlug;
  /** いちばん正答率が低かった分野と、その正解数・出題数。全問正解なら undefined */
  weakest?: [string, { correct: number; total: number }];
  /** moshi_result / mock_result(utm_content にもそのまま使う) */
  placement: "moshi_result" | "mock_result";
}) {
  const field = weakest?.[0];
  return (
    <StepRow label="演習を増やす" title={field ? `${field}の問題を、自分用にまとめて作る` : "本番までの演習量を増やすなら"}>
      <p className="text-xs leading-relaxed mb-2 text-[color:var(--c-text-sub)]">
        {weakest ? `${field}は ${weakest[1].correct}/${weakest[1].total} でした。` : ""}
        姉妹サービス「シカクモン Studio」では、AI がこの資格の問題をその場で1問作って試せます(登録不要)。
        {field
          ? `無料登録すると${field}を指定して問題集を作れ、間違えた問題は忘却曲線に沿って後日また出題されます。`
          : "無料登録すると分野を指定して問題集を作れ、間違えた問題は忘却曲線に沿って後日また出題されます。"}
      </p>
      <StudioLink
        href={studioMoshiHref(exam, field, placement)}
        placement={placement}
        exam={exam}
        className="text-xs font-bold inline-flex items-center gap-1 no-underline text-indigo-600 hover:underline"
      >
        シカクモン Studio で1問試してみる(登録不要) →
      </StudioLink>
    </StepRow>
  );
}
