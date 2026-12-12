import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import HonbanIndexPage from "@/components/HonbanIndexPage";

export const metadata: Metadata = pageMetadata({
  path: "/gaia/honban/",
  title: "生成AIアドバイザー 本番レベル問題集（無料）｜長い選択肢の正誤・組合せ・個数・事例で本試験の難しさに慣れる",
  description:
    "生成AIアドバイザーの本番レベル問題集。練習問題（基礎編）より難しい、生成AIの仕組みとプロンプト、リスク・著作権・情報管理、AI事業者ガイドラインやAI推進法に沿った長い選択肢の正誤、組合せ・個数・事例・穴埋めの問題を、選択肢ごとの解説と根拠つきで1問ずつ解けます。無料・登録不要。",
});

export default function Page() {
  return <HonbanIndexPage certId="gaia" />;
}
