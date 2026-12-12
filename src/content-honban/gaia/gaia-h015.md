---
examType: "gaia"
questionNumber: 15
title: "BERTとGPTの事前学習の違い"
field: "生成AIの基礎理解"
format: "組合せ"
questionText: "BERT(Devlinら、2018年)と初代GPT(Radfordら、2018年)の仕組みに関する次のアからエまでの記述のうち、各原論文に照らして、適切なものの組合せを1つ選べ。\n\nア BERTは、各系列のWordPieceトークンの15%を無作為にマスクし、すべての層で左右両方の文脈を同時に条件として、マスクした語を予測する事前学習を行う。\nイ 初代GPTは、12層のデコーダのみのTransformerを用い、直前の文脈のトークンから次のトークンを予測する標準的な言語モデルの目的関数で事前学習を行う。\nウ BERTは、各トークンが自分より左側の文脈にだけ注意を向けられる制約付きの自己注意を用い、二値の次文予測とあわせて事前学習を行う。\nエ BERTは、事前学習したモデルに出力層を一つ加えるだけでは個別のタスクに適応できず、タスクごとに専用の構造を大きく作り込む必要があるとされた。"
choices:
  - "アとウ"
  - "アとイ"
  - "イとエ"
  - "ウとエ"
correctAnswer: 2
basis: "Devlin et al., BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding (arXiv:1810.04805、2018年)、Radford et al., Improving Language Understanding by Generative Pre-Training (OpenAI、2018年)"
checked: "2026-12-12"
---

## 解説

適切なものの組合せはアとイである。

- **ア 適切である。** BERTの論文は、事前学習の課題として、各系列の**WordPieceトークンの15%を無作為にマスク**して予測するマスク言語モデルを用い、**すべての層で左右両方の文脈を同時に条件とする**双方向の表現を学習するとしている。
- **イ 適切である。** 初代GPTの論文は、ラベルのない多様な文章で言語モデルを生成的に事前学習し、その後タスクごとに識別的な微調整を行う二段階の方法をとる。モデルは**マスク付き自己注意を持つ12層のデコーダのみのTransformer**で、直前のk個のトークンから次のトークンを予測する**標準的な言語モデルの目的関数**の尤度を最大化する。
- **ウ 適切でない。** 各トークンが**左側の文脈にだけ**注意を向けられる制約付きの自己注意を用いるのは、BERTの論文が比較対象として説明しているGPTである。BERTは双方向のTransformerエンコーダを用いる。二値の次文予測をあわせて行う点はBERTのとおりである。
- **エ 適切でない。** BERTの論文は、事前学習したモデルを**出力層を一つ加えるだけで微調整でき**、タスクごとに大きな構造の変更をしなくても幅広いタスクで高い性能を出せるとしている。

双方向の文脈を使うBERT(エンコーダ)と、左から右へ次のトークンを予測するGPT(デコーダ)の違いが要点である。

根拠: Devlin et al. (arXiv:1810.04805、2018年)、Radford et al., Improving Language Understanding by Generative Pre-Training (OpenAI、2018年)
判定: 反映済み
