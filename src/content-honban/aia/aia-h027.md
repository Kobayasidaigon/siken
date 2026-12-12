---
examType: "aia"
questionNumber: 27
title: "Vision Transformer(ViT)の特徴"
field: "AIの技術"
format: "適切なもの"
questionText: "ドソヴィツキーら「An Image is Worth 16x16 Words」(2020年)が提案したVision Transformer(ViT)に関する次の記述のうち、適切なものを1つ選べ。"
choices:
  - "画像を固定サイズのパッチに分けて埋め込み、畳み込み層で局所的な特徴を抽出してからTransformerに入力する構成で、CNNを使うことを前提にしている。"
  - "ImageNet程度の中規模のデータで強い正則化をせずに訓練すると、同程度の規模のResNetより数ポイント高い精度が得られ、帰納バイアスの不足は問題にならない。"
  - "大規模なデータで事前学習しても、ImageNetやCIFAR-100への転移ではCNNに及ばず、訓練に必要な計算資源もCNNより大幅に多くなると報告された。"
  - "学習可能な分類用トークンを系列に加える。ImageNet-21kやJFT-300Mでの事前学習の結果から、大規模な訓練は帰納バイアスに勝ると結論づけた。"
correctAnswer: 4
basis: "Dosovitskiy et al.「An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale」(arXiv:2010.11929、2020年) 要旨・3節・4節"
checked: "2026-12-12"
---

## 解説

適切なものは、学習可能な分類用トークンを加え、大規模な事前学習の結果から大規模な訓練が帰納バイアスに勝ると結論づけたとする記述である。

- **分類用トークンと結論の記述は適切である。** ViTは画像を固定サイズのパッチに分けて埋め込み、標準的なTransformerに入力する。分類には**学習可能な「classification token」**を系列に加える。ImageNet-21kやJFT-300Mでの事前学習では結果が変わり、「**大規模な訓練は帰納バイアスに勝る**」と結論づけている。
- **CNNを前提とする記述は適切でない。** 要旨は、CNNへの依存は**必要ない**とし、画像パッチの系列に**純粋なTransformer**を直接当てても画像分類でよい性能が出るとしている。
- **中規模データの記述は適切でない。** ImageNetのような中規模のデータで強い正則化をせずに訓練すると、同程度の規模のResNetより**数ポイント低い**控えめな精度になる。Transformerには、CNNがもつ**平行移動同変性や局所性**といった帰納バイアスが欠けているためと説明している。
- **転移と計算資源の記述は適切でない。** 大規模なデータで事前学習してImageNet、CIFAR-100、VTABなどに転移すると、最先端のCNNと比べて優れた結果を出しつつ、訓練に必要な計算資源は**大幅に少ない**と報告している。

根拠: Dosovitskiy et al.(arXiv:2010.11929、2020年) 要旨・本文
判定: 反映済み
