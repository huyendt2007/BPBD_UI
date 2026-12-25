// Ghép địa chỉ hiển thị trên lưới/màn xem lại: "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia"
// (Quốc gia khác Việt Nam không có Phường/Xã; bỏ qua phần trống, không để dấu phân cách thừa)
const ghepDiaChiChuThe = (diaChi, phuongXa, tinhThanh, quocGia) => {
    if (window.DiaBanVN) return DiaBanVN.formatAddress(diaChi, phuongXa, tinhThanh, quocGia);
    const laVN = /^(việt nam|viet nam|vn)$/i.test(String(quocGia || '').trim());
    return [diaChi, laVN ? phuongXa : '', tinhThanh, quocGia].map(x => String(x || '').trim()).filter(Boolean).join(', ');
};

const initFloatingTooltips = () => {
    let tooltipEl = null;

    const removeTooltip = () => {
        if (tooltipEl) {
            tooltipEl.remove();
            tooltipEl = null;
        }
    };

    const positionTooltip = (target) => {
        if (!tooltipEl) return;
        const rect = target.getBoundingClientRect();
        const margin = 12;
        const leftLimit = window.innerWidth - tooltipEl.offsetWidth - margin;
        const centeredLeft = rect.left + (rect.width / 2) - (tooltipEl.offsetWidth / 2);
        const left = Math.max(margin, Math.min(centeredLeft, leftLimit));
        let top = rect.top - tooltipEl.offsetHeight - 10;

        if (top < margin) {
            top = rect.bottom + 10;
        }

        tooltipEl.style.left = `${left}px`;
        tooltipEl.style.top = `${top}px`;
    };

    const showTooltip = (target) => {
        const text = target.getAttribute('data-tooltip');
        if (!text) return;

        removeTooltip();
        tooltipEl = document.createElement('div');
        tooltipEl.className = 'floating-tooltip';
        tooltipEl.textContent = text;
        document.body.appendChild(tooltipEl);
        positionTooltip(target);
    };

    document.querySelectorAll('.tooltip-icon[data-tooltip], .help-link[data-tooltip]').forEach((el) => {
        if (el.dataset.floatingTooltipBound === '1') return;
        el.dataset.floatingTooltipBound = '1';
        el.setAttribute('tabindex', el.getAttribute('tabindex') || '0');
        el.addEventListener('mouseenter', () => showTooltip(el));
        el.addEventListener('focus', () => showTooltip(el));
        el.addEventListener('mouseleave', removeTooltip);
        el.addEventListener('blur', removeTooltip);
        el.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') removeTooltip();
        });
    });

    window.addEventListener('scroll', removeTooltip, true);
    window.addEventListener('resize', removeTooltip);
};

const initApp = () => {
    initFloatingTooltips();
    const isDisposalStandaloneMode = new URLSearchParams(window.location.search).get('mode') === 'disposalStandalone';

    // Generic inline field message helpers (replace browser alert() popups)
    const getFieldMessageContainer = (el) => (el.closest('.form-group') || el.parentElement);
    const showFieldError = (el, message) => {
        if (!el) return;
        const container = getFieldMessageContainer(el);
        let msg = container.querySelector(':scope > .error-text');
        if (!msg) {
            msg = document.createElement('span');
            msg.className = 'error-text';
            container.appendChild(msg);
        }
        msg.innerText = message;
        el.classList.add('is-invalid');
    };
    const clearFieldError = (el) => {
        if (!el) return;
        el.classList.remove('is-invalid');
        const container = getFieldMessageContainer(el);
        const msg = container.querySelector(':scope > .error-text');
        if (msg) msg.remove();
    };
    const showFieldNotice = (el, message) => {
        if (!el) return;
        const container = getFieldMessageContainer(el);
        let msg = container.querySelector(':scope > .notice-text');
        if (!msg) {
            msg = document.createElement('span');
            msg.className = 'notice-text';
            container.appendChild(msg);
        }
        msg.innerText = message;
        clearTimeout(msg._hideTimer);
        msg._hideTimer = setTimeout(() => msg.remove(), 4000);
    };

    // Early variables initialization to avoid TDZ reference errors
    let editingRowTC = null;
    let editingRowNTC = null;

    // Current Active Workspace UI elements
    const nguoiYeuCau = document.getElementById('nguoiYeuCau');
    const uploadTaiLieuWrapper = document.getElementById('uploadTaiLieuWrapper');
    const uploadTaiLieu = document.getElementById('uploadTaiLieu');
    const giaTriKhoanVay = document.getElementById('giaTriKhoanVay');
    const coQuanTiepNhan = document.getElementById('coQuanTiepNhan');
    const loaiHinhGiaoDich = document.getElementById('loaiHinhGiaoDich');
    const loaiBienPhap = document.getElementById('loaiBienPhap');
    const loaiHopDong = document.getElementById('loaiHopDong');
    const loaiHinhGiaoDichWrapper = document.getElementById('loaiHinhGiaoDichWrapper');
    const loaiBienPhapWrapper = document.getElementById('loaiBienPhapWrapper');
    const loaiHopDongWrapper = document.getElementById('loaiHopDongWrapper');
    const soHopDong = document.getElementById('soHopDong');
    const ngayHieuLuc = document.getElementById('ngayHieuLuc');
    const quyMo = document.getElementById('quyMo');
    const tbodySoKhung = document.getElementById('tbodySoKhung');
    const tbodyTauCa = document.getElementById('tbodyTauCa');
    
    const titleBenTheChap = document.getElementById('titleBenTheChap');
    const titleBenNhanTheChap = document.getElementById('titleBenNhanTheChap');
    const btnThemTC = document.getElementById('btnThemTC');
    const btnThemNTC = document.getElementById('btnThemNTC');
    const btnLayNguoiDangKy = document.getElementById('btnLayNguoiDangKy');

    // Dynamic Title mapping for Section V (Tài sản bảo đảm)
    const titleTaiSan = document.getElementById('titleTaiSan');

    // Section III & IV titles map (Aligned with SRS Roman numerals III. & IV. & uppercase buttons)
    const tieuDeMap = {
        // Biện pháp bảo đảm
        the_chap: { t3: 'Bên thế chấp', t4: 'Bên nhận thế chấp', b3: '+ Thêm Bên thế chấp', b4: '+ Thêm Bên nhận thế chấp', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN NHẬN THẾ CHẤP' },
        bao_luu: { t3: 'Bên mua', t4: 'Bên bán', b3: '+ Thêm Bên mua', b4: '+ Thêm Bên bán', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN BÁN' },
        cam_co: { t3: 'Bên cầm cố', t4: 'Bên nhận cầm cố', b3: '+ Thêm Bên cầm cố', b4: '+ Thêm Bên nhận cầm cố', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN NHẬN CẦM CỐ' },
        dat_coc: { t3: 'Bên đặt cọc', t4: 'Bên nhận đặt cọc', b3: '+ Thêm Bên đặt cọc', b4: '+ Thêm Bên nhận đặt cọc', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN NHẬN ĐẶT CỌC' },
        ky_cuoc: { t3: 'Bên ký cược', t4: 'Bên nhận ký cược', b3: '+ Thêm Bên ký cược', b4: '+ Thêm Bên nhận ký cược', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN NHẬN KÝ CƯỢC' },
        ky_quy: { t3: 'Bên ký quỹ', t4: 'Bên có quyền trong ký quỹ', b3: '+ Thêm Bên ký quỹ', b4: '+ Thêm Bên có quyền trong ký quỹ', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN CÓ QUYỀN TRONG KÝ QUỸ' },
        // Hợp đồng
        hd_cho_thue_tc: { t3: 'Bên thuê tài chính', t4: 'Bên cho thuê tài chính', b3: '+ Thêm Bên thuê tài chính', b4: '+ Thêm Bên cho thuê tài chính', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN CHO THUÊ TÀI CHÍNH' },
        hd_thue_ts_1nam: { t3: 'Bên thuê tài sản', t4: 'Bên cho thuê tài sản', b3: '+ Thêm Bên thuê tài sản', b4: '+ Thêm Bên cho thuê tài sản', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN CHO THUÊ TÀI SẢN' },
        hd_chuyen_giao: { t3: 'Bên chuyển giao quyền', t4: 'Bên nhận chuyển giao quyền', b3: '+ Thêm Bên chuyển giao quyền', b4: '+ Thêm Bên nhận chuyển giao quyền', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN NHẬN CHUYỂN GIAO QUYỀN' },
        hd_ky_gui: { t3: 'Bên nhận ký gửi', t4: 'Bên ký gửi', b3: '+ Thêm Bên nhận ký gửi', b4: '+ Thêm Bên ký gửi', b5: 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN KÝ GỬI' }
    };

    const tieuDeTaiSanMap = {
        bpbd: 'Tài sản bảo đảm',
        hd_cho_thue_tc: 'Tài sản cho thuê tài chính',
        hd_thue_ts_1nam: 'Tài sản thuê',
        hd_chuyen_giao: 'Quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác được chuyển giao',
        hd_ky_gui: 'Hàng hóa ký gửi'
    };

    const initDisposalStandaloneMode = () => {
        if (!isDisposalStandaloneMode) return;

        document.body.classList.add('uc131-disposal-standalone');
        const pageTitle = document.querySelector('.page-title');
        if (pageTitle) pageTitle.innerText = 'Đăng ký thông báo xử lý tài sản bảo đảm lần đầu';

        if (nguoiYeuCau) {
            nguoiYeuCau.innerHTML = `
                <option value="">-- Vui lòng lựa chọn người yêu cầu đăng ký --</option>
                <option value="ben_nhan_bao_dam">Bên nhận bảo đảm</option>
                <option value="chi_nhanh">Chi nhánh của pháp nhân, người đại diện</option>
            `;
            nguoiYeuCau.value = '';
        }

        if (loaiHinhGiaoDich) {
            loaiHinhGiaoDich.dispatchEvent(new Event('change'));
        }
        loaiHinhGiaoDichWrapper?.classList.add('hidden');
        loaiBienPhapWrapper?.classList.add('hidden');
        loaiHopDongWrapper?.classList.add('hidden');

        const processingSection = document.getElementById('uc131DisposalProcessingSection');
        if (processingSection) processingSection.classList.remove('hidden');
        const caseSection = document.getElementById('uc131DisposalCaseSection');
        if (caseSection) caseSection.classList.remove('hidden');

        if (!document.referrer || !document.referrer.includes('dang_ky_bpbd_review.html')) {
            sessionStorage.removeItem('reviewData');
        }
    };

    const uc131DisposalAssetCheckboxIds = [
        'chkSoKhung',
        'chkTauCa',
        'chkQuyenTaiSan',
        'chkCayHangNam',
        'chkHangHoa',
        'chkChungKhoan',
        'chkDongSanKhac'
    ];

    const getUc131SelectedDisposalAssetTypes = () => uc131DisposalAssetCheckboxIds
        .map((id) => {
            const checkbox = document.getElementById(id);
            if (!checkbox?.checked) return null;
            return {
                id,
                label: checkbox.closest('.check-item')?.querySelector('.check-label')?.innerText.trim() || id
            };
        })
        .filter(Boolean);

    const escapeHtml = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');

    const updateUc131DisposalProcessingBlocks = () => {
        if (!isDisposalStandaloneMode) return;
        const mode = document.querySelector('input[name="uc131DisposalProcessingMode"]:checked')?.value || 'common';
        const isByType = mode === 'byType';
        const commonReason = document.getElementById('uc131DisposalCommonFields');
        const commonDateLocation = document.getElementById('uc131DisposalCommonDateLocation');
        const byTypeContainer = document.getElementById('uc131DisposalByTypeFields');
        const targetMap = {
            chkSoKhung: 'gridSoKhung',
            chkTauCa: 'gridTauCa',
            chkQuyenTaiSan: 'gridQuyenTaiSan',
            chkCayHangNam: 'descCayHangNamWrapper',
            chkHangHoa: 'gridHangHoa',
            chkChungKhoan: 'gridChungKhoan',
            chkDongSanKhac: 'descDongSanKhacWrapper'
        };

        commonReason?.classList.toggle('hidden', isByType);
        commonDateLocation?.classList.toggle('hidden', isByType);

        const currentValues = {};
        document.querySelectorAll('.uc131-disposal-bytype-field').forEach(field => {
            const assetId = field.dataset.assetId;
            const fieldName = field.dataset.field;
            if (!assetId || !fieldName) return;
            currentValues[assetId] = currentValues[assetId] || {};
            currentValues[assetId][fieldName] = field.value;
        });

        document.querySelectorAll('.uc131-disposal-bytype-block').forEach(block => block.remove());
        byTypeContainer?.classList.toggle('hidden', !isByType);
        if (!isByType) {
            if (byTypeContainer) byTypeContainer.innerHTML = '';
            return;
        }

        const selectedTypes = getUc131SelectedDisposalAssetTypes();
        if (byTypeContainer) {
            byTypeContainer.innerHTML = selectedTypes.length
                ? ''
                : '<div class="readonly-value" style="margin-top: 12px;">Vui lòng chọn ít nhất một loại tài sản để nhập thông tin xử lý riêng.</div>';
        }

        selectedTypes.forEach(({ id, label }) => {
            const target = document.getElementById(targetMap[id]);
            if (!target) return;
            const block = document.createElement('div');
            block.className = 'uc131-disposal-bytype-block';
            block.innerHTML = `
                <h4>Thông tin xử lý tài sản</h4>
                <div class="form-group">
                    <label class="form-label">Lý do xử lý <span class="required-mark">*</span></label>
                    <textarea class="form-control uc131-disposal-bytype-field" data-field="reason" data-asset-id="${id}" rows="3"
                        placeholder="Nhập lý do xử lý cho loại tài sản này...">${escapeHtml(currentValues[id]?.reason || '')}</textarea>
                </div>
                <div class="grid-2-cols">
                    <div class="form-group">
                        <label class="form-label">Thời gian xử lý <span class="required-mark">*</span></label>
                        <input type="date" class="form-control uc131-disposal-bytype-field" data-field="date" data-asset-id="${id}" value="${escapeHtml(currentValues[id]?.date || '')}">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Địa điểm xử lý <span class="required-mark">*</span></label>
                        <input type="text" class="form-control uc131-disposal-bytype-field" data-field="location" data-asset-id="${id}"
                            placeholder="Nhập địa điểm xử lý cho loại tài sản này..." value="${escapeHtml(currentValues[id]?.location || '')}">
                    </div>
                </div>
            `;
            target.appendChild(block);
        });
    };

    const restoreUc131DisposalProcessingByType = (items = []) => {
        if (!isDisposalStandaloneMode || !Array.isArray(items) || items.length === 0) return;
        updateUc131DisposalProcessingBlocks();
        items.forEach(item => {
            const reason = document.querySelector(`.uc131-disposal-bytype-field[data-asset-id="${item.id}"][data-field="reason"]`);
            const date = document.querySelector(`.uc131-disposal-bytype-field[data-asset-id="${item.id}"][data-field="date"]`);
            const location = document.querySelector(`.uc131-disposal-bytype-field[data-asset-id="${item.id}"][data-field="location"]`);
            if (reason) reason.value = item.reason || '';
            if (date && item.date) {
                const parts = item.date.split('/');
                date.value = parts.length === 3 ? `${parts[2]}-${parts[1]}-${parts[0]}` : item.date;
            }
            if (location) location.value = item.location || '';
        });
    };

    // Gợi ý kê khai nhiều chủ thể (Mẫu 01d1: "Trường hợp gồm nhiều người thì kê khai từng người")
    const capNhatGoiYNhieuBen = () => {
        [['goiYNhieuTC', titleBenTheChap], ['goiYNhieuNTC', titleBenNhanTheChap]].forEach(([id, tieuDe]) => {
            const p = document.getElementById(id);
            if (!p || !tieuDe) return;
            const ten = tieuDe.innerText.trim();
            p.innerText = `Trường hợp có nhiều ${ten} thì kê khai từng người: nhập thông tin rồi bấm "THÊM VÀO DANH SÁCH", biểu mẫu được làm trống để nhập người tiếp theo. Thông tin đang nhập chưa thêm sẽ được tự thêm vào danh sách khi bấm TIẾP TỤC.`;
        });
    };

    const updateTitles = () => {
        if (isDisposalStandaloneMode) {
            if (titleBenTheChap) titleBenTheChap.innerText = 'Bên bảo đảm';
            if (titleBenNhanTheChap) titleBenNhanTheChap.innerText = 'Bên nhận bảo đảm';
            if (titleTaiSan) titleTaiSan.innerText = 'Tài sản bảo đảm';
            if (btnThemTC) btnThemTC.innerText = '+ Thêm Bên bảo đảm';
            if (btnThemNTC) btnThemNTC.innerText = '+ Thêm Bên nhận bảo đảm';
            if (btnLayNguoiDangKy) btnLayNguoiDangKy.innerText = 'THÊM NGƯỜI ĐĂNG KÝ LÀ BÊN NHẬN BẢO ĐẢM';
            loaiHinhGiaoDichWrapper?.classList.add('hidden');
            loaiBienPhapWrapper?.classList.add('hidden');
            loaiHopDongWrapper?.classList.add('hidden');
            capNhatGoiYNhieuBen();
            return;
        }

        const hinhThuc = loaiHinhGiaoDich.value;
        let selectedSubtype = '';
        if (hinhThuc === 'bpbd') {
            selectedSubtype = loaiBienPhap.value;
        } else if (hinhThuc === 'tb_xu_ly') {
            selectedSubtype = loaiBienPhap.value;
        } else if (hinhThuc === 'hop_dong') {
            selectedSubtype = loaiHopDong.value;
        }
        
        if (tieuDeMap[selectedSubtype]) {
            if (titleBenTheChap) titleBenTheChap.innerText = tieuDeMap[selectedSubtype].t3;
            if (titleBenNhanTheChap) titleBenNhanTheChap.innerText = tieuDeMap[selectedSubtype].t4;
            if (btnThemTC) btnThemTC.innerText = tieuDeMap[selectedSubtype].b3;
            if (btnThemNTC) btnThemNTC.innerText = tieuDeMap[selectedSubtype].b4;
            if (btnLayNguoiDangKy) btnLayNguoiDangKy.innerText = tieuDeMap[selectedSubtype].b5;
        }
        capNhatGoiYNhieuBen();

        // Section V Title (no Roman numeral V.)
        if (titleTaiSan) {
            if (hinhThuc === 'bpbd' || hinhThuc === 'tb_xu_ly') {
                titleTaiSan.innerText = tieuDeTaiSanMap.bpbd;
            } else if (hinhThuc === 'hop_dong') {
                titleTaiSan.innerText = tieuDeTaiSanMap[selectedSubtype] || tieuDeTaiSanMap.bpbd;
            }
        }
    };

    // Listeners for structural changes
    uploadTaiLieu?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        const actions = document.getElementById('actionsTaiLieu');
        const lnk = document.getElementById('lnkXemFileTaiLieu');
        const lbl = document.getElementById('lblFileNameTaiLieu');
        if (file) {
            const ext = file.name.split('.').pop().toLowerCase();
            if (ext !== 'pdf') {
                showFieldError(uploadTaiLieu, 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.');
                uploadTaiLieu.value = '';
                if (lbl) lbl.innerText = 'Chưa chọn tệp';
                if (actions) actions.style.display = 'none';
                return;
            }
            if (file.size > 20 * 1024 * 1024) {
                showFieldError(uploadTaiLieu, 'Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.');
                uploadTaiLieu.value = '';
                if (lbl) lbl.innerText = 'Chưa chọn tệp';
                if (actions) actions.style.display = 'none';
                return;
            }
            clearFieldError(uploadTaiLieu);
            if (lbl) lbl.innerText = file.name;
            if (lnk) lnk.href = URL.createObjectURL(file);
            if (actions) actions.style.display = 'flex';
        } else {
            if (lbl) lbl.innerText = 'Chưa chọn tệp';
            if (actions) actions.style.display = 'none';
        }
    });

    document.getElementById('lnkXoaFileTaiLieu')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (uploadTaiLieu) uploadTaiLieu.value = '';
        const actions = document.getElementById('actionsTaiLieu');
        const lbl = document.getElementById('lblFileNameTaiLieu');
        if (lbl) lbl.innerText = 'Chưa chọn tệp';
        if (actions) actions.style.display = 'none';
    });

    const fileChungKhoan = document.getElementById('fileChungKhoan');
    fileChungKhoan?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        const actions = document.getElementById('actionsChungKhoan');
        const lnk = document.getElementById('lnkXemFileChungKhoan');
        const lbl = document.getElementById('lblFileNameChungKhoan');
        if (file) {
            const ext = file.name.split('.').pop().toLowerCase();
            if (ext !== 'pdf') {
                showFieldError(fileChungKhoan, 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.');
                fileChungKhoan.value = '';
                if (lbl) lbl.innerText = 'Chưa chọn tệp';
                if (actions) actions.style.display = 'none';
                return;
            }
            if (file.size > 20 * 1024 * 1024) {
                showFieldError(fileChungKhoan, 'Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.');
                fileChungKhoan.value = '';
                if (lbl) lbl.innerText = 'Chưa chọn tệp';
                if (actions) actions.style.display = 'none';
                return;
            }
            clearFieldError(fileChungKhoan);
            if (lbl) lbl.innerText = file.name;
            if (lnk) lnk.href = URL.createObjectURL(file);
            if (actions) actions.style.display = 'flex';
        } else {
            if (lbl) lbl.innerText = 'Chưa chọn tệp';
            if (actions) actions.style.display = 'none';
        }
    });

    // Ô tải tệp PDF dùng chung (Văn bản xác nhận chứng khoán, Tài liệu chứng minh miễn phí)
    const ganOTepPdf = (inputId, hauTo) => {
        const inp = document.getElementById(inputId);
        if (!inp) return;
        const actions = document.getElementById('actions' + hauTo);
        const lnk = document.getElementById('lnkXemFile' + hauTo);
        const lbl = document.getElementById('lblFileName' + hauTo);
        const xoa = () => { inp.value = ''; if (lbl) lbl.innerText = 'Chưa chọn tệp'; if (actions) actions.style.display = 'none'; };
        inp.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) { xoa(); return; }
            if (file.name.split('.').pop().toLowerCase() !== 'pdf') {
                showFieldError(inp, 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.'); xoa(); return;
            }
            if (file.size > 20 * 1024 * 1024) {
                showFieldError(inp, 'Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.'); xoa(); return;
            }
            clearFieldError(inp);
            if (lbl) lbl.innerText = file.name;
            if (lnk) lnk.href = URL.createObjectURL(file);
            if (actions) actions.style.display = 'flex';
        });
        document.getElementById('lnkXoaFile' + hauTo)?.addEventListener('click', (e) => { e.preventDefault(); xoa(); });
    };
    ganOTepPdf('fileXacNhanCK', 'XacNhanCK');
    ganOTepPdf('fileMienPhi', 'MienPhi');
    const chkMienPhi = document.getElementById('chkMienPhi');
    const toggleMienPhi = () => {
        const w = document.getElementById('mienPhiWrapper');
        if (w) w.classList.toggle('hidden', !chkMienPhi?.checked);
    };
    chkMienPhi?.addEventListener('change', toggleMienPhi);

    document.getElementById('lnkXoaFileChungKhoan')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (fileChungKhoan) fileChungKhoan.value = '';
        const actions = document.getElementById('actionsChungKhoan');
        const lbl = document.getElementById('lblFileNameChungKhoan');
        if (lbl) lbl.innerText = 'Chưa chọn tệp';
        if (actions) actions.style.display = 'none';
    });

    if (loaiHinhGiaoDich) {
        loaiHinhGiaoDich.addEventListener('change', (e) => {
            if (isDisposalStandaloneMode) {
                loaiHinhGiaoDichWrapper?.classList.add('hidden');
                loaiBienPhapWrapper.classList.add('hidden');
                loaiHopDongWrapper.classList.add('hidden');
                updateTitles();
                return;
            }
            const val = e.target.value;
            if (val === 'hop_dong') {
                loaiBienPhapWrapper.classList.add('hidden');
                loaiHopDongWrapper.classList.remove('hidden');
            } else {
                loaiBienPhapWrapper.classList.remove('hidden');
                loaiHopDongWrapper.classList.add('hidden');
            }
            updateTitles();
        });
    }

    if (loaiBienPhap) loaiBienPhap.addEventListener('change', updateTitles);
    if (loaiHopDong) loaiHopDong.addEventListener('change', updateTitles);

    // Conditional File upload wrapper logic
    const toggleUploadTaiLieu = () => {
        if (!nguoiYeuCau || !uploadTaiLieuWrapper || !uploadTaiLieu) return;
        const val = nguoiYeuCau.value;
        const hinhThuc = loaiHinhGiaoDich ? loaiHinhGiaoDich.value : '';
        const bienPhap = loaiBienPhap ? loaiBienPhap.value : '';
        
        let showUpload = false;
        const tuCachGroup = document.getElementById('tuCachDaiDienGroup');
        const maTkWrapper = document.getElementById('maTkDuocDaiDienWrapper');
        const tuCach = document.querySelector('input[name="tuCachDaiDien"]:checked')?.value || '';
        tuCachGroup?.classList.toggle('hidden', val !== 'chi_nhanh');
        maTkWrapper?.classList.toggle('hidden', !(val === 'chi_nhanh' && tuCach === 'daiDienTkDaiDien'));
        const tenTaiLieu = {
            chiNhanh: 'Văn bản pháp nhân giao nhiệm vụ cho chi nhánh thực hiện chức năng của pháp nhân trong yêu cầu đăng ký',
            daiDienTkDuocDaiDien: 'Văn bản có nội dung về đại diện'
        };
        uploadTaiLieu.setAttribute('data-kt-ten', (val === 'chi_nhanh' && tenTaiLieu[tuCach]) || 'Tài liệu chứng minh');
        if (val === 'quan_tai_vien') {
            showUpload = true;
        } else if (val === 'chi_nhanh') {
            // Đăng ký qua tài khoản của người đại diện: không phải tải văn bản về đại diện (khoản 7 Điều 8, khoản 2 Điều 24 Nghị định 99/2022/NĐ-CP)
            showUpload = tuCach === 'chiNhanh' || tuCach === 'daiDienTkDuocDaiDien';
        } else if (val === 'ben_bao_dam' && hinhThuc === 'bpbd' && ['cam_co', 'dat_coc', 'ky_cuoc', 'ky_quy'].includes(bienPhap)) {
            showUpload = true;
        }
        
        if (showUpload) {
            uploadTaiLieuWrapper.classList.remove('hidden');
            uploadTaiLieu.setAttribute('required', '');
        } else {
            uploadTaiLieuWrapper.classList.add('hidden');
            uploadTaiLieu.removeAttribute('required');
        }
    };

    if (nguoiYeuCau) {
        nguoiYeuCau.addEventListener('change', toggleUploadTaiLieu);
    }
    document.querySelectorAll('input[name="tuCachDaiDien"]').forEach(r => r.addEventListener('change', toggleUploadTaiLieu));
    if (loaiHinhGiaoDich) {
        loaiHinhGiaoDich.addEventListener('change', toggleUploadTaiLieu);
    }
    if (loaiBienPhap) {
        loaiBienPhap.addEventListener('change', toggleUploadTaiLieu);
    }
    initDisposalStandaloneMode();
    if (isDisposalStandaloneMode) {
        document.querySelectorAll('input[name="uc131DisposalProcessingMode"]').forEach(radio => {
            radio.addEventListener('change', updateUc131DisposalProcessingBlocks);
        });
        uc131DisposalAssetCheckboxIds.forEach(id => {
            document.getElementById(id)?.addEventListener('change', updateUc131DisposalProcessingBlocks);
        });
        updateUc131DisposalProcessingBlocks();
    }
    toggleUploadTaiLieu();

    // Document attachments PDF validator
    const setupFilePDFValidator = (inputEl, displayHelper) => {
        if (!inputEl) return;
        inputEl.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;

            // Check format
            const ext = file.name.split('.').pop().toLowerCase();
            if (ext !== 'pdf') {
                showFieldError(inputEl, 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.');
                inputEl.value = '';
                return;
            }

            // Check size (20MB)
            if (file.size > 20 * 1024 * 1024) {
                showFieldError(inputEl, 'Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.');
                inputEl.value = '';
                return;
            }
            clearFieldError(inputEl);
        });
    };
    // setupFilePDFValidator(uploadTaiLieu);

    // Format money on input
    if (giaTriKhoanVay) {
        giaTriKhoanVay.addEventListener('input', function(e) {
            let val = this.value.replace(/\./g, '').replace(/\D/g, '');
            if (val !== '') {
                this.value = Number(val).toLocaleString('vi-VN');
            } else {
                this.value = '';
            }
        });
    }

    // 2. Cascading Address Fields Logic
    const setupCascadingAddress = (countryId, wrapperId, inputSelectId) => {
        const countrySelect = document.getElementById(countryId);
        const wrapper = document.getElementById(wrapperId);
        if (!countrySelect || !wrapper) return;

        countrySelect.addEventListener('change', (e) => {
            const isVietnam = e.target.value === 'Việt Nam';
            if (isVietnam) {
                wrapper.innerHTML = `
                    <label class="form-label">Tỉnh/Thành phố <span class="required-mark">*</span></label>
                    <select class="form-select" id="${inputSelectId}">
                        <option value="" selected>Vui lòng lựa chọn Tỉnh/Thành phố</option>
                        <option value="Hà Nội">Hà Nội</option>
                        <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                        <option value="Đà Nẵng">Đà Nẵng</option>
                        <option value="Hải Phòng">Hải Phòng</option>
                        <option value="Cần Thơ">Cần Thơ</option>
                    </select>
                `;
            } else {
                wrapper.innerHTML = `
                    <label class="form-label">Tỉnh/Thành phố <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="${inputSelectId}" placeholder="Nhập Tỉnh/Thành phố/Bang">
                `;
            }
        });
    };

    const populateCountryDropdown = (selectId) => {
        const select = document.getElementById(selectId);
        if (select && typeof countriesList !== 'undefined') {
            select.innerHTML = '';
            // Always put 'Việt Nam' first and select it
            const vnOpt = document.createElement('option');
            vnOpt.value = 'Việt Nam';
            vnOpt.textContent = 'Việt Nam';
            vnOpt.selected = true;
            select.appendChild(vnOpt);
            
            // Add other countries sorted alphabetically
            Object.values(countriesList)
                .filter(name => name !== 'Việt Nam')
                .sort((a, b) => a.localeCompare(b, 'vi'))
                .forEach(name => {
                    const opt = document.createElement('option');
                    opt.value = name;
                    opt.textContent = name;
                    select.appendChild(opt);
                });
        }
    };
    
    populateCountryDropdown('tc_quocgia');
    populateCountryDropdown('ntc_quocgia');

    setupCascadingAddress('tc_quocgia', 'tc_tinhthanh_wrapper', 'tc_tinhthanh_select');
    setupCascadingAddress('ntc_quocgia', 'ntc_tinhthanh_wrapper', 'ntc_tinhthanh_select');
    document.getElementById('tc_quocgia')?.dispatchEvent(new Event('change'));
    document.getElementById('ntc_quocgia')?.dispatchEvent(new Event('change'));

    // Phường/Xã: chỉ hiển thị (và bắt buộc) khi Quốc gia là Việt Nam, lọc theo Tỉnh/Thành phố đã chọn (dùng chung Common/dia_ban_vn.js)
    // Lưu ý: ô Tỉnh/Thành phố được dựng lại khi đổi Quốc gia nhưng luôn giữ id `${prefix}_tinhthanh_select` (kể cả khi là ô nhập text)
    const layPhuongXa = (prefix) => (window.DiaBanVN ? DiaBanVN.get(`${prefix}_phuongxa`) : null);
    const capNhatBoCucPhuongXa = (prefix) => {
        const px = layPhuongXa(prefix);
        const elQuocGia = document.getElementById(`${prefix}_quocgia`);
        if (!px || !elQuocGia) return;
        px.el.parentElement.classList.toggle('co-phuong-xa', DiaBanVN.isVN(elQuocGia.value));
    };
    const ganPhuongXa = (prefix, value) => {
        const px = layPhuongXa(prefix);
        if (!px) return;
        px.reset();
        px.setValue(value || '');
        capNhatBoCucPhuongXa(prefix);
    };
    ['tc', 'ntc'].forEach(prefix => {
        if (!window.DiaBanVN) return;
        const px = DiaBanVN.bind({
            id: `${prefix}_phuongxa`,
            country: `${prefix}_quocgia`,
            province: `${prefix}_tinhthanh_select`,
            after: `${prefix}_tinhthanh_wrapper`,
            // Chọn lại Phường/Xã thì bỏ thông báo lỗi bắt buộc của lần Lưu trước
            onChange: () => document.getElementById(`${prefix}_phuongxa_group`)?.querySelector('.error-text')?.remove()
        });
        if (!px) return;
        document.getElementById(`${prefix}_quocgia`)?.addEventListener('change', () => capNhatBoCucPhuongXa(prefix));
        capNhatBoCucPhuongXa(prefix);
    });

    // 3. Grid Bên thế chấp operations
    const subFormBenTheChap = document.getElementById('subFormBenTheChap');
    const loaiChuTheTC = document.getElementById('loaiChuTheTC');
    const formChuTheWrapper = document.getElementById('formChuTheWrapper');
    const formDiaChiChung = document.getElementById('formDiaChiChung');
    const footerActionChuThe = document.getElementById('footerActionChuThe');
    const btnHuyTC = document.getElementById('btnHuyTC');
    const btnLuuTC = document.getElementById('btnLuuTC');
    const tbodyTC = document.getElementById('tbodyTC');
    const wrapperTableTC = document.getElementById('wrapperTableTC');

    btnThemTC.addEventListener('click', () => {
        subFormBenTheChap.classList.remove('hidden');
        btnThemTC.classList.add('hidden');
        btnHuyTC.classList.remove('hidden');
        loaiChuTheTC.value = 'cd_vn';
        loaiChuTheTC.dispatchEvent(new Event('change'));
        
        // Reset form inputs
        resetTCForm();
    });

    btnHuyTC.addEventListener('click', () => {
        btnHuyTC.classList.add('hidden');
        loaiChuTheTC.value = 'cd_vn';
        loaiChuTheTC.dispatchEvent(new Event('change'));
        resetTCForm();
        btnLuuTC.innerText = 'THÊM VÀO DANH SÁCH';
        editingRowTC = null;
    });

    const resetTCForm = () => {
        const inputs = subFormBenTheChap.querySelectorAll('input, select, textarea');
        inputs.forEach(i => {
            if (i.id !== 'loaiChuTheTC' && i.id !== 'tc_quocgia') {
                i.value = '';
                i.classList.remove('is-invalid');
                const err = i.parentElement.querySelector('.error-text');
                if (err) err.remove();
            }
        });
        // Tỉnh/Thành phố vừa bị xóa trắng -> làm mới Phường/Xã (khóa lại, xóa giá trị)
        ganPhuongXa('tc', '');
        subFormBenTheChap.querySelectorAll('.dbvn-err').forEach(el => el.remove());
    };

    const renderChuTheFields = (type) => {
        let html = '';
        if (type === 'cd_vn') {
            html = `
                <div class="form-group">
                    <label class="form-label">Họ và tên <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_ten" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Ngày tháng năm sinh <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_ngaysinh" placeholder="dd/mm/yyyy" required>
                </div>
                <div class="form-group">
                    <label class="form-label" style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 5px;">
                        <span>Số CMND/Căn cước công dân/Chứng minh quân đội <span class="required-mark">*</span></span>
                        <span class="help-link" style="font-size:11.5px; font-weight:500;" data-tooltip="Nhập số CMND/Căn cước công dân/Chứng minh quân đội hợp lệ (12 chữ số). Không chấp nhận chữ cái hay ký tự đặc biệt.">(Hướng dẫn)</span>
                    </label>
                    <input type="text" class="form-control" id="tt_sogiayto" required>
                </div>
            `;
        } else if (type === 'tc_vn') {
            html = `
                <div class="form-group">
                    <label class="form-label">Tên tổ chức <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_ten" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Mã số thuế <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_sogiayto" required>
                </div>
            `;
        } else if (type === 'nn') {
            let countryOptions = '<option value="" selected>-- Chọn quốc gia --</option>';
            if (typeof countriesList !== 'undefined') {
                Object.values(countriesList).sort((a, b) => a.localeCompare(b, 'vi')).forEach(countryName => {
                    countryOptions += `<option value="${countryName}">${countryName}</option>`;
                });
            } else {
                countryOptions += `
                    <option value="Mỹ">Mỹ</option>
                    <option value="Anh">Anh</option>
                    <option value="Nhật Bản">Nhật Bản</option>
                    <option value="Hàn Quốc">Hàn Quốc</option>
                `;
            }

            html = `
                <div class="form-group">
                    <label class="form-label">Họ và tên <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_ten" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Số Hộ chiếu <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_sogiayto" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Quốc gia cấp hộ chiếu</label>
                    <select class="form-select" id="tt_quocgiacap">
                        ${countryOptions}
                    </select>
                </div>
            `;
        } else if (type === 'ndt_nn') {
            html = `
                <div class="form-group">
                    <label class="form-label">Tên tổ chức <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_ten" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Mã số thuế <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_sogiayto" required>
                </div>
            `;
        } else if (type === 'tc_khac') {
            html = `
                <div class="form-group">
                    <label class="form-label">Tên tổ chức <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_ten" required>
                    <input type="hidden" id="tt_sogiayto" value="-">
                </div>
            `;
        } else if (type === 'k_qt') {
            html = `
                <div class="form-group">
                    <label class="form-label">Họ và tên <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_ten" required>
                </div>
                <div class="form-group">
                    <label class="form-label">Thẻ cư trú <span class="required-mark">*</span></label>
                    <input type="text" class="form-control" id="tt_sogiayto" required>
                </div>
            `;
        }
        return html;
    };

    loaiChuTheTC.addEventListener('change', (e) => {
        const val = e.target.value;
        if (val) {
            formChuTheWrapper.innerHTML = renderChuTheFields(val);
            formChuTheWrapper.classList.remove('hidden');
            formDiaChiChung.classList.remove('hidden');
            footerActionChuThe.classList.remove('hidden');
            initFloatingTooltips();
        } else {
            formChuTheWrapper.classList.add('hidden');
            formDiaChiChung.classList.add('hidden');
            footerActionChuThe.classList.add('hidden');
        }
    });

    btnLuuTC.addEventListener('click', () => {
        // Clear errors
        subFormBenTheChap.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        subFormBenTheChap.querySelectorAll('.error-text, .dbvn-err').forEach(el => el.remove());

        let localValid = true;
        const addError = (el, text) => {
            localValid = false;
            el.classList.add('is-invalid');
            const span = document.createElement('span');
            span.className = 'error-text';
            span.innerText = text;
            el.parentElement.appendChild(span);
        };

        // Validate basic fields
        const elTen = document.getElementById('tt_ten');
        const elNgaySinh = document.getElementById('tt_ngaysinh');
        const elGiayTo = document.getElementById('tt_sogiayto');
        const elQuocGia = document.getElementById('tc_quocgia');
        const elTinhThanh = document.getElementById('tc_tinhthanh_select') || document.getElementById('tc_tinhthanh_input');
        const elDiaChi = document.getElementById('tc_diachi');

        if (elTen && !elTen.value.trim()) addError(elTen, 'Đây là trường bắt buộc');
        if (loaiChuTheTC.value === 'cd_vn') {
            const rawBirthDate = elNgaySinh ? elNgaySinh.value.trim() : '';
            const dateMatch = rawBirthDate.match(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/);
            if (!rawBirthDate) {
                addError(elNgaySinh, 'Đây là trường bắt buộc');
            } else if (!dateMatch) {
                addError(elNgaySinh, 'Ngày tháng năm sinh không hợp lệ');
            } else {
                const [d, m, y] = rawBirthDate.split('/').map(Number);
                const parsedDate = new Date(y, m - 1, d);
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                if (parsedDate.getFullYear() !== y || parsedDate.getMonth() !== m - 1 || parsedDate.getDate() !== d || parsedDate > today) {
                    addError(elNgaySinh, 'Ngày tháng năm sinh không hợp lệ');
                }
            }
        }
        if (elGiayTo && !elGiayTo.value.trim()) {
            addError(elGiayTo, 'Đây là trường bắt buộc');
        } else if (elGiayTo && loaiChuTheTC.value === 'cd_vn') {
            const cleanVal = elGiayTo.value.trim();
            if (!/^\d{12}$/.test(cleanVal)) {
                addError(elGiayTo, 'Số CMND/Căn cước công dân/Chứng minh quân đội không hợp lệ (Bắt buộc 12 chữ số)');
            }
        }

        if (elQuocGia && !elQuocGia.value) addError(elQuocGia, 'Đây là trường bắt buộc');
        if (elTinhThanh && !elTinhThanh.value.trim()) addError(elTinhThanh, 'Đây là trường bắt buộc');
        // Phường/Xã bắt buộc khi Quốc gia là Việt Nam (ô đang hiển thị)
        const pxTC = layPhuongXa('tc');
        if (pxTC && pxTC.isVisible() && !pxTC.value()) addError(pxTC.select, 'Đây là trường bắt buộc');
        if (elDiaChi && !elDiaChi.value.trim()) addError(elDiaChi, 'Đây là trường bắt buộc');

        if (!localValid) return;

        const valTen = elTen.value.trim();
        const valNgaySinh = loaiChuTheTC.value === 'cd_vn' ? (elNgaySinh?.value.trim() || '') : '';
        const valGiayTo = elGiayTo.value.trim();
        const valQuocGia = elQuocGia.value;
        const valTinhThanh = elTinhThanh.value.trim();
        const valDiaChi = elDiaChi.value.trim();
        const valPhuongXa = pxTC ? pxTC.value() : '';
        // Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia (bỏ Phường/Xã với địa chỉ nước ngoài)
        const fullAddr = ghepDiaChiChuThe(valDiaChi, valPhuongXa, valTinhThanh, valQuocGia);

        // Duplicate Check
        const rows = Array.from(tbodyTC.querySelectorAll('tr')).filter(r => r.dataset.giayTo);
        const isDuplicate = rows.some(r => r.dataset.giayTo === valGiayTo && r !== editingRowTC && valGiayTo !== '-');
        if (isDuplicate) {
            addError(elGiayTo, 'Chủ thể này đã tồn tại trong danh sách. Vui lòng kiểm tra lại.');
            return;
        }

        if (editingRowTC) {
            // Update
            editingRowTC.dataset.loai = loaiChuTheTC.value;
            editingRowTC.dataset.ten = valTen;
            editingRowTC.dataset.ngaySinh = valNgaySinh;
            editingRowTC.dataset.giayTo = valGiayTo;
            editingRowTC.dataset.diachi = valDiaChi;
            editingRowTC.dataset.ward = valPhuongXa;
            editingRowTC.dataset.tinhthanh = valTinhThanh;
            editingRowTC.dataset.quocgia = valQuocGia;

            editingRowTC.children[0].innerText = loaiChuTheTC.options[loaiChuTheTC.selectedIndex].text;
            editingRowTC.children[1].innerText = valGiayTo;
            editingRowTC.children[2].innerText = valNgaySinh || '-';
            editingRowTC.children[3].innerText = valTen;
            editingRowTC.children[4].innerText = fullAddr;
            
            btnLuuTC.innerText = 'THÊM VÀO DANH SÁCH';
            editingRowTC = null;
        } else {
            // Insert
            if (tbodyTC.children.length === 1 && tbodyTC.querySelector('td[colspan]')) {
                tbodyTC.innerHTML = '';
            }

            const tr = document.createElement('tr');
            tr.dataset.loai = loaiChuTheTC.value;
            tr.dataset.ten = valTen;
            tr.dataset.ngaySinh = valNgaySinh;
            tr.dataset.giayTo = valGiayTo;
            tr.dataset.diachi = valDiaChi;
            tr.dataset.ward = valPhuongXa;
            tr.dataset.tinhthanh = valTinhThanh;
            tr.dataset.quocgia = valQuocGia;

            tr.innerHTML = `
                <td>${loaiChuTheTC.options[loaiChuTheTC.selectedIndex].text}</td>
                <td>${valGiayTo}</td>
                <td>${valNgaySinh || '-'}</td>
                <td>${valTen}</td>
                <td>${fullAddr}</td>
                <td style="text-align: center;">
                    <div class="grid-row-actions">
                        <button type="button" class="grid-action-btn edit btn-sua-tc" title="Sửa thông tin"><i class="fa-solid fa-pen"></i><span>Sửa</span></button>
                        <button type="button" class="grid-action-btn delete btn-xoa-tc" title="Xóa dòng"><i class="fa-solid fa-trash-can"></i><span>Xóa</span></button>
                    </div>
                </td>
            `;

            tr.querySelector('.btn-xoa-tc').addEventListener('click', () => {
                tr.remove();
                if (tbodyTC.children.length === 0) {
                    tbodyTC.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">Chưa có dữ liệu.</td></tr>';
                }
            });

            tr.querySelector('.btn-sua-tc').addEventListener('click', () => {
                editingRowTC = tr;
                loaiChuTheTC.value = tr.dataset.loai;
                loaiChuTheTC.dispatchEvent(new Event('change'));

                // Use timeout to let fields render
                setTimeout(() => {
                    const tenInput = document.getElementById('tt_ten');
                    const ngaySinhInput = document.getElementById('tt_ngaysinh');
                    const giaytoInput = document.getElementById('tt_sogiayto');
                    const qgSelect = document.getElementById('tc_quocgia');
                    
                    if (tenInput) tenInput.value = tr.dataset.ten;
                    if (ngaySinhInput) ngaySinhInput.value = tr.dataset.ngaySinh || '';
                    if (giaytoInput) giaytoInput.value = tr.dataset.giayTo;
                    if (qgSelect) {
                        qgSelect.value = tr.dataset.quocgia;
                        qgSelect.dispatchEvent(new Event('change'));
                        setTimeout(() => {
                            const ttField = document.getElementById('tc_tinhthanh_select') || document.getElementById('tc_tinhthanh_input');
                            if (ttField) ttField.value = tr.dataset.tinhthanh;
                            ganPhuongXa('tc', tr.dataset.ward);
                        }, 20);
                    }
                    const dcInput = document.getElementById('tc_diachi');
                    if (dcInput) dcInput.value = tr.dataset.diachi;
                }, 50);

                btnLuuTC.innerText = 'CẬP NHẬT';
                subFormBenTheChap.classList.remove('hidden');
                btnThemTC.classList.add('hidden');
                btnHuyTC.classList.remove('hidden');
            });

            tbodyTC.appendChild(tr);
        }

        // Form vẫn mở, xóa trắng để nhập người tiếp theo
        wrapperTableTC.classList.remove('hidden');
        btnHuyTC.classList.add('hidden');
        loaiChuTheTC.value = 'cd_vn';
        loaiChuTheTC.dispatchEvent(new Event('change'));
        resetTCForm();
    });

    // 4. Grid Bên nhận thế chấp operations
    const subFormBenNhanTheChap = document.getElementById('subFormBenNhanTheChap');
    const btnHuyNTC = document.getElementById('btnHuyNTC');
    const btnLuuNTC = document.getElementById('btnLuuNTC');
    const tbodyNTC = document.getElementById('tbodyNTC');
    const wrapperTableNTC = document.getElementById('wrapperTableNTC');

    btnThemNTC.addEventListener('click', () => {
        subFormBenNhanTheChap.classList.remove('hidden');
        btnThemNTC.classList.add('hidden');
        btnHuyNTC.classList.remove('hidden');
        resetNTCForm();
    });

    btnHuyNTC.addEventListener('click', () => {
        btnHuyNTC.classList.add('hidden');
        resetNTCForm();
        btnLuuNTC.innerText = 'THÊM VÀO DANH SÁCH';
        editingRowNTC = null;
    });

    const resetNTCForm = () => {
        document.getElementById('ntc_ten').value = '';
        document.getElementById('ntc_quocgia').value = 'Việt Nam';
        document.getElementById('ntc_quocgia').dispatchEvent(new Event('change'));
        document.getElementById('ntc_diachi').value = '';
        ganPhuongXa('ntc', '');
        subFormBenNhanTheChap.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        subFormBenNhanTheChap.querySelectorAll('.error-text, .dbvn-err').forEach(el => el.remove());
    };

    btnLuuNTC.addEventListener('click', () => {
        subFormBenNhanTheChap.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        subFormBenNhanTheChap.querySelectorAll('.error-text, .dbvn-err').forEach(el => el.remove());

        let localValid = true;
        const addError = (el, text) => {
            localValid = false;
            el.classList.add('is-invalid');
            const span = document.createElement('span');
            span.className = 'error-text';
            span.innerText = text;
            el.parentElement.appendChild(span);
        };

        const elTen = document.getElementById('ntc_ten');
        const elQuocGia = document.getElementById('ntc_quocgia');
        const elTinhThanh = document.getElementById('ntc_tinhthanh_select') || document.getElementById('ntc_tinhthanh_input');
        const elDiaChi = document.getElementById('ntc_diachi');

        if (elTen && !elTen.value.trim()) addError(elTen, 'Đây là trường bắt buộc');
        if (elQuocGia && !elQuocGia.value) addError(elQuocGia, 'Đây là trường bắt buộc');
        if (elTinhThanh && !elTinhThanh.value.trim()) addError(elTinhThanh, 'Đây là trường bắt buộc');
        // Phường/Xã bắt buộc khi Quốc gia là Việt Nam (ô đang hiển thị)
        const pxNTC = layPhuongXa('ntc');
        if (pxNTC && pxNTC.isVisible() && !pxNTC.value()) addError(pxNTC.select, 'Đây là trường bắt buộc');
        if (elDiaChi && !elDiaChi.value.trim()) addError(elDiaChi, 'Đây là trường bắt buộc');

        if (!localValid) return;

        const valTen = elTen.value.trim();
        const valQuocGia = elQuocGia.value;
        const valTinhThanh = elTinhThanh.value.trim();
        const valDiaChi = elDiaChi.value.trim();
        const valPhuongXa = pxNTC ? pxNTC.value() : '';
        // Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia (bỏ Phường/Xã với địa chỉ nước ngoài)
        const fullAddr = ghepDiaChiChuThe(valDiaChi, valPhuongXa, valTinhThanh, valQuocGia);

        // Duplicate Check by Name and address
        const rows = Array.from(tbodyNTC.querySelectorAll('tr')).filter(r => r.dataset.ten);
        const isDuplicate = rows.some(r => r.dataset.ten === valTen && r.dataset.diachi === valDiaChi && r !== editingRowNTC);
        if (isDuplicate) {
            addError(elTen, 'Chủ thể này đã tồn tại trong danh sách. Vui lòng kiểm tra lại.');
            return;
        }

        if (editingRowNTC) {
            editingRowNTC.dataset.ten = valTen;
            editingRowNTC.dataset.diachi = valDiaChi;
            editingRowNTC.dataset.ward = valPhuongXa;
            editingRowNTC.dataset.tinhthanh = valTinhThanh;
            editingRowNTC.dataset.quocgia = valQuocGia;

            editingRowNTC.children[0].innerText = valTen;
            editingRowNTC.children[1].innerText = fullAddr;

            btnLuuNTC.innerText = 'THÊM VÀO DANH SÁCH';
            editingRowNTC = null;
        } else {
            if (tbodyNTC.children.length === 1 && tbodyNTC.querySelector('td[colspan]')) {
                tbodyNTC.innerHTML = '';
            }

            const tr = document.createElement('tr');
            tr.dataset.ten = valTen;
            tr.dataset.diachi = valDiaChi;
            tr.dataset.ward = valPhuongXa;
            tr.dataset.tinhthanh = valTinhThanh;
            tr.dataset.quocgia = valQuocGia;

            tr.innerHTML = `
                <td>${valTen}</td>
                <td>${fullAddr}</td>
                <td style="text-align: center;">
                    <div class="grid-row-actions">
                        <button type="button" class="grid-action-btn edit btn-sua-ntc" title="Sửa thông tin"><i class="fa-solid fa-pen"></i><span>Sửa</span></button>
                        <button type="button" class="grid-action-btn delete btn-xoa-ntc" title="Xóa dòng"><i class="fa-solid fa-trash-can"></i><span>Xóa</span></button>
                    </div>
                </td>
            `;

            tr.querySelector('.btn-xoa-ntc').addEventListener('click', () => {
                tr.remove();
                if (tbodyNTC.children.length === 0) {
                    tbodyNTC.innerHTML = '<tr><td colspan="3" style="text-align: center; color: var(--text-muted);">Chưa có dữ liệu.</td></tr>';
                }
            });

            tr.querySelector('.btn-sua-ntc').addEventListener('click', () => {
                editingRowNTC = tr;
                elTen.value = tr.dataset.ten;
                elQuocGia.value = tr.dataset.quocgia;
                elQuocGia.dispatchEvent(new Event('change'));
                
                setTimeout(() => {
                    const ttField = document.getElementById('ntc_tinhthanh_select') || document.getElementById('ntc_tinhthanh_input');
                    if (ttField) ttField.value = tr.dataset.tinhthanh;
                    ganPhuongXa('ntc', tr.dataset.ward);
                }, 20);

                elDiaChi.value = tr.dataset.diachi;

                btnLuuNTC.innerText = 'CẬP NHẬT';
                subFormBenNhanTheChap.classList.remove('hidden');
                btnThemNTC.classList.add('hidden');
                btnHuyNTC.classList.remove('hidden');
            });

            tbodyNTC.appendChild(tr);
        }

        // Form vẫn mở, xóa trắng để nhập người tiếp theo
        wrapperTableNTC.classList.remove('hidden');
        btnHuyNTC.classList.add('hidden');
        resetNTCForm();
    });

    // Copy Logged In User to Bên Nhận Thế Chấp
    if (btnLayNguoiDangKy) {
        btnLayNguoiDangKy.addEventListener('click', () => {
            const elTen = document.getElementById('ntc_ten');
            const elQuocGia = document.getElementById('ntc_quocgia');
            const elDiaChi = document.getElementById('ntc_diachi');

            if (elTen) elTen.value = "CÔNG TY TNHH PHÁT TRIỂN CÔNG NGHỆ VÀ TRUYỀN THÔNG FIS";
            if (elQuocGia) {
                elQuocGia.value = "Việt Nam";
                elQuocGia.dispatchEvent(new Event('change'));
            }
            if (elDiaChi) elDiaChi.value = "Số 10, Phố Duy Tân";

            setTimeout(() => {
                const ttField = document.getElementById('ntc_tinhthanh_select') || document.getElementById('ntc_tinhthanh_input');
                if (ttField) ttField.value = "Hà Nội";
                ganPhuongXa('ntc', 'Phường Cầu Giấy');
            }, 20);

            // Open the subform and adjust buttons
            subFormBenNhanTheChap.classList.remove('hidden');
            btnThemNTC.classList.add('hidden');
            btnHuyNTC.classList.remove('hidden');
            
            // Hide this button immediately since it was clicked once
            btnLayNguoiDangKy.classList.add('hidden');
        });
    }

    // 5. Form Show/Hide based on asset categories
    const toggles = [
        { chk: 'chkSoKhung', grid: 'gridSoKhung' },
        { chk: 'chkTauCa', grid: 'gridTauCa' },
        { chk: 'chkQuyenTaiSan', grid: 'gridQuyenTaiSan' },
        { chk: 'chkHangHoa', grid: 'gridHangHoa' },
        { chk: 'chkChungKhoan', grid: 'gridChungKhoan' }
    ];

    const placeAssetBlocksByCheckbox = () => {
        toggles.forEach(({ chk, grid }) => {
            const checkbox = document.getElementById(chk);
            const block = document.getElementById(grid);
            const checkItem = checkbox?.closest('.check-item');
            if (checkItem && block) {
                checkItem.insertAdjacentElement('afterend', block);
            }
        });
    };
    placeAssetBlocksByCheckbox();

    toggles.forEach(t => {
        const chk = document.getElementById(t.chk);
        const grid = document.getElementById(t.grid);
        if (chk && grid) {
            chk.addEventListener('change', (e) => {
                if (e.target.checked) {
                    grid.classList.remove('hidden');
                    if (t.chk === 'chkTauCa') {
                        if (tbodyTauCa && tbodyTauCa.querySelectorAll('tr').length === 0) {
                            document.getElementById('btnThemTauCa')?.click();
                        }
                    }
                } else {
                    grid.classList.add('hidden');
                }
            });
        }
    });

    const assetDescriptionFields = [
        { chk: 'chkCayHangNam', wrapper: 'descCayHangNamWrapper', input: 'descCayHangNam', key: 'cayHangNam' },
        { chk: 'chkDongSanKhac', wrapper: 'descDongSanKhacWrapper', input: 'descDongSanKhac', key: 'dongSanKhac' }
    ];

    const toggleAssetDescription = ({ chk, wrapper, input }) => {
        const checkbox = document.getElementById(chk);
        const wrapperEl = document.getElementById(wrapper);
        const inputEl = document.getElementById(input);
        if (!checkbox || !wrapperEl || !inputEl) return;

        if (checkbox.checked) {
            wrapperEl.classList.remove('hidden');
        } else {
            wrapperEl.classList.add('hidden');
            inputEl.value = '';
            inputEl.classList.remove('is-invalid');
        }
    };

    assetDescriptionFields.forEach(field => {
        const checkbox = document.getElementById(field.chk);
        checkbox?.addEventListener('change', () => toggleAssetDescription(field));
        toggleAssetDescription(field);
    });

    // Hàng hóa luân chuyển / Kho hàng: chọn một hoặc cả hai (Mẫu số 01d1 mục 5.2)
    const chkHHLuanChuyen = document.getElementById('chkHHLuanChuyen');
    const chkHHKhoHang = document.getElementById('chkHHKhoHang');
    const toggleHangHoa = () => {
        document.getElementById('fieldsLuanChuyen')?.classList.toggle('hidden', !chkHHLuanChuyen?.checked);
        document.getElementById('fieldsKhoHang')?.classList.toggle('hidden', !chkHHKhoHang?.checked);
    };
    chkHHLuanChuyen?.addEventListener('change', toggleHangHoa);
    chkHHKhoHang?.addEventListener('change', toggleHangHoa);

    // Quyền tài sản: phát sinh từ hợp đồng hoặc từ căn cứ khác (Mẫu số 01d1 mục 5.4)
    const toggleCanCuQuyen = () => {
        const loai = document.querySelector('input[name="qtsLoaiCanCu"]:checked')?.value || '';
        const hd = document.getElementById('qtsKhoiHopDong');
        const ck = document.getElementById('qtsKhoiCanCuKhac');
        if (hd) hd.style.display = loai === 'hopDong' ? 'grid' : 'none';
        if (ck) ck.style.display = loai === 'canCuKhac' ? 'grid' : 'none';
    };
    document.querySelectorAll('input[name="qtsLoaiCanCu"]').forEach(r => r.addEventListener('change', toggleCanCuQuyen));

    // 6. Grid Số Khung operations
    const chkAllSK = document.getElementById('chkAllSK');

    document.getElementById('btnThemSoKhung')?.addEventListener('click', () => {
        const tr = document.createElement('tr');
        const count = tbodySoKhung.querySelectorAll('tr').length + 1;

        tr.innerHTML = `
            <td style="text-align: center;"><input type="checkbox" class="chk-row-sk"></td>
            <td class="stt-sk">${count}</td>
            <td>
                <select class="form-control" required>
                    <option value="Mô tô">Mô tô</option>
                    <option value="Ô tô">Ô tô</option>
                    <option value="Xe máy chuyên dùng">Xe máy chuyên dùng</option>
                </select>
            </td>
            <td><input type="text" class="form-control" required></td>
            <td><input type="text" class="form-control" required></td>
            <td><input type="text" class="form-control"></td>
            <td><input type="text" class="form-control"></td>
            ${khTbTheChapCells(typeof r !== 'undefined' ? r : null)}
            <td><button type=\"button\" class=\"btn btn-danger btn-xoa-row-sk\" style="padding: 4px 8px; font-size:12px;">X</button></td>
        `;
        tbodySoKhung.appendChild(tr);
    });

    chkAllSK?.addEventListener('change', (e) => {
        tbodySoKhung.querySelectorAll('.chk-row-sk').forEach(cb => cb.checked = e.target.checked);
    });

    document.getElementById('btnXoaSoKhung')?.addEventListener('click', () => {
        const checkedRows = tbodySoKhung.querySelectorAll('.chk-row-sk:checked');
        if (checkedRows.length === 0) {
            showWarning('Lỗi xóa số khung', 'Vui lòng tích chọn ít nhất một số khung để thực hiện thao tác xóa.', true, false);
            return;
        }
        tbodySoKhung.querySelectorAll('tr').forEach(tr => {
            if (tr.querySelector('.chk-row-sk')?.checked) tr.remove();
        });
        resetSKIndices();
    });

    tbodySoKhung?.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-xoa-row-sk')) {
            e.target.closest('tr').remove();
            resetSKIndices();
        }
    });

    const resetSKIndices = () => {
        tbodySoKhung.querySelectorAll('.stt-sk').forEach((td, i) => td.innerText = i + 1);
        if (chkAllSK) chkAllSK.checked = false;
    };

    // 7. Grid Phương Tiện operations
    const chkAllTC = document.getElementById('chkAllTC');

    document.getElementById('btnThemTauCa')?.addEventListener('click', () => {
        const tr = document.createElement('tr');
        const count = tbodyTauCa.querySelectorAll('tr').length + 1;

        tr.innerHTML = `
            <td style="text-align: center;"><input type="checkbox" class="chk-row-tc"></td>
            <td class="stt-tc">${count}</td>
            <td><input type="text" class="form-control" required></td>
            <td><input type="text" class="form-control" required></td>
            <td><input type="text" class="form-control"></td>
            <td><input type="text" class="form-control"></td>
            ${khTbTheChapCells(typeof r !== 'undefined' ? r : null)}
            <td><button type=\"button\" class=\"btn btn-danger btn-xoa-row-tc\" style="padding: 4px 8px; font-size:12px;">X</button></td>
        `;
        tbodyTauCa.appendChild(tr);
    });

    chkAllTC?.addEventListener('change', (e) => {
        tbodyTauCa.querySelectorAll('.chk-row-tc').forEach(cb => cb.checked = e.target.checked);
    });

    document.getElementById('btnXoaTauCa')?.addEventListener('click', () => {
        if (tbodyTauCa.querySelectorAll('.chk-row-tc:checked').length === 0) {
            showWarning('Lỗi xóa phương tiện', 'Vui lòng tích chọn ít nhất một phương tiện để thực hiện thao tác xóa.', true, false);
            return;
        }
        tbodyTauCa.querySelectorAll('tr').forEach(tr => {
            if (tr.querySelector('.chk-row-tc')?.checked) tr.remove();
        });
        resetTCIndices();
    });

    tbodyTauCa?.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-xoa-row-tc')) {
            e.target.closest('tr').remove();
            resetTCIndices();
        }
    });

    const resetTCIndices = () => {
        tbodyTauCa.querySelectorAll('.stt-tc').forEach((td, i) => td.innerText = i + 1);
        if (chkAllTC) chkAllTC.checked = false;
    };

    // 6b. Vùng tìm kiếm nhanh - Bảng thông tin Số khung
    const quickFilterContains = (value, term) => !term || (value || '').toLowerCase().includes(term.toLowerCase());

    document.getElementById('btnApplySKFilter')?.addEventListener('click', () => {
        const type = document.getElementById('filterSKType').value;
        const frameNo = document.getElementById('filterSKFrameNo').value.trim();
        const engineNo = document.getElementById('filterSKEngineNo').value.trim();
        const plateNo = document.getElementById('filterSKPlateNo').value.trim();

        tbodySoKhung.querySelectorAll('tr').forEach(tr => {
            const cells = tr.querySelectorAll('td');
            const rowType = cells[2]?.querySelector('select')?.value || '';
            const inputs = tr.querySelectorAll('td input[type="text"]');
            const rowFrameNo = inputs[0]?.value || '';
            const rowEngineNo = inputs[1]?.value || '';
            const rowPlateNo = inputs[2]?.value || '';

            const matches = (!type || rowType === type)
                && quickFilterContains(rowFrameNo, frameNo)
                && quickFilterContains(rowEngineNo, engineNo)
                && quickFilterContains(rowPlateNo, plateNo);

            tr.style.display = matches ? '' : 'none';
        });
        if (chkAllSK) chkAllSK.checked = false;
    });

    document.getElementById('btnClearSKFilter')?.addEventListener('click', () => {
        ['filterSKType', 'filterSKFrameNo', 'filterSKEngineNo', 'filterSKPlateNo'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        tbodySoKhung.querySelectorAll('tr').forEach(tr => tr.style.display = '');
        if (chkAllSK) chkAllSK.checked = false;
    });

    // 7b. Vùng tìm kiếm nhanh - Bảng thông tin Phương tiện
    document.getElementById('btnApplyTCFilter')?.addEventListener('click', () => {
        const name = document.getElementById('filterTCName').value.trim();
        const owner = document.getElementById('filterTCOwner').value.trim();
        const regNo = document.getElementById('filterTCRegNo').value.trim();

        tbodyTauCa.querySelectorAll('tr').forEach(tr => {
            const inputs = tr.querySelectorAll('td input[type="text"]');
            const rowName = inputs[0]?.value || '';
            const rowOwner = inputs[1]?.value || '';
            const rowRegCert = inputs[2]?.value || '';

            const matches = quickFilterContains(rowName, name)
                && quickFilterContains(rowOwner, owner)
                && quickFilterContains(rowRegCert, regNo);

            tr.style.display = matches ? '' : 'none';
        });
        if (chkAllTC) chkAllTC.checked = false;
    });

    document.getElementById('btnClearTCFilter')?.addEventListener('click', () => {
        ['filterTCName', 'filterTCOwner', 'filterTCRegNo'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
        });
        tbodyTauCa.querySelectorAll('tr').forEach(tr => tr.style.display = '');
        if (chkAllTC) chkAllTC.checked = false;
    });

    // 8. Excel Import Modal Simulation (Thành công một phần)
    const importModal = document.getElementById('importModal');
    const btnCloseImportModal = document.getElementById('btnCloseImportModal');
    const btnCancelImport = document.getElementById('btnCancelImport');
    const btnDownloadTemplateInModal = document.getElementById('btnDownloadTemplateInModal');
    const dropzoneExcel = document.getElementById('dropzoneExcel');
    const fileExcelInput = document.getElementById('fileExcelInput');
    const importProgressWrapper = document.getElementById('importProgressWrapper');
    const importProgressBar = document.getElementById('importProgressBar');
    const importProgressPercent = document.getElementById('importProgressPercent');
    const importResultWrapper = document.getElementById('importResultWrapper');
    const importSuccessSummary = document.getElementById('importSuccessSummary');
    const importErrorSummary = document.getElementById('importErrorSummary');
    const importErrorContainer = document.getElementById('importErrorContainer');
    const tbodyImportErrors = document.getElementById('tbodyImportErrors');
    const btnSubmitImport = document.getElementById('btnSubmitImport');

    let currentImportType = 'sk'; // 'sk' = Số khung, 'pt' = Phương tiện
    let importedValidRecords = [];

    const openImportModal = (type) => {
        currentImportType = type;
        document.getElementById('importModalTitle').innerText = type === 'sk' ? 'Tải lên danh sách Số khung' : 'Tải lên danh sách Phương tiện';
        
        // Reset states
        importedValidRecords = [];
        fileExcelInput.value = '';
        importProgressWrapper.classList.add('hidden');
        importResultWrapper.classList.add('hidden');
        importErrorContainer.classList.add('hidden');
        btnSubmitImport.disabled = true;
        document.getElementById('dropzoneText').innerText = 'Kéo thả tệp tin Excel (.xls, .xlsx) vào đây hoặc click để chọn tệp';
        
        importModal.classList.remove('hidden');
    };

    document.getElementById('btnImportSK')?.addEventListener('click', () => openImportModal('sk'));
    document.getElementById('btnImportPT')?.addEventListener('click', () => openImportModal('pt'));

    const closeImport = () => importModal.classList.add('hidden');
    btnCloseImportModal?.addEventListener('click', closeImport);
    btnCancelImport?.addEventListener('click', closeImport);

    // File download simulation from forms or modal
    const downloadTemplateFile = (btnEl) => {
        const filename = currentImportType === 'sk'
            ? 'Mau_Import_SoKhung.xlsx'
            : 'Mau_Import_PhuongTien.xlsx';

        // Tải file mẫu thật trong thư mục Bieu_mau/Bien_phap_bao_dam
        const a = document.createElement('a');
        a.href = '../../Bieu_mau/Bien_phap_bao_dam/' + filename;
        a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();
    };

    btnDownloadTemplateInModal?.addEventListener('click', (e) => downloadTemplateFile(e.currentTarget));
    document.getElementById('btnFileMauSK')?.addEventListener('click', (e) => { currentImportType = 'sk'; downloadTemplateFile(e.currentTarget); });
    document.getElementById('btnFileMauPT')?.addEventListener('click', (e) => { currentImportType = 'pt'; downloadTemplateFile(e.currentTarget); });

    dropzoneExcel?.addEventListener('click', () => fileExcelInput.click());
    fileExcelInput?.addEventListener('click', (e) => {
        e.stopPropagation();
    });
    fileExcelInput?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleExcelUpload(file);
    });

    // Drag & Drop
    dropzoneExcel?.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzoneExcel.style.borderColor = 'var(--secondary-color)';
    });
    dropzoneExcel?.addEventListener('dragleave', () => {
        dropzoneExcel.style.borderColor = 'var(--border-color)';
    });
    dropzoneExcel?.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzoneExcel.style.borderColor = 'var(--border-color)';
        const file = e.dataTransfer.files[0];
        if (file) handleExcelUpload(file);
    });

    const handleExcelUpload = (file) => {
        const ext = file.name.split('.').pop().toLowerCase();
        if (ext !== 'xls' && ext !== 'xlsx') {
            showFieldError(dropzoneExcel, 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng Excel (.xls, .xlsx).');
            return;
        }
        if (file.size > 20 * 1024 * 1024) {
            showFieldError(dropzoneExcel, 'Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.');
            return;
        }

        clearFieldError(dropzoneExcel);
        document.getElementById('dropzoneText').innerText = file.name;
        simulateImportProgress();
    };

    const simulateImportProgress = () => {
        importProgressWrapper.classList.remove('hidden');
        importResultWrapper.classList.add('hidden');
        btnSubmitImport.disabled = true;
        
        let progress = 0;
        importProgressBar.style.width = '0%';
        importProgressPercent.innerText = '0%';

        const interval = setInterval(() => {
            progress += 10;
            importProgressBar.style.width = progress + '%';
            importProgressPercent.innerText = progress + '%';
            
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(showImportResults, 200);
            }
        }, 150);
    };

    const showImportResults = () => {
        importProgressWrapper.classList.add('hidden');
        importResultWrapper.classList.remove('hidden');
        tbodyImportErrors.innerHTML = '';
        
        if (currentImportType === 'sk') {
            // Simulated Số khung import
            importedValidRecords = [
                { loai: 'Ô tô', hieu: 'Toyota Camry', khung: 'TOYOTA839210', may: '2AZ-FE', bien: '30K-123.45' },
                { loai: 'Mô tô', hieu: 'Honda SH', khung: 'HONDA928371', may: 'JF56E', bien: '29H1-999.99' },
                { loai: 'Ô tô', hieu: 'Ford Ranger', khung: 'FORD773910', may: 'EcoBlue', bien: '29C-555.22' },
                { loai: 'Xe máy chuyên dùng', hieu: 'Máy xúc Komatsu PC200', khung: 'KOMATSU110292', may: 'SAA6D107E', bien: '' },
                { loai: 'Mô tô', hieu: 'Yamaha Exciter', khung: 'YAMAHA291039', may: 'G3D4E', bien: '29G1-234.56' },
                { loai: 'Ô tô', hieu: 'Kia Morning', khung: 'KIA938102', may: 'Kappa', bien: '30A-992.83' },
                { loai: 'Ô tô', hieu: 'Hyundai Accent', khung: 'HYUNDAI88201', may: 'Kappa', bien: '30G-739.10' }
            ];

            const errors = [
                { line: 3, msg: 'Số khung chứa ký tự không hợp lệ.' },
                { line: 5, msg: 'Nhãn hiệu, màu sơn không được để trống.' }
            ];

            importSuccessSummary.innerText = `Thành công: ${importedValidRecords.length} dòng.`;
            importErrorSummary.innerText = `Lỗi: ${errors.length} dòng (Bị loại bỏ).`;

            if (errors.length > 0) {
                importErrorContainer.classList.remove('hidden');
                errors.forEach(e => {
                    tbodyImportErrors.innerHTML += `
                        <tr>
                            <td style="font-weight:600; text-align:center;">Dòng ${e.line}</td>
                            <td>Dòng ${e.line}: ${e.msg}</td>
                        </tr>
                    `;
                });
            }
        } else {
            // Simulated Phương tiện import
            importedValidRecords = [
                { hieu: 'Tàu cá HP-9028', chu: 'Bùi Văn Hán', soGCN: 'HP9028-GCN', cap: 'Cấp I' },
                { hieu: 'Sà lan SG-3829', chu: 'Công ty Vận tải Sông Biển', soGCN: 'SG3829-GCN', cap: 'Cấp II' },
                { hieu: 'Đầu kéo lửa D19E', chu: 'Tổng công ty Đường sắt VN', soGCN: 'DSVN-190', cap: 'Cấp I' },
                { hieu: 'Tàu cá QB-99281', chu: 'Trần Văn Nam', soGCN: 'QB99281-GCN', cap: 'Cấp III' },
                { hieu: 'Tàu vỏ gỗ ĐNa-9302', chu: 'Lê Văn Tám', soGCN: 'DNA9302-GCN', cap: 'Cấp II' },
                { hieu: 'Máy kéo Belarus', chu: 'Hợp tác xã nông nghiệp 1', soGCN: 'BLR-9382', cap: 'Cấp I' },
                { hieu: 'Tàu kéo biển Đà Nẵng', chu: 'Công ty Cảng Đà Nẵng', soGCN: 'DN-TUG-01', cap: 'Cấp II' }
            ];

            const errors = [
                { line: 2, msg: 'Tên phương tiện không được để trống.' },
                { line: 4, msg: 'Tên/Họ tên chủ sở hữu không được để trống.' },
                { line: 9, msg: 'Số đăng ký chứa ký tự không hợp lệ.' }
            ];

            importSuccessSummary.innerText = `Thành công: ${importedValidRecords.length} dòng.`;
            importErrorSummary.innerText = `Lỗi: ${errors.length} dòng (Bị loại bỏ).`;

            if (errors.length > 0) {
                importErrorContainer.classList.remove('hidden');
                errors.forEach(e => {
                    tbodyImportErrors.innerHTML += `
                        <tr>
                            <td style="font-weight:600; text-align:center;">Dòng ${e.line}</td>
                            <td>Dòng ${e.line}: ${e.msg}</td>
                        </tr>
                    `;
                });
            }
        }

        btnSubmitImport.disabled = importedValidRecords.length === 0;
    };

    btnSubmitImport?.addEventListener('click', () => {
        const isRowBlank = (tr) => {
            const inputs = tr.querySelectorAll('input[type="text"]');
            for (let input of inputs) {
                if (input.value.trim() !== '') return false;
            }
            return true;
        };

        if (currentImportType === 'sk') {
            // Add valid records to Số Khung grid
            tbodySoKhung.querySelectorAll('tr').forEach(tr => {
                if (isRowBlank(tr) || (tr.children.length === 1 && tr.querySelector('td:not([style])'))) {
                    tr.remove();
                }
            });
            importedValidRecords.forEach(r => {
                const count = tbodySoKhung.querySelectorAll('tr').length + 1;
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td style="text-align: center;"><input type="checkbox" class="chk-row-sk"></td>
                    <td class="stt-sk">${count}</td>
                    <td>
                        <select class="form-control" required>
                            <option value="Mô tô" ${r.loai === 'Mô tô' ? 'selected' : ''}>Mô tô</option>
                            <option value="Ô tô" ${r.loai === 'Ô tô' ? 'selected' : ''}>Ô tô</option>
                            <option value="Xe máy chuyên dùng" ${r.loai === 'Xe máy chuyên dùng' ? 'selected' : ''}>Xe máy chuyên dùng</option>
                        </select>
                    </td>
                    <td><input type="text" class="form-control" value="${r.hieu}" required></td>
                    <td><input type="text" class="form-control" value="${r.khung}" required></td>
                    <td><input type="text" class="form-control" value="${r.may}"></td>
                    <td><input type="text" class="form-control" value="${r.bien}"></td>
                    ${khTbTheChapCells(typeof r !== 'undefined' ? r : null)}
                    <td><button type=\"button\" class=\"btn btn-danger btn-xoa-row-sk\" style="padding: 4px 8px; font-size:12px;">X</button></td>
                `;
                tbodySoKhung.appendChild(tr);
            });
            resetSKIndices();
        } else {
            // Add valid records to Phương tiện grid
            tbodyTauCa.querySelectorAll('tr').forEach(tr => {
                if (isRowBlank(tr) || (tr.children.length === 1 && tr.querySelector('td:not([style])'))) {
                    tr.remove();
                }
            });
            importedValidRecords.forEach(r => {
                const count = tbodyTauCa.querySelectorAll('tr').length + 1;
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td style="text-align: center;"><input type="checkbox" class="chk-row-tc"></td>
                    <td class="stt-tc">${count}</td>
                    <td><input type="text" class="form-control" value="${r.hieu}" required></td>
                    <td><input type="text" class="form-control" value="${r.chu}" required></td>
                    <td><input type="text" class="form-control" value="${r.soGCN}"></td>
                    <td><input type="text" class="form-control" value="${r.cap}"></td>
                    ${khTbTheChapCells(typeof r !== 'undefined' ? r : null)}
                    <td><button type=\"button\" class=\"btn btn-danger btn-xoa-row-tc\" style="padding: 4px 8px; font-size:12px;">X</button></td>
                `;
                tbodyTauCa.appendChild(tr);
            });
            resetTCIndices();
        }

        closeImport();
    });


    // 9. Validation Lifecycle Modals (5 Steps)
    const warningModal = document.getElementById('warningModal');
    const warningModalTitle = document.getElementById('warningModalTitle');
    const warningModalMessage = document.getElementById('warningModalMessage');
    const warningModalHeader = document.getElementById('warningModalHeader');
    const warningModalIcon = document.getElementById('warningModalIcon');
    const c08UploadWrapper = document.getElementById('c08UploadWrapper');
    const c08ProofFile = document.getElementById('c08ProofFile');
    const btnCancelWarning = document.getElementById('btnCancelWarning');
    const btnConfirmWarning = document.getElementById('btnConfirmWarning');
    const btnCloseWarningModal = document.getElementById('btnCloseWarningModal');

    const showWarning = (title, message, isRed = true, showC08Proof = false) => {
        warningModalTitle.innerText = title;
        warningModalMessage.innerText = message;
        
        if (isRed) {
            warningModalHeader.style.backgroundColor = '#fef2f2';
            warningModalHeader.style.borderBottomColor = '#fee2e2';
            warningModalTitle.style.color = '#991b1b';
            warningModalIcon.innerText = '🔴';
            btnConfirmWarning.style.display = 'none';
        } else {
            // Yellow override Warning
            warningModalHeader.style.backgroundColor = '#fffbeb';
            warningModalHeader.style.borderBottomColor = '#fef3c7';
            warningModalTitle.style.color = '#92400e';
            warningModalIcon.innerText = '⚠️';
            btnConfirmWarning.style.display = 'inline-flex';
            btnConfirmWarning.disabled = true; // Required proof upload first
        }

        if (showC08Proof) {
            c08UploadWrapper.classList.remove('hidden');
            c08ProofFile.value = '';
            const lbl = document.getElementById('lblFileNameC08');
            if (lbl) lbl.innerText = 'Chưa chọn tệp';
            const actions = document.getElementById('actionsC08');
            if (actions) actions.style.display = 'none';
        } else {
            c08UploadWrapper.classList.add('hidden');
        }

        warningModal.classList.remove('hidden');
    };

    const closeWarning = () => warningModal.classList.add('hidden');
    btnCancelWarning?.addEventListener('click', closeWarning);
    btnCloseWarningModal?.addEventListener('click', closeWarning);

    // Watch override proof file upload to enable Warning continue
    c08ProofFile?.addEventListener('change', (e) => {
        const file = e.target.files[0];
        const actions = document.getElementById('actionsC08');
        const lnk = document.getElementById('lnkXemFileC08');
        const lbl = document.getElementById('lblFileNameC08');
        if (file) {
            const ext = file.name.split('.').pop().toLowerCase();
            if (ext !== 'pdf') {
                showFieldError(c08ProofFile, 'Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.');
                c08ProofFile.value = '';
                if (lbl) lbl.innerText = 'Chưa chọn tệp';
                if (actions) actions.style.display = 'none';
                btnConfirmWarning.disabled = true;
                return;
            }
            if (file.size > 20 * 1024 * 1024) {
                showFieldError(c08ProofFile, 'Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.');
                c08ProofFile.value = '';
                if (lbl) lbl.innerText = 'Chưa chọn tệp';
                if (actions) actions.style.display = 'none';
                btnConfirmWarning.disabled = true;
                return;
            }
            clearFieldError(c08ProofFile);
            if (lbl) lbl.innerText = file.name;
            if (lnk) lnk.href = URL.createObjectURL(file);
            if (actions) actions.style.display = 'flex';
            btnConfirmWarning.disabled = false;
        } else {
            if (lbl) lbl.innerText = 'Chưa chọn tệp';
            if (actions) actions.style.display = 'none';
            btnConfirmWarning.disabled = true;
        }
    });

    document.getElementById('lnkXoaFileC08')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (c08ProofFile) c08ProofFile.value = '';
        const actions = document.getElementById('actionsC08');
        const lbl = document.getElementById('lblFileNameC08');
        if (lbl) lbl.innerText = 'Chưa chọn tệp';
        if (actions) actions.style.display = 'none';
        if (btnConfirmWarning) btnConfirmWarning.disabled = true;
    });

    btnConfirmWarning?.addEventListener('click', () => {
        // Warning override approved, continue
        closeWarning();
        saveAndRedirect();
    });


    // Main validation triggering
    window.luuVaTiepTuc = function() {
        // Clear old errors
        document.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
        document.querySelectorAll('.error-text').forEach(el => el.remove());

        let formValid = true;
        let firstErr = null;

        const addFormError = (el, text) => {
            formValid = false;
            el.classList.add('is-invalid');
            const span = document.createElement('span');
            span.className = 'error-text';
            span.innerText = text;
            el.parentElement.appendChild(span);
            if (!firstErr) firstErr = el;
        };

        // --- STAGE 1: Mandatory & Basic Format Checks ---
        let isUploadRequired = false;
        const tuCachVal = document.querySelector('input[name="tuCachDaiDien"]:checked')?.value || '';
        if (nguoiYeuCau.value === 'quan_tai_vien') {
            isUploadRequired = true;
        } else if (nguoiYeuCau.value === 'chi_nhanh') {
            isUploadRequired = tuCachVal === 'chiNhanh' || tuCachVal === 'daiDienTkDuocDaiDien';
        } else if (nguoiYeuCau.value === 'ben_bao_dam' && loaiHinhGiaoDich.value === 'bpbd' && ['cam_co', 'dat_coc', 'ky_cuoc', 'ky_quy'].includes(loaiBienPhap.value)) {
            isUploadRequired = true;
        }

        if (!nguoiYeuCau.value) {
            addFormError(nguoiYeuCau, 'Đây là trường bắt buộc');
        } else if (nguoiYeuCau.value === 'chi_nhanh' && !tuCachVal) {
            addFormError(document.getElementById('tuCachDaiDienList'), 'Vui lòng chọn trường hợp: chi nhánh của pháp nhân hoặc người đại diện.');
        } else if (nguoiYeuCau.value === 'chi_nhanh' && tuCachVal === 'daiDienTkDaiDien' && !document.getElementById('maTkDuocDaiDien').value.trim()) {
            addFormError(document.getElementById('maTkDuocDaiDien'), 'Vui lòng nhập Mã số tài khoản đăng ký trực tuyến của người được đại diện.');
        } else if (isUploadRequired && !uploadTaiLieu.value) {
            addFormError(uploadTaiLieu, 'Vui lòng đính kèm tệp tin.');
        }
        if (document.getElementById('chkMienPhi')?.checked && !document.getElementById('fileMienPhi').value) {
            addFormError(document.getElementById('fileMienPhi'), 'Vui lòng đính kèm Tài liệu chứng minh được miễn nghĩa vụ nộp phí.');
        }

        if (!soHopDong.value.trim()) {
            addFormError(soHopDong, 'Đây là trường bắt buộc');
        }

        if (giaTriKhoanVay && giaTriKhoanVay.value.trim()) {
            const rawVal = parseFloat(giaTriKhoanVay.value.replace(/\./g, '').replace(/,/g, '.'));
            if (isNaN(rawVal) || rawVal <= 0) {
                addFormError(giaTriKhoanVay, 'Chỉ nhập giá trị là số thực >0');
            }
        }

        if (!ngayHieuLuc.value.trim()) {
            addFormError(ngayHieuLuc, 'Đây là trường bắt buộc');
        } else {
            // Validate Date (dd/mm/yyyy) and not future date
            const dateParts = ngayHieuLuc.value.trim().split('/');
            let isDateValid = false;
            let enteredDateObj = null;

            if (dateParts.length === 3) {
                const d = parseInt(dateParts[0], 10);
                const m = parseInt(dateParts[1], 10) - 1;
                const y = parseInt(dateParts[2], 10);
                enteredDateObj = new Date(y, m, d);
                
                if (enteredDateObj.getFullYear() === y && enteredDateObj.getMonth() === m && enteredDateObj.getDate() === d) {
                    isDateValid = true;
                }
            }

            if (!isDateValid) {
                addFormError(ngayHieuLuc, 'Ngày có hiệu lực sai định dạng (dd/mm/yyyy)');
            } else {
                const today = new Date();
                today.setHours(23, 59, 59, 999); // Ignore hours
                if (enteredDateObj > today) {
                    addFormError(ngayHieuLuc, 'Ngày có hiệu lực không được lớn hơn ngày hiện tại');
                }
            }
        }

        // Thông tin đang nhập trong form chủ thể (chưa bấm THÊM VÀO DANH SÁCH) được tự thêm vào danh sách
        const formCoDuLieu = (form) => Array.from(form.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea'))
            .some(i => i.offsetParent && i.value.trim());
        [[subFormBenTheChap, btnLuuTC], [subFormBenNhanTheChap, btnLuuNTC]].forEach(([form, nut]) => {
            if (!formCoDuLieu(form)) return;
            nut.click();
            const loiDau = form.querySelector('.is-invalid');
            if (loiDau) {
                formValid = false;
                if (!firstErr) firstErr = loiDau;
            }
        });

        // Must have at least 1 Bên thế chấp
        const hasBaoDamOwners = Array.from(tbodyTC.querySelectorAll('tr')).some(tr => tr.dataset.giayTo);
        if (!hasBaoDamOwners) {
            const anchor = document.getElementById('titleBenTheChap') || tbodyTC;
            showFieldError(anchor, 'Vui lòng khai báo ít nhất một chủ thể Bên bảo đảm / Bên thế chấp.');
            formValid = false;
            if (!firstErr) firstErr = anchor;
        }

        // Must have at least 1 Bên nhận thế chấp
        const hasNhanBaoDamOwners = Array.from(tbodyNTC.querySelectorAll('tr')).some(tr => tr.dataset.ten);
        if (!hasNhanBaoDamOwners) {
            const anchor = document.getElementById('titleBenNhanTheChap') || tbodyNTC;
            showFieldError(anchor, 'Vui lòng khai báo ít nhất một chủ thể Bên nhận bảo đảm / Bên nhận thế chấp.');
            formValid = false;
            if (!firstErr) firstErr = anchor;
        }

        // Must have select at least 1 Loại tài sản
        const checkedAssets = Array.from(document.querySelectorAll('.check-group input[type="checkbox"]:checked'));
        if (checkedAssets.length === 0) {
            const anchor = document.getElementById('titleTaiSan');
            showFieldError(anchor, 'Vui lòng tích chọn ít nhất một Loại tài sản.');
            formValid = false;
            if (!firstErr) firstErr = anchor;
        }

        // Check required grids if asset types checked
        if (document.getElementById('chkSoKhung').checked) {
            const hasSK = tbodySoKhung.querySelectorAll('tr').length > 0;
            if (!hasSK) {
                showFieldError(document.getElementById('gridSoKhung'), 'Vui lòng nhập danh sách Số khung phương tiện.');
                formValid = false;
            } else {
                // Validate required items on Số khung grid
                tbodySoKhung.querySelectorAll('tr').forEach(tr => {
                    const inputs = tr.querySelectorAll('input[required], select[required]');
                    inputs.forEach(i => {
                        if (!i.value.trim()) {
                            i.classList.add('is-invalid');
                            formValid = false;
                        }
                    });

                    // Check validation on Số khung characters (letters, numbers, hyphens only)
                    const skInput = tr.querySelector('td:nth-child(5) input');
                    if (skInput && skInput.value.trim()) {
                        const val = skInput.value.trim();
                        if (!/^[a-zA-Z0-9-]+$/.test(val)) {
                            showFieldError(skInput, `Số khung "${val}" chứa ký tự không hợp lệ (Chỉ nhận ký tự chữ, số và dấu -)`);
                            formValid = false;
                        }
                    }
                    // Biển số không nhập "(T)"/"(V)" (kết nối dữ liệu với Cục CSGT)
                    const bsInput = tr.querySelector('td:nth-child(7) input');
                    const bsTd = bsInput ? bsInput.closest('td') : null;
                    if (bsTd) bsTd.querySelectorAll('.loi-bien-so').forEach(e => e.remove());
                    if (bsInput && /\(\s*[TV]\s*\)/i.test(bsInput.value)) {
                        const bs = bsInput.value.trim();
                        // Dòng lỗi ngay dưới ô Biển số của dòng vi phạm
                        const loi = document.createElement('div');
                        loi.className = 'error-text loi-bien-so';
                        loi.style.cssText = 'display:block; margin-top:4px; font-size:12px; white-space:normal; text-align:left;';
                        loi.textContent = `Biển số "${bs}" không được chứa "(T)" hoặc "(V)". Vui lòng nhập Biển số theo Giấy chứng nhận, bỏ phần "(T)" hoặc "(V)".`;
                        bsTd.appendChild(loi);
                        bsInput.classList.add('is-invalid');
                        formValid = false;
                    }
                    if (!khKiemTraTbTheChap(tr)) formValid = false;

                });
            }
        }

        if (document.getElementById('chkTauCa').checked) {
            const hasPT = tbodyTauCa.querySelectorAll('tr').length > 0;
            if (!hasPT) {
                showFieldError(document.getElementById('gridTauCa'), 'Vui lòng nhập danh sách Phương tiện.');
                formValid = false;
            } else {
                tbodyTauCa.querySelectorAll('tr').forEach(tr => {
                    const inputs = tr.querySelectorAll('input[required]');
                    inputs.forEach(i => {
                        if (!i.value.trim()) {
                            i.classList.add('is-invalid');
                            formValid = false;
                        }
                    });
                    if (!khKiemTraTbTheChap(tr)) formValid = false;

                });
            }
        }

        const batBuoc = (id) => {
            const el = document.getElementById(id);
            if (el && !el.value.trim()) { addFormError(el, 'Đây là trường bắt buộc'); return false; }
            return !!el;
        };
        const kiemTraNgayQuyen = (id, tenTruong) => {
            if (!batBuoc(id)) return;
            const el = document.getElementById(id);
            const p = el.value.trim().split('/');
            const d = new Date(+p[2], +p[1] - 1, +p[0]);
            if (p.length !== 3 || d.getFullYear() !== +p[2] || d.getMonth() !== +p[1] - 1 || d.getDate() !== +p[0]) {
                addFormError(el, `${tenTruong} sai định dạng (dd/mm/yyyy)`);
            } else {
                const homNay = new Date(); homNay.setHours(23, 59, 59, 999);
                if (d > homNay) addFormError(el, `${tenTruong} không được lớn hơn ngày hiện tại`);
            }
        };

        if (document.getElementById('chkQuyenTaiSan').checked) {
            batBuoc('qts_tenQuyen');
            const loaiCanCu = document.querySelector('input[name="qtsLoaiCanCu"]:checked')?.value || '';
            if (!loaiCanCu) {
                addFormError(document.getElementById('qtsLoaiCanCuGroup'), 'Vui lòng chọn căn cứ phát sinh quyền: từ hợp đồng hoặc từ căn cứ khác.');
            } else if (loaiCanCu === 'hopDong') {
                batBuoc('qts_hdTen');
                kiemTraNgayQuyen('qts_hdNgay', 'Thời điểm có hiệu lực');
                batBuoc('qts_hdCacBen');
            } else {
                batBuoc('qts_ckTen');
                batBuoc('qts_ckChuThe');
                kiemTraNgayQuyen('qts_ckNgay', 'Thời điểm có hiệu lực hoặc thời điểm ký');
            }
        }

        if (document.getElementById('chkHangHoa').checked) {
            const coLuanChuyen = document.getElementById('chkHHLuanChuyen')?.checked;
            const coKhoHang = document.getElementById('chkHHKhoHang')?.checked;
            if (!coLuanChuyen && !coKhoHang) {
                addFormError(document.getElementById('hhLoaiGroup'), 'Vui lòng chọn ít nhất một: Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh hoặc Kho hàng.');
            }
            if (coLuanChuyen) batBuoc('hh_giaTriTenLoai');
            if (coKhoHang) batBuoc('hh_viTriKho');
        }

        if (document.getElementById('chkChungKhoan').checked) {
            batBuoc('ck_moTa');
            const timeInputs = document.querySelectorAll('#gridChungKhoan tbody input[type="number"]');
            const namNay = new Date().getFullYear();
            const khoang = [[0, 23, 'Giờ không hợp lệ (0-23).'], [0, 59, 'Phút không hợp lệ (0-59).'], [1, 31, 'Ngày không hợp lệ (1-31).'], [1, 12, 'Tháng không hợp lệ (1-12).'], [1900, namNay, 'Năm không hợp lệ.']];
            let thoiDiemHopLe = true;
            timeInputs.forEach((ti, i) => {
                const gt = ti.value.trim();
                if (!gt) { thoiDiemHopLe = false; addFormError(ti, 'Đây là trường bắt buộc'); }
                else if (!/^\d+$/.test(gt) || +gt < khoang[i][0] || +gt > khoang[i][1]) { thoiDiemHopLe = false; addFormError(ti, khoang[i][2]); }
            });
            if (thoiDiemHopLe) {
                const [, , ngay, thang, nam] = Array.from(timeInputs).map(ti => +ti.value);
                if (ngay > new Date(nam, thang, 0).getDate()) addFormError(timeInputs[2], 'Ngày không hợp lệ với tháng, năm đã nhập.');
                else if (new Date(nam, thang - 1, ngay) > new Date()) addFormError(timeInputs[2], 'Ngày nhập vào không được lớn hơn ngày hiện tại');
            }
        }

        assetDescriptionFields.forEach(field => {
            const checkbox = document.getElementById(field.chk);
            const input = document.getElementById(field.input);
            if (checkbox?.checked && input && !input.value.trim()) {
                addFormError(input, 'Đây là trường bắt buộc');
            }
        });

        if (isDisposalStandaloneMode) {
            const processingMode = document.querySelector('input[name="uc131DisposalProcessingMode"]:checked')?.value || 'common';
            if (processingMode === 'byType') {
                document.querySelectorAll('.uc131-disposal-bytype-field').forEach(field => {
                    if (!field.value.trim()) {
                        addFormError(field, 'Đây là trường bắt buộc');
                    }
                });
            } else {
                const disposalReason = document.getElementById('uc131DisposalReason');
                const disposalDate = document.getElementById('uc131DisposalDate');
                const disposalLocation = document.getElementById('uc131DisposalLocation');

                if (disposalReason && !disposalReason.value.trim()) {
                    addFormError(disposalReason, 'Đây là trường bắt buộc');
                }
                if (disposalDate && !disposalDate.value) {
                    addFormError(disposalDate, 'Đây là trường bắt buộc');
                }
                if (disposalLocation && !disposalLocation.value.trim()) {
                    addFormError(disposalLocation, 'Đây là trường bắt buộc');
                }
            }
        }

        // PDF file upload check
        if (document.getElementById('chkChungKhoan').checked) {
            if (fileChungKhoan && !fileChungKhoan.value) {
                showFieldError(fileChungKhoan, 'Vui lòng đính kèm Hợp đồng bảo đảm có thỏa thuận chứng khoán tiếp tục được dùng để bảo đảm.');
                formValid = false;
                if (!firstErr) firstErr = fileChungKhoan;
            }
            const fileXacNhanCK = document.getElementById('fileXacNhanCK');
            if (fileXacNhanCK && !fileXacNhanCK.value) {
                showFieldError(fileXacNhanCK, 'Vui lòng đính kèm Văn bản xác nhận việc đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung.');
                formValid = false;
                if (!firstErr) firstErr = fileXacNhanCK;
            }
        }

        if (!formValid) {
            if (firstErr) {
                firstErr.focus();
                firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // --- STAGE 2: Out of Jurisdiction Assets (Out of Ministry jurisdiction) ---
        // (Removed: Out-of-jurisdiction checkboxes are removed from the DOM)

        // --- STAGE 3: Blacklist THA checks ---
        const tcRows = Array.from(tbodyTC.querySelectorAll('tr'));
        const hasBlacklistedCMND = tcRows.some(tr => tr.dataset.giayTo === '111111111111');
        
        let hasBlacklistedFrame = false;
        if (document.getElementById('chkSoKhung').checked) {
            tbodySoKhung.querySelectorAll('tr').forEach(tr => {
                const inputSK = tr.querySelector('td:nth-child(5) input');
                if (inputSK && inputSK.value.trim().toUpperCase() === 'BLACKLIST123') {
                    hasBlacklistedFrame = true;
                }
            });
        }

        if (hasBlacklistedCMND || hasBlacklistedFrame) {
            showWarning('Cảnh báo Kê Biên', 'CẢNH BÁO KÊ BIÊN: Tài sản hoặc Chủ thể đang nằm trong danh sách thi hành án', true, false);
            return;
        }

        // --- STAGE 4: VSDC Securities checks ---
        let hasVSDCCode = false;
        if (document.getElementById('chkSoKhung').checked) {
            tbodySoKhung.querySelectorAll('tr').forEach(tr => {
                const inputBrand = tr.querySelector('td:nth-child(4) input');
                if (inputBrand && inputBrand.value.trim().toUpperCase() === 'VSDC999') {
                    hasVSDCCode = true;
                }
            });
        }
        if (hasVSDCCode) {
            showWarning('Mã chứng khoán đã lưu ký', 'Mã chứng khoán VSDC999 đã được lưu ký tập trung', true, false);
            return;
        }

        // --- STAGE 5: Owner mismatch C08 checks ---
        let hasC08Mismatch = false;
        if (document.getElementById('chkSoKhung').checked) {
            tbodySoKhung.querySelectorAll('tr').forEach(tr => {
                const inputSK = tr.querySelector('td:nth-child(5) input');
                if (inputSK && inputSK.value.trim().toUpperCase() === 'MISMATCH123') {
                    hasC08Mismatch = true;
                }
            });
        }

        if (hasC08Mismatch) {
            showWarning(
                'Cảnh báo C08', 
                'CẢNH BÁO: Phương tiện không thuộc sở hữu của Bên bảo đảm theo dữ liệu đăng ký xe của Cục Cảnh sát giao thông (C08). Vui lòng upload tài liệu chứng minh sở hữu (Hợp đồng mua bán, GCN đăng ký...) dưới dạng tệp PDF để tiếp tục.', 
                false, 
                true
            );
            return;
        }

        // If completely successful, save and redirect
        saveAndRedirect();
    };

    const saveAndRedirect = () => {
        // Collect and save to SessionStorage
        const rowsTC = Array.from(tbodyTC.querySelectorAll('tr'))
            .filter(tr => tr.dataset.ten)
            .map(tr => ({
                loai: tr.children[0].innerText,
                giayTo: tr.dataset.giayTo,
                ngaySinh: tr.dataset.ngaySinh || '',
                ten: tr.dataset.ten,
                diaChi: tr.children[4].innerText,
                diaChiChiTiet: tr.dataset.diachi || '',
                ward: tr.dataset.ward || '',
                loaiVal: tr.dataset.loai,
                tinhThanh: tr.dataset.tinhthanh,
                quocGia: tr.dataset.quocgia
            }));

        const rowsNTC = Array.from(tbodyNTC.querySelectorAll('tr'))
            .filter(tr => tr.dataset.ten)
            .map(tr => ({
                ten: tr.dataset.ten,
                diaChi: tr.children[1].innerText,
                diaChiChiTiet: tr.dataset.diachi || '',
                ward: tr.dataset.ward || '',
                tinhThanh: tr.dataset.tinhthanh,
                quocGia: tr.dataset.quocgia
            }));

        const checkedAssetTypes = Array.from(document.querySelectorAll('.check-group input[type="checkbox"]:checked')).map(cb => cb.parentElement.querySelector('.check-label').innerText);
        const assetDescriptions = assetDescriptionFields.reduce((result, field) => {
            result[field.key] = document.getElementById(field.input)?.value.trim() || '';
            return result;
        }, {});

        // Số khung list
        const skList = [];
        if (document.getElementById('chkSoKhung').checked) {
            tbodySoKhung.querySelectorAll('tr').forEach(tr => {
                const sel = tr.querySelector('td:nth-child(3) select');
                const hieu = tr.querySelector('td:nth-child(4) input')?.value;
                const khung = tr.querySelector('td:nth-child(5) input')?.value;
                const may = tr.querySelector('td:nth-child(6) input')?.value;
                const bien = tr.querySelector('td:nth-child(7) input')?.value;
                
                if (khung) {
                    skList.push(Object.assign({
                        loai: sel?.value || 'Ô tô',
                        hieu: hieu || '',
                        khung: khung || '',
                        may: may || '',
                        bien: bien || ''
                    }, khLayTbTheChap(tr)));
                }
            });
        }

        // Phương tiện list (Tàu cá)
        const ptList = [];
        if (document.getElementById('chkTauCa').checked) {
            tbodyTauCa.querySelectorAll('tr').forEach(tr => {
                const ten = tr.querySelector('td:nth-child(3) input')?.value;
                const chuSoHuu = tr.querySelector('td:nth-child(4) input')?.value;
                const soDangKy = tr.querySelector('td:nth-child(5) input')?.value;
                const capPhuongTien = tr.querySelector('td:nth-child(6) input')?.value;
                
                if (ten) {
                    ptList.push(Object.assign({
                        ten: ten || '',
                        chuSoHuu: chuSoHuu || '',
                        soDangKy: soDangKy || '',
                        capPhuongTien: capPhuongTien || ''
                    }, khLayTbTheChap(tr)));
                }
            });
        }

        // Quyền tài sản
        let qtsInfo = null;
        if (document.getElementById('chkQuyenTaiSan').checked) {
            const gt = (id) => document.getElementById(id)?.value.trim() || '';
            const loaiCanCu = document.querySelector('input[name="qtsLoaiCanCu"]:checked')?.value || '';
            qtsInfo = {
                tenQuyen: gt('qts_tenQuyen'),
                loaiCanCu: loaiCanCu,
                hdTen: gt('qts_hdTen'), hdSo: gt('qts_hdSo'), hdNgay: gt('qts_hdNgay'), hdCacBen: gt('qts_hdCacBen'),
                ckTen: gt('qts_ckTen'), ckChuThe: gt('qts_ckChuThe'), ckSo: gt('qts_ckSo'), ckNgay: gt('qts_ckNgay')
            };
            qtsInfo.canCu = khGhepCanCuQuyen(qtsInfo);
        }

        // Hàng hóa
        let hhInfo = null;
        if (document.getElementById('chkHangHoa').checked) {
            const coLuanChuyen = !!document.getElementById('chkHHLuanChuyen')?.checked;
            const coKhoHang = !!document.getElementById('chkHHKhoHang')?.checked;
            hhInfo = {
                luanChuyen: coLuanChuyen,
                khoHang: coKhoHang,
                phanLoai: [coLuanChuyen ? 'Hàng hóa luân chuyển' : '', coKhoHang ? 'Kho hàng' : ''].filter(Boolean).join('; '),
                giaTri: coLuanChuyen ? (document.getElementById('hh_giaTriTenLoai')?.value.trim() || '') : '',
                viTriKho: coKhoHang ? (document.getElementById('hh_viTriKho')?.value.trim() || '') : ''
            };
        }

        const formatDateForDisplay = (isoDate) => {
            if (!isoDate || !isoDate.includes('-')) return isoDate || '';
            const [year, month, day] = isoDate.split('-');
            return `${day}/${month}/${year}`;
        };
        const collectDisposalProcessingByType = () => getUc131SelectedDisposalAssetTypes().map(({ id, label }) => ({
            id,
            label,
            reason: document.querySelector(`.uc131-disposal-bytype-field[data-asset-id="${id}"][data-field="reason"]`)?.value.trim() || '',
            date: formatDateForDisplay(document.querySelector(`.uc131-disposal-bytype-field[data-asset-id="${id}"][data-field="date"]`)?.value || ''),
            location: document.querySelector(`.uc131-disposal-bytype-field[data-asset-id="${id}"][data-field="location"]`)?.value.trim() || ''
        }));

        const data = {
            uc131DisposalStandalone: isDisposalStandaloneMode,
            uc131DisposalProcessingMode: document.querySelector('input[name="uc131DisposalProcessingMode"]:checked')?.value || 'common',
            uc131DisposalReason: document.getElementById('uc131DisposalReason')?.value.trim() || '',
            uc131DisposalDate: formatDateForDisplay(document.getElementById('uc131DisposalDate')?.value || ''),
            uc131DisposalLocation: document.getElementById('uc131DisposalLocation')?.value.trim() || '',
            uc131DisposalProcessingByType: collectDisposalProcessingByType(),
            coQuanTiepNhan: coQuanTiepNhan.value,
            nguoiYeuCau: nguoiYeuCau.options[nguoiYeuCau.selectedIndex]?.text || '',
            nguoiYeuCauVal: nguoiYeuCau.value,
            tuCachDaiDien: nguoiYeuCau.value === 'chi_nhanh' ? (document.querySelector('input[name="tuCachDaiDien"]:checked')?.value || '') : '',
            tuCachDaiDienText: nguoiYeuCau.value === 'chi_nhanh' ? (document.querySelector('input[name="tuCachDaiDien"]:checked')?.parentElement?.textContent.trim() || '') : '',
            maTkDuocDaiDien: nguoiYeuCau.value === 'chi_nhanh' ? document.getElementById('maTkDuocDaiDien').value.trim() : '',
            mienPhi: !!document.getElementById('chkMienPhi')?.checked,
            mienPhiTenTep: document.getElementById('chkMienPhi')?.checked ? ((document.getElementById('fileMienPhi')?.files?.[0]?.name) || (document.getElementById('fileMienPhi')?.value || '').split(/[\\/]/).pop() || '') : '',
            loaiHinhGiaoDich: loaiHinhGiaoDich.options[loaiHinhGiaoDich.selectedIndex]?.text || '',
            loaiHinhGiaoDichVal: loaiHinhGiaoDich.value,
            loaiBienPhap: !loaiBienPhapWrapper.classList.contains('hidden') ? loaiBienPhap.options[loaiBienPhap.selectedIndex]?.text : '',
            loaiBienPhapVal: loaiBienPhap.value,
            loaiHopDong: !loaiHopDongWrapper.classList.contains('hidden') ? loaiHopDong.options[loaiHopDong.selectedIndex]?.text : '',
            loaiHopDongVal: loaiHopDong.value,
            soHopDong: soHopDong.value.trim(),
            ngayHieuLuc: ngayHieuLuc.value.trim(),
            giaTriKhoanVay: giaTriKhoanVay.value.trim(),
            quyMo: quyMo.value ? quyMo.options[quyMo.selectedIndex].text : '',
            quyMoVal: quyMo.value,
            nuChuDoanhNghiep: document.querySelector('.check-item input[type="checkbox"]').checked ? 'Có' : 'Không',
            rowsTC: rowsTC,
            rowsNTC: rowsNTC,
            checkedAssetTypes: checkedAssetTypes,
            assetDescriptions: assetDescriptions,
            skList: skList,
            ptList: ptList,
            qtsInfo: qtsInfo,
            hhInfo: hhInfo,
            ckInfo: (() => {
                if (document.getElementById('chkChungKhoan').checked) {
                    const inputs = document.querySelectorAll('#gridChungKhoan tbody input[type="number"]');
                    if (inputs.length >= 5) {
                        return {
                            moTa: document.getElementById('ck_moTa')?.value.trim() || '',
                            gio: inputs[0].value || '',
                            phut: inputs[1].value || '',
                            ngay: inputs[2].value || '',
                            thang: inputs[3].value || '',
                            nam: inputs[4].value || ''
                        };
                    }
                }
                return null;
            })()
        };

        sessionStorage.setItem('reviewData', JSON.stringify(data));
        // Chế độ Cập nhật hồ sơ (mở từ Danh sách yêu cầu đã đăng ký): dữ liệu hợp lệ thì lưu cập nhật, không sang màn Xem trước
        if (window.CapNhatHoSoKH && window.CapNhatHoSoKH.isEdit) {
            window.CapNhatHoSoKH.hoanTat();
            return;
        }
        window.location.href = isDisposalStandaloneMode
            ? 'dang_ky_bpbd_review.html?mode=disposalStandalone'
            : 'dang_ky_bpbd_review.html';
    };

    // LƯU NHÁP: gắn đúng nút ở thanh nút cuối màn hình (trước đây chọn nhầm nút HỦY ẩn của form Bên bảo đảm)
    document.getElementById('btnLuuNhap')?.addEventListener('click', (e) => {
        const btn = e.currentTarget;
        // Simulate connections check
        if (navigator.onLine) {
            clearFieldError(btn);
            showFieldNotice(btn, 'Lưu nháp thành công! Dữ liệu của bạn đã được ghi lại tạm thời trên máy chủ.');
        } else {
            showFieldError(btn, 'Lỗi kết nối máy chủ. Không thể lưu nháp vào lúc này. Vui lòng kiểm tra lại đường truyền mạng.');
        }
    });

    // Chế độ Cập nhật hồ sơ (?mode=edit&id=...&status=...): thanh nút cuối màn hình gồm HỦY, CẬP NHẬT
    if (window.CapNhatHoSoKH && window.CapNhatHoSoKH.isEdit) {
        window.CapNhatHoSoKH.init({
            footer: document.getElementById('footerActionsDangKy'),
            an: [document.getElementById('wrapLuuNhap'), document.getElementById('btnTiepTuc')],
            nhan: { huy: 'HỦY', capNhat: 'CẬP NHẬT' },
            onCapNhat: () => window.luuVaTiepTuc()
        });
    }

    // Restore state from review data if back button clicked
    if (document.referrer && !document.referrer.includes('dang_ky_bpbd_review.html')) {
        sessionStorage.removeItem('reviewData');
    }
    const rawData = sessionStorage.getItem('reviewData');
    if (rawData) {
        try {
            const data = JSON.parse(rawData);
            if (data.coQuanTiepNhan) coQuanTiepNhan.value = data.coQuanTiepNhan;
            if (data.nguoiYeuCauVal) {
                nguoiYeuCau.value = data.nguoiYeuCauVal;
                if (data.tuCachDaiDien) {
                    const r = document.querySelector(`input[name="tuCachDaiDien"][value="${data.tuCachDaiDien}"]`);
                    if (r) r.checked = true;
                }
                if (data.maTkDuocDaiDien) document.getElementById('maTkDuocDaiDien').value = data.maTkDuocDaiDien;
                nguoiYeuCau.dispatchEvent(new Event('change'));
            }
            if (data.mienPhi && chkMienPhi) { chkMienPhi.checked = true; toggleMienPhi(); }
            if (data.loaiHinhGiaoDichVal) {
                loaiHinhGiaoDich.value = data.loaiHinhGiaoDichVal;
                loaiHinhGiaoDich.dispatchEvent(new Event('change'));
            }
            if (data.loaiBienPhapVal) {
                loaiBienPhap.value = data.loaiBienPhapVal;
                loaiBienPhap.dispatchEvent(new Event('change'));
            }
            if (data.loaiHopDongVal) {
                loaiHopDong.value = data.loaiHopDongVal;
                loaiHopDong.dispatchEvent(new Event('change'));
            }
            if (data.soHopDong) soHopDong.value = data.soHopDong;
            if (data.ngayHieuLuc) ngayHieuLuc.value = data.ngayHieuLuc;
            if (data.giaTriKhoanVay) giaTriKhoanVay.value = data.giaTriKhoanVay;
            if (data.quyMoVal) quyMo.value = data.quyMoVal;
            if (isDisposalStandaloneMode) {
                const processingMode = data.uc131DisposalProcessingMode || 'common';
                const modeRadio = document.querySelector(`input[name="uc131DisposalProcessingMode"][value="${processingMode}"]`);
                if (modeRadio) modeRadio.checked = true;
                const reason = document.getElementById('uc131DisposalReason');
                const date = document.getElementById('uc131DisposalDate');
                const location = document.getElementById('uc131DisposalLocation');
                if (reason) reason.value = data.uc131DisposalReason || '';
                if (date && data.uc131DisposalDate) {
                    const parts = data.uc131DisposalDate.split('/');
                    date.value = data.uc131DisposalDate; // ô ngày chuẩn dd/mm/yyyy
                }
                if (location) location.value = data.uc131DisposalLocation || '';
            }

            if (data.rowsTC && data.rowsTC.length > 0) {
                tbodyTC.innerHTML = '';
                wrapperTableTC.classList.remove('hidden');
                data.rowsTC.forEach(r => {
                    const tr = document.createElement('tr');
                    tr.dataset.loai = r.loaiVal;
                    tr.dataset.ten = r.ten;
                    tr.dataset.ngaySinh = r.ngaySinh || '';
                    tr.dataset.giayTo = r.giayTo;
                    tr.dataset.diachi = r.diaChiChiTiet ?? (r.diaChi || '');
                    tr.dataset.ward = r.ward || '';
                    tr.dataset.tinhthanh = r.tinhThanh;
                    tr.dataset.quocgia = r.quocGia;
                    // Ghép lại địa chỉ từ các thành phần (dữ liệu nháp cũ có thể còn định dạng cũ)
                    const diaChiHienThi = r.diaChiChiTiet != null ? ghepDiaChiChuThe(r.diaChiChiTiet, r.ward, r.tinhThanh, r.quocGia) : (r.diaChi || '');

                    tr.innerHTML = `
                        <td>${r.loai}</td>
                        <td>${r.giayTo}</td>
                        <td>${r.ngaySinh || '-'}</td>
                        <td>${r.ten}</td>
                        <td>${diaChiHienThi}</td>
                        <td style="text-align: center;">
                            <div class="grid-row-actions">
                                <button type="button" class="grid-action-btn edit btn-sua-tc" title="Sửa thông tin"><i class="fa-solid fa-pen"></i><span>Sửa</span></button>
                                <button type="button" class="grid-action-btn delete btn-xoa-tc" title="Xóa dòng"><i class="fa-solid fa-trash-can"></i><span>Xóa</span></button>
                            </div>
                        </td>
                    `;

                    // wire buttons
                    tr.querySelector('.btn-xoa-tc').addEventListener('click', () => {
                        tr.remove();
                        if (tbodyTC.children.length === 0) tbodyTC.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-muted);">Chưa có dữ liệu.</td></tr>';
                    });
                    tr.querySelector('.btn-sua-tc').addEventListener('click', () => {
                        editingRowTC = tr;
                        loaiChuTheTC.value = tr.dataset.loai;
                        loaiChuTheTC.dispatchEvent(new Event('change'));
                        setTimeout(() => {
                            const tenInput = document.getElementById('tt_ten');
                            const ngaySinhInput = document.getElementById('tt_ngaysinh');
                            const giaytoInput = document.getElementById('tt_sogiayto');
                            const qgSelect = document.getElementById('tc_quocgia');
                            if (tenInput) tenInput.value = tr.dataset.ten;
                            if (ngaySinhInput) ngaySinhInput.value = tr.dataset.ngaySinh || '';
                            if (giaytoInput) giaytoInput.value = tr.dataset.giayTo;
                            if (qgSelect) {
                                qgSelect.value = tr.dataset.quocgia;
                                qgSelect.dispatchEvent(new Event('change'));
                                setTimeout(() => {
                                    const ttField = document.getElementById('tc_tinhthanh_select') || document.getElementById('tc_tinhthanh_input');
                                    if (ttField) ttField.value = tr.dataset.tinhthanh;
                                    ganPhuongXa('tc', tr.dataset.ward);
                                }, 20);
                            }
                            const dcInput = document.getElementById('tc_diachi');
                            if (dcInput) dcInput.value = tr.dataset.diachi;
                        }, 50);
                        btnLuuTC.innerText = 'CẬP NHẬT';
                        subFormBenTheChap.classList.remove('hidden');
                        btnThemTC.classList.add('hidden');
                        btnHuyTC.classList.remove('hidden');
                    });
                    tbodyTC.appendChild(tr);
                });
                subFormBenTheChap.classList.remove('hidden');
                loaiChuTheTC.dispatchEvent(new Event('change'));
            } else {
                subFormBenTheChap.classList.remove('hidden');
                btnThemTC.classList.add('hidden');
                loaiChuTheTC.dispatchEvent(new Event('change'));
            }

            if (data.rowsNTC && data.rowsNTC.length > 0) {
                tbodyNTC.innerHTML = '';
                wrapperTableNTC.classList.remove('hidden');
                data.rowsNTC.forEach(r => {
                    const tr = document.createElement('tr');
                    tr.dataset.ten = r.ten;
                    tr.dataset.diachi = r.diaChiChiTiet ?? (r.diaChi || '');
                    tr.dataset.ward = r.ward || '';
                    tr.dataset.tinhthanh = r.tinhThanh;
                    tr.dataset.quocgia = r.quocGia;
                    // Ghép lại địa chỉ từ các thành phần (dữ liệu nháp cũ có thể còn định dạng cũ)
                    const diaChiHienThi = r.diaChiChiTiet != null ? ghepDiaChiChuThe(r.diaChiChiTiet, r.ward, r.tinhThanh, r.quocGia) : (r.diaChi || '');

                    tr.innerHTML = `
                        <td>${r.ten}</td>
                        <td>${diaChiHienThi}</td>
                        <td style="text-align: center;">
                            <div class="grid-row-actions">
                                <button type="button" class="grid-action-btn edit btn-sua-ntc" title="Sửa thông tin"><i class="fa-solid fa-pen"></i><span>Sửa</span></button>
                                <button type="button" class="grid-action-btn delete btn-xoa-ntc" title="Xóa dòng"><i class="fa-solid fa-trash-can"></i><span>Xóa</span></button>
                            </div>
                        </td>
                    `;

                    tr.querySelector('.btn-xoa-ntc').addEventListener('click', () => {
                        tr.remove();
                        if (tbodyNTC.children.length === 0) tbodyNTC.innerHTML = '<tr><td colspan="3" style="text-align: center; color: var(--text-muted);">Chưa có dữ liệu.</td></tr>';
                        btnLayNguoiDangKy.classList.remove('hidden');
                    });
                    tr.querySelector('.btn-sua-ntc').addEventListener('click', () => {
                        editingRowNTC = tr;
                        document.getElementById('ntc_ten').value = tr.dataset.ten;
                        document.getElementById('ntc_quocgia').value = tr.dataset.quocgia;
                        document.getElementById('ntc_quocgia').dispatchEvent(new Event('change'));
                        setTimeout(() => {
                            const ttField = document.getElementById('ntc_tinhthanh_select') || document.getElementById('ntc_tinhthanh_input');
                            if (ttField) ttField.value = tr.dataset.tinhthanh;
                            ganPhuongXa('ntc', tr.dataset.ward);
                        }, 20);
                        document.getElementById('ntc_diachi').value = tr.dataset.diachi;
                        btnLuuNTC.innerText = 'CẬP NHẬT';
                        subFormBenNhanTheChap.classList.remove('hidden');
                        btnThemNTC.classList.add('hidden');
                        btnHuyNTC.classList.remove('hidden');
                    });
                    tbodyNTC.appendChild(tr);
                });
                // Hide copy button if items populated
                btnLayNguoiDangKy.classList.add('hidden');
            }

            // Restore assets checkboxes
            if (data.checkedAssetTypes) {
                document.querySelectorAll('.check-group input[type="checkbox"]').forEach(cb => {
                    const labelText = cb.parentElement.querySelector('.check-label')?.innerText || '';
                    if (data.checkedAssetTypes.includes(labelText)) {
                        cb.checked = true;
                        cb.dispatchEvent(new Event('change'));
                    }
                });
            }
            if (isDisposalStandaloneMode && data.uc131DisposalProcessingMode === 'byType') {
                restoreUc131DisposalProcessingByType(data.uc131DisposalProcessingByType);
            }

            if (data.assetDescriptions) {
                assetDescriptionFields.forEach(field => {
                    const input = document.getElementById(field.input);
                    if (input) input.value = data.assetDescriptions[field.key] || '';
                    toggleAssetDescription(field);
                });
            }

            // Restore Số khung grid
            if (data.skList && data.skList.length > 0) {
                tbodySoKhung.innerHTML = '';
                data.skList.forEach(r => {
                    const count = tbodySoKhung.querySelectorAll('tr').length + 1;
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td style="text-align: center;"><input type="checkbox" class="chk-row-sk"></td>
                        <td class="stt-sk">${count}</td>
                        <td>
                            <select class="form-control" required>
                                <option value="Mô tô" ${r.loai === 'Mô tô' ? 'selected' : ''}>Mô tô</option>
                                <option value="Ô tô" ${r.loai === 'Ô tô' ? 'selected' : ''}>Ô tô</option>
                                <option value="Xe máy chuyên dùng" ${r.loai === 'Xe máy chuyên dùng' ? 'selected' : ''}>Xe máy chuyên dùng</option>
                            </select>
                        </td>
                        <td><input type="text" class="form-control" value="${r.hieu}" required></td>
                        <td><input type="text" class="form-control" value="${r.khung}" required></td>
                        <td><input type="text" class="form-control" value="${r.may}"></td>
                        <td><input type="text" class="form-control" value="${r.bien}"></td>
                        ${khTbTheChapCells(typeof r !== 'undefined' ? r : null)}
                        <td><button type=\"button\" class=\"btn btn-danger btn-xoa-row-sk\" style="padding: 4px 8px; font-size:12px;">X</button></td>
                    `;
                    tbodySoKhung.appendChild(tr);
                });
                resetSKIndices();
            }

            // Restore Tàu cá grid
            if (data.ptList && data.ptList.length > 0) {
                tbodyTauCa.innerHTML = '';
                data.ptList.forEach(r => {
                    const count = tbodyTauCa.querySelectorAll('tr').length + 1;
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td style="text-align: center;"><input type="checkbox" class="chk-row-tc"></td>
                        <td class="stt-tc">${count}</td>
                        <td><input type="text" class="form-control" value="${r.ten}" required></td>
                        <td><input type="text" class="form-control" value="${r.chuSoHuu}" required></td>
                        <td><input type="text" class="form-control" value="${r.soDangKy}"></td>
                        <td><input type="text" class="form-control" value="${r.capPhuongTien}"></td>
                        ${khTbTheChapCells(typeof r !== 'undefined' ? r : null)}
                        <td><button type=\"button\" class=\"btn btn-danger btn-xoa-row-tc\" style="padding: 4px 8px; font-size:12px;">X</button></td>
                    `;
                    tbodyTauCa.appendChild(tr);
                });
                resetTCIndices();
            }

            // Restore Quyền tài sản
            if (data.qtsInfo) {
                const q = data.qtsInfo;
                const dat = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
                dat('qts_tenQuyen', q.tenQuyen);
                const loai = q.loaiCanCu || (q.canCu ? 'hopDong' : '');
                const radioCanCu = document.querySelector(`input[name="qtsLoaiCanCu"][value="${loai}"]`);
                if (radioCanCu) radioCanCu.checked = true;
                dat('qts_hdTen', q.hdTen || (q.loaiCanCu ? '' : q.canCu)); dat('qts_hdSo', q.hdSo); dat('qts_hdNgay', q.hdNgay); dat('qts_hdCacBen', q.hdCacBen);
                dat('qts_ckTen', q.ckTen); dat('qts_ckChuThe', q.ckChuThe); dat('qts_ckSo', q.ckSo); dat('qts_ckNgay', q.ckNgay);
                toggleCanCuQuyen();
            }

            if (data.hhInfo) {
                const h = data.hhInfo;
                const coLC = h.luanChuyen !== undefined ? h.luanChuyen : (h.phanLoai || '').includes('luân chuyển');
                const coKho = h.khoHang !== undefined ? h.khoHang : (h.phanLoai || '').includes('Kho hàng');
                if (chkHHLuanChuyen) chkHHLuanChuyen.checked = !!coLC;
                if (chkHHKhoHang) chkHHKhoHang.checked = !!coKho;
                const taVal = document.getElementById('hh_giaTriTenLoai');
                if (taVal) taVal.value = h.giaTri || '';
                const taKho = document.getElementById('hh_viTriKho');
                if (taKho) taKho.value = h.viTriKho || [h.diaChi, h.soHieu].filter(Boolean).join(' - ');
                toggleHangHoa();
            }

            if (data.ckInfo) {
                const inputs = document.querySelectorAll('#gridChungKhoan tbody input[type="number"]');
                const ckMoTa = document.getElementById('ck_moTa');
                if (ckMoTa) ckMoTa.value = data.ckInfo.moTa || '';
                if (inputs.length >= 5) {
                    inputs[0].value = data.ckInfo.gio;
                    inputs[1].value = data.ckInfo.phut;
                    inputs[2].value = data.ckInfo.ngay;
                    inputs[3].value = data.ckInfo.thang;
                    inputs[4].value = data.ckInfo.nam;
                }
            }

        } catch (e) {
            console.error('Lỗi khôi phục trạng thái form:', e);
        }
    } else {
        // Default startup triggers
        loaiHinhGiaoDich.dispatchEvent(new Event('change'));
        loaiChuTheTC.dispatchEvent(new Event('change'));
    }

    // ==========================================
    // MOCK SUBJECT DATABASE & SEARCH MODAL LOGIC
    // ==========================================
    const mockSubjectDatabase = [
        {
            type: 'cd_vn',
            typeName: 'Công dân Việt Nam',
            doc: '001092012345',
            name: 'Nguyễn Văn Định',
            birthDate: '12/09/1992',
            country: 'Việt Nam',
            province: 'Hà Nội',
            ward: 'Phường Cầu Giấy',
            address: 'Tòa nhà FPT, Số 17 Duy Tân'
        },
        {
            type: 'cd_vn',
            typeName: 'Công dân Việt Nam',
            doc: '001092005678',
            name: 'Trần Văn Quyết',
            birthDate: '05/08/1990',
            country: 'Việt Nam',
            province: 'Hà Nội',
            ward: 'Phường Cầu Giấy',
            address: 'Tòa nhà FPT, Số 17 Duy Tân'
        },
        {
            type: 'cd_vn',
            typeName: 'Công dân Việt Nam',
            doc: '012345678901',
            name: 'Nguyễn Văn A',
            birthDate: '01/01/1988',
            country: 'Việt Nam',
            province: 'Hà Nội',
            ward: 'Phường Láng',
            address: '123 Đường Láng'
        },
        {
            type: 'tc_vn',
            typeName: 'Tổ chức có đăng ký kinh doanh trong nước',
            doc: '0109201234',
            name: 'Ngân hàng Thương mại Cổ phần FPT (FPT Bank)',
            country: 'Việt Nam',
            province: 'Hà Nội',
            ward: 'Phường Cầu Giấy',
            address: 'Tòa nhà FPT, Số 17 Duy Tân'
        },
        {
            type: 'tc_vn',
            typeName: 'Tổ chức có đăng ký kinh doanh trong nước',
            doc: '0101234567',
            name: 'Công ty Cổ phần Đầu tư Phát triển Công nghệ',
            country: 'Việt Nam',
            province: 'TP. Hồ Chí Minh',
            ward: 'Phường Sài Gòn',
            address: '789 Nguyễn Huệ'
        },
        {
            type: 'nn',
            typeName: 'Người nước ngoài',
            doc: 'B1234567',
            name: 'John Doe',
            country: 'Hoa Kỳ',
            province: 'California',
            address: '100 Pine Street, San Francisco, CA'
        },
        {
            type: 'investor_nn',
            typeName: 'Tổ chức nước ngoài',
            doc: '0102030405',
            name: 'Global Investment Fund',
            country: 'Singapore',
            province: 'Singapore',
            address: '10 Collyer Quay, Singapore'
        },
        {
            type: 'tc_khac',
            typeName: 'Tổ chức khác',
            doc: '',
            name: 'Hiệp hội Cà phê Việt Nam',
            country: 'Việt Nam',
            province: 'Hà Nội',
            ward: 'Phường Giảng Võ',
            address: 'Số 6 Nguyễn Công Hoan'
        },
        {
            type: 'tc_khac',
            typeName: 'Tổ chức khác',
            doc: '',
            name: 'Hiệp hội Hồ tiêu Việt Nam',
            country: 'Việt Nam',
            province: 'Hà Nội',
            ward: 'Phường Cửa Nam',
            address: 'Số 12 Huỳnh Thúc Kháng'
        },
        {
            type: 'no_nation_vn',
            typeName: 'Người không quốc tịch cư trú tại Việt Nam',
            doc: 'TR0987654321',
            name: 'Alexandre Yersin',
            country: 'Việt Nam',
            province: 'Khánh Hòa',
            ward: 'Xã Diên Khánh',
            address: 'Thôn Suối Lau'
        }
    ];

    const searchModal = document.getElementById('searchModal');
    const btnOpenSearch = document.getElementById('btnOpenSearch');
    const btnCloseSearchModal = document.getElementById('btnCloseSearchModal');
    const btnCancelSearch = document.getElementById('btnCancelSearch');
    const searchLoaiChuThe = document.getElementById('searchLoaiChuThe');
    const searchError = document.getElementById('searchError');
    const btnDoSearch = document.getElementById('btnDoSearch');

    const searchFieldsMap = {
        'cd_vn': ['grp_search_cccd'],
        'tc_vn': ['grp_search_mst'],
        'nn': ['grp_search_passport'],
        'ndt_nn': ['grp_search_mst'],
        'tc_khac': ['grp_search_name'],
        'k_qt': ['grp_search_residence']
    };

    if (btnOpenSearch && searchModal) {
        btnOpenSearch.addEventListener('click', () => {
            searchModal.classList.remove('hidden');
            if (searchLoaiChuThe) {
                searchLoaiChuThe.value = 'cd_vn';
                searchLoaiChuThe.dispatchEvent(new Event('change'));
            }
            ['search_cccd', 'search_mst', 'search_passport', 'search_name', 'search_residence'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
            });
            if (searchError) searchError.classList.add('hidden');
            const wrapper = document.getElementById('searchResultGridWrapper');
            if (wrapper) wrapper.classList.add('hidden');
        });
    }

    const closeSearchModal = () => {
        if (searchModal) searchModal.classList.add('hidden');
    };

    if (btnCloseSearchModal) btnCloseSearchModal.addEventListener('click', closeSearchModal);
    if (btnCancelSearch) btnCancelSearch.addEventListener('click', closeSearchModal);

    if (searchLoaiChuThe) {
        searchLoaiChuThe.addEventListener('change', (e) => {
            const val = e.target.value;
            ['search_cccd', 'search_mst', 'search_passport', 'search_name', 'search_residence'].forEach(id => {
                const el = document.getElementById(id);
                if (el) el.value = '';
                const grp = document.getElementById('grp_' + id);
                if (grp) grp.classList.add('hidden');
            });

            if (searchError) searchError.classList.add('hidden');
            const wrapper = document.getElementById('searchResultGridWrapper');
            if (wrapper) wrapper.classList.add('hidden');

            const thBirthDate = document.getElementById('searchColBirthDate');
            if (thBirthDate) thBirthDate.style.display = val === 'cd_vn' ? 'table-cell' : 'none';

            const thPassportCountry = document.getElementById('searchColPassportCountry');
            if (thPassportCountry) thPassportCountry.style.display = val === 'nn' ? 'table-cell' : 'none';

            const visibleGroupIds = searchFieldsMap[val] || [];
            visibleGroupIds.forEach(grpId => {
                const grp = document.getElementById(grpId);
                if (grp) grp.classList.remove('hidden');
            });
        });
    }

    const fillSubjectData = (subject) => {
        loaiChuTheTC.value = subject.type === 'investor_nn' ? 'ndt_nn' : (subject.type === 'no_nation_vn' ? 'k_qt' : subject.type);
        loaiChuTheTC.dispatchEvent(new Event('change'));

        setTimeout(() => {
            const elTen = document.getElementById('tt_ten');
            const elNgaySinh = document.getElementById('tt_ngaysinh');
            const elGiayTo = document.getElementById('tt_sogiayto');
            const elQuocGia = document.getElementById('tc_quocgia');
            const elDiaChi = document.getElementById('tc_diachi');

            if (elTen) elTen.value = subject.name;
            if (elNgaySinh) elNgaySinh.value = subject.type === 'cd_vn' ? (subject.birthDate || '') : '';
            if (elGiayTo) elGiayTo.value = subject.doc || '-';

            // Fill passport issuing country if foreign subject
            const elQuocGiaCap = document.getElementById('tt_quocgiacap');
            if (elQuocGiaCap && (subject.type === 'nn' || subject.type === 'nn_ngoai')) {
                elQuocGiaCap.value = subject.country;
            }

            if (elQuocGia) {
                elQuocGia.value = subject.country || 'Việt Nam';
                elQuocGia.dispatchEvent(new Event('change'));
            }
            if (elDiaChi) elDiaChi.value = subject.address;

            // Fill province/state
            setTimeout(() => {
                const elTinhThanh = document.getElementById('tc_tinhthanh_select') || document.getElementById('tc_tinhthanh_input');
                if (elTinhThanh) elTinhThanh.value = subject.province;
                // Fill Phường/Xã (chỉ áp dụng khi Quốc gia là Việt Nam)
                ganPhuongXa('tc', subject.ward);
            }, 50);

        }, 50);

        closeSearchModal();
    };

    if (btnDoSearch) {
        btnDoSearch.addEventListener('click', () => {
            const type = searchLoaiChuThe.value;
            if (searchError) searchError.classList.add('hidden');

            const visibleGroupIds = searchFieldsMap[type] || [];
            let queryObj = {};
            let hasInput = false;

            visibleGroupIds.forEach(grpId => {
                const inputId = grpId.replace('grp_', '');
                const inputEl = document.getElementById(inputId);
                if (inputEl) {
                    const val = inputEl.value.trim();
                    if (val) {
                        queryObj[inputId] = val;
                        hasInput = true;
                    }
                }
            });

            if (!hasInput) {
                if (searchError) {
                    searchError.innerText = 'Vui lòng nhập thông tin tìm kiếm.';
                    searchError.classList.remove('hidden');
                }
                const wrapper = document.getElementById('searchResultGridWrapper');
                if (wrapper) wrapper.classList.add('hidden');
                return;
            }

            // Validation for cd_vn (Công dân Việt Nam) CCCD/CMND/CMQD
            if (type === 'cd_vn') {
                const cccdVal = queryObj['search_cccd'] || '';
                if (!/^\d{12}$/.test(cccdVal)) {
                    if (searchError) {
                        searchError.innerText = 'Số CMND/Căn cước công dân/Chứng minh quân đội không hợp lệ (Bắt buộc 12 chữ số).';
                        searchError.classList.remove('hidden');
                    }
                    const wrapper = document.getElementById('searchResultGridWrapper');
                    if (wrapper) wrapper.classList.add('hidden');
                    return;
                }
            }

            const results = mockSubjectDatabase.filter(item => {
                const typeMatch = item.type === type || 
                                  (type === 'ndt_nn' && item.type === 'investor_nn') ||
                                  (type === 'k_qt' && item.type === 'no_nation_vn');
                if (!typeMatch) return false;

                let match = true;
                if (queryObj['search_cccd'] && item.doc !== queryObj['search_cccd']) {
                    match = false;
                }
                if (queryObj['search_mst'] && item.doc !== queryObj['search_mst']) {
                    match = false;
                }
                if (queryObj['search_passport'] && item.doc !== queryObj['search_passport']) {
                    match = false;
                }
                if (queryObj['search_residence'] && item.doc !== queryObj['search_residence']) {
                    match = false;
                }
                if (queryObj['search_name'] && !item.name.toLowerCase().includes(queryObj['search_name'].toLowerCase())) {
                    match = false;
                }
                return match;
            });

            if (results.length === 0) {
                if (searchError) {
                    searchError.innerText = 'Kết quả tìm kiếm không tồn tại.';
                    searchError.classList.remove('hidden');
                }
                const wrapper = document.getElementById('searchResultGridWrapper');
                if (wrapper) wrapper.classList.add('hidden');
            } else {
                // Display search result table/grid for selection (Always show grid when results are found)
                const wrapper = document.getElementById('searchResultGridWrapper');
                if (wrapper) wrapper.classList.remove('hidden');
                const tbody = document.getElementById('tbodySearchResult');
                if (tbody) {
                    tbody.innerHTML = '';
                    const showPassportCountry = (type === 'nn');
                    const showBirthDate = (type === 'cd_vn');
                    const thBirthDate = document.getElementById('searchColBirthDate');
                    if (thBirthDate) {
                        thBirthDate.style.display = showBirthDate ? 'table-cell' : 'none';
                    }
                    const thPassport = document.getElementById('searchColPassportCountry');
                    if (thPassport) {
                        thPassport.style.display = showPassportCountry ? 'table-cell' : 'none';
                    }
                    results.forEach((subject, idx) => {
                        const tr = document.createElement('tr');
                        tr.innerHTML = `
                            <td style="text-align: center; padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${idx + 1}</td>
                            <td style="font-weight: 600; padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${subject.name}</td>
                            <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${subject.doc || '-'}</td>
                            <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color); display: ${showBirthDate ? 'table-cell' : 'none'};">${subject.type === 'cd_vn' ? (subject.birthDate || '-') : '-'}</td>
                            <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color); display: ${showPassportCountry ? 'table-cell' : 'none'};">${subject.type === 'nn' ? (subject.country || '-') : '-'}</td>
                            <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${subject.country || '-'}</td>
                            <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${subject.province || '-'}</td>
                            <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${subject.ward || '-'}</td>
                            <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${subject.address || '-'}</td>
                            <td style="text-align: center; padding: 10px 12px; border-bottom: 1px solid var(--border-color);">
                                <button type="button" class="btn btn-primary btn-sm btn-select-subject" style="padding: 4px 10px; font-size: 12px; height: auto;">Chọn</button>
                            </td>
                        `;
                        tr.querySelector('.btn-select-subject').addEventListener('click', () => {
                            fillSubjectData(subject);
                        });
                        tbody.appendChild(tr);
                    });
                }
            }
        });
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// ===== Theo Mẫu số 01d1 (Nghị định 99/2022/NĐ-CP) =====
// Ba ô Yêu cầu thông báo thế chấp trên mỗi dòng phương tiện (mục 5.1)
function khTbTheChapCells(r) {
    const giay = r && r.tbGiay ? 'checked' : '';
    const dienTu = r && r.tbDienTu ? 'checked' : '';
    const coQuan = (r && r.tbCoQuan ? String(r.tbCoQuan) : '').replace(/"/g, '&quot;');
    return `<td style="text-align:center;"><input type="checkbox" class="tb-giay" title="Yêu cầu thông báo bằng bản giấy" ${giay}></td>
            <td style="text-align:center;"><input type="checkbox" class="tb-dien-tu" title="Yêu cầu thông báo bằng bản điện tử" ${dienTu}></td>
            <td><input type="text" class="form-control tb-co-quan" value="${coQuan}"></td>`;
}
function khLayTbTheChap(tr) {
    return {
        tbGiay: !!tr.querySelector('.tb-giay')?.checked,
        tbDienTu: !!tr.querySelector('.tb-dien-tu')?.checked,
        tbCoQuan: tr.querySelector('.tb-co-quan')?.value.trim() || ''
    };
}
// Có chọn hình thức thông báo thì phải nhập cơ quan tiếp nhận, và ngược lại
function khKiemTraTbTheChap(tr) {
    const o = tr.querySelector('.tb-co-quan');
    if (!o) return true;
    const v = khLayTbTheChap(tr);
    let loi = '';
    if ((v.tbGiay || v.tbDienTu) && !v.tbCoQuan) loi = 'Vui lòng nhập Tên và địa chỉ cơ quan tiếp nhận thông báo.';
    else if (v.tbCoQuan && !v.tbGiay && !v.tbDienTu) loi = 'Vui lòng chọn yêu cầu thông báo bằng bản giấy hoặc bản điện tử.';
    if (!loi) return true;
    o.classList.add('is-invalid');
    const d = document.createElement('div');
    d.className = 'error-text';
    d.style.cssText = 'display:block; margin-top:4px; font-size:12px; white-space:normal; text-align:left;';
    d.textContent = loi;
    o.closest('td').appendChild(d);
    return false;
}
// Ghép Căn cứ phát sinh quyền thành một dòng để hiển thị
function khGhepCanCuQuyen(q) {
    if (!q) return '';
    if (q.loaiCanCu === 'hopDong') {
        return ['Phát sinh từ hợp đồng: ' + (q.hdTen || ''), q.hdSo ? 'số ' + q.hdSo : '', q.hdNgay ? 'có hiệu lực ngày ' + q.hdNgay : '', q.hdCacBen ? 'các bên: ' + q.hdCacBen : ''].filter(Boolean).join('; ');
    }
    if (q.loaiCanCu === 'canCuKhac') {
        return ['Phát sinh từ căn cứ khác: ' + (q.ckTen || ''), q.ckChuThe ? 'chủ thể ban hành: ' + q.ckChuThe : '', q.ckSo ? 'số ' + q.ckSo : '', q.ckNgay ? 'ngày ' + q.ckNgay : ''].filter(Boolean).join('; ');
    }
    return q.canCu || '';
}
