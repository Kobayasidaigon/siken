import SiteLink from "@/components/SiteLink";
import Daily5Section from "@/components/Daily5Section";
import KyokaiNextExams from "@/components/KyokaiNextExams";
import { getAllBijihouQuestions, getBijihouQuestionsByField } from "@/lib/bijihou-questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import BijihouCourseAd from "@/components/BijihouCourseAd";
import { BIJIHOU_TOP_AD } from "@/lib/bijihou-ad-content";
import { pageMetadata } from "@/lib/page-metadata";
import { BIJIHOU_EXAMS } from "@/lib/exam-dates";
import ExamCountdown from "@/components/ExamCountdown";
import Moshi2TopLink from "@/components/Moshi2TopLink";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import ExamIntro from "@/components/ExamIntro";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/bijihou/",
  title: "ビジネス実務法務検定3級 練習問題・過去問対策【全200問・無料】",
  description: "ビジネス実務法務検定3級のオリジナル練習問題200問を無料公開。民法・商法・会社法・関連法規を1問ずつの解説で演習でき、分野別の練習からランダム出題のテスト、90分の模擬試験まで使えます。",
});

const fields = [
  { name: "法体系・取引の基礎", slug: "kiso", desc: "公法/私法、行為能力、代理、契約成立、意思表示、消滅時効" },
  { name: "民法（債権・契約）", slug: "minpou-saiken", desc: "売買、賃貸借、請負・委任、債務不履行、連帯保証、抵当権、債権譲渡" },
  { name: "民法（物権・担保・相続）", slug: "minpou-bukken", desc: "所有権、共有、占有、担保物権、不法行為、不当利得、親族・相続" },
  { name: "商法・会社法", slug: "kaisya", desc: "株式会社、機関設計、商行為、商業登記、手形・小切手" },
  { name: "関連法規", slug: "kanren", desc: "消費者契約法、独占禁止法、知的財産法、個人情報保護法、労働法" },
];

export default async function BijihouPage() {
  const allQuestions = await getAllBijihouQuestions();
  const allColumns = await getAllColumns();
  const bijihouColumns = allColumns.filter((c) => c.slug.startsWith("bijihou-"));
  const fieldCounts = await Promise.all(
    fields.map(async (f) => {
      const qs = await getBijihouQuestionsByField(f.name);
      return qs.length;
    })
  );

  return (
    <div className="theme-kashikin pb-16">
      <section className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10" style={{ background: "var(--c-kashikin-soft)", borderColor: "var(--c-border)" }}>
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "ビジネス実務法務検定3級", path: "/bijihou/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">ホーム</SiteLink> / <span>ビジネス実務法務検定3級</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight" style={{ color: "var(--c-kashikin-ink)" }}>
          ビジネス実務法務検定3級
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-kashikin)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-kashikin-ink)" }}>
          民法・会社法・関連法規を扱う、{allQuestions.length}問のオリジナル練習問題集です。
        </p>
        {/* 勉強の順番が初めての人にも分かるよう、ボタンを基礎編→模試→本番レベルの段に分けた(2026-12-12)。
            リンク先と文言は変えていない(並びと段の見出しだけ) */}
        {/* 今日の5問は上の段の下にあり、スマホの最初の画面に入らないので入口を置く(2026-12-19) */}
        <a href="#daily5" className="inline-flex items-center gap-1 mt-4 px-3 py-1.5 rounded-full text-xs font-bold no-underline bg-white border" style={{ borderColor: "var(--c-accent)", color: "var(--c-accent-ink)" }}>
          <span aria-hidden="true">📚</span>今日の5問（約2分）↓
        </a>
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--c-kashikin-ink)" }}>
              <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-kashikin)" }}>STEP 1</span>
              基礎編で知識を固める<span className="font-normal text-[color:var(--c-text-sub)]">　分野別の練習問題</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink href="/bijihou/q/bijihou-001/" className="btn-accent">問題を解き始める →</SiteLink>
              <SiteLink
                href="/bijihou/ichimon/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                一問一答（○×・記入式）→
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
                href="/bijihou/moshi/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                模擬試験を受ける（90分・70点合格判定）→
              </SiteLink>
              <Moshi2TopLink certId="bijihou" />
              <SiteLink
                href="/bijihou/mock/"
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
                href="/bijihou/moshi3/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                本番レベル模試（○×30問・設例・組合せつき）→
              </SiteLink>
              <SiteLink
                href="/bijihou/honban/"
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
      {/* 今日の5問(2026-12-19。毎日0時に入れ替わる5問で再訪を増やす。lib/daily5.ts) */}
      <Daily5Section exam="bijihou" honbanHref="/bijihou/honban/" />

      <RecentCourseReminder exam="bijihou" placement="return_top" className="mb-8" />

      {/* カウントダウン: 申込期間中は「申込締切まで」を優先表示(東商IBT/CBTは期間制) */}
      <ExamCountdown exams={BIJIHOU_EXAMS} accent="var(--c-kashikin)" accentSoft="var(--c-kashikin-soft)" periodExam lead="bijihou" calendar={{ examName: "ビジネス実務法務検定3級", path: "/bijihou/" }} />

      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="space-y-3">
          {fields.map((f, i) => (
            <SiteLink key={f.slug} href={`/bijihou/field/${f.slug}/`} className="card p-5 no-underline group block" style={{ borderLeft: "3px solid var(--c-kashikin)" }}>
              <div className="flex items-start justify-between mb-1 gap-3">
                <p className="text-base font-bold text-[color:var(--c-ink)] font-serif">{f.name}</p>
                <span className="text-xs text-[color:var(--c-text-sub)] shrink-0">{fieldCounts[i]}問</span>
              </div>
              <p className="text-sm text-[color:var(--c-text-sub)] mt-2 leading-relaxed">{f.desc}</p>
            </SiteLink>
          ))}
        </div>
      </section>

      {/* 勉強の進め方(src/content/exam-intros/bijihou.md。2026-11-10 追加。分野へのリンクと概要の表だけだったトップに、範囲と分野の対応・勉強の順番を足す) */}
      <ExamIntro exam="bijihou" />

      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">試験の概要</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] space-y-2">
          <p><span className="font-bold text-[color:var(--c-ink)]">試験形式</span>　多肢選択式・90分・100点満点</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　70点以上</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　5,500円（税込）。CBT方式は別途CBT利用料2,200円（税込）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">試験日</span>　年2回（6〜7月、10〜11月）　<SiteLink href="/column/bijihou-nittei/" className="underline hover:no-underline">詳しい日程・申込方法 →</SiteLink></p>
          <p><span className="font-bold text-[color:var(--c-ink)]">実施機関</span>　東京商工会議所</p>
        </div>
        <OfficialSiteLink exam="bijihou" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。
          どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="bijihou" />

      <BijihouCourseAd headline={BIJIHOU_TOP_AD.headline} body={BIJIHOU_TOP_AD.body} />

      {/* 東商の利用者を、内容が近い協会の試験へ(2026-12-09。lib/kyokai-next.ts) */}
      <KyokaiNextExams exam="bijihou" placement="top" className="mb-12" />

      {/* コラム */}
      {bijihouColumns.length > 0 && (
        <section className="border-t border-[color:var(--c-border)] pt-8 mt-8">
          <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">コラム</h2>
          <div className="space-y-2">
            {bijihouColumns.slice(0, 6).map((col) => (
              <SiteLink
                key={col.slug}
                href={`/column/${col.slug}/`}
                className="block py-2 text-sm text-[color:var(--c-text)] no-underline hover:text-[color:var(--c-kashikin)] border-b border-[color:var(--c-border)] last:border-b-0"
              >
                {col.title}
              </SiteLink>
            ))}
          </div>
          {bijihouColumns.length > 6 && (
            <SiteLink href="/column/#bijihou" className="inline-block mt-4 text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-kashikin)] underline">
              ビジネス実務法務検定3級のコラムをすべて見る →
            </SiteLink>
          )}
        </section>
      )}
    </div>
  );
}
