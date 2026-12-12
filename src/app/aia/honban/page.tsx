import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import HonbanIndexPage from "@/components/HonbanIndexPage";

export const metadata: Metadata = pageMetadata({
  path: "/aia/honban/",
  title: "AI活用アドバイザー 本番レベル問題集（無料）｜長い選択肢の正誤・組合せ・個数・事例で本試験の難しさに慣れる",
  description:
    "AI活用アドバイザーの本番レベル問題集。練習問題（基礎編）より難しい、AIの基礎知識と技術、AIプロジェクトの進め方、企業・自治体の導入事例、AIの制度・政策に沿った長い選択肢の正誤、組合せ・個数・事例・穴埋めの問題を、選択肢ごとの解説と根拠つきで1問ずつ解けます。無料・登録不要。",
});

export default function Page() {
  return <HonbanIndexPage certId="aia" />;
}
