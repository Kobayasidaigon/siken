import KyokaiNextExams from "@/components/KyokaiNextExams";
import SiteLink from "@/components/SiteLink";
import { getAllCacQuestions, getCacQuestionsByField } from "@/lib/cac-questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import CacCourseAd from "@/components/CacCourseAd";
import { pageMetadata } from "@/lib/page-metadata";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import { CAC_FIELDS } from "@/lib/cac-fields";
import ExamCountdown from "@/components/ExamCountdown";
import { CAC_EXAMS } from "@/lib/exam-dates";
import { EXAM_AFFILIATE } from "@/lib/affiliate-links";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/cac/",
  title: "会社法法務士 練習問題・過去問対策【全160問・無料】",
  description:
    "会社法法務士認定試験のオリジナル練習問題と試験日程・申込締切をまとめたページ。会社の設立・株式・株主総会と役員・計算から、組織再編・持分会社・社債まで。",
});

export default async function CacPage() {
  const allQuestions = await getAllCacQuestions();
  const allColumns = await getAllColumns();
  const cacColumns = allColumns.filter((c) => c.slug.startsWith("cac-"));
  const fieldCounts = await Promise.all(
    CAC_FIELDS.map(async (f) => (await getCacQuestionsByField(f.name)).length)
  );
  // 問題は分野ごとに順次公開する(2026-10-31 時点は準備中)。0問のあいだは問題・模試への導線を出さない。
  const ready = allQuestions.length > 0;
  const aff = EXAM_AFFILIATE.cac;

  return (
    <div className="theme-pii pb-16">
      <section
        className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10"
        style={{ background: "var(--c-pii-soft)", borderColor: "var(--c-border)" }}
      >
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "会社法法務士", path: "/cac/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">
            ホーム
          </SiteLink>{" "}
          / <span>会社法法務士</span>
        </nav>
        <h1
          className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight"
          style={{ color: "var(--c-pii-ink)" }}
        >
          会社法法務士
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-pii)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-pii-ink)" }}>
          会社の設立・株式・株主総会と役員・計算から、組織再編・持分会社・社債まで。会社法の条文構成に沿ったオリジナル練習問題集です。
          {ready ? `（${allQuestions.length}問）` : "練習問題は分野ごとに準備中です。先に試験日程と申込締切をまとめています。"}
        </p>
        {/* 勉強の順番が初めての人にも分かるよう、ボタンを基礎編→模試→本番レベルの段に分けた(2026-12-12)。
            リンク先と文言は変えていない(並びと段の見出しだけ) */}
        {ready ? (
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-xs font-bold mb-2" style={{ color: "var(--c-pii-ink)" }}>
                <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-pii)" }}>STEP 1</span>
                基礎編で知識を固める<span className="font-normal text-[color:var(--c-text-sub)]">　分野別の練習問題</span>
              </p>
              <div className="flex flex-wrap gap-3">
                <SiteLink href="/cac/q/cac-001/" className="btn-accent">
                  問題を解き始める →
                </SiteLink>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold mb-2" style={{ color: "var(--c-pii-ink)" }}>
                <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-pii)" }}>STEP 2</span>
                基礎編の模試で実力を確かめる<span className="font-normal text-[color:var(--c-text-sub)]">　採点つき</span>
              </p>
              <div className="flex flex-wrap gap-3">
                <SiteLink
                  href="/cac/moshi/"
                  className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
                  style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
                >
                  模擬試験を受ける（60問・150分）→
                </SiteLink>
                <SiteLink
                  href="/cac/mock/"
                  className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
                  style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
                >
                  腕試しテスト（ランダム20問・採点）→
                </SiteLink>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold mb-2" style={{ color: "var(--c-pii-ink)" }}>
                <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-pii)" }}>STEP 3</span>
                本番レベルで仕上げる<span className="font-normal text-[color:var(--c-text-sub)]">　基礎編より難しい問題</span>
              </p>
              <div className="flex flex-wrap gap-3">
                <SiteLink
                  href="/cac/honban/"
                  className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
                  style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
                >
                  本番レベル問題集（基礎編より難しい問題）→
                </SiteLink>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 flex flex-wrap gap-3">
          <SiteLink href="/column/cac-nittei/" className="btn-accent">
              試験日程と申込締切を見る →
            </SiteLink>
          </div>
        )}
      </section>

      {/* 前回チェックした講座(再訪者の再クリック導線。記録が無ければ何も出ない) */}
      <RecentCourseReminder exam="cac" placement="return_top" className="mb-8" />

      {/* カウントダウン: 申込期間中は「申込締切まで」を優先表示し、協会の申込ページへ送る(dxa と同じ形) */}
      <ExamCountdown
        exams={CAC_EXAMS}
        accent="var(--c-pii)"
        accentSoft="var(--c-pii-soft)"
        apply={
          aff.applyHref && aff.applyPixel
            ? { href: aff.applyHref, course: "cac", pixel: aff.applyPixel }
            : undefined
        }
        calendar={{ examName: "会社法法務士認定試験", path: "/cac/" }}
      />

      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="space-y-3">
          {CAC_FIELDS.map((f, i) => {
            const body = (
              <>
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
                  <span className="text-xs text-[color:var(--c-text-sub)] shrink-0">
                    {fieldCounts[i] > 0 ? `${fieldCounts[i]}問` : "準備中"}
                  </span>
                </div>
                <p className="text-sm text-[color:var(--c-text-sub)] mt-2 leading-relaxed">{f.desc}</p>
              </>
            );
            return fieldCounts[i] > 0 ? (
              <SiteLink
                key={f.slug}
                href={`/cac/field/${f.slug}/`}
                className="card p-5 no-underline group block"
                style={{ borderLeft: "3px solid var(--c-pii)" }}
              >
                {body}
              </SiteLink>
            ) : (
              <div key={f.slug} className="card p-5 block" style={{ borderLeft: "3px solid var(--c-border)" }}>
                {body}
              </div>
            );
          })}
        </div>
      </section>

      {/* 2026-10-31 に協会の公式ページ(https://www.joho-gakushu.or.jp/cac/)と試験日程の一覧(schedule/2026.php)で確認。第18回の日程は 2026-12-16 に再確認 */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">試験の概要</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] space-y-2">
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">試験形式</span>　60問・150分（10:00〜12:45）
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">出題範囲</span>　会社法の第1編 総則、第2編 株式会社（設立〜清算）、第3編 持分会社、第4編 社債、第5編 組織変更・合併・会社分割・株式交換・株式移転・株式交付、第6編 外国会社、第7編 雑則（第8編 罰則は出題なし）
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　70%以上（問題の難易度により調整し、70%未満でも合格とする場合がある）
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">受験料</span>　一般 16,500円／学割 13,200円（税込）。CBTは会場費1,500円、オンラインIBTはカメラ送料3,000円が別途
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">試験日</span>　年2回程度。次は第18回 2027年6月27日（申込は2027年1月19日〜5月13日）。
            <SiteLink href="/column/cac-nittei/" className="underline hover:no-underline">
              詳しい日程・申込方法
            </SiteLink>
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">受験方式</span>　公開会場（マークシート）・CBT・オンラインIBT
          </p>
          <p>
            <span className="font-bold text-[color:var(--c-ink)]">実施機関</span>　一般財団法人 全日本情報学習振興協会
          </p>
          <p className="text-xs pt-2">※最新の日程・受験料・出題範囲は必ず公式サイトでご確認ください。</p>
        </div>
        <OfficialSiteLink exam="cac" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="cac" />

      <CacCourseAd />

      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">あわせて学ぶと役に立つ試験</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] leading-relaxed">
          <p>
            会社法法務士は、総務・法務・経営企画の担当者、経営者、起業を考えている方に向いた試験です。関連する試験の問題集もあります:{" "}
            <SiteLink href="/ccm/" className="underline hover:no-underline">企業危機・コンプライアンス管理士</SiteLink>・
            <SiteLink href="/bijihou2/" className="underline hover:no-underline">ビジネス実務法務検定2級</SiteLink>・
            <SiteLink href="/ccc/" className="underline hover:no-underline">民法法務士</SiteLink>・
            <SiteLink href="/llc/" className="underline hover:no-underline">労働法務士</SiteLink>
          </p>
        </div>
      </section>

      {/* 内容が近い協会の試験へ。申込受付中なら締切と申込リンクも出す(2026-12-12。lib/kyokai-next.ts) */}
      <KyokaiNextExams exam="cac" placement="top" className="mb-12" />

      {/* コラム */}
      {cacColumns.length > 0 && (
        <section className="border-t border-[color:var(--c-border)] pt-8 mt-8">
          <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">コラム</h2>
          <div className="space-y-2">
            {cacColumns.slice(0, 6).map((col) => (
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
