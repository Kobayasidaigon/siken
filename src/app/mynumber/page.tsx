import KyokaiNextExams from "@/components/KyokaiNextExams";
import SiteLink from "@/components/SiteLink";
import { getAllMynumberQuestions, getMynumberQuestionsByField } from "@/lib/mynumber-questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import MynumberCourseAd from "@/components/MynumberCourseAd";
import { MYNUMBER_TOP_AD } from "@/lib/mynumber-ad-content";
import { pageMetadata } from "@/lib/page-metadata";
import { MYNUMBER_EXAMS } from "@/lib/exam-dates";
import ExamCountdown from "@/components/ExamCountdown";
import Moshi2TopLink from "@/components/Moshi2TopLink";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/mynumber/",
  title: "マイナンバー実務検定3級 練習問題・過去問対策【全200問・無料】",
  description: "マイナンバー実務検定3級のオリジナル練習問題200問を無料公開。番号法・個人番号カード・特定個人情報の保護を、1問ずつの詳しい解説で演習できます。",
});

const fields = [
  { name: "番号法の概要", slug: "outline", desc: "番号法の目的、利用範囲、個人番号・法人番号の定義、本人確認" },
  { name: "個人番号カード・利用", slug: "card", desc: "個人番号カード、電子証明書、マイナポータル、社会保障分野での利用" },
  { name: "特定個人情報保護", slug: "protection", desc: "提供制限、情報提供ネットワークシステム、PIA、個人情報保護法との関係" },
  { name: "事業者の取扱い", slug: "business", desc: "本人確認、利用目的、安全管理措置、委託先の監督" },
  { name: "法人番号・罰則・実務", slug: "practice", desc: "法人番号、罰則規定、個人情報保護委員会、実務上のトラブル対応" },
];

export default async function MynumberPage() {
  const allQuestions = await getAllMynumberQuestions();
  const allColumns = await getAllColumns();
  const mynumberColumns = allColumns.filter((c) => c.slug.startsWith("mynumber-"));

  const fieldCounts = await Promise.all(
    fields.map(async (f) => {
      const qs = await getMynumberQuestionsByField(f.name);
      return qs.length;
    })
  );

  return (
    <div className="theme-pii pb-16">
      <section
        className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10"
        style={{ background: "var(--c-pii-soft)", borderColor: "var(--c-border)" }}
      >
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "マイナンバー実務検定3級", path: "/mynumber/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">ホーム</SiteLink> / <span>マイナンバー実務検定3級</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight" style={{ color: "var(--c-pii-ink)" }}>
          マイナンバー実務検定3級
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-pii)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-pii-ink)" }}>
          番号法と個人番号の基本知識を問う、{allQuestions.length}問のオリジナル練習問題集です。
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
              <SiteLink href="/mynumber/q/mynumber-001/" className="btn-accent">問題を解き始める →</SiteLink>
              <SiteLink
                href="/mynumber/ichimon/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
                style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
              >
                一問一答（○×・記入式）→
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
                href="/mynumber/moshi/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-pii-soft)]"
                style={{ borderColor: "var(--c-pii)", color: "var(--c-pii-ink)" }}
              >
                模擬試験を受ける（50問・75分・合否判定）→
              </SiteLink>
              <Moshi2TopLink certId="mynumber" />
              <SiteLink
                href="/mynumber/mock/"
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
                href="/mynumber/honban/"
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
      <RecentCourseReminder exam="mynumber" placement="return_top" className="mb-8" />

      {/* カウントダウン: 申込期間中は「申込締切まで」を優先表示 */}
      <ExamCountdown
        exams={MYNUMBER_EXAMS}
        accent="var(--c-pii)"
        accentSoft="var(--c-pii-soft)"
        apply={{
          href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fnns%2F",
          course: "mynumber",
          pixel: "https://www11.a8.net/0.gif?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2",
        }}
        calendar={{ examName: "マイナンバー実務検定3級", path: "/mynumber/" }}
      />

      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="space-y-3">
          {fields.map((f, i) => (
            <SiteLink key={f.slug} href={`/mynumber/field/${f.slug}/`} className="card p-5 no-underline group block" style={{ borderLeft: "3px solid var(--c-pii)" }}>
              <div className="flex items-start justify-between mb-1 gap-3">
                <p className="text-base font-bold text-[color:var(--c-ink)] font-serif">{f.name}</p>
                <span className="text-xs text-[color:var(--c-text-sub)] shrink-0">{fieldCounts[i]}問</span>
              </div>
              <p className="text-sm text-[color:var(--c-text-sub)] mt-2 leading-relaxed">{f.desc}</p>
            </SiteLink>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">試験の概要</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] space-y-2">
          <p><span className="font-bold text-[color:var(--c-ink)]">試験形式</span>　マークシート 50問・75分</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　70%以上</p>
          {/* 1級・2級の受験料は 2026-10-24 の照合(Cowork・協会ページ)で足した。3級は従来どおり */}
          <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　3級 7,700円（1級 11,000円・2級 8,800円）／CBT会場 +1,500円／オンラインIBT +3,000円（いずれも税込）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">試験日</span>　年4回（6月・9月・12月・3月頃）　<SiteLink href="/column/mynumber-nittei/" className="underline hover:no-underline">詳しい日程・申込方法 →</SiteLink></p>
          <p><span className="font-bold text-[color:var(--c-ink)]">実施機関</span>　全日本情報学習振興協会</p>
        </div>
        <OfficialSiteLink exam="mynumber" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。
          どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="mynumber" />

      <MynumberCourseAd headline={MYNUMBER_TOP_AD.headline} body={MYNUMBER_TOP_AD.body} setPrice />

      {/* 内容が近い協会の試験へ。申込受付中なら締切と申込リンクも出す(2026-12-12。lib/kyokai-next.ts) */}
      <KyokaiNextExams exam="mynumber" placement="top" className="mb-12" />

      {/* コラム */}
      {mynumberColumns.length > 0 && (
        <section className="border-t border-[color:var(--c-border)] pt-8 mt-8">
          <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">コラム</h2>
          <div className="space-y-2">
            {mynumberColumns.slice(0, 6).map((col) => (
              <SiteLink
                key={col.slug}
                href={`/column/${col.slug}/`}
                className="block py-2 text-sm text-[color:var(--c-text)] no-underline hover:text-[color:var(--c-pii)] border-b border-[color:var(--c-border)] last:border-b-0"
              >
                {col.title}
              </SiteLink>
            ))}
          </div>
          {mynumberColumns.length > 6 && (
            <SiteLink href="/column/#mynumber" className="inline-block mt-4 text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-pii)] underline">
              マイナンバー実務検定3級のコラムをすべて見る →
            </SiteLink>
          )}
        </section>
      )}
    </div>
  );
}
