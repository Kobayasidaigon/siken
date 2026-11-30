import SiteLink from "@/components/SiteLink";
import { HONBAN_CERTS, getAllHonbanQuestions } from "@/lib/honban-questions";

/** 本番レベル問題集の入口(分野ごとの一覧)。全資格で使い回す。2026-11-30 追加。 */
export default async function HonbanIndexPage({ certId }: { certId: string }) {
  const cert = HONBAN_CERTS[certId];
  const all = await getAllHonbanQuestions(certId);
  const first = all[0];

  return (
    <div className={`${cert.themeClass} pb-16`}>
      <nav className="breadcrumb text-xs text-[color:var(--c-text-sub)] mb-4 flex gap-1">
        <SiteLink href="/">ホーム</SiteLink><span>/</span>
        <SiteLink href={`/${cert.id}/`}>{cert.name}</SiteLink><span>/</span>
        <span className="text-[color:var(--c-ink)]">本番レベル問題集</span>
      </nav>

      <h1 className="text-xl sm:text-2xl font-bold text-[color:var(--c-ink)] mb-2 font-serif">本番レベル問題集</h1>
      <div className="w-12 h-1 mb-5" style={{ background: "var(--c-accent)" }}></div>

      <p className="text-sm text-[color:var(--c-text)] leading-relaxed mb-5 max-w-2xl">
        練習問題（基礎編）で知識を固めた方のための、<strong>本試験の形式と難しさに寄せた{all.length}問</strong>です。
        数字・主体・要件を1か所だけ変えた記述、複数の論点をまたぐ組合せ、事例への当てはめを中心にしています。
        1問ずつ、選択肢ごとの解説と根拠を確認できます。
      </p>

      <div className="card p-5 mb-6 text-sm text-[color:var(--c-text-sub)] space-y-2 max-w-2xl">
        <p><span className="font-bold text-[color:var(--c-ink)]">問題数</span>　{all.length}問（無料・登録不要）</p>
        <p><span className="font-bold text-[color:var(--c-ink)]">内容の確認</span>　どの問題も、根拠の法令・公的資料を確かめた日を問題ごとに記載しています</p>
      </div>

      {first && (
        <p className="mb-8">
          <SiteLink href={`/${cert.id}/honban/q/${first.slug}/`} className="btn-accent">1問めから解き始める →</SiteLink>
        </p>
      )}

      {cert.fields.map((field) => {
        const qs = all.filter((q) => q.field === field);
        if (!qs.length) return null;
        return (
          <section key={field} className="mb-8">
            <h2 className="text-base font-bold text-[color:var(--c-ink)] mb-3 font-serif">
              {field}　<span className="text-xs font-normal text-[color:var(--c-text-sub)]">{qs.length}問</span>
            </h2>
            <div className="space-y-2">
              {qs.map((q) => (
                <SiteLink
                  key={q.slug}
                  href={`/${cert.id}/honban/q/${q.slug}/`}
                  className="card p-4 flex justify-between items-center no-underline"
                  style={{ borderLeft: "3px solid var(--c-accent)" }}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-[color:var(--c-surface)] text-[color:var(--c-ink)] border border-[color:var(--c-border)]">
                        問{q.questionNumber}
                      </span>
                      {q.format && <span className="text-xs px-1.5 py-0.5 rounded bg-red-100 text-red-800">{q.format}</span>}
                    </div>
                    <p className="text-sm text-[color:var(--c-text)] line-clamp-1">{q.title}</p>
                  </div>
                  <span className="text-[color:var(--c-text-sub)] ml-2" aria-hidden>›</span>
                </SiteLink>
              ))}
            </div>
          </section>
        );
      })}

      <p className="text-xs text-[color:var(--c-text-sub)] mt-8 max-w-2xl leading-relaxed">
        ※当サイトで作成したオリジナル問題で、実際の試験問題の転載ではありません。本試験の出題形式の内訳は公式には公開されておらず、形式は受験者の体験談などをもとにしています。
        まず知識を固めたい方は<SiteLink href={`/${cert.id}/`} className="underline hover:no-underline">練習問題（基礎編）</SiteLink>からどうぞ。
      </p>
    </div>
  );
}
