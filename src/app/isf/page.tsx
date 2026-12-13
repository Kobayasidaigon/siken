import KyokaiNextExams from "@/components/KyokaiNextExams";
import SiteLink from "@/components/SiteLink";
import { getAllIsfQuestions, getIsfQuestionsByField } from "@/lib/isf-questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import IsfCourseAd from "@/components/IsfCourseAd";
import { pageMetadata } from "@/lib/page-metadata";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import { ISF_FIELDS } from "@/lib/isf-fields";
import ExamCountdown from "@/components/ExamCountdown";
import { ISF_EXAMS } from "@/lib/exam-dates";
import { EXAM_AFFILIATE } from "@/lib/affiliate-links";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/isf/",
  title: "情報・サイバーセキュリティ初級 練習問題・過去問対策【全160問・無料】",
  description:
    "情報・サイバーセキュリティ初級認定試験（旧・情報セキュリティ初級）のオリジナル練習問題160問を無料公開。情報セキュリティ総論、紙媒体・社員・機器の脅威と対策、インターネットと外部攻撃、コンピュータの一般知識まで4課題を1問ずつの解説で演習できます。",
});

export default async function IsfPage() {
  const allQuestions = await getAllIsfQuestions();
  const allColumns = await getAllColumns();
  const isfColumns = allColumns.filter((c) => c.slug.startsWith("isf-"));
  const fieldCounts = await Promise.all(
    ISF_FIELDS.map(async (f) => (await getIsfQuestionsByField(f.name)).length)
  );
  const aff = EXAM_AFFILIATE.isf;

  return (
    <div className="theme-pii pb-16">
      <section
        className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10"
        style={{ background: "var(--c-pii-soft)", borderColor: "var(--c-border)" }}
      >
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "情報・サイバーセキュリティ初級", path: "/isf/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">
            ホーム
          </SiteLink>{" "}
          / <span>情報・サイバーセキュリティ初級</span>
        </nav>
        <h1
          className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight"
          style={{ color: "var(--c-pii-ink)" }}
        >
          情報・サイバーセキュリティ初級
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-pii)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-pii-ink)" }}>
          職場の書類やパソコン、メール、スマートフォンの扱い方から、外部からの攻撃、コンピュータの基礎まで。本試験の4課題に沿った
          {allQuestions.length}問のオリジナル練習問題集です。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <SiteLink href="/isf/q/isf-001/" className="btn-accent">
            問題を解き始める →
          </SiteLink>
          <SiteLink
            href="/isf/moshi/"
            className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
            style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
          >
            模擬試験を受ける（80問・60分・課題別判定）→
          </SiteLink>
          <SiteLink
            href="/isf/mock/"
            className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
            style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
          >
            腕試しテスト（ランダム20問・採点）→
          </SiteLink>
          <SiteLink
            href="/isf/ichimon/"
            className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
            style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
          >
            一問一答（○×）→
          </SiteLink>
        </div>
      </section>

      {/* 前回チェックした講座(再訪者の再クリック導線。記録が無ければ何も出ない) */}
      <RecentCourseReminder exam="isf" placement="return_top" className="mb-8" />

      {/* カウントダウン: 申込期間中は「申込締切まで」を優先表示し、協会の申込ページへ送る(isec と同じ形)。
          申込の A8 リンク(applyHref)が届くまではカウントダウンだけを出す。 */}
      <ExamCountdown
        exams={ISF_EXAMS}
        accent="var(--c-pii)"
        accentSoft="var(--c-pii-soft)"
        apply={
          aff.applyHref && aff.applyPixel
            ? { href: aff.applyHref, course: "isf", pixel: aff.applyPixel }
            : undefined
        }
        calendar={{ examName: "情報・サイバーセキュリティ初級認定試験", path: "/isf/" }}
      />

      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="space-y-3">
          {ISF_FIELDS.map((f, i) => (
            <SiteLink
              key={f.slug}
              href={`/isf/field/${f.slug}/`}
              className="card p-5 no-underline group block"
              style={{ borderLeft: "3px solid var(--c-pii)" }}
            >
              <div className="flex items-start justify-between mb-1 gap-3">
                <p className="text-base font-bold text-[color:var(--c-ink)] font-serif">
                  <span
                    className="text-xs font-normal mr-2 px-1.5 py-0.5 rounded align-middle"
                    style={{ background: "var(--c-pii-soft)", color: "var(--c-pii-ink)" }}
                  >
                    {f.task}
                  </span>
                  {f.name}
                </p>
                <span className="text-xs text-[color:var(--c-text-sub)] shrink-0">{fieldCounts[i]}問</span>
              </div>
              <p className="text-sm text-[color:var(--c-text-sub)] mt-2 leading-relaxed">{f.desc}</p>
            </SiteLink>
          ))}
        </div>
      </section>

      {/* 2026-10-07 に協会の /isme/・/isme/naiyou.php と SMART講座ページ(k_isf)で照合済み(80問・60分・受験料・課題名)。
          合格基準は、協会の試験ページが「70%以上(難易度により調整あり)」、講座ページが「I〜IV 各々70%以上」と書いている。
          2026-10-24 の照合でも同じだったので、実施団体である協会の表記を先に出し、講座ページの表記を添える。
          学割・CBT/IBT の加算額は 10-24 の照合で足した。協会ページには「4肢択一」の語は無く「マークシート方式」とある。
          受験料の改定(2027年6月の回から 8,800→12,100円)と、2027年の日程(2/21・6/27・10/17)は、ユーザーが協会の公式ページで照合。 */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">試験の概要</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] space-y-2">
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">試験形式</span>　マークシート方式・80問・60分
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">出題範囲</span>
            　課題Ⅰ 情報セキュリティ総論／課題Ⅱ 脅威と情報セキュリティ対策／課題Ⅲ サイバーセキュリティ対策／課題Ⅳ
            コンピュータの一般知識
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">合格基準</span>
            　70%以上（問題の難易度により調整される場合がある）。SMART合格講座の案内では「課題Ⅰ〜Ⅳ 各々70%以上」
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">受験料</span>　一般 8,800円・学生 7,040円／CBT会場 +1,500円／オンラインIBT +3,000円（いずれも税込）。2027年6月の回から一般 12,100円に改定
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">試験日</span>　2027年は2月21日・6月27日・10月17日（管理士と同じ日）
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">実施機関</span>
            　一般財団法人 全日本情報学習振興協会
          </p>
          <p className="text-xs pt-2">
            ※旧称は「情報セキュリティ初級認定試験」です。最新の日程・受験料・出題範囲は必ず協会の公式サイトでご確認ください。
          </p>
        </div>
        <OfficialSiteLink exam="isf" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。
          どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="isf" />

      <IsfCourseAd setPrice />

      {/* 次に受ける試験。初級は協会の情報セキュリティ系の入口で、上位が管理士。 */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">初級のあとに受ける試験</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] leading-relaxed space-y-2">
          <p>
            初級の上位にあたるのが、同じ協会の
            <SiteLink href="/isec/" className="underline hover:no-underline">
              情報・サイバーセキュリティ管理士
            </SiteLink>
            です。課題Ⅰ〜Ⅲ（情報セキュリティ総論・脅威と情報セキュリティ対策・サイバーセキュリティ対策）は初級と同じ柱で、管理士には課題Ⅳ（コンピュータの一般知識）が無いかわりに、180問・120分でより深く問われます。違いは
            <SiteLink href="/column/isec-isf-hikaku/" className="underline hover:no-underline">
              初級と管理士の違い
            </SiteLink>
            にまとめています。
          </p>
          <p>
            個人情報の扱いまで広げるなら、
            <SiteLink href="/pii/" className="underline hover:no-underline">
              個人情報保護士
            </SiteLink>
            ・
            <SiteLink href="/mynumber/" className="underline hover:no-underline">
              マイナンバー実務検定
            </SiteLink>
            も同じ協会が実施しています。
          </p>
        </div>
      </section>

      {/* 内容が近い協会の試験へ。申込受付中なら締切と申込リンクも出す(2026-12-12。lib/kyokai-next.ts) */}
      <KyokaiNextExams exam="isf" placement="top" className="mb-12" />

      {/* コラム */}
      {isfColumns.length > 0 && (
        <section className="border-t border-[color:var(--c-border)] pt-8 mt-8">
          <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">コラム</h2>
          <div className="space-y-2">
            {isfColumns.slice(0, 6).map((col) => (
              <SiteLink
                key={col.slug}
                href={`/column/${col.slug}/`}
                className="block py-2 text-sm text-[color:var(--c-text)] no-underline hover:text-[color:var(--c-pii)] border-b border-[color:var(--c-border)] last:border-b-0"
              >
                {col.title}
              </SiteLink>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
