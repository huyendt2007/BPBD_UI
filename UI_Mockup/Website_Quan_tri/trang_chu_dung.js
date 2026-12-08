/*
 * Trang chủ Website Quản trị (01/12/2026, BA duyệt bản nháp) - tệp dùng chung của 02 khung HomePageAdmin.html, HomePageBTNN.html và trang_chu.html.
 * 1. Lối vào Trang chủ (chỉ chạy trong khung): biểu tượng ngôi nhà và chữ «Trang chủ» ở breadcrumb (gọi moTrangChu()), logo đầu Left Menu,
 *    chữ «Trang chủ» trong trang chức năng đang mở trong khung -> mở trang_chu.html trong khung nội dung; breadcrumb chỉ còn «Trang chủ».
 *    Trang mặc định của khung là Trang chủ (BA chốt 01/12/2026: sau khi đăng nhập, màn hình mở đầu tiên là Trang chủ): mở khung không chỉ định
 *    trang (không tham số menu, không #trang=) thì mở Trang chủ, không mục menu nào được đánh dấu. Có tham số menu (?menu=search, ?menu=phdd)
 *    hoặc #trang= (khung BTNN nhớ trang khi F5) thì khung mở đúng trang đó như trước.
 * 2. Số lần mở menu (khối Chức năng thường xuyên sử dụng, trước 02/12/2026 tên «Truy cập nhanh»): mỗi lần mở 01 mục menu (Left Menu,
 *    Tìm nhanh chức năng, dòng của khối Chức năng thường xuyên sử dụng, thẻ Công việc chờ xử lý) ghi 01 mốc thời gian vào localStorage
 *    «btpTrangChuDung» theo người dùng giả lập (BTNN_WF); khối Chức năng thường xuyên sử dụng (tối đa 05 dòng, giới hạn đặt ở trang_chu.html)
 *    đếm số lần mở trong 90 ngày. Trang mở lúc khởi tạo khung (theo tham số menu, mở lại trang đã ghi khi F5) không tính.
 *    Người dùng chưa có lịch sử: tạo số liệu mẫu để khối không trống.
 *    02/12/2026: BA bỏ Bàn làm việc Lãnh đạo - bỏ mục menu này khỏi số liệu mẫu của Lãnh đạo.
 * 3. API cho trang_chu.html (cùng nguồn, gọi qua parent.TCD): dsMenu(), mo(), dem(), moTrangChu(), soBdg().
 *    dsMenu() trả số badge đủ (badge «99+» thì đọc số từ nguồn của badge) và coBadge (mục menu có gắn badge không).
 */
(function (global) {
    if (global.TCD) return;
    var KHOA = 'btpTrangChuDung';
    var SEP = '|';
    var NGAY = 86400000, HAN = 90 * NGAY, TOI_DA = 400;
    var V_TRANG_CHU = '20261203tc9';
    var nguonTep = (document.currentScript && document.currentScript.src) || '';
    var URL_TRANG_CHU = (function () {
        try { return new URL('trang_chu.html?v=' + V_TRANG_CHU, nguonTep || location.href).href; } catch (e) { return '../trang_chu.html?v=' + V_TRANG_CHU; }
    })();

    // ---------- Người dùng giả lập ----------
    function WF() {
        try { if (global.BTNN_WF) return global.BTNN_WF; } catch (e) { /* bỏ qua */ }
        try { if (global.parent && global.parent !== global && global.parent.BTNN_WF) return global.parent.BTNN_WF; } catch (e) { /* khác nguồn */ }
        return null;
    }
    function uid() { var W = WF(); try { if (W) return W.getCurrentUserId(); } catch (e) { /* bỏ qua */ } return 'mac_dinh'; }
    function laLanhDao(id) { var W = WF(); try { return !!(W && W.isNhomLanhDaoUser(id || uid())); } catch (e) { return false; } }

    // ---------- Số lần mở menu ----------
    // Khóa của 01 menu = đường dẫn tiêu đề trên Left Menu nối bằng «|» (giống nhau ở 02 khung)
    var BTNN = 'Bồi thường nhà nước', BPBD = 'Biện pháp bảo đảm', QTHT = 'Quản trị hệ thống';
    var VB = BTNN + '|Văn bản liên quan đến công tác BTNN|Văn bản quy phạm pháp luật';
    // 07/12/2026: menu Quản trị hệ thống chia nhóm (trừ các menu tổ chức, tài khoản), khóa có thêm tên nhóm
    var TK_CB = QTHT + '|Quản lý tài khoản cán bộ', NK_DVC = QTHT + '|Tích hợp và đồng bộ|Nhật ký đồng bộ Dịch vụ công';
    // Số liệu mẫu (số lần mở trong 90 ngày) khi người dùng chưa có lịch sử; menu khung không có thì không tính
    var MAU_CAN_BO = [
        [BPBD + '|Kiểm tra và xử lý hồ sơ|Phiếu đăng ký', 21],
        [BTNN + '|Xác định cơ quan giải quyết bồi thường', 19],
        [BPBD + '|Tra cứu hồ sơ', 16],
        [BTNN + '|Tiếp nhận hồ sơ', 14],
        [NK_DVC, 11],
        [BTNN + '|Giải quyết bồi thường|Giải quyết yêu cầu bồi thường', 10],
        [BTNN + '|Tra cứu vụ việc', 7],
        [TK_CB, 6],
        [BTNN + '|Kinh phí|Chi trả tiền bồi thường', 5],
        [BPBD + '|Ký duyệt hồ sơ', 4],
        [BTNN + '|Hỏi đáp|Hỏi đáp nghiệp vụ', 4],
        [BTNN + '|Theo dõi vụ việc tại Tòa án', 2],
        [VB, 1]
    ];
    var MAU_LANH_DAO = [
        [BTNN + '|Tra cứu vụ việc', 15],
        [BPBD + '|Ký duyệt hồ sơ', 12],
        [BTNN + '|Nghiệp vụ quản lý nhà nước về công tác BTNN|Báo cáo công tác BTNN|Báo cáo công tác BTNN', 9],
        [BTNN + '|Theo dõi vụ việc tại Tòa án', 6],
        [TK_CB, 5],
        [VB, 4],
        [BTNN + '|Hỏi đáp|Hỏi đáp nghiệp vụ', 3],
        [BTNN + '|Hỏi đáp|Câu hỏi và trả lời thường gặp', 2],
        [BTNN + '|Giải quyết bồi thường|Quyết định giải quyết bồi thường', 1]
    ];
    function docKho() {
        try { var d = JSON.parse(localStorage.getItem(KHOA) || 'null'); if (d && d.u && typeof d.u === 'object') return d; } catch (e) { /* bỏ qua */ }
        return { v: 1, u: {} };
    }
    function ghiKho(d) { try { localStorage.setItem(KHOA, JSON.stringify(d)); } catch (e) { /* không lưu được thì chỉ giữ trong phiên */ } }
    function taoMau(id) {
        var ds = laLanhDao(id) ? MAU_LANH_DAO : MAU_CAN_BO, nay = Date.now(), d = {};
        ds.forEach(function (x, k) {
            var n = x[1], mang = [];
            for (var i = 0; i < n; i++) mang.push(nay - Math.round((i + 0.5) * 85 / n * NGAY) - (k * 37 + i * 13) * 60000);
            d[x[0]] = mang.sort(function (a, b) { return a - b; });
        });
        return d;
    }
    function nguoi(kho, id) {
        if (!kho.u[id] || !kho.u[id].d) { kho.u[id] = { mau: true, d: taoMau(id) }; kho.moi = true; }
        return kho.u[id];
    }
    // Số lần mở trong 90 ngày theo khóa menu
    function dem(id) {
        id = id || uid();
        var kho = docKho(), ng = nguoi(kho, id), tu = Date.now() - HAN, kq = {};
        Object.keys(ng.d).forEach(function (k) {
            var n = (ng.d[k] || []).filter(function (t) { return t >= tu; }).length;
            if (n) kq[k] = n;
        });
        if (kho.moi) { delete kho.moi; ghiKho(kho); }
        return kq;
    }
    function ghi(path) {
        if (!path || !path.length) return;
        var key = Array.prototype.join.call(path, SEP), id = uid(), kho = docKho(), ng = nguoi(kho, id), tu = Date.now() - HAN;
        var mang = (ng.d[key] || []).filter(function (t) { return t >= tu; });
        mang.push(Date.now());
        if (mang.length > TOI_DA) mang = mang.slice(-TOI_DA);
        ng.d[key] = mang;
        delete kho.moi;
        ghiKho(kho);
    }

    global.TCD = { KHOA: KHOA, SEP: SEP, URL_TRANG_CHU: URL_TRANG_CHU, uid: uid, laLanhDao: laLanhDao, dem: dem, ghi: ghi, khung: false };

    // ---------- Phần chạy trong khung (HomePageAdmin.html, HomePageBTNN.html) ----------
    var khung = document.getElementById('mainContentIframe');
    if (!khung || typeof global.selectLeaf !== 'function') return;
    global.TCD.khung = true;

    function menuGoc() { try { return typeof menuData !== 'undefined' ? menuData : null; } catch (e) { return null; } }
    // Số đã lưu của 01 phân hệ BTNN trong tiện ích badge dùng chung (BDG, btnn_badge_cho_xu_ly.js), đúng ngữ cảnh người dùng giả lập hiện tại; chưa có thì null
    function soBdg(module) {
        var B = global.BDG;
        if (!B || !module) return null;
        try {
            var it = (JSON.parse(localStorage.getItem(B.CACHE_KEY) || '{}') || {})[module];
            if (it && it.ctx === B.ctxOf(module)) return Math.max(0, Number(it.count) || 0);
        } catch (e) { /* bỏ qua */ }
        return null;
    }
    // Badge Left Menu hiện «99+» khi trên 99; Trang chủ hiển thị đủ số (BA 01/12/2026) nên đọc số từ nguồn của badge:
    // bdg_* = BDG (Tiếp nhận hồ sơ: hàm đếm chung của BTNN_WF), khóa khác = gói số lượng kths_menu_badges, badge cố định = số khai báo trong menu
    function soDayDu(leaf, n) {
        var k = (leaf && leaf.badgeKey) || '', x = null;
        try {
            if (/^bdg_/.test(k)) {
                var mod = k.slice(4), W = WF();
                if (mod === 'tiepNhan' && W && typeof W.receptionPendingCount === 'function' && typeof W.receptionSeeded === 'function' && W.receptionSeeded()) x = W.receptionPendingCount(W.getCurrentUserId());
                if (!(x > 99)) x = soBdg(mod);
            } else if (k) {
                var goi = JSON.parse(localStorage.getItem('kths_menu_badges') || 'null');
                x = goi ? Number(goi[k]) : null;
            } else if (leaf) x = Number(leaf.badge);
        } catch (e) { x = null; }
        return x > 99 ? x : n + 1;   // không đọc được nguồn: chỉ biết trên 99
    }
    function theBadge(elId) { var el = document.getElementById(elId); return el ? el.querySelector('.menu-badge') : null; }
    function soBadge(elId, leaf) {
        var b = theBadge(elId);
        if (!b || b.style.display === 'none') return 0;
        var n = parseInt(b.textContent, 10);
        if (isNaN(n)) return 0;
        return /\+/.test(b.textContent) ? soDayDu(leaf, n) : n;
    }
    // Danh sách mục menu (mục lá) theo đúng thứ tự Left Menu; mã phần tử giống renderSidebarMenu của khung
    function dsMenu() {
        var md = menuGoc(), kq = [];
        if (!md) return kq;
        function them(root, path, leaf, elId, vt) {
            kq.push({
                key: path.join(SEP), path: path, phanHe: root.title, title: leaf.title, icon: leaf.icon || '', url: leaf.url || '',
                comingSoon: !!leaf.comingSoon, elId: elId, vt: vt, badge: soBadge(elId, leaf), coBadge: !!theBadge(elId), leaf: leaf
            });
        }
        md.forEach(function (root, r) {
            (root.children || []).forEach(function (c, ci) {
                if (!c.children) { them(root, [root.title, c.title], c, 'leaf-' + r + '-' + ci, { r: r }); return; }
                c.children.forEach(function (l, li) {
                    if (!l.children) { them(root, [root.title, c.title, l.title], l, 'leaf-' + r + '-' + ci + '-' + li, { r: r, c: ci }); return; }
                    l.children.forEach(function (l4, i4) {
                        them(root, [root.title, c.title, l.title, l4.title], l4, 'leaf-' + r + '-' + ci + '-' + li + '-' + i4, { r: r, c: ci, l: li });
                    });
                });
            });
        });
        return kq;
    }
    function dsPhanHe() { var md = menuGoc(); return md ? md.map(function (x) { return x.title; }) : []; }
    function moRong(vt) {
        var rc = document.getElementById('sub-container-' + vt.r);
        if (!rc || !rc.classList.contains('expanded')) global.toggleRootItem(vt.r);
        if (vt.c !== undefined) {
            var sg = document.getElementById('subgroup-container-' + vt.r + '-' + vt.c);
            if (sg && !sg.classList.contains('expanded')) global.toggleSubGroup(vt.r, vt.c);
        }
        if (vt.l !== undefined) {
            var l3 = document.getElementById('subgroup-container-' + vt.r + '-' + vt.c + '-' + vt.l);
            if (l3 && !l3.classList.contains('expanded')) global.toggleSubGroup(vt.r, vt.c, vt.l);
        }
    }
    // Mở đúng 01 mục menu như khi bấm Left Menu (mở nhóm cha, đánh dấu mục, breadcrumb, nạp trang); url: địa chỉ thay thế (VD kèm tab, bộ lọc)
    function mo(key, url) {
        var m = dsMenu().filter(function (x) { return x.key === key; })[0];
        if (!m) return false;
        moRong(m.vt);
        global.selectLeaf(m.leaf, m.path.slice(), m.elId, url || null);
        var el = document.getElementById(m.elId);
        if (el && el.scrollIntoView) { try { el.scrollIntoView({ block: 'nearest' }); } catch (e) { /* bỏ qua */ } }
        return true;
    }

    // Breadcrumb khi đang ở Trang chủ: chỉ còn «Trang chủ»
    function datBc(on) { var bc = document.querySelector('.breadcrumbs-bar'); if (bc) bc.classList.toggle('o-trang-chu', !!on); }
    function dangOTrangChu() { return /(^|\/)trang_chu\.html(\?|#|$)/.test(khung.getAttribute('src') || ''); }
    function moTrangChu() {
        document.querySelectorAll('.menu-leaf-item.active').forEach(function (x) { x.classList.remove('active'); });
        datBc(true);
        khung.removeAttribute('srcdoc');
        khung.src = URL_TRANG_CHU + '&t=' + Date.now();
    }
    global.moTrangChu = moTrangChu;

    (function themCss() {
        var st = document.createElement('style');
        st.id = 'tcdCss';
        st.textContent = '.breadcrumbs-bar.o-trang-chu > :not(:first-child) { display: none !important; }\n'
            + '.breadcrumbs-bar.o-trang-chu > a:first-child { color: var(--text-main, #1f1f1f); font-weight: 500; }\n'
            + '#brandLogo { cursor: pointer; }';
        (document.head || document.documentElement).appendChild(st);
    })();

    // Logo đầu Left Menu
    var logo = document.getElementById('brandLogo');
    if (logo) {
        logo.title = 'Trang chủ';
        logo.setAttribute('role', 'link');
        logo.tabIndex = 0;
        logo.addEventListener('click', moTrangChu);
        logo.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); moTrangChu(); } });
    }

    // Trang khác ghi lại breadcrumb (bấm menu, Thông tin cá nhân, thông báo...) thì bỏ trạng thái Trang chủ
    var bcP = document.getElementById('breadcrumbParent'), bcC = document.getElementById('breadcrumbChild');
    if (global.MutationObserver && (bcP || bcC)) {
        var mo1 = new MutationObserver(function () { if (!dangOTrangChu()) datBc(false); });
        [bcP, bcC].forEach(function (el) { if (el) mo1.observe(el, { childList: true, characterData: true, subtree: true }); });
    }
    khung.addEventListener('load', function () {
        datBc(dangOTrangChu());
        // Chữ «Trang chủ» (đường dẫn trong trang) của trang chức năng mở trong khung: mở Trang chủ của khung
        try {
            var d = khung.contentDocument;
            if (!d || d.__tcdTrangChu) return;
            d.__tcdTrangChu = true;
            d.addEventListener('click', function (e) {
                var a = e.target && e.target.closest ? e.target.closest('a') : null;
                if (!a || (a.textContent || '').replace(/\s+/g, ' ').trim() !== 'Trang chủ') return;
                e.preventDefault();
                e.stopPropagation();
                moTrangChu();
            }, true);
        } catch (e) { /* khác nguồn (file://): bỏ qua */ }
    });

    // Ghi số lần mở menu: bọc hàm chọn menu của khung. Lúc khung khởi tạo (mở theo tham số menu, mở lại trang đã ghi khi F5) không tính.
    var boQua = true;
    var gocChon = global.selectLeaf;
    global.selectLeaf = function (leafItem, pathArray) {
        var kq = gocChon.apply(this, arguments);
        if (!boQua) { try { ghi(pathArray); } catch (e) { /* bỏ qua */ } }
        return kq;
    };
    // Trang mặc định của khung là Trang chủ (BA chốt 01/12/2026). Khung gọi selectDefaultLeaf() khi không có chỉ định trang
    // (không tham số menu, không #trang=) và khi «Quay lại» từ Đổi mật khẩu không còn trang trước: mở Trang chủ, không đánh dấu mục menu nào.
    // Lúc khởi tạo khung thì mở sẵn nhóm menu của phân hệ đầu tiên (như trang mặc định cũ), không mở nhóm con.
    function moMacDinh() {
        if (boQua) { try { if ((menuGoc() || []).length) moRong({ r: 0 }); } catch (e) { /* bỏ qua */ } }
        moTrangChu();
    }
    if (typeof global.selectDefaultLeaf === 'function') global.selectDefaultLeaf = moMacDinh;
    // Khung BTNN nhớ trang khi F5 (#trang=): trang đã ghi là Trang chủ thì mở lại Trang chủ theo phiên bản hiện tại
    var gocMoModule = global.openAdminModule;
    if (typeof gocMoModule === 'function') {
        global.openAdminModule = function (url) {
            if (/(^|\/)trang_chu\.html(\?|#|$)/.test(String(url || ''))) { moMacDinh(); return; }
            return gocMoModule.apply(this, arguments);
        };
    }
    function xongKhoiTao() { setTimeout(function () { boQua = false; if (dangOTrangChu()) datBc(true); }, 0); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', xongKhoiTao); else xongKhoiTao();

    global.TCD.dsMenu = dsMenu;
    global.TCD.dsPhanHe = dsPhanHe;
    global.TCD.mo = mo;
    global.TCD.moTrangChu = moTrangChu;
    global.TCD.soBdg = soBdg;
})(window);
