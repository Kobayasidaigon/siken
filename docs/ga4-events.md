# GA4 のイベント台帳

シカクモン本体が送っているイベントの一覧と、管理画面側でやらないと数字が見えないことの控え。
2026-09-07 作成。

**イベントを足したら、この表にも足すこと。** どこで何を測っているかの一覧がどこにも無いと、
同じものを別の名前で二重に測ったり、逆に「測っているつもり」で測れていなかったりする。
実際、Studio への送客は6箇所すべてで1件も測れておらず、「問題を解いた」という中核行動も
無計測のまま数か月動いていた（`docs/affiliate-growth-audit.md` §5.2 の E・F）。

**送る値を足すときは、プライバシーポリシー（`src/app/privacy/page.tsx` の「学習進捗データ」）とそろえること。**
ポリシーは「学習履歴そのもの（解いた問題の一覧・正誤・ブックマーク・メダル）は送らない。問題に答えたこと（資格と正誤）、
模試・腕試しテスト・試験前の10問の得点、模試の合否とかかった時間、復習ドリルの出題数と内訳、ボタンを押したことなどの操作は GA4 に送る。ページの URL も一緒に届く。試験前の10問の点はリンクの URL に入る」と
書いている（2026-10-25 改訂）。これに無い種類の値（例: 学習履歴から数えた解いた数・網羅率、問題ごとのメダルの変化）を送るなら、
先にポリシーを書き換える。

## 先に済ませること（コードでは直せない）

パラメータは、GA4 側でカスタムディメンションとして登録しないとレポートに出ない。
**登録した時点より前のデータは遡って見られない**ので、増やしたら早めに登録する。

| 登録するもの | 範囲 | なぜ |
|---|---|---|
| `course` | イベント | どの資格の広告が成果を出しているかの分解。A8 の管理画面とは別に本体側でも要る |
| `placement` | イベント | 面ごとの比較。この台帳のいちばんの用途 |
| `exam` | イベント | 資格別の分解。`course` と値域はほぼ同じだが別のパラメータ |
| `result` | イベント | 正解／不正解の比 |
| `kind` | イベント | 模試・腕試しテストなど、リンク先の種類 |
| `mode` / `round` | イベント | 模試の第1回と第2回（有料）の区別 |

キーイベント（旧コンバージョン）にすると良いもの：`affiliate_click` / `studio_click` / `purchase` /
`pass_report_submit`。

## 収益

GA4 の「収益」は **`purchase` イベントの `value` と `currency` からしか積まれない**。
独自名のイベントに金額を載せてもレポートの売上にはならない。
有料模試はこれを知らずに独自名だけで送っていたため、売上がずっと 0 円だった（2026-09-07 に修正）。

`moshi2_purchase_complete`（従来の独自名、過去データとの連続性のために残す）と
`purchase`（標準イベント、収益に積まれる）を両方送っている。二重計上にはならない。
`purchase` の `transaction_id` には Stripe の決済セッションIDを入れているので、
購入直後にリロードされても売上が二重に積まれない。

## イベント一覧

### 学習

| イベント | 発火する場所 | パラメータ |
|---|---|---|
| `question_answered` | 問題ページで答え合わせ。2026-10-24 からコラム本文中の1問のカード(`InlineQuestion`)でも送る | `exam`, `result`(correct/wrong/revealed), `placement`(カードだけ: column_inline_q。問題ページは送らない), `mode`(問題ページだけ。choice=4択 / ox=○×で解いた。2026-11-27〜) |
| `next_q_click` | 「次の問題へ」 | `exam` |
| `practice_link_click` | 問題ページから模試・腕試しテスト・コラムへ。コラムの1問のカードから問題ページへ | `exam`, `kind`(mock/moshi/column。カードは next_question/explanation), `placement`(question_mid/question_end/column_inline_q) |
| `mock_start` | 腕試しテストの開始（全14資格が共有） | `exam`, `size` |
| `mock_complete` | 同 採点 | `exam`, `size`, `correct`, `score_bucket`, `passed` |
| `moshi_start` / `moshi_complete` | 模擬試験。`round` で第1回（無料）と第2回（有料）を区別する | `exam`, `round`, `mode`, `score`, `size`, `score_bucket`, `passed`, `timeout`, `minutes` |
| `ichimon_start` / `ichimon_complete` | 一問一答(○×・記入式。/<資格>/ichimon/)の開始と10問を解き終えたとき。2026-11-23 追加。打った文字は送らない | `exam`, `mode`(ox/input), `size`, `filtered`(開始だけ。分野で絞ったら1), `correct`・`self_marked`(終了だけ。self_marked は「自分の答えも正しい」を押した数) |
| `daily5_start` / `daily5_complete` | 資格トップの「今日の5問」(2026-12-19 追加。fukushi2・bijihou・eco)の開始と5問を解き終えたとき。`lib/daily5.ts`、測り方は `docs/daily5.md` | `exam`, `size`, `retry`(同じ日の2回目以降は1), `correct`・`streak`(続けて解いた日数)・`gap_days`(前回解き終えた日から空いた日数。初回と2回目は0)は終了だけ |
| `drill_start` | 復習ドリルの開始 | `exam`, `size`, `bronze`, `silver`（出題した中の銅・銀の数。2026-10-24 まではその資格の銅・銀の総数を送っていた） |
| `drill_next` | ドリルの次の問題へ | `exam` |
| `drill_complete` | ドリルを解き終えた | `exam`, `size` |
| `progress_export` / `progress_import` | 学習履歴の書き出し・読み込み | `mode`(merge/replace) |
| `share_click` | 結果の共有（模試・腕試しテスト・試験前の10問） | `exam`, `channel`(x/line/share/copy), `place`(模試だけ。過去との連続のため), `placement`(moshi_result/mock_result/shikenmae_result), `with_score`・`shared`(試験前の10問だけ。1/0) |
| `shikenmae_entry_click` | 「試験前の10問」への入口（2026-10-25〜。`lib/shikenmae.ts`） | `exam`, `placement`(cert_top/column/question_mid/question_end) |
| `shikenmae_view` | 試験前の10問のページを開いた | `exam`, `placement`(event/shared/archive。URL と日付で決まる) |
| `shikenmae_start` | 1問目に答えた（窓の間の2回目は送らない） | `exam` |
| `shikenmae_complete` | 採点した（窓の間の2回目は送らない） | `exam`, `size`, `correct`, `score_bucket`, `mode`(window/archive), `shared`(点つきの着地ページで解いたら1) |

`place` と `placement` が別名で併存している。`place` は模試の共有ボタンだけが使う古い名前で、
収集済みデータとの連続性のために残してある。新しいイベントでは `placement` を使うこと。

### 広告・送客

| イベント | 発火する場所 | パラメータ |
|---|---|---|
| `cta_impression` | A8 の広告リンクが画面に入ったとき | `course`, `placement` |
| `affiliate_click` | A8 の広告リンクのクリック | `course`, `placement` |
| `studio_click` | シカクモン Studio への送客（全9箇所） | `placement`, `exam` |
| `studio_cta_impression` | Studio への送客リンクが画面に半分入ったとき（2026-10-03 追加。`StudioLink` の全設置箇所） | `placement`, `exam` |
| `countdown_view` | 試験日・申込締切のカウントダウンの表示 | `mode`(apply/exam/period。period は東商の試験期間中で、`days_left` は期間の終わりまでの日数), `days_left`, `path` |
| `calendar_add` | 試験日・締切をカレンダーに追加 | `kind`(apply/exam), `target`(google/ics), `placement` |
| `column_scroll_75` | コラムを 75% まで読んだ | `article` |

`studio_cta_impression` は `cta_impression`（A8）と同じ作りで、1 つのリンクにつき 1 ページ表示あたり 1 回。
パラメータを `studio_click` とそろえてあるので、表示→クリック率は `placement`（と `exam`）ごとにそのまま割れる。
問題ページの枠は答え合わせの後にしか描画されないので、分母は「答え合わせをして、枠まで画面を進めた回数」になる。
Studio 側の依頼文では資格を `cert` と書いていたが、既存の `studio_click` と同じ `exam`（カスタム定義に登録済み）にした。

`studio_click` の `placement` は **`affiliate_click` と同じ語彙**（`question_result` /
`moshi_result` / `mock_result` / `column_footer` など）にしてある。
同じ面の A8 と Studio を並べて比べるためで、`utm_content` とは別物。
答え合わせ直後の枠は `utm_content` が `quiz_<資格>` だが `placement` は `question_result`。
`utm_content` は Studio 側の仕様に固定されているので動かせない。

2026-10-10 から、Studio へのリンクの **`utm_campaign` に `placement` と同じ値**が入る（`StudioLink` が付ける。
`src/lib/studio-campaign.ts`）。Studio の GA4 でカスタム定義 `utm_content` が空で、どの面から来た人が登録したかを
Studio 側で見られなかったため（GA4 は utm_* をイベントのパラメータにしない）。Studio の GA4 では
集客 → トラフィック獲得の「セッションのキャンペーン」で、本体の `studio_click` の `placement` と同じ名前で並ぶ。
既に `utm_campaign` がある URL はそのまま。

`course` の値域は資格IDとほぼ同じだが、コラムでは `agaroot-*` のような広告主別の値も渡している。

資料請求・無料体験などの低摩擦オファー（`FreeLeadCTA`）は独自イベントを持たない。
`AffiliateLink` をそのまま使い、`placement` に `_free` を付けた
`affiliate_click`（例 `question_result_free`）として記録される。
有料講座への導線と同じイベントで並ぶので、比べるときは `placement` の接尾辞で分ける。

転職サービスへの導線（`CareerCTA`、2026-10-17 追加）も同じ `affiliate_click` / `cta_impression` に乗る。
`placement` は `column_career` / `moshi_result_career` / `pass_report_career`、
`course` は `career-<資格ID>`（横断記事は `career-kanri` のような track 名）。
`course` を資格IDにしないのは、`recent-course` が講座のクリックと取り違えて「前回チェックした講座」を出すため。

### 有料模試

| イベント | 発火する場所 | パラメータ |
|---|---|---|
| `moshi2_offer_impression` / `moshi2_offer_click` | 第1回模試の結果画面(`place`=moshi_result)と資格トップ(`place`=cert_top)の第2回の案内 | `cert`, `place`, `verdict`(fail/near/pass。結果画面のみ), `days_to_exam`(日程がある資格のみ), `target`(sample=サンプルへのサブリンク) |
| `moshi2_page_view` | 販売ページ /<cert>/moshi2/ の表示 | `cert`, `src`(result=結果画面 / landing=資格トップ / direct=それ以外) |
| `moshi2_sample_open` | 販売ページのサンプル問題節が画面に半分入った | `cert` |
| `moshi2_price_view` | 販売ページの価格ボックスが画面に半分入った | `cert` |
| `moshi2_checkout_start` | 購入ボタン（`transport_type: beacon` で遷移前に送り切る） | `cert` |
| `begin_checkout` | 同上（GA4 標準） | `currency`, `value`, `items` |
| `moshi2_purchase_complete` | 決済からの復帰（Stripe テストモードの決済では送らない） | `cert` |
| `purchase` | 同上（GA4 標準。**収益に積まれるのはこちら**） | `transaction_id`, `currency`, `value`, `items` |
| `moshi2_restore` | 受験用リンクからの復元 | `cert` |

購入ファネルは `moshi_complete`(round=1) → `moshi2_offer_impression` → `moshi2_offer_click`
→ `moshi2_page_view` → `moshi2_sample_open` → `moshi2_price_view` → `moshi2_checkout_start` → `purchase`。
2026-09-20 に `page_view`〜`price_view` を足した。それまでは販売ページ到達64人・checkout 0 の
「間」が見えず、どの節で離脱しているか分からなかった。

`place` / `verdict` / `days_to_exam` / `src` は GA4 のカスタム定義に**未登録**。登録するまで
探索レポートで切れない（`scripts/register-ga4-dims.mjs` の対象に足すこと）。

### 模試の結果まとめ・学習リマインド（メール登録、2026-09-22 追加）

| イベント | 発火する場所 | パラメータ |
|---|---|---|
| `moshi_reminder_view` | 第1回模試の結果画面の登録フォームが画面に半分入った（登録済みの人には出ない） | `cert`, `placement`, `verdict` |
| `moshi_reminder_submit` | 登録の送信が成功した | `cert`, `placement`, `verdict`, `has_exam_date`(1/0) |
| `moshi_reminder_error` | 送信に失敗した（通信・検証・上限） | `cert`, `placement`, `verdict` |

登録者の実数とメールの到達は GA4 でなく Studio の Supabase（`moshi_reminder_subscribers`）が正。
GA4 は「見た人のうち何割が登録したか」を資格・判定別に見るために使う。`has_exam_date` は未登録のカスタム定義。
メール経由の再訪は `utm_source=email&utm_medium=reminder&utm_campaign=moshi_reminder_<step>` で切れる。

### 合格報告

| イベント | 発火する場所 | パラメータ |
|---|---|---|
| `pass_report_cta_click` | 資格トップの報告のお願い | `exam` |
| `pass_report_submit` | 投稿フォームの送信 | `exam`, `result` |

### その他

`moshi_format_feedback`（模試の形式が本試験に近かったか）、
`moshi_round2_interest`（第2回への関心）。どちらも `exam`, `round`, `verdict`。

## 書き方の決まり

- 送信は必ず `try/catch` で囲む。GA が読み込まれていなくても、学習・採点・遷移を妨げない。
  とくに `MoshiExam` の採点処理は、例外が出ると**答案が失われたうえ採点ボタンも二度と効かない**
  位置に送信があるので、素の `sendGAEvent` を直接呼ばないこと（`track()` を使う）。
- **カーディナリティの高い値をパラメータに入れない。** 問題のスラッグは 3,370 通りあるので送らない。
  資格・分野くらいまでに抑える。
- 得点は素点だけでなく、分母（`size`）と5点刻みに丸めた得点率（`score_bucket`）を併せて送る。
  出題数が資格ごとに違うので、素点だけでは資格をまたいだ比較ができない。
- イベント名は動詞を含むスネークケース（`affiliate_click`, `question_answered`）。
- 既存イベントの名前とパラメータ名は、収集済みデータが切れるので変えない。足すのはよい。

## 試験前の10問（2026-10-25〜）で、管理画面に登録が要るもの

- カスタムディメンション（範囲: イベント）に `channel`・`with_score`・`shared` を登録する。`channel` は既存の `share_click` でも未登録。
- 送るのは URL・日付・押した操作から決まる値だけ。端末の記録から作った値（この端末にその回の結果があるか、など）と、問題ごとの正誤は送らない。
- 投稿文には問題ごとの○×が入るので、X・LINE へのボタンは a 要素ではなく button＋window.open にしてある（拡張計測の「離脱クリック」が投稿文を拾わないように）。
