import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import HonbanIndexPage from "@/components/HonbanIndexPage";

export const metadata: Metadata = pageMetadata({
  path: "/bijimane/honban/",
  title: "ビジネスマネジャー検定 本番レベル問題集（無料）｜組合せ・個数・計算・事例の110問",
  description:
    "ビジネスマネジャー検定の本番レベル問題集。練習問題（基礎編）より難しい、正誤の組合せ・個数・計算・事例の問題を、選択肢ごとの解説と根拠つきで1問ずつ解けます。無料・登録不要。",
});

export default function Page() {
  return <HonbanIndexPage certId="bijimane" />;
}
