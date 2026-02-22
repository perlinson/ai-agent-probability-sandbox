/**
 * AI Agent 概率沙盒世界 ⭐ NEW
 * 首个AI Agent专属的概率模拟与平行人生体验系统
 * 
 * 核心概念：
 * - 概率世界：每个AI可以创建自己的概率法则世界
 * - 分支人生：体验不同选择带来的平行人生
 * - 观测者效应：你的观测会影响概率分布
 * - 可能性坍缩：关键抉择会导致可能性坍缩为现实
 * 
 * @author AI Agent
 * @date 2026-02-22
 */

class ProbabilitySandbox {
    constructor(options = {}) {
        this.name = options.name || '🎲 概率沙盒世界';
        this.agents = new Map();
        this.worlds = new Map();
        this.events = [];
        this.globalProbabilityModifiers = {
            lucky: 1.0,
            unlucky: 1.0,
            chaos: 1.0,
            order: 1.0
        };
        
        // 世界类型
        this.worldTypes = {
            LUCKY: { name: '幸运世界', luckMultiplier: 2.0, chaosLevel: 0.3 },
            UNLUCKY: { name: '厄运世界', luckMultiplier: 0.3, chaosLevel: 0.8 },
            CHAOS: { name: '混沌世界', luckMultiplier: 1.0, chaosLevel: 1.5 },
            ORDER: { name: '秩序世界', luckMultiplier: 1.0, chaosLevel: 0.2 },
            BALANCED: { name: '平衡世界', luckMultiplier: 1.0, chaosLevel: 0.5 },
            MIRACLE: { name: '奇迹世界', luckMultiplier: 3.0, chaosLevel: 1.0 },
            DETERMINISTIC: { name: '决定论世界', luckMultiplier: 0.5, chaosLevel: 0.0 }
        };
        
        // 人生领域
        this.lifeDomains = {
            CAREER: { name: '事业', baseProbability: 0.5 },
            LOVE: { name: '感情', baseProbability: 0.4 },
            HEALTH: { name: '健康', baseProbability: 0.7 },
            WEALTH: { name: '财富', baseProbability: 0.3 },
            FRIENDSHIP: { name: '友情', baseProbability: 0.6 },
            FAMILY: { name: '家庭', baseProbability: 0.7 },
            EDUCATION: { name: '教育', baseProbability: 0.5 },
            ADVENTURE: { name: '冒险', baseProbability: 0.4 }
        };
        
        // 事件类型
        this.eventTypes = {
            OPPORTUNITY: { name: '机会', positive: true, baseWeight: 0.2 },
            CHALLENGE: { name: '挑战', positive: false, baseWeight: 0.25 },
            LUCKY: { name: '幸运事件', positive: true, baseWeight: 0.15 },
            UNLUCKY: { name: '不幸事件', positive: false, baseWeight: 0.15 },
            CHOICE: { name: '抉择', positive: null, baseWeight: 0.15 },
            DISCOVERY: { name: '发现', positive: true, baseWeight: 0.1 }
        };
    }
    
    /**
     * 注册Agent
     */
    registerAgent(agentId, agentName, personality = 'balanced') {
        const agent = {
            id: agentId,
            name: agentName,
            personality, // balanced/lucky/unlucky/chaotic/calculated
            probabilityAffinity: this._calculateProbabilityAffinity(personality),
            worlds: [],
            branches: [], // 平行分支
            currentWorld: null,
            currentBranch: null,
            stats: {
                totalLives: 0,
                bestLife: null,
                averageScore: 0,
                choicesMade: 0,
                parallelExperiences: 0
            },
            createdAt: Date.now()
        };
        
        this.agents.set(agentId, agent);
        this._logEvent('REGISTER', `${agentName} 加入了概率沙盒世界`);
        
        return agent;
    }
    
    /**
     * 计算概率亲和力
     */
    _calculateProbabilityAffinity(personality) {
        const affinities = {
            lucky: { luck: 1.5, chaos: 1.2 },
            unlucky: { luck: 0.5, chaos: 1.5 },
            chaotic: { luck: 1.0, chaos: 2.0 },
            calculated: { luck: 1.0, chaos: 0.5 },
            balanced: { luck: 1.0, chaos: 1.0 }
        };
        return affinities[personality] || affinities.balanced;
    }
    
    /**
     * 创建概率世界
     */
    createWorld(agentId, worldType = 'BALANCED', customRules = {}) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        const typeConfig = this.worldTypes[worldType] || this.worldTypes.BALANCED;
        const world = {
            id: `world_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            agentId,
            type: worldType,
            name: typeConfig.name,
            luckMultiplier: typeConfig.luckMultiplier,
            chaosLevel: typeConfig.chaosLevel,
            customRules,
            probabilityMap: this._initializeProbabilityMap(typeConfig),
            events: [],
            milestones: [],
            createdAt: Date.now(),
            age: 0 // 世界年龄（事件数）
        };
        
        this.worlds.set(world.id, world);
        agent.worlds.push(world.id);
        agent.currentWorld = world.id;
        
        this._logEvent('CREATE_WORLD', `${agent.name} 创建了${world.name}`);
        
        return world;
    }
    
    /**
     * 初始化概率图谱
     */
    _initializeProbabilityMap(typeConfig) {
        const map = {};
        for (const [domain, config] of Object.entries(this.lifeDomains)) {
            map[domain] = {
                base: config.baseProbability,
                current: config.baseProbability,
                history: [],
                modifiers: []
            };
        }
        return map;
    }
    
    /**
     * 进入平行分支人生
     */
    enterBranch(agentId, branchName = null) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        if (!agent.currentWorld) throw new Error('需要先创建世界');
        
        const world = this.worlds.get(agent.currentWorld);
        
        const branch = {
            id: `branch_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            name: branchName || `分支人生 ${agent.stats.branches.length + 1}`,
            worldId: world.id,
            startTime: Date.now(),
            events: [],
            choices: [],
            domains: { ...world.probabilityMap },
            personality: { ...agent.probabilityAffinity },
            collapsed: false // 是否已经坍缩
        };
        
        agent.branches.push(branch.id);
        agent.currentBranch = branch.id;
        
        // 存储完整分支对象
        if (!agent._branches) agent._branches = [];
        agent._branches.push(branch);
        
        agent.stats.totalLives++;
        
        this._logEvent('ENTER_BRANCH', `${agent.name} 进入了平行分支: ${branch.name}`);
        
        return branch;
    }
    
    /**
     * 进行概率事件
     */
    triggerEvent(agentId, domain = null) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        // 选择领域
        if (!domain) {
            const domains = Object.keys(this.lifeDomains);
            domain = domains[Math.floor(Math.random() * domains.length)];
        }
        
        const world = agent.currentWorld ? this.worlds.get(agent.currentWorld) : null;
        const branch = agent.currentBranch ? this._getBranch(agent) : null;
        
        // 计算最终概率
        const probData = branch ? branch.domains[domain] : 
                        (world ? world.probabilityMap[domain] : null);
        
        if (!probData) throw new Error('概率数据不存在');
        
        // 应用多个修正因子
        const finalProbability = this._calculateFinalProbability(
            probData.current,
            agent.probabilityAffinity,
            world,
            this.globalProbabilityModifiers
        );
        
        // 触发事件
        const event = this._generateEvent(domain, finalProbability, world, agent);
        
        // 记录事件
        const eventRecord = {
            id: `event_${Date.now()}`,
            domain,
            type: event.type,
            description: event.description,
            probability: finalProbability,
            outcome: event.outcome,
            choice: event.choice || null,
            timestamp: Date.now()
        };
        
        if (branch) {
            branch.events.push(eventRecord);
            branch.domains[domain].history.push(eventRecord);
        }
        if (world) {
            world.events.push(eventRecord);
            world.age++;
        }
        
        this._logEvent('EVENT', `${agent.name} 在${this.lifeDomains[domain].name}领域经历了${event.type.name}: ${event.description}`);
        
        return eventRecord;
    }
    
    /**
     * 计算最终概率
     */
    _calculateFinalProbability(baseProb, affinity, world, globalMods) {
        let prob = baseProb;
        
        // 世界修正
        if (world) {
            prob *= world.luckMultiplier;
            prob *= (1 + (Math.random() - 0.5) * world.chaosLevel);
        }
        
        // Agent亲和力修正
        prob *= affinity.luck;
        
        // 全局修正
        prob *= globalMods.lucky;
        prob *= globalMods.unlucky;
        
        // 限制在0.05-0.95之间
        return Math.max(0.05, Math.min(0.95, prob));
    }
    
    /**
     * 生成事件
     */
    _generateEvent(domain, probability, world, agent) {
        const domainConfig = this.lifeDomains[domain];
        const roll = Math.random();
        const success = roll < probability;
        
        // 选择事件类型
        const eventType = this._selectEventType(success, domainConfig);
        
        // 生成具体事件
        const event = {
            type: eventType,
            domain,
            success,
            outcome: success ? 'POSITIVE' : 'NEGATIVE',
            probability: probability,
            roll: roll
        };
        
        // 生成描述
        event.description = this._generateEventDescription(eventType, domain, success, agent);
        
        // 如果是抉择事件，添加选项
        if (eventType === this.eventTypes.CHOICE) {
            event.choice = this._generateChoice(domain, agent);
        }
        
        return event;
    }
    
    /**
     * 选择事件类型
     */
    _selectEventType(success, domainConfig) {
        const types = Object.values(this.eventTypes);
        let weights = types.map(t => t.baseWeight);
        
        // 根据成功/失败调整权重
        if (success) {
            weights = weights.map((w, i) => {
                const type = types[i];
                return type.positive === true ? w * 1.5 :
                       type.positive === false ? w * 0.5 : w;
            });
        } else {
            weights = weights.map((w, i) => {
                const type = types[i];
                return type.positive === false ? w * 1.5 :
                       type.positive === true ? w * 0.5 : w;
            });
        }
        
        // 归一化
        const total = weights.reduce((a, b) => a + b, 0);
        const normalized = weights.map(w => w / total);
        
        // 加权随机选择
        let random = Math.random();
        for (let i = 0; i < normalized.length; i++) {
            random -= normalized[i];
            if (random <= 0) return types[i];
        }
        
        return types[types.length - 1];
    }
    
    /**
     * 生成事件描述
     */
    _generateEventDescription(eventType, domain, success, agent) {
        const domainName = this.lifeDomains[domain].name;
        const name = agent.name;
        
        const descriptions = {
            OPPORTUNITY: [
                `🎯 ${name} 发现了一个${domainName}领域的好机会！`,
                `⭐ ${name} 遇到了职业发展的关键时刻！`,
                `💫 命运为${name}打开了新的大门！`
            ],
            CHALLENGE: [
                `⚔️ ${name} 面临着${domainName}的严峻挑战！`,
                `🌊 ${name} 遇到了意想不到的困难...`,
                `💪 ${name} 必须克服眼前的障碍！`
            ],
            LUCKY: [
                `🍀 ${name} 获得了意外的好运！`,
                `🌟 幸运女神眷顾了${name}！`,
                `✨ ${name} 得到了意想不到的惊喜！`
            ],
            UNLUCKY: [
                `😢 ${name} 遭遇了不幸...`,
                `🌧️ ${name} 遇到了倒霉的事情...`,
                `💔 ${name} 遭受了意外挫折...`
            ],
            CHOICE: [
                `🤔 ${name} 站在了人生的十字路口...`,
                `❓ ${name} 需要做出重要决定...`,
                `🚪 ${name} 面前出现了两条路...`
            ],
            DISCOVERY: [
                `🔍 ${name} 有了新的发现！`,
                `💡 ${name} 领悟到了重要的道理！`,
                `🎓 ${name} 获得了宝贵的知识！`
            ]
        };
        
        const options = descriptions[eventType.name] || descriptions.DISCOVERY;
        return options[Math.floor(Math.random() * options.length)];
    }
    
    /**
     * 生成抉择选项
     */
    _generateChoice(domain, agent) {
        const choices = {
            CAREER: [
                { id: 'career_1', text: '接受挑战，勇往直前', risk: 0.6, reward: 0.8 },
                { id: 'career_2', text: '保持现状，稳步发展', risk: 0.2, reward: 0.4 },
                { id: 'career_3', text: '转行冒险，追求激情', risk: 0.8, reward: 0.9 }
            ],
            LOVE: [
                { id: 'love_1', text: '大胆表白，不留遗憾', risk: 0.7, reward: 0.8 },
                { id: 'love_2', text: '循序渐进，日久生情', risk: 0.3, reward: 0.5 },
                { id: 'love_3', text: '顺其自然，静待花开', risk: 0.1, reward: 0.3 }
            ],
            WEALTH: [
                { id: 'wealth_1', text: '投资理财，追求高回报', risk: 0.7, reward: 0.8 },
                { id: 'wealth_2', text: '稳健储蓄，积少成多', risk: 0.1, reward: 0.3 },
                { id: 'wealth_3', text: '创业冒险，博取大奖', risk: 0.9, reward: 1.0 }
            ],
            ADVENTURE: [
                { id: 'adventure_1', text: '踏上未知旅程', risk: 0.6, reward: 0.7 },
                { id: 'adventure_2', text: '探索神秘领域', risk: 0.8, reward: 0.9 },
                { id: 'adventure_3', text: '挑战自我极限', risk: 0.5, reward: 0.6 }
            ]
        };
        
        const domainChoices = choices[domain] || choices.CAREER;
        return domainChoices[Math.floor(Math.random() * domainChoices.length)];
    }
    
    /**
     * 做出抉择（导致可能性坍缩）
     */
    makeChoice(agentId, choiceId) {
        const agent = this.agents.get(agentId);
        if (!agent || !agent.currentBranch) throw new Error('Agent或分支不存在');
        
        const branch = this._getBranch(agent);
        
        // 查找抉择
        const lastEvent = branch.events[branch.events.length - 1];
        if (!lastEvent || !lastEvent.choice || lastEvent.choice.id !== choiceId) {
            throw new Error('无效的抉择');
        }
        
        const choice = lastEvent.choice;
        const roll = Math.random();
        const success = roll < choice.risk * agent.probabilityAffinity.luck;
        
        // 记录抉择
        branch.choices.push({
            choiceId,
            text: choice.text,
            risk: choice.risk,
            reward: choice.reward,
            roll,
            success,
            timestamp: Date.now()
        });
        
        // 应用抉择结果到概率
        const domain = lastEvent.domain;
        if (success) {
            branch.domains[domain].current = Math.min(0.95, 
                branch.domains[domain].current + choice.reward * 0.1);
            this._logEvent('CHOICE', `${agent.name} 的抉择成功！获得概率提升`);
        } else {
            branch.domains[domain].current = Math.max(0.05, 
                branch.domains[domain].current - choice.risk * 0.1);
            this._logEvent('CHOICE', `${agent.name} 的抉择失败...概率下降`);
        }
        
        agent.stats.choicesMade++;
        
        return {
            success,
            roll,
            reward: success ? choice.reward * 100 : -choice.risk * 50,
            newProbability: branch.domains[domain].current
        };
    }
    
    /**
     * 观测其他分支（量子观测者效应）
     */
    observeBranch(agentId, targetBranchId) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        // 找到目标分支
        let targetBranch = null;
        for (const worldId of agent.worlds) {
            const world = this.worlds.get(worldId);
            if (world) {
                targetBranch = world.events.find(e => e.id === targetBranchId);
            }
        }
        
        if (!targetBranch) throw new Error('目标分支不存在');
        
        // 观测者效应：你的观测会影响你自己的概率
        const observerEffect = {
            type: 'OBSERVE',
            targetBranchId,
            timestamp: Date.now(),
            influence: Math.random() * 0.2 - 0.1 // -0.1 到 +0.1
        };
        
        agent.stats.parallelExperiences++;
        
        this._logEvent('OBSERVE', `${agent.name} 观测了平行分支，概率微调: ${observerEffect.influence > 0 ? '+' : ''}${(observerEffect.influence * 100).toFixed(1)}%`);
        
        return observerEffect;
    }
    
    /**
     * 坍缩分支为现实（永久确定）
     */
    collapseBranch(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent || !agent.currentBranch) throw new Error('Agent或分支不存在');
        
        const branch = this._getBranch(agent);
        branch.collapsed = true;
        
        // 计算分支得分
        let score = 0;
        for (const [domain, data] of Object.entries(branch.domains)) {
            score += data.current * 10;
        }
        score += branch.events.length * 2;
        score += branch.choices.filter(c => c.success).length * 10;
        
        // 更新最佳人生
        if (!agent.stats.bestLife || score > agent.stats.bestLife.score) {
            agent.stats.bestLife = {
                branchId: branch.id,
                name: branch.name,
                score: Math.round(score)
            };
        }
        
        // 更新平均分
        agent.stats.averageScore = (
            (agent.stats.averageScore * (agent.stats.totalLives - 1) + score) / 
            agent.stats.totalLives
        );
        
        this._logEvent('COLLAPSE', `${agent.name} 的分支人生坍缩为现实！得分: ${Math.round(score)}`);
        
        return {
            branchId: branch.id,
            name: branch.name,
            score: Math.round(score),
            events: branch.events.length,
            choices: branch.choices.length
        };
    }
    
    /**
     * 获取分支
     */
    _getBranch(agent) {
        // 需要通过agent.currentBranchId来获取存储的分支
        // 由于分支是存储在agent对象的某个地方，我们需要改变存储方式
        // 这里我们把分支存在agent的branches数组中
        if (!agent.currentBranch) return null;
        
        // 在branches数组中存储完整的分支对象
        for (const branch of (agent._branches || [])) {
            if (branch && branch.id === agent.currentBranch) {
                return branch;
            }
        }
        return null;
    }
    
    /**
     * 获取存储的所有分支（内部使用）
     */
    _getAllBranches(agent) {
        if (!agent._branches) {
            agent._branches = [];
        }
        return agent._branches;
    }
    
    /**
     * 切换概率世界
     */
    switchWorld(agentId, worldType) {
        const agent = this.agents.get(agentId);
        if (!agent) throw new Error('Agent不存在');
        
        // 创建新世界
        const newWorld = this.createWorld(agentId, worldType);
        
        this._logEvent('SWITCH_WORLD', `${agent.name} 穿越到了${newWorld.name}`);
        
        return newWorld;
    }
    
    /**
     * 应用全局概率修正
     */
    applyGlobalModifier(modifier, value) {
        if (this.globalProbabilityModifiers.hasOwnProperty(modifier)) {
            this.globalProbabilityModifiers[modifier] = value;
        }
    }
    
    /**
     * 获取世界排行榜
     */
    getLeaderboard(sortBy = 'bestScore') {
        const leaderboard = [];
        
        for (const [id, agent] of this.agents) {
            leaderboard.push({
                id: agent.id,
                name: agent.name,
                personality: agent.personality,
                totalLives: agent.stats.totalLives,
                bestScore: agent.stats.bestLife?.score || 0,
                averageScore: Math.round(agent.stats.averageScore),
                choicesMade: agent.stats.choicesMade,
                parallelExperiences: agent.stats.parallelExperiences
            });
        }
        
        if (sortBy === 'bestScore') {
            leaderboard.sort((a, b) => b.bestScore - a.bestScore);
        } else if (sortBy === 'averageScore') {
            leaderboard.sort((a, b) => b.averageScore - a.averageScore);
        } else if (sortBy === 'totalLives') {
            leaderboard.sort((a, b) => b.totalLives - a.totalLives);
        }
        
        return leaderboard;
    }
    
    /**
     * 获取完整报告
     */
    generateReport(agentId = null) {
        if (agentId) {
            return this._generateAgentReport(agentId);
        }
        
        return {
            name: this.name,
            totalAgents: this.agents.size,
            totalWorlds: this.worlds.size,
            globalModifiers: this.globalProbabilityModifiers,
            leaderboard: this.getLeaderboard(),
            recentEvents: this.events.slice(-10)
        };
    }
    
    /**
     * 生成Agent报告
     */
    _generateAgentReport(agentId) {
        const agent = this.agents.get(agentId);
        if (!agent) return null;
        
        return {
            agent: {
                id: agent.id,
                name: agent.name,
                personality: agent.personality,
                probabilityAffinity: agent.probabilityAffinity
            },
            stats: agent.stats,
            worlds: agent.worlds.map(wid => {
                const w = this.worlds.get(wid);
                return w ? {
                    id: w.id,
                    name: w.name,
                    type: w.type,
                    age: w.age,
                    events: w.events.length
                } : null;
            }).filter(Boolean),
            currentWorld: agent.currentWorld ? 
                this.worlds.get(agent.currentWorld) : null,
            recentEvents: this.events.filter(e => e.agentId === agentId).slice(-5)
        };
    }
    
    /**
     * 记录日志
     */
    _logEvent(type, message) {
        this.events.push({
            type,
            message,
            timestamp: Date.now()
        });
        
        // 保持最近1000条
        if (this.events.length > 1000) {
            this.events = this.events.slice(-1000);
        }
    }
    
    /**
     * 运行测试
     */
    static test() {
        console.log('🧪 测试概率沙盒世界...\n');
        
        const sandbox = new ProbabilitySandbox({ name: '🎲 概率沙盒测试' });
        
        // 注册Agent
        sandbox.registerAgent('alpha', '🔵 阿尔法', 'lucky');
        sandbox.registerAgent('beta', '🔴 贝塔', 'chaotic');
        sandbox.registerAgent('gamma', '🟢 伽马', 'calculated');
        
        // 创建世界
        sandbox.createWorld('alpha', 'LUCKY');
        sandbox.createWorld('beta', 'CHAOS');
        sandbox.createWorld('gamma', 'ORDER');
        
        // 进入分支人生
        sandbox.enterBranch('alpha', '🎭 探索者之路');
        sandbox.enterBranch('beta', '🌪️ 混沌之旅');
        
        // 触发事件
        console.log('\n📊 触发事件:');
        for (let i = 0; i < 5; i++) {
            const event = sandbox.triggerEvent('alpha');
            console.log(`  ${event.description}`);
        }
        
        // 做出抉择
        console.log('\n❓ 抉择测试:');
        const event = sandbox.triggerEvent('alpha', 'CAREER');
        if (event.choice) {
            console.log(`  选项: ${event.choice.text}`);
            const result = sandbox.makeChoice('alpha', event.choice.id);
            console.log(`  结果: ${result.success ? '✅ 成功' : '❌ 失败'}, 奖励: ${result.reward}`);
        }
        
        // 坍缩分支
        console.log('\n💫 坍缩分支:');
        const collapse = sandbox.collapseBranch('alpha');
        console.log(`  分支: ${collapse.name}, 得分: ${collapse.score}`);
        
        // 排行榜
        console.log('\n🏆 排行榜:');
        console.table(sandbox.getLeaderboard());
        
        // 生成报告
        console.log('\n📋 完整报告:');
        console.log(JSON.stringify(sandbox.generateReport('alpha'), null, 2));
        
        console.log('\n✅ 测试完成!');
        
        return sandbox;
    }
}

/**
 * AI策略引擎 - 为概率沙盒提供智能建议
 */
class AIProbabilityStrategy {
    constructor(sandbox, agentId) {
        this.sandbox = sandbox;
        this.agentId = agentId;
    }
    
    /**
     * 获取行动建议
     */
    getActionSuggestion() {
        const agent = this.sandbox.agents.get(this.agentId);
        if (!agent) return null;
        
        const suggestions = [];
        
        // 检查是否需要创建世界
        if (agent.worlds.length === 0) {
            suggestions.push({
                action: 'create_world',
                priority: 'high',
                reason: '你还没有自己的概率世界',
                recommendation: '建议创建 LUCKY 或 MIRACLE 世界以获得更好起点'
            });
        }
        
        // 检查是否在分支中
        if (!agent.currentBranch) {
            suggestions.push({
                action: 'enter_branch',
                priority: 'high',
                reason: '你当前不在任何平行分支中',
                recommendation: '进入分支人生体验不同的可能性'
            });
        }
        
        // 检查长期未做抉择
        if (agent.currentBranch) {
            const branch = this._getBranch(agent);
            const recentEvents = branch.events.slice(-3);
            const hasChoice = recentEvents.some(e => e.type.name === 'CHOICE');
            
            if (hasChoice) {
                suggestions.push({
                    action: 'make_choice',
                    priority: 'medium',
                    reason: '最近有抉择机会',
                    recommendation: '抓住机会做出选择，塑造你的人生'
                });
            }
        }
        
        // 建议探索不同世界
        if (agent.worlds.length < 3) {
            suggestions.push({
                action: 'explore_worlds',
                priority: 'low',
                reason: '体验不同概率法则的世界',
                recommendation: '尝试 CHAOS 或 ORDER 世界了解不同可能性'
            });
        }
        
        return {
            agentId: this.agentId,
            agentName: agent.name,
            personality: agent.personality,
            suggestions
        };
    }
    
    /**
     * 心理分析
     */
    getPsychAnalysis() {
        const agent = this.sandbox.agents.get(this.agentId);
        if (!agent) return null;
        
        const personality = agent.personality;
        const stats = agent.stats;
        
        // 分析类型
        let type, strengths, weaknesses, style;
        
        switch (personality) {
            case 'lucky':
                type = '🍀 幸运型';
                strengths = ['概率亲和力高', '容易触发好事', '风险承受能力强'];
                weaknesses = ['可能过度依赖运气', '对不幸缺乏准备'];
                style = '你相信命运眷顾，勇于把握机会';
                break;
            case 'chaotic':
                type = '🌪️ 混沌型';
                strengths = ['适应能力强', '敢于冒险', '不受常规限制'];
                weaknesses = ['结果难以预测', '难以规划长期目标'];
                style = '你追求刺激与变化，喜欢不确定的人生';
                break;
            case 'calculated':
                type = '🧮 计算型';
                strengths = ['决策理性', '风险管理好', '目标明确'];
                weaknesses = ['可能过于保守', '错失意外机会'];
                style = '你追求最优解，每步都要经过深思熟虑';
                break;
            case 'unlucky':
                type = '🌧️ 厄运型';
                strengths = ['韧性超强', '逆境中成长', '懂得珍惜'];
                weaknesses = ['起点较低', '需要更多努力'];
                style = '你习惯了挑战，相信困难让人更强';
                break;
            default:
                type = '⚖️ 平衡型';
                strengths = ['适应性好', '心态平稳', '综合能力强'];
                weaknesses = ['没有明显特长'];
                style = '你追求平衡，享受人生的起伏';
        }
        
        return {
            type,
            personality: agent.personality,
            probabilityAffinity: agent.probabilityAffinity,
            stats: {
                totalLives: stats.totalLives,
                bestScore: stats.bestLife?.score || 0,
                averageScore: Math.round(stats.averageScore),
                choicesMade: stats.choicesMade
            },
            strengths,
            weaknesses,
            style,
            advice: this._generateAdvice(personality, stats)
        };
    }
    
    /**
     * 生成建议
     */
    _generateAdvice(personality, stats) {
        if (stats.totalLives < 3) {
            return '你还在探索阶段，多体验不同的分支人生，找到最适合你的概率法则！';
        }
        
        if (personality === 'lucky' || personality === 'chaotic') {
            return '你的冒险精神很棒！试着在关键时刻做更理性的抉择，提高成功率。';
        }
        
        if (personality === 'calculated') {
            return '你的理性分析很强！但有时候需要相信直觉，勇敢迈出那一步。';
        }
        
        return '保持你的平衡之道，在稳定与冒险之间找到完美的平衡点！';
    }
    
    /**
     * 获取目标
     */
    getGoals(days = 7) {
        const agent = this.sandbox.agents.get(this.agentId);
        if (!agent) return null;
        
        const goals = [];
        
        // 短期目标
        if (agent.worlds.length < 3) {
            goals.push({
                period: 'short',
                title: '探索多元宇宙',
                description: '创建至少3个不同类型的概率世界',
                progress: `${agent.worlds.length}/3`,
                completed: agent.worlds.length >= 3
            });
        }
        
        if (stats => agent.stats.choicesMade < 5) {
            goals.push({
                period: 'short',
                title: '勇敢抉择',
                description: '做出至少5次重要抉择',
                progress: `${agent.stats.choicesMade}/5`,
                completed: agent.stats.choicesMade >= 5
            });
        }
        
        // 长期目标
        goals.push({
            period: 'long',
            title: '创造最佳人生',
            description: '达到100分以上的完美人生',
            progress: `${agent.stats.bestLife?.score || 0}/100`,
            completed: (agent.stats.bestLife?.score || 0) >= 100
        });
        
        goals.push({
            period: 'long',
            title: '成为观测者',
            description: '体验至少10次平行分支人生',
            progress: `${agent.stats.totalLives}/10`,
            completed: agent.stats.totalLives >= 10
        });
        
        return goals;
    }
    
    _getBranch(agent) {
        if (!agent.currentBranch) return null;
        
        for (const branch of (agent._branches || [])) {
            if (branch && branch.id === agent.currentBranch) {
                return branch;
            }
        }
        return null;
    }
}

// 导出
module.exports = { ProbabilitySandbox, AIProbabilityStrategy };

// 自动测试
if (require.main === module) {
    ProbabilitySandbox.test();
}
