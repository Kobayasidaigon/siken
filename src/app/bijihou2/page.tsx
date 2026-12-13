import SiteLink from "@/components/SiteLink";
import KyokaiNextExams from "@/components/KyokaiNextExams";
import { getAllBijihou2Questions, getBijihou2QuestionsByField } from "@/lib/bijihou2-questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import Bijihou2CourseAd from "@/components/Bijihou2CourseAd";
import { pageMetadata } from "@/lib/page-metadata";
import { BIJIHOU_EXAMS } from "@/lib/exam-dates";
import ExamCountdown from "@/components/ExamCountdown";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import ExamIntro from "@/components/ExamIntro";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/bijihou2/",
  title: "ビジネス実務法務検定2級 練習問題・過去問対策【全200問・無料】",
  description: "ビジネス実務法務検定2級のオリジナル練習問題200問を無料公開。契約・債権回収・倒産処理・会社法・労働法・国際法務まで企業法務の実務範囲を1問ずつの解説で演習でき、分野別の練習からランダム出題のテスト、90分の模擬試験まで使えます。",
});

const fields = [
  { name: "企業取引・契約の法務", slug: "torihiki", desc: "契約の成立と意思表示の瑕疵、代理と表見代理、債務不履行と契約不適合責任、解除、典型契約、定型約款、消滅時効（公式テキスト第1章）" },
  { name: "企業財産の管理と法務", slug: "zaisan", desc: "不動産物権変動と登記、共有、動産の即時取得、特許・意匠・商標・著作権、職務発明、営業秘密と限定提供データ、不正競争行為の類型（第2章）" },
  { name: "企業間取引の法規制", slug: "kigyoukan", desc: "独占禁止法の私的独占・不当な取引制限・不公正な取引方法、課徴金減免制度、企業結合規制、取適法（旧下請法）の義務と禁止行為、フリーランス新法（第3章）" },
  { name: "消費者取引と広告・表示の法規制", slug: "shouhisha", desc: "消費者契約法の取消しと不当条項、特定商取引法とクーリング・オフ、割賦販売法、製造物責任法、景品表示法の優良誤認・有利誤認とステマ規制（第4・7章）" },
  { name: "情報の管理・活用とデジタル社会", slug: "jouhou", desc: "個人情報保護法の第三者提供・越境移転・漏えい報告、仮名加工情報と匿名加工情報、マイナンバー法、電子署名法、電子契約、情報流通プラットフォーム対処法（第5・6章）" },
  { name: "金融・証券業等に関する法規制", slug: "kinyuu", desc: "金融商品取引法の開示制度、インサイダー取引規制、公開買付けと大量保有報告、相場操縦、金融サービス提供法、犯罪収益移転防止法、資金決済法（第8章）" },
  { name: "債権の担保と回収", slug: "saiken", desc: "保証と個人根保証、抵当権・根抵当権、質権・譲渡担保・所有権留保、相殺、債権譲渡、債権者代位権と詐害行為取消権、強制執行と民事保全（第9・10章）" },
  { name: "倒産処理と紛争の予防・解決", slug: "tousan", desc: "破産・民事再生・会社更生・特別清算、別除権、否認権、民事訴訟の手続と既判力、支払督促、少額訴訟、民事調停、ADR、仲裁（第11・12章）" },
  { name: "株式会社の組織と運営", slug: "kaisya", desc: "設立と株式、株主総会と決議の瑕疵、取締役の義務と責任、経営判断の原則、株主代表訴訟、機関設計、計算書類と剰余金配当、組織再編（第13章）" },
  { name: "企業と従業員・地域社会・国際法務", slug: "juugyouin", desc: "労働時間と割増賃金、解雇と有期労働契約、労働者派遣、ハラスメント防止、行政手続法、環境関連法、準拠法と国際裁判管轄、CISG、国際仲裁（第14〜16章）" },
];

export default async function Bijihou2Page() {
  const allQuestions = await getAllBijihou2Questions();
  const allColumns = await getAllColumns();
  const bijihouColumns = allColumns.filter((c) => c.slug.startsWith("bijihou2-"));
  const fieldCounts = await Promise.all(
    fields.map(async (f) => {
      const qs = await getBijihou2QuestionsByField(f.name);
      return qs.length;
    })
  );

  return (
    <div className="theme-kashikin pb-16">
      <section className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10" style={{ background: "var(--c-kashikin-soft)", borderColor: "var(--c-border)" }}>
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "ビジネス実務法務検定2級", path: "/bijihou2/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">ホーム</SiteLink> / <span>ビジネス実務法務検定2級</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight" style={{ color: "var(--c-kashikin-ink)" }}>
          ビジネス実務法務検定2級
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-kashikin)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-kashikin-ink)" }}>
          民法・会社法・関連法規を扱う、{allQuestions.length}問のオリジナル練習問題集です。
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
              <SiteLink href="/bijihou2/q/bijihou2-001/" className="btn-accent">問題を解き始める →</SiteLink>
              <SiteLink
                href="/bijihou2/ichimon/"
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
                href="/bijihou2/moshi/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                模擬試験を受ける（90分・70点合格判定）→
              </SiteLink>
              <SiteLink
                href="/bijihou2/mock/"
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
                href="/bijihou2/moshi3/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                本番レベル模試（組合せ・個数・事例つき40問）→
              </SiteLink>
              <SiteLink
                href="/bijihou2/honban/"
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
      <RecentCourseReminder exam="bijihou2" placement="return_top" className="mb-8" />

      {/* カウントダウン: 申込期間中は「申込締切まで」を優先表示(東商IBT/CBTは期間制) */}
      <ExamCountdown exams={BIJIHOU_EXAMS} accent="var(--c-kashikin)" accentSoft="var(--c-kashikin-soft)" periodExam lead="bijihou2" calendar={{ examName: "ビジネス実務法務検定2級", path: "/bijihou2/" }} />

      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="space-y-3">
          {fields.map((f, i) => (
            <SiteLink key={f.slug} href={`/bijihou2/field/${f.slug}/`} className="card p-5 no-underline group block" style={{ borderLeft: "3px solid var(--c-kashikin)" }}>
              <div className="flex items-start justify-between mb-1 gap-3">
                <p className="text-base font-bold text-[color:var(--c-ink)] font-serif">{f.name}</p>
                <span className="text-xs text-[color:var(--c-text-sub)] shrink-0">{fieldCounts[i]}問</span>
              </div>
              <p className="text-sm text-[color:var(--c-text-sub)] mt-2 leading-relaxed">{f.desc}</p>
            </SiteLink>
          ))}
        </div>
      </section>

      {/* 勉強の進め方(src/content/exam-intros/bijihou2.md。2026-11-10 追加。分野へのリンクと概要の表だけだったトップに、範囲と分野の対応・勉強の順番を足す) */}
      <ExamIntro exam="bijihou2" />

      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">試験の概要</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] space-y-2">
          <p><span className="font-bold text-[color:var(--c-ink)]">試験形式</span>　多肢選択式・90分・100点満点</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　70点以上</p>
          {/* 2026-09-05: 3級の受験料(5,500/7,700円)が残っていた誤記を2級の額に修正。CBTは利用料2,200円込み */}
          <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　IBT方式 7,700円／CBT方式 9,900円（CBT利用料2,200円を含む・いずれも税込）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">試験日</span>　年2回（6〜7月、10〜11月）　<SiteLink href="/column/bijihou-nittei/" className="underline hover:no-underline">詳しい日程・申込方法 →</SiteLink></p>
          <p><span className="font-bold text-[color:var(--c-ink)]">実施機関</span>　東京商工会議所</p>
        </div>
        <OfficialSiteLink exam="bijihou2" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。
          どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="bijihou2" />

      <Bijihou2CourseAd />

      {/* 東商の利用者を、内容が近い協会の試験へ(2026-12-09。lib/kyokai-next.ts) */}
      <KyokaiNextExams exam="bijihou2" placement="top" className="mb-12" />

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
            <SiteLink href="/column/#bijihou2" className="inline-block mt-4 text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-kashikin)] underline">
              ビジネス実務法務検定2級のコラムをすべて見る →
            </SiteLink>
          )}
        </section>
      )}
    </div>
  );
}
