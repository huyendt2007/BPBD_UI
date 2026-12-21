/*
 * kh_tai_tep_chuan.js - Dùng chung Website Khách hàng: ô tải tệp đính kèm theo chuẩn bảng "Tài liệu đính kèm"
 * của phân hệ Bồi thường nhà nước (btnn_tai_lieu_kem_theo.js):
 *   Một tệp : STT | Tên tài liệu, văn bản (nhãn «Bắt buộc» nếu bắt buộc) | File đính kèm (nút «Tải file»;
 *             đã có tệp thì hiện biểu tượng loại tệp + tên tệp) | Thao tác (Xem file 👁 / Xóa 🗑, mờ khi chưa có tệp).
 *   Nhiều tệp: STT | File đính kèm | Thao tác; dưới bảng nút «Tải file»; chưa có tệp thì dòng «Chưa có tệp đính kèm».
 * Bảng chỉ là phần hiển thị: nút, ô chọn tệp, liên kết Xem file / Xóa gốc của từng màn vẫn giữ nguyên (ẩn đi),
 * nên kiểm tra định dạng, dung lượng, lưu nháp của từng màn không đổi.
 * Khai báo ô tải tệp trong CAU_HINH theo id ô chọn tệp (input type=file).
 */
(function () {
    'use strict';
    if (window.__khTaiTepChuan) return;
    window.__khTaiTepChuan = true;

    // id ô chọn tệp -> { ten: tên tài liệu, bb: bắt buộc, nhieu: id danh sách tệp (ô nhiều tệp), nut: bộ chọn nút chọn tệp gốc }
    var CAU_HINH = {
        // Đăng ký mới, Đăng ký thay đổi
        uploadTaiLieu: { ten: 'Tài liệu chứng minh', bb: true },
        reqFile: { ten: 'Tài liệu chứng minh', bb: true },
        fileChungKhoan: { ten: 'Hợp đồng bảo đảm có thỏa thuận chứng khoán tiếp tục được dùng để bảo đảm khi trở thành chứng khoán không đăng ký tập trung', bb: true },
        fileXacNhanCK: { ten: 'Văn bản xác nhận việc đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung do Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam cấp', bb: true },
        fileMienPhi: { ten: 'Tài liệu chứng minh được miễn nghĩa vụ nộp phí', bb: true },
        assetsPdfFile: { ten: 'Hợp đồng bảo đảm có thỏa thuận chứng khoán tiếp tục được dùng để bảo đảm khi trở thành chứng khoán không đăng ký tập trung', bb: true },
        assetsXacNhanFile: { ten: 'Văn bản xác nhận việc đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung do Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam cấp', bb: true },
        c08ProofFile: { ten: 'Tài liệu chứng minh sở hữu hợp pháp', bb: true },
        exemptionFile: { ten: 'Tài liệu chứng minh miễn lệ phí', bb: true },
        // Xóa đăng ký
        fileRepresentative: { ten: 'Tài liệu chứng minh', bb: true, nut: '#dropzoneRepresentative button' },
        fileBasis: { ten: 'Tài liệu chứng minh căn cứ xóa đăng ký', bb: false, nut: '#dropzoneBasis button' },
        fileExemption: { ten: 'Tài liệu chứng minh miễn nộp phí', bb: true, nut: '#dropzoneExemption button' },
        // Thông báo xử lý tài sản
        disposalRequestorFile: { ten: 'Tài liệu chứng minh', bb: true },
        disposalDeleteFile: { ten: 'Văn bản chứng minh', bb: false },
        // Cấp mã số sử dụng CSDL
        approveFile: { ten: 'Chứng từ thanh toán', bb: true },
        renewFile: { nhieu: 'renewFileList' },
        // Yêu cầu hỗ trợ
        'create-files': { nhieu: 'file-list-preview' },
        'edit-files': { nhieu: 'edit-file-list-preview' },
        'guest-files': { nhieu: 'guest-file-list' }
    };
    var TRONG = /^\s*(Chưa chọn tệp( tin)?|Đã chọn \d+ tệp)?\s*$/;

    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function bieuTuong(ten) {
        var d = (String(ten || '').match(/\.[^.]+$/) || [''])[0].toLowerCase();
        if (d === '.pdf') return 'fa-solid fa-file-pdf kt-ico-pdf';
        if (d === '.doc' || d === '.docx') return 'fa-solid fa-file-word kt-ico-word';
        if (d === '.jpg' || d === '.jpeg' || d === '.png') return 'fa-solid fa-file-image kt-ico-img';
        return 'fa-solid fa-file-lines';
    }

    function css() {
        if (document.getElementById('khTaiTepCss')) return;
        var st = document.createElement('style');
        st.id = 'khTaiTepCss';
        st.textContent = [
            '.kt-an { display: none !important; }',
            '.kt-wrap { border: 1px solid #e2e8f0; border-radius: 8px; overflow-x: auto; background: #fff; margin: 4px 0 6px; container-type: inline-size; }',
            '@container (max-width: 520px) { .kt-table .kt-bb { display: table; margin: 4px 0 0; } }',
            '@container (max-width: 430px) { .kt-table .kt-stt { display: none; } }',
            '.kt-table { width: 100%; border-collapse: collapse; font-size: 12.5px; table-layout: fixed; }',
            '.kt-table th { background: #f8fafc; color: #334155; font-weight: 600; text-align: center; padding: 8px 10px; border-bottom: 1px solid #e2e8f0; white-space: nowrap; }',
            '.kt-table td { padding: 8px 10px; border-bottom: 1px solid #f1f5f9; vertical-align: middle; color: #1e293b; }',
            '.kt-table tr:last-child td { border-bottom: 0; }',
            '.kt-c { text-align: center; }',
            '.kt-ten { font-weight: 600; color: #0f172a; font-size: 13px; line-height: 1.45; }',
            '.kt-bb { display: inline-block; margin-left: 6px; padding: 1px 8px; border-radius: 10px; font-size: 11px; font-weight: 600; background: #fee2e2; color: #b91c1c; vertical-align: middle; white-space: nowrap; }',
            '.kt-file { display: inline-flex; align-items: center; gap: 6px; max-width: 100%; font-weight: 600; color: #0f172a; text-align: left; vertical-align: middle; }', '.kt-file > span, .kt-file-ten { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; }',
            '.kt-ico-pdf { color: #dc2626; } .kt-ico-word { color: #2563eb; } .kt-ico-img { color: #0d9488; }',
            '.kt-btn-pri { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 30px; box-sizing: border-box; padding: 0 12px; border: 1px solid #1e3a8a; background: #1e3a8a; color: #fff; border-radius: 6px; font-family: inherit; font-size: 12px; font-weight: 500; line-height: 1; cursor: pointer; white-space: nowrap; }',
            '.kt-btn-pri:hover { background: #1e40af; border-color: #1e40af; }',
            '.kt-btn-pri i { color: #fff; font-size: 12px; }',
            '.kt-acts { display: inline-flex; gap: 10px; white-space: nowrap; }',
            '.kt-ib { width: 30px; height: 30px; display: inline-flex; align-items: center; justify-content: center; border-radius: 6px; border: 1px solid #bfdbfe; background: #eff6ff; color: #2563eb; cursor: pointer; padding: 0; font-size: 13px; }',
            '.kt-ib.kt-del { border-color: #fecaca; background: #fef2f2; color: #dc2626; }',
            '.kt-ib.is-disabled { opacity: .4; cursor: not-allowed; pointer-events: none; }',
            '.kt-trong { text-align: center; color: #94a3b8; font-style: italic; }',
            '.kt-them { margin-top: 2px; }'
        ].join('\n');
        document.head.appendChild(st);
    }

    // Phần tử có đang hiển thị trong khối gốc (không tính lớp kt-an do tệp này gắn)
    function hien(el, dung) {
        for (var e = el; e && e !== dung; e = e.parentElement) {
            if (e.classList.contains('hidden')) return false;
            if (e.style && e.style.display === 'none') return false;
            if (!e.classList.contains('kt-an') && getComputedStyle(e).display === 'none') return false;
        }
        return true;
    }
    function timTheoChu(goc, chu) {
        return Array.prototype.filter.call(goc.querySelectorAll('a,button'), function (b) { return b.textContent.trim() === chu; });
    }
    function nutChon(inp, ch) {
        if (ch.nut) return document.querySelector(ch.nut);
        var id = inp.id;
        return document.querySelector('[onclick*="getElementById(\'' + id + '\').click"]') || document.querySelector('label[for="' + id + '"]');
    }

    // ---------- Ô một tệp ----------
    function dungMot(inp, ch) {
        var nut = nutChon(inp, ch);
        if (!nut) return;
        // Khối gốc: phần tử nhỏ nhất chứa cả nút chọn tệp và ô chọn tệp
        var khoi = nut.parentElement;
        while (khoi && !khoi.contains(inp)) khoi = khoi.parentElement;
        if (!khoi || khoi.__ktXong) return;
        khoi.__ktXong = true;

        var bang = document.createElement('div');
        bang.className = 'kt-wrap';
        khoi.parentNode.insertBefore(bang, khoi);
        // Ô tải tệp nằm cạnh trường khác trên lưới nhiều cột: cho xuống dòng riêng, chiếm cả chiều ngang
        (function () {
            var e = bang;
            while (e && e.parentElement && e.parentElement !== document.body) {
                var cha = e.parentElement, st = getComputedStyle(cha);
                if (st.display.indexOf('grid') >= 0) {
                    if (st.gridTemplateColumns.trim().split(/\s+/).length > 1) e.style.gridColumn = '1 / -1';
                    return;
                }
                e = cha;
            }
        })();
        // Ẩn phần hiển thị gốc (giữ lại thông báo lỗi do trang chèn vào khối)
        Array.prototype.forEach.call(khoi.children, function (c) {
            if (!/error|field-error/.test(c.className || '')) c.classList.add('kt-an');
        });

        function trangThai() {
            var xem = timTheoChu(khoi, 'Xem file').filter(function (x) { return hien(x, khoi); })[0];
            var xoa = timTheoChu(khoi, 'Xóa').filter(function (x) { return hien(x, khoi); })[0];
            var ten = '';
            if (xem) {
                var nhan = khoi.querySelectorAll('[data-tep-ten], .file-name, span[id*="FileName"], span[id$="NameDisplay"]');
                for (var i = 0; i < nhan.length; i++) {
                    var t = nhan[i].textContent.trim();
                    if (hien(nhan[i], khoi) && !TRONG.test(t)) { ten = t; break; }
                }
                if (!ten && inp.files && inp.files[0]) ten = inp.files[0].name;
            }
            return { co: !!(xem && ten), ten: ten, xem: xem, xoa: xoa };
        }
        function ve() {
            var s = trangThai();
            var oTep = s.co
                ? '<span class="kt-file"><i class="' + bieuTuong(s.ten) + '"></i><span title="' + esc(s.ten) + '">' + esc(s.ten) + '</span></span>'
                : '<button type="button" class="kt-btn-pri" data-kt="chon"><i class="fa-solid fa-cloud-arrow-up"></i> Tải file</button>';
            bang.innerHTML = '<table class="kt-table"><thead><tr><th class="kt-c kt-stt" style="width:44px;">STT</th><th style="text-align:left;">Tên tài liệu, văn bản</th><th class="kt-c" style="width:27%;">File đính kèm</th><th class="kt-c" style="width:84px;">Thao tác</th></tr></thead><tbody><tr>'
                + '<td class="kt-c kt-stt">1</td>'
                + '<td><span class="kt-ten">' + esc(inp.getAttribute('data-kt-ten') || ch.ten) + '</span>' + (ch.bb ? '<span class="kt-bb">Bắt buộc</span>' : '') + '</td>'
                + '<td class="kt-c">' + oTep + '</td>'
                + '<td class="kt-c"><span class="kt-acts">'
                + '<button type="button" class="kt-ib' + (s.co ? '' : ' is-disabled') + '" data-kt="xem" title="Xem file" aria-label="Xem file"><i class="fa-solid fa-eye"></i></button>'
                + '<button type="button" class="kt-ib kt-del' + (s.co ? '' : ' is-disabled') + '" data-kt="xoa" title="Xóa tệp" aria-label="Xóa tệp"><i class="fa-solid fa-trash"></i></button>'
                + '</span></td></tr></tbody></table>';
        }
        bang.addEventListener('click', function (e) {
            var b = e.target.closest('[data-kt]'); if (!b) return;
            var s = trangThai();
            if (b.getAttribute('data-kt') === 'chon') nut.click();
            else if (b.getAttribute('data-kt') === 'xem' && s.xem) s.xem.click();
            else if (b.getAttribute('data-kt') === 'xoa' && s.xoa) s.xoa.click();
        });
        var hen = null;
        function veSau() { clearTimeout(hen); hen = setTimeout(ve, 0); }
        new MutationObserver(veSau).observe(khoi, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class', 'data-kt-ten'] });
        inp.addEventListener('change', veSau);
        ve();
    }

    // ---------- Ô nhiều tệp ----------
    function dungNhieu(inp, ch) {
        var ds = document.getElementById(ch.nhieu);
        var nut = nutChon(inp, ch);
        if (!ds || !nut || ds.__ktXong) return;
        ds.__ktXong = true;
        var hang = nut.parentElement; // dòng nút chọn tệp + «Chưa chọn tệp / Đã chọn X tệp»
        hang.classList.add('kt-an');
        ds.classList.add('kt-an');
        var bang = document.createElement('div');
        hang.parentNode.insertBefore(bang, hang);

        function dsTep() {
            return Array.prototype.map.call(ds.querySelectorAll('.file-item'), function (r) {
                var xem = timTheoChu(r, 'Xem file')[0], xoa = timTheoChu(r, 'Xóa')[0];
                var t = r.querySelector('span[title]') || r.querySelector('span');
                return { ten: t ? (t.getAttribute('title') || t.textContent).trim() : '', xem: xem, xoa: xoa };
            });
        }
        function ve() {
            var l = dsTep();
            var than = l.length ? l.map(function (f, i) {
                return '<tr><td class="kt-c">' + (i + 1) + '</td>'
                    + '<td><span class="kt-file"><i class="' + bieuTuong(f.ten) + '"></i><span title="' + esc(f.ten) + '">' + esc(f.ten) + '</span></span></td>'
                    + '<td class="kt-c"><span class="kt-acts">'
                    + '<button type="button" class="kt-ib" data-kt="xem" data-i="' + i + '" title="Xem file" aria-label="Xem file"><i class="fa-solid fa-eye"></i></button>'
                    + '<button type="button" class="kt-ib kt-del" data-kt="xoa" data-i="' + i + '" title="Xóa tệp" aria-label="Xóa tệp"><i class="fa-solid fa-trash"></i></button>'
                    + '</span></td></tr>';
            }).join('') : '<tr><td colspan="3" class="kt-trong">Chưa có tệp đính kèm</td></tr>';
            var het = l.length >= 3;
            bang.innerHTML = '<div class="kt-wrap"><table class="kt-table"><thead><tr><th class="kt-c" style="width:44px;">STT</th><th style="text-align:left;">File đính kèm</th><th class="kt-c" style="width:88px;">Thao tác</th></tr></thead><tbody>' + than + '</tbody></table></div>'
                + '<div class="kt-them"><button type="button" class="kt-btn-pri' + (het ? ' is-disabled' : '') + '" data-kt="chon"' + (het ? ' disabled title="Đã đủ 3 tệp"' : '') + '><i class="fa-solid fa-cloud-arrow-up"></i> Tải file</button></div>';
        }
        bang.addEventListener('click', function (e) {
            var b = e.target.closest('[data-kt]'); if (!b || b.disabled) return;
            var k = b.getAttribute('data-kt'), f = dsTep()[+b.getAttribute('data-i')];
            if (k === 'chon') nut.click();
            else if (k === 'xem' && f && f.xem) f.xem.click();
            else if (k === 'xoa' && f && f.xoa) f.xoa.click();
        });
        var hen = null;
        new MutationObserver(function () { clearTimeout(hen); hen = setTimeout(ve, 0); }).observe(ds, { subtree: true, childList: true, characterData: true });
        ve();
    }

    function quet() {
        css();
        Object.keys(CAU_HINH).forEach(function (id) {
            var inp = document.getElementById(id);
            if (!inp || inp.type !== 'file') return;
            if (CAU_HINH[id].nhieu) dungNhieu(inp, CAU_HINH[id]); else dungMot(inp, CAU_HINH[id]);
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', quet);
    else quet();
    window.khTaiTepChuan = { quet: quet };
})();
