<p align="center">
  <img src="assets/logo.svg" alt="Frontier Model Efficiency Map logo" width="128" />
</p>

<h1 align="center">Frontier Model Efficiency Map</h1>

<p align="center">
  把 <strong>模型能力 × Reasoning 档位 × 单任务消耗 × 订阅 Plan</strong> 放到同一张交互地图里。
</p>

<p align="center">
  <a href="https://blackkcold.github.io/frontier-model-efficiency-map/"><strong>Open Live Map ↗</strong></a>
  ·
  <a href="#怎么读这张图">How to read</a>
  ·
  <a href="#方法论">Methodology</a>
  ·
  <a href="LICENSE">MITNC-1.0</a>
</p>

<p align="center">
  Data snapshot: <strong>2027-01-01</strong> · 10 providers · AA v5.1.1 · No tracking
</p>

---

## What this map answers / 适用场景

- Compare LLM capability, reasoning effort and measured cost per benchmark task under the same Artificial Analysis methodology; filter by provider and inspect individual observations.
- Select models against a capability threshold instead of comparing raw token list prices alone.
- Compare subscription plan scenarios separately from measured task costs. Estimates, historical observations and missing values are explicitly identified; a task benchmark is not a user's actual API bill.

这是独立的模型决策地图，而不是模型厂商或 Artificial Analysis 的官方产品。当前数据日期见页面和上方快照，结论仅限已纳入的可比数据；不保证实时模型权限、真实账单或实际任务效果。

## 先看体验

<p align="center">
  <a href="https://blackkcold.github.io/frontier-model-efficiency-map/">
    <img src="assets/readme-overview.svg" alt="Frontier Model Efficiency Map interface preview" width="100%" />
  </a>
</p>

这不是一个“模型排行榜”，而是一张**决策地图**：

- 顶部三张卡片直接给出当前的 **前沿性价比 / 绝对能力 / 开放权重性价比**。
- 主图把能力放在纵轴、任务消耗放在横轴，**越靠左上越优**。
- 主图下方的「筛选 · 按厂商」将原先按模型逐项排列的图例合并为 **10 家厂商**：默认全部；首次点击单选、继续点击可多选、再次点击选中项可取消，点击「显示全部」可复位。图表、模型表格及选中详情同步筛选；Reasoning、Log 横轴、估算点、历史模型仍支持独立控制。
- 排名表、Plan 推荐与方法论继续向下展开，不需要在多个 benchmark 页面之间来回切换。

> 当前前沿性价比推荐：**GPT-6.2 Sol · Medium**。
>
> 当前绝对能力最高点：**Claude Opus 5.6 · Max**。

## 交互细节

<p align="center">
  <img src="assets/readme-interaction.svg" alt="Model detail and compact tooltip preview" width="100%" />
</p>

图表交互刻意做得更克制：

- **外观设置**：右上角可选择「浅色 / 深色 / 跟随系统」；本地保存偏好，系统模式会响应系统配色变化；图表、卡片与数据表同步调整。
- **精确密集点选择环**：鼠标进入实际散点中心 12px 内才展开（原 25px）；邻近模型聚合范围缩至 34px（原 53px）。标签按照原始散点方位进行有序排布，每条连接线从真实散点延伸至对应按钮，两端使用同编号明确对应关系；边缘或空间不足时退化为可点击列表，不会随机错配。移动端点按散点展开列表。
- **厂商筛选图例**：原 Chart.js 按每个模型族展开的长串图例改为图表下方十家厂商按钮，显式标注「筛选」与已选厂商数量，支持单选/多选/一键恢复全部；键盘可操作并通过 aria-pressed 表示选中状态，避免与其他 Reasoning 选项混淆。
- **点击才显示详情**：只有点击散点、展开的模型按钮或排名表的可访问行才更新模型详情；单纯悬停不会覆盖当前选择。支持 Escape 关闭、键盘选择和减少动画偏好。
- **完整详情固定显示**在筛选器与图表之间，包括 AA Intelligence、归一化能力、AA 单任务成本、修正后倍率、实测 / 估算状态。
- 点击后信息保持，手机端也不依赖 hover；如果筛选条件把当前模型隐藏，详情会自动清空。浏览器窗口尺寸/筛选状态变化会清理展开环。

## 当前覆盖

| Provider | 当前模型族 |
| --- | --- |
| OpenAI | GPT-6 Luna · GPT-6.1 Terra · GPT-6.3 Astra（五档固定推理 + Persistent，v5.1.1 六档全测）· GPT-6.2 Sol · GPT-6.2 Astra / GPT-6.1 Sol / GPT-6 Astra / GPT-6 Sol（AA 标为 deprecated，默认隐藏） |
| Anthropic | Claude Haiku 5.5 · **Claude Opus 5.6** · **Claude Sonnet 5.6** · Claude Fable 5.2（v5.1.1 五档全测）· Claude Opus 5.5 / Sonnet 5.5（AA 标为 deprecated，默认隐藏）· Fable 5.1（已 deprecated，默认隐藏） |
| Google | **Gemini Helium**（12-18 新发布，接替 Hydrogen；Minimal / Low / Medium / High / XHigh，AA v5.1.1 五档全测）· Gemini 4 Carbon（High / Medium / Low）· Gemini 4 Hydrogen（XHigh / High / Medium / Low，仍可调用）· Gemini 4 Neon（XHigh / High / Medium / Low）· Gemini 4 Argon（**12-15 已 shutdown**，API 自动路由 Carbon，转 deprecated 默认隐藏）· Gemini 3.8 Flash（AA 标为 deprecated，默认隐藏） |
| DeepSeek | 1214 在 DeepSeek 官方端点的 AA v5.1.1 实测为 **Non-reasoning 25 / $0.72 · Low 35 / $0.77 · High 37 / $1.14 · Max 40 / $1.17**（四档）。1017 三档和 0910 仅在历史开关开启时显示 |
| Z.ai | GLM-5.4（AA v5.1.1 Low 27 / $8.42 · Max 37 / $9.25，任务成本 12-30 被 AA 重测；High 待测；权重 12-23 已开放，AA 标为 open weights）· GLM-5.3 Flash（26 / $1.26，AA 变体标签改为 Max）；GLM-5.3（AA 标为 deprecated，默认隐藏） |
| Kimi | **Kimi K3.2 Flash**（12-22 发布；AA v5.1.1 五档全测：Low **28 / $0.24** · Medium **33 / $0.40** · High **39 / $0.55** · XHigh **41 / $0.67** · Max **44 / $1.13**，任务成本 12-31 按 Kimi 官方端点 $0.30/$1.20、缓存 $0.006 重测；AA 仍标 proprietary；官方 API 平台 12-29 已上线 kimi-k3.2-flash，5 档 low–max，权重仍未开放）· Kimi K3.1 Pro（AA v5.1.1：43 / $4.55，仍为最高开放权重；变体标签改为 Max，High 待测。权重 11-04 已在 Hugging Face 开放；AA 于 11-08 前改标为开放权重；Kimi K3 在 v5 为 N/A，已移除） |
| Xiaomi | MiMo V2.6 Pro（AA v5.1.1：27 / $0.32）· MiMo V2.6 Flash（v5.1.1 暂无实测，待测）；Pro UltraSpeed（独立服务档，非 AA 实测点） |
| xAI | **Grok 5**（2026-12-31 以 beta 发布，申请制；AA v5.1.1 四档全测：Low **48 / $0.47** · Medium **57 / $1.76** · High **60 / $2.98** · Max **60 / $6.97**；官方 list $2/$6/缓存 $0.20，beta 期 API 5 折，effort low/medium(默认)/high/max）· Grok 4.7（AA 12-31 标为 deprecated，继任者 Grok 5；末次实测 Low 28 / $4.28 · High 34 / $11.60 · XHigh 34 / $14.48，默认隐藏）· Grok 4.6（AA 标为 deprecated，仅 XHigh 31 / $4.68 为 v5.0.2 末次实测，默认隐藏） |
| inclusionAI | **Ling 3.3 Flash**（12-25 发布，MIT 开放权重；AA v5.1.1：41 / $4.58，已成对入主图）· Ling 3.2 Flash（AA 已标 deprecated，默认隐藏；30 / $6.25，MIT 开放权重） |
| MiniMax | MiniMax-M4（AA v5.1.1：Low 38 / $1.19 · Max 43 / $1.80；Medium / High / XHigh 待测；按托管闭源口径标注） |
| 聚合订阅 | OpenCode Go / Go Plus · CommandCode GOAT · Ollama Pro / Max（附单模型用满额度的情景折算；Go 系列额度共享） |

### 当前快照的三个锚点

| 目标 | 推荐 | AA Index | AA task cost | 备注 |
| --- | --- | ---: | ---: | --- |
| 前沿性价比 | **GPT-6.2 Sol · Medium** | 48 | $0.47 | 门槛 ≥48 下最低实测任务成本（原始 47.9，AA 页面取整 48，正好落在门槛上）；Grok 5 Low 取整后同为 48 / $0.47（原始 47.7 / $0.4717，与 Sol 差 0.4%），但为 beta 邀请制、AA 标 no publicly available API，推荐位仍留 Sol Medium；若按未取整值，最低为 Sol High 51 / $0.65 |
| 绝对能力 | **Claude Opus 5.6 · Max** | 65 | $11.54 | 公开可用最高；次高为同族 Opus 5.6 XHigh（62 / $3.48）与 Fable 5.2 Max（62 / $32.67）；61 分有 GPT-6.3 Astra Max（61 / $9.33）、Astra Persistent（61 / $32.18）与 Opus 5.6 High（61 / $2.20）。Sonnet 5.6 顶档 59 / $7.96 |
| 开放权重性价比 | **MiMo V2.6 Pro** | 27 | $0.32 | 最便宜的开放权重实测点；能力更高的开放权重选项是 Kimi K3.1 Pro（43 / $4.55，最高开放权重）、Ling 3.3 Flash（41 / $4.58）、DeepSeek 1214 Max（40 / $1.17）与 12-23 开放权重的 GLM-5.4 Max（37 / $9.25） |

## 怎么读这张图

### 1. 纵轴：能力

默认使用 **Artificial Analysis Intelligence Index v5.1.1**（2026-12-23 换版），并把当前图内最高点线性归一为 100：

```text
normalized capability = AA Intelligence Index / 当前图内最高点 × 100
```

当前图内最高点为 Claude Opus 5.6 Max 65；代码用 `Math.max` 动态计算，不写死除数。这样不同 Provider 不需要混用各自的厂商 benchmark。

### 2. 横轴：单任务消耗

默认使用 Artificial Analysis 的 **Cost per Intelligence Index Task**，再以 GPT-6 Luna Max（v5.1.1：$0.27/task）作为 1× 基准：

```text
consumption ratio = corrected task cost / corrected GPT-6 Luna Max task cost
```

跨厂商的 ChatGPT allowance、Claude session cap、Kimi credits 等内部额度并不等价，所以主图不直接把订阅额度强行换算到同一条轴上。

Google Gemini 4 系列（Argon / Carbon）的 task cost 使用 AA 的**标准价 $4/$20** 口径。Google 的引导价 $2/$10 已于 **2026-11-30 结束，12-01 起正式按 $4/$20 计费**，因此从本轮起图上数值与实际支出**一致**，此前「11-30 前实际支出约为图上的一半」的说明不再适用。Carbon 与 Argon 同为该口径，避免同厂两点落在不同价格基准上。Gemini 4 Hydrogen 的 $1.50/$7.50 是**全 1M 窗口统一的标准价、没有到期日**，12-01 不上调（11-29 及更早的页面曾误标为引导价）。

### 3. 长 Agent 修正

AA 的 task cost 已包含 reasoning token；页面额外提供一个**可关闭的长任务修正层**，用于近似持续 Agent loop 的订阅额度体感：

| Effort | 修正 |
| --- | ---: |
| Low | 1.00× |
| Medium | 1.00× |
| High | 1.05× |
| XHigh | 1.10× |
| Max | 1.18× |

它不是厂商官方计费倍率。

## 数据可信度

页面把三类信息明确区分：

**官方信息**  
用于确认模型是否存在、Reasoning / Effort 档位、订阅 Plan、价格、额度和产品政策。

**统一第三方实测**  
Artificial Analysis 用于跨厂商能力与单任务成本的统一比较。

**显式估算**  
只有在“官方确认该档位存在、但当前 AA 没有对应统一测量”时才补点；UI 使用叉形空心点，并允许一键隐藏。

当前默认显示 AA v5.1.1 实测。1214 的 **Non-reasoning 25 / $0.72 · Low 35 / $0.77 · High 37 / $1.14 · Max 40 / $1.17** 取自 [AA 模型页](https://artificialanalysis.ai/models/deepseek-v4-1-flash)和 [DeepSeek 端点表](https://artificialanalysis.ai/models/deepseek-v4-1-flash/providers)。[此前估算及复盘](docs/deepseek-1214-calibration.md)只作历史留存。

订阅侧的额度单位是不可比较的另一层：OpenAI 自 **2026-12-14** 起把 Plus / Pro / Business 的 ChatGPT 与 Codex 用量合并为一份**按 token 计量**的额度（Instant 文本聊天不限量、不计入；Plus 与 Business Standard 受 5 小时 + 每周双窗口，Pro 与 Business Premium 只有每周窗口；官方未公布各档 token 数额），Claude 为 5 小时 + 每周双限，Kimi / GLM / MiMo 为共享额度或 credits。这些都不与 AA 的美元单任务成本换算，主图只画 API 计价的任务成本。

AA 现把 GPT-6.2 Astra、GPT-6.1 Sol、GPT-6 Astra、Gemini 3.8 Flash、GLM-5.3、Fable 5.1、Grok 4.6 与 **Grok 4.7（12-31，继任者 Grok 5）** 标为 deprecated，本页同步改为 `deprecated`、默认隐藏；Google 在 **12-15 完成 shutdown 的 Gemini 4 Argon** 同样转入 `deprecated`（API 已自动路由 Carbon）。这些弃用行在 v5.1 / v5.1.1 没有重测，保留 v5.0.2 末次实测作隐藏历史层。GPT-6 Sol（6 点）与 DeepSeek 0910（4 点）、1017（3 点）保留为旧版历史数据，同样默认隐藏。打开「显示历史/弃用点」才显示，注记版本，不能与 v5.1.1 同图比较，也不参与 Pareto。v5.1.1 未给出配对实测的 6 个现行档位（GLM-5.4 High、Kimi K3.1 Pro High、MiMo V2.6 Flash、MiniMax-M4 Medium/High/XHigh）不沿用旧值，移入「官方已发布 · AA 待测」表；Ling 3.3 Flash 已于 12-30 拿到配对成本（41 / $4.58）并移入主图，Ling 3.2 Flash 被 AA 标为 deprecated 转隐藏层；Astra Persistent 已拿到实测并移入主图。

## 方法论

“前沿性价比”不是简单做 **能力 ÷ 价格**。极便宜但能力明显偏低的模型会在这种公式里被数学性放大，因此本项目采用：

1. 先设能力门槛：当前为 **AA Index ≥ 48**；v5 时代继续沿用固定门槛，不为了保住旧推荐而临时下调；
2. 再在满足门槛的实测点中寻找最低任务成本；
3. 估算点不参与“最高能力”结论；
4. Plan 推荐与 API task cost 分开处理。

v5.1.1 下满足 ≥48 的最低实测成本点是 **GPT-6.2 Sol Medium 48 / $0.47**（原始 47.9，AA 页面取整 48，正好落在固定门槛上；若按未取整值，最低点会变成同族 High 51 / $0.65，留待规则确认）。**Grok 5 Low 取整后同为 48 / $0.47**（原始 47.7 / $0.4717，比 Sol Medium 的 $0.4736 低 0.4%），但它是 beta 邀请制、AA 页面标 no publicly available API，且图上按 list price 计（beta 期实际支出约为一半），因此前沿性价比推荐位仍留 Sol Medium，待 Grok 5 正式可用后再按固定规则重新取点。绝对能力现为公开可用的 **Opus 5.6 Max 65 / $11.54**。

这让推荐更接近“这个模型能不能完成目标任务，以及完成它要消耗多少资源”。

## 2027-01-01 Grok 5 以 beta 发布入图（48–60）· Grok 4.7 转 deprecated

AA Intelligence Index 仍为 **v5.1.1**（方法页标题与 changelog 均无换版条目）。`current` 点 79 → **80**，待测表仍 **6** 个，三锚点与推荐全部不变，Plan 表零改动。

- **官方（SpaceX Super Intelligence，2026-12-31，全球）**：发布 **Grok 5**（1.8T 参数 looped 架构），**beta 申请制**——Ultra 订户与封闭测试参与者即时可用，其余人提交申请，企业客户走客户团队；API 模型名 `grok-5-beta`，**API 访问仅限受邀企业团队**（无权限的团队看不到该模型）。effort 支持 **low / medium（默认）/ high / max** 四档，上下文 576K（AA 记 500K），默认输出上限 128K。单价 list **$2/M 输入、$6/M 输出、$0.20/M 缓存输入**；**beta 期 5 折**（$1/$3/$0.10）；prompt ≥256K 时整请求按 $4/$12（缓存 $0.40）；beta 结束后 1M 长上下文档按标准价 3×。官方模型卡稍后发布。Grok 5 可用于 Grok Build（原 Cursor）。
- **AA 实测（v5.1.1，四档全测）**：Low **48 / $0.47**（原始 47.7 / $0.4717）、Medium **57 / $1.76**、High **60 / $2.98**、Max **60 / $6.97**（原始 59.6 / $6.9655）。High 与 Max 取整后同为 60 分，High 任务成本低 57%。AA 按 **list price $2/$6** 计算任务成本（模型页标 no publicly available API），因此 beta 期间实际支出约为图上的一半，促销结束后与图上一致。
- **Grok 4.7 转 deprecated**：AA 12-31 在模型页写明「This model is deprecated… SpaceX has launched a newer release, Grok 5」，重测频率 6h → 18h。三档（Low 28 / $4.28、High 34 / $11.60、XHigh 34 / $14.48，12-31 同版重测）改为 `deprecated` 并默认隐藏；官方 docs 仍以 grok-4.7 为默认 API 模型，$2/$6（≥200K $4/$12）未变。
- **推荐变化：无。** 绝对能力仍 **Claude Opus 5.6 · Max 65 / $11.54**（Grok 5 顶档 60）；前沿性价比仍 **GPT-6.2 Sol · Medium 48 / $0.47**——Grok 5 Low 取整后与它并列（原始成本低 0.4%），但为 beta 邀请制、AA 标非公开 API，故不接位，待正式可用后再按固定规则重新取点；开放权重性价比仍 **MiMo V2.6 Pro 27 / $0.32**。Plan 表零改动：X Subscription 五档 $0/$8/$30/$100/$200、1×/4×/15×/50× 共用周额度、旧 SuperGrok 保留、API 单独计费均未变；Grok 5 beta 对 Ultra 订户开放属 beta 权益，不改套餐价格与额度。
- **同日核验的无变化项**：AA 未换版，6 个待测档位仍为空（GLM-5.4 High、Kimi K3.1 Pro High、MiMo V2.6 Flash、MiniMax-M4 Medium/High/XHigh）；OpenAI 发布说明最新仍是 12-23 的音效生成（非 LLM、API 未开放），API 价目 `gpt-6.3-astra` $8/$40、`gpt-6.2-sol` $2/$10、`gpt-6.1-terra` $1/$5、`gpt-6-luna` $0.10/$0.50 未变；Anthropic 最新仍是 12-21 Opus 5.6 / Sonnet 5.6（$4/$20、$2/$10）；Google release notes 最新 12-22 Agent templates，价目 $4/$20、$3/$15、$1.50/$7.50 未变；DeepSeek changelog 最新 12-25（Search API 支持图像搜索），1214 峰谷价未变；Z.ai GLM-5.4 $1.4/$0.26/$4.4 与 Coding Plan 三档未变；Kimi K3.2 Flash $0.30/$1.20、K3.1 Pro $2/$10 未变；Xiaomi MiMo V2.6 与 Token Plan 四档未变；本页 10 厂范围内除 Grok 5 / Grok 4.7 外无其它新模型或弃用。
- **来源**：[SpaceXSI — Introducing Grok 5（2026-12-31）](https://spacexsi.com/news/grok-5) · [SpaceXSI Docs — Grok 5 Beta](https://docs.grok.com/developers/grok-5-beta) · [AA — Grok 5（v5.1.1）](https://artificialanalysis.ai/models/grok-5) · [AA — Grok 4.7（deprecated）](https://artificialanalysis.ai/models/grok-4-7) · [AA — Changelog（12-31）](https://artificialanalysis.ai/changelog) · [AA — 方法 v5.1.1](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [xAI — Models & Pricing](https://docs.grok.com/developers/models) · [X Subscription — Pricing](https://docs.grok.com/x-subscription/pricing) · [OpenAI — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [DeepSeek — Change Log](https://api-docs.deepseek.com/updates/) · [Z.ai — Pricing](https://docs.z.ai/guides/overview/pricing) · [MiMo — Model Release](https://mimo.mi.com/docs/en-US/updates/model)

## 2026-12-31 AA 同版重测 10 个档位任务成本（Kimi K3.2 Flash / Grok 4.7 / GPT-6.3 Astra）

AA Intelligence Index 仍为 **v5.1.1**（方法页与 changelog 无换版条目；changelog 最新仍是 12-30 的 Xing4.1-flash，China Telecom，不在本页 10 厂范围）。本轮只更新同版内被 AA 重测的任务成本，**指数未变**；`current` 点仍 **79 个**、待测表仍 **6 个**，三锚点与推荐全部不变。

- **AA 重测任务成本（指数未变）**：Kimi K3.2 Flash 五档 Low 28 / **$0.35 → $0.24**、Medium 33 / **$0.59 → $0.40**、High 39 / **$0.80 → $0.55**、XHigh 41 / **$0.96 → $0.67**、Max 44 / **$1.64 → $1.13**——AA 模型页现把 Kimi 自有机端点列为 provider（缓存折扣 98%，与官方 $0.30/$1.20、$0.006 缓存一致；每任务 46.8M 输入 + 297k 输出 tokens）；Grok 4.7 Low 28 / **$4.38 → $4.28**、High 34 / **$13.13 → $11.60**、XHigh 34 / **$16.07 → $14.48**（每任务 13.3M 输入 + 126k 输出 tokens）；GPT-6.3 Astra Max 61 / **$8.71 → $9.33**、Persistent 61 / **$30.53 → $32.18**，同族 High / XHigh 微调为 $2.40 / $3.39。官方 token 单价均未变（Kimi $0.30/$1.20、Grok 4.7 $2/$6、Astra $8/$40），不是厂商调价也不是换版；AA releases 汇总页缓存略滞后（Grok 4.7 仍写 $4.38–$16.07），以模型页实测值为准。
- **推荐变化：无。** 绝对能力仍 **Claude Opus 5.6 · Max 65 / $11.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 48 / $0.47**（Kimi K3.2 Flash Max 44 仍低于固定 48 门槛）；开放权重性价比仍 **MiMo V2.6 Pro 27 / $0.32**（Kimi 仍为 proprietary）。Plan 表零改动。
- **同日核验的无变化项**：AA 未换版，6 个待测档位仍为空（GLM-5.4 High、Kimi K3.1 Pro High、MiMo V2.6 Flash、MiniMax-M4 Medium/High/XHigh），本页 10 厂无新模型或弃用；OpenAI 发布说明最新仍是 12-22/12-23 的功能更新（Financial Services、dot 会议记录、音效生成），API 价目 `gpt-6.3-astra` $8/$40、`gpt-6.2-sol` $2/$10、`gpt-6.1-terra` $1/$5、`gpt-6-luna` $0.10/$0.50 未变；Anthropic 最新仍是 12-21 Opus 5.6 / Sonnet 5.6（$4/$20、$2/$10，各五档），12-22~12-31 无新模型或套餐公告；Google release notes 最新仍是 12-22 Agent templates（产品功能），文本价目 $4/$20、$3/$15、$1.50/$7.50 未变；DeepSeek 价目（deepseek-flash 1214 峰谷价）未变；Z.ai GLM-5.4 $1.4/$0.26/$4.4 与 Coding Plan 三档未变；Kimi 价目 K3.2 Flash $0.30/$1.20、K3.1 Pro $2/$10 未变（K2 系列按计划 12 月底退役，不在本图表内）；Xiaomi MiMo V2.6 与 Token Plan 四档未变；xAI 模型文档仍只有 Grok 4.7（$2/$6，≥200K $4/$12），X Subscription 五档 $0/$8/$30/$100/$200（1×/4×/15×/50× 共用周额度）、旧 SuperGrok 保留、Grok Build/Bot 计入同一周池、API 单独计费均未变。
- **来源**：[AA — Changelog](https://artificialanalysis.ai/changelog) · [AA — Kimi K3.2 Flash](https://artificialanalysis.ai/models/kimi-k3-2-flash) · [AA — Grok 4.7](https://artificialanalysis.ai/models/grok-4-7) · [AA — GPT-6.3 Astra](https://artificialanalysis.ai/models/gpt-6-3-astra) · [AA — Releases](https://artificialanalysis.ai/models/releases) · [AA — 方法 v5.1.1](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [Kimi API — 定价](https://platform.kimi.ai/docs/pricing/chat) · [OpenAI — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [DeepSeek — Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [MiMo — Token Plan](https://mimo.mi.com/docs/zh-CN/tokenplan) · [xAI — Models](https://docs.grok.com/developers/models)

## 2026-12-30 AA 补测 Ling 3.3 Flash（41 / $4.58）· 同版重测 7 个既有档位任务成本

AA Intelligence Index 仍为 **v5.1.1**（方法页与 changelog 无换版条目）。`current` 点维持 **79 个**（Ling 3.3 入图、Ling 3.2 转 deprecated），待测表 7 → 6，三锚点全部不变。

- **新入图点**：**Ling 3.3 Flash** 首次拿到成对测量 **Intelligence 41 / Cost per Task $4.58**（12-30 抓自 AA 模型页内嵌 `initialModels`；`deprecated:false`，1 个 effort level、1 个 provider：InclusionAI）。官方 2026-12-25 发布、MIT 权重、560B 总参 / 25B 激活、1M 上下文、原生文本/图像/视频输入；官方单价 $0.35/M 输入、$1.40/M 输出（缓存折扣 90%），AA 记每任务 47M 输入 + 195k 输出 tokens。指数为开放权重第二（仅次于 Kimi K3.1 Pro Max 43 / $4.55），但任务成本约为 MiMo V2.6 Pro 的 14 倍，**不改变开放权重性价比推荐**。
- **状态变更**：AA 把 **Ling 3.2 Flash** 标为 deprecated（`deprecatedTo: ling-3-3-flash`，重测由 6 小时降为 18 小时）；按既有约定转为 `deprecated`、默认隐藏，保留最后一次同版实测 **30 / $6.25**（指数 30 不变，任务成本由 $4.06 被重测上来）。
- **AA 重测 7 个既有档位任务成本（指数均未变）**：GLM-5.4 Low 27 / **$3.43 → $8.42**、Max 37 / **$6.57 → $9.25**；GLM-5.3 Flash Max 26 / **$0.81 → $1.26**；Gemini 4 Neon Medium 51 / **$2.18 → $3.58**、XHigh 59 / **$7.54 → $10.81**；Gemini Helium Minimal 21 / **$0.15 → $0.18**、Low 25 / **$0.21 → $0.27**。均为 AA 同版重算（官方 token 单价未变：GLM-5.4 $1.4/$4.4、GLM-5.3 Flash $0.15/$0.50、Neon $3/$15、Helium $1.50/$7.50），不是厂商调价，也不是换版；其余 71 个 current 点逐页比对与 `data.js` 一致。
- **官方口径变化（Kimi，2026-12-29）**：Kimi API Platform 已上线 `kimi-k3.2-flash`（快速上手页与模型定价页均在列），全 1M 上下文统一 **$0.30/M 输入、$1.20/M 输出、$0.006/M 缓存命中**，缓存写 5 分钟 $0.30 / 1 小时 $0.60；官方说明 5 档 reasoning effort（low / medium / high / xhigh / max），建议日常用 low/medium/high、最难任务用 xhigh/max，并提示 `max` 易过度思考、agent 场景可能越界读文件。模型权重仍未公开，AA 仍标 proprietary；本页只更新注记与来源，坐标不动。
- **推荐变化：无。** 绝对能力仍 **Claude Opus 5.6 · Max 65 / $11.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 48 / $0.47**（GLM-5.4 / Ling 3.3 指数均低于固定 48 门槛）；开放权重性价比仍 **MiMo V2.6 Pro 27 / $0.32**。Plan 表零改动。
- **同日核验的无变化项**：AA 未换版（changelog 最新条目仍是 12-28 的 Kimi K3.2 Flash 四档与 1214 两档；releases 页无 12-29/12-30 新条目），6 个待测档位仍为空（GLM-5.4 High、Kimi K3.1 Pro High、MiMo V2.6 Flash、MiniMax-M4 Medium/High/XHigh）；OpenAI 12-29 只给 Codex Cloud 加 iPhone/iPad 实时预览（产品功能，涉 Plus/Pro/Business），API 价目 `gpt-6.3-astra` $8/$40、`gpt-6.2-sol` $2/$10、`gpt-6.1-terra` $1/$5、`gpt-6-luna` $0.10/$0.50 未变；Anthropic 12-28 移除 Claude Desktop 设备检测代码，无模型/价格公告，12-21 Opus 5.6 / Sonnet 5.6 与五档不变；Google release notes 最新停在 12-22（Agent templates），12-27 只是给 Carbon / Neon 加密码分析护栏，文本价目 $4/$20、$3/$15、$1.50/$7.50 未变；DeepSeek 12-25 的 Search 图像搜索之后无新条目，峰谷价未变；Z.ai GLM-5.4 $1.4/$0.26/$4.4 与 Coding Plan 三档未变；Xiaomi MiMo V2.6 与 Token Plan 四档未变；xAI 最新仍是 9-21 Grok 4.7（$2/$6，≥200K $4/$12），X Subscription 五档 $0/$8/$30/$100/$200（1×/4×/15×/50× 共用周额度）、旧 SuperGrok 保留、API 单独计费未变，Grok 4.8 仍无官方发布；MiniMax-M4 权重仍未公开（GitHub 写「soon」，AA 仍标 proprietary）。
- **来源**：[AA — Ling 3.3 Flash](https://artificialanalysis.ai/models/ling-3-3-flash) · [AA — Ling 3.2 Flash](https://artificialanalysis.ai/models/ling-3-2-flash) · [AA — Changelog](https://artificialanalysis.ai/changelog) · [AA — 榜单（v5.1.1）](https://artificialanalysis.ai/leaderboards/models) · [Kimi API Platform — K3.2 Flash 快速上手](https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart) · [Kimi API Platform — 模型定价](https://platform.kimi.ai/docs/pricing/chat) · [inclusionAI — Ling 3.3 Flash](https://huggingface.co/inclusionAI/Ling-3.3-flash) · [AA — Z.ai GLM-5.4](https://artificialanalysis.ai/models/glm-5-4) · [AA — Gemini 4 Neon](https://artificialanalysis.ai/models/gemini-4-neon) · [AA — Gemini Helium](https://artificialanalysis.ai/models/gemini-helium) · [OpenAI — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [DeepSeek — Change Log](https://api-docs.deepseek.com/updates/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [MiMo — 模型发布](https://mimo.mi.com/docs/en-US/updates/model) · [xAI — Models](https://docs.grok.com/developers/models)

## 2026-12-29 AA 补测 Kimi K3.2 Flash 四档与 DeepSeek 1214 两档：主图新增 6 点

AA 于 **2026-12-28** 在 **v5.1.1** 内补发 6 个语言模型评测结果（未换版），`current` 点由 **73 增至 79**，其余 73 点数值零改动，三锚点全部不变。

- **AA 第三方实测（v5.1.1，12-29 从模型页内嵌 `initialModels` 抓取）**：Kimi K3.2 Flash —— Low **28 / $0.35**、Medium **33 / $0.59**、High **39 / $0.80**、XHigh **41 / $0.96**（Max **44 / $1.64** 已有），releases 页改为 **5 effort levels**（28–44 / $0.35–$1.64）；DeepSeek V4.1 Flash 1214（DeepSeek 官方端点）—— Non-reasoning **25 / $0.72**、Low **35 / $0.77**（High **37 / $1.14**、Max **40 / $1.17** 已有），releases 页记为 **4 effort levels**（25–40 / $0.72–$1.17）。六点均为成对实测，全部入主图。
- **口径不变**：Kimi K3.2 仍为 proprietary，不计入开放权重性价比（K3.2 Flash Max 44 分仍低于固定 48 门槛）；DeepSeek 1214 的开放权重性价比仍不敌 MiMo V2.6 Pro（27 / $0.32）。
- **推荐变化：无。** 绝对能力仍 **Claude Opus 5.6 · Max 65 / $11.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 48 / $0.47**；开放权重性价比仍 **MiMo V2.6 Pro 27 / $0.32**。Plan 推荐不变。
- **官方核验（12-27~12-29 无实质变化）**：OpenAI 发布说明最新仍是 12-23 音效生成（非 LLM、API 未开放），API 价目 `gpt-6.3-astra` $8/$40、`gpt-6.2-sol` $2/$10、`gpt-6.1-terra` $1/$5、`gpt-6-luna` $0.10/$0.50 未变；Anthropic 最新仍是 12-21 Opus 5.6 / Sonnet 5.6（$4/$20、$2/$10，各五档），套餐与节假日临时额度条款未变；Google release notes 最新 12-22 agent templates（产品功能），文本价目 $4/$20、$3/$15、$1.50/$7.50 未变；DeepSeek 最新公告 12-25 Search API 图片搜索（工具计费），峰谷价与 1214 未变；Z.ai 价目 $1.4/$0.26/$4.4 与 Coding Plan 三档未变；Kimi 价目 K3.2 Flash $0.30/$1.20、K3.1 Pro $2/$10、K2 年底退役计划未变；Xiaomi 模型页仍停 9-22 V2.6，Token Plan 四档 $6/$16/$50/$100 未变；xAI 模型文档仍只有 Grok 4.7（$2/$6，≥200K $4/$12），X Subscription 五档 $0/$8/$30/$100/$200（1×/4×/15×/50× 共用周额度）、旧 SuperGrok 保留、Grok Build/Bot 计入同一周池、API 单独计费均未变。
- **来源**：[AA — Changelog（12-28 新测量）](https://artificialanalysis.ai/changelog) · [AA — Kimi K3.2 Flash](https://artificialanalysis.ai/models/kimi-k3-2-flash) · [AA — DeepSeek V4.1 Flash 1214](https://artificialanalysis.ai/models/deepseek-v4-1-flash) · [AA — Releases](https://artificialanalysis.ai/models/releases) · [AA — 方法 v5.1.1](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [OpenAI — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [OpenAI — API 定价](https://developers.openai.com/api/docs/pricing) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [DeepSeek — 更新日志](https://api-docs.deepseek.com/zh-cn/updates/) · [DeepSeek — Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [Kimi API — 定价](https://platform.kimi.ai/docs/pricing/chat) · [MiMo — Token Plan](https://mimo.mi.com/docs/zh-CN/tokenplan) · [xAI — Models](https://docs.grok.com/developers/models) · [xAI — Pricing](https://grok.com/pricing)

## 2026-12-26 inclusionAI 发布 Ling 3.3 Flash（MIT 开放权重，AA v5.1.1 已测 41 但无任务成本）

inclusionAI 于 **2026-12-25** 发布 **[Ling 3.3 Flash](https://huggingface.co/inclusionAI/Ling-3.3-flash)**（MIT 许可，权重已在 Hugging Face 开放）：560B 总参 / 25B 激活的原生多模态 MoE（文本 / 图像 / 视频），1M 上下文，与 Ling 3.2 Flash 同参数规模。AA Intelligence Index 仍为 **v5.1.1**，主图 73 个 `current` 点与三锚点本轮**均未变化**；新模型只进「官方已发布 · AA 待测」表。

- **AA 第三方实测（v5.1.1，模型页内嵌 `initialModels`）**：Ling 3.3 Flash **Intelligence Index 41**（41.10，单一 default 配置；官方 HF 模型卡同样写 41，较 Ling 3.2 Flash 的 30 高 11 分），但 `intelligenceIndexCostPerTask` 为 `null`，也没有 `price1mInputTokens/OutputTokens`，`hosts` 为空 —— 缺 **Cost per Task** 与任何托管 API 报价，不能与能力成对入图。
- **处理**：按「只画成对实测」规则，本轮**不生成 Ling 3.3 Flash 主图点**，登记到 `unbenchmarkedModels` 并保留已测指数 41；待测表与详情面板改为可显示「AA 已测能力 · 缺任务成本」。Ling 3.2 Flash 仍为 current（30 / $4.06）。
- **排名影响**：开放权重第二名变为 Ling 3.3 Flash（41，无成本），最高开放权重仍是 Kimi K3.1 Pro Max（43 / $4.55）；因缺成本无法评估该点性价比，**开放权重性价比仍为 MiMo V2.6 Pro 27 / $0.32**。
- **推荐变化：无。** 绝对能力仍 Claude Opus 5.6 Max 65 / $11.54；前沿性价比仍 GPT-6.2 Sol Medium 48 / $0.47。Plan 表零改动。
- **同日核验的无变化项**：AA 未换版（方法页仍 v5.1.1），6 个待测档位仍为空（GLM-5.4 High、Kimi K3.1 Pro High、MiMo V2.6 Flash、MiniMax-M4 Medium/High/XHigh）；OpenAI release notes 最新仍是 12-23 音效生成，API 价目未变；Anthropic 最新仍是 12-21 Opus 5.6 / Sonnet 5.6（$4/$20、$2/$10 各五档），12-22~12-26 无新模型公告；Google release notes 停在 12-18 Gemini Helium GA，文本价目 $4/$20、$3/$15、$1.50/$7.50 未变；DeepSeek 12-25 只新增 Search API 图像搜索（按文本搜索同价计费，属工具计费，不涉主表模型与 token 价），峰谷价未变；Z.ai 价目 $1.4 / $0.26 / $4.4 与 Coding Plan 三档未变；Kimi 官网价目 K3.2 Flash $0.30/$1.20（API 平台尚未上线）、K3.1 Pro $2/$10、K2 年底退役计划未变；Xiaomi 模型更新页仍停在 9-22 V2.6 系列，Token Plan 四档未变；xAI 模型文档仍只有 Grok 4.7（$2/$6，≥200K $4/$12），X Subscription 五档 $0/$8/$30/$100/$200（1×/4×/15×/50× 共用周额度）、Grok Build（原 Cursor）与 Grok Bot 计入同一周池、旧 SuperGrok 保留、API 单独计费均未变。
- **来源**：[inclusionAI — Ling 3.3 Flash（MIT，2026-12-25）](https://huggingface.co/inclusionAI/Ling-3.3-flash) · [AA — Ling 3.3 Flash](https://artificialanalysis.ai/models/ling-3-3-flash) · [AA — Ling 3.2 Flash](https://artificialanalysis.ai/models/ling-3-2-flash) · [AA — 榜单（v5.1.1）](https://artificialanalysis.ai/leaderboards/models) · [AA — 方法 v5.1.1](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [OpenAI — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [DeepSeek — Change Log](https://api-docs.deepseek.com/updates/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [Kimi API — 定价](https://platform.kimi.ai/docs/pricing/chat) · [MiMo — 模型发布](https://mimo.mi.com/docs/en-US/updates/model) · [xAI — Models](https://docs.grok.com/developers/models) · [xAI — X Subscription 定价](https://docs.grok.com/x-subscription/pricing)

## 2026-12-25 AA Intelligence Index v5.1.1 换版：整表 re-base，Astra Persistent 首次入图

AA 于 **2026-12-23** 把 Intelligence Index 升到 **v5.1.1**（方法页版本历史：Terminal-Bench 4.1 与 Terminal-Bench-Science 0.1 换 mini-swe-agent 3.1.0 并启用 context compaction；FrontierPhysics 评分纳入跑到 20 小时时限仍在工具调用中的 run）。按「不混版」硬规则，本轮做**整表 re-base**：**73 个 `current` 点全部改为 v5.1.1 的成对实测**（72 个原有档位 + 新增 GPT-6.3 Astra Persistent 1 点），旧版数值不再留在主图。**三锚点人选不变**：前沿性价比仍是 GPT-6.2 Sol Medium 48 / $0.47，绝对能力仍是 Claude Opus 5.6 Max 65 / $11.54，开放权重性价比仍是 MiMo V2.6 Pro 27 / $0.32。

- **变更幅度（v5.1 → v5.1.1，同版内重算）**：72 个原有档位中 **29 个数值有变化**，43 个不变。指数上升的有 DeepSeek 1214 Max 38 → **40**、MiniMax-M4 Low 37 → **38**、Ling 3.2 Flash 29 → **30**、Kimi K3.2 Flash 43 → **44**、Hydrogen XHigh 50 → **51**、Grok 4.7 High 33 → **34**；任务成本变化较大的有 Astra Max $8.06 → **$8.71**、Grok 4.7 XHigh $14.89 → **$16.07**、DeepSeek 1214 High $0.96 → **$1.14** / Max $0.97 → **$1.17**、Kimi K3.2 Flash $1.54 → **$1.64**、MiniMax-M4 Low $1.49 → **$1.19**。全部数值逐点抓自各模型页内嵌 `initialModels`，并与榜单展示值（取整规则）对齐。
- **新入图点**：**GPT-6.3 Astra Persistent** 首次拿到配对实测 **61 / $30.53**（v5.0.2 曾为 63 / $18.53），本轮从「待测」表移入主图；它是按时间预算推进的模式，长 Agent 修正系数保持 1.00×，不插值、不加经验倍率。
- **官方口径变化（Z.ai，2026-12-23）**：**Z.ai 在 Hugging Face 开放 GLM-5.4 权重**（约 780 GB，自定义 GLM-5.4 License，非 MIT/Apache），AA 同步把 GLM-5.4 从 proprietary 改标为 **open weights**（分数不变，v5.1.1 为 Max 37 / $6.57、Low 27 / $3.43）。开放权重性价比推荐不变（MiMo V2.6 Pro 27 / $0.32 仍最便宜），最高分开放权重仍是 Kimi K3.1 Pro（43 / $4.55）。
- **待测表 7 → 6**：仅剩 GLM-5.4 High、Kimi K3.1 Pro High、MiMo V2.6 Flash、MiniMax-M4 Medium / High / XHigh 在 v5.1.1 仍无配对实测（`null`），一律不沿用旧值。
- **同日核验的无变化项**：官方价目与套餐政策本轮均未动——OpenAI `gpt-6.3-astra` $8/$40（>272K $16/$60）、Sol $2/$10、Terra $1/$5、Luna $0.10/$0.50 与 12-14 起的 Chat/Work 合并共用 token 额度未变；Anthropic 最新仍是 12-21 Opus 5.6 / Sonnet 5.6（$4/$20、$2/$10，各五档），节假日临时额度条款未变；Google release notes 停在 12-18 Gemini Helium GA，文本价目 $4/$20、$3/$15、$1.50/$7.50 未变；DeepSeek 最新公告仍是 12-14 的 1214，峰谷价未变；Z.ai 价目 $1.4 / $0.26 / $4.4 与 Coding Plan 三档未变；Kimi 价目 K3.2 Flash $0.30/$1.20（API 平台标注尚未上线）、K3.1 Pro $2/$10、K2 系列年底退役计划未变；Xiaomi Token Plan 四档与 MiMo V2.6 价目未变；xAI 最新仍是 9-21 Grok 4.7（$2/$6，≥200K $4/$12），X Subscription 五档 $0/$8/$30/$100/$200（1×/4×/15×/50× 共用周额度）、Grok Bot 仅 Premium 起且计入同一周池、旧 SuperGrok 保留、API 单独计费均未变，Grok 4.8 仍无官方发布。
- **来源**：[AA — 方法页与版本历史（v5.1.1）](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [AA — Changelog（12-23 v5.1.1）](https://artificialanalysis.ai/changelog) · [AA — 榜单（v5.1.1）](https://artificialanalysis.ai/leaderboards/models) · [AA — Releases](https://artificialanalysis.ai/models/releases) · [AA — GPT-6.3 Astra](https://artificialanalysis.ai/models/gpt-6-3-astra) · [AA — GLM-5.4](https://artificialanalysis.ai/models/glm-5-4) · [Z.ai — GLM-5.4 权重（Hugging Face，12-23）](https://huggingface.co/zai-org/GLM-5.4) · [OpenAI — API 定价](https://developers.openai.com/api/docs/pricing) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [DeepSeek — Change Log](https://api-docs.deepseek.com/updates/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [Kimi API — 定价](https://platform.kimi.ai/docs/pricing/chat) · [MiMo — 模型发布](https://mimo.mi.com/docs/en-US/updates/model) · [xAI — Models](https://docs.grok.com/developers/models) · [xAI — X Subscription 定价](https://docs.grok.com/x-subscription/pricing)

## 2026-12-24 AA 重测 Ling 3.2 Flash 任务成本（同版 v5.1）：$1.05 → $4.20，指数仍 29

AA Intelligence Index 仍为 **v5.1**（未换版，方法页与榜单标识一致）。`current` 点维持 **72 个**，其中仅 **Ling 3.2 Flash（Default）** 的 Cost per Task 与上一份快照不同：**$1.05 → $4.20**，能力指数 29 不变。本轮按 AA 线上值修正，并逐个模型页复核全部 72 个 `current` 点，其余 71 点（含三锚点）与 `data.js` 完全一致。

- **AA 第三方实测（v5.1，12-24 抓自模型页内嵌 `initialModels`、releases 列表与榜单）**：Ling 3.2 Flash = **29 / $4.20**，仍为单一 Default 配置（1 个 effort level、1 个 provider：InclusionAI）。AA 模型页当前写明**每任务输入 56.8M tokens、输出 269k tokens**（标注 very verbose，中位数 141k）、38.1 分钟/任务；单价未变（$0.30/M 输入、$0.90/M 输出、缓存折扣 80%）。成本上升来自 AA 对每任务 token 量的重新计量（缓存读占 $3.27），**不是官方调价，也不是换版**。
- **口径**：能力与成本仍来自 AA 同版（v5.1）同一次发布；不改指数、不改其它点、不给任何档位补插值。AA changelog 12-23~12-24 没有新条目，这次成本变动属 AA 静默重算，与 11-27 / 12-12 的同类重测处理一致。
- **推荐变化：无。** 绝对能力仍 **Claude Opus 5.6 · Max 65 / $11.56**；前沿性价比仍 **GPT-6.2 Sol · Medium 48 / $0.47**（Ling 指数 29 低于门槛 48，本就不参与取点）；开放权重性价比仍 **MiMo V2.6 Pro 27 / $0.32**——修正后 Ling 3.2 Flash 比 MiMo 贵约 13 倍且指数更低，结论更稳。Plan 表零改动。
- **同日核验的无变化项**：AA 未换版（方法页标题 v5.1；12-23~12-24 changelog 无条目，releases 页最新仍是 12-18 Helium 与 12-22 Kimi K3.2 Flash，7 个待测档位仍为空）；OpenAI 12-23 只发 ChatGPT / Codex 音效生成（非 LLM、API 未开放），12-22 是 Financial Services 与安全案例更新，Voyager / GPT-6.2 Cyber 仍受限，API 价目未变：`gpt-6.3-astra` $8/$40（>272K $16/$60）、`gpt-6.2-sol` $2/$10、`gpt-6.1-terra` $1/$5、`gpt-6-luna` $0.10/$0.50，12-14 起的 Chat/Work 合并与共用 token 额度未变；Anthropic 最新仍是 12-21 Opus 5.6 / Sonnet 5.6（$4/$20、$2/$10，各五档），12-22~12-24 无新产品公告，套餐与节假日额度条款未变；Google 12-18 Gemini Helium GA 之后无新条目，Gemini API 价目（Carbon / Argon $4/$20、Neon $3/$15、Hydrogen / Helium $1.50/$7.50）与 2027-01-12 起的缓存计费调整日期未变；DeepSeek 最新公告仍是 12-14 的 1214，峰谷价未变；Z.ai GLM-5.4 $1.4/$0.26/$4.4 与 Coding Plan 三档未变；Kimi 官网价目 K3.2 Flash $0.30/$1.20（API 平台标注尚未上线、需联系销售）、K3.1 Pro $2/$10、K2 系列年底退役计划未变，五档会员与旧版保留规则未变；Xiaomi Token Plan 四档 $6/$16/$50/$100 与 MiMo V2.6 价目未变；xAI 最新仍是 9-21 Grok 4.7（$2/$6，≥200K $4/$12），X Subscription 五档 $0/$8/$30/$100/$200（1×/4×/15×/50× 共用周额度）、旧 SuperGrok 保留、API 单独计费均未变，Grok 4.8 仍无官方发布。
- **来源**：[AA — Ling 3.2 Flash（v5.1: 29 / $4.20）](https://artificialanalysis.ai/models/ling-3-2-flash) · [AA — Releases](https://artificialanalysis.ai/models/releases) · [AA — 榜单（v5.1）](https://artificialanalysis.ai/leaderboards/models) · [AA — Changelog](https://artificialanalysis.ai/changelog) · [AA — 方法 v5.1](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [OpenAI — API 定价](https://developers.openai.com/api/docs/pricing) · [OpenAI — ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [Anthropic — News](https://www.anthropic.com/news) · [Claude Platform — 定价](https://platform.claude.com/docs/en/about-claude/pricing) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [Gemini API — 定价](https://aistudio.google.com/docs/pricing) · [DeepSeek — Change Log](https://api-docs.deepseek.com/updates/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [Kimi API — 模型定价](https://platform.kimi.ai/docs/pricing/chat) · [MiMo — Token Plan](https://mimo.mi.com/docs/zh-CN/tokenplan/Token%20Plan/subscription) · [xAI — Models](https://docs.grok.com/developers/models) · [xAI — X Subscription 定价](https://docs.grok.com/x-subscription/pricing)

## 2026-12-23 Kimi K3.2 Flash 发布并拿到 AA v5.1 首测（43 / $1.54），主图新增 1 点

AA Intelligence Index 仍为 **v5.1**（未换版），`current` 点由 **71 增至 72**：新增 Kimi K3.2 Flash Max 一点，其余 71 个点数值零改动；主图最高点仍 Claude Opus 5.6 Max 65，归一化分母不变。

- **官方（Kimi / Moonshot，全球，2026-12-22 发布）**：**Kimi K3.2 Flash** 是 Kimi 首个 Flash 系列，主打速度与成本，**1M 上下文**、原生支持图像与视频输入；官方同时说明在 Kimi 家族内 **K3.1 Pro 仍更强**，与其它前沿模型仍有差距。API 定价 **$0.30/M 输入、$1.20/M 输出、$0.006/M 缓存命中**（5 分钟缓存写 $0.30、1 小时 $0.60）。当天起在 **Kimi.ai、Kimi App、Kimi Work、Kimi Code**（`/model` 可选）上线，推出可能最长 12 小时；**API 与开放权重官方称「未来数周」推出**，同时已适配华为昇腾 950DT、平头哥镇岳 M890 等芯片。官方另提示该模型偶有「超出任务范围去翻目录」的行为，建议在 prompt / AGENTS.md 里加边界。
- **AA 第三方实测（v5.1，首测日期 2026-12-22，12-23 抓取）**：`Kimi K3.2 Flash (Max)` = **43 / $1.54**，releases 页记为 **1 effort level**（默认 max），1M 上下文，277k 输出 token/任务（偏啰嗦，中位数 135k）；AA 现标为 **proprietary**，provider 列表只有 Kimi 一家。AA changelog 12-22 记为「Kimi K3.2 Flash (Max) 新测量」。
- **与既有开放权重点的口径**：K3.2 Flash 目前**不是开放权重**（权重与 API 官方都写「未来数周」），因此不计入开放权重性价比；它与 Kimi K3.1 Pro Max 同为 43 分，任务成本约为其 **1/3**（$1.54 vs $4.59），但官方与 AA 口径都以 K3.1 Pro 为更强主力，K3.2 Flash 定位是廉价子 agent / 高并发执行。
- **为什么算实质变化**：新模型发布 + 官方 API 定价 + AA 同版成对实测（v5.1），属于新模型入图；不是小幅 benchmark 波动。
- **推荐变化：无。** 绝对能力仍 **Claude Opus 5.6 · Max 65 / $11.56**；前沿性价比仍 **GPT-6.2 Sol · Medium 48 / $0.47**——K3.2 Flash 43 分低于固定门槛 48，不参与取点；开放权重性价比仍 **MiMo V2.6 Pro 27 / $0.32**（K3.2 Flash 权重未开，不能计入）。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变：K3.2 Flash 已包含在现有 Kimi 订阅产品里，官方无套餐价格或额度政策变化。
- **观察项（不进主图、不建待测行）**：OpenAI **GPT-6.2 Cyber**（12-21，仅 Daybreak Red 选定客户，含 Amazon Bedrock，官方 API 价 $40/$200；AA 无测量），以及 **GPT-6.3 Astra 对 Daybreak Red 降低拒答**、**GPT-6 Astra / GPT-6.1 Sol 对 Daybreak Blue** 扩批；OpenAI **Voyager** 计划（12-21，GPT-Ada，仅受邀企业与研究机构，无公开 API 与单价）。处理方式与 GPT-6 Cyber、Gemini Titanium 一致。
- **同日核验的无变化项**：AA 未换版（方法页仍 v5.1，changelog 12-22 除 K3.2 Flash 外只有 Fireworks / DigitalOcean / PrimeLabs / DeepInfra / Kimi 等 provider 性能条目），7 个待测档位仍为空（GLM-5.4 High、Kimi K3.1 Pro High、MiMo V2.6 Flash、GPT-6.3 Astra Persistent、MiniMax-M4 Medium/High/XHigh）；Anthropic 最新仍是 12-21 Opus 5.6 / Sonnet 5.6（$4/$20、$2/$10、各五档），12-22~12-23 只有 alignment 报告与 constitution 更新；Google release notes 最新条目停在 12-18 Gemini Helium GA（已入图），文本价目 $4/$20、$3/$15、$1.50/$7.50 未变；DeepSeek 最新公告仍是 12-14 的 1214，峰谷价未变；Z.ai GLM-5.4 $1.4/$0.26/$4.4 与 Coding 三档未变；Xiaomi Token Plan 与 MiMo V2.6 价目未变；xAI 最新模型仍是 9-21 Grok 4.7（$2/$6，≥200K $4/$12），X Subscription 五档、共用周额度、旧 SuperGrok 保留、API 单独计费均未变，Grok 4.8 仍无官方发布与 API。
- **来源**：[Kimi — Meet Kimi K3.2 Flash（12-22）](https://www.kimi.ai/blog/kimi-k3-2-flash) · [AA — Kimi K3.2 Flash（v5.1: 43 / $1.54）](https://artificialanalysis.ai/models/kimi-k3-2-flash) · [AA — Changelog（12-22 新测量）](https://artificialanalysis.ai/changelog) · [AA — Releases](https://artificialanalysis.ai/models/releases) · [OpenAI — Introducing GPT-6.2 Cyber（12-21）](https://openai.com/index/introducing-gpt-6-2-cyber/) · [OpenAI — API pricing](https://developers.openai.com/api/docs/pricing) · [OpenAI — Introducing OpenAI Voyager](https://openai.com/index/voyager/) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [DeepSeek — Change Log](https://api-docs.deepseek.com/updates/) · [xAI — News](https://spacexsi.com/news)

## 2026-12-22 Claude Opus 5.6 / Sonnet 5.6：AA v5.1 新增 10 个实测点，绝对能力推荐换人

AA Intelligence Index 仍为 **v5.1**（未换版，方法页与榜单标识都是 v5.1）。`current` 点维持 **71 个**：新增 Claude Opus 5.6 五档、Claude Sonnet 5.6 五档；Opus 5.5 与 Sonnet 5.5 各五档由 `current` 转 `deprecated`（默认隐藏）。主图最高点由 Fable 5.2 Max 62 升到 **Claude Opus 5.6 Max 65**，归一化分母由 `Math.max` 自动跟随。

- **官方（Anthropic，美国，2026-12-21 发布）**：Opus 5.6 接替 Opus 5.5，**API 单价不变**：`$4/M` 输入、`$20/M` 输出，缓存写 `$5/M`（5 分钟）/ `$8/M`（1 小时）、缓存读 `$0.20/M`；Sonnet 5.6 接替 Sonnet 5.5，`$2/M` 输入、`$10/M` 输出、缓存读 `$0.10/M`，并成为 **Claude 免费版的默认模型**。两款均 1M 上下文、五档思考强度 **low / medium / high / xhigh / max**（默认 medium）；Opus 5.6 的 Fast 模式 `$8/$40`，先在 Google Cloud 上线，Claude Platform「coming soon」。可用范围：Claude Pro / Max / Ultra / Team 及已开通的 Enterprise；开发者侧为 Claude Platform 原生 API、AWS、Google Cloud、Microsoft Foundry。**AA 官方口径引用**：Anthropic 公告的对比表直接写「AA Intelligence Index v5.1：Opus 5.6 65 / Sonnet 5.6 59 / Fable 5.2 62 / GPT-6.3 Astra 61 / Gemini 4 Neon 59」，与 AA 线上一致。
- **AA 第三方实测（v5.1，2026-12-22 抓自各模型页内嵌 `initialModels`）**：Opus 5.6 —— low **59 / $1.44**、medium **59 / $1.62**、high **61 / $2.20**、xhigh **62 / $3.48**、max **65 / $11.56**；Sonnet 5.6 —— low **46 / $0.56**、medium **49 / $0.74**、high **54 / $1.42**、xhigh **57 / $2.83**、max **59 / $7.89**。releases 页记为 5 effort levels（Opus 59–65 / $1.44–$11.56，Sonnet 46–59 / $0.56–$7.89），与逐档值一致。两族均为 `(Max, Default Fallback)` 变体行，沿用 Anthropic 既有口径。
- **状态变更**：AA 模型页已写明 Opus 5.5 / Sonnet 5.5「This model is deprecated… Anthropic has launched a newer release」，重测由 6 小时降为 18 小时；分数未变，故本页 10 个旧点只改 `status`、默认隐藏，不删行、不改数值。
- **为什么算实质变化**：新模型发布 + AA 同版五档实测 + 主图最高点变化（62 → 65），直接改变归一化分母与绝对能力推荐。
- **推荐变化**：**绝对能力由 Claude Fable 5.2 · Max（62 / $32.63）换为 Claude Opus 5.6 · Max（65 / $11.56）**——指数 +3、任务成本约为原来的 1/3；次高为同族 Opus 5.6 XHigh（62 / $3.48）与 Fable 5.2 Max（62 / $32.63）。**前沿性价比不变**：仍 GPT-6.2 Sol Medium 48 / $0.47（新点里 Sonnet 5.6 Medium 49 / $0.74 过门槛但贵 1.6 倍，Opus 5.6 Low 59 / $1.44 更贵）。**开放权重性价比不变**：MiMo V2.6 Pro 27 / $0.32。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变。
- **Plan 侧（临时活动，不改 plans 表）**：12-21 至 2027-01-03 16:00 PT，创建于 12-21 10:00 PT 之前的合规 Pro / Max / Ultra / Team / 按席位 Enterprise 账号用量上限最高翻倍（另赠一次额度重置与 Max/Ultra 访客通行证）；属节假日促销，非定价或套餐结构变更，已写入页面 Anthropic 说明。
- **同日核验的无变化项**：AA 未换版，7 个待测档位仍为空（GLM-5.4 High、Kimi K3.1 Pro High、MiMo V2.6 Flash、GPT-6.3 Astra Persistent、MiniMax-M4 Medium/High/XHigh）；OpenAI 仍为 12-11 GPT-6.3 Astra（$8/$40，272K 以上 $16/$60，persistent 待测），12-14 起的 Chat/Work 合并与 ChatGPT–Codex 共用 token 额度未变；Google 价目表为 Carbon/Argon $4/$20、Neon $3/$15、Hydrogen/Helium $1.50/$7.50，12-15 Argon shutdown 已入表，**Gemini 3.8 Flash 与 3.6 Flash 将于 2027-01-01 翻倍**（当前未跟踪该 Flash 代，记观察项）；DeepSeek 1214 单价与峰谷时段未变（$0.15/$0.60 off-peak，$0.30/$1.20 peak）；Z.ai GLM-5.4 价目与 Coding Plan 额度未变；Kimi K3.1 Pro 仍为最高开放权重（43 / $4.59）；Xiaomi Token Plan 与 MiMo V2.6 价目未变；xAI 线上仍只有 Grok 4.7 三档（Low 28 / High 33 / XHigh 34），X Subscription 五档与共享周额度未变，**Grok 4.8 仅有 Musk 12-21 的「下周上线」表态，无官方发布、无 API、无 AA 测量，按传闻不建点**。
- **来源**：[Anthropic — Introducing Claude Opus 5.6 and Claude Sonnet 5.6（12-21）](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) · [Anthropic — Claude Opus 5.6 模型页](https://www.anthropic.com/claude/opus) · [Claude Platform — 定价](https://platform.claude.com/docs/en/about-claude/pricing) · [AA — Claude Opus 5.6](https://artificialanalysis.ai/models/claude-opus-5-6) · [AA — Claude Sonnet 5.6](https://artificialanalysis.ai/models/claude-sonnet-5-6) · [AA — Releases](https://artificialanalysis.ai/models/releases) · [Claude 帮助中心 — 节假日用量条款](https://support.claude.com/en/articles/19096155) · [OpenAI — API pricing](https://developers.openai.com/api/docs/pricing) · [Gemini API — 定价](https://aistudio.google.com/docs/pricing) · [DeepSeek — 价格](https://api-docs.deepseek.com/quick_start/pricing) · [xAI — 模型与价格](https://docs.x.ai/developers/pricing)。

## 2026-12-20 Google AI Ultra 试点：可在官方列名第三方 coding agent 用独立月度额度（12-09 发布，至 2027-01-09；AA v5.1 不变，模型行零改动）

AA Intelligence Index 仍为 **v5.1**，`current` 点维持 **71 个**，能力与任务成本本轮**一个都没动**；改动仅限 `updated` 日期、两条 Google Ultra Plan 注记、页面 Google 订阅说明与来源。

- **官方（Google，美国，个人 Google AI Ultra，2026-12-09 发布，试点至 2027-01-09）**：Google 在官方博客与 Gemini API 文档同步上线「在合格 coding agent 中使用 Google AI Ultra」试点。Ultra 订户获得一份**额外、独立的月度额度**，可在 **Amp、fx（Vercel）、Hermes Agent、omp、OpenClaw、OpenCode、Pi** 这些官方列名应用里调用 **Gemini 4 Neon / Carbon / Hydrogen 与 Gemini 3.5 Flash-Lite**；官方写明不占用 Gemini App、Google AI Studio、Google Antigravity 的现有额度。资格：个人 Google AI Ultra（`@gmail.com` 本人或付费家庭组管理员）；**共享家庭成员、AI Pro、AI Plus、Workspace / Education / Ultra for Business 均不支持**（后几类需自行接 Gemini API key）。连接仅授予推理权限，不含 Gmail / Drive / Chat / Cloud Billing / API key；额度用尽可接 API key 或使用 Ultra 内含的月度 API credits。Antigravity 仍是官方推荐的主力 coding 入口。
- **为什么算实质变化**：这是影响额度与使用范围的官方 Plan 政策——新增一份独立额度、限定可接入的第三方工具白名单与账号资格；因此补进两条 Ultra Plan 注记与页面 Google 订阅说明。套餐价格与档位未变（Ultra 5x $99.99 / Ultra 20x $199.99，均未含 API 赠送额度变化）。
- **为什么今天才补**：试点 12-09 发布，但没有出现在 Gemini API release notes（该页 12-08 与 12-10 之间有断层），前几轮核验按 release notes 逐条过，漏掉了博客条目。本轮按博客归档逐条复核抓到，按实际发布日（12-09）记录，不写成「今日新增」。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 62 / $32.63**；前沿性价比仍 **GPT-6.2 Sol · Medium 48 / $0.47**（≥48 门槛下最低实测成本；按未取整 47.9 则变为 Sol High 51 / $0.65，规则待确认）；开放权重性价比仍 **MiMo V2.6 Pro · 27 / $0.32**。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变——试点改变的是 Ultra 的使用范围，不是 API 任务成本或取点门槛。
- **同日核验的无变化项**：AA 未换版（方法页标题仍 v5.1，changelog 最新条目为 12-18 Muse Glimmer 1.5 与 Gemini Helium 五档，12-19~12-20 无新测量），关键点与 `data.js` 逐项一致（Fable 5.2 Max 62 / $32.63、Astra Max 61 / $8.06、Helium XHigh 55 / $3.80、Kimi K3.1 Pro Max 43 / $4.59、GLM-5.4 Low 27 / $3.47 与 Max 37 / $6.62、Grok 4.7 XHigh 34 / $14.89、DeepSeek 1214 Max 38 / $0.97、MiMo V2.6 Pro 27 / $0.32）；OpenAI 12-18 只发 `gpt-live-1.2`（语音线，非文本 LLM，不建点），`gpt-6.3-astra` $8/$40 等价目、12-14 起 Chat/Work 合并与共用 token 额度均未变，弃用表无 GPT-6.x 新条目；Anthropic 最新为 12-17 Claude Conjectures（科研目录 + 资助），模型与价目仍停在 11-09 Fable 5.2 / Mythos 5.2，Pro $20 / Max $100 / Ultra $200 未变；Google 12-16 Gemini Live 1 GA（语音线）、12-18 Helium GA（已入图），文本价目 $4/$20、$3/$15、$1.50/$7.50 未变，弃用表仅 Argon（12-15 已生效，已入历史层）；DeepSeek 自 12-14 无新公告，峰谷价未变；Z.ai 价目 $1.4 / $0.26 / $4.4 与 Coding 三档未变；Kimi 开放平台 K3.1 Pro $2/$10、K3 $3/$15 未变，会员规则（新套餐 Plus 起 Kimi Code 无周限额、旧套餐保留周限额）与帮助页一致；MiMo 仍 V2.6 系列，Token Plan 四档 $6/$16/$50/$100 未变；xAI `grok-4.7` $2/$6（≥200K $4/$12）、`grok-4.6` 仍列价目但 AA 已弃用，X Subscription 五档 $0/$8/$30/$100/$200（1×/4×/15×/50× 共用周额度）、Grok Bot 仅 Premium 起且计入同一周池、旧 SuperGrok 保留、API 单独计费均未变。
- **来源**：[Google — 在合格 coding agent 中使用 Google AI Ultra（12-09）](https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/) · [Gemini API — 试点规则与资格](https://aistudio.google.com/docs/google-ai-plan-in-other-apps) · [AA — 方法论 v5.1](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [AA — Changelog](https://artificialanalysis.ai/changelog) · [OpenAI — API Changelog](https://developers.openai.com/api/docs/changelog) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API — Release notes](https://aistudio.google.com/docs/changelog) · [DeepSeek — Change Log](https://api-docs.deepseek.com/updates/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [xAI — API Pricing](https://docs.grok.com/developers/pricing)

## 2026-12-19 AA Intelligence Index v5.1 换版：整表 re-base，新增 Gemini Helium 五档，7 个档位转待测

AA 于 **2026-12-18** 把 Intelligence Index 升到 **v5.1**：用 **FrontierPhysics**（BenchFlow，端到端 agentic 物理研究，10%）替换 CritPt v2（Hard Subset），AutomationBench-AA 升到 1.5（100 题 ×3），GDP.pdf 升到 v1.1（agentic 生成 + 评分）；四类各 25% 的权重不变。按「不混版」硬规则本轮做**整表 re-base**：**71 个 `current` 点全部换成 v5.1 的成对实测**，不与旧版比较。AA 称整体分数平均降约 3 分，Top 3 顺序不变（Fable 5.2 Max > GPT-6.3 Astra Max > Neon XHigh）。

- **AA v5.1 实测（12-19 从模型页内嵌数据抓取）**：最高 **Claude Fable 5.2 Max 62 / $32.63**、**GPT-6.3 Astra Max 61 / $8.06**、Neon XHigh 59 / $7.52、Fable 5.2 XHigh 59 / $18.26、Astra XHigh 59 / $3.37、Astra High 58 / $2.39、Fable 5.2 High 58 / $11.00、Opus 5.5 Max 55 / $12.22、Carbon High 55 / $8.80、Helium XHigh 55 / $3.80、Sol Max 54 / $1.14、Astra Medium 54 / $1.20、Fable 5.2 Medium 54 / $4.61。开放权重：Kimi K3.1 Pro 43 / $4.59 仍最高，DeepSeek 1214 Max 38 / $0.97、High 36 / $0.96，MiMo V2.6 Pro 27 / $0.32，Ling 3.2 Flash 29 / $1.05。
- **新增模型（Google，2026-12-18）**：**Gemini Helium**（`gemini-helium`）接替 Gemini 4 Hydrogen，**$1.50/M 输入、$7.50/M 输出**、1M 上下文、5 档思考强度 minimal / low / medium / high（默认）/ xhigh；AI Studio 与 Gemini API 有免费层与付费层，Gemini API / AI Studio / Antigravity / Gemini for business / Gemini App（全体用户）上线，Search 的 AI Mode 仅 AI Pro / Ultra。AA v5.1 五档：minimal **21 / $0.15**、low **25 / $0.21**、medium **40 / $0.91**、high **50 / $2.28**、xhigh **55 / $3.80**。XHigh 与 Opus 5.5 Max 同分、任务成本约 31%；AA 同时提示 AA-Omniscience 幻觉率升到 18%（Hydrogen 8%），低档更高。
- **新增/变化的档位**：DeepSeek 1214 首次拿到 High 配对实测（36 / $0.96），与 Max 一起入主图；GLM-5.3 Flash 与 Kimi K3.1 Pro 在 AA 页面的变体标签由 Default 改为 Max；`minimal` 作为新 effort 档位加入筛选器与修正表（修正 1.00×）。
- **v5.1 暂未测的 7 个档位转待测表（不沿用旧值）**：GPT-6.3 Astra persistent（v5.0.2 为 63 / $18.53）、GLM-5.4 high（36 / $3.30）、Kimi K3.1 Pro high（旧版无）、MiMo V2.6 Flash（27 / $0.13）、MiniMax-M4 medium / high / xhigh（41 / $1.43、40 / $1.57、42 / $1.81）。这些档位从主图移除，进「官方已发布 · AA 待测」表。
- **基准与修正**：1× 基准仍是 GPT-6 Luna Max，任务成本随 v5.1 变为 **$0.27**（v5.0.2 为 $0.20；官方 token 价 $0.10/$0.50 未变）。长 Agent 修正保持 high 1.05 / xhigh 1.10 / max 1.18，其余 1.00×。
- **推荐变化**：绝对能力仍为 **Fable 5.2 Max（62 / $32.63）**；前沿性价比仍为 **GPT-6.2 Sol Medium（48 / $0.47）**——原始 47.9、页面取整 48 正好在门槛上；若按未取整值，最低点会变成 Sol High（51 / $0.65），这点留待规则确认。开放权重性价比仍为 **MiMo V2.6 Pro（27 / $0.32）**。Plan 表本轮零改动。
- **同日核验的无变化项**：OpenAI API 价目（`gpt-6.3-astra` $8/$40、`gpt-6.2-sol` $2/$10、`gpt-6.1-terra` $1/$5、`gpt-6-luna` $0.10/$0.50）与 12-14 起的 ChatGPT / Codex 共用 token 额度未变；Anthropic 最新仍是 11-09 Fable 5.2 / Mythos 5.2，Pro $20 / Max $100（含 $100 credits）/ Ultra $200 未变；DeepSeek 自 12-14 无新公告，峰谷价未变；Z.ai 价目 $1.4/$0.26/$4.4 与 GLM Coding 三档未变；Kimi 中国区五档与 K3.1 Pro $2/$10 未变；MiMo Token Plan 四档未变；xAI `grok-4.7` $2/$6、X Subscription 五档 $0/$8/$30/$100/$200（4×/15×/50× 共用周额度）、旧 SuperGrok 保留、API 单独计费均未变。
- **来源**：[AA — Announcing Intelligence Index v5.1](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5-1) · [AA — v5.1 方法与版本历史](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [AA — Gemini Helium](https://artificialanalysis.ai/models/gemini-helium) · [Google — Introducing Gemini Helium（12-18）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) · [Gemini API — What's new in Gemini Helium](https://aistudio.google.com/docs/whats-new-gemini-helium) · [AA — 榜单（v5.1）](https://artificialanalysis.ai/leaderboards/models) · [AA — Changelog](https://artificialanalysis.ai/changelog)

## 2026-12-18 OpenAI 合并 Chat 与 Work，ChatGPT 与 Codex 共用的按 token 额度 12-14 正式生效（AA v5.0.2 不变，模型行零改动）

AA Intelligence Index 仍为 **v5.0.2**，`current` 点维持 **71 个**，能力与任务成本本轮**一个都没动**；改动仅限 `updated` 日期、OpenAI 四条 Plan 注记、页面与 README 文案。

- **官方（OpenAI，2026-12-14 起分批推出，Plus / Pro / Business，Enterprise 为 beta；ChatGPT 发布说明 + 帮助中心《Bringing Chat and Work together in ChatGPT》）**：Chat 与 Work 两个标签合并为一个会话。统一体验中 **ChatGPT 与 Codex 共用一份按 token 计量的额度**：Instant 文本聊天不限量（额度用尽后仍可继续 Instant，搜索、读上传文件、Python 也不计入），Voice、图像、深度研究与更高推理计入；**Plus 与 Business Standard 同时受 5 小时 + 每周两个窗口约束，Pro 与 Business Premium 只有每周窗口**；官方未公布 token 数额，并说明 Usage 的百分比不等于固定张数或次数。默认滑块：Plus 含 GPT-6.2 Sol（Instant/Medium/High）与 GPT-6.3 Astra（Light/Medium），Pro 多一档 Astra **Pro**（在 Codex 中称 Ultra）。dot（Agent）自身任务不扣这份额度，除非它启动 ChatGPT / Codex 任务。默认 GPT-6.2 Sol 不支持 Fast / Ultrafast，要用需在「旧模型」里选 **GPT-6.2 Sol Work**；GPT-6.3 Astra 支持 Fast、不支持 Ultrafast。
- **为什么算实质变化**：11-29 只记录了「自 12 月起共用按 token 计量的额度、未公布生效日」；本次官方把生效日（12-14）、两个窗口的档位差异与 Instant 不限量写进产品文档，属于影响额度与使用范围的 Plan 政策落地，因此同步 OpenAI 四条 Plan 注记、首屏 Plus 卡与套餐政策注脚。**价格未变**：Plus $20 / Pro 100 $100 / Pro 200 $200 / Pro 500 $500，API 价目未变。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**；开放权重性价比仍 **MiMo V2.6 Pro 30 / $0.26**（指数最高仍是 Kimi K3.1 Pro 47 / $3.68）。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变——共用额度改变的是额度计量方式与使用体验，不是 API 任务成本或取点门槛。
- **观察项（AA 12-17 新模型，不在 10 厂覆盖内）**：AA v5.0.2 收录 **Mistral 5 Flash**（Max **40 / $0.83**，开放权重，$0.21/$0.60，1M 上下文，1 个 effort 档）与 **Mistral 5 Nano**（36 / $0.48）。Mistral 不在当前覆盖的 10 家厂商里，扩厂需用户决定；本轮不建点、不进待测表。它也不改任何锚点：开放权重最高指数仍是 Kimi K3.1 Pro 47，最低成本仍是 MiMo V2.6 Pro $0.26，Mistral 5 Flash 落在 1214 Max（41 / $0.86）附近。
- **同日核验的无变化项**：AA 未换版（方法页标题仍 v5.0.2；12-15~12-17 changelog 只有 provider 性能结果与 Mistral 两款新模型，无既有 10 厂点位的新测量），榜单关键值逐项一致（Fable 5.2 Max 65/$26.54、Astra Max 64/$6.13、Neon XHigh 62/$6.44、Carbon High 60/$7.76、Opus 5.5 Max 59/$10.04、Sol Max 57/$1.01、Sonnet 5.5 Max 55/$10.02、Hydrogen XHigh 54/$3.16、Terra Max 51/$0.96、MiniMax-M4 Max 47/$1.74、Kimi K3.1 Pro 47/$3.68、GLM-5.4 Max 42/$5.08、DeepSeek 1214 Max 41/$0.86、Haiku 5.5 Max 37/$1.87、Grok 4.7 XHigh 35/$12.43、GLM-5.3 Flash Max 28/$0.58、Luna Max 28/$0.20、Ling 3.2 Flash 33/$0.76、MiMo Pro 30/$0.26）；OpenAI API 价目 `gpt-6.3-astra` $8/$40、`gpt-6.2-sol` $2/$10、`gpt-6.1-terra` $1/$5、`gpt-6-luna` $0.10/$0.50 与 Ultrafast 促销（至 2027-02-28，之后 6×）未变（12-15 起不受理新的自助微调、Skydive 与 dots 邮件属产品功能）；Anthropic 最新仍是 11-09 Fable 5.2 / Mythos 5.2（$8/$40、Fast $16/$80），Pro $20 / Max $100（含 $100 API credits）/ Ultra $200（含 $200 API credits）未变，12-15~12-17 只有风险报告更新、政策原则、Arm 硬件标准与 Claude Conjectures 科研公告；Google 12-16 只发 Gemini Live 1 GA / Live Duplex 1 / Live Interactions API（语音线，无 AA Intelligence 测量），文本价目 $4/$20、$3/$15、$1.50/$7.50 与各档模型权限未变；DeepSeek 自 12-14 无新公告，峰谷价未变；Z.ai 仍是 11-23 GLM-5.4，$1.4/$0.26/$4.4 与 Coding Lite $12.6 / Pro $56 / Max $117.6（官网 $18 起，折 30%）未变；Kimi 仍是 K3.1 Pro（$2/$10，Highspeed $4/$20）、K3 $3/$15，五档与旧版存量规则未变（12-04 只是游戏行业方案）；MiMo 仍 V2.6 系列（Pro $0.435/$0.87、Flash $0.14/$0.28），Token Plan 四档 $6/$16/$50/$100 与 4.1B/11B/38B/82B Credits 未变；xAI `grok-4.7` 仍 $2/$6、500K 上下文（12-14 只新增 429 `slow_down` 限流），X Subscription 五档 $0/$8/$30/$100/$200（4×/15×/50× 共用周额度）、旧 SuperGrok 保留、API 单独计费均未变。
- **来源**：[OpenAI — Bringing Chat and Work together in ChatGPT](https://help.openai.com/en/articles/20001733) · [OpenAI — ChatGPT release notes（12-14）](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [OpenAI — API 定价](https://developers.openai.com/api/docs/pricing) · [AA — Changelog](https://artificialanalysis.ai/changelog) · [AA — Mistral 5 Flash](https://artificialanalysis.ai/models/mistral-5-0-flash) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models) · [AA v5.0.2 方法](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [Anthropic — 定价](https://www.anthropic.com/pricing) · [Gemini API release notes](https://aistudio.google.com/docs/changelog) · [Gemini 模型权限帮助页](https://support.google.com/gemini/answer/18648722) · [DeepSeek — Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [Kimi — 模型定价](https://platform.kimi.ai/docs/pricing/chat) · [MiMo — Token Plan](https://mimo.mi.com/docs/zh-CN/tokenplan) · [xAI — Grok models](https://docs.grok.com/developers/models) · [xAI — X Subscription 定价](https://docs.grok.com/x-subscription/pricing)

## 2026-12-16 Gemini Titanium 以受限 Fairwind Beacon 档位发布（无公开 API 与单价、AA 无测量；模型行零改动）

AA Intelligence Index 仍为 **v5.0.2**，`current` 点维持 **71 个**，能力与任务成本本轮**一个都没动**（`data.js` 坐标与 `updated` 日期均未变）。本轮唯一新增项是 Google 的受限网络安全模型，**不进主图、不建待测行、不动 Plan 表**。

- **官方（Google DeepMind，2026-12-16，美国，Fairwind Program）**：Gemini Titanium 定位于网络防御（漏洞发现、验证、修补与红队测试），**只向通过额外审核的伙伴开放**，入口是 Fairwind Program 新增的 **Fairwind Beacon** 档位；Gemini Developer API 的模型列表仍只有 `gemini-4-carbon / gemini-4-neon / gemini-4-hydrogen`，没有 Titanium 的公开模型 ID，**token 单价未公布**。
- **为什么不建点**：无公开 API、无单价、AA 无任何 Intelligence Index 或 Cost per Task 测量。厂商自述（Chrome 侧 140 个未知漏洞、Wiz Red Agent 15 分钟打通路径）属厂商自测，不能当纵轴分；按「只画同版成对实测」既不插值也不估成本。处理方式与 GPT-6 Cyber（Daybreak 限定）、Claude Mythos 5.2（需 Cyber / Life Sciences 验证）一致：只在 README 记观察项。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**（≥48 门槛下最低实测成本）；开放权重性价比仍 **MiMo V2.6 Pro 30 / $0.26**（指数最高的开放权重仍是 Kimi K3.1 Pro 47 / $3.68）。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变。
- **同日核验的无变化项**：AA 未换版（方法页与榜单标识仍为 v5.0.2；12-15/12-16 的 changelog 只有 Verda、Baseten、PrimaLabs、CoreWeave 等 provider 性能结果，没有新模型测量），关键点与 `data.js` 逐项一致（DeepSeek 1214 Max 41/$0.86、GPT-6.3 Astra 43–64 / $0.39–$18.53、GLM-5.4 31–42 / $2.71–$5.08、MiniMax-M4 40–47 / $1.32–$1.81、Ling 3.2 Flash 33/$0.76、Fable 5.2 Max 65、Grok 4.7 XHigh 35/$12.43、Gemini 4 Neon XHigh 62/$6.44、Carbon High 60/$7.76）；OpenAI 价目 `gpt-6.3-astra` **$8/$40**、`gpt-6.2-sol` **$2/$10**、`gpt-6.1-terra` **$1/$5**、`gpt-6-luna` **$0.10/$0.50** 与 Ultrafast 促销 3×（至 2027-02-28、之后 6×）未变，12-15 起停止受理新的自助微调任务（不影响主表 API 模型）；Anthropic 最新仍是 11-09 Fable 5.2 / Mythos 5.2，$8/$40、Fast $16/$80、Pro $20 / Max $100 / Ultra $200 未变，12-15/12-16 只有风险报告更新、评估政策原则与滥用处置公告；DeepSeek 1214 调用名、1M 上下文与峰谷价（$0.15/$0.30 输入、$0.60/$1.20 输出）未变；Z.ai 最新仍是 11-23 的 GLM-5.4（GLM-5.5 未发布），$1.4/$0.26/$4.4 与 Coding Lite $12.6 / Pro $56 / Max $117.6 促销价未变；Kimi 仍是 K3.1 Pro（$2/$10，Highspeed $4/$20），Go/Plus/Pro/Max/Ultra 与旧版存量规则未变，K3.2 仅传闻无官方页；MiMo 仍是 V2.6 系列（Pro $0.435/$0.87、Flash $0.14/$0.28），Token Plan 四档 $6/$16/$50/$100 未变，MiMo-V3 只有架构预告；xAI `grok-4.7` 仍 **$2/$6**（≥200K 为 $4/$12），X Subscription 五档 **$0/$8/$30/$100/$200**、4×/15×/50× 共用周额度、旧 SuperGrok 可保留、API 单独计费均未变。
- **来源**：[Google — Gemini Titanium（12-16）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/) · [Fairwind Program](https://deepmind.google/fairwind-program/) · [Gemini API 模型列表](https://aistudio.google.com/docs/models) · [AA — Changelog](https://artificialanalysis.ai/changelog) · [AA — Models / Releases（v5.0.2）](https://artificialanalysis.ai/models/releases) · [AA 榜单](https://artificialanalysis.ai/leaderboards/models) · [OpenAI — API 定价](https://developers.openai.com/api/docs/pricing) · [Anthropic — News](https://www.anthropic.com/news) · [DeepSeek — Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/) · [Z.ai — 定价](https://docs.z.ai/guides/overview/pricing) · [Kimi — 资讯](https://www.kimi.com/news/) · [MiMo — 模型更新](https://mimo.mi.com/docs/zh-CN/updates/model) · [xAI — X Subscription 定价](https://docs.grok.com/x-subscription/pricing)

## 2026-12-15 现行模型与历史数据分层

- [DeepSeek V4.1 Flash 1214](https://api-docs.deepseek.com/news/news261214/) 已上线；[AA 已实测 Max](https://artificialanalysis.ai/models/deepseek-v4-1-flash) 为 41 / $0.86。1017 仅保留在历史开关内；订阅结果不沿用。LiveBench 结果单列，不混入 AA。
- [GPT-6.3 Astra Persistent](https://developers.openai.com/api/docs/models/gpt-6.3-astra) 独立于五档固定 effort，取 [AA 的 63 / $18.53](https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence)，不等同 Ultra，不加经验倍率。6.2 Astra 继续保留于历史开关（AA 弃用，不等于 API 停止）。
- 纳入 [Ling 3.2 Flash](https://artificialanalysis.ai/models/ling-3-2-flash)（33 / $0.76）及 [MiniMax-M4](https://artificialanalysis.ai/providers/minimax/)（五档，Max 47 / $1.74），均为 AA v5.0.2 配对实测。开放权重推荐改为低成本的 MiMo V2.6 Pro；前沿性价比与绝对能力推荐不变。以下早前快照保留原推荐作历史记录。

## 2026-12-15 DeepSeek 升级 V4.1-Flash-1214、Gemini 4 Argon 今日 shutdown；AA 重测 GPT-6 Luna 全线任务成本（基准改 $0.20，AA v5.0.2 不变）

> 较早的历史快照：1214 后续已获 AA Max 实测，以下旧状态及推荐不代表当前榜。

AA Intelligence Index 仍为 **v5.0.2**，本轮**没有换版**。`current` 点由 **68 降至 66**：Gemini 4 Argon 两档（High 51 / $7.06、Medium 48 / $8.63）因官方 shutdown 转 `deprecated`（默认隐藏）；其余点里只有 GPT-6 Luna 六档的**任务成本**按 AA 新一轮重测更新，能力指数一个都没动。主图最高点仍是 Fable 5.2 Max 65，归一化分母不变。

- **官方（DeepSeek，2026-12-14，全球，Web / App / API）**：`deepseek-flash` 升级为 **DeepSeek-V4.1-Flash-1214**（NVIDIA + Ascend 950DT 联合训练，权重已上 Hugging Face）。调用名、1M 上下文与峰谷价全部不变：缓存命中 **$0.006 / $0.003**、非缓存输入 **$0.30 / $0.15**、输出 **$1.20 / $0.60**（峰 / 谷）。新增 Computer Use 与并行工具调用；厂商自报 Terminal-Bench 4.1 **61.1**、Terminal-Bench-Science 0.1 **46.5**、OSWorld V2.1 **83.3**（离线子集）——厂商自测，不是 AA 测量，不进纵轴。
- **AA 口径（未测就不造点）**：AA 尚无 1214 的模型页（`/models/deepseek-v4-1-flash-1214` 返回 404），榜单也没有 1214 条目。因此 1017 的 Non-reasoning **19 / $0.43**、High **29 / $0.46**、Max **32 / $0.60** 保持为「最后一次同版实测」，1214 取得独立配对测量后再替换；1214 先进「待测」表（N/A），不用厂商分数或旧值顶替。
- **官方（Google，2026-12-15 生效，API + AI Studio）**：`gemini-4-argon` 的 shutdown 今日落地——AI Studio 不再可选，所有 `gemini-4-argon` 请求自动路由到 `gemini-4-carbon` 并按 Carbon 费率（$4/$20）计费。本轮把 Argon 两档转 `deprecated`、默认隐藏；同档能力请看 Carbon High **60 / $7.76**。
- **AA 重测（同版，非换版）**：GPT-6 Luna 六档任务成本整体改数——None **$0.07 → $0.0985**、Low **$0.01 → $0.0056**、Medium **$0.04 → $0.0459**、High **$0.07 → $0.0845**、XHigh **$0.10 → $0.14**、Max **$0.15 → $0.20**；指数不变（9 / 10 / 18 / 21 / 23 / 28），单价仍是 $0.10 / $0.50，变化来自 AA 每任务 token 计量的更新。**基准同步改为 $0.20/task**（Luna Max 仍严格 1×），其它模型的绝对成本一个都没动，横轴倍率按新基准整体重算（Sol Medium 由 ≈2.32× 变 ≈1.74×）。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**（≥48 门槛下最低实测成本，Argon 退场不影响该点）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 · Max 32 / $0.60**（1214 待 AA 实测后再评估）。Plan 推荐不变。
- **观察项**：OpenAI 自 **12-15** 起不再接受新的自助微调任务（不影响主表 API 模型与其价目）；Google 12-11 公告 Gemini 4 缓存计费自 **2027-01-12** 起调整（cache 写入按输入价 1.25×，95% 读取折扣改为默认 5 分钟 TTL），尚未生效，不影响本轮点位。
- **同日核验的无变化项**：AA 榜单 19 个关键点逐项与 `data.js` 比对，除 Luna 外 **0 处偏差**（Fable 5.2 Max 65/$26.54、Astra Max 64/$6.13、Neon XHigh 62/$6.44、Carbon High 60/$7.76、Opus 5.5 Max 59/$10.04、Sol Max 57/$1.01 与 Medium 52/$0.41、Sonnet 5.5 Max 55/$10.02、Hydrogen XHigh 54/$3.16、Terra Max 51/$0.96、Argon High 51/$7.06、Kimi K3.1 Pro 47/$3.68、GLM-5.4 Max 42/$5.08、Haiku 5.5 Max 37/$1.87、Grok 4.7 XHigh 35/$12.43、DeepSeek 1017 Max 32/$0.60、MiMo Pro 30/$0.26、MiMo Flash 27/$0.13、GLM-5.3 Flash Max 28/$0.58），榜单仍称 Kimi K3.1 Pro 为最高开放权重模型（47）；OpenAI 12-11 后无新模型，`gpt-6.3-astra` $8/$40、`gpt-6.2-sol` $2/$10、`gpt-6.1-terra` $1/$5、`gpt-6-luna` $0.10/$0.50 与 Ultrafast 3×（至 2027-02-28、之后 6×）未变；Anthropic 最新仍是 11-09 Fable 5.2 / Mythos 5.2（$8/$40、Fast $16/$80），Opus 5.5 $4/$20、Sonnet 5.5 $2/$10、Haiku 5.5 价目未变（AA 仍按其评测任务按 $0.50/$2.50 计，见 12-12 节），12-15 只有 IPO 定价公告；Google 12-10 只发 Gemini Transcribe 1 / Transcribe Live 1（音频线，无 AA Intelligence 测量），文本价目 $4/$20、$3/$15、$1.50/$7.50 未变；Z.ai 最新仍是 11-23 的 GLM-5.4（GLM-5.5 未发布），$1.4/$0.26/$4.4 未变；Kimi 最新仍是 K3.1 Pro（12-04 只是游戏行业方案），$2/$10（Highspeed $4/$20）未变；MiMo 仍 V2.6 系列、Token Plan 四档未变；xAI `grok-4.7` 仍 $2/$6、500K 上下文，X Subscription 五档 $0/$8/$30/$100/$200 与 4×/15×/50× 共用周额度、旧 SuperGrok 保留、API 单独计费均未变。
- **来源**：[DeepSeek — V4.1-Flash-1214（12-14）](https://api-docs.deepseek.com/news/news261214/) · [DeepSeek — Change Log](https://api-docs.deepseek.com/updates/) · [DeepSeek — Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/) · [Google — Gemini deprecations（Argon 12-15）](https://aistudio.google.com/docs/deprecations) · [AA — GPT-6 Luna（重测 $0.20）](https://artificialanalysis.ai/models/gpt-6-luna) · [AA — DeepSeek V4.1 Flash 1017](https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models) · [AA v5.0.2 方法](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [OpenAI — API 定价](https://developers.openai.com/api/docs/pricing) · [Anthropic — News](https://www.anthropic.com/news) · [Gemini API release notes](https://aistudio.google.com/docs/changelog) · [Kimi 资讯](https://www.kimi.com/news/) · [MiMo 模型更新](https://mimo.mi.com/docs/zh-CN/updates/model) · [xAI — Grok models](https://docs.grok.com/developers/models)

## 2026-12-12 OpenAI GPT-6.3 Astra 发布、GPT-6.2 Astra 被 AA 标为弃用；AA 重测 Grok 4.7 与 Haiku 5.5 任务成本（AA v5.0.2 不变）

AA Intelligence Index 仍为 **v5.0.2**，本轮**没有换版**。`current` 点数维持 **68**：新增 GPT-6.3 Astra 五个档位，GPT-6.2 Astra 的五个档位由 `current` 转 `deprecated`（默认隐藏）。主图最高点仍是 Fable 5.2 Max 65，归一化分母不变。

- **官方（OpenAI，2026-12-11，全球，ChatGPT / Codex / API）**：`gpt-6.3-astra` 发布，接替 GPT-6.2 Astra 成为旗舰。API 单价不变：**$8/M 输入、$0.40/M 缓存输入、$40/M 输出**，Fast 模式 $16/$80；**输入超 272K 时整请求按 $16/$60 计**；1.05M 上下文、128K 最大输出、知识截止 2026-05-18。reasoning 档位 **low / medium / high / xhigh / max**（API 默认 medium），另有 persistent reasoning 模式（不给 effort、按时限推进），官方明说该模式与固定档位是两回事。支持 Fast、不支持 Ultrafast。**ChatGPT Plus / Pro / Business 的 Astra 用量提升为 GPT-6.2 时代的 3 倍**，即同价下可跑更多旗舰任务。
- **AA 第三方实测（2026-12-12 抓取，v5.0.2，6 个档位）**：low **43 / $0.39**、medium **57 / $1.01**、high **61 / $1.95**、xhigh **62 / $2.74**、max **64 / $6.13**、persistent **63 / $18.53**。前五档入图；persistent 是独立模式而非常规 effort 档，图上的 Reasoning 筛选器没有这个档位，暂不入主图，只在注记与本节记录。
- **弃用口径**：AA 已把 GPT-6.2 Astra 标为 deprecated（页面写 “OpenAI has launched a newer release, GPT-6.3 Astra”，重测频率降为 18 小时），但其 OpenAI API 条目仍是 Active、价格未变，因此本页只跟 AA 的生命周期标签转 `deprecated`，**不写成 API 下线**。
- **AA 重测（同版，非换版）**：Grok 4.7 三档任务成本大幅上调——Low **31 / $2.92 → $3.72**、High **35 / $6.18 → $9.39**、XHigh **35 / $7.77 → $12.43**（单价仍 $2/$6，是 AA 按每任务 10.4M 输入、105k 输出的实测重算）；Claude Haiku 5.5 五档由 **0.04 / 0.09 / 0.16 / 0.25 / 0.41** 更正为 **0.12 / 0.34 / 0.66 / 1.09 / 1.87**——旧值用的是官方 ≤100K 提示档单价（$0.10/$0.50），AA 的评测任务远超该边界、按 **$0.50/$2.50** 计，本轮改为与 AA 一致。两项都不改变任何锚点，只是把图上的成本改回真实值。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**（次高换成 GPT-6.3 Astra Max 64 / $6.13，约为其 1/4 成本）；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**（≥48 门槛下最低实测成本，Astra Medium 57 / $1.01 是次优新点）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 · Max 32 / $0.60**。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变，仅 OpenAI 三档的 Astra 用量按官方 3× 记入注记。
- **观察项**：Google 12-11 公告 Gemini 4 全系的 prompt cache 计费自 **2027-01-12** 起调整（cache 写入按输入价 1.25×，95% 读取折扣改为默认 5 分钟 TTL），尚未生效，不影响当前 AA 任务成本与图上点位。
- **同日核验的无变化项**：AA 榜单 18 个关键点逐项与 `data.js` 比对 **0 处偏差**（Fable 5.2 Max 65/$26.54、Neon XHigh 62/$6.44、Carbon High 60/$7.76、Opus 5.5 Max 59/$10.04、Sol Max 57/$1.01 与 Medium 52/$0.41、Sonnet 5.5 Max 55/$10.02、Hydrogen XHigh 54/$3.16、Terra Max 51/$0.96、Argon High 51/$7.06、Kimi K3.1 Pro 47/$3.68、DeepSeek 1017 Max 32/$0.60、MiMo Pro 30/$0.26、MiMo Flash 27/$0.13、GLM-5.4 Max 42/$5.08、GLM-5.3 Flash Max 28/$0.58、Luna Max 28/$0.15），榜单仍称 Kimi K3.1 Pro 为最高开放权重模型（47）；Anthropic 仍是 11-09 Fable 5.2 / Mythos 5.2（$8/$40、Fast $16/$80），Pro $20（年付 $17）/ Max $100（含 $100 API credits）/ Ultra $200（含 $200 API credits）与「Fable 在 Max 最多占周额度一半、Pro 走 usage credits」未变；Google 文本模型价目与 $4/$20、$3/$15、$1.50/$7.50 未变，12-10 只发 Gemini Transcribe 1 / Transcribe Live 1（音频线，无 AA Intelligence 测量），Argon 12-15 自动路由 Carbon 仍在日程上；DeepSeek `deepseek-flash` 峰谷价（$0.15/$0.30 输入、$0.60/$1.20 输出）与 1M 上下文未变；Z.ai 价目表 GLM-5.4 / GLM-5.3 仍 $1.4/$0.26/$4.4；Kimi K3.1 Pro 仍 $2/$10（Highspeed $4/$20），K3 $3/$15，K2 系列年底退役；MiMo 仍 V2.6 系列，Token Plan 四档未变；xAI `grok-4.7` 仍 $2/$6、500K 上下文，X Subscription 五档 $0/$8/$30/$100/$200 与 4×/15×/50× 共用周额度、旧 SuperGrok 保留、API 单独计费均未变。
- **来源**：[OpenAI — Introducing GPT-6.3 Astra（12-11）](https://openai.com/index/introducing-gpt-6-3-astra/) · [OpenAI — gpt-6.3-astra 模型页（档位、272K 阶梯价）](https://developers.openai.com/api/docs/models/gpt-6.3-astra) · [OpenAI — API 定价](https://developers.openai.com/api/docs/pricing) · [AA — GPT-6.3 Astra](https://artificialanalysis.ai/models/gpt-6-3-astra) · [AA — GPT-6.2 Astra（deprecated）](https://artificialanalysis.ai/models/gpt-6-2-astra) · [AA — Grok 4.7](https://artificialanalysis.ai/models/grok-4-7) · [AA — Claude Haiku 5.5](https://artificialanalysis.ai/models/claude-haiku-5-5) · [Anthropic — Claude Haiku 5.5 定价](https://www.anthropic.com/claude-haiku-5-5) · [Gemini API release notes（12-11 缓存计费）](https://aistudio.google.com/docs/changelog) · [AA v5.0.2 方法](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

## 2026-12-08 AA 补齐 DeepSeek 1017 非推理档与 GLM-5.4 Low / High 实测，Grok 4.6 取到同版配对数据（AA v5.0.2 不变）

AA Intelligence Index 仍为 **v5.0.2**（方法页版本历史最新条目仍是 5.0.2，2026-11 起生效），本轮**没有换版**。主图由 **65 个 `current` 点增至 68 个**：DeepSeek 1017 新增 Non-reasoning 一点、GLM-5.4 新增 Low 与 High 两点；已被 AA 标为 deprecated 的 Grok 4.6 补入 XHigh 一点（默认隐藏）。既有 65 个点的数值零改动。

- **AA 第三方实测（2026-12-08 抓取自各模型页与 releases 列表）**：`DeepSeek V4.1 Flash 1017 (non-reasoning)` = **19 / $0.43**；`GLM-5.4 (low)` = **31 / $2.71**、`GLM-5.4 (high)` = **36 / $3.30**（max 仍 42 / $5.08）；`Grok 4.6 (xhigh)` = **31 / $4.68**。每条都是 AA 各自的指数 + 任务成本配对实测，没有插值，也没有用官方 benchmark 填充。
- **为什么以前没画**：GLM-5.4 在 12-05 只有默认 max 一档配对实测（当时 low / high 无成本数据）；DeepSeek 1017 只有 High / Max 两档；Grok 4.6 在 v5 早期为 N/A 且已被 Grok 4.7 取代，整族移除。AA 现在给出了这些档位的配对数据，按「只画实测」补点，不改任何既有坐标。
- **状态口径**：AA 模型页现在把 Grok 4.6 标为 deprecated（superseded by Grok 4.7，重测频率降为 18 小时），本页按既有约定写入 `deprecated` 并默认隐藏；它的 Low / Medium / High 无配对任务成本，不补点。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**（≥48 门槛下最低实测成本）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 · Max 32 / $0.60**。新增点最高为 GLM-5.4 max 的 42，低于 48 门槛，DeepSeek 19 与 Grok 4.6 31 同样不参与取点；Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变。
- **同日核验的无变化项**：AA 榜单仍称 Kimi K3.1 Pro 为最高开放权重模型（47）；OpenAI 12-02~12-06 只发产品功能与 SDK（dots 扩区、Composer predictions、Tax Checkup、Java/Go SDK），`gpt-6.2-astra` $8/$40、`gpt-6.2-sol` $2/$10 未变，12 月合并 token 额度仍未公布数额；Anthropic 最新仍为 11-09 Fable 5.2 / Mythos 5.2（$8/$40、Fast $16/$80），12-02~12-05 只有后量子密码联合声明与 IPO 完成公告；Google 12-01 起 Argon / Carbon 按 $4/$20 标准价计费、Argon 12-15 自动路由 Carbon（前几轮已记录），12-02 发布的 Gemini 4 Live / Live Translate 属语音线，无 AA Intelligence 测量；DeepSeek `deepseek-flash` 峰谷价（$0.15/$0.30 输入、$0.60/$1.20 输出）与 1M 上下文未变；Z.ai GLM-5.4 仍 $1.4/$0.26/$4.4、Coding Plan 周额度为 GLM-5.3 的 1.5×；Kimi K3.1 Pro 仍 $2/$10（Highspeed $4/$20）、五档套餐未变，K2 系列年底退役不涉主表；MiMo 仍 V2.6 系列，Token Plan 四档 $6/$16/$50/$100 未变；xAI 最新模型仍为 9-21 Grok 4.7（$2/$6、500K 上下文、默认 high effort），X Subscription 五档 $0/$8/$30/$100/$200 与 1×/4×/15×/50× 共用周额度未变。
- **来源**：[AA — DeepSeek V4.1 Flash 1017（non-reasoning 19 / $0.43）](https://artificialanalysis.ai/models/deepseek-v4-1-flash-1017) · [AA — GLM-5.4（low / high / max）](https://artificialanalysis.ai/models/glm-5-4) · [AA — Grok 4.6（deprecated，31 / $4.68）](https://artificialanalysis.ai/models/grok-4-6) · [AA — Grok 4.7](https://artificialanalysis.ai/models/grok-4-7) · [AA releases 列表](https://artificialanalysis.ai/models/releases) · [DeepSeek — Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing) · [xAI — Grok models & pricing](https://docs.grok.com/developers/models) · [AA v5.0.2 方法与版本历史](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

## 2026-12-06 Google 官方把订阅模型权限改成 Gemini 4 命名，xAI 的 Cursor 更名 Grok Build（AA v5.0.2 不变，模型行零改动）

AA Intelligence Index 仍为 **v5.0.2**；主图 65 个 `current` 点的能力与任务成本本轮**一个都没动**。本轮实质变化都在 Plan 层：Google 的订阅页与对比表已把各档可用模型改写为 Gemini 4 系列，xAI 把 Cursor 并入 Grok Build 品牌。

- **官方（Google，美国，Gemini App / Antigravity / Search AI Mode，2026-11 起的订阅页与帮助页口径，12-06 抓取）**：模型权限按档位重写——**无 AI Plan 只有 Auto**（系统在 Hydrogen 与轻量模型之间自动选择并自动定思考档）；**AI Plus $4.99 含 Gemini 4 Hydrogen**；**AI Pro $19.99 含 Hydrogen + Neon**（官方措辞 "Gemini 4 Neon for deeper analysis"，Neon 自 11-18 取代 Argon 在 App 中的位置）；**Ultra 5x $99.99 / 20x $199.99 含 Hydrogen + Neon + Carbon**，Carbon 为 Ultra 专属（"for coding & complex work"）。用量口径：Plus / Pro 分别为无 AI Plan 的 2× / 4×，Ultra 两档为 AI Pro 的 5× / 20×。
- **为什么要改**：Plan 表此前仍写「Plus = Flash-Lite + Flash」「Pro 支持 4 Argon」「Ultra 可用 Argon」，是 Gemini 3 代与 Argon 尚在 App 时的记录。Google 官方页面现在两者都不再提，若继续照旧写会与官方权益直接矛盾。**本轮只改 Plan 注记与页面文案，`models` 数组与所有坐标零改动**——模型能力/成本仍全部来自 AA 实测。
- **官方（xAI，2026-11-30）**：Cursor 更名为 **Grok Build**（桌面 App + 终端 TUI，内核沿用 Cursor 的 agent harness 与第三方模型，IDE 与会话体验不变；产品线统一为 Grok / Grok Build / Grok Bot / Grok API / Grok Origin）。X Subscription 五档价格、4×/15×/50× 共用周额度、Grok Bot 仅 Premium 及以上、旧 SuperGrok 可保留、API 单独计费**均未变**，只是「Cursor」在套餐文案里改称 Grok Build。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**（≥48 门槛下最低实测成本）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 · Max 32 / $0.60**。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变；Google 各档价格未变，只是权益命名对齐官方。
- **同日核验的无变化项**：AA 未换版（方法页标题仍为 v5.0.2，最新版本条目仍是 5.0.2），榜单 19 个关键点逐项与 `data.js` 比对 **0 处偏差**（Fable 5.2 Max 65/$26.54、GPT-6.2 Astra Max 62/$4.00、Neon XHigh 62/$6.44、Carbon High 60/$7.76、Opus 5.5 Max 59/$10.04、Sol Max 57/$1.01 与 Medium 52/$0.41、Sonnet 5.5 Max 55/$10.02、Hydrogen XHigh 54/$3.16、Terra Max 51/$0.96、Argon High 51/$7.06、Kimi K3.1 Pro 47/$3.68、Haiku 5.5 Max 37/$0.41、Grok 4.7 XHigh 35/$7.77、DeepSeek 1017 Max 32/$0.60、MiMo Pro 30/$0.26、MiMo Flash 27/$0.13、GLM-5.3 Flash Max 28/$0.58、GLM-5.4 Max 42/$5.08、Luna Max 28/$0.15），榜单仍称 Kimi K3.1 Pro 为最高开放权重模型（47）。OpenAI 12-04 只发 Composer predictions（不计入用量），`gpt-6.2-astra` $8/$40、`gpt-6.2-sol` $2/$10 与 API 页一致，Ultrafast 3×（至 2027-02-28）/之后 6× 未变；Anthropic 最新仍是 11-09 Fable 5.2 / Mythos 5.2（$8/$40，Fast $16/$80，Pro $20 / Max $100 / Ultra $200），官网置顶只是同一篇 11-09 文章的列表刷新，平台侧仅 Terrafom provider 与 Managed Agents on Bedrock 等工具链发布；Google 12-02 至 12-04 另发 Gemini 4 Live / Live Translate（Live API 语音线，无 AA Intelligence 测量）与 Gemini 4 系列 SSD 持久隐式缓存（不加收存储费），文本模型与 $4/$20、$3/$15、$1.50/$7.50 价目未变；DeepSeek 最新公告仍为 11-13，峰谷价（$0.15/$0.30 输入、$0.60/$1.20 输出）未变；Z.ai 价目表 GLM-5.4 / GLM-5.3 均 $1.4/$0.26/$4.4；Kimi K3.1 Pro 仍 $2/$10（Highspeed $4/$20）与五档中国区套餐未变；MiMo 仍 V2.6 系列，Token Plan 四档 $6/$16/$50/$100（4.1B/11B/38B/82B credits）与扣除表（Pro 300/600、Flash 100/200、UltraSpeed 3000/6000 credits per token）未变；xAI API 侧 `grok-4.7` 仍 $2/$6（≥200K 为 $4/$12），`grok-4.6` 同价但 AA v5 仍 N/A。
- **来源**：[Google — Gemini 订阅页（Plus Hydrogen / Pro Neon / Ultra Carbon）](https://gemini.google/subscriptions/) · [Google — AI plans 对比表（各档模型权限）](https://one.google.com/about/google-ai-plans/) · [Google — About Gemini models（按套餐列可用模型）](https://support.google.com/gemini/answer/18648722?hl=en) · [xAI — Cursor is now Grok Build（11-30）](https://grok.com/news/cursor-is-now-grok-build) · [xAI — The X Subscription](https://grok.com/news/x-subscription) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models) · [AA v5.0.2 方法与版本历史](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

## 2026-12-05 Z.ai GLM-5.4 取得首个 AA v5.0.2 实测（42 / $5.08），GLM-5.3 被 AA 标为 deprecated

AA Intelligence Index 仍为 **v5.0.2**（方法页标题未变）。主图由 **66 个 `current` 点变为 65 个**：新增 GLM-5.4 Max 一点，GLM-5.3 的 Low / Max 两点由 `current` 转 `deprecated`（默认隐藏），其余 64 个点数值零改动。

- **AA 第三方实测（2026-12-05 抓取榜单与模型页）**：`GLM-5.4 (max)` = **42 / $5.08**，Time per Task 14.9 min、输出 123M tokens（明显 verbose）。AA 只给出**默认 max 一个档位**的独立任务成本，没有 low / high 的配对实测，因此不补第二、第三个点。AA 把 GLM-5.4 标为 **proprietary**，与官方「权重待安全评估后再开放」一致。
- **官方（Z.ai 开发者文档；11-23 发布，12-02 起按量 Model API）**：$1.4/M 输入、$0.26/M 缓存命中、$4.4/M 输出；`reasoning_effort` 支持 low / high / max（默认 max）；1M 上下文、128K 最大输出、原生视觉；GLM Coding Plan 全档可用，周额度为 GLM-5.3 的 1.5×。单价与 GLM-5.3 完全相同，因此 42 对 32 是**同价位的纯能力提升**，也是本轮唯一值得进图的理由。
- **状态变更**：AA 的 GLM-5.3 模型页现已写明「This model is deprecated… Z AI has launched a newer release, GLM-5.4」，重测频率由 6 小时降为 18 小时；分数 32 / $5.01 未变，Z.ai 仍以 $1.4/$4.4 售卖。本页按既有约定（AA 标 deprecated 即转 `deprecated`、默认隐藏，数值保留最后一次同版实测）处理这两档，与 GPT-6.1 Sol、GPT-6 Astra、Fable 5.1、Gemini 3.8 Flash 的处理方式一致。「待测」表随之清空。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**（≥48 门槛下最低实测成本）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 · Max 32 / $0.60**（API 口径最低价仍是 MiMo V2.6 Pro 30 / $0.26）。GLM-5.4 指数 42 低于 48 门槛，不参与性价比取点；GLM-5.3 转 deprecated 后不影响任何锚点；Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变。
- **同日核验的无变化项**：其余 18 个关键点逐项与 `data.js` 比对 **0 处偏差**（Fable 5.2 Max 65/$26.54、GPT-6.2 Astra Max 62/$4.00、Neon XHigh 62/$6.44、Carbon High 60/$7.76、Opus 5.5 Max 59/$10.04、Sol Max 57/$1.01 与 Medium 52/$0.41、Sonnet 5.5 Max 55/$10.02、Hydrogen XHigh 54/$3.16、Terra Max 51/$0.96、Argon High 51/$7.06、Kimi K3.1 Pro 47/$3.68、Haiku 5.5 Max 37/$0.41、Grok 4.7 XHigh 35/$7.77、DeepSeek 1017 Max 32/$0.60、MiMo Pro 30/$0.26、MiMo Flash 27/$0.13、GLM-5.3 Flash Max 28/$0.58、Luna Max 28/$0.15）。OpenAI 12-03 只发 Health alerts（API 侧）与 Tax Checkup / 插件内编辑（ChatGPT 侧），`gpt-6.2-astra` $8/$40、`gpt-6.2-sol` $2/$10 未变；Anthropic 最新仍是 11-09 Fable 5.2 / Mythos 5.2（$8/$40，Fast $16/$80，Pro $20 / Max $100 / Ultra $200），官网 12-05 的置顶只是同一篇 11-09 文章的列表刷新；Google 12-02 至 12-04 只发 Gemini 4 Live / Live Translate（Live API 语音线，无 AA Intelligence 测量）、mid-conversation system instructions（Interactions API 预览）与 Gemini 4 系列 SSD 持久隐式缓存（不加收存储费），文本模型与 $4/$20、$3/$15、$1.50/$7.50 价目未变；DeepSeek `deepseek-flash` 峰谷价（$0.15/$0.30 输入、$0.60/$1.20 输出）未变；Kimi K3.1 Pro $2/$10（Highspeed $4/$20）与中国区套餐未变；MiMo V2.6 系列价目与 Token Plan 四档未变；xAI 最新仍为 9-21 Grok 4.7（$2/$6，≥200K 为 $4/$12），X Subscription 五档 $0/$8/$30/$100/$200 与 4×/15×/50× 共用周额度未变。
- **来源**：[AA — GLM-5.4 模型页（42 / $5.08，proprietary）](https://artificialanalysis.ai/models/glm-5-4) · [AA — GLM-5.3 模型页（deprecated 标记）](https://artificialanalysis.ai/models/glm-5-3) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models) · [Z.ai — GLM-5.4 文档](https://docs.z.ai/guides/llm/glm-5.4) · [Z.ai — 官方定价](https://docs.z.ai/guides/overview/pricing) · [Gemini API release notes](https://aistudio.google.com/docs/changelog)

## 2026-12-04 Google 宣布 Gemini 4 Argon 于 12-15 弃用并自动路由到 Carbon（AA v5.0.2 不变，模型行零改动）

AA Intelligence Index 仍为 **v5.0.2**，66 个 `current` 点的能力与任务成本本轮**一个都没动**（`data.js` 的坐标数值零改动）；本轮实质变化是 **Google 在 12-01 把 `gemini-4-argon` 标为弃用**并给出自动路由日期，这直接改变该模型 ID 的可用范围与计费归属。

- **官方（2026-12-01，Gemini API release notes 与弃用表两处一致，美国）**：`gemini-4-argon` 已弃用；**2026-12-15 起**在 Google AI Studio 不再可选，所有对 `gemini-4-argon` 的 API 请求**自动路由到 `gemini-4-carbon` 并按 Gemini 4 Carbon 费率计费**。两者共用同一 API schema 与速率限制，Standard / Batch / Flex / Priority 费率一致（Standard $4/M 输入、$20/M 输出）。官方特别提示：Carbon 在复杂任务上会多花 thinking tokens，**输出花费与单请求延迟可能上升**，迁移前应复核 `thinking_level`、`max_output_tokens` 与客户端超时；也可以直接改用 `gemini-4-neon` 换取更快响应。
- **为什么不改坐标**：AA 仍把 Argon High / Medium 当作 v5.0.2 的现行实测点（51 / $7.06、48 / $8.63，$4/$20 标准价口径），模型在 12-15 前仍可调用。按「只画同版成对实测」不提前删点、不插值、不改成本；本轮只把弃用日期与路由后果写进 `data.js` 注记、页面 Argon 卡与本节。**12-15 当天**须复核 AA 的生命周期与实测状态，决定是否转 `deprecated`——不转的话页面会与「AI Studio 已不可选」的事实脱节。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**（≥48 门槛下最低实测成本）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 · Max 32 / $0.60**。Argon High 即便按 $7.06 也是 Sol Medium 的约 17 倍，不参与任何锚点；Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变。
- **同日核验的无变化项**：AA 未换版（方法页标题仍为 v5.0.2），19 个关键点逐项与 `data.js` 比对 **0 处偏差**（Fable 5.2 Max 65/$26.54、GPT-6.2 Astra Max 62/$4.00、Neon XHigh 62/$6.44、Carbon High 60/$7.76、Opus 5.5 Max 59/$10.04、Sol Max 57/$1.01 与 Medium 52/$0.41、Hydrogen XHigh 54/$3.16、Terra Max 51/$0.96、Argon High 51/$7.06、Kimi K3.1 Pro 47/$3.68、Sonnet 5.5 Max 55/$10.02、Haiku 5.5 Max 37/$0.41、Grok 4.7 35/$7.77、DeepSeek 1017 Max 32/$0.60、MiMo Pro 30/$0.26、MiMo Flash 27/$0.13、GLM-5.3 Max 32/$5.01、Luna Max 28/$0.15）。OpenAI 12-02/12-03 只发 ChatGPT 功能（dots 扩区、插件内直接编辑、Tax Checkup），`gpt-6.2-astra` $8/$40、`gpt-6.2-sol` $2/$10 与 API 页一致，Ultrafast 3×（至 2027-02-28）/之后 6× 未变；Anthropic 最新仍为 11-09 Fable 5.2 / Mythos 5.2，$8/$40、Fast $16/$80、Pro $20（年付 $17）/ Max $100 / Ultra $200 与「Fable 在 Max 最多占周额度 50%、Pro 需 usage credits」一致；Google 12-02 发布的 **Gemini 4 Live 与 Gemini 4 Live Translate** 属 Live API 语音产品线，无 AA Intelligence 测量，不进主图；12-01 的 `gemini-2.5-pro` → `gemini-3.8-flash`、`gemini-2.5-flash` → `gemini-3.5-flash-lite` 自动路由不涉及主表模型；DeepSeek 最新公告仍为 11-13，峰谷价（$0.15/$0.30 输入、$0.60/$1.20 输出）与 11-18 起服务端搜索/抓取不再单独收请求费的口径未变（不影响任务成本）；Z.ai 价目表 GLM-5.4 仍为 $1.4/$0.26/$4.4、无 AA 测量（`/models/glm-5-4` 仍 404）；Kimi K3.1 Pro 仍 $2/$10（Highspeed $4/$20），Go/Plus/Pro/Max/Ultra 与旧版存量规则未变；MiMo 仍 V2.6 系列，Token Plan 四档与 11-19 UltraSpeed 政策未变；xAI 最新仍为 Grok 4.7（$2/$6，≥200K 为 $4/$12），X Subscription 五档 $0/$8/$30/$100/$200、4×/15×/50× 共用周额度、Grok Bot 仅 Premium 及以上、旧 SuperGrok 保留、API 单独计费均未变。
- **来源**：[Gemini API release notes（12-01 Argon 弃用）](https://aistudio.google.com/docs/changelog) · [Gemini 弃用表（Argon 生效 12-15，自动路由 Carbon）](https://aistudio.google.com/docs/deprecations) · [Gemini 4 Carbon 模型页](https://aistudio.google.com/docs/models/gemini-4-carbon) · [Gemini Developer API 定价](https://aistudio.google.com/docs/pricing) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models) · [AA v5.0.2 方法](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [OpenAI ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)

## 2026-12-03 Z.ai GLM-5.4 按量 Model API 开放并公布单价（AA v5.0.2 不变，模型行零改动）

AA Intelligence Index 仍为 **v5.0.2**，主图 66 个 `current` 点的能力与任务成本**一个都没动**；本轮实质变化是 **GLM-5.4 从「仅 GLM Coding Plan 可用、无 token 单价」转为「按量 Model API 开放并公布价格」**，同时纠正 11-26 与 12-01 两处「API 待开放 / 未公布单价」的记录。

- **官方（2026-12-02 更新的 Z.ai 开发者文档，`docs.z.ai`）**：价目表 Latest Models 已列入 **GLM-5.4：$1.4/M 输入、$0.26/M 缓存命中、$4.4/M 输出**（与 GLM-5.3 同价，缓存存储限时免费）；模型页与迁移指南给出 `glm-5.4` 调用方式：1M 上下文、128K 最大输出、强制 thinking，`reasoning_effort` 支持 **low / high / max（默认 max）**。官方未单独发布公告页，价格与调用方式以文档为准。
- **额度侧不变**：GLM Coding Plan 全档仍可用 GLM-5.4，周额度为 GLM-5.3 的 **1.5×**；计划内 credits 与按量 token 计费是两套单位，不互相换算，也不折算成「$/任务」。
- **为什么不进主图**：AA 仍**没有任何 GLM-5.4 测量**（`artificialanalysis.ai/models/glm-5-4` 返回 404），没有同版能力／任务成本的配对。按「只画实测」规则不造点、不插值，只更新「待测」登记中的价格与 API 状态。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 · Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol · Medium 52 / $0.41**（≥48 门槛下最低实测成本）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 · Max 32 / $0.60**（API 口径最低价仍是 MiMo V2.6 Pro 30 / $0.26）。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变——GLM-5.4 有官方单价但无实测，不能参与性价比取点。
- **同日核验的无变化项**：AA 未换版，19 个关键点与 `data.js` 逐项比对 0 处偏差，榜单仍称 Kimi K3.1 Pro 为最高开放权重模型；OpenAI 无新模型，`gpt-6.2-astra` $8/$40、`gpt-6.2-sol` $2/$10 与 API 页一致，Ultrafast 3×（至 2027-02-28）／之后 6× 未变；Anthropic 仍停在 11-09 Fable 5.2 / Mythos 5.2，$8/$40、Fast $16/$80、Pro $20 / Max $100 / Ultra $200 未变；Google Gemini 4 四款价与弃用表未变（Argon/Carbon 12-01 起 $4/$20 已在 12-01 记录）；DeepSeek 最新公告仍为 11-13，`deepseek-flash` 峰谷价未变；Kimi K3.1 Pro 仍 $2/$10、Highspeed $4/$20；MiMo 仍 V2.6 系列，Token Plan 四档与 11-19 UltraSpeed 政策未变；xAI 最新仍 Grok 4.7（$2/$6），X Subscription 五档 $0/$8/$30/$100/$200、共用周额度与旧 SuperGrok 保留规则未变。
- **来源**：[Z.ai 文档 — 定价（GLM-5.4 $1.4 / $0.26 / $4.4）](https://docs.z.ai/guides/overview/pricing) · [Z.ai 文档 — GLM-5.4 概览](https://docs.z.ai/guides/llm/glm-5.4) · [Z.ai 文档 — 迁移到 GLM-5.4（reasoning_effort low/high/max）](https://docs.z.ai/guides/overview/migrate-to-glm-new) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models) · [AA — GLM-5.4 无页面（404）](https://artificialanalysis.ai/models/glm-5-4)

## 2026-12-01 Gemini 4 Argon / Carbon 引导价到期转为标准价（AA v5.0.2 不变，模型行零改动）

AA Intelligence Index 仍为 **v5.0.2**，主图 66 个 `current` 点的能力与任务成本本轮**一个都没动**（`data.js` 的模型数值零改动）；本轮实质变化是 **Google 的 Gemini 4 Argon / Carbon 引导价在 11-30 到期**，直接改变「实际支出与图上数值的关系」，同时纠正一处长期存在的错误标注。

- **官方（美国，Gemini Developer API / AI Studio，`aistudio.google.com/docs/pricing` 现价表）**：`gemini-4-argon` 与 `gemini-4-carbon` 的输入价 **$2.00 到 2026-11-30 为止，12-01 起 $4.00**；输出价 **$10.00 至 11-30，12-01 起 $20.00**；隐式缓存 **$0.10 → $0.20**（两者都不支持显式缓存）。因此**从今天起，主图使用的 $4/$20 口径与实际计费完全一致**——11-29 及更早的页面写的「11/30 前实际支出约为图上的一半」已作废。
- **同批纠正：Gemini 4 Hydrogen 不是引导价。** 官方 11-12 发布博文明确写 Hydrogen 在**整个 1M 窗口**统一按 **$1.50/M 输入、$7.50/M 输出** 计价（"priced flat across its entire 1 million-token context window"），现价表也未列任何到期日或阶梯。此前 `data.js`、`index.html`、README 三处把它写成「引导价 $1.50/$7.50，12/1 起转标准价」，属误标——**12-01 没有任何价格上调**，本轮一并改正，并同步把已过期的 AA Hydrogen Low $0.29 旧值改为 $0.37。
- **AA 侧无变化**：v5.0.2 未换版；19 个关键点（含 Fable 5.2 Max 65/$26.54、GPT-6.2 Astra Max 62/$4.00、Neon XHigh 62/$6.44、Carbon High 60/$7.76、Sol Max 57/$1.01、Hydrogen XHigh 54/$3.16、Argon High 51/$7.06、Kimi K3.1 Pro 47/$3.68、DeepSeek 1017 Max 32/$0.60、MiMo Pro 30/$0.26）逐项与 `data.js` 比对，**0 处偏差**；榜单仍称 Kimi K3.1 Pro 为最高开放权重模型。
- **推荐变化：无。** 前沿性价比仍为 **GPT-6.2 Sol · Medium 52 / $0.41**（门槛 ≥48 下最低实测成本）；绝对能力仍为 **Claude Fable 5.2 · Max 65 / $26.54**；开放权重性价比仍为 **DeepSeek V4.1 Flash 1017 · Max 32 / $0.60**（API 口径最低价仍是 MiMo V2.6 Pro 30 / $0.26）。Google 涨价只影响 Google 自身的绝对成本，不改变任何锚点的取值顺序。
- **同日核验的无变化项**：OpenAI 11-23 起 Chat tab 用 GPT-6.2 后无新模型，`gpt-6.2-astra` $8/$40、`gpt-6.2-sol` $2/$10 与 API 页一致，12 月合并 token 额度的帮助页未公布 token 数额（内容与前一轮相同）；Anthropic 最新仍为 11-09 Fable 5.2 / Mythos 5.2，$8/$40、Fast $16/$80、Pro $20（年付 $17）/ Max $100 / Ultra $200 未变；Google 11-19 Genie 4 后无新文本模型，Gemini 4 四款均无 shutdown 日期；DeepSeek 11-13 后无新公告，`deepseek-flash` 峰谷价（$0.15/$0.30 输入、$0.60/$1.20 输出）未变；Z.ai 价目表仍只有 GLM-5.3 / Flash / FlashX，GLM-5.4 仍无 Model API 与 token 单价；Kimi K3.1 Pro 仍 $2/$10（Highspeed $4/$20），新套餐与旧版存量规则未变；MiMo 仍 V2.6 系列，Token Plan 四档 $6/$16/$50/$100（4.1B/11B/38B/82B Credits）与团队版未变；xAI 最新仍为 11-19 `grok-build-0.1` 停服公告，X Subscription 五档 $0/$8/$30/$100/$200、4×/15×/50× 共用周额度、旧 SuperGrok 可保留、API 单独计费均未变。
- **来源**：[Gemini Developer API 定价（Argon / Carbon 的 $2→$4、$10→$20 分界）](https://aistudio.google.com/docs/pricing) · [Google — Introducing Gemini 4 Hydrogen（整窗口统一 $1.50/$7.50）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) · [Gemini API 更新日志（Carbon 11-10 与 Hydrogen 11-12 GA）](https://aistudio.google.com/docs/changelog) · [Gemini 弃用表（Gemini 4 四款无 shutdown 日期）](https://aistudio.google.com/docs/deprecations) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models) · [AA — Gemini 4 Argon](https://artificialanalysis.ai/models/gemini-4-argon) · [AA — Gemini 4 Carbon](https://artificialanalysis.ai/models/gemini-4-carbon) · [AA — Gemini 4 Hydrogen](https://artificialanalysis.ai/models/gemini-4-hydrogen)

## 2026-11-11 Gemini 4 Carbon GA（AA v5.0.1，新增 3 点并把 Google 4 系列统一到标准价）

AA Intelligence Index 仍为 **v5.0.1**；本轮实质变化是 Google 于 **11-10** 把 Gemini 4 Carbon 从 selected-users 转为正式可用，主图新增 3 个 Carbon 实测点，并把 Gemini 4 系列的计价口径统一到 AA 当前的标准价。

- **官方（11-10，US，Gemini API / AI Studio / Gemini for business）**：`gemini-4-carbon` 对全部付费开发者与企业开放，AI Studio 可直接调用；引导价 **$2/M 输入、$10/M 输出** 至 **11-30**，**12-01 起 $4/$20**；隐式缓存 $0.10 → $0.20（不支持显式缓存）；1M 上下文、默认 thinking 为 **medium**；Carbon **不提供免费层**。同时向全部 **Google AI Ultra** 订户在 Antigravity、Gemini App 与 Search AI Mode 开放，官方未列出 AI Pro 的 Carbon 权益。
- **AA v5.0.1 实测（标准价 $4/$20 口径）**：High **60 / $7.76**、Medium **58 / $6.59**、Low **54 / $7.19**。Medium 是最便宜的 Carbon 档；Low 因输入更冗长反而贵于 Medium。AA 标注 Carbon 全系偏慢（22–26 分钟/任务）、偏啰嗦。
- **口径调整**：AA 已改为按标准价 $4/$20 计 Google 4 系列，Argon 由早期引导价口径的 **50 / $7.68** 变为 **50 / $9.95**。11-06 时曾决定先保留 7.68 到 12-01；本轮新增的 Carbon 只有 AA 标准价实测，若继续保留 7.68 会让同一家的两个点落在不同价格基准上、直接造成误读，因此两条一并对齐到 AA 当前数值。11-30 前实际支出约为图上的一半，README 与页面注记均已写明。
- **推荐变化：无。** 绝对能力仍为 **Claude Fable 5.2 Max 65 / $26.54**（Carbon High 60 / $7.76，低 5 分）；前沿性价比仍为 **GPT-6.1 Sol · High 50 / $0.59**（Carbon High 成本约 13×，Medium 58 / $6.59 也约 11×）；开放权重性价比仍为 **MiMo V2.6 Pro 30 / $0.26**。Plan 推荐不变，仅 Google AI Ultra 两档补记 Carbon 权益。
- **同日核验的无变化项**：OpenAI 11-10 仅宣布 12-11 退役 Advanced/Standard voice 与 Business Hub，无新 LLM、无 API 价格变化；Anthropic 11-09 Fable 5.2 后无新公告，套餐与 $8/$40 价未变；DeepSeek changelog 自 10-17 未更新，峰谷价与 `deepseek-flash` 未变；Z.ai 自 8-26 无新模型，GLM-5.3 / Flash 价目未变；Kimi K3.1 Pro 价目与中国区套餐未变；MiMo 仍为 V2.6 系列；xAI 最新仍是 11-02 Grok Bot 与 9-21 Grok 4.7，X Subscription 五档、共用周额度与 API 独立计费未变，Grok 4.6 仍为 v5 N/A。
- **来源**：[Google — Gemini 4 Carbon is now available（11-10）](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) · [Gemini 4 Carbon 模型页](https://aistudio.google.com/docs/models/gemini-4-carbon) · [Gemini Developer API 定价](https://aistudio.google.com/docs/pricing) · [AA Gemini 4 Carbon](https://artificialanalysis.ai/models/gemini-4-carbon) · [AA v5.0.1 方法与版本历史](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

## 2026-11-20 OpenAI GPT-6.2 Astra 与 GPT-6.2 Sol 发布（AA v5.0.1）

AA Intelligence Index 仍为 **v5.0.1**；本轮实质变化是 OpenAI 于 **2026-11 月**推出 **GPT-6.2 Astra**（前沿模型）与 **GPT-6.2 Sol**（高效日常模型），并得到 AA v5.0.1 的统一能力与单任务成本实测。

- **官方（2026-11，美国，ChatGPT Work / Codex / API）**：`gpt-6.2-astra` 与 `gpt-6.2-sol` 均向所有 Plus / Pro / Enterprise / Edu 订户开放，Pro 500 与 10/8 起的 Pro 200 可用 Ultrafast；API 直接调用 `gpt-6.2-astra` / `gpt-6.2-sol`，两者均支持 Ultrafast。**GPT-6.2 Astra** 价格为 $8/M 输入、$0.40 缓存、$40/M 输出（输入/输出较 GPT-6 Astra 低 20%，缓存 60% 折扣）；**GPT-6.2 Sol** 沿用 GPT-6.1 Sol 价格：$2/M 输入、$0.10 缓存、$10/M 输出。两者均为推理模型（reasoning），1M 上下文。
- **AA v5.0.1 实测**（v5 整表）：GPT-6.2 Astra 共 5 个档位：Low 46 / $0.66、Medium 57 / $1.62、High 60 / $2.07、XHigh 62 / $2.52、Max 62 / $4.00；GPT-6.2 Sol 共 5 个档位：Low 41 / $0.18、Medium 53 / $0.41、High 55 / $0.56、XHigh 56 / $0.65、Max 57 / $1.01。官方文案指出 GPT-6.2 Sol 相比 GPT-6.1 Sol 在 Agents Last Exam 提升 2 分（Max 57），且成本约为同档 GPT-6 Astra 的 15%。
- **推荐变化**：前沿性价比从 **GPT-6.1 Sol · High（50 / $0.59）** 升级为 **GPT-6.2 Sol · High（55 / $0.56）**——指数更高且任务成本更低。绝对能力仍为 **Claude Fable 5.2 · Max（65 / $26.54）**；开放权重性价比仍为 **MiMo V2.6 Pro（30 / $0.26）**（GPT-6.2 Astra 为专有模型，不计入开放权重）。Plan 推荐（ChatGPT Plus/Pro/Ultra、Claude Max/Ultra）同步更新。

> 当前前沿性价比推荐：**GPT-6.2 Sol · High**。
> 当前绝对能力最高点：**Claude Fable 5.2 · Max**。
> 开放权重性价比：**MiMo V2.6 Pro**。

- **同日核验的无变化项**：AA 无换版（仍沿用 v5.0.1）；Anthropic、Google、DeepSeek、Z.ai、Kimi、Xiaomi、xAI 模型与套餐状态同 11-15 快照；GPT-6.2 的 Ultrafast 开放不等于新增 AA 实测点，不对旧档位补插值。
- **来源**：[OpenAI — Introducing GPT-6.2 Astra & Sol](https://openai.com/index/introducing-gpt-6-2-astra-sol/) · [AA — GPT-6.2 Astra](https://artificialanalysis.ai/models/gpt-6-2-astra) · [AA — GPT-6.2 Sol](https://artificialanalysis.ai/models/gpt-6-2-sol)

## 2026-11-22 Gemini 4 Neon 发布（AA v5.0.1，新增 Google 实测点）

AA Intelligence Index 仍为 **v5.0.1**；本轮新增 Google 于 **11-18** 发布的 **Gemini 4 Neon** 实测点。

- **官方（11-18，US，Gemini API / Google AI / Antigravity）**：`gemini-4-neon` 正式发布，取代 Argon 在 Gemini App 中对 Pro/Ultra 订户的访问位置；API $3/M 输入、$15/M 输出，无免费层；1M 上下文；推理模型，默认 effort 为 high。
- **AA v5.0.1 实测**：XHigh **61 / $6.44**，High 60 / 无匹配 task cost，Medium 55 / 无匹配 task cost，Low 44 / 无匹配 task cost。XHigh 是 v5.0.1 中所有 Google 模型的最高指数点，排名第 3（仅 GPT-6.2 Astra Max 62 与 Claude Fable 5.2 Max 65 更高）。
- **推荐变化：无。** 绝对能力仍为 **Claude Fable 5.2 Max 65 / $26.54**；前沿性价比仍为 **GPT-6.2 Sol · High（55 / $0.56）**；开放权重性价比仍为 **MiMo V2.6 Pro（30 / $0.26）**。Neon 过贵（$6.44/task）不参与任何锚点。
- **来源**：[Google — Introducing Gemini 4 Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/) · [AA — Gemini 4 Neon](https://artificialanalysis.ai/models/gemini-4-neon) · [AA 最大值表](https://artificialanalysis.ai/leaderboards/models)

---

## 2026-11-29 OpenAI 12 月起 ChatGPT 与 Codex 共用一份按 token 计量的额度（AA v5.0.2 不变）

AA Intelligence Index 仍为 **v5.0.2**，主图 66 个 `current` 点的数值本轮一个都没动（`data.js` 的模型行零改动）；本轮唯一实质变化是 OpenAI 官方帮助页确认的 **Plus / Pro / Business 用量口径变更**，这直接影响「买这个套餐每月能跑多少任务」的判断，此前页面完全未记载。

- **官方（美国，ChatGPT / Codex / Business，官方帮助页 11 月更新）**：自 **12 月起**，Plus、Pro、Business 三档的 ChatGPT 与 Codex 用量合并为**同一份额度**，并**改为按 token 计量**；复杂度与所选模型决定消耗，更高级模型和复杂任务消耗更多。**Instant 聊天不计入该额度。** 官方同时说明：价格不变（Plus $20、Pro 从 $100 起、Business $20/席/月年付），合并不等于额度变大，多数用户预期不会更频繁触发重置；达到上限后可等待重置、升级或购买 credits。来源：[Understanding ChatGPT and Codex usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits) · [ChatGPT Pricing](https://chatgpt.com/pricing/)。
- **未公布项（不推测）**：官方**未给出**各档具体 token 数额、确切生效日期（仅写「12 月起」）、以及各模型/档位的 token 消耗系数。社区讨论（OpenAI Community 论坛）与第三方解读属未经确认的推断，本页不采用。
- **为什么不改主图**：额度单位由「消息数/动态限额」变为 token，仍不是美元，也没有官方 token 数额，无法换算成 $/task。按既定规则只改文字口径，不加坐标、不插值、不改基线。
- **对推荐的影响**：Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）**不变**——本次只改额度计量方式，未改变任何模型的能力、API 单价或档位门槛；Pro 100 仍是 $100 档首选，但「Chat 与 Codex 抢同一份额度」已写入 Plan 表注记，属于使用体验风险而非成本结论变化。
- **同日核验的无变化项**：AA 未换版，榜单 19 个关键点逐项对齐（0 处偏差），仍称 Kimi K3.1 Pro 为最高开放权重模型（47/$3.68）；AA 尚无 GLM-5.4 页面（`/models/glm-5-4` 返回 404）。Anthropic 最新仍为 11-09 Fable 5.2 / Mythos 5.2，$8/$40、Fast $16/$80 未变，Pro $20（年付 $17）/ Max $100 / Ultra $200 与「Fable 在 Max 最多占周额度 50%、Pro 需 usage credits」一致；Google 11-19 后无新文本模型，Argon 引导价 $2/$10 至 11-30、12-01 起 $4/$20，Carbon 同口径；DeepSeek 11-13 后无新公告，`deepseek-flash` 峰谷价未变；Z.ai 价目表仍无 GLM-5.4；Kimi 新套餐 Go/Plus/Pro/Max/Ultra 与旧版存量规则未变，K3.1 Pro 仍 $2/$10；MiMo 仍 V2.6 系列，Token Plan 个人版四档（$6/$16/$50/$100）与团队版三档（Standard/Pro/Max，$16/$50/$100 每席）额度未变；xAI 最新仍为 11-11 Grok Bot 1.0，X Subscription 五档 $0/$8/$30/$100/$200、4×/15×/50× 共用周额度、Grok 4.7 $2/$6（≥200K 为 $4/$12）、旧 SuperGrok 可保留、API 单独计费均未变。
- **来源**：[OpenAI — ChatGPT and Codex usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits) · [OpenAI — Pro 档位说明](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) · [ChatGPT Pricing](https://chatgpt.com/pricing/) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models)

## 2026-11-28 OpenAI Pro 200 纳入 GPT-6.2 Sol Ultrafast（AA v5.0.2 不变）

AA Intelligence Index 仍为 **v5.0.2**，主图 66 个 `current` 点与 11-27 完全一致（0 处变动）；本轮唯一实质变化是 OpenAI 的 **Pro 200 档 Ultrafast 开放范围**，此前页面写「不包含 Ultrafast」，与官方帮助中心不符。

- **官方（2026-11-17 起，美国，ChatGPT Work / Codex）**：GPT-6.2 Astra 与 GPT-6.2 Sol 上线时同步把 **Ultrafast 首次下放到 Pro 200**，但**仅限 GPT-6.2 Sol、仅限 Codex**，用现有套餐额度。Pro 500 则覆盖 GPT-6.2 两档以及 GPT-6 Astra、GPT-6.1 Sol。Pro 100 与「买 credits」均不解锁 Ultrafast。来源：[Pro 档位说明](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers)、[GPT-6.2 发布页](https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol)、[Speed 文档](https://learn.chatgpt.com/docs/agent-configuration/speed)。
- **倍率（官方 Speed 表）**：Ultrafast 的**内含用量**按 Standard 的 **6×** 计（GPT-6.2 两档；旧档 GPT-6 Astra / GPT-6.1 Sol 为 8×）；**credits / PAYG** 对 GPT-6.2 两档为 **3×**（至 2027-02-28，太平洋时间）、**之后 6×**。速度最高约 **4.5×**（GPT-6.2 两档），旧档 8× 速度提升不作为能力分数。
- **API 侧价目未变**：`gpt-6.2-astra` $8/$40、`gpt-6.2-sol` $2/$10（长上下文档位 $16/$60、$4/$15）；Ultrafast API 对 GPT-6.2 两档 2027-02-28 前为 Standard 的 3×、之后 6×；`gpt-6.1-sol` Ultrafast $12/$60、`gpt-6-astra` Ultrafast $60/$300 不变。
- **为什么不改主图**：Ultrafast 是**速度与计费档位**，不是新的 reasoning effort 档位，AA 也未对它单独测量。按「只画同版成对实测」规则，不新增坐标、不给旧档补插值。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol Medium 52 / $0.41**（≥48 门槛下最低实测成本）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 Max 32 / $0.60（折算 ≈$0.06）**。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变——Pro 200 多出的 Ultrafast 只在 Codex 提速，不改变任务能力或每任务成本。
- **同日核验的无变化项**：AA 未换版，榜单 19 个覆盖点逐项与 `data.js` 对齐（0 处偏差），榜单仍称 Kimi K3.1 Pro 为最高开放权重模型（47）；Anthropic 11-09 Fable 5.2 / Mythos 5.2 后无新模型，$8/$40、Fast $16/$80、Pro $20 / Max $100 / Ultra $200 未变，Ultra 为每周 10× Pro 且认证账户无 5 小时上限；Google 11-19 后无新文本模型，Argon 引导价 $2/$10 至 11/30、12/1 起 $4/$20，Hydrogen 引导价至 12/1；DeepSeek 11-13 后无新公告，`deepseek-flash` 峰谷价（$0.15/$0.30 输入、$0.60/$1.20 输出）未变；Z.ai GLM-5.4 仍无 Model API 与 AA 实测，价目表仍无 GLM-5.4；Kimi 新套餐 Go/Plus/Pro/Max/Ultra 与旧版存量规则未变，K3.1 Pro 仍 $2/$10；MiMo 仍 V2.6 系列，Token Plan 四档额度未变；xAI 最新仍为 11-11 Grok Bot 1.0，X Subscription 五档 $0/$8/$30/$100/$200、Grok 4.7 $2/$6（≥200K 为 $4/$12）、API 独立计费未变，`grok-build-0.1` 已于 11-19 停服（非主表模型）。
- **来源**：[OpenAI Pro 档位与 Ultrafast](https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers) · [OpenAI Speed 倍率表](https://learn.chatgpt.com/docs/pricing) · [OpenAI GPT-6.2 发布说明](https://learn.chatgpt.com/docs/whats-new/gpt-62-astra-sol) · [OpenAI API 定价](https://developers.openai.com/api/docs/pricing) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models)

## 2026-11-27 AA 重测 3 个 Google 档位成本（Index 仍 v5.0.2）

AA 未换版，但线上把 **Gemini 4 三个档位的 Cost per Task 重新算过**，能力分数未动。本页按 AA 当前线上值更新，避免图表与来源互相矛盾。

- **Argon High**：$9.95 → **$7.06**（同一 $4/$20 标准价口径，只是重算；此前 AA 还公布过引导价口径的 $7.68）
- **Hydrogen Low**：$0.29 → **$0.37**
- **Neon Low**：$0.75 → **$0.88**
- **能力分数未变**：Argon High 仍 51、Hydrogen Low 仍 27、Neon Low 仍 44；Index 仍 **v5.0.2**，不涉及换版或混版。
- **口径说明**：这三点是同一版本内的重测值，不是跨版本比较，因此直接替换数值而不 re-base 整表。其余 63 个 current 点已逐档与 AA 线上表核对，全部一致（0 处偏差）。
- **推荐变化：无。** 绝对能力仍 **Claude Fable 5.2 Max 65 / $26.54**；前沿性价比仍 **GPT-6.2 Sol Medium 52 / $0.41**（≥48 门槛下最低）；开放权重性价比仍 **DeepSeek V4.1 Flash 1017 Max 32 / $0.60（折算 ≈$0.06）**。Argon High 即便按 $7.06 也远高于 $0.41，不进任何锚点。
- **同日核验的官方侧无变化项**：OpenAI 11-23 起 Chat tab 用 GPT-6.2、11-17 起 Work/Codex 预览 GPT-6.2 Astra/Sol，无新价格；Anthropic 11-27 仍在 Fable 5.2 / Mythos 5.2（11-09 发布）框架内，$8/$40 价与 Pro $20 / Max $100 / Ultra $200 未变；Google 11-19 后无新文本模型，Argon 引导价 $2/$10 至 11-30、12-01 起 $4/$20；DeepSeek 11-13 后仅新增全家桶应用 API，峰谷价未变；Z.ai GLM-5.4 仍无 Model API 与 AA 实测；Kimi 新套餐 Go/Plus/Pro/Max/Ultra 与旧版存量规则未变；MiMo 仍无新模型；xAI X Subscription 五档 $0/$8/$30/$100/$200、Grok 4.7 $2/$6（≥200K 为 $4/$12）未变。
- **来源**：[AA — Gemini 4 Argon](https://artificialanalysis.ai/models/gemini-4-argon) · [AA — Gemini 4 Hydrogen](https://artificialanalysis.ai/models/gemini-4-hydrogen) · [AA — Gemini 4 Neon](https://artificialanalysis.ai/models/gemini-4-neon) · [AA — 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models)

## 2026-11-27 接入聚合型 Token Plan 折算 + 首屏精简

> **历史快照，非当前报价。** 下方 DeepSeek 1017 的 $0.06/task 是当时用满订阅额度的情景折算，不能当作现价、实际账单或 1214 的成本。[OpenCode Go 规则](https://opencode.ai/docs/console/go/#usage-limits)：Go / Go Plus 的付费模型共用一个额度，单模型所列上限只在全月专用该模型时成立，不可相加。

本轮不新增任何 AA 实测点（主图 66 个 current 点数值未动），改的是「订阅之后每个任务到底多少钱」，外加首屏与默认焦点。

- **折算规则（新增，可审计）**：只折算**官方以美元标额度**的订阅，`折算成本 = AA 单任务成本 ÷ (额度 ÷ 月费)`。额度本身就是「按该模型标价能花掉多少美元」，与 AA 的 Cost per Task 同单位，换算合法。Kimi 月度共享额度、Xiaomi Credits、GLM 积分、xAI 共用周额度单位不可映射，**只列原值不折算**。所有折算值标注「推算」，不进主图纵轴结论、不参与任何推荐门槛。
- **官方额度（11-27 核验）**：OpenCode Go $10/月，单模型月度上限 DeepSeek 1017 **$100**、GLM-5.3 **$200**、Kimi K3.1 Pro $60、MiMo Pro $15（折算 10×／20×／6×／1.5×；5 小时限 20%、周限 50%）；Go Plus 当时为 $40/月；具体倍数按模型而异。CommandCode **GOAT** $10/月，DeepSeek 1017 **$100**、GLM-5.3 Flash $100（折算 10×，另有 $20/5h、$50/7d 窗口）。Ollama Pro $20 含 **$60** credits、Max $100 含 **$300**（折算 3×，且仅覆盖 Ollama 自己上架的模型）。
- **当时的折算示例（仅作历史记录）**：DeepSeek 1017 Max 在 OpenCode Go 与 GOAT 上均为 **$0.06/task**（API $0.60 → 10×），$100 额度约 **167 次/月**；GLM-5.3 Flash 在 GOAT 上 $0.06、在 Go 上 $0.10；MiMo V2.6 Pro 折算 $0.09（Ollama）～$0.17（Go）；Kimi K3.1 Pro $0.61（Go）。
- **推荐变化：开放权重性价比由 MiMo V2.6 Pro（30 / $0.26）改为 DeepSeek V4.1 Flash 1017 · Max（32 / $0.60，折算 ≈$0.06）**。理由：指数更高，且折算成本更低。绝对能力（Fable 5.2 Max 65 / $26.54）与前沿性价比（GPT-6.2 Sol Medium 52 / $0.41）不变。
- **首屏**：hero 两段长文（524 可见字符，其中一整段是 DeepSeek 1017 说明）压成一行 `纵轴 AA 能力归一 · 横轴 AA 单任务成本 · 越靠左上越优`；DeepSeek 说明移入方法论折叠区。
- **默认焦点**：删除图表上方的 **DeepSeek 专属版本卡**（`renderVersionCards`），DeepSeek 回到普通厂商，不再独占首屏。
- **新增「Plan 折算点位」模式**：选中任一已实测模型后可开启，把该模型在各订阅 Plan 上的折算点位画到当前图表（旋转方块 + 同色连线）。折算后重合的 plan 会落在同一位置，页面如实写「N 个 plan，折算后重合为 M 个点位」，不假装有更多点。该模式不改变主图点、不参与 Pareto、不可点击选中（避免误当模型）。
- **来源**：[OpenCode — Go 订阅与每模型额度](https://opencode.ai/console/go) · [CommandCode — GOAT Plan](https://commandcode.ai/docs/plans/goat) · [Ollama — Pricing](https://ollama.com/pricing) · [AA v5.0.2 方法](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

## 2026-11-26 Z.ai GLM-5.4 发布与 Plan 政策核验（AA v5.0.2 不变）

AA Intelligence Index 仍为 **v5.0.2**（11-24 起启用，未再换版）；本轮实质变化是 Z.ai 于 **11-23** 发布 **GLM-5.4**，并伴随 Coding Plan 额度政策更新；另修正两处此前页面与官方文档不符的 Plan 表述。

- **官方（11-23，Z.ai / GLM Coding Plan / ZCode / Z.ai Chat）**：`GLM-5.4` 是 Z.ai 首个 **Loop Transformer** 旗舰，基座约 **750B** 参数（官方称达到 2T–3T 参数级智能），把 28 层共享权重跑两轮；1M 上下文、**128K 最大输出**、原生视觉（Video / Image / Text / File 输入）；官方承认仍存在「马拉松式思考」过长的问题。**现已面向全部 GLM Coding Plan 档位开放**（Lite / Pro / Max），周额度按 GLM-5.3 的 **1.5×** 计；**按量 Model API 需等安全评估完成后才开放，官方尚未公布 token 单价**；权重计划在安全加固后再开源。
- **为什么不进主图**：主图只画「能力 + 单任务成本」成对的 AA 实测点。GLM-5.4 目前**没有任何 AA 测量**，且官方连 API 单价都未公布，无法推出可信的任务成本。按规则本轮**不造点、不插值**，只在「待测」表登记并注明原因。
- **GLM Coding Plan 结构未变**：Lite $12.6 / Pro $56 / Max $117.6（月付促销价，标价 $18 / $80 / $168），credits 为 Lite 10,000/周（2,000/5h）、Pro 6×、Max 14×；非高峰时段按 50% 抵扣。
- **MiMo Token Plan 更正（官方 11-19）**：平台 V2.2.3 宣布 **Token Plan 的 Pro / Max 两档限时支持 `mimo-v2.6-pro-ultraspeed`**。此前页面与 Plan 表写「UltraSpeed 未列入 Token Plan 支持模型」，与官方文档不符，本轮改为：Lite / Standard 不含，Pro / Max 含；其 token 抵扣为普通 Pro 的 10×（输入未命中 3,000 vs 300 Credits、输出 6,000 vs 600）。这属于**套餐覆盖范围**变化，仍不是新的能力点。
- **xAI 表述补全**：官方 X Subscription 文档明确 **Grok Bot 只在 Premium / Super / Ultra 提供，Plus 不含**；且 Bot 用量**计入该席位的同一周额度池**，不是独立加成池。五档价格（$0 / $8 / $30 / $100 / $200）、4×/15×/50× 倍率、旧 SuperGrok 保留规则、API 单独计费均未变；Grok 4.7 API 仍为 $2/$6（≥200K 长上下文 $4/$12，Fast 仅限 Cursor 与 Grok Build），Grok 4.6 仍为 v5 N/A。
- **AA 侧无新增**：v5.0.2 自 11-24 启用后，11-25 的榜单更新只是补 Amazon Bedrock / Together / Fireworks / DeepInfra / Nebius 等推理供应商的实测行，模型分数未动；AA 目前**没有 GLM-5.4 页面**。
- **推荐变化：无。** 绝对能力仍为 **Claude Fable 5.2 Max 65 / $26.54**；前沿性价比仍为 **GPT-6.2 Sol Medium 52 / $0.41**（≥48 门槛下最低实测成本）；开放权重性价比仍为 **MiMo V2.6 Pro 30 / $0.26**。Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变，GLM Coding Lite 注记补上 GLM-5.4 的 1.5× 额度事实。
- **来源**：[Z.ai — GLM-5.4 blog（11-23）](https://z.ai/blog/glm-5.4) · [Z.ai 文档 — GLM-5.4](https://docs.z.ai/guides/llm/glm-5.4) · [Z.ai — GLM Coding Plan 定价](https://z.ai/subscribe?plantype=individual) · [智谱 — 套餐概览（积分与抵扣系数）](https://docs.bigmodel.cn/cn/coding-plan/overview) · [Xiaomi — 平台更新 V2.2.3（11-19）](https://mimo.mi.com/docs/zh-CN/updates/feature/platform) · [Xiaomi — Token Plan](https://mimo.mi.com/docs/zh-CN/price/token-plan) · [xAI — X Subscription 定价](https://docs.x.ai/x-subscription/pricing) · [xAI — 用量与共用周额度](https://docs.x.ai/x-subscription/usage-limits) · [AA v5.0.2 方法](https://artificialanalysis.ai/methodology/intelligence-benchmarking)

## 2026-11-25 AA Intelligence Index v5.0.2 换版（整表 re-base，前沿性价比改 Sol Medium）

AA 把 Intelligence Index 更新到 **v5.0.2**（11 月）：Terminal-Bench 4.0 换成 4.1（同为 66 题，验证器更新以提高抗 reward hacking 能力），并用 Cognition 新版轨迹扫描与 LLM 评委对 FrontierCode-AA 2.0 重评全部模型。跨版本分数不可直接比较，因此本轮把 66 个 `current` 点整表 re-base 到 v5.0.2，不做单点补丁。

- **官方侧核验（8 厂）**：OpenAI 11-23 起在 Chat tab 向 Plus/Pro/Business/Enterprise 推出 **GPT-6.2**（官方说明为 GPT-6.2 Sol 的对话调优版），Work/Codex 的模型未变；Anthropic 无新模型，套餐与 $8/$40 价未变；Google 11-19 只发 Genie 4 GA 与 tool retrieval 预览，文本模型仍是 Hydrogen / Carbon / Neon；DeepSeek 11-13 开放「全家桶应用 API」（联网搜索、文件输入、阅读链接、OCR/ASR/TTS），模型与峰谷价未变；Z.ai 最新仍为 8-26 GLM-5.3-Flash；Kimi、MiMo、xAI 模型与套餐未变（`grok-build-0.1` 11-19 停服，不属 8 厂主表模型）。
- **AA 状态变化**：AA 现把 **GPT-6.1 Sol、GPT-6 Astra、Gemini 3.8 Flash** 标为 deprecated（仍低频复测）。本页同步改为 `deprecated`、默认隐藏（与 Fable 5.1、GPT-6 Sol 一致），数值保留最后一次实测并注明来源版本，不冒充 v5.0.2 新测。
- **AA 新公布的实测（新增 7 点）**：Gemini 4 Neon 补齐 High 60 / $3.74、Medium 55 / $1.90、Low 44 / $0.75（11-27 被 AA 重测为 $0.88）；Hydrogen 补齐 High 51 / $1.87、Medium 41 / $0.80、Low 27 / $0.29（11-27 重测为 $0.37）；Argon 补 Medium 48 / $8.63。Carbon High 的任务成本从 $5.48 改回 **$7.76**（AA 标准价 $4/$20 口径下的重测值）。
- **逐点微调（±1，全部取自 v5.0.2）**：Neon XHigh 61→62、Argon High 50→51、Kimi K3.1 Pro 46→47、Opus 5.5 XHigh 57→58、Haiku 5.5 Max 36→37、Terra Non-reasoning 31→30 与 High 42→43、Sonnet 5.5 High 42→41、GPT-6.2 Sol Medium 53→52、DeepSeek 1017 Max 33→32。
- **推荐变化**：前沿性价比由 **GPT-6.2 Sol · High（55 / $0.56）** 改为 **GPT-6.2 Sol · Medium（52 / $0.41）**。原因不是换版，而是此前页面把 Sol Medium 的 53 写成「低于门槛」——53 实际高于固定门槛 48，按「≥48 中取最低任务成本」应为 Medium。绝对能力仍为 **Claude Fable 5.2 Max 65 / $26.54**；开放权重性价比仍为 **MiMo V2.6 Pro 30 / $0.26**；Plan 表仅随 OpenAI 11-23 的 Chat 模型变化更新文案。
- **来源**：[AA v5.0.2 方法/版本历史](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [AA 榜单（v5.0.2）](https://artificialanalysis.ai/leaderboards/models) · [OpenAI — ChatGPT release notes（11-23 GPT-6.2 in Chat）](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [AA — Gemini 4 Neon](https://artificialanalysis.ai/models/gemini-4-neon) · [AA — Gemini 4 Hydrogen](https://artificialanalysis.ai/models/gemini-4-hydrogen) · [DeepSeek — 2026-11-13 更新日志](https://api-docs.deepseek.com/zh-cn/updates/)

## 2026-11-10 Claude Fable 5.2 发布（AA v5.0.1，绝对能力换点）

AA Intelligence Index 仍为 **v5.0.1**；本轮唯一实质变化是 Anthropic 于 **11-09** 发布 Claude Fable 5.2 / Mythos 5.2，绝对能力推荐随之更换。

- **官方（11-09，US，Claude API / Bedrock / Google Cloud / Foundry）**：Fable 5.2 与 Mythos 5.2 同底模，Fable 带 cyber/bio 护栏并对 **Pro、Max、Ultra、Team、Enterprise** 开放，Mythos 仍需 Cyber / Life Sciences 验证项目。API **$8/M 输入、$40/M 输出**（Fable 5.1 为 $10/$50），cache read $0.20、5m cache write $10、1h $16；**Fast mode $16/$80**（最高 2.5× 速度，Claude Code 与 Platform 可用）。默认 effort 为 `high`，adaptive thinking 常开，1M 上下文 / 128K 输出，知识截止 2026-06。
- **AA v5.0.1 实测**（default-fallback 变体，与其他 Anthropic 行同口径）：Low **54 / $3.10**、Medium **56 / $3.80**、High **62 / $9.08**、XHigh **62 / $14.83**、Max **65 / $26.54**。AA 同时把 **Fable 5.1 标为 deprecated**（49 / $12.99），本页改为 `deprecated`、默认隐藏，不再与 current 点混排。
- **推荐变化**：绝对能力由 **Opus 5.5 Max 59 / $10.04** 改为 **Fable 5.2 Max 65 / $26.54**。同时 Fable 5.2 **High 62 / $9.08** 已高于 Opus 5.5 Max 且更便宜，作为高价档的性价比替代写入卡片与注记；日常主力仍按 Anthropic 官方建议用 Opus 5.5。前沿性价比仍为 **GPT-6.1 Sol High 50 / $0.59**（Fable 5.2 Low 54 但 $3.10，约 5.3×）；开放权重性价比仍为 **MiMo V2.6 Pro 30 / $0.26**；Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）不变。
- **套餐口径**：Claude 定价页与 11-05 口径一致，仅模型名更新——Pro 的 Fable 走 **usage credits**，Max / Ultra 的 Fable 属套餐额度、**最多占周额度 50%**。Fable 5.2 的 API 降价不改变订阅额度规则，二者仍不互换。
- **同日核验的无变化项**：OpenAI 无新 LLM（11-05 GPT-6 Cyber 仍为 Daybreak 受限访问）；Google Gemini API 仍只有 `gemini-4-argon`，Carbon 未开放，引导价 $2/$10 至 11-30；DeepSeek 峰谷价与 `deepseek-flash` 未变（11-01 的 High 实测沿用）；Z.ai GLM-5.3 / Flash 价目未变；Kimi K3 系列 $2/$10 与 K2 系列 2026 年底退役计划未变；Xiaomi 仍 V2.6 系列；xAI 仍以 Grok 4.7 为唯一主力，X Subscription 五档与旧 SuperGrok 保留规则未变。
- **来源**：[Anthropic Fable 5.2 公告](https://www.anthropic.com/claude-fable-and-mythos-5-2) · [Claude Fable 产品页](https://www.anthropic.com/claude/fable) · [Fable 5.2 平台文档](https://platform.claude.com/docs/en/models/fable-5-2/overview) · [Claude 定价/套餐](https://claude.com/pricing) · [AA Fable 5.2](https://artificialanalysis.ai/models/claude-fable-5-2) · [AA 榜单](https://artificialanalysis.ai/leaderboards/models)

## 2026-11-08 AA 权重口径更正（Index 未换版）

AA Intelligence Index 仍为 **v5.0.1**，52 个 `current` 点的能力与 task cost 全部未动；本轮只更正 AA 对 Kimi K3.1 Pro 的权重分类。

- **AA 改标 K3.1 Pro 为 open weights**：AA 模型页现标 “Open weights model”，并给出 2.8T 总参数 / 104B 激活与 Kimi K3.1-Pro 许可；榜单 FAQ 亦称其为 “highest-ranked open weights model”（46，99 个模型中 40 个为开放权重）。11-05 快照当时 AA 仍按 proprietary 计，本页已同步更正，避免与 AA 源互相矛盾。
- **影响**：K3.1 Pro 现为 v5.0.1 开放权重最高指数点（46），但 **$3.68/task** 约为 MiMo V2.6 Pro（30 / $0.26）的 **14 倍**，开放权重性价比推荐仍为 **MiMo V2.6 Pro**；前沿性价比 **GPT-6.1 Sol · High（50 / $0.59）** 与绝对能力 **Claude Opus 5.5 · Max（59 / $10.04）** 不变；Plan 表不动。
- **同日核验的无变化项**：OpenAI 11-04 只发布 Images 2.6、11-05 发布 GPT-6 Cyber（Daybreak 受限访问，非公开 API）与安全合作，无新 LLM、无价格变化，Pro 100/200/500 的 Work/Codex 额度仍是 10-29 版本；Anthropic 定价页仍为 Pro $20、Max $100（5× Pro）、Ultra $200（认证账户无 5 小时上限、每周 10× Pro、$200/月 API credits），无新模型；Google Gemini API 模型列表仍只有 `gemini-4-argon`，Gemini 4 Carbon 未开放，Argon 仍按引导价 $2/$10 计（12-01 起 $4/$20，AA 已按标准价算 $9.95，本页 11-30 前保留引导价口径）；DeepSeek changelog 自 10-17 未更新，峰谷 token 价与 Search/Fetch 计费未变；Z.ai 模型价目未变（GLM-5.3 $1.4/$4.4、GLM-5.3-Flash $0.15/$0.50、FlashX $0.37/$1.25）；Kimi 中国区 Go/Plus/Pro/Max/Ultra 与旧版 Andante–Allegro 存量规则未变；MiMo 仍为 V2.6 系列（V2.5 已于 10-21 退役），无新模型或新价格；xAI X Subscription 五档（$0/$8/$30/$100/$200）、Grok 4.7 API 价与旧 SuperGrok 保留规则未变，Grok 4.6 仍为 v5 N/A。Gemini 4 Carbon（60）仍为 selected-users，GPT-6 Cyber / Rosalind 仍为受限访问，均不进主图。
- **来源**：[AA Kimi K3.1 Pro 模型页](https://artificialanalysis.ai/models/kimi-k3-1-pro) · [AA 榜单](https://artificialanalysis.ai/leaderboards/models) · [Kimi 权重（Hugging Face）](https://huggingface.co/moonshotai/Kimi-K3.1-Pro)

## 2026-11-05 套餐政策核验（AA 无变化）

AA Intelligence Index 仍为 **v5.0.1**（11 月未换版），52 个 `current` 点的能力与 task cost 全部未动。本轮只修正官方套餐、额度与权重状态：

- **Anthropic · Max 20x → Ultra（10-30）**：$200/月档更名为 **Ultra**，价格不变，存量 Max 20x 自动迁移。额度口径从“20× Pro”改为 **每周 10× Pro**，且**认证账户不再有 5 小时上限**（未认证账户仍有临时限制）；月 API credit 仍为 **$200**。$100 档定名 **Claude Max**：5× Pro（每 5 小时与每周）+ $100/月 API credit。**Fable 5 / 5.1** 在 Max / Ultra 属套餐内额度、最多占周额度 50%，Pro 与 Team 标准席需 usage credits。API credit 只能用于 Claude Platform / Agent SDK（含自行用 API key 跑的 `claude -p`），不能用于 Claude、Claude Code、Cowork 的额外交互用量。
- **OpenAI · Work/Codex 额度翻倍（10-29）**：Pro 100 与 Pro 500 的内含 Work/Codex 用量翻倍；9-29 宣布的 Pro 200 削减**已取消**，Pro 200 一并翻倍到同一上限。旧表述“新 Pro 200 内含用量低于旧档”作废。Pro 500 仍是唯一支持 GPT-6 Astra 与 GPT-6.1 Sol Ultrafast 的自助 Pro 档。
- **OpenAI · API credits（10-28）**：符合条件的 ChatGPT Pro / Business 可领月度 API credits——Pro 100 / 200 / 500 分别 **$100 / $200 / $500**，Business Standard **$20/席**、Premium **$100/席**，池化上限 **$500/工作区/月**；订阅需满 7 天，按月发放、当月到期不结转，只能绑定一个 API org。它与 ChatGPT 用量额度（含 Ultrafast credits）**互不通用**。
- **Kimi · 新增 Ultra 档**：中国区新套餐现为 Go **¥49**、Plus **¥99**、Pro **¥199**、Max **¥699**、**Ultra ¥1,399/月**（连续包年 ¥13,428，折合 ¥1,119/月）。Ultra 为 28× Agent 额度（Max 的 2 倍）、4 个 Agent 并行、定时任务与小组件任务各 25 个、100 个项目、50GB 项目存储；新套餐仍无周限额，保留滚动 5 小时与共享月度额度，旧版 Andante–Allegro 规则不变。
- **Kimi K3.1 Pro 开放权重（11-04）**：官方权重已在 Hugging Face 发布（2.8T MoE、自定义 Kimi K3.1 Pro 许可，1M 上下文）。AA 目前仍把该模型标为 proprietary，指数与成本保持 **46 / $3.68** 不变；即便改判为开放权重，也约为 MiMo V2.6 Pro（30 / $0.26）的 14 倍任务成本，开放权重性价比推荐不变。（**11-08 更正**：AA 已改标为 open weights，结论不变，详见上节。）
- **无变化项**：xAI Grok 4.7 与 X Subscription 五档（Free/Plus/Premium/Super/Ultra 为 $0/$8/$30/$100/$200，周额度刷新、Grok API 另计、第三方 Cursor 模型按 API 价另付）未变，Grok 4.6 仍为 v5 N/A；Google 11-04 只更新 TTS 语音重混，Gemini 3.8 Flash / 4 Argon 数据未变；DeepSeek 自 10-17 无新公告，峰谷 token 价未变；Z.ai 价格表新增 GLM-5.3-FlashX（$0.37 输入 / $1.25 输出）与 FlashX-Legal，两者**没有 AA 实测**，不建点；MiMo 自 9-22 无新模型。Gemini 4 Carbon（60）仍为 selected-users，GPT-6 Rosalind（10-30，trusted-access 受限）同为观察项，均不进主图。
- **推荐**：前沿性价比 **GPT-6.1 Sol · High（50 / $0.59）**、绝对能力 **Claude Opus 5.5 · Max（59 / $10.04）**、开放权重性价比 **MiMo V2.6 Pro（30 / $0.26）** 均不变；跨厂商 Plan 推荐（ChatGPT Pro 100、Claude Max、GLM Coding Lite、Kimi Plus）也不变。
- **来源**：[Anthropic Ultra 说明](https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan) · [Anthropic Max/Ultra/Team API credits](https://support.claude.com/en/articles/17154008) · [Anthropic Fable 套餐规则](https://support.claude.com/en/articles/15424964-claude-fable-models-on-your-plan) · [Claude 定价页](https://www.anthropic.com/pricing) · [OpenAI ChatGPT release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes) · [OpenAI API credits](https://developers.openai.com/api/docs/guides/chatgpt-api-credits) · [Kimi 中国区价格](https://www.kimi.com/help/membership/membership-pricing) · [Kimi K3.1 Pro 权重](https://huggingface.co/moonshotai/Kimi-K3.1-Pro) · [Z.ai 价格](https://docs.z.ai/guides/overview/pricing)

## 2026-11-04 AA Intelligence Index v5 整表刷新

Artificial Analysis 于 **2026-10-27 发布 Intelligence Index v5**，并于 **2026-11-03 更新到 v5.0.1**。v5 由 9 项评测组成：AA-Briefcase v1.1、AutomationBench-AA、Terminal-Bench 4.0、FrontierCode 2.0、AA-Omniscience v1.1、GDP.pdf、HLE-Diamond、CritPt v2 (Hard)、Terminal-Bench-Science 0.1；四个大类各 25%，约 60% 权重来自私有/留出集。AA 明确说明**跨版本分数不可直接比较**，因此本轮不是单点更新，而是把旧快照整表 re-base 到 v5.0.1。

- **范围与结果**：52 个 `current` 点全部换成 v5.0.1 的 AA Intelligence 与 Cost per Task；没有 v5 测量的档位不补、不插值。旧版 GPT-6 Sol（6 点）与 DeepSeek 0910（4 点）保留为隐藏历史数据，默认不出现在图表/排名表；打开「显示历史/弃用点」才显示，并注记 v4.3.2、不能与 v5 同图比较。Grok 4.6、Kimi K3 在 v5 为 N/A 且已有后继，直接从 current 移除。
- **新增模型**：**GPT-6.1 Terra**（OpenAI，10-26 发布；API $1/M input、$5/M output、$0.05 cache；AA v5 Max 51 / $0.96）与 **Kimi K3.1 Pro**（Kimi，10-23 发布；$2/M input、$10/M output、$0.20 cache；AA 46 / $3.68）。K3.1 Pro 被 AA 标为 proprietary（权重未发布），因此只作能力/成本点，不计入开放权重性价比（11-08 AA 已改判为开放权重，见上节）。
- **DeepSeek 1017 High 转正**：AA 于 11-01 新增 High 独立测量 **29 / $0.46**；Max 为 **33 / $0.60**。两条同时保留，互不推算。官方 API 仍是 `deepseek-flash`，峰谷 token 价格未变。
- **Gemini 4 Carbon 观察项**：AA 给 Carbon high **60**，暂列第一，但 Google 仍为 selected-users、未公开可用；按“公开可用 + AA 实测”原则不进入主图，也不改绝对能力推荐。Gemini 4 Argon high 为 **50 / $7.68**。
- **推荐变化**：绝对能力仍为 **Claude Opus 5.5 · Max（59 / $10.04）**；前沿性价比由 **GPT-6.1 Sol Medium（48 / $0.21）** 变为 **GPT-6.1 Sol High（50 / $0.59）**，因为 v5 下 Medium 降到 46，低于固定门槛 48；开放权重性价比仍为 **MiMo V2.6 Pro（30 / $0.26）**，已发布权重中 DeepSeek 33 / $0.60 指数更高但贵 2.3×，K3.1 Pro 为 proprietary，不计入。Plan 订阅表不变。
- **口径提醒**：Anthropic 的 max/xhigh/high/medium/low 使用 AA 线上默认的 “with fallback” 变体；它们与普通变体不是同一行，本站统一采用 AA 已发布的那一行并在 note 注明。AA task cost 是 token 计价的任务成本，不是 ChatGPT / Claude / X 订阅额度换算。
- **来源**：[AA v5 公告](https://artificialanalysis.ai/articles/artificial-analysis-intelligence-index-v5) · [AA v5.0.1 方法/版本历史](https://artificialanalysis.ai/methodology/intelligence-benchmarking) · [AA 榜单](https://artificialanalysis.ai/leaderboards/models) · [OpenAI GPT-6.1 Terra](https://openai.com/index/introducing-gpt-6-1-terra/) · [OpenAI API 定价](https://developers.openai.com/api/docs/pricing) · [Kimi K3.1 Pro 定价](https://www.kimi.ai/resources/kimi-k3-1-pro-pricing)

> 以下 **2026-10-27 之前**的章节均为 v4.3.2 历史记录，数字只用于当时快照，不可与当前 v5.0.1 分数直接比较。

## 2026-10-19 AA 实测更新：DeepSeek V4.1 Flash 1017 Max

- **Artificial Analysis 于 2026-10-18 新增独立模型评测**：DeepSeek V4.1 Flash **1017 Max** 的 **Intelligence Index v4.3.2 = 45**、**Cost per Intelligence Index Task = $0.26**，输出速度约 **230 tokens/s**。上一代 0910 Max 对应的历史固定快照为 **39 / $0.27**；能力约提升 15.4%，AA 同口径单任务成本小幅下降。请勿将 AA 的实时网页单价与该历史固定快照混为一次重测。[AA 1017 Max 详情](https://artificialanalysis.ai/zh/models/deepseek-v4-1-flash-1017) · [AA 全局榜单](https://artificialanalysis.ai/leaderboards/models?is_open_weights=open_source&size_class=small)
- **显示与评测口径**：1017 **Max 正式加入能力–成本散点图和排名表**，版本对照卡展示 45 / $0.26；1017 **High** 仍是独立待测记录，四项 AA/成本指标继续 N/A，不以 Max 结果推算 High。0910 None / Low / High / Max 四项旧点在当时的默认视图显示，标明为历史版本，历史点不参与当前 Pareto 前沿（本次 v5 刷新后改为默认隐藏，需打开「显示历史/弃用点」）。其他模型数据与长 Agent 修正规则保持原样。
- **推荐评估**：当前绝对能力仍为 Claude Opus 5.5 Max（58）；能力门槛 AA Index ≥48 的前沿性价比仍是 GPT-6.1 Sol Medium；开放权重的既有 MiMo V2.6 Pro（46 / $0.13）对比新 DeepSeek 1017 Max（45 / $0.26）仍同时拥有更高指数和更低成本，故推荐**不变**。Plan 推荐、API 峰谷定价与政策均不改动。

## 2026-10-18 DeepSeek V4.1 Flash 1017（10 月 17 日官方发布）

**可见性修复（10/18，当时数据状态）**：1017 当前版最初仅在版本对照卡和排名表中显示 N/A，直到 10/18 AA Max 新实测发布。现已按 10/19 章节补入 1017 Max 实测；1017 High 仍为 N/A。0910 上代的四个散点及历史 AA 数值在当时默认显示（v5 刷新后改为隐藏，需打开「显示历史/弃用点」）。上代历史值不进入当前 Pareto 前沿。用户可以同时查看两版，不会将旧版成绩冒充 1017 的评测。

- **现行模型**：DeepSeek 已将 `DeepSeek-V4.1-Flash` 升级至 **`DeepSeek-V4.1-Flash-1017`**，其网页、App 及 API 全部使用新模型；正式 API 名称仍为 **`deepseek-flash`**，旧 `deepseek-v4-flash` 与 `deepseek-v4-flash-vision-exp` 兼容别名也已路由至新版本。权重已在 Hugging Face 发布。[官方更新日志](https://api-docs.deepseek.com/zh-cn/updates/) · [官方发布](https://api-docs.deepseek.com/zh-cn/news/news261017/) · [开源权重](https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1017)
- **Token 价格与 effort 不变**：高峰期每百万 tokens 的缓存命中输入 **$0.006**、非缓存输入 **$0.30**、输出 **$1.20**；低谷依次 **$0.003 / $0.15 / $0.60**。高峰期为 UTC 工作日 01:00–04:00 与 06:00–10:00（不含中国公众假日），其余时间均为谷段。仍提供非思考与 low/high/max 思考档位；暂无新增 reasoning 档位证据。[官方价格 / 高峰时段](https://api-docs.deepseek.com/quick_start/pricing/) · [Thinking Mode](https://api-docs.deepseek.com/guides/thinking_mode/)
- **官方公布能力（不能等同 AA 复测）**：Terminal-Bench 4.0 **31.2 → 42.3**、DeepSWE v1.1 **74.2 → 77.0**、ProgramBench **20.3 → 29.1**、NL2Repo-Bench **65.4 → 68.2**、Automation-Bench **54.8 → 60.5**。厂商还报告更短输出与更快任务完成，但因测试 Harness 与统计口径不同，不据此推算 AA Intelligence Index 或每任务美元成本。[DeepSeek 原始成绩及测试说明](https://api-docs.deepseek.com/zh-cn/updates/)
- **新增 Search / Fetch（10/17）**：两个独立工具接口均收费 **$0.75/1000 次成功调用**，通过 DeepSeek Harness、Claude Code、Codex 的服务端 Search / Fetch 请求当前免请求费，**北京时间 2026-11-01 00:00** 起按次计费；模型 tokens 单独收费。[官方计费与日期](https://api-docs.deepseek.com/quick_start/pricing/) · [工具 API 使用指南](https://api-docs.deepseek.com/zh-cn/guides/search/)
- **AA 版本隔离**：目前已确认 AA 的 None **25 / $0.15**、Max **39 / $0.27** 及 Low/High 插值仍属于 **2026-09-10 旧 checkpoint**，不是 1017 的独立测量。保留这四个旧散点并标为 **0910 (historical AA)**，当时默认显示（v5 刷新后改为隐藏），并明确标记为历史 AA 版本。现行 1017 版最初以图表上方版本对照卡及模型列表 N/A 行独立呈现；10/18 已取得 Max 同口径测量并于 10/19 补入图表，其他未经实测档位仍留空，**不使用官方得分填充第三方能力坐标**。[AA 历史模型发布页](https://artificialanalysis.ai/models/releases/deepseek-v4-1-flash)
- **推荐与算法**：前沿性价比 GPT-6.1 Sol Medium、绝对能力 Claude Opus 5.5 Max、开放权重性价比 MiMo V2.6 Pro，以及现有 Plan 推荐暂不变化；High 1.05×、XHigh 1.10×、Max 1.18× 修正保留。本条记录的是 10/18 之前的模型政策更新；1017 Max 的 AA 实测已在上方 10/19 章节补入。

## 2026-10-17 Gemini 4 Argon GA 与 Kimi 中国区新套餐

本轮只录入已有厂商**官方生效的模型可用性与订阅额度政策**。Artificial Analysis 指标继续沿用可比实测快照，不因官方自报指标或服务速度上升而擅自生成新散点。

- **Google · Gemini 4 Argon（10 月 13 日 GA）**：Google Gemini API 已正式提供 `gemini-4-argon`；官方确认 Low / Medium / High 思考强度，默认 Medium。付费 API 目前为引导价：**$2/百万输入 tokens、$10/百万输出 tokens（含思考输出）**，隐式缓存命中可享输入 95% 折扣；**2026-12-01** 起将变为 **$4/$20**。Gemini App 与 Search AI Mode 对符合条件的 **Google AI Pro / Ultra** 开放；在 **Antigravity** 中的 Argon 为 **Google AI Ultra** 专属，不能把 App 订阅权益解释为 API 赠送额度。当前主图保留此前可比的 **High AA 实测 53 / $1.99/task**，将生命周期由 preview 改为 current；缺少同口径 Low/Medium AA 测量，**不造估算点**。[Google 官方 GA 发布](https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-argon/) · [Gemini API 官方模型文档与价格](https://ai.google.dev/gemini-api/docs/latest-model) · [Gemini App 访问政策](https://blog.google/innovation-and-ai/products/gemini-app/gemini-4-argon-availability/)
- **Kimi · 国内新会员档（10 月 12 日官方页面核实）**：Go **¥49/月**、Plus **¥99/月**、Pro **¥199/月**、Max **¥699/月**；年付折算月费另有优惠，不能当作实际月扣费。Go 无 Kimi Code，Plus 及以上含 Kimi Code，新会员 Kimi Code **取消周限额**，仍有滚动 5 小时限额与全产品共享的月度 token 额度；同一额度池覆盖 Agent、Kimi Code、Kimi Work 等，未用完月度额度不结转。Andante、Moderato、Allegretto、Allegro 是**旧版存量订阅**，允许旧用户继续使用及续订，旧版保留 5 小时与每周限额；本次在 Plan 表保留并明确标注，不能混为新方案。[Kimi 官方中国区价格](https://www.kimi.com/help/membership/membership-pricing) · [会员权益](https://www.kimi.com/help/membership/membership-overview) · [Kimi Code 新旧规则](https://www.kimi.com/help/kimi-code/benefits)
- **推荐变化**：Kimi 国内推荐由旧版 **Moderato ¥99/月** 调整为新订阅 **Plus ¥99/月**（保留旧版供存量订户对照）；其他推荐不变：前沿性价比 GPT-6.1 Sol Medium、绝对能力 Claude Opus 5.5 Max、开放权重性价比 MiMo V2.6 Pro。API 单任务成本、订阅额和滚动限流单独标记，不能推导保证的 token 或任务次数。
- **来源时间与范围**：本页数据快照记录至 10 月 17 日，**AA 实测数值并未在本次刷新**；Google 价格按公开 API 美元价，Kimi 价格按中国区连续包月价；不同地区、老用户的购买/续订资格以各自官方结算页为准。

## 2026-10-16 xAI Grok 与密集点交互修复

- **xAI Grok 模型**：新增第八家 Provider，覆盖 Grok 4.7（官方 9/21 发布）与 Grok 4.6（官方 8/12 发布），均支持 Low / Medium / High（默认）/ XHigh 推理深度，不能关闭推理；500K 上下文。官方全球 API 在提示输入 ≤200K 时每百万 token 为 $2 输入、$0.50 缓存输入、$6 输出；超过 200K 的输入 / 缓存 / 输出分别为 $4 / $1 / $12，区域端点另可能溢价。[xAI 发布记录](https://docs.x.ai/developers/release-notes) · [推理档位](https://docs.x.ai/developers/model-capabilities/text/reasoning) · [官方定价](https://docs.x.ai/developers/pricing)
- **Grok AA 统一实测**：4.7 Low 42/$1.25、High 46/$2.73、XHigh 46/$3.74；4.6 Low 35/$0.38、Medium 43/$1.14、High 44/$1.48、XHigh 44/$1.75（AA Intelligence Index / 每任务 USD）。虽然 4.7 官方支持 Medium，但当前未确认可直接比较的 AA Medium 测量值，故不合成虚构数值。[AA 4.7 Low 对比](https://artificialanalysis.ai/models/comparisons/grok-4-7-low-vs-grok-4-7) · [AA 4.7 High 对比](https://artificialanalysis.ai/models/comparisons/grok-4-7-high-vs-grok-4-6) · [AA 4.6 对比](https://artificialanalysis.ai/models/comparisons/grok-4-6-low-vs-grok-4-6-medium)
- **The X Subscription（10/12 发布）**：新用户包含 Free $0、Plus $8、Premium $30、Super $100、Ultra $200/月，以及 Teams $30+/席位/月、Enterprise 定制；Premium/Super/Ultra 按 Plus 共用基础额度的 4×/15×/50×计，不提供可跨厂商等价换算的固定 token 总量。周额度由 Grok（Chat/Imagine/Voice/Bot）、Cursor 等共享；第三方 Cursor 模型按 API 单独付费，xAI API 也另付费；现有 SuperGrok、Cursor 与 X Premium 用户仍可保留旧方案。[官方新方案公告](https://x.ai/news/x-subscription) · [官方套餐详情](https://x.ai/pricing)
- **交互修复**：移除三张推荐模型的永久图表浮动标签；禁用原生 hover 提示与 hover 更新详情。新增密集点感知与“拟物弹簧式”模型选择环，进行画布边界约束和标签碰撞检测；仅点击按钮/散点才固定详情；触屏改为弹出列表，支持键盘操作、Esc 关闭及 reduced-motion。
- **推荐保持**：当前纳入的 AA 数据未改变 GPT-6.1 Sol Medium 前沿性价比、Claude Opus 5.5 Max 绝对能力、MiMo V2.6 Pro 开放权重性价比。Grok Premium / Super 作为最新 Plan 参与比较，但由于官方仅给共享相对额度，暂不凭空估计等价 token 总数。

## 2026-10-15 小米 MiMo V2.6 与主题升级

- **MiMo V2.6（官方 9/22 发布）**：新增 Xiaomi 第七家 Provider；AA 独立实测 MiMo V2.6 Flash（AA Index **38**，**$0.06/task**）及 Pro（**46**，**$0.13/task**）。两者只设置 `Default`，因为官方虽允许传入 `reasoning.effort`，但实际仅支持开启或关闭深度思考，无法将 low/medium/high/xhigh/max 当作独立推理强度。**不人为插值生成未测试的档位**。[AA 实测](https://artificialanalysis.ai/models/comparisons/mimo-v2-6-flash-vs-mimo-v2-6-pro) · [官方推理参数](https://mimo.mi.com/docs/en-US/api/chat/responses)
- **Pro UltraSpeed**：官方提供最高 **20× 输出速度**，API 海外实时输入 **$4.35/M**、输出 **$8.70/M**（普通 Pro 的 10×）；无独立 AA 单任务能力和成本测量，因此仅在模型说明区披露，不创建虚构的数据点。[官方 API 价格](https://mimo.mi.com/docs/pricing)
- **模型生命周期**：MiMo V2.5-Pro / V2.5 自 10/14 起自动路由至 V2.6 Pro / Flash，旧 ID 将于 **2026-10-21 10:00（北京时间）** 停用。[官方文档](https://mimo.mi.com/docs/en-US)
- **Token Plan**：加入 Lite（$6 / ¥39；4.1B Credits）、Standard（$16 / ¥99；11B）、Pro（$50 / ¥329；38B）、Max（$100 / ¥659；82B）。这些属于编码场景订阅，不与按量 API 余额通用。[官方方案](https://mimo.mi.com/docs/zh-CN/tokenplan)
- **推荐模型更新**：开放权重性价比由 GLM-5.3 Flash（42 / $0.25）改为 MiMo V2.6 Pro（46 / $0.13），原前沿性价比 GPT-6.1 Sol Medium 与绝对能力 Claude Opus 5.5 Max 不变。原有 Plan 推荐不变，新增 MiMo 四个 Plan 供对比，暂不跨厂商换算 Credits 为使用次数。
- **浅色主题**：新增「浅色 / 深色 / 跟随系统」设置，并可持久化选择；图表轴、标签、表格与 hover 同步适配浅色背景。

## 2026-10-12 官方政策补录（AA 实测值沿用 10/10 快照）

- **OpenAI GPT-6.1 Sol Ultrafast（10/8）**：这是 GPT-6.1 Sol 的低延迟服务档位，**不是新模型或新 reasoning 档位**。官方 API 定价 $12/M input、$60/M output，为 Standard 的 6×；不能把官方最高可达 8× 速度提升当作能力分数。Work / Codex 仅 Pro $500、符合条件的 Enterprise / Edu 支持；Pro $500 内含使用量按 Standard 的 8× 扣减，额度用尽后 credits 按 Standard 的 6× 扣减。Plus、Pro $100/$200 和 Business 暂不支持（购买 credits 也不解锁）。对应第三方 AA 能力/单任务成本数据未改变，**不新增虚构的 Ultrafast 测试点**。[官方产品文档](https://developers.openai.com/api/docs/models/gpt-6.1-sol) · [官方 Work/Codex 用量政策](https://help.openai.com/en/articles/20001516-managing-usage-with-gpt-6-astra-in-work-and-codex) · [官方推出公告](https://community.openai.com/t/ultrafast-is-rolling-out-today-for-gpt-6-1-sol-in-the-api-codex-and-chatgpt-work/1404475)
- **Google Gemini API 生命周期（10/8）**：`gemini-3.7-flash` 已弃用并自动路由至 `gemini-3.8-flash`，`gemini-3.5-flash` 已弃用并自动路由至 `gemini-3.6-flash`；`deep-research-pro-preview-12-2025` 已弃用，计划 **10/23 停止服务**，应迁移至 `deep-research-preview-04-2026` 或 `deep-research-max-preview-04-2026`。当前图表未包含上述已弃用旧型号，故不新增对比点。[官方 Gemini API release notes](https://ai.google.dev/gemini-api/docs/changelog)
- **推荐未调整**：前沿性价比仍为 GPT-6.1 Sol · Medium，绝对能力为 Claude Opus 5.5 · Max；订阅 Plan 推荐不变。Ultrafast 的速度、购买资格与额度消耗单独披露，不得混入同一 AA 成本/能力坐标。

## 2026-10 快照变化

- **Google AI Ultra（已于 2026-05 宣布，本次修正旧快照）**：不再是单一 $249.99/月；美国官网现列 **Ultra 5x $99.99/月**、**Ultra 20x $199.99/月**，分别提供约 AI Pro 的 5x / 20x Gemini App 与 Antigravity 用量。Google AI Plus 为 $4.99/月、Google AI Pro 为 $19.99/月（美国官网月价）。
- **Gemini App 个人账号（2026-10-09 起逐步实施，已被 2026-12-06 条目取代）**：当时 Google 专项通知列出 Free 手动可选 Flash-Lite；AI Plus 可选 Flash-Lite / Flash、不再提供手动 Pro；AI Pro 与 Ultra 可选 Flash-Lite / Flash / Pro。**现官方订阅页与帮助页已改为 Gemini 4 命名（Plus=Hydrogen、Pro=Hydrogen+Neon、Ultra=Hydrogen+Neon+Carbon），本条仅作历史记录。**当时说明：*通用帮助页仍描述 Auto 自动模型路由/动态访问，故“手动不可选”不等于证明后台绝不使用高级模型；此限制也不等同 Gemini Developer API 政策。*
- **Gemini reasoning 档位**：官方 Gemini App 帮助文档列出 Low / Medium / High，可手动选择时由账户权限与模型决定。高 thinking level 可能占用更多订阅额度；这是 **Gemini App 产品设置**，未当作独立的 API 模型 benchmark 点。<https://support.google.com/gemini/answer/18648722?hl=en>
- **来源**：[Google AI 订阅官网](https://gemini.google.com/advanced) · [Google 2026 I/O 官方公告](https://blog.google/products-and-platforms/products/google-one/google-ai-subscriptions/) · [Google Gemini 访问政策](https://support.google.com/gemini/answer/17004136?hl=en) · [通用额度文档](https://support.google.com/gemini/answer/16275805?hl=en)

- **Claude Haiku 5.5（10/7）**：新增 Low / Medium / High / XHigh / Max 五个 AA 实测点；AA Index 29 → 43，AA task cost $0.02 → $0.21。官方定价（≤100K prompt）为 $0.10/M input、$0.50/M output、$0.01/M cache read。
- **Claude Sonnet 5.5（10/7）**：Anthropic 将 cache read 从 $0.20/M 下调到 $0.10/M；按当前 AA 统一口径刷新后，Low / Medium / High / XHigh / Max task cost 约为 $0.35 / $0.48 / $0.88 / $2.01 / $5.46。
- **Claude Max / Team（10/7）**：Max 5x / 20x 新增 $100 / $200 每月 Claude Platform API credit；Team 按席位发放并共享池化，最高 $500/月。该 credit 不能用于 Claude 或 Claude Code 的额外交互用量。
- **GPT-6 in ChatGPT（10/7）**：Plus / Pro / Business / Enterprise 的 Chat 默认进入 GPT-6 Sol；Pro 的 Pro reasoning 继续使用 GPT-6 Astra。Work / Codex 模型未因这次 Chat 发布而替换。
- **OpenAI Pro policy**：Pro 200 已重新开放新订阅；官方同时注明非 grandfathered 的新 Pro 订阅内含用量低于旧档。Pro 500 仍是唯一包含 Astra Ultrafast 的自助 Pro 档。
- **Claude Fable 5.1**：继续保留当前实测前沿点。
- **Gemini 4 Argon（当时状态）**：10 月 10 日快照仍为 limited rollout / preview；该状态已被 **2026-10-13 GA** 的官方发布取代，现以页面顶部新章节为准。
- **GPT-6 Sol**：保留历史对比，但默认隐藏，由 GPT-6.1 Sol 取代当前位置。

**推荐结论未变化**：前沿性价比仍为 **GPT-6.1 Sol · Medium**；绝对能力仍为 **Claude Opus 5.5 · Max**。原有跨厂商 Plan 推荐不变；Google 的新 Ultra 5x 现在提供介于 AI Pro 与最高 Ultra 之间的重度使用选项。Claude Max 新增 API credit 价值仍保留。

更完整的来源链接在网页的 **Methodology & Sources** 区域以及 `data.js` 中。

## 2026-10-19 Anthropic Fast Mode 政策核实

- **Claude Opus 5.5 Fast Mode（10 月 15 日）**：Anthropic 已将 Fast Mode 从研究预览转为正式开放；Claude Platform 与 Claude Code 可使用，速度最高约为标准模式的 2.5×。官方 API 价格为 **$8/百万输入 tokens、$40/百万输出 tokens**，标准模式仍为 **$4/$20**。Fast Mode 是速度/计费服务模式，**不是新的模型能力或 reasoning effort 档位**；不新增 AA 能力点，也不将订阅额度换算为 API token 成本。[Anthropic 官方模型与定价](https://www.anthropic.com/claude-opus-5-5)

## 本地运行

这是纯静态站点，不需要构建步骤：

```bash
python3 -m http.server 8000
```

然后打开 `http://localhost:8000`。

## Project

- Live site: https://blackkcold.github.io/frontier-model-efficiency-map/
- License: [MITNC-1.0 (MIT + NO CLAUDE)](LICENSE), source-available (not OSI-approved open source). Applies to project-owned code, original documentation, design and compilation to the extent protected and owned by the project. Third-party benchmark measurements, pricing, linked sources, trademarks and other third-party material are **not** relicensed by this notice; their respective rights and terms remain intact. Earlier versions retain their existing grants.
- Contribution: [CONTRIBUTING.md](CONTRIBUTING.md)
- Security: [SECURITY.md](SECURITY.md)
- Validation: `Static validation`
- Deployment: GitHub Pages
- Governance: CODEOWNERS + protected `main`

---

<p align="center">
  <sub>Static site · No analytics · No tracking · Built for GitHub Pages</sub>
</p>
