/**
 * NovaCore — 会议管理系统
 * 设计原则：完全复用 main.js 自带的弹窗系统（MODAL_DATA + data-modal 委托），
 * 不自行操作 modalOverlay，避免与 openModal/closeModal 的 modalOpen 状态冲突。
 */

// ==================== 会议数据 ====================
let MEETING_DATA = {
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
                { empId: 'EMP003', name: '王晓峰', role: '市场总监', department: '市场部', attendance: 'confirmed' },
                { empId: 'EMP004', name: '赵敏', role: '财务主管', department: '财务部', attendance: 'pending' }
            ],
            agenda: ['Q4产品功能优先级讨论', '用户反馈分析报告', '技术可行性评估', '开发资源分配'],
            minutes: '会议讨论了Q4产品功能的优先级，确定了以用户体验为核心的发展方向。',
            status: 'scheduled',
            priority: 'high',
            aiSummary: '',
            createdAt: '2024-10-20',
            updatedAt: '2024-10-24'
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
                { empId: 'EMP001', name: '陈思远', role: '技术总监', department: '研发部', attendance: 'confirmed' },
                { empId: 'EMP005', name: '李浩然', role: 'HR经理', department: '人力资源部', attendance: 'confirmed' }
            ],
            agenda: ['9月财务报表分析', '预算执行情况', '下月资金规划'],
            minutes: '',
            status: 'scheduled',
            priority: 'medium',
            aiSummary: '',
            createdAt: '2024-10-22',
            updatedAt: '2024-10-24'
        }
    ]
};

// ==================== 会议模板 ====================
const MEETING_TEMPLATES = [
    { name: '产品评审会', type: '评审会', agenda: '上版本问题回顾\n本版本功能评审\n技术可行性讨论\n排期确认' },
    { name: '财务分析会', type: '分析会', agenda: '财务报表分析\n预算执行情况\n成本分析\n下月规划' },
    { name: '周例会', type: '例会', agenda: '上周工作总结\n本周工作计划\n问题与风险\n需要协调的事项' },
    { name: '项目启动会', type: '策划会', agenda: '项目背景介绍\n目标与范围\n任务分工\n时间计划\n资源需求' },
    { name: '培训分享会', type: '培训会', agenda: '培训主题介绍\n内容分享\n互动讨论\n总结与反馈' }
];

// ==================== 工具函数 ====================
function esc(s) {
    return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// 关闭弹窗（复用 main.js 已绑定的 modalClose 监听器）
function closeMeetingModal() {
    const x = document.getElementById('modalClose');
    if (x) x.click();
}

// ==================== 弹窗内容构造（注册进 MODAL_DATA） ====================
function getScheduleFormHTML(prefill) {
    const p = prefill || {};
    return `
        <form onsubmit="return false;">
            <div class="form-group">
                <label>会议标题</label>
                <input type="text" class="form-input" id="meetTitle" value="${esc(p.title)}" placeholder="输入会议标题">
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>日期</label>
                    <input type="date" class="form-input" id="meetDate" value="${esc(p.date)}">
                </div>
                <div class="form-group flex-1">
                    <label>时间</label>
                    <input type="text" class="form-input" id="meetTime" value="${esc(p.time)}" placeholder="例如 14:00-16:00">
                </div>
            </div>
            <div class="form-group">
                <label>地点</label>
                <input type="text" class="form-input" id="meetLocation" value="${esc(p.location)}" placeholder="输入会议地点">
            </div>
            <div class="form-group">
                <label>会议议程（每行一个议题）</label>
                <textarea class="form-input form-textarea" id="meetAgenda" rows="4" placeholder="输入会议议程，每行一个议题">${esc(p.agenda)}</textarea>
            </div>
            <div style="display:flex; gap:10px; justify-content:flex-end; margin-top:20px;">
                <button type="button" class="btn btn-ghost" onclick="closeMeetingModal()">取消</button>
                <button type="button" class="btn btn-primary" onclick="saveMeeting()">保存会议</button>
            </div>
        </form>
    `;
}

function getTemplateSelectorHTML() {
    let cards = MEETING_TEMPLATES.map((t, i) => `
        <div class="tpl-card" data-modal="meeting-schedule" onclick="prefillFromTemplate(${i})"
             style="padding:16px 18px; margin-bottom:12px; background:#f5f5f7; border-radius:12px; cursor:pointer; transition:background .2s;">
            <div style="display:flex; align-items:center; gap:12px;">
                <span style="font-size:1.6rem;">📋</span>
                <div>
                    <div style="font-weight:600; font-size:1rem;">${esc(t.name)}</div>
                    <div style="font-size:.85rem; color:#6e6e73;">${esc(t.type)} · 点击使用此模板</div>
                </div>
            </div>
        </div>
    `).join('');
    return `<div class="tpl-list">${cards}</div>`;
}

function getMeetingDetailHTML(m) {
    const attendees = (m.attendees || []).map(a =>
        `<div style="padding:6px 0; border-bottom:1px solid #eee;">${esc(a.name)}（${esc(a.role)}）— ${a.attendance === 'confirmed' ? '✅ 已确认' : '⏳ 待确认'}</div>`
    ).join('');
    const agenda = (m.agenda || []).map((x, i) => `<div style="padding:4px 0;">${i + 1}. ${esc(x)}</div>`).join('');
    return `
        <div style="background:#f5f5f7; padding:14px 16px; border-radius:10px; margin-bottom:18px;">
            <div style="margin-bottom:6px;">📅 ${esc(m.date)} ${esc(m.time)}</div>
            <div style="margin-bottom:6px;">📍 ${esc(m.location)}</div>
            <div>组织者：${esc(m.organizer)}</div>
        </div>
        <div class="modal-section"><h4>参会人员</h4>${attendees || '<p>暂无</p>'}</div>
        <div class="modal-section"><h4>会议议程</h4>${agenda || '<p>暂无</p>'}</div>
        ${m.minutes ? `<div class="modal-section"><h4>会议纪要</h4><p>${esc(m.minutes)}</p></div>` : ''}
        <div style="margin-top:18px; text-align:right;">
            <button type="button" class="btn btn-ghost" onclick="closeMeetingModal()">关闭</button>
        </div>
    `;
}

// 在 MODAL_DATA 中注册/重置会议弹窗内容
function registerScheduleModal(prefill) {
    MODAL_DATA['meeting-schedule'] = {
        title: '📅 安排新会议',
        icon: '📅',
        html: getScheduleFormHTML(prefill)
    };
}
function registerTemplateModal() {
    MODAL_DATA['meeting-template'] = {
        title: '📋 从模板创建会议',
        icon: '📋',
        html: getTemplateSelectorHTML()
    };
}
function registerMeetingView(m) {
    MODAL_DATA['meeting-view'] = {
        title: m.title,
        icon: '📅',
        html: getMeetingDetailHTML(m)
    };
}

// ==================== 按钮交互（由 main.js 的 data-modal 委托打开） ====================
function resetScheduleModal() { registerScheduleModal(null); }
function resetTemplateModal() { registerTemplateModal(); }
function prefillFromTemplate(i) {
    const t = MEETING_TEMPLATES[i];
    if (!t) return;
    registerScheduleModal({ title: t.name, agenda: t.agenda });
}
function prepareMeetingView(id) {
    const m = MEETING_DATA.meetings.find(x => x.id === id);
    if (m) registerMeetingView(m);
}

// ==================== 保存会议 ====================
function saveMeeting() {
    const title = document.getElementById('meetTitle').value.trim();
    const date = document.getElementById('meetDate').value;
    const time = document.getElementById('meetTime').value.trim();
    const location = document.getElementById('meetLocation').value.trim();
    const agenda = document.getElementById('meetAgenda').value.trim();

    if (!title || !date || !time || !location) {
        alert('请填写完整信息（标题、日期、时间、地点为必填项）');
        return;
    }

    const newMeeting = {
        id: 'meet-' + Date.now(),
        title: title,
        type: '其他',
        date: date,
        time: time,
        location: location,
        organizer: '当前用户',
        organizerId: 'current',
        attendees: [],
        agenda: agenda.split('\n').filter(x => x.trim()),
        minutes: '',
        status: 'scheduled',
        priority: 'medium',
        aiSummary: '',
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0]
    };

    MEETING_DATA.meetings.push(newMeeting);

    closeMeetingModal();
    renderMeetings();
    alert('✅ 会议已保存！');
}

// ==================== 渲染会议列表 ====================
function renderMeetings() {
    const container = document.getElementById('meetingListContainer');
    if (!container) return;

    if (!MEETING_DATA.meetings.length) {
        container.innerHTML = '<div style="text-align:center; padding:40px; color:#86868b;">暂无会议</div>';
        return;
    }

    const html = MEETING_DATA.meetings.map(m => `
        <div class="meeting-card" data-modal="meeting-view" onclick="prepareMeetingView('${m.id}')"
             style="background:#fff; border-radius:16px; padding:20px; margin-bottom:15px; box-shadow:0 4px 24px rgba(0,0,0,0.06); cursor:pointer; transition:transform .2s, box-shadow .2s;"
             onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 8px 32px rgba(0,0,0,0.1)';"
             onmouseout="this.style.transform='none'; this.style.boxShadow='0 4px 24px rgba(0,0,0,0.06)';">
            <h3 style="margin:0 0 10px 0;">${esc(m.title)}</h3>
            <p style="margin:0 0 5px 0; color:#6e6e73;">📅 ${esc(m.date)} ${esc(m.time)}</p>
            <p style="margin:0 0 5px 0; color:#6e6e73;">📍 ${esc(m.location)}</p>
            <p style="margin:0; color:#6e6e73;">组织者：${esc(m.organizer)}</p>
        </div>
    `).join('');

    container.innerHTML = html;
}

// ==================== 初始化 ====================
function initMeetingSystem() {
    console.log('📅 初始化会议系统...');
    renderMeetings();

    // 绑定按钮：挂 data-modal，交给 main.js 的全局委托打开弹窗
    const b1 = document.getElementById('scheduleMeetingBtn');
    if (b1) {
        b1.setAttribute('data-modal', 'meeting-schedule');
        b1.onclick = resetScheduleModal;
    }
    const b2 = document.getElementById('meetingTemplateBtn');
    if (b2) {
        b2.setAttribute('data-modal', 'meeting-template');
        b2.onclick = resetTemplateModal;
    }

    console.log('✅ 会议系统初始化完成');
}

// 暴露给全局（供 onclick 调用）
window.saveMeeting = saveMeeting;
window.closeMeetingModal = closeMeetingModal;
window.prefillFromTemplate = prefillFromTemplate;
window.prepareMeetingView = prepareMeetingView;
window.renderMeetings = renderMeetings;
window.initMeetingSystem = initMeetingSystem;

console.log('✅ meeting-system.js 加载完成（复用原生弹窗）');
