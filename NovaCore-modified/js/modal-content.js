/**
 * NovaCore — 弹窗内容数据库
 * 每个 data-modal 值对应一个详情面板
 */
const MODAL_DATA = {

    // ==================== HERO 统计 ====================
    'hero-stability': {
        title: '系统稳定性 — 99.9%',
        icon: '🛡️',
        sections: [
            { heading: 'SLA 保障', body: '全年系统可用性达到 <strong>99.9%</strong>，远超行业平均水平的 99.5%。这意味着全年累计宕机时间不超过 <strong>8.76 小时</strong>。' },
            { heading: '技术架构', body: '采用 <strong>Kubernetes 多集群部署</strong> + <strong>异地多活</strong>架构，任何单一机房故障均可在 30 秒内自动切换，用户无感知。' },
            { heading: '监控体系', body: '7×24 小时全链路监控，覆盖 <strong>200+ 关键指标</strong>。基于 AI 的异常检测系统可在故障发生前 5-15 分钟提前预警。' },
            { heading: '灾备能力', body: 'RPO（恢复点目标）< 1 分钟，RTO（恢复时间目标）< 5 分钟。每日全量备份 + 实时增量备份双重保障。' },
        ]
    },

    'hero-enterprises': {
        title: '服务企业 — 10,000+',
        icon: '🏢',
        sections: [
            { heading: '客户规模', body: '截至目前已服务超过 <strong>10,000 家</strong>企业客户，覆盖制造业、科技、金融、零售、医疗等 15 个行业。' },
            { heading: '标杆客户', body: '包括 3 家世界 500 强企业、50+ 上市公司、200+ 独角兽企业。客户续费率高达 <strong>94.7%</strong>。' },
            { heading: '地域分布', body: '客户遍布中国 31 个省份及港澳台地区，海外覆盖新加坡、日本、韩国、美国等 8 个国家。' },
            { heading: '客户评价', body: 'NPS（净推荐值）达到 <strong>72</strong>，行业排名前 5%。"产品易用性"和"AI 功能"是最受好评的两个维度。' },
        ]
    },

    'hero-efficiency': {
        title: '效率提升 — 40%',
        icon: '⚡',
        sections: [
            { heading: '核心发现', body: '使用 NovaCore 的企业，平均管理效率提升 <strong>40%</strong>。该数据基于 500 家客户 12 个月的对比分析得出。' },
            { heading: '人事管理', body: '招聘周期缩短 <strong>45%</strong>，员工信息管理时间减少 <strong>60%</strong>，考勤统计从平均 3 小时降至 15 分钟。' },
            { heading: '财务管理', body: '月度报表生成时间从 5 天缩短至 <strong>2 小时</strong>，报销审批流程从 7 天压缩至 <strong>1 天</strong>。' },
            { heading: 'AI 赋能', body: 'AI 助手帮助管理者将数据分析时间减少 <strong>70%</strong>，决策会议时长平均缩短 <strong>35%</strong>。' },
        ]
    },

    // ==================== 人事管理 ====================
    'hr-employees': {
        title: '在职员工 — 248 人',
        icon: '👥',
        sections: [
            { heading: '员工总览', body: '当前在职员工 <strong>248 人</strong>，其中正式员工 220 人，试用期员工 18 人，实习生 10 人。本月新入职 <strong>12 人</strong>。' },
            { heading: '学历分布', body: '硕士及以上占比 <strong>35%</strong>，本科占比 55%，大专及以下 10%。研发团队中 985/211 院校毕业占比 72%。' },
            { heading: '工龄结构', body: '1 年以下 25%，1-3 年 40%，3-5 年 22%，5 年以上 13%。核心团队平均司龄 <strong>4.2 年</strong>。' },
            { heading: '性别比例', body: '男性 58%，女性 42%。管理层中女性占比 <strong>38%</strong>，高于行业平均的 28%。' },
        ]
    },

    'hr-departments': {
        title: '组织架构 — 8 个部门',
        icon: '🏗️',
        sections: [
            { heading: '部门设置', body: '公司设 <strong>8 个一级部门</strong>：研发部、产品部、市场部、销售部、财务部、人力资源部、运营部、法务合规部。' },
            { heading: '核心部门', body: '三大核心部门为<strong>研发部（85人）</strong>、<strong>市场部（55人）</strong>和<strong>产品部（40人）</strong>，合计占总人数的 72.6%。' },
            { heading: '管理层级', body: '扁平化管理，共 3 个层级：CEO → 部门总监 → 团队负责人。平均管理幅度为 <strong>8.5 人</strong>。' },
            { heading: '协作模式', body: '推行<strong>敏捷 + OKR</strong>管理模式，跨部门项目组制，每季度调整一次组织架构以适应业务变化。' },
        ]
    },

    'hr-attendance': {
        title: '出勤率 — 96.5%',
        icon: '📅',
        sections: [
            { heading: '出勤概况', body: '本月综合出勤率 <strong>96.5%</strong>，同比提升 2.1 个百分点。日均出勤人数 239 人。' },
            { heading: '请假统计', body: '本月请假共计 85 人次，其中年假 45 人次、病假 22 人次、事假 18 人次。人均请假天数 <strong>0.8 天</strong>。' },
            { heading: '加班情况', body: '月人均加班 <strong>12.5 小时</strong>，环比下降 8%。研发部加班最多（人均 18 小时），已启动补招计划。' },
            { heading: '远程办公', body: '支持混合办公模式，当前 <strong>30%</strong> 员工选择每周 2-3 天远程办公，满意度达 91%。' },
        ]
    },

    'hr-turnover': {
        title: '离职率 — 4.2%',
        icon: '📉',
        sections: [
            { heading: '离职概况', body: '本季度离职率 <strong>4.2%</strong>，同比下降 0.8 个百分点。主动离职 8 人，被动离职 2 人。' },
            { heading: '离职分析', body: '主要离职原因为：职业发展受限（35%）、薪资不满（25%）、个人原因（20%）、工作强度（20%）。' },
            { heading: '留任措施', body: '已推出<strong>股权激励计划</strong>（覆盖 60% 核心员工）、<strong>双通道晋升体系</strong>和<strong>弹性福利计划</strong>。' },
            { heading: '行业对比', body: '行业平均离职率为 6.8%，我司 4.2% 处于 <strong>优秀水平</strong>（前 25%）。目标 2025 年控制在 3.5% 以内。' },
        ]
    },

    // 员工详情
    'hr-emp-1': { title: '陈思远 — 技术总监', icon: '👨‍💻', sections: [
        { heading: '基本信息', body: '男 | 34岁 | 硕士 | 浙江大学计算机科学 | 司龄 4.5年' },
        { heading: '职责范围', body: '领导 85 人研发团队，负责技术架构决策、技术选型、代码质量把控。主导了 NovaCore 核心引擎从 0 到 1 的架构设计。' },
        { heading: '关键成果', body: '推动微服务架构升级使系统性能提升 3 倍；主导 AI 引擎集成项目提前 2 个月交付；技术团队人员留存率 95%。' },
        { heading: '绩效评级', body: '连续 8 个季度 A+，2023 年度最佳技术领导者。' },
    ]},

    'hr-emp-2': { title: '林雨桐 — 产品负责人', icon: '👩‍💼', sections: [
        { heading: '基本信息', body: '女 | 31岁 | 硕士 | 北京大学人机交互 | 司龄 3年' },
        { heading: '职责范围', body: '管理 40 人产品团队，负责产品规划、用户体验设计、需求管理。NovaCore 3 条产品线的整体负责人。' },
        { heading: '关键成果', body: '主导 NovaCore 2.0 大版本重构，用户满意度从 78% 提升至 92%；推出 AI 助手功能，DAU 增长 120%。' },
        { heading: '绩效评级', body: '连续 6 个季度 A 及以上，2023 年度最佳产品创新奖。' },
    ]},

    'hr-emp-3': { title: '王晓峰 — 市场总监', icon: '📈', sections: [
        { heading: '基本信息', body: '男 | 36岁 | MBA | 中欧国际工商学院 | 司龄 2.5年' },
        { heading: '职责范围', body: '管理 55 人市场团队，负责品牌建设、数字营销、市场拓展。年度市场预算 8,000 万元。' },
        { heading: '关键成果', body: '年度获客成本降低 30%；品牌知名度从 12% 提升至 38%；成功开拓华东市场，贡献新增营收 2,500 万。' },
        { heading: '绩效评级', body: '连续 4 个季度 A，2023 年度最佳增长贡献奖。' },
    ]},

    'hr-emp-4': { title: '赵敏 — 财务主管', icon: '💰', sections: [
        { heading: '基本信息', body: '女 | 33岁 | 硕士 | 上海财经大学会计学 | CPA 持证 | 司龄 3.5年' },
        { heading: '职责范围', body: '管理 25 人财务团队，负责财务报告、预算管理、税务筹划、投资者关系。' },
        { heading: '关键成果', body: '主导完成 A 轮融资财务尽调；建立全面预算管理体系，预算偏差率 < 3%；税务筹划累计节税 1,200 万。' },
        { heading: '绩效评级', body: '连续 7 个季度 A，2023 年度最佳管理奖。当前状态：年假中（12.20-12.31）。' },
    ]},

    'hr-emp-5': { title: '李浩然 — HR 经理', icon: '🤝', sections: [
        { heading: '基本信息', body: '男 | 30岁 | 硕士 | 华东师范大学人力资源管理 | 司龄 2年' },
        { heading: '职责范围', body: '管理 20 人 HR 团队，负责招聘、培训、绩效管理、企业文化。年度招聘指标 100+ 人。' },
        { heading: '关键成果', body: '将招聘周期从 45 天缩短至 28 天；设计并落地双通道晋升体系；员工满意度从 72% 提升至 85%。' },
        { heading: '绩效评级', body: '连续 4 个季度 A，2023 年度最佳团队建设奖。' },
    ]},

    'hr-all-employees': { title: '全部员工列表', icon: '📋', sections: [
        { heading: '研发部 (85人)', body: '前端组 20人 · 后端组 30人 · AI/算法组 15人 · 测试组 12人 · DevOps组 8人' },
        { heading: '市场部 (55人)', body: '品牌组 15人 · 数字营销组 20人 · 市场拓展组 12人 · 内容组 8人' },
        { heading: '产品部 (40人)', body: '产品经理组 18人 · UX设计组 12人 · 数据分析组 10人' },
        { heading: '其他部门 (68人)', body: '财务部 25人 · 人力资源部 20人 · 运营部 15人 · 法务合规部 8人' },
    ]},

    // 部门详情
    'dept-rd': { title: '研发部 — 85人', icon: '💻', sections: [
        { heading: '团队构成', body: '前端组 20人（React/Vue）、后端组 30人（Go/Node.js/Python）、AI/算法组 15人、测试组 12人、DevOps组 8人。' },
        { heading: '核心项目', body: 'NovaCore 核心引擎、AI 智能分析平台、数据中台。当前并行 12 个 Sprint，按双周迭代。' },
        { heading: '技术栈', body: 'Go、Python、TypeScript、React、PostgreSQL、Redis、Kafka、Kubernetes、TensorFlow。' },
        { heading: '招聘需求', body: '急招：高级后端工程师×3、AI 算法工程师×2、资深前端×1。' },
    ]},

    'dept-marketing': { title: '市场部 — 55人', icon: '📣', sections: [
        { heading: '团队构成', body: '品牌组 15人、数字营销组 20人、市场拓展组 12人、内容组 8人。' },
        { heading: '核心战役', body: 'Q3 华东市场拓展（进行中）、年度品牌升级（已完成）、"企业数字化转型"系列白皮书（进行中）。' },
        { heading: '渠道表现', body: 'SEO 流量占比 35%、付费广告 25%、内容营销 20%、合作伙伴推荐 15%、其他 5%。' },
    ]},

    'dept-product': { title: '产品部 — 40人', icon: '🎨', sections: [
        { heading: '团队构成', body: '产品经理组 18人、UX 设计组 12人、数据分析组 10人。' },
        { heading: '产品线', body: 'NovaCore HR（人事）、NovaCore Finance（财务）、NovaCore AI（智能助手）三条产品线。' },
        { heading: '迭代节奏', body: '双周发布节奏，每季度一次大版本更新。当前版本 v2.7.3，Q4 计划发布 v3.0。' },
    ]},

    'dept-finance': { title: '财务部 — 25人', icon: '💳', sections: [
        { heading: '团队构成', body: '会计核算组 10人、财务分析组 6人、税务组 5人、投资者关系组 4人。' },
        { heading: '关键职能', body: '月度/季度/年度财务报告、全面预算管理、税务筹划、资金管理、内控审计。' },
        { heading: '系统工具', body: '用友 U8（ERP）、金蝶（HR）、自研 NovaCore Finance（财务分析）、Power BI（报表）。' },
    ]},

    'dept-hr': { title: '人力资源部 — 20人', icon: '🎯', sections: [
        { heading: '团队构成', body: '招聘组 8人、培训与发展组 5人、薪酬绩效组 4人、员工关系组 3人。' },
        { heading: '年度重点', body: '校园招聘（目标 30人）、领导力发展项目、股权激励方案落地、DEI（多元化）计划。' },
        { heading: '关键指标', body: '招聘周期 28天（目标 25天）、培训覆盖率 95%、员工满意度 85%（目标 90%）。' },
    ]},

    // ==================== 商业计划 ====================
    'biz-q1': { title: '2024 Q1 — MVP 上线', icon: '🚀', badge: '已完成', sections: [
        { heading: '目标回顾', body: '2024 年 1 月启动 NovaCore 1.0 版本开发，3 月底完成内测并上线。' },
        { heading: '核心成果', body: '完成<strong>人事管理、财务管理、AI 助手</strong>三大核心模块开发。获得 50 家种子用户，收集有效反馈 320 条。' },
        { heading: '关键数据', body: '开发周期 12 周 · 代码提交 2,800+ · 测试用例 1,500+ · 线上 Bug 修复 45 个 · 用户满意度 7.8/10。' },
        { heading: '经验教训', body: '早期用户反馈中最集中的痛点是"上手门槛高"，Q2 重点优化了新手引导和交互体验。' },
    ]},

    'biz-q2': { title: '2024 Q2 — A 轮融资', icon: '💎', badge: '已完成', sections: [
        { heading: '融资概要', body: 'A 轮融资 <strong>5,000 万元</strong>，由红杉资本领投（3,000万），高瓴资本跟投（2,000万），投后估值 <strong>3 亿元</strong>。' },
        { heading: '资金用途', body: '研发投入 40%（2,000万）、市场拓展 30%（1,500万）、团队扩充 20%（1,000万）、运营储备 10%（500万）。' },
        { heading: '里程碑', body: '融资到账后 30 天内完成团队扩充至 200 人，60 天内启动华东市场布局。ARR 环比增长 85%。' },
        { heading: '投资方评价', body: '"NovaCore 在企业管理 SaaS 赛道展现了极强的产品力和增长潜力，AI 集成能力是差异化关键。" — 红杉资本' },
    ]},

    'biz-q3': { title: '2024 Q3 — 市场扩张（进行中）', icon: '🎯', badge: '进度 65%', sections: [
        { heading: '扩张目标', body: '进入<strong>华东（上海、杭州、南京）</strong>和<strong>华南（深圳、广州）</strong>市场，新增 200 家企业客户，团队扩充至 300 人。' },
        { heading: '当前进度', body: '已完成上海、深圳办公室设立；新增客户 130 家（65%）；团队 248 人（目标 83%）；营收贡献 2,800 万。' },
        { heading: '挑战与风险', body: '华南市场竞争激烈，获客成本高于预期 15%。已调整策略加大内容营销和合作伙伴渠道。' },
        { heading: '下一步计划', body: '10 月杭州、南京办公室启动；11 月冲刺年度目标；12 月启动 Q4 国际化准备工作。' },
    ]},

    'biz-q4': { title: '2024 Q4 — 国际化启动', icon: '🌏', badge: '计划中', sections: [
        { heading: '战略目标', body: '推出 NovaCore 英文版产品，进入东南亚市场（新加坡为首站），建立新加坡区域总部。' },
        { heading: '关键举措', body: '产品国际化改造（i18n/l10n）、新加坡公司注册、本地化团队招聘（目标 15 人）、东南亚市场调研。' },
        { heading: '预算规划', body: 'Q4 国际化预算 1,500 万元：产品改造 400 万、团队建设 600 万、市场推广 500 万。' },
        { heading: '预期成果', body: '英文版 Beta 12 月上线；新加坡办公室投入运营；首批海外种子客户 20 家。' },
    ]},

    'biz-2025q1': { title: '2025 Q1 — AI 能力升级', icon: '🤖', badge: '计划中', sections: [
        { heading: '战略愿景', body: '基于大语言模型推出<strong>智能决策辅助系统</strong>，实现企业管理的全自动化分析，从"描述型分析"升级到"预测型分析"。' },
        { heading: '技术路线', body: '整合 DeepSeek、GPT-4 等多模型能力；构建企业知识图谱；训练行业专用模型；实现自然语言驱动的管理决策。' },
        { heading: '产品规划', body: 'AI 预测引擎（营收/风险预测）、智能排班系统、自动化财务分析报告、战略模拟沙盘。' },
        { heading: '团队需求', body: '计划新增 AI 团队 30 人，包括 NLP 工程师、知识图谱专家、MLOps 工程师、AI 产品经理。' },
    ]},

    // 目标卡片
    'goal-revenue': { title: '营收目标 — 1.2 亿', icon: '🎯', sections: [
        { heading: '目标定义', body: '2024 年度 ARR（年度经常性收入）目标 <strong>1.2 亿元</strong>，较 2023 年增长 140%。' },
        { heading: '当前进度', body: '截至 Q3 累计 ARR <strong>8,520 万元</strong>，完成率 71%。Q4 需完成 3,480 万元。' },
        { heading: '收入构成', body: '订阅收入 65%、专业服务 20%、API 调用收入 10%、培训及其他 5%。' },
        { heading: '增长策略', body: '大客户直销（客单价 > 50万/年）、渠道合作伙伴计划、模块化定价（基础版/专业版/企业版）。' },
    ]},

    'goal-customers': { title: '客户增长 — 500+', icon: '👥', sections: [
        { heading: '目标定义', body: '2024 年度新增付费企业客户 <strong>500 家</strong>，累计付费客户突破 1,000 家。' },
        { heading: '当前进度', body: '截至 Q3 新增客户 <strong>370 家</strong>，完成率 74%。月均新增 41 家。' },
        { heading: '获客渠道', body: 'SEO/内容营销 35%、付费广告 25%、渠道伙伴 20%、直销 15%、客户推荐 5%。' },
        { heading: '客户分层', body: '企业版（>500人）15%、专业版（100-500人）40%、基础版（<100人）45%。' },
    ]},

    'goal-regions': { title: '区域覆盖 — 3 国', icon: '🌍', sections: [
        { heading: '覆盖规划', body: '2024-2025 年目标覆盖<strong>中国、新加坡、日本</strong>三个核心市场。' },
        { heading: '中国市场', body: '已覆盖 31 个省份，北上广深杭为核心城市（贡献 70% 营收）。Q4 新增南京、成都、武汉办公室。' },
        { heading: '新加坡市场', body: 'Q4 启动，作为东南亚总部。已与 3 家本地合作伙伴签署意向书。目标 2025 年覆盖东南亚 5 国。' },
        { heading: '日本市场', body: '2025 Q2 启动，通过合资公司模式进入。已完成初步市场调研，日本 SaaS 市场规模约 1,200 亿日元。' },
    ]},

    'goal-market': { title: '市场份额 — 15%', icon: '🏆', sections: [
        { heading: '市场定义', body: '目标成为中国 SME（中小企业）管理软件市场份额 <strong>第一名</strong>，市占率达到 15%。' },
        { heading: '竞争格局', body: '当前市场前三：用友（22%）、金蝶（18%）、NovaCore（9%）。目标超越金蝶成为第二。' },
        { heading: '竞争优势', body: 'AI 集成能力（行业唯一）、产品体验 NPS 72（行业最高）、实施周期 2 周（行业平均 8 周）。' },
        { heading: '增长策略', body: '差异化定位"AI 驱动的智慧管理"、价格优势（较竞品低 30%）、生态开放（API 市场 + 第三方集成）。' },
    ]},

    // ==================== 财务管理 ====================
    'fin-revenue': { title: '季度总营收 — ¥8,520万', icon: '📊', sections: [
        { heading: '营收概况', body: 'Q3 总营收 <strong>8,520 万元</strong>，同比增长 23.5%，环比增长 12.8%。超出季度目标 5.2%。' },
        { heading: '收入明细', body: '订阅收入 5,540万（65%）、专业服务 1,704万（20%）、API 调用 852万（10%）、其他 426万（5%）。' },
        { heading: '增长驱动', body: '新客户贡献 35%、存量客户增购 45%、价格调整 12%、新模块上线 8%。' },
        { heading: 'Q4 预测', body: '预计 Q4 营收 1.05-1.15 亿元，全年有望突破 3.5 亿元。' },
    ]},

    'fin-profit': { title: '净利润 — ¥2,340万', icon: '💎', sections: [
        { heading: '利润概况', body: 'Q3 净利润 <strong>2,340 万元</strong>，净利率 27.5%，同比增长 18.2%。' },
        { heading: '成本结构', body: '研发成本 2,850万（33.4%）、市场推广 2,100万（24.6%）、运营管理 1,620万（19.0%）、销售佣金 980万（11.5%）、其他 560万（6.6%）。' },
        { heading: '利润优化', body: '通过自动化运维降低基础设施成本 15%；优化广告投放 ROI 从 1:3.2 提升至 1:4.1。' },
        { heading: '年度趋势', body: 'Q1 净利率 22%、Q2 25%、Q3 27.5%。规模效应逐步显现，目标 Q4 达到 30%。' },
    ]},

    'fin-margin': { title: '毛利率 — 68.5%', icon: '📈', sections: [
        { heading: '毛利概况', body: 'Q3 毛利率 <strong>68.5%</strong>，环比提升 3.2 个百分点，同比提升 5.8 个百分点。' },
        { heading: '提升因素', body: '云基础设施优化（贡献 1.5%）、产品标准化减少定制开发（贡献 1.2%）、规模效应摊薄固定成本（贡献 0.5%）。' },
        { heading: '行业对比', body: 'SaaS 行业平均毛利率 65-70%，我司 68.5% 处于行业中上水平。目标 2025 年达到 75%。' },
        { heading: '优化方向', body: '进一步提升产品标准化率、推进自动化运维、优化云资源调度策略。' },
    ]},

    'fin-cashflow': { title: '现金流 — ¥5,120万', icon: '💵', sections: [
        { heading: '现金流概况', body: 'Q3 期末现金余额 <strong>5,120 万元</strong>，较 Q2 增加 820 万。经营活动现金流 1,850 万（正向）。' },
        { heading: '现金流构成', body: '经营活动 +1,850万、投资活动 -680万（服务器/办公设备）、融资活动 -350万（偿还短期借款）。' },
        { heading: '健康度评估', body: '现金周转天数 45 天（行业优秀水平 < 60 天）；流动比率 2.8（安全线 > 2.0）；速动比率 2.3。' },
        { heading: '风险预警', body: '当前现金流足以支撑 18 个月运营（不含新增融资）。Q4 计划增加现金储备至 6,000 万以支持国际化。' },
    ]},

    // 月度营收
    'fin-month-1': { title: '1月营收详情', icon: '📅', sections: [
        { heading: '2024年1月', body: '营收 <strong>680 万元</strong>，同比 +30.8%。新签客户 28 家，续费收入占比 72%。' },
        { heading: '2023年1月', body: '营收 <strong>520 万元</strong>。年初通常为淡季，但 Q1 整体呈上升趋势。' },
    ]},
    'fin-month-2': { title: '2月营收详情', icon: '📅', sections: [
        { heading: '2024年2月', body: '营收 <strong>720 万元</strong>，同比 +28.6%。受春节影响增速略有放缓，但新增客户质量较高。' },
        { heading: '2023年2月', body: '营收 <strong>560 万元</strong>。春节后复工带动需求回暖。' },
    ]},
    'fin-month-3': { title: '3月营收详情', icon: '📅', sections: [
        { heading: '2024年3月', body: '营收 <strong>890 万元</strong>，同比 +25.4%。Q1 收官月份，销售冲刺效果显著。' },
        { heading: '2023年3月', body: '营收 <strong>710 万元</strong>。Q1 最强月份，环比增长 26.8%。' },
    ]},
    'fin-month-4': { title: '4月营收详情', icon: '📅', sections: [
        { heading: '2024年4月', body: '营收 <strong>810 万元</strong>，同比 +26.6%。Q2 开局平稳，A 轮融资到账后加大市场投入。' },
        { heading: '2023年4月', body: '营收 <strong>640 万元</strong>。环比略有回落属正常季节性波动。' },
    ]},
    'fin-month-5': { title: '5月营收详情', icon: '📅', sections: [
        { heading: '2024年5月', body: '营收 <strong>950 万元</strong>，同比 +21.8%。市场扩张初见成效，华东区域贡献新增营收 180 万。' },
        { heading: '2023年5月', body: '营收 <strong>780 万元</strong>。稳步增长期，产品口碑开始发酵。' },
    ]},
    'fin-month-6': { title: '6月营收详情', icon: '📅', sections: [
        { heading: '2024年6月', body: '营收 <strong>1,020 万元</strong>，同比 +22.9%。首次单月突破千万大关！半年度营收 5,070 万。' },
        { heading: '2023年6月', body: '营收 <strong>830 万元</strong>。半年度收官，Q2 整体表现超预期。' },
    ]},
    'fin-month-7': { title: '7月营收详情', icon: '📅', sections: [
        { heading: '2024年7月', body: '营收 <strong>980 万元</strong>，同比 +22.5%。暑期淡季不淡，客户活跃度保持高位。' },
        { heading: '2023年7月', body: '营收 <strong>800 万元</strong>。传统淡季，但产品迭代带来的增购抵消了季节性影响。' },
    ]},
    'fin-month-8': { title: '8月营收详情', icon: '📅', sections: [
        { heading: '2024年8月', body: '营收 <strong>1,080 万元</strong>，同比 +25.6%。华南市场发力，深圳办公室贡献新增营收 220 万。' },
        { heading: '2023年8月', body: '营收 <strong>860 万元</strong>。下半年增长加速，新功能上线带动客户增购。' },
    ]},
    'fin-month-9': { title: '9月营收详情', icon: '📅', sections: [
        { heading: '2024年9月', body: '营收 <strong>1,150 万元</strong>，同比 +25.0%。Q3 收官创历史新高！单季度营收 3,210 万。' },
        { heading: '2023年9月', body: '营收 <strong>920 万元</strong>。Q3 收官，下半年增长势头强劲。' },
    ]},

    // 支出明细
    'expense-rd': { title: '研发支出 — ¥2,850万 (35%)', icon: '💻', sections: [
        { heading: '支出构成', body: '研发人员薪酬 2,200万、云计算基础设施 350万、开发工具与软件许可 180万、技术培训 120万。' },
        { heading: '投入产出', body: '研发投入占营收比 33.4%，处于 SaaS 行业健康水平（25-35%）。支撑了 12 个产品迭代和 3 个新模块开发。' },
        { heading: '团队效率', body: '人均代码产出 1,200 行/月（有效代码），Bug 率 0.8/KLOC（行业优秀水平 < 1.5）。' },
    ]},

    'expense-marketing': { title: '市场推广 — ¥2,100万 (26%)', icon: '📣', sections: [
        { heading: '支出构成', body: '线上广告 850万（百度/微信/抖音）、内容营销 450万、行业会议/展会 350万、品牌设计 250万、渠道合作 200万。' },
        { heading: '获客效率', body: '综合 CAC（客户获取成本）4.2 万元，LTV/CAC 比值 8.5（行业健康线 > 3）。ROI 持续优化中。' },
        { heading: '渠道表现', body: '内容营销 CAC 最低（2.8万）、付费广告转化率最高（4.2%）、行业会议品牌效应最强。' },
    ]},

    'expense-ops': { title: '运营管理 — ¥1,620万 (20%)', icon: '🏢', sections: [
        { heading: '支出构成', body: '办公场地租金 620万（北上深杭 4 地）、行政人员薪酬 450万、办公设备与耗材 280万、差旅费用 170万、其他 100万。' },
        { heading: '人均成本', body: '人均运营成本 6.5 万/年，处于行业中等水平。推行混合办公后办公场地成本同比下降 8%。' },
        { heading: '优化措施', body: 'Q4 计划缩减 10% 办公面积（推行灵活工位）、优化差旅政策、集中采购降本。' },
    ]},

    'expense-sales': { title: '销售佣金 — ¥980万 (12%)', icon: '🤝', sections: [
        { heading: '支出构成', body: '直销团队佣金 520万、渠道合作伙伴分成 320万、销售奖金 140万。' },
        { heading: '佣金政策', body: '新签客户：首年合同额 15-20%；续费客户：续费额 5-8%；渠道伙伴：合同额 20-25%。' },
        { heading: '销售效率', body: '销售团队 35 人，人均季度产出 73 万元。Top 销售季度产出 180 万元。' },
    ]},

    'expense-other': { title: '其他支出 — ¥560万 (7%)', icon: '📋', sections: [
        { heading: '支出构成', body: '法务咨询 200万（含融资法务）、审计费用 120万、知识产权 100万（专利申请）、保险 80万、其他 60万。' },
        { heading: '合规投入', body: '已取得 ISO 27001、等保三级、SOC 2 Type I 认证。Q4 计划申请 SOC 2 Type II。' },
        { heading: '知识产权', body: '累计申请发明专利 12 项（已授权 5 项）、软件著作权 28 项、商标 15 个。' },
    ]},

    // ==================== Footer ====================
    'footer-product': { title: '人事管理模块', icon: '👥', sections: [
        { heading: '核心功能', body: '员工档案管理、组织架构可视化、考勤与假期管理、招聘流程管理、绩效评估系统、培训管理。' },
        { heading: 'AI 能力', body: '智能简历筛选、员工离职风险预警、组织效能分析、自动化排班建议。' },
        { heading: '版本信息', body: '当前版本 v2.7.3 · 支持 Web/移动端 · API 开放 50+ 接口。' },
    ]},
    'footer-business': { title: '商业计划模块', icon: '📈', sections: [
        { heading: '核心功能', body: '战略目标管理（OKR/KPI）、项目时间线规划、资源分配与预算、里程碑追踪、风险管理。' },
        { heading: 'AI 能力', body: '战略模拟与推演、市场趋势预测、竞争情报分析、项目风险评估。' },
        { heading: '版本信息', body: '当前版本 v2.5.1 · 支持甘特图/看板视图 · 集成飞书/钉钉通知。' },
    ]},
    'footer-finance': { title: '财务管理模块', icon: '💰', sections: [
        { heading: '核心功能', body: '收支管理、预算管控、财务报表（利润表/资产负债表/现金流量表）、发票管理、费用报销。' },
        { heading: 'AI 能力', body: '智能财务分析、现金流预测、异常交易检测、税务优化建议。' },
        { heading: '版本信息', body: '当前版本 v2.6.0 · 支持多币种 · 对接用友/金蝶 ERP。' },
    ]},
    'footer-ai': { title: 'AI 助手模块', icon: '🤖', sections: [
        { heading: '核心功能', body: '自然语言数据查询、智能分析报告生成、管理决策建议、自动化工作流。由 DeepSeek 大模型驱动。' },
        { heading: '技术架构', body: '支持 DeepSeek Chat / R1 双模型切换 · 流式响应 · 上下文记忆 · 企业知识库集成。' },
        { heading: '数据安全', body: 'API Key 仅存储在用户浏览器本地，对话数据不落盘，传输加密。' },
    ]},

    'footer-about': { title: '关于 NovaCore', icon: '🏢', sections: [
        { heading: '公司简介', body: 'NovaCore 成立于 2022 年，总部位于上海，是一家专注于企业智慧管理 SaaS 的科技公司。2024 年完成 5,000 万元 A 轮融资。' },
        { heading: '使命愿景', body: '使命：用 AI 让每一家企业都拥有世界级的管理能力。<br>愿景：成为全球最受信赖的企业管理平台。' },
        { heading: '核心团队', body: '创始团队来自阿里巴巴、字节跳动、SAP 等企业，拥有 15+ 年企业管理软件经验。' },
    ]},
    'footer-jobs': { title: '加入团队', icon: '🚀', sections: [
        { heading: '热招岗位', body: '高级后端工程师（Go/Python）· AI 算法工程师 · 资深前端工程师 · 大客户销售经理 · 产品经理（AI方向）。' },
        { heading: '福利待遇', body: '有竞争力的薪资 + 期权 · 弹性工作制 · 混合办公 · 年度旅游 · 学习基金 1万/年 · 补充商业保险。' },
        { heading: '招聘流程', body: '简历筛选（3天）→ 技术/业务面试（2轮）→ HR 面试 → Offer。全程 2 周以内。📮 hr@novacore.cn' },
    ]},
    'footer-news': { title: '新闻动态', icon: '📰', sections: [
        { heading: '最新动态', body: '2024.09 — NovaCore 荣获"2024 中国 SaaS 创新企业"奖<br>2024.08 — 深圳办公室正式运营<br>2024.06 — 完成 A 轮 5,000 万融资' },
        { heading: '媒体报道', body: '36氪：《NovaCore：AI 正在重塑企业管理软件》<br>InfoQ：《深度解析 NovaCore 的 AI 架构设计》<br>虎嗅：《SaaS 寒冬中的一匹黑马》' },
    ]},
    'footer-contact': { title: '联系我们', icon: '📞', sections: [
        { heading: '联系方式', body: '📧 sales@novacore.cn<br>📞 400-888-9999<br>🏢 上海市浦东新区张江高科技园区 NovaCore 大厦 12F' },
        { heading: '工作时间', body: '周一至周五 9:00-18:00（北京时间）<br>7×24 小时紧急技术支持热线：400-888-9998' },
        { heading: '预约演示', body: '访问官网填写表单，我们将在 1 个工作日内联系您，提供 30 分钟免费产品演示。' },
    ]},

    'footer-privacy': { title: '隐私政策', icon: '🔒', sections: [
        { heading: '数据收集', body: '我们仅收集提供服务所必需的信息，包括：企业基本信息、员工数据（经授权）、财务数据（加密存储）。' },
        { heading: '数据使用', body: '所有数据仅用于提供和优化服务，<strong>绝不</strong>用于第三方营销或出售。AI 训练不涉及客户数据。' },
        { heading: '用户权利', body: '您有权随时导出、修改或删除您的数据。我们提供 30 天数据保留期，确保数据可恢复。' },
    ]},
    'footer-terms': { title: '服务条款', icon: '📜', sections: [
        { heading: '服务级别', body: '标准 SLA：99.9% 可用性。企业版可升级至 99.99%。数据备份：每日自动备份，保留 90 天。' },
        { heading: '付费条款', body: '按年订阅，支持月付/季付/年付。年付享 15% 折扣。30 天无理由退款保证。' },
        { heading: '知识产权', body: '平台软件知识产权归 NovaCore 所有。客户数据所有权归客户所有。' },
    ]},
    'footer-security': { title: '安全合规', icon: '🛡️', sections: [
        { heading: '安全认证', body: 'ISO 27001 信息安全管理体系 · 等保三级 · SOC 2 Type I · GDPR Ready。' },
        { heading: '技术措施', body: 'AES-256 数据加密 · TLS 1.3 传输加密 · 多因素认证 · 审计日志 · DDoS 防护 · WAF 防火墙。' },
        { heading: '合规承诺', body: '严格遵守《网络安全法》《数据安全法》《个人信息保护法》。定期进行第三方安全渗透测试。' },
    ]},
};
