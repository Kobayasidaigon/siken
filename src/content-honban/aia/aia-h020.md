---
examType: "aia"
questionNumber: 20
title: "BERTとGPTの事前学習"
field: "AIの技術"
format: "適切なもの"
questionText: "事前学習した言語モデルに関する次の記述のうち、BERT(デブリンら、2018年)とGPT(ラドフォードら、2018年)の各論文に照らして適切なものを1つ選べ。"
choices:
  - "GPTは、各トークンが前後両方のトークンに注意を向けられる双方向のTransformerで事前学習し、その後に個々の課題のラベル付きデータで微調整を行う。"
  - "BERTは、各系列のWordPieceトークンの15%を無作為にマスクして当てる言語モデルと、文Bが文Aの次に続くかを判定する課題で事前学習する。"
  - "BERTを個々の課題に使うときは、事前学習した部分のパラメータを固定し、新たに加えた出力層1つのパラメータだけを学習して微調整する。"
  - "GPTは、ラベル付きのデータだけを使って12層のデコーダ型Transformerを事前学習し、扱った12の課題のうち9つで当時の最高性能を更新した。"
correctAnswer: 2
basis: "Devlin et al.「BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding」(arXiv:1810.04805、2018年)、Radford et al.「Improving Language Understanding by Generative Pre-Training」(OpenAI、2018年)"
checked: "2026-12-12"
---

## 解説

適切なものは、BERTがトークンの15%をマスクして当てる言語モデルと、次の文かを判定する課題で事前学習するとした記述である。

- **BERTの事前学習の記述は適切である。** BERTは、穴埋め問題(Cloze task)に着想を得た**マスク言語モデル(MLM)**で、各系列の**WordPieceトークンの15%**を無作為にマスクする。あわせて、文Bが文Aに続くかを2値で判定する**次文予測(NSP)**でも事前学習する。
- **GPTの注意の向きの記述は適切でない。** BERTの論文は、GPTのTransformerを**左から右**の一方向とし、各トークンは自己注意の層で**前のトークンにしか注意を向けられない**と説明している。GPTの論文自身も、マスク付き自己注意をもつデコーダ型のTransformerを使っている。
- **BERTの微調整の記述は適切でない。** BERTは出力層を1つ加えるだけで多くの課題に使えるが、微調整では**すべてのパラメータをend-to-endで調整**する。事前学習した部分を固定するのではない。
- **GPTの事前学習データの記述は適切でない。** GPTは、まず**ラベルのない多様なテキスト**(BooksCorpus)で言語モデルを生成的に事前学習し、次に課題ごとのラベル付きデータで識別的に微調整する2段階の手順をとる。12層のデコーダ型であることと、12課題中9課題で最高性能を更新した点は正しい。

根拠: Devlin et al.(arXiv:1810.04805) 要旨・3節、Radford et al.(OpenAI、2018年)
判定: 反映済み
