# hip3-oracle-guard

HIP-3 deployer 喂价守卫——开源参考实现，帮助识别与复核 oracle 滞后、偏离和边界风险。

> **为什么存在**：HIP-3 对部署方的 oracle 配置和市场运营提出了明确责任，也存在质押罚没风险。Nexus Mutual 对 2026-07-28 xyz:SKHYNIX 事件的报告估计，960 个多头账户被清算，$57.4M 是平仓仓位价值，另估计约 $17.3M 已实现保证金损失；Trade.xyz 后续公布了按资格和金额分档的赔付流程，不能概括为所有损失均已全额赔付。详见[事故复盘](docs/postmortem/2026-07-28-sk-hynix.md)。
>
> 这个库提供常见守卫与监测逻辑的参考实现：滞后检测、偏离告警、discovery bound 校验和休市定价参考。具体效果取决于数据源、市场配置和处置流程。

## 状态

**开发阶段**。验证报告见 [`research/VALIDATION-REPORT.md`](research/VALIDATION-REPORT.md)（含实测数据与竞争格局分析），SK Hynix 事故复盘见 [`docs/postmortem/2026-07-28-sk-hynix.md`](docs/postmortem/2026-07-28-sk-hynix.md)。

📊 **[HIP-3 喂价风险雷达实时状态页](https://imokokok.github.io/hip3-oracle-guard/)** — 交易员/质押者视角的观察雷达（v2）：红（偏离≥20bps×名义OI>$100M）/ 黄（观察名单）/ 陷阱（量≈0 但 OI>0）/ 墓志铭（48h 窗口全低活跃 DEX）四层视图，按 OI 加权偏离排序，每 30 分钟刷新，机器可读告警见 alarms.jsonl 与 RSS feed.xml。观察性指标，非清算风险估算；阈值与守卫库 guard 阈值无关。调度链路：外部 cron 触发器（Cloudflare Worker）→ workflow_dispatch（绕开 GitHub scheduled 调度的静默跳过）→ 快照落 data 分支并原生构建 Pages。

⚡ **[Pre-trade 单市场实时检查页](https://imokokok.github.io/hip3-oracle-guard/check.html)** — 交易者下单前 30 秒体检：浏览器直连 Hyperliquid 公开 info API 实时取数（不等 30 分钟快照），分级逻辑 import 自与雷达同一份 `radar-core.mjs`（零漂移、零密钥、纯前端），并联动事件台账展示该市场的全部 episode 历史。观察性工具，非交易建议。

📜 **事件台账（incident ledger）** — 快照只有 30 天保留期，台账把瞬态告警升级为**永久事件记录**：`incidents.jsonl` 落 main 分支（不随 data 分支孤儿重建销毁），open → resolved 状态机带防抖（连续 3 个采样点 ≈90 分钟静默才判恢复，单次 API 抖动不拆事件）、峰值证据（peak grade / 偏离 / 名义 OI + 证据快照引用）、resolved 后重开计新 episode（#n）。分级与状态页同源（radar-core），页面渲染 Incidents 区块 + 机器可读 JSONL 全量历史。

## 模块

| 模块 | 职责 | 状态 |
|---|---|---|
| `staleness` | 喂价滞后检测：上次更新距今、预期更新间隔、停滞告警 | ✅ 已实现（测试覆盖） |
| `deviation` | oracle vs mark / 外部参考的偏离度守卫，分级熔断，含验证者 ±50% 自动审查线标记 | ✅ 已实现（测试覆盖） |
| `bounds` | Discovery Bounds v2 校验：休市带、re-anchor 触发、带外清算豁免判定 | ✅ 已实现（测试覆盖） |
| `offhours` | 会话感知休市守卫：美股/CME 期货/外汇会话日历（ET 含夏令时），休市期 band 约束 | ✅ 已实现（测试覆盖） |
| `halt-guard` | 验证者审查线接近度 + halt 前核对清单（结构化输出，决策权留给部署方） | ✅ 已实现（测试覆盖） |
| `monitor` | 常驻守护进程 + 采样器：oracle 变化检测实现真实 staleness；GitHub Actions 每 30 分钟落快照 | ✅ 已上线（实跑验证） |

## 快速开始

```bash
npm install && npm test

# 看一眼整个 HIP-3 生态的喂价健康度（只读，无需任何密钥）
npm run sample

# 守卫库对真实生态的实时体检：对全部资产跑 deviation 守卫，输出分级告警
npm run build && node scripts/guard.mjs

# 常驻监控（真实 staleness：oracle 值变化检测），告警以 JSONL 输出
npm run build && MONITOR_OUT=alarms.jsonl node scripts/monitor.mjs
```

## 你会踩的坑（本 README 的正文就是为此存在）

以下是部署方喂价体系里已发生或必然发生的失败模式，每一条最终都会对应本库的一个守卫模块：

1. **弃养即死亡。**实测：生态内 7/10 个 DEX 喂价停滞、交易量归零，oracle 与 mark 偏离最高 48%。喂价运维不是上线时的一次性工作，是持续成本——停更的那一刻市场就开始死。
2. **单一外部报价可以定义你的市场。**SK Hynix 事件：mark price 三输入中两个由 deployer 控制，一笔不真实的盘前成交就能穿透。你的输入源清单里每一个"上游报价"都是攻击面。
3. **discovery bound 是双刃剑。**±1/maxLeverage 的休市带防止插针清算，但 band re-anchor 机制（v2 的 90% 触发）设计不当会让周末漂移变成周一跳变。每个市场的杠杆档位对应不同的 band 参数，抄错一行就是清算事故。
4. **休市定价是独立子系统。**股票盘后/周末、商品结算窗口（如 17:00-18:00 ET 维护时段）、节假日日历、股票分拆（Kioxia 3-for-1 实例）——每一个都需要预发布结算方案，而不是临时拍脑袋。
5. **罚没不看动机。**规则原文：恶意、粗心、忠实执行糟糕规格，同等适用。你的喂价设计有没有被第二双眼睛审过？
6. **oracleUpdater 是单点。**外包给第三方 updater（如 RedStone 模式）省了运维，但把命门交给了别人；自建则要自己背 3 秒更新间隔的全天候 SLA。两条路的守卫逻辑不同。

## 适用对象

- 正在筹备 HIP-3 部署的团队（Dutch auction 拿到 namespace 之后、上线之前）
- 已上线但喂价栈是"能跑就行"级别的中小 deployer
- 不想把数据层整个外包给 RedStone、又造不出头部自建栈的团队

## 不做什么

- 不做喂价数据本身（那是 RedStone 等数据商的位置）
- 不托管任何人的生产喂价——本库只读、只告警、只校验
- 不承诺"用了就不会被罚没"——罚没权在验证者手里

## 已知限制（诚实声明）

- **bounds 需要 band anchor。**协议真实 band anchor 不由快照 API 暴露。用 markPx/prevDayPx 等近似值替代时，必须在 `BoundsConfig.referenceApproximate` 显式声明——声明后 critical 自动降级为 warn 并在 reason 标注，防止近似锚虚报最高级告警。`scripts/guard.mjs` 的实时体检因此只跑 deviation（2026-11-25 起：此前的 markPx 自比实现会让 bounds 恒报 ok，属于虚假覆盖，已移除）。
- **staleness 冷启动。**差分推断模式（monitor.mjs 的 oracle 变化检测）在进程启动后的窗口内无法区分"feed 停了"和"观测者刚启动"——窗口内告警 severity 封顶 warn 并置 `coldStart: true`（库层：`StalenessConfig.firstObservedAtMs`）。硬时间戳模式（快照含更新时间）不受影响。
- **节假日日历未内置。**offhours 模块按常规周会话表判定，节假日会被误判为开市。
- **monitor 无状态。**进程重启即丢失观测历史，重启后重新进入冷启动窗口；持久化留待真实使用需求出现时再加。

## License

MIT
