/**
 * NovaCore — 任务与事务管理系统
 * 任务下发 / 事务审批 / 员工门户
 */

// HTML 转义工具
function escTask(str) {
    if (str === null || str === undefined) return '';
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
}

// ==================== 默认数据 ====================
const DEFAULT_TASK_DATA = {
    tasks: [
        { id: 'tk1', title: 'Q3 华东市场调研报告', desc: '调研上海、杭州、南京三地的企业 SaaS 需求，输出分析报告。', fromRole: 'ceo', fromName: '总裁', fromEmpId: '', toRole: 'manager', toName: '经理·M001', toEmpId: '', status: 'accepted', priority: 'high', createdAt: '2024-09-15', deadline: '2024-09-30' },
        { id: 'tk2', title: '研发部 Q4 招聘计划', desc: '制定 Q4 研发团队扩招方案，目标新增 15 人。', fromRole: 'ceo', fromName: '总裁', fromEmpId: '', toRole: 'supervisor', toName: '主管·S001', toEmpId: '', status: 'pending', priority: 'medium', createdAt: '2024-09-20', deadline: '2024-10-15' },
        { id: 'tk3', title: '本月考勤数据整理', desc: '整理 9 月全员考勤数据，输出月报。', fromRole: 'manager', fromName: '经理·M001', fromEmpId: '', toRole: 'employee', toName: '陈思远', toEmpId: 'EMP001', status: 'pending', priority: 'low', createdAt: '2024-09-25', deadline: '2024-09-30' },
        { id: 'tk4', title: '客户满意度回访', desc: '对 Q3 新签的 130 家客户进行电话回访。', fromRole: 'manager', fromName: '经理·M001', fromEmpId: '', toRole: 'employee', toName: '林雨桐', toEmpId: 'EMP002', status: 'completed', priority: 'medium', createdAt: '2024-09-10', deadline: '2024-09-20' },
    ],
    affairs: [
        { id: 'af1', type: 'leave', typeName: '请假', fromName: '陈思远', fromRole: 'employee', fromEmpId: 'EMP001', title: '年假申请', desc: '申请 10 月 8 日-10 月 12 日年假，共 5 天。', status: 'pending', createdAt: '2024-09-26' },
        { id: 'af2', type: 'overtime', typeName: '加班', fromName: '林雨桐', fromRole: 'employee', fromEmpId: 'EMP002', title: '周末加班申请', desc: '9 月 28 日-29 日周末加班，用于客户回访收尾。', status: 'approved', createdAt: '2024-09-24', handledBy: '经理·M001' },
        { id: 'af3', type: 'expense', typeName: '报销', fromName: '陈思远', fromRole: 'employee', fromEmpId: 'EMP001', title: '差旅报销', desc: '上海客户拜访差旅费 ¥2,380。', status: 'pending', createdAt: '2024-09-25' },
    ]
};

let TASK_DATA = null;
const TASK_STORAGE_KEY = 'novacore_tasks';

// ==================== 初始化 ====================
function initTaskStore() {
    const saved = localStorage.getItem(TASK_STORAGE_KEY);
    if (saved) {
        try { TASK_DATA = JSON.parse(saved); }
        catch (e) { TASK_DATA = JSON.parse(JSON.stringify(DEFAULT_TASK_DATA)); }
    } else {
        TASK_DATA = JSON.parse(JSON.stringify(DEFAULT_TASK_DATA));
    }
}

function saveTaskData() {
    localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(TASK_DATA));
}

function genTaskId() { return 'tk_' + Date.now() + '_' + Math.random().toString(36).slice(2,6); }
function genAffairId() { return 'af_' + Date.now() + '_' + Math.random().toString(36).slice(2,6); }

// ==================== 任务 CRUD ====================
function addTask(task) {
    task.id = genTaskId();
    task.status = task.status || 'pending';
    task.createdAt = new Date().toLocaleDateString('zh-CN');
    TASK_DATA.tasks.push(task);
    saveTaskData();
}

function updateTaskStatus(id, status) {
    const t = TASK_DATA.tasks.find(t => t.id === id);
    if (t) { t.status = status; saveTaskData(); }
}

function deleteTask(id) {
    const idx = TASK_DATA.tasks.findIndex(t => t.id === id);
    if (idx !== -1) { TASK_DATA.tasks.splice(idx, 1); saveTaskData(); }
}

// ==================== 事务 CRUD ====================
function addAffair(affair) {
    affair.id = genAffairId();
    affair.status = 'pending';
    affair.createdAt = new Date().toLocaleDateString('zh-CN');
    TASK_DATA.affairs.push(affair);
    saveTaskData();
}

function updateAffairStatus(id, status, handlerName) {
    const a = TASK_DATA.affairs.find(a => a.id === id);
    if (a) { a.status = status; a.handledBy = handlerName; saveTaskData(); }
}

function deleteAffair(id) {
    const idx = TASK_DATA.affairs.findIndex(a => a.id === id);
    if (idx !== -1) { TASK_DATA.affairs.splice(idx, 1); saveTaskData(); }
}

// ==================== 权限：谁能给谁下任务 ====================
const TASK_PERMISSIONS = {
    ceo:        { canAssignTo: ['manager', 'supervisor', 'employee'], label: '总裁' },
    manager:    { canAssignTo: ['supervisor', 'employee'],             label: '经理' },
    supervisor: { canAssignTo: ['employee'],                           label: '主管' },
    employee:   { canAssignTo: [],                                     label: '员工' },
};

// ==================== 状态映射 ====================
const TASK_STATUS_MAP = {
    pending:   { label: '待接收', class: 'badge-blue' },
    accepted:  { label: '进行中', class: 'badge-yellow' },
    completed: { label: '已完成', class: 'badge-green' },
    rejected:  { label: '已拒绝', class: 'badge-red' },
};

const AFFAIR_STATUS_MAP = {
    pending:  { label: '待审批', class: 'badge-yellow' },
    approved: { label: '已批准', class: 'badge-green' },
    rejected: { label: '已驳回', class: 'badge-red' },
};

const PRIORITY_MAP = {
    high:   { label: '紧急', class: 'priority-high' },
    medium: { label: '一般', class: 'priority-medium' },
    low:    { label: '低优', class: 'priority-low' },
};

// ==================== 渲染：管理端任务列表 ====================
function renderManagementTasks() {
    const container = document.getElementById('taskListContainer');
    if (!container) return;
    const user = getCurrentUser();
    if (!user) return;

    // 管理层看自己下发的任务
    const myTasks = TASK_DATA.tasks.filter(t => t.fromRole === user.role);
    const roleLabel = TASK_PERMISSIONS[user.role].label;

    if (myTasks.length === 0) {
        container.innerHTML = `<div class="empty-state">📋 暂无已下发的任务，点击上方按钮给下属分配任务</div>`;
        return;
    }

    container.innerHTML = myTasks.map(t => {
        const st = TASK_STATUS_MAP[t.status];
        const pr = PRIORITY_MAP[t.priority] || PRIORITY_MAP.medium;
        return `<div class="task-card editable-row" data-task-id="${t.id}">
            <div class="task-card-header">
                <span class="task-priority ${pr.class}">${pr.label}</span>
                <h4>${escTask(t.title)}</h4>
                <span class="badge ${st.class}">${st.label}</span>
            </div>
            <p class="task-desc">${escTask(t.desc)}</p>
            <div class="task-meta">
                <span>👤 接收人：${escTask(t.toName)}</span>
                <span>📅 截止：${escTask(t.deadline)}</span>
                <span>🕐 下发：${escTask(t.createdAt)}</span>
            </div>
            <div class="row-actions">
                <button class="btn-icon btn-icon-delete" data-task-delete="${t.id}" title="删除">🗑️</button>
            </div>
        </div>`;
    }).join('');
}

// ==================== 渲染：管理端事务审批 ====================
function renderManagementAffairs() {
    const container = document.getElementById('affairListContainer');
    if (!container) return;
    const user = getCurrentUser();

    if (TASK_DATA.affairs.length === 0) {
        container.innerHTML = `<div class="empty-state">📭 暂无待处理的事务申请</div>`;
        return;
    }

    container.innerHTML = TASK_DATA.affairs.map(a => {
        const st = AFFAIR_STATUS_MAP[a.status];
        return `<div class="affair-card editable-row" data-affair-id="${a.id}">
            <div class="affair-card-header">
                <span class="affair-type">${escTask(a.typeName)}</span>
                <h4>${escTask(a.title)}</h4>
                <span class="badge ${st.class}">${st.label}</span>
            </div>
            <p class="affair-desc">${escTask(a.desc)}</p>
            <div class="affair-meta">
                <span>👤 申请人：${escTask(a.fromName)}</span>
                <span>📅 提交：${escTask(a.createdAt)}</span>
                ${a.handledBy ? `<span>✅ 处理人：${escTask(a.handledBy)}</span>` : ''}
            </div>
            ${a.status === 'pending' ? `<div class="affair-actions">
                <button class="btn btn-sm btn-primary" data-affair-approve="${a.id}">批准</button>
                <button class="btn btn-sm btn-danger" data-affair-reject="${a.id}">驳回</button>
            </div>` : ''}
            <div class="row-actions">
                <button class="btn-icon btn-icon-delete" data-affair-delete="${a.id}" title="删除">🗑️</button>
            </div>
        </div>`;
    }).join('');
}

// ==================== 渲染：员工端任务 ====================
function renderEmployeeTasks() {
    const container = document.getElementById('empTaskList');
    if (!container) return;
    const user = getCurrentUser();
    if (!user) return;

    // 员工看到发给自己的任务（按 empId 隔离）
    const myTasks = TASK_DATA.tasks.filter(t => {
        if (t.toRole !== 'employee') return false;
        if (t.toEmpId && user.empId) return t.toEmpId === user.empId;
        // 兼容旧数据：无 empId 时显示全部
        return true;
    });

    if (myTasks.length === 0) {
        container.innerHTML = `<div class="empty-state">📋 暂无任务，安静的一天~</div>`;
        return;
    }

    container.innerHTML = myTasks.map(t => {
        const st = TASK_STATUS_MAP[t.status];
        const pr = PRIORITY_MAP[t.priority] || PRIORITY_MAP.medium;
        let actions = '';
        if (t.status === 'pending') {
            actions = `<div class="emp-task-actions">
                <button class="btn btn-sm btn-primary" data-emp-accept="${t.id}">接收任务</button>
                <button class="btn btn-sm btn-danger" data-emp-reject="${t.id}">拒绝</button>
            </div>`;
        } else if (t.status === 'accepted') {
            actions = `<div class="emp-task-actions">
                <button class="btn btn-sm btn-primary" data-emp-complete="${t.id}">标记完成</button>
            </div>`;
        }
        return `<div class="task-card">
            <div class="task-card-header">
                <span class="task-priority ${pr.class}">${pr.label}</span>
                <h4>${escTask(t.title)}</h4>
                <span class="badge ${st.class}">${st.label}</span>
            </div>
            <p class="task-desc">${escTask(t.desc)}</p>
            <div class="task-meta">
                <span>👤 来自：${escTask(t.fromName)}</span>
                <span>📅 截止：${escTask(t.deadline)}</span>
            </div>
            ${actions}
        </div>`;
    }).join('');
}

// ==================== 渲染：员工端我的事务 ====================
function renderEmployeeAffairs() {
    const container = document.getElementById('empAffairList');
    if (!container) return;
    const user = getCurrentUser();
    if (!user) return;

    // 按工号隔离：只看自己提交的事务
    const myAffairs = TASK_DATA.affairs.filter(a => {
        if (a.fromEmpId && user.empId) return a.fromEmpId === user.empId;
        // 兼容旧数据
        return a.fromRole === 'employee';
    });

    if (myAffairs.length === 0) {
        container.innerHTML = `<div class="empty-state">📭 暂无事务记录</div>`;
        return;
    }

    container.innerHTML = myAffairs.map(a => {
        const st = AFFAIR_STATUS_MAP[a.status];
        return `<div class="affair-card">
            <div class="affair-card-header">
                <span class="affair-type">${escTask(a.typeName)}</span>
                <h4>${escTask(a.title)}</h4>
                <span class="badge ${st.class}">${st.label}</span>
            </div>
            <p class="affair-desc">${escTask(a.desc)}</p>
            <div class="affair-meta">
                <span>📅 提交：${escTask(a.createdAt)}</span>
                ${a.handledBy ? `<span>✅ 处理人：${escTask(a.handledBy)}</span>` : ''}
            </div>
        </div>`;
    }).join('');
}

// ==================== 下发任务表单 ====================
function showTaskAssignForm() {
    const user = getCurrentUser();
    if (!user) return;
    const perm = TASK_PERMISSIONS[user.role];
    if (perm.canAssignTo.length === 0) return;

    const roleOptions = perm.canAssignTo.map(r => {
        const labels = { manager: '经理', supervisor: '主管', employee: '员工' };
        return `<option value="${r}">${labels[r]}</option>`;
    }).join('');

    // 从 HR 数据获取员工列表用于下拉选择
    const employeeOptions = (APP_DATA.hr.employees || []).map(e =>
        `<option value="${e.empId}" data-name="${e.name}">${e.name}（${e.empId}）· ${e.department}</option>`
    ).join('');

    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">📋 下发任务</h3>
            <div class="form-group">
                <label>任务标题</label>
                <input class="form-input" id="tf_title" placeholder="例如：Q4 市场调研">
            </div>
            <div class="form-group">
                <label>任务描述</label>
                <textarea class="form-input form-textarea" id="tf_desc" rows="3" placeholder="详细描述任务要求..."></textarea>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>分配给角色</label>
                    <select class="form-input" id="tf_toRole">${roleOptions}</select>
                </div>
                <div class="form-group flex-1">
                    <label>选择员工</label>
                    <select class="form-input" id="tf_toEmp">${employeeOptions}</select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>优先级</label>
                    <select class="form-input" id="tf_priority">
                        <option value="high">紧急</option>
                        <option value="medium" selected>一般</option>
                        <option value="low">低优</option>
                    </select>
                </div>
                <div class="form-group flex-1">
                    <label>截止日期</label>
                    <input class="form-input" type="date" id="tf_deadline">
                </div>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="tf_save">下发任务</button>
            </div>
        </div>
    `;
    openEditModal(html);

    document.getElementById('tf_save').addEventListener('click', () => {
        const toEmpSel = document.getElementById('tf_toEmp');
        const toEmpId = toEmpSel.value;
        const toName = toEmpSel.options[toEmpSel.selectedIndex].dataset.name || '未指定';
        const task = {
            title: document.getElementById('tf_title').value.trim(),
            desc: document.getElementById('tf_desc').value.trim(),
            fromRole: user.role,
            fromName: user.label + '·' + user.empId,
            fromEmpId: user.empId,
            toRole: document.getElementById('tf_toRole').value,
            toName,
            toEmpId,
            priority: document.getElementById('tf_priority').value,
            deadline: document.getElementById('tf_deadline').value || '未设置',
            status: 'pending',
        };
        if (!task.title) { alert('请填写任务标题'); return; }
        addTask(task);
        renderManagementTasks();
        closeEditModal();
    });
}

// ==================== 员工提交事务表单 ====================
function showAffairSubmitForm() {
    const user = getCurrentUser();
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">📝 提交事务申请</h3>
            <div class="form-group">
                <label>事务类型</label>
                <select class="form-input" id="af_type">
                    <option value="leave">请假</option>
                    <option value="overtime">加班</option>
                    <option value="expense">报销</option>
                    <option value="resign">离职</option>
                    <option value="other">其他</option>
                </select>
            </div>
            <div class="form-group">
                <label>标题</label>
                <input class="form-input" id="af_title" placeholder="例如：年假申请">
            </div>
            <div class="form-group">
                <label>详细说明</label>
                <textarea class="form-input form-textarea" id="af_desc" rows="3" placeholder="请详细描述..."></textarea>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="af_save">提交申请</button>
            </div>
        </div>
    `;
    openEditModal(html);

    document.getElementById('af_save').addEventListener('click', () => {
        const typeMap = { leave: '请假', overtime: '加班', expense: '报销', resign: '离职', other: '其他' };
        const type = document.getElementById('af_type').value;
        const affair = {
            type,
            typeName: typeMap[type],
            fromName: user.label + '·' + user.empId,
            fromRole: user.role,
            title: document.getElementById('af_title').value.trim(),
            desc: document.getElementById('af_desc').value.trim(),
        };
        if (!affair.title) { alert('请填写标题'); return; }
        addAffair(affair);
        renderEmployeeAffairs();
        closeEditModal();
    });
}

// ==================== 员工端企业规划（从数据层渲染） ====================
function renderEmployeeVision() {
    const container = document.querySelector('#empVision .vision-timeline');
    if (!container) return;
    const items = APP_DATA.business.timeline;
    container.innerHTML = items.map(t => {
        let dotClass = '';
        let extraHTML = '';
        if (t.status === 'done') {
            dotClass = 'done';
            extraHTML = '<span class="badge badge-green">已完成</span>';
        } else if (t.status === 'active') {
            dotClass = 'active';
            extraHTML = `<div class="progress-bar"><div class="progress-fill" style="width:${t.progress || 0}%;"></div></div><span class="timeline-progress">进度 ${t.progress || 0}%</span>`;
        } else {
            extraHTML = '<span class="badge badge-blue">计划中</span>';
        }
        return `<div class="vision-item">
            <div class="vision-dot ${dotClass}"></div>
            <div class="vision-content">
                <span class="vision-quarter">${escTask(t.quarter)}</span>
                <h4>${escTask(t.title)}</h4>
                <p>${escTask(t.desc)}</p>
                ${extraHTML}
            </div>
        </div>`;
    }).join('');
}

// 事务表单（直接实现，含 fromEmpId）
showAffairSubmitForm = function() {
    const user = getCurrentUser();
    if (!user) return;
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">📝 提交事务申请</h3>
            <div class="form-group">
                <label>事务类型</label>
                <select class="form-input" id="af_type">
                    <option value="leave">请假</option>
                    <option value="overtime">加班</option>
                    <option value="expense">报销</option>
                    <option value="resign">离职</option>
                    <option value="other">其他</option>
                </select>
            </div>
            <div class="form-group">
                <label>标题</label>
                <input class="form-input" id="af_title" placeholder="例如：年假申请">
            </div>
            <div class="form-group">
                <label>详细说明</label>
                <textarea class="form-input form-textarea" id="af_desc" rows="3" placeholder="请详细描述..."></textarea>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="af_save">提交申请</button>
            </div>
        </div>
    `;
    openEditModal(html);

    document.getElementById('af_save').addEventListener('click', () => {
        const typeMap = { leave: '请假', overtime: '加班', expense: '报销', resign: '离职', other: '其他' };
        const type = document.getElementById('af_type').value;
        const emp = APP_DATA.hr.employees.find(e => e.empId === user.empId);
        const fromName = emp ? emp.name : (user.label + '·' + user.empId);
        const affair = {
            type,
            typeName: typeMap[type],
            fromName,
            fromRole: user.role,
            fromEmpId: user.empId,
            title: document.getElementById('af_title').value.trim(),
            desc: document.getElementById('af_desc').value.trim(),
        };
        if (!affair.title) { alert('请填写标题'); return; }
        addAffair(affair);
        renderEmployeeAffairs();
        closeEditModal();
    });
};

// 暴露到全局
window.initTaskStore = initTaskStore;
window.TASK_DATA = TASK_DATA;
window.addTask = addTask;
window.updateTaskStatus = updateTaskStatus;
window.deleteTask = deleteTask;
window.addAffair = addAffair;
window.updateAffairStatus = updateAffairStatus;
window.deleteAffair = deleteAffair;
window.TASK_PERMISSIONS = TASK_PERMISSIONS;
window.renderManagementTasks = renderManagementTasks;
window.renderManagementAffairs = renderManagementAffairs;
window.renderEmployeeTasks = renderEmployeeTasks;
window.renderEmployeeAffairs = renderEmployeeAffairs;
window.renderEmployeeVision = renderEmployeeVision;
window.showTaskAssignForm = showTaskAssignForm;
window.showAffairSubmitForm = showAffairSubmitForm;
