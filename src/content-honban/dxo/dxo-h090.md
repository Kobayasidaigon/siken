---
examType: "dxo"
questionNumber: 90
title: "NIST CSF 2.0の構成"
field: "情報セキュリティ"
format: "穴埋め"
questionText: "次の文章は、米国国立標準技術研究所(NIST)が2024年2月に公表したサイバーセキュリティフレームワーク(CSF)2.0の構成を説明したものである。空欄( a )から( d )までに入る語句の組合せとして、正しいものを1つ選べ。\n\nCSF 2.0のコアは、機能、カテゴリー、サブカテゴリーの階層で構成される。機能は、( a )、IDENTIFY(識別)、PROTECT(防御)、DETECT(検知)、RESPOND(対応)、RECOVER(復旧)の6つである。( a )は、組織のサイバーセキュリティリスク管理の戦略、期待及び方針が確立され、伝達され、監視されることを扱い、他の5つの機能の実施の仕方に影響するため、図の( b )に置かれている。リスク管理の厳格さを示すティアは、Partial、Risk Informed、Repeatable、( c )の4段階であり、組織プロファイルには( d )プロファイルと目標プロファイルがある。"
choices:
  - "a GOVERN(統治)　b 中心　c Optimized　d Baseline"
  - "a MANAGE(管理)　b 外周　c Adaptive　d Baseline"
  - "a MANAGE(管理)　b 外周　c Optimized　d Current"
  - "a GOVERN(統治)　b 中心　c Adaptive　d Current"
correctAnswer: 4
basis: "NIST Cybersecurity Framework (CSF) 2.0, NIST CSWP 29 (February 26, 2024)"
checked: "2026-12-12"
---

## 解説

正しい組合せは、a「GOVERN(統治)」、b「中心」、c「Adaptive」、d「Current」である。

- **a は「GOVERN(統治)」である。** CSF 2.0は、1.1の5機能に**GOVERN**を加えた6機能で構成される。GOVERNは、組織のサイバーセキュリティリスク管理の戦略、期待及び方針が確立され、伝達され、監視されることを扱う。「MANAGE」という機能はない。
- **b は「中心」である。** CSF 2.0は、GOVERNが他の5つの機能をどのように実施するかに影響するため、機能を示す図(ホイール)の**中心**に置いていると説明している。「外周」とする組合せは適切でない。
- **c は「Adaptive」である。** ティアは**Partial(Tier 1)、Risk Informed(Tier 2)、Repeatable(Tier 3)、Adaptive(Tier 4)**の4段階である。「Optimized」は成熟度モデルで見られる語であり、CSFのティアの名称ではない。
- **d は「Current」である。** 組織プロファイルは、現状を示す**Current Profile**と目指す姿を示す**Target Profile**の一方又は両方からなる。「Baseline」とする組合せは適切でない。

DX推進では、経営のガバナンスとセキュリティを結び付ける観点から、GOVERNが追加された点を押さえておく。

根拠: NIST, The NIST Cybersecurity Framework (CSF) 2.0, CSWP 29 (2024年2月26日)
判定: 反映済み
