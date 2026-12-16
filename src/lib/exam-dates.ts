// 各資格の「今後の試験日・申込期間」リスト。公式発表済みの日付だけを入れる。
// nextExam() / nextApplyDeadline() が「今日以降で最も近い回」を自動選択するため、
// 試験が終わっても表示が腐らない (リストが尽きたら非表示になる)。
// 公式発表に合わせて日付を追加するだけでよい。
//
// A8実測(2026-08-06)で、成果発生は試験日でなく「申込締切の直前」に集中すると
// 判明したため applyStart/applyEnd を追加。申込期間中は資格トップの
// カウントダウンが「申込締切まであとN日」に切り替わる (ExamCountdown.tsx)。
//
// ※ サーバーで描くページでは new Date() はページを生成した時点で評価される。
//   ビルドしたきりだと日数が止まるので、app/layout.tsx の revalidate で1時間ごとに作り直している(2026-10-24〜)。

export interface UpcomingExam {
  date: string; // "2026-11-15" (JSTでの試験日。東商IBT/CBTは試験期間の初日)
  label: string; // "第55回" など表示用
  applyStart?: string; // 申込受付の開始日。省略時は「既に受付中」として扱う
  applyEnd?: string; // 申込締切日。公式未発表の回は省略 (締切カウントダウン非表示)
  /**
   * 東商IBT/CBT(期間制)の試験期間の最終日。2026-11-15 追加。
   * これがある回は、date〜periodEnd の間、カウントダウンが「試験期間中(◯月◯日まで)」に変わる
   * (無いと、期間の初日を過ぎた時点で次の回の「開始まであと235日」に切り替わっていた)。
   * 値は各資格の日程コラム(*-nittei.md)の表=東商の公式日程と同じ。
   */
  periodEnd?: string;
}

// 出典: 日本貸金業協会 j-fsa.or.jp/chief/qualifying_exam/ (2026-08-06確認・2026-11-10再確認)
// 2026-11-10: 協会のページは「令和8年度」とだけ書き、回数(第21回)を出していないため、ラベルを年度にした
// (試験結果のページは「令和7年度（第20回）」まで)。令和9年度の日程は 2026-11-10 時点で未発表。
export const KASHIKIN_EXAMS: UpcomingExam[] = [
  { date: "2026-11-15", label: "2026年度(令和8年度)", applyStart: "2026-07-01", applyEnd: "2026-09-10" },
];

// 出典: 知的財産教育協会 kentei-info-ip-edu.org/exam/schedule/ (2026-08-06確認・2026-11-10再確認)
// 申込締切は紙/CBT共通。applyStartは早い方=紙方式(CBTのみの申込開始は第55回8/1・第56回12/1)
// 第57回(2027-07-11)は試験要綱(kentei-info-ip-edu.org/exam/)の法令基準日の表にだけ載っており、
// 申込期間は 2026-11-10 時点で未発表のため日付だけ入れる(申込のカウントダウンは出ない)。
export const CHIZAI_EXAMS: UpcomingExam[] = [
  { date: "2026-11-15", label: "第55回", applyStart: "2026-06-19", applyEnd: "2026-10-06" },
  { date: "2027-03-07", label: "第56回", applyStart: "2026-10-21", applyEnd: "2027-01-25" },
  { date: "2027-07-11", label: "第57回" },
];

// 出典: 東京商工会議所検定サイト kentei.tokyo-cci.or.jp/fukushi/ (2026-08-06確認)
// 第57回2・3級はIBT/CBT期間制(11/12〜12/3)のため試験期間初日を採用。
// ※旧データ「2026-10-22開始」はビジ法の試験期間との取り違えで誤りだったため修正済み。
// 2026-11-10: 2027年度の2回(第58回・第59回)を追加(同 fukushi/exam-info/ と schedule.html で確認)。
export const FUKUSHI2_EXAMS: UpcomingExam[] = [
  { date: "2026-11-12", label: "第57回(2・3級)", applyStart: "2026-10-09", applyEnd: "2026-10-20", periodEnd: "2026-12-03" },
  { date: "2027-07-08", label: "第58回(2・3級)", applyStart: "2027-06-04", applyEnd: "2027-06-15", periodEnd: "2027-07-29" },
  { date: "2027-11-11", label: "第59回(2・3級)", applyStart: "2027-10-08", applyEnd: "2027-10-19", periodEnd: "2027-12-02" },
];

// 出典: 東京商工会議所検定サイト kentei.tokyo-cci.or.jp/houmu/ (2026-08-06確認)
// 第60回2・3級はIBT/CBT期間制(10/22〜11/9)のため試験期間初日を採用。
// 1級(12/6統一試験)は本サイトの対象外(3級ドリル)のため非掲載。
// 2026-11-10: 2027年度の2回(第61回・第62回)を追加(同 houmu/exam-info/ で確認)。
export const BIJIHOU_EXAMS: UpcomingExam[] = [
  { date: "2026-10-22", label: "第60回(2・3級)", applyStart: "2026-09-16", applyEnd: "2026-09-29", periodEnd: "2026-11-09" },
  { date: "2027-06-17", label: "第61回(2・3級)", applyStart: "2027-05-14", applyEnd: "2027-05-25", periodEnd: "2027-07-05" },
  { date: "2027-10-21", label: "第62回(2・3級)", applyStart: "2027-09-15", applyEnd: "2027-09-28", periodEnd: "2027-11-08" },
];

// 出典: 東京商工会議所検定サイト kentei.tokyo-cci.or.jp/bijimane/ および
// 同 exam-info/entry.html (2026-08-06確認・2ページで一致)。
// 第24回(2026年度 第2シーズン)はIBT/CBT期間制(10/22〜11/9)のため試験期間初日を採用。
// ※ビジ法第60回と全く同じ期間だが取り違えではない(東商のIBT/CBT検定は同一ウィンドウで実施)。
// 2026-11-10: 2027年度の2回(第25回・第26回)を追加(同 bijimane/exam-info/ と schedule.html で確認)。
export const BIJIMANE_EXAMS: UpcomingExam[] = [
  { date: "2026-10-22", label: "第24回", applyStart: "2026-09-16", applyEnd: "2026-09-29", periodEnd: "2026-11-09" },
  { date: "2027-06-17", label: "第25回", applyStart: "2027-05-14", applyEnd: "2027-05-25", periodEnd: "2027-07-05" },
  { date: "2027-10-21", label: "第26回", applyStart: "2027-09-15", applyEnd: "2027-09-28", periodEnd: "2027-11-08" },
];

// 出典: 東京商工会議所検定サイト kentei.tokyo-cci.or.jp/eco/ (2026-08-06確認)
// 第41回(2026年度 第2シーズン)はIBT/CBT期間制(11/12〜12/3)のため試験期間初日を採用。
// ※eco検定は福祉住環境コーディネーター第57回と同じ第2ウィンドウ。
//   ビジ法・ビジマネの第1ウィンドウ(10/22〜11/9)とは別なので取り違えないこと。
// 2026-11-10: 2027年度の2回(第42回・第43回)を追加(同 eco/exam-info/ と schedule.html で確認)。
export const ECO_EXAMS: UpcomingExam[] = [
  { date: "2026-11-12", label: "第41回", applyStart: "2026-10-09", applyEnd: "2026-10-20", periodEnd: "2026-12-03" },
  { date: "2027-07-08", label: "第42回", applyStart: "2027-06-04", applyEnd: "2027-06-15", periodEnd: "2027-07-29" },
  { date: "2027-11-11", label: "第43回", applyStart: "2027-10-08", applyEnd: "2027-10-19", periodEnd: "2027-12-02" },
];

// 出典: 全日本情報学習振興協会 令和8年度試験日程 joho-gakushu.or.jp/schedule/2026.php
// (2026-08-06確認)。申込開始日は 2026-09-05 に日程コラム(pii-nittei.md 等・協会公表値)から補った。
// applyStart が無いと、前の回の締切を過ぎた瞬間に次の回の「申込締切まで」+協会申込リンクが
// 受付開始前から出てしまう(第84回締切 8/6 → 第85回受付開始 8/31 の間など)。
// ※2026-10-31 修正(ユーザーが協会のトップページと日程一覧で確認): 第85回の締切は 10/29 → 11/12(木)に延長。
//   第86回の申込開始は 11/16 ではなく 11/20。受験料は第86回(2027年3月)から 11,000円 → 14,300円。
export const PII_EXAMS: UpcomingExam[] = [
  { date: "2026-09-27", label: "第84回", applyStart: "2026-05-25", applyEnd: "2026-08-06" },
  { date: "2026-12-13", label: "第85回", applyStart: "2026-08-31", applyEnd: "2026-11-12" },
  { date: "2027-03-14", label: "第86回", applyStart: "2026-11-20", applyEnd: "2027-01-28" },
  // 2026-12-16: 第87回(締切 5/13)を日程一覧で確認。申込開始日は未掲載のため日付だけ入れる。
  { date: "2027-06-27", label: "第87回" },
];

// 出典: 同上 (2026-08-06確認、申込開始日は mynumber-nittei.md から 2026-09-05 補完)
// ※2026-10-31 修正(同上): 第48回の締切は 10/29 → 11/12(木)に延長、第49回の申込開始は 11/20。
//   協会のマイナンバー実務検定のページは 10/31 時点でまだ「10/29締切」だが、トップと日程一覧は 11/12。
// ※2026-12-16 修正(協会の日程一覧 schedule/2026.php と /nns/ を開いて確認):
//   - 受験料の改定は「令和9年3月開催試験分より」(6月ではない)。1級 14,300円・2級 12,100円。
//   - 「2027年3月に開催される試験(第49回)では、3級は中止」。1・2級は実施。
//     そこで 1・2級の日程(MYNUMBER_EXAMS)と 3級の日程(MYNUMBER3_EXAMS)を分けた。
//   - 第50回は 2027-07-18(締切 6/10)。申込開始日は未掲載のため日付だけ入れる。
/** マイナンバー実務検定 1級・2級の日程(/mynumber2/・/mynumber1/)。 */
export const MYNUMBER_EXAMS: UpcomingExam[] = [
  { date: "2026-09-27", label: "第47回", applyStart: "2026-05-25", applyEnd: "2026-08-06" },
  { date: "2026-12-13", label: "第48回", applyStart: "2026-08-31", applyEnd: "2026-11-12" },
  { date: "2027-03-14", label: "第49回", applyStart: "2026-11-20", applyEnd: "2027-01-28" },
  { date: "2027-07-18", label: "第50回" },
];

/**
 * マイナンバー実務検定 3級の日程(/mynumber/)。2026-12-16 に 1・2級と分けた。
 * 第49回(2027-03-14)は3級だけ中止(協会 /nns/ の案内)。第50回以降に3級を行うかは協会が書いていないので、
 * 載せない(リストが尽きるとカウントダウンと申込リンクは出なくなる)。再開が発表されたら回を足す。
 */
export const MYNUMBER3_EXAMS: UpcomingExam[] = [
  { date: "2026-09-27", label: "第47回", applyStart: "2026-05-25", applyEnd: "2026-08-06" },
  { date: "2026-12-13", label: "第48回", applyStart: "2026-08-31", applyEnd: "2026-11-12" },
];

// 出典: 同上 (2026-08-06確認、申込開始日は jitsumu-nittei.md から 2026-09-05 補完)
// ※2026-10-24 要確認: 同日の Cowork 照合で、11/29 の回の締切が「10/27 に延長」と読まれた
//   (個人情報保護実務検定・管理士・初級)。検索結果に残る協会ページの写しは 10/22 のままで、
//   10/27 は次の回(2/21)の申込開始日として載っている。隣の行の読み違えの可能性があるため、
//   協会サイトで延長の告知を確かめるまで 10/22 のままにしている(docs/isf-dxp-review.md)。
// ※2026-10-31 修正(ユーザーが協会の日程一覧で確認): 第71回の申込は 10/27 で終了(延長は本当だった)。
//   第72回の申込は 11/2〜1/14(10/27 開始は誤り)。受験料は 2027年5月の回から 1級14,300円・2級12,100円。
export const JITSUMU_EXAMS: UpcomingExam[] = [
  { date: "2026-11-29", label: "第71回", applyStart: "2026-07-28", applyEnd: "2026-10-27" },
  { date: "2027-02-21", label: "第72回", applyStart: "2026-11-02", applyEnd: "2027-01-14" },
];

// 情報・サイバーセキュリティ管理士認定試験。2026年は年4回(2月・5月・8月・11月)、2027年は 2/21・6/27・10/17。
// 出典: 協会の令和8年度試験日程 joho-gakushu.or.jp/schedule/2026.php、同 /isme/ と /isme/naiyou.php。
// 2026-10-07 にブラウザで3ページとも開いて照合し、内容が一致した。
// ※2026-10-09 修正: 旧データ(12/13・申込 8/31〜10/29、3/14 第64回・申込 11/16〜1/28)は誤り。
//   個人情報保護士・マイナンバー実務検定の日程(9月・12月・3月・6月)を当てはめていたが、管理士は
//   個人情報保護実務検定・初級と同じ日程で実施される。本番では締切を実際(10/22)より1週間遅く表示していた。
// ※2026-10-24 修正: 2027年の回は 2/21(締切 1/14)・6/27(締切 5/13)・10/17(締切 9/9)で、5/23 の回は無い
//   (ユーザーが協会の公式ページで照合)。旧データの第65回 5/23(申込 1/19〜4/15)は誤り。
//   6/27 と 10/17 の回は申込開始日が分からないので、HAD_EXAMS の第15回と同じく試験日だけを入れている。
//   applyEnd だけ入れると、前の回の締切の翌日から受付開始前の回の締切カウントダウンと協会申込リンクが出る。
//   TODO(isec): 申込開始日が分かったら applyStart と applyEnd(5/13・9/9)を入れる。
// ※2026-10-31 修正(ユーザーが協会の日程一覧で確認): 第64回の申込は 11/2〜1/14(10/27 開始は誤り)。
export const ISEC_EXAMS: UpcomingExam[] = [
  { date: "2026-11-29", label: "第63回", applyStart: "2026-07-28", applyEnd: "2026-10-22" },
  { date: "2027-02-21", label: "第64回", applyStart: "2026-11-02", applyEnd: "2027-01-14" },
  // ※2026-10-31: 第65回の申込は 2027-01-19〜05-13(日程一覧)。
  { date: "2027-06-27", label: "第65回", applyStart: "2027-01-19", applyEnd: "2027-05-13" },
  { date: "2027-10-17", label: "第66回" },
];

// 情報・サイバーセキュリティ初級認定試験(旧・情報セキュリティ初級)。2026-10-06 追加。
// 出典: ISEC_EXAMS と同じ3ページ(2026-10-07 照合)。試験日・申込期間は管理士と同じで、回次は管理士より1つ大きい。
// ※2026-10-09 修正: 追加時の回次(第63回・第64回)は管理士の回次との取り違えだった。
// ※2026-10-24 修正: 2027年の回は管理士と同じ 2/21・6/27(締切 5/13)・10/17(締切 9/9)。5/23 の回は無い。
//   6/27・10/17 の扱いは ISEC_EXAMS と同じ(申込開始日が分かるまで試験日だけ)。
//   TODO(isf): 申込開始日が分かったら applyStart と applyEnd(5/13・9/9)を入れる。
// ※2026-10-31 修正: 管理士の第64回が 11/2 開始と確認できたので、同じ日程の初級 第65回も 11/2 にした
//   (初級のページ自体は未照合。要確認)。
export const ISF_EXAMS: UpcomingExam[] = [
  { date: "2026-11-29", label: "第64回", applyStart: "2026-07-28", applyEnd: "2026-10-22" },
  { date: "2027-02-21", label: "第65回", applyStart: "2026-11-02", applyEnd: "2027-01-14" },
  { date: "2027-06-27", label: "第66回", applyStart: "2027-01-19", applyEnd: "2027-05-13" },
  { date: "2027-10-17", label: "第67回" },
];

// DXパスポート試験。2026-10-06 追加。
// 出典: 協会の schedule/2026.php と dx/dx-passport/(2026-10-07 照合・一致)。第20回の申込期間をこの照合で補った。
// ※2026-10-24 修正: 第20回は 2027-05-23(日)・申込締切 2027-04-15(木)(ユーザーが協会の公式ページで照合)。
//   旧データの 4/18(申込 12/29〜3/11)は誤り。申込開始日が分からないので、ISEC_EXAMS の 6/27 の回と同じく試験日だけを入れている。
//   TODO(dxp): 申込開始日が分かったら applyStart と applyEnd(2027-04-15)を入れる。
export const DXP_EXAMS: UpcomingExam[] = [
  { date: "2027-01-31", label: "第19回", applyStart: "2026-09-15", applyEnd: "2026-12-24" },
  // ※2026-10-31: 第20回の申込開始は 2026-12-29(日程一覧)。
  { date: "2027-05-23", label: "第20回", applyStart: "2026-12-29", applyEnd: "2027-04-15" },
];

// ハラスメントアドバイザー認定試験。2026-10-10 追加。年4回(1月・4月・7月・10月)。
// 出典: 協会の試験日程 schedule/2026.php と /nsp/ を引用する検索結果(2026-10-10。本文は未照合)。
//   ・第14回 2027-01-31、申込 2026-09-15〜2026-12-24
//   ・第15回 2027-04-18、申込は「未定〜2027-03-11」と案内(開始日が未定のため申込期間は入れていない。
//     入れると受付開始前から締切カウントダウンが出る)
// TODO(had): 公開前に協会の日程ページで照合し、第15回の申込開始日が決まったら applyStart/applyEnd を入れる。
export const HAD_EXAMS: UpcomingExam[] = [
  { date: "2027-01-31", label: "第14回", applyStart: "2026-09-15", applyEnd: "2026-12-24" },
  // ※2026-10-31: 第15回は 4/18 ではなく 2027-05-23(日)、申込は 12/29〜4/15(日程一覧と /nsp/ で一致)。
  { date: "2027-05-23", label: "第15回", applyStart: "2026-12-29", applyEnd: "2027-04-15" },
  { date: "2027-09-19", label: "第16回" },
];

// 企業危機・コンプライアンス管理士認定試験。2026-10-10 追加。
// 出典: 協会の /ccm/ と試験日程を引用する検索結果(2026-10-10。本文は未照合)。
//   ・第30回 2027-01-31、申込締切 2026-12-24(申込開始日は未確認。第29回の締切 9/10 の後から受付中とみて、
//     ハラスメントアドバイザー第14回と同じ 9/15 を仮に入れている)
//   ・第31回 2027-06-27、申込は「未定〜2027-05-13」(開始日が未定のため申込期間は入れていない)
// TODO(ccm): 公開前に協会の日程ページで、第30回の申込開始日と第31回の申込期間を照合する。
export const CCM_EXAMS: UpcomingExam[] = [
  { date: "2027-01-31", label: "第30回", applyStart: "2026-09-15", applyEnd: "2026-12-24" },
  // ※2026-10-31: 第31回は 6/27 ではなく 2027-04-18(日)、申込は 12/29〜3/11(日程一覧と /ccm/ で一致)。
  { date: "2027-04-18", label: "第31回", applyStart: "2026-12-29", applyEnd: "2027-03-11" },
  { date: "2027-08-08", label: "第32回" },
];

// 出典: 賃貸不動産経営管理士協議会 chintaikanrishi.jp/exam/summary (令和8年度 試験実施要領)。
// 2026-09-05 に協議会の要領を引用する予備校3社(スタディング・アガルート・伊藤塾)の一致で確認。
// 申込は WEB 8/3 12:00〜9/30 23:59、郵送 8/3〜9/24 消印有効。applyEnd は WEB の締切を採用
// (郵送派は締切が6日早い点をカウントダウン文言では扱わない)。試験は年1回・13:00〜15:00。
export const CHINTAI_EXAMS: UpcomingExam[] = [
  { date: "2026-11-15", label: "令和8年度", applyStart: "2026-08-03", applyEnd: "2026-09-30" },
];

// 出典: マンション管理業協会 kanrikyo.or.jp/kanri/siken.html (令和8年度 試験案内)。
// 2026-09-05 に協会の案内を引用する予備校3社(スタディング・アガルート・TAC)の一致で確認。
// 申込は Web 8/3 10:00頃〜9/30 16:59、郵送 8/3〜8/24 消印有効。applyEnd は Web の締切を採用。
// 試験は年1回・12月第1日曜。
export const KANGYO_EXAMS: UpcomingExam[] = [
  { date: "2026-12-06", label: "令和8年度", applyStart: "2026-08-03", applyEnd: "2026-09-30" },
];

// エックス線作業主任者免許試験。2026-10-19 追加。
// 出典: 安全衛生技術試験協会の免許試験日程ページ(exam.or.jp/schedule/h_nittei701、2026-10-19確認)。
// 全センター共通の日はなく、申込は試験日の2か月前〜14日前(日程ページに個別の申込期間の記載なし)。
// 日付ごとにセンターが違うため label に実施センターを書いた。
// 申込期間は入れていない。
export const XRAY_EXAMS: UpcomingExam[] = [
  { date: "2026-11-20", label: "11月20日回（関東・北海道・中部・大阪・中国四国・九州）" },
  { date: "2027-01-19", label: "1月19日回（東北・関東・大阪・中国四国・九州）" },
  { date: "2027-03-03", label: "3月3日回（北海道・東北・関東・中部・近畿・中国四国）" },
];

// AI活用アドバイザー認定試験。2026-10-19 追加。
// 出典: 全日本情報学習振興協会 AI活用アドバイザー認定試験ページ(joho-gakushu.or.jp/ai-advisor/、2026-10-19確認)。
// 第14回(2026-10-18)は終了。
// 第16回以降は未公表。
// 受験料は2027年4月開催分から14,300円に改定予定。
// ※2026-10-31 修正: 協会の令和8年〜9年試験日程(schedule/2026.php)と各試験のページを照合(WebFetch)。
//   第15回は 3/14 ではなく 2027-04-18(日)、申込は 11/2〜3/11。4月の回なので受験料は 14,300円(改定後)。
export const AIA_EXAMS: UpcomingExam[] = [
  { date: "2027-04-18", label: "第15回", applyStart: "2026-11-02", applyEnd: "2027-03-11" },
];

// DX推進アドバイザー認定試験。2026-10-19 追加。
// 出典: 全日本情報学習振興協会 DX推進アドバイザー認定試験ページ(joho-gakushu.or.jp/dx/dxa/、2026-10-19確認)。
// 第21回(2026-09-27)は終了。
// 受験料は2027年3月開催分(第23回)から14,300円に改定。
export const DXA_EXAMS: UpcomingExam[] = [
  // ※2026-10-31: 第22回の締切は 11/12 に延長(日程一覧。dxa のページは 10/29 のまま)、第23回の申込開始は 11/20。
  { date: "2026-12-13", label: "第22回", applyStart: "2026-08-25", applyEnd: "2026-11-12" },
  { date: "2027-03-14", label: "第23回", applyStart: "2026-11-20", applyEnd: "2027-01-28" },
  { date: "2027-06-27", label: "第24回", applyStart: "2027-02-15", applyEnd: "2027-05-13" },
];

// 生成AIアドバイザー認定試験。2026-10-19 追加。
// 出典: 全日本情報学習振興協会 生成AIアドバイザー認定試験ページ(joho-gakushu.or.jp/seisei-ai-advisor/、2026-10-19確認)。
// 第3回(2026-08-30)は終了。
// 第4回の申込開始日は未確認のため applyStart は入れていない(締切のみ)。
// 受験料は2027年5月開催分(第6回)から改定。
export const GAIA_EXAMS: UpcomingExam[] = [
  // ※2026-10-31: 第4回の締切は 10/27(延長)、第5回の申込開始は 11/2(日程一覧)。
  { date: "2026-11-29", label: "第4回", applyEnd: "2026-10-27" },
  { date: "2027-02-21", label: "第5回", applyStart: "2026-11-02", applyEnd: "2027-01-14" },
  { date: "2027-05-23", label: "第6回", applyStart: "2027-01-19", applyEnd: "2027-04-15" },
];

// 保育士試験（筆記）。2026-10-19 追加。
// 出典: 全国保育士養成協議会(hoyokyo.or.jp/exam/、2026-10-19確認)。
// 令和9年前期の筆記は2027-04-17・18、後期は2027-10-23・24。
// 令和8年後期(2026-10-24・25)は申請が終了しているため入れていない。
// 2026-12-16: 令和9年前期の受験申請期間が公表された(1月7日(木)10時〜1月27日(水)17時、hoyokyo.or.jp/exam/ で確認)。
// 令和9年後期の申請期間は「令和9年6月中旬ごろ掲載予定」で未定。
export const HOIKUSHI_EXAMS: UpcomingExam[] = [
  { date: "2027-04-17", label: "令和9年前期（筆記）", applyStart: "2027-01-07", applyEnd: "2027-01-27" },
  { date: "2027-10-23", label: "令和9年後期（筆記）" },
];

// 登録販売者試験。2026-10-19 追加。
// 出典: 福岡県の令和8年度登録販売者試験案内(pref.fukuoka.lg.jp、2026-10-19確認)。
// 試験日は都道府県・ブロックごとに異なり、全国共通の日はない。
// 令和8年度の関西(8/30)・愛知(9/2)・東京(9/6)・中国四国(10/8)は実施済みのため入れていない。
// 令和9年度の日程は2026-10-19時点で見つからなかったため入れていない。
// 申込期間(8/17〜8/28)は終了済み。
export const TOUHAN_EXAMS: UpcomingExam[] = [
  { date: "2026-12-20", label: "九州・沖縄ブロック（福岡県ほか）12月20日" },
];

// 2026-10-31 追加: 協会の6資格。出典は各試験のページと試験日程の一覧(https://www.joho-gakushu.or.jp/schedule/2026.php)。
// 申込開始が載っていない回は applyStart/applyEnd を持たない(締切カウントダウンが早く出すぎるため)。
// 民法法務士 第14回の締切は一覧で「4月14日」と「4月15日」の両方の記載があり、早いほうを入れている(要確認)。
export const CCC_EXAMS: UpcomingExam[] = [
  { date: "2027-01-31", label: "第13回 1月31日", applyStart: "2026-09-15", applyEnd: "2026-12-24" },
  { date: "2027-05-23", label: "第14回 5月23日", applyStart: "2026-12-29", applyEnd: "2027-04-14" },
];

export const LLC_EXAMS: UpcomingExam[] = [
  // 第23回の締切は 10/29 から 11/12 に延長(協会の日程一覧、2026-10-31 確認)
  { date: "2026-12-13", label: "第23回 12月13日", applyStart: "2026-08-25", applyEnd: "2026-11-12" },
  { date: "2027-03-14", label: "第24回 3月14日", applyStart: "2026-11-20", applyEnd: "2027-01-28" },
  { date: "2027-07-18", label: "第25回 7月18日" },
];

// 会社法法務士の第18回は、2026-10-31 時点では試験のページ(2/21)と試験日程の一覧(6/27)で食い違っていた。
// 2026-12-16 に再確認し、試験のページ(joho-gakushu.or.jp/cac/)も「令和9年6月27日(日)開催・申込 5月13日(木)迄」に
// そろったので 6/27 で確定。申込開始 1/19 は試験日程の一覧(schedule/2026.php)による。
// 第19回(2027-12-19)は締切が未定のため試験日だけ。
export const CAC_EXAMS: UpcomingExam[] = [
  { date: "2027-06-27", label: "第18回 6月27日", applyStart: "2027-01-19", applyEnd: "2027-05-13" },
  { date: "2027-12-19", label: "第19回 12月19日" },
];

export const IBD_EXAMS: UpcomingExam[] = [
  { date: "2027-01-31", label: "第27回 1月31日", applyStart: "2026-09-15", applyEnd: "2026-12-24" },
  { date: "2027-04-18", label: "第28回 4月18日", applyStart: "2026-12-29", applyEnd: "2027-03-11" },
  { date: "2027-08-08", label: "第29回 8月8日" },
];

export const DXO_EXAMS: UpcomingExam[] = [
  { date: "2027-01-31", label: "第17回 1月31日", applyStart: "2026-09-15", applyEnd: "2026-12-24" },
  { date: "2027-05-23", label: "第18回 5月23日", applyStart: "2026-12-29", applyEnd: "2027-04-15" },
  { date: "2027-10-17", label: "第19回 10月17日" },
];

// 第11回は締切(2027-06-10)だけが載っていて申込開始は未掲載
export const WLC_EXAMS: UpcomingExam[] = [
  { date: "2027-07-18", label: "第11回 7月18日" },
];

/**
 * 資格スラッグ → 今後の試験日リスト。日程を持つ資格だけ載せる (無い資格は undefined)。
 * 2026-09-22 追加: 模試結果画面のリマインド登録で「試験日」の既定値に使う。
 * moshi2-funnel.ts の EXAMS_BY_SLUG (第2回を売る 9 資格) より広く、日程がある 12 資格を持つ。
 */
export const EXAMS_BY_SLUG: Readonly<Record<string, UpcomingExam[]>> = {
  kashikin: KASHIKIN_EXAMS,
  chizai: CHIZAI_EXAMS,
  chizai2: CHIZAI_EXAMS,
  fukushi2: FUKUSHI2_EXAMS,
  // 3級は2級と同じ回・同じ試験期間(FUKUSHI2_EXAMS のラベルも「2・3級」)
  fukushi3: FUKUSHI2_EXAMS,
  // 1〜3級は同じ日に実施(協会ページ 2026-11-14 確認)。ただし第49回(2027-03)は3級だけ中止(2026-12-16)
  mynumber2: MYNUMBER_EXAMS,
  mynumber1: MYNUMBER_EXAMS,
  bijihou: BIJIHOU_EXAMS,
  bijimane: BIJIMANE_EXAMS,
  eco: ECO_EXAMS,
  pii: PII_EXAMS,
  mynumber: MYNUMBER3_EXAMS,
  jitsumu: JITSUMU_EXAMS,
  isec: ISEC_EXAMS,
  isf: ISF_EXAMS,
  dxp: DXP_EXAMS,
  chintai: CHINTAI_EXAMS,
  kangyo: KANGYO_EXAMS,
  touhan: TOUHAN_EXAMS,
  ccc: CCC_EXAMS,
  llc: LLC_EXAMS,
  cac: CAC_EXAMS,
  ibd: IBD_EXAMS,
  dxo: DXO_EXAMS,
  wlc: WLC_EXAMS,
  hoikushi: HOIKUSHI_EXAMS,
  gaia: GAIA_EXAMS,
  dxa: DXA_EXAMS,
  aia: AIA_EXAMS,
  xray: XRAY_EXAMS,
};

/**
 * 今日以降で最も近い試験日 "YYYY-MM-DD"。受付中の回があればそれを優先する
 * (nextExamDateLabel と同じ理由: 読者が実際に受けられる回)。日程が無ければ null。
 */
export function nextExamYmd(slug: string): string | null {
  const exams = EXAMS_BY_SLUG[slug];
  if (!exams) return null;
  const e = nextApplyDeadline(exams) ?? nextExam(exams);
  return e ? e.date : null;
}

function ymdDate(ymd: string): Date {
  return new Date(`${ymd}T00:00:00+09:00`);
}

/**
 * JSTでの「今日0時」のepoch。ローカルTZの setHours(0,0,0,0) だと、UTC等の
 * ビルド環境で日付境界がJSTと最大9時間ずれ、残り日数が1日少なく表示される
 * (formatYmdJaの-1日バグと同族)。UTC+9へ平行移動してから日付を切り出す。
 */
function todayStart(): number {
  const shifted = new Date(Date.now() + 9 * 3600_000);
  return (
    Date.UTC(shifted.getUTCFullYear(), shifted.getUTCMonth(), shifted.getUTCDate()) -
    9 * 3600_000
  );
}

/** 今日以降で最も近い試験を返す。なければ null (カウントダウン非表示)。 */
export function nextExam(exams: UpcomingExam[]): UpcomingExam | null {
  const today = todayStart();
  for (const e of exams) {
    if (ymdDate(e.date).getTime() >= today) return e;
  }
  return null;
}

/**
 * 試験期間(date〜periodEnd)の最中の回を返す。期間制(periodEnd あり)の回だけが対象。
 * なければ null。2026-11-15 追加(ExamCountdown の「試験期間中」表示に使う)。
 */
export function ongoingPeriodExam(exams: UpcomingExam[]): UpcomingExam | null {
  const today = todayStart();
  for (const e of exams) {
    if (!e.periodEnd) continue;
    if (ymdDate(e.date).getTime() <= today && today <= ymdDate(e.periodEnd).getTime()) return e;
  }
  return null;
}

/** "6月4日" 形式(年・曜日なし)。カウントダウンの補足行など、短く書きたい所用。 */
export function formatMdJa(ymd: string): string {
  const [, m, d] = ymd.split("-").map(Number);
  return `${m}月${d}日`;
}

/**
 * 申込受付中(applyStart〜applyEnd)の回のうち、締切が最も近いものを返す。
 * 締切未発表(applyEnd なし)の回・受付開始前の回は対象外。なければ null。
 */
export function nextApplyDeadline(exams: UpcomingExam[]): UpcomingExam | null {
  const today = todayStart();
  let best: UpcomingExam | null = null;
  for (const e of exams) {
    if (!e.applyEnd || ymdDate(e.applyEnd).getTime() < today) continue;
    if (e.applyStart && ymdDate(e.applyStart).getTime() > today) continue;
    if (!best || ymdDate(e.applyEnd).getTime() < ymdDate(best.applyEnd!).getTime()) best = e;
  }
  return best;
}

/** 指定日までの残り日数 (当日=0)。 */
export function daysUntilYmd(ymd: string): number {
  return Math.max(0, Math.floor((ymdDate(ymd).getTime() - todayStart()) / 86400000));
}

/**
 * 「試験が終わった直後」の回を返す。試験日から withinDays 日以内なら、その回。
 * 無ければ null。2026-09-05 追加。
 *
 * 合格報告(利用者からの受験報告)をお願いする窓を決めるために使う。試験の翌日から
 * 数週間が、受験した記憶が新しく、かつ結果待ちで再訪しやすい時期にあたる。
 * 締切カウントダウン(申込前)とは出る時期が重ならない。
 */
export function justFinishedExam(exams: UpcomingExam[], withinDays = 45): UpcomingExam | null {
  const today = todayStart();
  let best: UpcomingExam | null = null;
  for (const e of exams) {
    const d = ymdDate(e.date).getTime();
    if (d > today) continue; // まだ実施していない
    if ((today - d) / 86400000 > withinDays) continue; // 古すぎる
    if (!best || d > ymdDate(best.date).getTime()) best = e;
  }
  return best;
}

/**
 * "2026年11月15日（日）" 形式にフォーマット。
 * ローカルタイムゾーンのgetterを使うと、UTC等JST以外のビルド環境で静的生成した
 * ときに1日前の日付になる(実際に本番で試験日・締切が全て-1日表示になった)ため、
 * 文字列を直接分解しUTC固定で曜日を求める。
 */
export function formatYmdJa(ymd: string): string {
  const [y, m, d] = ymd.split("-").map(Number);
  const w = ["日", "月", "火", "水", "木", "金", "土"][new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
  return `${y}年${m}月${d}日（${w}）`;
}

/**
 * トップページの資格カード用「次回試験」表示。今日以降で最も近い回を自動選択して
 * "2026年11月15日（日）" を返す(period=trueの期間制IBT/CBTは末尾に〜を付ける)。
 * リストが尽きたら fallback(開催サイクルの説明文)に落ち、手書き日付のように
 * 期限切れ表示のまま腐ることがない。
 */
export function nextExamDateLabel(
  exams: UpcomingExam[],
  opts?: { period?: boolean; suffix?: string; fallback?: string }
): string {
  // 2026-09-05: 申込を締め切った回(例: 個情保 第84回 9/27、締切 8/6)を「次回試験」として
  // 出し続けていた。読者が行動できるのは申込受付中の回なので、受付中の回があればそれを優先し、
  // 無ければ従来どおり日付順の次回に落とす。
  const e = nextApplyDeadline(exams) ?? nextExam(exams);
  if (!e) return opts?.fallback ?? "公式サイトで最新日程を確認";
  return `${formatYmdJa(e.date)}${opts?.period ? "〜" : ""}${opts?.suffix ?? ""}`;
}

/**
 * 東商IBT/CBT型(期間制)の「試験期間・申込期間」の1行説明。資格トップの併願案内など、
 * これまで日付をハードコードして締切後に腐っていた文言の差し替え用。
 * 受付中の回があればその回、無ければ次回(受付開始前)を使い、リストが尽きたら null。
 */
export function seasonLabel(exams: UpcomingExam[]): string | null {
  const e = nextApplyDeadline(exams) ?? nextExam(exams);
  if (!e) return null;
  const today = todayStart();
  const parts = [`${e.label}: 試験期間 ${formatYmdJa(e.date)}〜`];
  if (e.applyEnd && ymdDate(e.applyEnd).getTime() < today) {
    parts.push(`申込は${formatYmdJa(e.applyEnd)}で受付終了`);
  } else if (e.applyStart && ymdDate(e.applyStart).getTime() > today) {
    parts.push(`申込は${formatYmdJa(e.applyStart)}から`);
  } else if (e.applyStart && e.applyEnd) {
    parts.push(`申込期間 ${formatYmdJa(e.applyStart)}〜${formatYmdJa(e.applyEnd)}`);
  } else if (e.applyEnd) {
    parts.push(`申込締切 ${formatYmdJa(e.applyEnd)}`);
  }
  return parts.join("・");
}
