import KyokaiNextExams from "@/components/KyokaiNextExams";
import SiteLink from "@/components/SiteLink";
import { getAllChizai2Questions, getChizai2QuestionsByField } from "@/lib/chizai2-questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import Chizai2CourseAd from "@/components/Chizai2CourseAd";
import { pageMetadata } from "@/lib/page-metadata";
import { CHIZAI_EXAMS } from "@/lib/exam-dates";
import ExamCountdown from "@/components/ExamCountdown";
import Moshi2TopLink from "@/components/Moshi2TopLink";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/chizai2/",
  title: "知的財産管理技能検定2級 練習問題・過去問対策【全231問・無料】",
  description: "知的財産管理技能検定2級のオリジナル練習問題231問を無料公開。戦略・管理から保護・活用・関係法規まで、3級より広い2級の試験範囲を、詳しい解説つきで演習できます。",
});

const fields = [
  { name: "特許法", slug: "patent" },
  { name: "著作権法", slug: "copyright" },
  { name: "意匠法", slug: "design" },
  { name: "商標法", slug: "trademark" },
  { name: "不正競争防止法", slug: "unfair" },
  { name: "関連法規", slug: "related" },
  { name: "実用新案法・種苗法", slug: "utility" },
  { name: "国際条約", slug: "treaty" },
  { name: "知財実務", slug: "practice" },
];

export default async function Chizai2Page() {
  const allQuestions = await getAllChizai2Questions();
  const allColumns = await getAllColumns();
  const chizai2Columns = allColumns.filter((c) => c.slug.startsWith("chizai2-"));

  const fieldCounts = await Promise.all(
    fields.map(async (f) => {
      const qs = await getChizai2QuestionsByField(f.name);
      return qs.length;
    })
  );

  return (
    <div className="theme-chizai pb-16">
      {/* Hero */}
      <section
        className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10"
        style={{ background: "var(--c-chizai-soft)", borderColor: "var(--c-border)" }}
      >
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "知的財産管理技能検定2級", path: "/chizai2/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">ホーム</SiteLink> / <span>知的財産管理技能検定2級</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight" style={{ color: "var(--c-chizai-ink)" }}>
          知的財産管理技能検定 2級
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-chizai)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-chizai-ink)" }}>
          3級の一歩先、実務で使える知財の力を測る国家資格。
          特許・著作権・商標などを、事例に沿ってより深く問う{allQuestions.length}問です。
        </p>
        {/* 勉強の順番が初めての人にも分かるよう、ボタンを基礎編→模試→本番レベルの段に分けた(2026-12-12)。
            リンク先と文言は変えていない(並びと段の見出しだけ) */}
        <div className="mt-6 space-y-5">
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--c-chizai-ink)" }}>
              <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-chizai)" }}>STEP 1</span>
              基礎編で知識を固める<span className="font-normal text-[color:var(--c-text-sub)]">　分野別の練習問題</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink href="/chizai2/q/chizai2-001/" className="btn-accent">問題を解き始める →</SiteLink>
              <SiteLink
                href="/chizai2/ichimon/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-chizai-soft)]"
                style={{ borderColor: "var(--c-chizai)", color: "var(--c-chizai-ink)" }}
              >
                一問一答（○×）→
              </SiteLink>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--c-chizai-ink)" }}>
              <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-chizai)" }}>STEP 2</span>
              基礎編の模試で実力を確かめる<span className="font-normal text-[color:var(--c-text-sub)]">　採点つき</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink
                href="/chizai2/moshi/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-chizai-soft)]"
                style={{ borderColor: "var(--c-chizai)", color: "var(--c-chizai-ink)" }}
              >
                模擬試験を受ける（40問・60分・合否判定）→
              </SiteLink>
              <Moshi2TopLink certId="chizai2" />
              <SiteLink
                href="/chizai2/mock/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-chizai-soft)]"
                style={{ borderColor: "var(--c-chizai)", color: "var(--c-chizai-ink)" }}
              >
                腕試しテスト（ランダム20問・採点）→
              </SiteLink>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold mb-2" style={{ color: "var(--c-chizai-ink)" }}>
              <span className="inline-block px-2 py-0.5 rounded-full mr-2 text-white" style={{ background: "var(--c-chizai)" }}>STEP 3</span>
              本番レベルで仕上げる<span className="font-normal text-[color:var(--c-text-sub)]">　基礎編より難しい問題</span>
            </p>
            <div className="flex flex-wrap gap-3">
              <SiteLink
                href="/chizai2/honban/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-chizai-soft)]"
                style={{ borderColor: "var(--c-chizai)", color: "var(--c-chizai-ink)" }}
              >
                本番レベル問題集（基礎編より難しい問題）→
              </SiteLink>
            </div>
          </div>
        </div>
        <p className="mt-4 text-xs text-[color:var(--c-text-sub)]">
          まず3級から、という方は <SiteLink href="/chizai/" className="underline hover:no-underline" style={{ color: "var(--c-chizai-ink)" }}>知的財産管理技能検定3級の練習問題</SiteLink> へ。
        </p>
      </section>

      {/* 前回チェックした講座(再訪者の再クリック導線。記録が無ければ何も出ない) */}
      <RecentCourseReminder exam="chizai2" placement="return_top" className="mb-8" />

      {/* カウントダウン: 2級と3級は同一機関・同一試験日のため3級の日程を共用。申込期間中は「申込締切まで」を優先表示 */}
      <ExamCountdown exams={CHIZAI_EXAMS} accent="var(--c-chizai)" accentSoft="var(--c-chizai-soft)" lead="chizai2" calendar={{ examName: "知的財産管理技能検定2級", path: "/chizai2/" }} />

      {/* 分野 - タグクラウド風 */}
      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="flex flex-wrap gap-3">
          {fields.map((f, i) => (
            <SiteLink key={f.slug} href={`/chizai2/field/${f.slug}/`} className="no-underline group">
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all group-hover:shadow-sm"
                style={{ background: "var(--c-surface)", color: "var(--c-chizai-ink)", borderColor: "var(--c-chizai-soft)" }}
              >
                {f.name}
                <span className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: "var(--c-chizai-soft)", color: "var(--c-chizai-ink)" }}>
                  {fieldCounts[i]}
                </span>
              </span>
            </SiteLink>
          ))}
        </div>
      </section>

      {/* 3級との違い */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">3級との違い</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] leading-relaxed space-y-2">
          <p>2級は学科40問・実技40問（各60分）で、3級（各30問・45分）より問題数と時間が多く、<span className="font-bold text-[color:var(--c-ink)]">合格基準も満点の80%以上</span>と3級（70%以上）より高く設定されています。学科は4肢択一式（一部に3肢択一を含む）、実技は3級と同じく記述方式とマークシート方式の併用です。試験範囲には、3級の保護・活用・関係法規に加えて、戦略・管理（法務・リスクマネジメント）・調査なども入ります。</p>
          <p>2級の受検資格は3級とは別に定められています。3級の合格（合格日が試験の年度・前年度・前々年度のもの）、知的財産に関する業務での2年以上の実務経験、大学または大学院で検定職種に関する科目を10単位以上修得（郵送申込のみ）、などのいずれかに当てはまる方が受けられます。</p>
        </div>
      </section>

      {/* 試験概要 */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">試験の概要</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] space-y-2">
          <p><span className="font-bold text-[color:var(--c-ink)]">試験日</span>　原則として年3回（3級と同じ試験日）　<SiteLink href="/column/chizai2-nittei/" className="underline hover:no-underline">詳しい日程・受検資格 →</SiteLink></p>
          <p><span className="font-bold text-[color:var(--c-ink)]">試験区分</span>　学科試験と実技試験（両方に合格すると2級知的財産管理技能士）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">受験資格</span>　3級技能検定の合格者（合格日の期限あり）、知的財産に関する業務について2年以上の実務経験がある方 など（3級にも受検資格がありますが、3級は実務経験が不要です）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">実施機関</span>　知的財産教育協会</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　学科8,200円 + 実技8,200円（受検手数料は非課税）</p>
          <p className="text-xs pt-1">受検資格の細かな条件や最新の詳細は、公式サイトの試験要綱で確かめてください。</p>
        </div>
        <OfficialSiteLink exam="chizai2" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。
          どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="chizai2" />

      <Chizai2CourseAd
        headline="2級レンジの論点を体系的に押さえるなら"
        body="知的財産管理技能検定2級は、学科・実技とも満点の80%以上が合格基準です。資格スクールLEC東京リーガルマインドは2級の対策講座を提供しており、講義で論点を体系的に押さえられます。"
      />

      {/* 内容が近い協会の試験へ。申込受付中なら締切と申込リンクも出す(2026-12-12。lib/kyokai-next.ts) */}
      <KyokaiNextExams exam="chizai2" placement="top" className="mb-12" />

      {/* コラム */}
      {chizai2Columns.length > 0 && (
        <section className="border-t border-[color:var(--c-border)] pt-8">
          <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">コラム</h2>
          <div className="space-y-2">
            {chizai2Columns.slice(0, 6).map((col) => (
              <SiteLink
                key={col.slug}
                href={`/column/${col.slug}/`}
                className="block py-2 text-sm text-[color:var(--c-text)] no-underline hover:text-[color:var(--c-chizai)] border-b border-[color:var(--c-border)] last:border-b-0"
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
