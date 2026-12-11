/**
 * 福祉住環境コーディネーター2級 対策講座（ユーキャン）の広告
 * 配置: fukushi2 の問題ページ・分野ページ・資格トップ・関連コラム末尾
 *
 * 2026-12-11: ユーキャンの A8 提携が承認されたので、講座リンクは affiliate-links.ts の fukushi2(a8mat 付き)を参照する。
 * A8 の商品リンクなのでインプレッション用の 1x1 gif は無い。

 *
 * 2026-11-22: アフィリ提携が無い(直リンクで売上ゼロ)ため、枠の主役をシカクモン Studio のカードに替えた
 * (StudioFirstCourseAd.tsx / lib/studio-cta.ts の STUDIO_FIRST_EXAMS)。講座・公式サイトのリンクは下に小さく残す。
 * headline / body は旧レイアウトの名残で、今は使っていない(呼び出し側を変えずに済むよう受け取りだけ残す)。
 */

import StudioFirstCourseAd from "@/components/StudioFirstCourseAd";
import { EXAM_AFFILIATE } from "@/lib/affiliate-links";

interface Props {
  headline?: string;
  body?: string;
  /** 設置面(AffiliateLink と同じ語彙)。問題ページの答え合わせ後は question_result */
  placement?: string;
  /** 講座の直リンクを出すか */
  showCourseLink?: boolean;
}

export default function Fukushi2CourseAd({ placement = "course_ad", showCourseLink = true }: Props = {}) {
  return (
    <StudioFirstCourseAd
      exam="fukushi2"
      placement={placement}
      showCourseLink={showCourseLink}
      adLabel
      courseHref={EXAM_AFFILIATE["fukushi2"].href}
      courseLabel={"ユーキャンの福祉住環境コーディネーター講座を見る"}
      courseLead="通信講座で体系的に学びたい方は"
    />
  );
}
