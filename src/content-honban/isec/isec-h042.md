---
examType: "isec"
questionNumber: 42
title: "CVEとCVE ID"
field: "脅威と脆弱性"
format: "適切でないもの"
questionText: "脆弱性の識別に用いられるCVE(Common Vulnerabilities and Exposures)に関する次の記述のうち、適切でないものを1つ選べ。"
choices:
  - "CVEは、個別製品中の脆弱性を対象として、一つ一つの脆弱性を識別するために付与される共通の識別子であり、CVE-西暦-連番の形式で表される。"
  - "CNA(CVE Numbering Authority)は、CVE IDを割り当て、CVEレコードを公開する権限を与えられた組織であり、CVEプログラムのCNA規則に従って業務を行う。"
  - "CVE IDの西暦部分は、必ずその脆弱性が最初に発見された年を表すため、CVE IDを見れば、脆弱性が発見されてからの経過年数を正確に知ることができる。"
  - "CVEは脆弱性を識別するための識別子であり、脆弱性の深刻度を評価するためには、これとは別に、FIRSTが管理母体となっているCVSSなどが用いられる。"
correctAnswer: 3
basis: "IPA「共通脆弱性識別子CVE概説」、CVE Program「CNA Operational Rules」v4.2.0(2026年8月25日発効) 1.1、4.2.19、IPA「共通脆弱性評価システムCVSS v3概説」"
checked: "2026-12-12"
---

## 解説

適切でないものは、CVE IDの西暦部分は必ずその脆弱性が最初に発見された年を表すとする記述である。

- **西暦部分を発見年とする記述は適切でない。** CVEプログラムのCNA規則(v4.2.0)は、CVE IDの年の部分を、脆弱性が**最初に公開(Publicly Disclosed)された暦年**、CVEレコードが最初に公開された暦年、又はCVE IDを予約した暦年に基づいて割り当てるべき(SHOULD)ものとしている(4.2.19)。発見年を表すものではなく、経過年数を正確に知ることもできない。
- **CVEの定義の記述は適切である。** IPAの概説は、CVEを個別製品中の脆弱性を対象とし、**一つ一つの脆弱性を識別するための共通の識別子**と説明し、その形式を**CVE-西暦-連番**としている。
- **CNAの記述は適切である。** CNA規則1.1(背景)は、CNAを**CVE IDを割り当て、CVEレコードを公開する権限を与えられた組織**と説明している。
- **CVSSとの関係の記述は適切である。** CVEは識別子であり、深刻度の評価には**CVSS**が用いられる。IPAの概説によれば、CVSSの管理母体として**FIRST**が選ばれている。

根拠: IPA「共通脆弱性識別子CVE概説」、CVE Program「CNA Operational Rules v4.2.0」、IPA「共通脆弱性評価システムCVSS v3概説」
判定: 反映済み
