/**
 * NovaCore — 企业智慧管理平台
 * 交互系统：登录权限 / 弹窗 / Tab切换 / 数据编辑 / DeepSeek AI 助手
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==================== 登录系统初始化 ====================
    initAuth();

    // ==================== 数据层初始化 ====================
    initDataStore();
    renderAll();

    // 为所有可编辑行注入操作按钮
    injectRowActions();

    // 恢复登录状态（如果 session 中有）
    restoreSession();

    // ==================== 编辑/删除事件委托 ====================
    document.addEventListener('click', (e) => {
        // 编辑按钮
        const editBtn = e.target.closest('.btn-icon-edit');
        if (editBtn) {
            e.preventDefault();
            e.stopPropagation();
            const row = editBtn.closest('.editable-row');
            if (!row) return;
            const section = row.dataset.section;
            const sub = row.dataset.sub;
            const id = row.dataset.id;
            const year = row.dataset.year;
            const idx = row.dataset.idx !== undefined ? parseInt(row.dataset.idx) : undefined;
            openEditForm(section, sub, id, year, idx);
            return;
        }

        // 删除按钮
        const deleteBtn = e.target.closest('.btn-icon-delete');
        if (deleteBtn) {
            e.preventDefault();
            e.stopPropagation();
            const row = deleteBtn.closest('.editable-row');
            if (!row) return;
            const section = row.dataset.section;
            const sub = row.dataset.sub;
            const id = row.dataset.id;
            const year = row.dataset.year;
            const idx = row.dataset.idx !== undefined ? parseInt(row.dataset.idx) : undefined;

            const callback = () => {
                if (section === 'hr' && sub === 'employees') renderHREmployees();
                else if (section === 'hr' && sub === 'departments') { renderHRDepartments(); renderHRStats(); renderHeroStats(); }
                else if (section === 'business' && sub === 'timeline') renderBizTimeline();
                else if (section === 'business' && sub === 'goals') renderBizGoals();
                else if (section === 'finance' && sub === 'overview') renderFinanceOverview();
                else if (section === 'finance' && sub === 'monthly') renderFinanceMonthly(year);
                else if (section === 'finance' && sub === 'expenses') { getComputedStats(); saveData(); renderFinanceExpenses(); }
                else if (section === 'performance' && sub === 'kpis') renderKPIs();
                else if (section === 'performance' && sub === 'rewards') renderRewards();
                else if (section === 'announcements') renderAnnouncements();
                // 删除后重新注入操作按钮
                setTimeout(() => { injectRowActions(); }, 50);
            };
            openDeleteConfirm(section, sub, id, callback);
            return;
        }

        // 添加按钮
        const addBtn = e.target.closest('[data-add-section]');
        if (addBtn) {
            e.preventDefault();
            const section = addBtn.dataset.addSection;
            const sub = addBtn.dataset.addSub;
            openAddForm(section, sub);
            return;
        }

        // 重置按钮
        if (e.target.closest('#resetDataBtn')) {
            e.preventDefault();
            if (confirm('确定要重置所有数据吗？这将恢复到默认数据，所有修改将丢失。')) {
                resetData();
                injectRowActions();
            }
            return;
        }

        // === 公告已读 ===
        const readAnnouncement = e.target.closest('[data-announcement-read]');
        if (readAnnouncement) {
            const user = getCurrentUser();
            if (user) {
                markAnnouncementRead(readAnnouncement.dataset.announcementRead, user.empId);
                renderEmployeeAnnouncements();
                updateNotificationBadge();
            }
            return;
        }

        // === AI 卡片级洞察 ===
        const aiCardBtn = e.target.closest('[data-ai-card]');
        if (aiCardBtn) {
            e.preventDefault();
            const [section, id] = aiCardBtn.dataset.aiCard.split('|');
            if (typeof showCardAIAnalysis === 'function') showCardAIAnalysis(section, id);
            return;
        }

        // === AI 表单辅助 ===
        const aiAssistBtn = e.target.closest('[data-ai-assist]');
        if (aiAssistBtn) {
            e.preventDefault();
            const type = aiAssistBtn.dataset.aiAssist;
            const targetId = aiAssistBtn.dataset.target;
            if (typeof aiAssistForm === 'function') aiAssistForm(type, targetId, {});
            return;
        }

        // === 任务系统事件 ===
        // 下发任务按钮
        if (e.target.closest('#assignTaskBtn')) {
            e.preventDefault();
            if (typeof showTaskAssignForm === 'function') showTaskAssignForm();
            return;
        }
        // 员工提交事务按钮
        if (e.target.closest('#empSubmitAffairBtn')) {
            e.preventDefault();
            if (typeof showAffairSubmitForm === 'function') showAffairSubmitForm();
            return;
        }
        // 员工接收任务
        const empAccept = e.target.closest('[data-emp-accept]');
        if (empAccept) {
            updateTaskStatus(empAccept.dataset.empAccept, 'accepted');
            renderEmployeeTasks();
            return;
        }
        // 员工完成任务
        const empComplete = e.target.closest('[data-emp-complete]');
        if (empComplete) {
            updateTaskStatus(empComplete.dataset.empComplete, 'completed');
            renderEmployeeTasks();
            return;
        }
        // 员工拒绝任务
        const empReject = e.target.closest('[data-emp-reject]');
        if (empReject) {
            updateTaskStatus(empReject.dataset.empReject, 'rejected');
            renderEmployeeTasks();
            return;
        }
        // 管理端批准事务
        const affairApprove = e.target.closest('[data-affair-approve]');
        if (affairApprove) {
            const user = getCurrentUser();
            updateAffairStatus(affairApprove.dataset.affairApprove, 'approved', user.label + '·' + user.empId);
            renderManagementAffairs();
            return;
        }
        // 管理端驳回事务
        const affairReject = e.target.closest('[data-affair-reject]');
        if (affairReject) {
            const user = getCurrentUser();
            updateAffairStatus(affairReject.dataset.affairReject, 'rejected', user.label + '·' + user.empId);
            renderManagementAffairs();
            return;
        }
        // 删除任务
        const taskDelete = e.target.closest('[data-task-delete]');
        if (taskDelete) {
            e.preventDefault(); e.stopPropagation();
            deleteTask(taskDelete.dataset.taskDelete);
            renderManagementTasks();
            return;
        }
        // 删除事务
        const affairDelete = e.target.closest('[data-affair-delete]');
        if (affairDelete) {
            e.preventDefault(); e.stopPropagation();
            deleteAffair(affairDelete.dataset.affairDelete);
            renderManagementAffairs();
            return;
        }
        // 员工端退出
        if (e.target.closest('#empNavLogout')) {
            handleLogout();
            return;
        }
    });

    // ==================== 员工端通知铃铛 ====================
    initNotificationBell();

    // ==================== 员工端 AI 助手 ====================
    initEmployeeAI();

    // ==================== 注入行操作按钮 ====================
    function injectRowActions() {
        document.querySelectorAll('.editable-row').forEach(row => {
            // 避免重复注入
            if (row.querySelector('.row-actions')) return;
            const actions = document.createElement('div');
            actions.className = 'row-actions';
            actions.innerHTML = `
                <button class="btn-icon btn-icon-edit" title="编辑">✏️</button>
                <button class="btn-icon btn-icon-delete" title="删除">🗑️</button>
            `;
            row.appendChild(actions);
        });
        // 注入后刷新权限
        if (typeof refreshRowPermissions === 'function') {
            refreshRowPermissions();
        }
    }

    // 渲染后重新注入（供外部调用）
    window.injectRowActions = injectRowActions;

    // 在每次渲染后自动注入
    const origRender = {
        renderHREmployees, renderHRDepartments, renderBizTimeline,
        renderBizGoals, renderFinanceOverview, renderFinanceExpenses,
        renderFinanceMonthly: window.renderFinanceMonthly
    };
    ['renderHREmployees', 'renderHRDepartments', 'renderBizTimeline',
     'renderBizGoals', 'renderFinanceOverview', 'renderFinanceExpenses'].forEach(fnName => {
        const orig = window[fnName];
        window[fnName] = function() {
            orig.apply(this, arguments);
            setTimeout(injectRowActions, 50);
        };
    });
    const origMonthly = window.renderFinanceMonthly;
    window.renderFinanceMonthly = function(year) {
        origMonthly(year);
        setTimeout(injectRowActions, 50);
    };

    // ==================== 弹窗系统 ====================
    const modalOverlay = document.getElementById('modalOverlay');
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');
    const modalClose = document.getElementById('modalClose');
    let modalOpen = false;

    function openModal(key) {
        const data = MODAL_DATA[key];
        if (!data) return;

        // 阻止 body 滚动
        document.body.style.overflow = 'hidden';

        let html = '';
        // 头部
        html += `<div class="modal-header">`;
        if (data.icon) html += `<span class="modal-icon">${data.icon}</span>`;
        html += `<h2 class="modal-title">${data.title}</h2>`;
        if (data.badge) html += `<span class="modal-badge">${data.badge}</span>`;
        html += `</div>`;

        // 内容区
        html += `<div class="modal-content">`;
        if (data.sections) {
            data.sections.forEach(sec => {
                html += `<div class="modal-section">`;
                html += `<h4>${sec.heading}</h4>`;
                html += `<p>${sec.body}</p>`;
                html += `</div>`;
            });
        }
        if (data.html) {
            html += data.html;
        }
        html += `</div>`;

        modalBody.innerHTML = html;
        modalOverlay.classList.add('active');
        modalOpen = true;

        // 动画
        requestAnimationFrame(() => {
            modalOverlay.style.opacity = '1';
            modal.style.transform = 'translateY(0) scale(1)';
            modal.style.opacity = '1';
        });
    }

    function closeModal() {
        if (!modalOpen) return;
        document.body.style.overflow = '';
        modalOverlay.style.opacity = '0';
        modal.style.transform = 'translateY(20px) scale(0.97)';
        modal.style.opacity = '0';
        modalOpen = false;
        setTimeout(() => {
            modalOverlay.classList.remove('active');
        }, 300);
    }

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // 全局委托：所有带 data-modal 的可点击元素
    document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-modal]');
        if (!trigger) return;

        // 如果是 footer 链接（href="#"），阻止默认跳转
        if (trigger.tagName === 'A' && trigger.getAttribute('href') === '#') {
            e.preventDefault();
        }

        const key = trigger.getAttribute('data-modal');
        if (key) {
            e.preventDefault();
            openModal(key);
        }
    });

    // ==================== 导航栏 ====================
    const nav = document.getElementById('nav');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    let scrollTicking = false;
    window.addEventListener('scroll', () => {
        if (!scrollTicking) {
            requestAnimationFrame(() => {
                nav.classList.toggle('scrolled', window.scrollY > 20);
                updateActiveNav();
                scrollTicking = false;
            });
            scrollTicking = true;
        }
    });

    function updateActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(sec => {
            // 跳过隐藏的 section
            if (sec.style.display === 'none') return;
            if (sec.closest('#employeePortal') && sec.closest('#employeePortal').style.display === 'none') return;
            if (sec.closest('#manageArea') && sec.closest('#manageArea').style.display === 'none') return;
            const top = sec.offsetTop - 100;
            if (window.scrollY >= top) current = sec.getAttribute('id');
        });
        // 只更新当前可见导航中的链接
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    // ==================== 平滑滚动 ====================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return; // footer 链接由弹窗系统处理
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ==================== 财务 Tab 切换（真实数据切换） ====================
    const tabs = document.querySelectorAll('.tab');
    const chart2024 = document.getElementById('barChart2024');
    const chart2023 = document.getElementById('barChart2023');

    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const year = this.getAttribute('data-year');
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            if (year === '2024') {
                chart2024.style.display = 'flex';
                chart2023.style.display = 'none';
                animateBars(chart2024);
            } else {
                chart2024.style.display = 'none';
                chart2023.style.display = 'flex';
                animateBars(chart2023);
            }
        });
    });

    function animateBars(chart) {
        const bars = chart.querySelectorAll('.bar');
        bars.forEach((bar, i) => {
            const origHeight = bar.style.height;
            bar.style.height = '4px';
            setTimeout(() => {
                bar.style.height = origHeight;
            }, i * 40);
        });
    }

    // ==================== 滚动触发动画 ====================
    const observerOptions = { threshold: 0.2 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fills = entry.target.querySelectorAll('.dept-bar-fill');
                fills.forEach((fill, i) => {
                    const targetWidth = fill.style.width;
                    fill.style.width = '0%';
                    setTimeout(() => { fill.style.width = targetWidth; }, i * 120);
                });
                const progressFills = entry.target.querySelectorAll('.progress-fill');
                progressFills.forEach((fill, i) => {
                    const targetWidth = fill.style.width;
                    fill.style.width = '0%';
                    setTimeout(() => { fill.style.width = targetWidth; }, i * 200);
                });
            }
        });
    }, observerOptions);

    document.querySelectorAll('.dept-chart, .progress-bar').forEach(el => {
        if (el.closest('.section')) observer.observe(el.closest('.section'));
    });

    // ==================== DeepSeek AI 助手 ====================
    const apiKeyInput = document.getElementById('apiKey');
    const apiEndpointInput = document.getElementById('apiEndpoint');
    const modelSelect = document.getElementById('modelSelect');
    const saveConfigBtn = document.getElementById('saveConfig');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');
    const aiStatusDot = document.querySelector('.ai-status-dot');
    const aiStatusText = document.getElementById('aiStatusText');
    const aiPrompts = document.getElementById('aiPrompts');

    let apiKey = '';
    let apiEndpoint = 'https://api.deepseek.com/v1/chat/completions';
    let model = 'deepseek-chat';
    let isConfigured = false;
    let isStreaming = false;

    // 演示用 fallback Key：公开部署时若用户未配置则用此 Key。比赛结束后请到 DeepSeek 后台作废此 Key。
    window.NOVACORE_FALLBACK_DS_KEY = window.NOVACORE_FALLBACK_DS_KEY || 'sk-5d0610682d2f41478707b7f1386da6b6';

    function loadConfig() {
        try {
            apiKey = localStorage.getItem('novacore_ds_api_key') || window.NOVACORE_FALLBACK_DS_KEY || '';
            apiEndpoint = localStorage.getItem('novacore_ds_api_endpoint') || 'https://api.deepseek.com/v1/chat/completions';
            model = localStorage.getItem('novacore_ds_model') || 'deepseek-chat';
            if (apiKey) {
                apiKeyInput.value = apiKey.substring(0, 6) + '••••••••••••••••';
                apiEndpointInput.value = apiEndpoint;
                modelSelect.value = model;
                isConfigured = true;
                updateAIStatus('connected', 'DeepSeek API 已配置');
                sendBtn.disabled = false;
            }
        } catch (e) { /* ignore */ }
    }

    function saveConfig() {
        const rawKey = apiKeyInput.value.trim();
        if (rawKey && !rawKey.includes('••••')) {
            apiKey = rawKey;
        }
        if (!apiKey) {
            alert('请输入有效的 DeepSeek API Key');
            return;
        }
        apiEndpoint = apiEndpointInput.value.trim() || 'https://api.deepseek.com/v1/chat/completions';
        model = modelSelect.value;

        try {
            localStorage.setItem('novacore_ds_api_key', apiKey);
            localStorage.setItem('novacore_ds_api_endpoint', apiEndpoint);
            localStorage.setItem('novacore_ds_model', model);
            apiKeyInput.value = apiKey.substring(0, 6) + '••••••••••••••••';
            isConfigured = true;
            updateAIStatus('connected', 'DeepSeek API — ' + model);
            sendBtn.disabled = false;
            addSystemMessage('✅ DeepSeek API 配置成功！模型：' + model + '。现在可以开始对话了。');
        } catch (e) {
            alert('保存配置失败：' + e.message);
        }
    }

    saveConfigBtn.addEventListener('click', saveConfig);
    loadConfig();

    function updateAIStatus(status, text) {
        aiStatusDot.className = 'ai-status-dot ' + status;
        aiStatusText.textContent = text;
    }

    function addSystemMessage(text) {
        const div = document.createElement('div');
        div.className = 'ai-message ai-message-bot';
        div.innerHTML = `<div class="ai-avatar">AI</div><div class="ai-bubble"><p>${text}</p></div>`;
        chatMessages.appendChild(div);
        scrollToBottom();
    }

    function addUserMessage(text) {
        const div = document.createElement('div');
        div.className = 'ai-message ai-message-user';
        div.innerHTML = `<div class="ai-avatar">我</div><div class="ai-bubble"><p>${escapeHtml(text)}</p></div>`;
        chatMessages.appendChild(div);
        scrollToBottom();
    }

    function addBotMessageContainer() {
        const div = document.createElement('div');
        div.className = 'ai-message ai-message-bot';
        div.id = 'streamingMessage';
        div.innerHTML = `<div class="ai-avatar">AI</div><div class="ai-bubble"><div class="typing-indicator"><span></span><span></span><span></span></div></div>`;
        chatMessages.appendChild(div);
        scrollToBottom();
        return div.querySelector('.ai-bubble');
    }

    function finalizeStreamingMessage(bubble) {
        const indicator = bubble.querySelector('.typing-indicator');
        if (indicator) indicator.remove();
        const streamingDiv = document.getElementById('streamingMessage');
        if (streamingDiv) streamingDiv.removeAttribute('id');
    }

    function scrollToBottom() {
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function renderMarkdown(text) {
        let html = escapeHtml(text);
        html = html.replace(/```(\w*)\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
        html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
        html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
        html = html.replace(/\n/g, '<br>');
        html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
        html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');
        return html;
    }

    async function callDeepSeek(userMessage) {
        if (!isConfigured || !apiKey) {
            addSystemMessage('⚠️ 请先在左侧配置 DeepSeek API Key。');
            return;
        }
        if (isStreaming) {
            addSystemMessage('⏳ 请等待当前回复完成后再发送。');
            return;
        }

        isStreaming = true;
        updateAIStatus('loading', 'AI 思考中...');
        sendBtn.disabled = true;

        const bubble = addBotMessageContainer();

        try {
            const user = getCurrentUser ? getCurrentUser() : null;
            const response = await callAIWithConfig(userMessage, 'management', user, false);
            const fullContent = await readStream(response, (content) => {
                bubble.innerHTML = '<p>' + renderAIMarkdown(content) + '</p>';
                scrollToBottom();
            });

            // 记录 AI 回复到历史
            AIChatHistory.add('management', 'assistant', fullContent);

        } catch (error) {
            console.error('DeepSeek API Error:', error);
            bubble.innerHTML = `<p style="color:#ff6b6b;">❌ 请求失败：${escapeHtml(error.message)}</p>
                <p style="font-size:0.8rem;color:#6e6e73;">请检查 API Key 和网络连接后重试。</p>`;
        } finally {
            finalizeStreamingMessage(bubble);
            isStreaming = false;
            updateAIStatus('connected', 'DeepSeek API — ' + model);
            sendBtn.disabled = false;
            chatInput.focus();
        }
    }

    function sendMessage() {
        const text = chatInput.value.trim();
        if (!text || isStreaming) return;
        addUserMessage(text);
        chatInput.value = '';
        chatInput.style.height = 'auto';
        callDeepSeek(text);
    }

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    chatInput.addEventListener('input', () => {
        chatInput.style.height = 'auto';
        chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    });

    aiPrompts.addEventListener('click', (e) => {
        const btn = e.target.closest('.ai-prompt');
        if (!btn || isStreaming) return;
        const prompt = btn.dataset.prompt;
        chatInput.value = prompt;
        sendMessage();
    });

    // ==================== 管理端任务下发按钮 ====================
    const assignTaskBtn = document.getElementById('assignTaskBtn');
    if (assignTaskBtn) {
        assignTaskBtn.addEventListener('click', () => {
            if (typeof showTaskAssignForm === 'function') showTaskAssignForm();
        });
    }

    // ==================== 初始化 ====================
    console.log('🚀 NovaCore 企业智慧管理平台已就绪');
    console.log('📊 人事管理 | 📈 商业计划 | 💰 财务管理 | 📋 任务/事务 | 🤖 AI 深度嵌入');
    console.log('💡 点击任意卡片/行/图表查看详情');
});

// ==================== 员工端通知铃铛（全局函数） ====================
function initNotificationBell() {
    const bell = document.getElementById('notifBell');
    const dropdown = document.getElementById('notifDropdown');
    if (!bell || !dropdown) return;

    // 点击铃铛切换下拉
    bell.addEventListener('click', (e) => {
        e.stopPropagation();
        const isVisible = dropdown.style.display === 'block';
        if (isVisible) {
            dropdown.style.display = 'none';
        } else {
            renderNotifDropdown();
            dropdown.style.display = 'block';
        }
    });

    // 点击外部关闭
    document.addEventListener('click', (e) => {
        if (!bell.contains(e.target) && !dropdown.contains(e.target)) {
            dropdown.style.display = 'none';
        }
    });

    // 全部已读
    const markAll = document.getElementById('notifMarkAll');
    if (markAll) {
        markAll.addEventListener('click', () => {
            const user = getCurrentUser();
            if (!user) return;
            APP_DATA.announcements.forEach(a => {
                if (!a.readBy.includes(user.empId)) {
                    a.readBy.push(user.empId);
                }
            });
            saveData();
            renderNotifDropdown();
            updateNotificationBadge();
        });
    }
}

function renderNotifDropdown() {
    const list = document.getElementById('notifDropdownList');
    if (!list) return;
    const user = getCurrentUser();
    if (!user) return;

    // 过滤与当前用户相关的未读公告
    const items = APP_DATA.announcements.filter(a => {
        if (a.readBy.includes(user.empId)) return false;
        if (a.targetType === 'all') return true;
        if (a.targetType === 'department') {
            const emp = APP_DATA.hr.employees.find(e => e.empId === user.empId);
            return emp && emp.department === a.target;
        }
        if (a.targetType === 'role') return user.role === a.target;
        return false;
    });

    if (items.length === 0) {
        list.innerHTML = '<div class="notif-empty">✅ 全部已读</div>';
        return;
    }

    const catIcons = { '会议':'📅','制度':'📋','活动':'🎉','通知':'📢','其他':'📌' };
    list.innerHTML = items.map(a => `
        <div class="notif-item" data-notif-id="${a.id}">
            <span class="notif-icon">${catIcons[a.category] || '📌'}</span>
            <div class="notif-item-body">
                <strong>${escapeHtml(a.title)}</strong>
                <span class="notif-item-meta">${escapeHtml(a.authorName)} · ${escapeHtml(a.createdAt)}</span>
            </div>
        </div>
    `).join('');

    // 点击单条已读
    list.querySelectorAll('.notif-item').forEach(el => {
        el.addEventListener('click', () => {
            markAnnouncementRead(el.dataset.notifId, user.empId);
            renderNotifDropdown();
            updateNotificationBadge();
            renderEmployeeAnnouncements();
        });
    });
}

// ==================== 员工端 AI 助手（全局函数） ====================
function initEmployeeAI() {
    const empApiKeyInput = document.getElementById('empApiKey');
    const empModelSelect = document.getElementById('empModelSelect');
    const empSaveConfig = document.getElementById('empSaveConfig');
    const empChatInput = document.getElementById('empChatInput');
    const empSendBtn = document.getElementById('empSendBtn');
    const empChatMessages = document.getElementById('empChatMessages');
    const empAiStatusText = document.getElementById('empAiStatusText');
    const empAIPrompts = document.getElementById('empAIPrompts');

    if (!empApiKeyInput) return; // 元素不存在则跳过

    let empApiKey = '';
    let empModel = 'deepseek-chat';
    let empConfigured = false;
    let empStreaming = false;

    // 加载配置（复用管理端的 key）
    try {
        empApiKey = localStorage.getItem('novacore_ds_api_key') || window.NOVACORE_FALLBACK_DS_KEY || '';
        empModel = localStorage.getItem('novacore_ds_model') || 'deepseek-chat';
        if (empApiKey) {
            empApiKeyInput.value = empApiKey.substring(0, 6) + '••••••••••••••••';
            empModelSelect.value = empModel;
            empConfigured = true;
            empSendBtn.disabled = false;
            empAiStatusText.textContent = 'DeepSeek API 已配置';
            document.querySelector('#empAI .ai-status-dot').classList.add('connected');
        }
    } catch (e) { /* ignore */ }

    empSaveConfig.addEventListener('click', () => {
        const raw = empApiKeyInput.value.trim();
        if (raw && !raw.includes('••••')) empApiKey = raw;
        if (!empApiKey) { alert('请输入 DeepSeek API Key'); return; }
        empModel = empModelSelect.value;
        try {
            localStorage.setItem('novacore_ds_api_key', empApiKey);
            localStorage.setItem('novacore_ds_model', empModel);
            empApiKeyInput.value = empApiKey.substring(0, 6) + '••••••••••••••••';
            empConfigured = true;
            empSendBtn.disabled = false;
            empAiStatusText.textContent = 'DeepSeek API — ' + empModel;
            document.querySelector('#empAI .ai-status-dot').classList.add('connected');
        } catch (e) { alert('保存失败'); }
    });

    function empScrollBottom() {
        empChatMessages.scrollTop = empChatMessages.scrollHeight;
    }

    function empEscapeHtml(text) {
        const d = document.createElement('div'); d.textContent = text; return d.innerHTML;
    }

    function empRenderMd(text) {
        let h = empEscapeHtml(text);
        h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        h = h.replace(/\n/g, '<br>');
        return h;
    }

    async function empCallAI(msg) {
        if (!empConfigured || !empApiKey) {
            const d = document.createElement('div');
            d.className = 'ai-message ai-message-bot';
            d.innerHTML = '<div class="ai-avatar">AI</div><div class="ai-bubble"><p>⚠️ 请先配置 API Key</p></div>';
            empChatMessages.appendChild(d); empScrollBottom(); return;
        }
        if (empStreaming) return;

        // 添加用户消息
        const userDiv = document.createElement('div');
        userDiv.className = 'ai-message ai-message-user';
        userDiv.innerHTML = `<div class="ai-avatar">我</div><div class="ai-bubble"><p>${empEscapeHtml(msg)}</p></div>`;
        empChatMessages.appendChild(userDiv);

        empStreaming = true;
        empSendBtn.disabled = true;
        empAiStatusText.textContent = 'AI 思考中...';
        document.querySelector('#empAI .ai-status-dot').classList.add('loading');

        const botDiv = document.createElement('div');
        botDiv.className = 'ai-message ai-message-bot';
        botDiv.innerHTML = '<div class="ai-avatar">AI</div><div class="ai-bubble"><div class="typing-indicator"><span></span><span></span><span></span></div></div>';
        empChatMessages.appendChild(botDiv);
        const bubble = botDiv.querySelector('.ai-bubble');

        try {
            const user = getCurrentUser ? getCurrentUser() : null;
            const response = await callAIWithConfig(msg, 'employee', user, true);
            const full = await readStream(response, (content) => {
                bubble.innerHTML = '<p>' + renderAIMarkdown(content) + '</p>';
                empScrollBottom();
            });

            AIChatHistory.add('employee', 'assistant', full);
        } catch (err) {
            bubble.innerHTML = `<p style="color:#ff6b6b;">❌ 请求失败：${empEscapeHtml(err.message)}</p>`;
        } finally {
            const ind = bubble.querySelector('.typing-indicator');
            if (ind) ind.remove();
            empStreaming = false;
            empSendBtn.disabled = false;
            empAiStatusText.textContent = 'DeepSeek API — ' + empModel;
            document.querySelector('#empAI .ai-status-dot').classList.remove('loading');
            document.querySelector('#empAI .ai-status-dot').classList.add('connected');
        }
    }

    empSendBtn.addEventListener('click', () => {
        const text = empChatInput.value.trim();
        if (!text) return;
        empChatInput.value = '';
        empChatInput.style.height = 'auto';
        empCallAI(text);
    });

    empChatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); empSendBtn.click(); }
    });

    empChatInput.addEventListener('input', () => {
        empChatInput.style.height = 'auto';
        empChatInput.style.height = Math.min(empChatInput.scrollHeight, 120) + 'px';
    });

    if (empAIPrompts) {
        empAIPrompts.addEventListener('click', (e) => {
            const btn = e.target.closest('.ai-prompt');
            if (!btn || empStreaming) return;
            empChatInput.value = btn.dataset.prompt;
            empSendBtn.click();
        });
    }

    // ==================== 初始化会议系统 ====================
    if (typeof initMeetingSystem === 'function') {
        initMeetingSystem();
        console.log('📅 会议管理系统已初始化');
    }
}
