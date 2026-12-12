---
examType: "aia"
questionNumber: 16
title: "VGG・GoogLeNet・ResNetの特徴"
field: "AIの技術"
format: "適切なもの"
questionText: "画像認識の代表的なCNNの構成に関する次の記述のうち、各論文の要旨に照らして適切なものを1つ選べ。"
choices:
  - "ResNet(ヘら、2015年)は、層に入力を基準とした残差の関数を学習させる枠組みで最大152層のネットワークを訓練し、ILSVRC 2015の分類部門で1位になった。"
  - "VGG(シモニャンら、2014年)は、7×7の大きな畳み込みフィルタだけを使って深さを16〜19層に増やし、ILSVRC 2014の位置特定部門で1位、分類部門で2位になった。"
  - "GoogLeNet(セゲディら、2014年)はInceptionと呼ぶ構成で、計算量の予算を大きく増やすことと引き換えに、ネットワークの深さと幅を広げて22層とした。"
  - "ResNetの論文は、CIFAR-10で100層と1000層の構成も分析したが、深い表現をCOCOの物体検出に応用した結果は示していない。"
correctAnswer: 1
basis: "He et al.「Deep Residual Learning for Image Recognition」(arXiv:1512.03385、2015年)、Simonyan & Zisserman「Very Deep Convolutional Networks for Large-Scale Image Recognition」(arXiv:1409.1556、2014年)、Szegedy et al.「Going Deeper with Convolutions」(arXiv:1409.4842、2014年)"
checked: "2026-12-12"
---

## 解説

適切なものは、ResNetが残差の関数を学習させる枠組みで最大152層のネットワークを訓練し、ILSVRC 2015の分類部門で1位になったとする記述である。

- **ResNetの枠組みの記述は適切である。** ヘらは、層に入力を参照しない写像ではなく、**入力を基準とした残差の関数**を学習させる残差学習の枠組みを示した。ImageNetで**最大152層**のネットワークを評価し、アンサンブルでテストセットの誤り率3.57%を達成して**ILSVRC 2015の分類部門で1位**になった。
- **VGGの記述は適切でない。** VGGの特徴は**3×3の非常に小さな畳み込みフィルタ**を使って深さを16〜19の重み層に増やした点である。ILSVRC 2014で位置特定部門1位、分類部門2位という結果は正しい。
- **GoogLeNetの記述は適切でない。** Inceptionの構成は、**計算量の予算を一定に保ったまま**ネットワークの深さと幅を広げたものである。提出したGoogLeNetは22層である。
- **ResNetの応用の記述は適切でない。** 要旨は、CIFAR-10での100層・1000層の分析に加え、深い表現によってCOCOの物体検出で**28%の相対的な改善**を得たと述べている。

根拠: He et al.(arXiv:1512.03385)、Simonyan & Zisserman(arXiv:1409.1556)、Szegedy et al.(arXiv:1409.4842) 各要旨
判定: 反映済み
