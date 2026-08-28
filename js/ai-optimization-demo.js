/**
 * NovaCore — AI嵌入优化示例
 * 目标：让AI功能自然融入工作流程，而不是明显地放一个按钮
 */

// ==================== 优化策略 ====================
/*
1. 上下文感知：根据用户当前操作，自动提供AI建议
2. 被动触发：AI在合适时机主动出现，而不是等待用户点击
3. 嵌入式建议：在数据卡片中直接显示AI洞察，而不是弹出独立面板
4. 工作流程集成：AI建议出现在用户自然的决策点
*/

// ==================== 示例1：人事管理优化 ====================
function optimizeHRAIIntegration() {
    // 不是在旁边放一个"AI分析"按钮
    // 而是在员工卡片中直接嵌入AI洞察
    
    const employeeCards = document.querySelectorAll('.employee-card');
    employeeCards.forEach(card => {
        const empId = card.dataset.empId;
        const employee = APP_DATA.hr.employees.find(e => e.empId === empId);
        if (!employee) return;
        
        // 在员工信息下方直接显示AI洞察（小字、柔和颜色）
        const aiInsight = document.createElement('div');
        aiInsight.className = 'ai-inline-insight';
        aiInsight.innerHTML = `
            <span class="ai-insight-text">🤖 AI提示：该员工本月出勤率 ${employee.attendanceRate}%，建议...</span>
        `;
        
        // 默认隐藏，鼠标悬停时显示
        aiInsight.style.display = 'none';
        card.appendChild(aiInsight);
        
        card.addEventListener('mouseenter', () => {
            // 触发AI分析（如果还没有分析过）
            if (!aiInsight.dataset.analyzed) {
                triggerQuickAIAnalysis(employee, aiInsight);
            }
            aiInsight.style.display = 'block';
        });
        
        card.addEventListener('mouseleave', () => {
            aiInsight.style.display = 'none';
        });
    });
}

async function triggerQuickAIAnalysis(employee, insightElement) {
    // 快速AI分析（简短、针对性强）
    const prompt = `简要分析员工 ${employee.name}（${employee.position}）的工作表现，用一句话给出建议。`;
    
    try {
        const response = await callAIWithConfig(prompt, 'quick_hr', getCurrentUser(), false);
        const content = await readStream(response, () => {});
        insightElement.querySelector('.ai-insight-text').textContent = `🤖 ${content.substring(0, 50)}...`;
        insightElement.dataset.analyzed = 'true';
    } catch (e) {
        // 失败时显示默认建议
        insightElement.querySelector('.ai-insight-text').textContent = `🤖 建议重点关注该员工的${employee.department}相关工作`;
    }
}

// ==================== 示例2：财务管理优化 ====================
function optimizeFinanceAIIntegration() {
    // 在财务数据卡片中直接嵌入AI预警
    
    const financeCards = document.querySelectorAll('.finance-card');
    financeCards.forEach(card => {
        const metric = card.dataset.metric; // revenue, profit, etc.
        
        // 添加微小的AI预警标识（不是按钮）
        const aiBadge = document.createElement('div');
        aiBadge.className = 'ai-alert-badge';
        aiBadge.innerHTML = '🤖';
        aiBadge.style.cssText = 'position:absolute; top:8px; right:8px; font-size:0.8rem; cursor:pointer; opacity:0.6;';
        
        // 点击后显示AI分析（不是独立的AI按钮）
        aiBadge.addEventListener('click', (e) => {
            e.stopPropagation();
            showInlineAIAnalysis(metric, card);
        });
        
        card.style.position = 'relative';
        card.appendChild(aiBadge);
    });
}

function showInlineAIAnalysis(metric, cardElement) {
    // 在卡片内部展开AI分析（不是弹出新面板）
    let analysisDiv = cardElement.querySelector('.ai-inline-analysis');
    if (!analysisDiv) {
        analysisDiv = document.createElement('div');
        analysisDiv.className = 'ai-inline-analysis';
        analysisDiv.style.cssText = 'margin-top:12px; padding:12px; background:rgba(0,113,227,0.05); border-radius:8px; font-size:0.85rem;';
        cardElement.appendChild(analysisDiv);
    }
    
    analysisDiv.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    analysisDiv.style.display = 'block';
    
    // 触发AI分析
    const prompt = `分析公司${metric}数据，用2-3个要点给出建议。`;
    callAIWithConfig(prompt, `inline_${metric}`, getCurrentUser(), false)
        .then(response => readStream(response, (content) => {
            analysisDiv.innerHTML = `<strong>🤖 AI分析：</strong>${content}`;
        }))
        .catch(err => {
            analysisDiv.innerHTML = `<span style="color:#ff6b6b;">分析失败，请稍后重试</span>`;
        });
}

// ==================== 示例3：任务管理优化 ====================
function optimizeTaskAIIntegration() {
    // 在任务列表中，根据任务状态自动显示AI建议
    
    const taskItems = document.querySelectorAll('.task-item');
    taskItems.forEach(item => {
        const taskId = item.dataset.taskId;
        const task = TASK_DATA.tasks.find(t => t.id === taskId);
        if (!task) return;
        
        // 如果任务即将逾期，自动显示AI建议（不需要用户点击）
        if (isTaskOverdue(task) && task.status !== 'completed') {
            const aiSuggestion = document.createElement('div');
            aiSuggestion.className = 'ai-auto-suggestion';
            aiSuggestion.innerHTML = `
                <span class="ai-icon">🤖</span>
                <span class="ai-suggestion-text">此任务即将逾期，建议优先处理或重新分配</span>
                <button class="ai-dismiss-btn" onclick="this.parentElement.remove()">✕</button>
            `;
            aiSuggestion.style.cssText = 'display:flex; align-items:center; gap:8px; padding:8px 12px; background:#fff3cd; border-radius:8px; margin-top:8px; font-size:0.85rem;';
            item.appendChild(aiSuggestion);
        }
    });
}

function isTaskOverdue(task) {
    const deadline = new Date(task.deadline);
    const now = new Date();
    const diffDays = (deadline - now) / (1000 * 60 * 60 * 24);
    return diffDays < 2 && diffDays > 0;  // 2天内逾期
}

// ==================== 初始化优化 ====================
function initAIOptimization() {
    // 页面加载后，延迟执行AI优化（避免阻塞）
    setTimeout(() => {
        optimizeHRAIIntegration();
        optimizeFinanceAIIntegration();
        optimizeTaskAIIntegration();
        
        console.log('✨ AI嵌入优化已完成（自然融入工作流程）');
    }, 2000);
}

// 在合适的时机调用
// initAIOptimization();

// ==================== CSS样式（需要添加到style.css）====================
const optimizedAICSS = `
/* AI内联洞察 */
.ai-inline-insight {
    padding: 8px 12px;
    margin-top: 8px;
    background: rgba(0, 113, 227, 0.05);
    border-radius: 8px;
    font-size: 0.8rem;
    color: var(--text-secondary);
    transition: all 0.3s ease;
}

.ai-inline-insight:hover {
    background: rgba(0, 113, 227, 0.1);
}

.ai-alert-badge:hover {
    opacity: 1 !important;
    transform: scale(1.2);
}

.ai-inline-analysis {
    animation: slideDown 0.3s ease;
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.ai-auto-suggestion {
    animation: slideIn 0.5s ease;
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateX(-20px);
    }
    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.ai-dismiss-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 0.8rem;
    opacity: 0.6;
    margin-left: auto;
}

.ai-dismiss-btn:hover {
    opacity: 1;
}
`;

console.log('💡 AI嵌入优化示例已加载');
console.log('这些优化让AI功能自然融入工作流程，而不是明显地放一个按钮');
