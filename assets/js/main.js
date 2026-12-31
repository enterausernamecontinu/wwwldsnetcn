/* 项目管理与交付顾问 · 主脚本
   - 吸顶导航阴影
   - 移动端折叠菜单
   - 轻量滚动入场动画（尊重 prefers-reduced-motion）
   - 联系方式解码（防爬：HTML 内为 base64，仅浏览器端还原）
*/
(function () {
    'use strict';

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. 吸顶导航滚动阴影
    var header = document.getElementById('siteHeader');
    function onScroll() {
        if (!header) return;
        header.classList.toggle('scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // 2. 移动端折叠菜单
    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('primaryNav');
    if (toggle && nav) {
        var labelOpen = toggle.getAttribute('data-label-open') || '打开菜单';
        var labelClose = toggle.getAttribute('data-label-close') || '关闭菜单';
        function closeNav() {
            nav.classList.remove('open');
            toggle.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', labelOpen);
        }
        toggle.addEventListener('click', function () {
            var willOpen = !nav.classList.contains('open');
            nav.classList.toggle('open', willOpen);
            toggle.classList.toggle('open', willOpen);
            toggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
            toggle.setAttribute('aria-label', willOpen ? labelClose : labelOpen);
        });
        nav.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', closeNav);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeNav();
        });
    }

    // 3. 滚动入场动画
    var revealEls = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach(function (el) { el.classList.add('in'); });
    } else {
        document.documentElement.classList.add('js');
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(function (el) { io.observe(el); });
    }

    // 4. 联系方式解码（支持中文 UTF-8）
    document.querySelectorAll('[data-b64]').forEach(function (el) {
        try {
            var bytes = Uint8Array.from(atob(el.dataset.b64), function (c) { return c.charCodeAt(0); });
            el.textContent = new TextDecoder('utf-8').decode(bytes);
        } catch (e) { /* 保持占位文本 */ }
    });
})();
