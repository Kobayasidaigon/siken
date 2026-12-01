import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import HonbanIndexPage from "@/components/HonbanIndexPage";

export const metadata: Metadata = pageMetadata({
  path: "/eco/honban/",
  title: "eco検定 本番レベル問題集（無料）｜法律・条約の条文まで問う100問",
  description:
    "eco検定の本番レベル問題集。練習問題（基礎編）より難しい、正誤の組合せ・個数・穴埋めの問題を、選択肢ごとの解説と根拠つきで1問ずつ解けます。無料・登録不要。",
});

export default function Page() {
  return <HonbanIndexPage certId="eco" />;
}
