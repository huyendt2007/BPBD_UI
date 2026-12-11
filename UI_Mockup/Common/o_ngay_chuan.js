/**
 * Ô nhập ngày theo chuẩn Bồi thường nhà nước (dùng chung cho Website Khách hàng BPBĐ).
 * - Ô văn bản, gợi ý mờ "dd/mm/yyyy", biểu tượng Lịch bên phải (fa-calendar-days).
 * - Cho phép nhập tay hoặc chọn từ Lịch chọn ngày chuẩn của BTNN: «Tháng 1»–«Tháng 12», ô chọn năm, nút «Hôm nay», «Xóa».
 * - Tự áp dụng cho mọi input có placeholder "dd/mm/yyyy" hoặc type="date",
 *   kể cả ô sinh động sau khi trang đã tải (MutationObserver).
 * - Bỏ qua ô có thuộc tính data-khong-lich.
 */
(function () {
    const CSS_URL = 'https://cdn.jsdelivr.net/npm/flatpickr@4.6.13/dist/flatpickr.min.css';
    const JS_URL = 'https://cdn.jsdelivr.net/npm/flatpickr@4.6.13';
    const VN_URL = 'https://cdn.jsdelivr.net/npm/flatpickr@4.6.13/dist/l10n/vn.js';
    // Kiểu dáng Lịch chọn ngày chuẩn (UI.lich) chép nguyên từ Bồi thường nhà nước (ban_hanh_van_ban.html)
    const CSS_LICH = ".flatpickr-calendar.lich-chuan{width:304px;padding:10px 12px 8px;border:1px solid #E2E8F0;border-radius:10px;box-shadow:0 12px 32px rgba(15,23,42,.16);font-family:inherit;}\n.flatpickr-calendar.lich-chuan:before,.flatpickr-calendar.lich-chuan:after{display:none;}\n.lich-chuan .flatpickr-months{position:relative;align-items:center;height:40px;margin-bottom:4px;}\n.lich-chuan .flatpickr-months .flatpickr-month{height:40px;color:#1E293B;fill:#1E293B;overflow:visible;}\n.lich-chuan .flatpickr-current-month{left:0;width:100%;height:40px;padding:4px 0 0;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px;}\n.lich-chuan .flatpickr-current-month .flatpickr-monthDropdown-months,.lich-chuan .lich-nam{height:32px;margin:0;padding:0 26px 0 10px;border:1px solid #CBD5E1;border-radius:6px;background:#fff url(\"data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%2210%22 height=%226%22%3E%3Cpath d=%22M1 1l4 4 4-4%22 stroke=%22%2364748B%22 stroke-width=%221.5%22 fill=%22none%22/%3E%3C/svg%3E\") no-repeat right 9px center;-webkit-appearance:none;appearance:none;font-family:inherit;font-size:13.5px;font-weight:600;color:#1E293B;cursor:pointer;outline:none;}\n.lich-chuan .flatpickr-current-month .flatpickr-monthDropdown-months:hover,.lich-chuan .lich-nam:hover{border-color:#3B82F6;background-color:#fff;}\n.lich-chuan .flatpickr-current-month .flatpickr-monthDropdown-months:focus,.lich-chuan .lich-nam:focus{border-color:#3B82F6;box-shadow:0 0 0 2px rgba(59,130,246,.18);}\n.lich-chuan .numInputWrapper{display:none !important;}\n.lich-chuan .flatpickr-prev-month,.lich-chuan .flatpickr-next-month{top:4px;height:32px;width:32px;padding:9px;border-radius:6px;color:#475569;fill:#475569;}\n.lich-chuan .flatpickr-prev-month:hover,.lich-chuan .flatpickr-next-month:hover{background:#F1F5F9;}.lich-chuan .flatpickr-prev-month:hover svg,.lich-chuan .flatpickr-next-month:hover svg{fill:#1E3A8A;}\n.lich-chuan .flatpickr-weekdays{height:30px;}.lich-chuan span.flatpickr-weekday{color:#64748B;font-weight:600;font-size:12px;}\n.lich-chuan .flatpickr-days,.lich-chuan .dayContainer{width:280px;min-width:280px;max-width:280px;}\n.lich-chuan .flatpickr-day{height:36px;line-height:34px;max-width:40px;border-radius:8px;color:#1E293B;font-size:13px;}\n.lich-chuan .flatpickr-day:hover,.lich-chuan .flatpickr-day:focus{background:#EFF6FF;border-color:#EFF6FF;}\n.lich-chuan .flatpickr-day.today{border-color:#3B82F6;color:#1D4ED8;font-weight:600;}.lich-chuan .flatpickr-day.today:hover{background:#EFF6FF;color:#1D4ED8;}\n.lich-chuan .flatpickr-day.selected,.lich-chuan .flatpickr-day.selected:hover,.lich-chuan .flatpickr-day.selected.today{background:#1E3A8A;border-color:#1E3A8A;color:#fff;font-weight:600;}\n.lich-chuan .flatpickr-day.prevMonthDay,.lich-chuan .flatpickr-day.nextMonthDay{color:#CBD5E1;}\n.lich-chan{display:flex;justify-content:space-between;margin-top:6px;padding-top:8px;border-top:1px solid #E2E8F0;}\n.lich-chan button{border:0;background:none;padding:4px 10px;border-radius:6px;color:#2563EB;font-family:inherit;font-size:13px;font-weight:600;cursor:pointer;}.lich-chan button:hover{background:#EFF6FF;}.lich-chan button[data-l=xoa]{color:#64748B;}";
    const SEL = 'input[placeholder="dd/mm/yyyy"], input[type="date"]';

    // Lịch chọn ngày chuẩn chép nguyên từ Bồi thường nhà nước (ban_hanh_van_ban.html, hàm lichChuan)
    function lichChuan(el, tuyChon) {
        var fp0 = window.flatpickr, vn = (fp0.l10ns && fp0.l10ns.vn) || {}, th = [];
        for (var i = 1; i <= 12; i++) th.push('Tháng ' + i);
        var loc = Object.assign({}, vn, { months: { shorthand: th.map(function (x, i) { return 'Th' + (i + 1); }), longhand: th } });
        function dongBo(a, b, fp) {
            var s = fp && fp._lichNam; if (!s) return;
            var y = fp.currentYear, nay = new Date().getFullYear(), tu = Math.min(y, nay) - 20, den = Math.max(y, nay) + 5;
            if (+s.getAttribute('data-tu') !== tu || +s.getAttribute('data-den') !== den) {
                var h = ''; for (var n = den; n >= tu; n--) h += '<option value="' + n + '">' + n + '</option>';
                s.innerHTML = h; s.setAttribute('data-tu', tu); s.setAttribute('data-den', den);
            }
            s.value = String(y);
        }
        return fp0(el, Object.assign({
            dateFormat: 'd/m/Y', allowInput: true, disableMobile: true, monthSelectorType: 'dropdown', locale: loc,
            onReady: function (a, b, fp) {
                fp.calendarContainer.classList.add('lich-chuan');
                var s = document.createElement('select'); s.className = 'lich-nam'; s.setAttribute('aria-label', 'Năm');
                fp.calendarContainer.querySelector('.flatpickr-current-month').appendChild(s); fp._lichNam = s;
                s.onchange = function () { fp.changeYear(+s.value); dongBo(null, null, fp); };
                var f = document.createElement('div'); f.className = 'lich-chan';
                f.innerHTML = '<button type="button" data-l="xoa">Xóa</button><button type="button" data-l="nay">Hôm nay</button>';
                f.onclick = function (e) { var t = e.target.closest('[data-l]'); if (!t) return; if (t.getAttribute('data-l') === 'nay') fp.setDate(new Date(), true); else fp.clear(); fp.close(); };
                fp.calendarContainer.appendChild(f);
                dongBo(null, null, fp);
            },
            onOpen: dongBo, onMonthChange: dongBo, onYearChange: dongBo
        }, tuyChon || {}));
    }

    function napJs(url, cb) {
        let s = document.querySelector('script[src="' + url + '"]');
        if (s && s.dataset.daNap) return cb();
        if (!s) { s = document.createElement('script'); s.src = url; document.head.appendChild(s); }
        s.addEventListener('load', () => { s.dataset.daNap = '1'; cb(); });
    }

    function napThuVien(cb) {
        if (!document.getElementById('css-lich-chuan')) {
            const st = document.createElement('style'); st.id = 'css-lich-chuan'; st.textContent = CSS_LICH; document.head.appendChild(st);
        }
        const xong = () => (window.flatpickr.l10ns && window.flatpickr.l10ns.vn) ? cb() : napJs(VN_URL, cb);
        if (window.flatpickr) return xong();
        if (!document.querySelector('link[href="' + CSS_URL + '"]')) {
            const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS_URL; document.head.appendChild(l);
        }
        napJs(JS_URL, xong);
    }

    function isoSangVn(v) {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
        return m ? m[3] + '/' + m[2] + '/' + m[1] : v;
    }

    function ganLich(el) {
        const cu = el._flatpickr;
        if (cu && cu.calendarContainer.classList.contains('lich-chuan')) return;
        const giu = { onChange: [() => el.dispatchEvent(new Event('input', { bubbles: true }))] };
        if (cu) {   // trang đã tự gắn lịch khác: giữ các xử lý cũ, đổi sang Lịch chọn ngày chuẩn
            const c = cu.config, v = el.value;
            giu.onChange = c.onChange.concat(giu.onChange);
            ['onClose', 'onOpen'].forEach(k => { if (c[k] && c[k].length) giu[k] = c[k]; });
            if (c.minDate) giu.minDate = c.minDate;
            if (c.maxDate) giu.maxDate = c.maxDate;
            cu.destroy(); el.value = v;
        }
        lichChuan(el, giu);
    }

    function apDung(el) {
        if (el.hasAttribute('data-khong-lich')) return;
        if (el.dataset.oNgay) { if (window.flatpickr) ganLich(el); return; }
        el.dataset.oNgay = '1';
        if (el.type === 'date') { const v = isoSangVn(el.value); el.type = 'text'; el.value = v; }
        el.placeholder = 'dd/mm/yyyy';
        el.setAttribute('autocomplete', 'off');
        let w = el.parentElement;
        const coSan = w.querySelector('i[class*="calendar"]');   // trang đã có biểu tượng Lịch riêng
        if (coSan) { if (window.flatpickr) ganLich(el); return; }
        if (!w.classList.contains('date-input-wrapper')) {
            w = document.createElement('div');
            w.className = 'date-input-wrapper';
            w.style.position = 'relative';
            el.parentNode.insertBefore(w, el);
            w.appendChild(el);
        }
        if (!w.querySelector('.fa-calendar-days')) {
            const i = document.createElement('i');
            i.className = 'fa-regular fa-calendar-days';
            i.style.cssText = 'position:absolute;right:12px;top:50%;transform:translateY(-50%);color:var(--text-muted,#64748b);pointer-events:none;';
            w.appendChild(i);
        }
        el.style.paddingRight = '34px';
        if (window.flatpickr) ganLich(el);
    }

    function quet(root) {
        (root.querySelectorAll ? root.querySelectorAll(SEL) : []).forEach(apDung);
        if (root.matches && root.matches(SEL)) apDung(root);
    }

    function batDau() {
        napThuVien(() => {
            quet(document);
            // trang có thể tự gắn lịch sau khi tải xong: quét lại để đổi sang Lịch chọn ngày chuẩn
            window.addEventListener('load', () => setTimeout(() => quet(document), 300));
            setTimeout(() => quet(document), 1500);
            new MutationObserver(ds => ds.forEach(d => d.addedNodes.forEach(n => n.nodeType === 1 && quet(n))))
                .observe(document.body, { childList: true, subtree: true });
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', batDau);
    else batDau();
})();
