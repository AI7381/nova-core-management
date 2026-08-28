/**
 * NovaCore — 会议管理系统（修复版）
 * 功能：会议安排、会议记录、参会人员管理、AI会议助手
 */

// ==================== 会议数据结构 ====================
const MEETING_DATA = {
    meetings: [
        {
            id: 'meet-001',
            title: '产品需求评审会',
            type: '评审会',
            date: '2024-10-25',
            time: '14:00-16:00',
            location: '会议室A',
            organizer: '林雨桐',
            organizerId: 'EMP002',
            attendees: [
                { empId: 'EMP001', name: '陈思远', role: '技术总监', department: '研发部', attendance: 'confirmed' },
                { empId: 'EMP002', name: '林雨桐', role: '产品负责人', department: '产品部', attendance: 'confirmed' },
                { empId: 'EMP003', name: '王晓峰', role: '市场总监', department: '市场部', attendance: 'pending' }
            ],
            agenda: [
                'Q4产品功能优先级讨论',
                '用户反馈分析报告',
                '技术可行性评估'
            ],
            minutes: '会议讨论了Q4产品功能的优先级，确定了以用户体验为核心的发展方向。技术团队将在下周完成可行性评估。',
            status: 'scheduled',
            priority: 'high',
            relatedProject: 'NovaCore 2.0',
            aiSummary: '本次会议重点讨论Q4产品规划，建议提前准备技术可行性报告。',
            createdAt: '2024-10-20',
            updatedAt: '2024-10-20'
        },
        {
            id: 'meet-002',
            title: '月度财务分析会',
            type: '分析会',
            date: '2024-10-28',
            time: '10:00-11:30',
            location: '会议室B',
            organizer: '赵敏',
            organizerId: 'EMP004',
            attendees: [
                { empId: 'EMP004', name: '赵敏', role: '财务主管', department: '财务部', attendance: 'confirmed' },
                { empId: 'EMP001', name: '陈思远', role: '技术总监', department: '研发部', attendance: 'confirmed' }
            ],
            agenda: [
                '9月财务报表分析',
                '预算执行情况',
                '下月资金规划'
            ],
            minutes: '',
            status: 'scheduled',
            priority: 'medium',
            relatedProject: '',
            aiSummary: '',
            createdAt: '2024-10-22',
            updatedAt: '2024-10-22'
        },
        {
            id: 'meet-003',
            title: '团队建设活动策划',
            type: '策划会',
            date: '2024-10-30',
            time: '15:00-16:00',
            location: '休闲区',
            organizer: '李浩然',
            organizerId: 'EMP005',
            attendees: [
                { empId: 'EMP005', name: '李浩然', role: 'HR经理', department: '人力资源部', attendance: 'confirmed' },
                { empId: 'EMP003', name: '王晓峰', role: '市场总监', department: '市场部', attendance: 'confirmed' }
            ],
            agenda: [
                'Q4团队建设方案讨论',
                '预算申请',
                '活动时间地点确定'
            ],
            minutes: '',
            status: 'draft',
            priority: 'low',
            relatedProject: '',
            aiSummary: '',
            createdAt: '2024-10-23',
            updatedAt: '2024-10-23'
        }
    ]
};

// ==================== 初始化会议系统 ====================
function initMeetingSystem() {
    console.log('📅 初始化会议管理系统...');
    
    // 渲染会议列表
    renderMeetings();
    
    // 绑定按钮事件
    bindMeetingEvents();
    
    // 注入AI按钮
    injectMeetingAIButton();
    
    console.log('✅ 会议管理系统初始化完成');
}

// ==================== 绑定按钮事件 ====================
function bindMeetingEvents() {
    console.log('🔗 绑定会议按钮事件...');
    
    // 安排新会议按钮
    const scheduleBtn = document.getElementById('scheduleMeetingBtn');
    if (scheduleBtn) {
        scheduleBtn.addEventListener('click', () => {
            console.log('点击了安排新会议按钮');
            showScheduleMeetingModal();
        });
        console.log('✅ 安排新会议按钮已绑定');
    } else {
        console.error('❌ 找不到 scheduleMeetingBtn 元素');
    }
    
    // 从模板创建按钮
    const templateBtn = document.getElementById('meetingTemplateBtn');
    if (templateBtn) {
        templateBtn.addEventListener('click', () => {
            console.log('点击了从模板创建按钮');
            showMeetingTemplateModal();
        });
        console.log('✅ 从模板创建按钮已绑定');
    } else {
        console.error('❌ 找不到 meetingTemplateBtn 元素');
    }
}

// ==================== 显示安排会议弹窗 ====================
function showScheduleMeetingModal() {
    const modalOverlay = document.getElementById('modalOverlay');
    const modalBody = document.getElementById('modalBody');
    
    if (!modalOverlay || !modalBody) {
        console.error('找不到模态框元素');
        return;
    }
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 class="modal-title">📅 安排新会议</h2>
        </div>
        <div class="modal-content">
            <div class="form-group">
                <label>会议标题</label>
                <input type="text" class="form-input" id="meetingTitle" placeholder="输入会议标题">
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>会议类型</label>
                    <select class="form-input" id="meetingType">
                        <option value="评审会">评审会</option>
                        <option value="分析会">分析会</option>
                        <option value="策划会">策划会</option>
                        <option value="例会">例会</option>
                        <option value="培训会">培训会</option>
                        <option value="其他">其他</option>
                    </select>
                </div>
                <div class="form-group flex-1">
                    <label>优先级</label>
                    <select class="form-input" id="meetingPriority">
                        <option value="high">高</option>
                        <option value="medium" selected>中</option>
                        <option value="low">低</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>日期</label>
                    <input type="date" class="form-input" id="meetingDate">
                </div>
                <div class="form-group flex-1">
                    <label>时间</label>
                    <input type="text" class="form-input" id="meetingTime" placeholder="例如：14:00-16:00">
                </div>
            </div>
            <div class="form-group">
                <label>地点</label>
                <input type="text" class="form-input" id="meetingLocation" placeholder="输入会议地点">
            </div>
            <div class="form-group">
                <label>会议议程（每行一个议题）</label>
                <textarea class="form-input form-textarea" id="meetingAgenda" rows="4" placeholder="输入会议议程，每行一个议题"></textarea>
            </div>
            <div class="form-actions">
                <button class="btn btn-secondary" onclick="document.getElementById('modalOverlay').classList.remove('active')">取消</button>
                <button class="btn btn-primary" onclick="saveNewMeeting()">保存会议</button>
            </div>
        </div>
    `;
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ==================== 保存新会议 ====================
function saveNewMeeting() {
    const title = document.getElementById('meetingTitle').value.trim();
    const type = document.getElementById('meetingType').value;
    const priority = document.getElementById('meetingPriority').value;
    const date = document.getElementById('meetingDate').value;
    const time = document.getElementById('meetingTime').value.trim();
    const location = document.getElementById('meetingLocation').value.trim();
    const agendaText = document.getElementById('meetingAgenda').value.trim();
    
    if (!title || !date || !time || !location) {
        alert('请填写完整信息');
        return;
    }
    
    const agenda = agendaText.split('\n').filter(item => item.trim());
    
    const newMeeting = {
        id: 'meet-' + Date.now(),
        title: title,
        type: type,
        date: date,
        time: time,
        location: location,
        organizer: getCurrentUser()?.name || '未知',
        organizerId: getCurrentUser()?.empId || 'unknown',
        attendees: [],
        agenda: agenda,
        minutes: '',
        status: 'scheduled',
        priority: priority,
        relatedProject: '',
        aiSummary: '',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
    };
    
    MEETING_DATA.meetings.push(newMeeting);
    
    // 关闭弹窗
    document.getElementById('modalOverlay').classList.remove('active');
    document.body.style.overflow = '';
    
    // 重新渲染列表
    renderMeetings();
    
    alert('会议已安排成功！');
}

// ==================== 显示模板弹窗 ====================
function showMeetingTemplateModal() {
    alert('会议模板功能开发中...');
}

// ==================== 渲染会议列表 ====================
function renderMeetings() {
    const container = document.getElementById('meetingListContainer');
    if (!container) {
        console.error('❌ 找不到 meetingListContainer 元素');
        return;
    }
    
    console.log('🎨 渲染会议列表...', MEETING_DATA.meetings.length, '个会议');
    
    const user = getCurrentUser();
    let meetings = MEETING_DATA.meetings;
    
    // 根据权限过滤
    if (user && user.role === 'employee') {
        meetings = meetings.filter(m => 
            m.attendees.some(a => a.empId === user.empId) || 
            m.organizerId === user.empId
        );
    }
    
    if (meetings.length === 0) {
        container.innerHTML = '<div class="empty-state" style="text-align:center; padding:40px; color:#86868b;">暂无会议安排</div>';
        return;
    }
    
    container.innerHTML = meetings.map(m => {
        const statusBadge = getMeetingStatusBadge(m.status);
        const priorityIcon = getPriorityIcon(m.priority);
        const attendeeCount = m.attendees.length;
        const confirmedCount = m.attendees.filter(a => a.attendance === 'confirmed').length;
        
        return `
            <div class="meeting-card" style="background:#fff; border-radius:16px; padding:24px; margin-bottom:20px; box-shadow:0 4px 24px rgba(0,0,0,0.06); cursor:pointer;" onclick="viewMeetingDetail('${m.id}')">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <span style="font-size:2rem;">${getTypeIcon(m.type)}</span>
                        <div>
                            <h4 style="margin:0; font-size:1.1rem; font-weight:600;">${m.title}</h4>
                            <span style="font-size:0.8rem; color:#6e6e73;">${m.type}</span>
                        </div>
                    </div>
                    ${statusBadge}
                </div>
                <div style="margin-bottom:12px;">
                    <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px; font-size:0.9rem; color:#6e6e73;">
                        <span>📅</span>
                        <span>${m.date} ${m.time}</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px; font-size:0.9rem; color:#6e6e73;">
                        <span>📍</span>
                        <span>${m.location}</span>
                    </div>
                    <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px; font-size:0.9rem; color:#6e6e73;">
                        <span>👤</span>
                        <span>${m.organizer}（组织者）</span>
                    </div>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; padding-top:16px; border-top:1px solid rgba(0,0,0,0.08);">
                    <div style="display:flex; align-items:center; gap:8px;">
                        <span style="font-size:0.9rem; color:#6e6e73;">👥</span>
                        <span style="font-size:0.85rem; color:#6e6e73;">${confirmedCount}/${attendeeCount} 确认参加</span>
                    </div>
                    ${priorityIcon}
                </div>
                ${m.aiSummary ? `
                    <div style="margin-top:16px; padding:12px; background:rgba(0,113,227,0.05); border-radius:12px; font-size:0.85rem; color:#6e6e73;">
                        <span style="color:#0071e3;">✨ AI 摘要：</span>${m.aiSummary}
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
    
    console.log('✅ 会议列表渲染完成');
}

// ==================== 辅助函数 ====================
function getMeetingStatusBadge(status) {
    const map = {
        'scheduled': '<span style="padding:4px 12px; border-radius:20px; font-size:0.8rem; background:#0071e3; color:#fff;">已安排</span>',
        'ongoing': '<span style="padding:4px 12px; border-radius:20px; font-size:0.8rem; background:#34c759; color:#fff;">进行中</span>',
        'completed': '<span style="padding:4px 12px; border-radius:20px; font-size:0.8rem; background:#86868b; color:#fff;">已结束</span>',
        'cancelled': '<span style="padding:4px 12px; border-radius:20px; font-size:0.8rem; background:#ff3b30; color:#fff;">已取消</span>',
        'draft': '<span style="padding:4px 12px; border-radius:20px; font-size:0.8rem; background:#ff9500; color:#fff;">草稿</span>'
    };
    return map[status] || '';
}

function getPriorityIcon(priority) {
    const map = {
        'high': '<span title="高优先级" style="font-size:1.2rem;">🔴</span>',
        'medium': '<span title="中优先级" style="font-size:1.2rem;">🟡</span>',
        'low': '<span title="低优先级" style="font-size:1.2rem;">🟢</span>'
    };
    return map[priority] || '';
}

function getTypeIcon(type) {
    const map = {
        '评审会': '📋',
        '分析会': '📊',
        '策划会': '💡',
        '例会': '📅',
        '培训会': '🎓',
        '其他': '📌'
    };
    return map[type] || '📌';
}

// ==================== 查看会议详情 ====================
function viewMeetingDetail(meetingId) {
    const meeting = MEETING_DATA.meetings.find(m => m.id === meetingId);
    if (!meeting) {
        alert('找不到会议信息');
        return;
    }
    
    const modalOverlay = document.getElementById('modalOverlay');
    const modalBody = document.getElementById('modalBody');
    
    if (!modalOverlay || !modalBody) {
        console.error('找不到模态框元素');
        return;
    }
    
    modalBody.innerHTML = `
        <div class="modal-header">
            <span style="font-size:2rem;">${getTypeIcon(meeting.type)}</span>
            <h2 class="modal-title">${meeting.title}</h2>
            ${getMeetingStatusBadge(meeting.status)}
        </div>
        <div class="modal-content">
            <div style="background:#f5f5f7; padding:16px; border-radius:12px; margin-bottom:20px;">
                <div style="display:flex; gap:16px; margin-bottom:12px;">
                    <div style="flex:1;">
                        <div style="font-size:0.8rem; color:#86868b; margin-bottom:4px;">日期时间</div>
                        <div style="font-weight:500;">📅 ${meeting.date} ${meeting.time}</div>
                    </div>
                    <div style="flex:1;">
                        <div style="font-size:0.8rem; color:#86868b; margin-bottom:4px;">地点</div>
                        <div style="font-weight:500;">📍 ${meeting.location}</div>
                    </div>
                </div>
                <div>
                    <div style="font-size:0.8rem; color:#86868b; margin-bottom:4px;">组织者</div>
                    <div style="font-weight:500;">👤 ${meeting.organizer}</div>
                </div>
            </div>
            
            <div style="margin-bottom:20px;">
                <h4 style="margin-bottom:12px;">👥 参会人员（${meeting.attendees.length}人）</h4>
                ${meeting.attendees.map(a => `
                    <div style="display:flex; align-items:center; gap:12px; padding:8px 0; border-bottom:1px solid rgba(0,0,0,0.05);">
                        <div style="width:32px; height:32px; border-radius:50%; background:#0071e3; color:#fff; display:flex; align-items:center; justify-content:center; font-size:0.8rem; font-weight:600;">
                            ${a.name.charAt(0)}
                        </div>
                        <div style="flex:1;">
                            <div style="font-weight:500;">${a.name}</div>
                            <div style="font-size:0.8rem; color:#86868b;">${a.role} · ${a.department}</div>
                        </div>
                        <div style="font-size:0.85rem; color:#86868b;">
                            ${a.attendance === 'confirmed' ? '✅ 已确认' : a.attendance === 'pending' ? '⏳ 待确认' : '❌ 无法参加'}
                        </div>
                    </div>
                `).join('')}
            </div>
            
            <div style="margin-bottom:20px;">
                <h4 style="margin-bottom:12px;">📋 会议议程</h4>
                ${meeting.agenda.map((item, i) => `
                    <div style="padding:8px 0; border-bottom:1px solid rgba(0,0,0,0.05);">
                        ${i + 1}. ${item}
                    </div>
                `).join('')}
            </div>
            
            ${meeting.minutes ? `
                <div style="margin-bottom:20px;">
                    <h4 style="margin-bottom:12px;">📝 会议纪要</h4>
                    <div style="padding:16px; background:#f5f5f7; border-radius:12px; line-height:1.8;">
                        ${meeting.minutes}
                    </div>
                </div>
            ` : ''}
            
            ${meeting.aiSummary ? `
                <div style="margin-bottom:20px; padding:16px; background:linear-gradient(135deg, rgba(0,113,227,0.05), rgba(0,113,227,0.02)); border-radius:12px;">
                    <div style="font-weight:600; color:#0071e3; margin-bottom:8px;">✨ AI 智能摘要</div>
                    <div style="font-size:0.9rem; line-height:1.8;">${meeting.aiSummary}</div>
                </div>
            ` : ''}
            
            <div class="form-actions">
                <button class="btn btn-ai" onclick="aiAnalyzeMeeting('${meeting.id}')" style="background:linear-gradient(135deg, #0071e3, #0077ed); color:#fff;">
                    🤖 AI 分析此会议
                </button>
                <button class="btn btn-secondary" onclick="document.getElementById('modalOverlay').classList.remove('active')">关闭</button>
            </div>
        </div>
    `;
    
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ==================== AI分析会议 ====================
async function aiAnalyzeMeeting(meetingId) {
    const meeting = MEETING_DATA.meetings.find(m => m.id === meetingId);
    if (!meeting) return;
    
    const user = getCurrentUser();
    if (!user) {
        alert('请先登录');
        return;
    }
    
    // 检查API配置
    const config = getAIConfig ? getAIConfig(user) : null;
    if (!config || !config.apiKey) {
        alert('请先配置 API Key');
        return;
    }
    
    const prompt = `请对以下会议进行深度分析：

会议标题：${meeting.title}
会议类型：${meeting.type}
时间：${meeting.date} ${meeting.time}
地点：${meeting.location}
组织者：${meeting.organizer}
参会人员：${meeting.attendees.map(a => a.name + '（' + a.role + '）').join('、')}
会议议程：
${meeting.agenda.map((item, i) => `${i + 1}. ${item}`).join('\n')}
${meeting.minutes ? '会议纪要：' + meeting.minutes : '（暂无会议纪要）'}

请从以下角度分析：
1. 会议目标是否明确
2. 参会人员是否合理
3. 议程设置是否高效
4. 可能的问题与风险
5. 优化建议

用简洁的要点输出，每个要点不超过50字。`;

    // 显示加载状态
    const modalBody = document.getElementById('modalBody');
    let aiSection = modalBody.querySelector('.ai-analysis-result');
    if (!aiSection) {
        aiSection = document.createElement('div');
        aiSection.className = 'ai-analysis-result';
        aiSection.style.cssText = 'margin-top:20px; padding:16px; background:#f5f5f7; border-radius:12px;';
        modalBody.appendChild(aiSection);
    }
    
    aiSection.innerHTML = '<div style="display:flex; align-items:center; gap:8px;"><div class="typing-indicator"><span></span><span></span><span></span></div><span>AI 正在分析...</span></div>';
    
    try {
        // 调用AI
        const response = await fetch(config.apiEndpoint || 'https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.apiKey}`
            },
            body: JSON.stringify({
                model: config.model || 'deepseek-chat',
                messages: [
                    { role: 'system', content: '你是一个专业的企业管理顾问，擅长会议效率优化。' },
                    { role: 'user', content: prompt }
                ],
                stream: false
            })
        });
        
        if (!response.ok) {
            throw new Error('API调用失败：' + response.statusText);
        }
        
        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        // 显示AI分析结果
        aiSection.innerHTML = `
            <div style="font-weight:600; color:#0071e3; margin-bottom:12px;">🤖 AI 分析结果</div>
            <div style="line-height:1.8; font-size:0.9rem;">${aiResponse.replace(/\n/g, '<br>')}</div>
        `;
        
        // 保存到会议数据
        meeting.aiSummary = aiResponse.substring(0, 100) + '...';
        MEETING_DATA.meetings = MEETING_DATA.meetings.map(m => m.id === meeting.id ? meeting : m);
        
    } catch (error) {
        aiSection.innerHTML = `<div style="color:#ff3b30;">❌ AI分析失败：${error.message}</div>`;
    }
}

// ==================== 注入AI洞察条 ====================
function injectMeetingAIButton() {
    const section = document.getElementById('meetings');
    if (!section) return;
    
    const inner = section.querySelector('.section-inner');
    if (!inner) return;
    
    // 避免重复注入
    if (inner.querySelector('.ai-insight-bar')) return;
    
    const bar = document.createElement('div');
    bar.className = 'ai-insight-bar';
    bar.style.cssText = 'display:flex; align-items:center; gap:12px; padding:16px 20px; margin:20px 0; background:linear-gradient(135deg, rgba(0,113,227,0.05), rgba(0,113,227,0.02)); border-radius:12px; cursor:pointer; transition:all 0.3s ease;';
    bar.innerHTML = `
        <span style="font-size:1.2rem;">✨</span>
        <span style="flex:1; font-size:0.9rem; color:#6e6e73;">让 AI 分析会议安排，优化时间管理</span>
        <span style="font-size:0.85rem; color:#0071e3; font-weight:500;">AI 会议助手 →</span>
    `;
    bar.onmouseenter = () => { bar.style.background = 'linear-gradient(135deg, rgba(0,113,227,0.1), rgba(0,113,227,0.05))'; };
    bar.onmouseleave = () => { bar.style.background = 'linear-gradient(135deg, rgba(0,113,227,0.05), rgba(0,113,227,0.02))'; };
    bar.onclick = () => showMeetingAIAnalysis();
    
    const moduleActions = inner.querySelector('.module-actions');
    if (moduleActions) {
        moduleActions.insertAdjacentElement('afterend', bar);
    }
    
    console.log('✅ AI洞察条已注入');
}

// ==================== 显示AI分析 ====================
async function showMeetingAIAnalysis() {
    const user = getCurrentUser();
    if (!user) {
        alert('请先登录');
        return;
    }
    
    const config = getAIConfig ? getAIConfig(user) : null;
    if (!config || !config.apiKey) {
        alert('请先配置 API Key');
        return;
    }
    
    const section = document.getElementById('meetings');
    if (!section) return;
    
    let panel = section.querySelector('.ai-analysis-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.className = 'ai-analysis-panel';
        panel.style.cssText = 'margin:20px 0; padding:20px; background:#fff; border-radius:16px; box-shadow:0 4px 24px rgba(0,0,0,0.06);';
        section.querySelector('.section-inner').appendChild(panel);
    }
    
    panel.style.display = 'block';
    panel.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
            <span style="font-size:1.5rem;">🤖</span>
            <h4 style="margin:0;">AI 会议助手</h4>
            <button style="margin-left:auto; background:none; border:none; font-size:1.2rem; cursor:pointer;" onclick="this.closest('.ai-analysis-panel').style.display='none'">✕</button>
        </div>
        <div id="aiMeetingAnalysisResult" style="line-height:1.8; font-size:0.9rem;">
            <div style="display:flex; align-items:center; gap:8px;">
                <div class="typing-indicator"><span></span><span></span><span></span></div>
                <span>AI 正在分析会议安排...</span>
            </div>
        </div>
    `;
    
    panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    
    const prompt = `请分析以下会议安排，给出优化建议：

${MEETING_DATA.meetings.map(m => `- ${m.title}（${m.date} ${m.time}）类型：${m.type}，状态：${m.status}，参会人数：${m.attendees.length}`).join('\n')}

请从以下角度分析：
1. 会议安排是否合理（时间、频率、参会人员）
2. 是否有会议冲突或时间浪费
3. 优化建议（减少无效会议、提高会议效率等）

用简洁的要点输出，每个要点不超过50字。`;

    try {
        const response = await fetch(config.apiEndpoint || 'https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.apiKey}`
            },
            body: JSON.stringify({
                model: config.model || 'deepseek-chat',
                messages: [
                    { role: 'system', content: '你是一个专业的企业管理顾问，擅长会议效率优化。' },
                    { role: 'user', content: prompt }
                ],
                stream: false
            })
        });
        
        if (!response.ok) {
            throw new Error('API调用失败：' + response.statusText);
        }
        
        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        document.getElementById('aiMeetingAnalysisResult').innerHTML = aiResponse.replace(/\n/g, '<br>');
        
    } catch (error) {
        document.getElementById('aiMeetingAnalysisResult').innerHTML = `<div style="color:#ff3b30;">❌ 分析失败：${error.message}</div>`;
    }
}

// ==================== 渲染员工端会议 ====================
function renderEmployeeMeetings() {
    const container = document.getElementById('empMeetingList');
    if (!container) return;
    
    const user = getCurrentUser();
    if (!user) return;
    
    const meetings = MEETING_DATA.meetings.filter(m => 
        m.attendees.some(a => a.empId === user.empId) || 
        m.organizerId === user.empId
    );
    
    if (meetings.length === 0) {
        container.innerHTML = '<div class="empty-state" style="text-align:center; padding:40px; color:#86868b;">暂无您参与的会议</div>';
        return;
    }
    
    container.innerHTML = meetings.map(m => {
        const myAttendance = m.attendees.find(a => a.empId === user.empId);
        const statusText = myAttendance ? (myAttendance.attendance === 'confirmed' ? '✅ 已确认' : myAttendance.attendance === 'pending' ? '⏳ 待确认' : '❌ 无法参加') : '';
        
        return `
            <div class="meeting-card" style="background:#1d1d1f; border-radius:16px; padding:24px; margin-bottom:20px; cursor:pointer;" onclick="viewMeetingDetail('${m.id}')">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                    <div style="display:flex; align-items:center; gap:12px;">
                        <span style="font-size:2rem;">${getTypeIcon(m.type)}</span>
                        <div>
                            <h4 style="margin:0; font-size:1.1rem; font-weight:600; color:#f5f5f7;">${m.title}</h4>
                            <span style="font-size:0.8rem; color:#86868b;">${m.date} ${m.time}</span>
                        </div>
                    </div>
                    ${getMeetingStatusBadge(m.status)}
                </div>
                <div style="margin-bottom:12px;">
                    <p style="margin:0; font-size:0.9rem; color:#86868b;">📍 ${m.location}</p>
                    <p style="margin:0; font-size:0.9rem; color:#86868b;">组织者：${m.organizer}</p>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; padding-top:16px; border-top:1px solid rgba(255,255,255,0.12);">
                    <span style="font-size:0.85rem; color:#86868b;">${statusText}</span>
                    ${m.status === 'scheduled' ? `
                        <button class="btn btn-sm" style="background:#0071e3; color:#fff; border:none; padding:6px 16px; border-radius:20px; font-size:0.85rem; cursor:pointer;" onclick="event.stopPropagation(); toggleAttendance('${m.id}', '${user.empId}')">
                            ${myAttendance && myAttendance.attendance === 'confirmed' ? '✓ 已确认' : '确认参加'}
                        </button>
                    ` : ''}
                </div>
            </div>
        `;
    }).join('');
    
    // 注入员工端AI按钮
    injectEmployeeMeetingAI();
}

// ==================== 切换参会状态 ====================
function toggleAttendance(meetingId, empId) {
    const meeting = MEETING_DATA.meetings.find(m => m.id === meetingId);
    if (!meeting) return;
    
    const attendee = meeting.attendees.find(a => a.empId === empId);
    if (!attendee) return;
    
    attendee.attendance = attendee.attendance === 'confirmed' ? 'pending' : 'confirmed';
    meeting.updatedAt = new Date().toISOString().split('T')[0];
    
    renderEmployeeMeetings();
    alert(attendee.attendance === 'confirmed' ? '已确认参加此会议' : '已取消参加此会议');
}

// ==================== 注入员工端AI ====================
function injectEmployeeMeetingAI() {
    const section = document.getElementById('empMeetings');
    if (!section) return;
    
    const inner = section.querySelector('.section-inner');
    if (!inner) return;
    
    if (inner.querySelector('.ai-insight-bar')) return;
    
    const bar = document.createElement('div');
    bar.className = 'ai-insight-bar';
    bar.style.cssText = 'display:flex; align-items:center; gap:12px; padding:16px 20px; margin:20px 0; background:rgba(0,113,227,0.1); border-radius:12px; cursor:pointer;';
    bar.innerHTML = `
        <span style="font-size:1.2rem;">✨</span>
        <span style="flex:1; font-size:0.9rem; color:#86868b;">让 AI 帮您准备会议、生成会议纪要</span>
        <span style="font-size:0.85rem; color:#0071e3; font-weight:500;">AI 会议助手 →</span>
    `;
    bar.onclick = () => showEmployeeMeetingAI();
    inner.appendChild(bar);
}

// ==================== 员工端AI分析 ====================
async function showEmployeeMeetingAI() {
    const user = getCurrentUser();
    if (!user) return;
    
    const config = getAIConfig ? getAIConfig(user) : null;
    if (!config || !config.apiKey) {
        alert('请先配置 API Key');
        return;
    }
    
    const section = document.getElementById('empMeetings');
    if (!section) return;
    
    let panel = section.querySelector('.ai-analysis-panel');
    if (!panel) {
        panel = document.createElement('div');
        panel.className = 'ai-analysis-panel';
        panel.style.cssText = 'margin:20px 0; padding:20px; background:#1d1d1f; border-radius:16px;';
        section.querySelector('.section-inner').appendChild(panel);
    }
    
    panel.style.display = 'block';
    panel.innerHTML = `
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
            <span style="font-size:1.5rem;">🤖</span>
            <h4 style="margin:0; color:#f5f5f7;">AI 会议助手</h4>
            <button style="margin-left:auto; background:none; border:none; font-size:1.2rem; cursor:pointer; color:#f5f5f7;" onclick="this.closest('.ai-analysis-panel').style.display='none'">✕</button>
        </div>
        <div id="aiEmpMeetingResult" style="line-height:1.8; font-size:0.9rem; color:#86868b;">
            <div style="display:flex; align-items:center; gap:8px;">
                <div class="typing-indicator"><span></span><span></span><span></span></div>
                <span>AI 正在分析...</span>
            </div>
        </div>
    `;
    
    const prompt = `我是一名员工，即将参加以下会议：
${MEETING_DATA.meetings
    .filter(m => m.attendees.some(a => a.empId === user.empId))
    .map(m => `- ${m.title}（${m.date} ${m.time}）`)
    .join('\n')}

请帮我：
1. 分析这些会议是否与我的工作相关
2. 我应该如何准备这些会议
3. 在会议中我应该关注哪些要点
4. 如何高效参与会议
5. 会后应该如何跟进

用简洁实用的要点输出，每个要点不超过50字。`;

    try {
        const response = await fetch(config.apiEndpoint || 'https://api.deepseek.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${config.apiKey}`
            },
            body: JSON.stringify({
                model: config.model || 'deepseek-chat',
                messages: [
                    { role: 'system', content: '你是一个专业的职场顾问，擅长会议效率和个人发展。' },
                    { role: 'user', content: prompt }
                ],
                stream: false
            })
        });
        
        if (!response.ok) {
            throw new Error('API调用失败：' + response.statusText);
        }
        
        const data = await response.json();
        const aiResponse = data.choices[0].message.content;
        
        document.getElementById('aiEmpMeetingResult').innerHTML = aiResponse.replace(/\n/g, '<br>');
        
    } catch (error) {
        document.getElementById('aiEmpMeetingResult').innerHTML = `<div style="color:#ff3b30;">❌ 分析失败：${error.message}</div>`;
    }
}

// ==================== 获取当前用户 ====================
function getCurrentUser() {
    // 从 sessionStorage 或全局变量获取当前用户
    const userStr = sessionStorage.getItem('nova_user') || localStorage.getItem('nova_user');
    if (userStr) {
        try {
            return JSON.parse(userStr);
        } catch (e) {
            return null;
        }
    }
    // 如果 auth.js 中有全局变量
    if (typeof CURRENT_USER !== 'undefined') {
        return CURRENT_USER;
    }
    return null;
}

// ==================== 获取AI配置 ====================
function getAIConfig(user) {
    if (!user) return null;
    const configStr = localStorage.getItem(`ai_config_${user.empId}`) || localStorage.getItem('ai_config');
    if (configStr) {
        try {
            return JSON.parse(configStr);
        } catch (e) {
            return null;
        }
    }
    return null;
}

// ==================== 导出函数 ====================
window.initMeetingSystem = initMeetingSystem;
window.renderMeetings = renderMeetings;
window.renderEmployeeMeetings = renderEmployeeMeetings;
window.viewMeetingDetail = viewMeetingDetail;
window.aiAnalyzeMeeting = aiAnalyzeMeeting;
window.toggleAttendance = toggleAttendance;

console.log('✅ meeting-system.js 加载完成');
