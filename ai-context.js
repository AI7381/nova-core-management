/**
 * NovaCore — AI 上下文注入引擎
 * 将业务数据按权限摘要后注入 AI 对话，实现数据驱动的智能分析
 */

// ==================== 对话历史管理 ====================
const AIChatHistory = {
    management: [],  // 管理端对话历史
    employee: [],    // 员工端对话历史
    maxRounds: 8,    // 保留最近8轮

    add(scope, role, content) {
        if (!this[scope]) this[scope] = [];
        this[scope].push({ role, content });
        // 超出轮数时删最早的（保留 system 在外层处理）
        if (this[scope].length > this.maxRounds * 2) {
            this[scope].splice(0, 2);
        }
    },

    getMessages(scope) {
        return this[scope] ? [...this[scope]] : [];
    },

    clear(scope) {
        if (this[scope]) this[scope] = [];
    },

    clearAll() {
        this.management = [];
        this.employee = [];
    }
};

// ==================== 数据上下文构建器 ====================
/**
 * 根据当前用户权限，构建可发送给 AI 的业务数据摘要
 * @param {object} user - getCurrentUser() 返回值
 * @returns {string} 数据摘要文本，注入 system message
 */
function buildDataContext(user) {
    if (!user) return '';
    const perm = PERMISSIONS[user.role];
    let ctx = '\n\n--- 当前企业实时数据 ---\n';

    // === 人事数据 ===
    if (perm.canViewHR) {
        const emps = APP_DATA.hr.employees;
        const depts = APP_DATA.hr.departments;
        const totalEmp = depts.reduce((s, d) => s + d.count, 0);
        const activeCount = emps.filter(e => e.status === '在职').length;
        const resignedCount = emps.filter(e => e.status === '离职').length;
        const attendance = emps.length > 0 ? ((activeCount / emps.length) * 100).toFixed(1) : 0;
        const turnover = emps.length > 0 ? ((resignedCount / emps.length) * 100).toFixed(1) : 0;

        ctx += `\n【人事管理】\n`;
        ctx += `在职员工 ${totalEmp} 人，核心团队 ${emps.length} 人，${depts.length} 个部门\n`;
        ctx += `出勤率 ${attendance}%，离职率 ${turnover}%\n`;
        ctx += `部门分布：${depts.map(d => `${d.name}(${d.count}人)`).join('、')}\n`;
        ctx += `核心团队：${emps.map(e => `${e.name}(${e.title}/${e.department}/${e.status})`).join('；')}\n`;
    }

    // === 商业计划 ===
    if (perm.canViewBusiness) {
        ctx += `\n【商业计划】\n`;
        const timeline = APP_DATA.business.timeline;
        timeline.forEach(t => {
            const statusText = t.status === 'done' ? '已完成' : t.status === 'active' ? `进行中(${t.progress}%)` : '计划中';
            ctx += `${t.quarter} ${t.title} [${statusText}] - ${t.desc}\n`;
        });
        ctx += `年度目标：${APP_DATA.business.goals.map(g => `${g.title} ${g.value}${g.unit}(${g.desc})`).join('；')}\n`;
    }

    // === 财务数据（按权限裁剪） ===
    if (perm.canViewFinance) {
        ctx += `\n【财务管理】\n`;
        const overview = APP_DATA.finance.overview;
        overview.forEach(f => {
            // 非敏感权限跳过利润/毛利率/现金流
            if (!perm.canViewFinanceSensitive && !f.highlight && f.label !== '季度总营收') return;
            ctx += `${f.label}：¥${f.value}${f.unit}（${f.change}）\n`;
        });

        // 月度营收趋势
        const monthly2024 = APP_DATA.finance.monthly['2024'] || [];
        if (monthly2024.length > 0) {
            ctx += `2024年月度营收(万元)：${monthly2024.map(m => `${m.month}:${m.value}`).join('，')}\n`;
            const total = monthly2024.reduce((s, m) => s + m.value, 0);
            const avg = (total / monthly2024.length).toFixed(0);
            const growth = monthly2024.length >= 2 ?
                (((monthly2024[monthly2024.length - 1].value / monthly2024[0].value) - 1) * 100).toFixed(1) : 0;
            ctx += `累计${total}万，月均${avg}万，年内增长${growth}%\n`;
        }

        // 支出构成（员工不可见）
        if (user.role !== 'employee') {
            const expenses = APP_DATA.finance.expenses;
            ctx += `支出构成：${expenses.map(e => `${e.name}(${e.amount}/${e.pct}%)`).join('，')}\n`;
        }
    }

    // === 绩效 KPI ===
    if (APP_DATA.performance && APP_DATA.performance.kpis) {
        ctx += `\n【绩效考核】\n`;
        const kpis = APP_DATA.performance.kpis;
        kpis.forEach(k => {
            const rate = k.target > 0 ? ((k.current / k.target) * 100).toFixed(0) : 0;
            ctx += `${k.ownerName}·${k.title}：目标${k.target}${k.unit}，实际${k.current}${k.unit}，达成${rate}%，权重${k.weight}% [${k.status}]\n`;
        });

        // 奖惩记录
        if (APP_DATA.performance.rewards && APP_DATA.performance.rewards.length > 0) {
            ctx += `奖惩记录：${APP_DATA.performance.rewards.map(r => `${r.empName}-${r.title}(${r.type === 'merit' ? '记大功' : '记大过'}${r.points > 0 ? '+' : ''}${r.points})`).join('；')}\n`;
        }
    }

    // === 任务数据 ===
    if (typeof TASK_DATA !== 'undefined' && TASK_DATA) {
        ctx += `\n【任务管理】\n`;
        const myTasks = TASK_DATA.tasks.filter(t => t.fromRole === user.role);
        if (myTasks.length > 0) {
            ctx += `已下发任务：${myTasks.map(t => `${t.title}→${t.toName}[${t.status}]`).join('；')}\n`;
        }
        // 员工看自己的任务
        if (user.role === 'employee') {
            const empTasks = TASK_DATA.tasks.filter(t => t.toEmpId === user.empId);
            if (empTasks.length > 0) {
                ctx += `我的任务：${empTasks.map(t => `${t.title}[${t.status}]截止${t.deadline}`).join('；')}\n`;
            }
        }
        // 待审批事务
        const pendingAffairs = TASK_DATA.affairs.filter(a => a.status === 'pending');
        if (pendingAffairs.length > 0 && user.role !== 'employee') {
            ctx += `待审批事务(${pendingAffairs.length}条)：${pendingAffairs.map(a => `${a.fromName}-${a.title}(${a.typeName})`).join('；')}\n`;
        }
    }

    // === 公告 ===
    if (APP_DATA.announcements && APP_DATA.announcements.length > 0) {
        ctx += `\n【公告通知】\n`;
        ctx += `近期公告：${APP_DATA.announcements.slice(0, 3).map(a => `${a.title}(${a.category})`).join('；')}\n`;
    }

    ctx += '--- 数据结束 ---\n';
    ctx += `\n请基于以上真实数据回答问题，给出具体、有数据支撑的分析和建议。如果数据不足以回答，请说明。`;

    return ctx;
}

// ==================== 员工个人上下文 ====================
function buildEmployeePersonalContext(user) {
    if (!user) return '';
    let ctx = '\n\n--- 我的个人数据 ---\n';

    // 个人 KPI
    const myKpis = (APP_DATA.performance.kpis || []).filter(k => k.ownerEmpId === user.empId);
    if (myKpis.length > 0) {
        ctx += `\n【我的KPI】\n`;
        myKpis.forEach(k => {
            const rate = k.target > 0 ? ((k.current / k.target) * 100).toFixed(0) : 0;
            ctx += `${k.title}：目标${k.target}${k.unit}，实际${k.current}${k.unit}，达成${rate}% [${k.status}]\n`;
        });
    }

    // 个人奖惩
    const myRewards = (APP_DATA.performance.rewards || []).filter(r => r.empId === user.empId);
    if (myRewards.length > 0) {
        ctx += `\n【我的奖惩】\n`;
        myRewards.forEach(r => {
            ctx += `${r.title}(${r.type === 'merit' ? '记大功' : '记大过'}${r.points > 0 ? '+' : ''}${r.points}) - ${r.desc}\n`;
        });
    }

    // 我的任务
    if (typeof TASK_DATA !== 'undefined' && TASK_DATA) {
        const myTasks = TASK_DATA.tasks.filter(t => t.toEmpId === user.empId);
        if (myTasks.length > 0) {
            ctx += `\n【我的任务】\n`;
            myTasks.forEach(t => {
                ctx += `${t.title}[${t.status}] 优先级:${t.priority} 截止:${t.deadline} 来自:${t.fromName}\n`;
            });
        }

        // 我的事务
        const myAffairs = TASK_DATA.affairs.filter(a => a.fromEmpId === user.empId);
        if (myAffairs.length > 0) {
            ctx += `\n【我的事务申请】\n`;
            myAffairs.forEach(a => {
                ctx += `${a.title}(${a.typeName})[${a.status}] ${a.createdAt}\n`;
            });
        }
    }

    // 企业规划（只读概要）
    ctx += `\n【企业规划概要】\n`;
    const timeline = APP_DATA.business.timeline;
    timeline.forEach(t => {
        const st = t.status === 'done' ? '✅' : t.status === 'active' ? '🔄' : '📋';
        ctx += `${st} ${t.quarter} ${t.title}\n`;
    });

    ctx += '\n请基于我的个人数据给出针对性建议。';
    return ctx;
}

// 演示用 fallback Key：公开部署时若用户未配置则用此 Key。比赛结束后请到 DeepSeek 后台作废此 Key。
window.NOVACORE_FALLBACK_DS_KEY = window.NOVACORE_FALLBACK_DS_KEY || 'sk-5d0610682d2f41478707b7f1386da6b6';

// ==================== 统一 AI 调用（带上下文+多轮） ====================
async function callAIWithConfig(userMessage, scope, user, isEmployee) {
    const apiKey = localStorage.getItem('novacore_ds_api_key') || window.NOVACORE_FALLBACK_DS_KEY || '';
    const model = localStorage.getItem('novacore_ds_model') || 'deepseek-chat';
    if (!apiKey) throw new Error('请先配置 DeepSeek API Key');

    // 构建 system prompt + 数据上下文
    let systemPrompt = isEmployee
        ? '你是 NovaCore 企业的员工 AI 助手，帮助员工解答工作问题、提供效率建议。态度友好、建议务实。'
        : '你是 NovaCore 企业智慧管理平台的 AI 顾问，为管理者提供专业的人力资源、商业计划、财务管理建议。分析要有深度，建议要可落地。';

    if (isEmployee) {
        systemPrompt += buildEmployeePersonalContext(user);
    } else {
        systemPrompt += buildDataContext(user);
    }

    // 构建消息列表（system + 历史 + 当前）
    const messages = [{ role: 'system', content: systemPrompt }];
    const history = AIChatHistory.getMessages(scope);
    messages.push(...history);
    messages.push({ role: 'user', content: userMessage });

    // 记录当前问题
    AIChatHistory.add(scope, 'user', userMessage);

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model,
            messages,
            stream: true,
            temperature: 0.7,
            max_tokens: 2048,
        }),
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`API 请求失败 (${response.status}): ${err}`);
    }

    return response;
}

// ==================== 流式读取工具 ====================
async function readStream(response, onChunk) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';
    let fullContent = '';

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed || !trimmed.startsWith('data: ')) continue;
            const data = trimmed.slice(6);
            if (data === '[DONE]') continue;

            try {
                const parsed = JSON.parse(data);
                const delta = parsed.choices?.[0]?.delta?.content;
                if (delta) {
                    fullContent += delta;
                    onChunk(fullContent);
                }
            } catch (e) { /* skip */ }
        }
    }
    return fullContent;
}

// ==================== Markdown 渲染 ====================
function renderAIMarkdown(text) {
    let html = text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
    html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/^### (.+)$/gm, '<h5>$1</h5>');
    html = html.replace(/^## (.+)$/gm, '<h4>$1</h4>');
    html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
    html = html.replace(/\n/g, '<br>');
    return html;
}

// 暴露到全局
window.AIChatHistory = AIChatHistory;
window.buildDataContext = buildDataContext;
window.buildEmployeePersonalContext = buildEmployeePersonalContext;
window.callAIWithConfig = callAIWithConfig;
window.readStream = readStream;
window.renderAIMarkdown = renderAIMarkdown;
