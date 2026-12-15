/*
 * Badge số lượng tab "Chờ xử lý" dùng chung cho 06 phân hệ BTNN và badge tương ứng tại LeftMenu (Trang chủ).
 * - Phân hệ: Tiếp nhận hồ sơ, Xác định CQGQBT, Giải quyết YCBT, Quyết định GQBT, Kinh phí (02 menu con: Tạm ứng kinh phí - kpTamUng, Chi trả tiền bồi thường - kpChiTra), Xem xét hoàn trả; thêm Báo cáo công tác BTNN (bctt).
 * - Trang phân hệ: gọi BDG.report(module, số lượng, phần tử badge tab) mỗi khi tính lại tab Chờ xử lý.
 *   Badge tab: class bdg-tab-count, ẩn khi bằng 0. Số lượng lưu localStorage (bdg_cho_xu_ly_v1) kèm ngữ cảnh người dùng/vai trò giả lập.
 * - Trang chủ: BDG.mountMenu() hiển thị badge menu (data-badge-key="bdg_<module>") = số đã lưu của đúng ngữ cảnh hiện tại;
 *   chưa có số của ngữ cảnh hiện tại hoặc dữ liệu đã thay đổi: nạp ngầm trang phân hệ (iframe ẩn) để trang tự tính và gửi lại.
 */
(function (global) {
    if (global.BDG) return;
    const CACHE_KEY = 'bdg_cho_xu_ly_v1';
    const MSG_TYPE = 'bdg:choXuLy';
    const GQ_SIM_KEY = 'bdg_gq_sim';
    // Thứ tự = thứ tự mục menu
    const MODULES = {
        // 12/11/2026: Ban hành văn bản (Văn thư đóng dấu, ban hành): số văn bản tab Chờ xử lý của Văn thư đang giả lập (bhvb_role_v1)
        banHanh: { title: 'Ban hành văn bản', page: 'ban_hanh_van_ban.html', url: 'ban_hanh_van_ban.html?v=20261112dd4' },
        tiepNhan: { title: 'Tiếp nhận hồ sơ', page: 'tiep_nhan_ycbt.html', url: 'tiep_nhan_ycbt.html?v=4' },
        xdcq: { title: 'Xác định cơ quan giải quyết bồi thường', page: 'xac_dinh_co_quan_boi_thuong.html', url: 'xac_dinh_co_quan_boi_thuong.html?v=20261008' },
        gqYcbt: { title: 'Giải quyết yêu cầu bồi thường', page: 'quan_ly_boi_thuong.html', url: 'quan_ly_boi_thuong.html?v=1' },
        qdGqbt: { title: 'Quyết định giải quyết bồi thường', page: 'quyet_dinh_giai_quyet_boi_thuong.html', url: 'quyet_dinh_giai_quyet_boi_thuong.html?v=1' },
        // Menu Kinh phí: 02 menu con dùng chung 01 trang (tham số menu); trang báo số lượng của cả 02 menu con mỗi lần tính
        kpTamUng: { title: 'Tạm ứng kinh phí', page: 'quan_ly_kinh_phi_boi_thuong.html', menu: 'tam-ung', url: 'quan_ly_kinh_phi_boi_thuong.html?v=1&menu=tam-ung' },
        kpChiTra: { title: 'Chi trả tiền bồi thường', page: 'quan_ly_kinh_phi_boi_thuong.html', menu: 'chi-tra', url: 'quan_ly_kinh_phi_boi_thuong.html?v=1&menu=chi-tra' },
        hoanTra: { title: 'Xem xét trách nhiệm hoàn trả', page: 'xem_xet_trach_nhiem_hoan_tra.html', url: 'xem_xet_trach_nhiem_hoan_tra.html' },
        bctt: { title: 'Báo cáo công tác BTNN', page: 'bao_cao_cong_tac_btnn.html', url: 'bao_cao_cong_tac_btnn.html' },
        // 03/11/2026: Xử lý báo cáo Công tác BTNN của Bộ Tư pháp (bctt_bo_xu_ly.js báo số lượng; vai trò giả lập riêng bctt_role_v1_bo)
        bctt_bo: { title: 'Tổng hợp báo cáo Công tác BTNN', page: 'xu_ly_bao_cao_cong_tac_btnn.html', url: 'xu_ly_bao_cao_cong_tac_btnn.html' },
        // 06/11/2026: Hỏi đáp nghiệp vụ (câu hỏi đang chờ người dùng xử lý theo vai trò)
        hoiDap: { title: 'Hỏi đáp nghiệp vụ', page: 'hoi_dap_nghiep_vu.html', url: 'hoi_dap_nghiep_vu.html' },
        // 06/11/2026: Khiếu nại, tố cáo, xử lý vi phạm (không có tab Chờ xử lý): số hồ sơ Đang xử lý do đơn vị của người dùng tạo
        kntc: { title: 'Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN', page: 'quan_ly_nghiep_vu_btnn_tt08.html', url: 'quan_ly_nghiep_vu_btnn_tt08.html?module=khieu_nai' }
    };
    const MODULE_IDS = Object.keys(MODULES);

    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function ssGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
    function readCache() { try { return JSON.parse(lsGet(CACHE_KEY) || '{}') || {}; } catch (e) { return {}; } }
    function writeCache(c) { try { localStorage.setItem(CACHE_KEY, JSON.stringify(c)); } catch (e) { /* bỏ qua */ } }
    function userId() {
        try { if (global.BTNN_WF && typeof global.BTNN_WF.getCurrentUserId === 'function') return global.BTNN_WF.getCurrentUserId(); } catch (e) { /* bỏ qua */ }
        return lsGet('btnn_demo_user_v1') || 'canbonv';
    }
    // Ngữ cảnh tính số lượng: người dùng đang đăng nhập (giả lập) + vai trò giả lập riêng của phân hệ (nếu có)
    function ctxOf(module) {
        const u = 'u:' + userId();
        if (module === 'gqYcbt') return u + '|' + (ssGet(GQ_SIM_KEY) || '');
        // Hoàn trả: vai trò giả lập riêng của phân hệ (htMockScope - thanh Người dùng giả lập), không dùng mockUserRole chung của các phân hệ khác
        if (module === 'hoanTra') return u + '|' + (ssGet('htMockScope') || 'don_vi_chu');
        if (module === 'bctt') return u + '|' + (lsGet('bctt_role_v1') || 'cb_stp');
        if (module === 'bctt_bo') return u + '|' + (lsGet('bctt_role_v1_bo') || 'ld_cuc');
        if (module === 'kpTamUng' || module === 'kpChiTra') return u + '|' + (lsGet('kp_role_v1') || 'chuyen-vien');
        if (module === 'banHanh') return u + '|' + (lsGet('bhvb_role_v1') || 'STP-HN');
        // 09/11/2026: Khiếu nại, tố cáo chỉ Sở Tư pháp thao tác - đổi ngữ cảnh để tính lại số đã lưu theo quy tắc cũ
        if (module === 'kntc') return u + '|stp';
        return u;
    }
    // Dấu vân tay dữ liệu (bỏ qua khóa badge): thay đổi thì số lượng đã lưu được tính lại
    // 03/11/2026: chỉ băm lại khóa có giá trị đổi (trước đây băm từng ký tự ~2,3 MB dữ liệu mỗi lần gọi, làm trang đứng khi F5)
    const FP_CACHE = new Map();
    function hashKey(k, v) {
        const c = FP_CACHE.get(k);
        if (c && c.v === v) return c.h;
        const s = k + '=' + v; let h = 0;
        for (let j = 0; j < s.length; j++) h = (h * 31 + s.charCodeAt(j)) | 0;
        FP_CACHE.set(k, { v, h });
        return h;
    }
    function fingerprint() {
        let h = 0, n = 0;
        try {
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                // Bỏ qua khóa tóm tắt / phiên bản mẫu do trang tự ghi khi hiển thị (ghi theo vai trò giả lập, không phải dữ liệu nghiệp vụ)
                if (k && !/^bdg_|^btnn_gq_pending_count$|^kths_menu_badges$|^kp_role_v1$|^btnn_hoantra_summary$|^btnn_ht_seed_ver$/.test(k)) keys.push(k);
            }
            keys.sort().forEach(k => {
                const v = localStorage.getItem(k) || '';
                n += k.length + 1 + v.length;
                h = (h * 31 + hashKey(k, v)) | 0;
            });
        } catch (e) { /* bỏ qua */ }
        return n + ':' + (h >>> 0).toString(36);
    }
    function fmt(n) { return n > 99 ? '99+' : String(n); }

    // ---------- CSS badge tab Chờ xử lý (dùng chung 06 phân hệ) ----------
    function injectCss() {
        if (!global.document || document.getElementById('bdgCss')) return;
        const st = document.createElement('style');
        st.id = 'bdgCss';
        st.textContent = '.bdg-tab-count { display:inline-block; min-width:20px; padding:1px 7px; margin-left:4px; border-radius:10px; background:#e2e8f0; color:#334155; font-size:11.5px; font-weight:700; line-height:1.5; text-align:center; vertical-align:middle; }';
        (document.head || document.documentElement).appendChild(st);
    }

    // ---------- Trang phân hệ ----------
    // Cập nhật badge tab Chờ xử lý (ẩn khi bằng 0), lưu số lượng theo ngữ cảnh và gửi Trang chủ cập nhật badge menu
    function report(module, count, el) {
        const n = Math.max(0, Number(count) || 0);
        if (typeof el === 'string') el = document.getElementById(el);
        if (el) {
            injectCss();
            el.classList.add('bdg-tab-count');
            el.textContent = fmt(n);
            el.style.display = n > 0 ? '' : 'none';
        }
        if (!MODULES[module]) return n;
        const ctx = ctxOf(module);
        const c = readCache();
        c[module] = { ctx, count: n, fp: fingerprint(), at: Date.now() };
        writeCache(c);
        try {
            if (global.parent && global.parent !== global) global.parent.postMessage({ type: MSG_TYPE, module, ctx, count: n }, '*');
        } catch (e) { /* bỏ qua */ }
        return n;
    }

    // ---------- Trang chủ (LeftMenu) ----------
    function mountMenu(opts) {
        opts = opts || {};
        const base = opts.basePath || '';
        const mainId = opts.mainFrameId || 'mainContentIframe';
        let queue = [], running = null, timer = null, lastMain = {}, henVe = null;
        // Phân hệ đã nạp ngầm trong lần mở trang này, theo ngữ cảnh: trang nạp ngầm tự ghi dữ liệu mẫu làm đổi dấu vân tay dữ liệu,
        // nên chỉ dùng dấu vân tay thì vòng nạp ngầm lặp mãi gây giật (13/11/2026). Xóa khi đổi người dùng hoặc trang đang mở đổi số lượng.
        let daDo = {};
        // 15/12/2026: trang chủ quản trị chung (HomePageAdmin, mở cả BPBĐ và Quản trị hệ thống) đặt opts.chiKhiMoBtnn:
        // chỉ nạp ngầm trang BTNN sau khi người dùng mở 01 trang BTNN. Trước đây trang chủ nạp ngầm lần lượt các trang BTNN nặng
        // ngay khi mở, làm trang BPBĐ chậm và tốn bộ nhớ. Badge vẫn hiện số đã lưu của lần tính trước.
        let choNap = !opts.chiKhiMoBtnn;
        function laTrangBtnn() {
            const f = mainFrame();
            return String((f && f.getAttribute('src')) || '').indexOf('03_Boi_thuong_nha_nuoc/') >= 0;
        }
        // Chạy fn khi trình duyệt rảnh, sau ít nhất ms mili giây (trang đang xem được ưu tiên)
        function nghi(fn, ms) {
            setTimeout(() => { if (global.requestIdleCallback) global.requestIdleCallback(fn, { timeout: 3000 }); else fn(); }, ms || 0);
        }
        // Gộp nhiều lần vẽ lại liền nhau (sự kiện storage dồn dập khi trang nạp ngầm ghi dữ liệu mẫu) thành 01 lần
        function veGop() { clearTimeout(henVe); henVe = setTimeout(render, 250); }

        const shown = {};
        function paint(key, n) {
            // Chỉ ghi khi giá trị đổi: tránh vẽ lại menu hàng trăm lần lúc các trang nạp ngầm ghi dữ liệu mẫu (giảm giật, 13/11/2026)
            const chu = fmt(n || 0), hien = n > 0 ? '' : 'none';
            document.querySelectorAll(`.menu-badge[data-badge-key="bdg_${key}"]`).forEach(el => {
                if (el.textContent !== chu) el.textContent = chu;
                if (el.style.display !== hien) el.style.display = hien;
            });
        }
        // Badge nhóm menu = tổng badge các mục con: "Giải quyết bồi thường" (02 mục con), "Kinh phí" (02 menu con)
        const GROUPS = { gqGroup: ['gqYcbt', 'qdGqbt'], kpGroup: ['kpTamUng', 'kpChiTra'], bcttGroup: ['bctt', 'bctt_bo'], hoiDapGroup: ['hoiDap'] };
        function setMenuBadge(module, n) {
            shown[module] = Number(n) || 0;
            paint(module, shown[module]);
            Object.keys(GROUPS).forEach(g => { if (GROUPS[g].indexOf(module) >= 0) paint(g, GROUPS[g].reduce((s, m) => s + (shown[m] || 0), 0)); });
        }
        // Tiếp nhận hồ sơ: dùng trực tiếp hàm đếm chung BTNN_WF.receptionPendingCount (cùng hàm của tab) khi đã có dữ liệu
        function receptionLive() {
            const W = global.BTNN_WF;
            if (opts.liveReception === false) return false;
            return !!(W && typeof W.receptionPendingCount === 'function' && typeof W.receptionSeeded === 'function' && W.receptionSeeded());
        }
        function render() {
            const c = readCache();
            MODULE_IDS.forEach(m => {
                if (m === 'tiepNhan' && receptionLive()) {
                    try { setMenuBadge(m, global.BTNN_WF.receptionPendingCount(global.BTNN_WF.getCurrentUserId())); } catch (e) { /* bỏ qua */ }
                    return;
                }
                const it = c[m];
                setMenuBadge(m, it && it.ctx === ctxOf(m) ? it.count : 0);
            });
        }
        // Các phân hệ của trang (Kinh phí: 01 trang - 02 menu con, trang tự báo số lượng cả 02 menu con)
        function modulesOfUrl(src) {
            const file = String(src || '').split('?')[0].split('#')[0].split('/').pop();
            return MODULE_IDS.filter(m => MODULES[m].page === file);
        }
        function mainFrame() { return document.getElementById(mainId); }
        function mainModules() { const f = mainFrame(); return f ? modulesOfUrl(f.getAttribute('src')) : []; }
        function cacheValid(c, m, fp) { const it = c[m]; return !!it && it.ctx === ctxOf(m) && it.fp === fp; }
        // Tính lại các phân hệ chưa có số của ngữ cảnh hiện tại hoặc dữ liệu đã thay đổi (mỗi phân hệ tối đa 01 lần/lượt)
        function schedule(delay) {
            if (!choNap) return;
            clearTimeout(timer);
            timer = setTimeout(() => nghi(runCycle), delay == null ? 800 : delay);
        }
        function runCycle() {
            const c = readCache();
            const fp = fingerprint();
            const main = mainModules();
            MODULE_IDS.forEach(m => {
                if (main.includes(m) || queue.includes(m) || (running && running.m === m)) return;
                if (m === 'tiepNhan' && receptionLive()) return;
                if (daDo[m] === ctxOf(m)) return;
                if (!cacheValid(c, m, fp)) queue.push(m);
            });
            next();
        }
        function finish() {
            if (!running) return;
            clearTimeout(running.timeout);
            const f = running.f;
            running = null;
            setTimeout(() => { try { f.remove(); } catch (e) { /* bỏ qua */ } }, 0);
            render();
            nghi(next, 600);   // nghỉ giữa hai trang nạp ngầm cho trang đang xem phản hồi (13/11/2026)
        }
        function next() {
            if (running) return;
            // Bỏ qua phân hệ đã có số mới (VD menu con Kinh phí còn lại đã được trang nạp ngầm trước báo cùng lượt)
            const c = readCache(), fp = fingerprint();
            while (queue.length && cacheValid(c, queue[0], fp)) queue.shift();
            if (!queue.length) return;
            const m = queue.shift();
            daDo[m] = ctxOf(m);
            const f = document.createElement('iframe');
            f.className = 'bdg-probe-frame';
            f.setAttribute('aria-hidden', 'true');
            f.tabIndex = -1;
            f.style.cssText = 'position:absolute; left:-10000px; top:0; width:1200px; height:800px; border:0; visibility:hidden;';
            running = { m, f, timeout: setTimeout(finish, 20000) };
            f.src = base + MODULES[m].url;
            document.body.appendChild(f);
        }

        global.addEventListener('message', event => {
            const d = event.data || {};
            if (d.type !== MSG_TYPE || !MODULES[d.module]) return;
            const mf = mainFrame();
            if (running && event.source === running.f.contentWindow) {
                // Trang nạp ngầm có thể báo nhiều phân hệ (Kinh phí: 02 menu con): nhận tất cả, kết thúc khi đã có số của phân hệ đang tính
                setMenuBadge(d.module, d.ctx === ctxOf(d.module) ? d.count : 0);
                if (d.module === running.m) setTimeout(finish, 300);
                return;
            }
            if (mf && event.source === mf.contentWindow) {
                choNap = true;   // trang BTNN đang mở báo số lượng: từ đây được nạp ngầm các phân hệ BTNN khác
                if (d.ctx === ctxOf(d.module)) setMenuBadge(d.module, d.count); else render();
                // Trang đang mở thay đổi số lượng / ngữ cảnh: tính lại các phân hệ khác (dữ liệu dùng chung có thể đã đổi)
                const key = d.ctx + '#' + d.count;
                if (lastMain[d.module] !== key) { if (d.module in lastMain) daDo = {}; lastMain[d.module] = key; schedule(); }
            }
        });
        // Đổi người dùng giả lập / dữ liệu ở cửa sổ khác: hiển thị lại theo ngữ cảnh mới và tính lại khi cần
        global.addEventListener('storage', event => {
            if (!event.key || event.key === CACHE_KEY) { veGop(); return; }
            if (/^(btnn_demo_user_v1|btnn_wf_records_v1|btnn_flow_config_v2|receptionClaimsList_v2026|bctt_role_v1|kp_role_v1|bhvb_role_v1|btnn_ban_hanh_van_ban_v\d+)$/.test(event.key)) {
                veGop();
                if (event.key === 'btnn_demo_user_v1' || event.key === 'bctt_role_v1' || event.key === 'kp_role_v1' || event.key === 'bhvb_role_v1') schedule();   // ngữ cảnh đổi thì daDo tự không khớp
            }
        });
        render();
        // Bắt đầu nạp ngầm sau khi trang đang xem trong khung chính tải xong (tránh tranh tài nguyên lúc mở trang)
        const khungChinh = mainFrame(), cho = opts.initialDelay == null ? 1500 : opts.initialDelay;
        let daHen = false;
        const batDau = () => { if (!daHen) { daHen = true; schedule(cho); } };
        if (khungChinh) { khungChinh.addEventListener('load', batDau, { once: true }); setTimeout(batDau, 6000); } else batDau();
        if (khungChinh && !choNap) khungChinh.addEventListener('load', () => { if (!choNap && laTrangBtnn()) { choNap = true; schedule(cho); } });
        return { render, refresh: () => schedule(0), setMenuBadge };
    }

    global.BDG = { MODULES, MODULE_IDS, CACHE_KEY, MSG_TYPE, GQ_SIM_KEY, ctxOf, fingerprint, report, mountMenu, injectCss };
})(window);
