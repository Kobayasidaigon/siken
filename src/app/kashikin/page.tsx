import SiteLink from "@/components/SiteLink";
import { getAllQuestions } from "@/lib/questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import KashikinCourseAd from "@/components/KashikinCourseAd";
import { pageMetadata } from "@/lib/page-metadata";
import { KASHIKIN_EXAMS } from "@/lib/exam-dates";
import ExamCountdown from "@/components/ExamCountdown";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/kashikin/",
  title: "貸金業務取扱主任者 練習問題・過去問対策【全504問・無料】",
  description: "貸金業務取扱主任者のオリジナル練習問題504問を無料公開。貸金業法・利息制限法・民法・資金需要者保護の4分野を、1問ずつの詳しい解説で演習できます。過去問対策の総仕上げにも。",
});

export default async function KashikinPage() {
  const questions = await getAllQuestions();
  const columns = await getAllColumns();
  const totalQuestions = questions.length;

  const fields = [
    { name: "貸金業法", slug: "kashikingyouhou", topic: "登録・監督・業務規制・取立てルール", count: questions.filter(q => q.field === "貸金業法").length },
    { name: "利息制限法・出資法", slug: "risoku", topic: "上限金利と超過利息の罰則", count: questions.filter(q => q.field === "利息制限法・出資法").length },
    { name: "民法・民事訴訟法", slug: "minpou", topic: "契約・保証・時効・強制執行", count: questions.filter(q => q.field === "民法・民事訴訟法").length },
    { name: "資金需要者等の保護", slug: "hogo", topic: "個人情報保護と消費者契約", count: questions.filter(q => q.field === "資金需要者等の保護").length },
  ];

  return (
    <div className="theme-kashikin pb-16">
      {/* Hero */}
      <section
        className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10"
        style={{ background: "var(--c-kashikin-soft)", borderColor: "var(--c-border)" }}
      >
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "貸金業務取扱主任者", path: "/kashikin/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">ホーム</SiteLink> / <span>貸金業務取扱主任者</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight" style={{ color: "var(--c-kashikin-ink)" }}>
          貸金業務取扱主任者
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-kashikin)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-kashikin-ink)" }}>
          {totalQuestions}問、4分野。本試験の日まで逆算して解く、オリジナル練習問題集です。
        </p>
        {/* 勉強の順番が初めての人にも分かるよう、ボタンを基礎編→模試→本番レベルの段に分けた(2026-12-12)。
            リンク先と文言は変えていない(並びと段の見出しだけ) */}
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--c-kashikin-ink)" }}>
              <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-kashikin)" }}>STEP 1</span>
              基礎編で知識を固める<span className="font-normal text-[color:var(--c-text-sub)]">　分野別の練習問題</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink href="/exam/0/" className="btn-accent">問題を解き始める →</SiteLink>
              <SiteLink
                href="/kashikin/ichimon/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                一問一答（○×）→
              </SiteLink>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--c-kashikin-ink)" }}>
              <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-kashikin)" }}>STEP 2</span>
              基礎編の模試で実力を確かめる<span className="font-normal text-[color:var(--c-text-sub)]">　採点つき</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink
                href="/kashikin/moshi/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                模擬試験を受ける（50問・120分）→
              </SiteLink>
              <SiteLink
                href="/kashikin/mock/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                腕試しテスト（ランダム20問・採点）→
              </SiteLink>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--c-kashikin-ink)" }}>
              <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-kashikin)" }}>STEP 3</span>
              本番レベルで仕上げる<span className="font-normal text-[color:var(--c-text-sub)]">　基礎編より難しい問題</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink
                href="/kashikin/honban/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                本番レベル問題集（基礎編より難しい問題）→
              </SiteLink>
            </div>
          </div>
        </div>
      </section>

      {/* 前回チェックした講座(再訪者の再クリック導線。記録が無ければ何も出ない) */}
      <RecentCourseReminder exam="kashikin" placement="return_top" className="mb-8" />

      {/* カウントダウン: 申込期間中は「申込締切まで」を優先表示 */}
      <ExamCountdown exams={KASHIKIN_EXAMS} accent="var(--c-kashikin)" accentSoft="var(--c-kashikin-soft)" examWord="次回本試験" lead="kashikin" calendar={{ examName: "貸金業務取扱主任者", path: "/kashikin/" }} />

      {/* 分野別 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {fields.map((f) => (
            <SiteLink
              key={f.slug}
              href={`/field/${f.slug}/`}
              className="card p-4 no-underline group block"
              style={{ borderLeft: "3px solid var(--c-kashikin)" }}
            >
              <div className="flex items-center justify-between mb-1">
                <p className="text-sm font-bold text-[color:var(--c-ink)]">{f.name}</p>
                <span className="text-xs text-[color:var(--c-text-sub)]">{f.count}問</span>
              </div>
              <p className="text-xs text-[color:var(--c-text-sub)]">{f.topic}</p>
            </SiteLink>
          ))}
        </div>
      </section>

      {/* 試験概要 */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">試験の概要</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] space-y-2">
          <p><span className="font-bold text-[color:var(--c-ink)]">試験日</span>　令和8年度は2026年11月15日（日）。第5回から令和7年度の第20回まで、いずれも11月の第3日曜日に実施　<SiteLink href="/column/shiken-nittei/" className="underline hover:no-underline">詳しい日程・申込方法 →</SiteLink></p>
          <p><span className="font-bold text-[color:var(--c-ink)]">試験形式</span>　四肢択一 50問・2時間</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　試験ごとに決まる（第18回〜第20回は50問中30〜31問）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　8,500円</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">実施機関</span>　日本貸金業協会</p>
          <p><SiteLink href="/guide/" className="underline hover:no-underline">試験科目・出題数の目安・勉強の進め方（学習ガイド）→</SiteLink></p>
        </div>
        <OfficialSiteLink exam="kashikin" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。
          どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="kashikin" />

      <KashikinCourseAd
        headline="本試験まで逆算で対策するなら"
        body="貸金業務取扱主任者試験は、貸金業法などの法令、民法などの取引に関する法令と実務、資金需要者等の保護、財務・会計の4科目から出題されます。通信講座のアガルートアカデミーは貸金業務取扱主任者講座を提供しており、講義で範囲と法改正への対応を体系的に押さえられます。"
      />

      {/* 協会の関連試験(2026-10-31 追加) */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">あわせて学ぶと役に立つ試験</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] leading-relaxed space-y-2">
          <p>
            貸付契約や保証の土台になる民法を、総則から相続まで通して学ぶなら<SiteLink href="/ccc/" className="underline hover:no-underline">民法法務士</SiteLink>（全日本情報学習振興協会）も選択肢になります。
          </p>
        </div>
      </section>

      {/* コラム（貸金関連のみ） */}
      {(() => {
        const kashikinSlugSet = new Set([
          "goukakuritsu", "benkyouhou", "osusume-text", "shiken-nittei",
          "kashikingyou-toha", "benkyou-jikan", "takken-hikaku",
        ]);
        const kashikinColumns = columns.filter(
          (c) => c.slug.startsWith("kashikin-") || kashikinSlugSet.has(c.slug)
        );
        if (kashikinColumns.length === 0) return null;
        return (
          <section className="border-t border-[color:var(--c-border)] pt-8">
            <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">コラム</h2>
            <div className="space-y-2">
              {kashikinColumns.slice(0, 6).map((col) => (
                <SiteLink
                  key={col.slug}
                  href={`/column/${col.slug}/`}
                  className="block py-2 text-sm text-[color:var(--c-text)] no-underline hover:text-[color:var(--c-kashikin)] border-b border-[color:var(--c-border)] last:border-b-0"
                >
                  {col.title}
                </SiteLink>
              ))}
            </div>
            {kashikinColumns.length > 6 && (
              <SiteLink href="/column/#kashikin" className="inline-block mt-4 text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-kashikin)] underline">
                貸金業務取扱主任者のコラムをすべて見る →
              </SiteLink>
            )}
          </section>
        );
      })()}
    </div>
  );
}
