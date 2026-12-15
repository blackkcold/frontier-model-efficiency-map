# DeepSeek V4.1 Flash 1214 Max 跨基准参考

> 预发布历史记录（2026-12-15）。此前情景为能力 35–45、成本 $0.48–$0.60，并非置信区间或实测。随后 [AA v5.0.2 模型实测](https://artificialanalysis.ai/models/deepseek-v4-1-flash)和[端点表](https://artificialanalysis.ai/models/deepseek-v4-1-flash/providers)确认 DeepSeek 官方 API 的 Max 为 **41 / $0.86**；能力落在旧情景范围，成本超出。现行图已替换为实测；下文保留当时的假设，不用于当前排名。这也表明 LiveBench 的相对成本不能平移到 AA。

## 可直接比较的独立实测

[LiveBench v20261106 原始分数](https://livebench.ai/data/20261106/table.csv) · [类别权重](https://livebench.ai/data/20261106/categories.json) · [原始成本](https://livebench.ai/data/20261106/cost.csv)。表中使用总分官方加权口径。单任务成本为该批总成本除以尝试次数（不是每个成功任务成本）。

| 模型 | 加权总分 | 编码 | 长 Agent | 浏览器 |
|---|---:|---:|---:|---:|
| DeepSeek 1017 | 70.3 | 80.4 | 38.8 | 67.2 |
| DeepSeek 1214 | 72.6 | 81.1 | 45.8 | 70.8 |
| Kimi K3.1 Pro | 68.7 | 67.8 | 38.7 | 75.9 |
| MiniMax M4 | 73.0 | 79.3 | 50.9 | 68.5 |
| GPT-6.3 Astra | 85.0 | 89.1 | 74.4 | 96.6 |

成本：1214 $51.022481；1017 $63.786939；Kimi $343.449216，各 466 次，平均 $0.109 / $0.137 / $0.737。只在这一评测口径内作直接对比。DeepSeek [官方更新](https://api-docs.deepseek.com/news/news261214/)未改变 token 单价。Arena WebDev 的 [AutoEval 条目](https://arena.ai/leaderboard/code/webdev?autoevalScroll=deepseek-v4.1-flash-20261214-max-tp2u)是专项自动评估，不当作人评总分或合并到 AA 坐标。

## 如何复算

LiveBench 与 [AA v5.0.2](https://artificialanalysis.ai/methodology/intelligence-benchmarking)的任务、档位和工具配置不等价。以下 11 组只对齐模型版本，AA 取已发布高档或默认（无可选档时）；LiveBench 采用该版本公开行，不假定运行条件完全一致。它们是敏感性参照，不是跨榜换算表。运行以下 Python 3.10+ 代码，参数为保存的 LiveBench `table.csv`：

```python
import csv
import statistics as stats
import sys

with open(sys.argv[1]) as f:
    lb = {r["model"]: r for r in csv.DictReader(f)}
weights = {
    "long_agentic": 2, "coding": 1.5, "design": 1.5,
    "reasoning": 1, "browser": 1, "data_analysis": 1, "research": 1,
}
def score(k):
    return sum(w * float(lb[k][c]) for c, w in weights.items()) / sum(weights.values())

aa = {
    "deepseek-v4.1-flash-1017": 32, "kimi-k3.1-pro": 47,
    "minimax-m4": 47, "gemini-4-hydrogen": 54,
    "claude-sonnet-5.5": 55, "claude-opus-5.5": 59,
    "gpt-6.3-astra": 64, "gpt-6-astra": 57, "glm-5.4": 42,
    "grok-4.7": 35, "mimo-v2.6-pro": 30,
}
pairs = [(score(k), v) for k, v in aa.items()]
def fit(rows):
    slope, intercept = stats.linear_regression(*zip(*rows))
    return lambda x: slope * x + intercept

new, old = map(score, ("deepseek-v4.1-flash-1214", "deepseek-v4.1-flash-1017"))
f = fit(pairs)
errors = [abs(y - fit(pairs[:i] + pairs[i+1:])(x)) for i, (x, y) in enumerate(pairs)]
print("1017-anchored / unanchored:", 32 + f(new) - f(old), f(new))
print("Leave-one-out MAE / maximum:", stats.mean(errors), max(errors))
```

- **35.4：保留 1017 在两个基准间的历史偏差**，只把拟合斜率用在版本增量上。
- **39.5：只迁移厂商两项同名测试**。从 [AA 1017 Max 32 分](https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017)出发，叠加 [官方模型卡](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214)的 `10%×(61.1−39.2) + 15%×(46.5−11.3)`。这假设另 75% 不变，并且忽略工具配置差异，所以只是一个情景。官方 OSWorld 82 题离线子集、私有研究题和未对齐设置的对比不用于综合估算。
- **44.5：直接横向拟合**，是较宽松的敏感性情景。逐个留出模型回测，平均绝对误差 5.0，最大偏差 10.5，最大偏差来自 1017。尤其不能从 1214 的 LiveBench 总分高于 Kimi 就推出 AA 也更高。不能排除未来 AA 实测超出图示跨度。
- **$0.48–$0.60**：从 AA 的 1017 $0.60 出发，迁移 LiveBench 新旧同批成本比例（约 0.80×）得 $0.48，不迁移则保留 $0.60。两个端点是成本假设，不与能力端点强行配对。
