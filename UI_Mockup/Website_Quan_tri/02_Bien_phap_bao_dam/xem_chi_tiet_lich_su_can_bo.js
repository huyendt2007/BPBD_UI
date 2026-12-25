/**
 * UC035 - Xem chi tiết Hồ sơ lịch sử (UCPS003)
 * Logic xử lý hiển thị Timeline đa phiên bản, bộ lọc nâng cao, phân trang và so sánh biến động chi tiết (Diff Viewer).
 */

document.addEventListener('DOMContentLoaded', function () {
    // DOM Elements - Sidebar
    const timelineContainer = document.getElementById('timelineContainer');
    const timelineSearchInput = document.getElementById('timelineSearchInput');
    const filterRegistrationCase = document.getElementById('filterRegistrationCase');
    const filterFromDate = document.getElementById('filterFromDate');
    const filterToDate = document.getElementById('filterToDate');
    const btnSearchTimeline = document.getElementById('btnSearchTimeline');
    const btnClearTimelineFilters = document.getElementById('btnClearTimelineFilters');

    if (filterFromDate) filterFromDate.value = '';
    if (filterToDate) filterToDate.value = '';
    const btnLoadMoreTimeline = document.getElementById('btnLoadMoreTimeline');
    const btnCollapseTimeline = document.getElementById('btnCollapseTimeline');
    const timelineMoreBtnContainer = document.getElementById('timelineMoreBtnContainer');

    // DOM Elements - Main detail panel headers
    const currentVersionTitle = document.getElementById('currentVersionTitle');
    const currentVersionSubtitle = document.getElementById('currentVersionSubtitle');
    const diffToggle = document.getElementById('diffToggle');
    const btnBackToSearch = document.getElementById('btnBackToSearch');
    const viewBanner = document.getElementById('viewBanner');
    const downloadToast = document.getElementById('downloadToast');
    const toastFilename = document.getElementById('toastFilename');

    // Section Grids
    const registrantInfoGrid = document.getElementById('registrantInfoGrid');
    const registrantInfoEmpty = document.getElementById('registrantInfoEmpty');
    const originalReferenceGrid = document.getElementById('originalReferenceGrid');
    const originalReferenceEmpty = document.getElementById('originalReferenceEmpty');
    const generalInfoGrid = document.getElementById('generalInfoGrid');
    const generalInfoEmpty = document.getElementById('generalInfoEmpty');
    
    const securingPartiesTableBody = document.getElementById('securingPartiesTableBody');
    const securingPartiesEmpty = document.getElementById('securingPartiesEmpty');
    const securedPartiesTableBody = document.getElementById('securedPartiesTableBody');
    const securedPartiesEmpty = document.getElementById('securedPartiesEmpty');
    const assetsTableBody = document.getElementById('assetsTableBody');
    const assetTypeSections = document.getElementById('assetTypeSections');
    const assetsEmpty = document.getElementById('assetsEmpty');
    const securingPartiesTitleLabel = document.getElementById('securingPartiesTitleLabel');
    const securedPartiesTitleLabel = document.getElementById('securedPartiesTitleLabel');

    // Section wrappers
    const sectionSummaryOfChanges = document.getElementById('sectionSummaryOfChanges');
    const summaryTableBody = document.getElementById('summaryTableBody');
    
    const sectionRegistrantInfo = document.getElementById('sectionRegistrantInfo');
    const sectionOriginalReference = document.getElementById('sectionOriginalReference');
    const sectionGeneralInfo = document.getElementById('sectionGeneralInfo');
    const sectionSecuringParties = document.getElementById('sectionSecuringParties');
    const sectionSecuredParties = document.getElementById('sectionSecuredParties');
    const sectionAssets = document.getElementById('sectionAssets');
    
    // Conditional Special Sections
    const sectionDeRegistration = document.getElementById('sectionDeRegistration');
    const deRegDateVal = document.getElementById('deRegDateVal');
    const deRegRequesterVal = document.getElementById('deRegRequesterVal');
    const deRegBasisVal = document.getElementById('deRegBasisVal');
    const btnDownloadDeRegPdf = document.getElementById('btnDownloadDeRegPdf');

    const sectionCancelRegistration = document.getElementById('sectionCancelRegistration');
    const cancelDateVal = document.getElementById('cancelDateVal');
    const cancelRequesterVal = document.getElementById('cancelRequesterVal');
    const cancelOfficerVal = document.getElementById('cancelOfficerVal');
    const cancelLeaderVal = document.getElementById('cancelLeaderVal');
    const cancelTypeVal = document.getElementById('cancelTypeVal');
    const cancelBasisVal = document.getElementById('cancelBasisVal');
    const cancelDocVal = document.getElementById('cancelDocVal');
    const btnDownloadCancelPdf = document.getElementById('btnDownloadCancelPdf');

    const sectionRestoreRegistration = document.getElementById('sectionRestoreRegistration');
    const restoreDateVal = document.getElementById('restoreDateVal');
    const restoreRequesterVal = document.getElementById('restoreRequesterVal');
    const restoreOfficerVal = document.getElementById('restoreOfficerVal');
    const restoreLeaderVal = document.getElementById('restoreLeaderVal');
    const restoreBasisVal = document.getElementById('restoreBasisVal');
    const btnDownloadRestorePdf = document.getElementById('btnDownloadRestorePdf');

    const sectionEditInfo = document.getElementById('sectionEditInfo');
    const editDateVal = document.getElementById('editDateVal');
    const editRequesterVal = document.getElementById('editRequesterVal');
    const editOfficerVal = document.getElementById('editOfficerVal');
    const editLeaderVal = document.getElementById('editLeaderVal');
    const btnDownloadEditPdf = document.getElementById('btnDownloadEditPdf');

    const sectionRejectionInfo = document.getElementById('sectionRejectionInfo');
    const rejectDateVal = document.getElementById('rejectDateVal');
    const rejectReasonVal = document.getElementById('rejectReasonVal');
    const rejectDocVal = document.getElementById('rejectDocVal');

    // --- MOCK DATA ---
    // Universal data representing all system changes.
    // Versions go from oldest (v1) to newest (v8).

    // v1: Đăng ký lần đầu (Gốc)
    const v1 = {
        version: 1,
        label: "Đăng ký gốc",
        badgeClass: "badge-initial",
        title: "Đăng ký lần đầu (Gốc)",
        statusText: "Hoàn thành",
        date: "05/01/2026 08:00:00",
        regCode: "BD-2026-001",
        description: "Đăng ký biện pháp bảo đảm lần đầu bằng 02 phương tiện ô tô",
        data: {
            registrantName: "Công ty Cổ phần Vận tải biển Đông",
            registrantAddress: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giấy_DN_BienDong.pdf",
            regCase: "Đăng ký lần đầu",
            firstRegNo: "BD-2026-001",
            firstRegDate: "05/01/2026 08:00:00",
            viewOriginalDoc: "GCN_Goc_BD-2026-001.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "TC-2026-01",
            contractDate: "04/01/2026",
            loanValue: "1.500.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_vn",
                    typeName: "Tổ chức trong nước",
                    name: "Công ty Cổ phần Vận tải biển Đông",
                    paperNo: "0102030405",
                    address: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
                    address: "Số 198 Trần Quang Khải, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Camry 2.5Q, Màu đen",
                    frameNo: "CAMRY-88992211",
                    engineNo: "ENG-2AR-998811",
                    plateNo: "30H-123.45",
                    status: "Đang bảo đảm"
                },
                {
                    id: 2,
                    typeName: "Tàu cá; phương tiện giao thông đường thủy nội địa, đường sắt, hoặc chuyên dùng",
                    name: "Tàu cá vỏ gỗ Yamaha 200HP",
                    brandColor: "Công suất 150CV, Trắng xanh",
                    frameNo: "TC-9988-VN",
                    engineNo: "ENG-YAM-55331",
                    plateNo: "QB-90827-TS",
                    status: "Đang bảo đảm"
                },
                {
                    id: 3,
                    typeName: "Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản",
                    name: "Quyền đòi nợ trị giá 2.000.000.000 VNĐ",
                    brandColor: "Phát sinh từ Hợp đồng mua bán số 01/2026/HĐMB đối với Công ty ABC",
                    frameNo: "QTD-2026-001",
                    engineNo: "-",
                    plateNo: "-",
                    status: "Đang bảo đảm"
                },
                {
                    id: 4,
                    typeName: "Cây hằng năm, công trình tạm",
                    name: "Vườn cây cao su đang thu hoạch",
                    brandColor: "Diện tích 5ha tại Nông trường Bình Phước",
                    frameNo: "VCCS-2026-88",
                    engineNo: "-",
                    plateNo: "-",
                    status: "Đang bảo đảm"
                },
                {
                    id: 5,
                    typeName: "Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ",
                    name: "Kho hàng hạt tiêu xuất khẩu",
                    brandColor: "Khối lượng 50 tấn tại Cảng Hải Phòng",
                    frameNo: "HT-50T-HP",
                    engineNo: "-",
                    plateNo: "-",
                    status: "Đang bảo đảm"
                },
                {
                    id: 6,
                    typeName: "Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung",
                    name: "50.000 cổ phiếu tự do chuyển nhượng",
                    brandColor: "Mã HBC của Công ty Cổ phần Xây dựng Hòa Bình",
                    frameNo: "CP-HBC-50K",
                    engineNo: "-",
                    plateNo: "-",
                    status: "Đang bảo đảm"
                },
                {
                    id: 7,
                    typeName: "Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ,...)",
                    name: "Dây chuyền sản xuất sợi cotton Rieter",
                    brandColor: "Nhập khẩu Thụy Sĩ mới 100%, Model 2025",
                    frameNo: "DC-RIETER-09",
                    engineNo: "ENG-RIET-01",
                    plateNo: "-",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    // v2: Đăng ký thay đổi lần 1 (Sửa thông tin hợp đồng, thêm bên bảo đảm, thêm tài sản)
    const v2 = {
        version: 2,
        label: "Thay đổi lần 1",
        badgeClass: "badge-change",
        title: "Đăng ký thay đổi lần 1",
        statusText: "Hoàn thành",
        date: "12/02/2026 10:15:30",
        regCode: "BD-2026-001-TD01",
        description: "Bổ sung bên thế chấp, thay đổi giá trị khoản vay lên 2.5 tỷ và thêm 01 ô tô",
        data: {
            registrantName: "Công ty Cổ phần Vận tải biển Đông",
            registrantAddress: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giấy_DN_BienDong.pdf",
            regCase: "Đăng ký thay đổi",
            firstRegNo: "BD-2026-001",
            firstRegDate: "05/01/2026 08:00:00",
            viewOriginalDoc: "GCN_Goc_BD-2026-001.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "TC-2026-01-SĐ01",
            contractDate: "10/02/2026",
            loanValue: "2.500.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_vn",
                    typeName: "Tổ chức trong nước",
                    name: "Công ty Cổ phần Vận tải biển Đông",
                    paperNo: "0102030405",
                    address: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                },
                {
                    type: "cd_vn",
                    typeName: "Công dân Việt Nam",
                    name: "Trần Văn An",
                    paperNo: "001085006789",
                    address: "Số 45 Hàng Bài, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
                    status: "Bổ sung mới"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
                    address: "Số 198 Trần Quang Khải, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Camry 2.5Q, Màu đen",
                    frameNo: "CAMRY-88992211",
                    engineNo: "ENG-2AR-998811",
                    plateNo: "30H-123.45",
                    status: "Đang bảo đảm"
                },
                {
                    id: 2,
                    typeName: "Tàu cá; phương tiện giao thông đường thủy nội địa, đường sắt, hoặc chuyên dùng",
                    name: "Xe tải ben 5 tấn",
                    brandColor: "Hyundai HD120, Màu xanh",
                    frameNo: "HYU-BEN-771122",
                    engineNo: "ENG-D6GA-88221",
                    plateNo: "29C-567.89",
                    status: "Đang bảo đảm"
                },
                {
                    id: 3,
                    typeName: "Các động sản khác (Tiền, giấy tờ có giá, hàng tiêu dùng, nguyên nhiên vật liệu...)",
                    name: "Xe ô tô bán tải",
                    brandColor: "Ford Ranger Wildtrak, Màu cam",
                    frameNo: "RAN-FOR-554433",
                    engineNo: "ENG-BIO-112233",
                    plateNo: "29H-987.65",
                    status: "Bổ sung mới"
                }
            ]
        }
    };

    // v3: Đăng ký thay đổi lần 2 - BỊ TỪ CHỐI
    const v3 = {
        version: 3,
        label: "Thay đổi lần 2",
        badgeClass: "badge-change",
        title: "Đăng ký thay đổi lần 2",
        statusText: "Bị từ chối",
        date: "05/03/2026 14:20:00",
        regCode: "BD-2026-001-TD02",
        description: "Yêu cầu thay đổi tài sản bảo đảm bị từ chối do hồ sơ thiếu chữ ký hợp lệ của Bên thế chấp Trần Văn An",
        data: {
            hasRejection: true,
            rejectDate: "05/03/2026 14:20:00",
            rejectReason: "Hồ sơ điện tử tải lên thiếu chữ ký số hợp lệ của Bên thế chấp bổ sung Trần Văn An. Yêu cầu nộp lại hồ sơ ký số đầy đủ của các bên tham gia giao dịch thế chấp.",
            rejectNoticePdf: "Thong_bao_tu_choi_BD-2026-001-TD02.pdf",

            registrantName: "Công ty Cổ phần Vận tải biển Đông",
            registrantAddress: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giấy_DN_BienDong.pdf",
            regCase: "Đăng ký thay đổi",
            firstRegNo: "BD-2026-001",
            firstRegDate: "05/01/2026 08:00:00",
            viewOriginalDoc: "GCN_Goc_BD-2026-001.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "TC-2026-01-SĐ02",
            contractDate: "02/03/2026",
            loanValue: "2.500.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_vn",
                    typeName: "Tổ chức trong nước",
                    name: "Công ty Cổ phần Vận tải biển Đông",
                    paperNo: "0102030405",
                    address: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                },
                {
                    type: "cd_vn",
                    typeName: "Công dân Việt Nam",
                    name: "Trần Văn An",
                    paperNo: "001085006789",
                    address: "Số 45 Hàng Bài, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
                    address: "Số 198 Trần Quang Khải, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Camry 2.5Q, Màu đỏ", // Sửa thông tin
                    prevBrandColor: "Toyota Camry 2.5Q, Màu đen",
                    frameNo: "CAMRY-88992211",
                    engineNo: "ENG-2AR-998811",
                    plateNo: "30H-123.45",
                    status: "Sửa thông tin"
                },
                {
                    id: 2,
                    typeName: "Tàu cá; phương tiện giao thông đường thủy nội địa, đường sắt, hoặc chuyên dùng",
                    name: "Xe tải ben 5 tấn",
                    brandColor: "Hyundai HD120, Màu xanh",
                    frameNo: "HYU-BEN-771122",
                    engineNo: "ENG-D6GA-88221",
                    plateNo: "29C-567.89",
                    status: "Đang bảo đảm"
                },
                {
                    id: 3,
                    typeName: "Các động sản khác (Tiền, giấy tờ có giá, hàng tiêu dùng, nguyên nhiên vật liệu...)",
                    name: "Xe ô tô bán tải",
                    brandColor: "Ford Ranger Wildtrak, Màu cam",
                    frameNo: "RAN-FOR-554433",
                    engineNo: "ENG-BIO-112233",
                    plateNo: "29H-987.65",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    // v4: Chỉnh lý thông tin (Sửa địa chỉ Trần Văn An và sửa màu sơn Toyota Camry)
    const v4 = {
        version: 4,
        label: "Chỉnh lý",
        badgeClass: "badge-change",
        title: "Chỉnh lý thông tin",
        statusText: "Hoàn thành",
        date: "15/03/2026 15:40:00",
        regCode: "BD-2026-001-CL01",
        description: "Chỉnh lý địa chỉ Bên thế chấp Trần Văn An và màu sơn của xe Toyota Camry",
        data: {
            hasEditInfo: true,
            editDate: "15/03/2026 15:40:00",
            editRequester: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
            editOfficer: "Lê Thị Thu Trang (Đăng ký viên trung tâm)",
            editLeader: "Trần Quốc Vương (Phó Giám đốc Cục)",
            editNoticePdf: "Thong_bao_chinh_ly_BD-2026-001-CL01.pdf",

            registrantName: "Công ty Cổ phần Vận tải biển Đông",
            registrantAddress: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giấy_DN_BienDong.pdf",
            regCase: "Chỉnh lý thông tin",
            firstRegNo: "BD-2026-001",
            firstRegDate: "05/01/2026 08:00:00",
            viewOriginalDoc: "GCN_Goc_BD-2026-001.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "TC-2026-01-SĐ01",
            contractDate: "10/02/2026",
            loanValue: "2.500.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_vn",
                    typeName: "Tổ chức trong nước",
                    name: "Công ty Cổ phần Vận tải biển Đông",
                    paperNo: "0102030405",
                    address: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                },
                {
                    type: "cd_vn",
                    typeName: "Công dân Việt Nam",
                    name: "Trần Văn An",
                    paperNo: "001085006789",
                    address: "Số 99 Lê Duẩn, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam", // Sửa thông tin
                    prevAddress: "Số 45 Hàng Bài, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
                    status: "Sửa thông tin"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
                    address: "Số 198 Trần Quang Khải, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Camry 2.5Q, Màu đỏ", // Sửa thông tin
                    prevBrandColor: "Toyota Camry 2.5Q, Màu đen",
                    frameNo: "CAMRY-88992211",
                    engineNo: "ENG-2AR-998811",
                    plateNo: "30H-123.45",
                    status: "Sửa thông tin"
                },
                {
                    id: 2,
                    typeName: "Tàu cá; phương tiện giao thông đường thủy nội địa, đường sắt, hoặc chuyên dùng",
                    name: "Xe tải ben 5 tấn",
                    brandColor: "Hyundai HD120, Màu xanh",
                    frameNo: "HYU-BEN-771122",
                    engineNo: "ENG-D6GA-88221",
                    plateNo: "29C-567.89",
                    status: "Đang bảo đảm"
                },
                {
                    id: 3,
                    typeName: "Các động sản khác (Tiền, giấy tờ có giá, hàng tiêu dùng, nguyên nhiên vật liệu...)",
                    name: "Xe ô tô bán tải",
                    brandColor: "Ford Ranger Wildtrak, Màu cam",
                    frameNo: "RAN-FOR-554433",
                    engineNo: "ENG-BIO-112233",
                    plateNo: "29H-987.65",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    // v6: Hủy đăng ký (Hủy một phần tài sản Ford Ranger theo Bản án Tòa án)
    const v6 = {
        version: 6,
        label: "Hủy đăng ký",
        badgeClass: "badge-removed",
        title: "Hủy đăng ký",
        statusText: "Hoàn thành",
        date: "10/04/2026 14:00:00",
        regCode: "BD-2026-001-HD01",
        description: "Hủy đăng ký một phần đối với xe ô tô bán tải Ford Ranger theo quyết định của Tòa án nhân dân TP Hà Nội",
        data: {
            hasCancelReg: true,
            cancelDate: "10/04/2026 14:00:00",
            cancelRequester: "Cục Thi hành án dân sự TP Hà Nội",
            cancelOfficer: "Phạm Minh Hoàng (Đăng ký viên thụ lý)",
            cancelLeader: "Nguyễn Văn Thanh (Cục trưởng)",
            cancelType: "Hủy đăng ký một phần (Hủy đăng ký đối với xe Ford Ranger)",
            cancelBasis: "Khoản 1 Điều 21 Nghị định 99/2022/NĐ-CP (Bản án, quyết định của Tòa án có hiệu lực pháp luật)",
            cancelDoc: "Ban_An_102_TANDHN.pdf",
            cancelNoticePdf: "Thong_bao_huy_dang_ky_BD-2026-001-HD01.pdf",

            registrantName: "Công ty Cổ phần Vận tải biển Đông",
            registrantAddress: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giấy_DN_BienDong.pdf",
            regCase: "Hủy đăng ký",
            firstRegNo: "BD-2026-001",
            firstRegDate: "05/01/2026 08:00:00",
            viewOriginalDoc: "GCN_Goc_BD-2026-001.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "TC-2026-01-SĐ01",
            contractDate: "10/02/2026",
            loanValue: "2.500.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_vn",
                    typeName: "Tổ chức trong nước",
                    name: "Công ty Cổ phần Vận tải biển Đông",
                    paperNo: "0102030405",
                    address: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                },
                {
                    type: "cd_vn",
                    typeName: "Công dân Việt Nam",
                    name: "Trần Văn An",
                    paperNo: "001085006789",
                    address: "Số 99 Lê Duẩn, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
                    address: "Số 198 Trần Quang Khải, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Camry 2.5Q, Màu đỏ",
                    frameNo: "CAMRY-88992211",
                    engineNo: "ENG-2AR-998811",
                    plateNo: "30H-123.45",
                    status: "Đang bảo đảm"
                },
                {
                    id: 2,
                    typeName: "Tàu cá; phương tiện giao thông đường thủy nội địa, đường sắt, hoặc chuyên dùng",
                    name: "Xe tải ben 5 tấn",
                    brandColor: "Hyundai HD120, Màu xanh",
                    frameNo: "HYU-BEN-771122",
                    engineNo: "ENG-D6GA-88221",
                    plateNo: "29C-567.89",
                    status: "Đang bảo đảm"
                },
                {
                    id: 3,
                    typeName: "Các động sản khác (Tiền, giấy tờ có giá, hàng tiêu dùng, nguyên nhiên vật liệu...)",
                    name: "Xe ô tô bán tải",
                    brandColor: "Ford Ranger Wildtrak, Màu cam",
                    frameNo: "RAN-FOR-554433",
                    engineNo: "ENG-BIO-112233",
                    plateNo: "29H-987.65",
                    status: "Đã hủy" // Hủy tài sản này
                }
            ]
        }
    };

    // v7: Khôi phục hủy đăng ký (Khôi phục lại xe Ford Ranger)
    const v7 = {
        version: 7,
        label: "Khôi phục hủy",
        badgeClass: "badge-initial",
        title: "Khôi phục Hủy đăng ký",
        statusText: "Hoàn thành",
        date: "25/04/2026 11:15:00",
        regCode: "BD-2026-001-KF01",
        description: "Khôi phục hiệu lực đăng ký đối với xe Ford Ranger theo Quyết định kháng nghị Giám đốc thẩm",
        data: {
            hasRestoreReg: true,
            restoreDate: "25/04/2026 11:15:00",
            restoreRequester: "Viện Kiểm sát Nhân dân Tối cao",
            restoreOfficer: "Phạm Minh Hoàng (Đăng ký viên thụ lý)",
            restoreLeader: "Nguyễn Văn Thanh (Cục trưởng)",
            restoreBasis: "Quyết định kháng nghị Giám đốc thẩm số 05/QĐ-VKSNDTC của Viện kiểm sát nhân dân tối cao",
            restoreNoticePdf: "Thong_bao_khoi_phuc_BD-2026-001-KF01.pdf",

            registrantName: "Công ty Cổ phần Vận tải biển Đông",
            registrantAddress: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giấy_DN_BienDong.pdf",
            regCase: "Khôi phục hủy đăng ký",
            firstRegNo: "BD-2026-001",
            firstRegDate: "05/01/2026 08:00:00",
            viewOriginalDoc: "GCN_Goc_BD-2026-001.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "TC-2026-01-SĐ01",
            contractDate: "10/02/2026",
            loanValue: "2.500.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_vn",
                    typeName: "Tổ chức trong nước",
                    name: "Công ty Cổ phần Vận tải biển Đông",
                    paperNo: "0102030405",
                    address: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                },
                {
                    type: "cd_vn",
                    typeName: "Công dân Việt Nam",
                    name: "Trần Văn An",
                    paperNo: "001085006789",
                    address: "Số 99 Lê Duẩn, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
                    address: "Số 198 Trần Quang Khải, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Camry 2.5Q, Màu đỏ",
                    frameNo: "CAMRY-88992211",
                    engineNo: "ENG-2AR-998811",
                    plateNo: "30H-123.45",
                    status: "Đang bảo đảm"
                },
                {
                    id: 2,
                    typeName: "Tàu cá; phương tiện giao thông đường thủy nội địa, đường sắt, hoặc chuyên dùng",
                    name: "Xe tải ben 5 tấn",
                    brandColor: "Hyundai HD120, Màu xanh",
                    frameNo: "HYU-BEN-771122",
                    engineNo: "ENG-D6GA-88221",
                    plateNo: "29C-567.89",
                    status: "Đang bảo đảm"
                },
                {
                    id: 3,
                    typeName: "Các động sản khác (Tiền, giấy tờ có giá, hàng tiêu dùng, nguyên nhiên vật liệu...)",
                    name: "Xe ô tô bán tải",
                    brandColor: "Ford Ranger Wildtrak, Màu cam",
                    frameNo: "RAN-FOR-554433",
                    engineNo: "ENG-BIO-112233",
                    plateNo: "29H-987.65",
                    status: "Đang bảo đảm" // Khôi phục lại trạng thái đang bảo đảm
                }
            ]
        }
    };

    // v8: Xóa đăng ký (Xóa toàn phần giải chấp)
    const v8 = {
        version: 8,
        label: "Xóa đăng ký",
        badgeClass: "badge-removed",
        title: "Xóa đăng ký",
        statusText: "Hoàn thành",
        date: "15/05/2026 16:30:00",
        regCode: "BD-2026-001-XD01",
        description: "Xóa đăng ký toàn bộ biện pháp bảo đảm do đã hoàn thành nghĩa vụ trả nợ",
        data: {
            hasDeRegistration: true,
            deRegDate: "15/05/2026 16:30:00",
            deRegRequester: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
            deRegBasis: "Khoản 1 Điều 21 Nghị định 99/2022/NĐ-CP (Các bên thỏa thuận xóa đăng ký biện pháp bảo đảm)",
            deRegNoticePdf: "Thong_bao_xoa_dang_ky_BD-2026-001-XD01.pdf",

            registrantName: "Công ty Cổ phần Vận tải biển Đông",
            registrantAddress: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giấy_DN_BienDong.pdf",
            regCase: "Xóa đăng ký",
            firstRegNo: "BD-2026-001",
            firstRegDate: "05/01/2026 08:00:00",
            viewOriginalDoc: "GCN_Goc_BD-2026-001.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "TC-2026-01-SĐ01",
            contractDate: "10/02/2026",
            loanValue: "2.500.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_vn",
                    typeName: "Tổ chức trong nước",
                    name: "Công ty Cổ phần Vận tải biển Đông",
                    paperNo: "0102030405",
                    address: "Số 12 Cát Linh, Phường Đống Đa, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                },
                {
                    type: "cd_vn",
                    typeName: "Công dân Việt Nam",
                    name: "Trần Văn An",
                    paperNo: "001085006789",
                    address: "Số 99 Lê Duẩn, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "Ngân hàng TMCP Ngoại thương Việt Nam (VCB) - Chi nhánh Hà Nội",
                    address: "Số 198 Trần Quang Khải, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Camry 2.5Q, Màu đỏ",
                    frameNo: "CAMRY-88992211",
                    engineNo: "ENG-2AR-998811",
                    plateNo: "30H-123.45",
                    status: "Đã giải chấp" // Giải chấp toàn bộ
                },
                {
                    id: 2,
                    typeName: "Tàu cá; phương tiện giao thông đường thủy nội địa, đường sắt, hoặc chuyên dùng",
                    name: "Xe tải ben 5 tấn",
                    brandColor: "Hyundai HD120, Màu xanh",
                    frameNo: "HYU-BEN-771122",
                    engineNo: "ENG-D6GA-88221",
                    plateNo: "29C-567.89",
                    status: "Đã giải chấp"
                },
                {
                    id: 3,
                    typeName: "Các động sản khác (Tiền, giấy tờ có giá, hàng tiêu dùng, nguyên nhiên vật liệu...)",
                    name: "Xe ô tô bán tải",
                    brandColor: "Ford Ranger Wildtrak, Màu cam",
                    frameNo: "RAN-FOR-554433",
                    engineNo: "ENG-BIO-112233",
                    plateNo: "29H-987.65",
                    status: "Đã giải chấp"
                }
            ]
        }
    };

    // === NEW MOCK DATA FOR USER DOSSIERS ===
    
    // Dossier 1505156435: Nguyễn Văn Nam
    const h35_v1 = {
        version: 1,
        label: "Đăng ký gốc",
        badgeClass: "badge-initial",
        title: "Đăng ký lần đầu (Gốc)",
        date: "05/06/2026 09:00:00",
        regCode: "1505156435",
        description: "Đăng ký biện pháp bảo đảm lần đầu bằng 01 phương tiện ô tô Toyota Vios",
        data: {
            registrantName: "Nguyễn Văn Nam",
            registrantAddress: "Số 15 Phố Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giay_dang_ky_1505156435.pdf",
            regCase: "Đăng ký lần đầu",
            firstRegNo: "1505156435",
            firstRegDate: "05/06/2026 09:00:00",
            viewOriginalDoc: "GCN_Goc_1505156435.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "HĐTC-FPT/2026/01",
            contractDate: "13/05/2026",
            loanValue: "500.000.000 VNĐ",
            scale: "Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "cd_vn",
                    typeName: "Công dân Việt Nam",
                    name: "Nguyễn Văn Nam",
                    paperNo: "001092008421",
                    address: "Số 15 Phố Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "NGÂN HÀNG TMCP FPT (FPT BANK)",
                    address: "Số 17 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Vios màu đen",
                    frameNo: "TYT-VIOS-88992",
                    engineNo: "ENG-2AR-55667",
                    plateNo: "30H-123.45",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    const h35_v2 = {
        version: 2,
        label: "Thay đổi 1",
        badgeClass: "badge-change",
        title: "Thay đổi nội dung đăng ký lần 1",
        statusText: "Hoàn thành",
        date: "01/06/2026 15:30:45",
        regCode: "1505156436",
        description: "Thay đổi thông tin hợp đồng thế chấp tăng hạn mức khoản vay lên 800.000.000 VNĐ",
        data: JSON.parse(JSON.stringify(h35_v1.data))
    };
    h35_v2.data.contractNo = "HĐTC-FPT/2026/01-SĐBS1";
    h35_v2.data.loanValue = "800.000.000 VNĐ";
    h35_v2.data.modifiedFields = {
        loanValue: { old: "500.000.000 VNĐ" }
    };

    const h35_v3 = {
        version: 3,
        label: "Xóa đăng ký",
        badgeClass: "badge-removed",
        title: "Xóa đăng ký",
        statusText: "Hoàn thành",
        date: "10/06/2026 11:20:10",
        regCode: "1505156437",
        description: "Xóa đăng ký toàn bộ biện pháp bảo đảm do hoàn thành nghĩa vụ trả nợ",
        data: JSON.parse(JSON.stringify(h35_v2.data))
    };
    h35_v3.data.hasDeRegistration = true;
    h35_v3.data.deRegDate = "10/06/2026 11:20:10";
    h35_v3.data.deRegRequester = "NGÂN HÀNG TMCP FPT (FPT BANK)";
    h35_v3.data.deRegBasis = "Khoản 1 Điều 21 Nghị định 99/2022/NĐ-CP (Các bên thỏa thuận xóa đăng ký biện pháp bảo đảm)";
    h35_v3.data.assets[0].status = "Đã giải chấp";

    // Dossier 1505156438: Công ty TNHH Hải Nam
    const h38_v1 = {
        version: 1,
        label: "Đăng ký gốc",
        badgeClass: "badge-initial",
        title: "Đăng ký lần đầu (Gốc)",
        date: "10/06/2026 11:20:00",
        regCode: "1505156438",
        description: "Đăng ký biện pháp bảo đảm lần đầu xe ô tô tải Hyundai Porter",
        data: {
            registrantName: "Công ty TNHH Hải Nam",
            registrantAddress: "Số 25 Trần Hưng Đạo, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Giay_dang_ky_1505156438.pdf",
            regCase: "Đăng ký lần đầu",
            firstRegNo: "1505156438",
            firstRegDate: "10/06/2026 11:20:00",
            viewOriginalDoc: "GCN_Goc_1505156438.pdf",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "HĐTC-HN/2026/02",
            contractDate: "14/06/2026",
            loanValue: "1.200.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 10 đến 299 nhân viên",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_vn",
                    typeName: "Tổ chức trong nước",
                    name: "Công ty TNHH Hải Nam",
                    paperNo: "0102030405",
                    address: "Số 25 Trần Hưng Đạo, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "NGÂN HÀNG TMCP FPT (FPT BANK)",
                    address: "Số 17 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe tải",
                    brandColor: "Hyundai Porter màu xanh",
                    frameNo: "ĐK-99882-HP",
                    engineNo: "ENG-HYU-882",
                    plateNo: "29C-888.88",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    const h38_v2 = {
        version: 2,
        label: "Thông báo xử lý",
        badgeClass: "badge-change",
        title: "Đăng ký thông báo xử lý tài sản bảo đảm",
        statusText: "Hoàn thành",
        date: "17/06/2026 09:15:30",
        regCode: "1505156439",
        description: "Đăng ký thông báo xử lý tài sản bảo đảm do Bên bảo đảm vi phạm nghĩa vụ thanh toán",
        data: JSON.parse(JSON.stringify(h38_v1.data))
    };
    h38_v2.data.hasEditInfo = true;
    h38_v2.data.editDate = "17/06/2026 09:15:30";
    h38_v2.data.editRequester = "NGÂN HÀNG TMCP FPT (FPT BANK)";
    h38_v2.data.editOfficer = "Lê Anh Tuấn (Chuyên viên xử lý nợ)";
    h38_v2.data.editLeader = "Trần Quốc Khánh (Trưởng phòng giao dịch)";
    h38_v2.data.assets[0].status = "Đang xử lý tài sản";

    // Dossier 1505156440: John Smith
    const h40_v1 = {
        version: 1,
        label: "Đăng ký gốc",
        badgeClass: "badge-initial",
        title: "Đăng ký lần đầu (Gốc)",
        date: "21/06/2026 09:30:00",
        regCode: "1505156440",
        description: "Đăng ký biện pháp bảo đảm lần đầu xe ô tô Toyota Camry",
        data: {
            registrantName: "John Smith",
            registrantAddress: "Phòng 802 Tòa nhà Lancaster, Phường Giảng Võ, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "Passport_JohnSmith.pdf",
            regCase: "Đăng ký lần đầu",
            firstRegNo: "1505156440",
            firstRegDate: "21/06/2026 09:30:00",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "HĐTC-JS/2026/01",
            contractDate: "14/06/2026",
            loanValue: "900.000.000 VNĐ",
            scale: "Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "nn",
                    typeName: "Người nước ngoài",
                    name: "John Smith",
                    paperNo: "A1234567",
                    address: "Phòng 802 Tòa nhà Lancaster, Phường Giảng Võ, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "NGÂN HÀNG TMCP FPT (FPT BANK)",
                    address: "Số 17 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con",
                    brandColor: "Toyota Camry màu bạc",
                    frameNo: "TYT-CAMRY-11223",
                    engineNo: "ENG-TYT-990",
                    plateNo: "30F-999.99",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    // Dossier 1505156441: Ivan Petrov
    const h41_v1 = {
        version: 1,
        label: "Đăng ký gốc",
        badgeClass: "badge-initial",
        title: "Đăng ký lần đầu (Gốc)",
        date: "23/06/2026 11:20:00",
        regCode: "1505156441",
        description: "Đăng ký biện pháp bảo đảm lần đầu xe ô tô Honda Civic",
        data: {
            registrantName: "Ivan Petrov",
            registrantAddress: "Số 10 Chùa Láng, Phường Láng, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "ResidenceCard_Petrov.pdf",
            regCase: "Đăng ký lần đầu",
            firstRegNo: "1505156441",
            firstRegDate: "23/06/2026 11:20:00",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "HĐTC-IP/2026/03",
            contractDate: "15/06/2026",
            loanValue: "700.000.000 VNĐ",
            scale: "Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "kqt",
                    typeName: "Người không quốc tịch",
                    name: "Ivan Petrov",
                    paperNo: "TR-998877",
                    address: "Số 10 Chùa Láng, Phường Láng, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "NGÂN HÀNG TMCP FPT (FPT BANK)",
                    address: "Số 17 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con",
                    brandColor: "Honda Civic màu xanh",
                    frameNo: "HON-CIVIC-44556",
                    engineNo: "ENG-HON-882",
                    plateNo: "30A-888.88",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    // Dossier 1505156442: Global Investment Group
    const h42_v1 = {
        version: 1,
        label: "Đăng ký gốc",
        badgeClass: "badge-initial",
        title: "Đăng ký lần đầu (Gốc)",
        date: "26/06/2026 14:00:00",
        regCode: "1505156442",
        description: "Đăng ký biện pháp bảo đảm lần đầu xe ô tô BMW X5",
        data: {
            registrantName: "Global Investment Group",
            registrantAddress: "Tòa nhà Keangnam, Phường Yên Hòa, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "GPDT_Global.pdf",
            regCase: "Đăng ký lần đầu",
            firstRegNo: "1505156442",
            firstRegDate: "26/06/2026 14:00:00",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "HĐTC-GIG/2026/04",
            contractDate: "16/06/2026",
            loanValue: "3.000.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có từ 10 đến 299 nhân viên",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "ndt_nn",
                    typeName: "Tổ chức nước ngoài",
                    name: "Global Investment Group",
                    paperNo: "INVEST-8899",
                    address: "Tòa nhà Keangnam, Phường Yên Hòa, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "NGÂN HÀNG TMCP FPT (FPT BANK)",
                    address: "Số 17 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con",
                    brandColor: "BMW X5 màu trắng",
                    frameNo: "BMW-X5-77889",
                    engineNo: "ENG-BMW-112",
                    plateNo: "30G-678.90",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    // Dossier 1505156443: Hợp tác xã Nông nghiệp Quyết Thắng
    const h43_v1 = {
        version: 1,
        label: "Đăng ký gốc",
        badgeClass: "badge-initial",
        title: "Đăng ký lần đầu (Gốc)",
        date: "28/06/2026 10:00:00",
        regCode: "1505156443",
        description: "Đăng ký biện pháp bảo đảm lần đầu xe tải Suzuki Carry",
        data: {
            registrantName: "Hợp tác xã Nông nghiệp Quyết Thắng",
            registrantAddress: "Thôn Quyết Thắng, Xã Ba Vì, Thành phố Hà Nội, Việt Nam",
            registrantDoc: "QDTL_QuyetThang.pdf",
            regCase: "Đăng ký lần đầu",
            firstRegNo: "1505156443",
            firstRegDate: "28/06/2026 10:00:00",
            receivingAgency: "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội",
            transactionType: "Biện pháp bảo đảm",
            measureType: "Thế chấp",
            contractType: "",
            contractNo: "HĐTC-QT/2026/05",
            contractDate: "17/06/2026",
            loanValue: "300.000.000 VNĐ",
            scale: "Bên bảo đảm là công ty có ít hơn 10 nhân viên",
            femaleOwner: "Không",
            securingParties: [
                {
                    type: "tc_khac",
                    typeName: "Tổ chức khác",
                    name: "Hợp tác xã Nông nghiệp Quyết Thắng",
                    paperNo: "HTX-556677",
                    address: "Thôn Quyết Thắng, Xã Ba Vì, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            securedParties: [
                {
                    typeName: "Tổ chức",
                    paperNo: "0100112437",
                    name: "NGÂN HÀNG TMCP FPT (FPT BANK)",
                    address: "Số 17 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
                    status: "Không thay đổi"
                }
            ],
            assets: [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe tải ben",
                    brandColor: "Suzuki Carry màu trắng",
                    frameNo: "SUZ-CARRY-55667",
                    engineNo: "ENG-SUZ-221",
                    plateNo: "29D-112.23",
                    status: "Đang bảo đảm"
                }
            ]
        }
    };

    const urlParams = new URLSearchParams(window.location.search);
    let regNumParam = urlParams.get('regNum') || urlParams.get('id') || localStorage.getItem('canBoRegNum') || '';
    const isSingleMode = urlParams.get('mode') === 'single';
    const mockTimelineData = [];

    // Kiểm tra xem hồ sơ có tồn tại trong custom_mock_profiles của localStorage không
    const cached = localStorage.getItem('custom_mock_profiles');
    let matchedProfile = null;
    if (cached) {
        try {
            const list = JSON.parse(cached);
            matchedProfile = list.find(p => {
                if (!p || !p.id) return false;
                const pid = p.id.toLowerCase();
                const rnp = regNumParam.toLowerCase();
                return pid === rnp || pid.replace(/-/g, '') === rnp.replace(/-/g, '');
            });
        } catch (e) {
            console.error(e);
        }
    }

    // Hồ sơ mở từ màn Kiểm tra và xử lý hồ sơ (Xử lý Phiếu đăng ký - MH02): dùng dữ liệu bản ghi đã chọn tại danh sách
    // Mở từ màn Ký duyệt của Lãnh đạo: dùng bản ghi Lãnh đạo đã chọn tại danh sách Phiếu đăng ký chờ ký
    const isLeaderView = urlParams.get('from') === 'ky_duyet';
    if (isLeaderView && !matchedProfile) {
        try {
            const lp = JSON.parse(localStorage.getItem('leader_detail_profile') || 'null');
            if (lp && lp.id && lp.id.toLowerCase() === regNumParam.toLowerCase()) matchedProfile = lp;
        } catch (e) { /* bỏ qua */ }
    }
    const listProfile = ['kiem_tra', 'ky_duyet'].includes(urlParams.get('from')) ? matchedProfile : null;
    // Quy tắc 1 của SRS: chỉ Kiểm tra và xử lý hồ sơ, Ký duyệt hồ sơ có nút xử lý; nơi mở khác (Tra cứu hồ sơ, Lọc phiếu trùng lặp,
    // chính màn hình này, không rõ nơi mở) ở chế độ chỉ xem nhưng vẫn hiển thị khối Hồ sơ trùng lặp, Kết quả kiểm tra cảnh báo
    const coXuLy = !!listProfile;
    // Trang mẫu (không tham số): hồ sơ được mở là phiên bản đang xử lý của giao dịch mẫu 1505156435; chỉ dùng cho khối theo hồ sơ được mở
    const laTrangMau = !matchedProfile && !urlParams.get('id') && !urlParams.get('regNum') && (!regNumParam || regNumParam.includes('1505156435'));
    const hoSoXem = matchedProfile || (laTrangMau ? { id: '1505156435-TĐ2', registrationNo: '1505156435-TĐ2', status: 'Chờ duyệt', type: 'Đăng ký thay đổi', customerId: 'KH-FPTBANK-01', channel: 'Trực tuyến' } : null);
    // Quyền chức năng Lọc phiếu trùng lặp (mục 7.5 phân quyền): mở hồ sơ ngoài phạm vi dữ liệu, Xem so sánh. Giả lập: ?quyenLocTrung=0 là không có quyền
    const coQuyenLocTrung = urlParams.get('quyenLocTrung') !== '0';
    (function datDuongDan() {
        const a = document.getElementById('bcNoiMo'); if (!a) return;
        const noi = { kiem_tra: ['Kiểm tra và xử lý hồ sơ', 'kiem_tra_ho_so.html'], ky_duyet: ['Ký duyệt hồ sơ', 'ky_duyet_ho_so.html'], loc_trung: ['Lọc phiếu trùng lặp', 'loc_phieu_trung_lap.html'] }[urlParams.get('from')] || ['Tra cứu hồ sơ', 'tra_cuu_thong_tin.html'];
        a.textContent = noi[0]; a.href = noi[1];
    })();

    function saveListProfile(patch) {
        if (!listProfile) return;
        Object.assign(listProfile, patch);
        try {
            const list = JSON.parse(localStorage.getItem('custom_mock_profiles') || '[]');
            const idx = list.findIndex(x => x.id === listProfile.id);
            if (idx >= 0) list[idx] = { ...list[idx], ...patch }; else list.unshift(listProfile);
            localStorage.setItem('custom_mock_profiles', JSON.stringify(list));
        } catch (e) { console.error(e); }
    }

    function listProfilePopupRecord() {
        const p = listProfile;
        const typeMap = { 'Đăng ký mới': 'Đăng ký lần đầu', 'Thông báo xử lý tài sản': 'Thông báo xử lý tài sản bảo đảm lần đầu', 'Thay đổi thông báo xử lý tài sản': 'Thay đổi thông báo xử lý tài sản bảo đảm', 'Xóa thông báo xử lý tài sản': 'Xóa đăng ký thông báo xử lý tài sản bảo đảm' };
        return {
            id: p.id, registrationNo: p.id, type: typeMap[p.type] || p.type,
            transactionType: p.transactionType,
            subtype: p.subtype, requester: p.requestor || p.customer, grantor: p.customer, securedParty: p.mortgagee,
            receivedAt: p.date, submitter: p.requestor || p.customer, pin: ['Đăng ký mới', 'Đăng ký lần đầu'].includes(p.type) ? p.pin : '',
            source: getListSourceLabel(p.channel), assetType: p.assetType,
            noticeRequests: p.noticeRequests || []
        };
    }

    function getListSourceLabel(channel) {
        const v = (channel || '').toLowerCase();
        if (v.includes('dịch vụ công') || v.includes('dvcqg')) return 'Dịch vụ công';
        if (v.includes('trực tiếp') || v.includes('quầy') || v.includes('bưu') || v.includes('cán bộ')) return 'Trực tiếp';
        return 'Trực tuyến';
    }

    // Đóng màn hình chi tiết, quay lại danh sách và hiển thị thông báo tại danh sách
    function finishListAction(message) {
        sessionStorage.setItem('kthsPendingToast', JSON.stringify({ message, type: 'success' }));
        window.goBack();
    }

    // Khối Thông tin hồ sơ: bổ sung Mã khách hàng, Nguồn tiếp nhận (dành cho Cán bộ) ở cuối khối
    // Khối Tài liệu đính kèm: chỉ hiển thị khi Nguồn tiếp nhận là "Dịch vụ công" hoặc "Trực tiếp", không hiển thị khi "Trực tuyến"
    function renderListProfileExtraBlocks() {
        if (!hoSoXem) return;
        const grid = document.getElementById('originalReferenceGrid');
        if (grid && !document.getElementById('officerCustomerIdField')) {
            grid.insertAdjacentHTML('beforeend', `
                <div class="info-field" id="officerCustomerIdField">
                    <span class="field-label"><label>Mã khách hàng</label></span>
                    <span class="field-value">${hoSoXem.customerId || '-'}</span>
                </div>
                <div class="info-field" id="officerSourceField">
                    <span class="field-label"><label>Nguồn tiếp nhận</label></span>
                    <span class="field-value">${getListSourceLabel(hoSoXem.channel)}</span>
                </div>`);
        }
        const anchor = document.querySelector('.panel-actions-card');
        if (!anchor || document.getElementById('sectionOfficerAttachments')) return;
        if (getListSourceLabel(hoSoXem.channel) === 'Trực tuyến') return;
        const docs = hoSoXem.attachments || [
            { name: 'Phiếu yêu cầu đăng ký (bản ký số).pdf' },
            { name: 'Hợp đồng bảo đảm.pdf' },
            { name: 'Giấy tờ chứng minh tư cách pháp lý.pdf' }
        ];
        // 26/11/2026: bảng chuẩn chỉ đọc (bpbd_tai_lieu_dinh_kem.js, bố trí giống BTNN): STT | Tên tài liệu, văn bản | File đính kèm | Thao tác (Xem file, Tải file);
        // không có tài liệu thì không hiển thị khối
        const docsHtml = window.BPTL ? BPTL.viewHtml(docs, { title: '' }) : '';
        if (!docsHtml) return;
        anchor.insertAdjacentHTML('beforebegin', `
            <section class="detail-section" id="sectionOfficerAttachments">
                <h3 class="detail-section-title"><i class="fa-solid fa-paperclip"></i> Tài liệu đính kèm</h3>
                ${docsHtml}
            </section>`);
    }
    renderListProfileExtraBlocks();

    // Phạm vi dữ liệu giả lập: Cơ quan tiếp nhận của hồ sơ được mở (lấy từ nhóm trùng lặp nếu có)
    function donViHoSo() {
        if (!hoSoXem || !window.TRUNGLAP) return '';
        const soMo = hoSoXem.registrationNo || hoSoXem.id;
        const ban = (TRUNGLAP.groupsOf(soMo)[0] || { members: [] }).members.find(m => m.so === soMo);
        return ban ? ban.coQuan : '';
    }
    // Khối Hồ sơ trùng lặp: đặt ngay dưới Khối Thông tin hồ sơ; chỉ hiển thị khi phiếu thuộc ít nhất 01 nhóm trùng lặp [BR-DK-037]
    function renderDuplicateBlock() {
        if (!hoSoXem || !window.TRUNGLAP) return;
        const ref = document.getElementById('sectionOriginalReference');
        if (!ref) return;
        let host = document.getElementById('sectionDuplicate');
        if (!host) { host = document.createElement('div'); host.id = 'sectionDuplicate'; ref.insertAdjacentElement('afterend', host); }
        const soMo = hoSoXem.registrationNo || hoSoXem.id;
        const donVi = donViHoSo();
        TRUNGLAP.renderBlock(host, soMo, {
            chiXem: !coXuLy || !coQuyenLocTrung,                          // chế độ chỉ xem hoặc không có quyền Lọc phiếu trùng lặp: ẩn Đánh dấu đã rà soát
            anSoSanh: !coQuyenLocTrung,                                  // không có quyền Lọc phiếu trùng lặp: ẩn Xem so sánh
            moDuoc: m => coQuyenLocTrung || !donVi || m.coQuan === donVi  // phiếu ngoài phạm vi dữ liệu: Số đăng ký dạng chữ
        });
    }
    renderDuplicateBlock();

    // Khối IX. Kết quả kiểm tra cảnh báo (UCPS005): dưới khối Hồ sơ trùng lặp, hoặc dưới khối Thông tin hồ sơ; chỉ khi hồ sơ chưa có kết quả [BR-DK-042]
    function renderWarningBlock() {
        if (!hoSoXem || !window.CanhBaoDK) return;
        if (!['Chờ duyệt', 'Duyệt chờ ký', 'Bị trả lại', 'Chờ ký', 'Chờ ban hành'].includes(hoSoXem.status)) return;
        const ref = document.getElementById('sectionDuplicate') || document.getElementById('sectionOriginalReference');
        if (!ref) return;
        let host = document.getElementById('sectionCanhBaoHost');
        if (!host) { host = document.createElement('div'); host.id = 'sectionCanhBaoHost'; ref.insertAdjacentElement('afterend', host); }
        CanhBaoDK.veKhoi(host, { so: hoSoXem.registrationNo || hoSoXem.id, loai: hoSoXem.type, khongQuyenLocTrung: !coQuyenLocTrung, donVi: donViHoSo() });
    }
    renderWarningBlock();

    // Khối IV. Thông tin trả lại / Khối V. Thông tin từ chối (SRS Xử lý Phiếu đăng ký - MH02, giống khối II, III tại Kiểm tra và xử lý hồ sơ - MH04)
    function renderListProfileStatusBlocks() {
        // Hồ sơ đã từng bị trả lại và được trình ký lại: giữ lại vết lịch sử các lần trả lại (mặc định thu gọn)
        const hasReturnTrace = hoSoXem && hoSoXem.status !== 'Bị từ chối' && Array.isArray(hoSoXem.returnHistory) && hoSoXem.returnHistory.length;
        if (!hoSoXem || (!['Bị trả lại', 'Bị từ chối'].includes(hoSoXem.status) && !hasReturnTrace)) return;
        const anchor = document.getElementById('sectionRejectionInfo') || document.getElementById('sectionSummaryOfChanges');
        if (!anchor || document.getElementById('sectionListStatusInfo')) return;
        const esc = v => String(v ?? '').replace(/[&<>"']/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[s]));
        const f = (l, v, red) => v ? `<div><div style="color:var(--text-muted);font-size:12px">${l}</div><b style="${red ? 'color:#B91C1C' : ''}">${v}</b></div>` : '';
        const box = 'background:#FFF5F5;border:1px solid #FEB2B2;border-left:5px solid var(--danger-color);border-radius:var(--border-radius-lg);padding:16px 20px;margin-bottom:20px';
        let html = '';
        if (hoSoXem.status === 'Bị trả lại' || hasReturnTrace) {
            const toTime = s => { const m = String(s || '').match(/(\d{2})\/(\d{2})\/(\d{4})\s*(\d{2})?:?(\d{2})?/); return m ? new Date(+m[3], +m[2] - 1, +m[1], +(m[4] || 0), +(m[5] || 0)).getTime() : 0; };
            const list = (hoSoXem.returnHistory && hoSoXem.returnHistory.length ? hoSoXem.returnHistory : [{ reason: hoSoXem.returnReason, by: hoSoXem.returnedBy, at: hoSoXem.returnedAt }])
                .map(r => ({ reason: r.reason || 'Lãnh đạo yêu cầu rà soát, cập nhật lại hồ sơ.', by: r.by || 'Nguyễn Văn Lãnh Đạo', at: r.at || '-', resubmittedAt: r.resubmittedAt || '' }))
                .sort((a, b) => toTime(b.at) - toTime(a.at));
            // Mặc định mở rộng khi hồ sơ đang Bị trả lại; mặc định thu gọn khi hồ sơ đã được trình ký lại
            html = `<details class="detail-section" id="sectionListStatusInfo" ${hoSoXem.status === 'Bị trả lại' ? 'open' : ''} style="${box}">
                <summary style="cursor:pointer;font-weight:700;color:var(--danger-dark);list-style:none"><i class="fa-solid fa-rotate-left"></i> Lý do bị trả lại (${list.length} lần)</summary>
                ${list.map((r, i) => `<div style="display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:10px 20px;font-size:13.5px;padding-top:12px;${i ? 'border-top:1px dashed #FEB2B2;margin-top:12px' : ''}">
                    ${f('Lý do trả lại', esc(r.reason), true)}${f('Người trả lại', esc(r.by))}${f('Thời điểm trả lại', esc(r.at))}${f('Thời điểm trình ký lại', esc(r.resubmittedAt))}</div>`).join('')}
            </details>`;
        } else {
            const doc = hoSoXem.rejectDraftFile ? `<a href="javascript:void(0)" onclick="window.open('about:blank','_blank')" style="color:#2563eb;font-weight:600;text-decoration:none"><i class="fa-solid fa-file-pdf"></i> Xem file</a>` : '';
            html = `<section class="detail-section" id="sectionListStatusInfo" style="${box}">
                <h3 class="detail-section-title" style="color:var(--danger-dark);border-bottom-color:#FEB2B2"><i class="fa-solid fa-ban"></i> Thông tin từ chối</h3>
                <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 20px;font-size:13.5px">
                    ${f('Lý do từ chối', esc(hoSoXem.rejectReason || 'Không đủ điều kiện giải quyết theo quy định.'), true)}
                    ${f('Người từ chối', esc(hoSoXem.rejectedBy || 'Nguyễn Văn Cán Bộ'))}
                    ${f('Thời điểm từ chối', esc(hoSoXem.rejectedAt || '-'))}
                    ${f('Lãnh đạo ký văn bản từ chối', esc(hoSoXem.rejectLeader || ''))}
                    ${f('Văn bản từ chối đã ký', doc)}
                </div>
            </section>
            <style>#sectionRejectionInfo{display:none !important}</style>`;
        }
        anchor.insertAdjacentHTML('beforebegin', html);
    }
    renderListProfileStatusBlocks();

    // Fallback if not matched any dynamic or static profile
    const validRegNums = ['1505156435', '1505156436', '1505156437', '1505156438', '1505156439', '1505156440', '1505156441', '1505156442', '1505156443', '1505156444'];
    const hasValidMatch = validRegNums.some(r => regNumParam.includes(r));
    if (!matchedProfile && !hasValidMatch) {
        regNumParam = '1505156435';
    }

    if (matchedProfile && matchedProfile.timeline && matchedProfile.timeline.length > 0) {
        // Dựng timeline động từ hồ sơ được chọn tại danh sách (Kiểm tra và xử lý hồ sơ / Ký duyệt hồ sơ).
        // Dữ liệu từng phiên bản dùng lại bộ dữ liệu mẫu của Website Khách hàng (Đăng ký lần đầu -> Đăng ký thay đổi),
        // phiên bản sau kế thừa dữ liệu phiên bản trước và ghi nhận biến động (giá trị cũ) để hiển thị so sánh.
        const isIndividual = /^(Ông|Bà|Anh|Chị)\s/i.test(matchedProfile.customer || '');
        const profileParty = {
            type: isIndividual ? "cd_vn" : "tc_vn",
            typeName: isIndividual ? "Công dân Việt Nam" : "Tổ chức trong nước",
            name: matchedProfile.customer,
            paperNo: isIndividual ? `0010860${String(matchedProfile.pin || '12345').slice(-5)}` : "0102030405",
            address: "Số 25 Trần Hưng Đạo, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
            status: "Không thay đổi"
        };
        const profileSecuredParty = {
            typeName: "Tổ chức",
            paperNo: "0100150619",
            name: matchedProfile.mortgagee,
            address: "Số 17 Duy Tân, Phường Cầu Giấy, Thành phố Hà Nội, Việt Nam",
            status: "Không thay đổi"
        };
        const firstNode = matchedProfile.timeline[0] || {};
        let changeCount = 0;
        let prevNodeData = null;

        matchedProfile.timeline.forEach((node, idx) => {
            const nodeTitle = node.title || '';
            const lowerTitle = nodeTitle.toLowerCase();
            const isInitial = idx === 0 || lowerTitle.includes('lần đầu') || lowerTitle.includes('gốc') || lowerTitle === 'đăng ký mới';
            const isChange = !isInitial && lowerTitle.includes('thay đổi') && !lowerTitle.includes('thông báo xử lý');
            const contractSuffix = isChange ? `-SĐ${String(changeCount + 1).padStart(2, '0')}` : '';

            let data;
            if (isInitial || !prevNodeData) {
                // Phiên bản gốc: dữ liệu Đăng ký lần đầu (theo mẫu Website Khách hàng), thay thông tin các bên theo hồ sơ đang chọn
                data = JSON.parse(JSON.stringify(v1.data));
                data.registrantName = matchedProfile.customer;
                data.registrantAddress = profileParty.address;
                data.registrantDoc = `Giay_to_chung_minh_${matchedProfile.id}.pdf`;
                data.securingParties = [JSON.parse(JSON.stringify(profileParty))];
                data.securedParties = [JSON.parse(JSON.stringify(profileSecuredParty))];
                data.contractNo = `HĐ-${matchedProfile.pin || '2026'}/2026`;
                data.contractDate = String(firstNode.date || '').split(' ')[0] || data.contractDate;
                data.loanValue = "1.500.000.000 VNĐ";
                // Hồ sơ có tích Trường hợp được miễn nghĩa vụ nộp phí: hiển thị tài liệu chứng minh để Cán bộ kiểm tra
                if (matchedProfile.mienPhi) {
                    data.exemptFee = 'Có';
                    data.exemptFeeDoc = `Tai_lieu_mien_phi_${matchedProfile.id}.pdf`;
                }
                // Phiếu thuộc dữ liệu giả lập Lọc phiếu trùng lặp: dùng đúng số giấy tờ và hợp đồng đã khai để đối chiếu với Khối Hồ sơ trùng lặp
                const tlRec = window.TRUNGLAP ? TRUNGLAP.bySo(matchedProfile.registrationNo || matchedProfile.id) : null;
                if (tlRec) {
                    if (tlRec.bbd && tlRec.bbd[0]) data.securingParties[0].paperNo = tlRec.bbd[0].soGiayTo;
                    data.contractNo = tlRec.soHopDong;
                    data.contractDate = tlRec.ngayHieuLuc || data.contractDate;
                    data.loanValue = tlRec.giaTri + ' VNĐ';
                }
            } else {
                // Phiên bản sau: kế thừa dữ liệu phiên bản trước, xóa dấu vết biến động cũ
                data = JSON.parse(JSON.stringify(prevNodeData));
                ['securingParties', 'securedParties'].forEach(key => (data[key] || []).forEach(party => {
                    party.status = 'Không thay đổi';
                    delete party.prevName;
                    delete party.prevAddress;
                }));
            }

            data.regCase = getCleanRegistrationCase({ title: nodeTitle });
            data.firstRegNo = matchedProfile.id;
            data.firstRegDate = firstNode.date || matchedProfile.date;
            data.viewOriginalDoc = `GCN_Goc_${matchedProfile.id}.pdf`;
            data.transactionType = matchedProfile.transactionType || "Biện pháp bảo đảm";
            data.measureType = data.transactionType === 'Hợp đồng' ? '' : (matchedProfile.subtype || "Thế chấp");
            data.contractType = data.transactionType === 'Hợp đồng' ? (matchedProfile.subtype || '') : '';

            if (isChange) {
                // Biến động giống phiên bản Đăng ký thay đổi của Website Khách hàng:
                // sửa số hợp đồng, giá trị khoản vay; bổ sung bên bảo đảm; sửa địa chỉ bên nhận bảo đảm
                changeCount++;
                data.contractNo = `${String(data.contractNo).replace(/-SĐ\d+$/, '')}${contractSuffix}`;
                data.contractDate = String(node.date || '').split(' ')[0] || data.contractDate;
                data.loanValue = changeCount === 1 ? "2.500.000.000 VNĐ" : `${2500 + changeCount * 250}.000.000 VNĐ`.replace(/^(\d)(\d{3})/, '$1.$2');
                if (changeCount === 1) {
                    data.securingParties.push({
                        type: "cd_vn",
                        typeName: "Công dân Việt Nam",
                        name: "Trần Văn An",
                        paperNo: "001085006789",
                        address: "Số 45 Hàng Bài, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam",
                        status: "Bổ sung mới"
                    });
                }
                const securedParty = data.securedParties[0];
                if (securedParty) {
                    securedParty.prevAddress = securedParty.address;
                    securedParty.address = changeCount === 1
                        ? "Tháp BIDV, Số 194 Trần Quang Khải, Phường Hoàn Kiếm, Thành phố Hà Nội, Việt Nam"
                        : `Số ${10 + changeCount} Lý Thường Kiệt, Phường Cửa Nam, Thành phố Hà Nội, Việt Nam`;
                    securedParty.status = "Sửa thông tin";
                }
            }

            const v = {
                version: idx + 1,
                label: isInitial ? "Đăng ký gốc" : (isChange ? `Thay đổi lần ${changeCount}` : nodeTitle),
                badgeClass: isInitial ? "badge-initial" :
                            (lowerTitle.includes("thay đổi") ? "badge-change" :
                            (lowerTitle.includes("xóa") ? "badge-delete" : "badge-other")),
                title: `${nodeTitle} (${node.status})`,
                statusText: node.status,
                date: node.date,
                regCode: matchedProfile.id,
                description: isInitial
                    ? "Đăng ký biện pháp bảo đảm lần đầu"
                    : (isChange ? "Sửa số hợp đồng, giá trị khoản vay; bổ sung bên bảo đảm; sửa địa chỉ bên nhận bảo đảm; sửa và bổ sung tài sản bảo đảm" : `${nodeTitle} cho tài sản bảo đảm`),
                active: node.active || false,
                isPending: ["Chờ duyệt", "Chờ ký", "Chờ thanh toán"].includes(node.status),
                nodeId: node.id,
                isProfileInitial: isInitial,
                data: data
            };

            if (lowerTitle.includes("xóa")) {
                v.data.deRegBasis = "Khoản 1 Điều 21 Nghị định 99/2022/NĐ-CP (Các bên thỏa thuận xóa đăng ký biện pháp bảo đảm)";
            }
            if (lowerTitle.includes("hủy")) {
                v.data.cancelRegBasis = "Hủy đăng ký theo quyết định của cơ quan nhà nước có thẩm quyền";
            }
            if (node.status === "Bị từ chối") {
                v.data.hasRejection = true;
                v.data.rejectionReason = "Hồ sơ không hợp lệ do thông tin bên bảo đảm không khớp với cơ sở dữ liệu quốc gia về dân cư.";
                v.data.rejectionDate = node.date;
                v.data.rejectionUser = "Nguyễn Văn Cán Bộ";
            }

            // Chỉ phiên bản đã có hiệu lực mới làm căn cứ so sánh cho phiên bản sau
            if (node.status === 'Hoàn thành' || !prevNodeData) prevNodeData = data;
            mockTimelineData.push(v);
        });

        // Sắp xếp đưa phiên bản mới nhất lên đầu
        mockTimelineData.sort((a, b) => b.version - a.version);

    } else {
        // Ánh xạ chính xác theo mã hồ sơ tra cứu của Cán bộ (Đảm bộ đồng bộ 100% giữa UC027 lookup và timeline detail)
        if (regNumParam.includes('1505156435')) {
            // 1505156435: Nhiều nhánh, có hồ sơ đang chờ duyệt
            const h35_v4 = {
                version: 4,
                label: "Thay đổi 2",
                badgeClass: "badge-initial",
                title: "Thay đổi nội dung đăng ký lần 2 (Chờ duyệt)",
                statusText: "Chờ duyệt",
                date: "06/06/2026 10:15:00",
                regCode: "1505156435-TĐ2",
                description: "Yêu cầu thay đổi bên nhận bảo đảm sang Chi nhánh mới",
                data: JSON.parse(JSON.stringify(h35_v2.data))
            };
            h35_v4.data.loanValue = "1.000.000.000 VNĐ";
            h35_v4.data.modifiedFields = {
                loanValue: { old: "800.000.000 VNĐ" }
            };
            
            // h35_v3 là Thông báo xử lý tài sản bảo đảm lần đầu
            h35_v3.label = "Thông báo xử lý";
            h35_v3.title = "Thông báo xử lý tài sản bảo đảm (Hoàn thành)";
            h35_v3.date = "05/06/2026 15:30:00";
            h35_v3.regCode = "1505156435-TBXL";
            h35_v3.data.hasDeRegistration = false;   // Thông báo xử lý không có khối Thông tin xóa đăng ký
            h35_v2.date = "05/06/2026 11:00:00";      // dòng thời gian theo Thời điểm đăng ký giảm dần, Đăng ký thay đổi sau Đăng ký lần đầu
            
            mockTimelineData.push(h35_v4);
            mockTimelineData.push(h35_v3);
            mockTimelineData.push(h35_v2);
            mockTimelineData.push(h35_v1);
        } else if (regNumParam.includes('1505156436')) {
            // 1505156436: Chỉ có 1 nhánh và là Chờ thanh toán
            const h36_v1 = {
                version: 1,
                label: "Đăng ký gốc",
                badgeClass: "badge-initial",
                title: "Đăng ký lần đầu (Gốc) (Chờ thanh toán)",
                statusText: "Chờ thanh toán",
                date: "06/06/2026 08:30:00",
                regCode: "1505156436",
                description: "Đăng ký biện pháp bảo đảm lần đầu xe ô tô Toyota",
                data: JSON.parse(JSON.stringify(h35_v1.data))
            };
            h36_v1.data.registrantName = "Trần Thị Bình";
            mockTimelineData.push(h36_v1);
        } else if (regNumParam.includes('1505156437')) {
            // 1505156437: Chỉ có 1 nhánh và bị Từ chối
            const h37_v1 = {
                version: 1,
                label: "Đăng ký gốc",
                badgeClass: "badge-initial",
                title: "Đăng ký lần đầu (Gốc) (Bị từ chối)",
                statusText: "Bị từ chối",
                date: "08/06/2026 16:45:00",
                regCode: "1505156437",
                description: "Đăng ký biện pháp bảo đảm lần đầu bằng các động sản khác",
                data: JSON.parse(JSON.stringify(h35_v1.data))
            };
            h37_v1.data.registrantName = "Phạm Văn Cường";
            h37_v1.data.hasRejection = true;
            h37_v1.data.rejectionReason = "Hồ sơ không hợp lệ do thông tin bên bảo đảm không khớp với cơ sở dữ liệu quốc gia về dân cư.";
            h37_v1.data.rejectionDate = "08/06/2026 17:00:00";
            h37_v1.data.rejectionUser = "Nguyễn Văn Cán Bộ";
            mockTimelineData.push(h37_v1);
        } else if (regNumParam.includes('1505156438')) {
            // 1505156438: Nhiều nhánh, có cả Xóa thông báo xử lý đang Chờ duyệt
            const h38_v3 = {
                version: 3,
                label: "Thông báo xử lý",
                badgeClass: "badge-change",
                title: "Thông báo xử lý tài sản đảm bảo lần đầu (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "15/06/2026 10:00:00",
                regCode: "1505156438-TBXL",
                description: "Đăng ký thông báo xử lý tài sản bảo đảm",
                data: JSON.parse(JSON.stringify(h38_v1.data))
            };
            h38_v3.data.assets.forEach(a => a.status = "Đang xử lý tài sản");

            const h38_v4 = {
                version: 4,
                label: "Thay đổi thông báo",
                badgeClass: "badge-change",
                title: "Thay đổi thông báo xử lý tài sản bảo đảm (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "16/06/2026 09:30:00",
                regCode: "1505156438-TBXL-TĐ1",
                description: "Thay đổi thông tin địa điểm xử lý tài sản bảo đảm",
                data: JSON.parse(JSON.stringify(h38_v3.data))
            };

            const h38_v5 = {
                version: 5,
                label: "Xóa thông báo",
                badgeClass: "badge-initial",
                title: "Xóa đăng ký thông báo xử lý tài sản bảo đảm (Chờ duyệt)",
                statusText: "Chờ duyệt",
                date: "18/06/2026 14:00:00",
                regCode: "1505156438-TBXL-X1",
                description: "Yêu cầu xóa đăng ký thông báo xử lý tài sản bảo đảm",
                data: JSON.parse(JSON.stringify(h38_v4.data))
            };
            h38_v5.data.assets.forEach(a => a.status = "Đang bảo đảm");

            // Cập nhật lại h38_v2 thành Xóa đăng ký (Hoàn thành) của 1505156438-XÓA
            h38_v2.label = "Xóa đăng ký";
            h38_v2.title = "Xóa đăng ký (Hoàn thành)";
            h38_v2.date = "12/06/2026 15:30:00";
            h38_v2.regCode = "1505156438-XÓA";
            h38_v2.data.hasDeRegistration = true;
            h38_v2.data.deRegDate = "12/06/2026 15:30:00";
            h38_v2.data.assets.forEach(a => a.status = "Đã giải chấp");

            mockTimelineData.push(h38_v5);
            mockTimelineData.push(h38_v4);
            mockTimelineData.push(h38_v3);
            mockTimelineData.push(h38_v2);
            mockTimelineData.push(h38_v1);
        } else if (regNumParam.includes('1505156439')) {
            // 1505156439: Chỉ có 1 nhánh duy nhất (Hoàn thành)
            const h39_v1 = {
                version: 1,
                label: "Đăng ký gốc",
                badgeClass: "badge-initial",
                title: "Đăng ký lần đầu (Gốc) (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "20/06/2026 10:00:00",
                regCode: "1505156439",
                description: "Đăng ký biện pháp bảo đảm lần đầu hàng hóa luân chuyển",
                data: JSON.parse(JSON.stringify(h35_v1.data))
            };
            h39_v1.data.registrantName = "Công ty CP Thủy sản miền Nam";
            mockTimelineData.push(h39_v1);
        } else if (regNumParam.includes('1505156440')) {
            // 1505156440: Nhiều nhánh nhưng đều hoàn thành rồi (2 phiên bản)
            const h40_v2 = {
                version: 2,
                label: "Hủy đăng ký",
                badgeClass: "badge-delete",
                title: "Hủy đăng ký (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "22/06/2026 14:00:00",
                regCode: "1505156440-HUY",
                description: "Hủy đăng ký biện pháp bảo đảm theo quyết định tòa án",
                data: JSON.parse(JSON.stringify(h40_v1.data))
            };
            h40_v2.data.hasCancelReg = true;
            h40_v2.data.cancelRegBasis = "Hủy đăng ký theo quyết định của cơ quan nhà nước có thẩm quyền";
            h40_v2.data.assets.forEach(a => a.status = "Đã giải chấp");

            mockTimelineData.push(h40_v2);
            mockTimelineData.push(h40_v1);
        } else if (regNumParam.includes('1505156441')) {
            // 1505156441: Nhiều nhánh nhưng đều hoàn thành rồi (3 phiên bản)
            const h41_v2 = {
                version: 2,
                label: "Hủy đăng ký",
                badgeClass: "badge-delete",
                title: "Hủy đăng ký (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "24/06/2026 10:15:00",
                regCode: "1505156441-HUY",
                description: "Hủy đăng ký biện pháp bảo đảm theo văn bản cơ quan thi hành án",
                data: JSON.parse(JSON.stringify(h41_v1.data))
            };
            h41_v2.data.hasCancelReg = true;
            h41_v2.data.cancelRegBasis = "Hủy đăng ký theo quyết định của cơ quan nhà nước có thẩm quyền";
            h41_v2.data.assets.forEach(a => a.status = "Đã giải chấp");

            const h41_v3 = {
                version: 3,
                label: "Khôi phục hủy",
                badgeClass: "badge-initial",
                title: "Khôi phục hủy đăng ký (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "25/06/2026 15:40:00",
                regCode: "1505156441-KP",
                description: "Khôi phục trạng thái đăng ký ban đầu theo quyết định hành chính",
                data: JSON.parse(JSON.stringify(h41_v1.data))
            };
            h41_v3.data.assets.forEach(a => a.status = "Đang bảo đảm");

            mockTimelineData.push(h41_v3);
            mockTimelineData.push(h41_v2);
            mockTimelineData.push(h41_v1);
        } else if (regNumParam.includes('1505156442')) {
            // 1505156442: Nhiều nhánh đều hoàn thành rồi (2 phiên bản)
            const h42_v2 = {
                version: 2,
                label: "Thay đổi 1",
                badgeClass: "badge-change",
                title: "Thay đổi nội dung đăng ký lần 1 (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "27/06/2026 11:30:00",
                regCode: "1505156442-TĐ1",
                description: "Thay đổi tăng giá trị tài sản thế chấp",
                data: JSON.parse(JSON.stringify(h42_v1.data))
            };
            h42_v2.data.loanValue = "4.000.000.000 VNĐ";

            mockTimelineData.push(h42_v2);
            mockTimelineData.push(h42_v1);
        } else if (regNumParam.includes('1505156443')) {
            // 1505156443: Nhiều nhánh đều hoàn thành rồi (2 phiên bản)
            const h43_v2 = {
                version: 2,
                label: "Xóa đăng ký",
                badgeClass: "badge-removed",
                title: "Xóa đăng ký (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "29/06/2026 16:30:00",
                regCode: "1505156443-XD1",
                description: "Xóa đăng ký toàn bộ tài sản bảo đảm",
                data: JSON.parse(JSON.stringify(h43_v1.data))
            };
            h43_v2.data.hasDeRegistration = true;
            h43_v2.data.deRegDate = "29/06/2026 16:30:00";
            h43_v2.data.assets.forEach(a => a.status = "Đã giải chấp");

            mockTimelineData.push(h43_v2);
            mockTimelineData.push(h43_v1);
        } else if (regNumParam.includes('1505156444')) {
            // 1505156444: Chỉ có 1 nhánh duy nhất (Hoàn thành)
            const h44_v1 = {
                version: 1,
                label: "Đăng ký gốc",
                badgeClass: "badge-initial",
                title: "Đăng ký lần đầu (Gốc) (Hoàn thành)",
                statusText: "Hoàn thành",
                date: "30/06/2026 08:30:00",
                regCode: "1505156444",
                description: "Đăng ký biện pháp bảo đảm lần đầu cây hằng năm",
                data: JSON.parse(JSON.stringify(h35_v1.data))
            };
            h44_v1.data.registrantName = "Hợp tác xã Nông nghiệp Tiến Phát";
            h44_v1.data.measureType = "Thế chấp";
            h44_v1.data.assets = [
                {
                    id: 1,
                    typeName: "Cây hằng năm, công trình tạm",
                    name: "Vườn cây cao su đang thu hoạch",
                    brandColor: "Diện tích 5ha tại Nông trường Bình Phước",
                    frameNo: "VCCS-2026-88",
                    engineNo: "-",
                    plateNo: "-",
                    status: "Đang bảo đảm"
                }
            ];
            mockTimelineData.push(h44_v1);
        } else if (regNumParam.includes('000812') || regNumParam.includes('000813') || regNumParam.includes('000814')) {
            // Trường hợp từ trang kiểm tra hồ sơ
            if (regNumParam.includes('000812')) {
                mockTimelineData.push(v1);
            } else {
                mockTimelineData.push(h38_v2);
                mockTimelineData.push(h38_v1);
            }
        } else {
            // Mặc định (BD-2026-001) với các phiên bản thuộc cây lịch sử
            if (isSingleMode) {
                mockTimelineData.push(v1);
            } else {
                // Đưa các phiên bản mới lên trước
                mockTimelineData.push(v8);
                mockTimelineData.push(v7);
                mockTimelineData.push(v6);
                mockTimelineData.push(v4);
                mockTimelineData.push(v3);
                mockTimelineData.push(v2);

                // Đăng ký gốc ở cuối cùng
                mockTimelineData.push(v1);
            }
        }
        // Sắp xếp giảm dần theo phiên bản
        mockTimelineData.sort((a, b) => b.version - a.version);
    }

    // Cập nhật giả lập các trường thông tin chung theo yêu cầu
    mockTimelineData.forEach(node => {
        if (!node.statusText) {
            node.statusText = "Hoàn thành";
        }
        if (node.data) {
            // Hồ sơ mở từ danh sách (Kiểm tra/Ký duyệt): giữ đúng Loại hình giao dịch của hồ sơ đã chọn
            if (!matchedProfile) {
                node.data.transactionType = "Hợp đồng";
                node.data.contractType = "Hợp đồng chuyển giao quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác";
            }
            node.data.scale = "Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân";
            node.data.receivingAgency = "Trung tâm Đăng ký giao dịch, tài sản tại thành phố Hà Nội";

            // Giả lập đủ 7 Loại tài sản, dữ liệu đúng tính chất từng loại:
            // - Số khung: Tên phương tiện, Nhãn hiệu màu sơn, Số khung, Số máy, Biển số
            // - Phương tiện (tàu cá, phương tiện thủy/đường sắt): Tên phương tiện nhãn hiệu, Chủ phương tiện, Số đăng ký, Cơ quan cấp giấy chứng nhận, Cấp phương tiện
            // - Quyền tài sản: Tên quyền, Căn cứ phát sinh quyền
            // - Hàng hóa luân chuyển/Kho hàng: loại, Giá trị/Tên loại hàng hóa, Địa chỉ kho hàng, Số hiệu kho hàng
            // - Chứng khoán đã đăng ký tập trung: mô tả + Thời điểm đăng ký tại VSDC
            // - Cây hằng năm, công trình tạm / Các động sản khác: Mô tả
            const baseAssets = [
                {
                    id: 1,
                    typeName: "Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)",
                    name: "Xe ô tô con 5 chỗ",
                    brandColor: "Toyota Camry 2.5Q, màu bạc",
                    frameNo: "RLGBF3FK7MN012345",
                    engineNo: "2AR-5872134",
                    plateNo: "30H-123.45",
                    status: "Đang bảo đảm"
                },
                {
                    id: 2,
                    typeName: "Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt",
                    name: "Tàu cá vỏ gỗ QB-90827-TS",
                    brandColor: "Máy chính Yanmar 6HA2M-WDT, công suất 150CV",
                    ownerName: "Nguyễn Văn Nam",
                    registrationNo: "QB-90827-TS",
                    certificateAgency: "Chi cục Thủy sản tỉnh Quảng Bình",
                    vehicleLevel: "Tàu cá nhóm II (chiều dài từ 12 m đến dưới 15 m)",
                    status: "Đang bảo đảm"
                },
                {
                    id: 3,
                    typeName: "Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản",
                    name: "Quyền đòi nợ trị giá 3,0 tỷ VNĐ",
                    brandColor: "Phát sinh từ Hợp đồng mua bán hàng hóa số 01/2026/HĐMB ngày 15/01/2026 giữa bên bảo đảm và Công ty TNHH Thương mại ABC",
                    status: "Đang bảo đảm"
                },
                {
                    id: 4,
                    typeName: "Cây hằng năm, công trình tạm",
                    name: "Cây mía đường niên vụ 2026 - 2027",
                    brandColor: "Diện tích 5 ha tại xã Tân Châu, tỉnh Tây Ninh",
                    status: "Đang bảo đảm"
                },
                {
                    id: 5,
                    typeName: "Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ",
                    name: "Kho hàng hạt tiêu xuất khẩu",
                    goodsKind: "Kho hàng",
                    brandColor: "Hạt tiêu đen xuất khẩu, khối lượng 50 tấn, trị giá 6.500.000.000 VNĐ",
                    warehouseAddress: "Kho số 3, Cảng Đình Vũ, phường Đông Hải 2, thành phố Hải Phòng",
                    warehouseNo: "KHO-DV-03",
                    status: "Đang bảo đảm"
                },
                {
                    id: 6,
                    typeName: "Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung",
                    name: "50.000 cổ phiếu mã HBC",
                    brandColor: "Cổ phiếu phổ thông của Công ty Cổ phần Tập đoàn Xây dựng Hòa Bình",
                    vsdcTime: { hour: "09", minute: "30", day: "15", month: "03", year: "2026" },
                    status: "Đang bảo đảm"
                },
                {
                    id: 7,
                    typeName: "Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)",
                    name: "Dây chuyền sản xuất sợi cotton Rieter",
                    brandColor: "Hệ thống kéo sợi tự động Model 2025, xuất xứ Thụy Sỹ, công suất 1.200 tấn/năm",
                    status: "Đang bảo đảm"
                }
            ];

            // Determine if the node is Xóa/Hủy/Giải chấp
            // Trạng thái tài sản theo [BR-DK-039]: Khôi phục hủy -> "Đang bảo đảm"; Hủy đăng ký -> "Đã hủy"; Xóa đăng ký -> "Đã giải chấp"
            const nodeText = `${node.title || ''} ${node.label || ''}`.toLowerCase();
            const isRestoreNode = nodeText.includes("khôi phục");
            const isNoticeNode = nodeText.includes("thông báo xử lý");
            const isCancelNode = !isRestoreNode && (nodeText.includes("hủy") || !!(node.data && node.data.hasCancelReg));
            const isRemoved = !isRestoreNode && !isNoticeNode && !isCancelNode && (nodeText.includes("xóa") ||
                              node.statusText === "Đã giải chấp" ||
                              !!(node.data && node.data.hasDeRegistration));

            // Giá trị cũ của tài sản Cây hằng năm (giống Website Khách hàng)
            const annualPrevName = "Cây mía đường niên vụ 2025 - 2026";
            const annualPrevDesc = "Diện tích 4 ha tại xã Tân Châu, tỉnh Tây Ninh";

            if (isNoticeNode) {
                // Thông báo xử lý: tài sản thuộc thông báo "Đang xử lý tài sản"; Thay đổi thông báo: Bổ sung xử lý / Rút khỏi thông báo; Xóa thông báo: trở lại "Đang bảo đảm"
                const isNoticeChangeNode = nodeText.includes("thay đổi");
                const isNoticeDeleteNode = nodeText.includes("xóa");
                const selectedIds = isNoticeChangeNode || isNoticeDeleteNode ? [1, 4] : [1, 2];
                baseAssets.forEach(asset => {
                    asset.selectedForProcessing = selectedIds.includes(asset.id);
                    asset.status = asset.selectedForProcessing && !isNoticeDeleteNode ? "Đang xử lý tài sản" : "Đang bảo đảm";
                    if (isNoticeChangeNode && asset.id === 1) asset.prevSelectedForProcessing = true;
                    if (isNoticeChangeNode && asset.id === 4) { asset.prevSelectedForProcessing = false; asset.status = "Bổ sung xử lý"; }
                    if (isNoticeChangeNode && asset.id === 2) { asset.prevSelectedForProcessing = true; asset.selectedForProcessing = false; asset.status = "Rút khỏi thông báo"; }
                });
            } else if (isCancelNode) {
                baseAssets.forEach(a => a.status = "Đã hủy");
            } else if (isRemoved) {
                baseAssets.forEach(a => a.status = "Đã giải chấp");
            } else if (node.isProfileInitial) {
                // Phiên bản gốc của hồ sơ chọn từ danh sách: dữ liệu trước khi thay đổi (chưa có Kho hàng bổ sung sau)
                baseAssets[3].name = annualPrevName;
                baseAssets[3].brandColor = annualPrevDesc;
                baseAssets.splice(4, 1);
            } else if (node.title.toLowerCase().includes("thay đổi") || node.label.toLowerCase().includes("thay đổi") || node.version > 1) {
                baseAssets[3].status = "Sửa thông tin";
                baseAssets[3].prevName = annualPrevName;
                baseAssets[3].prevBrandColor = annualPrevDesc;
                baseAssets[4].status = "Bổ sung mới";
            }

            node.data.assets = baseAssets;

            // Phiếu thuộc dữ liệu giả lập Lọc phiếu trùng lặp: hiển thị đúng tài sản đã khai để đối chiếu với Khối Hồ sơ trùng lặp
            const tlRec = matchedProfile && window.TRUNGLAP ? TRUNGLAP.bySo(matchedProfile.registrationNo || matchedProfile.id) : null;
            if (tlRec) {
                const tlAssets = [];
                (tlRec.vehicles || []).forEach(v => tlAssets.push({ typeName: baseAssets[0].typeName, name: v.ten, brandColor: v.nhanHieu, frameNo: v.soKhung || '-', engineNo: v.soMay || '-', plateNo: v.bienSo || '-' }));
                (tlRec.ships || []).forEach(s => tlAssets.push({ typeName: baseAssets[1].typeName, name: s.ten, brandColor: '', ownerName: s.chu, registrationNo: s.soDK, certificateAgency: s.coQuan, vehicleLevel: s.cap }));
                (tlRec.kho || []).forEach(k => tlAssets.push({ typeName: 'Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ', name: k.giaTri, goodsKind: 'Kho hàng', brandColor: k.giaTri, warehouseAddress: k.diaChi, warehouseNo: k.soHieu }));
                if (tlAssets.length) node.data.assets = tlAssets.map((a, i) => ({ id: i + 1, status: isCancelNode ? 'Đã hủy' : (isRemoved ? 'Đã giải chấp' : 'Đang bảo đảm'), ...a }));
            }
        }
    });

    let currentSelectedVersion = null;
    let currentRole = 'canbo';
    let activeAction = '';
    let summaryIdx = 1;
    let visibleCount = 10;
    let filteredData = [...mockTimelineData];
    // Tiêu chí lọc Sidebar dòng thời gian: chỉ áp dụng khi bấm "Tìm kiếm" (giống Website Khách hàng)
    let activeTimelineFilters = { query: '', registrationCase: 'Tất cả', fromDate: '', toDate: '' };

    // Người tạo của từng phiên bản (giả lập giống Website Khách hàng): hiển thị tên người tạo, không hiển thị tài khoản/email
    const mockCreatorPool = ['Nguyễn Thị Ngân', 'Trần Minh Hải', 'Lê Thu Hương', 'Phạm Quốc An', 'Vũ Hoàng Long'];
    mockTimelineData.forEach((node, index) => {
        if (!node) return;
        const seed = Number.isFinite(Number(node.version)) ? Number(node.version) : index;
        node.creator = node.creator || node.data?.creator || mockCreatorPool[Math.abs(seed) % mockCreatorPool.length];
        if (node.data) node.data.creator = node.creator;
        // Thời điểm hiển thị dạng dd/mm/yyyy HH:mm (bỏ giây)
        const boGiay = v => String(v || '').replace(/(\d{2}:\d{2}):\d{2}\b/, '$1');
        node.date = boGiay(node.date);
        if (node.data && node.data.firstRegDate) node.data.firstRegDate = boGiay(node.data.firstRegDate);
    });

    // Dữ liệu mẫu (lỗi 51 phiếu rà soát 15/12/2026): thay đổi tài sản (Cây hằng năm sửa thông tin, Kho hàng bổ sung mới) chỉ thuộc
    // lần Đăng ký thay đổi sớm nhất; các lần thay đổi sau giữ nguyên tài sản; Đăng ký lần đầu mang giá trị trước khi thay đổi
    (function chinhTaiSanMau() {
        const tg = s => { const m = /(\d{2})\/(\d{2})\/(\d{4})\s+(\d{2}):(\d{2})/.exec(s || ''); return m ? +(m[3] + m[2] + m[1] + m[4] + m[5]) : 0; };
        const coTs = n => n && n.data && Array.isArray(n.data.assets);
        const dk = mockTimelineData.filter(n => coTs(n) && getCleanRegistrationCase(n) === 'Đăng ký thay đổi' && n.statusText !== 'Bị từ chối');
        const dau = dk.slice().sort((a, b) => tg(a.date) - tg(b.date))[0];
        dk.forEach(n => {
            if (n === dau) return;
            n.data.assets.forEach(a => { if (a.status === 'Sửa thông tin' || a.status === 'Bổ sung mới') a.status = 'Đang bảo đảm'; delete a.prevName; delete a.prevBrandColor; });
        });
        mockTimelineData.filter(n => coTs(n) && !n.isProfileInitial && getCleanRegistrationCase(n) === 'Đăng ký lần đầu').forEach(n => {
            const cay = n.data.assets.find(a => /Cây mía đường niên vụ 2026/.test(a.name || ''));
            if (cay) { cay.name = 'Cây mía đường niên vụ 2025 - 2026'; cay.brandColor = 'Diện tích 4 ha tại xã Tân Châu, tỉnh Tây Ninh'; cay.status = 'Đang bảo đảm'; }
            n.data.assets = n.data.assets.filter(a => a.warehouseNo !== 'KHO-DV-03');
        });
    })();

    // Trường hợp đăng ký của phiên bản (dùng cho bộ lọc "Trường hợp đăng ký" tại Sidebar)
    function getCleanRegistrationCase(node) {
        const normalized = `${node?.title || ''} ${node?.label || ''} ${node?.data?.regCase || ''}`
            .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
        if (normalized.includes('khoi phuc')) return 'Khôi phục hủy đăng ký';
        if (normalized.includes('huy dang ky')) return 'Hủy đăng ký';
        if (normalized.includes('chinh ly')) return 'Chỉnh lý thông tin';
        if (normalized.includes('xoa dang ky thong bao xu ly tai san bao dam') || (normalized.includes('xoa') && normalized.includes('thong bao xu ly'))) return 'Xóa đăng ký thông báo xử lý tài sản bảo đảm';
        if (normalized.includes('thay doi thong bao xu ly tai san bao dam') || (normalized.includes('thay doi') && normalized.includes('thong bao xu ly'))) return 'Thay đổi thông báo xử lý tài sản bảo đảm';
        if (normalized.includes('thong bao xu ly')) return 'Thông báo xử lý tài sản bảo đảm lần đầu';
        if (normalized.includes('xoa dang ky')) return 'Xóa đăng ký';
        if (normalized.includes('dang ky thay doi') || normalized.includes('thay doi noi dung dang ky') || normalized.includes('thay doi thong tin') || normalized.includes('thay doi 1') || normalized.includes('thay doi 2')) return 'Đăng ký thay đổi';
        if (normalized.includes('dang ky lan dau') || normalized.includes('dang ky goc')) return 'Đăng ký lần đầu';
        return String(node?.title || node?.data?.regCase || '')
            .replace(/\s*\((Hoàn thành|Chờ thanh toán|Chờ duyệt|Chờ ký|Bị từ chối|Sai lệch thanh toán)\)\s*/g, '')
            .replace(/\s*\(Gốc\)\s*/g, '')
            .trim();
    }

    function canShowDiffToggle(node) {
        const normalized = getCleanRegistrationCase(node)
            .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
        return normalized.includes('dang ky thay doi') || normalized.includes('thay doi thong bao xu ly tai san bao dam');
    }

    // Read stored registration number if any to show banner
    const savedRegNum = localStorage.getItem('canBoRegNum');
    if (savedRegNum) {
        viewBanner.style.display = 'flex';
        viewBanner.querySelector('strong').textContent = savedRegNum;
    }

    // Check if timeline sidebar is displayed (only for dossiers with related dossiers, mockTimelineData.length >= 2)
    const timelineSidebar = document.querySelector('.timeline-sidebar');
    const workspaceGrid = document.querySelector('.workspace-grid');
    const diffToggleContainer = document.querySelector('.diff-toggle-container');
    const hasRelatedDossiers = mockTimelineData.length >= 2;

    if (!hasRelatedDossiers) {
        if (timelineSidebar) timelineSidebar.style.display = 'none';
        if (workspaceGrid) workspaceGrid.style.gridTemplateColumns = '1fr';
        if (diffToggleContainer) diffToggleContainer.style.display = 'none';
    } else {
        if (timelineSidebar) timelineSidebar.style.display = 'block';
        if (workspaceGrid) workspaceGrid.style.gridTemplateColumns = '360px 1fr';
        if (diffToggleContainer) diffToggleContainer.style.display = 'flex';
    }

    // Initialize page
    renderTimeline(true);
    setupEventListeners();

    // Helper to parse dd/mm/yyyy date string to Date object
    function parseDate(dateStr) {
        if (!dateStr) return null;
        if (dateStr.includes('-')) {
            const parts = dateStr.split('-');
            return new Date(parts[0], parts[1] - 1, parts[2]);
        }
        // Accept dd/mm/yyyy or dd/mm/yyyy hh:mm:ss
        const parts = dateStr.trim().split(' ');
        const dateParts = parts[0].split('/');
        if (dateParts.length !== 3) return null;
        const day = parseInt(dateParts[0], 10);
        const month = parseInt(dateParts[1], 10) - 1;
        const year = parseInt(dateParts[2], 10);
        
        let hours = 0, minutes = 0, seconds = 0;
        if (parts.length > 1) {
            const timeParts = parts[1].split(':');
            if (timeParts.length >= 2) {
                hours = parseInt(timeParts[0], 10);
                minutes = parseInt(timeParts[1], 10);
            }
            if (timeParts.length >= 3) {
                seconds = parseInt(timeParts[2], 10);
            }
        }
        return new Date(year, month, day, hours, minutes, seconds);
    }

    // Render timeline
    function renderTimeline(resetPagination = true) {
        if (resetPagination) {
            visibleCount = 10;
        }

        timelineContainer.innerHTML = '';
        
        // Filter based on search input and date filters
        const query = (activeTimelineFilters.query || '').toLowerCase();
        const selectedCase = activeTimelineFilters.registrationCase || 'Tất cả';
        const fromDateObj = parseDate(activeTimelineFilters.fromDate);
        const toDateObj = parseDate(activeTimelineFilters.toDate);

        filteredData = mockTimelineData.filter(node => {
            if (selectedCase !== 'Tất cả' && getCleanRegistrationCase(node) !== selectedCase) return false;

            // Tìm kiếm theo Số đăng ký của phiên bản
            const matchesQuery = !query || String(node.regCode || '').toLowerCase().includes(query);

            if (!matchesQuery) return false;

            // Date range filter
            const nodeDateObj = parseDate(node.date);
            if (nodeDateObj) {
                if (fromDateObj && nodeDateObj < fromDateObj) return false;
                if (toDateObj) {
                    // Set toDate to end of day
                    const endOfToDate = new Date(toDateObj);
                    endOfToDate.setHours(23, 59, 59, 999);
                    if (nodeDateObj > endOfToDate) return false;
                }
            }
            return true;
        });

        // If no records match, display a small notification
        if (filteredData.length === 0) {
            timelineContainer.innerHTML = `
                <div style="text-align: center; padding: 20px; color: var(--text-muted); font-style: italic;">
                    Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.
                </div>
            `;
            timelineMoreBtnContainer.style.display = 'none';
            return;
        }

        const slice = filteredData.slice(0, visibleCount);

        slice.forEach((node) => {
            const nodeEl = document.createElement('div');
            nodeEl.className = 'timeline-node';
            nodeEl.setAttribute('data-reg-code', node.regCode);
            nodeEl.setAttribute('data-node-id', node.nodeId || '');
            if (currentSelectedVersion && currentSelectedVersion.version === node.version) {
                nodeEl.classList.add('selected');
            }
            
            let statusClass = 'status-rejected';
            let statusTextHtml = `<i class="fa-solid fa-circle-xmark"></i> Bị từ chối`;
            
            if (node.statusText === 'Hoàn thành') {
                statusClass = 'status-completed';
                statusTextHtml = `<i class="fa-solid fa-circle-check"></i> Hoàn thành`;
            } else if (["Chờ duyệt", "Chờ ký", "Duyệt chờ ký", "Chờ thanh toán", "Chờ nhập liệu", "Đang xử lý"].includes(node.statusText)) {
                statusClass = 'status-pending';
                statusTextHtml = `<i class="fa-solid fa-clock"></i> ${node.statusText}`;
            } else if (node.statusText) {
                if (node.statusText.includes("trả lại") || node.statusText.includes("chỉnh sửa") || node.statusText.includes("Trả lại")) {
                    statusClass = 'status-pending';
                    statusTextHtml = `<i class="fa-solid fa-rotate-left"></i> ${node.statusText}`;
                } else {
                    statusClass = 'status-rejected';
                    statusTextHtml = `<i class="fa-solid fa-circle-xmark"></i> ${node.statusText}`;
                }
            }

            const isCompleted = node.statusText === 'Hoàn thành';
            const cleanCase = getCleanRegistrationCase(node);
            const nodeCreator = node.creator || node.data?.creator || '-';
            nodeEl.innerHTML = `
                <div class="node-header" style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 4px;">
                    <div class="node-title" style="font-weight: 700; color: var(--text-main); font-size: 13.5px;">${cleanCase}</div>
                    <span class="node-status-badge ${statusClass}" style="flex-shrink: 0; white-space: nowrap;">
                        ${statusTextHtml}
                    </span>
                </div>
                <div class="node-reg-code" style="font-size: 11.5px; color: var(--text-muted); margin-bottom: 4px;">
                    <strong>Số đăng ký:</strong> ${node.regCode}
                </div>
                <div class="node-date" style="font-size: 11.5px; color: var(--text-muted); display: flex; align-items: center; gap: 4px;">
                    <i class="fa-regular fa-calendar" style="width: 13px; text-align: center; flex-shrink: 0;"></i> <strong>Thời điểm đăng ký:</strong> ${node.date}
                </div>
                <div class="node-creator" style="font-size: 11.5px; color: var(--text-muted); margin-top: 4px; display: flex; align-items: center; gap: 4px;">
                    <i class="fa-regular fa-user" style="width: 13px; text-align: center; flex-shrink: 0;"></i> <strong>Người tạo:</strong> ${nodeCreator}
                </div>
                ${isCompleted ? `
                    <div class="node-actions" style="display: flex; justify-content: flex-end; margin-top: 6px; padding-top: 4px;">
                        <button class="btn-download-pdf" data-version="${node.version}" data-code="${node.regCode}">
                            <i class="fa-solid fa-file-pdf"></i> Kết quả PDF
                        </button>
                    </div>
                ` : ''}
            `;

            // Node Click
            nodeEl.addEventListener('click', function (e) {
                if (e.target.closest('.btn-download-pdf')) {
                    return; // Ignore if clicking PDF download button
                }
                
                document.querySelectorAll('.timeline-node').forEach(n => n.classList.remove('selected'));
                nodeEl.classList.add('selected');
                selectVersion(node);
            });

            timelineContainer.appendChild(nodeEl);
        });

        // Nút "Xem thêm" / "Thu gọn" của Sidebar
        const hasMoreRecords = filteredData.length > visibleCount;
        const canCollapseTimeline = visibleCount > 10 && filteredData.length > 10;
        if (hasMoreRecords) {
            const loadMoreLabel = btnLoadMoreTimeline.querySelector('span');
            if (loadMoreLabel) loadMoreLabel.textContent = `Xem thêm ${Math.min(10, filteredData.length - visibleCount)} bản ghi`;
            btnLoadMoreTimeline.style.display = '';
        } else {
            btnLoadMoreTimeline.style.display = 'none';
        }
        if (btnCollapseTimeline) btnCollapseTimeline.style.display = canCollapseTimeline ? '' : 'none';
        timelineMoreBtnContainer.style.display = (hasMoreRecords || canCollapseTimeline) ? 'flex' : 'none';

        // Auto select the first item on load/search
        if (resetPagination && slice.length > 0) {
            const focusId = urlParams.get('focusId');
            let clicked = false;
            
            if (focusId) {
                let fid = focusId.toLowerCase().trim();
                const matchedEl = Array.from(timelineContainer.querySelectorAll('.timeline-node')).find(el => {
                    const code = el.getAttribute('data-reg-code').toLowerCase().trim();
                    const nodeId = (el.getAttribute('data-node-id') || '').toLowerCase().trim();
                    return code === fid || nodeId === fid || code.includes(fid) || fid.includes(code);
                });
                
                if (matchedEl) {
                    matchedEl.click();
                    clicked = true;
                }
            }
            
            if (!clicked) {
                const isCurrentlySelectedVisible = slice.some(n => currentSelectedVersion && n.version === currentSelectedVersion.version);
                if (!isCurrentlySelectedVisible) {
                    // Select the first node in the view
                    const firstNode = timelineContainer.querySelector('.timeline-node');
                    if (firstNode) firstNode.click();
                }
            }
        }
    }

    // Select version and update details view
    function selectVersion(versionNode) {
        currentSelectedVersion = versionNode;
        
        // Update title/status headers
        currentVersionTitle.textContent = `${getCleanRegistrationCase(versionNode)} - Trạng thái: ${versionNode.statusText}`;
        currentVersionSubtitle.textContent = `Số đăng ký: ${versionNode.regCode} | Thời điểm đăng ký: ${versionNode.date}`;

        // "Chỉ hiển thị vùng dữ liệu có biến động" chỉ hiển thị với Đăng ký thay đổi / Thay đổi thông báo xử lý tài sản bảo đảm (giống Website Khách hàng)
        const allowDiff = canShowDiffToggle(versionNode);
        document.querySelectorAll('.diff-toggle-container').forEach(container => {
            container.style.display = allowDiff ? 'flex' : 'none';
        });
        if (!allowDiff && diffToggle) diffToggle.checked = false;

        // Reset display of special blocks
        sectionDeRegistration.style.display = 'none';
        sectionCancelRegistration.style.display = 'none';
        sectionRestoreRegistration.style.display = 'none';
        sectionEditInfo.style.display = 'none';
        sectionRejectionInfo.style.display = 'none';

        // 11. Rejection block (only if version is Bị từ chối)
        const isPendingOrCompleted = ["Chờ duyệt", "Chờ ký", "Duyệt chờ ký", "Chờ thanh toán", "Chờ nhập liệu", "Đang xử lý", "Hoàn thành"].includes(versionNode.statusText);
        if (!isPendingOrCompleted && (versionNode.statusText === 'Bị từ chối' || versionNode.data.hasRejection)) {
            sectionRejectionInfo.style.display = 'block';
            rejectDateVal.textContent = versionNode.data.rejectDate || versionNode.date;
            rejectReasonVal.textContent = versionNode.data.rejectReason || "Không có lý do chi tiết.";
            rejectDocVal.innerHTML = `<a href="#" class="btn-download-pdf" data-code="${versionNode.regCode}"><i class="fa-solid fa-file-pdf"></i> Tải Quyết định từ chối (.pdf)</a>`;
        }

        // Show specialized event blocks based on node data
        if (versionNode.data.hasDeRegistration) {
            sectionDeRegistration.style.display = 'block';
            deRegDateVal.textContent = versionNode.data.deRegDate;
            deRegRequesterVal.textContent = versionNode.data.deRegRequester;
            deRegBasisVal.textContent = versionNode.data.deRegBasis;
            btnDownloadDeRegPdf.setAttribute('data-code', versionNode.regCode);
        }

        if (versionNode.data.hasCancelReg) {
            sectionCancelRegistration.style.display = 'block';
            cancelDateVal.textContent = versionNode.data.cancelDate;
            cancelRequesterVal.textContent = versionNode.data.cancelRequester;
            cancelOfficerVal.textContent = versionNode.data.cancelOfficer;
            cancelLeaderVal.textContent = versionNode.data.cancelLeader;
            cancelTypeVal.textContent = versionNode.data.cancelType;
            cancelBasisVal.textContent = versionNode.data.cancelBasis;
            cancelDocVal.innerHTML = `<a href="#" class="btn-download-pdf" data-code="${versionNode.data.cancelDoc}"><i class="fa-solid fa-file-pdf"></i> ${versionNode.data.cancelDoc}</a>`;
            btnDownloadCancelPdf.setAttribute('data-code', versionNode.regCode);
        }

        if (versionNode.data.hasRestoreReg) {
            sectionRestoreRegistration.style.display = 'block';
            restoreDateVal.textContent = versionNode.data.restoreDate;
            restoreRequesterVal.textContent = versionNode.data.restoreRequester;
            restoreOfficerVal.textContent = versionNode.data.restoreOfficer;
            restoreLeaderVal.textContent = versionNode.data.restoreLeader;
            restoreBasisVal.textContent = versionNode.data.restoreBasis;
            btnDownloadRestorePdf.setAttribute('data-code', versionNode.regCode);
        }

        if (versionNode.data.hasEditInfo) {
            sectionEditInfo.style.display = 'block';
            editDateVal.textContent = versionNode.data.editDate;
            editRequesterVal.textContent = versionNode.data.editRequester || "Không có";
            editOfficerVal.textContent = versionNode.data.editOfficer;
            editLeaderVal.textContent = versionNode.data.editLeader;
            btnDownloadEditPdf.setAttribute('data-code', versionNode.regCode);
        }

        // Phiên bản so sánh: phiên bản gần nhất đã có hiệu lực cùng nhánh (lỗi 26 của phiếu rà soát)
        const previousVersion = phienBanTruoc(versionNode);

        // Render sections & calculate diffs
        calculateAndRenderDetails(versionNode, previousVersion);
    }

    // Compare fields and render details view
    function calculateAndRenderDetails(current, previous) {
        summaryTableBody.innerHTML = '';
        summaryIdx = 1;

        const currData = current.data;
        const prevData = previous ? previous.data : null;

        // Helper to render and diff text fields
        function renderFieldDiff(field, currData, prevData) {
            const currVal = field.valueGetter ? field.valueGetter(current) : currData[field.key];
            const prevVal = prevData ? (field.valueGetter ? field.valueGetter(previous) : prevData[field.key]) : null;
            const fieldEl = document.getElementById(field.fieldId);
            const valueEl = document.getElementById(field.elementId);
            
            // Check if field is visible
            let isVisible = true;
            if (field.visibleCondition) {
                isVisible = field.visibleCondition(current, currVal);
            }

            if (!isVisible) {
                fieldEl.style.display = 'none';
                fieldEl.setAttribute('data-modified', 'false');
                return;
            } else {
                fieldEl.style.display = 'flex';
            }

            let isModified = false;
            
            // Highlight modifications for Thay đổi (change) or Chỉnh lý (correction)
            if (prevData && prevVal !== undefined && prevVal !== null && prevVal !== currVal && (current.label.includes("Thay đổi") || current.label.includes("Chỉnh lý"))) {
                const khongSo = ['Thông tin hồ sơ', 'Thông tin Người đăng ký'].includes(field.block);   // trường mô tả phiên bản, người đăng ký: không vào bảng tóm tắt (SRS khối V)
                isModified = field.block !== 'Thông tin hồ sơ';   // người đăng ký vẫn đánh dấu biến động để công tắc ẩn, hiện khối VI

                // Add modification row to the summary table (STT chỉ tăng khi có dòng)
                const row = document.createElement('tr');
                if (!khongSo) {
                row.innerHTML = `
                    <td style="padding: 10px; border-bottom: 1px solid var(--border-color);">${summaryIdx++}</td>
                    <td style="padding: 10px; border-bottom: 1px solid var(--border-color); font-weight: 500; color: var(--primary-color);">${field.block}</td>
                    <td style="padding: 10px; border-bottom: 1px solid var(--border-color);">${field.label}</td>
                    <td style="padding: 10px; border-bottom: 1px solid var(--border-color);"><span class="table-status-tag tag-modified">Sửa thông tin</span></td>
                    <td style="padding: 10px; border-bottom: 1px solid var(--border-color); color: var(--text-muted); text-decoration: line-through;">${prevVal || '(trống)'}</td>
                    <td style="padding: 10px; border-bottom: 1px solid var(--border-color); font-weight: 600;">${currVal || '(trống)'}</td>
                `;
                summaryTableBody.appendChild(row);
                }
            }

            fieldEl.setAttribute('data-modified', isModified ? 'true' : 'false');
            
            // Render value with highlight or normal state
            if (isModified) {
                fieldEl.classList.add('modified');
                if (field.isLink && currVal) {
                    valueEl.innerHTML = `
                        <a href="#" class="btn-download-pdf" data-code="${currVal}">${currVal}</a>
                        <div class="popover-container" style="display:inline-block; margin-left: 5px;">
                            <span class="history-trigger-icon"><i class="fa-solid fa-clock-rotate-left"></i></span>
                            <div class="history-popover">Giá trị cũ: ${prevVal || '(trống)'}</div>
                        </div>
                    `;
                } else {
                    valueEl.innerHTML = `
                        ${currVal || '-'}
                        <div class="popover-container" style="display:inline-block; margin-left: 5px;">
                            <span class="history-trigger-icon"><i class="fa-solid fa-clock-rotate-left"></i></span>
                            <div class="history-popover">Giá trị cũ: ${prevVal || '(trống)'}</div>
                        </div>
                    `;
                }
            } else {
                fieldEl.classList.remove('modified');
                if (field.isLink && currVal) {
                    valueEl.innerHTML = `<a href="#" class="btn-download-pdf" data-code="${currVal}">${currVal}</a>`;
                } else {
                    valueEl.textContent = currVal || '-';
                }
            }
        }

        // Helper to append a summary row
        function addListSummaryRow(block, fieldLabel, changeType, beforeVal, afterVal) {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color);">${summaryIdx++}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); font-weight: 500; color: var(--primary-color);">${block}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color);">${fieldLabel}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color);"><span class="table-status-tag ${changeType === 'Bổ sung mới' ? 'tag-added' : (changeType === 'Rút bớt' ? 'tag-removed' : 'tag-modified')}">${changeType}</span></td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); color: var(--text-muted); ${changeType === 'Sửa thông tin' || changeType === 'Rút bớt' ? 'text-decoration: line-through;' : ''}">${beforeVal}</td>
                <td style="padding: 10px; border-bottom: 1px solid var(--border-color); font-weight: 600;">${afterVal}</td>
            `;
            summaryTableBody.appendChild(row);
        }

        // 1. Registrant Info
        const registrantFields = [
            { key: 'registrantName', label: 'Họ và tên/Tên tổ chức', block: 'Thông tin Người đăng ký', elementId: 'registrantNameVal', fieldId: 'registrantNameField' },
            { key: 'registrantAddress', label: 'Địa chỉ', block: 'Thông tin Người đăng ký', elementId: 'registrantAddressVal', fieldId: 'registrantAddressField' },
            { key: 'registrantDoc', label: 'Tài liệu chứng minh (pdf)', block: 'Thông tin Người đăng ký', elementId: 'registrantDocVal', fieldId: 'registrantDocField', isLink: true, visibleCondition: (node, val) => !!val }
        ];
        registrantFields.forEach(field => renderFieldDiff(field, currData, prevData));

        // 2. Reference Info
        const referenceFields = [
            { label: 'Loại đăng ký', block: 'Thông tin hồ sơ', elementId: 'regCaseVal', fieldId: 'regCaseField', valueGetter: (node) => node ? getCleanRegistrationCase(node) : null },
            { 
                label: 'Thời điểm đăng ký', 
                block: 'Thông tin hồ sơ', 
                elementId: 'regDateVal', 
                fieldId: 'regDateField',
                valueGetter: (node) => node ? node.date : null
            },
            { 
                label: 'Số đăng ký', 
                block: 'Thông tin hồ sơ', 
                elementId: 'regNoVal', 
                fieldId: 'regNoField', 
                valueGetter: (node) => node ? node.regCode : null
            },
            { label: 'Trạng thái hồ sơ', block: 'Thông tin hồ sơ', elementId: 'regStatusVal', fieldId: 'regStatusField', valueGetter: (node) => node ? node.statusText : null },
            { 
                key: 'copyRegNo', 
                label: 'Số đăng ký cần cấp bản sao', 
                block: 'Thông tin hồ sơ', 
                elementId: 'copyRegNoVal', 
                fieldId: 'copyRegNoField', 
                visibleCondition: (node, val) => {
                    const isCopy = node.title.includes("bản sao") || node.title.includes("Bản sao") || node.title.includes("cấp bản sao");
                    const firstNo = node.data.firstRegNo || '';
                    const copyNo = node.data.copyRegNo || '';
                    return isCopy && copyNo !== '' && copyNo !== firstNo;
                }
            },
            { 
                key: 'copyCount', 
                label: 'Số lượng bản sao yêu cầu', 
                block: 'Thông tin hồ sơ', 
                elementId: 'copyCountVal', 
                fieldId: 'copyCountField', 
                visibleCondition: (node, val) => (node.title.includes("bản sao") || node.title.includes("Bản sao") || node.title.includes("cấp bản sao")) && !!val
            },
            { key: 'firstRegNo', label: 'Số đăng ký lần đầu', block: 'Thông tin hồ sơ', elementId: 'firstRegNoVal', fieldId: 'firstRegNoField', visibleCondition: (node) => getCleanRegistrationCase(node) !== 'Đăng ký lần đầu' },
            { key: 'firstRegDate', label: 'Thời điểm đăng ký lần đầu', block: 'Thông tin hồ sơ', elementId: 'firstRegDateVal', fieldId: 'firstRegDateField', visibleCondition: (node) => getCleanRegistrationCase(node) !== 'Đăng ký lần đầu' },
            { key: 'viewOriginalDoc', label: 'Xem hồ sơ gốc', block: 'Thông tin hồ sơ', elementId: 'viewOriginalDocVal', fieldId: 'viewOriginalDocField', isLink: true }
        ];
        referenceFields.forEach(field => renderFieldDiff(field, currData, prevData));

        // 3. General Info
        const generalFields = [
            { key: 'transactionType', label: 'Loại hình giao dịch', block: 'Thông tin chung', elementId: 'transactionTypeVal', fieldId: 'transactionTypeField' },
            { key: 'measureType', label: 'Loại biện pháp', block: 'Thông tin chung', elementId: 'measureTypeVal', fieldId: 'measureTypeField', visibleCondition: (node) => node.data.transactionType === 'Biện pháp bảo đảm' },
            { key: 'contractType', label: 'Loại hợp đồng', block: 'Thông tin chung', elementId: 'contractTypeVal', fieldId: 'contractTypeField', visibleCondition: (node) => node.data.transactionType === 'Hợp đồng' },
            { key: 'contractNo', label: 'Số hợp đồng', block: 'Thông tin chung', elementId: 'contractNoVal', fieldId: 'contractNoField' },
            { key: 'contractDate', label: 'Ngày có hiệu lực của hợp đồng', block: 'Thông tin chung', elementId: 'contractDateVal', fieldId: 'contractDateField' },
            { key: 'loanValue', label: 'Giá trị khoản vay hoặc nghĩa vụ (VND)', block: 'Thông tin chung', elementId: 'loanValueVal', fieldId: 'loanValueField' },
            { key: 'scale', label: 'Quy mô', block: 'Thông tin chung', elementId: 'scaleVal', fieldId: 'scaleField' },
            { key: 'femaleOwner', label: 'Chủ doanh nghiệp là nữ giới', block: 'Thông tin chung', elementId: 'femaleOwnerVal', fieldId: 'femaleOwnerField' },
            { key: 'exemptFee', label: 'Trường hợp được miễn nghĩa vụ nộp phí', block: 'Thông tin chung', elementId: 'exemptFeeVal', fieldId: 'exemptFeeField', visibleCondition: (node, val) => val === 'Có' },
            { key: 'exemptFeeDoc', label: 'Tài liệu chứng minh được miễn nghĩa vụ nộp phí', block: 'Thông tin chung', elementId: 'exemptFeeDocVal', fieldId: 'exemptFeeDocField', isLink: true, visibleCondition: (node, val) => !!val },
            { key: 'receivingAgency', label: 'Cơ quan tiếp nhận', block: 'Thông tin chung', elementId: 'receivingAgencyVal', fieldId: 'receivingAgencyField' }
        ];
        generalFields.forEach(field => renderFieldDiff(field, currData, prevData));

        // Show/hide measure or contract based on type
        const transType = currData['transactionType'];
        document.getElementById('measureTypeField').style.display = (transType === 'Biện pháp bảo đảm') ? 'flex' : 'none';
        document.getElementById('contractTypeField').style.display = (transType === 'Hợp đồng') ? 'flex' : 'none';

        // Dynamic titles for Securing Parties / Secured Parties
        const isContract = currData.transactionType === 'Hợp đồng';
        if (isContract) {
            if (securingPartiesTitleLabel) securingPartiesTitleLabel.textContent = 'Bên bảo đảm';
            if (securedPartiesTitleLabel) securedPartiesTitleLabel.textContent = 'Bên nhận bảo đảm';
        } else {
            const measure = currData.measureType;
            if (measure === 'Thế chấp') {
                if (securingPartiesTitleLabel) securingPartiesTitleLabel.textContent = 'Bên thế chấp';
                if (securedPartiesTitleLabel) securedPartiesTitleLabel.textContent = 'Bên nhận thế chấp';
            } else if (measure === 'Cầm cố') {
                if (securingPartiesTitleLabel) securingPartiesTitleLabel.textContent = 'Bên cầm cố';
                if (securedPartiesTitleLabel) securedPartiesTitleLabel.textContent = 'Bên nhận cầm cố';
            } else if (measure === 'Bảo lãnh') {
                if (securingPartiesTitleLabel) securingPartiesTitleLabel.textContent = 'Bên bảo lãnh';
                if (securedPartiesTitleLabel) securedPartiesTitleLabel.textContent = 'Bên nhận bảo lãnh';
            } else if (measure === 'Đặt cọc') {
                if (securingPartiesTitleLabel) securingPartiesTitleLabel.textContent = 'Bên đặt cọc';
                if (securedPartiesTitleLabel) securedPartiesTitleLabel.textContent = 'Bên nhận đặt cọc';
            } else if (measure === 'Ký cược') {
                if (securingPartiesTitleLabel) securingPartiesTitleLabel.textContent = 'Bên ký cược';
                if (securedPartiesTitleLabel) securedPartiesTitleLabel.textContent = 'Bên nhận ký cược';
            } else if (measure === 'Ký quỹ') {
                if (securingPartiesTitleLabel) securingPartiesTitleLabel.textContent = 'Bên ký quỹ';
                if (securedPartiesTitleLabel) securedPartiesTitleLabel.textContent = 'Bên nhận ký quỹ';
            } else {
                if (securingPartiesTitleLabel) securingPartiesTitleLabel.textContent = 'Bên bảo đảm';
                if (securedPartiesTitleLabel) securedPartiesTitleLabel.textContent = 'Bên nhận bảo đảm';
            }
        }

        // 4. Bên bảo đảm (Tiêu đề động) GridView
        securingPartiesTableBody.innerHTML = '';
        const showPartyChanges = current.label.includes("Thay đổi") || current.label.includes("Chỉnh lý");

        currData.securingParties.forEach((party, idx) => {
            const tr = document.createElement('tr');
            tr.setAttribute('data-status', party.status);
            
            let statusTag = '';
            let rowClass = '';
            
            if (showPartyChanges) {
                if (party.status === 'Bổ sung mới') {
                    rowClass = 'row-added';
                    statusTag = '<span class="table-status-tag tag-added"><i class="fa-solid fa-plus"></i> Bổ sung mới</span>';
                    addListSummaryRow(isContract ? 'Bên bảo đảm' : 'Bên bảo đảm', party.name, 'Bổ sung mới', '-', `${party.name} (${party.typeName})`);
                } else if (party.status === 'Rút bớt') {
                    rowClass = 'row-removed';
                    statusTag = '<span class="table-status-tag tag-removed"><i class="fa-solid fa-minus"></i> Rút bớt</span>';
                    addListSummaryRow(isContract ? 'Bên bảo đảm' : 'Bên bảo đảm', party.name, 'Rút bớt', `${party.name} (${party.typeName})`, '-');
                } else if (party.status === 'Sửa thông tin') {
                    rowClass = 'row-modified';
                    statusTag = '<span class="table-status-tag tag-modified"><i class="fa-solid fa-pen"></i> Sửa thông tin</span>';
                } else {
                    statusTag = '';
                }
            } else {
                statusTag = '';
            }
            
            if (rowClass) tr.className = rowClass;

            let nameCell = `<td>${party.name}</td>`;
            let addrCell = `<td>${party.address}</td>`;

            if (showPartyChanges && party.status === 'Sửa thông tin') {
                if (party.prevName && party.prevName !== party.name) {
                    nameCell = `
                        <td class="cell-modified">
                            ${party.name}
                            <div class="popover-container" style="display:inline-block; margin-left: 5px;">
                                <span class="history-trigger-icon"><i class="fa-solid fa-clock-rotate-left"></i></span>
                                <div class="history-popover">Giá trị cũ: ${party.prevName}</div>
                            </div>
                        </td>
                    `;
                    addListSummaryRow('Bên bảo đảm', 'Tên chủ thể', 'Sửa thông tin', party.prevName, party.name);
                }
                
                if (party.prevAddress && party.prevAddress !== party.address) {
                    addrCell = `
                        <td class="cell-modified">
                            ${party.address}
                            <div class="popover-container" style="display:inline-block; margin-left: 5px;">
                                <span class="history-trigger-icon"><i class="fa-solid fa-clock-rotate-left"></i></span>
                                <div class="history-popover">Giá trị cũ: ${party.prevAddress}</div>
                            </div>
                        </td>
                    `;
                    addListSummaryRow('Bên bảo đảm', 'Địa chỉ chủ thể', 'Sửa thông tin', party.prevAddress, party.address);
                }
            }

            tr.innerHTML = `
                <td>${idx + 1}</td>
                <td>${party.typeName}</td>
                <td>${party.paperNo}</td>
                ${nameCell}
                ${addrCell}
                <td>${statusTag}</td>
            `;
            securingPartiesTableBody.appendChild(tr);
        });

        // 5. Bên nhận bảo đảm (Tiêu đề động) GridView
        // Columns: STT, Tên, Địa chỉ, Trạng thái biến động
        securedPartiesTableBody.innerHTML = '';
        currData.securedParties.forEach((party, idx) => {
            const tr = document.createElement('tr');
            tr.setAttribute('data-status', party.status);
            
            let statusTag = '';
            let rowClass = '';
            
            if (showPartyChanges) {
                if (party.status === 'Bổ sung mới') {
                    rowClass = 'row-added';
                    statusTag = '<span class="table-status-tag tag-added"><i class="fa-solid fa-plus"></i> Bổ sung mới</span>';
                    addListSummaryRow(isContract ? 'Bên nhận bảo đảm' : 'Bên nhận bảo đảm', party.name, 'Bổ sung mới', '-', party.name);
                } else if (party.status === 'Rút bớt') {
                    rowClass = 'row-removed';
                    statusTag = '<span class="table-status-tag tag-removed"><i class="fa-solid fa-minus"></i> Rút bớt</span>';
                    addListSummaryRow(isContract ? 'Bên nhận bảo đảm' : 'Bên nhận bảo đảm', party.name, 'Rút bớt', party.name, '-');
                } else if (party.status === 'Sửa thông tin') {
                    rowClass = 'row-modified';
                    statusTag = '<span class="table-status-tag tag-modified"><i class="fa-solid fa-pen"></i> Sửa thông tin</span>';
                } else {
                    statusTag = '';
                }
            } else {
                statusTag = '';
            }
            
            if (rowClass) tr.className = rowClass;

            let nameCell = `<td>${party.name}</td>`;
            let addrCell = `<td>${party.address}</td>`;

            if (showPartyChanges && party.status === 'Sửa thông tin') {
                if (party.prevName && party.prevName !== party.name) {
                    nameCell = `
                        <td class="cell-modified">
                            ${party.name}
                            <div class="popover-container" style="display:inline-block; margin-left: 5px;">
                                <span class="history-trigger-icon"><i class="fa-solid fa-clock-rotate-left"></i></span>
                                <div class="history-popover">Giá trị cũ: ${party.prevName}</div>
                            </div>
                        </td>
                    `;
                    addListSummaryRow('Bên nhận bảo đảm', 'Tên chủ thể', 'Sửa thông tin', party.prevName, party.name);
                }
                
                if (party.prevAddress && party.prevAddress !== party.address) {
                    addrCell = `
                        <td class="cell-modified">
                            ${party.address}
                            <div class="popover-container" style="display:inline-block; margin-left: 5px;">
                                <span class="history-trigger-icon"><i class="fa-solid fa-clock-rotate-left"></i></span>
                                <div class="history-popover">Giá trị cũ: ${party.prevAddress}</div>
                            </div>
                        </td>
                    `;
                    addListSummaryRow('Bên nhận bảo đảm', 'Địa chỉ chủ thể', 'Sửa thông tin', party.prevAddress, party.address);
                }
            }

            tr.innerHTML = `
                <td>${idx + 1}</td>
                ${nameCell}
                ${addrCell}
                <td>${statusTag}</td>
            `;
            securedPartiesTableBody.appendChild(tr);
        });

        // 6. Danh sách tài sản - Hiển thị theo từng nhóm chuẩn DM_07
        const showAssetChanges = current.label.includes("Thay đổi") || 
                                current.label.includes("Xóa") || 
                                current.label.includes("Hủy") || 
                                current.label.includes("Khôi phục") || 
                                current.label.includes("Chỉnh lý");

        const isNoticeView = (current.label || '').toLowerCase().includes('thông báo xử lý');
        const isChangeNoticeView = (current.label || '').includes('Thay đổi thông báo xử lý');
        const isDeleteNoticeView = (current.label || '').includes('Xóa thông báo xử lý');
        const currentProcessingInfo = currData.processingInfo || {};
        const previousProcessingInfo = prevData?.processingInfo || {};

        const htmlEscape = (value) => String(value ?? '-')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');

        const isDeleteRegistrationView = current.label === 'Xóa đăng ký';
        const assetStatusBadge = (asset) => {
            if (!showAssetChanges && !isNoticeView) return '';
            if (asset.status === 'Bổ sung xử lý') return '<span class="table-status-tag tag-added"><i class="fa-solid fa-plus"></i> Bổ sung xử lý</span>';
            if (asset.status === 'Rút khỏi thông báo') return '<span class="table-status-tag tag-removed"><i class="fa-solid fa-minus"></i> Rút khỏi thông báo</span>';
            if (asset.status === 'Bổ sung mới') return '<span class="table-status-tag tag-added"><i class="fa-solid fa-plus"></i> Bổ sung mới</span>';
            if (asset.status === 'Đã giải chấp') {
                if (isDeleteRegistrationView) return '';
                return '<span class="table-status-tag tag-removed"><i class="fa-solid fa-minus"></i> Đã giải chấp</span>';
            }
            if (asset.status === 'Đã hủy') return '<span class="table-status-tag tag-removed"><i class="fa-solid fa-ban"></i> Đã hủy</span>';
            if (asset.status === 'Sửa thông tin') return '<span class="table-status-tag tag-modified"><i class="fa-solid fa-pen"></i> Sửa thông tin</span>';
            if (asset.status === 'Đang xử lý tài sản') return '<span class="table-status-tag tag-processing">Đang xử lý tài sản</span>';
            if (asset.status === 'Rút bớt') return '<span class="table-status-tag tag-removed"><i class="fa-solid fa-minus"></i> Rút bớt</span>';
            return '';
        };

        const getAssetBucket = (asset) => {
            const type = (asset.typeName || '').toLowerCase();
            if (type.includes('hàng hóa luân chuyển') || type.includes('kho hàng')) return 'inventory';
            if (type.includes('chứng khoán đã đăng ký tập trung')) return 'securities';
            if (type.includes('quyền tài sản')) return 'rights';
            if (type.includes('cây hằng năm') || type.includes('công trình tạm')) return 'annual';
            if (type.includes('tàu cá') || type.includes('đường thủy') || type.includes('đường sắt')) return 'vehicle';
            if (type.includes('có số khung') || type.includes('giao thông cơ giới đường bộ')) return 'road';
            return 'other';
        };

        const assetGroups = {
            road: {
                title: 'Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)',
                items: []
            },
            vehicle: {
                title: 'Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt',
                items: []
            },
            rights: {
                title: 'Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản',
                items: []
            },
            annual: {
                title: 'Cây hằng năm, công trình tạm',
                items: []
            },
            inventory: {
                title: 'Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ',
                items: []
            },
            securities: {
                title: 'Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung',
                items: []
            },
            other: {
                title: 'Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)',
                items: []
            }
        };

        const assetsForDisplay = isNoticeView
            ? (currData.assets || []).filter(asset => asset.selectedForProcessing || asset.status === 'Rút khỏi thông báo')
            : (currData.assets || []);

        assetsForDisplay.forEach(asset => {
            assetGroups[getAssetBucket(asset)].items.push(asset);

            if (!isNoticeView && showAssetChanges) {
                // Đối tượng/giá trị hiển thị theo đúng trường của từng Loại tài sản (không dùng tên tự đặt)
                const bucket = getAssetBucket(asset);
                const joinDesc = (a, b) => [a, b].filter(v => v && v !== '-').join(', ');
                const isDescBucket = bucket === 'annual' || bucket === 'other';
                const summaryObject = isDescBucket ? 'Mô tả'
                    : bucket === 'inventory' ? joinDesc(asset.goodsKind || 'Kho hàng', asset.warehouseNo)
                    : asset.name;
                const summaryValue = isDescBucket ? joinDesc(asset.name, asset.brandColor)
                    : bucket === 'inventory' ? asset.brandColor
                    : `${asset.name} (${asset.brandColor})`;
                if (asset.status === 'Bổ sung mới') {
                    addListSummaryRow('Tài sản bảo đảm', summaryObject, 'Bổ sung mới', '-', summaryValue);
                } else if (asset.status === 'Rút bớt' || asset.status === 'Đã giải chấp' || asset.status === 'Đã hủy') {
                    addListSummaryRow('Tài sản bảo đảm', summaryObject, 'Rút bớt', summaryValue, '-');
                } else if (asset.status === 'Sửa thông tin' && isDescBucket) {
                    const prevDesc = joinDesc(asset.prevName || asset.name, asset.prevBrandColor || asset.brandColor);
                    const currDesc = joinDesc(asset.name, asset.brandColor);
                    if (prevDesc !== currDesc) addListSummaryRow('Tài sản bảo đảm', 'Mô tả', 'Sửa thông tin', prevDesc, currDesc);
                } else if (asset.status === 'Sửa thông tin') {
                    if (asset.prevName && asset.prevName !== asset.name && bucket !== 'inventory') {
                        const nameLabel = { road: 'Tên phương tiện', vehicle: 'Tên phương tiện, nhãn hiệu', rights: 'Tên quyền' }[bucket] || 'Tên tài sản';
                        addListSummaryRow('Tài sản bảo đảm', nameLabel, 'Sửa thông tin', asset.prevName, asset.name);
                    }
                    if (asset.prevBrandColor && asset.prevBrandColor !== asset.brandColor) {
                        const detailLabel = { road: 'Nhãn hiệu, màu sơn', vehicle: 'Tên phương tiện, nhãn hiệu', rights: 'Căn cứ phát sinh quyền', inventory: 'Giá trị hàng hóa/Tên, loại hàng hóa' }[getAssetBucket(asset)] || 'Mô tả';
                        addListSummaryRow('Tài sản bảo đảm', detailLabel, 'Sửa thông tin', asset.prevBrandColor, asset.brandColor);
                    }
                    if (asset.prevFrameNo && asset.prevFrameNo !== asset.frameNo) {
                        addListSummaryRow('Tài sản bảo đảm', 'Số khung', 'Sửa thông tin', asset.prevFrameNo, asset.frameNo);
                    }
                }
            }
        });

        const blockHtml = (groupKey, bodyHtml) => {
            const group = assetGroups[groupKey];
            const hasProcessingChange = isChangeNoticeView && (
                currentProcessingInfo.reason !== previousProcessingInfo.reason ||
                currentProcessingInfo.time !== previousProcessingInfo.time ||
                currentProcessingInfo.location !== previousProcessingInfo.location
            );
            const hasChange = group.items.some(asset => ['Bổ sung mới', 'Rút bớt', 'Đã giải chấp', 'Đã hủy', 'Sửa thông tin', 'Bổ sung xử lý', 'Rút khỏi thông báo'].includes(asset.status)) || hasProcessingChange;
            const hiddenClass = diffToggle.checked && !hasChange ? ' ucps-asset-type-hidden' : '';
            return `
                <div class="ucps-review-asset-block${hiddenClass}" data-asset-group="${groupKey}" data-has-change="${hasChange}">
                    <div class="ucps-review-asset-title">
                        <span>${htmlEscape(group.title)}</span>
                    </div>
                    <div class="ucps-review-asset-body">
                        ${bodyHtml}
                    </div>
                </div>
            `;
        };

        const processingInfoHtml = (items = []) => {
            if (!isNoticeView) return '';
            const isAddedOrRemovedOnlyGroup = isChangeNoticeView &&
                items.length > 0 &&
                items.every(asset => ['Bổ sung xử lý', 'Rút khỏi thông báo'].includes(asset.status));
            const renderNoticeChangedText = (fieldKey, currentValue) => {
                const previousValue = previousProcessingInfo[fieldKey];
                return isChangeNoticeView && !isAddedOrRemovedOnlyGroup
                    ? renderChangedText(currentValue, previousValue)
                    : htmlEscape(currentValue || '-');
            };

            return `
                <div class="ucps-processing-info" data-status="${isChangeNoticeView ? 'Sửa thông tin' : 'Thông tin xử lý'}" style="margin-top: 14px; border: 1px solid #BFDBFE; border-left: 4px solid var(--primary-color); border-radius: var(--border-radius-md); background: #EFF6FF; padding: 12px 14px;">
                    <div style="font-weight: 800; color: var(--primary-color); margin-bottom: 10px;">
                        <i class="fa-solid fa-gavel"></i> Thông tin xử lý tài sản
                    </div>
                    <div class="info-grid-3">
                        <div class="info-field" style="padding: 0;">
                            <span class="field-label">Lý do xử lý</span>
                            <span class="field-value">${renderNoticeChangedText('reason', currentProcessingInfo.reason)}</span>
                        </div>
                        <div class="info-field" style="padding: 0;">
                            <span class="field-label">Thời gian xử lý</span>
                            <span class="field-value">${renderNoticeChangedText('time', currentProcessingInfo.time)}</span>
                        </div>
                        <div class="info-field" style="padding: 0;">
                            <span class="field-label">Địa điểm xử lý</span>
                            <span class="field-value">${renderNoticeChangedText('location', currentProcessingInfo.location)}</span>
                        </div>
                        ${isDeleteNoticeView ? `
                            <div class="info-field" style="padding: 0; grid-column: 1 / -1;">
                                <span class="field-label">Lý do xóa thông báo</span>
                                <span class="field-value">${htmlEscape(currData.deleteNoticeInfo?.reason || 'Các bên thỏa thuận không xử lý tài sản bảo đảm.')}</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `;
        };

        const renderRoadTable = (items) => `
            <div style="font-weight: 700; color: var(--primary-color); margin-bottom: 10px;">Số khung</div>
            <div style="overflow-x: auto;">
                <table class="grid-view-table">
                    <thead>
                        <tr>
                            <th style="width: 56px; text-align: center;">STT</th>
                            <th>TÊN PHƯƠNG TIỆN</th>
                            <th>NHÃN HIỆU, MÀU SƠN</th>
                            <th>SỐ KHUNG</th>
                            <th>SỐ MÁY</th>
                            <th>BIỂN SỐ</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.map((asset, idx) => `
                            <tr data-status="${htmlEscape(asset.status)}">
                                <td style="text-align:center;">${idx + 1}</td>
                                <td>${htmlEscape(asset.name)} ${assetStatusBadge(asset)}</td>
                                <td>${htmlEscape(asset.brandColor)}</td>
                                <td><code>${htmlEscape(asset.frameNo)}</code></td>
                                <td><code>${htmlEscape(asset.engineNo)}</code></td>
                                <td><code>${htmlEscape(asset.plateNo || '-')}</code></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            ${processingInfoHtml(items)}
        `;

        const renderVehicleTable = (items) => `
            <div style="font-weight: 700; color: var(--primary-color); margin-bottom: 10px;">Phương tiện</div>
            <div style="overflow-x: auto;">
                <table class="grid-view-table">
                    <thead>
                        <tr>
                            <th style="width: 56px; text-align: center;">STT</th>
                            <th>TÊN PHƯƠNG TIỆN, NHÃN HIỆU</th>
                            <th>TÊN/HỌ TÊN CHỦ PHƯƠNG TIỆN/CHỦ SỞ HỮU</th>
                            <th>SỐ ĐĂNG KÝ</th>
                            <th>CƠ QUAN CẤP GIẤY CHỨNG NHẬN</th>
                            <th>CẤP PHƯƠNG TIỆN</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${items.map((asset, idx) => `
                            <tr data-status="${htmlEscape(asset.status)}">
                                <td style="text-align:center;">${idx + 1}</td>
                                <td>${htmlEscape(asset.name)}<br><span style="color: var(--text-muted);">${htmlEscape(asset.brandColor)}</span> ${assetStatusBadge(asset)}</td>
                                <td>${htmlEscape(asset.ownerName || currData.securingParties?.[0]?.name || '-')}</td>
                                <td><code>${htmlEscape(asset.registrationNo || asset.plateNo || '-')}</code></td>
                                <td>${htmlEscape(asset.certificateAgency || '-')}</td>
                                <td>${htmlEscape(asset.vehicleLevel || '-')}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            ${processingInfoHtml(items)}
        `;

        const renderChangedText = (currentValue, previousValue) => {
            const hasChanged = showAssetChanges && previousValue && previousValue !== currentValue;
            const escapedCurrent = htmlEscape(currentValue);
            if (!hasChanged) return escapedCurrent;

            return `
                <span class="cell-modified">
                    ${escapedCurrent}
                    <div class="popover-container" style="display:inline-block; margin-left: 5px;">
                        <span class="history-trigger-icon"><i class="fa-solid fa-clock-rotate-left"></i></span>
                        <div class="history-popover">Giá trị cũ: ${htmlEscape(previousValue)}</div>
                    </div>
                </span>
            `;
        };

        const isRemovedStatus = s => ['Rút bớt', 'Đã giải chấp', 'Đã hủy', 'Rút khỏi thông báo'].includes(s);

        // Quyền tài sản: Tên quyền, Căn cứ phát sinh quyền
        const renderRightsAssets = (items) => items.map(asset => `
            <div data-status="${htmlEscape(asset.status)}" class="info-grid-2" style="gap: 12px 20px;">
                <div class="info-field" style="padding: 0;"><span class="field-label">Tên quyền ${assetStatusBadge(asset)}</span><span class="field-value">${renderChangedText(asset.name, asset.status === 'Bổ sung xử lý' ? null : asset.prevName)}</span></div>
                <div class="info-field" style="padding: 0;"><span class="field-label">Căn cứ phát sinh quyền</span><span class="field-value">${renderChangedText(asset.brandColor, asset.status === 'Bổ sung xử lý' ? null : asset.prevBrandColor)}</span></div>
            </div>
        `).join('<div style="height: 10px;"></div>') + processingInfoHtml(items);

        // Cây hằng năm, công trình tạm / Các động sản khác: 01 trường Mô tả duy nhất cho mỗi loại tài sản
        const composeDesc = (name, detail) => [name, detail].filter(v => v && v !== '-').join(', ');
        const renderDescAssets = (items) => {
            const shown = items.filter(a => !isRemovedStatus(a.status)).length ? items.filter(a => !isRemovedStatus(a.status)) : items;
            const text = shown.map(a => composeDesc(a.name, a.brandColor)).join('; ');
            const hasPrev = shown.some(a => a.status !== 'Bổ sung xử lý' && (a.prevName || a.prevBrandColor));
            const prevText = hasPrev ? shown.map(a => composeDesc(a.prevName || a.name, a.prevBrandColor || a.brandColor)).join('; ') : null;
            const flagged = shown.find(a => a.status && a.status !== 'Đang bảo đảm') || shown[0] || {};
            return `
            <div class="info-field" data-status="${htmlEscape(flagged.status || '')}" style="padding: 0;">
                <span class="field-label">Mô tả ${flagged.status ? assetStatusBadge(flagged) : ''}</span>
                <span class="field-value" style="display: block;">${renderChangedText(text, prevText)}</span>
            </div>` + processingInfoHtml(items);
        };

        // Hàng hóa luân chuyển / Kho hàng: Hàng hóa luân chuyển/Kho hàng, Giá trị hàng hóa/Tên loại hàng hóa, Địa chỉ kho hàng, Số hiệu kho hàng
        const renderInventoryAssets = (items) => items.map(asset => {
            const kind = asset.goodsKind || 'Kho hàng';
            const noPrev = asset.status === 'Bổ sung xử lý';
            return `
            <div data-status="${htmlEscape(asset.status)}" class="info-grid-2" style="gap: 12px 20px;">
                <div class="info-field" style="padding: 0;"><span class="field-label">Hàng hóa luân chuyển / Kho hàng ${assetStatusBadge(asset)}</span><span class="field-value">${htmlEscape(kind)}</span></div>
                <div class="info-field" style="padding: 0;"><span class="field-label">Giá trị hàng hóa/Tên, loại hàng hóa</span><span class="field-value">${renderChangedText(asset.brandColor, noPrev ? null : asset.prevBrandColor)}</span></div>
                ${kind === 'Kho hàng' ? `
                <div class="info-field" style="padding: 0;"><span class="field-label">Địa chỉ kho hàng</span><span class="field-value">${htmlEscape(asset.warehouseAddress || '-')}</span></div>
                <div class="info-field" style="padding: 0;"><span class="field-label">Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng</span><span class="field-value">${htmlEscape(asset.warehouseNo || '-')}</span></div>` : ''}
            </div>`;
        }).join('<div style="height: 10px;"></div>') + processingInfoHtml(items);

        const renderSecuritiesAssets = (items) => items.map(asset => {
            const t = asset.vsdcTime || {};
            // Chứng khoán đã đăng ký tập trung: chỉ hiển thị Bảng Thời điểm đăng ký tại VSDC, không có phần mô tả
            return `
            <div data-status="${htmlEscape(asset.status)}" style="font-weight: 700; color: var(--primary-color); margin: 0 0 8px;">Thời điểm đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung tại Tổng công ty lưu ký và bù trừ chứng khoán Việt Nam ${assetStatusBadge(asset)}</div>
            <div style="overflow-x: auto;">
                <table class="grid-view-table">
                    <thead><tr><th>GIỜ</th><th>PHÚT</th><th>NGÀY</th><th>THÁNG</th><th>NĂM</th></tr></thead>
                    <tbody><tr><td>${htmlEscape(t.hour || '-')}</td><td>${htmlEscape(t.minute || '-')}</td><td>${htmlEscape(t.day || '-')}</td><td>${htmlEscape(t.month || '-')}</td><td>${htmlEscape(t.year || '-')}</td></tr></tbody>
                </table>
            </div>`;
        }).join('<div style="height: 10px;"></div>') + processingInfoHtml(items);

        const assetHtml = [];
        if (assetGroups.road.items.length) assetHtml.push(blockHtml('road', renderRoadTable(assetGroups.road.items)));
        if (assetGroups.vehicle.items.length) assetHtml.push(blockHtml('vehicle', renderVehicleTable(assetGroups.vehicle.items)));
        if (assetGroups.rights.items.length) assetHtml.push(blockHtml('rights', renderRightsAssets(assetGroups.rights.items)));
        if (assetGroups.annual.items.length) assetHtml.push(blockHtml('annual', renderDescAssets(assetGroups.annual.items)));
        if (assetGroups.inventory.items.length) assetHtml.push(blockHtml('inventory', renderInventoryAssets(assetGroups.inventory.items)));
        if (assetGroups.securities.items.length) assetHtml.push(blockHtml('securities', renderSecuritiesAssets(assetGroups.securities.items)));
        if (assetGroups.other.items.length) assetHtml.push(blockHtml('other', renderDescAssets(assetGroups.other.items)));

        if (assetTypeSections) {
            assetTypeSections.innerHTML = assetHtml.join('');
        }
        if (assetsEmpty) {
            assetsEmpty.style.display = assetHtml.length ? 'none' : 'block';
        }

        // Khối V hiển thị khi giao dịch có ít nhất 01 phiên bản so sánh được (Đăng ký thay đổi, Thay đổi thông báo xử lý tài sản bảo đảm)
        sectionSummaryOfChanges.style.display = mockTimelineData.some(canShowDiffToggle) ? 'block' : 'none';   // kể cả phiên bản Bị từ chối

        // Phiên bản không thuộc 02 loại so sánh được: bảng không có dòng thay đổi [MSG-INF-DK-KT-003]
        if (!canShowDiffToggle(current)) {
            summaryTableBody.innerHTML = `<tr><td colspan="6" style="padding: 15px; text-align: center; color: var(--text-muted); font-style: italic;">Phiên bản này không có dữ liệu so sánh.</td></tr>`;
        } else if (summaryIdx === 1) {   // [MSG-INF-DK-KT-001]
            summaryTableBody.innerHTML = `
                <tr>
                    <td colspan="6" style="padding: 15px; text-align: center; color: var(--text-muted); font-style: italic;">
                        Không phát hiện biến động dữ liệu so với phiên bản trước đó.
                    </td>
                </tr>
            `;
        }

        // Re-apply diff filters if checked
        applyDiffFilter();

        // Render dynamic actions
        renderActionButtons();

        // Khối V ở chế độ «Tất cả phiên bản»: dựng lại bảng tổng hợp (không phụ thuộc phiên bản đang chọn)
        if (ttPhamVi === 'tat_ca' && !ttDangTongHop) veTatCaPhienBan();
        else if (!ttDangTongHop) datCotPhienBan(false);
    }

    // ===== Khối V - chế độ «Tất cả phiên bản» (SRS Xem chi tiết hồ sơ dành cho Cán bộ, khối V) =====
    // Gộp mọi thay đổi của các phiên bản (trừ Đăng ký lần đầu và phiên bản bị từ chối), mỗi phiên bản so với phiên bản Hoàn thành liền trước,
    // thêm cột Phiên bản; sắp xếp theo phiên bản từ cũ tới mới; phân trang 20 dòng.
    var ttPhamVi = 'phien_ban', ttDangTongHop = false, ttDong = [], ttTrang = 1;   // var: calculateAndRenderDetails được gọi trước dòng này khi tải trang
    let TT_KICH = 20;   // mặc định 20 dòng, chọn được 10, 20, 50, 100 (quy chuẩn 7)
    // Phiên bản so sánh được: Đăng ký thay đổi, Thay đổi thông báo xử lý tài sản bảo đảm, không Bị từ chối
    function laPhienBanSoSanh(v) { return !!v && canShowDiffToggle(v) && v.statusText !== 'Bị từ chối'; }
    // Nhánh nghiệp vụ: đăng ký (Đăng ký lần đầu, Đăng ký thay đổi) hoặc thông báo xử lý (lần đầu, thay đổi)
    function phienBanTruoc(v) {
        const NHANH = { dk: ['Đăng ký lần đầu', 'Đăng ký thay đổi'], tb: ['Thông báo xử lý tài sản bảo đảm lần đầu', 'Thay đổi thông báo xử lý tài sản bảo đảm'] };
        const i = mockTimelineData.findIndex(x => x.version === v.version);
        const loai = getCleanRegistrationCase(v);
        const goc = NHANH.tb.includes(loai) ? NHANH.tb : NHANH.dk.includes(loai) ? NHANH.dk : null;
        for (let j = i + 1; j < mockTimelineData.length; j++) {
            const x = mockTimelineData[j];
            if (x.statusText !== 'Hoàn thành') continue;
            if (!goc || goc.includes(getCleanRegistrationCase(x))) return x;
        }
        return null;
    }
    function tenPhienBan(v) { return `${getCleanRegistrationCase(v)} - ${v.regCode || ''}`; }
    function datCotPhienBan(hien) {
        document.querySelectorAll('.tt-cot-phien-ban').forEach(e => { e.style.display = hien ? '' : 'none'; });
        const pt = document.getElementById('ttPhanTrang'); if (pt && !hien) pt.style.display = 'none';
    }
    function veTatCaPhienBan() {
        const dangChon = currentSelectedVersion;
        ttDangTongHop = true;
        ttDong = [];
        const ds = mockTimelineData.filter(laPhienBanSoSanh).slice().reverse();   // phiên bản Đăng ký thay đổi, Thay đổi thông báo xử lý, kể cả phiên bản đang xử lý
        ds.forEach(v => {
            calculateAndRenderDetails(v, phienBanTruoc(v));
            [...summaryTableBody.rows].forEach(tr => { if (tr.cells.length >= 6) ttDong.push({ phienBan: tenPhienBan(v), o: [...tr.cells].slice(1).map(td => td.outerHTML) }); });
        });
        if (dangChon) calculateAndRenderDetails(dangChon, phienBanTruoc(dangChon));
        ttDangTongHop = false;
        if (sectionSummaryOfChanges) sectionSummaryOfChanges.style.display = mockTimelineData.some(canShowDiffToggle) ? 'block' : 'none';   // khối V theo giao dịch, không theo phiên bản đang chọn
        datCotPhienBan(true);
        ttTrang = 1; veTrangTongHop();
    }
    function veTrangTongHop() {
        const tong = ttDong.length, soTrang = Math.max(1, Math.ceil(tong / TT_KICH));
        ttTrang = Math.min(ttTrang, soTrang);
        const dau = (ttTrang - 1) * TT_KICH, phan = ttDong.slice(dau, dau + TT_KICH);
        const td = 'padding: 10px; border-bottom: 1px solid var(--border-color);';
        summaryTableBody.innerHTML = phan.length
            ? phan.map((d, i) => `<tr><td style="${td}">${dau + i + 1}</td><td style="${td} white-space: nowrap; font-weight: 600;">${d.phienBan}</td>${d.o.join('')}</tr>`).join('')
            : `<tr><td colspan="7" style="padding: 15px; text-align: center; color: var(--text-muted); font-style: italic;">Không phát hiện biến động dữ liệu qua các phiên bản.</td></tr>`;   // [MSG-INF-DK-KT-002]
        const pt = document.getElementById('ttPhanTrang');
        const tu = tong ? dau + 1 : 0, den = Math.min(dau + TT_KICH, tong);
        let so = ''; for (let p = 1; p <= soTrang; p++) so += `<button type="button" data-tt="${p}" class="${p === ttTrang ? 'active' : ''}"${tong ? '' : ' disabled'}>${p}</button>`;
        const khoa = (dk) => (dk || !tong) ? ' disabled' : '';
        pt.innerHTML = `<span class="tt-trai">Số dòng hiển thị: <select aria-label="Số dòng hiển thị">${[10, 20, 50, 100].map(n => `<option${n === TT_KICH ? ' selected' : ''}>${n}</option>`).join('')}</select> Hiển thị ${tu}-${den} trong tổng số ${tong} bản ghi</span>`
            + `<span class="tt-nut"><button type="button" data-tt="1"${khoa(ttTrang === 1)} title="Trang đầu">|&lt;&lt;</button><button type="button" data-tt="${ttTrang - 1}"${khoa(ttTrang === 1)} title="Trang trước">&lt;</button>${so}<button type="button" data-tt="${ttTrang + 1}"${khoa(ttTrang === soTrang)} title="Trang sau">&gt;</button><button type="button" data-tt="${soTrang}"${khoa(ttTrang === soTrang)} title="Trang cuối">&gt;&gt;|</button></span>`;
        pt.style.display = 'flex';
        pt.querySelectorAll('[data-tt]').forEach(b => b.onclick = () => { ttTrang = +b.dataset.tt; veTrangTongHop(); });
        pt.querySelector('select').onchange = e => { TT_KICH = +e.target.value; ttTrang = 1; veTrangTongHop(); };
    }
    document.querySelectorAll('[name="ttPhamVi"]').forEach(r => r.addEventListener('change', () => {
        ttPhamVi = r.value;
        if (ttPhamVi === 'tat_ca') veTatCaPhienBan();
        else if (currentSelectedVersion) { datCotPhienBan(false); calculateAndRenderDetails(currentSelectedVersion, phienBanTruoc(currentSelectedVersion)); }
    }));

    // ===== Vùng tiêu đề - nút «Xem dự thảo» (SRS khối II) =====
    // Hiển thị khi hồ sơ được mở đang Duyệt chờ ký hoặc Chờ ký; mở dự thảo văn bản đang chờ ký:
    // Thông báo từ chối khi hồ sơ được trình ký từ chối, trường hợp khác là Văn bản chứng nhận (Mẫu số 05d).
    (function ganXemDuThao() {
        const nut = document.getElementById('btnXemDuThao');
        if (!nut || !listProfile || !['Duyệt chờ ký', 'Chờ ký'].includes(listProfile.status)) return;
        nut.style.display = 'inline-flex';
        nut.addEventListener('click', () => {
            const P = window.PdkPopups;
            const baoLoi = () => { const m = 'Không sinh được file PDF dự thảo. Vui lòng thử lại sau.'; if (P && P.toast) P.toast(m, 'error'); else alert(m); };   // [MSG-ERR-DK-017]
            try {
                if (!P || !P.buildCertificateDraft) { baoLoi(); return; }
                // Chờ ký: mở dự thảo đã khóa của lượt trình đang chờ (Thông báo từ chối hoặc Văn bản chứng nhận); Duyệt chờ ký: sinh dự thảo xem thử theo dữ liệu hiện hành
                const tuChoi = listProfile.status === 'Chờ ký' && (listProfile.rejectDraftFile || listProfile.rejectReason);
                const kq = tuChoi ? P.buildRejectDraft(listProfile, listProfile.rejectReason || '', listProfile.rejectGuide || '', listProfile.rejectLeader || null)
                    : P.buildCertificateDraft(listProfile, null);
                if (kq === false) baoLoi();
            } catch (e) { console.error(e); baoLoi(); }
        });
    })();

    // Toggle showing only modified elements
    function applyDiffFilter() {
        const isDiffOnly = diffToggle.checked;

        // 1. Registrant Info
        const registrantFields = sectionRegistrantInfo.querySelectorAll('.info-field');
        let hasRegistrantDiff = false;
        registrantFields.forEach(field => {
            const isMod = field.getAttribute('data-modified') === 'true';
            const isVisible = field.style.display !== 'none';
            if (isDiffOnly) {
                if (isMod && isVisible) {
                    field.style.display = 'flex';
                    hasRegistrantDiff = true;
                } else {
                    field.style.display = 'none';
                }
            } else {
                // Restore visibility
                if (field.id === 'registrantDocField' && !currentSelectedVersion.data.registrantDoc) {
                    field.style.display = 'none';
                } else {
                    field.style.display = 'flex';
                    hasRegistrantDiff = true;
                }
            }
        });
        sectionRegistrantInfo.style.display = (isDiffOnly && !hasRegistrantDiff) ? 'none' : 'block';

        // 2. Reference Info
        const referenceFields = originalReferenceGrid.querySelectorAll('.info-field');
        let hasReferenceDiff = false;
        referenceFields.forEach(field => {
            const isMod = field.getAttribute('data-modified') === 'true';
            const isVisible = field.style.display !== 'none';
            if (isDiffOnly) {
                if (isMod && isVisible) {
                    field.style.display = 'flex';
                    hasReferenceDiff = true;
                } else {
                    field.style.display = 'none';
                }
            } else {
                // Restore visibility based on rules
                const fId = field.id;
                if ((fId === 'firstRegNoField' || fId === 'firstRegDateField') && getCleanRegistrationCase(currentSelectedVersion) === 'Đăng ký lần đầu') {
                    field.style.display = 'none';
                } else if ((fId === 'copyRegNoField' || fId === 'copyCountField') && !currentSelectedVersion.title.includes("bản sao")) {
                    field.style.display = 'none';
                } else {
                    field.style.display = 'flex';
                    hasReferenceDiff = true;
                }
            }
        });
        sectionOriginalReference.style.display = (isDiffOnly && !hasReferenceDiff) ? 'none' : 'block';

        // 3. General Info
        const generalFields = generalInfoGrid.querySelectorAll('.info-field');
        let hasGeneralDiff = false;
        generalFields.forEach(field => {
            const isMod = field.getAttribute('data-modified') === 'true';
            const isVisible = field.style.display !== 'none';
            if (isDiffOnly) {
                if (isMod && isVisible) {
                    field.style.display = 'flex';
                    hasGeneralDiff = true;
                } else {
                    field.style.display = 'none';
                }
            } else {
                // Restore visibility based on transaction type
                const fId = field.id;
                const transType = currentSelectedVersion.data.transactionType;
                if (fId === 'measureTypeField') {
                    field.style.display = (transType === 'Biện pháp bảo đảm') ? 'flex' : 'none';
                } else if (fId === 'contractTypeField') {
                    field.style.display = (transType === 'Hợp đồng') ? 'flex' : 'none';
                } else if (fId === 'exemptFeeField' || fId === 'exemptFeeDocField') {
                    field.style.display = (currentSelectedVersion.data.exemptFee === 'Có') ? 'flex' : 'none';
                } else {
                    field.style.display = 'flex';
                    hasGeneralDiff = true;
                }
            }
        });
        sectionGeneralInfo.style.display = (isDiffOnly && !hasGeneralDiff) ? 'none' : 'block';

        // 4. Securing Parties
        const securingRows = securingPartiesTableBody.querySelectorAll('tr');
        let hasSecuringDiff = false;
        securingRows.forEach(row => {
            const status = row.getAttribute('data-status');
            const isChange = status === 'Bổ sung mới' || status === 'Rút bớt' || status === 'Sửa thông tin';
            if (isDiffOnly) {
                if (isChange) {
                    row.style.display = '';
                    hasSecuringDiff = true;
                } else {
                    row.style.display = 'none';
                }
            } else {
                row.style.display = '';
                hasSecuringDiff = true;
            }
        });
        sectionSecuringParties.style.display = (isDiffOnly && !hasSecuringDiff) ? 'none' : 'block';

        // 5. Secured Parties
        const securedRows = securedPartiesTableBody.querySelectorAll('tr');
        let hasSecuredDiff = false;
        securedRows.forEach(row => {
            const status = row.getAttribute('data-status');
            const isChange = status === 'Bổ sung mới' || status === 'Rút bớt' || status === 'Sửa thông tin';
            if (isDiffOnly) {
                if (isChange) {
                    row.style.display = '';
                    hasSecuredDiff = true;
                } else {
                    row.style.display = 'none';
                }
            } else {
                row.style.display = '';
                hasSecuredDiff = true;
            }
        });
        sectionSecuredParties.style.display = (isDiffOnly && !hasSecuredDiff) ? 'none' : 'block';

        // 6. Assets
        const assetRows = assetTypeSections ? assetTypeSections.querySelectorAll('[data-status]') : [];
        let hasAssetDiff = false;
        assetRows.forEach(row => {
            const status = row.getAttribute('data-status');
            const isChange = status === 'Bổ sung mới' ||
                status === 'Rút bớt' ||
                status === 'Đã giải chấp' ||
                status === 'Đã hủy' ||
                status === 'Sửa thông tin' ||
                status === 'Bổ sung xử lý' ||
                status === 'Rút khỏi thông báo';
            if (isDiffOnly) {
                if (isChange) {
                    row.style.display = '';
                    hasAssetDiff = true;
                } else {
                    row.style.display = 'none';
                }
            } else {
                row.style.display = '';
                hasAssetDiff = true;
            }
        });
        // Ẩn cả khối Loại tài sản không còn dòng biến động nào (giống Website Khách hàng)
        const assetBlocks = assetTypeSections ? assetTypeSections.querySelectorAll('[data-asset-group]') : [];
        assetBlocks.forEach(block => {
            const visibleRows = block.querySelectorAll('[data-status]:not([style*="display: none"])');
            block.classList.toggle('ucps-asset-type-hidden', isDiffOnly && visibleRows.length === 0);
        });
        sectionAssets.style.display = (isDiffOnly && !hasAssetDiff) ? 'none' : 'block';
    }

    // Set up event listeners
    function setupEventListeners() {
        if (typeof flatpickr !== 'undefined') {
            flatpickr("#filterFromDate", { dateFormat: "d/m/Y", allowInput: true });
            flatpickr("#filterToDate", { dateFormat: "d/m/Y", allowInput: true });
        }
        // Toggle Switch
        diffToggle.addEventListener('change', applyDiffFilter);

        // Back to search
        if (btnBackToSearch) {
            btnBackToSearch.addEventListener('click', function () {
                goBack();
            });
        }

        // Download result documents toast intercept
        document.addEventListener('click', function (e) {
            const pdfBtn = e.target.closest('.btn-download-pdf');
            if (pdfBtn) {
                e.preventDefault();
                const code = pdfBtn.getAttribute('data-code') || 'tailieuhoso';
                showDownloadToast(`Van-ban-ket-qua-${code}.pdf`);
            }
        });

        // PDF click triggers for specialized panels
        btnDownloadDeRegPdf.addEventListener('click', function (e) {
            e.preventDefault();
            const code = btnDownloadDeRegPdf.getAttribute('data-code') || '12345-XD';
            showDownloadToast(`Thong_bao_xoa_dang_ky_${code}.pdf`);
        });

        btnDownloadCancelPdf.addEventListener('click', function (e) {
            e.preventDefault();
            const code = btnDownloadCancelPdf.getAttribute('data-code') || '12345-HD';
            showDownloadToast(`Thong_bao_huy_dang_ky_${code}.pdf`);
        });

        btnDownloadRestorePdf.addEventListener('click', function (e) {
            e.preventDefault();
            const code = btnDownloadRestorePdf.getAttribute('data-code') || '12345-KF';
            showDownloadToast(`Thong_bao_khoi_phuc_${code}.pdf`);
        });

        btnDownloadEditPdf.addEventListener('click', function (e) {
            e.preventDefault();
            const code = btnDownloadEditPdf.getAttribute('data-code') || '12345-CL';
            showDownloadToast(`Thong_bao_chinh_ly_${code}.pdf`);
        });

        // Load More Timeline versions
        btnLoadMoreTimeline.addEventListener('click', function() {
            visibleCount += 10;
            renderTimeline(false);
        });

        // Thu gọn danh sách phiên bản về 10 phiên bản đầu tiên theo bộ lọc hiện tại
        if (btnCollapseTimeline) {
            btnCollapseTimeline.addEventListener('click', function() {
                visibleCount = 10;
                renderTimeline(false);
            });
        }

        // Tìm kiếm / Xóa lọc phiên bản trên Sidebar (giống Website Khách hàng)
        const setTimelineDateError = (message) => {
            let err = document.getElementById('timelineDateError');
            if (!err) {
                err = document.createElement('div');
                err.id = 'timelineDateError';
                err.style.cssText = 'color: var(--danger-color, #DC2626); font-size: 11.5px; margin: -4px 0 10px;';
                document.querySelector('.timeline-date-filters').insertAdjacentElement('afterend', err);
            }
            err.textContent = message || '';
            err.style.display = message ? '' : 'none';
            [filterFromDate, filterToDate].forEach(el => { el.style.borderColor = message ? 'var(--danger-color, #DC2626)' : ''; });
        };
        const applyTimelineFilters = () => {
            const fromDate = (filterFromDate.value || '').trim();
            const toDate = (filterToDate.value || '').trim();
            const fromObj = parseDate(fromDate);
            const toObj = parseDate(toDate);
            if (fromObj && toObj && fromObj > toObj) {
                setTimelineDateError('Từ ngày không được lớn hơn Đến ngày'); // [MSG-ERR-VAL-007]
                return;
            }
            setTimelineDateError('');
            activeTimelineFilters = {
                query: (timelineSearchInput.value || '').trim(),
                registrationCase: filterRegistrationCase ? filterRegistrationCase.value : 'Tất cả',
                fromDate,
                toDate
            };
            renderTimeline(true);
        };
        const clearTimelineFilters = () => {
            timelineSearchInput.value = '';
            if (filterRegistrationCase) filterRegistrationCase.value = 'Tất cả';
            [filterFromDate, filterToDate].forEach(el => { if (el._flatpickr) el._flatpickr.clear(); el.value = ''; });
            setTimelineDateError('');
            activeTimelineFilters = { query: '', registrationCase: 'Tất cả', fromDate: '', toDate: '' };
            renderTimeline(true);
        };
        if (btnSearchTimeline) btnSearchTimeline.addEventListener('click', applyTimelineFilters);
        if (btnClearTimelineFilters) btnClearTimelineFilters.addEventListener('click', clearTimelineFilters);
        timelineSearchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                applyTimelineFilters();
            }
        });

        // Demo switcher event handlers (nếu có)
        const btnSwitchHistory = document.getElementById('btnSwitchHistory');
        const btnSwitchSingle = document.getElementById('btnSwitchSingle');

        if (btnSwitchHistory && btnSwitchSingle) {
            if (isSingleMode) {
                btnSwitchSingle.style.backgroundColor = '#3B82F6';
                btnSwitchHistory.style.backgroundColor = '#4B5563';
            } else {
                btnSwitchHistory.style.backgroundColor = '#3B82F6';
                btnSwitchSingle.style.backgroundColor = '#4B5563';
            }

            btnSwitchHistory.addEventListener('click', function() {
                window.location.search = '?mode=multi';
            });
            btnSwitchSingle.addEventListener('click', function() {
                window.location.search = '?mode=single';
            });
        }
    }

        // Render dynamic officer actions
        function renderActionButtons() {
            const container = document.getElementById('action-buttons-container');
            if (!container) return;

            container.innerHTML = '';
            if (!currentSelectedVersion) return;

            // Map mockup statuses for demonstration of the flow
            let status = currentSelectedVersion.statusText || 'Hoàn thành';
            if (currentSelectedVersion.version === 6) {
                status = 'Chờ duyệt';
            } else if (currentSelectedVersion.version === 7) {
                status = 'Duyệt chờ ký';
            } else if (currentSelectedVersion.version === 8) {
                status = 'Chờ ký';
            }

            // Hồ sơ mở từ danh sách Xử lý Phiếu đăng ký: nút thao tác theo trạng thái hiện tại của bản ghi
            if (listProfile) status = listProfile.status;

            let buttonsHtml = '';

            // Mở từ Tra cứu hồ sơ: chế độ chỉ đọc, chỉ hiển thị nút Đóng (quay lại Tra cứu hồ sơ)
            if (!coXuLy) {
                container.innerHTML = `<button class="btn-back" style="font-size:13px;" onclick="goBack()"><i class="fa-solid fa-xmark"></i> Đóng</button>`;
                return;
            }

            if (status === 'Chờ duyệt') {
                buttonsHtml = `
                    <button class="btn-back" style="background-color: var(--success-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('duyet')"><i class="fa fa-check"></i> Duyệt</button>
                    <button class="btn-back" style="background-color: var(--primary-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('trinhky')"><i class="fa-solid fa-file-signature"></i> Trình ký</button>
                    <button class="btn-back" style="background-color: var(--danger-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('tuchoi')"><i class="fa fa-ban"></i> Từ chối</button>
                    <button class="btn-back" style="font-size:13px;" onclick="goBack()"><i class="fa-solid fa-xmark"></i> Đóng</button>
                `;
            } else if (status === 'Duyệt chờ ký') {
                buttonsHtml = `
                    <button class="btn-back" style="background-color: var(--primary-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('trinhky')"><i class="fa-solid fa-file-signature"></i> Trình ký</button>
                    <button class="btn-back" style="background-color: var(--danger-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('tuchoi')"><i class="fa fa-ban"></i> Từ chối</button>
                    <button class="btn-back" style="background-color: #64748B; color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('huyduyet')"><i class="fa-solid fa-rotate-left"></i> Hủy duyệt</button>
                    <button class="btn-back" style="font-size:13px;" onclick="goBack()"><i class="fa-solid fa-xmark"></i> Đóng</button>
                `;
            } else if (status === 'Chờ ký' && isLeaderView && listProfile) {
                // Màn Xem chi tiết Phiếu đăng ký chờ ký: Đóng; Từ chối, Ký duyệt chỉ khi người dùng là người ký ở cấp hiện hành (trình ký nhiều cấp)
                const laNguoiKy = !window.BpbdKy || window.BpbdKy.laNguoiKyHienHanh('pdk:' + listProfile.id);
                const go = act => `sessionStorage.setItem('ldPdkDetailUrl', window.location.href); window.location.href='ky_duyet_ho_so.html?leaderAction=${act}&id=' + encodeURIComponent('${listProfile.id}')`;
                buttonsHtml = `
                    <button class="btn-back" style="font-size:13px;" onclick="goBack()"><i class="fa-solid fa-xmark"></i> Đóng</button>
                    ${laNguoiKy ? `<button class="btn-back" style="background-color: var(--danger-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="${go('reject')}"><i class="fa fa-ban"></i> Từ chối</button>
                    <button class="btn-back" style="background-color: var(--success-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="${go('approve')}"><i class="fa-solid fa-file-signature"></i> Ký duyệt</button>` : ''}
                `;
            } else if (status === 'Chờ ký') {
                if (currentRole === 'lanhdao') {
                    buttonsHtml = `
                        <button class="btn-back" style="background-color: var(--success-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('kyduyet')"><i class="fa-solid fa-signature"></i> Ký duyệt</button>
                        <button class="btn-back" style="background-color: var(--accent-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('tralai')"><i class="fa-solid fa-reply"></i> Trả lại</button>
                        <button class="btn-back" style="background-color: var(--danger-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="executeAction('tuchoi')"><i class="fa fa-ban"></i> Từ chối</button>
                        <button class="btn-back" style="font-size:13px;" onclick="goBack()"><i class="fa-solid fa-xmark"></i> Đóng</button>
                    `;
                } else {
                    buttonsHtml = `
                        <button class="btn-back" style="font-size:13px;" onclick="goBack()"><i class="fa-solid fa-xmark"></i> Đóng</button>
                    `;
                }
            } else if (status === 'Bị trả lại' && listProfile) {
                // Tab Hồ sơ Bị trả lại: chỉ hiển thị Cập nhật, Đóng; Cập nhật mở màn Nhập liệu hồ sơ giấy
                buttonsHtml = `
                    <button class="btn-back" style="background-color: var(--primary-color); color: white; border: none; padding: 8px 16px; border-radius: var(--border-radius-md); font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; font-size:13px;" onclick="window.location.href='nhap_lieu_ho_so_giay.html?id=' + encodeURIComponent('${listProfile.id}') + '&returned=1'"><i class="fa-solid fa-pen-to-square"></i> Cập nhật</button>
                    <button class="btn-back" style="font-size:13px;" onclick="goBack()"><i class="fa-solid fa-xmark"></i> Đóng</button>
                `;
            } else {
                buttonsHtml = `
                    <button class="btn-back" style="font-size:13px;" onclick="goBack()"><i class="fa-solid fa-xmark"></i> Đóng</button>
                `;
            }

            container.innerHTML = buttonsHtml;
        }

        // Global functions exposed to window object for click handlers
        window.closeModal = function(modalId) {
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.remove('active');
            }
            document.getElementById('pinError').style.display = 'none';
            document.getElementById('reasonError').style.display = 'none';
        };

        window.switchRoleDemo = function(role) {
            currentRole = role;
            renderActionButtons();
        };

        window.executeAction = function(action) {
            activeAction = action;
            if (action === 'kyduyet') {
                const modal = document.getElementById('modalSign');
                if (modal) {
                    document.getElementById('pinCode').value = '';
                    document.getElementById('pinError').style.display = 'none';
                    modal.classList.add('active');
                }
            } else if (action === 'tuchoi' && listProfile && ['Chờ duyệt', 'Duyệt chờ ký'].includes(listProfile.status) && window.PdkPopups) {
                // MH03 - Popup Từ chối Phiếu đăng ký
                PdkPopups.openReject([listProfilePopupRecord()], {
                    mode: 'single',
                    onDone: (recs, msg) => {
                        const r = recs[0];
                        saveListProfile({ status: r.status, statusClass: r.statusClass, pendingAction: r.pendingAction, rejectReason: r.rejectReason, rejectLeader: r.rejectLeader, rejectedBy: r.rejectedBy, rejectedAt: r.rejectedAt, rejectDraftFile: r.rejectDraftFile });
                        finishListAction(msg);
                    }
                });
            } else if (action === 'tuchoi') {
                const modal = document.getElementById('modalReason');
                if (modal) {
                    document.getElementById('reasonTitle').textContent = 'Nhập lý do Từ chối hồ sơ';
                    document.getElementById('reasonLabel').textContent = 'Lý do từ chối cụ thể *';
                    document.getElementById('reasonText').value = '';
                    document.getElementById('reasonError').style.display = 'none';
                    modal.classList.add('active');
                }
            } else if (action === 'tralai') {
                const modal = document.getElementById('modalReason');
                if (modal) {
                    document.getElementById('reasonTitle').textContent = 'Nhập lý do Trả lại hồ sơ';
                    document.getElementById('reasonLabel').textContent = 'Lý do trả lại cụ thể *';
                    document.getElementById('reasonText').value = '';
                    document.getElementById('reasonError').style.display = 'none';
                    modal.classList.add('active');
                }
            } else if (action === 'duyet' && listProfile) {
                saveListProfile({ status: 'Duyệt chờ ký', statusClass: 'badge-info', approvedBy: 'Nguyễn Văn Cán Bộ', approvedAt: new Date().toLocaleString('vi-VN') });
                finishListAction('Phê duyệt hồ sơ thành công'); // [MSG-SUC-DK-KT-001]
            } else if (action === 'trinhky' && listProfile && window.PdkPopups) {
                // MH04 - Popup Trình ký Phiếu đăng ký
                PdkPopups.openSign([listProfilePopupRecord()], {
                    mode: 'single',
                    onDone: (recs, msg) => {
                        const r = recs[0];
                        // Hồ sơ đã từng bị trả lại được trình ký lại: ghi nhận Thời điểm trình ký lại vào lịch sử trả lại
                        const history = Array.isArray(listProfile.returnHistory) ? listProfile.returnHistory.map((h, i, a) => (i === a.length - 1 && !h.resubmittedAt) ? { ...h, resubmittedAt: r.submittedAt } : h) : listProfile.returnHistory;
                        saveListProfile({ status: r.status, statusClass: r.statusClass, pendingAction: r.pendingAction, signLeader: r.signLeader, submittedBy: r.submittedBy, submittedAt: r.submittedAt, draftLocked: true, certificateDraftFile: r.certificateDraftFile, returnHistory: history });
                        finishListAction(msg);
                    }
                });
            } else if (action === 'huyduyet' && listProfile) {
                saveListProfile({ status: 'Chờ duyệt', statusClass: 'badge-warning' });
                finishListAction('Đã hủy duyệt hồ sơ thành công'); // [MSG-SUC-DK-KT-004]
            } else if (action === 'duyet') {
                if (currentSelectedVersion) {
                    currentSelectedVersion.statusText = 'Duyệt chờ ký';
                    currentVersionTitle.textContent = `${getCleanRegistrationCase(currentSelectedVersion)} - Trạng thái: Duyệt chờ ký`;
                    renderActionButtons();
                    alert('Đã duyệt hồ sơ thành công! Trạng thái hồ sơ chuyển thành: Duyệt chờ ký.');
                }
            } else if (action === 'trinhky') {
                if (currentSelectedVersion) {
                    currentSelectedVersion.statusText = 'Chờ ký';
                    currentVersionTitle.textContent = `${getCleanRegistrationCase(currentSelectedVersion)} - Trạng thái: Chờ ký`;
                    renderActionButtons();
                    alert('Đã trình ký hồ sơ thành công! Trạng thái hồ sơ chuyển thành: Chờ ký.');
                }
            } else if (action === 'huyduyet') {
                if (currentSelectedVersion) {
                    currentSelectedVersion.statusText = 'Chờ duyệt';
                    currentVersionTitle.textContent = `${getCleanRegistrationCase(currentSelectedVersion)} - Trạng thái: Chờ duyệt`;
                    renderActionButtons();
                    alert('Đã hủy duyệt hồ sơ thành công! Trạng thái hồ sơ chuyển thành: Chờ duyệt.');
                }
            }
        };

        // Kiểm chỉ tiêu cảnh báo khi Cán bộ Duyệt / Trình ký [BR-DK-042] (gồm hồ sơ trùng lặp chưa rà soát [BR-DK-029], chỉ tiêu CT04)
        const executeActionCore = window.executeAction;
        window.executeAction = function(action) {
            if ((action === 'duyet' || action === 'trinhky') && listProfile && !isLeaderView && window.CanhBaoDK) {
                CanhBaoDK.kiemTruocThaoTac([{ so: listProfile.registrationNo || listProfile.id, loai: listProfile.type }], action === 'duyet' ? 'Duyệt' : 'Trình ký', () => executeActionCore(action));
                return;
            }
            if ((action === 'duyet' || action === 'trinhky') && listProfile && !isLeaderView && window.TRUNGLAP) {
                TRUNGLAP.confirmIfDup([listProfile.registrationNo || listProfile.id], () => executeActionCore(action));
                return;
            }
            executeActionCore(action);
        };

        window.submitSign = function() {
            const pinCode = document.getElementById('pinCode').value;
            const pinError = document.getElementById('pinError');
            if (pinCode !== '1234') {
                pinError.style.display = 'block';
                return;
            }

            pinError.style.display = 'none';
            closeModal('modalSign');

            if (currentSelectedVersion) {
                currentSelectedVersion.statusText = 'Hoàn thành';
                currentVersionTitle.textContent = `${getCleanRegistrationCase(currentSelectedVersion)} - Trạng thái: Hoàn thành`;
                renderActionButtons();
                alert('Ký số hồ sơ thành công! Trạng thái chuyển thành: Hoàn thành.');
            }
        };

        window.submitReason = function() {
            const reasonText = document.getElementById('reasonText').value.trim();
            const reasonError = document.getElementById('reasonError');
            if (!reasonText) {
                reasonError.style.display = 'block';
                return;
            }

            reasonError.style.display = 'none';
            closeModal('modalReason');

            if (currentSelectedVersion) {
                const nextStatus = activeAction === 'tuchoi' ? 'Bị từ chối' : 'Bị trả lại';
                currentSelectedVersion.statusText = nextStatus;
                currentVersionTitle.textContent = `${getCleanRegistrationCase(currentSelectedVersion)} - Trạng thái: ${nextStatus}`;
                
                if (nextStatus === 'Bị từ chối') {
                    sectionRejectionInfo.style.display = 'block';
                    rejectDateVal.textContent = new Date().toLocaleString();
                    rejectReasonVal.textContent = reasonText;
                }

                renderActionButtons();
                alert(`Hồ sơ đã được xử lý thành công! Trạng thái chuyển thành: ${nextStatus}.`);
            }
        };

        window.goBack = function() {
            const prevPage = sessionStorage.getItem('prevCanBoPage');
            if (prevPage && !prevPage.includes('trang_tong_the_website_can_bo.html')) {
                sessionStorage.removeItem('prevCanBoPage');
                window.location.href = prevPage;
            } else {
                const fromParam = urlParams.get('from');
                if (fromParam === 'ky_duyet') {
                    window.location.href = 'ky_duyet_ho_so.html';
                } else if (fromParam === 'kiem_tra') {
                    window.location.href = 'kiem_tra_ho_so.html';
                } else {
                    window.location.href = 'tra_cuu_thong_tin.html';
                }
            }
        };

    // Show toast message for mock file download
    function showDownloadToast(filename) {
        toastFilename.textContent = filename;
        downloadToast.classList.add('show');
        
        setTimeout(() => {
            downloadToast.classList.remove('show');
        }, 3000);
    }
});

function goHome() {
    window.location.href = 'kiem_tra_ho_so.html';
}

/* ------------------------------------------------------------------
   Sao chép, Ẩn, Hiện khối thông tin
   (SRS Xem chi tiết hồ sơ dành cho Cán bộ: quy tắc 3 mục c; chức năng 13, 14)
   ------------------------------------------------------------------ */
(function () {
    const BO_QUA = ['sectionRejectionInfo', 'sectionSummaryOfChanges'];
    const daAn = {};
    if (!document.getElementById('kti-style')) {
        const st = document.createElement('style');
        st.id = 'kti-style';
        st.textContent = '.khoi-da-an > :not(.detail-section-title){display:none !important}'
            + '.kti-btn{background:#fff;border:1px solid var(--border-color,#cbd5e1);color:var(--primary-color,#1d4ed8);width:28px;height:28px;border-radius:6px;cursor:pointer;font-size:12px;display:inline-flex;align-items:center;justify-content:center}'
            + '.kti-btn:hover{background:#eff6ff}';
        document.head.appendChild(st);
    }
    function khoaKhoi(sec) {
        return sec.id || (sec.querySelector('.detail-section-title')?.textContent || '').replace(/\s+/g, ' ').trim();
    }
    function thongBao(msg) {
        let w = document.getElementById('kti-toast');
        if (!w) {
            w = document.createElement('div');
            w.id = 'kti-toast';
            w.style.cssText = 'position:fixed;top:20px;right:20px;z-index:4000';
            document.body.appendChild(w);
        }
        const b = document.createElement('div');
        b.style.cssText = 'background:#ECFDF5;border:1px solid #059669;border-left:4px solid #059669;padding:10px 14px;border-radius:6px;margin-bottom:8px;font-size:13px;box-shadow:0 6px 16px rgba(0,0,0,.12)';
        b.innerHTML = '<i class="fa-solid fa-circle-check" style="color:#059669;margin-right:6px"></i>' + msg;
        w.appendChild(b);
        setTimeout(() => b.remove(), 3000);
    }
    function noiDungKhoi(sec) {
        const gon = t => (t || '').replace(/\s+/g, ' ').trim();
        const dong = [gon(sec.querySelector('.detail-section-title')?.textContent)];
        sec.querySelectorAll('.info-field').forEach(f => {
            if (f.offsetParent === null) return;
            const n = f.querySelector('.field-label'), v = f.querySelector('.field-value');
            if (n && v) dong.push(gon(n.textContent) + ': ' + gon(v.textContent));
        });
        sec.querySelectorAll('table').forEach(tb => {
            if (tb.offsetParent === null) return;
            tb.querySelectorAll('tr').forEach(tr => {
                const o = [...tr.children].map(c => gon(c.textContent));
                if (o.some(Boolean)) dong.push(o.join('\t'));
            });
        });
        return dong.filter(Boolean).join('\n');
    }
    function chepVao(text) {
        const duPhong = () => {
            const ta = document.createElement('textarea');
            ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select();
            try { document.execCommand('copy'); } catch (e) { /* bỏ qua */ }
            ta.remove();
        };
        if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).catch(duPhong);
        duPhong();
        return Promise.resolve();
    }
    function apDung(sec) {
        const an = !!daAn[khoaKhoi(sec)];
        sec.classList.toggle('khoi-da-an', an);
        const b = sec.querySelector('[data-kti="toggle"]');
        if (b) {
            b.title = an ? 'Hiện' : 'Ẩn';
            b.setAttribute('aria-label', b.title);
            b.innerHTML = `<i class="fa-solid ${an ? 'fa-eye' : 'fa-eye-slash'}"></i>`;
        }
    }
    function ganNut(sec) {
        if (BO_QUA.includes(sec.id)) return;
        const h = sec.querySelector(':scope > .detail-section-title');
        if (!h || h.querySelector('.kti-box')) return;
        h.style.display = 'flex';
        h.style.alignItems = 'center';
        h.style.gap = '6px';
        const box = document.createElement('span');
        box.className = 'kti-box';
        box.style.cssText = 'margin-left:auto;display:inline-flex;gap:6px';
        box.innerHTML = '<button type="button" class="kti-btn" data-kti="copy" title="Sao chép" aria-label="Sao chép"><i class="fa-regular fa-copy"></i></button>'
            + '<button type="button" class="kti-btn" data-kti="toggle" title="Ẩn" aria-label="Ẩn"><i class="fa-solid fa-eye-slash"></i></button>';
        h.appendChild(box);
        box.addEventListener('click', e => {
            const b = e.target.closest('[data-kti]');
            if (!b) return;
            e.stopPropagation();
            if (b.dataset.kti === 'copy') {
                chepVao(noiDungKhoi(sec)).then(() => thongBao('Đã sao chép nội dung vào bộ nhớ tạm.')); // [MSG-SUC-DK-KT-011]
            } else {
                daAn[khoaKhoi(sec)] = !daAn[khoaKhoi(sec)];
                apDung(sec);
            }
        });
        apDung(sec);
    }
    function quet() { document.querySelectorAll('.details-panel .detail-section').forEach(ganNut); }
    document.addEventListener('DOMContentLoaded', () => {
        quet();
        const panel = document.querySelector('.details-panel');
        if (panel) new MutationObserver(quet).observe(panel, { childList: true, subtree: true });
    });
    if (document.readyState !== 'loading') quet();
})();
