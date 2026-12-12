---
examType: "gaia"
questionNumber: 28
title: "メッセージの役割とプロンプトの構成"
field: "プロンプトエンジニアリング"
format: "組合せ"
questionText: "プロンプトの役割(ロール)と構成に関する次のアからエまでの記述のうち、OpenAI 及び Anthropic の公式ドキュメントに照らして、適切なものの組合せを1つ選べ。\n\nア OpenAI の手引きでは、user メッセージは developer メッセージより優先される指示とされ、両者が食い違えば利用者の指示に従うとされている。\nイ OpenAI の手引きは、繰り返し使う指示や例・参照資料を変化する利用者入力より前に置くと、共通の先頭部分がプロンプトキャッシュの対象になりやすいとしている。\nウ OpenAI の手引きは、推論モデルは細かな指示を要する新人の同僚に近く、GPT モデルは目標だけ伝えれば任せられる上級の同僚に近いとしている。\nエ Anthropic の手引きは、システムプロンプトで役割を設定すると用途に合わせて振る舞いや口調が絞り込まれ、一文の設定でも効果があるとしている。"
choices:
  - "アとイ"
  - "イとエ"
  - "アとウ"
  - "ウとエ"
correctAnswer: 2
basis: "OpenAI「Prompt engineering」(OpenAI API ドキュメント、2026年12月閲覧)、Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)「Give Claude a role」"
checked: "2026-12-12"
---

## 解説

適切なものの組合せは、イとエである。

**ア 適切でない。** OpenAI の手引きは、developer メッセージを開発者が与える指示として **user メッセージより優先**し、user メッセージはエンドユーザーの指示として developer メッセージの**後に**位置づけている。優先関係が逆である。

**イ 適切である。** 繰り返し使う指示は最初の developer メッセージに置き、再利用する例や参照資料は変化する利用者入力より前に置くと、共通の先頭部分がプロンプトキャッシュの対象であり続けるとしている。

**ウ 適切でない。** 手引きは、**推論モデル**を目標を与えれば細部を任せられる**上級の同僚**に、**GPT モデル**を具体的な出力のために明示的な指示が必要な**新人の同僚**にたとえている。記述は両者を入れ替えている。

**エ 適切である。** Anthropic の手引きは、システムプロンプトで役割を設定すると、用途に合わせて Claude の振る舞いと口調が絞り込まれ、一文だけでも違いが出るとしている。

根拠: OpenAI「Prompt engineering」(OpenAI API ドキュメント、2026年12月閲覧)(Message roles and instruction following、Prompt caching、Prompting reasoning models)、Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)「Give Claude a role」
判定: 反映済み
