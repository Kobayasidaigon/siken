import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import HonbanIndexPage from "@/components/HonbanIndexPage";

export const metadata: Metadata = pageMetadata({
  path: "/isec/honban/",
  title: "情報・サイバーセキュリティ管理士 本番レベル問題集（無料）｜組合せ・個数・事例の100問",
  description:
    "情報・サイバーセキュリティ管理士の本番レベル問題集。練習問題（基礎編）より難しい、選択肢の長い4択、正誤の組合せ・個数・事例の問題を、選択肢ごとの解説と根拠つきで1問ずつ解けます。無料・登録不要。",
});

export default function Page() {
  return <HonbanIndexPage certId="isec" />;
}
