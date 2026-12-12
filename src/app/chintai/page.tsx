import SiteLink from "@/components/SiteLink";
import { getAllChintaiQuestions, getChintaiQuestionsByField } from "@/lib/chintai-questions";
import RecentCourseReminder from "@/components/RecentCourseReminder";
import { getAllColumns } from "@/lib/columns";
import type { Metadata } from "next";
import ChintaiCourseAd from "@/components/ChintaiCourseAd";
import { pageMetadata } from "@/lib/page-metadata";
import { CHINTAI_EXAMS } from "@/lib/exam-dates";
import ExamCountdown from "@/components/ExamCountdown";
import ShikenmaeEntry from "@/components/ShikenmaeEntry";
import ExamVoicesSection from "@/components/ExamVoicesSection";
import OfficialSiteLink from "@/components/OfficialSiteLink";
import JsonLd from "@/components/JsonLd";
import { breadcrumbJsonLd } from "@/lib/quiz-jsonld";

export const metadata: Metadata = pageMetadata({
  path: "/chintai/",
  title: "賃貸不動産経営管理士 練習問題・過去問対策【全200問・無料】",
  description: "賃貸不動産経営管理士のオリジナル練習問題200問を無料公開。賃貸住宅管理業法の登録制度とサブリース規制、借地借家法、建物設備、原状回復まで10分野を1問ずつの解説で演習できます。",
});

const fields = [
  { name: "賃貸住宅管理業法と登録制度", slug: "gyouhou", desc: "登録が必要な事業者と管理戸数200戸の基準、登録の有効期間5年、業務管理者の選任義務、再委託の制限、分別管理、定期報告、国土交通大臣の監督と罰則" },
  { name: "管理受託契約", slug: "jutaku", desc: "管理受託方式とサブリース方式の違い、締結前の重要事項説明と締結時書面、委任の規律と善管注意義務、標準管理委託契約書、再委託と定期報告" },
  { name: "サブリースと特定賃貸借契約", slug: "sublease", desc: "特定転貸事業者と勧誘者、登録の有無にかかわらず適用される規制、誇大広告等の禁止、不当な勧誘等の禁止、特定賃貸借契約の重要事項説明、借賃減額請求" },
  { name: "賃貸借契約と借地借家法", slug: "keiyaku", desc: "普通借家と定期借家、賃貸人の修繕義務、一部滅失による賃料の当然減額、賃借権の譲渡・転貸と承諾、対抗要件、個人根保証の極度額、敷金の意義" },
  { name: "契約の終了・更新と原状回復", slug: "shuuryou", desc: "更新拒絶の通知期間と正当事由、法定更新、解約申入れ、信頼関係破壊の法理、通常損耗・経年変化を除く原状回復、ガイドラインの考え方、自力救済の禁止" },
  { name: "金銭の管理と会計", slug: "kinsen", desc: "家賃・敷金・共益費・礼金の性質、借賃増減額請求と特約の効力、滞納対応と時効、家賃債務保証、分別管理義務、複式簿記の基礎、利回りの計算" },
  { name: "建物の維持保全と設備", slug: "setsubi", desc: "構造と耐震基準、修繕計画、給水方式の違い、排水トラップと封水、電気・ガス設備、換気の3方式、消防用設備、エレベーターの保守、定期調査報告" },
  { name: "入居者の募集と広告規制", slug: "boshuu", desc: "宅建業法の適用と重要事項説明・37条書面、媒介報酬の制限、広告開始時期、おとり広告の禁止、公正競争規約の表示ルール、入居審査とセーフティネット住宅" },
  { name: "賃貸業への支援業務（税・保険・証券化）", slug: "shien", desc: "不動産所得と減価償却、固定資産税と住宅用地の特例、居住用家賃の消費税非課税、貸家建付地の評価、火災保険と地震保険、借家人賠償責任保険、不動産証券化とPM・AM" },
  { name: "賃貸管理の意義と管理士の役割", slug: "igi", desc: "賃貸住宅を取り巻く社会情勢、管理の外部委託の進行、賃貸不動産経営管理士の倫理憲章、守秘義務と個人情報保護、反社会的勢力の排除、住宅セーフティネット制度" },
];

export default async function ChintaiPage() {
  const allQuestions = await getAllChintaiQuestions();
  const allColumns = await getAllColumns();
  const chintaiColumns = allColumns.filter((c) => c.slug.startsWith("chintai-"));
  const fieldCounts = await Promise.all(
    fields.map(async (f) => {
      const qs = await getChintaiQuestionsByField(f.name);
      return qs.length;
    })
  );

  return (
    <div className="theme-kashikin pb-16">
      <section className="-mx-4 px-4 py-10 sm:py-14 border-y mb-10" style={{ background: "var(--c-kashikin-soft)", borderColor: "var(--c-border)" }}>
        <JsonLd data={breadcrumbJsonLd([{ name: "ホーム", path: "/" }, { name: "賃貸不動産経営管理士", path: "/chintai/" }])} />
        <nav className="text-xs text-[color:var(--c-text-sub)] mb-4">
          <SiteLink href="/" className="no-underline hover:underline">ホーム</SiteLink> / <span>賃貸不動産経営管理士</span>
        </nav>
        <h1 className="text-2xl sm:text-3xl font-bold mb-3 font-serif leading-tight" style={{ color: "var(--c-kashikin-ink)" }}>
          賃貸不動産経営管理士
        </h1>
        <div className="w-16 h-1 mb-4" style={{ background: "var(--c-kashikin)" }}></div>
        <p className="text-sm sm:text-base leading-relaxed max-w-lg" style={{ color: "var(--c-kashikin-ink)" }}>
          賃貸住宅管理業法とサブリース規制、借地借家法、建物設備、原状回復まで10分野。{allQuestions.length}問のオリジナル練習問題集です。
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
              <SiteLink href="/chintai/q/chintai-001/" className="btn-accent">問題を解き始める →</SiteLink>
              <SiteLink
                href="/chintai/ichimon/"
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
                href="/chintai/moshi/"
                className="inline-flex items-center px-4 py-2 rounded-lg border text-sm font-medium no-underline transition-colors hover:bg-[color:var(--c-kashikin-soft)]"
                style={{ borderColor: "var(--c-kashikin)", color: "var(--c-kashikin-ink)" }}
              >
                模擬試験を受ける（50問・120分・合格点判定）→
              </SiteLink>
              <SiteLink
                href="/chintai/mock/"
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
                href="/chintai/honban/"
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
      <RecentCourseReminder exam="chintai" placement="return_top" className="mb-8" />

      {/* カウントダウン: 申込期間中(8/3〜9/30)は「申込締切まで」を優先表示。A8の成果は締切直前に集中する */}
      <ExamCountdown exams={CHINTAI_EXAMS} accent="var(--c-kashikin)" accentSoft="var(--c-kashikin-soft)" lead="chintai" calendar={{ examName: "賃貸不動産経営管理士", path: "/chintai/" }} />
      <ShikenmaeEntry exam="chintai" placement="cert_top" />

      <section className="mb-12">
        <h2 className="text-lg font-bold text-[color:var(--c-ink)] mb-5 font-serif">分野から選ぶ</h2>
        <div className="space-y-3">
          {fields.map((f, i) => (
            <SiteLink key={f.slug} href={`/chintai/field/${f.slug}/`} className="card p-5 no-underline group block" style={{ borderLeft: "3px solid var(--c-kashikin)" }}>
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
          {/* 2026-09-05: ITパスポートの雛形(東商IBT/CBT・70点合格)が残ったままの誤記を、
              協議会の令和8年度実施要領(予備校3社の転載で確認)に合わせて修正 */}
          <p><span className="font-bold text-[color:var(--c-ink)]">試験形式</span>　四肢択一・50問・120分（賃貸不動産経営管理士講習の修了者は5問免除・45問・110分）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">合格基準</span>　年度ごとに決定（令和7年度は50問中38点・合格率29.5%）　<SiteLink href="/column/chintai-chokuzen/" className="underline hover:no-underline">直前対策と合格点の推移 →</SiteLink></p>
          <p><span className="font-bold text-[color:var(--c-ink)]">受験料</span>　12,000円（税込）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">試験日</span>　年1回・11月（令和8年度は11月15日、申込は8月3日〜9月30日）</p>
          <p><span className="font-bold text-[color:var(--c-ink)]">実施機関</span>　一般社団法人賃貸不動産経営管理士協議会</p>
        </div>
        <OfficialSiteLink exam="chintai" />
      </section>

      {/* 合格報告(掲載済みがあれば)と、受験直後の方への報告のお願い。
          どちらも条件を満たさなければ何も出ない */}
      <ExamVoicesSection exam="chintai" />

      <ChintaiCourseAd />

      {/* 協会の関連試験(2026-10-31 追加) */}
      <section className="mb-12">
        <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">あわせて学ぶと役に立つ試験</h2>
        <div className="card p-5 text-sm text-[color:var(--c-text-sub)] leading-relaxed space-y-2">
          <p>
            賃貸借や契約の土台になる民法を、総則から相続まで通して学ぶなら<SiteLink href="/ccc/" className="underline hover:no-underline">民法法務士</SiteLink>（全日本情報学習振興協会）も選択肢になります。
          </p>
        </div>
      </section>

      {/* コラム */}
      {chintaiColumns.length > 0 && (
        <section className="border-t border-[color:var(--c-border)] pt-8 mt-8">
          <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-4 font-serif">コラム</h2>
          <div className="space-y-2">
            {chintaiColumns.slice(0, 6).map((col) => (
              <SiteLink
                key={col.slug}
                href={`/column/${col.slug}/`}
                className="block py-2 text-sm text-[color:var(--c-text)] no-underline hover:text-[color:var(--c-kashikin)] border-b border-[color:var(--c-border)] last:border-b-0"
              >
                {col.title}
              </SiteLink>
            ))}
          </div>
          {chintaiColumns.length > 6 && (
            <SiteLink href="/column/#chintai" className="inline-block mt-4 text-sm text-[color:var(--c-text-sub)] no-underline hover:text-[color:var(--c-kashikin)] underline">
              賃貸不動産経営管理士のコラムをすべて見る →
            </SiteLink>
          )}
        </section>
      )}
    </div>
  );
}
