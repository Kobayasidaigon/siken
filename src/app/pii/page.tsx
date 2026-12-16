import KyokaiNextExams from "@/components/KyokaiNextExams";
import SiteLink from "@/components/SiteLink";
import { getAllPiiQuestions, getPiiQuestionsByField } from "@/lib/pii-questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import PiiCourseAd from "@/components/PiiCourseAd";
import { PII_TOP_AD } from "@/lib/pii-ad-content";
import { pageMetadata } from "@/lib/page-metadata";
import { PII_EXAMS } from "@/lib/exam-dates";
import ExamCountdown from "@/components/ExamCountdown";
import Moshi2TopLink from "@/components/Moshi2TopLink";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/pii/",
  title: "個人情報保護士 練習問題・過去問対策【全337問・無料】",
  description: "個人情報保護士認定試験のオリジナル練習問題337問を無料公開。個人情報保護法・マイナンバー法・情報セキュリティの3分野を、1問ずつの詳しい解説で演習できます。",
});

const fields = [
  {
    name: "個人情報保護法",
    slug: "hogo-law",
    task: "課題Ⅰ",
    desc: "個人情報の定義、取扱いルール、安全管理措置、第三者提供、本人の権利",
  },
  {
    name: "マイナンバー法",
    slug: "mynumber",
    task: "課題Ⅰ",
    desc: "個人番号の取扱い、特定個人情報の安全管理、利用範囲",
  },
  {
    name: "情報セキュリティ",
    slug: "security",
    task: "課題Ⅱ",
    desc: "脅威と対策、組織・人的・物理的・技術的セキュリティ、暗号と認証",
  },
];

export default async function PiiPage() {
  const allQuestions = await getAllPiiQuestions();
  const allColumns = await getAllColumns();
  const piiColumns = allColumns.filter((c) => c.slug.startsWith("pii-"));

  const fieldCounts = await Promise.all(
    fields.map(async (f) => {
      const qs = await getPiiQuestionsByField(f.name);
      return qs.length;
    })
  );

  // 試験日カウントダウン (公式発表済みの日付リストから次回を自動選択)
  return (
    <div className="theme-pii pb-16">
      {/* Hero */}
      <section
        className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10"
        style={{ background: "var(--c-pii-soft)", borderColor: "var(--c-border)" }}
      >
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "個人情報保護士", path: "/pii/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">ホーム</SiteLink> / <span>個人情報保護士</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight" style={{ color: "var(--c-pii-ink)" }}>
          個人情報保護士
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-pii)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-pii-ink)" }}>
          個人情報を守る側の視点で解く、{allQuestions.length}問。
          法律と情報セキュリティ、両方の知識が問われる認定試験です。
        </p>
        {/* 勉強の順番が初めての人にも分かるよう、ボタンを基礎編→模試→本番レベルの段に分けた(2026-12-12)。
            リンク先と文言は変えていない(並びと段の見出しだけ) */}
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--c-pii-ink)" }}>
              <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-pii)" }}>STEP 1</span>
              基礎編で知識を固める<span className="font-normal text-[color:var(--c-text-sub)]">　分野別の練習問題</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink href="/pii/q/pii-001/" className="btn-accent">問題を解き始める →</SiteLink>
              <SiteLink
                href="/pii/ichimon/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
                style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
              >
                一問一答（○×）→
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
                href="/pii/moshi/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
                style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
              >
                模擬試験を受ける（100問・150分・課題別判定）→
              </SiteLink>
              <Moshi2TopLink certId="pii" />
              <SiteLink
                href="/pii/mock/"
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
                href="/pii/honban/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
                style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
              >
                本番レベル問題集（基礎編より難しい問題）→
              </SiteLink>
            </div>
          </div>
        </div>
      </section>

      {/* 前回チェックした講座(再訪者の再クリック導線。記録が無ければ何も出ない) */}
      <RecentCourseReminder exam="pii" placement="return_top" className="mb-8" />

      {/* カウントダウン: 申込期間中は「申込締切まで」を優先表示 */}
      <ExamCountdown
        exams={PII_EXAMS}
        accent="var(--c-pii)"
        accentSoft="var(--c-pii-soft)"
        apply={{
          href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fpiip%2F",
          course: "pii",
          pixel: "https://www11.a8.net/0.gif?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2",
        }}
        calendar={{ examName: "個人情報保護士", path: "/pii/" }}
      />

      {/* 分野 - 縦1列の大きめカード */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="space-y-3">
          {fields.map((f, i) => (
            <SiteLink
              key={f.slug}
              href={`/pii/field/${f.slug}/`}
              className="card p-5 no-underline group block"
              style={{ borderLeft: "3px solid var(--c-pii)" }}
            >
              <div className="flex items-start justify-between mb-1 gap-3">
                <div>
                  <p className="text-base font-bold text-[color:var(--c-ink)] font-serif">{f.name}</p>
                  <p className="text-xs text-[color:var(--c-text-sub)] mt-0.5">出題：{f.task}</p>
                </div>
                <span className="text-xs text-[color:var(--c-text-sub)] shrink-0">{fieldCounts[i]}問</span>
              </div>
              <p className="text-sm text-[color:var(--c-text-sub)] mt-2 leading-relaxed">{f.desc}</p>
            </SiteLink>
          ))}
        </div>
      </section>

      {/* この資格を受けるのは */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">この資格を受けるのはどんな人</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] leading-relaxed space-y-2">
          <p>個人情報保護の担当者、コンプライアンス部門の方、企業の法務・総務の方がよく受験されています。</p>
          <p>最近は、マーケティング担当者やシステム開発者が受けるケースも増えています。個人データの扱いが業務に関わる方なら、取得しておいて損はない資格です。</p>
        </div>
      </section>

      {/* 試験概要 */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">試験の概要</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] space-y-2">
          <p><span className="font-bold text-[color:var(--c-ink)]">試験日</span>　年4回（6月・9月・12月・3月頃）　<SiteLink href="/column/pii-nittei/" className="underline hover:no-underline">詳しい日程・申込方法 →</SiteLink></p>
          <p><span className="font-bold text-[color:var(--c-ink)]">試験形式</span>　マークシート 100問（課題Ⅰ 50問 + 課題Ⅱ 50問）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">試験時間</span>　150分</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　各課題70%以上</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　14,300円（公開会場・税込。2027年3月の第86回から）／CBT会場 +1,500円／オンラインIBT +3,000円</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">実施機関</span>　一般財団法人全日本情報学習振興協会</p>
        </div>
        <OfficialSiteLink exam="pii" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。
          どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="pii" />

      <PiiCourseAd headline={PII_TOP_AD.headline} body={PII_TOP_AD.body} setPrice />

      {/* 内容が近い協会の試験へ。申込受付中なら締切と申込リンクも出す(2026-12-12。lib/kyokai-next.ts) */}
      <KyokaiNextExams exam="pii" placement="top" className="mb-12" />

      {/* コラム */}
      {piiColumns.length > 0 && (
        <section className="border-t border-[color:var(--c-border)] pt-8 mt-8">
          <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">コラム</h2>
          <div className="space-y-2">
            {piiColumns.slice(0, 6).map((col) => (
              <SiteLink
                key={col.slug}
                href={`/column/${col.slug}/`}
                className="block py-2 text-sm text-[color:var(--c-text)] no-underline hover:text-[color:var(--c-pii)] border-b border-[color:var(--c-border)] last:border-b-0"
              >
                {col.title}
              </SiteLink>
            ))}
          </div>
          {piiColumns.length > 6 && (
            <SiteLink href="/column/#pii" className="inline-block mt-4 text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-pii)] underline">
              個人情報保護士のコラムをすべて見る →
            </SiteLink>
          )}
        </section>
      )}
    </div>
  );
}
