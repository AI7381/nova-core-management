/**
 * NovaCore — 登录与权限控制系统
 * 四级权限：总裁 > 经理 > 主管 > 员工
 */

// ==================== 权限矩阵 ====================
const PERMISSIONS = {
    ceo: {
        label: '总裁',
        icon: '👔',
        level: 4,
        // 全部权限
        canViewHR: true,
        canViewBusiness: true,
        canViewFinance: true,
        canViewFinanceSensitive: true,  // 利润、现金流等
        canAddHR: true,
        canEditHR: true,
        canDeleteHR: true,
        canAddBusiness: true,
        canEditBusiness: true,
        canDeleteBusiness: true,
        canAddFinance: true,
        canEditFinance: true,
        canDeleteFinance: true,
        canResetData: true,
        canUseAI: true,
    },
    manager: {
        label: '经理',
        icon: '📊',
        level: 3,
        canViewHR: true,
        canViewBusiness: true,
        canViewFinance: true,
        canViewFinanceSensitive: false,  // 不能看利润、现金流
        canAddHR: false,
        canEditHR: true,
        canDeleteHR: false,
        canAddBusiness: false,
        canEditBusiness: true,
        canDeleteBusiness: false,
        canAddFinance: false,
        canEditFinance: false,
        canDeleteFinance: false,
        canResetData: false,
        canUseAI: true,
    },
    supervisor: {
        label: '主管',
        icon: '📋',
        level: 2,
        canViewHR: true,
        canViewBusiness: true,
        canViewFinance: true,
        canViewFinanceSensitive: false,
        canAddHR: false,
        canEditHR: true,   // 只能改员工状态
        canDeleteHR: false,
        canAddBusiness: false,
        canEditBusiness: false,
        canDeleteBusiness: false,
        canAddFinance: false,
        canEditFinance: false,
        canDeleteFinance: false,
        canResetData: false,
        canUseAI: true,
    },
    employee: {
        label: '员工',
        icon: '👤',
        level: 1,
        canViewHR: true,
        canViewBusiness: false,   // 不能看商业计划
        canViewFinance: true,     // 只能看营收趋势
        canViewFinanceSensitive: false,
        canAddHR: false,
        canEditHR: false,
        canDeleteHR: false,
        canAddBusiness: false,
        canEditBusiness: false,
        canDeleteBusiness: false,
        canAddFinance: false,
        canEditFinance: false,
        canDeleteFinance: false,
        canResetData: false,
        canUseAI: true,
    },
};

// ==================== 登录状态 ====================
let currentUser = null; // { empId, role, label, icon, loginTime }

// ==================== DOM 元素 ====================
let loginOverlay, loginModal, startManageBtn;

// ==================== 初始化登录系统 ====================
function initAuth() {
    loginOverlay = document.getElementById('loginOverlay');
    loginModal = document.getElementById('loginModal');
    startManageBtn = document.getElementById('startManageBtn');

    // "开始管理"按钮 → 打开登录弹窗
    if (startManageBtn) {
        startManageBtn.addEventListener('click', openLogin);
    }

    // 登录按钮
    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', handleLogin);
    }

    // 回车登录
    const empIdInput = document.getElementById('loginEmpId');
    const pwdInput = document.getElementById('loginPassword');
    [empIdInput, pwdInput].forEach(input => {
        if (input) {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') handleLogin();
            });
        }
    });

    // 职位卡片选择
    const roleSelector = document.getElementById('roleSelector');
    if (roleSelector) {
        roleSelector.addEventListener('click', (e) => {
            const card = e.target.closest('.role-card');
            if (!card) return;
            roleSelector.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        });
    }

    // 退出登录
    const logoutBtn = document.getElementById('navLogout');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // 关闭登录弹窗（左上角叉号）
    const loginCloseBtn = document.getElementById('loginCloseBtn');
    if (loginCloseBtn) {
        loginCloseBtn.addEventListener('click', closeLogin);
    }

    // 点击遮罩关闭登录框
    if (loginOverlay) {
        loginOverlay.addEventListener('click', (e) => {
            if (e.target === loginOverlay) closeLogin();
        });
    }

    // ESC 关闭
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && loginOverlay && loginOverlay.classList.contains('active')) {
            closeLogin();
        }
    });
}

// ==================== 打开登录弹窗 ====================
function openLogin() {
    loginOverlay.classList.add('active');
    requestAnimationFrame(() => {
        loginOverlay.style.opacity = '1';
        loginModal.style.transform = 'translateY(0) scale(1)';
        loginModal.style.opacity = '1';
    });
    // 默认选中第一个职位
    const firstRole = document.querySelector('.role-card');
    if (firstRole) firstRole.click();
    setTimeout(() => {
        const empInput = document.getElementById('loginEmpId');
        if (empInput) empInput.focus();
    }, 300);
}

function closeLogin() {
    loginOverlay.style.opacity = '0';
    loginModal.style.transform = 'translateY(20px) scale(0.97)';
    loginModal.style.opacity = '0';
    setTimeout(() => {
        loginOverlay.classList.remove('active');
    }, 300);
}

// ==================== 处理登录 ====================
function handleLogin() {
    const empId = document.getElementById('loginEmpId').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const selectedRole = document.querySelector('.role-card.selected');

    if (!empId) {
        showLoginError('请输入工号');
        return;
    }
    if (!password) {
        showLoginError('请输入密码');
        return;
    }
    if (!selectedRole) {
        showLoginError('请选择职位');
        return;
    }

    const role = selectedRole.dataset.role;
    const perm = PERMISSIONS[role];

    currentUser = {
        empId,
        role,
        label: perm.label,
        icon: perm.icon,
        loginTime: new Date().toLocaleString('zh-CN'),
    };

    // 保存到 sessionStorage（刷新不丢失，但关闭标签页后需重新登录）
    try {
        sessionStorage.setItem('novacore_user', JSON.stringify(currentUser));
    } catch (e) { /* ignore */ }

    closeLogin();
    enterManageSystem();
}

function showLoginError(msg) {
    let errEl = document.querySelector('.login-error');
    if (!errEl) {
        errEl = document.createElement('div');
        errEl.className = 'login-error';
        const loginBtn = document.getElementById('loginBtn');
        loginBtn.parentNode.insertBefore(errEl, loginBtn);
    }
    errEl.textContent = '⚠️ ' + msg;
    errEl.style.opacity = '1';
    setTimeout(() => { errEl.style.opacity = '0'; }, 2500);
}

// ==================== 进入管理系统 ====================
function enterManageSystem() {
    const perm = PERMISSIONS[currentUser.role];

    // 隐藏首屏 Hero 区域
    const heroSection = document.getElementById('hero');
    if (heroSection) heroSection.style.display = 'none';

    // 初始化任务系统
    if (typeof initTaskStore === 'function') initTaskStore();

    // 员工 → 员工端界面
    if (currentUser.role === 'employee') {
        enterEmployeePortal();
        return;
    }

    // 管理层 → 管理界面
    const manageArea = document.getElementById('manageArea');
    if (manageArea) manageArea.style.display = 'block';

    // 显示用户信息栏
    const navUser = document.getElementById('navUser');
    const navUserRole = document.getElementById('navUserRole');
    if (navUser) navUser.style.display = 'flex';
    if (navUserRole) navUserRole.innerHTML = `${perm.icon} ${currentUser.label} · ${currentUser.empId}`;

    // 解锁导航（概览保持锁定）
    document.querySelectorAll('.nav-locked').forEach(link => {
        if (link.getAttribute('href') !== '#hero') {
            link.classList.remove('nav-locked');
        }
    });

    // 应用权限控制
    applyPermissions();

    // 渲染任务、事务、KPI、公告
    if (typeof renderManagementTasks === 'function') renderManagementTasks();
    if (typeof renderManagementAffairs === 'function') renderManagementAffairs();
    if (typeof renderKPIs === 'function') renderKPIs();
    if (typeof renderRewards === 'function') renderRewards();
    if (typeof renderAnnouncements === 'function') renderAnnouncements();

    // 注入 AI 分析按钮
    if (typeof injectAIAnalysisButtons === 'function') injectAIAnalysisButtons();

    // 滚动到管理区域
    setTimeout(() => {
        const hrSection = document.getElementById('hr');
        if (hrSection) hrSection.scrollIntoView({ behavior: 'smooth' });
    }, 400);

    // 重新渲染数据
    if (typeof renderAll === 'function') renderAll();
    if (typeof injectRowActions === 'function') setTimeout(injectRowActions, 100);
}

// ==================== 员工端界面 ====================
function enterEmployeePortal() {
    // 隐藏管理区域和原导航
    const manageArea = document.getElementById('manageArea');
    if (manageArea) manageArea.style.display = 'none';

    // 隐藏原导航栏
    const nav = document.getElementById('nav');
    if (nav) nav.style.display = 'none';

    // 显示员工端
    const portal = document.getElementById('employeePortal');
    if (portal) portal.style.display = 'block';

    // 设置员工信息
    const empNavRole = document.getElementById('empNavRole');
    if (empNavRole) empNavRole.innerHTML = `👤 员工 · ${currentUser.empId}`;

    // 渲染任务、事务、企业规划、KPI、公告
    if (typeof renderEmployeeTasks === 'function') renderEmployeeTasks();
    if (typeof renderEmployeeAffairs === 'function') renderEmployeeAffairs();
    if (typeof renderEmployeeVision === 'function') renderEmployeeVision();
    if (typeof renderEmployeeKPIs === 'function') renderEmployeeKPIs();
    if (typeof renderEmployeeAnnouncements === 'function') renderEmployeeAnnouncements();

    // 注入员工端 AI 分析按钮
    if (typeof injectEmployeeAIBtns === 'function') injectEmployeeAIBtns();

    // 更新通知红点
    updateNotificationBadge();

    // 滚动到任务区
    setTimeout(() => {
        const empTasks = document.getElementById('empTasks');
        if (empTasks) empTasks.scrollIntoView({ behavior: 'smooth' });
    }, 400);
}

// ==================== 通知红点 ====================
function updateNotificationBadge() {
    const badge = document.getElementById('notificationBadge');
    if (!badge) return;
    const count = getUnreadCount(currentUser.empId);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
}

// ==================== 退出登录 ====================
function handleLogout() {
    currentUser = null;
    try {
        sessionStorage.removeItem('novacore_user');
    } catch (e) { /* ignore */ }

    // 隐藏管理区域
    const manageArea = document.getElementById('manageArea');
    if (manageArea) manageArea.style.display = 'none';

    // 隐藏员工端
    const portal = document.getElementById('employeePortal');
    if (portal) portal.style.display = 'none';

    // 恢复首屏 Hero
    const heroSection = document.getElementById('hero');
    if (heroSection) heroSection.style.display = '';

    // 恢复原导航栏
    const nav = document.getElementById('nav');
    if (nav) nav.style.display = '';

    // 隐藏用户栏
    const navUser = document.getElementById('navUser');
    if (navUser) navUser.style.display = 'none';

    // 锁定导航
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href') !== '#hero') {
            link.classList.add('nav-locked');
        }
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    document.getElementById('loginEmpId').value = '';
    document.getElementById('loginPassword').value = '';
    document.querySelectorAll('.role-card').forEach(c => c.classList.remove('selected'));
}

// ==================== 权限控制：显示/隐藏 UI 元素 ====================
function applyPermissions() {
    if (!currentUser) return;
    const perm = PERMISSIONS[currentUser.role];

    // --- 模块可见性 ---
    // 商业计划模块：员工不可见
    const bizSection = document.getElementById('business');
    if (bizSection) {
        bizSection.style.display = perm.canViewBusiness ? '' : 'none';
    }

    // --- 操作按钮可见性 ---
    toggleElements('.btn-add[data-add-section="hr"][data-add-sub="employees"]', perm.canAddHR);
    toggleElements('.btn-add[data-add-section="hr"][data-add-sub="departments"]', perm.canAddHR);
    toggleElements('#resetDataBtn', perm.canResetData);
    toggleElements('.btn-add[data-add-section="business"][data-add-sub="timeline"]', perm.canAddBusiness);
    toggleElements('.btn-add[data-add-section="business"][data-add-sub="goals"]', perm.canAddBusiness);
    toggleElements('.btn-add[data-add-section="finance"][data-add-sub="overview"]', perm.canAddFinance);
    toggleElements('.btn-add[data-add-section="finance"][data-add-sub="monthly"]', perm.canAddFinance);
    toggleElements('.btn-add[data-add-section="finance"][data-add-sub="expenses"]', perm.canAddFinance);

    // --- 财务敏感数据遮罩 ---
    applyFinancePermission(perm);

    // --- 行操作按钮（编辑/删除）---
    // 这个在 injectRowActions 之后由 refreshPermissions 控制
    setTimeout(() => refreshRowPermissions(), 200);
}

// 切换元素显示
function toggleElements(selector, show) {
    document.querySelectorAll(selector).forEach(el => {
        el.style.display = show ? '' : 'none';
    });
}

// 财务数据权限
function applyFinancePermission(perm) {
    if (!perm.canViewFinanceSensitive) {
        // 遮罩或隐藏净利润、现金流卡片
        const financeCards = document.querySelectorAll('.finance-card');
        financeCards.forEach((card, i) => {
            if (i === 1 || i === 2 || i === 3) { // 净利润、毛利率、现金流
                card.classList.add('finance-locked');
            }
        });
    } else {
        document.querySelectorAll('.finance-locked').forEach(el => el.classList.remove('finance-locked'));
    }

    // 员工只能看营收趋势，不能看支出构成
    if (currentUser.role === 'employee') {
        const expenseCard = document.querySelector('.expense-list')?.closest('.card');
        if (expenseCard) expenseCard.style.display = 'none';
    } else {
        const expenseCard = document.querySelector('.expense-list')?.closest('.card');
        if (expenseCard) expenseCard.style.display = '';
    }
}

// 刷新行级权限（编辑/删除按钮的显示）
function refreshRowPermissions() {
    if (!currentUser) return;
    const perm = PERMISSIONS[currentUser.role];

    document.querySelectorAll('.editable-row').forEach(row => {
        const section = row.dataset.section;
        const sub = row.dataset.sub;
        const editBtn = row.querySelector('.btn-icon-edit');
        const deleteBtn = row.querySelector('.btn-icon-delete');

        // 没有 data-section 的行（任务/事务卡片）不做权限隐藏
        if (!section) return;

        // 判断编辑权限
        let canEdit = false;
        let canDelete = false;

        if (section === 'hr' && sub === 'employees') {
            canEdit = perm.canEditHR;
            canDelete = perm.canDeleteHR;
        } else if (section === 'hr' && sub === 'departments') {
            canEdit = perm.canEditHR;
            canDelete = perm.canDeleteHR;
        } else if (section === 'business' && sub === 'timeline') {
            canEdit = perm.canEditBusiness;
            canDelete = perm.canDeleteBusiness;
        } else if (section === 'business' && sub === 'goals') {
            canEdit = perm.canEditBusiness;
            canDelete = perm.canDeleteBusiness;
        } else if (section === 'finance') {
            canEdit = perm.canEditFinance;
            canDelete = perm.canDeleteFinance;
        } else if (section === 'performance') {
            if (sub === 'rewards') {
                canEdit = currentUser.role === 'ceo';
                canDelete = currentUser.role === 'ceo';
            } else {
                canEdit = (currentUser.role === 'ceo' || currentUser.role === 'manager');
                canDelete = currentUser.role === 'ceo';
            }
        } else if (section === 'announcements') {
            canEdit = (currentUser.role === 'ceo' || currentUser.role === 'manager');
            canDelete = (currentUser.role === 'ceo' || currentUser.role === 'manager');
        }

        if (editBtn) editBtn.style.display = canEdit ? '' : 'none';
        if (deleteBtn) deleteBtn.style.display = canDelete ? '' : 'none';
    });
}

// ==================== 恢复登录状态（刷新页面后） ====================
function restoreSession() {
    try {
        const saved = sessionStorage.getItem('novacore_user');
        if (saved) {
            currentUser = JSON.parse(saved);
            enterManageSystem();
        }
    } catch (e) { /* ignore */ }
}

// ==================== 获取当前用户 ====================
function getCurrentUser() { return currentUser; }
function getCurrentPermissions() { return currentUser ? PERMISSIONS[currentUser.role] : null; }

// 暴露到全局
window.PERMISSIONS = PERMISSIONS;
window.initAuth = initAuth;
window.openLogin = openLogin;
window.handleLogin = handleLogin;
window.handleLogout = handleLogout;
window.applyPermissions = applyPermissions;
window.refreshRowPermissions = refreshRowPermissions;
window.getCurrentUser = getCurrentUser;
window.getCurrentPermissions = getCurrentPermissions;
window.restoreSession = restoreSession;
window.updateNotificationBadge = updateNotificationBadge;
