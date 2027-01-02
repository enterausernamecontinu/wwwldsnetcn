/* 联系表单提交（Web3Forms）
   - fetch + JSON：在原页显示成功/失败提示，不跳转
   - 浏览器不支持 fetch 时：走表单原生 POST，由隐藏字段 redirect 回到 #contact
*/
(function () {
    'use strict';

    var form = document.getElementById('contactForm');
    if (!form) return;

    var btn = form.querySelector('.cf-submit');
    var tip = document.getElementById('cfStatus');
    var label = btn.textContent;
    var okText = form.getAttribute('data-ok') || '留言已收到。';
    var errText = form.getAttribute('data-err') || '发送失败，请稍后再试。';

    function show(text, isErr) {
        tip.textContent = text;
        tip.className = 'cf-status is-on' + (isErr ? ' is-err' : '');
    }

    // 原生提交回跳（?sent=1）时补一条成功提示
    if (/[?&]sent=1/.test(location.search)) {
        show(okText, false);
        if (history.replaceState) history.replaceState(null, '', location.pathname + location.hash);
    }

    form.addEventListener('submit', function (e) {
        if (!window.fetch) return;
        e.preventDefault();

        btn.disabled = true;
        btn.textContent = '···';

        fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { 'Accept': 'application/json' }
        })
        .then(function (r) { return r.json(); })
        .then(function (data) {
            if (data && data.success) {
                form.reset();
                show(okText, false);
            } else {
                show(errText, true);
            }
        })
        .catch(function () {
            show(errText, true);
        })
        .then(function () {
            btn.disabled = false;
            btn.textContent = label;
        });
    });
})();
