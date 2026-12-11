/**
 * Tên Bên bảo đảm / Bên nhận bảo đảm viết chữ IN HOA (theo Mẫu số 01d, 02d - Nghị định 99/2022/NĐ-CP).
 * - Ô tên tự chuyển sang chữ in hoa khi người dùng gõ, dán hoặc khi hệ thống tự điền
 *   (Tìm kiếm chủ thể, Thêm người đăng ký là bên nhận...).
 * - Trước mọi thao tác bấm nút (Lưu, Tiếp tục, Lưu nháp...) giá trị được chuẩn hóa lần nữa.
 */
(function () {
    const IDS = ['tt_ten', 'ntc_ten', 'secFullName', 'secOrgName', 'secNameOther', 'sedName'];
    const SEL = IDS.map(i => '#' + i).join(',');

    function inHoa(el) {
        if (!el || !el.value) return;
        const v = el.value.toLocaleUpperCase('vi-VN');
        if (v === el.value) return;
        const a = el.selectionStart, b = el.selectionEnd;
        el.value = v;
        try { el.setSelectionRange(a, b); } catch (e) { /* ô không hỗ trợ con trỏ */ }
    }
    const tatCa = () => document.querySelectorAll(SEL).forEach(inHoa);

    ['input', 'change', 'focusout'].forEach(ev => document.addEventListener(ev, e => {
        if (e.target.matches && e.target.matches(SEL)) inHoa(e.target);
    }, true));
    // chạy trước xử lý của nút để dữ liệu lưu, xem trước luôn là chữ in hoa
    document.addEventListener('click', e => { if (e.target.closest('button')) tatCa(); }, true);
    // giá trị do hệ thống tự điền
    setInterval(tatCa, 500);

    const st = document.createElement('style');
    st.textContent = SEL + '{text-transform:uppercase;}' + IDS.map(i => '#' + i + '::placeholder').join(',') + '{text-transform:none;}';
    document.head.appendChild(st);
})();
