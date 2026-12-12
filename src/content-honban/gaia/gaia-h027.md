---
examType: "gaia"
questionNumber: 27
title: "指示の明確さと出力形式の制御"
field: "プロンプトエンジニアリング"
format: "適切でないもの"
questionText: "Anthropic の公式ドキュメント「Prompting best practices」が示す、指示の明確さや出力形式の制御に関する次の記述のうち、適切でないものを1つ選べ。"
choices:
  - "Claude を、業務の規範や進め方の文脈を知らない優秀な新入社員のように考え、望む内容を正確に説明するほど良い結果が得られるとしている。"
  - "プロンプト自体を Markdown で細かく書くほど出力の Markdown は減る傾向があるとし、出力とプロンプトの書式はそろえないほうがよいとしている。"
  - "「応答は読み上げ音声で再生されるので省略記号を使わない」のように指示の理由や動機を添えると、モデルがその説明から一般化して、目的に沿った応答をしやすくなるとしている。"
  - "「Markdown を使わない」と書くよりも、「滑らかに流れる散文の段落で書く」のように、してほしいことを肯定的に指示する方法を勧めている。"
correctAnswer: 2
basis: "Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)「Be clear and direct」「Add context to improve performance」「Control the format of responses」"
checked: "2026-12-12"
---

## 解説

適切でないものは、プロンプトを Markdown で細かく書くほど出力の Markdown が減るとし、両者の書式をそろえないほうがよいとする記述である。

- **プロンプトの書式の記述は適切でない。** 手引きは、プロンプトで使う書式が応答の書式に影響し得るとして、出力の書式の制御がうまくいかないときは、**プロンプトの書式を望む出力の書式にできるだけ合わせる**よう勧めている。例として、**プロンプトから Markdown を除くと出力の Markdown の量を減らせる**としており、記述は逆である。
- **新入社員のたとえの記述は適切である。** Claude を、利用者の規範や業務の流れの文脈を知らない優秀な新入社員と考え、望むことを正確に説明するほど結果が良くなるとしている。
- **理由を添える記述は適切である。** 読み上げエンジンが省略記号を発音できないので使わない、という例を挙げ、指示の背景や動機を伝えると目的に沿った応答になり、Claude は説明から一般化できるとしている。
- **肯定的に指示する記述は適切である。** 「してはいけないこと」ではなく「してほしいこと」を伝える方法として、Markdown を使わないと書く代わりに、滑らかに流れる散文の段落で書くよう指示する例を示している。

根拠: Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)「Be clear and direct」「Add context to improve performance」「Control the format of responses」
判定: 反映済み
