/**
 * NovaCore — 编辑弹窗系统
 * 添加 / 编辑 / 删除 数据
 */

// ==================== 编辑弹窗 DOM ====================
let editOverlay, editModal, editBody;

function ensureEditModal() {
    if (editOverlay) return;
    // 创建编辑弹窗（独立于详情弹窗）
    editOverlay = document.createElement('div');
    editOverlay.className = 'modal-overlay edit-overlay';
    editOverlay.id = 'editOverlay';
    editOverlay.innerHTML = `
        <div class="modal edit-modal" id="editModal">
            <button class="modal-close" id="editModalClose">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
            </button>
            <div class="modal-body" id="editBody"></div>
        </div>
    `;
    document.body.appendChild(editOverlay);
    editModal = document.getElementById('editModal');
    editBody = document.getElementById('editBody');

    // 关闭事件
    document.getElementById('editModalClose').addEventListener('click', closeEditModal);
    editOverlay.addEventListener('click', (e) => {
        if (e.target === editOverlay) closeEditModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeEditModal();
    });
}

function openEditModal(html) {
    ensureEditModal();
    editBody.innerHTML = html;
    editOverlay.classList.add('active');
    requestAnimationFrame(() => {
        editOverlay.style.opacity = '1';
        editModal.style.transform = 'translateY(0) scale(1)';
        editModal.style.opacity = '1';
    });
}

function closeEditModal() {
    if (!editOverlay) return;
    editOverlay.style.opacity = '0';
    editModal.style.transform = 'translateY(20px) scale(0.97)';
    editModal.style.opacity = '0';
    setTimeout(() => {
        editOverlay.classList.remove('active');
    }, 300);
}

// ==================== 删除确认弹窗 ====================
function showDeleteConfirm(section, sub, id, name, callback) {
    ensureEditModal();
    const html = `
        <div style="text-align:center;padding:16px 0;">
            <div style="font-size:3rem;margin-bottom:16px;">⚠️</div>
            <h3 style="font-size:1.2rem;font-weight:700;margin-bottom:8px;">确认删除</h3>
            <p style="color:var(--text-secondary);margin-bottom:8px;">确定要删除 <strong>"${name}"</strong> 吗？</p>
            <p style="font-size:0.8rem;color:var(--text-tertiary);margin-bottom:24px;">此操作可以撤销（刷新页面可恢复默认数据），或点击下方"重置全部数据"。</p>
            <div style="display:flex;gap:12px;justify-content:center;">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-danger" id="confirmDeleteBtn">确认删除</button>
            </div>
        </div>
    `;
    openEditModal(html);
    document.getElementById('confirmDeleteBtn').addEventListener('click', () => {
        deleteItem(section, sub, id);
        callback();
        closeEditModal();
    });
}

// ==================== 表单生成器 ====================

// 员工表单
function showEmployeeForm(item) {
    const isEdit = !!item;
    const data = item || { name: '', surname: '', avatarColor: '#4c6ef5', title: '', department: '研发部', status: '在职' };
    const title = isEdit ? '编辑员工' : '添加员工';
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${title}</h3>
            <div class="form-group">
                <label>姓名</label>
                <input class="form-input" id="ef_name" value="${escapeAttr(data.name)}" placeholder="例如：张三">
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>姓氏（头像用）</label>
                    <input class="form-input" id="ef_surname" value="${escapeAttr(data.surname)}" placeholder="张" maxlength="2">
                </div>
                <div class="form-group flex-1">
                    <label>头像颜色</label>
                    <input class="form-input form-color" type="color" id="ef_avatarColor" value="${data.avatarColor}">
                </div>
            </div>
            <div class="form-group">
                <label>职位</label>
                <input class="form-input" id="ef_title" value="${escapeAttr(data.title)}" placeholder="例如：技术总监">
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>部门</label>
                    <select class="form-input" id="ef_department">
                        ${['研发部','市场部','产品部','财务部','人力资源部','运营部','销售部','法务合规部'].map(d =>
                            `<option value="${d}" ${data.department === d ? 'selected' : ''}>${d}</option>`
                        ).join('')}
                    </select>
                </div>
                <div class="form-group flex-1">
                    <label>状态</label>
                    <select class="form-input" id="ef_status">
                        ${['在职','休假','离职'].map(s =>
                            `<option value="${s}" ${data.status === s ? 'selected' : ''}>${s}</option>`
                        ).join('')}
                    </select>
                </div>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);

    document.getElementById('ef_save').addEventListener('click', () => {
        const newData = {
            name: document.getElementById('ef_name').value.trim(),
            surname: document.getElementById('ef_surname').value.trim() || document.getElementById('ef_name').value.trim().charAt(0),
            avatarColor: document.getElementById('ef_avatarColor').value,
            title: document.getElementById('ef_title').value.trim(),
            department: document.getElementById('ef_department').value,
            status: document.getElementById('ef_status').value,
        };
        if (!newData.name || !newData.title) {
            alert('请填写姓名和职位');
            return;
        }
        if (isEdit) {
            updateItem('hr', 'employees', item.id, newData);
        } else {
            addItem('hr', 'employees', newData);
        }
        renderHREmployees();
        closeEditModal();
    });
}

// 部门表单
function showDepartmentForm(item) {
    const isEdit = !!item;
    const data = item || { name: '', count: 0, color: 'linear-gradient(90deg,#4c6ef5,#748ffc)' };
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑部门' : '添加部门'}</h3>
            <div class="form-group">
                <label>部门名称</label>
                <input class="form-input" id="ef_name" value="${escapeAttr(data.name)}" placeholder="例如：运营部">
            </div>
            <div class="form-group">
                <label>人数</label>
                <input class="form-input" type="number" id="ef_count" value="${data.count}" min="0" max="1000">
            </div>
            <div class="form-group">
                <label>渐变色（CSS gradient）</label>
                <input class="form-input" id="ef_color" value="${escapeAttr(data.color)}" placeholder="linear-gradient(90deg,#xxx,#yyy)">
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);
    document.getElementById('ef_save').addEventListener('click', () => {
        const newData = {
            name: document.getElementById('ef_name').value.trim(),
            count: parseInt(document.getElementById('ef_count').value) || 0,
            color: document.getElementById('ef_color').value.trim() || data.color,
        };
        if (!newData.name) { alert('请填写部门名称'); return; }
        if (isEdit) {
            updateItem('hr', 'departments', item.id, newData);
        } else {
            addItem('hr', 'departments', newData);
        }
        renderHRDepartments();
        renderHRStats();
        renderHeroStats();
        closeEditModal();
    });
}

// 时间线表单
function showTimelineForm(item) {
    const isEdit = !!item;
    const data = item || { quarter: '', title: '', desc: '', status: 'planned', progress: 0 };
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑时间线节点' : '添加时间线节点'}</h3>
            <div class="form-group">
                <label>季度标签</label>
                <input class="form-input" id="ef_quarter" value="${escapeAttr(data.quarter)}" placeholder="例如：2024 Q3">
            </div>
            <div class="form-group">
                <label>标题</label>
                <input class="form-input" id="ef_title" value="${escapeAttr(data.title)}" placeholder="例如：市场扩张计划">
            </div>
            <div class="form-group">
                <label>描述</label>
                <textarea class="form-input form-textarea" id="ef_desc" rows="2" placeholder="详细描述...">${escapeAttr(data.desc)}</textarea>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>状态</label>
                    <select class="form-input" id="ef_status">
                        <option value="done" ${data.status === 'done' ? 'selected' : ''}>已完成</option>
                        <option value="active" ${data.status === 'active' ? 'selected' : ''}>进行中</option>
                        <option value="planned" ${data.status === 'planned' ? 'selected' : ''}>计划中</option>
                    </select>
                </div>
                <div class="form-group flex-1">
                    <label>进度 %</label>
                    <input class="form-input" type="number" id="ef_progress" value="${data.progress || 0}" min="0" max="100">
                </div>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);
    document.getElementById('ef_save').addEventListener('click', () => {
        const status = document.getElementById('ef_status').value;
        const newData = {
            quarter: document.getElementById('ef_quarter').value.trim(),
            title: document.getElementById('ef_title').value.trim(),
            desc: document.getElementById('ef_desc').value.trim(),
            status,
            progress: status === 'active' ? (parseInt(document.getElementById('ef_progress').value) || 0) : null,
        };
        if (!newData.quarter || !newData.title) { alert('请填写季度标签和标题'); return; }
        if (isEdit) {
            updateItem('business', 'timeline', item.id, newData);
        } else {
            addItem('business', 'timeline', newData);
        }
        renderBizTimeline();
        closeEditModal();
    });
}

// 目标表单
function showGoalForm(item) {
    const isEdit = !!item;
    const data = item || { icon: '🎯', title: '', value: '', unit: '', desc: '' };
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑目标' : '添加目标'}</h3>
            <div class="form-row">
                <div class="form-group" style="flex:0 0 80px;">
                    <label>图标</label>
                    <input class="form-input" id="ef_icon" value="${escapeAttr(data.icon)}" placeholder="🎯" maxlength="4" style="font-size:1.5rem;text-align:center;">
                </div>
                <div class="form-group flex-1">
                    <label>标题</label>
                    <input class="form-input" id="ef_title" value="${escapeAttr(data.title)}" placeholder="例如：营收目标">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>数值</label>
                    <input class="form-input" id="ef_value" value="${escapeAttr(data.value)}" placeholder="例如：1.2">
                </div>
                <div class="form-group" style="flex:0 0 80px;">
                    <label>单位</label>
                    <input class="form-input" id="ef_unit" value="${escapeAttr(data.unit)}" placeholder="亿">
                </div>
            </div>
            <div class="form-group">
                <label>描述</label>
                <input class="form-input" id="ef_desc" value="${escapeAttr(data.desc)}" placeholder="例如：2024 年度 ARR 目标">
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);
    document.getElementById('ef_save').addEventListener('click', () => {
        const newData = {
            icon: document.getElementById('ef_icon').value.trim() || '🎯',
            title: document.getElementById('ef_title').value.trim(),
            value: document.getElementById('ef_value').value.trim(),
            unit: document.getElementById('ef_unit').value.trim(),
            desc: document.getElementById('ef_desc').value.trim(),
        };
        if (!newData.title || !newData.value) { alert('请填写标题和数值'); return; }
        if (isEdit) {
            updateItem('business', 'goals', item.id, newData);
        } else {
            addItem('business', 'goals', newData);
        }
        renderBizGoals();
        closeEditModal();
    });
}

// 财务概览表单
function showFinanceOverviewForm(item) {
    const isEdit = !!item;
    const data = item || { label: '', value: '', unit: '万', change: '', trend: 'up', highlight: false };
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑财务指标' : '添加财务指标'}</h3>
            <div class="form-group">
                <label>指标名称</label>
                <input class="form-input" id="ef_label" value="${escapeAttr(data.label)}" placeholder="例如：季度总营收">
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>数值</label>
                    <input class="form-input" id="ef_value" value="${escapeAttr(data.value)}" placeholder="8,520">
                </div>
                <div class="form-group" style="flex:0 0 80px;">
                    <label>单位</label>
                    <input class="form-input" id="ef_unit" value="${escapeAttr(data.unit)}" placeholder="万">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>变化描述</label>
                    <input class="form-input" id="ef_change" value="${escapeAttr(data.change)}" placeholder="+23.5% 同比增长">
                </div>
                <div class="form-group" style="flex:0 0 100px;">
                    <label>趋势</label>
                    <select class="form-input" id="ef_trend">
                        <option value="up" ${data.trend === 'up' ? 'selected' : ''}>上涨</option>
                        <option value="down" ${data.trend === 'down' ? 'selected' : ''}>下跌</option>
                    </select>
                </div>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);
    document.getElementById('ef_save').addEventListener('click', () => {
        const newData = {
            label: document.getElementById('ef_label').value.trim(),
            value: document.getElementById('ef_value').value.trim(),
            unit: document.getElementById('ef_unit').value.trim(),
            change: document.getElementById('ef_change').value.trim(),
            trend: document.getElementById('ef_trend').value,
            highlight: isEdit ? item.highlight : false,
        };
        if (!newData.label || !newData.value) { alert('请填写指标名称和数值'); return; }
        if (isEdit) {
            updateItem('finance', 'overview', item.id, newData);
        } else {
            addItem('finance', 'overview', newData);
        }
        renderFinanceOverview();
        closeEditModal();
    });
}

// 月度营收表单
function showMonthlyForm(year, idx, item) {
    const isEdit = item !== undefined;
    const data = item || { month: '', value: 0 };
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑' : '添加'}月度营收 (${year}年)</h3>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>月份</label>
                    <input class="form-input" id="ef_month" value="${escapeAttr(data.month)}" placeholder="例如：10月">
                </div>
                <div class="form-group flex-1">
                    <label>营收（万元）</label>
                    <input class="form-input" type="number" id="ef_value" value="${data.value}" min="0">
                </div>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);
    document.getElementById('ef_save').addEventListener('click', () => {
        const newData = {
            month: document.getElementById('ef_month').value.trim(),
            value: parseInt(document.getElementById('ef_value').value) || 0,
        };
        if (!newData.month) { alert('请填写月份'); return; }
        if (isEdit) {
            APP_DATA.finance.monthly[year][idx] = newData;
        } else {
            APP_DATA.finance.monthly[year].push(newData);
        }
        saveData();
        renderFinanceMonthly(year);
        closeEditModal();
    });
}

// 支出表单
function showExpenseForm(item) {
    const isEdit = !!item;
    const data = item || { name: '', desc: '', amount: '', pct: 0, color: '#4c6ef5' };
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑支出项目' : '添加支出项目'}</h3>
            <div class="form-group">
                <label>项目名称</label>
                <input class="form-input" id="ef_name" value="${escapeAttr(data.name)}" placeholder="例如：研发支出">
            </div>
            <div class="form-group">
                <label>描述</label>
                <input class="form-input" id="ef_desc" value="${escapeAttr(data.desc)}" placeholder="例如：技术人员薪酬、基础设施">
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>金额</label>
                    <input class="form-input" id="ef_amount" value="${escapeAttr(data.amount)}" placeholder="2,850万">
                </div>
                <div class="form-group" style="flex:0 0 90px;">
                    <label>占比 %</label>
                    <input class="form-input" type="number" id="ef_pct" value="${data.pct}" min="0" max="100">
                </div>
                <div class="form-group" style="flex:0 0 60px;">
                    <label>颜色</label>
                    <input class="form-input form-color" type="color" id="ef_color" value="${data.color}">
                </div>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);
    document.getElementById('ef_save').addEventListener('click', () => {
        const newData = {
            name: document.getElementById('ef_name').value.trim(),
            desc: document.getElementById('ef_desc').value.trim(),
            amount: document.getElementById('ef_amount').value.trim(),
            pct: parseInt(document.getElementById('ef_pct').value) || 0,
            color: document.getElementById('ef_color').value,
        };
        if (!newData.name) { alert('请填写项目名称'); return; }
        if (isEdit) {
            updateItem('finance', 'expenses', item.id, newData);
        } else {
            addItem('finance', 'expenses', newData);
        }
        getComputedStats();
        saveData();
        renderFinanceExpenses();
        closeEditModal();
    });
}

// HTML 属性转义
function escapeAttr(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ==================== KPI 表单 ====================
function showKPIForm(item) {
    const isEdit = !!item;
    const data = item || { ownerEmpId: '', ownerName: '', ownerDept: '研发部', title: '', target: 100, current: 0, unit: '%', weight: 20, period: '2024 Q4' };
    const employees = (APP_DATA.hr.employees || []);
    const empOptions = employees.map(e =>
        `<option value="${e.empId}" data-name="${e.name}" data-dept="${e.department}" ${data.ownerEmpId === e.empId ? 'selected' : ''}>${e.name}（${e.empId}）· ${e.department}</option>`
    ).join('');

    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑 KPI' : '添加 KPI'}</h3>
            <div class="form-group">
                <label>KPI 标题</label>
                <input class="form-input" id="ef_title" value="${escapeAttr(data.title)}" placeholder="例如：系统稳定性">
            </div>
            <div class="form-group">
                <label>负责人</label>
                <select class="form-input" id="ef_owner">${empOptions}</select>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>目标值</label>
                    <input class="form-input" type="number" id="ef_target" value="${data.target}" step="0.01">
                </div>
                <div class="form-group flex-1">
                    <label>当前值</label>
                    <input class="form-input" type="number" id="ef_current" value="${data.current}" step="0.01">
                </div>
                <div class="form-group" style="flex:0 0 70px;">
                    <label>单位</label>
                    <input class="form-input" id="ef_unit" value="${escapeAttr(data.unit)}" placeholder="%">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>权重 %</label>
                    <input class="form-input" type="number" id="ef_weight" value="${data.weight}" min="1" max="100">
                </div>
                <div class="form-group flex-1">
                    <label>考核周期</label>
                    <input class="form-input" id="ef_period" value="${escapeAttr(data.period)}" placeholder="2024 Q4">
                </div>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);
    document.getElementById('ef_save').addEventListener('click', () => {
        const ownerSel = document.getElementById('ef_owner');
        const ownerEmpId = ownerSel.value;
        const ownerName = ownerSel.options[ownerSel.selectedIndex].dataset.name || '';
        const ownerDept = ownerSel.options[ownerSel.selectedIndex].dataset.dept || '';
        const newData = {
            ownerEmpId,
            ownerName,
            ownerDept,
            title: document.getElementById('ef_title').value.trim(),
            target: parseFloat(document.getElementById('ef_target').value) || 0,
            current: parseFloat(document.getElementById('ef_current').value) || 0,
            unit: document.getElementById('ef_unit').value.trim(),
            weight: parseInt(document.getElementById('ef_weight').value) || 1,
            period: document.getElementById('ef_period').value.trim(),
            status: 'on-track',
            updatedAt: new Date().toLocaleDateString('zh-CN'),
        };
        if (!newData.title) { alert('请填写 KPI 标题'); return; }
        if (isEdit) {
            updateItem('performance', 'kpis', item.id, newData);
        } else {
            addItem('performance', 'kpis', newData);
        }
        renderKPIs();
        closeEditModal();
    });
}

// ==================== 奖惩记录表单 ====================
function showRewardForm(item) {
    const isEdit = !!item;
    const data = item || { empId: '', empName: '', dept: '', type: 'merit', title: '', desc: '', points: 1 };
    const user = getCurrentUser();
    const employees = (APP_DATA.hr.employees || []);
    const empOptions = employees.map(e =>
        `<option value="${e.empId}" data-name="${e.name}" data-dept="${e.department}" ${data.empId === e.empId ? 'selected' : ''}>${e.name}（${e.empId}）· ${e.department}</option>`
    ).join('');

    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑奖惩记录' : '添加奖惩记录'}</h3>
            <div class="form-group">
                <label>奖惩类型</label>
                <div class="reward-type-selector" id="rewardTypeSelector">
                    <div class="reward-type-option ${data.type === 'merit' ? 'selected' : ''}" data-type="merit">
                        <span class="reward-type-option-icon">⭐</span>
                        <span>记大功</span>
                    </div>
                    <div class="reward-type-option ${data.type === 'demerit' ? 'selected' : ''}" data-type="demerit">
                        <span class="reward-type-option-icon">⚠️</span>
                        <span>记大过</span>
                    </div>
                </div>
                <input type="hidden" id="ef_type" value="${data.type}">
            </div>
            <div class="form-group">
                <label>员工</label>
                <select class="form-input" id="ef_emp">${empOptions}</select>
            </div>
            <div class="form-group">
                <label>标题</label>
                <input class="form-input" id="ef_title" value="${escapeAttr(data.title)}" placeholder="例如：技术架构突破奖">
            </div>
            <div class="form-group">
                <label>详细说明</label>
                <textarea class="form-input form-textarea" id="ef_desc" rows="3" placeholder="奖惩原因和具体事迹...">${escapeAttr(data.desc)}</textarea>
            </div>
            <div class="form-group">
                <label>分值（正数=功，负数=过）</label>
                <input class="form-input" type="number" id="ef_points" value="${data.points}" step="1">
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '确认添加'}</button>
            </div>
        </div>
    `;
    openEditModal(html);

    // 奖惩类型选择
    const typeSelector = document.getElementById('rewardTypeSelector');
    const typeInput = document.getElementById('ef_type');
    const pointsInput = document.getElementById('ef_points');
    typeSelector.addEventListener('click', (e) => {
        const opt = e.target.closest('.reward-type-option');
        if (!opt) return;
        typeSelector.querySelectorAll('.reward-type-option').forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        typeInput.value = opt.dataset.type;
        // 自动调整分值正负
        const curVal = parseInt(pointsInput.value) || 0;
        pointsInput.value = opt.dataset.type === 'merit' ? Math.abs(curVal) : -Math.abs(curVal);
    });

    document.getElementById('ef_save').addEventListener('click', () => {
        const empSel = document.getElementById('ef_emp');
        const empId = empSel.value;
        const empName = empSel.options[empSel.selectedIndex].dataset.name || '';
        const dept = empSel.options[empSel.selectedIndex].dataset.dept || '';
        const type = typeInput.value;
        let points = parseInt(pointsInput.value) || 0;
        // 确保分值正负与类型匹配
        if (type === 'merit') points = Math.abs(points);
        else points = -Math.abs(points);

        const newData = {
            empId, empName, dept, type,
            title: document.getElementById('ef_title').value.trim(),
            desc: document.getElementById('ef_desc').value.trim(),
            points,
            awardedBy: user ? user.label + '·' + user.empId : '系统',
            awardedAt: isEdit ? data.awardedAt : new Date().toLocaleDateString('zh-CN'),
        };
        if (!newData.title) { alert('请填写标题'); return; }
        if (isEdit) {
            updateItem('performance', 'rewards', item.id, newData);
        } else {
            addItem('performance', 'rewards', newData);
        }
        renderRewards();
        closeEditModal();
    });
}

// ==================== 公告表单 ====================
function showAnnouncementForm(item) {
    const isEdit = !!item;
    const data = item || { title: '', content: '', category: '通知', targetType: 'all', target: '', pinned: false };
    const user = getCurrentUser();
    const html = `
        <div class="edit-form">
            <h3 class="edit-form-title">${isEdit ? '编辑公告' : '发布公告'}</h3>
            <div class="form-group">
                <label>公告标题</label>
                <input class="form-input" id="ef_title" value="${escapeAttr(data.title)}" placeholder="例如：Q4 全员大会通知">
            </div>
            <div class="form-group">
                <div class="form-label-row"><label>公告内容</label><button type="button" class="btn-ai-assist" data-ai-assist="announcement" data-target="ef_content">✨ AI 起草</button></div>
                <textarea class="form-input form-textarea" id="ef_content" rows="4" placeholder="详细内容...">${escapeAttr(data.content)}</textarea>
            </div>
            <div class="form-row">
                <div class="form-group flex-1">
                    <label>分类</label>
                    <select class="form-input" id="ef_category">
                        ${['会议','制度','活动','通知','其他'].map(c => `<option value="${c}" ${data.category === c ? 'selected' : ''}>${c}</option>`).join('')}
                    </select>
                </div>
                <div class="form-group flex-1">
                    <label>推送范围</label>
                    <select class="form-input" id="ef_targetType">
                        <option value="all" ${data.targetType === 'all' ? 'selected' : ''}>全员</option>
                        <option value="department" ${data.targetType === 'department' ? 'selected' : ''}>指定部门</option>
                        <option value="role" ${data.targetType === 'role' ? 'selected' : ''}>指定职位</option>
                    </select>
                </div>
            </div>
            <div class="form-group" id="targetValueGroup" style="display:none;">
                <label>目标</label>
                <input class="form-input" id="ef_target" value="${escapeAttr(data.target)}" placeholder="部门名或职位名">
            </div>
            <div class="form-group">
                <label><input type="checkbox" id="ef_pinned" ${data.pinned ? 'checked' : ''}> 置顶公告</label>
            </div>
            <div class="form-actions">
                <button class="btn btn-ghost" onclick="closeEditModal()">取消</button>
                <button class="btn btn-primary" id="ef_save">${isEdit ? '保存修改' : '发布'}</button>
            </div>
        </div>
    `;
    openEditModal(html);

    // 推送范围切换
    const targetTypeSel = document.getElementById('ef_targetType');
    const targetGroup = document.getElementById('targetValueGroup');
    targetTypeSel.addEventListener('change', () => {
        targetGroup.style.display = targetTypeSel.value === 'all' ? 'none' : '';
        const targetInput = document.getElementById('ef_target');
        if (targetTypeSel.value === 'department') {
            targetInput.placeholder = '例如：研发部';
        } else if (targetTypeSel.value === 'role') {
            targetInput.placeholder = '例如：manager';
        }
    });
    targetTypeSel.dispatchEvent(new Event('change'));

    document.getElementById('ef_save').addEventListener('click', () => {
        const newData = {
            title: document.getElementById('ef_title').value.trim(),
            content: document.getElementById('ef_content').value.trim(),
            category: document.getElementById('ef_category').value,
            targetType: document.getElementById('ef_targetType').value,
            target: document.getElementById('ef_target').value.trim(),
            pinned: document.getElementById('ef_pinned').checked,
            authorName: user ? user.label + '·' + user.empId : '系统',
            createdAt: isEdit ? data.createdAt : new Date().toLocaleDateString('zh-CN'),
            readBy: isEdit ? data.readBy : [],
        };
        if (!newData.title || !newData.content) { alert('请填写标题和内容'); return; }
        if (isEdit) {
            updateItem('announcements', null, item.id, newData);
        } else {
            addItem('announcements', null, newData);
        }
        renderAnnouncements();
        closeEditModal();
    });
}

// ==================== 路由扩展 ====================
function openEditForm(section, sub, id, year, idx) {
    let item = null;
    if (section === 'announcements' && id) {
        item = APP_DATA.announcements.find(i => i.id === id);
    } else if (sub && year) {
        // 月度营收：section=finance, sub=monthly, year=2024, idx=N
        item = APP_DATA[section][sub][year]?.[idx];
    } else if (sub && id) {
        const list = APP_DATA[section][sub];
        item = list?.find(i => i.id === id);
    }

    // 根据 section + sub 路由到对应表单
    if (section === 'hr' && sub === 'employees') {
        showEmployeeForm(item);
    } else if (section === 'hr' && sub === 'departments') {
        showDepartmentForm(item);
    } else if (section === 'business' && sub === 'timeline') {
        showTimelineForm(item);
    } else if (section === 'business' && sub === 'goals') {
        showGoalForm(item);
    } else if (section === 'finance' && sub === 'overview') {
        showFinanceOverviewForm(item);
    } else if (section === 'finance' && sub === 'monthly') {
        showMonthlyForm(year, idx, item);
    } else if (section === 'finance' && sub === 'expenses') {
        showExpenseForm(item);
    } else if (section === 'performance' && sub === 'kpis') {
        showKPIForm(item);
    } else if (section === 'performance' && sub === 'rewards') {
        showRewardForm(item);
    } else if (section === 'announcements') {
        showAnnouncementForm(item);
    }
}

function openAddForm(section, sub) {
    // 特殊处理月度营收（需要 year 参数）
    if (section === 'finance' && sub === 'monthly') {
        showMonthlyForm('2024', null, null);
        return;
    }
    openEditForm(section, sub, null, null, null);
}

function openDeleteConfirm(section, sub, id, callback) {
    let name = '该项数据';
    let item = null;
    if (section === 'announcements') {
        item = APP_DATA.announcements.find(i => i.id === id);
    } else if (sub) {
        const list = APP_DATA[section][sub];
        item = list?.find(i => i.id === id);
    }
    if (item) {
        name = item.name || item.title || item.label || item.quarter || item.month || '该项数据';
    }
    showDeleteConfirm(section, sub, id, name, callback);
}

// 暴露到全局
window.ensureEditModal = ensureEditModal;
window.openEditModal = openEditModal;
window.closeEditModal = closeEditModal;
window.openEditForm = openEditForm;
window.openAddForm = openAddForm;
window.openDeleteConfirm = openDeleteConfirm;
window.escapeAttr = escapeAttr;
window.showKPIForm = showKPIForm;
window.showRewardForm = showRewardForm;
window.showAnnouncementForm = showAnnouncementForm;
