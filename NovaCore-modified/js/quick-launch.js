/**
 * NovaCore — 快捷检查入口
 * 仅在 URL 带 #quick 参数时生效，正常打开应用完全不受影响。
 * 用法：index.html#quick=1&role=manager&emp=NOVA001&pwd=123456
 *   role : ceo | manager | supervisor | employee
 *   登录后会自动滚动到「会议」板块。
 */
(function () {
    try {
        if (!location.hash || location.hash.indexOf('quick') === -1) return;

        var params = new URLSearchParams(location.hash.replace(/^#/, ''));
        if (!params.get('quick')) return;

        var role = params.get('role') || 'manager';
        var emp = params.get('emp') || 'NOVA001';
        var pwd = params.get('pwd') || '123456';

        console.log('⚡ 快捷检查模式：自动登录并跳转会议板块');

        function doLogin() {
            var card = document.querySelector('.role-card[data-role="' + role + '"]');
            if (card) card.click();

            var e = document.getElementById('loginEmpId');
            var w = document.getElementById('loginPassword');
            if (e) e.value = emp;
            if (w) w.value = pwd;

            if (typeof handleLogin === 'function') {
                handleLogin();
            }

            setTimeout(function () {
                var m = document.getElementById('meetings');
                if (m) m.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 900);
        }

        if (document.readyState === 'complete') {
            setTimeout(doLogin, 300);
        } else {
            window.addEventListener('load', function () { setTimeout(doLogin, 300); });
        }
    } catch (err) {
        console.log('快捷检查跳过：', err);
    }
})();
