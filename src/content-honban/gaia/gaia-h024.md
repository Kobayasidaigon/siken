---
examType: "gaia"
questionNumber: 24
title: "推論を促すプロンプト技法の原典"
field: "プロンプトエンジニアリング"
format: "適切でないもの"
questionText: "推論を促すプロンプト技法に関する次の記述のうち、各技法を提案した論文又はモデル開発元の公式ドキュメントの説明として、適切でないものを1つ選べ。"
choices:
  - "Wei らの Chain-of-Thought プロンプティング(2022年)は、中間的な推論の段階を示した例を数個プロンプトに含める手法で、この推論能力は十分に大きな言語モデルで自然に現れると報告された。"
  - "Kojima らの Zero-shot-CoT(2022年)は、人手で作った例示を用いず、各回答の前に「Let's think step by step」という一文を加えるだけで推論課題の成績が高まることを示した。"
  - "Wang らの自己一貫性(Self-Consistency)は、貪欲デコーディングで得た一つの推論経路を何度も検算させ、その経路の答えの確からしさを高めて、思考の連鎖の精度を改善する手法である。"
  - "Anthropic の手引きは、拡張思考を使わない場合でも、答える前に問題を考え抜くよう求めることで段階的な推論を促せるとし、最終的な答えを <answer> タグに入れさせると取り出しやすいとしている。"
correctAnswer: 3
basis: "Wei et al.(2022) arXiv:2201.11903、Kojima et al.(2022) arXiv:2205.11916、Wang et al.(2022) arXiv:2203.11171、Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)"
checked: "2026-12-12"
---

## 解説

適切でないものは、自己一貫性を、貪欲デコーディングで得た一つの推論経路を何度も検算させる手法とする記述である。

- **自己一貫性の記述は適切でない。** Wang らの論文は、思考の連鎖のプロンプトで使われてきた**貪欲デコーディングを置き換え**、まず**多様な推論経路を複数サンプリング**し、それらを周辺化して**最も一貫した答え**を選ぶ手法を提案している。一つの経路を検算し続ける手法ではない。難しい問題には正解に至る異なる考え方が複数あるという直観に基づいている。
- **Chain-of-Thought の記述は適切である。** Wei らは、一連の中間的な推論の段階を「思考の連鎖」とし、その実演を数個の例示としてプロンプトに含める方法を示した。こうした推論能力は十分に大きな言語モデルで自然に現れると述べている。
- **Zero-shot-CoT の記述は適切である。** Kojima らは、人手で作った few-shot の例を用いず、各回答の前に「Let's think step by step」を加えるだけで、算術・記号・論理の推論課題で通常のゼロショットを大きく上回ることを示した。
- **Anthropic の手引きの記述は適切である。** 思考機能がオフのときでも、答える前に考え抜くよう求めることで段階的な推論を促せ、最終的な答えを <answer> タグに入れさせると抽出しやすいとしている。

根拠: Wang et al.「Self-Consistency Improves Chain of Thought Reasoning in Language Models」(arXiv:2203.11171)、Wei et al. arXiv:2201.11903、Kojima et al. arXiv:2205.11916、Anthropic「Prompting best practices」(Claude Platform Docs、2026年12月閲覧)「Thinking and reasoning」
判定: 反映済み
