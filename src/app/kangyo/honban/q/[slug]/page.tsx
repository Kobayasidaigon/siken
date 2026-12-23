import { notFound } from "next/navigation";
import { canShowUcanAd } from "@/lib/ucan-policy";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import { getHonbanQuestion, getHonbanSlugs } from "@/lib/honban-questions";
import HonbanQuestionPage from "@/components/HonbanQuestionPage";
import KangyoCourseAd from "@/components/KangyoCourseAd";

const CERT = "kangyo";

export function generateStaticParams() {
  return getHonbanSlugs(CERT).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const q = await getHonbanQuestion(CERT, slug);
  if (!q) return {};
  return pageMetadata({
    path: `/${CERT}/honban/q/${slug}/`,
    title: `管理業務主任者 本番レベル 問${q.questionNumber}｜${q.title}`,
    description: `管理業務主任者の本番レベル問題。${q.title}（${q.format}）。選択肢ごとの解説と根拠つき。`,
    // 問題ページは検索の入口にしない(基礎編の問題ページと同じ扱い)
    noindex: true,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const q = await getHonbanQuestion(CERT, slug);
  if (!q) notFound();
  return <HonbanQuestionPage certId={CERT} q={q} courseAd={<KangyoCourseAd showUcan={canShowUcanAd({ content: `${q.questionText}\n${q.content}` })} />} />;
}
