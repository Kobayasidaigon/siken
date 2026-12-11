/**
 * 資格(ExamSlug)ごとの A8 アフィリエイトリンクの正準定義。
 *
 * 問題ページの「答え合わせ直後CTA」(AnswerReveal) など、CourseAdコンポーネント以外の
 * 場所からA8リンクを使うときの単一の参照元。a8mat文字列の重複(=更新漏れ・収益取りこぼし)を防ぐ。
 *
 * 注: 既存の *CourseAd.tsx も同じリンクを内蔵しているが、それらは「本文末の講座広告」用。
 * リンクを差し替える際はこのファイルと該当CourseAdの両方を更新すること。
 */

import type { ExamSlug } from "./study-progress";

interface AffiliateTarget {
  href: string;     // A8の計測付きリンク（有料講座）
  label: string;    // アンカーテキスト
  course: string;   // GA4計測用の識別子

  /**
   * ★低摩擦オファー（資料請求・無料体験・無料受講相談など）のA8リンク。
   * 有料講座の購入は摩擦が大きくCVRの天井が低いため、無料アクションを併設すると
   * 発生件数が桁違いに取りやすい（監査の最優先課題＝offer-mix）。
   *
   * 使い方: A8管理画面で同じ広告主（アガルート／情報学習振興協会／オンスク等）の
   * 「資料請求」「無料体験」「無料受講相談」プログラムの素材リンクを取得し、
   * 下の freeHref / freeLabel に貼るだけで、採点直後・学習履歴・分野ページ・講座広告の
   * 各所に自動で「無料」CTAが表示される（FreeLeadCTA / CourseAd が参照）。
   * 未設定（undefined）の間は無料CTAは一切表示されない（安全な no-op）。
   */
  freeHref?: string;
  freeLabel?: string;

  /**
   * ★試験申込オファー(実施団体が A8 広告主の場合のみ)。2026-09-05 追加。
   * SMART系3資格は協会の公式申込ページへの A8 リンクが成果地点になる(ドリル読者の
   * 必然行動=受験申込がそのまま成果)。従来は資格トップ・日程コラムに直書きしていた
   * ものを集約し、模試・腕試しテストの結果面(申込受付中のときだけ)にも出す。
   */
  applyHref?: string;
  applyLabel?: string;
  applyPixel?: string;

  /**
   * ★書籍オファー(もしもアフィリエイト経由の Amazon / 楽天ブックス)。2026-09-05 追加。
   * 未提携3資格(fukushi2 / bijimane / eco)は「公式テキストからの出題」が明示された検定で、
   * 講座の広告主が市場にほぼ無い(監査レポート §4)。もしもで shikakumon.com を登録し
   * Amazon / 楽天と提携できたら、公式テキスト最新版の「かんたんリンク」をここに貼るだけで
   * CourseAd に「広告」ラベル付きの書籍行が点灯する。未設定の間は何も出ない(安全な no-op)。
   */
  bookHref?: string;
  bookLabel?: string;

  /**
   * ★ユーキャンの講座リンク(A8 プログラムID s00000018254001、2026-12-09 提携承認)。2026-12-11 追加。
   * 既に他社の講座広告がある資格に「横に足す」ための2本目のリンク(どちらが申し込まれるか比べるため)。
   * 成果は WEB通信講座申込 4,545円のみ。資料請求は対象外なので、資料請求ページには送らない。
   * 数値を伴う合格率・合格者数を書いた面には出さない(lib/ucan-policy.ts の canShowUcanAd。
   * 各 *CourseAd の showUcan で切り替える)。A8 の広告掲載URL管理に掲載ページを登録すること。
   */
  ucanHref?: string;
  ucanLabel?: string;
}

/**
 * ヒューマンアカデミー通信講座の共通バナー(120×60)。2026-11-17 追加。
 * A8 で 2026-11-17 に提携承認(プログラムID s00000011309001、資料請求 900円・講座受講 5%)。
 * 講座ごとの素材が無い資格のうち、ヒューマンアカデミーに講座がある資格(登録販売者)の講座広告に出す。
 * リンク先は講座ページではなく通信講座のトップ。コードは A8 管理画面の表示どおり(改変しない)。
 */
export const HUMAN_ACADEMY_BANNER = {
  href: "https://px.a8.net/svt/ejp?a8mat=4BEPPQ+4620I+2F9E+5YRHD",
  img: "https://www22.a8.net/svt/bgt?aid=261026990007&wid=001&eno=01&mid=s00000011309001002000&mc=1",
  pixel: "https://www17.a8.net/0.gif?a8mat=4BEPPQ+4620I+2F9E+5YRHD",
  width: 120,
  height: 60,
};

/** SMART系3資格(全日本情報学習振興協会)の協会申込リンク。同一提携 4B1TI0 系。 */
const SMART_APPLY_PIXEL = "https://www11.a8.net/0.gif?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2";

export const EXAM_AFFILIATE: Record<ExamSlug, AffiliateTarget> = {
  kashikin: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fkashikin%2F",
    label: "アガルートの貸金業務取扱主任者講座を見る",
    course: "kashikin",
    // アガルート公式の資料請求・無料体験ページ(登録1分)。2026-08-03設定。
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fkashikin%2Fcatalog%2F",
    freeLabel: "資料請求・無料体験を申し込む(登録1分)",
  },
  pii: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_piip%2F",
    label: "個人情報保護士のSMART合格講座を見る",
    course: "pii",
    // SMARTの無料ユーザー登録(講座の試し視聴可)。2026-08-03設定。
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fpiip%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  // オンスク(知財3級)。2026-09-19 に導線を成果地点へ寄せた。
  //   A8 の商品別成果情報で成果対象は「新規月額有料プラン(ウケホーダイ スタンダード)」の
  //   1件のみ。一括パック・ライト・資格別プラン・無料会員登録はすべて報酬ゼロ。
  //   従来は freeHref で無料会員登録ページ(members/login_required)へ送っていたが、
  //   無料プランは期限なし・自動有料化なしと公式表記があり、A8 実績も 120click→0件だった
  //   (プログラム平均 EPC 0.91円 = 120click で 0.07件相当)。無料 CTA は撤去し、
  //   着地を有料プラン案内(plan_guidance・月額タブ)にして月額スタンダードの価値で訴求する。
  //   ライトは成果対象外なので価格は 1,628円(スタンダード)だけを書く。一括には触れない。
  //   判定: 2026-11 中旬に A8 素材別(オンスク)と GA4 affiliate_click(course=chizai) を
  //   2026-09-19 前後で比較。クリック数が同水準で成果 0 のままなら案件自体を差し替える。
  chizai: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B3TF4+BJKL0Y+408S+BW8O2&a8ejpredirect=https%3A%2F%2Fonsuku.jp%2Fplan_guidance",
    label: "月額1,628円で知財3級講座を受け放題にする(いつでも解約可)",
    course: "chizai",
  },
  // LECオンライン(東京リーガルマインド)。A8提携承認=2026-08-06、実装=2026-08-26。
  //   知財2級の専用対策講座はオンスクに無く、LECは2級対策講座を提供しているため
  //   2級だけLECへ差し替え(3級は引き続きオンスク)。成果=講座・書籍購入1%+資料請求100円。
  //   hrefはA8商品リンク作成(掲載サイト=シカクモン)で生成した知財講座一覧への直行リンク、
  //   freeHrefはA8テキスト素材029(資料請求)。生成リンクは改変しないこと。
  chizai2: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B9ZDE+3TJ5IQ+1G62+BW0YB&a8ejpredirect=https%3A%2F%2Fonline.lec-jp.com%2Fdisp%2FCSfDispListPage_001.jsp%3Fexm%3D10012%26gnr%3D2",
    label: "LECの知的財産管理技能検定2級対策講座を見る",
    course: "chizai2",
    freeHref: "https://px.a8.net/svt/ejp?a8mat=4B9ZDE+3TJ5IQ+1G62+64JTE",
    freeLabel: "LECの講座案内資料を無料で請求する",
  },
  mynumber: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_nns%2F",
    label: "マイナンバー実務検定のSMART合格講座を見る",
    course: "mynumber",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fnns%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  // マイナンバー実務検定2級。2026-11-14 追加。講座・申込先は3級と同じ(SMART合格講座のマイナンバー実務検定のページ、協会の試験ページ)。
  //   a8mat も3級と同じ承認済みの提携(4B1TI0系)。course だけ "mynumber2" にして、2級のページからのクリックを分けて数える。
  mynumber2: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_nns%2F",
    label: "マイナンバー実務検定のSMART合格講座を見る",
    course: "mynumber2",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fnns%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },  // マイナンバー実務検定1級。2026-11-14 追加。講座・申込先は3級と同じ(SMART合格講座のマイナンバー実務検定のページ、協会の試験ページ)。
  //   a8mat も3級と同じ承認済みの提携(4B1TI0系)。course だけ "mynumber1" にして、1級のページからのクリックを分けて数える。
  mynumber1: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_nns%2F",
    label: "マイナンバー実務検定のSMART合格講座を見る",
    course: "mynumber1",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fnns%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  jitsumu: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_pipl%2F",
    label: "個人情報保護実務検定のSMART合格講座を見る",
    course: "jitsumu",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fpipl%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  // 2026-09-05: 着地を汎用ラインナップ頁(smart_lineup.php)から、協会のビジ法専用講座ページ
  //   (joho-gakushu.or.jp/bijihou/ = 3級・2級対象)へ変更。検索結果に同ページへの A8 経由の
  //   着地(?a8= 付き URL)が出ており、他アフィリエイターが同じ着地を使っている。
  //   ※本環境から協会サイトへ到達できないため、デプロイ後に1回クリックして最終着地と
  //     A8 のクリック計上を確認すること(監査レポート §5)。
  bijihou: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fbijihou%2F",
    label: "ビジネス実務法務検定のSMART合格講座を見る",
    course: "bijihou",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
  },
  // ビジネス実務法務検定2級。3級(bijihou)と同じ全日本情報学習振興協会の
  //   SMART合格講座で、講座ラインナップに2級が含まれるためリンクを共有する。
  //   a8mat は同一提携(4B1TI0系)で、シカクモン本体のサイトとして発行済み。
  bijihou2: {
    // 2026-09-05: bijihou と同じく専用講座ページ(3級・2級共通)へ着地を変更
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fbijihou%2F",
    label: "ビジネス実務法務検定2級のSMART合格講座を見る",
    course: "bijihou2",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
  },
  // ITパスポート。全日本情報学習振興協会のSMART合格講座がITパスポートを
  //   扱っており(公式のIT系ラインナップに掲載)、bijihou/bijihou2 と同じ
  //   承認済み提携(4B1TI0系)のリンクを共有する。
  //   2026-09-05: A8 のプログラム詳細(ユーザー確認)で SMART の成果報酬対象講座に
  //   「ITパスポート」「ビジネス実務法務検定試験」「個人情報保護士」「個人情報保護実務検定」
  //   「マイナンバー実務検定」が明記されていることを確認。全講座が成果報酬対象。
  //   ※LEC・アガルートもITパスポート講座を持つが、SMART は無料登録の CVR 実績(7.5%)が
  //     あるため主軸は SMART のまま(ユーザー判断 2026-09-05)。
  itpass: {
    // 2026-09-05: 着地を汎用ラインナップ頁から協会の ITパスポート専用講座ページ
    //   (joho-gakushu.or.jp/it-passport/)へ変更。bijihou と同じ根拠・同じ確認事項。
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fit-passport%2F",
    label: "ITパスポートのSMART合格講座を見る",
    course: "itpass",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
  },
  // 情報・サイバーセキュリティ管理士認定試験。実施団体が全日本情報学習振興協会そのもので、
  //   SMART合格講座に専用コース(joho-gakushu.jp/smartinfo/k_isme/)がある。
  //   pii / jitsumu / mynumber と同じ承認済み提携(4B1TI0系)のリンクを共有する。
  //
  //   成果地点の考え方(ユーザー判断 2026-09-08):
  //     この資格で狙うのは applyHref の受験申込と href の講座購入で、無料登録はその入口。
  //     applyHref は pii / mynumber / jitsumu と全く同じ形 — 協会の当該試験ページへ
  //     4B1TI0 系のリンクで送る。広告主が協会そのものなので、ドリル読者の必然行動である
  //     受験申込がそのまま成果になる(監査レポート §4 の applyHref 追加時の根拠と同じ)。
  //     講座が成果報酬対象講座の一覧に入っているかに左右されない導線はこちら。
  //     申込導線は ExamCountdown(資格トップ)と模試・腕試しテストの結果面に出る。
  //     申込受付中のときだけ出るので、exam-dates.ts の ISEC_EXAMS の正確さが効く。
  //
  //   【要ユーザー確認】href の有料講座リンクだけは対象が未確認。A8 のプログラム詳細で
  //     成果報酬対象と明記されているのは「ITパスポート」「ビジネス実務法務検定試験」
  //     「個人情報保護士」「個人情報保護実務検定」「マイナンバー実務検定」で、
  //     本試験の講座は入っていない(=購入されても成果にならない可能性がある)。
  //     対象外と分かった場合は、この資格の CourseAd の主導線を applyHref 側に寄せること。
  isec: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_isme%2F",
    label: "情報・サイバーセキュリティ管理士のSMART合格講座を見る",
    course: "isec",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fisme%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  // 情報・サイバーセキュリティ初級認定試験(isf)と DXパスポート試験(dxp)。2026-10-06 追加。
  //   どちらも isec と同じ全日本情報学習振興協会の試験で、協会の「入口の試験」(A8 の成果条件が広告主新規のため)。
  //   SMART合格講座: 初級 17,600円(試験と同時申込 23,100円)、DX 17,600円(同 23,650円)。2026-10-07 に協会ページで確認。
  //
  //   2026-10-09: 講座(href)と受験申込(applyHref)を、A8 の「商品リンク作成」(掲載サイト=シカクモン)で
  //     2026-10-07 に発行したリンクへ差し替えた。生成リンクは改変しないこと。無料登録は freeHref へ移した。
  //     ・初級の申込は協会の /isme/(管理士と初級の共通ページ。/isf/ はここへ転送される)。
  //     ・DX の講座ページは joho-gakushu.jp/smartinfo/ ではなく joho-gakushu.or.jp/dx-kentei/dx-passport.php。
  //   【要ユーザー確認】
  //     ・A8 のプログラム詳細の対応資格一覧に、初級と DXパスポートは載っていない(「すべての講座が成果報酬対象」の注記はある)。
  //     ・A8 の商品リンクの飛び先は「smartinfo/smart_lineup.php 内」と指定がある。.or.jp への申込リンクは
  //       pii / jitsumu / mynumber / isec の applyHref と同じ扱い。
  //     ・協会の /isme/・/dx/dx-passport/・/dx-kentei/dx-passport.php は A8 の計測タグ(a8sales.js)を読み込んでいない
  //       (2026-10-07 確認)。k_isf と registfree.php は読み込んでいる。
  isf: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_isf%2F",
    label: "情報・サイバーセキュリティ初級のSMART合格講座を見る",
    course: "isf",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fisme%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  dxp: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fdx-kentei%2Fdx-passport.php",
    label: "DXパスポートのSMART合格講座を見る",
    course: "dxp",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fdx%2Fdx-passport%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },  // ハラスメントアドバイザー認定試験(had)・企業危機・コンプライアンス管理士認定試験(ccm)。2026-10-10 追加。
  //   どちらも SMART合格講座(全日本情報学習振興協会)に対策講座がある(had 17,600円、ccm は未確認)。
  //   【A8リンク待ち】講座(href)と受験申込(applyHref)は、ユーザーが A8 の「商品リンク作成」で発行してから入れる
  //     (既存リンクの a8mat から自前で作らない方針)。届くまでは、発行済みの SMART 無料登録リンクを href に置く。
  //     届いたら href=講座、freeHref=無料登録、applyHref/applyPixel=申込 に入れ替える(isf / dxp と同じ手順)。
  //     講座ページ: had は joho-gakushu.or.jp/harassment-advisor/、ccm は joho-gakushu.jp/smartinfo/k_ccm/。
  //     申込ページ: had は joho-gakushu.or.jp/nsp/(日本ハラスメントカウンセラー協会の試験。協会サイトで申込)、ccm は /ccm/。
  //   【要ユーザー確認】had は日本ハラスメントカウンセラー協会の試験なので、試験申込が A8 の成果(試験申込10%)に
  //     なるかは A8 のプログラム詳細で確認する(講座申込は SMART なので対象のはず)。
  had: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    label: "無料登録してSMART講座を試し見る",
    course: "had",
  },
  ccm: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    label: "無料登録してSMART講座を試し見る",
    course: "ccm",
  },

  // 登録販売者試験(touhan)。2026-10-19 追加。
  //   リンクは 2026-10-19 の依頼仕様に従い、既存の SMART 提携(a8mat=4B1TI0 系)の a8mat と飛び先URLから組み立てた。
  //   A8 の「商品リンク作成」で発行したリンクではないので、A8 側で計測・承認されるかを要確認(広告掲載URL管理への登録時)。
  touhan: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Ftourokuhanbaisya%2F",
    label: "登録販売者のSMART合格講座を見る",
    course: "touhan",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    ucanHref: "https://px.a8.net/svt/ejp?a8mat=4BGINM+461982+3WUK+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.u-can.co.jp%2Fcourse%2Fdata%2Fin_html%2F1258%2F",
    ucanLabel: "ユーキャンの登録販売者講座を見る",
  },

  // 保育士試験（筆記）(hoikushi)。2026-10-19 追加。
  //   2026-11-17: 講座のリンクを SMART からヒューマンアカデミー通信講座『保育士完全合格』に替えた。
  //   A8 で 2026-11-17 に提携承認(プログラムID s00000011309001、資料請求 900円・講座受講 5%)。
  //   リンクは A8 管理画面の素材ID 001(テキスト)を改変せずに貼った。保育士専門の講座で、資料請求だけで成果になる。
  //   freeHref は SMART の無料登録(4B1TI0 系)のまま残す。
  hoikushi: {
    href: "https://px.a8.net/svt/ejp?a8mat=4BEPPQ+4620I+2F9E+5YJRM",
    label: "ヒューマンアカデミー通信講座『保育士完全合格』を見る",
    course: "hoikushi",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    ucanHref: "https://px.a8.net/svt/ejp?a8mat=4BGINM+461982+3WUK+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.u-can.co.jp%2Fcourse%2Fdata%2Fin_html%2F45%2F",
    ucanLabel: "ユーキャンの保育士講座を見る",
  },

  // 生成AIアドバイザー認定試験(gaia)。2026-10-19 追加。
  //   リンクは 2026-10-19 の依頼仕様に従い、既存の SMART 提携(a8mat=4B1TI0 系)の a8mat と飛び先URLから組み立てた。
  //   A8 の「商品リンク作成」で発行したリンクではないので、A8 側で計測・承認されるかを要確認(広告掲載URL管理への登録時)。
  gaia: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fseisei-ai-advisor-smart%2F",
    label: "生成AIアドバイザーのSMART教科書講座を見る",
    course: "gaia",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fseisei-ai-advisor%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },

  // DX推進アドバイザー認定試験(dxa)。2026-10-19 追加。
  //   リンクは 2026-10-19 の依頼仕様に従い、既存の SMART 提携(a8mat=4B1TI0 系)の a8mat と飛び先URLから組み立てた。
  //   A8 の「商品リンク作成」で発行したリンクではないので、A8 側で計測・承認されるかを要確認(広告掲載URL管理への登録時)。
  dxa: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fdx-kentei%2Fdx-advisor.php",
    label: "DX推進アドバイザーのSMART合格講座を見る",
    course: "dxa",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fdx%2Fdxa%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },

  // AI活用アドバイザー認定試験(aia)。2026-10-19 追加。
  //   リンクは 2026-10-19 の依頼仕様に従い、既存の SMART 提携(a8mat=4B1TI0 系)の a8mat と飛び先URLから組み立てた。
  //   A8 の「商品リンク作成」で発行したリンクではないので、A8 側で計測・承認されるかを要確認(広告掲載URL管理への登録時)。
  aia: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fai-advisor-smart%2F",
    label: "AI活用アドバイザーのSMART合格講座を見る",
    course: "aia",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fai-advisor%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },

  // エックス線作業主任者免許試験(xray)。2026-10-19 追加。
  //   リンクは 2026-10-19 の依頼仕様に従い、既存の SMART 提携(a8mat=4B1TI0 系)の a8mat と飛び先URLから組み立てた。
  //   A8 の「商品リンク作成」で発行したリンクではないので、A8 側で計測・承認されるかを要確認(広告掲載URL管理への登録時)。
  xray: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fxrays-chief%2F",
    label: "エックス線作業主任者のSMART合格講座を見る",
    course: "xray",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
  },

  // 賃貸不動産経営管理士。貸金業務取扱主任者(kashikin)と同じアガルートの
  //   承認済み提携(4B3N6P系)。アガルートは賃貸不動産経営管理士講座を持つ。
  //   ※LECも同資格の講座を持つため、成果が出ない場合は差し替えを検討できる。
  chintai: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fchintai_kk%2F",
    label: "アガルートの賃貸不動産経営管理士講座を見る",
    course: "chintai",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fchintai_kk%2Fcatalog%2F",
    freeLabel: "アガルートの講座資料を無料で請求する",
  },
  // 管理業務主任者。アガルートのマンション管理士・管理業務主任者講座
  //   (agaroot.jp/mankan/)。kashikin・chintai と同じ承認済み提携(4B3N6P系)。
  //   LECも同資格の講座を持つため差し替え先がある。
  kangyo: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fmankan%2F",
    label: "アガルートの管理業務主任者講座を見る",
    course: "kangyo",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fmankan%2Fcatalog%2F",
    freeLabel: "アガルートの講座資料を無料で請求する",
    ucanHref: "https://px.a8.net/svt/ejp?a8mat=4BGINM+461982+3WUK+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.u-can.co.jp%2Fcourse%2Fdata%2Fin_html%2F174%2F",
    ucanLabel: "ユーキャンのマンション管理士・管理業務主任者講座を見る",
  },
  // 教員採用試験。アガルートの教員採用試験講座(agaroot.jp/kyoin/)。
  //   kashikin / chintai / kangyo と同じ承認済み提携(4B3N6P系)で、同じ広告主。
  //   2026-09-08 追加。A8 の新着情報でアガルートが教員採用試験の新講座をリリースしたことを
  //   確認しており、他アフィリエイターの記事がまだ薄い枠。
  //   freeHref はアガルート公式の「無料体験（資料請求）」ページ。他のアガルート資格は
  //   agaroot.jp/<資格>/catalog/ を使っているが、この資格では到達を確認できた
  //   agaroot.jp/customer/catalog/(全講座共通の資料請求フォーム)を指定してある。
  //   ※監査レポート §4 のとおり、アガルートの成果条件に「資料請求」が含まれるかは未確認。
  //     含まれない場合、成果になるのは href の講座購入だけになる。だから CourseAd は
  //     isec と同じく「有料講座(主) → 資料請求(副)」の順にしてある。
  kyoin: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fkyoin%2F",
    label: "アガルートの教員採用試験講座を見る",
    course: "kyoin",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fcustomer%2Fcatalog%2F",
    freeLabel: "無料体験・資料請求を申し込む（サンプル講義つき）",
  },
  // 社会福祉士国家試験（共通科目）。アガルートの社会福祉士講座(agaroot.jp/shakaifukushi/)。
  //   kashikin / chintai / kangyo / kyoin と同じ承認済み提携(4B3N6P系)で、同じ広告主。
  //   2026-09-09 追加。A8 の新着情報でアガルートが社会福祉士の新講座をリリースしたことを確認。
  //
  //   【この資格を足した狙い】
  //   福祉住環境コーディネーター2級(fukushi2)は本体で3番目に問題数が多い(230問)のに、
  //   ユーキャンの A8 提携が未承認で href が計測なしの直リンク=収益ゼロのまま。さらに
  //   ucan-policy.ts の制約で資料請求リンクを置けず、合格率記事には広告を出せない。
  //   社会福祉士は fukushi2 と受験者層が重なり、かつ承認済みのアガルートが講座を持つので、
  //   福祉系の読者を審査待ちなしで換金できる導線になる。
  //
  //   freeHref はアガルート公式の「無料体験（資料請求）」ページ。kyoin と同じく、到達を
  //   確認できた agaroot.jp/customer/catalog/(全講座共通の資料請求フォーム)を指定した。
  //   ※監査レポート §4 のとおり、アガルートの成果条件に「資料請求」が含まれるかは未確認。
  //     だから CourseAd は「有料講座(主) → 資料請求(副)」の順にしてある。
  shakai: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fshakaifukushi%2F",
    label: "アガルートの社会福祉士講座を見る",
    course: "shakai",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B3N6P+AWY41E+44M0+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.agaroot.jp%2Fcustomer%2Fcatalog%2F",
    freeLabel: "無料体験・資料請求を申し込む（サンプル講義つき）",
    ucanHref: "https://px.a8.net/svt/ejp?a8mat=4BGINM+461982+3WUK+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.u-can.co.jp%2Fcourse%2Fdata%2Fin_html%2F183%2F",
    ucanLabel: "ユーキャンの社会福祉士講座を見る",
  },
  // ユーキャン(A8 プログラムID s00000018254001)。2026-12-09 に提携承認、2026-12-11 に a8mat 付きへ差し替え。
  //   成果は WEB通信講座申込 4,545円(定額)。A8 の商品リンク(リンク先は u-can.co.jp 内に限る)で、
  //   講座ページ course/data/in_html/53/(福祉住環境コーディネーター２・３級)へ送る。商品リンクにはインプレッション用の 1x1 gif は無い。
  //   A8 の広告掲載URL管理に、この広告を出すページを登録すること(広告主の条件)。
  // 【freeHref を設定しないこと】ユーキャンの成果条件は「WEBより通信講座申込完了」のみで、
  //   「案内資料のご請求」は否認条件に明記されている。資料請求リンクを置いても成果にならず、
  //   対象外導線への誘導になる。この資格で無料オファーを出したいなら別ASP・別広告主が必要。
  // 【掲載面の制限】数値を伴う合格率・合格者数に触れるページには講座広告を出せない
  //   (広告主の掲載ルール)。判定は lib/ucan-policy.ts の canShowUcanAd に集約。
  fukushi2: {
    href: "https://px.a8.net/svt/ejp?a8mat=4BGINM+461982+3WUK+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.u-can.co.jp%2Fcourse%2Fdata%2Fin_html%2F53%2F",
    label: "ユーキャンの福祉住環境コーディネーター講座を見る",
    course: "fukushi2",
  },
  // 福祉住環境コーディネーター3級。2026-11-12 追加。
  //   ユーキャンの講座は「２・３級講座」(講座のページで 2026-11-12 に確認)なので、2級と同じ講座ページへ送る。
  //   2026-12-11: 2級と同じ a8mat 付きの商品リンクに差し替えた(上の fukushi2 のコメント参照)。
  //   freeHref を設定しないこと・合格率を書いた面に出さないことも fukushi2 と同じ(上のコメントと lib/ucan-policy.ts)。
  fukushi3: {
    href: "https://px.a8.net/svt/ejp?a8mat=4BGINM+461982+3WUK+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.u-can.co.jp%2Fcourse%2Fdata%2Fin_html%2F53%2F",
    label: "ユーキャンの福祉住環境コーディネーター講座（2・3級）を見る",
    course: "fukushi3",
  },
  // TODO(bijimane): A8で産業能率大学またはTACのプログラムと提携できたら
  //   (2026-11-10: 東商の公式通信講座のページに産業能率大学の名前は無く、申込は運営委託機関の株式会社ワールド・ヒューマン・リソーシス。
  //   産業能率大学 総合研究所の 2AM0-01「公式通信講座 ＜Web専用＞」は東商の公式通信講座と書いている。
  //   2026-11-10 午後: 旧リンク先 B650-01 は「ページが見つかりません」になっていたので、開けることを確かめた 2AM0-01 に差し替えた)
  //   a8mat付きリンクへ差し替える。提携可否はユーザー確認待ち(night-batch/INBOX.md 項目1)。
  //   それまではトラッキング無しの講座ページへの直リンクで運用する(収益ゼロだが導線は維持)。
  //   ※ SMART合格講座(情報学習振興協会)はビジネスマネジャー検定を扱っていないため流用しないこと。
  bijimane: {
    href: "https://www.hj.sanno.ac.jp/distance-learning/course/2AM0-01.html",
    label: "産業能率大学の通信講座を見る",
    course: "bijimane",
  },
  // TODO(eco): A8でeco検定を扱う講座プログラムと提携できたら a8mat付きリンクへ差し替える。
  //   提携可否はユーザー確認待ち(night-batch/INBOX.md)。eco検定は年間受験者数がビジマネの
  //   約3倍(公式データ)で、提携が取れたときの伸びしろはこちらの方が大きい。
  //   それまでは東商の公式検定サイト(学習方法・公式テキストの案内ページ)への直リンクで運用する。
  //   ※ SMART合格講座(情報学習振興協会)はeco検定を扱っていないため流用しないこと。
  eco: {
    href: "https://kentei.tokyo-cci.or.jp/eco/",
    label: "東商の公式サイトで公式テキスト・学習方法を見る",
    course: "eco",
  },

  // 協会の6資格(ccc / llc / cac / ibd / dxo / wlc)。2026-10-31 追加。
  //   pii / jitsumu と同じ a8mat で、a8ejpredirect だけを各資格の公式ページ(申込)と SMART 講座ページにしている。
  //   A8 の広告掲載URL管理に各ページを登録すること。
  ccc: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_ccc%2F",
    label: "民法法務士のSMART合格講座を見る",
    course: "ccc",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fccc%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  llc: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_llc%2F",
    label: "労働法務士のSMART合格講座を見る",
    course: "llc",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fllc%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  cac: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_cac%2F",
    label: "会社法法務士のSMART合格講座を見る",
    course: "cac",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fcac%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  ibd: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_ibd%2F",
    label: "インバウンド実務主任者のSMART合格講座を見る",
    course: "ibd",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fibd%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  dxo: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fdx-kentei%2Fdx-officer.php",
    label: "DXオフィサーのSMART合格講座を見る",
    course: "dxo",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fdx%2Fdxo%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
  wlc: {
    href: "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmartinfo%2Fk_wlc%2F",
    label: "ワークライフ・コーディネーターのSMART合格講座を見る",
    course: "wlc",
    freeHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.jp%2Fsmart%2Fregistfree.php",
    freeLabel: "無料登録してSMART講座を試し見る",
    applyHref:
      "https://px.a8.net/svt/ejp?a8mat=4B1TI0+9T22IA+4LOQ+BW8O2&a8ejpredirect=https%3A%2F%2Fwww.joho-gakushu.or.jp%2Fwlc%2F",
    applyLabel: "協会公式サイトで申し込む",
    applyPixel: SMART_APPLY_PIXEL,
  },
};

/**
 * 答え合わせ直後CTAの導入文（資格別）。誇大表現は避け、答え合わせ文脈に連動。
 */
export const RESULT_CTA_HEADLINE: Record<ExamSlug, string> = {
  kashikin: "間違えた論点を体系的に整理するなら",
  pii: "間違えた論点を体系的に整理するなら",
  chizai: "間違えた論点を体系的に整理するなら",
  chizai2: "間違えた論点を体系的に整理するなら",
  mynumber: "間違えた論点を体系的に整理するなら",
  jitsumu: "間違えた論点を体系的に整理するなら",
  bijihou: "間違えた論点を体系的に整理するなら",
  fukushi2: "間違えた論点を体系的に整理するなら",
  fukushi3: "間違えた論点を体系的に整理するなら",
  mynumber2: "間違えた論点を体系的に整理するなら",
  mynumber1: "間違えた論点を体系的に整理するなら",
  bijimane: "間違えた論点を体系的に整理するなら",
  eco: "間違えた論点を体系的に整理するなら",
  bijihou2: "間違えた論点を体系的に整理するなら",
  itpass: "間違えた論点を体系的に整理するなら",
  isec: "間違えた論点を体系的に整理するなら",
  kyoin: "間違えた論点を体系的に整理するなら",
  shakai: "間違えた論点を体系的に整理するなら",
  chintai: "間違えた論点を体系的に整理するなら",
  kangyo: "間違えた論点を体系的に整理するなら",
  isf: "間違えた論点を体系的に整理するなら",
  dxp: "間違えた論点を体系的に整理するなら",
  had: "間違えた論点を体系的に整理するなら",
  ccm: "間違えた論点を体系的に整理するなら",
  touhan: "間違えた論点を体系的に整理するなら",
  hoikushi: "間違えた論点を体系的に整理するなら",
  gaia: "間違えた論点を体系的に整理するなら",
  dxa: "間違えた論点を体系的に整理するなら",
  aia: "間違えた論点を体系的に整理するなら",
  xray: "間違えた論点を体系的に整理するなら",
  ccc: "間違えた論点を体系的に整理するなら",
  llc: "間違えた論点を体系的に整理するなら",
  cac: "間違えた論点を体系的に整理するなら",
  ibd: "間違えた論点を体系的に整理するなら",
  dxo: "間違えた論点を体系的に整理するなら",
  wlc: "間違えた論点を体系的に整理するなら",
};
