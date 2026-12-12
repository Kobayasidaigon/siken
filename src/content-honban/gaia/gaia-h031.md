---
examType: "gaia"
questionNumber: 31
title: "社内規程チャットのプロンプト見直し"
field: "プロンプトエンジニアリング"
format: "事例"
questionText: "製造業のA社の情報システム部門は、社内規程集(約3万トークン、規程ごとに改定日がある)を生成AIに読み込ませ、従業員の質問に答える社内向けチャットを試作している。試験運用では、規程に書かれていない事項を推測で答えてしまう例や、どの規程に基づく回答かが分からない例が見つかった。また、回答前の確認手順は順序や漏れが重要であるのに、守られないことがあった。そこで担当者は、プロンプトを見直すことにした。\n\n担当者の見直し案として、Anthropic 及び Google の公式ドキュメントに照らして、最も適切なものを1つ選べ。"
choices:
  - "回答に使える規程が見つからない場合でも利用者を待たせないよう、関連しそうな規程から推測して、必ず何らかの回答を返すよう指示する。"
  - "各規程を <document> タグで囲み、規程名と改定日を出典情報として付けたうえで、規程に記載がない事項はその旨を答えるよう明示的に指示する。"
  - "temperature を0にすると最も確率の高い応答が常に選ばれるので、規程にない内容を答えることもなくなるとして、回答内容の確認手順を廃止する。"
  - "確認手順は順序や漏れが重要だが、箇条書きや番号付きの手順にすると指示が硬くなるため、手順を一続きの文章にまとめて記載する。"
correctAnswer: 2
basis: "Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)、Anthropic「Reduce hallucinations」(Claude Platform Docs、2026年12月閲覧)、Google「Prompt design strategies」(Gemini API ドキュメント、2026年12月閲覧)"
checked: "2026-12-12"
---

## 解説

最も適切なものは、各規程を <document> タグで囲んで規程名と改定日を出典情報として付け、記載がない事項はその旨を答えるよう明示する案である。

- **タグと出典情報を付ける案は適切である。** Anthropic の手引きは、複数の文書を使う場合、各文書を <document> タグで囲み、<document_content> や <source> などのサブタグで**出典などのメタデータ**を付けるよう勧めている。さらに「Reduce hallucinations」は、**分からないと認めることを明示的に許す**と誤った情報を大きく減らせるとしている。
- **必ず回答させる案は適切でない。** 不確かな場合に答えないことを許すのとは逆の指示であり、規程にない事項を推測で答える問題をかえって助長する。
- **temperature を0にする案は適切でない。** Google の手引きは、temperature 0 は決定的で、**最も確率の高い応答が常に選ばれる**と説明しているにとどまる。同じ入力に同じ出力が返りやすくなるだけで、内容の正しさを保証するものではなく、確認手順を廃止する理由にならない。
- **一続きの文章にまとめる案は適切でない。** Anthropic の手引きは、手順の**順序や網羅性が重要な場合は、番号付きリストや箇条書きの連続した手順**として指示を示すよう勧めている。

根拠: Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)「Long context prompting」「Be clear and direct」、Anthropic「Reduce hallucinations」(Claude Platform Docs、2026年12月閲覧)、Google「Prompt design strategies」(Gemini API ドキュメント、2026年12月閲覧)
判定: 反映済み
