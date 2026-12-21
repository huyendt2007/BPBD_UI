/*
 * kh_hop_thoai.js - Hộp thoại hiển thị trong trang cho Website Khách hàng.
 * Thay alert()/confirm() của trình duyệt (bị chặn ở một số trình duyệt nhúng
 * nên NSD nhấn nút mà không thấy gì).
 *   - window.alert(msg): hiện popup thông báo, nút ĐÓNG.
 *   - khXacNhan(msg, khiDongY, tieuDe): hiện popup xác nhận, nút HỦY / ĐỒNG Ý.
 */
(function () {
    if (window.__khHopThoai) return;
    window.__khHopThoai = true;

    var css = '' +
        '.khht-nen{position:fixed;inset:0;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;z-index:100000;}' +
        '.khht-hop{background:#fff;border-radius:10px;box-shadow:0 20px 40px rgba(0,0,0,.2);width:min(460px,92vw);overflow:hidden;font-family:inherit;}' +
        '.khht-dau{display:flex;align-items:center;gap:10px;padding:14px 18px;font-weight:700;font-size:15px;}' +
        '.khht-than{padding:16px 18px;font-size:14px;line-height:1.55;color:#1F2937;white-space:pre-line;}' +
        '.khht-chan{display:flex;justify-content:flex-end;gap:10px;padding:12px 18px;border-top:1px solid #E5E7EB;}' +
        '.khht-nut{min-width:90px;padding:8px 16px;border-radius:6px;font-weight:600;font-size:13px;cursor:pointer;border:1px solid #1E3A8A;}' +
        '.khht-phu{background:#fff;color:#1E3A8A;}' +
        '.khht-chinh{background:#1E3A8A;color:#fff;}';

    function ganCss() {
        if (document.getElementById('khhtCss')) return;
        var s = document.createElement('style');
        s.id = 'khhtCss';
        s.textContent = css;
        document.head.appendChild(s);
    }

    function moHop(o) {
        ganCss();
        var nen = document.createElement('div');
        nen.className = 'khht-nen';
        nen.setAttribute('role', 'dialog');
        nen.setAttribute('aria-modal', 'true');
        var mau = o.loai === 'xacnhan'
            ? { nen: '#FEF3C7', vien: '#FDE68A', chu: '#B45309', icon: 'fa-triangle-exclamation' }
            : { nen: '#EFF6FF', vien: '#DBEAFE', chu: '#1E3A8A', icon: 'fa-circle-info' };
        nen.innerHTML =
            '<div class="khht-hop">' +
            '<div class="khht-dau" style="background:' + mau.nen + ';border-bottom:1px solid ' + mau.vien + ';color:' + mau.chu + ';">' +
            '<i class="fa-solid ' + mau.icon + '"></i><span class="khht-tieude"></span></div>' +
            '<div class="khht-than"></div>' +
            '<div class="khht-chan"></div></div>';
        nen.querySelector('.khht-tieude').textContent = o.tieuDe;
        nen.querySelector('.khht-than').textContent = String(o.noiDung == null ? '' : o.noiDung);
        var chan = nen.querySelector('.khht-chan');
        function dong() { if (nen.parentNode) nen.parentNode.removeChild(nen); }
        o.nut.forEach(function (n) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'khht-nut ' + (n.chinh ? 'khht-chinh' : 'khht-phu');
            b.textContent = n.nhan;
            b.onclick = function () { dong(); if (n.lam) n.lam(); };
            chan.appendChild(b);
        });
        (document.body || document.documentElement).appendChild(nen);
        var cuoi = chan.lastChild;
        if (cuoi) cuoi.focus();
    }

    window.alert = function (msg) {
        moHop({ loai: 'thongbao', tieuDe: 'Thông báo', noiDung: msg, nut: [{ nhan: 'ĐÓNG', chinh: true }] });
    };

    window.khXacNhan = function (msg, khiDongY, tieuDe) {
        moHop({
            loai: 'xacnhan', tieuDe: tieuDe || 'Xác nhận', noiDung: msg,
            nut: [{ nhan: 'HỦY' }, { nhan: 'ĐỒNG Ý', chinh: true, lam: khiDongY }]
        });
    };
})();
