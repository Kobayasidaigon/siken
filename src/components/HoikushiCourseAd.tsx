/**
 * 保育士試験（筆記）の講座広告。
 * リンクと文言は src/lib/affiliate-links.ts の EXAM_AFFILIATE を唯一の出典とする
 * (直書きすると、雛形から複製したときに別資格の商品を宣伝してしまうため)。
 * 配置: 資格トップページ、分野ページ、問題ページ(答え合わせ後)、コラム。
 */

import AffiliateLink from "@/components/AffiliateLink";
import FreeLeadCTA from "@/components/FreeLeadCTA";
import { EXAM_AFFILIATE } from "@/lib/affiliate-links";
import UcanCourseLink from "@/components/UcanCourseLink";

interface Props {
  headline?: string;
  body?: string;
  /** ユーキャンのリンクを横に出すか。合格率の数値を書いた面では false(lib/ucan-policy.ts の canShowUcanAd) */
  showUcan?: boolean;
}

export default function HoikushiCourseAd({ headline, body, showUcan = true }: Props = {}) {
  const finalHeadline = headline ?? "独学に不安があれば";
  const finalBody =
    body ??
    "保育士試験の通信講座には、ヒューマンアカデミー通信講座の『保育士完全合格』があります。資料は無料で取り寄せられます。全日本情報学習振興協会のSMART合格講座も、無料登録で講座を試し見できます。9科目を同じ回で受ける場合は科目ごとの出題範囲の差が大きいので、体系的に整理しながら進めたい方は検討してみてください。試験そのものは全国保育士養成協議会が実施しており、受験申請は協議会のサイトで行います。";

  return (
    <aside className="theme-pii my-10 p-5 rounded-lg border border-[color:var(--c-border)] bg-[color:var(--c-bg-alt)]">
      <p className="mb-3">
        <span className="text-[10px] tracking-wider text-[color:var(--c-text-sub)] border border-[color:var(--c-border)] px-1.5 py-0.5 rounded">
          広告
        </span>
      </p>
      <p className="text-xs text-[color:var(--c-text-sub)] mb-3">{finalHeadline}</p>
      <p className="text-sm text-[color:var(--c-text)] leading-relaxed mb-4">{finalBody}</p>
      <div className="flex flex-col items-start gap-3">
        <FreeLeadCTA exam="hoikushi" placement="course_ad" withBadge />
        <AffiliateLink href={EXAM_AFFILIATE["hoikushi"].href} course="hoikushi" placement="course_ad">
          {EXAM_AFFILIATE["hoikushi"].label} →
        </AffiliateLink>
        <UcanCourseLink exam="hoikushi" show={showUcan} />
      </div>
      <img
        width={1}
        height={1}
        src={`https://www11.a8.net/0.gif?${(EXAM_AFFILIATE["hoikushi"].href.match(/a8mat=[^&]+/) || [""])[0]}`}
        alt=""
        style={{ position: "absolute", border: 0 }}
      />
    </aside>
  );
}
