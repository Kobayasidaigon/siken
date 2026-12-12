---
examType: "gaia"
questionNumber: 34
title: "XML タグによるプロンプトの構造化"
field: "プロンプトエンジニアリング"
format: "適切でないもの"
questionText: "プロンプトの構造化に XML タグを用いることについて、Anthropic 及び OpenAI の公式ドキュメントの説明として、適切でないものを1つ選べ。"
choices:
  - "Anthropic の手引きは、指示・文脈・例・可変の入力が混在するプロンプトで、種類ごとに別のタグで囲むと、誤った解釈を減らせるとしている。"
  - "Anthropic の手引きは、内容に自然な階層がある場合、複数の文書をまとめるタグの中に文書ごとのタグを置くように、タグを入れ子にすることを勧めている。"
  - "Anthropic の手引きは、モデルが特定のタグ名に頼らないよう、プロンプトごとにタグ名を変え、内容を表さない記号的な名前を付けることを勧めている。"
  - "OpenAI の手引きは、参照用に添える資料などについて、内容がどこから始まりどこで終わるのかを区切るのに、XML タグが役立つとしている。"
correctAnswer: 3
basis: "Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)「Structure prompts with XML tags」、OpenAI「Prompt engineering」(OpenAI API ドキュメント、2026年12月閲覧)"
checked: "2026-12-12"
---

## 解説

適切でないものは、プロンプトごとにタグ名を変え、内容を表さない記号的な名前を付けるよう勧めているとする記述である。

- **タグ名の記述は適切でない。** Anthropic の手引きは、プロンプト全体で**一貫した、内容を表す(descriptive)タグ名**を使うよう勧めている。プロンプトごとに名前を変えたり、意味のない記号的な名前にしたりすることは勧めていない。
- **種類ごとにタグで囲む記述は適切である。** XML タグは、指示・文脈・例・可変の入力が混在する複雑なプロンプトを曖昧さなく解釈させるのに役立ち、種類ごとに <instructions>、<context>、<input> のようなタグで囲むと誤解が減るとしている。
- **入れ子の記述は適切である。** 内容に自然な階層がある場合は、<documents> の中に <document index="n"> を置くようにタグを入れ子にするよう勧めている。
- **OpenAI の記述は適切である。** OpenAI の手引きは、参照用の補足資料のような一まとまりの内容がどこで始まりどこで終わるかを区切るのに XML タグが役立つとし、Markdown と XML でプロンプトの各部を区切ることを示している。

根拠: Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)「Structure prompts with XML tags」、OpenAI「Prompt engineering」(OpenAI API ドキュメント、2026年12月閲覧)(Message formatting with Markdown and XML)
判定: 反映済み
