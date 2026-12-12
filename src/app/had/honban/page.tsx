import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-metadata";
import HonbanIndexPage from "@/components/HonbanIndexPage";

export const metadata: Metadata = pageMetadata({
  path: "/had/honban/",
  title: "ハラスメントアドバイザー 本番レベル問題集（無料）｜長い選択肢の正誤・組合せ・個数・事例で本試験の難しさに慣れる",
  description:
    "ハラスメントアドバイザーの本番レベル問題集。練習問題（基礎編）より難しい、法令と指針に沿った長い選択肢の正誤、組合せ・個数・事例・穴埋めの問題を、選択肢ごとの解説と根拠つきで1問ずつ解けます。無料・登録不要。",
});

export default function Page() {
  return <HonbanIndexPage certId="had" />;
}
