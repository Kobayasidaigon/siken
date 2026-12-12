---
examType: "aia"
questionNumber: 5
title: "AlphaGo・AlphaGo Zero・DQN"
field: "AIの基礎知識・用語"
format: "個数"
questionText: "ゲームを題材としたAI研究に関する次のア〜エの記述のうち、Nature誌に掲載された各論文の要旨に照らして適切なものはいくつあるか。\n\nア AlphaGo(2016年)は、局面を評価するバリューネットワークと着手を選ぶポリシーネットワークを、モンテカルロ木探索と組み合わせて用いた。\nイ AlphaGoのネットワークは、人間の熟練者の棋譜による教師あり学習と自己対戦による強化学習で訓練され、欧州王者に5戦全勝した。\nウ AlphaGo Zero(2017年)は、人間の棋譜で事前学習したうえで自己対戦の強化学習を重ね、世界王者に勝った旧版のAlphaGoに100戦全勝した。\nエ DQN(2015年)は、画面の画素とゲームのスコアだけを入力とし、49種のAtari 2600のゲームで同じアルゴリズム、構成、ハイパーパラメータを用いた。"
choices:
  - "1つ"
  - "2つ"
  - "3つ"
  - "4つ"
correctAnswer: 3
basis: "Silver et al.「Mastering the game of Go with deep neural networks and tree search」(Nature 529、2016年)、Silver et al.「Mastering the game of Go without human knowledge」(Nature 550、2017年)、Mnih et al.「Human-level control through deep reinforcement learning」(Nature 518、2015年)"
checked: "2026-12-12"
---

## 解説

適切なものはア、イ、エの3つである。

- **ア 適切である。** AlphaGoの論文は、局面を評価する**バリューネットワーク**と着手を選ぶ**ポリシーネットワーク**を使い、これらとモンテカルロ・シミュレーションを組み合わせた探索アルゴリズムを示した。
- **イ 適切である。** ネットワークは**人間の熟練者の対局からの教師あり学習**と**自己対戦からの強化学習**の組合せで訓練され、他の囲碁プログラムに99.8%の勝率を挙げ、**欧州王者に5戦全勝**した。要旨は、19路盤の囲碁でコンピュータがプロ棋士に勝ったのは初めてとしている。
- **ウ 適切でない。** AlphaGo Zeroは、ゲームのルール以外に**人間のデータや指導、領域知識を使わず**、自己対戦の強化学習だけで学んだ。要旨はこれを「tabula rasa(白紙)」から始めると表現している。旧版のAlphaGoに100戦全勝した点は正しい。
- **エ 適切である。** DQNは**画素とゲームのスコアだけ**を入力とし、**49種**のAtari 2600のゲームで**同じアルゴリズム、ネットワーク構成、ハイパーパラメータ**を使って、プロのゲームテスターに匹敵する水準に達した。

根拠: Silver et al.(Nature 529、2016年)要旨、Silver et al.(Nature 550、2017年)要旨、Mnih et al.(Nature 518、2015年)要旨
判定: 反映済み
