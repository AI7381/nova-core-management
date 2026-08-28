/**
 * NovaCore — 数据层
 * 数据模型 / localStorage 持久化 / CRUD / 自动计算 / 渲染
 */

// ==================== 默认数据 ====================
const DEFAULT_DATA = {
    hr: {
        employees: [
            { id: 'e1', empId: 'EMP001', name: '陈思远', surname: '陈', avatarColor: '#4c6ef5', title: '技术总监', department: '研发部', status: '在职' },
            { id: 'e2', empId: 'EMP002', name: '林雨桐', surname: '林', avatarColor: '#ae3ec9', title: '产品负责人', department: '产品部', status: '在职' },
            { id: 'e3', empId: 'EMP003', name: '王晓峰', surname: '王', avatarColor: '#e64980', title: '市场总监', department: '市场部', status: '在职' },
            { id: 'e4', empId: 'EMP004', name: '赵敏', surname: '赵', avatarColor: '#f08c00', title: '财务主管', department: '财务部', status: '休假' },
            { id: 'e5', empId: 'EMP005', name: '李浩然', surname: '李', avatarColor: '#12b886', title: 'HR 经理', department: '人力资源部', status: '在职' },
        ],
        departments: [
            { id: 'd1', name: '研发部', count: 85, color: 'linear-gradient(90deg,#4c6ef5,#748ffc)' },
            { id: 'd2', name: '市场部', count: 55, color: 'linear-gradient(90deg,#e64980,#f783ac)' },
            { id: 'd3', name: '产品部', count: 40, color: 'linear-gradient(90deg,#ae3ec9,#da77f2)' },
            { id: 'd4', name: '财务部', count: 25, color: 'linear-gradient(90deg,#12b886,#38d9a9)' },
            { id: 'd5', name: '人力资源部', count: 20, color: 'linear-gradient(90deg,#f08c00,#ffc078)' },
        ],
        stats: { attendance: 96.5, attendanceChange: '+2.1% 同比', attendanceUp: true, turnover: 4.2, turnoverChange: '-0.8% 同比', turnoverUp: false }
    },
    business: {
        timeline: [
            { id: 't1', quarter: '2024 Q1', title: '核心产品 MVP 上线', desc: '完成 NovaCore 1.0 版本开发与内测，获得首批 50 家企业用户反馈。', status: 'done', progress: null },
            { id: 't2', quarter: '2024 Q2', title: 'A 轮融资完成', desc: '成功获得 5,000 万元 A 轮融资，由红杉资本领投，公司估值达 3 亿。', status: 'done', progress: null },
            { id: 't3', quarter: '2024 Q3 — 进行中', title: '市场扩张计划', desc: '进入华东与华南市场，目标新增 200 家企业客户，团队扩充至 300 人。', status: 'active', progress: 65 },
            { id: 't4', quarter: '2024 Q4', title: '国际化战略启动', desc: '推出英文版产品，进入东南亚市场，建立新加坡区域总部。', status: 'planned', progress: null },
            { id: 't5', quarter: '2025 Q1', title: 'AI 能力全面升级', desc: '基于大语言模型推出智能决策辅助系统，实现企业管理的全自动化分析。', status: 'planned', progress: null },
        ],
        goals: [
            { id: 'g1', icon: '🎯', title: '营收目标', value: '1.2', unit: '亿', desc: '2024 年度 ARR 目标' },
            { id: 'g2', icon: '👥', title: '客户增长', value: '500', unit: '+', desc: '年度新增企业客户' },
            { id: 'g3', icon: '🌍', title: '区域覆盖', value: '3', unit: '国', desc: '中国、新加坡、日本' },
            { id: 'g4', icon: '🏆', title: '市场份额', value: '15', unit: '%', desc: '国内 SME 管理软件' },
        ]
    },
    finance: {
        overview: [
            { id: 'fo1', label: '季度总营收', value: '8,520', unit: '万', change: '+23.5% 同比增长', trend: 'up', highlight: true },
            { id: 'fo2', label: '净利润', value: '2,340', unit: '万', change: '+18.2% 同比增长', trend: 'up', highlight: false },
            { id: 'fo3', label: '毛利率', value: '68.5', unit: '%', change: '+3.2% 环比', trend: 'up', highlight: false },
            { id: 'fo4', label: '现金流', value: '5,120', unit: '万', change: '健康', trend: 'up', highlight: false },
        ],
        monthly: {
            '2024': [
                { month: '1月', value: 680 }, { month: '2月', value: 720 }, { month: '3月', value: 890 },
                { month: '4月', value: 810 }, { month: '5月', value: 950 }, { month: '6月', value: 1020 },
                { month: '7月', value: 980 }, { month: '8月', value: 1080 }, { month: '9月', value: 1150 },
            ],
            '2023': [
                { month: '1月', value: 520 }, { month: '2月', value: 560 }, { month: '3月', value: 710 },
                { month: '4月', value: 640 }, { month: '5月', value: 780 }, { month: '6月', value: 830 },
                { month: '7月', value: 800 }, { month: '8月', value: 860 }, { month: '9月', value: 920 },
            ],
        },
        expenses: [
            { id: 'ex1', name: '研发支出', desc: '技术人员薪酬、基础设施', amount: '2,850万', pct: 35, color: '#4c6ef5' },
            { id: 'ex2', name: '市场推广', desc: '广告投放、品牌建设', amount: '2,100万', pct: 26, color: '#e64980' },
            { id: 'ex3', name: '运营管理', desc: '办公场地、行政支出', amount: '1,620万', pct: 20, color: '#ae3ec9' },
            { id: 'ex4', name: '销售佣金', desc: '渠道分成、销售奖金', amount: '980万', pct: 12, color: '#f08c00' },
            { id: 'ex5', name: '其他', desc: '法务、咨询等', amount: '560万', pct: 7, color: '#12b886' },
        ]
    },
    // ==================== 绩效考核 KPI ====================
    performance: {
        kpis: [
            { id: 'k1', ownerEmpId: 'EMP001', ownerName: '陈思远', ownerDept: '研发部', title: '系统稳定性', target: 99.9, current: 99.95, unit: '%', weight: 30, period: '2024 Q3', status: 'on-track', updatedAt: '2024-09-20' },
            { id: 'k2', ownerEmpId: 'EMP001', ownerName: '陈思远', ownerDept: '研发部', title: '版本按时交付率', target: 90, current: 85, unit: '%', weight: 20, period: '2024 Q3', status: 'at-risk', updatedAt: '2024-09-20' },
            { id: 'k3', ownerEmpId: 'EMP002', ownerName: '林雨桐', ownerDept: '产品部', title: '用户满意度', target: 90, current: 92, unit: '%', weight: 40, period: '2024 Q3', status: 'on-track', updatedAt: '2024-09-18' },
            { id: 'k4', ownerEmpId: 'EMP003', ownerName: '王晓峰', ownerDept: '市场部', title: '新增客户数', target: 200, current: 130, unit: '家', weight: 50, period: '2024 Q3', status: 'at-risk', updatedAt: '2024-09-22' },
            { id: 'k5', ownerEmpId: 'EMP004', ownerName: '赵敏', ownerDept: '财务部', title: '预算执行率', target: 95, current: 97, unit: '%', weight: 35, period: '2024 Q3', status: 'on-track', updatedAt: '2024-09-19' },
            { id: 'k6', ownerEmpId: 'EMP005', ownerName: '李浩然', ownerDept: '人力资源部', title: '招聘完成率', target: 100, current: 78, unit: '%', weight: 25, period: '2024 Q3', status: 'behind', updatedAt: '2024-09-21' },
        ],
        // 奖惩记录：merit=记大功, demerit=记大过
        rewards: [
            { id: 'rw1', empId: 'EMP001', empName: '陈思远', dept: '研发部', type: 'merit', title: '技术架构突破奖', desc: '主导微服务架构升级，系统性能提升 3 倍，提前 2 个月交付。', points: 3, awardedBy: '总裁', awardedAt: '2024-09-15' },
            { id: 'rw2', empId: 'EMP003', empName: '王晓峰', dept: '市场部', type: 'merit', title: '市场开拓先锋', desc: '成功开拓华东市场，单季度贡献新增营收 2,500 万。', points: 2, awardedBy: '总裁', awardedAt: '2024-09-10' },
            { id: 'rw3', empId: 'EMP005', empName: '李浩然', dept: '人力资源部', type: 'demerit', title: '招聘进度滞后', desc: 'Q3 招聘完成率仅 78%，未达目标，影响研发团队扩编计划。', points: -1, awardedBy: '经理', awardedAt: '2024-09-22' },
        ]
    },
    // ==================== 公告通知 ====================
    announcements: [
        { id: 'a1', title: 'Q3 全员大会通知', content: '定于 9 月 28 日下午 14:00 在多功能厅召开 Q3 全员大会，请准时参加。议题：Q3 工作总结与 Q4 规划。', category: '会议', targetType: 'all', target: '', authorName: '总裁', createdAt: '2024-09-25', pinned: true, readBy: [] },
        { id: 'a2', title: '新版考勤制度上线', content: '自 10 月 1 日起，公司实行弹性工作制，核心工作时间 10:00-16:00，上下班时间可在 8:00-10:00 / 16:00-19:00 间灵活选择。', category: '制度', targetType: 'all', target: '', authorName: '经理', createdAt: '2024-09-23', pinned: false, readBy: [] },
        { id: 'a3', title: '研发部 Q4 技术分享会', content: '每周五下午 15:00 研发部技术分享会，主题涵盖微服务架构、AI 工程化等。欢迎其他部门同事旁听。', category: '活动', targetType: 'department', target: '研发部', authorName: '陈思远', createdAt: '2024-09-20', pinned: false, readBy: [] },
    ],
};

// ==================== 全局数据 ====================
let APP_DATA = null;
const STORAGE_KEY = 'novacore_data';

// ==================== 工具函数 ====================
function uid() { return 'id_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8); }

// ==================== 工具函数 ====================
function uid() { return 'id_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8); }

function esc(str) {
    if (str === null || str === undefined) return '';
    const div = document.createElement('div');
    div.textContent = String(str);
    return div.innerHTML;
}

// ==================== 初始化 ====================
function initDataStore() {
    const dataVersion = localStorage.getItem('novacore_data_version') || '0';

    // 版本升级：v6.0 移除会议模块
    if (dataVersion !== '6.0') {
        APP_DATA = JSON.parse(JSON.stringify(DEFAULT_DATA));
        localStorage.setItem('novacore_data_version', '6.0');
        saveData();
        return;
    }

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            APP_DATA = JSON.parse(saved);
        } catch (e) {
            APP_DATA = JSON.parse(JSON.stringify(DEFAULT_DATA));
        }
    } else {
        APP_DATA = JSON.parse(JSON.stringify(DEFAULT_DATA));
    }
}

function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(APP_DATA));
}

function resetData() {
    APP_DATA = JSON.parse(JSON.stringify(DEFAULT_DATA));
    saveData();
    renderAll();
}

// ==================== 自动计算统计 ====================
function getComputedStats() {
    const depts = APP_DATA.hr.departments;
    const totalEmployees = depts.reduce((sum, d) => sum + d.count, 0);
    const totalDepts = depts.length;

    // 支出占比自动重算
    const expenses = APP_DATA.finance.expenses;
    const totalPct = expenses.reduce((sum, e) => sum + e.pct, 0);
    if (totalPct > 0 && totalPct !== 100) {
        expenses.forEach(e => { e.pct = Math.round((e.pct / totalPct) * 100); });
        const diff = 100 - expenses.reduce((sum, e) => sum + e.pct, 0);
        expenses[expenses.length - 1].pct += diff;
    }

    return {
        totalEmployees,
        totalDepts,
        newThisMonth: 12, // 固定展示
    };
}

// ==================== CRUD 操作 ====================
function addItem(section, sub, item) {
    if (!item.id) item.id = uid();
    if (sub) {
        APP_DATA[section][sub].push(item);
    } else {
        APP_DATA[section].push(item);
    }
    saveData();
}

function updateItem(section, sub, id, updates) {
    const list = sub ? APP_DATA[section][sub] : APP_DATA[section];
    const idx = list.findIndex(item => item.id === id);
    if (idx !== -1) {
        list[idx] = { ...list[idx], ...updates };
        saveData();
    }
}

function deleteItem(section, sub, id) {
    const list = sub ? APP_DATA[section][sub] : APP_DATA[section];
    const idx = list.findIndex(item => item.id === id);
    if (idx !== -1) {
        list.splice(idx, 1);
        saveData();
    }
}

// ==================== 渲染引擎 ====================

// -- Hero 统计 --
function renderHeroStats() {
    const stats = getComputedStats();
    document.querySelector('.hero-stat:nth-child(2) .hero-stat-num').textContent = stats.totalEmployees.toLocaleString() + '+';
}

// -- 人事统计卡片（动态计算） --
function renderHRStats() {
    const stats = getComputedStats();
    const cards = document.querySelectorAll('#hr .stat-card');
    if (cards[0]) cards[0].querySelector('.stat-value').textContent = stats.totalEmployees;
    if (cards[1]) cards[1].querySelector('.stat-value').textContent = stats.totalDepts;

    // 出勤率 = 在职且非休假的人数 / 总人数
    const employees = APP_DATA.hr.employees;
    const activeCount = employees.filter(e => e.status === '在职').length;
    const attendance = employees.length > 0 ? ((activeCount / employees.length) * 100).toFixed(1) : 0;
    if (cards[2]) {
        cards[2].querySelector('.stat-value').textContent = attendance + '%';
        const changeEl = cards[2].querySelector('.stat-change');
        if (changeEl) {
            changeEl.textContent = activeCount + ' 人在岗 / ' + employees.length + ' 人';
            changeEl.className = 'stat-change ' + (attendance >= 90 ? 'up' : 'down');
        }
    }

    // 离职率 = 离职人数 / 总人数
    const resignedCount = employees.filter(e => e.status === '离职').length;
    const turnover = employees.length > 0 ? ((resignedCount / employees.length) * 100).toFixed(1) : 0;
    if (cards[3]) {
        cards[3].querySelector('.stat-value').textContent = turnover + '%';
        const changeEl = cards[3].querySelector('.stat-change');
        if (changeEl) {
            changeEl.textContent = resignedCount + ' 人离职';
            changeEl.className = 'stat-change ' + (turnover <= 5 ? 'up' : 'down');
        }
    }
}

// -- 员工表格 --
function renderHREmployees() {
    const tbody = document.querySelector('#hr .table tbody');
    if (!tbody) return;
    const employees = APP_DATA.hr.employees;
    tbody.innerHTML = employees.map((e, i) => `
        <tr class="clickable editable-row" data-modal="hr-emp-${i+1}" data-section="hr" data-sub="employees" data-id="${e.id}">
            <td><div class="employee"><div class="avatar" style="background:${esc(e.avatarColor)};">${esc(e.surname)}</div><div><strong>${esc(e.name)}</strong></div></div></td>
            <td>${esc(e.title)}</td>
            <td>${esc(e.department)}</td>
            <td><span class="badge ${e.status === '在职' ? 'badge-green' : e.status === '休假' ? 'badge-yellow' : 'badge-red'}">${esc(e.status)}</span></td>
        </tr>
    `).join('');
}

// -- 部门分布 --
function renderHRDepartments() {
    const container = document.getElementById('deptChart');
    if (!container) return;
    const depts = APP_DATA.hr.departments;
    const maxCount = Math.max(...depts.map(d => d.count), 1);
    container.innerHTML = depts.map(d => {
        const width = Math.round((d.count / maxCount) * 100);
        return `<div class="dept-bar clickable editable-row" data-section="hr" data-sub="departments" data-id="${d.id}">
            <div class="dept-bar-label">${d.name}</div>
            <div class="dept-bar-track"><div class="dept-bar-fill" style="width:${width}%;background:${d.color};"></div></div>
            <span class="dept-bar-num">${d.count}人</span>
        </div>`;
    }).join('');
}

// -- 商业计划时间线 --
function renderBizTimeline() {
    const container = document.getElementById('timeline');
    if (!container) return;
    const items = APP_DATA.business.timeline;
    container.innerHTML = items.map(t => {
        let statusClass = '';
        let extraHTML = '';
        if (t.status === 'done') {
            statusClass = 'done';
            extraHTML = '<span class="badge badge-green">已完成</span>';
        } else if (t.status === 'active') {
            statusClass = 'active';
            extraHTML = `<div class="progress-bar"><div class="progress-fill" style="width:${t.progress || 0}%;"></div></div><span class="timeline-progress">进度 ${t.progress || 0}%</span>`;
        } else {
            extraHTML = '<span class="badge badge-blue">计划中</span>';
        }
        return `<div class="timeline-item ${statusClass} clickable editable-row" data-section="business" data-sub="timeline" data-id="${t.id}">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <span class="timeline-quarter">${esc(t.quarter)}</span>
                <h4>${esc(t.title)}</h4>
                <p>${esc(t.desc)}</p>
                ${extraHTML}
            </div>
        </div>`;
    }).join('');
}

// -- 目标卡片 --
function renderBizGoals() {
    const container = document.querySelector('.goals-row');
    if (!container) return;
    const goals = APP_DATA.business.goals;
    container.innerHTML = goals.map(g => `
        <div class="goal-card clickable editable-row" data-section="business" data-sub="goals" data-id="${g.id}">
            <div class="goal-icon">${esc(g.icon)}</div>
            <h3>${esc(g.title)}</h3>
            <div class="goal-number">${esc(g.value)}<span>${esc(g.unit)}</span></div>
            <p>${esc(g.desc)}</p>
        </div>
    `).join('');
}

// -- 财务概览 --
function renderFinanceOverview() {
    const container = document.querySelector('.finance-overview');
    if (!container) return;
    const items = APP_DATA.finance.overview;
    container.innerHTML = items.map(f => `
        <div class="finance-card ${f.highlight ? 'highlight' : ''} clickable editable-row" data-section="finance" data-sub="overview" data-id="${f.id}">
            <span class="finance-label">${esc(f.label)}</span>
            <span class="finance-value">¥${esc(f.value)}<span class="finance-unit">${esc(f.unit)}</span></span>
            <span class="finance-change ${f.trend}">${esc(f.change)}</span>
        </div>
    `).join('');
}

// -- 月度营收 --
function renderFinanceMonthly(year) {
    const chartId = year === '2024' ? 'barChart2024' : 'barChart2023';
    const container = document.getElementById(chartId);
    if (!container) return;
    const data = APP_DATA.finance.monthly[year];
    if (!data) return;
    const maxVal = Math.max(...data.map(d => d.value), 1);
    container.innerHTML = data.map((d, i) => {
        const height = Math.round((d.value / maxVal) * 100);
        const isLast = i === data.length - 1;
        return `<div class="bar-col ${isLast ? 'highlight-bar' : ''} clickable editable-row" data-section="finance" data-sub="monthly" data-year="${year}" data-idx="${i}">
            <div class="bar" style="height:${height}%;"><span>${d.value.toLocaleString()}</span></div>
            <label>${d.month}</label>
        </div>`;
    }).join('');
}

function renderAllFinanceMonthly() {
    renderFinanceMonthly('2024');
    renderFinanceMonthly('2023');
}

// -- 支出构成 --
function renderFinanceExpenses() {
    const container = document.querySelector('.expense-list');
    if (!container) return;
    const items = APP_DATA.finance.expenses;
    container.innerHTML = items.map(e => `
        <div class="expense-item clickable editable-row" data-section="finance" data-sub="expenses" data-id="${e.id}">
            <div class="expense-dot" style="background:${esc(e.color)};"></div>
            <div class="expense-info"><strong>${esc(e.name)}</strong><span>${esc(e.desc)}</span></div>
            <span class="expense-amount">¥${esc(e.amount)}</span>
            <span class="expense-pct">${esc(e.pct)}%</span>
        </div>
    `).join('');
}

// ==================== KPI 渲染 ====================
function getKPIStatus(kpi) {
    const rate = kpi.target > 0 ? (kpi.current / kpi.target) * 100 : 0;
    if (rate >= 80) return 'on-track';
    if (rate >= 60) return 'at-risk';
    return 'behind';
}

function getKPIRate(kpi) {
    return kpi.target > 0 ? Math.min((kpi.current / kpi.target) * 100, 100) : 0;
}

// SVG 环形完成率
function renderKPIRing(rate, size = 72) {
    const r = (size - 8) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (rate / 100) * c;
    const color = rate >= 80 ? '#30d158' : rate >= 60 ? '#f9a825' : '#ef4444';
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="kpi-ring">
        <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(0,0,0,0.06)" stroke-width="5"/>
        <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="5"
            stroke-dasharray="${c}" stroke-dashoffset="${offset}" stroke-linecap="round"
            transform="rotate(-90 ${size/2} ${size/2})" class="kpi-ring-progress"/>
        <text x="${size/2}" y="${size/2+4}" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${Math.round(rate)}%</text>
    </svg>`;
}

const KPI_STATUS_MAP = {
    'on-track': { label: '达标', class: 'badge-green' },
    'at-risk':  { label: '风险', class: 'badge-yellow' },
    'behind':   { label: '落后', class: 'badge-red' },
};

// 管理端 KPI 列表
function renderKPIs() {
    const container = document.getElementById('kpiListContainer');
    if (!container) return;
    const kpis = APP_DATA.performance.kpis;

    if (kpis.length === 0) {
        container.innerHTML = '<div class="empty-state">📊 暂无 KPI 数据，点击上方按钮添加</div>';
        return;
    }

    // 汇总：加权达成率
    const totalWeight = kpis.reduce((s, k) => s + k.weight, 0);
    const weightedRate = kpis.reduce((s, k) => s + (getKPIRate(k) * k.weight), 0) / (totalWeight || 1);

    let html = `<div class="kpi-summary">
        <div class="kpi-summary-ring">${renderKPIRing(weightedRate, 96)}</div>
        <div class="kpi-summary-info">
            <h4>全员加权达成率</h4>
            <p>共 ${kpis.length} 项 KPI · 总权重 ${totalWeight}</p>
        </div>
    </div>`;

    html += '<div class="kpi-grid">';
    kpis.forEach(k => {
        const rate = getKPIRate(k);
        const status = getKPIStatus(k);
        const stInfo = KPI_STATUS_MAP[status];
        k.status = status; // 同步状态
        html += `<div class="kpi-card editable-row" data-section="performance" data-sub="kpis" data-id="${k.id}">
            <div class="kpi-card-top">
                ${renderKPIRing(rate)}
                <div class="kpi-card-info">
                    <h4>${esc(k.title)}</h4>
                    <span class="kpi-owner">${esc(k.ownerName)} · ${esc(k.ownerDept)}</span>
                </div>
            </div>
            <div class="kpi-card-metrics">
                <div><span class="kpi-metric-label">目标</span><span class="kpi-metric-val">${esc(k.target)}${esc(k.unit)}</span></div>
                <div><span class="kpi-metric-label">实际</span><span class="kpi-metric-val">${esc(k.current)}${esc(k.unit)}</span></div>
                <div><span class="kpi-metric-label">权重</span><span class="kpi-metric-val">${esc(k.weight)}%</span></div>
                <div><span class="kpi-metric-label">周期</span><span class="kpi-metric-val">${esc(k.period)}</span></div>
            </div>
            <div class="kpi-card-bottom">
                <span class="badge ${stInfo.class}">${stInfo.label}</span>
                <span class="kpi-updated">更新于 ${esc(k.updatedAt)}</span>
            </div>
            <div class="meeting-card-footer">
                <button class="ai-insight-link" data-ai-card="performance|${k.id}"><span class="ai-pulse"></span> AI 洞察此 KPI</button>
            </div>
            <div class="row-actions">
                <button class="btn-icon btn-icon-edit" title="编辑">✏️</button>
                <button class="btn-icon btn-icon-delete" title="删除">🗑️</button>
            </div>
        </div>`;
    });
    html += '</div>';
    container.innerHTML = html;
}

// 员工端 KPI（只读，只看自己的）
function renderEmployeeKPIs() {
    const container = document.getElementById('empKpiList');
    if (!container) return;
    const user = getCurrentUser ? getCurrentUser() : null;
    if (!user) return;

    // 只看自己的 KPI（按 empId 过滤）
    const myKpis = APP_DATA.performance.kpis.filter(k => k.ownerEmpId === user.empId);

    // 只看自己的奖惩记录
    const myRewards = (APP_DATA.performance.rewards || []).filter(r => r.empId === user.empId);

    let html = '';

    // 我的 KPI
    if (myKpis.length === 0) {
        html += '<div class="empty-state">📊 暂无个人 KPI 数据</div>';
    } else {
        // 个人加权达成率
        const totalWeight = myKpis.reduce((s, k) => s + k.weight, 0);
        const weightedRate = myKpis.reduce((s, k) => s + (getKPIRate(k) * k.weight), 0) / (totalWeight || 1);

        html += `<div class="kpi-summary">
            <div class="kpi-summary-ring">${renderKPIRing(weightedRate, 96)}</div>
            <div class="kpi-summary-info">
                <h4>我的加权达成率</h4>
                <p>共 ${myKpis.length} 项 KPI · 总权重 ${totalWeight}</p>
            </div>
        </div>`;

        html += '<div class="kpi-grid">';
        myKpis.forEach(k => {
            const rate = getKPIRate(k);
            const status = getKPIStatus(k);
            const stInfo = KPI_STATUS_MAP[status];
            html += `<div class="kpi-card">
                <div class="kpi-card-top">
                    ${renderKPIRing(rate)}
                    <div class="kpi-card-info">
                        <h4>${esc(k.title)}</h4>
                        <span class="kpi-owner">${esc(k.ownerName)} · ${esc(k.ownerDept)}</span>
                    </div>
                </div>
                <div class="kpi-card-metrics">
                    <div><span class="kpi-metric-label">目标</span><span class="kpi-metric-val">${esc(k.target)}${esc(k.unit)}</span></div>
                    <div><span class="kpi-metric-label">实际</span><span class="kpi-metric-val">${esc(k.current)}${esc(k.unit)}</span></div>
                    <div><span class="kpi-metric-label">权重</span><span class="kpi-metric-val">${esc(k.weight)}%</span></div>
                    <div><span class="kpi-metric-label">周期</span><span class="kpi-metric-val">${esc(k.period)}</span></div>
                </div>
                <div class="kpi-card-bottom">
                    <span class="badge ${stInfo.class}">${stInfo.label}</span>
                </div>
            </div>`;
        });
        html += '</div>';
    }

    // 我的奖惩记录
    html += '<div class="reward-section"><h3 class="reward-section-title">🎖️ 我的奖惩记录</h3>';
    if (myRewards.length === 0) {
        html += '<div class="empty-state">暂无奖惩记录</div>';
    } else {
        html += '<div class="reward-list">';
        myRewards.forEach(r => {
            const isMerit = r.type === 'merit';
            html += `<div class="reward-card ${isMerit ? 'reward-merit' : 'reward-demerit'}">
                <div class="reward-card-header">
                    <span class="reward-type-icon">${isMerit ? '⭐' : '⚠️'}</span>
                    <h4>${esc(r.title)}</h4>
                    <span class="badge ${isMerit ? 'badge-green' : 'badge-red'}">${isMerit ? '记大功' : '记大过'} ${r.points > 0 ? '+' : ''}${esc(r.points)}</span>
                </div>
                <p class="reward-desc">${esc(r.desc)}</p>
                <div class="reward-meta">
                    <span>👤 ${esc(r.empName)} · ${esc(r.dept)}</span>
                    <span>颁发人：${esc(r.awardedBy)}</span>
                    <span>📅 ${esc(r.awardedAt)}</span>
                </div>
            </div>`;
        });
        html += '</div>';
    }
    html += '</div>';

    container.innerHTML = html;
}

// ==================== 奖惩记录渲染（管理端） ====================
const REWARD_TYPE_MAP = {
    merit:   { label: '记大功', class: 'badge-green', icon: '⭐' },
    demerit: { label: '记大过', class: 'badge-red', icon: '⚠️' },
};

function renderRewards() {
    const container = document.getElementById('rewardListContainer');
    if (!container) return;
    const rewards = APP_DATA.performance.rewards || [];

    if (rewards.length === 0) {
        container.innerHTML = '<div class="empty-state">🎖️ 暂无奖惩记录</div>';
        return;
    }

    container.innerHTML = rewards.map(r => {
        const info = REWARD_TYPE_MAP[r.type] || REWARD_TYPE_MAP.merit;
        return `<div class="reward-card ${r.type === 'merit' ? 'reward-merit' : 'reward-demerit'} editable-row" data-section="performance" data-sub="rewards" data-id="${r.id}">
            <div class="reward-card-header">
                <span class="reward-type-icon">${info.icon}</span>
                <h4>${esc(r.title)}</h4>
                <span class="badge ${info.class}">${info.label} ${r.points > 0 ? '+' : ''}${esc(r.points)}</span>
            </div>
            <p class="reward-desc">${esc(r.desc)}</p>
            <div class="reward-meta">
                <span>👤 ${esc(r.empName)} · ${esc(r.dept)}</span>
                <span>颁发人：${esc(r.awardedBy)}</span>
                <span>📅 ${esc(r.awardedAt)}</span>
            </div>
            <div class="row-actions">
                <button class="btn-icon btn-icon-edit" title="编辑">✏️</button>
                <button class="btn-icon btn-icon-delete" title="删除">🗑️</button>
            </div>
        </div>`;
    }).join('');
}

// ==================== 公告渲染 ====================
const ANNOUNCEMENT_CATEGORY_MAP = {
    '会议': { icon: '📅', color: '#e3f2fd' },
    '制度': { icon: '📋', color: '#e8f5e9' },
    '活动': { icon: '🎉', color: '#fce4ec' },
    '通知': { icon: '📢', color: '#fff3e0' },
    '其他': { icon: '📌', color: '#f3e8ff' },
};

// 管理端公告列表
function renderAnnouncements() {
    const container = document.getElementById('announcementListContainer');
    if (!container) return;
    const items = APP_DATA.announcements;

    if (items.length === 0) {
        container.innerHTML = '<div class="empty-state">📢 暂无公告</div>';
        return;
    }

    container.innerHTML = items.map(a => {
        const cat = ANNOUNCEMENT_CATEGORY_MAP[a.category] || ANNOUNCEMENT_CATEGORY_MAP['其他'];
        const targetLabel = a.targetType === 'all' ? '全员' : a.targetType === 'department' ? esc(a.target) : a.targetType === 'role' ? esc(a.target) : '全员';
        return `<div class="announcement-card editable-row" data-section="announcements" data-id="${a.id}">
            <div class="announcement-card-header">
                <span class="announcement-cat" style="background:${cat.color};">${cat.icon} ${esc(a.category)}</span>
                <h4>${a.pinned ? '📌 ' : ''}${esc(a.title)}</h4>
                <span class="badge badge-blue">${targetLabel}</span>
            </div>
            <p class="announcement-content">${esc(a.content)}</p>
            <div class="announcement-meta">
                <span>👤 ${esc(a.authorName)}</span>
                <span>📅 ${esc(a.createdAt)}</span>
                <span>👀 ${a.readBy.length} 人已读</span>
            </div>
            <div class="meeting-card-footer">
                <button class="ai-insight-link" data-ai-card="announcements|${a.id}"><span class="ai-pulse"></span> AI 分析此公告</button>
            </div>
            <div class="row-actions">
                <button class="btn-icon btn-icon-edit" title="编辑">✏️</button>
                <button class="btn-icon btn-icon-delete" title="删除">🗑️</button>
            </div>
        </div>`;
    }).join('');
}

// 员工端公告
function renderEmployeeAnnouncements() {
    const container = document.getElementById('empAnnouncementList');
    if (!container) return;
    const user = getCurrentUser ? getCurrentUser() : null;
    const userEmpId = user ? user.empId : '';

    // 过滤：全员 + 本部门 + 本角色
    const items = APP_DATA.announcements.filter(a => {
        if (a.targetType === 'all') return true;
        if (a.targetType === 'department') {
            const emp = APP_DATA.hr.employees.find(e => e.empId === userEmpId);
            return emp && emp.department === a.target;
        }
        if (a.targetType === 'role') return user && user.role === a.target;
        return true;
    });

    if (items.length === 0) {
        container.innerHTML = '<div class="empty-state">📭 暂无公告通知</div>';
        return;
    }

    // 置顶排前面
    items.sort((a, b) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0));

    container.innerHTML = items.map(a => {
        const cat = ANNOUNCEMENT_CATEGORY_MAP[a.category] || ANNOUNCEMENT_CATEGORY_MAP['其他'];
        const isRead = a.readBy.includes(userEmpId);
        return `<div class="announcement-card ${isRead ? '' : 'announcement-unread'}" data-announcement-read="${a.id}">
            <div class="announcement-card-header">
                <span class="announcement-cat" style="background:${cat.color};">${cat.icon} ${esc(a.category)}</span>
                <h4>${a.pinned ? '📌 ' : ''}${esc(a.title)}</h4>
                ${isRead ? '' : '<span class="badge badge-red">未读</span>'}
            </div>
            <p class="announcement-content">${esc(a.content)}</p>
            <div class="announcement-meta">
                <span>👤 ${esc(a.authorName)}</span>
                <span>📅 ${esc(a.createdAt)}</span>
            </div>
        </div>`;
    }).join('');
}

// 标记公告已读
function markAnnouncementRead(id, empId) {
    const a = APP_DATA.announcements.find(a => a.id === id);
    if (a && !a.readBy.includes(empId)) {
        a.readBy.push(empId);
        saveData();
    }
}

// 获取未读公告数
function getUnreadCount(empId) {
    const user = getCurrentUser ? getCurrentUser() : null;
    return APP_DATA.announcements.filter(a => {
        if (a.readBy.includes(empId)) return false;
        if (a.targetType === 'all') return true;
        if (a.targetType === 'department') {
            const emp = APP_DATA.hr.employees.find(e => e.empId === empId);
            return emp && emp.department === a.target;
        }
        if (a.targetType === 'role') return user && user.role === a.target;
        return false;
    }).length;
}

// ==================== 全局渲染 ====================
function renderAll() {
    getComputedStats();
    renderHeroStats();
    renderHRStats();
    renderHREmployees();
    renderHRDepartments();
    renderBizTimeline();
    renderBizGoals();
    renderFinanceOverview();
    renderAllFinanceMonthly();
    renderFinanceExpenses();
    renderKPIs();
    renderRewards();
    renderAnnouncements();
}

// 暴露到全局
window.APP_DATA = APP_DATA;
window.initDataStore = initDataStore;
window.saveData = saveData;
window.resetData = resetData;
window.getComputedStats = getComputedStats;
window.addItem = addItem;
window.updateItem = updateItem;
window.deleteItem = deleteItem;
window.renderAll = renderAll;
window.renderHREmployees = renderHREmployees;
window.renderHRDepartments = renderHRDepartments;
window.renderHRStats = renderHRStats;
window.renderBizTimeline = renderBizTimeline;
window.renderBizGoals = renderBizGoals;
window.renderFinanceOverview = renderFinanceOverview;
window.renderFinanceMonthly = renderFinanceMonthly;
window.renderAllFinanceMonthly = renderAllFinanceMonthly;
window.renderFinanceExpenses = renderFinanceExpenses;
window.renderKPIs = renderKPIs;
window.renderRewards = renderRewards;
window.renderEmployeeKPIs = renderEmployeeKPIs;
window.renderAnnouncements = renderAnnouncements;
window.renderEmployeeAnnouncements = renderEmployeeAnnouncements;
window.markAnnouncementRead = markAnnouncementRead;
window.getUnreadCount = getUnreadCount;
window.getKPIRate = getKPIRate;
window.getKPIStatus = getKPIStatus;
window.KPI_STATUS_MAP = KPI_STATUS_MAP;
window.esc = esc;
