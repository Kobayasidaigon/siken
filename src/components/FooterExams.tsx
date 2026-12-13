"use client";

/**
 * フッターの資格リンク(2026-12-12 作り直し)。
 *
 * それまでは 36 資格を分野も順番もばらばらのまま 1 列に並べていて、スマホでは
 * フッターだけで画面 2 枚分以上の長さになり、長い正式名称が途中で折り返していた。
 * トップの資格一覧(src/app/page.tsx の groups)と同じ分野でまとめ直した。
 *   PC(sm 以上)  … 分野ごとの見出しつきで 4 列に並べる
 *   スマホ        … 分野ごとに開け閉めする(<details>)
 *
 * <details> はサーバーでは開いた状態で出す。JavaScript が動かない環境や検索エンジンでも
 * 36 資格へのリンクがすべて見えるようにするため。スマホだけ、マウント後に閉じる
 * (フッターは最初の画面に入らないので、閉じる瞬間は見えない)。
 *
 * 資格を足したら、ここの FOOTER_GROUPS とトップの groups の両方に足すこと。
 */

import { useEffect, useRef } from "react";
import SiteLink from "@/components/SiteLink";

const FOOTER_GROUPS: { title: string; exams: { href: string; name: string }[] }[] = [
  {
    title: "法務・知的財産",
    exams: [
      { href: "/kashikin/", name: "貸金業務取扱主任者" },
      { href: "/chintai/", name: "賃貸不動産経営管理士" },
      { href: "/kangyo/", name: "管理業務主任者" },
      { href: "/chizai/", name: "知財管理技能検定3級" },
      { href: "/chizai2/", name: "知財管理技能検定2級" },
      { href: "/ccc/", name: "民法法務士" },
      { href: "/cac/", name: "会社法法務士" },
    ],
  },
  {
    title: "情報とセキュリティ",
    exams: [
      { href: "/pii/", name: "個人情報保護士" },
      { href: "/jitsumu/", name: "個人情報保護実務検定" },
      { href: "/mynumber/", name: "マイナンバー実務検定3級" },
      { href: "/mynumber2/", name: "マイナンバー実務検定2級" },
      { href: "/mynumber1/", name: "マイナンバー実務検定1級" },
    ],
  },
  {
    title: "人事・総務・コンプライアンス",
    exams: [
      { href: "/had/", name: "ハラスメントアドバイザー" },
      { href: "/ccm/", name: "企業危機・コンプライアンス管理士" },
      { href: "/llc/", name: "労働法務士" },
      { href: "/wlc/", name: "ワークライフ・コーディネーター" },
    ],
  },
  {
    title: "国家資格・公的資格",
    exams: [
      { href: "/xray/", name: "エックス線作業主任者" },
      { href: "/hoikushi/", name: "保育士試験（筆記）" },
      { href: "/touhan/", name: "登録販売者" },
    ],
  },
  {
    title: "AI・DX",
    exams: [
      { href: "/dxa/", name: "DX推進アドバイザー" },
      { href: "/aia/", name: "AI活用アドバイザー" },
      { href: "/gaia/", name: "生成AIアドバイザー" },
      { href: "/dxo/", name: "DXオフィサー" },
    ],
  },
  {
    title: "東京商工会議所の検定",
    exams: [
      { href: "/bijihou/", name: "ビジネス実務法務検定3級" },
      { href: "/bijihou2/", name: "ビジネス実務法務検定2級" },
      { href: "/bijimane/", name: "ビジネスマネジャー検定" },
      { href: "/eco/", name: "eco検定（環境社会検定試験）" },
      { href: "/fukushi2/", name: "福祉住環境コーディネーター2級" },
      { href: "/fukushi3/", name: "福祉住環境コーディネーター3級" },
    ],
  },
  {
    title: "IT",
    exams: [
      { href: "/itpass/", name: "ITパスポート試験" },
      { href: "/isec/", name: "情報・サイバーセキュリティ管理士" },
      { href: "/isf/", name: "情報・サイバーセキュリティ初級" },
      { href: "/dxp/", name: "DXパスポート試験" },
    ],
  },
  {
    // トップでは「福祉」「教育」「観光・インバウンド」に分かれているが、どれも1資格ずつなのでフッターではまとめた
    // (福祉住環境は東商の検定に入れている)
    title: "福祉・教育・観光",
    exams: [
      { href: "/shakai/", name: "社会福祉士（共通科目）" },
      { href: "/kyoin/", name: "教員採用試験（教職教養）" },
      { href: "/ibd/", name: "インバウンド実務主任者" },
    ],
  },
];

const TOTAL = FOOTER_GROUPS.reduce((n, g) => n + g.exams.length, 0);

export default function FooterExams() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Tailwind の sm(640px)未満=スマホのときだけ閉じる
    if (!window.matchMedia("(max-width: 639px)").matches) return;
    ref.current?.querySelectorAll("details").forEach((d) => d.removeAttribute("open"));
  }, []);

  return (
    <div ref={ref} className="mb-8">
      <h4 className="text-[color:var(--c-ink)] font-bold mb-3 sm:mb-4 text-sm font-serif">資格から探す（{TOTAL}資格）</h4>
      <div className="sm:grid sm:grid-cols-4 sm:gap-x-7 sm:gap-y-6">
        {FOOTER_GROUPS.map((group) => (
          <details key={group.title} open className="footer-group border-b border-[color:var(--c-border)] sm:border-b-0">
            <summary className="flex items-center justify-between py-3 sm:py-0 sm:pb-1.5 sm:mb-3 sm:border-b sm:border-[color:var(--c-border)] text-sm sm:text-xs font-bold text-[color:var(--c-ink)] cursor-pointer sm:cursor-default sm:pointer-events-none">
              <span>
                {group.title}
                <span className="sm:hidden ml-1.5 text-xs font-normal text-[color:var(--c-text-faint)]">{group.exams.length}</span>
              </span>
              <span aria-hidden="true" className="footer-group-icon sm:hidden text-[color:var(--c-text-faint)]" />
            </summary>
            <ul className="space-y-2.5 sm:space-y-2 pb-3 sm:pb-0 text-sm sm:text-[13px]">
              {group.exams.map((exam) => (
                <li key={exam.href}>
                  <SiteLink href={exam.href} className="text-[color:var(--c-text-sub)] hover:text-[color:var(--c-ink)] no-underline">
                    {exam.name}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
