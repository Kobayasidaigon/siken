---
examType: "dxo"
questionNumber: 99
title: "CVSS v4.0の評価の考え方"
field: "情報セキュリティ"
format: "適切でないもの"
questionText: "脆弱性対応の優先順位付けに用いるCVSS v4.0(FIRST)に関する次の記述のうち、適切でないものを1つ選べ。"
choices:
  - "補足評価基準(Supplemental)は、自動化の可否(Automatable)や復旧(Recovery)など脆弱性の付加的な特性を示し、その値に応じて最終的なCVSSスコアが加減される。"
  - "CVSS v4.0は、基本評価基準(Base)、脅威評価基準(Threat)、環境評価基準(Environmental)、補足評価基準(Supplemental)の4つの評価基準グループで構成される。"
  - "基本評価基準は脆弱性を抱えるシステムを保守する組織が提供し、脅威や環境の情報は利用者側が持つため、利用者は基本評価基準を脅威と環境の評価で補うべきとされる。"
  - "どの評価基準を用いて算出したかを示すため、基本のみはCVSS-B、基本と脅威はCVSS-BT、基本と環境はCVSS-BE、3つを用いた場合はCVSS-BTEと表記することとされている。"
correctAnswer: 1
basis: "FIRST, Common Vulnerability Scoring System v4.0: Specification Document"
checked: "2026-12-12"
---

## 解説

適切でないものは、補足評価基準の値に応じて最終的なCVSSスコアが加減される仕組みとする記述である。

- **補足評価基準の記述は適切でない。** CVSS v4.0の仕様書は、補足評価基準について、いずれの評価基準も**最終的に算出されるCVSSスコアに影響を与えない**としている。補足評価基準(Safety、Automatable、Provider Urgency、Recovery、Value Density、Vulnerability Response Effort)は、脆弱性の付加的な外部特性を記述・測定するものとされる。
- **4つのグループの記述は適切である。** 仕様書は、CVSSが**Base、Threat、Environmental、Supplemental**の4つの評価基準グループで構成されるとしている。脅威評価基準のExploit Maturityは、攻撃される可能性を、攻撃手法や攻撃コードの入手可能性、実際の悪用の状況に基づいて測るものとされる。
- **提供者と利用者の記述は適切である。** 仕様書は、基本評価基準(及び任意で補足評価基準)は脆弱性を抱えるシステムを**保守する組織**が提供し、脅威と環境の情報は**利用者**だけが持つとしたうえで、利用者は基本評価基準を脅威と環境の評価値で**補う**べきとしている。基本値は脆弱性の固有の特性に基づく深刻度を反映するにとどまる。
- **表記の記述は適切である。** スコアは用いた評価基準に応じて**CVSS-B、CVSS-BT、CVSS-BE、CVSS-BTE**と表記する。

なお、深刻度の評価区分は、0.0がNone、0.1〜3.9がLow、4.0〜6.9がMedium、7.0〜8.9がHigh、9.0〜10.0がCriticalである。

根拠: FIRST「Common Vulnerability Scoring System v4.0: Specification Document」
判定: 反映済み
