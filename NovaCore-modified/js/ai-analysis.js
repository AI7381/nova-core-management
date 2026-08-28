/**
 * NovaCore — AI 内联分析引擎
 * 三层嵌入式设计：模块级洞察条 + 卡片级微入口 + 表单级辅助
 */

// ==================== 分析配置 ====================
const AI_ANALYSIS_CONFIG = {
    hr: {
        label: 'AI 人事诊断',
        icon: '🤖',
        prompt: '请基于当前人事数据，从以下维度进行诊断分析：1) 组织架构是否合理 2) 人员配置效率 3) 出勤与离职风险 4) 优化建议。用简洁的要点输出。',
    },
    business: {
        label: 'AI 战略评估',
        icon: '🤖',
        prompt: '请基于当前商业计划时间线和目标数据，评估：1) 各阶段进度是否健康 2) 季度目标达成风险 3) 战略重点是否合理 4) 下一步建议。用简洁的要点输出。',
    },
    finance: {
        label: 'AI 财务诊断',
        icon: '🤖',
        prompt: '请基于当前财务数据，进行综合诊断：1) 营收趋势分析 2) 成本结构是否合理 3) 盈利能力评估 4) 现金流风险 5) 优化建议。用简洁的要点输出。',
    },
    tasks: {
        label: 'AI 任务分析',
        icon: '🤖',
        prompt: '请基于当前任务数据，分析：1) 任务完成率 2) 任务分配是否均衡 3) 是否有逾期风险 4) 优先级是否合理 5) 优化建议。用简洁的要点输出。',
    },
    affairs: {
        label: 'AI 事务建议',
        icon: '🤖',
        prompt: '请基于当前待审批的事务申请，逐条给出审批建议（批准/驳回）和理由，帮助管理者快速决策。用简洁的要点输出。',
    },
    kpi: {
        label: 'AI 绩效分析',
        icon: '🤖',
        prompt: '请基于当前 KPI 数据，分析：1) 全员达成率评估 2) 哪些 KPI 风险最高 3) 哪些员工表现突出 4) 奖惩记录是否合理 5) 改进建议。用简洁的要点输出。',
    },
};

// ==================== 动态洞察文案 ====================
function buildInsightTeaser(sectionId) {
    const data = window.APP_DATA;
    if (!data) return '让 AI 为您深度分析当前模块数据';

    switch (sectionId) {
        case 'hr': {
            const empCount = data.hr.employees.length;
            const active = data.hr.employees.filter(e => e.status === '在职').length;
            const kpi = data.performance.kpis.find(k => k.title === '招聘完成率');
            const recruitRate = kpi ? kpi.current : '?';
            return `在职 ${active}/${empCount} 人，招聘完成率 ${recruitRate}%，让 AI 诊断组织风险与配置效率`;
        }
        case 'business': {
            const active = data.business.timeline.filter(t => t.status === 'active').length;
            const done = data.business.timeline.filter(t => t.status === 'done').length;
            return `${done} 个里程碑已完成、${active} 个进行中，让 AI 评估战略进度与风险`;
        }
        case 'finance': {
            const monthly = data.finance.monthly['2024'] || [];
            const latest = monthly[monthly.length - 1];
            return latest ? `9 月营收 ${latest.value} 万，让 AI 解读增长趋势与成本结构` : '让 AI 综合诊断财务健康状况';
        }
        case 'tasks': {
            const tasks = (window.TASK_DATA && window.TASK_DATA.tasks) || [];
            const pending = tasks.filter(t => t.status === 'pending' || t.status === '待接收').length;
            const doing = tasks.filter(t => t.status === 'doing' || t.status === '进行中').length;
            return `${tasks.length} 条任务（${pending} 待接收、${doing} 进行中），让 AI 分析分配均衡性与逾期风险`;
        }
        case 'affairs': {
            const affairs = (window.TASK_DATA && window.TASK_DATA.affairs) || [];
            const pending = affairs.filter(a => a.status === 'pending' || a.status === '待审批').length;
            return `${pending} 条事务待审批，让 AI 逐条给出审批建议与理由`;
        }
        case 'kpi': {
            const kpis = data.performance.kpis;
            const atRisk = kpis.filter(k => {
                const rate = k.target > 0 ? (k.current / k.target) * 100 : 0;
                return rate < 80;
            }).length;
            return `${kpis.length} 项 KPI，${atRisk} 项存在风险，让 AI 分析达成率与改进方向`;
        }
        default:
            return '让 AI 为您深度分析当前模块数据';
    }
}

// ==================== 注入 AI 智能洞察条（模块级） ====================
function injectAIAnalysisButtons() {
    document.querySelectorAll('#manageArea section').forEach(section => {
        const sectionId = section.getAttribute('id');
        const config = AI_ANALYSIS_CONFIG[sectionId];
        if (!config) return;

        const inner = section.querySelector('.section-inner');
        if (!inner) return;

        // 移除旧版胶囊按钮（兼容）
        const oldBtn = inner.querySelector('.ai-inline-btn');
        if (oldBtn) oldBtn.remove();

        // 避免重复注入
        if (inner.querySelector('.ai-insight-bar')) return;

        // 找到 module-actions 或 section-header 后插入
        const moduleActions = inner.querySelector('.module-actions');
        const insertAfter = moduleActions || inner.querySelector('.section-header');
        if (!insertAfter) return;

        const bar = document.createElement('div');
        bar.className = 'ai-insight-bar';
        bar.setAttribute('data-ai-analysis', sectionId);
        bar.innerHTML = `
            <span class="ai-insight-bar-icon"><span class="ai-pulse"></span>✨</span>
            <span class="ai-insight-bar-text">${buildInsightTeaser(sectionId)}</span>
            <span class="ai-insight-bar-cta">${config.label} →</span>
        `;
        bar.addEventListener('click', () => showAIAnalysis(sectionId));

        insertAfter.insertAdjacentElement('afterend', bar);
    });
}

// ==================== 显示 AI 分析报告（模块级） ====================
async function showAIAnalysis(sectionId) {
    const config = AI_ANALYSIS_CONFIG[sectionId];
    if (!config) return;

    const user = getCurrentUser();
    if (!user) return;

    const section = document.getElementById(sectionId);
    if (!section) return;

    let panel = section.querySelector('.ai-analysis-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.className = 'ai-analysis-panel';
        const inner = section.querySelector('.section-inner');
        const bar = inner.querySelector('.ai-insight-bar');
        if (bar) {
            bar.insertAdjacentElement('afterend', panel);
        } else {
            inner.appendChild(panel);
        }
    }

    panel.style.display = 'block';
    panel.innerHTML = `
        <div class="ai-analysis-header">
            <div class="ai-analysis-icon"><span class="ai-pulse"></span>🤖</div>
            <h4>${config.label}</h4>
            <button class="ai-analysis-close" onclick="this.closest('.ai-analysis-panel').style.display=\x27none\x27">✕</button>
        </div>
        <div class="ai-analysis-body" id="aiAnalysisBody_${sectionId}">
            <div class="typing-indicator"><span></span><span></span><span></span></div>
        </div>
    `;

    setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);

    const bodyEl = document.getElementById(`aiAnalysisBody_${sectionId}`);
    let fullContent = '';

    try {
        const response = await callAIWithConfig(config.prompt, `analysis_${sectionId}`, user, false);
        fullContent = await readStream(response, (content) => {
            bodyEl.innerHTML = renderAIMarkdown(content);
        });
        AIChatHistory.add(`analysis_${sectionId}`, 'assistant', fullContent);
    } catch (error) {
        bodyEl.innerHTML = `<p style="color:#ff6b6b;">❌ 分析失败：${error.message}</p>
            <p style="font-size:0.8rem;color:var(--text-tertiary);">请检查 API Key 配置后重试。</p>`;
    }
}

// ==================== 卡片级 AI 洞察 ====================
async function showCardAIAnalysis(section, id) {
    const user = getCurrentUser();
    if (!user) return;

    let item = null;
    let prompt = '';

    if (section === 'performance') {
        item = APP_DATA.performance.kpis.find(k => k.id === id);
        if (!item) return;
        const rate = item.target > 0 ? Math.min((item.current / item.target) * 100, 100) : 0;
        prompt = `请分析以下 KPI：\n指标：${item.title}\n负责人：${item.ownerName}（${item.ownerDept}）\n目标：${item.target}${item.unit} / 实际：${item.current}${item.unit}\n达成率：${rate.toFixed(0)}%\n权重：${item.weight}%\n周期：${item.period}\n\n请给出：1) 达成评估 2) 风险点 3) 改进建议。简洁要点输出。`;
    } else if (section === 'announcements') {
        item = APP_DATA.announcements.find(a => a.id === id);
        if (!item) return;
        prompt = `请分析以下公告：\n标题：${item.title}\n分类：${item.category}\n内容：${item.content}\n发布人：${item.authorName}\n\n请给出：1) 信息传达效果评估 2) 潜在问题 3) 优化建议。简洁要点输出。`;
    } else {
        return;
    }

    const card = document.querySelector(`[data-section="${section}"][data-id="${id}"]`);
    if (!card) return;

    let panel = card.querySelector('.ai-card-panel');
    if (panel) { panel.remove(); return; }

    panel = document.createElement('div');
    panel.className = 'ai-card-panel';
    panel.innerHTML = `
        <div class="ai-card-panel-header">
            <span class="ai-pulse"></span>
            <h5>🤖 AI 洞察</h5>
            <button class="ai-card-panel-close">✕</button>
        </div>
        <div class="ai-card-panel-body"><div class="typing-indicator"><span></span><span></span><span></span></div></div>
    `;
    card.appendChild(panel);
    panel.querySelector('.ai-card-panel-close').addEventListener('click', () => panel.remove());

    const body = panel.querySelector('.ai-card-panel-body');
    try {
        const resp = await callAIWithConfig(prompt, `card_${section}_${id}`, user, false);
        await readStream(resp, (content) => { body.innerHTML = renderAIMarkdown(content); });
    } catch (e) {
        body.innerHTML = `<p style="color:#ff6b6b;">❌ 分析失败：${e.message}</p>`;
    }
}

// ==================== 表单 AI 辅助 ====================
async function aiAssistForm(assistType, targetInputId, contextData) {
    const user = getCurrentUser();
    if (!user) return;

    const prompts = {
        taskDesc: `请根据任务标题"${contextData.title || ''}"和接收人"${contextData.toName || ''}"，生成一段专业的任务描述（50-100字），包含具体要求和预期成果。直接输出描述文本，不要加标题或额外说明。`,
        announcement: `请根据公告标题"${contextData.title || ''}"和分类"${contextData.category || ''}"，起草一份公告正文（100-200字），语气正式专业。直接输出正文，不要加标题。`,
        affairDesc: `请根据事务类型"${contextData.typeName || ''}"和标题"${contextData.title || ''}"，生成一段事务申请说明（50-100字），语气诚恳、理由充分。直接输出说明文本。`,
        kpiTarget: `根据当前企业数据，为"${contextData.title || ''}"这个 KPI 建议一个合理的目标值。只需输出数字和单位，不要其他说明。`,
        rewardDesc: `请根据奖惩标题"${contextData.title || ''}"和类型"${contextData.type === 'merit' ? '记大功' : '记大过'}"，生成一段奖惩说明（50-100字），说明具体事迹或原因。直接输出说明文本。`,
    };

    const prompt = prompts[assistType];
    if (!prompt) return;

    const targetInput = document.getElementById(targetInputId);
    if (!targetInput) return;

    const wrapper = targetInput.closest('.form-group');
    if (!wrapper) return;

    const existingHint = wrapper.querySelector('.ai-assist-hint');
    if (existingHint) existingHint.remove();

    const hint = document.createElement('div');
    hint.className = 'ai-assist-hint';
    hint.innerHTML = '<span class="ai-pulse"></span> AI 生成中...';
    wrapper.appendChild(hint);

    try {
        const response = await callAIWithConfig(prompt, 'assist', user, user.role === 'employee');
        const content = await readStream(response, () => {});
        targetInput.value = content.trim();
        hint.innerHTML = '✅ 已填入';
        hint.classList.add('ai-assist-done');
        setTimeout(() => hint.remove(), 2000);
        AIChatHistory.add('assist', 'assistant', content);
    } catch (error) {
        hint.innerHTML = `❌ ${error.message}`;
        hint.style.color = '#ff6b6b';
        setTimeout(() => hint.remove(), 3000);
    }
}

// ==================== 员工端 AI 按钮注入 ====================
const EMPLOYEE_AI_CONFIG = {
    empTasks: {
        label: 'AI 任务建议',
        icon: '🤖',
        prompt: '请基于我的任务列表，分析：1) 任务量是否合理 2) 哪些任务应优先处理 3) 完成策略建议。用简洁的要点输出。',
    },
    empKpi: {
        label: 'AI 绩效分析',
        icon: '🤖',
        prompt: '请基于我的 KPI 数据，分析：1) 当前表现如何 2) 达成目标的可能性 3) 改进建议。用简洁的要点输出。',
    },
    empVision: {
        label: 'AI 战略解读',
        icon: '🤖',
        prompt: '请基于企业规划时间线，用通俗的语言向员工解读：1) 公司下一步发展方向 2) 对我们员工意味着什么 3) 我可以做哪些准备。用简洁的要点输出。',
    },
};

function injectEmployeeAIBtns() {
    document.querySelectorAll('#employeePortal section').forEach(section => {
        const sectionId = section.getAttribute('id');
        const config = EMPLOYEE_AI_CONFIG[sectionId];
        if (!config) return;

        const inner = section.querySelector('.section-inner');
        if (!inner) return;

        const oldBtn = inner.querySelector('.ai-inline-btn');
        if (oldBtn) oldBtn.remove();

        if (inner.querySelector('.ai-insight-bar')) return;

        const bar = document.createElement('div');
        bar.className = 'ai-insight-bar';
        bar.setAttribute('data-ai-analysis', sectionId);
        bar.innerHTML = `
            <span class="ai-insight-bar-icon"><span class="ai-pulse"></span>✨</span>
            <span class="ai-insight-bar-text">${config.label}：让 AI 为您提供个性化建议</span>
            <span class="ai-insight-bar-cta">分析 →</span>
        `;
        bar.addEventListener('click', () => showEmployeeAIAnalysis(sectionId));
        inner.appendChild(bar);
    });
}

async function showEmployeeAIAnalysis(sectionId) {
    const config = EMPLOYEE_AI_CONFIG[sectionId];
    if (!config) return;

    const user = getCurrentUser();
    if (!user) return;

    const section = document.getElementById(sectionId);
    if (!section) return;

    let panel = section.querySelector('.ai-analysis-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.className = 'ai-analysis-panel';
        section.querySelector('.section-inner').appendChild(panel);
    }

    panel.style.display = 'block';
    panel.innerHTML = `
        <div class="ai-analysis-header">
            <div class="ai-analysis-icon"><span class="ai-pulse"></span>🤖</div>
            <h4>${config.label}</h4>
            <button class="ai-analysis-close" onclick="this.closest('.ai-analysis-panel').style.display=\x27none\x27">✕</button>
        </div>
        <div class="ai-analysis-body" id="aiEmpBody_${sectionId}">
            <div class="typing-indicator"><span></span><span></span><span></span></div>
        </div>
    `;

    setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);

    const bodyEl = document.getElementById(`aiEmpBody_${sectionId}`);
    let fullContent = '';

    try {
        const response = await callAIWithConfig(config.prompt, `emp_${sectionId}`, user, true);
        fullContent = await readStream(response, (content) => {
            bodyEl.innerHTML = renderAIMarkdown(content);
        });
        AIChatHistory.add(`emp_${sectionId}`, 'assistant', fullContent);
    } catch (error) {
        bodyEl.innerHTML = `<p style="color:#ff6b6b;">❌ 分析失败：${error.message}</p>
            <p style="font-size:0.8rem;color:var(--text-tertiary);">请检查 API Key 配置后重试。</p>`;
    }
}

// 暴露到全局
window.AI_ANALYSIS_CONFIG = AI_ANALYSIS_CONFIG;
window.injectAIAnalysisButtons = injectAIAnalysisButtons;
window.injectEmployeeAIBtns = injectEmployeeAIBtns;
window.showAIAnalysis = showAIAnalysis;
window.showEmployeeAIAnalysis = showEmployeeAIAnalysis;
window.showCardAIAnalysis = showCardAIAnalysis;
window.aiAssistForm = aiAssistForm;
window.buildInsightTeaser = buildInsightTeaser;
