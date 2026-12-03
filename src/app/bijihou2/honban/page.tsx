import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import HonbanIndexPage from "@/components/HonbanIndexPage";

export const metadata: Metadata = pageMetadata({
  path: "/bijihou2/honban/",
  title: "ビジネス実務法務検定2級 本番レベル問題集（無料）｜組合せ・個数・事例・計算で本試験の難しさに慣れる",
  description:
    "ビジネス実務法務検定2級の本番レベル問題集。練習問題（基礎編）より難しい、正誤の組合せ・個数・事例・計算の問題を、選択肢ごとの解説と根拠つきで1問ずつ解けます。無料・登録不要。",
});

export default function Page() {
  return <HonbanIndexPage certId="bijihou2" />;
}
