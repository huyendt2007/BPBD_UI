/*
 * kh_cac_buoc.js - Dùng chung Website Khách hàng: thanh các bước của luồng nộp hồ sơ / yêu cầu
 * (cùng kiểu thanh các bước của Đăng ký thay đổi, Xóa đăng ký).
 * - Bước đã qua: vòng xanh lá, dấu tích; bước hiện tại: vòng xanh đậm, số bước; bước sau: vòng xám, số bước.
 * - khCacBuoc(host, cacBuoc, hienTai): dựng thanh vào phần tử host (id hoặc phần tử); hienTai đếm từ 1,
 *   lớn hơn số bước thì mọi bước đã qua.
 * - khCacBuocTheoMan(host, cacBuoc, [{ man: id màn, buoc: n }]): tự đổi bước hiện tại theo màn đang hiển thị
 *   (màn ẩn bằng lớp hidden hoặc display:none).
 */
(function () {
    'use strict';
    if (window.__khCacBuoc) return;
    window.__khCacBuoc = true;

    function css() {
        if (document.getElementById('khCacBuocCss')) return;
        var st = document.createElement('style');
        st.id = 'khCacBuocCss';
        st.textContent = [
            '.kh-cac-buoc { display: flex; justify-content: space-between; background: #fff; padding: 20px; border-radius: var(--border-radius-lg, 12px); box-shadow: var(--box-shadow, 0 1px 3px rgba(15,23,42,.08)); margin-bottom: 30px; border: 1px solid var(--border-color, #E2E8F0); }',
            '.kh-cac-buoc .kcb-item { flex: 1; text-align: center; position: relative; }',
            '.kh-cac-buoc .kcb-item:not(:last-child)::after { content: ""; position: absolute; top: 18px; left: 50%; width: 100%; height: 2px; background-color: #E2E8F0; z-index: 1; }',
            '.kh-cac-buoc .kcb-item.active:not(:last-child)::after { background-color: var(--secondary-color, #3B82F6); }',
            '.kh-cac-buoc .kcb-item.completed:not(:last-child)::after { background-color: var(--success-color, #10B981); }',
            '.kh-cac-buoc .kcb-icon { width: 36px; height: 36px; border-radius: 50%; background-color: #F1F5F9; color: var(--text-muted, #64748B); display: flex; align-items: center; justify-content: center; font-weight: 600; margin: 0 auto 8px auto; position: relative; z-index: 2; border: 2px solid #E2E8F0; box-sizing: border-box; }',
            '.kh-cac-buoc .kcb-item.active .kcb-icon { background-color: var(--primary-color, #1E3A8A); color: #fff; border-color: var(--primary-color, #1E3A8A); box-shadow: 0 0 0 4px rgba(30,58,138,.15); }',
            '.kh-cac-buoc .kcb-item.completed .kcb-icon { background-color: var(--success-color, #10B981); color: #fff; border-color: var(--success-color, #10B981); }',
            '.kh-cac-buoc .kcb-label { font-size: 13px; font-weight: 500; color: var(--text-muted, #64748B); }',
            '.kh-cac-buoc .kcb-item.active .kcb-label { color: var(--primary-color, #1E3A8A); font-weight: 600; }'
        ].join('\n');
        document.head.appendChild(st);
    }

    function lay(host) { return typeof host === 'string' ? document.getElementById(host) : host; }

    window.khCacBuoc = function (host, cacBuoc, hienTai) {
        var el = lay(host); if (!el) return;
        css();
        el.className = (el.className.replace(/\bkh-cac-buoc\b/g, '') + ' kh-cac-buoc').trim();
        el.innerHTML = cacBuoc.map(function (ten, i) {
            var n = i + 1;
            var lop = n < hienTai ? 'completed' : (n === hienTai ? 'active' : '');
            return '<div class="kcb-item ' + lop + '"><div class="kcb-icon">' + (n < hienTai ? '<i class="fa-solid fa-check"></i>' : n) + '</div><div class="kcb-label">' + ten + '</div></div>';
        }).join('');
    };

    window.khCacBuocTheoMan = function (host, cacBuoc, dsMan) {
        var el = lay(host); if (!el) return;
        function an(m) { return !m || m.classList.contains('hidden') || m.style.display === 'none'; }
        function capNhat() {
            var buoc = 1;
            dsMan.forEach(function (d) { if (!an(document.getElementById(d.man))) buoc = d.buoc; });
            if (el.__buoc !== buoc) { el.__buoc = buoc; window.khCacBuoc(el, cacBuoc, buoc); }
        }
        var mo = new MutationObserver(capNhat);
        dsMan.forEach(function (d) { var m = document.getElementById(d.man); if (m) mo.observe(m, { attributes: true, attributeFilter: ['class', 'style'] }); });
        capNhat();
    };
})();
