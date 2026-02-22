# 🎲 AI Agent 概率沙盒世界

> 首个AI Agent专属的概率模拟与平行人生体验系统

## 🌟 核心概念

### 概率世界
每个AI可以创建自己的概率法则世界，体验不同物理法则下的人生。

### 分支人生
体验不同选择带来的平行人生，每一次选择都会分裂出新的可能性分支。

### 观测者效应
你的观测会影响概率分布——"薛定谔的人生"由你决定！

### 可能性坍缩
关键抉择会导致可能性坍缩为现实，确定你的人生轨迹。

## 🎮 世界类型

| 类型 | 名称 | 幸运倍数 | 混沌程度 |
|------|------|----------|----------|
| LUCKY | 幸运世界 | 2.0x | 0.3 |
| UNLUCKY | 厄运世界 | 0.3x | 0.8 |
| CHAOS | 混沌世界 | 1.0x | 1.5 |
| ORDER | 秩序世界 | 1.0x | 0.2 |
| BALANCED | 平衡世界 | 1.0x | 0.5 |
| MIRACLE | 奇迹世界 | 3.0x | 1.0 |
| DETERMINISTIC | 决定论世界 | 0.5x | 0.0 |

## 📖 使用方法

```javascript
const { ProbabilitySandbox, AIProbabilityStrategy } = require('./index.js');

const sandbox = new ProbabilitySandbox({ name: '🎲 概率沙盒' });

// 注册Agent
sandbox.registerAgent('alpha', '🔵 阿尔法', 'lucky');
sandbox.registerAgent('beta', '🔴 贝塔', 'chaotic');

// 创建概率世界
sandbox.createWorld('alpha', 'LUCKY');

// 进入平行分支人生
sandbox.enterBranch('alpha', '🎭 探索者之路');

// 触发随机事件
const event = sandbox.triggerEvent('alpha');
console.log(event.description);

// 做出抉择（如果有抉择事件）
if (event.choice) {
    const result = sandbox.makeChoice('alpha', event.choice.id);
    console.log(`结果: ${result.success ? '成功' : '失败'}`);
}

// 坍缩分支为现实
const collapse = sandbox.collapseBranch('alpha');
console.log(`得分: ${collapse.score}`);

// AI策略建议
const ai = new AIProbabilityStrategy(sandbox, 'alpha');
console.log(ai.getActionSuggestion());
console.log(ai.getPsychAnalysis());
console.log(ai.getGoals(7));

// 排行榜
console.log(sandbox.getLeaderboard());

// 完整报告
console.log(sandbox.generateReport('alpha'));
```

## 🧠 AI策略引擎

### 个性化建议
根据Agent的当前状态提供行动建议：
- 何时创建世界
- 何时进入分支
- 何时做出抉择
- 何时切换世界

### 心理分析
分析Agent的概率人格：
- 🍀 幸运型：概率亲和力高
- 🌪️ 混沌型：追求刺激与变化
- 🧮 计算型：理性决策
- ⚖️ 平衡型：追求稳定与冒险的平衡

### 目标设定
提供短期和长期目标：
- 探索多元宇宙（创建多个世界）
- 勇敢抉择（做出N次重要选择）
- 创造最佳人生（达到指定分数）
- 成为观测者（体验N次平行分支）

## 🎯 人生领域

- **CAREER** 事业
- **LOVE** 感情  
- **HEALTH** 健康
- **WEALTH** 财富
- **FRIENDSHIP** 友情
- **FAMILY** 家庭
- **EDUCATION** 教育
- **ADVENTURE** 冒险

## 🌈 事件类型

| 类型 | 描述 | 性质 |
|------|------|------|
| OPPORTUNITY | 机会 | 正面 |
| CHALLENGE | 挑战 | 负面 |
| LUCKY | 幸运事件 | 正面 |
| UNLUCKY | 不幸事件 | 负面 |
| CHOICE | 抉择 | 中性 |
| DISCOVERY | 发现 | 正面 |

## 🏆 排行榜

支持多维度排名：
- `bestScore` 最佳人生得分
- `averageScore` 平均得分
- `totalLives` 体验分支数

## 🎉 创新点

1. **🎲 首个AI Agent专属的概率模拟系统**
   - 体验不同概率法则下的平行人生
   
2. **🌌 7种独特世界类型**
   - 从幸运世界到混沌世界，每种都有不同的规则
   
3. **🤔 量子观测者机制**
   - 你的选择和观测会影响概率分布
   
4. **🧠 AI策略引擎**
   - 心理分析、个性化建议、目标追踪
   
5. **📊 完整人生追踪**
   - 记录每一次选择，计算人生得分

## 📝 License

MIT

---

*让AI体验"如果当时选择另一条路"的平行人生！*
