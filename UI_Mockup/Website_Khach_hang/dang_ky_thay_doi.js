/**
 * dang_ky_thay_doi.js
 * Quản lý logic soạn thảo thông tin thay đổi thông minh (Editable Cards, Delta, list CRUD) cho UC0025.MH02
 */

// Global state variables
let baselineData = null;
let originalData = null;
let c08Bypass = false;

// Track edit indices for lists (-1 means adding new)
let editSecuringIndex = -1;
let editSecuredIndex = -1;
let editAssetIndex = -1;

// Bộ lọc và tìm kiếm nhanh cho tài sản bảo đảm
let currentAssetFilter = 'all';
let assetSearchKeyword = '';

// Uploaded file names in mock state
let uploadedFiles = {
    reqFile: null,
    exemptionFile: null,
    assetsPdfFile: null,
    assetsXacNhanFile: null
};

function initFloatingTooltips() {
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

    document.querySelectorAll('.tooltip-icon[data-tooltip]').forEach((el) => {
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
}

// Mock Data representing the dossier versions for sidebar comparison
const mockTimelineData = [
    {
        version: 3,
        label: "Thay đổi lần 2 (Mới nhất)",
        badgeClass: "badge-success",
        title: "Đăng ký thay đổi lần 2 - Phê duyệt thành công",
        date: "15/04/2026 09:30:15",
        dateOnly: "15/04/2026",
        regCode: "12345678-CD02",
        description: "Bổ sung thông tin bên thế chấp mới và thêm 02 xe máy",
        data: {
            requester: "Bên nhận thế chấp",
            orgName: "NGÂN HÀNG TMCP NGOẠI THƯƠNG VIỆT NAM (VCB)",
            exemption: false,
            isFemaleOwner: false,
            scale: "1",
            loanValue: "2,500,000,000",
            contractNo: "HĐTC-2026-VCB",
            contractDate: "04/01/2026",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            securingParties: [
                {
                    type: "cd_vn",
                    name: "Nguyễn Văn Nam",
                    paperType: "CCCD",
                    paperNo: "001088012345",
                    birthDate: "12/08/1988",
                    country: "Việt Nam",
                    province: "Thành phố Hà Nội",
                    ward: "Phường Cửa Nam",
                    address: "Số 15 Lý Thường Kiệt",
                    status: "Không thay đổi"
                },
                {
                    type: "cd_vn",
                    name: "Trần Thị Bé",
                    paperType: "CCCD",
                    paperNo: "002095067890",
                    birthDate: "21/05/1995",
                    country: "Việt Nam",
                    province: "Thành phố Hà Nội",
                    ward: "Phường Đống Đa",
                    address: "Số 88 Giải Phóng",
                    status: "Bổ sung mới" // Added in version 3
                }
            ],
            securedParties: [
                {
                    name: "NGÂN HÀNG TMCP NGOẠI THƯƠNG VIỆT NAM (VCB) - CHI NHÁNH HÀ NỘI",
                    country: "Việt Nam",
                    province: "Thành phố Hà Nội",
                    ward: "Phường Hoàn Kiếm",
                    address: "Số 198 Trần Quang Khải",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    type: "oto",
                    typeName: "Ô tô",
                    name: "Xe ô tô con",
                    brandColor: "Toyota Vios, Màu đen",
                    frameNo: "TYT-VIOS-88992",
                    engineNo: "ENG-4A-FE-990",
                    plateNo: "30H-123.45",
                    hasNotice: true,
                    noticeAgency: "Cục Cảnh sát Giao thông đường bộ - Hà Nội",
                    status: "Không thay đổi"
                },
                {
                    id: 2,
                    type: "moto",
                    typeName: "Mô tô",
                    name: "Xe máy điện",
                    brandColor: "VinFast Feliz S, Màu đỏ",
                    frameNo: "VF-FEL-2026A",
                    engineNo: "ENG-VF-9812",
                    plateNo: "29A1-999.88",
                    hasNotice: false,
                    noticeAgency: "",
                    status: "Bổ sung mới" // Added in version 3
                },
                {
                    id: 3,
                    type: "moto",
                    typeName: "Mô tô",
                    name: "Xe máy xăng",
                    brandColor: "Honda SH 150i, Màu trắng",
                    frameNo: "HON-SH-88771A",
                    engineNo: "ENG-SH-7711A",
                    plateNo: "29B2-888.88",
                    hasNotice: false,
                    noticeAgency: "",
                    status: "Bổ sung mới" // Added in version 3
                }
            ]
        },
        changesSummary: [
            "Bổ sung 01 Bên thế chấp: Trần Thị Bé (CCCD: 002095067890)",
            "Bổ sung 02 Tài sản bảo đảm: Xe máy điện VinFast (Khung: VF-FEL-2026A) và Xe máy Honda SH (Khung: HON-SH-88771A)"
        ]
    },
    {
        version: 2,
        label: "Thay đổi lần 1",
        badgeClass: "badge-primary",
        title: "Đăng ký thay đổi lần 1 - Phê duyệt thành công",
        date: "10/02/2026 14:15:22",
        dateOnly: "10/02/2026",
        regCode: "12345678-CD01",
        description: "Rút bớt 01 tài sản (Xe tải Hyundai) và tăng giá trị khoản vay nghĩa vụ lên 2.5 tỷ VNĐ",
        data: {
            requester: "Bên nhận thế chấp",
            orgName: "NGÂN HÀNG TMCP NGOẠI THƯƠNG VIỆT NAM (VCB)",
            exemption: false,
            isFemaleOwner: false,
            scale: "1",
            loanValue: "2,500,000,000",
            contractNo: "HĐTC-2026-VCB",
            contractDate: "04/01/2026",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            securingParties: [
                {
                    type: "cd_vn",
                    name: "Nguyễn Văn Nam",
                    paperType: "CCCD",
                    paperNo: "001088012345",
                    birthDate: "12/08/1988",
                    country: "Việt Nam",
                    province: "Thành phố Hà Nội",
                    ward: "Phường Cửa Nam",
                    address: "Số 15 Lý Thường Kiệt",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    name: "NGÂN HÀNG TMCP NGOẠI THƯƠNG VIỆT NAM (VCB) - CHI NHÁNH HÀ NỘI",
                    country: "Việt Nam",
                    province: "Thành phố Hà Nội",
                    ward: "Phường Hoàn Kiếm",
                    address: "Số 198 Trần Quang Khải",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    type: "oto",
                    typeName: "Ô tô",
                    name: "Xe ô tô con",
                    brandColor: "Toyota Vios, Màu đen",
                    frameNo: "TYT-VIOS-88992",
                    engineNo: "ENG-4A-FE-990",
                    plateNo: "30H-123.45",
                    hasNotice: true,
                    noticeAgency: "Cục Cảnh sát Giao thông đường bộ - Hà Nội",
                    status: "Không thay đổi"
                },
                {
                    id: 4,
                    type: "oto",
                    typeName: "Ô tô",
                    name: "Xe tải chở hàng",
                    brandColor: "Hyundai Porter, Màu xanh",
                    frameNo: "HD-POR-11223",
                    engineNo: "ENG-HD-8812",
                    plateNo: "29C-567.89",
                    hasNotice: false,
                    noticeAgency: "",
                    status: "Rút bớt" // Removed in version 2
                }
            ]
        },
        changesSummary: [
            "Rút bớt 01 tài sản: Xe tải chở hàng Hyundai Porter (Khung: HD-POR-11223)",
            "Thay đổi Giá trị khoản vay bảo đảm: Tăng từ 1,500,000,000 VNĐ lên 2,500,000,000 VNĐ"
        ]
    },
    {
        version: 1,
        label: "Đăng ký gốc",
        badgeClass: "badge-warning",
        title: "Đăng ký biện pháp bảo đảm lần đầu - Phê duyệt thành công",
        date: "05/01/2026 08:00:00",
        dateOnly: "05/01/2026",
        regCode: "12345678",
        description: "Đăng ký gốc lần đầu biện pháp bảo đảm bằng 02 xe ô tô, khoản vay 1.5 tỷ VNĐ",
        data: {
            requester: "Bên nhận thế chấp",
            orgName: "NGÂN HÀNG TMCP NGOẠI THƯƠNG VIỆT NAM (VCB)",
            exemption: false,
            isFemaleOwner: false,
            scale: "1",
            loanValue: "1,500,000,000",
            contractNo: "HĐTC-2026-VCB",
            contractDate: "04/01/2026",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            securingParties: [
                {
                    type: "cd_vn",
                    name: "Nguyễn Văn Nam",
                    paperType: "CCCD",
                    paperNo: "001088012345",
                    country: "Việt Nam",
                    province: "Thành phố Hà Nội",
                    ward: "Phường Cửa Nam",
                    address: "Số 15 Lý Thường Kiệt",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    name: "NGÂN HÀNG TMCP NGOẠI THƯƠNG VIỆT NAM (VCB) - CHI NHÁNH HÀ NỘI",
                    country: "Việt Nam",
                    province: "Thành phố Hà Nội",
                    ward: "Phường Hoàn Kiếm",
                    address: "Số 198 Trần Quang Khải",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    type: "oto",
                    typeName: "Ô tô",
                    name: "Xe ô tô con",
                    brandColor: "Toyota Vios, Màu đen",
                    frameNo: "TYT-VIOS-88992",
                    engineNo: "ENG-4A-FE-990",
                    plateNo: "30H-123.45",
                    hasNotice: true,
                    noticeAgency: "Cục Cảnh sát Giao thông đường bộ - Hà Nội",
                    status: "Không thay đổi"
                },
                {
                    id: 4,
                    type: "oto",
                    typeName: "Ô tô",
                    name: "Xe tải chở hàng",
                    brandColor: "Hyundai Porter, Màu xanh",
                    frameNo: "HD-POR-11223",
                    engineNo: "ENG-HD-8812",
                    plateNo: "29C-567.89",
                    hasNotice: false,
                    noticeAgency: "",
                    status: "Không thay đổi"
                }
            ]
        },
        changesSummary: [
            "Đăng ký ban đầu biện pháp bảo đảm bằng 02 xe ô tô: Toyota Vios và Hyundai Porter"
        ]
    }
];

// Standard province list for Vietnam
const VN_PROVINCES = [
    "Thành phố Hà Nội",
    "Thành phố Hồ Chí Minh",
    "Thành phố Đà Nẵng",
    "Thành phố Hải Phòng",
    "Thành phố Cần Thơ",
    "Tỉnh Bình Dương",
    "Tỉnh Đồng Nai",
    "Tỉnh Quảng Ninh",
    "Tỉnh Khánh Hòa"
];

// ----------------------------------------------------
// PHƯỜNG/XÃ & GHÉP ĐỊA CHỈ (dùng module chung Common/dia_ban_vn.js)
// ----------------------------------------------------
// Ghép địa chỉ đầy đủ "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" (bỏ Phường/Xã với địa chỉ nước ngoài)
function composeAddress(detail, ward, province, country) {
    if (typeof DiaBanVN !== 'undefined') return DiaBanVN.formatAddress(detail, ward, province, country);
    const isVN = String(country || '').trim() === 'Việt Nam';
    return [detail, isVN ? ward : '', province, country].map(x => String(x || '').trim()).filter(Boolean).join(', ');
}

// Địa chỉ chi tiết (cấp số nhà/đường) của chủ thể. Dữ liệu lưu tách thành phần: address = địa chỉ chi tiết,
// ward/province/country = Phường/Xã, Tỉnh/Thành phố, Quốc gia. Dữ liệu cũ có thể đã ghép sẵn cả chuỗi
// (dấu " - " hoặc dấu phẩy) -> bóc lại phần địa chỉ chi tiết để ghép và so sánh thống nhất.
function getPartyDetailAddress(p) {
    const addr = String((p && p.address) || '').trim();
    if (!p || !p.country) return addr;
    if (addr.endsWith(' - ' + String(p.country).trim())) return addr.split(' - ')[0].trim();
    const tail = composeAddress('', p.ward, p.province, p.country);
    if (tail && addr !== tail && addr.endsWith(', ' + tail)) return addr.slice(0, addr.length - tail.length - 2).trim();
    return addr;
}

// Địa chỉ hiển thị của chủ thể: luôn ghép từ các thành phần; dữ liệu chỉ có chuỗi địa chỉ đầy đủ (không có Quốc gia) thì giữ nguyên
function getPartyFullAddress(p) {
    if (!p) return '';
    if (!p.country) return String(p.address || '').trim();
    return composeAddress(getPartyDetailAddress(p), p.ward, p.province, p.country);
}

// Gắn ô Phường/Xã ngay sau ô Tỉnh/Thành phố của sub-form (chỉ hiện khi Quốc gia = Việt Nam)
function bindWardControl(wardId, countryId, provinceId, provinceWrapperId) {
    if (typeof DiaBanVN === 'undefined') return null;
    return DiaBanVN.bind({
        id: wardId,
        country: countryId,
        province: provinceId, // truyền id: ô Tỉnh/Thành phố được dựng lại (select/input) khi đổi Quốc gia
        after: () => document.getElementById(provinceWrapperId).parentNode,
        groupClass: 'form-group',
        labelClass: 'form-label',
        selectClass: 'form-select',
        requiredHtml: ' <span>*</span>',
        onChange: (value) => {
            // Xóa thông báo lỗi bắt buộc của trang khi đã chọn Phường/Xã
            if (!value) return;
            const group = document.getElementById(wardId + '_group');
            const err = group ? group.querySelector('.error-text') : null;
            if (err) err.remove();
        }
    });
}

function getWardControl(wardId) {
    return typeof DiaBanVN !== 'undefined' ? DiaBanVN.get(wardId) : null;
}

function getWardValue(wardId) {
    const ctl = getWardControl(wardId);
    return ctl ? ctl.value() : '';
}

// Gán Phường/Xã sau khi đã gán Quốc gia/Tỉnh bằng code (gán .value không phát sinh sự kiện)
function setWardValue(wardId, value) {
    const ctl = getWardControl(wardId);
    if (ctl) ctl.setValue(value || '');
}

function resetWardValue(wardId) {
    const ctl = getWardControl(wardId);
    if (ctl) ctl.reset();
}

function initPage() {
    try {
        initFloatingTooltips();

        // 1. Load baseline from localStorage
        let savedBaseline = localStorage.getItem('baselineData');
        let savedOriginal = localStorage.getItem('baselineOriginalData');
        let regNum = localStorage.getItem('regNum');
        let pinNum = localStorage.getItem('pinNum');

        if (!savedBaseline || !savedOriginal) {
            console.warn("Không tìm thấy thông tin hồ sơ gốc. Tự động nạp dữ liệu giả lập mới để chạy thử.");
            regNum = "12345678";
            pinNum = "8888";
            const defaultMock = {
                requester: "Bên nhận thế chấp",
                orgName: "NGÂN HÀNG TMCP FPT",
                exemption: false,
                isFemaleOwner: false,
                scale: "1",
                loanValue: "2,500,000,000",
                contractNo: "HĐTC-2026-FPT",
                contractDate: "04/01/2026",
                transactionType: "Biện pháp bảo đảm",
                measureType: "Thế chấp",
                receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
                securingParties: [
                    {
                        type: "cd_vn",
                        name: "Nguyễn Văn Nam",
                        paperType: "CCCD",
                        paperNo: "001088012345",
                        birthDate: "12/08/1988",
                        country: "Việt Nam",
                        province: "Thành phố Hà Nội",
                        ward: "Phường Cửa Nam",
                        address: "Số 15 Lý Thường Kiệt",
                        status: "Không thay đổi"
                    },
                    {
                        type: "cd_vn",
                        name: "Trần Thị Bé",
                        paperType: "CCCD",
                        paperNo: "002095067890",
                        birthDate: "21/05/1995",
                        country: "Việt Nam",
                        province: "Thành phố Hà Nội",
                        ward: "Phường Đống Đa",
                        address: "Số 88 Giải Phóng",
                        status: "Không thay đổi"
                    }
                ],
                securedParties: [
                    {
                        name: "NGÂN HÀNG TMCP FPT",
                        country: "Việt Nam",
                        province: "Thành phố Hà Nội",
                        ward: "Phường Cầu Giấy",
                        address: "Số 17 Duy Tân",
                        status: "Không thay đổi"
                    }
                ],
                assets: [
                    {
                        id: 1,
                        type: "oto",
                        typeName: "Ô tô",
                        name: "Xe ô tô con",
                        brandColor: "Toyota Vios, Màu đen",
                        frameNo: "TYT-VIOS-88992",
                        engineNo: "ENG-4A-FE-990",
                        plateNo: "30H-123.45",
                        hasNotice: true,
                        noticeAgency: "Cục Cảnh sát Giao thông đường bộ - Hà Nội",
                        status: "Không thay đổi"
                    },
                    {
                        id: 2,
                        type: "moto",
                        typeName: "Mô tô",
                        name: "Xe máy điện",
                        brandColor: "VinFast Feliz S, Màu đỏ",
                        frameNo: "VF-FEL-2026A",
                        engineNo: "ENG-VF-9812",
                        plateNo: "29A1-999.88",
                        hasNotice: false,
                        noticeAgency: "",
                        status: "Không thay đổi"
                    },
                    {
                        id: 3,
                        type: "moto",
                        typeName: "Mô tô",
                        name: "Xe máy xăng",
                        brandColor: "Honda SH 150i, Màu trắng",
                        frameNo: "HON-SH-88771A",
                        engineNo: "ENG-SH-7711A",
                        plateNo: "29B2-888.88",
                        hasNotice: false,
                        noticeAgency: "",
                        status: "Không thay đổi"
                    }
                ]
            };
            localStorage.setItem('regNum', regNum);
            localStorage.setItem('pinNum', pinNum);
            localStorage.setItem('baselineVersion', '3');
            localStorage.setItem('baselineData', JSON.stringify(defaultMock));
            localStorage.setItem('baselineOriginalData', JSON.stringify(defaultMock));
            savedBaseline = JSON.stringify(defaultMock);
            savedOriginal = JSON.stringify(defaultMock);
        }

        baselineData = JSON.parse(savedBaseline);
        originalData = JSON.parse(savedOriginal);
        // Quay lại từ màn Xem trước thay đổi: nạp lại dữ liệu NSD đã nhập (dossierDraft), không nạp lại hồ sơ gốc
        let draftTuXemTruoc = null;
        if (sessionStorage.getItem('thayDoiTuXemTruoc') === '1') {
            sessionStorage.removeItem('thayDoiTuXemTruoc');
            try { draftTuXemTruoc = JSON.parse(localStorage.getItem('dossierDraft') || 'null'); } catch (e) { draftTuXemTruoc = null; }
            if (draftTuXemTruoc) baselineData = draftTuXemTruoc;
        }

        // Populate reference dossier labels
        document.getElementById('refRegNum').value = regNum || '12345678';

        // Set mock initial registration dates
        let regDateText = "05/01/2026 08:00:00";
        if (localStorage.getItem('baselineVersion') === '2') regDateText = "10/02/2026 14:15:22";
        if (localStorage.getItem('baselineVersion') === '3') regDateText = "15/04/2026 09:30:15";
        document.getElementById('refRegDate').value = regDateText;

        // Thời điểm có hiệu lực: ngày giờ hồ sơ gốc được ký duyệt/có hiệu lực (chỉ đọc); hồ sơ gốc chưa có hiệu lực thì ẩn trường
        let effectiveDateText = "05/01/2026 14:20:00";
        if (localStorage.getItem('baselineVersion') === '2') effectiveDateText = "10/02/2026 16:40:05";
        if (localStorage.getItem('baselineVersion') === '3') effectiveDateText = "15/04/2026 15:45:30";
        const refEffectiveDateInput = document.getElementById('refEffectiveDate');
        if (refEffectiveDateInput) refEffectiveDateInput.value = effectiveDateText;
        const refEffectiveDateGroup = document.getElementById('refEffectiveDateGroup');
        if (refEffectiveDateGroup) refEffectiveDateGroup.style.display = effectiveDateText ? '' : 'none';
        // Lưu riêng để màn Xem trước hiển thị đúng giá trị (không đưa vào dữ liệu so sánh thay đổi)
        localStorage.setItem('thayDoiRefRegDate', regDateText);
        localStorage.setItem('thayDoiEffectiveDate', effectiveDateText);

        // Chế độ Cập nhật hồ sơ (?mode=edit&id=...&status=...): thanh nút cuối màn hình gồm HỦY, CẬP NHẬT
        if (window.CapNhatHoSoKH && window.CapNhatHoSoKH.isEdit) {
            window.CapNhatHoSoKH.init({
                footer: document.getElementById('footerActionsThayDoi'),
                an: [
                    document.getElementById('btnQuayLaiThayDoi'),
                    document.getElementById('btnLuuNhapThayDoi'),
                    document.getElementById('btnTiepTucThayDoi')
                ],
                nhan: { huy: 'HỦY', capNhat: 'CẬP NHẬT' },
                onCapNhat: () => proceedToReview()
            });
        }

        // Fill form elements from baselineData
        document.getElementById('reqRole').value = draftTuXemTruoc ? (baselineData.requester || '') : '';
        if (draftTuXemTruoc && baselineData.tuCachDaiDien) {
            const r = document.querySelector(`input[name="tuCachDaiDien"][value="${baselineData.tuCachDaiDien}"]`);
            if (r) r.checked = true;
            const maTk = document.getElementById('maTkDuocDaiDien');
            if (maTk) maTk.value = baselineData.maTkDuocDaiDien || '';
        }
        document.getElementById('transactionType').value = baselineData.transactionType || 'Biện pháp bảo đảm';

        // Populate transactionTypeSelect
        const txSelect = document.getElementById('transactionTypeSelect');
        if (txSelect) txSelect.value = baselineData.transactionType || 'Biện pháp bảo đảm';
        const receivingAgencySelect = document.getElementById('receivingAgency');
        if (receivingAgencySelect) {
            receivingAgencySelect.value = baselineData.receivingAgency || receivingAgencySelect.value;
        }

        // Populate measureType or contractTypeSelect
        const hdSelect = document.getElementById('contractTypeSelect');
        if (baselineData.transactionType === 'Hợp đồng') {
            if (hdSelect) hdSelect.value = baselineData.measureType || 'Hợp đồng cho thuê tài chính';
        } else {
            document.getElementById('measureType').value = baselineData.measureType || 'Thế chấp';
        }

        document.getElementById('contractNo').value = baselineData.contractNo || '';
        document.getElementById('contractDate').value = baselineData.contractDate || '';
        document.getElementById('loanValue').value = baselineData.loanValue || '';
        document.getElementById('quyMo').value = baselineData.scale || '';
        document.getElementById('isFemaleOwner').checked = baselineData.isFemaleOwner || false;
        document.getElementById('isExempted').checked = baselineData.exemption || false;

        // Trigger attachments and visibility displays
        toggleExemptionField();
        toggleRequesterAttachment();
        if (draftTuXemTruoc) {
            const orgEl = document.getElementById('reqOrgName');
            if (orgEl && baselineData.orgName) orgEl.value = baselineData.orgName;
            // Khôi phục tệp đính kèm đã chọn (tên tệp)
            const xemTep = { reqFile: 'filePreviewReq', exemptionFile: 'filePreviewExempt', assetsPdfFile: 'filePreviewAssetsPdf', assetsXacNhanFile: 'filePreviewAssetsXacNhan' };
            Object.keys(xemTep).forEach(k => {
                const ten = baselineData.files && baselineData.files[k];
                const pv = document.getElementById(xemTep[k]);
                if (!ten || !pv) return;
                uploadedFiles[k] = ten;
                const sp = pv.querySelector('.file-name');
                if (sp) sp.textContent = ten;
                pv.style.display = 'flex';
                toggleNoFileLabel(pv, false);
                const lnk = pv.querySelector('a');
                const url = localStorage.getItem('fileUrl_' + k);
                if (lnk && url) lnk.href = url;
            });
        }
        toggleTransactionTypeFields();

        // 2. Setup interactive features
        // Setup select onChange events
        document.getElementById('isExempted').addEventListener('change', toggleExemptionField);
        document.getElementById('reqRole').addEventListener('change', toggleRequesterAttachment);

        // Handle dynamic title switching based on measureType (Thế chấp / Cầm cố...)
        document.getElementById('measureType').addEventListener('change', function () {
            updateMeasureTypeTitles(this.value);
            toggleRequesterAttachment();
        });

        // Trigger initial title load
        updateMeasureTypeTitles(document.getElementById('measureType').value);

        // Setup input change event listeners for general text fields (Delta detection)
        setupTextDeltaChecking('contractNo', 'contractNo', 'Số hợp đồng');
        setupTextDeltaChecking('contractDate', 'contractDate', 'Ngày hiệu lực hợp đồng');
        setupTextDeltaChecking('loanValue', 'loanValue', 'Giá trị khoản vay');
        setupTextDeltaChecking('quyMo', 'scale', 'Quy mô');
        // setupTextDeltaChecking('reqRole', 'requester', 'Vai trò người yêu cầu');
        setupTextDeltaChecking('measureType', 'measureType', 'Loại hình biện pháp');

        // Checkboxes change listeners
        document.getElementById('isFemaleOwner').addEventListener('change', function () {
            checkCheckboxDelta(this, 'isFemaleOwner', 'Chủ doanh nghiệp nữ');
        });
        document.getElementById('isExempted').addEventListener('change', function () {
            checkCheckboxDelta(this, 'exemption', 'Được miễn lệ phí');
        });

        // Populate country dropdowns dynamically from countries.js
        const populateCountryDropdown = (selectId, isPassport = false) => {
            const select = document.getElementById(selectId);
            if (select && typeof countriesList !== 'undefined') {
                if (isPassport) {
                    const firstOpt = select.options[0];
                    select.innerHTML = '';
                    if (firstOpt) select.appendChild(firstOpt);
                    
                    Object.values(countriesList).sort((a, b) => a.localeCompare(b, 'vi')).forEach(name => {
                        const opt = document.createElement('option');
                        opt.value = name;
                        opt.textContent = name;
                        select.appendChild(opt);
                    });
                } else {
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
            }
        };

        populateCountryDropdown('secPassportCountry', true);
        populateCountryDropdown('secCountry');
        populateCountryDropdown('sedCountry');

        // Populate country province wrappers for subforms
        setupCountryProvinceControls('secCountry', 'secProvinceWrapper', 'secProvince');
        setupCountryProvinceControls('sedCountry', 'sedProvinceWrapper', 'sedProvince');

        // Phường/Xã: ngay sau Tỉnh/Thành phố, chỉ hiển thị khi Quốc gia = Việt Nam, lọc theo Tỉnh/Thành phố
        bindWardControl('secWard', 'secCountry', 'secProvince', 'secProvinceWrapper');
        bindWardControl('sedWard', 'sedCountry', 'sedProvince', 'sedProvinceWrapper');

        // Subject type change listener in Securing Party subform
        document.getElementById('secSubjectType').addEventListener('change', handleSecuringSubjectTypeChange);
        // Trigger initial change
        handleSecuringSubjectTypeChange();

        // 3. Render lists
        renderSecuringList();
        renderSecuredList();
        setupAssetCheckboxes();
        loadAssetsData();
        renderTimelineSidebar();

        // Setup history visibility based on baselineVersion
        const baselineVersion = localStorage.getItem('baselineVersion') || '1';
        const linkHistory = document.getElementById('linkHistory');
        const timelineSidebar = document.querySelector('.timeline-sidebar');

        if (baselineVersion === '1') {
            if (linkHistory) linkHistory.style.display = 'none';
            if (timelineSidebar) timelineSidebar.style.display = 'none';
        } else {
            if (linkHistory) linkHistory.style.display = 'inline-flex';
            if (timelineSidebar) timelineSidebar.style.display = 'block';
        }

        // 4. Force default settings on edit buttons
        initCardEditButtons();

        // Show initial prefilled file previews in the UI
        const filesMapping = [
            { id: 'reqFile', previewId: 'filePreviewReq' },
            { id: 'exemptionFile', previewId: 'filePreviewExempt' },
            { id: 'assetsPdfFile', previewId: 'filePreviewAssetsPdf' },
            { id: 'assetsXacNhanFile', previewId: 'filePreviewAssetsXacNhan' }
        ];
        filesMapping.forEach(item => {
            const previewEl = document.getElementById(item.previewId);
            if (previewEl && uploadedFiles[item.id]) {
                previewEl.style.display = 'flex';
                toggleNoFileLabel(previewEl, false);
                const nameSpan = previewEl.querySelector('.file-name');
                if (nameSpan) nameSpan.textContent = uploadedFiles[item.id];

                const savedUrl = localStorage.getItem('fileUrl_' + item.id);
                const lnk = previewEl.querySelector('a');
                if (lnk && savedUrl) {
                    lnk.href = savedUrl;
                }
            }
        });

        // 5. Setup Warning Modal Confirm and File change listeners
        const btnConfirmWarning = document.getElementById('btnConfirmWarning');
        if (btnConfirmWarning) {
            btnConfirmWarning.addEventListener('click', function () {
                c08Bypass = true;
                closeWarning();
                proceedToReview(); // Retrigger validation
            });
        }

        const c08ProofFile = document.getElementById('c08ProofFile');
        if (c08ProofFile) {
            c08ProofFile.addEventListener('change', function () {
                if (this.files.length > 0) {
                    const file = this.files[0];
                    if (!file.name.toLowerCase().endsWith('.pdf')) {
                        alert('Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.');
                        this.value = '';
                        document.getElementById('lblFileNameC08').textContent = 'Chưa chọn tệp';
                        document.getElementById('btnConfirmWarning').disabled = true;
                        return;
                    }
                    if (file.size > 20 * 1024 * 1024) {
                        alert('Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.');
                        this.value = '';
                        document.getElementById('lblFileNameC08').textContent = 'Chưa chọn tệp';
                        document.getElementById('btnConfirmWarning').disabled = true;
                        return;
                    }
                    document.getElementById('lblFileNameC08').textContent = file.name;
                    const lnkC08 = document.getElementById('lnkXemFileC08');
                    if (lnkC08) lnkC08.href = URL.createObjectURL(file);
                    const actC08 = document.getElementById('actionsC08');
                    if (actC08) actC08.style.display = 'flex';
                    document.getElementById('btnConfirmWarning').disabled = false;
                } else {
                    document.getElementById('lblFileNameC08').textContent = 'Chưa chọn tệp';
                    document.getElementById('btnConfirmWarning').disabled = true;
                }
            });
            document.getElementById('lnkXoaFileC08')?.addEventListener('click', function (e) {
                e.preventDefault();
                c08ProofFile.value = '';
                document.getElementById('lblFileNameC08').textContent = 'Chưa chọn tệp';
                document.getElementById('actionsC08').style.display = 'none';
                document.getElementById('btnConfirmWarning').disabled = true;
            });
        }

        // Country dropdowns populated dynamically at the beginning of initPage
    } catch (err) {
        console.error("Không thể khởi tạo màn Đăng ký thay đổi:", err);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}

// Setup lock/unlock icons and text properly on load
function initCardEditButtons() {
    const cards = ['cardGeneral', 'cardSecuring', 'cardSecured', 'cardAssets'];
    cards.forEach(cardId => {
        const card = document.getElementById(cardId);
        if (!card) return;
        const btn = card.querySelector('.btn-lock-toggle');
        if (!btn) return;
        if (card.classList.contains('readonly')) {
            btn.innerHTML = `<i class="fa-solid fa-lock"></i> Mở khóa chỉnh sửa`;
        } else {
            btn.innerHTML = `<i class="fa-solid fa-unlock"></i> Đang chỉnh sửa`;
        }
    });
}

// Update Measure Titles dynamically (Thế chấp vs Cầm cố)
function updateMeasureTypeTitles(value) {
    document.getElementById('labelSecuringTitle').textContent = 'Bên bảo đảm';
    document.getElementById('labelSecuredTitle').textContent = 'Bên nhận bảo đảm';
    document.getElementById('labelAssetsTitle').textContent = `Tài sản ${value === 'Đặt cọc' ? 'đặt cọc' : (value === 'Cầm cố' ? 'cầm cố' : 'bảo đảm')}`;

    document.getElementById('securingFormTitle').textContent = 'Thêm Bên bảo đảm';
    document.getElementById('securedFormTitle').textContent = 'Thêm Bên nhận bảo đảm';
}

// ----------------------------------------------------
// CARD LOCKING/UNLOCKING
// ----------------------------------------------------
function toggleCardEditable(cardId) {
    const card = document.getElementById(cardId);
    const btn = card.querySelector('.btn-lock-toggle');

    if (card.classList.contains('readonly')) {
        // Unlock
        card.classList.remove('readonly');
        card.classList.add('editable');
        btn.innerHTML = `<i class="fa-solid fa-unlock"></i> Đang chỉnh sửa`;

        // Add visual yellow amber borders
        card.style.border = '2px solid var(--accent-color)';

        // Show add buttons if this is cardSecuring or cardSecured
        if (cardId === 'cardSecuring') {
            const addBtn = document.getElementById('btnShowAddSecuring');
            if (addBtn) addBtn.style.display = 'inline-flex';
        } else if (cardId === 'cardSecured') {
            const addBtn = document.getElementById('btnShowAddSecured');
            const selfBtn = document.getElementById('btnSelfSecured');
            if (addBtn) addBtn.style.display = 'inline-flex';
            if (selfBtn) selfBtn.style.display = 'inline-flex';
        }
    } else {
        // Lock
        card.classList.remove('editable');
        card.classList.add('readonly');
        btn.innerHTML = `<i class="fa-solid fa-lock"></i> Mở khóa chỉnh sửa`;

        // Remove amber borders
        card.style.border = '';

        // Hide add buttons
        if (cardId === 'cardSecuring') {
            const addBtn = document.getElementById('btnShowAddSecuring');
            if (addBtn) addBtn.style.display = 'none';
            hideSubForm('formSecuringParty');
        } else if (cardId === 'cardSecured') {
            const addBtn = document.getElementById('btnShowAddSecured');
            const selfBtn = document.getElementById('btnSelfSecured');
            if (addBtn) addBtn.style.display = 'none';
            if (selfBtn) selfBtn.style.display = 'none';
            hideSubForm('formSecuredParty');
        }
    }

    // Trigger re-rendering of lists to activate/deactivate hover states and edit events
    if (cardId === 'cardSecuring') {
        renderSecuringList();
    } else if (cardId === 'cardSecured') {
        renderSecuredList();
    } else if (cardId === 'cardAssets') {
        renderSoKhungGrid();
        renderTauCaGrid();
    }
}

// ----------------------------------------------------
// TEXT FIELD DELTA TRACKING
// ----------------------------------------------------
function setupTextDeltaChecking(elementId, dataField, displayName) {
    const input = document.getElementById(elementId);

    const checkDelta = () => {
        let currentVal = input.value;
        if (input.type === 'checkbox') currentVal = input.checked;

        const originalVal = originalData[dataField];

        // Normalize comparison for values
        const currentNorm = String(currentVal).trim().toLowerCase();
        const originalNorm = String(originalVal).trim().toLowerCase();

        const parent = input.parentElement;
        // Find existing delta badge
        let badge = parent.querySelector('.delta-badge');

        if (currentNorm !== originalNorm) {
            // Value is modified
            if (!badge) {
                badge = document.createElement('span');
                badge.className = 'delta-badge';
                badge.textContent = '[Đã sửa]';

                // Add next to label if possible
                const label = parent.querySelector('.form-label');
                if (label) {
                    label.appendChild(badge);
                } else {
                    parent.appendChild(badge);
                }
            }
            badge.setAttribute('data-old-value', `Giá trị cũ: ${originalVal === '' ? '(Trống)' : originalVal}`);
        } else {
            // Reverted
            if (badge) {
                badge.remove();
            }
        }
    };

    input.addEventListener('change', checkDelta);
    input.addEventListener('input', checkDelta);

    // Run once on load to catch prefill deltas if any
    checkDelta();
}

function checkCheckboxDelta(checkbox, dataField, displayName) {
    const parent = checkbox.parentElement;
    let badge = parent.querySelector('.delta-badge');
    const currentVal = checkbox.checked;
    const originalVal = !!originalData[dataField];

    if (currentVal !== originalVal) {
        if (!badge) {
            badge = document.createElement('span');
            badge.className = 'delta-badge';
            badge.textContent = '[Đã sửa]';
            parent.appendChild(badge);
        }
        badge.setAttribute('data-old-value', `Giá trị cũ: ${originalVal ? 'Có' : 'Không'}`);
    } else {
        if (badge) badge.remove();
    }
}

// ----------------------------------------------------
// ATTACHMENT DISPLAY TOGGLES
// ----------------------------------------------------
function toggleExemptionField() {
    const isExempted = document.getElementById('isExempted');
    const exemptGroup = document.getElementById('exemptionAttachmentGroup');
    if (exemptGroup && isExempted) {
        exemptGroup.style.display = isExempted.checked ? 'block' : 'none';
    }
}

function toggleTransactionTypeFields() {
    const txType = document.getElementById('transactionType').value;
    const bpWrapper = document.getElementById('loaiBienPhapWrapper');
    const hdWrapper = document.getElementById('loaiHopDongWrapper');

    if (txType === 'Hợp đồng') {
        if (bpWrapper) bpWrapper.style.display = 'none';
        if (hdWrapper) hdWrapper.style.display = 'flex';
    } else {
        if (bpWrapper) bpWrapper.style.display = 'flex';
        if (hdWrapper) hdWrapper.style.display = 'none';
    }
}

function toggleRequesterAttachment() {
    const role = document.getElementById('reqRole').value;
    const measureType = document.getElementById('measureType').value;
    const reqGroup = document.getElementById('requesterAttachmentGroup');

    const showAlways = [
        "Quản tài viên/Doanh nghiệp quản lý, thanh lý tài sản",
        "Chi nhánh của pháp nhân, người đại diện"
    ];
    const showOnCondition = [
        "Bên bảo đảm",
        "Bên bảo đảm mới"
    ];
    const condMeasures = [
        "Cầm cố",
        "Đặt cọc",
        "Ký cược",
        "Ký quỹ"
    ];

    // Chi nhánh của pháp nhân, người đại diện: chọn trường hợp (khoản 7, khoản 8 Điều 8; khoản 2 Điều 24 Nghị định 99/2022/NĐ-CP)
    const laChiNhanh = role === 'Chi nhánh của pháp nhân, người đại diện';
    const tuCach = document.querySelector('input[name="tuCachDaiDien"]:checked')?.value || '';
    const tuCachGroup = document.getElementById('tuCachDaiDienGroup');
    const maTkWrapper = document.getElementById('maTkDuocDaiDienWrapper');
    if (tuCachGroup) tuCachGroup.style.display = laChiNhanh ? 'block' : 'none';
    if (maTkWrapper) maTkWrapper.style.display = (laChiNhanh && tuCach === 'daiDienTkDaiDien') ? 'block' : 'none';
    const tenTaiLieu = {
        chiNhanh: 'Văn bản pháp nhân giao nhiệm vụ cho chi nhánh thực hiện chức năng của pháp nhân trong yêu cầu đăng ký',
        daiDienTkDuocDaiDien: 'Văn bản có nội dung về đại diện'
    };
    document.getElementById('reqFile')?.setAttribute('data-kt-ten', (laChiNhanh && tenTaiLieu[tuCach]) || 'Tài liệu chứng minh');

    let hien = showAlways.includes(role) || (showOnCondition.includes(role) && condMeasures.includes(measureType));
    if (laChiNhanh) hien = tuCach === 'chiNhanh' || tuCach === 'daiDienTkDuocDaiDien';
    reqGroup.style.display = hien ? 'block' : 'none';
}

// File selected visual helpers
function handleFileSelected(inputId, previewId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);

    if (input.files.length > 0) {
        const file = input.files[0];
        // Check pdf extension
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            alert('Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .pdf.');
            input.value = '';
            preview.style.display = 'none';
            uploadedFiles[inputId] = null;
            localStorage.removeItem('fileUrl_' + inputId);
            return;
        }

        // Check size (20MB)
        if (file.size > 20 * 1024 * 1024) {
            alert('Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại.');
            input.value = '';
            preview.style.display = 'none';
            uploadedFiles[inputId] = null;
            localStorage.removeItem('fileUrl_' + inputId);
            return;
        }

        // Show mock preview
        preview.style.display = 'flex';
        toggleNoFileLabel(preview, false);
        const nameSpan = preview.querySelector('.file-name');
        nameSpan.textContent = file.name;
        uploadedFiles[inputId] = file.name;

        // Save temporary object URL to localStorage
        const fileUrl = URL.createObjectURL(file);
        localStorage.setItem('fileUrl_' + inputId, fileUrl);

        const lnk = preview.querySelector('a');
        if (lnk) {
            lnk.href = fileUrl;
        }
    }
}

// Nhãn «Chưa chọn tệp» đứng ngay sau khối tên tệp
function toggleNoFileLabel(preview, show) {
    const lbl = preview && preview.nextElementSibling;
    if (lbl && /^lblNoFile/.test(lbl.id || '')) lbl.style.display = show ? '' : 'none';
}

function removeSelectedFile(inputId, previewId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    input.value = '';
    preview.style.display = 'none';
    toggleNoFileLabel(preview, true);
    uploadedFiles[inputId] = null;
    localStorage.removeItem('fileUrl_' + inputId);

    const lnk = preview.querySelector('a');
    if (lnk) {
        lnk.href = '#';
    }
}


// ----------------------------------------------------
// COUNTRY / PROVINCE IN SUB-FORMS DYNAMIC BINDING
// ----------------------------------------------------
function setupCountryProvinceControls(countrySelectId, wrapperId, newSelectId) {
    const countrySelect = document.getElementById(countrySelectId);
    const wrapper = document.getElementById(wrapperId);

    const updateControls = () => {
        wrapper.innerHTML = '';
        if (countrySelect.value === 'Việt Nam') {
            // Select dropdown (Default value requirement: "Vui lòng lựa chọn...")
            const select = document.createElement('select');
            select.id = newSelectId;
            select.className = 'form-select';

            const defOption = document.createElement('option');
            defOption.value = "";
            defOption.textContent = "Vui lòng lựa chọn Tỉnh/Thành phố";
            defOption.selected = true;
            select.appendChild(defOption);

            VN_PROVINCES.forEach(p => {
                const opt = document.createElement('option');
                opt.value = p;
                opt.textContent = p;
                select.appendChild(opt);
            });

            wrapper.appendChild(select);
        } else {
            // Text input
            const input = document.createElement('input');
            input.type = 'text';
            input.id = newSelectId;
            input.className = 'form-control';
            wrapper.appendChild(input);
        }
    };

    countrySelect.addEventListener('change', updateControls);
    updateControls(); // Initial render
}


// ----------------------------------------------------
// BÊN BẢO ĐẢM (SECURES) LIST CRUD
// ----------------------------------------------------
function handleSecuringSubjectTypeChange() {
    const type = document.getElementById('secSubjectType').value;

    // Hide all conditional groups
    document.getElementById('secGroupFullName').style.display = 'none';
    document.getElementById('secGroupBirthDate').style.display = 'none';
    document.getElementById('secGroupOrgName').style.display = 'none';
    document.getElementById('secGroupNameOther').style.display = 'none';
    document.getElementById('secGroupPaperNoCCCD').style.display = 'none';
    document.getElementById('secGroupTaxNo').style.display = 'none';
    document.getElementById('secGroupPassportNo').style.display = 'none';
    document.getElementById('secGroupPassportCountry').style.display = 'none';
    document.getElementById('secGroupResidencyCard').style.display = 'none';

    if (type === 'cd_vn') {
        document.getElementById('secGroupFullName').style.display = 'block';
        document.getElementById('secGroupBirthDate').style.display = 'block';
        document.getElementById('secGroupPaperNoCCCD').style.display = 'block';
    } else if (type === 'nn_ngoai') {
        document.getElementById('secGroupFullName').style.display = 'block';
        document.getElementById('secGroupPassportNo').style.display = 'block';
        document.getElementById('secGroupPassportCountry').style.display = 'block';
    } else if (type === 'cd_kq') {
        document.getElementById('secGroupFullName').style.display = 'block';
        document.getElementById('secGroupResidencyCard').style.display = 'block';
    } else if (type === 'tc_dn') {
        document.getElementById('secGroupOrgName').style.display = 'block';
        document.getElementById('secGroupTaxNo').style.display = 'block';
    } else if (type === 'nd_nn') {
        document.getElementById('secGroupNameOther').style.display = 'block';
        document.getElementById('secGroupTaxNo').style.display = 'block';
    } else if (type === 'tc_khac') {
        document.getElementById('secGroupNameOther').style.display = 'block';
    }
}

function renderSecuringList() {
    const listContainer = document.getElementById('securingList');
    listContainer.innerHTML = '';

    const parties = baselineData.securingParties;

    // Show / Hide sub-form cancel button logic
    const btnCancel = document.getElementById('btnCancelSecuring');
    const btnClose = document.getElementById('btnCloseSecuring');
    const formSecuring = document.getElementById('formSecuringParty');

    const activeCount = parties.filter(p => p.status !== 'Rút bớt').length;

    if (activeCount === 0) {
        // If empty grid, auto-show form and hide Cancel & Close buttons to force user entry
        if (formSecuring) formSecuring.style.display = 'block';
        if (btnCancel) btnCancel.style.display = 'none';
        if (btnClose) btnClose.style.display = 'none';
    } else {
        if (btnCancel) btnCancel.style.display = 'inline-flex';
        if (btnClose) btnClose.style.display = 'inline-flex';
    }

    const isEditable = document.getElementById('cardSecuring').classList.contains('editable');

    parties.forEach((party, index) => {
        const tr = document.createElement('tr');

        let rowClass = 'row-unchanged';
        let statusTag = '<span class="entity-badge badge-unchanged">[Đang bảo đảm]</span>';

        if (party.status === 'Bổ sung mới') {
            rowClass = 'row-added';
            statusTag = '<span class="entity-badge badge-added">[Bổ sung mới]</span>';
        } else if (party.status === 'Sửa thông tin') {
            rowClass = 'row-modified';
            statusTag = '<span class="entity-badge badge-modified">[Sửa thông tin]</span>';
        } else if (party.status === 'Rút bớt') {
            rowClass = 'row-removed';
            statusTag = '<span class="entity-badge badge-removed">[Rút bớt]</span>';
        }

        tr.className = rowClass;

        // Find matching original subject to calculate cell deltas
        let orig = null;
        if (party.status !== 'Bổ sung mới') {
            orig = originalData.securingParties.find(p => p.paperNo && p.paperNo === party.paperNo) || originalData.securingParties[index];
        }

        const origTypeLabel = orig ? (orig.typeLabel || orig.paperType || '') : '';
        const origPaperNo = orig ? (orig.paperNo || '') : '';
        const origBirthDate = orig ? (orig.birthDate || '') : '';
        const origName = orig ? (orig.name || '') : '';
        const origAddress = orig ? getPartyFullAddress(orig) : '';
        const partyAddress = getPartyFullAddress(party);

        // Cell delta checks
        const typeTdAttr = orig ? getCellHtml(party.typeLabel || party.paperType || '', origTypeLabel) : '';
        const paperTdAttr = orig ? getCellHtml(party.paperNo || '', origPaperNo) : '';
        const birthDateTdAttr = orig ? getCellHtml(party.birthDate || '', origBirthDate) : '';
        const nameTdAttr = orig ? getCellHtml(party.name || '', origName) : '';
        const addressTdAttr = orig ? getCellHtml(partyAddress, origAddress) : '';

        const typeHistory = orig ? getHistoryIcon(party.typeLabel || party.paperType || '', origTypeLabel) : '';
        const paperHistory = orig ? getHistoryIcon(party.paperNo || '', origPaperNo) : '';
        const birthDateHistory = orig ? getHistoryIcon(party.birthDate || '', origBirthDate) : '';
        const nameHistory = orig ? getHistoryIcon(party.name || '', origName) : '';
        const addressHistory = orig ? getHistoryIcon(partyAddress, origAddress) : '';

        // Format actions column based on status
        let actionsHtml = '';
        if (isEditable) {
            if (party.status === 'Rút bớt') {
                actionsHtml = `<div class="grid-row-actions"><button class="grid-action-btn undo" title="Hoàn tác rút bớt" onclick="undoRemoveSecuring(${index})"><i class="fa-solid fa-rotate-left"></i><span>Hoàn tác</span></button></div>`;
            } else {
                actionsHtml = `
                    <div class="grid-row-actions">
                        <button class="grid-action-btn edit" title="Sửa thông tin" onclick="editSecuring(${index})"><i class="fa-solid fa-pen"></i><span>Sửa</span></button>
                        <button class="grid-action-btn delete" title="Xóa dòng" onclick="removeSecuring(${index})"><i class="fa-solid fa-trash-can"></i><span>Xóa</span></button>
                    </div>
                `;
            }
        } else {
            actionsHtml = `<span class="grid-action-locked"><i class="fa-solid fa-lock"></i> Khóa</span>`;
        }

        tr.innerHTML = `
            <td ${typeTdAttr}>${party.typeLabel || party.paperType || ''} ${typeHistory}</td>
            <td ${paperTdAttr}>${party.paperNo || ''} ${paperHistory}</td>
            <td ${birthDateTdAttr}>${party.type === 'cd_vn' ? (party.birthDate || '-') : '-'} ${party.type === 'cd_vn' ? birthDateHistory : ''}</td>
            <td ${nameTdAttr}>${party.name || ''} ${nameHistory}</td>
            <td ${addressTdAttr}>${partyAddress} ${addressHistory}</td>
            <td>${statusTag}</td>
            <td style="text-align: center;">${actionsHtml}</td>
        `;

        listContainer.appendChild(tr);
    });
}

function showAddSecuringForm() {
    editSecuringIndex = -1;
    document.getElementById('securingFormTitle').textContent = "Thêm Bên bảo đảm mới";

    document.getElementById('secSubjectType').value = "cd_vn";
    handleSecuringSubjectTypeChange();

    document.getElementById('secFullName').value = "";
    document.getElementById('secBirthDate').value = "";
    document.getElementById('secOrgName').value = "";
    document.getElementById('secNameOther').value = "";
    document.getElementById('secPaperNoCCCD').value = "";
    document.getElementById('secTaxNo').value = "";
    document.getElementById('secPassportNo').value = "";
    document.getElementById('secPassportCountry').value = "";
    document.getElementById('secResidencyCard').value = "";

    document.getElementById('secCountry').value = "Việt Nam";
    document.getElementById('secCountry').dispatchEvent(new Event('change'));

    const provSelect = document.getElementById('secProvince');
    if (provSelect) provSelect.value = "";
    resetWardValue('secWard');

    document.getElementById('secAddress').value = "";

    document.getElementById('btnSaveSecuringNew').style.display = 'inline-flex';
    document.getElementById('btnUpdateSecuring').style.display = 'none';

    document.getElementById('formSecuringParty').style.display = 'block';

    const parties = baselineData.securingParties;
    const btnCancel = document.getElementById('btnCancelSecuring');
    const btnClose = document.getElementById('btnCloseSecuring');
    if (parties.filter(p => p.status !== 'Rút bớt').length === 0) {
        if (btnCancel) btnCancel.style.display = 'none';
        if (btnClose) btnClose.style.display = 'none';
    } else {
        if (btnCancel) btnCancel.style.display = 'inline-flex';
        if (btnClose) btnClose.style.display = 'inline-flex';
    }
}

function editSecuring(index) {
    editSecuringIndex = index;
    const party = baselineData.securingParties[index];

    document.getElementById('securingFormTitle').textContent = `Sửa thông tin: ${party.name}`;
    document.getElementById('secSubjectType').value = party.type || 'cd_vn';
    handleSecuringSubjectTypeChange();

    document.getElementById('secFullName').value = "";
    document.getElementById('secBirthDate').value = "";
    document.getElementById('secOrgName').value = "";
    document.getElementById('secNameOther').value = "";
    document.getElementById('secPaperNoCCCD').value = "";
    document.getElementById('secTaxNo').value = "";
    document.getElementById('secPassportNo').value = "";
    document.getElementById('secPassportCountry').value = party.passportCountry || "";
    document.getElementById('secResidencyCard').value = "";
    document.getElementById('secCountry').value = party.country || "Việt Nam";

    const type = party.type || 'cd_vn';
    if (type === 'cd_vn') {
        document.getElementById('secFullName').value = party.name || "";
        document.getElementById('secBirthDate').value = party.birthDate || "";
        document.getElementById('secPaperNoCCCD').value = party.paperNo || "";
    } else if (type === 'nn_ngoai') {
        document.getElementById('secFullName').value = party.name || "";
        document.getElementById('secPassportNo').value = party.paperNo || "";
        document.getElementById('secPassportCountry').value = party.passportCountry || "";
    } else if (type === 'cd_kq') {
        document.getElementById('secFullName').value = party.name || "";
        document.getElementById('secResidencyCard').value = party.paperNo || "";
    } else if (type === 'tc_dn') {
        document.getElementById('secOrgName').value = party.name || "";
        document.getElementById('secTaxNo').value = party.paperNo || "";
    } else if (type === 'nd_nn') {
        document.getElementById('secNameOther').value = party.name || "";
        document.getElementById('secTaxNo').value = party.paperNo || "";
    } else if (type === 'tc_khac') {
        document.getElementById('secNameOther').value = party.name || "";
    }

    document.getElementById('secCountry').dispatchEvent(new Event('change'));

    const provSelect = document.getElementById('secProvince');
    if (provSelect) {
        provSelect.value = party.province || "";
    }
    setWardValue('secWard', party.ward);

    // Chỉ nạp phần Địa chỉ chi tiết (Phường/Xã, Tỉnh/Thành phố, Quốc gia đã có ô riêng)
    document.getElementById('secAddress').value = getPartyDetailAddress(party);

    document.getElementById('btnSaveSecuringNew').style.display = 'none';
    document.getElementById('btnUpdateSecuring').style.display = 'inline-flex';

    document.getElementById('formSecuringParty').style.display = 'block';

    const btnCancel = document.getElementById('btnCancelSecuring');
    const btnClose = document.getElementById('btnCloseSecuring');
    if (btnCancel) btnCancel.style.display = 'inline-flex';
    if (btnClose) btnClose.style.display = 'inline-flex';
}

function saveSecuringParty(isUpdate) {
    const inputs = document.querySelectorAll('#formSecuringParty .form-control, #formSecuringParty .form-select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
        const err = input.parentElement.querySelector('.error-text');
        if (err) err.remove();
    });

    const type = document.getElementById('secSubjectType').value;
    let name = '';
    let paperNo = '';
    let paperType = '';
    let passportCountry = '';
    let birthDate = '';

    let nameInput = null;
    let paperInput = null;

    if (type === 'cd_vn') {
        nameInput = document.getElementById('secFullName');
        paperInput = document.getElementById('secPaperNoCCCD');
        paperType = 'CCCD';
        const birthDateInput = document.getElementById('secBirthDate');
        birthDate = birthDateInput ? birthDateInput.value.trim() : '';
        const birthDateMatch = birthDate.match(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/);
        if (!birthDate) {
            highlightError(birthDateInput, "Đây là trường bắt buộc");
            return;
        }
        if (!birthDateMatch) {
            highlightError(birthDateInput, "Ngày tháng năm sinh không hợp lệ");
            return;
        }
        const [d, m, y] = birthDate.split('/').map(Number);
        const parsedDate = new Date(y, m - 1, d);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (parsedDate.getFullYear() !== y || parsedDate.getMonth() !== m - 1 || parsedDate.getDate() !== d || parsedDate > today) {
            highlightError(birthDateInput, "Ngày tháng năm sinh không hợp lệ");
            return;
        }
    } else if (type === 'nn_ngoai') {
        nameInput = document.getElementById('secFullName');
        paperInput = document.getElementById('secPassportNo');
        paperType = 'Hộ chiếu';
        passportCountry = document.getElementById('secPassportCountry').value;
    } else if (type === 'cd_kq') {
        nameInput = document.getElementById('secFullName');
        paperInput = document.getElementById('secResidencyCard');
        paperType = 'Thẻ cư trú';
    } else if (type === 'tc_dn') {
        nameInput = document.getElementById('secOrgName');
        paperInput = document.getElementById('secTaxNo');
        paperType = 'Mã số thuế';
    } else if (type === 'nd_nn') {
        nameInput = document.getElementById('secNameOther');
        paperInput = document.getElementById('secTaxNo');
        paperType = 'Mã số thuế';
    } else if (type === 'tc_khac') {
        nameInput = document.getElementById('secNameOther');
        paperType = '';
    }

    if (nameInput && !nameInput.value.trim()) {
        highlightError(nameInput, "Đây là trường bắt buộc");
        return;
    }
    name = nameInput ? nameInput.value.trim() : '';

    if (name.length > 255) {
        highlightError(nameInput, "Họ và tên vượt quá độ dài cho phép");
        return;
    }

    if (paperInput) {
        const rawPaper = paperInput.value.trim();
        if (!rawPaper) {
            highlightError(paperInput, "Đây là trường bắt buộc");
            return;
        }

        if (type === 'cd_vn') {
            const digitsRegex = /^\d{12}$/;
            if (!digitsRegex.test(rawPaper)) {
                highlightError(paperInput, "Số CMND/Căn cước công dân/Chứng minh quân đội không hợp lệ");
                return;
            }
        } else if (type === 'tc_dn' || type === 'nd_nn') {
            if (rawPaper.length > 50) {
                highlightError(paperInput, "Mã số thuế vượt quá độ dài cho phép");
                return;
            }
        } else if (type === 'nn_ngoai') {
            if (rawPaper.length > 50) {
                highlightError(paperInput, "Số Hộ chiếu vượt quá độ dài cho phép");
                return;
            }
        } else if (type === 'cd_kq') {
            if (rawPaper.length > 255) {
                highlightError(paperInput, "Thẻ cư trú vượt quá độ dài cho phép");
                return;
            }
        }
        paperNo = rawPaper;
    }

    const country = document.getElementById('secCountry').value;
    const provinceSelect = document.getElementById('secProvince');
    const province = provinceSelect ? provinceSelect.value.trim() : '';
    const ward = getWardValue('secWard');
    const addressInput = document.getElementById('secAddress');
    const detailAddress = addressInput.value.trim();

    if (!country) {
        highlightError(document.getElementById('secCountry'), "Đây là trường bắt buộc");
        return;
    }

    if (country === 'Việt Nam' && !province) {
        if (provinceSelect) {
            highlightError(provinceSelect, "Đây là trường bắt buộc");
            return;
        }
    }

    // Phường/Xã bắt buộc khi đang hiển thị (Quốc gia = Việt Nam)
    const secWardCtl = getWardControl('secWard');
    if (secWardCtl && secWardCtl.isVisible() && !ward) {
        showError('secWard', "Đây là trường bắt buộc");
        return;
    }

    if (!detailAddress) {
        highlightError(addressInput, "Đây là trường bắt buộc");
        return;
    }

    if (detailAddress.length > 500) {
        highlightError(addressInput, "Địa chỉ chi tiết vượt quá độ dài cho phép");
        return;
    }

    if (paperNo) {
        const duplicate = baselineData.securingParties.find((p, idx) =>
            p.paperNo === paperNo &&
            idx !== editSecuringIndex &&
            p.status !== 'Rút bớt'
        );
        if (duplicate) {
            highlightError(paperInput, "Chủ thể này đã tồn tại trong danh sách. Vui lòng kiểm tra lại.");
            return;
        }
    }

    const fullAddress = composeAddress(detailAddress, ward, province, country);

    let typeLabel = 'Công dân Việt Nam';
    if (type === 'nn_ngoai') typeLabel = 'Người nước ngoài';
    else if (type === 'cd_kq') typeLabel = 'Người không quốc tịch cư trú tại Việt Nam';
    else if (type === 'tc_dn') typeLabel = 'Tổ chức có đăng ký kinh doanh trong nước';
    else if (type === 'nd_nn') typeLabel = 'Tổ chức nước ngoài';
    else if (type === 'tc_khac') typeLabel = 'Tổ chức khác';

    if (editSecuringIndex === -1) {
        baselineData.securingParties.push({
            type: type,
            typeLabel: typeLabel,
            name: name,
            birthDate: birthDate,
            paperType: paperType,
            paperNo: paperNo,
            passportCountry: passportCountry,
            country: country,
            province: province,
            ward: ward,
            address: detailAddress, // lưu Địa chỉ chi tiết; địa chỉ đầy đủ ghép khi hiển thị
            status: "Bổ sung mới"
        });
    } else {
        const item = baselineData.securingParties[editSecuringIndex];
        const originalSubject = originalData.securingParties.find(p => p.paperNo === item.paperNo) || originalData.securingParties[editSecuringIndex] || {};

        // Thay đổi Phường/Xã được tính là "Sửa thông tin" như thay đổi Tỉnh/Thành phố/Địa chỉ
        const isModified = (
            name !== originalSubject.name ||
            paperNo !== originalSubject.paperNo ||
            birthDate !== (originalSubject.birthDate || '') ||
            type !== originalSubject.type ||
            fullAddress !== getPartyFullAddress(originalSubject) ||
            ward !== (originalSubject.ward || '')
        );

        item.type = type;
        item.typeLabel = typeLabel;
        item.name = name;
        item.birthDate = birthDate;
        item.paperType = paperType;
        item.paperNo = paperNo;
        item.passportCountry = passportCountry;
        item.country = country;
        item.province = province;
        item.ward = ward;
        item.address = detailAddress; // lưu Địa chỉ chi tiết; địa chỉ đầy đủ ghép khi hiển thị

        if (item.status !== 'Bổ sung mới') {
            item.status = isModified ? 'Sửa thông tin' : 'Không thay đổi';
        }
    }

    hideSubForm('formSecuringParty');
    renderSecuringList();
}

function removeSecuring(index) {
    const item = baselineData.securingParties[index];
    if (item.status === 'Bổ sung mới') {
        baselineData.securingParties.splice(index, 1);
    } else {
        item.status = 'Rút bớt';
    }
    renderSecuringList();
}

function undoRemoveSecuring(index) {
    const item = baselineData.securingParties[index];
    item.status = 'Không thay đổi';
    renderSecuringList();
}

function renderSecuredList() {
    const listContainer = document.getElementById('securedList');
    listContainer.innerHTML = '';

    const parties = baselineData.securedParties;
    const isEditable = document.getElementById('cardSecured').classList.contains('editable');

    const btnCancel = document.getElementById('btnCancelSecured');
    const btnClose = document.getElementById('btnCloseSecured');
    const formSecured = document.getElementById('formSecuredParty');

    const activeCount = parties.filter(p => p.status !== 'Rút bớt').length;

    if (activeCount === 0) {
        if (formSecured) formSecured.style.display = 'block';
        if (btnCancel) btnCancel.style.display = 'none';
        if (btnClose) btnClose.style.display = 'none';
    } else {
        if (btnCancel) btnCancel.style.display = 'inline-flex';
        if (btnClose) btnClose.style.display = 'inline-flex';
    }

    parties.forEach((party, index) => {
        const tr = document.createElement('tr');
        let rowClass = 'row-unchanged';
        let statusTag = '<span class="entity-badge badge-unchanged">[Đang bảo đảm]</span>';

        if (party.status === 'Bổ sung mới') {
            rowClass = 'row-added';
            statusTag = '<span class="entity-badge badge-added">[Bổ sung mới]</span>';
        } else if (party.status === 'Sửa thông tin') {
            rowClass = 'row-modified';
            statusTag = '<span class="entity-badge badge-modified">[Sửa thông tin]</span>';
        } else if (party.status === 'Rút bớt') {
            rowClass = 'row-removed';
            statusTag = '<span class="entity-badge badge-removed">[Rút bớt]</span>';
        }

        tr.className = rowClass;

        let orig = null;
        if (party.status !== 'Bổ sung mới') {
            orig = originalData.securedParties.find(p => p.name && p.name.toLowerCase() === party.name.toLowerCase()) || originalData.securedParties[index];
        }

        // Địa chỉ hiển thị 1 cột: "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia"
        const origName = orig ? (orig.name || '') : '';
        const origAddress = orig ? getPartyFullAddress(orig) : '';
        const partyAddress = getPartyFullAddress(party);

        const nameTdAttr = orig ? getCellHtml(party.name || '', origName) : '';
        const addressTdAttr = orig ? getCellHtml(partyAddress, origAddress) : '';

        const nameHistory = orig ? getHistoryIcon(party.name || '', origName) : '';
        const addressHistory = orig ? getHistoryIcon(partyAddress, origAddress) : '';

        let actionsHtml = '';
        if (isEditable) {
            if (party.status === 'Rút bớt') {
                actionsHtml = `<div class="grid-row-actions"><button class="grid-action-btn undo" title="Hoàn tác rút bớt" onclick="undoRemoveSecured(${index})"><i class="fa-solid fa-rotate-left"></i><span>Hoàn tác</span></button></div>`;
            } else {
                actionsHtml = `
                    <div class="grid-row-actions">
                        <button class="grid-action-btn edit" title="Sửa thông tin" onclick="editSecured(${index})"><i class="fa-solid fa-pen"></i><span>Sửa</span></button>
                        <button class="grid-action-btn delete" title="Xóa dòng" onclick="removeSecured(${index})"><i class="fa-solid fa-trash-can"></i><span>Xóa</span></button>
                    </div>
                `;
            }
        } else {
            actionsHtml = `<span class="grid-action-locked"><i class="fa-solid fa-lock"></i> Khóa</span>`;
        }

        tr.innerHTML = `
            <td ${nameTdAttr}>${party.name || ''} ${nameHistory}</td>
            <td ${addressTdAttr}>${partyAddress} ${addressHistory}</td>
            <td>${statusTag}</td>
            <td style="text-align: center;">${actionsHtml}</td>
        `;

        listContainer.appendChild(tr);
    });
}

function showAddSecuredForm() {
    editSecuredIndex = -1;
    document.getElementById('securedFormTitle').textContent = "Thêm Bên nhận bảo đảm mới";
    document.getElementById('sedName').value = "";
    document.getElementById('sedCountry').value = "Việt Nam";
    document.getElementById('sedCountry').dispatchEvent(new Event('change'));

    const provSelect = document.getElementById('sedProvince');
    if (provSelect) provSelect.value = "";
    resetWardValue('sedWard');

    document.getElementById('sedAddress').value = "";

    document.getElementById('btnSaveSecuredNew').style.display = 'inline-flex';
    document.getElementById('btnUpdateSecured').style.display = 'none';

    document.getElementById('formSecuredParty').style.display = 'block';

    const parties = baselineData.securedParties;
    const btnCancel = document.getElementById('btnCancelSecured');
    const btnClose = document.getElementById('btnCloseSecured');
    if (parties.filter(p => p.status !== 'Rút bớt').length === 0) {
        if (btnCancel) btnCancel.style.display = 'none';
        if (btnClose) btnClose.style.display = 'none';
    } else {
        if (btnCancel) btnCancel.style.display = 'inline-flex';
        if (btnClose) btnClose.style.display = 'inline-flex';
    }
}

function fillSelfAsSecured() {
    editSecuredIndex = -1;
    document.getElementById('securedFormTitle').textContent = "Thêm Bên nhận bảo đảm";

    document.getElementById('sedName').value = "DOANH NGHIỆP TƯ NHÂN NGUYỄN VĂN KHÁCH";
    document.getElementById('sedCountry').value = "Việt Nam";
    document.getElementById('sedCountry').dispatchEvent(new Event('change'));

    setTimeout(() => {
        const provSelect = document.getElementById('sedProvince');
        if (provSelect) provSelect.value = "Thành phố Hà Nội";
        setWardValue('sedWard', "Phường Yên Hòa");
        document.getElementById('sedAddress').value = "Số 99 Trần Duy Hưng";
    }, 10);

    document.getElementById('formSecuredParty').style.display = 'block';
    document.getElementById('btnSelfSecured').style.display = 'none';

    document.getElementById('btnSaveSecuredNew').style.display = 'inline-flex';
    document.getElementById('btnUpdateSecured').style.display = 'none';

    const btnCancel = document.getElementById('btnCancelSecured');
    const btnClose = document.getElementById('btnCloseSecured');
    if (btnCancel) btnCancel.style.display = 'inline-flex';
    if (btnClose) btnClose.style.display = 'inline-flex';
}

function editSecured(index) {
    editSecuredIndex = index;
    const party = baselineData.securedParties[index];

    document.getElementById('securedFormTitle').textContent = `Sửa thông tin: ${party.name}`;
    document.getElementById('sedName').value = party.name;
    document.getElementById('sedCountry').value = party.country || 'Việt Nam';

    document.getElementById('sedCountry').dispatchEvent(new Event('change'));

    const provSelect = document.getElementById('sedProvince');
    if (provSelect) {
        provSelect.value = party.province || "";
    }
    setWardValue('sedWard', party.ward);

    // Chỉ nạp phần Địa chỉ chi tiết (Phường/Xã, Tỉnh/Thành phố, Quốc gia đã có ô riêng)
    document.getElementById('sedAddress').value = getPartyDetailAddress(party);

    document.getElementById('btnSaveSecuredNew').style.display = 'none';
    document.getElementById('btnUpdateSecured').style.display = 'inline-flex';

    document.getElementById('formSecuredParty').style.display = 'block';

    const btnCancel = document.getElementById('btnCancelSecured');
    const btnClose = document.getElementById('btnCloseSecured');
    if (btnCancel) btnCancel.style.display = 'inline-flex';
    if (btnClose) btnClose.style.display = 'inline-flex';
}

function saveSecuredParty(isUpdate) {
    const inputs = document.querySelectorAll('#formSecuredParty .form-control, #formSecuredParty .form-select');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
        const err = input.parentElement.querySelector('.error-text');
        if (err) err.remove();
    });

    const nameInput = document.getElementById('sedName');
    const name = nameInput.value.trim();
    if (!name) {
        highlightError(nameInput, "Đây là trường bắt buộc");
        return;
    }

    if (name.length > 255) {
        highlightError(nameInput, "Tên bên nhận bảo đảm vượt quá độ dài cho phép");
        return;
    }

    const country = document.getElementById('sedCountry').value;
    const provinceSelect = document.getElementById('sedProvince');
    const province = provinceSelect ? provinceSelect.value.trim() : '';
    const ward = getWardValue('sedWard');
    const addressInput = document.getElementById('sedAddress');
    const detailAddress = addressInput.value.trim();

    if (!country) {
        highlightError(document.getElementById('sedCountry'), "Đây là trường bắt buộc");
        return;
    }

    if (country === 'Việt Nam' && !province) {
        if (provinceSelect) {
            highlightError(provinceSelect, "Đây là trường bắt buộc");
            return;
        }
    }

    // Phường/Xã bắt buộc khi đang hiển thị (Quốc gia = Việt Nam)
    const sedWardCtl = getWardControl('sedWard');
    if (sedWardCtl && sedWardCtl.isVisible() && !ward) {
        showError('sedWard', "Đây là trường bắt buộc");
        return;
    }

    if (!detailAddress) {
        highlightError(addressInput, "Đây là trường bắt buộc");
        return;
    }

    if (detailAddress.length > 500) {
        highlightError(addressInput, "Địa chỉ chi tiết vượt quá độ dài cho phép");
        return;
    }

    const fullAddress = composeAddress(detailAddress, ward, province, country);

    const duplicate = baselineData.securedParties.find((p, idx) =>
        p.name.toLowerCase() === name.toLowerCase() &&
        idx !== editSecuredIndex &&
        p.status !== 'Rút bớt'
    );
    if (duplicate) {
        highlightError(nameInput, "Chủ thể này đã tồn tại trong danh sách. Vui lòng kiểm tra lại.");
        return;
    }

    if (editSecuredIndex === -1) {
        baselineData.securedParties.push({
            name: name,
            country: country,
            province: province,
            ward: ward,
            address: detailAddress, // lưu Địa chỉ chi tiết; địa chỉ đầy đủ ghép khi hiển thị
            status: "Bổ sung mới"
        });
    } else {
        const item = baselineData.securedParties[editSecuredIndex];
        const originalSubject = originalData.securedParties[editSecuredIndex] || originalData.securedParties.find(p => p.name.toLowerCase() === item.name.toLowerCase()) || {};

        // Thay đổi Phường/Xã được tính là "Sửa thông tin" như thay đổi Tỉnh/Thành phố/Địa chỉ
        const isModified = (
            name !== originalSubject.name ||
            fullAddress !== getPartyFullAddress(originalSubject) ||
            ward !== (originalSubject.ward || '')
        );

        item.name = name;
        item.country = country;
        item.province = province;
        item.ward = ward;
        item.address = detailAddress; // lưu Địa chỉ chi tiết; địa chỉ đầy đủ ghép khi hiển thị

        if (item.status !== 'Bổ sung mới') {
            item.status = isModified ? 'Sửa thông tin' : 'Không thay đổi';
        }
    }

    hideSubForm('formSecuredParty');
    renderSecuredList();
}

function removeSecured(index) {
    const item = baselineData.securedParties[index];
    if (item.status === 'Bổ sung mới') {
        baselineData.securedParties.splice(index, 1);
    } else {
        item.status = 'Rút bớt';
    }
    renderSecuredList();
}

function undoRemoveSecured(index) {
    const item = baselineData.securedParties[index];
    item.status = 'Không thay đổi';
    renderSecuredList();
}


// ----------------------------------------------------
// TÀI SẢN BẢO ĐẢM (ASSETS) LIST CRUD
// ----------------------------------------------------
// ----------------------------------------------------
// TÀI SẢN BẢO ĐẢM (ASSETS) LIST CRUD WITH FIVE CONDITIONAL SUBFORMS & INLINE GRIDS
// ----------------------------------------------------
let soKhungList = [];
let tauCaList = [];
let soKhungQuickFilterActive = false;
let tauCaQuickFilterActive = false;

const ASSET_TYPE_LABELS = {
    soKhung: 'Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)',
    tauCa: 'Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt',
    dongSanKhac: 'Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)'
};

const assetDescriptionFields = [
    { chk: 'chkCayHangNam', wrapper: 'descCayHangNamWrapper', input: 'descCayHangNam', key: 'cayHangNam' },
    { chk: 'chkDongSanKhac', wrapper: 'descDongSanKhacWrapper', input: 'descDongSanKhac', key: 'dongSanKhac' }
];

function placeAssetBlocksByCheckbox() {
    [
        ['chkSoKhung', 'gridSoKhung'],
        ['chkTauCa', 'gridTauCa'],
        ['chkQuyenTaiSan', 'gridQuyenTaiSan'],
        ['chkHangHoa', 'gridHangHoa'],
        ['chkChungKhoan', 'gridChungKhoan']
    ].forEach(([chkId, blockId]) => {
        const checkbox = document.getElementById(chkId);
        const block = document.getElementById(blockId);
        const checkItem = checkbox?.closest('.check-item');
        if (checkItem && block) {
            checkItem.insertAdjacentElement('afterend', block);
        }
    });
}

function getAssetDescriptionsFromForm() {
    return assetDescriptionFields.reduce((result, field) => {
        const checkbox = document.getElementById(field.chk);
        const input = document.getElementById(field.input);
        result[field.key] = checkbox?.checked ? (input?.value.trim() || '') : '';
        return result;
    }, {});
}

function toggleAssetDescription(field) {
    const checkbox = document.getElementById(field.chk);
    const wrapper = document.getElementById(field.wrapper);
    const input = document.getElementById(field.input);
    if (!checkbox || !wrapper || !input) return;

    if (checkbox.checked) {
        wrapper.classList.remove('hidden');
    } else {
        wrapper.classList.add('hidden');
        input.value = '';
        input.classList.remove('is-invalid');
    }
}

// Khóa tài sản theo trạng thái tài sản hiện hành:
//  - "Đang xử lý tài sản" (thuộc Thông báo xử lý còn hiệu lực): không được Rút bớt, không được Sửa thông tin
//  - "Đã hủy" (hủy đăng ký một phần): chỉ hiển thị đối chiếu, không tính là tài sản còn hiệu lực
const ASSET_LOCK_HINT = 'Tài sản đang thuộc thông báo xử lý; thực hiện Thay đổi/Xóa thông báo trước.';

function ensureAssetLockStyles() {
    if (document.getElementById('assetLockStyles')) return;
    const style = document.createElement('style');
    style.id = 'assetLockStyles';
    style.textContent = `
        tr.row-locked td { background-color: #FFF7ED; }
        tr.row-cancelled td { background-color: #F3F4F6; color: #9CA3AF; }
        tr.row-cancelled input, tr.row-cancelled select { text-decoration: line-through; color: #9CA3AF; }
        .asset-lock-tag { display: inline-flex; align-items: center; gap: 4px; margin-top: 4px; padding: 1px 6px; border-radius: 10px; font-size: 11px; font-weight: 600; white-space: nowrap; }
        .asset-lock-tag.processing { background: #FFEDD5; color: #C2410C; border: 1px solid #FDBA74; }
        .asset-lock-tag.cancelled { background: #E5E7EB; color: #4B5563; border: 1px solid #D1D5DB; }
        .asset-lock-btn { padding: 2px 6px; background: transparent; border: 1px dashed #FDBA74; color: #C2410C; border-radius: 4px; cursor: not-allowed; }
    `;
    document.head.appendChild(style);
}

function getAssetLockTag(a) {
    if (a.lockState === 'Đang xử lý tài sản') {
        return `<br><span class="asset-lock-tag processing" title="${ASSET_LOCK_HINT}"><i class="fa-solid fa-lock"></i> Đang xử lý tài sản</span>`;
    }
    if (a.lockState === 'Đã hủy') {
        return `<br><span class="asset-lock-tag cancelled" title="Tài sản đã bị hủy đăng ký, chỉ hiển thị để đối chiếu."><i class="fa-solid fa-ban"></i> Đã hủy</span>`;
    }
    return '';
}

function getAssetLockMessage(a) {
    return a.lockState === 'Đã hủy' ? 'Tài sản đã bị hủy đăng ký, không được Rút bớt hoặc Sửa thông tin.' : ASSET_LOCK_HINT;
}

function getAssetLockButton(a) {
    const title = getAssetLockMessage(a);
    return `<button type="button" class="asset-lock-btn" title="${title}" onclick="alert(this.title)"><i class="fa-solid fa-lock"></i></button>`;
}

function hasLockedAsset(list) {
    return list.some(a => a.lockState);
}

function loadAssetsData() {
    ensureAssetLockStyles();
    placeAssetBlocksByCheckbox();
    soKhungList = [];
    tauCaList = [];

    if (baselineData && baselineData.assets) {
        baselineData.assets.forEach(a => {
            if (['tauca', 'duongthuy', 'duongsat', 'chuyendung'].includes(a.type)) {
                tauCaList.push({ ...a });
            } else {
                soKhungList.push({ ...a });
            }
        });
    }

    const chkSoKhung = document.getElementById('chkSoKhung');
    const chkTauCa = document.getElementById('chkTauCa');
    const chkQuyenTaiSan = document.getElementById('chkQuyenTaiSan');
    const chkCayHangNam = document.getElementById('chkCayHangNam');
    const chkHangHoa = document.getElementById('chkHangHoa');
    const chkChungKhoan = document.getElementById('chkChungKhoan');
    const chkDongSanKhac = document.getElementById('chkDongSanKhac');

    chkSoKhung.checked = soKhungList.length > 0;
    chkTauCa.checked = tauCaList.length > 0;

    chkQuyenTaiSan.checked = !!(baselineData.quyenTaiSan && baselineData.quyenTaiSan.tenQuyen);
    chkCayHangNam.checked = !!baselineData.cayHangNam;
    chkHangHoa.checked = !!(baselineData.hangHoa && (baselineData.hangHoa.tenHangHoa || baselineData.hangHoa.viTriKho || baselineData.hangHoa.diaChiKho));
    chkChungKhoan.checked = !!(baselineData.chungKhoan && baselineData.chungKhoan.ck_nam);
    chkDongSanKhac.checked = !!baselineData.dongSanKhac;

    if (baselineData.assetDescriptions) {
        assetDescriptionFields.forEach(field => {
            const input = document.getElementById(field.input);
            if (input) input.value = baselineData.assetDescriptions[field.key] || '';
        });
    }

    if (chkQuyenTaiSan.checked) {
        datQuyenTaiSan(baselineData.quyenTaiSan);
    }
    if (chkHangHoa.checked) {
        const hh = baselineData.hangHoa;
        const coLC = hh.luanChuyen !== undefined ? hh.luanChuyen : hh.loai !== 'khohang';
        const coKho = hh.khoHang !== undefined ? hh.khoHang : hh.loai === 'khohang';
        document.getElementById('chkHHLuanChuyen').checked = !!coLC;
        document.getElementById('chkHHKhoHang').checked = !!coKho;
        document.getElementById('hh_giaTriTenLoai').value = hh.tenHangHoa || '';
        document.getElementById('hh_viTriKho').value = hh.viTriKho || [hh.diaChiKho, hh.soHieuKho].filter(Boolean).join(' - ');
        toggleHangHoaFields();
    }
    if (chkChungKhoan.checked) {
        const ck = baselineData.chungKhoan;
        document.getElementById('ck_moTa').value = ck.moTa || '';
        document.getElementById('ck_gio').value = ck.ck_gio || '';
        document.getElementById('ck_phut').value = ck.ck_phut || '';
        document.getElementById('ck_ngay').value = ck.ck_ngay || '';
        document.getElementById('ck_thang').value = ck.ck_thang || '';
        document.getElementById('ck_nam').value = ck.ck_nam || '';
    }

    // Không cho bỏ tích Loại tài sản đang có tài sản bị khóa (bỏ tích tương đương Rút bớt)
    [[chkSoKhung, () => soKhungList], [chkTauCa, () => tauCaList]].forEach(([chk, getList]) => {
        chk.addEventListener('change', function () {
            const locked = getList().find(a => a.lockState);
            if (!this.checked && locked) {
                this.checked = true;
                alert(locked.lockState === 'Đã hủy' ? 'Loại tài sản có tài sản đã bị hủy đăng ký, không được bỏ chọn.' : ASSET_LOCK_HINT);
            }
        });
    });

    // Set checkboxes change listeners to toggle subforms
    const checkboxes = [chkSoKhung, chkTauCa, chkQuyenTaiSan, chkCayHangNam, chkHangHoa, chkChungKhoan, chkDongSanKhac];
    checkboxes.forEach(chk => {
        chk.addEventListener('change', toggleAssetSections);
    });

    toggleAssetSections();
    renderSoKhungGrid();
    renderTauCaGrid();
}

function toggleAssetSections() {
    const chkSoKhung = document.getElementById('chkSoKhung').checked;
    const chkTauCa = document.getElementById('chkTauCa').checked;
    const chkQuyenTaiSan = document.getElementById('chkQuyenTaiSan').checked;
    const chkCayHangNam = document.getElementById('chkCayHangNam').checked;
    const chkHangHoa = document.getElementById('chkHangHoa').checked;
    const chkChungKhoan = document.getElementById('chkChungKhoan').checked;
    const chkDongSanKhac = document.getElementById('chkDongSanKhac').checked;

    document.getElementById('gridSoKhung').classList.toggle('hidden', !chkSoKhung);
    document.getElementById('gridTauCa').classList.toggle('hidden', !chkTauCa);
    document.getElementById('gridQuyenTaiSan').classList.toggle('hidden', !chkQuyenTaiSan);
    document.getElementById('gridHangHoa').classList.toggle('hidden', !chkHangHoa);
    document.getElementById('gridChungKhoan').classList.toggle('hidden', !chkChungKhoan);
    assetDescriptionFields.forEach(toggleAssetDescription);

    // Khi tích chọn Loại tài sản tàu cá, thì ở bảng phải mặc định hiển thị sẵn 1 dòng để nhập liệu
    if (chkTauCa && tauCaList.length === 0) {
        addInlineTauCaRow();
    }

}

function getOriginalAsset(assetId) {
    if (!originalData || !originalData.assets) return null;
    return originalData.assets.find(a => a.id === assetId);
}

function getCellHtml(currentVal, originalVal) {
    if (originalVal !== undefined && String(currentVal).trim() !== String(originalVal).trim()) {
        const tooltip = `Giá trị cũ: ${originalVal ? originalVal : '(Trống)'}`;
        return `class="cell-modified" title="${tooltip}" style="border: 1px solid var(--accent-color); background-color: #FEF3C7;"`;
    }
    return '';
}

function getHistoryIcon(currentVal, originalVal) {
    if (originalVal !== undefined && String(currentVal).trim() !== String(originalVal).trim()) {
        const tooltip = `Giá trị cũ: ${originalVal ? originalVal : '(Trống)'}`;
        return `<button class="history-icon-btn" data-tooltip="${tooltip}"><i class="fa-solid fa-clock-rotate-left"></i></button>`;
    }
    return '';
}

function normalizeQuickFilterValue(value) {
    return String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

function quickFilterContains(source, keyword) {
    const normalizedKeyword = normalizeQuickFilterValue(keyword);
    if (!normalizedKeyword) return true;
    return normalizeQuickFilterValue(source).includes(normalizedKeyword);
}

function getSoKhungQuickFilterValues() {
    return {
        type: document.getElementById('filterSKType')?.value || '',
        frameNo: document.getElementById('filterSKFrameNo')?.value || '',
        engineNo: document.getElementById('filterSKEngineNo')?.value || '',
        plateNo: document.getElementById('filterSKPlateNo')?.value || ''
    };
}

function getTauCaQuickFilterValues() {
    return {
        name: document.getElementById('filterTCName')?.value || '',
        ownerName: document.getElementById('filterTCOwner')?.value || '',
        regNo: document.getElementById('filterTCRegNo')?.value || ''
    };
}

function applySoKhungQuickFilter() {
    soKhungQuickFilterActive = true;
    const tbody = document.getElementById('tbodySoKhung');
    if (!tbody) return;

    const filters = getSoKhungQuickFilterValues();
    Array.from(tbody.children).forEach(row => {
        const index = Number(row.dataset.index);
        const item = soKhungList[index];
        if (!item) return;

        const matchesType = !filters.type || item.type === filters.type;
        const matchesFrameNo = quickFilterContains(item.frameNo, filters.frameNo);
        const matchesEngineNo = quickFilterContains(item.engineNo, filters.engineNo);
        const matchesPlateNo = quickFilterContains(item.plateNo, filters.plateNo);

        row.style.display = matchesType && matchesFrameNo && matchesEngineNo && matchesPlateNo ? '' : 'none';
    });

    const chkAll = document.getElementById('chkAllSK');
    if (chkAll) chkAll.checked = false;
}

function clearSoKhungQuickFilter() {
    soKhungQuickFilterActive = false;
    ['filterSKType', 'filterSKFrameNo', 'filterSKEngineNo', 'filterSKPlateNo'].forEach(id => {
        const input = document.getElementById(id);
        if (input) input.value = '';
    });
    document.querySelectorAll('#tbodySoKhung tr').forEach(row => row.style.display = '');
    const chkAll = document.getElementById('chkAllSK');
    if (chkAll) chkAll.checked = false;
}

function applyTauCaQuickFilter() {
    tauCaQuickFilterActive = true;
    const tbody = document.getElementById('tbodyTauCa');
    if (!tbody) return;

    const filters = getTauCaQuickFilterValues();
    Array.from(tbody.children).forEach(row => {
        const index = Number(row.dataset.index);
        const item = tauCaList[index];
        if (!item) return;

        const matchesName = quickFilterContains(item.name, filters.name);
        const matchesOwner = quickFilterContains(item.ownerName, filters.ownerName);
        const matchesRegNo = quickFilterContains(item.regNo, filters.regNo);

        row.style.display = matchesName && matchesOwner && matchesRegNo ? '' : 'none';
    });

    const chkAll = document.getElementById('chkAllTC');
    if (chkAll) chkAll.checked = false;
}

function clearTauCaQuickFilter() {
    tauCaQuickFilterActive = false;
    ['filterTCName', 'filterTCOwner', 'filterTCRegNo'].forEach(id => {
        const input = document.getElementById(id);
        if (input) input.value = '';
    });
    document.querySelectorAll('#tbodyTauCa tr').forEach(row => row.style.display = '');
    const chkAll = document.getElementById('chkAllTC');
    if (chkAll) chkAll.checked = false;
}

function renderSoKhungGrid() {
    const tbody = document.getElementById('tbodySoKhung');
    if (!tbody) return;
    tbody.innerHTML = '';

    const isEditable = document.getElementById('cardAssets').classList.contains('editable');

    soKhungList.forEach((a, index) => {
        const tr = document.createElement('tr');
        tr.dataset.index = index;

        let rowClass = 'row-unchanged';
        if (a.status === 'Bổ sung mới') {
            rowClass = 'row-added';
        } else if (a.status === 'Sửa thông tin') {
            rowClass = 'row-modified';
        } else if (a.status === 'Rút bớt') {
            rowClass = 'row-removed';
        }
        if (a.lockState === 'Đang xử lý tài sản') rowClass += ' row-locked';
        if (a.lockState === 'Đã hủy') rowClass += ' row-cancelled';
        tr.className = rowClass;

        let orig = null;
        if (a.status !== 'Bổ sung mới') {
            orig = getOriginalAsset(a.id);
        }

        const origType = orig ? (orig.type || '') : '';
        const origBrandColor = orig ? (orig.brandColor || '') : '';
        const origFrameNo = orig ? (orig.frameNo || '') : '';
        const origEngineNo = orig ? (orig.engineNo || '') : '';
        const origPlateNo = orig ? (orig.plateNo || '') : '';
        const typeTdAttr = orig ? getCellHtml(a.type, origType) : '';
        const brandColorTdAttr = orig ? getCellHtml(a.brandColor, origBrandColor) : '';
        const frameNoTdAttr = orig ? getCellHtml(a.frameNo, origFrameNo) : '';
        const engineNoTdAttr = orig ? getCellHtml(a.engineNo || '', origEngineNo) : '';
        const plateNoTdAttr = orig ? getCellHtml(a.plateNo || '', origPlateNo) : '';

        const typeHistory = orig ? getHistoryIcon(a.type, origType) : '';
        const brandColorHistory = orig ? getHistoryIcon(a.brandColor, origBrandColor) : '';
        const frameNoHistory = orig ? getHistoryIcon(a.frameNo, origFrameNo) : '';
        const engineNoHistory = orig ? getHistoryIcon(a.engineNo || '', origEngineNo) : '';
        const plateNoHistory = orig ? getHistoryIcon(a.plateNo || '', origPlateNo) : '';

        const canEditRow = isEditable && a.status !== 'Rút bớt' && !a.lockState;
        const disabledAttr = canEditRow ? '' : 'disabled';
        const readonlyAttr = canEditRow ? '' : 'readonly';

        const typeSelectHtml = `
            <select class="form-select inline-input" ${disabledAttr} onchange="updateInlineAsset(${index}, 'sokhung', 'type', this.value)">
                <option value="oto" ${a.type === 'oto' ? 'selected' : ''}>Ô tô</option>
                <option value="moto" ${a.type === 'moto' ? 'selected' : ''}>Mô tô</option>
                <option value="xemaychuyendung" ${a.type === 'xemaychuyendung' ? 'selected' : ''}>Xe máy chuyên dùng</option>
            </select>
        `;

        const actionBtn = (isEditable && a.lockState) ? getAssetLockButton(a) : (isEditable) ?
            (a.status === 'Rút bớt' ?
                `<button type="button" class="btn btn-outline" style="padding: 2px 6px;" onclick="undoRemoveInlineAsset(${index}, 'sokhung')"><i class="fa-solid fa-undo"></i></button>` :
                `<button type="button" class="btn btn-danger" title="Xóa dòng" style="padding: 4px 8px; font-size:12px;" onclick="removeInlineAsset(${index}, 'sokhung')">X</button>`
            ) : '';

        tr.innerHTML = `
            <td style="text-align: center;"><input type="checkbox" class="chk-row-sk" data-index="${index}" ${disabledAttr}></td>
            <td>${index + 1}${getAssetLockTag(a)}</td>
            <td ${typeTdAttr}>${typeSelectHtml} ${typeHistory}</td>
            <td ${brandColorTdAttr}>
                <input type="text" class="form-control inline-input" value="${a.brandColor || ''}" ${readonlyAttr} onchange="updateInlineAsset(${index}, 'sokhung', 'brandColor', this.value)">
                ${brandColorHistory}
            </td>
            <td ${frameNoTdAttr}>
                <input type="text" class="form-control inline-input" value="${a.frameNo || ''}" ${readonlyAttr} onchange="updateInlineAsset(${index}, 'sokhung', 'frameNo', this.value)">
                ${frameNoHistory}
            </td>
            <td ${engineNoTdAttr}>
                <input type="text" class="form-control inline-input" value="${a.engineNo || ''}" ${readonlyAttr} onchange="updateInlineAsset(${index}, 'sokhung', 'engineNo', this.value)">
                ${engineNoHistory}
            </td>
            <td ${plateNoTdAttr}>
                <input type="text" class="form-control inline-input" value="${a.plateNo || ''}" ${readonlyAttr} onchange="updateInlineAsset(${index}, 'sokhung', 'plateNo', this.value)">
                ${plateNoHistory}
            </td>
            ${tdTbTheChap(a, index, 'sokhung', disabledAttr, readonlyAttr, orig)}
            <td style="text-align: center;">${actionBtn}</td>
        `;

        tbody.appendChild(tr);
    });

    if (soKhungQuickFilterActive) {
        applySoKhungQuickFilter();
    }
}

function renderTauCaGrid() {
    const tbody = document.getElementById('tbodyTauCa');
    if (!tbody) return;
    tbody.innerHTML = '';

    const isEditable = document.getElementById('cardAssets').classList.contains('editable');

    tauCaList.forEach((a, index) => {
        const tr = document.createElement('tr');
        tr.dataset.index = index;

        let rowClass = 'row-unchanged';
        if (a.status === 'Bổ sung mới') {
            rowClass = 'row-added';
        } else if (a.status === 'Sửa thông tin') {
            rowClass = 'row-modified';
        } else if (a.status === 'Rút bớt') {
            rowClass = 'row-removed';
        }
        if (a.lockState === 'Đang xử lý tài sản') rowClass += ' row-locked';
        if (a.lockState === 'Đã hủy') rowClass += ' row-cancelled';
        tr.className = rowClass;

        let orig = null;
        if (a.status !== 'Bổ sung mới') {
            orig = getOriginalAsset(a.id);
        }

        const origName = orig ? (orig.name || '') : '';
        const origOwnerName = orig ? (orig.ownerName || '') : '';
        // Số đăng ký, Cơ quan cấp giấy chứng nhận hiển thị gộp trong 01 cột (thống nhất với Đăng ký mới, Xóa đăng ký)
        const joinRegCert = (x) => [x.regNo, x.certAgency].map(v => String(v || '').trim()).filter(Boolean).join(', ');
        const curRegCert = joinRegCert(a);
        const origRegCert = orig ? joinRegCert(orig) : '';
        const origLevel = orig ? (orig.level || '') : '';
        const nameTdAttr = orig ? getCellHtml(a.name || '', origName) : '';
        const ownerTdAttr = orig ? getCellHtml(a.ownerName || '', origOwnerName) : '';
        const regNoTdAttr = orig ? getCellHtml(curRegCert, origRegCert) : '';
        const levelTdAttr = orig ? getCellHtml(a.level || '', origLevel) : '';

        const nameHistory = orig ? getHistoryIcon(a.name || '', origName) : '';
        const ownerHistory = orig ? getHistoryIcon(a.ownerName || '', origOwnerName) : '';
        const regNoHistory = orig ? getHistoryIcon(curRegCert, origRegCert) : '';
        const levelHistory = orig ? getHistoryIcon(a.level || '', origLevel) : '';

        const canEditRow = isEditable && a.status !== 'Rút bớt' && !a.lockState;
        const disabledAttr = canEditRow ? '' : 'disabled';
        const readonlyAttr = canEditRow ? '' : 'readonly';

        const actionBtn = (isEditable && a.lockState) ? getAssetLockButton(a) : (isEditable) ?
            (a.status === 'Rút bớt' ?
                `<button type="button" class="btn btn-outline" style="padding: 2px 6px;" onclick="undoRemoveInlineAsset(${index}, 'tauca')"><i class="fa-solid fa-undo"></i></button>` :
                `<button type="button" class="btn btn-danger" title="Xóa dòng" style="padding: 4px 8px; font-size:12px;" onclick="removeInlineAsset(${index}, 'tauca')">X</button>`
            ) : '';

        tr.innerHTML = `
            <td style="text-align: center;"><input type="checkbox" class="chk-row-tc" data-index="${index}" ${disabledAttr}></td>
            <td>${index + 1}${getAssetLockTag(a)}</td>
            <td ${nameTdAttr}>
                <input type="text" class="form-control inline-input" value="${a.name || ''}" ${readonlyAttr} onchange="updateInlineAsset(${index}, 'tauca', 'name', this.value)">
                ${nameHistory}
            </td>
            <td ${ownerTdAttr}>
                <input type="text" class="form-control inline-input" value="${a.ownerName || ''}" ${readonlyAttr} onchange="updateInlineAsset(${index}, 'tauca', 'ownerName', this.value)">
                ${ownerHistory}
            </td>
            <td ${regNoTdAttr}>
                <input type="text" class="form-control inline-input" value="${curRegCert}" ${readonlyAttr} onchange="updateInlineAsset(${index}, 'tauca', 'regNoCert', this.value)">
                ${regNoHistory}
            </td>
            <td ${levelTdAttr}>
                <input type="text" class="form-control inline-input" value="${a.level || ''}" ${readonlyAttr} onchange="updateInlineAsset(${index}, 'tauca', 'level', this.value)">
                ${levelHistory}
            </td>
            ${tdTbTheChap(a, index, 'tauca', disabledAttr, readonlyAttr, orig)}
            <td style="text-align: center;">${actionBtn}</td>
        `;

        tbody.appendChild(tr);
    });

    if (tauCaQuickFilterActive) {
        applyTauCaQuickFilter();
    }
}

function addInlineSoKhungRow() {
    soKhungList.push({
        id: Date.now() + Math.random(),
        type: "oto",
        brandColor: "",
        frameNo: "",
        engineNo: "",
        plateNo: "",
        hasNotice: false,
        noticeAgency: "",
        status: "Bổ sung mới"
    });
    renderSoKhungGrid();
}

function deleteSelectedSoKhungRows() {
    const checkboxes = document.querySelectorAll('.chk-row-sk:checked');
    if (checkboxes.length === 0) {
        alert("Vui lòng chọn ít nhất một số khung để xóa.");
        return;
    }

    const indices = Array.from(checkboxes).map(chk => parseInt(chk.getAttribute('data-index'))).sort((a, b) => b - a);

    indices.forEach(index => {
        const item = soKhungList[index];
        if (item.status === 'Bổ sung mới') {
            soKhungList.splice(index, 1);
        } else {
            item.status = 'Rút bớt';
        }
    });

    document.getElementById('chkAllSK').checked = false;
    renderSoKhungGrid();
}

function noticeAllSoKhungRows() {
    soKhungList.forEach(a => {
        if (a.status !== 'Rút bớt' && !a.lockState) {
            a.hasNotice = true;
            if (!a.noticeAgency) {
                a.noticeAgency = "Cục Cảnh sát Giao thông đường bộ - Hà Nội";
            }
            if (a.status !== 'Bổ sung mới') {
                a.status = 'Sửa thông tin';
            }
        }
    });
    renderSoKhungGrid();
}

function toggleSelectAllSoKhung(master) {
    const checkboxes = document.querySelectorAll('.chk-row-sk');
    checkboxes.forEach(chk => {
        const row = chk.closest('tr');
        if (!chk.disabled && row?.style.display !== 'none') {
            chk.checked = master.checked;
        }
    });
}

function addInlineTauCaRow() {
    tauCaList.push({
        id: Date.now() + Math.random(),
        type: "tauca",
        name: "",
        ownerName: "",
        regNo: "",
        certAgency: "",
        level: "",
        hasNotice: false,
        noticeAgency: "",
        status: "Bổ sung mới"
    });
    renderTauCaGrid();
}

function deleteSelectedTauCaRows() {
    const checkboxes = document.querySelectorAll('.chk-row-tc:checked');
    if (checkboxes.length === 0) {
        alert("Vui lòng chọn ít nhất một phương tiện để xóa.");
        return;
    }

    const indices = Array.from(checkboxes).map(chk => parseInt(chk.getAttribute('data-index'))).sort((a, b) => b - a);

    indices.forEach(index => {
        const item = tauCaList[index];
        if (item.status === 'Bổ sung mới') {
            tauCaList.splice(index, 1);
        } else {
            item.status = 'Rút bớt';
        }
    });

    document.getElementById('chkAllTC').checked = false;
    renderTauCaGrid();
}

function noticeAllTauCaRows() {
    tauCaList.forEach(a => {
        if (a.status !== 'Rút bớt' && !a.lockState) {
            a.hasNotice = true;
            if (!a.noticeAgency) {
                a.noticeAgency = "Cục Cảnh sát Giao thông đường bộ - Hà Nội";
            }
            if (a.status !== 'Bổ sung mới') {
                a.status = 'Sửa thông tin';
            }
        }
    });
    renderTauCaGrid();
}

function toggleSelectAllTauCa(master) {
    const checkboxes = document.querySelectorAll('.chk-row-tc');
    checkboxes.forEach(chk => {
        const row = chk.closest('tr');
        if (!chk.disabled && row?.style.display !== 'none') {
            chk.checked = master.checked;
        }
    });
}

function removeInlineAsset(index, typeGrid) {
    const list = typeGrid === 'sokhung' ? soKhungList : tauCaList;
    const item = list[index];
    if (item && item.lockState) { alert(getAssetLockMessage(item)); return; }
    if (item.status === 'Bổ sung mới') {
        list.splice(index, 1);
    } else {
        item.status = 'Rút bớt';
    }
    if (typeGrid === 'sokhung') renderSoKhungGrid();
    else renderTauCaGrid();
}

function undoRemoveInlineAsset(index, typeGrid) {
    const list = typeGrid === 'sokhung' ? soKhungList : tauCaList;
    const item = list[index];
    item.status = 'Không thay đổi';
    if (typeGrid === 'sokhung') renderSoKhungGrid();
    else renderTauCaGrid();
}

function updateInlineAsset(index, typeGrid, field, value) {
    const list = typeGrid === 'sokhung' ? soKhungList : tauCaList;
    const item = list[index];
    if (!item) return;
    if (item.lockState) { alert(getAssetLockMessage(item)); return; }

    if (field === 'tbGiay' || field === 'tbDienTu') {
        item.tbGiay = tbGiayCua(item);
        item[field] = !!value;
        item.hasNotice = !!(item.tbGiay || item.tbDienTu);
    } else if (field === 'hasNotice') {
        item.hasNotice = !!value;
        if (!value) {
            item.noticeAgency = '';
        }
    } else if (field === 'regNoCert') {
        // Cột gộp "Số đăng ký, Cơ quan cấp giấy chứng nhận": giữ nguyên dữ liệu nếu nội dung không đổi
        const cur = [item.regNo, item.certAgency].map(v => String(v || '').trim()).filter(Boolean).join(', ');
        if (String(value || '').trim() === cur) return;
        item.regNo = String(value || '').trim();
        item.certAgency = '';
    } else {
        item[field] = value;
    }

    if (item.status !== 'Bổ sung mới') {
        const orig = getOriginalAsset(item.id);
        if (orig) {
            let isModified = false;
            if (typeGrid === 'sokhung') {
                isModified = (
                    item.type !== orig.type ||
                    item.brandColor !== orig.brandColor ||
                    item.frameNo !== orig.frameNo ||
                    (item.engineNo || '') !== (orig.engineNo || '') ||
                    (item.plateNo || '') !== (orig.plateNo || '') ||
                    tbGiayCua(item) !== tbGiayCua(orig) ||
                    !!item.tbDienTu !== !!orig.tbDienTu ||
                    (item.noticeAgency || '') !== (orig.noticeAgency || '')
                );
            } else {
                isModified = (
                    item.name !== orig.name ||
                    item.ownerName !== orig.ownerName ||
                    item.regNo !== orig.regNo ||
                    (item.certAgency || '') !== (orig.certAgency || '') ||
                    item.level !== orig.level ||
                    tbGiayCua(item) !== tbGiayCua(orig) ||
                    !!item.tbDienTu !== !!orig.tbDienTu ||
                    (item.noticeAgency || '') !== (orig.noticeAgency || '')
                );
            }
            item.status = isModified ? 'Sửa thông tin' : 'Không thay đổi';
        }
    }

    if (typeGrid === 'sokhung') {
        renderSoKhungGrid();
    } else {
        renderTauCaGrid();
    }
}

function downloadTemplateFile(type) {
    // File mẫu dùng chung cho Biện pháp bảo đảm và Hợp đồng (cột theo SRS mục Popup Import)
    const fileName = type === 'sokhung' ? 'Mau_Import_SoKhung.xlsx' : 'Mau_Import_PhuongTien.xlsx';
    const link = document.createElement('a');
    link.href = '../../Bieu_mau/Bien_phap_bao_dam/' + fileName;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function importExcelData(type) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xls,.xlsx';
    input.onchange = function (e) {
        if (this.files.length > 0) {
            const file = this.files[0];
            const ext = file.name.split('.').pop().toLowerCase();
            if (ext !== 'xls' && ext !== 'xlsx') {
                alert('Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin Excel (.xls, .xlsx).');
                return;
            }

            if (type === 'sokhung') {
                soKhungList.push({
                    id: Date.now(),
                    type: "oto",
                    brandColor: "Imported Honda CRV, Màu đỏ",
                    frameNo: "HON-CRV-99223",
                    engineNo: "ENG-CRV-223",
                    plateNo: "30A-999.99",
                    hasNotice: false,
                    noticeAgency: "",
                    status: "Bổ sung mới"
                });
                soKhungList.push({
                    id: Date.now() + 1,
                    type: "moto",
                    brandColor: "Imported Yamaha Exciter, Màu xanh",
                    frameNo: "YAM-EXC-88112",
                    engineNo: "ENG-YAM-112",
                    plateNo: "29K1-777.77",
                    hasNotice: false,
                    noticeAgency: "",
                    status: "Bổ sung mới"
                });
                renderSoKhungGrid();
                alert("Import thành công: Đã tải lên 02 bản ghi hợp lệ. 01 dòng lỗi bị loại bỏ (Số khung bị trùng lặp).");
            } else {
                tauCaList.push({
                    id: Date.now(),
                    type: "tauca",
                    name: "Tàu cá Trường Sa 01",
                    ownerName: "Trần Văn Ngư",
                    regNo: "TS-9988-G1",
                    certAgency: "Chi cục Thủy sản Khánh Hòa",
                    level: "Cấp I",
                    hasNotice: false,
                    noticeAgency: "",
                    status: "Bổ sung mới"
                });
                renderTauCaGrid();
                alert("Import thành công: Đã tải lên 01 bản ghi hợp lệ.");
            }
        }
    };
    input.click();
}

// Mẫu số 01d1 mục 5.2: Hàng hóa luân chuyển và Kho hàng chọn một hoặc cả hai
function toggleHangHoaFields() {
    const coLC = document.getElementById('chkHHLuanChuyen')?.checked;
    const coKho = document.getElementById('chkHHKhoHang')?.checked;
    const lc = document.getElementById('fieldsLuanChuyen');
    const kho = document.getElementById('fieldsKhoHang');
    if (lc) lc.style.display = coLC ? 'block' : 'none';
    if (kho) kho.style.display = coKho ? 'block' : 'none';
}

// Mẫu số 01d1 mục 5.4: Quyền tài sản phát sinh từ hợp đồng hoặc từ căn cứ khác
function toggleCanCuQuyen() {
    const loai = document.querySelector('input[name="qtsLoaiCanCu"]:checked')?.value || '';
    const hd = document.getElementById('qtsKhoiHopDong');
    const ck = document.getElementById('qtsKhoiCanCuKhac');
    if (hd) hd.style.display = loai === 'hopDong' ? 'grid' : 'none';
    if (ck) ck.style.display = loai === 'canCuKhac' ? 'grid' : 'none';
}
function layQuyenTaiSan() {
    const gt = (id) => document.getElementById(id)?.value.trim() || '';
    const q = {
        tenQuyen: gt('qts_tenQuyen'),
        loaiCanCu: document.querySelector('input[name="qtsLoaiCanCu"]:checked')?.value || '',
        hdTen: gt('qts_hdTen'), hdSo: gt('qts_hdSo'), hdNgay: gt('qts_hdNgay'), hdCacBen: gt('qts_hdCacBen'),
        ckTen: gt('qts_ckTen'), ckChuThe: gt('qts_ckChuThe'), ckSo: gt('qts_ckSo'), ckNgay: gt('qts_ckNgay')
    };
    q.canCu = ghepCanCuQuyen(q);
    return q;
}
function datQuyenTaiSan(q) {
    q = q || {};
    const dat = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ''; };
    dat('qts_tenQuyen', q.tenQuyen);
    // Hồ sơ cũ chỉ có 1 dòng Căn cứ: đưa vào Tên hợp đồng để NSD tách lại
    const loai = q.loaiCanCu || (q.canCu ? 'hopDong' : '');
    document.querySelectorAll('input[name="qtsLoaiCanCu"]').forEach(r => { r.checked = r.value === loai; });
    dat('qts_hdTen', q.loaiCanCu ? q.hdTen : q.canCu); dat('qts_hdSo', q.hdSo); dat('qts_hdNgay', q.hdNgay); dat('qts_hdCacBen', q.hdCacBen);
    dat('qts_ckTen', q.ckTen); dat('qts_ckChuThe', q.ckChuThe); dat('qts_ckSo', q.ckSo); dat('qts_ckNgay', q.ckNgay);
    toggleCanCuQuyen();
}
function ghepCanCuQuyen(q) {
    if (!q) return '';
    if (q.loaiCanCu === 'hopDong') {
        return ['Phát sinh từ hợp đồng: ' + (q.hdTen || ''), q.hdSo ? 'số ' + q.hdSo : '', q.hdNgay ? 'có hiệu lực ngày ' + q.hdNgay : '', q.hdCacBen ? 'các bên: ' + q.hdCacBen : ''].filter(Boolean).join('; ');
    }
    if (q.loaiCanCu === 'canCuKhac') {
        return ['Phát sinh từ căn cứ khác: ' + (q.ckTen || ''), q.ckChuThe ? 'chủ thể ban hành: ' + q.ckChuThe : '', q.ckSo ? 'số ' + q.ckSo : '', q.ckNgay ? 'ngày ' + q.ckNgay : ''].filter(Boolean).join('; ');
    }
    return q.canCu || '';
}
function layHangHoa() {
    const coLC = !!document.getElementById('chkHHLuanChuyen')?.checked;
    const coKho = !!document.getElementById('chkHHKhoHang')?.checked;
    return {
        luanChuyen: coLC,
        khoHang: coKho,
        loai: [coLC ? 'luanchuyen' : '', coKho ? 'khohang' : ''].filter(Boolean).join(','),
        tenHangHoa: coLC ? document.getElementById('hh_giaTriTenLoai').value.trim() : '',
        viTriKho: coKho ? document.getElementById('hh_viTriKho').value.trim() : ''
    };
}

// Mẫu số 01d1 mục 5.1: Yêu cầu thông báo thế chấp trên mỗi dòng phương tiện
// Hồ sơ cũ chỉ có hasNotice: coi là yêu cầu thông báo bằng bản giấy
function tbGiayCua(a) {
    return a.tbGiay !== undefined ? !!a.tbGiay : !!a.hasNotice;
}
function tdTbTheChap(a, index, grid, disabledAttr, readonlyAttr, orig) {
    const giay = tbGiayCua(a);
    const dienTu = !!a.tbDienTu;
    const coQuan = String(a.noticeAgency || '').replace(/"/g, '&quot;');
    const cell = (cur, old) => orig ? getCellHtml(cur, old) : '';
    const hist = (cur, old) => orig ? getHistoryIcon(cur, old) : '';
    const yn = (v) => v ? 'Có' : 'Không';
    const oGiay = orig ? tbGiayCua(orig) : false;
    const oDienTu = orig ? !!orig.tbDienTu : false;
    const oCoQuan = orig ? (orig.noticeAgency || '') : '';
    return `<td style="text-align: center;" ${cell(yn(giay), yn(oGiay))}><input type="checkbox" class="tb-giay" title="Yêu cầu thông báo bằng bản giấy" ${giay ? 'checked' : ''} ${disabledAttr} onchange="updateInlineAsset(${index}, '${grid}', 'tbGiay', this.checked)"> ${hist(yn(giay), yn(oGiay))}</td>
            <td style="text-align: center;" ${cell(yn(dienTu), yn(oDienTu))}><input type="checkbox" class="tb-dien-tu" title="Yêu cầu thông báo bằng bản điện tử" ${dienTu ? 'checked' : ''} ${disabledAttr} onchange="updateInlineAsset(${index}, '${grid}', 'tbDienTu', this.checked)"> ${hist(yn(dienTu), yn(oDienTu))}</td>
            <td ${cell(a.noticeAgency || '', oCoQuan)}>
                <input type="text" class="form-control inline-input tb-co-quan" value="${coQuan}" ${readonlyAttr} onchange="updateInlineAsset(${index}, '${grid}', 'noticeAgency', this.value)">
                ${hist(a.noticeAgency || '', oCoQuan)}
            </td>`;
}
function kiemTraTbTheChap(a, rowEl, idx, tenBang) {
    const coYeuCau = tbGiayCua(a) || !!a.tbDienTu;
    const coQuan = String(a.noticeAgency || '').trim();
    const o = rowEl.querySelector('.tb-co-quan');
    if (coYeuCau && !coQuan) {
        if (o) o.classList.add('is-invalid');
        return { input: o, msg: `Dòng số ${idx + 1} trong bảng ${tenBang}: Vui lòng nhập Tên và địa chỉ cơ quan tiếp nhận thông báo.` };
    }
    if (coQuan && !coYeuCau) {
        if (o) o.classList.add('is-invalid');
        return { input: o, msg: `Dòng số ${idx + 1} trong bảng ${tenBang}: Vui lòng chọn yêu cầu thông báo bằng bản giấy hoặc bản điện tử.` };
    }
    return null;
}

function setupAssetCheckboxes() {
    // Add event listeners on checkboxes
    document.getElementById('chkSoKhung').addEventListener('change', toggleAssetSections);
    document.getElementById('chkTauCa').addEventListener('change', toggleAssetSections);
    document.getElementById('chkQuyenTaiSan').addEventListener('change', toggleAssetSections);
    document.getElementById('chkCayHangNam').addEventListener('change', toggleAssetSections);
    document.getElementById('chkHangHoa').addEventListener('change', toggleAssetSections);
    document.getElementById('chkChungKhoan').addEventListener('change', toggleAssetSections);
    document.getElementById('chkDongSanKhac').addEventListener('change', toggleAssetSections);
}

// ----------------------------------------------------
// UI HELPERS
// ----------------------------------------------------
function hideSubForm(formId) {
    if (formId === 'formSecuringParty' && baselineData) {
        const activeCount = baselineData.securingParties.filter(p => p.status !== 'Rút bớt').length;
        if (activeCount === 0) return;
    }
    if (formId === 'formSecuredParty' && baselineData) {
        const activeCount = baselineData.securedParties.filter(p => p.status !== 'Rút bớt').length;
        if (activeCount === 0) return;
    }
    document.getElementById(formId).style.display = 'none';
}

function goBackToSearch() {
    // Popup Xác nhận dùng chung (kh_popup_xac_nhan.js), tiêu đề «Xác nhận», nút Hủy bỏ / Đồng ý;
    // không dùng confirm() của trình duyệt (có thể bị chặn)
    khXacNhan("Các thông tin vừa soạn thảo sẽ không được lưu. Bạn có muốn quay lại bước 1?", function () {
        if (sessionStorage.getItem('registeredActionReturnContext')
            && window.top !== window.self
            && typeof window.top.returnFromCustomerModule === 'function') {
            window.top.returnFromCustomerModule();
            return;
        }
        window.location.href = 'tra_cuu_goc_thay_doi.html';
    });
}

// ----------------------------------------------------
// SUBMIT AND REDIRECT TO STEP 3 REVIEW
// ----------------------------------------------------
// Automatically compares originalData and current data to generate a summary list
function generateAutoSummary() {
    let summaryLines = [];

    // General fields comparison
    const fields = [
        { key: 'requester', current: document.getElementById('reqRole').value, label: 'Người yêu cầu đăng ký' },
        { key: 'orgName', current: document.getElementById('reqOrgName') ? document.getElementById('reqOrgName').value.trim() : (baselineData ? baselineData.orgName || '' : ''), label: 'Tên cơ quan / tổ chức yêu cầu' },
        { key: 'measureType', current: document.getElementById('measureType').value, label: 'Loại hình biện pháp / hợp đồng' },
        { key: 'contractNo', current: document.getElementById('contractNo').value.trim(), label: 'Số hợp đồng' },
        { key: 'contractDate', current: document.getElementById('contractDate').value.trim(), label: 'Ngày hiệu lực HĐ' },
        { key: 'loanValue', current: document.getElementById('loanValue').value.trim(), label: 'Giá trị nghĩa vụ (VND)' },
        { key: 'scale', current: document.getElementById('quyMo').value, label: 'Quy mô bên bảo đảm' },
        { key: 'isFemaleOwner', current: document.getElementById('isFemaleOwner').checked, label: 'Chủ doanh nghiệp nữ', type: 'bool' },
        { key: 'exemption', current: document.getElementById('isExempted').checked, label: 'Miễn lệ phí', type: 'bool' }
    ];

    fields.forEach(f => {
        let orig = originalData[f.key];
        let curr = f.current;

        if (f.type === 'bool') {
            orig = !!orig ? 'Có' : 'Không';
            curr = !!curr ? 'Có' : 'Không';
        }

        const origStr = String(orig === undefined || orig === null ? '' : orig).trim();
        const currStr = String(curr === undefined || curr === null ? '' : curr).trim();

        if (origStr !== currStr) {
            const before = origStr === '' ? '(Trống)' : origStr;
            const after = currStr === '' ? '(Trống)' : currStr;
            summaryLines.push(`+ Thay đổi thông tin [${f.label}] [${before}] ~ [${after}]`);
        }
    });

    // Securing parties comparison
    if (baselineData && baselineData.securingParties) {
        baselineData.securingParties.forEach(p => {
            if (p.status === 'Bổ sung mới') {
                summaryLines.push(`+ Thêm mới Bên bảo đảm [${p.name}] (Số giấy tờ: [${p.paperNo}])`);
            } else if (p.status === 'Rút bớt') {
                summaryLines.push(`+ Rút bớt Bên bảo đảm [${p.name}] (Số giấy tờ: [${p.paperNo}])`);
            } else if (p.status === 'Sửa thông tin') {
                const orig = originalData.securingParties.find(op => op.paperNo === p.paperNo);
                let oldParts = [];
                let newParts = [];
                if (orig) {
                    if (p.name !== orig.name) {
                        oldParts.push(`Tên: ${orig.name}`);
                        newParts.push(`Tên: ${p.name}`);
                    }
                    if (getPartyFullAddress(p) !== getPartyFullAddress(orig)) {
                        oldParts.push(`Địa chỉ: ${getPartyFullAddress(orig)}`);
                        newParts.push(`Địa chỉ: ${getPartyFullAddress(p)}`);
                    }
                }
                const oldInfo = oldParts.join(', ') || 'Thông tin cũ';
                const newInfo = newParts.join(', ') || 'Thông tin mới';
                summaryLines.push(`+ Sửa thông tin Bên bảo đảm [${p.name}] [${oldInfo}] ~ [${newInfo}]`);
            }
        });
    }

    // Secured parties comparison
    if (baselineData && baselineData.securedParties) {
        baselineData.securedParties.forEach(p => {
            if (p.status === 'Bổ sung mới') {
                summaryLines.push(`+ Thêm mới Bên nhận bảo đảm [${p.name}]`);
            } else if (p.status === 'Rút bớt') {
                summaryLines.push(`+ Rút bớt Bên nhận bảo đảm [${p.name}]`);
            } else if (p.status === 'Sửa thông tin') {
                const orig = originalData.securedParties.find(op => op.name.toLowerCase() === p.name.toLowerCase());
                let oldParts = [];
                let newParts = [];
                if (orig) {
                    if (getPartyFullAddress(p) !== getPartyFullAddress(orig)) {
                        oldParts.push(`Địa chỉ: ${getPartyFullAddress(orig)}`);
                        newParts.push(`Địa chỉ: ${getPartyFullAddress(p)}`);
                    }
                }
                const oldInfo = oldParts.join(', ') || 'Thông tin cũ';
                const newInfo = newParts.join(', ') || 'Thông tin mới';
                summaryLines.push(`+ Sửa thông tin Bên nhận bảo đảm [${p.name}] [${oldInfo}] ~ [${newInfo}]`);
            }
        });
    }

    // Assets comparison
    if (baselineData && baselineData.assets) {
        baselineData.assets.forEach(a => {
            if (a.status === 'Bổ sung mới') {
                summaryLines.push(`+ Thêm mới tài sản [${a.name || a.brandColor}] (Số khung: [${a.frameNo || 'N/A'}])`);
            } else if (a.status === 'Rút bớt') {
                summaryLines.push(`+ Rút bớt tài sản [${a.name || a.brandColor}] (Số khung: [${a.frameNo || 'N/A'}])`);
            } else if (a.status === 'Sửa thông tin') {
                const orig = getOriginalAsset(a.id);
                let oldParts = [];
                let newParts = [];
                if (orig) {
                    if (a.name !== orig.name) {
                        oldParts.push(`Tên: ${orig.name}`);
                        newParts.push(`Tên: ${a.name}`);
                    }
                    if (a.brandColor !== orig.brandColor) {
                        oldParts.push(`Hiệu/Sơn: ${orig.brandColor}`);
                        newParts.push(`Hiệu/Sơn: ${a.brandColor}`);
                    }
                    if (a.frameNo !== orig.frameNo) {
                        oldParts.push(`Số khung: ${orig.frameNo}`);
                        newParts.push(`Số khung: ${a.frameNo}`);
                    }
                    if ((a.engineNo || '') !== (orig.engineNo || '')) {
                        oldParts.push(`Số máy: ${orig.engineNo || '(Trống)'}`);
                        newParts.push(`Số máy: ${a.engineNo || '(Trống)'}`);
                    }
                    if ((a.plateNo || '') !== (orig.plateNo || '')) {
                        oldParts.push(`Biển số: ${orig.plateNo || '(Trống)'}`);
                        newParts.push(`Biển số: ${a.plateNo || '(Trống)'}`);
                    }
                }
                const oldInfo = oldParts.join(', ') || 'Thông tin cũ';
                const newInfo = newParts.join(', ') || 'Thông tin mới';
                summaryLines.push(`+ Sửa thông tin [${a.name || a.brandColor}] [${oldInfo}] ~ [${newInfo}]`);
            }
        });
    }

    return summaryLines.join('\n');
}

function showWarning(title, message, isRed = true, showC08Proof = false) {
    const modal = document.getElementById('warningModal');
    const header = document.getElementById('warningModalHeader');
    const titleEl = document.getElementById('warningModalTitle');
    const iconEl = document.getElementById('warningModalIcon');
    const msgEl = document.getElementById('warningModalMessage');
    const c08Wrapper = document.getElementById('c08UploadWrapper');
    const btnCancel = document.getElementById('btnCancelWarning');
    const btnConfirm = document.getElementById('btnConfirmWarning');

    if (!modal) return;

    msgEl.textContent = message;
    titleEl.textContent = title;

    if (isRed) {
        // Blocking Red warning design
        header.style.backgroundColor = '#FEF2F2';
        header.style.borderBottom = '1px solid #FEE2E2';
        titleEl.style.color = '#991B1B';
        iconEl.textContent = '❌';
        iconEl.style.color = '#EF4444';

        c08Wrapper.classList.add('hidden');
        btnConfirm.style.display = 'none';
        btnCancel.textContent = 'ĐÓNG';
    } else {
        // Bypassable Yellow warning design
        header.style.backgroundColor = '#FEF3C7';
        header.style.borderBottom = '1px solid #FDE68A';
        titleEl.style.color = '#B45309';
        iconEl.textContent = '⚠️';
        iconEl.style.color = '#F59E0B';

        if (showC08Proof) {
            c08Wrapper.classList.remove('hidden');
            // Clear previous file input
            document.getElementById('c08ProofFile').value = '';
            document.getElementById('lblFileNameC08').textContent = 'Chưa chọn tệp';
            btnConfirm.disabled = true;
        } else {
            c08Wrapper.classList.add('hidden');
            btnConfirm.disabled = false;
        }

        btnConfirm.style.display = 'inline-flex';
        btnConfirm.textContent = 'TIẾP TỤC';
        btnCancel.textContent = 'HỦY BỎ';
    }

    modal.classList.add('active');
}

function closeWarning() {
    const modal = document.getElementById('warningModal');
    if (modal) modal.classList.remove('active');
}

function clearErrors() {
    // Remove is-invalid class
    document.querySelectorAll('.is-invalid').forEach(el => {
        el.classList.remove('is-invalid');
    });
    // Remove error-text elements
    document.querySelectorAll('.error-text').forEach(el => {
        el.remove();
    });
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    field.classList.add('is-invalid');

    // Check if there is already an error message
    const parent = field.parentElement;
    let errText = parent.querySelector('.error-text');
    if (!errText) {
        errText = document.createElement('span');
        errText.className = 'error-text';
        parent.appendChild(errText);
    }
    errText.textContent = message;
}

// Hiển thị lỗi theo phần tử (dùng trong kiểm tra form Bên bảo đảm/Bên nhận bảo đảm)
function highlightError(field, message) {
    if (!field) return;
    field.classList.add('is-invalid');
    const parent = field.parentElement;
    let errText = parent.querySelector('.error-text');
    if (!errText) {
        errText = document.createElement('span');
        errText.className = 'error-text';
        parent.appendChild(errText);
    }
    errText.textContent = message;
}

function showErrorForUpload(inputId, message) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const parent = input.parentElement;
    const btn = parent.querySelector('.btn');
    if (btn) btn.classList.add('is-invalid');

    let errText = parent.querySelector('.error-text');
    if (!errText) {
        errText = document.createElement('span');
        errText.className = 'error-text';
        parent.appendChild(errText);
    }
    errText.textContent = message;
}

function proceedToReview() {
    // Save asset checkboxes states
    baselineData.cayHangNam = document.getElementById('chkCayHangNam').checked;
    baselineData.dongSanKhac = document.getElementById('chkDongSanKhac').checked;
    baselineData.soKhungChecked = document.getElementById('chkSoKhung').checked;
    baselineData.tauCaChecked = document.getElementById('chkTauCa').checked;
    baselineData.assetDescriptions = getAssetDescriptionsFromForm();

    // Merge assets list from grids
    const compiledAssets = [];
    if (document.getElementById('chkSoKhung').checked) {
        compiledAssets.push(...soKhungList);
    } else {
        soKhungList.forEach(a => {
            if (a.status !== 'Bổ sung mới') {
                compiledAssets.push({ ...a, status: 'Rút bớt' });
            }
        });
    }

    if (document.getElementById('chkTauCa').checked) {
        compiledAssets.push(...tauCaList);
    } else {
        tauCaList.forEach(a => {
            if (a.status !== 'Bổ sung mới') {
                compiledAssets.push({ ...a, status: 'Rút bớt' });
            }
        });
    }
    baselineData.assets = compiledAssets;

    // Save QuyenTaiSan, HangHoa, ChungKhoan inputs into baselineData
    baselineData.quyenTaiSan = {};
    if (document.getElementById('chkQuyenTaiSan').checked) {
        baselineData.quyenTaiSan = layQuyenTaiSan();
    }

    baselineData.hangHoa = {};
    if (document.getElementById('chkHangHoa').checked) {
        baselineData.hangHoa = layHangHoa();
    }

    baselineData.chungKhoan = {};
    if (document.getElementById('chkChungKhoan').checked) {
        baselineData.chungKhoan = {
            moTa: document.getElementById('ck_moTa').value.trim(),
            ck_gio: document.getElementById('ck_gio').value.trim(),
            ck_phut: document.getElementById('ck_phut').value.trim(),
            ck_ngay: document.getElementById('ck_ngay').value.trim(),
            ck_thang: document.getElementById('ck_thang').value.trim(),
            ck_nam: document.getElementById('ck_nam').value.trim()
        };
    }

    // Auto-generate change summary if empty (null-safe since field is removed from UI)
    let changeSummaryEl = document.getElementById('changeSummaryDesc');
    let changeSummary = changeSummaryEl ? changeSummaryEl.value.trim() : '';
    if (!changeSummary) {
        changeSummary = generateAutoSummary();
        if (changeSummaryEl) changeSummaryEl.value = changeSummary;
    }

    // --- STAGE 1: UI Validation ---
    clearErrors();
    let hasErrors = false;

    const reqRole = document.getElementById('reqRole').value;
    const reqOrgName = document.getElementById('reqOrgName') ? document.getElementById('reqOrgName').value.trim() : (baselineData.orgName || '');
    const contractNo = document.getElementById('contractNo').value.trim();
    const contractDate = document.getElementById('contractDate').value.trim();

    if (!reqRole) {
        hasErrors = true;
        showError('reqRole', 'Vui lòng lựa chọn người yêu cầu đăng ký.');
    } else if (reqRole === 'Chi nhánh của pháp nhân, người đại diện') {
        const tuCachVal = document.querySelector('input[name="tuCachDaiDien"]:checked')?.value || '';
        if (!tuCachVal) {
            hasErrors = true;
            showError('tuCachDaiDienList', 'Vui lòng chọn trường hợp: chi nhánh của pháp nhân hoặc người đại diện.');
        } else if (tuCachVal === 'daiDienTkDaiDien' && !document.getElementById('maTkDuocDaiDien').value.trim()) {
            hasErrors = true;
            showError('maTkDuocDaiDien', 'Vui lòng nhập Mã số tài khoản đăng ký trực tuyến của người được đại diện.');
        }
    }
    // Note: reqOrgName is removed, so we no longer validate it here!

    if (!contractNo) {
        hasErrors = true;
        showError('contractNo', 'Số hợp đồng là bắt buộc.');
    }
    if (!contractDate) {
        hasErrors = true;
        showError('contractDate', 'Ngày có hiệu lực của hợp đồng là bắt buộc.');
    } else {
        // Format check dd/mm/yyyy
        const dateRegex = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
        if (!dateRegex.test(contractDate)) {
            hasErrors = true;
            showError('contractDate', 'Định dạng Ngày hiệu lực hợp đồng không hợp lệ. Vui lòng nhập dạng dd/mm/yyyy (Ví dụ: 05/01/2026).');
        } else {
            // Future check
            const parts = contractDate.split('/');
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const year = parseInt(parts[2], 10);
            const inputDate = new Date(year, month, day);
            const today = new Date();
            today.setHours(23, 59, 59, 999);
            if (inputDate > today) {
                hasErrors = true;
                showError('contractDate', 'Ngày hiệu lực hợp đồng không thể vượt quá ngày hôm nay.');
            }
        }
    }
    if (changeSummaryEl && !changeSummary) {
        hasErrors = true;
        showError('changeSummaryDesc', 'Vui lòng nhập Nội dung tóm tắt thay đổi.');
    }

    // File check conditions
    const reqGroup = document.getElementById('requesterAttachmentGroup');
    if (reqGroup && reqGroup.style.display === 'block' && !uploadedFiles['reqFile']) {
        hasErrors = true;
        showErrorForUpload('reqFile', 'Vui lòng đính kèm Tệp tin tài liệu chứng minh tư cách đại diện/ủy quyền.');
    }

    const exemptionGroup = document.getElementById('exemptionAttachmentGroup');
    if (exemptionGroup && exemptionGroup.style.display === 'block' && !uploadedFiles['exemptionFile']) {
        hasErrors = true;
        showErrorForUpload('exemptionFile', 'Vui lòng đính kèm Tệp tin tài liệu chứng minh miễn lệ phí đăng ký.');
    }

    if (document.getElementById('chkChungKhoan').checked && !uploadedFiles['assetsPdfFile']) {
        hasErrors = true;
        showErrorForUpload('assetsPdfFile', 'Vui lòng đính kèm Hợp đồng bảo đảm có thỏa thuận chứng khoán tiếp tục được dùng để bảo đảm.');
    }
    if (document.getElementById('chkChungKhoan').checked && !uploadedFiles['assetsXacNhanFile']) {
        hasErrors = true;
        showErrorForUpload('assetsXacNhanFile', 'Vui lòng đính kèm Văn bản xác nhận việc đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung.');
    }

    // Asset checkboxes check
    const isSoKhungChecked = document.getElementById('chkSoKhung').checked;
    const isTauCaChecked = document.getElementById('chkTauCa').checked;
    const isQuyenTaiSanChecked = document.getElementById('chkQuyenTaiSan').checked;
    const isCayHangNamChecked = document.getElementById('chkCayHangNam').checked;
    const isHangHoaChecked = document.getElementById('chkHangHoa').checked;
    const isChungKhoanChecked = document.getElementById('chkChungKhoan').checked;
    const isDongSanKhacChecked = document.getElementById('chkDongSanKhac').checked;

    if (!isSoKhungChecked && !isTauCaChecked && !isQuyenTaiSanChecked && !isCayHangNamChecked && !isHangHoaChecked && !isChungKhoanChecked && !isDongSanKhacChecked) {
        hasErrors = true;
        alert("Vui lòng chọn ít nhất một loại tài sản bảo đảm.");
    }

    assetDescriptionFields.forEach(field => {
        const checkbox = document.getElementById(field.chk);
        const input = document.getElementById(field.input);
        if (checkbox?.checked && input && !input.value.trim()) {
            hasErrors = true;
            showError(field.input, 'Đây là trường bắt buộc.');
        }
    });

    // Sub-forms and grid validations
    let firstGridErr = null;
    let frameNosSeen = new Set();

    if (isSoKhungChecked) {
        const activeSK = soKhungList.filter(a => a.status !== 'Rút bớt');
        if (activeSK.length === 0) {
            hasErrors = true;
            alert("Vui lòng thêm ít nhất một phương tiện có số khung trong bảng Số khung.");
        } else {
            soKhungList.forEach((a, idx) => {
                if (a.status === 'Rút bớt') return;
                const rowEl = document.getElementById('tbodySoKhung').children[idx];
                if (!rowEl) return;

                const brandInput = rowEl.querySelector('input[onchange*="brandColor"]');
                const frameInput = rowEl.querySelector('input[onchange*="frameNo"]');
                if (brandInput && !a.brandColor.trim()) {
                    hasErrors = true;
                    brandInput.classList.add('is-invalid');
                    if (!firstGridErr) firstGridErr = { input: brandInput, msg: `Nhãn hiệu, màu sơn của dòng số ${idx + 1} trong bảng Số khung không được để trống.` };
                }
                if (frameInput) {
                    const fNo = a.frameNo.trim();
                    if (!fNo) {
                        hasErrors = true;
                        frameInput.classList.add('is-invalid');
                        if (!firstGridErr) firstGridErr = { input: frameInput, msg: `Số khung của dòng số ${idx + 1} trong bảng Số khung không được để trống.` };
                    } else if (!/^[a-zA-Z0-9-]+$/.test(fNo)) {
                        hasErrors = true;
                        frameInput.classList.add('is-invalid');
                        if (!firstGridErr) firstGridErr = { input: frameInput, msg: `Số khung "${fNo}" ở dòng số ${idx + 1} không hợp lệ (chỉ được chứa chữ cái, chữ số và dấu gạch ngang (-)).` };
                    } else if (frameNosSeen.has(fNo.toLowerCase())) {
                        hasErrors = true;
                        frameInput.classList.add('is-invalid');
                        if (!firstGridErr) firstGridErr = { input: frameInput, msg: `Số khung "${fNo}" ở dòng số ${idx + 1} bị trùng lặp trong danh sách.` };
                    } else {
                        frameNosSeen.add(fNo.toLowerCase());
                    }
                }
                // Biển số không nhập "(T)"/"(V)" (kết nối dữ liệu với Cục CSGT)
                const plateInput = rowEl.querySelector('input[onchange*="plateNo"]');
                if (plateInput && /\(\s*[TV]\s*\)/i.test(a.plateNo || '')) {
                    hasErrors = true;
                    plateInput.classList.add('is-invalid');
                    const bs = (a.plateNo || '').trim();
                    if (!firstGridErr) firstGridErr = { input: plateInput, msg: `Biển số "${bs}" không được chứa "(T)" hoặc "(V)". Vui lòng nhập Biển số theo Giấy chứng nhận, bỏ phần "(T)" hoặc "(V)".` };
                }
                const loiTb = kiemTraTbTheChap(a, rowEl, idx, 'Số khung');
                if (loiTb) { hasErrors = true; if (!firstGridErr) firstGridErr = loiTb; }
            });
        }
    }

    if (isTauCaChecked) {
        const activeTC = tauCaList.filter(a => a.status !== 'Rút bớt');
        if (activeTC.length === 0) {
            hasErrors = true;
            alert("Vui lòng thêm ít nhất một phương tiện trong bảng Phương tiện.");
        } else {
            tauCaList.forEach((a, idx) => {
                if (a.status === 'Rút bớt') return;
                const rowEl = document.getElementById('tbodyTauCa').children[idx];
                if (!rowEl) return;

                const nameInput = rowEl.querySelector('input[onchange*="name"]');
                const ownerInput = rowEl.querySelector('input[onchange*="ownerName"]');
                const regNoInput = rowEl.querySelector('input[onchange*="regNo"]');
                const levelInput = rowEl.querySelector('input[onchange*="level"]');
                if (nameInput && !a.name.trim()) {
                    hasErrors = true;
                    nameInput.classList.add('is-invalid');
                    if (!firstGridErr) firstGridErr = { input: nameInput, msg: `Tên phương tiện, nhãn hiệu của dòng số ${idx + 1} trong bảng Phương tiện không được để trống.` };
                }
                if (ownerInput && !a.ownerName.trim()) {
                    hasErrors = true;
                    ownerInput.classList.add('is-invalid');
                    if (!firstGridErr) firstGridErr = { input: ownerInput, msg: `Tên/Họ tên chủ phương tiện/Chủ sở hữu của dòng số ${idx + 1} không được để trống.` };
                }
                if (regNoInput && !a.regNo.trim()) {
                    hasErrors = true;
                    regNoInput.classList.add('is-invalid');
                    if (!firstGridErr) firstGridErr = { input: regNoInput, msg: `Số đăng ký, cơ quan cấp của dòng số ${idx + 1} không được để trống.` };
                }
                if (levelInput && !a.level.trim()) {
                    hasErrors = true;
                    levelInput.classList.add('is-invalid');
                    if (!firstGridErr) firstGridErr = { input: levelInput, msg: `Cấp phương tiện của dòng số ${idx + 1} không được để trống.` };
                }
                const loiTb = kiemTraTbTheChap(a, rowEl, idx, 'Phương tiện');
                if (loiTb) { hasErrors = true; if (!firstGridErr) firstGridErr = loiTb; }
            });
        }
    }

    if (isQuyenTaiSanChecked) {
        const q = layQuyenTaiSan();
        const batBuoc = (id, v) => { if (!v) { hasErrors = true; showError(id, 'Đây là trường bắt buộc'); return false; } return true; };
        const kiemTraNgay = (id, v, ten) => {
            if (!batBuoc(id, v)) return;
            const p = v.split('/');
            const d = new Date(+p[2], +p[1] - 1, +p[0]);
            if (p.length !== 3 || d.getFullYear() !== +p[2] || d.getMonth() !== +p[1] - 1 || d.getDate() !== +p[0]) {
                hasErrors = true; showError(id, `${ten} sai định dạng (dd/mm/yyyy)`);
            } else {
                const homNay = new Date(); homNay.setHours(23, 59, 59, 999);
                if (d > homNay) { hasErrors = true; showError(id, `${ten} không được lớn hơn ngày hiện tại`); }
            }
        };
        batBuoc('qts_tenQuyen', q.tenQuyen);
        if (!q.loaiCanCu) {
            hasErrors = true;
            showError('qtsLoaiCanCuGroup', 'Vui lòng chọn căn cứ phát sinh quyền: từ hợp đồng hoặc từ căn cứ khác.');
        } else if (q.loaiCanCu === 'hopDong') {
            batBuoc('qts_hdTen', q.hdTen);
            kiemTraNgay('qts_hdNgay', q.hdNgay, 'Thời điểm có hiệu lực');
            batBuoc('qts_hdCacBen', q.hdCacBen);
        } else {
            batBuoc('qts_ckTen', q.ckTen);
            batBuoc('qts_ckChuThe', q.ckChuThe);
            kiemTraNgay('qts_ckNgay', q.ckNgay, 'Thời điểm có hiệu lực hoặc thời điểm ký');
        }
    }

    if (isHangHoaChecked) {
        const hh = layHangHoa();
        if (!hh.luanChuyen && !hh.khoHang) {
            hasErrors = true;
            showError('hhLoaiGroup', 'Vui lòng chọn ít nhất một: Hàng hóa luân chuyển trong quá trình sản xuất kinh doanh hoặc Kho hàng.');
        }
        if (hh.luanChuyen && !hh.tenHangHoa) {
            hasErrors = true;
            showError('hh_giaTriTenLoai', 'Đây là trường bắt buộc');
        }
        if (hh.khoHang && !hh.viTriKho) {
            hasErrors = true;
            showError('hh_viTriKho', 'Đây là trường bắt buộc');
        }
    }

    if (isChungKhoanChecked) {
        if (!document.getElementById('ck_moTa').value.trim()) { hasErrors = true; showError('ck_moTa', 'Đây là trường bắt buộc'); }
        const gio = document.getElementById('ck_gio').value.trim();
        const phut = document.getElementById('ck_phut').value.trim();
        const ngay = document.getElementById('ck_ngay').value.trim();
        const thang = document.getElementById('ck_thang').value.trim();
        const nam = document.getElementById('ck_nam').value.trim();

        if (!gio) { hasErrors = true; showError('ck_gio', 'Đây là trường bắt buộc'); }
        else if (isNaN(gio) || parseInt(gio) < 0 || parseInt(gio) > 23) { hasErrors = true; showError('ck_gio', 'Giờ không hợp lệ (0-23).'); }

        if (!phut) { hasErrors = true; showError('ck_phut', 'Đây là trường bắt buộc'); }
        else if (isNaN(phut) || parseInt(phut) < 0 || parseInt(phut) > 59) { hasErrors = true; showError('ck_phut', 'Phút không hợp lệ (0-59).'); }

        if (!ngay) { hasErrors = true; showError('ck_ngay', 'Đây là trường bắt buộc'); }
        else if (isNaN(ngay) || parseInt(ngay) < 1 || parseInt(ngay) > 31) { hasErrors = true; showError('ck_ngay', 'Ngày không hợp lệ (1-31).'); }

        if (!thang) { hasErrors = true; showError('ck_thang', 'Đây là trường bắt buộc'); }
        else if (isNaN(thang) || parseInt(thang) < 1 || parseInt(thang) > 12) { hasErrors = true; showError('ck_thang', 'Tháng không hợp lệ (1-12).'); }

        if (!nam) { hasErrors = true; showError('ck_nam', 'Đây là trường bắt buộc'); }
        else if (isNaN(nam) || parseInt(nam) < 1900 || parseInt(nam) > new Date().getFullYear()) { hasErrors = true; showError('ck_nam', 'Năm không hợp lệ.'); }

        if (+ngay >= 1 && +ngay <= 31 && +thang >= 1 && +thang <= 12 && +nam >= 1900 && +nam <= new Date().getFullYear()) {
            if (+ngay > new Date(+nam, +thang, 0).getDate()) { hasErrors = true; showError('ck_ngay', 'Ngày không hợp lệ với tháng, năm đã nhập.'); }
            else if (new Date(+nam, +thang - 1, +ngay) > new Date()) { hasErrors = true; showError('ck_ngay', 'Ngày nhập vào không được lớn hơn ngày hiện tại'); }
        }
    }

    // Ensure list is not empty (must have at least 1 securing party, 1 secured party, and 1 asset)
    const activeSecurings = baselineData.securingParties.filter(p => p.status !== 'Rút bớt');
    const activeSecureds = baselineData.securedParties.filter(p => p.status !== 'Rút bớt');
    // Tài sản còn hiệu lực: không tính dòng Rút bớt và tài sản "Đã hủy"
    const activeAssets = baselineData.assets.filter(a => a.status !== 'Rút bớt' && a.lockState !== 'Đã hủy');
    const hasOtherAssets = ['chkQuyenTaiSan', 'chkCayHangNam', 'chkHangHoa', 'chkChungKhoan', 'chkDongSanKhac']
        .some(id => document.getElementById(id)?.checked);

    // TH2 (Không còn chủ thể/tài sản còn hiệu lực) [MSG-ERR-DK-022]
    if (activeSecurings.length === 0) {
        hasErrors = true;
        alert("Hồ sơ phải còn ít nhất 01 Bên bảo đảm còn hiệu lực. Vui lòng kiểm tra lại.");
    }
    if (activeSecureds.length === 0) {
        hasErrors = true;
        alert("Hồ sơ phải còn ít nhất 01 Bên nhận bảo đảm còn hiệu lực. Vui lòng kiểm tra lại.");
    }
    if (activeAssets.length === 0 && !hasOtherAssets) {
        hasErrors = true;
        alert("Hồ sơ phải còn ít nhất 01 Tài sản bảo đảm còn hiệu lực. Vui lòng kiểm tra lại.");
    }

    if (hasErrors) {
        if (firstGridErr) {
            alert(firstGridErr.msg);
            firstGridErr.input.focus();
            firstGridErr.input.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            const firstErr = document.querySelector('.is-invalid');
            if (firstErr) {
                firstErr.focus();
                firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
        return;
    }

    // --- STAGE 2: Jurisdiction ---
    const outOfJurisdiction = activeAssets.find(a => ['bds', 'taubay', 'taubien'].includes(a.type));
    if (outOfJurisdiction) {
        showWarning(
            'Lỗi Thẩm Quyền Đăng Ký',
            `Tài sản ngoài thẩm quyền: Tài sản "${outOfJurisdiction.name || outOfJurisdiction.brandColor}" (${outOfJurisdiction.typeName || 'Bất động sản/Tàu bay/Tàu biển'}) không thuộc thẩm quyền đăng ký giao dịch bảo đảm tại Bộ Tư pháp. Vui lòng chuyển đến cơ quan có thẩm quyền đăng ký tương ứng (Văn phòng Đăng ký Đất đai, Cục Hàng không, hoặc Cục Hàng hải).`,
            true
        );
        return;
    }

    // --- STAGE 3: Blacklist THA (Kê biên) ---
    const blacklistedSecuring = activeSecurings.find(p => p.paperNo === '111111111111');
    const blacklistedAsset = activeAssets.find(a => a.frameNo === 'BLACKLIST123');
    if (blacklistedSecuring || blacklistedAsset) {
        let msg = '';
        if (blacklistedSecuring) {
            msg = `CẢNH BÁO KÊ BIÊN: Chủ thể "${blacklistedSecuring.name}" (Số giấy tờ: 111111111111) đang nằm trong danh sách cấm thay đổi/kê biên thi hành án của cơ quan có thẩm quyền. Hệ thống từ chối đăng ký thay đổi cho chủ thể này.`;
        } else {
            msg = `CẢNH BÁO KÊ BIÊN: Phương tiện có số khung "BLACKLIST123" đang nằm trong danh sách cấm thay đổi/kê biên thi hành án của cơ quan thi hành án dân sự. Hệ thống từ chối đăng ký thay đổi đối với phương tiện này.`;
        }
        showWarning('Cảnh Báo Kê Biên', msg, true);
        return;
    }

    // --- STAGE 4: Centralized Securities (VSDC) ---
    const vsdcAsset = activeAssets.find(a => (a.brandColor && a.brandColor.includes('VSDC999')) || (a.frameNo && a.frameNo.includes('VSDC999')));
    if (vsdcAsset) {
        const vsdcVal = (vsdcAsset.brandColor && vsdcAsset.brandColor.includes('VSDC999')) ? vsdcAsset.brandColor : vsdcAsset.frameNo;
        showWarning(
            'Mã Chứng Khoán Đã Lưu Ký',
            `Mã chứng khoán hoặc mã tài sản "${vsdcVal}" đã được lưu ký tập trung tại Tổng công ty Lưu ký và Bù trừ Chứng khoán Việt Nam (VSDC). Theo quy định, việc đăng ký giao dịch bảo đảm đối với loại tài sản này không thuộc thẩm quyền của Cục Đăng ký.`,
            true
        );
        return;
    }

    // --- STAGE 5: C08 Owner Mismatch ---
    if (!c08Bypass) {
        const mismatchAsset = activeAssets.find(a => a.frameNo === 'MISMATCH123');
        if (mismatchAsset) {
            showWarning(
                'Cảnh Báo Chủ Sở Hữu (C08)',
                `Cảnh báo C08: Phương tiện có số khung "MISMATCH123" có thông tin đăng ký sở hữu không khớp với dữ liệu đăng ký xe từ C08 (Bộ Công an). Để tiếp tục nộp hồ sơ, bạn cần đính kèm Tài liệu chứng minh quyền sở hữu hợp pháp để cơ quan đăng ký xác minh.`,
                false, // yellow warning
                true // show upload file
            );
            return;
        }
    }

    // Save current values to baselineData
    baselineData.requester = reqRole;
    baselineData.orgName = reqOrgName;
    baselineData.receivingAgency = document.getElementById('receivingAgency')?.value || baselineData.receivingAgency;
    const isContract = document.getElementById('transactionType').value === 'Hợp đồng';
    baselineData.measureType = isContract ? document.getElementById('contractTypeSelect').value : document.getElementById('measureType').value;
    baselineData.contractNo = contractNo;
    baselineData.contractDate = contractDate;
    baselineData.loanValue = document.getElementById('loanValue').value;
    baselineData.scale = document.getElementById('quyMo').value;
    baselineData.isFemaleOwner = document.getElementById('isFemaleOwner').checked;
    baselineData.exemption = document.getElementById('isExempted').checked;
    baselineData.summary = changeSummary;
    baselineData.assetDescriptions = getAssetDescriptionsFromForm();

    // Save uploaded files mock refs
    baselineData.files = { ...uploadedFiles };
    baselineData.tuCachDaiDien = reqRole === 'Chi nhánh của pháp nhân, người đại diện' ? (document.querySelector('input[name="tuCachDaiDien"]:checked')?.value || '') : '';
    baselineData.tuCachDaiDienText = baselineData.tuCachDaiDien ? document.querySelector('input[name="tuCachDaiDien"]:checked').parentElement.textContent.trim() : '';
    baselineData.maTkDuocDaiDien = baselineData.tuCachDaiDien === 'daiDienTkDaiDien' ? document.getElementById('maTkDuocDaiDien').value.trim() : '';
    baselineData.receivingAgency = document.getElementById('receivingAgency')?.value || baselineData.receivingAgency;
    if (c08Bypass) {
        baselineData.c08ProofFile = document.getElementById('lblFileNameC08') ? document.getElementById('lblFileNameC08').textContent : 'c08_proof.pdf';
    }

    // Compute diffs dynamically
    const deltas = [];

    // General fields check
    const fieldsToCheck = [
        // { key: 'requester', label: 'Người yêu cầu' },
        { key: 'orgName', label: 'Tên cơ quan yêu cầu' },
        { key: 'receivingAgency', label: 'Cơ quan tiếp nhận' },
        { key: 'measureType', label: 'Loại biện pháp' },
        { key: 'contractNo', label: 'Số hợp đồng' },
        { key: 'contractDate', label: 'Ngày hiệu lực HĐ' },
        { key: 'loanValue', label: 'Giá trị nghĩa vụ (VND)' },
        { key: 'scale', label: 'Quy mô bên bảo đảm' },
        { key: 'isFemaleOwner', label: 'Chủ DN nữ', type: 'bool' },
        { key: 'exemption', label: 'Miễn lệ phí', type: 'bool' }
    ];

    fieldsToCheck.forEach(field => {
        let orig = originalData[field.key];
        let curr = baselineData[field.key];

        if (field.type === 'bool') {
            orig = !!orig ? 'Có' : 'Không';
            curr = !!curr ? 'Có' : 'Không';
        }

        if (String(orig).trim() !== String(curr).trim()) {
            deltas.push({
                type: 'field',
                label: field.label,
                before: orig || '(Trống)',
                after: curr || '(Trống)'
            });
        }
    });

    // Securing parties diffs
    baselineData.securingParties.forEach(p => {
        if (p.status === 'Bổ sung mới') {
            deltas.push({ type: 'list', action: 'Thêm mới Bên thế chấp', detail: `${p.name} (Số GT: ${p.paperNo}, Địa chỉ: ${getPartyFullAddress(p)})` });
        } else if (p.status === 'Rút bớt') {
            deltas.push({ type: 'list', action: 'Rút bớt Bên thế chấp', detail: `${p.name} (Số GT: ${p.paperNo})` });
        } else if (p.status === 'Sửa thông tin') {
            deltas.push({ type: 'list', action: 'Sửa đổi Bên thế chấp', detail: `${p.name} (Mới: Số GT: ${p.paperNo}, Địa chỉ: ${getPartyFullAddress(p)})` });
        }
    });

    // Secured parties diffs
    baselineData.securedParties.forEach(p => {
        if (p.status === 'Bổ sung mới') {
            deltas.push({ type: 'list', action: 'Thêm mới Bên nhận thế chấp', detail: `${p.name} (Địa chỉ: ${getPartyFullAddress(p)})` });
        } else if (p.status === 'Rút bớt') {
            deltas.push({ type: 'list', action: 'Rút bớt Bên nhận thế chấp', detail: `${p.name}` });
        } else if (p.status === 'Sửa thông tin') {
            deltas.push({ type: 'list', action: 'Sửa đổi Bên nhận thế chấp', detail: `${p.name} (Địa chỉ mới: ${getPartyFullAddress(p)})` });
        }
    });

    // Assets diffs
    baselineData.assets.forEach(a => {
        if (a.status === 'Bổ sung mới') {
            deltas.push({ type: 'list', action: 'Thêm mới Tài sản', detail: `${a.name || a.brandColor} (${a.brandColor || ''}, Số khung: ${a.frameNo || 'Không'}, BKS: ${a.plateNo || 'Không'})` });
        } else if (a.status === 'Rút bớt') {
            deltas.push({ type: 'list', action: 'Rút bớt Tài sản', detail: `${a.name || a.brandColor} (Số khung: ${a.frameNo || 'Không'})` });
        } else if (a.status === 'Sửa thông tin') {
            deltas.push({ type: 'list', action: 'Sửa đổi Tài sản', detail: `${a.name || a.brandColor} (Số khung: ${a.frameNo || 'Không'}, Hiệu/Sơn mới: ${a.brandColor || ''})` });
        }
    });

    // TH3 (Không có nội dung thay đổi) [MSG-ERR-DK-023]
    // Không tính thay đổi chỉ ở Người yêu cầu đăng ký, Cơ quan tiếp nhận, miễn lệ phí, tài liệu đính kèm
    const NON_CONTENT_LABELS = ['Tên cơ quan yêu cầu', 'Cơ quan tiếp nhận', 'Miễn lệ phí'];
    const assetExtraKeys = ['quyenTaiSan', 'hangHoa', 'chungKhoan', 'assetDescriptions', 'cayHangNam', 'dongSanKhac'];
    const normExtra = v => {
        if (!v || typeof v !== "object") return String(v || "");
        const entries = Object.entries(v).filter(([, x]) => x !== "" && x !== false && x != null).sort();
        return entries.length ? JSON.stringify(entries) : "";
    };
    const hasContentChange = deltas.some(d => !(d.type === 'field' && NON_CONTENT_LABELS.includes(d.label)))
        || assetExtraKeys.some(k => normExtra(baselineData[k]) !== normExtra(originalData[k]));
    if (!hasContentChange) {
        alert("Hồ sơ chưa có nội dung thay đổi so với phiên bản hiện hành. Vui lòng kiểm tra lại.");
        return;
    }

    // Save everything in localStorage
    localStorage.setItem('dossierDraft', JSON.stringify(baselineData));
    localStorage.setItem('deltaChanges', JSON.stringify(deltas));

    // Chế độ Cập nhật hồ sơ: dữ liệu hợp lệ thì lưu cập nhật, không sang màn Xem trước
    if (window.CapNhatHoSoKH && window.CapNhatHoSoKH.isEdit) {
        window.CapNhatHoSoKH.hoanTat();
        return;
    }

    // Redirect to review page
    window.location.href = 'dang_ky_thay_doi_review.html';
}

function saveDraft() {
    const reqRole = document.getElementById('reqRole').value;
    if (!reqRole) {
        alert("Vui lòng chọn Người yêu cầu trước khi lưu nháp.");
        return;
    }

    // Save asset checkboxes states
    baselineData.cayHangNam = document.getElementById('chkCayHangNam').checked;
    baselineData.dongSanKhac = document.getElementById('chkDongSanKhac').checked;
    baselineData.soKhungChecked = document.getElementById('chkSoKhung').checked;
    baselineData.tauCaChecked = document.getElementById('chkTauCa').checked;
    baselineData.assetDescriptions = getAssetDescriptionsFromForm();

    // Merge assets list from grids
    const compiledAssets = [];
    if (document.getElementById('chkSoKhung').checked) {
        compiledAssets.push(...soKhungList);
    } else {
        soKhungList.forEach(a => {
            if (a.status !== 'Bổ sung mới') {
                compiledAssets.push({ ...a, status: 'Rút bớt' });
            }
        });
    }

    if (document.getElementById('chkTauCa').checked) {
        compiledAssets.push(...tauCaList);
    } else {
        tauCaList.forEach(a => {
            if (a.status !== 'Bổ sung mới') {
                compiledAssets.push({ ...a, status: 'Rút bớt' });
            }
        });
    }
    baselineData.assets = compiledAssets;

    // Save QuyenTaiSan, HangHoa, ChungKhoan inputs into baselineData
    baselineData.quyenTaiSan = {};
    if (document.getElementById('chkQuyenTaiSan').checked) {
        baselineData.quyenTaiSan = layQuyenTaiSan();
    }

    baselineData.hangHoa = {};
    if (document.getElementById('chkHangHoa').checked) {
        baselineData.hangHoa = layHangHoa();
    }

    baselineData.chungKhoan = {};
    if (document.getElementById('chkChungKhoan').checked) {
        baselineData.chungKhoan = {
            moTa: document.getElementById('ck_moTa').value.trim(),
            ck_gio: document.getElementById('ck_gio').value.trim(),
            ck_phut: document.getElementById('ck_phut').value.trim(),
            ck_ngay: document.getElementById('ck_ngay').value.trim(),
            ck_thang: document.getElementById('ck_thang').value.trim(),
            ck_nam: document.getElementById('ck_nam').value.trim()
        };
    }

    // Auto-generate change summary if empty (null-safe)
    let changeSummaryEl = document.getElementById('changeSummaryDesc');
    let changeSummary = changeSummaryEl ? changeSummaryEl.value.trim() : '';
    if (!changeSummary) {
        changeSummary = generateAutoSummary();
        if (changeSummaryEl) changeSummaryEl.value = changeSummary;
    }

    // Save current values to baselineData
    baselineData.requester = reqRole;
    baselineData.orgName = document.getElementById('reqOrgName') ? document.getElementById('reqOrgName').value.trim() : (baselineData.orgName || '');
    baselineData.receivingAgency = document.getElementById('receivingAgency')?.value || baselineData.receivingAgency;
    const isContract = document.getElementById('transactionType').value === 'Hợp đồng';
    baselineData.measureType = isContract ? document.getElementById('contractTypeSelect').value : document.getElementById('measureType').value;
    baselineData.contractNo = document.getElementById('contractNo').value.trim();
    baselineData.contractDate = document.getElementById('contractDate').value.trim();
    baselineData.loanValue = document.getElementById('loanValue').value;
    baselineData.scale = document.getElementById('quyMo').value;
    baselineData.isFemaleOwner = document.getElementById('isFemaleOwner').checked;
    baselineData.exemption = document.getElementById('isExempted').checked;
    baselineData.summary = changeSummary;
    baselineData.assetDescriptions = getAssetDescriptionsFromForm();

    // Save uploaded files mock refs
    baselineData.files = { ...uploadedFiles };
    baselineData.tuCachDaiDien = reqRole === 'Chi nhánh của pháp nhân, người đại diện' ? (document.querySelector('input[name="tuCachDaiDien"]:checked')?.value || '') : '';
    baselineData.tuCachDaiDienText = baselineData.tuCachDaiDien ? document.querySelector('input[name="tuCachDaiDien"]:checked').parentElement.textContent.trim() : '';
    baselineData.maTkDuocDaiDien = baselineData.tuCachDaiDien === 'daiDienTkDaiDien' ? document.getElementById('maTkDuocDaiDien').value.trim() : '';

    // Compute diffs dynamically
    const deltas = [];
    const fieldsToCheck = [
        { key: 'requester', label: 'Người yêu cầu' },
        { key: 'orgName', label: 'Tên cơ quan yêu cầu' },
        { key: 'receivingAgency', label: 'Cơ quan tiếp nhận' },
        { key: 'measureType', label: 'Loại biện pháp' },
        { key: 'contractNo', label: 'Số hợp đồng' },
        { key: 'contractDate', label: 'Ngày hiệu lực HĐ' },
        { key: 'loanValue', label: 'Giá trị nghĩa vụ (VND)' },
        { key: 'scale', label: 'Quy mô bên bảo đảm' },
        { key: 'isFemaleOwner', label: 'Chủ DN nữ', type: 'bool' },
        { key: 'exemption', label: 'Miễn lệ phí', type: 'bool' }
    ];

    fieldsToCheck.forEach(field => {
        let orig = originalData[field.key];
        let curr = baselineData[field.key];

        if (field.type === 'bool') {
            orig = !!orig ? 'Có' : 'Không';
            curr = !!curr ? 'Có' : 'Không';
        }

        if (String(orig).trim() !== String(curr).trim()) {
            deltas.push({
                type: 'field',
                label: field.label,
                before: orig || '(Trống)',
                after: curr || '(Trống)'
            });
        }
    });

    // Securing parties diffs
    baselineData.securingParties.forEach(p => {
        if (p.status === 'Bổ sung mới') {
            deltas.push({ type: 'list', action: 'Thêm mới Bên thế chấp', detail: `${p.name} (Số GT: ${p.paperNo}, Địa chỉ: ${getPartyFullAddress(p)})` });
        } else if (p.status === 'Rút bớt') {
            deltas.push({ type: 'list', action: 'Rút bớt Bên thế chấp', detail: `${p.name} (Số GT: ${p.paperNo})` });
        } else if (p.status === 'Sửa thông tin') {
            deltas.push({ type: 'list', action: 'Sửa đổi Bên thế chấp', detail: `${p.name} (Mới: Số GT: ${p.paperNo}, Địa chỉ: ${getPartyFullAddress(p)})` });
        }
    });

    // Secured parties diffs
    baselineData.securedParties.forEach(p => {
        if (p.status === 'Bổ sung mới') {
            deltas.push({ type: 'list', action: 'Thêm mới Bên nhận thế chấp', detail: `${p.name} (Địa chỉ: ${getPartyFullAddress(p)})` });
        } else if (p.status === 'Rút bớt') {
            deltas.push({ type: 'list', action: 'Rút bớt Bên nhận thế chấp', detail: `${p.name}` });
        } else if (p.status === 'Sửa thông tin') {
            deltas.push({ type: 'list', action: 'Sửa đổi Bên nhận thế chấp', detail: `${p.name} (Địa chỉ mới: ${getPartyFullAddress(p)})` });
        }
    });

    // Assets diffs
    baselineData.assets.forEach(a => {
        if (a.status === 'Bổ sung mới') {
            deltas.push({ type: 'list', action: 'Thêm mới Tài sản', detail: `${a.name || a.brandColor} (${a.brandColor || ''}, Số khung: ${a.frameNo || 'Không'}, BKS: ${a.plateNo || 'Không'})` });
        } else if (a.status === 'Rút bớt') {
            deltas.push({ type: 'list', action: 'Rút bớt Tài sản', detail: `${a.name || a.brandColor} (Số khung: ${a.frameNo || 'Không'})` });
        } else if (a.status === 'Sửa thông tin') {
            deltas.push({ type: 'list', action: 'Sửa đổi Tài sản', detail: `${a.name || a.brandColor} (Số khung: ${a.frameNo || 'Không'}, Hiệu/Sơn mới: ${a.brandColor || ''})` });
        }
    });

    // Set status to "Lưu nháp"
    baselineData.status = 'Lưu nháp';

    // Save everything in localStorage
    localStorage.setItem('dossierDraft', JSON.stringify(baselineData));
    localStorage.setItem('deltaChanges', JSON.stringify(deltas));

    alert("Lưu hồ sơ nháp thành công.");
}

// Render các mốc lịch sử lên Timeline Sidebar bên trái
function renderTimelineSidebar() {
    const flowContainer = document.getElementById('timelineFlow');
    if (!flowContainer) return;

    flowContainer.innerHTML = '';

    // Lấy baselineVersion hiện tại đang được sửa
    const currentBaselineVersion = parseInt(localStorage.getItem('baselineVersion') || '3');

    mockTimelineData.forEach(item => {
        const node = document.createElement('div');
        node.className = 'timeline-node';
        if (item.version === currentBaselineVersion) {
            node.classList.add('active');
        }

        // Tạo cấu trúc cho node timeline
        node.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="timeline-node-content">
                <div class="timeline-version">
                    <span>${item.label}</span>
                    <span class="timeline-badge ${item.version === currentBaselineVersion ? 'current' : ''}">${item.version === currentBaselineVersion ? 'Bản sửa đổi' : 'Xem lại'}</span>
                </div>
                <div class="timeline-time">
                    <i class="fa-regular fa-clock"></i> ${item.dateOnly}
                </div>
                <div class="timeline-desc">${item.description}</div>
            </div>
        `;

        // Click để hiển thị Drawer chi tiết đối chiếu
        node.addEventListener('click', function () {
            viewVersionDetails(item);
        });

        flowContainer.appendChild(node);
    });
}

// Hiển thị chi tiết phiên bản lịch sử dạng Read-only trên Side Drawer
function viewVersionDetails(item) {
    const subheader = document.getElementById('drawerSubheader');
    const body = document.getElementById('drawerBody');
    const drawer = document.getElementById('slideDrawer');
    const overlay = document.getElementById('drawerOverlay');

    if (!subheader || !body || !drawer || !overlay) return;

    // Set tiêu đề phụ cho Drawer
    subheader.innerHTML = `Mã hồ sơ: <strong>${item.regCode}</strong> - Nộp ngày: ${item.date}`;

    // Tạo HTML cho nội dung chi tiết
    let html = '';

    // 1. Khối I & II: Thông tin Người yêu cầu & Thông tin chung
    html += `
        <div class="drawer-section-title">Thông tin chung & Người yêu cầu</div>
        <div class="drawer-grid">
            <div class="drawer-item">
                <div class="drawer-label">Người yêu cầu</div>
                <div class="drawer-value">${item.data.requester || 'N/A'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Tên tổ chức/Cá nhân yêu cầu</div>
                <div class="drawer-value">${item.data.orgName || 'N/A'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Loại giao dịch</div>
                <div class="drawer-value">${item.data.transactionType || 'Biện pháp bảo đảm'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Loại biện pháp</div>
                <div class="drawer-value">${item.data.measureType || 'Thế chấp'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Số hợp đồng</div>
                <div class="drawer-value">${item.data.contractNo || 'N/A'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Ngày hiệu lực hợp đồng</div>
                <div class="drawer-value">${item.data.contractDate || 'N/A'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Giá trị nghĩa vụ bảo đảm</div>
                <div class="drawer-value">${item.data.loanValue ? item.data.loanValue + ' VND' : 'N/A'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Quy mô bên bảo đảm</div>
                <div class="drawer-value">${item.data.scale || 'N/A'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Chủ DN là nữ?</div>
                <div class="drawer-value">${item.data.isFemaleOwner ? 'Có' : 'Không'}</div>
            </div>
            <div class="drawer-item">
                <div class="drawer-label">Miễn lệ phí?</div>
                <div class="drawer-value">${item.data.exemption ? 'Có' : 'Không'}</div>
            </div>
        </div>
    `;

    // 2. Bên bảo đảm
    html += `
        <div class="drawer-section-title">Danh sách Bên bảo đảm</div>
        <div style="background: white; border: 1px solid var(--border-color); border-radius: var(--border-radius-md); overflow: hidden;">
    `;
    if (item.data.securingParties && item.data.securingParties.length > 0) {
        item.data.securingParties.forEach((p, idx) => {
            const statusBadge = p.status === 'Bổ sung mới' ? '<span class="entity-badge badge-added">[Bổ sung mới]</span>' :
                (p.status === 'Rút bớt' ? '<span class="entity-badge badge-removed">[Rút bớt]</span>' :
                    (p.status === 'Sửa thông tin' ? '<span class="entity-badge badge-modified">[Đã sửa]</span>' :
                        '<span class="entity-badge badge-unchanged">[Đang bảo đảm]</span>'));
            html += `
                <div class="drawer-list-item" style="${p.status === 'Rút bớt' ? 'text-decoration: line-through; opacity: 0.6;' : ''}">
                    <div class="drawer-list-item-title">
                        <span><strong>${idx + 1}. ${p.name}</strong></span>
                        ${statusBadge}
                    </div>
                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">
                        <div>Loại giấy tờ: ${p.paperType || 'CCCD'} | Số GT: ${p.paperNo}</div>
                        <div>Địa chỉ: ${getPartyFullAddress(p)}</div>
                    </div>
                </div>
            `;
        });
    } else {
        html += `<div style="padding: 15px; color: var(--text-muted); text-align: center;">Không có dữ liệu</div>`;
    }
    html += `</div>`;

    // 3. Bên nhận bảo đảm
    html += `
        <div class="drawer-section-title" style="margin-top: 20px;">Danh sách Bên nhận bảo đảm</div>
        <div style="background: white; border: 1px solid var(--border-color); border-radius: var(--border-radius-md); overflow: hidden;">
    `;
    if (item.data.securedParties && item.data.securedParties.length > 0) {
        item.data.securedParties.forEach((p, idx) => {
            const statusBadge = p.status === 'Bổ sung mới' ? '<span class="entity-badge badge-added">[Bổ sung mới]</span>' :
                (p.status === 'Rút bớt' ? '<span class="entity-badge badge-removed">[Rút bớt]</span>' :
                    (p.status === 'Sửa thông tin' ? '<span class="entity-badge badge-modified">[Đã sửa]</span>' :
                        '<span class="entity-badge badge-unchanged">[Đang bảo đảm]</span>'));
            html += `
                <div class="drawer-list-item" style="${p.status === 'Rút bớt' ? 'text-decoration: line-through; opacity: 0.6;' : ''}">
                    <div class="drawer-list-item-title">
                        <span><strong>${idx + 1}. ${p.name}</strong></span>
                        ${statusBadge}
                    </div>
                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">
                        <div>Địa chỉ: ${getPartyFullAddress(p)}</div>
                    </div>
                </div>
            `;
        });
    } else {
        html += `<div style="padding: 15px; color: var(--text-muted); text-align: center;">Không có dữ liệu</div>`;
    }
    html += `</div>`;

    // 4. Tài sản bảo đảm
    html += `
        <div class="drawer-section-title" style="margin-top: 20px;">Danh sách Tài sản bảo đảm</div>
        <div style="background: white; border: 1px solid var(--border-color); border-radius: var(--border-radius-md); overflow: hidden;">
    `;
    if (item.data.assets && item.data.assets.length > 0) {
        item.data.assets.forEach((a, idx) => {
            const statusBadge = a.status === 'Bổ sung mới' ? '<span class="entity-badge badge-added">[Bổ sung mới]</span>' :
                (a.status === 'Rút bớt' ? '<span class="entity-badge badge-removed">[Rút bớt]</span>' :
                    (a.status === 'Sửa thông tin' ? '<span class="entity-badge badge-modified">[Sửa thông tin]</span>' :
                        '<span class="entity-badge badge-unchanged">[Đang bảo đảm]</span>'));
            html += `
                <div class="drawer-list-item" style="${a.status === 'Rút bớt' ? 'text-decoration: line-through; opacity: 0.6;' : ''}">
                    <div class="drawer-list-item-title">
                        <span><strong>${idx + 1}. ${a.name}</strong> - Nhãn hiệu: ${a.brandColor}</span>
                        ${statusBadge}
                    </div>
                    <div style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">
                        <div>Số khung: <strong>${a.frameNo}</strong> | Số máy: ${a.engineNo || 'Không'}</div>
                        <div>Biển kiểm soát: ${a.plateNo || 'Chưa đăng ký'}</div>
                        ${a.hasNotice ? `<div style="color: var(--secondary-color); font-weight: 500;"><i class="fa-solid fa-flag"></i> Yêu cầu gửi thông báo cho: ${a.noticeAgency}</div>` : ''}
                    </div>
                </div>
            `;
        });
    } else {
        html += `<div style="padding: 15px; color: var(--text-muted); text-align: center;">Không có dữ liệu</div>`;
    }
    html += `</div>`;

    // 5. Tóm tắt thay đổi ở phiên bản này
    if (item.changesSummary && item.changesSummary.length > 0) {
        html += `
            <div class="drawer-section-title" style="margin-top: 20px;">Tóm tắt nội dung thay đổi</div>
            <div style="background: #F8FAFC; border: 1px dashed var(--accent-color); border-radius: var(--border-radius-md); padding: 12px 15px; margin-bottom: 20px;">
                <ul style="margin: 0; padding-left: 18px; font-size: 13px; color: #475569; line-height: 1.5;">
                    ${item.changesSummary.map(change => `<li>${change}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    body.innerHTML = html;

    // Show Drawer & Overlay
    drawer.classList.add('active');
    overlay.classList.add('active');
}

// Đóng Side Drawer chi tiết đối chiếu
function closeDrawer() {
    const drawer = document.getElementById('slideDrawer');
    const overlay = document.getElementById('drawerOverlay');

    if (drawer) drawer.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}

// Mở màn hình Xem chi tiết thay đổi (UC035) thay vì mở modal
function openHistoryModal() {
    let regNum = localStorage.getItem('regNum') || '12345678';
    
    if (regNum === '12345678') {
        regNum = 'BD-2026-001';
    }

    let url = `WebKH_Phieu_Dang_ky_Xem_Chi_Tiet.html?regNum=${regNum}&focusId=${regNum}&from=change`;

    sessionStorage.setItem('prevCanBoPage', window.location.href);
    window.location.href = url;
}

// Đóng modal Lịch sử thay đổi
function closeHistoryModal() {
    const modal = document.getElementById('modalHistory');
    if (modal) modal.classList.remove('active');
}

function goHome() {
    if (window.top !== window.self && typeof window.top.returnFromCustomerModule === 'function') {
        window.top.returnFromCustomerModule();
        return;
    }
    if (window.top !== window.self && typeof window.top.showScreen === 'function') {
        window.top.showScreen('home');
    } else {
        window.location.href = 'HomePage_KH.html';
    }
}

// ============================================================================
// POPUP TÌM KIẾM CHỦ THỂ IMPLEMENTATION
// ============================================================================
let searchTargetForm = '';

const mockSubjectDB = [
    {
        type: 'cd_vn',
        name: 'Nguyễn Văn Hải',
        paperNo: '001088012345',
        birthDate: '12/08/1988',
        country: 'Việt Nam',
        province: 'Thành phố Hà Nội',
        ward: 'Phường Cầu Giấy',
        address: '12 Cầu Giấy'
    },
    {
        type: 'cd_vn',
        name: 'Trần Thị Mai',
        paperNo: '002089054321',
        birthDate: '21/05/1989',
        country: 'Việt Nam',
        province: 'Thành phố Hải Phòng',
        ward: 'Phường Ngô Quyền',
        address: '45 Lạch Tray'
    },
    {
        type: 'nn_ngoai',
        name: 'Robert Smith',
        paperNo: 'A12345678',
        passportCountry: 'Hoa Kỳ',
        country: 'Hoa Kỳ',
        province: 'Washington State',
        address: '500 Pine St, Seattle'
    },
    {
        type: 'nn_ngoai',
        name: 'Kim Woo Bin',
        paperNo: 'B98765432',
        passportCountry: 'Hàn Quốc',
        country: 'Hàn Quốc',
        province: 'Gyeonggi-do',
        address: '12 Pangyoyeok-ro, Bundang-gu'
    },
    {
        type: 'cd_kq',
        name: 'John Miller',
        paperNo: 'K88899988',
        country: 'Đức',
        province: 'Berlin State',
        address: 'Hauptstrasse 14, Berlin'
    },
    {
        type: 'tc_dn',
        name: 'Công ty Cổ phần Công nghệ FPT',
        paperNo: '0101243148',
        country: 'Việt Nam',
        province: 'Thành phố Hà Nội',
        ward: 'Phường Cầu Giấy',
        address: 'Tòa nhà FPT, Phố Duy Tân'
    },
    {
        type: 'tc_dn',
        name: 'Tổng Công ty Cổ phần Bảo hiểm Quân đội (MIC)',
        paperNo: '0102030405',
        country: 'Việt Nam',
        province: 'Thành phố Hà Nội',
        ward: 'Phường Đống Đa',
        address: 'Tầng 15, Tòa nhà MIPEC, 229 Tây Sơn'
    },
    {
        type: 'nd_nn',
        name: 'Samsung Electronics Vietnam Co., Ltd.',
        paperNo: '2300762459',
        country: 'Hàn Quốc',
        province: 'Gyeonggi-do',
        address: '129 Samsung-ro, Yeongtong-gu, Suwon-si'
    },
    {
        type: 'tc_khac',
        name: 'Quỹ Đầu tư Phát triển Thành phố Hồ Chí Minh',
        paperNo: '',
        country: 'Việt Nam',
        province: 'Thành phố Hồ Chí Minh',
        ward: 'Phường Bến Thành',
        address: '33 Nguyễn Thị Minh Khai'
    }
];

const subjectTypeLabels = {
    'cd_vn': 'Công dân Việt Nam',
    'nn_ngoai': 'Người nước ngoài',
    'cd_kq': 'Người không quốc tịch cư trú tại Việt Nam',
    'tc_dn': 'Tổ chức có đăng ký kinh doanh trong nước',
    'nd_nn': 'Tổ chức nước ngoài',
    'tc_khac': 'Tổ chức khác'
};

function openSearchPopup(targetForm) {
    searchTargetForm = targetForm;
    const popup = document.getElementById('popupSearchSubject');
    if (!popup) return;
    
    // Set initial type based on target form or default
    const typeSelect = document.getElementById('searchSubjectType');
    if (targetForm === 'securing') {
        const currentType = document.getElementById('secSubjectType').value;
        typeSelect.value = currentType;
    } else {
        typeSelect.value = 'cd_vn';
    }
    
    // Clear fields
    clearSearchInputs();
    onSearchSubjectTypeChange();
    
    // Reset table body
    const body = document.getElementById('bodySearchResults');
    if (body) {
        body.innerHTML = '';
    }
    
    // Hide results grid by default
    const gridWrapper = document.getElementById('searchResultGridWrapper');
    if (gridWrapper) gridWrapper.style.display = 'none';
    
    // Hide error
    const err = document.getElementById('searchErrorMsg');
    if (err) err.style.display = 'none';
    
    popup.classList.add('active');
}

function closeSearchPopup() {
    const popup = document.getElementById('popupSearchSubject');
    if (popup) popup.classList.remove('active');
}

function clearSearchInputs() {
    const inputs = ['searchPaperNoCCCD', 'searchTaxNo', 'searchPassportNo', 'searchResidencyCard', 'searchNameOther'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.value = '';
            el.classList.remove('is-invalid');
        }
    });
}

function onSearchSubjectTypeChange() {
    const type = document.getElementById('searchSubjectType').value;
    
    // Hide all
    const groups = {
        'cd_vn': 'searchGroupPaperNoCCCD',
        'tc_dn': 'searchGroupTaxNo',
        'nd_nn': 'searchGroupTaxNo',
        'nn_ngoai': 'searchGroupPassportNo',
        'cd_kq': 'searchGroupResidencyCard',
        'tc_khac': 'searchGroupNameOther'
    };
    
    Object.values(groups).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = 'none';
    });
    
    // Show active
    const activeId = groups[type];
    const activeEl = document.getElementById(activeId);
    if (activeEl) activeEl.style.display = 'block';
    
    // Clear error
    const err = document.getElementById('searchErrorMsg');
    if (err) err.style.display = 'none';
    
    // Hide grid when changing search type
    const gridWrapper = document.getElementById('searchResultGridWrapper');
    if (gridWrapper) gridWrapper.style.display = 'none';

    const thBirthDate = document.getElementById('searchColBirthDate');
    if (thBirthDate) {
        thBirthDate.style.display = type === 'cd_vn' ? 'table-cell' : 'none';
    }

    const thPassportCountry = document.getElementById('searchColPassportCountry');
    if (thPassportCountry) {
        thPassportCountry.style.display = type === 'nn_ngoai' ? 'table-cell' : 'none';
    }
}

function executeSubjectSearch() {
    const type = document.getElementById('searchSubjectType').value;
    const err = document.getElementById('searchErrorMsg');
    const gridWrapper = document.getElementById('searchResultGridWrapper');
    
    if (err) err.style.display = 'none';
    if (gridWrapper) gridWrapper.style.display = 'none';
    
    let query = '';
    let inputEl = null;
    
    if (type === 'cd_vn') {
        inputEl = document.getElementById('searchPaperNoCCCD');
    } else if (type === 'tc_dn' || type === 'nd_nn') {
        inputEl = document.getElementById('searchTaxNo');
    } else if (type === 'nn_ngoai') {
        inputEl = document.getElementById('searchPassportNo');
    } else if (type === 'cd_kq') {
        inputEl = document.getElementById('searchResidencyCard');
    } else if (type === 'tc_khac') {
        inputEl = document.getElementById('searchNameOther');
    }
    
    if (inputEl) {
        inputEl.classList.remove('is-invalid');
        query = inputEl.value.trim();
    }
    
    // Validation
    if (!query) {
        if (inputEl) inputEl.classList.add('is-invalid');
        if (err) {
            err.innerText = "Vui lòng nhập thông tin để tìm kiếm";
            err.style.display = 'block';
        }
        return;
    }
    
    if (type === 'cd_vn') {
        const digitsRegex = /^\d+$/;
        if (query.length !== 12 || !digitsRegex.test(query)) {
            if (inputEl) inputEl.classList.add('is-invalid');
            if (err) {
                err.innerText = "Số CMND/Căn cước công dân/Chứng minh quân đội không hợp lệ (phải gồm 12 chữ số)";
                err.style.display = 'block';
            }
            return;
        }
    }
    
    // Execute search
    const results = mockSubjectDB.filter(item => {
        if (item.type !== type) return false;
        
        if (type === 'tc_khac') {
            return item.name.toLowerCase().includes(query.toLowerCase());
        } else {
            return item.paperNo === query;
        }
    });
    
    const body = document.getElementById('bodySearchResults');
    if (!body) return;
    
    if (results.length > 0) {
        body.innerHTML = '';
        const showPassportCountry = (type === 'nn_ngoai');
        const showBirthDate = (type === 'cd_vn');
        const thBirthDate = document.getElementById('searchColBirthDate');
        if (thBirthDate) {
            thBirthDate.style.display = showBirthDate ? 'table-cell' : 'none';
        }
        const thPassport = document.getElementById('searchColPassportCountry');
        if (thPassport) {
            thPassport.style.display = showPassportCountry ? 'table-cell' : 'none';
        }
        results.forEach((item, idx) => {
            const tr = document.createElement('tr');
            
            // Find global index in mockSubjectDB to reference it
            const globalIdx = mockSubjectDB.findIndex(x => x === item);
            
            tr.innerHTML = `
                <td style="text-align: center; padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${idx + 1}</td>
                <td style="font-weight: 600; padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${item.name}</td>
                <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${item.paperNo || '-'}</td>
                <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color); display: ${showBirthDate ? 'table-cell' : 'none'};">${item.type === 'cd_vn' ? (item.birthDate || '-') : '-'}</td>
                <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color); display: ${showPassportCountry ? 'table-cell' : 'none'};">${item.type === 'nn_ngoai' ? (item.passportCountry || '-') : '-'}</td>
                <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${item.country || '-'}</td>
                <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${item.province || '-'}</td>
                <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${item.country === 'Việt Nam' ? (item.ward || '-') : '-'}</td>
                <td style="padding: 10px 12px; border-bottom: 1px solid var(--border-color);">${item.address || '-'}</td>
                <td style="text-align: center; padding: 10px 12px; border-bottom: 1px solid var(--border-color);">
                    <button type="button" class="btn btn-primary btn-sm" onclick="selectSubjectFromSearch(${globalIdx})" style="padding: 4px 10px; font-size: 12px; height: auto;">Chọn</button>
                </td>
            `;
            body.appendChild(tr);
        });
        
        if (gridWrapper) gridWrapper.style.display = 'block';
    } else {
        body.innerHTML = '';
        if (gridWrapper) gridWrapper.style.display = 'none';
        if (err) {
            err.innerText = "Kết quả tìm kiếm không tồn tại";
            err.style.display = 'block';
        }
    }
}

function selectSubjectFromSearch(idx) {
    const item = mockSubjectDB[idx];
    if (!item) return;
    
    if (searchTargetForm === 'securing') {
        const typeSelect = document.getElementById('secSubjectType');
        if (typeSelect) {
            typeSelect.value = item.type;
            handleSecuringSubjectTypeChange();
        }
        
        // Fill name
        if (item.type === 'cd_vn' || item.type === 'nn_ngoai' || item.type === 'cd_kq') {
            const el = document.getElementById('secFullName');
            if (el) el.value = item.name;
        } else if (item.type === 'tc_dn') {
            const el = document.getElementById('secOrgName');
            if (el) el.value = item.name;
        } else {
            const el = document.getElementById('secNameOther');
            if (el) el.value = item.name;
        }
        
        // Fill paper number
        if (item.type === 'cd_vn') {
            const el = document.getElementById('secPaperNoCCCD');
            if (el) el.value = item.paperNo;
            const birthDateEl = document.getElementById('secBirthDate');
            if (birthDateEl) birthDateEl.value = item.birthDate || '';
        } else if (item.type === 'nn_ngoai') {
            const el = document.getElementById('secPassportNo');
            if (el) el.value = item.paperNo;
            const cEl = document.getElementById('secPassportCountry');
            if (cEl) cEl.value = item.passportCountry || '';
        } else if (item.type === 'cd_kq') {
            const el = document.getElementById('secResidencyCard');
            if (el) el.value = item.paperNo;
        } else if (item.type === 'tc_dn' || item.type === 'nd_nn') {
            const el = document.getElementById('secTaxNo');
            if (el) el.value = item.paperNo;
        }
        
        // Fill address
        const countrySelect = document.getElementById('secCountry');
        if (countrySelect) {
            countrySelect.value = item.country || 'Việt Nam';
            countrySelect.dispatchEvent(new Event('change'));
            
            setTimeout(() => {
                const provinceSelect = document.getElementById('secProvince');
                if (provinceSelect) {
                    provinceSelect.value = item.province;
                }
                setWardValue('secWard', item.ward);
            }, 50);
        }
        
        const addressInput = document.getElementById('secAddress');
        if (addressInput) addressInput.value = item.address;
        
    } else if (searchTargetForm === 'secured') {
        const nameInput = document.getElementById('sedName');
        if (nameInput) nameInput.value = item.name;
        
        const countrySelect = document.getElementById('sedCountry');
        if (countrySelect) {
            countrySelect.value = item.country || 'Việt Nam';
            countrySelect.dispatchEvent(new Event('change'));
            
            setTimeout(() => {
                const provinceSelect = document.getElementById('sedProvince');
                if (provinceSelect) {
                    provinceSelect.value = item.province;
                }
                setWardValue('sedWard', item.ward);
            }, 50);
        }
        
        const addressInput = document.getElementById('sedAddress');
        if (addressInput) addressInput.value = item.address;
    }
    
    closeSearchPopup();
}

// Simulator Control Panel Scenario Manager for MH02
let activeSaveScenario = 'TH1';

function simTarget() {
    return soKhungList.find(a => !a.lockState) || soKhungList[0];
}

function setSaveScenario(scen) {
    activeSaveScenario = scen;
    document.querySelectorAll('.btn-save-sim').forEach(b => b.classList.remove('active'));
    const activeBtn = document.getElementById('btnSave' + scen);
    if (activeBtn) activeBtn.classList.add('active');

    if (scen === 'TH1') {
        // Normal success: restore baseline IDs and frame numbers
        c08Bypass = false;
        soKhungList.forEach((a, idx) => {
            if (a.frameNo === 'MISMATCH123' || a.frameNo === 'BLACKLIST123') {
                a.frameNo = 'TYT-VIOS-88992';
                a.type = 'oto';
                a.typeName = 'Ô tô';
                a.name = 'Xe ô tô con';
            }
        });
        // Remove paperNo blacklist
        baselineData.securingParties.forEach(p => {
            if (p.paperNo === '111111111111') p.paperNo = '001088012345';
        });
        renderSoKhungGrid();
    } else if (scen === 'TH2') {
        // C08 warning mismatch: frameNo MISMATCH123
        c08Bypass = false;
        if (soKhungList.length > 0) {
            simTarget().frameNo = 'MISMATCH123';
            simTarget().status = 'Sửa thông tin';
            renderSoKhungGrid();
        }
    } else if (scen === 'TH3') {
        // Blacklist Kê biên block: frameNo BLACKLIST123
        if (soKhungList.length > 0) {
            simTarget().frameNo = 'BLACKLIST123';
            simTarget().status = 'Sửa thông tin';
            renderSoKhungGrid();
        }
    } else if (scen === 'TH4') {
        // Out of jurisdiction block: type bds
        if (soKhungList.length > 0) {
            simTarget().type = 'bds';
            simTarget().typeName = 'Bất động sản';
            simTarget().name = 'Quyền sử dụng đất tại Hà Nội';
            simTarget().status = 'Sửa thông tin';
            renderSoKhungGrid();
        }
    }
}


/* ==========================================================================
   Kê khai nhiều chủ thể (Mẫu 01d1: "Trường hợp gồm nhiều người thì kê khai từng người")
   Khi khối Bên bảo đảm / Bên nhận bảo đảm đang mở khóa chỉnh sửa:
   - Biểu mẫu luôn mở để nhập; bấm THÊM VÀO DANH SÁCH thì biểu mẫu được làm trống để nhập người tiếp theo.
   - Không dùng nút "+ Thêm ..." và nút Đóng; nút Hủy chỉ hiện khi đang sửa một chủ thể.
   - Bấm TIẾP TỤC: thông tin đang nhập dở được tự thêm vào danh sách.
   ========================================================================== */
const KHOI_CHU_THE = [
    { card: 'cardSecuring', form: 'formSecuringParty', them: 'btnShowAddSecuring', dong: 'btnCloseSecuring', huy: 'btnCancelSecuring',
      luu: 'btnSaveSecuringNew', goiY: 'goiYNhieuSecuring', tieuDe: 'labelSecuringTitle',
      moThem: () => showAddSecuringForm(), dangSua: () => editSecuringIndex >= 0, luuNhanh: () => saveSecuringParty(false) },
    { card: 'cardSecured', form: 'formSecuredParty', them: 'btnShowAddSecured', dong: 'btnCloseSecured', huy: 'btnCancelSecured',
      luu: 'btnSaveSecuredNew', goiY: 'goiYNhieuSecured', tieuDe: 'labelSecuredTitle',
      moThem: () => showAddSecuredForm(), dangSua: () => editSecuredIndex >= 0, luuNhanh: () => saveSecuredParty(false) }
];
const khoiDangSua = (k) => document.getElementById(k.card)?.classList.contains('editable');

function capNhatNutChuThe(k) {
    const an = (id) => { const el = document.getElementById(id); if (el) el.style.display = 'none'; };
    an(k.them);
    an(k.dong);
    const huy = document.getElementById(k.huy);
    if (huy) huy.style.display = k.dangSua() ? 'inline-flex' : 'none';
    const goiY = document.getElementById(k.goiY);
    const tieuDe = document.getElementById(k.tieuDe);
    if (goiY) {
        const ten = (tieuDe?.innerText || '').trim();
        goiY.innerText = `Trường hợp có nhiều ${ten} thì kê khai từng người: nhập thông tin rồi bấm "THÊM VÀO DANH SÁCH", biểu mẫu được làm trống để nhập người tiếp theo. Thông tin đang nhập chưa thêm sẽ được tự thêm vào danh sách khi bấm TIẾP TỤC.`;
        goiY.style.display = khoiDangSua(k) ? 'block' : 'none';
    }
}

(function boc() {
    const boc1 = (ten, sau) => {
        const goc = window[ten];
        if (typeof goc !== 'function') return;
        window[ten] = function (...a) { const kq = goc.apply(this, a); sau(...a); return kq; };
    };
    // Mở khóa khối: mở ngay biểu mẫu trống
    boc1('toggleCardEditable', (cardId) => {
        const k = KHOI_CHU_THE.find(x => x.card === cardId);
        if (!k) return;
        if (khoiDangSua(k)) k.moThem();
        capNhatNutChuThe(k);
    });
    ['showAddSecuringForm', 'editSecuring', 'renderSecuringList'].forEach(f => boc1(f, () => capNhatNutChuThe(KHOI_CHU_THE[0])));
    ['showAddSecuredForm', 'editSecured', 'fillSelfAsSecured', 'renderSecuredList'].forEach(f => boc1(f, () => capNhatNutChuThe(KHOI_CHU_THE[1])));

    // Biểu mẫu bị đóng (sau khi thêm/cập nhật thành công, hoặc bấm Hủy) trong lúc khối đang mở khóa: mở lại ở trạng thái thêm mới
    document.addEventListener('DOMContentLoaded', () => {
        KHOI_CHU_THE.forEach(k => {
            const form = document.getElementById(k.form);
            if (!form) return;
            new MutationObserver(() => {
                if (form.style.display === 'none' && khoiDangSua(k)) k.moThem();
            }).observe(form, { attributes: true, attributeFilter: ['style'] });
            const tieuDe = document.getElementById(k.tieuDe);
            if (tieuDe) new MutationObserver(() => capNhatNutChuThe(k)).observe(tieuDe, { childList: true, characterData: true, subtree: true });
            capNhatNutChuThe(k);
        });
    });

    // TIẾP TỤC: tự thêm thông tin đang nhập dở vào danh sách trước khi kiểm tra
    const gocTiepTuc = window.proceedToReview;
    if (typeof gocTiepTuc === 'function') {
        window.proceedToReview = function (...a) {
            for (const k of KHOI_CHU_THE) {
                const form = document.getElementById(k.form);
                if (!form || form.style.display === 'none' || !khoiDangSua(k)) continue;
                const coDuLieu = Array.from(form.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]), textarea'))
                    .some(i => i.offsetParent && i.value.trim());
                if (!coDuLieu) continue;
                if (k.dangSua()) document.getElementById(k.luu.replace('SaveSecuringNew', 'UpdateSecuring').replace('SaveSecuredNew', 'UpdateSecured'))?.click();
                else k.luuNhanh();
                const loi = form.querySelector('.is-invalid');
                if (loi) {
                    loi.scrollIntoView({ block: 'center' });
                    loi.focus();
                    return;
                }
            }
            return gocTiepTuc.apply(this, a);
        };
    }
})();
