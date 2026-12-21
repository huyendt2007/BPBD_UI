/* [mh04] Màn Xem chi tiết hồ sơ yêu cầu bồi thường (SRS MH04) và màn Cập nhật kết quả xử lý hồ sơ yêu cầu bồi thường (SRS MH03) dùng chung bố cục Tab 2:
 * 1. Luôn hiển thị Tab "Thông tin hồ sơ vụ việc", "Chi tiết giải quyết bồi thường"; Tab "Phục hồi danh dự" khi vụ việc có yêu cầu phục hồi danh dự.
 * 2. Đầu Tab 2: Lý do bị trả lại (giữ nguyên), Thông tin không thụ lý hồ sơ, Thông tin chuyển CQGQBT (có Mã cơ quan của Cơ quan tiếp nhận mới), Thông tin xử lý và trình duyệt.
 * 3. Khối theo bước: Lịch sử Yêu cầu bổ sung hồ sơ bồi thường (nếu có) trước Tiếp nhận và Thụ lý hồ sơ;
 *    số thứ tự đánh liên tục theo các khối đang hiển thị (không có Lịch sử Yêu cầu bổ sung thì Tiếp nhận và Thụ lý là số 1).
 * 4. Vụ việc chỉ yêu cầu phục hồi danh dự: ẩn Xác minh, Thương lượng, Quyết định, Chi trả, Kinh phí, Hoãn / Tạm đình chỉ / Đình chỉ / Dừng;
 *    Khối Tiếp nhận và Thụ lý hồ sơ không có Cán bộ được cử giải quyết, Quyết định cử người giải quyết bồi thường; thay bằng dòng tiêu đề nhỏ
 *    Cử người phục hồi danh dự (Ngày cử người, Cán bộ thực hiện phục hồi danh dự có cột Vai trò, Ý kiến chỉ đạo) như hồ sơ cán bộ chủ động phục hồi danh dự.
 * 5. Bảng cấp trình ký: thời điểm là lúc Lãnh đạo tại cấp đó ký duyệt / từ chối; cấp đang chờ: "Chờ phê duyệt"; cấp chưa tới: "-".
 * 6. Dữ liệu giả lập: tài liệu ban hành kèm theo ở các khối, tài liệu không ban hành kèm theo của phiếu trình Chờ duyệt / Bị trả lại;
 *    vụ việc đã từng Yêu cầu bổ sung rồi được thụ lý: BT-2026-503 (Xác minh thiệt hại), BT-2026-061 (Chỉ yêu cầu phục hồi danh dự).
 * 7. Hồ sơ Chờ duyệt, Bị trả lại: nhãn Loại trình (dòng chữ nhỏ) dưới badge "Chờ duyệt" / "Bị trả lại" ở góc phải tiêu đề màn.
 * 8. Khối Thông tin xử lý và trình duyệt: nhãn "Cán bộ trình" (giá trị [Họ và tên] - [Ngày trình]); cột Cấp của Bảng cấp trình ký căn giữa.
 * 9. Hồ sơ cán bộ chủ động phục hồi danh dự: không có khối Tiếp nhận và Thụ lý hồ sơ (không thụ lý, không Thông báo thụ lý, không QĐ cử người giải quyết bồi thường);
 *    thay bằng khối "Phê duyệt chủ động phục hồi danh dự" từ khi Lãnh đạo phê duyệt (Cử người phục hồi danh dự trở đi):
 *    Ngày phê duyệt, Văn bản Phê duyệt chủ động phục hồi danh dự đã ký, Tài liệu ban hành kèm theo; sau khi cử cán bộ: Cán bộ thực hiện phục hồi danh dự, Ý kiến chỉ đạo.
 * 10. Loại trình phát sinh tại Tab Phục hồi danh dự (Thông báo tổ chức thực hiện phục hồi danh dự): Thông tin trình phê duyệt và Lý do bị trả lại
 *    hiển thị trong Khối 1 Thông báo tổ chức phục hồi danh dự (Tab 3), không hiển thị đầu Tab 2; Xem chi tiết hồ sơ Chờ duyệt / Bị trả lại mở Tab 3.
 * 11. Xem chi tiết hồ sơ Chờ duyệt mọi Loại trình khác: mở Tab 2 Chi tiết giải quyết bồi thường.
 * Màn Cập nhật giữ nguyên phần nhập liệu của từng khối. Đặt sau mọi script bọc showCaseDetail.
 */
(function () {
    var PRE_OLD = ['ktlvInfoBlock', 'ktlvTransferBlock', 'gqWfInfoBox'];
    var STEP_MONEY = ['xacminh', 'thuongluong', 'quyetdinh', 'thucthi', 'kinhphi', 'trangthai'];
    var TN_TITLE = 'Tiếp nhận và Thụ lý hồ sơ';
    var CDPD_TITLE = 'Phê duyệt chủ động phục hồi danh dự';
    var PHDD_ST = ['Cử người phục hồi danh dự', 'Đang phục hồi danh dự', 'Hoãn phục hồi danh dự', 'Từ chối phục hồi danh dự'];
    var FILES = {}, seq = 0;

    function el(id) { return document.getElementById(id); }
    function E(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
    function W() { return typeof gqW === 'function' ? gqW() : (window.BTNN_WF || null); }
    function st(claim) { return typeof canonicalClaimStatus === 'function' ? canonicalClaimStatus(claim.status) : claim.status; }
    function rec(claim) { return typeof gqRecord === 'function' ? gqRecord(claim) : null; }
    function dOnly(v) { var m = String(v || '').match(/\d{2}\/\d{2}\/\d{4}/); return m ? m[0] : ''; }
    function editMode() { return typeof isDetailEditMode !== 'undefined' && !!isDetailEditMode; }
    function accItem(id) { var h = el('accHead_' + id); return h ? h.closest('.accordion-item') : null; }
    function kind(claim) { return typeof claimRequestKind === 'function' ? claimRequestKind(claim) : (claim.requestType || 'money'); }
    function onlyPhdd(claim) { return kind(claim) === 'honor'; }
    // Hồ sơ cán bộ chủ động phục hồi danh dự (Hình thức tiếp nhận = Cán bộ chủ động phục hồi danh dự)
    function isCdpd(claim) {
        if (!claim) return false;
        if (typeof cdpdIs === 'function') return cdpdIs(claim);
        return claim.cdpd === true || /chủ động phục hồi danh dự/i.test(claim.hinhThucTiepNhan || '');
    }
    // Loại trình phát sinh tại Tab Phục hồi danh dự (hiện có: Thông báo tổ chức thực hiện phục hồi danh dự):
    // thông tin trình duyệt và Lý do bị trả lại hiển thị trong Khối 1 Thông báo tổ chức phục hồi danh dự (Tab 3), không hiển thị đầu Tab 2
    function phddTabKind(k) { return typeof CTVV_KIND !== 'undefined' && k === CTVV_KIND; }

    function css() {
        if (typeof ktlvCss === 'function') { try { ktlvCss(); } catch (e) { /* mockup */ } }
        if (el('mh04Css')) return;
        var s = document.createElement('style');
        s.id = 'mh04Css';
        s.textContent = [
            '.mh04-sub { font-weight: 700; color: #1e3a8a; font-size: 13px; }',
            '.mh04-cap { width: 100%; border-collapse: collapse; font-size: 12.5px; background: #fff; }',
            '.mh04-cap th, .mh04-cap td { border: 1px solid #e2e8f0; padding: 6px 10px; text-align: left; vertical-align: top; }',
            '.mh04-cap th { background: #f8fafc; color: #334155; font-weight: 600; }',
            // Cột Cấp (Bảng cấp trình ký), cột STT: căn giữa cả tiêu đề và giá trị; Bảng cấp trình ký có lớp ga-skip để Common/grid_align.js không căn phải cột số
            '.mh04-cap td.c, .mh04-cap th.c { text-align: center !important; }',
            // Cột cuối (Kết quả thực hiện, Đơn vị) không phải cột Thao tác: admin-ui-standardizer.js gắn lớp admin-actions-cell và căn giữa -> giữ căn trái
            '.mh04-cap td.admin-actions-cell, .mh04-cap th.admin-actions-cell { text-align: left !important; }',
            '.mh04-cap .kq2 { color: #475569; margin-top: 2px; white-space: pre-line; }',
            '.mh04-tn-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 28px; font-size: 13px; }',
            '.mh04-tn-grid .ktlv-l { display: block; color: #64748b; font-weight: 600; font-size: 12px; margin-bottom: 3px; }',
            '.mh04-tn-grid .ktlv-full { grid-column: 1 / -1; }',
            // [ntl] Ngày thụ lý: nhãn và giá trị trên cùng 01 dòng ("Ngày thụ lý: dd/mm/yyyy")
            '.mh04-tn-grid .mh04-inl > .ktlv-l { display: inline; font-size: 13px; margin: 0 6px 0 0; }',
            '.mh04-tn-grid .mh04-inl > .ktlv-v { display: inline; }',
            // Nhãn Loại trình dưới badge Chờ duyệt / Bị trả lại (góc phải tiêu đề màn Xem chi tiết)
            '.mh04-st-wrap { display: inline-flex; flex-direction: column; align-items: flex-end; gap: 4px; flex-shrink: 0; }',
            '.mh04-st-sub { font-size: 11.5px; font-weight: 600; color: #64748b; line-height: 1.3; text-align: right; max-width: 460px; }'
        ].join('\n');
        (document.head || document.documentElement).appendChild(s);
    }

    // Dòng tệp: icon + tên tệp + Xem file / Tải file; act: { view: fn, dl: fn } hoặc mặc định xem / tải tệp mẫu
    function fileHtml(name, act) {
        if (!name) return '<span class="ktlv-v">-</span>';
        var id = 'm4f' + (++seq);
        FILES[id] = { name: name, act: act || null };
        var ic = typeof ctvvIcon === 'function' ? ctvvIcon(name) : 'fa-solid fa-file-lines';
        return '<div class="ktlv-file" title="' + E(name) + '"><i class="' + ic + '"></i><span class="ktlv-fn">' + E(name) + '</span>'
            + '<span class="tlkt-acts">'
            + '<button type="button" data-admin-icon-normalized="1" class="tlkt-ib" title="Xem file" aria-label="Xem file" data-mh04-act="view" data-mh04-id="' + id + '"><i class="fa-solid fa-eye"></i></button>'
            + '<button type="button" data-admin-icon-normalized="1" class="tlkt-ib" title="Tải file" aria-label="Tải file" data-mh04-act="dl" data-mh04-id="' + id + '"><i class="fa-solid fa-download"></i></button>'
            + '</span></div>';
    }
    document.addEventListener('click', function (e) {
        var b = e.target && e.target.closest ? e.target.closest('[data-mh04-act]') : null;
        if (!b) return;
        e.preventDefault();
        var f = FILES[b.getAttribute('data-mh04-id')];
        if (!f) return;
        var a = b.getAttribute('data-mh04-act');
        if (f.act && typeof f.act[a] === 'function') { f.act[a](); return; }
        if (a === 'view') { if (typeof viewPhddMockFile === 'function') viewPhddMockFile(f.name); }
        else if (typeof showToast === 'function') showToast('Đang tải file ' + f.name + '.', 'success');
    });
    function field(label, v, full) { return typeof ktlvField === 'function' ? ktlvField(label, v, full) : '<div><b>' + E(label) + ':</b> ' + E(v || '-') + '</div>'; }
    function fileField(label, name, act) { return '<div class="ktlv-f ktlv-full"><span class="ktlv-l">' + E(label) + '</span>' + fileHtml(name, act) + '</div>'; }
    // Bảng tài liệu 04 cột (STT, Tên tài liệu, văn bản, File đính kèm, Thao tác); rỗng thì không hiển thị
    function docsField(label, list) { return typeof ktlvDocsField === 'function' ? ktlvDocsField(label, list) : ''; }
    function issuedOnly(list) {
        if (typeof tlktSplit === 'function') return tlktSplit(list || [], {}).issued;
        return (list || []).filter(function (d) { return d && d.scope !== 'internal'; });
    }
    function issuedDocs(label, list) { return docsField(label, issuedOnly(list)); }
    // Tài liệu ban hành kèm theo + Tài liệu không ban hành kèm theo (khối không ban hành theo quyền xem của đơn vị trình)
    function splitDocs(list, r, claim) {
        if (typeof tlktSplitRender !== 'function') return docsField('Tài liệu ban hành kèm theo', list);
        var w = W();
        var owner = (r && r.rootUnitId) || (claim && w && w.resolveAgencyUnit ? w.resolveAgencyUnit(claim.agency) : '') || '';
        return tlktSplitRender(list || [], { ownerUnit: owner }, function (rows, title) { return docsField(title, rows); });
    }
    function card(id, cls, icon, title, body) {
        return '<div class="ktlv-card' + (cls ? ' ' + cls : '') + '" id="' + id + '"><div class="ktlv-title"><i class="' + icon + '"></i> ' + E(title) + '</div><div class="ktlv-grid">' + body + '</div></div>';
    }

    // ---------- Khối Thông tin không thụ lý hồ sơ: chỉ trạng thái Không thụ lý ----------
    function ktlHtml(claim, r) {
        if (st(claim) !== 'Không thụ lý') return '';
        var a = r && r.approval && r.approval.kind === 'Không thụ lý' ? r.approval : null;
        var sd = a && a.signDoc;
        var atts = (sd && sd.attachments && sd.attachments.length ? sd.attachments : null) || claim.ktlAttachments || [];
        var method = typeof ktlvSignMethod === 'function' ? ktlvSignMethod(claim, sd) : '';
        var b = field('Lý do không thụ lý', claim.ktlReasonName, true)
            + field('Diễn giải', claim.ktlDetail, true)
            + fileField('Tệp văn bản không thụ lý đã ký', claim.signedFile || (sd && sd.signedFile) || '')
            + issuedDocs('Tài liệu ban hành kèm theo', atts)
            + field('Hình thức ký', method);
        return card('ktlvInfoBlock', '', 'fa-solid fa-circle-exclamation', 'Thông tin không thụ lý hồ sơ', b);
    }

    // ---------- Khối Thông tin chuyển cơ quan giải quyết bồi thường ----------
    // Trạng thái Đã chuyển CQGQBT (chuyển qua Chuyển CQGQBT hoặc qua Không thụ lý lý do "Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình"),
    // hoặc dữ liệu Không thụ lý với lý do này
    // Mã cơ quan, đơn vị theo tên cơ quan (khớp đúng tên trong danh sách đơn vị)
    function unitIdByName(name) {
        var n = String(name || '').trim().toLowerCase();
        if (!n) return '';
        var u = ((W() || {}).ORG_UNITS || []).find(function (x) { return x && String(x.name || '').trim().toLowerCase() === n; });
        return u ? u.id : '';
    }
    function transferHtml(claim, r) {
        var viaKtl = claim.ktlReasonCode === 'KTL_01';
        if (st(claim) !== 'Đã chuyển CQGQBT' && !(st(claim) === 'Không thụ lý' && viaKtl)) return '';
        var t = claim.transferTo || null, tr = claim.transferRequest || null;
        var w = W() || {};
        var src = Object.assign({}, tr || {}, t || {});
        var unit = t ? (w.unitName ? w.unitName(t.targetUnitId) : t.targetUnitId) : (tr ? tr.targetName : '');
        // Mã cơ quan: Mã cơ quan, đơn vị của Cơ quan tiếp nhận mới (Quản lý cơ cấu tổ chức dùng mã đơn vị làm Mã cơ quan, đơn vị)
        var maCq = (t && t.targetUnitId) || (tr && tr.targetUnitId) || (tr && unitIdByName(tr.targetName)) || '';
        var a = r && r.approval;
        var sd = a && a.signDoc;
        var doc, atts;
        if (viaKtl) {
            doc = claim.signedFile || src.signedFile || (sd && sd.signedFile) || '';
            atts = (a && a.kind === 'Không thụ lý' && sd && sd.attachments) || claim.ktlAttachments || [];
        } else {
            doc = src.signedFile || (sd && (sd.signedFile || sd.file)) || src.fileName || '';
            atts = (sd && Array.isArray(sd.attachments) && sd.attachments.length ? sd.attachments : null) || src.attachments || [];
        }
        var tlc = (Array.isArray(claim.timeline) ? claim.timeline : []).filter(function (x) { return x && /^Đã chuyển CQGQBT|^Ban hành Chuyển CQGQBT/.test(x.title || ''); }).pop();
        var ngay = dOnly(src.issuedAt) || dOnly(src.at) || dOnly(t && t.at) || dOnly(tlc && tlc.date) || '';
        var b = field('Cơ quan tiếp nhận mới', unit)
            + field('Mã cơ quan', maCq)
            + field('Ngày chuyển', ngay)
            + field('Nội dung/Căn cứ chuyển', src.content, true)
            + fileField('Văn bản chuyển CQGQBT đã ban hành', doc)
            + issuedDocs('Tài liệu ban hành kèm theo', atts);
        return card('ktlvTransferBlock', 'is-info', 'fa-solid fa-right-left', 'Thông tin chuyển cơ quan giải quyết bồi thường', b);
    }

    // ---------- Khối Thông tin xử lý và trình duyệt: Chờ duyệt / Bị trả lại, mọi Loại trình; lần trình gần nhất ----------
    function verb(action) {
        var s = String(action || '');
        if (/Từ chối|Trả lại/i.test(s)) return 'Từ chối';
        if (/Ký duyệt|Phê duyệt|Đồng ý|Ký số|Ký nháy/i.test(s)) return 'Phê duyệt';
        return s || 'Phê duyệt';
    }
    function capTableHtml(r) {
        var w = W() || {};
        var a = r.approval;
        var path = Array.isArray(a.path) ? a.path : [];
        if (!path.length) return '';
        var steps = Array.isArray(a.steps) ? a.steps : [];
        var rows = path.map(function (u, i) {
            var uid = (a.assignees || [])[i] || (steps[i] && steps[i].userId) || '';
            var usr = uid && w.getUser ? w.getUser(uid) : null;
            var name = usr ? usr.name : (uid && w.userName ? w.userName(uid) : '');
            var pos = usr ? (usr.title || '') : '';
            var leader = name ? name + (pos ? ' - ' + pos : '') : '-';
            var s = steps[i];
            var kq = '-';
            if (s) {
                // Thời điểm Lãnh đạo tại cấp đó ký duyệt / từ chối
                kq = '<div>' + E((s.at ? s.at + ' - ' : '') + verb(s.action)) + '</div>' + (s.note ? '<div class="kq2">' + E(s.note) + '</div>' : '');
            } else if (i === a.level && r.status === 'Chờ duyệt') {
                kq = '<div>Chờ phê duyệt</div>';
            }
            return '<tr><td class="c">' + (i + 1) + '</td><td>' + E(w.unitName ? w.unitName(u) : u) + '</td><td>' + E(leader) + '</td><td>' + kq + '</td></tr>';
        }).join('') + vanThuRowHtml(r);
        return '<div class="ktlv-f ktlv-full"><span class="ktlv-l">Bảng cấp trình ký</span>'
            + '<table class="mh04-cap ga-skip"><thead><tr><th class="c" style="width:64px;">Cấp</th><th>Đơn vị ký duyệt</th><th>Lãnh đạo ký duyệt</th><th style="width:34%;">Kết quả thực hiện</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
    // Phiếu trình tích "Đóng dấu cơ quan" (Ký số trên hệ thống): dòng cuối "Văn thư" của Bảng cấp trình ký - bước Văn thư ban hành sau Lãnh đạo cấp cuối
    // Đơn vị ký duyệt: Đơn vị ban hành; Lãnh đạo ký duyệt: người xử lý ban hành theo cấu hình con dấu ([Văn thư]);
    // Kết quả thực hiện: "-" (chưa tới bước) / "Chờ Văn thư ban hành" / "[thời điểm] - Trả lại" + Lý do trả lại (Văn thư trả lại: returned.vanThu) (14/12/2026)
    function vanThuRowHtml(r) {
        var w = W() || {};
        var a = r.approval || {};
        if (!(w.isDongDauVanThu ? w.isDongDauVanThu(a) : (a.tuThietLap && a.signDoc && a.signDoc.dongDau && a.signDoc.method !== 'Ký ngoài'))) return '';
        var vt = (w.choVanThuOf ? w.choVanThuOf(r) : null) || a.choVanThu || null;
        var bh = (a.signDoc && a.signDoc.banHanh) || {};
        var dv = (vt && vt.donViBanHanh) || bh.donViBanHanh || '';
        var dvTen = (vt && vt.donViBanHanhTen) || bh.donViBanHanhTen || (dv && w.unitName ? w.unitName(dv) : '');
        var pc = window.BTNN_PCKD;
        var ret = r.status === 'Bị trả lại' && r.returned && r.returned.vanThu ? r.returned : null;
        // Văn thư đã trả lại: họ và tên Văn thư trả lại; còn chờ: Văn thư xử lý của con dấu (Đơn vị văn thư hoặc họ tên tài khoản văn thư)
        var nguoi = (ret && ret.by) || (vt && vt.vanThu) || bh.vanThu || (dv && pc && pc.vanThuText ? pc.vanThuText(dv) : '');
        var kq = '-';
        if (ret) kq = '<div>' + E((ret.at ? ret.at + ' - ' : '') + 'Trả lại') + '</div>' + (ret.reason ? '<div class="kq2">' + E(ret.reason) + '</div>' : '');
        else if (vt && r.status === 'Chờ duyệt') kq = '<div>Chờ Văn thư ban hành</div>';
        return '<tr class="mh04-cap-vt"><td class="c" style="white-space:nowrap;">Văn thư</td><td>' + E(dvTen || '-') + '</td><td>' + E(nguoi || '-') + '</td><td>' + kq + '</td></tr>';
    }
    function submitDocs(r) {
        var a = r.approval || {};
        var sd = a.signDoc || {};
        if (Array.isArray(sd.attachments) && sd.attachments.length) return sd.attachments;
        if (Array.isArray(a.attachments) && a.attachments.length) return a.attachments;
        var h = (r.history || []).filter(function (x) { return /^Trình/.test(x.action || '') && Array.isArray(x.attachments); }).pop();
        return (h && h.attachments) || [];
    }
    // Họ và tên cán bộ trình; hồ sơ cán bộ chủ động phục hồi danh dự của cán bộ mẫu không có tài khoản (CB1): tên hiển thị theo hồ sơ
    function submitterName(claim, uid) {
        if (!uid) return '';
        if (claim && uid === claim.cdpdAssigneeId && claim.cdpdAssigneeName) return claim.cdpdAssigneeName;
        if (claim && uid === claim.cdpdCreatedById && claim.cdpdCreatedBy) return claim.cdpdCreatedBy;
        var w = W() || {};
        return w.userName ? w.userName(uid) : '';
    }
    // Hồ sơ đang Chờ duyệt / Bị trả lại (lần trình gần nhất)
    function pendingRec(claim, r) {
        return !!(r && r.approval && ['Chờ duyệt', 'Bị trả lại'].indexOf(r.status) >= 0 && ['Chờ duyệt', 'Bị trả lại'].indexOf(st(claim)) >= 0);
    }
    // Nội dung Thông tin trình phê duyệt; o.noHead: bỏ dòng tiêu đề con, o.act: thao tác Xem file / Tải file của Văn bản trình ký
    function wfBody(claim, r, o) {
        o = o || {};
        var w = W() || {};
        var a = r.approval;
        var lbl = w.approvalLabel ? w.approvalLabel(r) : (a.kind || '');
        var by = submitterName(claim, a.submittedBy);
        var sd = a.signDoc || {};
        var d = a.draftDoc || null;
        var docName = sd.file || (w.submittedDraftName ? w.submittedDraftName(r) : '') || (typeof ycbsDraftName === 'function' ? ycbsDraftName(r) : '')
            || (d && (d.generatedName || d.uploadedName)) || (a.kind === 'Không thụ lý' ? claim.ktlDraftFile : '') || '';
        var gen = d && d.source !== 'uploaded' && !sd.file;
        var act = o.act || (gen && r.code ? {
            view: function () { if (w.previewSubmittedDraft) w.previewSubmittedDraft(r.code); },
            dl: function () { if (w.downloadSubmittedDraft) w.downloadSubmittedDraft(r.code); }
        } : null);
        return (o.noHead ? '' : '<div class="ktlv-full mh04-sub">Thông tin trình phê duyệt' + (lbl ? ' - ' + E(lbl) : '') + '</div>')
            + field('Cán bộ trình', (by || '-') + ' - ' + (dOnly(a.submittedAt) || '-'))
            + field('Nội dung trình', a.content, true)
            // [cnl] Loại trình Cử người / Cử lại người giải quyết bồi thường: danh sách cán bộ của phiếu trình (quan_ly_boi_thuong_cnl.js)
            + (typeof window.cnlWfExtraHtml === 'function' ? window.cnlWfExtraHtml(claim, r) : '')
            + fileField('Văn bản trình ký', docName, act)
            + splitDocs(submitDocs(r), r, claim)
            + capTableHtml(r);
    }
    function wfHtml(claim, r) {
        if (!pendingRec(claim, r)) return '';
        // Loại trình phát sinh tại Tab Phục hồi danh dự: hiển thị trong Khối 1 Thông báo tổ chức phục hồi danh dự
        if (phddTabKind(r.approval.kind)) return '';
        return card('gqWfInfoBox', 'is-info', 'fa-solid fa-sitemap', 'Thông tin xử lý và trình duyệt', wfBody(claim, r));
    }
    // Khối 1 Thông báo tổ chức phục hồi danh dự (quan_ly_boi_thuong_ctvv.js): phần Thông tin trình phê duyệt khi hồ sơ Chờ duyệt / Bị trả lại
    // với Loại trình phát sinh tại Tab Phục hồi danh dự
    window.mh04PhddWf = function (claim, o) {
        var r = rec(claim);
        if (!pendingRec(claim, r) || !phddTabKind(r.approval.kind)) return '';
        css();
        return '<div class="ktlv-grid">' + wfBody(claim, r, Object.assign({ noHead: true }, o || {})) + '</div>';
    };
    window.mh04SubmitterName = submitterName;

    // Dựng lại 04 khối đầu Tab 2 (Lý do bị trả lại giữ khối có sẵn)
    function renderPre(claim) {
        var tab = el('detailTabXuLy');
        if (!tab) return;
        var box = el('mh05Tab2Pre');
        if (!box) {
            box = document.createElement('div');
            box.id = 'mh05Tab2Pre';
            tab.insertBefore(box, tab.firstChild);
        }
        var ret = el('gqReturnedBlock');
        PRE_OLD.forEach(function (id) { var x = el(id); if (x) x.remove(); });
        var r = rec(claim);
        if (ret) {
            // Bị trả lại Loại trình phát sinh tại Tab Phục hồi danh dự: Lý do bị trả lại hiển thị trong Khối 1 Thông báo tổ chức phục hồi danh dự
            if (r && r.status === 'Bị trả lại' && r.returned && phddTabKind(r.returned.kind || (r.approval && r.approval.kind))) hide(ret);
            else box.appendChild(ret);
        }
        css();
        var html = ktlHtml(claim, r) + transferHtml(claim, r) + wfHtml(claim, r);
        if (html) box.insertAdjacentHTML('beforeend', html);
    }

    // ---------- Khối Tiếp nhận và Thụ lý hồ sơ ----------
    function fromCuNguoi(claim) {
        if (typeof gqnlIsFromCuNguoi === 'function' && gqnlIsFromCuNguoi(claim)) return true;
        return PHDD_ST.indexOf(st(claim)) >= 0;
    }
    // Quyết định cử người giải quyết bồi thường đã ký (không tính bản đang trình / bị trả lại)
    function qdSigned(claim) {
        if (typeof gqfxIsCngPending === 'function' && gqfxIsCngPending(claim)) return false;
        if (st(claim) === 'Cử người giải quyết bồi thường') return false;
        var off = typeof getClaimAppointedOfficers === 'function' ? getClaimAppointedOfficers(claim) : (claim.appointedOfficers || []);
        return !!claim.qdCuNguoi || off.length > 0;
    }
    // Ngày thụ lý: ngày ký Thông báo thụ lý hồ sơ (cả khi hồ sơ đang trình Quyết định cử người giải quyết bồi thường)
    function ngayThuLy(claim) {
        if (typeof gqfxNgayThuLy === 'function') { var v = gqfxNgayThuLy(claim); if (v && v !== '-') return v; }
        var tb = claim.thongBaoThuLy || {};
        var r = rec(claim);
        var h = (r && Array.isArray(r.history) ? r.history.slice().reverse() : []).find(function (x) {
            return x && (x.action === 'Ký duyệt' || x.action === 'Phê duyệt') && x.kind === 'Tiếp nhận hồ sơ' && /cấp cuối/.test(x.note || '');
        });
        var tl = (Array.isArray(claim.timeline) ? claim.timeline : []).find(function (t) { return t && /Thông báo thụ lý/i.test(t.title || ''); });
        return dOnly(tb.issuedAt) || (h && dOnly(h.at)) || dOnly(tb.ngay) || (tl && dOnly(tl.date)) || '-';
    }
    function renderTn(claim) {
        var box = el('gqfxTnInfo');
        if (!box) return;
        css();
        var id = String(claim.id);
        var tb = claim.thongBaoThuLy || null;
        // Thông báo thụ lý sinh trên hệ thống: mở văn bản; tệp mẫu: xem / tải tệp mẫu
        var tbAct = tb && tb.bodyHtml && typeof gqOpenThuLyNotice === 'function'
            ? { view: function () { gqOpenThuLyNotice(id); }, dl: function () { gqOpenThuLyNotice(id, true); } } : null;
        var h = '<div class="mh04-tn-grid">'
            + '<div class="ktlv-f ktlv-full mh04-inl"><span class="ktlv-l">Ngày thụ lý:</span><span class="ktlv-v">' + E(ngayThuLy(claim)) + '</span></div>'
            + fileField('Văn bản Thông báo thụ lý', tb ? tb.fileName : '', tbAct)
            + (tb ? issuedDocs('Tài liệu ban hành kèm theo', tb.attachments || []) : '');
        // Vụ việc Chỉ yêu cầu phục hồi danh dự (mọi hồ sơ, kể cả dữ liệu mẫu cũ): không có Quyết định cử người giải quyết bồi thường
        var honor = onlyPhdd(claim);
        if (qdSigned(claim) && !honor) {
            var qd = claim.qdCuNguoi || null;
            var list = (qd && Array.isArray(qd.officers) && qd.officers.length) ? qd.officers : (typeof getClaimAppointedOfficers === 'function' ? getClaimAppointedOfficers(claim) : []);
            var rows = list.map(function (o, i) { return '<tr><td class="c">' + (i + 1) + '</td><td>' + E(o.name || '-') + '</td><td>' + E(o.position || '-') + '</td><td>' + E(o.unit || '-') + '</td></tr>'; }).join('')
                || '<tr><td colspan="4" class="c" style="color:#94a3b8;">-</td></tr>';
            var f = typeof gqfxQdFile === 'function' ? gqfxQdFile(claim) : null;
            var qdAct = { view: function () { if (typeof gqfxOpenQdFile === 'function') gqfxOpenQdFile(id); }, dl: function () { if (typeof gqfxOpenQdFile === 'function') gqfxOpenQdFile(id, true); } };
            h += '<div class="ktlv-f ktlv-full"><span class="ktlv-l">Cán bộ được cử giải quyết</span>'
                + '<table class="mh04-cap" id="gqfxCbTable"><thead><tr><th class="c" style="width:50px;">STT</th><th>Họ và tên</th><th>Chức vụ</th><th>Đơn vị</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
                // [cnl] Cán bộ thực hiện phục hồi danh dự (vụ việc Yêu cầu cả hai, theo Quyết định cử người) ngay sau Cán bộ được cử giải quyết
                + (typeof window.cnlTnPhddHtml === 'function' ? window.cnlTnPhddHtml(claim) : '')
                + fileField('Quyết định cử người giải quyết bồi thường', f ? f.name : '', qdAct)
                + (qd ? issuedDocs('Tài liệu ban hành kèm theo', qd.attachments || []) : '');
        }
        // Vụ việc Chỉ yêu cầu phục hồi danh dự: dòng tiêu đề nhỏ Cử người phục hồi danh dự (Ngày cử người, Cán bộ thực hiện phục hồi danh dự có cột Vai trò, Ý kiến chỉ đạo)
        if (honor) h += honorCuNguoiHtml(claim);
        box.innerHTML = h + '</div>';
        ['detThulyRejectBlock', 'thulyEditBlock'].forEach(function (x) { var e = el(x); if (e) e.style.display = 'none'; });
    }

    // ---------- Khối Phê duyệt chủ động phục hồi danh dự (thay khối Tiếp nhận và Thụ lý hồ sơ của hồ sơ cán bộ chủ động phục hồi danh dự) ----------
    // Hiển thị từ khi Lãnh đạo phê duyệt cấp cuối (Ký số) hoặc cán bộ ban hành văn bản Ký ngoài: trạng thái Cử người phục hồi danh dự trở đi
    function cdpdApproved(claim) {
        var d = claim.cdpdDoc || {};
        var r = rec(claim);
        // Hồ sơ luồng đã sang bước Cử người phục hồi danh dự (có đơn vị phân công phục hồi danh dự): kể cả khi đang trình Thông báo tổ chức thực hiện phục hồi danh dự
        return d.state === 'Đã phê duyệt' || d.state === 'Đã ban hành' || !!(r && r.phddUnitId) || PHDD_ST.indexOf(st(claim)) >= 0 || st(claim) === 'Hoàn thành';
    }
    // Lượt Cử người phục hồi danh dự đã giao cán bộ (Hình thức Chuyển chuyên viên phụ trách trực tiếp, hoặc cấp cuối của luồng Phân công)
    function cdpdOfficerRoute(r) {
        var l = (r && Array.isArray(r.phddRoutes)) ? r.phddRoutes : [];
        for (var i = l.length - 1; i >= 0; i--) if (l[i] && l[i].type === 'officer') return l[i];
        return null;
    }
    // Danh sách cán bộ của 01 lượt Cử người phục hồi danh dự: dòng đầu Cán bộ chủ trì, các dòng sau Cán bộ phối hợp; Chức vụ, Đơn vị theo tài khoản
    function routeOfficers(rt, claim) {
        var w = W() || {};
        var one = function (uid, role) {
            var u = w.getUser ? w.getUser(uid) : null;
            // Cán bộ mẫu CB1 (tài khoản luồng canbonv): tên theo hồ sơ
            var name = claim && typeof cnlUserName === 'function' ? cnlUserName(uid, claim) : '';
            return { name: name || (u ? u.name : (w.userName ? w.userName(uid) : uid)), pos: u ? (u.title || '') : '', unit: u && w.unitName ? w.unitName(u.unitId) : '', role: role };
        };
        return [one(rt.chuTri, 'Cán bộ chủ trì')].concat((rt.phoiHop || []).map(function (x) { return one(x, 'Cán bộ phối hợp'); }));
    }
    // Dòng tiêu đề nhỏ Cử người phục hồi danh dự: Ngày cử người, Cán bộ thực hiện phục hồi danh dự (cột Vai trò), Ý kiến chỉ đạo.
    // Dùng chung: Khối Phê duyệt chủ động phục hồi danh dự và Khối Tiếp nhận và Thụ lý hồ sơ của vụ việc Chỉ yêu cầu phục hồi danh dự
    function cuNguoiPhddHtml(list, ngay, note, tableId) {
        var rows = list.map(function (o, i) {
            return '<tr><td class="c">' + (i + 1) + '</td><td>' + E(o.name || '-') + '</td><td>' + E(o.pos || '-') + '</td><td>' + E(o.unit || '-') + '</td><td>' + E(o.role) + '</td></tr>';
        }).join('');
        return '<div class="ktlv-full mh04-sub">Cử người phục hồi danh dự</div>'
            + field('Ngày cử người', ngay || '-')
            + '<div class="ktlv-f ktlv-full"><span class="ktlv-l">Cán bộ thực hiện phục hồi danh dự</span>'
            + '<table class="mh04-cap ga-skip" id="' + tableId + '"><thead><tr><th class="c" style="width:50px;">STT</th><th>Họ và tên</th><th>Chức vụ</th><th>Đơn vị</th><th>Vai trò</th></tr></thead><tbody>' + rows + '</tbody></table></div>'
            + field('Ý kiến chỉ đạo', note || '-', true);
    }
    // Vụ việc Chỉ yêu cầu phục hồi danh dự: lượt Cử người phục hồi danh dự gần nhất (Hình thức Chuyển chuyên viên phụ trách trực tiếp);
    // không hiển thị khi hồ sơ đang ở Cử người phục hồi danh dự (chưa giao cán bộ hoặc đã thu hồi).
    // Dữ liệu mẫu cũ chưa có lượt cử người trên luồng: lấy cán bộ được giao của hồ sơ (dòng đầu là Cán bộ chủ trì), Ngày cử người theo ngày thụ lý
    function honorCuNguoiHtml(claim) {
        var r = rec(claim);
        if (st(claim) === 'Cử người phục hồi danh dự' || (r && r.status === 'Cử người phục hồi danh dự')) return '';
        var rt = cdpdOfficerRoute(r);
        if (rt && rt.chuTri) return cuNguoiPhddHtml(routeOfficers(rt, claim), dOnly(rt.at), rt.note, 'mh04PhddCbTable');
        var off = typeof getClaimAppointedOfficers === 'function' ? getClaimAppointedOfficers(claim) : (claim.appointedOfficers || []);
        if (!off.length) return '';
        var list = off.map(function (o, i) { return { name: o.name, pos: o.position || '', unit: o.unit || '', role: i ? 'Cán bộ phối hợp' : 'Cán bộ chủ trì' }; });
        return cuNguoiPhddHtml(list, dOnly(off[0].appointedAt) || ngayThuLy(claim), claim.phddAssignNote, 'mh04PhddCbTable');
    }
    function renderCdpd(claim) {
        var box = el('gqfxTnInfo');
        if (!box) return;
        css();
        var r = rec(claim);
        var d = claim.cdpdDoc || {};
        var a = r && r.approval && r.approval.kind === 'Chủ động phục hồi danh dự' ? r.approval : null;
        var sd = (a && a.signDoc) || {};
        var steps = a && Array.isArray(a.steps) ? a.steps : [];
        var last = steps.length ? steps[steps.length - 1] : null;
        var tl = (Array.isArray(claim.timeline) ? claim.timeline : []).filter(function (t) { return t && /Phê duyệt chủ động phục hồi danh dự|Ký duyệt/.test(t.title || ''); }).pop();
        var ngay = dOnly(d.issuedAt) || (last && dOnly(last.at)) || (tl && dOnly(tl.date)) || '-';
        var file = d.signedFile || (d.signFile ? String(d.signFile).replace(/\.[^.]+$/, '') + '_da_ky.pdf' : '') || (sd.file ? String(sd.file).replace(/\.[^.]+$/, '') + '_da_ky.pdf' : '');
        var atts = (Array.isArray(d.attachments) && d.attachments.length ? d.attachments : null) || sd.attachments || [];
        var h = '<div class="mh04-tn-grid">'
            + field('Ngày phê duyệt', ngay)
            + fileField('Văn bản Phê duyệt chủ động phục hồi danh dự đã ký', file)
            + issuedDocs('Tài liệu ban hành kèm theo', atts);
        var rt = cdpdOfficerRoute(r);
        if (rt && rt.chuTri) {
            var list = routeOfficers(rt);
            // Cán bộ mẫu không có tài khoản (CB1): tên hiển thị theo hồ sơ
            if (claim.cdpdAssigneeName && claim.cdpdAssigneeId === rt.chuTri) list[0].name = claim.cdpdAssigneeName;
            h += cuNguoiPhddHtml(list, dOnly(rt.at), rt.note, 'mh04CdpdCbTable');
        }
        box.innerHTML = h + '</div>';
        ['detThulyRejectBlock', 'thulyEditBlock'].forEach(function (x) { var e = el(x); if (e) e.style.display = 'none'; });
    }

    function setTitle(it, title) {
        var sp = it && it.querySelector('.accordion-header > span');
        if (!sp) return;
        if (sp.dataset.mh04Orig === undefined) sp.dataset.mh04Orig = sp.textContent.replace(/^\s*\d+\.\s*/, '');
        sp.textContent = (sp.textContent.match(/^\s*\d+\.\s*/) || [''])[0] + title;
    }
    function hide(it) { if (it && it.style.display !== 'none') { it.style.display = 'none'; it.setAttribute('data-mh04-hidden', '1'); } }
    function show(it, on) { if (!it) return; if (on) { it.style.display = 'block'; it.removeAttribute('data-mh04-hidden'); } else hide(it); }
    function renumber() {
        var n = 0;
        var kq = el('detailSubTabKqXl');
        if (!kq) return;
        Array.prototype.forEach.call(kq.children, function (x) {
            if (!x.classList.contains('accordion-item') || x.style.display === 'none') return;
            var sp = x.querySelector('.accordion-header > span');
            if (sp && /^\s*\d+\.\s/.test(sp.textContent)) sp.textContent = sp.textContent.replace(/^\s*\d+\.\s*/, (++n) + '. ');
        });
    }
    function hasYcbsHistory(claim) {
        var a = typeof kqbsLogs === 'function' ? kqbsLogs(claim).length : (Array.isArray(claim.bosungLogs) ? claim.bosungLogs.length : 0);
        var b = typeof kqbsEntries === 'function' ? kqbsEntries(claim).length : 0;
        return a + b > 0;
    }

    // Trả thứ tự / tiêu đề / hiển thị gốc trước khi các script khác dựng lại màn (dùng chung cho MH03)
    function restore() {
        var kq = el('detailSubTabKqXl');
        var tl = accItem('thuly'), bs = accItem('bosung');
        if (kq && tl && bs && bs.nextElementSibling === tl) kq.insertBefore(tl, bs);
        if (tl) {
            var sp = tl.querySelector('.accordion-header > span');
            if (sp && sp.dataset.mh04Orig !== undefined) sp.textContent = (sp.textContent.match(/^\s*\d+\.\s*/) || ['1. '])[0] + sp.dataset.mh04Orig;
        }
        document.querySelectorAll('[data-mh04-hidden="1"]').forEach(function (x) { x.style.display = ''; x.removeAttribute('data-mh04-hidden'); });
    }

    // Nhãn Loại trình (dòng chữ nhỏ) dưới badge "Chờ duyệt" / "Bị trả lại" ở góc phải tiêu đề màn: giống dòng chữ nhỏ ở cột Trạng thái của lưới (không kèm cấp duyệt)
    function statusSub(claim) {
        var b = el('caseDetailStatusBadge');
        if (!b) return;
        var old = el('mh04StSub');
        if (old) old.remove();
        var r = rec(claim), w = W();
        var bt = b.textContent || '';
        var lbl = r && r.approval && ((r.status === 'Chờ duyệt' && /Chờ duyệt/.test(bt)) || (r.status === 'Bị trả lại' && /Bị trả lại/.test(bt))) && w && w.approvalLabel ? w.approvalLabel(r) : '';
        var wrap = b.parentNode;
        if (!lbl) {
            // Không có nhãn: trả badge (và nhãn khác cùng chỗ) về vị trí gốc
            if (wrap.classList.contains('mh04-st-wrap')) {
                while (wrap.firstChild) wrap.parentNode.insertBefore(wrap.firstChild, wrap);
                wrap.remove();
            }
            return;
        }
        if (!wrap.classList.contains('mh04-st-wrap')) {
            wrap = document.createElement('span');
            wrap.className = 'mh04-st-wrap';
            b.parentNode.insertBefore(wrap, b);
            wrap.appendChild(b);
        }
        var s = document.createElement('span');
        s.id = 'mh04StSub';
        s.className = 'mh04-st-sub';
        s.title = 'Loại trình';
        s.textContent = lbl;
        wrap.appendChild(s);
    }

    function apply(claim) {
        var t1 = el('detailTab1Btn'), t2 = el('detailTab2Btn'), t3 = el('detailTab3Btn');
        css();
        statusSub(claim);
        var phddView = typeof isPhddStarted === 'function' && isPhddStarted(claim);
        // 1. Tab
        if (t1) t1.style.display = 'inline-block';
        if (t2) t2.style.display = 'inline-block';
        if (t3) t3.style.display = kind(claim) !== 'money' ? 'inline-block' : 'none';
        if (t3 && t3.style.display === 'none' && typeof activeDetailTab !== 'undefined' && activeDetailTab === 'phuc-hoi' && typeof switchDetailTab === 'function') switchDetailTab('chung');
        // 2. Khối đầu Tab 2
        renderPre(claim);
        // 3. Khối theo bước
        var kq = el('detailSubTabKqXl');
        var tl = accItem('thuly'), bs = accItem('bosung');
        if (phddView) {
            // Màn vụ việc phục hồi danh dự không dựng Tab 2: dựng các khối của Tab 2 cho vụ việc đang xem
            if (typeof kqbsRender === 'function') { try { kqbsRender(claim); } catch (e) { /* mockup */ } }
            if (typeof renderKqxlTimeline === 'function') { try { renderKqxlTimeline(claim); } catch (e) { /* mockup */ } }
        }
        if (kq && tl && bs && tl.nextElementSibling === bs) kq.insertBefore(bs, tl);
        // Lịch sử Yêu cầu bổ sung: vụ việc Yêu cầu bổ sung hoặc đã có lịch sử yêu cầu bổ sung
        var showBs = st(claim) === 'Yêu cầu bổ sung' || hasYcbsHistory(claim);
        show(bs, showBs);
        // Hồ sơ Chờ duyệt Loại trình Yêu cầu bổ sung: thông tin đang trình ở Khối Thông tin xử lý và trình duyệt;
        // [ycbs-cd2] khối gồm Thông tin yêu cầu bổ sung hồ sơ (lần đã gửi người yêu cầu bồi thường) và Danh sách các lần bổ sung
        if (showBs && typeof ycbsPendingRec === 'function' && ycbsPendingRec(claim) && typeof kqbsLogsHtml === 'function') {
            var read = el('bosungReadBlock');
            if (read) read.innerHTML = (typeof ycbsIssuedInfoHtml === 'function' ? ycbsIssuedInfoHtml(claim) : '') + kqbsLogsHtml(claim);
        }
        if (isCdpd(claim)) {
            // Hồ sơ cán bộ chủ động phục hồi danh dự: không có Tiếp nhận và Thụ lý hồ sơ; khối Phê duyệt chủ động phục hồi danh dự từ khi Lãnh đạo phê duyệt
            var showCd = cdpdApproved(claim);
            show(tl, showCd);
            if (showCd) renderCdpd(claim);
            setTitle(tl, CDPD_TITLE);
        } else {
            // Tiếp nhận và Thụ lý hồ sơ: từ Cử người giải quyết bồi thường trở đi
            var showTn = fromCuNguoi(claim);
            show(tl, showTn);
            if (showTn) renderTn(claim);
            setTitle(tl, TN_TITLE);
        }
        // Vụ việc chỉ yêu cầu phục hồi danh dự: không hiển thị các khối giải quyết bồi thường bằng tiền
        if (onlyPhdd(claim) || phddView) STEP_MONEY.forEach(function (id) { hide(accItem(id)); });
        renumber();
    }

    // ---------- Dữ liệu giả lập: tài liệu ban hành kèm theo / không ban hành kèm theo ----------
    // Chỉ bổ sung khi bản ghi chưa có dữ liệu cùng loại; không sửa dữ liệu đã có.
    var SEED_V = 'mh04-20261210';
    function doc(name, file, size, scope) { return { name: name, file: { id: '', name: file, size: size }, scope: scope }; }
    function hasScope(list, scope) { return (list || []).some(function (d) { return d && d.scope === scope; }); }
    function addIssued(list, docs) { return hasScope(list, 'issued') ? list : (Array.isArray(list) ? list : []).concat(docs); }
    var SEED_KTL = ['BT-2026-009', 'BT-2026-411', 'BT-2026-412'];
    var SEED_KTL_CHUYEN = ['BT-2026-065', 'BT-2026-410'];
    var SEED_TN = ['BT-2026-025', 'BT-2026-409', 'BT-2026-501', 'BT-2026-504', 'BT-2026-603', 'BT-2026-604', 'BT-2026-605', 'BT-2026-606'];
    // Mã cơ quan tiếp nhận mới của hồ sơ mẫu chỉ có tên cơ quan (tên không khớp danh sách đơn vị)
    var MA_CQ_MAU = { 'BT-2026-409': 'THADS-HN', 'BT-2026-410': 'CA-VH' };
    // Vụ việc đã từng Yêu cầu bổ sung (01 lần yêu cầu bổ sung Ký số, 01 lần bổ sung), sau đó được thụ lý:
    // BT-2026-503 đang Xác minh thiệt hại; BT-2026-061 Chỉ yêu cầu phục hồi danh dự, đang phục hồi danh dự;
    // BT-2026-019 đang Chờ duyệt Loại trình Yêu cầu bổ sung lần 2 (lần 1 đã gửi, đã bổ sung) - cán bộ Nguyễn Văn Chuyên Viên
    var SEED_YCBS = {
        'BT-2026-503': {
            reason: 'Đề nghị bổ sung bản sao Quyết định đình chỉ điều tra có chứng thực và giấy tờ chứng minh thu nhập thực tế bị mất trong thời gian bị tạm giữ.',
            kq: 'Người yêu cầu bồi thường đã nộp bổ sung bản sao Quyết định đình chỉ điều tra có chứng thực và bảng lương 06 tháng trước thời điểm bị tạm giữ.',
            docs: [['Bản sao Quyết định đình chỉ điều tra có chứng thực', 'Ban_sao_QD_dinh_chi_dieu_tra_', '412 KB'],
                   ['Bảng lương 06 tháng có xác nhận của đơn vị', 'Bang_luong_06_thang_', '186 KB']]
        },
        'BT-2026-019': {
            reason: 'Đề nghị bổ sung bản sao Quyết định hủy Quyết định xử phạt vi phạm hành chính có chứng thực và hóa đơn, chứng từ chứng minh thiệt hại tài sản.',
            kq: 'Người yêu cầu bồi thường đã nộp bổ sung bản sao Quyết định hủy Quyết định xử phạt có chứng thực; chưa nộp hóa đơn, chứng từ chứng minh thiệt hại tài sản.',
            docs: [['Bản sao Quyết định hủy Quyết định xử phạt có chứng thực', 'Ban_sao_QD_huy_QD_xu_phat_', '358 KB']]
        },
        'BT-2026-061': {
            reason: 'Đề nghị bổ sung bản sao Bản án tuyên không phạm tội có chứng thực và văn bản nêu rõ hình thức phục hồi danh dự đề nghị.',
            kq: 'Người yêu cầu đã nộp bổ sung bản sao Bản án có chứng thực và văn bản đề nghị tổ chức trực tiếp xin lỗi, cải chính công khai tại nơi cư trú.',
            docs: [['Bản sao Bản án có chứng thực', 'Ban_sao_ban_an_', '538 KB'],
                   ['Văn bản đề nghị hình thức phục hồi danh dự', 'Van_ban_de_nghi_hinh_thuc_PHDD_', '94 KB']]
        }
    };
    function seedYcbs(c) {
        var o = SEED_YCBS[c.code];
        if (!o || c.mh04Ycbs === SEED_V) return;
        c.mh04Ycbs = SEED_V;
        var log = Array.isArray(c.rejectionLog) ? c.rejectionLog : [];
        if (log.some(function (l) { return l && l.action === 'Yêu cầu bổ sung'; }) || hasYcbsHistory(c)) return; // đã có dữ liệu: không ghi đè
        var code = c.code, ng = dOnly(c.date) || dOnly(c.receivedDate) || '';
        var off0 = (typeof getClaimAppointedOfficers === 'function' ? getClaimAppointedOfficers(c) : c.appointedOfficers) || [];
        var off = c.officer || (off0[0] && off0[0].name) || 'Nguyễn Văn Chuyên Viên';
        var ycAt = ng + ' 09:15', bsAt = ng + ' 15:40';
        c.rejectionLog = log.concat([{
            date: ycAt, officer: off, action: 'Yêu cầu bổ sung', reason: o.reason, method: 'Ký số',
            file: 'Mau_03_BTNN_Yeu_cau_bo_sung_' + code + '_da_ky.pdf',
            attachments: [doc('Danh mục giấy tờ, tài liệu cần bổ sung', 'Danh_muc_tai_lieu_can_bo_sung_' + code + '.pdf', '96 KB', 'issued')]
        }]);
        c.bosungKetQua = [{ content: o.kq, files: o.docs.map(function (d) { return doc(d[0], d[1] + code + '.pdf', d[2], 'issued'); }), at: bsAt, by: off, reqDate: ycAt }];
        // Lịch sử xử lý: sau dòng Tiếp nhận hồ sơ
        if (!Array.isArray(c.timeline)) c.timeline = [];
        var i = c.timeline.findIndex(function (t) { return t && /^Tiếp nhận hồ sơ$/.test(t.title || ''); });
        c.timeline.splice(i < 0 ? 0 : i + 1, 0,
            { title: 'Yêu cầu bổ sung hồ sơ', date: ng, desc: 'Ban hành Thông báo yêu cầu bổ sung hồ sơ (Ký số): ' + o.reason + ' Hồ sơ chuyển sang trạng thái [Yêu cầu bổ sung].', status: 'completed' },
            { title: 'Cập nhật kết quả bổ sung', date: ng, desc: 'Cán bộ ' + off + ' hoàn thành bổ sung: ' + o.docs.length + ' tài liệu bổ sung; kết quả bổ sung: ' + o.kq.replace(/[.\s]+$/, '') + '.', status: 'completed' });
    }
    // Hồ sơ cán bộ chủ động phục hồi danh dự:
    // - bỏ Thông báo thụ lý giả do bản giả lập trước (mh04-20261210) gắn nhầm (tệp Thong_bao_thu_ly_<mã>.pdf);
    // - văn bản Phê duyệt chủ động phục hồi danh dự đã phê duyệt / ban hành: 01 tài liệu ban hành kèm theo nếu chưa có
    var SEED_CDPD = 'mh04-cdpd-20261210';
    function seedCdpd(c) {
        var tb = c.thongBaoThuLy;
        if (tb && tb.fileName === 'Thong_bao_thu_ly_' + c.code + '.pdf' && !tb.bodyHtml) delete c.thongBaoThuLy;
        if (c.mh04Cdpd === SEED_CDPD) return;
        var d = c.cdpdDoc;
        if (!d || !cdpdApproved(c)) return;
        c.mh04Cdpd = SEED_CDPD;
        d.attachments = addIssued(d.attachments, [doc('Bản sao văn bản làm căn cứ phục hồi danh dự', 'Ban_sao_van_ban_can_cu_PHDD_' + c.code + '.pdf', '268 KB', 'issued')]);
    }
    // Thông báo tổ chức thực hiện phục hồi danh dự đã ban hành: 01 tài liệu ban hành kèm theo nếu chưa có
    var SEED_M26 = 'mh04-m26-20261210';
    function seedM26(c) {
        var m = c.ctvvM26;
        if (!m || m.state !== 'Đã ban hành' || c.mh04M26 === SEED_M26) return;
        c.mh04M26 = SEED_M26;
        m.attachments = addIssued(m.attachments, [doc('Kế hoạch tổ chức thực hiện phục hồi danh dự', 'Ke_hoach_to_chuc_PHDD_' + (c.code || c.id) + '.pdf', '118 KB', 'issued')]);
    }
    function seedClaims() {
        ((typeof claimsList !== 'undefined' && claimsList) || []).forEach(function (c) {
            var trq = c && c.transferRequest;
            if (trq && !trq.targetUnitId && !(c.transferTo && c.transferTo.targetUnitId)) {
                var ma = unitIdByName(trq.targetName) || MA_CQ_MAU[c.code];
                if (ma) trq.targetUnitId = ma;
            }
        });
        ((typeof claimsList !== 'undefined' && claimsList) || []).forEach(function (c) {
            if (c && SEED_YCBS[c.code]) { try { seedYcbs(c); } catch (e) { console.warn('[mh04] seedYcbs', e); } }
            if (c && isCdpd(c)) { try { seedCdpd(c); } catch (e) { console.warn('[mh04] seedCdpd', e); } }
            if (c && c.ctvvM26) { try { seedM26(c); } catch (e) { console.warn('[mh04] seedM26', e); } }
            if (!c || c.mh04Seed === SEED_V) return;
            c.mh04Seed = SEED_V;
            var code = c.code || c.id, s = st(c);
            // Thông báo không thụ lý đã ban hành (Không thụ lý, hoặc Đã chuyển CQGQBT qua Không thụ lý)
            var ktl = s === 'Không thụ lý' || (s === 'Đã chuyển CQGQBT' && c.ktlReasonCode === 'KTL_01');
            if (ktl && !c.signedFile) c.signedFile = 'Mau_04_BTNN_Thong_bao_khong_thu_ly_' + code + '_da_ky.pdf';
            if (ktl && (SEED_KTL.indexOf(code) >= 0 || SEED_KTL_CHUYEN.indexOf(code) >= 0)) {
                c.ktlAttachments = addIssued(c.ktlAttachments, SEED_KTL_CHUYEN.indexOf(code) >= 0
                    ? [doc('Biên bản giao nhận hồ sơ yêu cầu bồi thường', 'Bien_ban_giao_nhan_ho_so_' + code + '.pdf', '138 KB', 'issued'),
                       doc('Bản sao hồ sơ yêu cầu bồi thường', 'Ban_sao_ho_so_yeu_cau_boi_thuong_' + code + '.pdf', '1.2 MB', 'issued')]
                    : [doc('Bản sao văn bản làm căn cứ yêu cầu bồi thường', 'Ban_sao_van_ban_can_cu_' + code + '.pdf', '212 KB', 'issued'),
                       doc('Danh mục tài liệu trả lại người yêu cầu bồi thường', 'Danh_muc_tai_lieu_tra_lai_' + code + '.pdf', '86 KB', 'issued')]);
            }
            // Văn bản chuyển CQGQBT đã ban hành
            if (s === 'Đã chuyển CQGQBT' && c.ktlReasonCode !== 'KTL_01' && c.transferRequest) {
                var tr = c.transferRequest;
                if (!tr.signedFile) tr.signedFile = 'Van_ban_chuyen_ho_so_' + code + '_da_ky.pdf';
                tr.attachments = addIssued(tr.attachments, [
                    doc('Biên bản giao nhận hồ sơ yêu cầu bồi thường', 'Bien_ban_giao_nhan_ho_so_' + code + '.pdf', '138 KB', 'issued'),
                    doc('Bản sao hồ sơ yêu cầu bồi thường', 'Ban_sao_ho_so_yeu_cau_boi_thuong_' + code + '.pdf', '1.2 MB', 'issued')]);
            }
            // Hồ sơ từ Cử người giải quyết bồi thường trở đi đã ban hành Thông báo thụ lý: dữ liệu mẫu còn thiếu thì bổ sung tệp / ngày ban hành
            // (hồ sơ cán bộ chủ động phục hồi danh dự không thụ lý: không bổ sung)
            if (fromCuNguoi(c) && !isCdpd(c)) {
                var ng = dOnly(c.date);
                if (!c.thongBaoThuLy) c.thongBaoThuLy = { signingMethod: 'Ký số', issuedAt: ng, ngay: ng, soKyHieu: '', fileName: 'Thong_bao_thu_ly_' + code + '.pdf' };
                else if (!dOnly(c.thongBaoThuLy.issuedAt) && !dOnly(c.thongBaoThuLy.ngay) && ngayThuLy(c) === '-') c.thongBaoThuLy.issuedAt = ng;
            }
            // Thông báo thụ lý, Quyết định cử người giải quyết bồi thường
            if (SEED_TN.indexOf(code) >= 0) {
                if (c.thongBaoThuLy) c.thongBaoThuLy.attachments = addIssued(c.thongBaoThuLy.attachments, [
                    doc('Phụ lục danh mục tài liệu đã tiếp nhận', 'Phu_luc_danh_muc_tai_lieu_' + code + '.pdf', '74 KB', 'issued')]);
                if (c.qdCuNguoi) c.qdCuNguoi.attachments = addIssued(c.qdCuNguoi.attachments, [
                    doc('Danh sách cán bộ được cử giải quyết bồi thường', 'Danh_sach_can_bo_duoc_cu_' + code + '.pdf', '58 KB', 'issued'),
                    doc('Kế hoạch giải quyết yêu cầu bồi thường', 'Ke_hoach_giai_quyet_' + code + '.pdf', '102 KB', 'issued')]);
            }
        });
    }
    // Phiếu trình Chờ duyệt / Bị trả lại: văn bản trình ký + 01 tài liệu ban hành kèm theo + 01 tài liệu không ban hành kèm theo
    var WF_DOCS = {
        'Tiếp nhận hồ sơ': ['Mau_04_BTNN_Thong_bao_thu_ly_', 'Phụ lục danh mục tài liệu đã tiếp nhận', 'Phiếu đề xuất thụ lý hồ sơ yêu cầu bồi thường'],
        'Yêu cầu bổ sung': ['Mau_03_BTNN_Yeu_cau_bo_sung_', 'Danh mục giấy tờ, tài liệu cần bổ sung', 'Phiếu đề xuất yêu cầu bổ sung hồ sơ'],
        'Không thụ lý': ['Mau_04_BTNN_Thong_bao_khong_thu_ly_', 'Bản sao văn bản làm căn cứ yêu cầu bồi thường', 'Tờ trình đề xuất không thụ lý hồ sơ'],
        'Cử người giải quyết bồi thường': ['Mau_06_BTNN_QD_cu_nguoi_giai_quyet_', 'Danh sách cán bộ được cử giải quyết bồi thường', 'Tờ trình đề xuất cử người giải quyết bồi thường'],
        'Chuyển CQGQBT': ['Van_ban_chuyen_ho_so_', 'Biên bản giao nhận hồ sơ yêu cầu bồi thường', 'Tờ trình đề xuất chuyển hồ sơ'],
        'Hoãn giải quyết bồi thường': ['QD_hoan_giai_quyet_', 'Văn bản đề nghị hoãn của người yêu cầu bồi thường', 'Tờ trình đề xuất hoãn giải quyết bồi thường'],
        'Tạm đình chỉ giải quyết bồi thường': ['QD_tam_dinh_chi_giai_quyet_', 'Thông báo thụ lý vụ án có liên quan', 'Tờ trình đề xuất tạm đình chỉ giải quyết bồi thường'],
        'Tiếp tục giải quyết bồi thường': ['QD_tiep_tuc_giai_quyet_', 'Văn bản xác nhận lý do hoãn, tạm đình chỉ đã hết', 'Tờ trình đề xuất tiếp tục giải quyết bồi thường'],
        'Đình chỉ giải quyết bồi thường': ['QD_dinh_chi_giai_quyet_', 'Đơn rút yêu cầu bồi thường', 'Tờ trình đề xuất đình chỉ giải quyết bồi thường']
    };
    function noFile(f) { return f == null || f === '' || (typeof f === 'object' && !f.name); }
    var recSeeded = false;
    function seedRecords() {
        if (recSeeded) return;
        recSeeded = true;
        var w = window.BTNN_WF;
        if (!w || typeof w.loadRecords !== 'function' || typeof w.saveRecords !== 'function') return;
        var all = w.loadRecords() || [], changed = false;
        all.forEach(function (r) {
            var a = r && r.approval;
            if (!a || ['Chờ duyệt', 'Bị trả lại'].indexOf(r.status) < 0 || a.mh04Seed === SEED_V) return;
            var k = WF_DOCS[a.kind] || ['Van_ban_trinh_ky_', 'Phụ lục kèm theo văn bản trình ký', 'Tờ trình đề xuất'];
            var code = r.code || '';
            a.mh04Seed = SEED_V;
            changed = true;
            var issued = doc(k[1], k[1].normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '_') + '_' + code + '.pdf', '96 KB', 'issued');
            var internal = doc(k[2], k[2].normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').replace(/[^A-Za-z0-9]+/g, '_') + '_' + code + '.pdf', '164 KB', 'internal');
            var sd = a.signDoc;
            if (sd) {
                var l = Array.isArray(sd.attachments) ? sd.attachments : [];
                // Dữ liệu mẫu cũ: 01 tài liệu chưa phân loại "Tài liệu đính kèm phiếu trình" -> 02 tài liệu theo phạm vi
                if (l.length === 1 && !l[0].scope && l[0].name === 'Tài liệu đính kèm phiếu trình') l = [];
                if (!hasScope(l, 'issued')) l = l.concat([issued]);
                if (!hasScope(l, 'internal') && !l.some(function (d) { return d && !d.scope; })) l = l.concat([internal]);
                sd.attachments = l;
                if (noFile(sd.file) && !(a.draftDoc && (a.draftDoc.uploadedName || a.draftDoc.generatedName))) sd.file = k[0] + code + '.pdf';
            } else {
                if (!Array.isArray(a.attachments) || !a.attachments.length) a.attachments = [issued, internal];
                if (!a.draftDoc) a.draftDoc = { source: 'uploaded', formNo: '', docTitle: a.kind || '', generatedName: '', uploadedName: k[0] + code + '.pdf' };
            }
        });
        if (changed) w.saveRecords(all);
    }
    function seed() {
        try { seedRecords(); } catch (e) { console.warn('[mh04] seedRecords', e); }
        try { seedClaims(); } catch (e) { console.warn('[mh04] seedClaims', e); }
    }

    var cur = null;
    function run(id) {
        var sec = el('caseDetailSection');
        if (!sec || sec.style.display !== 'block' || cur !== id) return;
        var claim = ((typeof claimsList !== 'undefined' && claimsList) || []).find(function (c) { return c.id === id; });
        if (claim) apply(claim);
    }
    // Hồ sơ Chờ duyệt / Bị trả lại (Loại trình hiển thị tại Tab 2): Khối Thông tin xử lý và trình duyệt mở sẵn ở đầu Tab 2,
    // các khối theo bước giải quyết thu gọn; Loại trình Yêu cầu bổ sung giữ Khối Lịch sử Yêu cầu bổ sung hồ sơ bồi thường mở sẵn (14/12/2026)
    var STEP_ACC = ['thuly', 'bosung', 'xacminh', 'thuongluong', 'quyetdinh', 'thucthi', 'kinhphi', 'trangthai'];
    function collapseStepsForWf(claim) {
        if (typeof forceCloseAccordion !== 'function') return;
        var keepBs = typeof ycbsPendingRec === 'function' && !!ycbsPendingRec(claim);
        STEP_ACC.forEach(function (id) {
            if (id === 'bosung' && keepBs) return;
            if (el('accHead_' + id)) forceCloseAccordion(id);
        });
    }
    // Màn Xem chi tiết hồ sơ Chờ duyệt / Bị trả lại Loại trình phát sinh tại Tab Phục hồi danh dự: mở Tab Phục hồi danh dự;
    // Bị trả lại: cuộn tới Lý do bị trả lại trong Khối 1 Thông báo tổ chức phục hồi danh dự
    // Hồ sơ Chờ duyệt mọi Loại trình khác: mở Tab 2 Chi tiết giải quyết bồi thường (giữ đầu màn hình)
    function focusPhddWf(id) {
        var sec = el('caseDetailSection'), t2 = el('detailTab2Btn'), t3 = el('detailTab3Btn');
        if (!sec || sec.style.display !== 'block' || cur !== id || editMode()) return;
        var claim = ((typeof claimsList !== 'undefined' && claimsList) || []).find(function (c) { return c.id === id; });
        var r = claim ? rec(claim) : null;
        if (!pendingRec(claim, r)) return;
        if (!phddTabKind(r.approval.kind)) {
            collapseStepsForWf(claim);
            if (r.status === 'Chờ duyệt' && t2 && t2.style.display !== 'none' && typeof switchDetailTab === 'function') { switchDetailTab('xu-ly'); window.scrollTo(0, 0); }
            return;
        }
        if (!t3 || t3.style.display === 'none') return;
        if (typeof switchDetailTab === 'function') switchDetailTab('phuc-hoi');
        var t = r.status === 'Bị trả lại' ? el('ctvvM26Reject') : null;
        if (t && t.scrollIntoView) t.scrollIntoView({ block: 'center' });
    }
    var orig = window.showCaseDetail;
    if (typeof orig === 'function') window.showCaseDetail = function (id, editModeArg, actionType) {
        try { restore(); } catch (e) { /* mockup */ }
        seed();
        cur = id;
        var r = orig.apply(this, arguments);
        try { run(id); } catch (e) { console.warn('[mh04]', e); }
        // Chạy lại sau các xử lý hẹn giờ của script khác (ycbs: Chờ duyệt Loại trình Yêu cầu bổ sung chỉ giữ khối Lịch sử Yêu cầu bổ sung)
        setTimeout(function () {
            try { run(id); } catch (e) { console.warn('[mh04]', e); }
            if (!editModeArg && (!actionType || actionType === 'phdd')) { try { focusPhddWf(id); } catch (e) { console.warn('[mh04]', e); } }
        }, 0);
        return r;
    };
    window.mh04Apply = apply;
})();
