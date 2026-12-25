// Dữ liệu giả lập ban đầu; được chuyển một lần vào kho hồ sơ luồng dùng chung (btnn_luong_xu_ly.js)
const LEGACY_SEED = [
    {
        id: "REQ1",
        code: "XD-2026-001",
        date: "01/10/2026",
        nycName: "Nguyễn Văn Nam",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "15/06/1985",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001085002934",
        nycDocDate: "20/10/2021",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0912345678",
        nycEmail: "nam.nv@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hà Nội",
        nycAddressDetail: "Số 15 đường Trần Hưng Đạo, Hoàn Kiếm",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH",
        hanhVi: "Cưỡng chế tháo dỡ nhà khi chưa có quyết định hành chính có hiệu lực pháp luật của UBND phường Cầu Giấy.",
        hinhThucNhan: "Phương thức điện tử",
        vanBanCanCu: [{ name: "Bản án hành chính sơ thẩm số 12/2026/HC-ST ngày 20/03/2026 của TAND quận Cầu Giấy", file: "Ban_an_12_2026_HCST.pdf" }],
        status: "Chờ tiếp nhận",
        attachedFile: "Don_yeu_cau_cua_nam.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ2",
        code: "XD-2026-002",
        date: "02/07/2026",
        nycName: "Trần Thị Bích",
        nycRole: "Người thừa kế của người bị thiệt hại",
        nycGender: "Nữ",
        nycDob: "12/03/1990",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "002090012293",
        nycDocDate: "15/05/2022",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0904888999",
        nycEmail: "bich.tt@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Tỉnh Lâm Đồng",
        nycAddressDetail: "Số 88 đường Lạch Tray",
        hinhThucTiepNhan: "Qua dịch vụ bưu chính",
        linhVuc: "TRONG HOẠT ĐỘNG TỐ TỤNG HÌNH SỰ",
        hanhVi: "Bị tạm giam giữ trái pháp luật của Công an tỉnh Lâm Đồng làm suy sụp sức khỏe nghiêm trọng.",
        hinhThucNhan: "Hồ sơ giấy",
        vanBanCanCu: [{ name: "Quyết định đình chỉ điều tra bị can do hành vi không cấu thành tội phạm số 05/QĐ-ĐCĐT", file: "Quyet_dinh_dinh_chi_05.pdf" }],
        status: "Xác minh CQGQBT",
        attachedFile: "Ho_so_yeu_cau_xac_dinh_co_quan_2.pdf",
        procBasis: "Khoản 2 Điều 40 - Có sự tham gia của nhiều cơ quan cùng gây thiệt hại",
        procTargetAgency: "Cục Thi hành án dân sự tỉnh Lâm Đồng",
        procReason: "Tài sản thuộc diện thi hành cưỡng chế bởi cơ quan thi hành án và cơ quan địa chính địa phương cùng phối hợp thực hiện.",
        procDecisionFile: "Quyet_dinh_xac_minh_so_12.pdf",
        officers: [
            {
                name: "Đỗ Xuân Tài",
                position: "Điều tra viên trung cấp",
                agency: "Công an tỉnh Lâm Đồng",
                status: "Vẫn công tác tại đơn vị cũ",
                currentAgency: "Công an tỉnh Lâm Đồng",
                currentPosition: "Điều tra viên trung cấp"
            }
        ],
        claimCode: "-"
    },
    {
        id: "REQ3",
        code: "XD-2026-003",
        date: "30/06/2026",
        nycName: "Lê Hoàng Long",
        nycRole: "Cá nhân, pháp nhân được ủy quyền hợp pháp",
        nycGender: "Nam",
        nycDob: "04/09/1978",
        nycDocType: "Hộ chiếu",
        nycDocNo: "B8834923",
        nycDocDate: "10/01/2020",
        nycDocPlace: "Cục Quản lý xuất nhập cảnh",
        nycPhone: "0987112233",
        nycEmail: "long.lh@yahoo.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Đà Nẵng",
        nycAddressDetail: "Số 22 đường Bạch Đằng, Hải Châu",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG TỐ TỤNG DÂN SỰ",
        hanhVi: "Phong tỏa tài khoản tiết kiệm ngân hàng trái pháp luật của Chi cục THADS trong thời gian giải quyết tranh chấp.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Không thụ lý",
        attachedFile: "Van_ban_uy_quyen_kem_don.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "Vụ việc đã được TAND thành phố Đà Nẵng thụ lý và giải quyết dứt điểm theo quy trình khiếu nại tố tụng, không thuộc phạm vi xác định cơ quan giải quyết bồi thường hành chính.",
        procDecisionFile: "Thong_bao_tu_choi_so_08.pdf",
        claimCode: "-"
    },
    {
        id: "REQ4",
        code: "XD-2026-004",
        date: "25/06/2026",
        nycName: "Phạm Minh Cường",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "22/11/1982",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "034082001923",
        nycDocDate: "18/08/2021",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0915334455",
        nycEmail: "cuong.pm@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hà Nội",
        nycAddressDetail: "Số 102 ngõ 42 Xuân Thủy, Cầu Giấy",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG TỐ TỤNG HÀNH CHÍNH",
        hanhVi: "Hủy bỏ giấy phép xây dựng trái luật của UBND phường Cầu Giấy làm chậm tiến độ thi công công trình tòa nhà.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Hoàn thành",
        attachedFile: "Quyet_dinh_dinh_chi_GPXD.pdf",
        procBasis: "Khoản 3 Điều 40 - Về việc phối hợp, chồng chéo thẩm quyền hành chính và tố tụng",
        procTargetAgency: "UBND phường Cầu Giấy, Thành phố Hà Nội",
        procReason: "Hành vi gây thiệt hại bắt nguồn từ Quyết định hành chính ban hành bởi UBND phường Cầu Giấy, đã được Tòa án tuyên hủy tại bản án hành chính sơ thẩm.",
        procDecisionFile: "Quyet_dinh_chi_dinh_co_quan_so_04.pdf",
        claimCode: "BT-2026-081",
        transfer: {
            targetUnitId: 'UBND-CG', ycbtCode: 'BT-2026-081',
            content: 'Chuyển hồ sơ yêu cầu bồi thường thiệt hại sang UBND phường Cầu Giấy để giải quyết theo thẩm quyền.',
            files: [{ name: 'CV_chuyen_ho_so_kem_quyet_dinh_04.pdf' }],
            at: '14:20 15/07/2026',
            by: 'canbonv'
        }
    },
    {
        id: "REQ5",
        code: "XD-2026-005",
        date: "03/07/2026",
        nycName: "Đỗ Thu Thảo",
        nycRole: "Người thừa kế của người bị thiệt hại",
        nycGender: "Nữ",
        nycDob: "30/08/1995",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001095018349",
        nycDocDate: "28/12/2023",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0976556677",
        nycEmail: "thao.dt@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hồ Chí Minh",
        nycAddressDetail: "Số 44 đường Nguyễn Huệ, Quận 1",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG THI HÀNH ÁN DÂN SỰ",
        hanhVi: "Kê biên tài sản nhà đất duy nhất vượt quá nghĩa vụ thi hành án của Chi cục THADS Quận 1.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Xác minh CQGQBT",
        attachedFile: "Don_yeu_cau_btnn.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ6",
        code: "XD-2026-006",
        date: "02/10/2026",
        nycName: "Hoàng Quốc Anh",
        nycRole: "Người đại diện theo pháp luật của người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "10/10/1980",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001080002934",
        nycDocDate: "12/03/2022",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0904112233",
        nycEmail: "quocanh@fpt.vn",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hải Phòng",
        nycAddressDetail: "Số 12 đường Lê Lợi, Ngô Quyền",
        hinhThucTiepNhan: "Qua dịch vụ bưu chính",
        linhVuc: "TRONG HOẠT ĐỘNG THI HÀNH ÁN HÌNH SỰ",
        hanhVi: "Bắt buộc chấp hành án phạt lao động cải tạo khi đang hoãn thi hành án do bệnh lý nặng của trại giam.",
        hinhThucNhan: "Hồ sơ giấy",
        status: "Chờ tiếp nhận",
        attachedFile: "Ho_so_de_nghi_chuyen_giao.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ7",
        code: "XD-2026-007",
        date: "27/06/2026",
        nycName: "Vũ Ngọc Lan",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nữ",
        nycDob: "05/05/1988",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001088019349",
        nycDocDate: "02/09/2021",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0945998877",
        nycEmail: "lanvn@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hà Nội",
        nycAddressDetail: "Số 203 Nguyễn Trãi, Thanh Xuân",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH",
        hanhVi: "Đóng cửa nhà xưởng kinh doanh sai thẩm quyền gây ngừng trệ và hư hỏng nguyên vật liệu.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Xác minh CQGQBT",
        attachedFile: "Bien_ban_dung_cua_nha_xuong.pdf",
        procBasis: "Khoản 2 Điều 40 - Có sự tham gia của nhiều cơ quan cùng gây thiệt hại",
        procTargetAgency: "Sở Tư pháp Thành phố Hà Nội",
        procReason: "Hành vi gây thiệt hại của Đội quản lý thị trường phối hợp UBND phường chưa phân định rõ tỷ lệ trách nhiệm trực tiếp.",
        procDecisionFile: "Bao_cao_xac_minh_so_05.pdf",
        claimCode: "-"
    },
    {
        id: "REQ8",
        code: "XD-2026-008",
        date: "24/06/2026",
        nycName: "Đặng Hữu Việt",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "15/12/1987",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001087002934",
        nycDocDate: "10/11/2022",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0934556677",
        nycEmail: "viet.dh@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hà Nội",
        nycAddressDetail: "Phường Dịch Vọng, Cầu Giấy",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG TỐ TỤNG HÌNH SỰ",
        hanhVi: "Khởi tố và bắt tạm giam oan sai đối với cá nhân làm thiệt hại uy tín doanh nghiệp.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Hoàn thành",
        attachedFile: "Ban_an_hinh_su_tuyen_oan.pdf",
        procBasis: "Khoản 1 Điều 40 - Trường hợp cơ quan bị chia tách, sáp nhập, giải thể",
        procTargetAgency: "Sở Tư pháp Thành phố Hà Nội",
        procReason: "Cơ quan điều tra đã khởi tố ban đầu đã được giải thể, chuyển giao thẩm quyền pháp lý sang văn phòng cơ quan CSĐT cấp tỉnh.",
        procDecisionFile: "Quyet_dinh_chi_dinh_viet.pdf",
        claimCode: "BT-2026-082",
        transfer: {
            targetUnitId: 'STP-HN', ycbtCode: 'BT-2026-082',
            content: 'Chuyển toàn bộ hồ sơ yêu cầu bồi thường và phục hồi danh dự sang Sở Tư pháp Thành phố Hà Nội thụ lý, giải quyết cả hai nội dung bồi thường thiệt hại và phục hồi danh dự theo quy định.',
            files: [{ name: 'CV_chuyen_ho_so_STP_HN.pdf' }, { name: 'Ban_an_hinh_su_tuyen_oan.pdf' }],
            at: '10:15 12/07/2026',
            by: 'canbonv'
        }
    },
    {
        id: "REQ9",
        code: "XD-2026-009",
        date: "03/07/2026",
        nycName: "Mai Phương Thảo",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nữ",
        nycDob: "08/04/1993",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001093002934",
        nycDocDate: "15/07/2023",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0911223344",
        nycEmail: "thaomp@gmail.com",
        nycCountry: "Mỹ",
        nycTinhThanh: "",
        nycAddressDetail: "Flat 4, 12th Avenue, New York",
        hinhThucTiepNhan: "Qua dịch vụ bưu chính",
        linhVuc: "TRONG HOẠT ĐỘNG TỐ TỤNG DÂN SỰ",
        hanhVi: "Kéo dài quá hạn thời gian xét xử tranh chấp đất đai kiều bào gây thiệt hại chi phí đi lại.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Xác minh CQGQBT",
        attachedFile: "",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ10",
        code: "XD-2026-010",
        date: "20/06/2026",
        nycName: "Ngô Minh Triết",
        nycRole: "Người đại diện theo pháp luật của người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "12/02/1975",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001075001834",
        nycDocDate: "05/05/2021",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0905998877",
        nycEmail: "trietnm@yahoo.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Đà Nẵng",
        nycAddressDetail: "Quận Ngũ Hành Sơn, Đà Nẵng",
        hinhThucTiepNhan: "Qua dịch vụ bưu chính",
        linhVuc: "TRONG HOẠT ĐỘNG TỐ TỤNG HÀNH CHÍNH",
        hanhVi: "Quyết định xử phạt hành chính thu hồi đất dự án đầu tư sai luật của UBND thành phố.",
        hinhThucNhan: "Hồ sơ giấy",
        status: "Không thụ lý",
        attachedFile: "Don_de_nghi_kem_ban_an.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "Yêu cầu bồi thường liên quan trực tiếp đến quyết định hành chính thuộc thẩm quyền của Tòa án nhân dân cấp cao đang xem xét giám đốc thẩm, chưa có bản án hiệu lực.",
        procDecisionFile: "Thong_bao_tu_choi_triet.pdf",
        claimCode: "-"
    },
    {
        id: "REQ11",
        code: "XD-2026-011",
        date: "18/06/2026",
        nycName: "Bùi Anh Tuấn",
        nycRole: "Cá nhân, pháp nhân được ủy quyền hợp pháp",
        nycGender: "Nam",
        nycDob: "25/07/1980",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001080019234",
        nycDocDate: "14/09/2022",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0989334455",
        nycEmail: "tuanba@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hải Phòng",
        nycAddressDetail: "Lê Chân, Hải Phòng",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG THI HÀNH ÁN DÂN SỰ",
        hanhVi: "Kéo dài việc cưỡng chế thi hành bản án về nhà đất đã có hiệu lực pháp luật.",
        hinhThucNhan: "Hồ sơ giấy",
        status: "Chờ tiếp nhận",
        attachedFile: "Quyet_dinh_cuong_che_tha.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ12",
        code: "XD-2026-012",
        date: "15/06/2026",
        nycName: "Phan Thanh Bình",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "18/12/1984",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001084001923",
        nycDocDate: "20/03/2021",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0903887766",
        nycEmail: "binhpt@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hồ Chí Minh",
        nycAddressDetail: "Quận 3, TP. Hồ Chí Minh",
        hinhThucTiepNhan: "Qua dịch vụ bưu chính",
        linhVuc: "TRONG HOẠT ĐỘNG THI HÀNH ÁN HÌNH SỰ",
        hanhVi: "Trì hoãn chấp hành án phạt tù làm ảnh hưởng nghiêm trọng đến tinh thần người thi hành án.",
        hinhThucNhan: "Hồ sơ giấy",
        status: "Xác minh CQGQBT",
        attachedFile: "Ho_so_yeu_cau_xac_dinh_binh.pdf",
        procBasis: "Khoản 2 Điều 40 - Có sự tham gia của nhiều cơ quan cùng gây thiệt hại",
        procTargetAgency: "UBND phường Hoàn Kiếm, Thành phố Hà Nội",
        procReason: "Về việc liên quan đến quyết định cưỡng chế thi hành án hình sự có sự phối hợp của cơ quan ban ngành liên cấp hành chính.",
        procDecisionFile: "Bao_cao_so_22_binh.pdf",
        claimCode: "-"
    },
    {
        id: "REQ13",
        code: "XD-2026-013",
        date: "04/10/2026",
        nycName: "Nguyễn Thị Mai Hoa",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nữ",
        nycDob: "10/05/1991",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001091008899",
        nycDocDate: "12/06/2022",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0918776655",
        nycEmail: "maihoa.ng@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hà Nội",
        nycAddressDetail: "Số 25 Phố Huế, Hàng Bài, Hoàn Kiếm",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH",
        hanhVi: "Thu hồi giấy chứng nhận quyền sử dụng đất sai quy trình của Phòng Kinh tế phường Hoàn Kiếm.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Chờ tiếp nhận",
        attachedFile: "Don_yeu_cau_mai_hoa.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ14",
        code: "XD-2026-014",
        date: "05/10/2026",
        nycName: "Trương Văn Dũng",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "20/09/1983",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001083005544",
        nycDocDate: "15/01/2021",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0903112244",
        nycEmail: "dung.tv@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Đà Nẵng",
        nycAddressDetail: "Số 154 Nguyễn Văn Linh, Hải Châu",
        hinhThucTiepNhan: "Qua dịch vụ bưu chính",
        linhVuc: "TRONG HOẠT ĐỘNG TỐ TỤNG HÌNH SỰ",
        hanhVi: "Kê biên tài sản phục vụ điều tra sai đối tượng đương sự.",
        hinhThucNhan: "Hồ sơ giấy",
        status: "Chờ tiếp nhận",
        attachedFile: "Ho_so_ke_bien_dung.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ15",
        code: "XD-2026-015",
        date: "06/10/2026",
        nycName: "Hoàng Minh Tâm",
        nycRole: "Cá nhân, pháp nhân được ủy quyền hợp pháp",
        nycGender: "Nam",
        nycDob: "14/11/1986",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001086007788",
        nycDocDate: "19/04/2023",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0934889900",
        nycEmail: "tam.hm@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hồ Chí Minh",
        nycAddressDetail: "Số 78 Cách Mạng Tháng 8, Quận 3",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG THI HÀNH ÁN DÂN SỰ",
        hanhVi: "Chậm thi hành án quyết định bàn giao nhà ở đã có hiệu lực.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Chờ tiếp nhận",
        attachedFile: "Don_de_nghi_xdcq_tam.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ16",
        code: "XD-2026-016",
        date: "07/08/2026",
        nycName: "Đỗ Thị Kim Ngân",
        nycRole: "Người thừa kế của người bị thiệt hại",
        nycGender: "Nữ",
        nycDob: "28/02/1994",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001094003322",
        nycDocDate: "05/08/2022",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0977665544",
        nycEmail: "kimngan.do@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hải Phòng",
        nycAddressDetail: "Số 92 Lạch Tray, Ngô Quyền",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH",
        hanhVi: "Xử phạt vi phạm trật tự xây dựng và đình chỉ hoạt động kinh doanh trái pháp luật.",
        hinhThucNhan: "Hồ sơ giấy",
        status: "Yêu cầu bổ sung",
        officer: "Nguyễn Văn Chuyên Viên",
        supplementReason: "Hồ sơ yêu cầu xác định cơ quan còn thiếu văn bản, tài liệu căn cứ chứng minh hành vi trái pháp luật của người thi hành công vụ theo quy định.",
        attachedFile: "Don_yeu_cau_ngan.pdf",
        procBasis: "",
        procTargetAgency: "",
        procReason: "",
        procDecisionFile: "",
        claimCode: "-"
    },
    {
        id: "REQ17",
        code: "XD-2026-017",
        date: "08/08/2026",
        nycName: "Lê Văn Hùng",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "18/09/1982",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001082005678",
        nycDocDate: "10/04/2022",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0912889922",
        nycEmail: "hung.lv@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hà Nội",
        nycAddressDetail: "Số 68 Bà Triệu, Hàng Bài, Hoàn Kiếm",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH",
        hanhVi: "Xử phạt vi phạm trật tự xây dựng và tạm đình chỉ kinh doanh sai quy định.",
        hinhThucNhan: "Phương thức điện tử",
        vanBanCanCu: [{ name: "Quyết định xử phạt VPHC số 128/QĐ-XPHC ngày 10/02/2026 của UBND phường Hoàn Kiếm", file: "Quyet_dinh_xu_phat_128.pdf" }],
        status: "Bị trả lại",
        chuTri: "cv_so",
        returned: {
            by: "ld_so",
            unitId: "u_so",
            at: "09/08/2026 10:30",
            kind: BTNN_WF.KIND_KQXD,
            reason: "Hồ sơ chưa làm rõ căn cứ xác định cơ quan trực tiếp gây thiệt hại; thiếu văn bản tài liệu chứng minh thời điểm phát sinh hành vi trái pháp luật. Yêu cầu chuyên viên kiểm tra, thu thập thêm tài liệu và cập nhật lại."
        },
        attachedFile: "Don_yeu_cau_hung_lv.pdf",
        claimCode: "-"
    },
    {
        id: "REQ18",
        code: "XD-2026-018",
        date: "12/08/2026",
        nycName: "Ngô Quốc Tuấn",
        nycRole: "Người bị thiệt hại",
        nycGender: "Nam",
        nycDob: "15/05/1979",
        nycDocType: "CMND/CCCD/Chứng minh quân đội",
        nycDocNo: "001079003456",
        nycDocDate: "05/03/2021",
        nycDocPlace: "Cục Cảnh sát QLHC về trật tự xã hội",
        nycPhone: "0983112233",
        nycEmail: "tuan.nq@gmail.com",
        nycCountry: "Việt Nam",
        nycTinhThanh: "Thành phố Hà Nội",
        nycAddressDetail: "Số 45 Thụy Khuê, Tây Hồ",
        hinhThucTiepNhan: "Trực tiếp",
        linhVuc: "TRONG HOẠT ĐỘNG TỐ TỤNG HÌNH SỰ",
        hanhVi: "Kê biên tài sản và thông báo vi phạm sai đối tượng gây tổn hại nghiêm trọng uy tín danh dự cá nhân.",
        hinhThucNhan: "Phương thức điện tử",
        status: "Hoàn thành",
        procBasis: "Khoản 2 Điều 40 - Trường hợp có sự phân định cơ quan trực tiếp gây thiệt hại",
        procTargetAgency: "Sở Tư pháp Thành phố Hà Nội",
        procReason: "Hồ sơ chỉ yêu cầu phục hồi danh dự cho người bị thiệt hại, thuộc thẩm quyền giải quyết của Sở Tư pháp.",
        procDecisionFile: "Quyet_dinh_chi_dinh_tuan.pdf",
        claimCode: "BT-2026-085",
        transfer: {
            targetUnitId: 'STP-HN', ycbtCode: 'BT-2026-085',
            content: 'Chuyển hồ sơ yêu cầu phục hồi danh dự của ông Ngô Quốc Tuấn sang Sở Tư pháp Thành phố Hà Nội thụ lý, tổ chức trực tiếp xin lỗi và đăng báo cải chính theo quy định.',
            files: [{ name: 'CV_chuyen_ho_so_PHDD_STP_HN.pdf' }],
            at: '16:00 18/08/2026',
            by: 'canbonv'
        }
    }
];

// Dữ liệu giả lập hồ sơ Xác định CQGQBT do Sở Tư pháp xử lý (Sở Tư pháp Thành phố Hà Nội, luồng Xác định CQGQBT - Sở Tư pháp).
// UBND Thành phố Hà Nội chỉ xem (chỉ đọc) các hồ sơ này; UBND cấp tỉnh không tiếp nhận, xử lý Xác định CQGQBT.
const STP_SEED_FLAG = 'btnn_xd_stp_seed_v1';
// Mã hồ sơ mẫu cũ do UBND cấp tỉnh xử lý (không còn áp dụng): gỡ khỏi kho dùng chung khi nạp dữ liệu mẫu mới
const OLD_UBND_SEED_CODES = ['XD-2026-121', 'XD-2026-122', 'XD-2026-123', 'XD-2026-124'];
function buildStpSeed() {
    const h = (action, userId, at, note) => ({ at, userId, userName: BTNN_WF.userName(userId), action, note: note || '' });
    const base = (code, extra) => Object.assign({
        id: 'WF-' + code, code, module: 'XD', loaiYeuCau: BTNN_WF.REQUEST_TYPE_XD, source: 'Tiếp nhận',
        rootUnitId: 'STP-HN', currentUnitId: 'STP-HN-HCTP', nycRole: 'Người bị thiệt hại', nycGender: 'Nam', nycDocType: 'CMND/CCCD/Chứng minh quân đội',
        nycDocDate: '10/05/2021', nycDocPlace: 'Cục Cảnh sát QLHC về trật tự xã hội', nycCountry: 'Việt Nam',
        hinhThucTiepNhan: 'Trực tiếp', hinhThucNhan: 'Phương thức điện tử', vanBanCanCu: [],
        attachedDocs: [{ name: 'Đơn yêu cầu xác định cơ quan giải quyết bồi thường', file: `Don_yeu_cau_${code}.pdf` }],
        procBasis: '', procTargetAgency: '', procReason: '', procDecisionFile: '', claimCode: '-',
        approval: null
    }, extra);
    // Lượt phân công: Giám đốc Sở chuyển Phòng Hành chính tư pháp; Trưởng phòng phân công cán bộ xử lý
    const routes = (chuTri, day, lastState) => [
        { id: 'R1', type: 'unit', fromUnitId: 'STP-HN', fromUserId: 'gdso_hn', toUnitId: 'STP-HN-HCTP', note: 'Giao Phòng Hành chính tư pháp xem xét, xử lý.', at: `09:00 ${day}`, state: 'Đã xử lý' },
        { id: 'R2', type: 'officer', fromUnitId: 'STP-HN-HCTP', fromUserId: 'tp_hctp_hn', chuTri, note: '', at: `14:00 ${day}`, state: lastState }
    ];
    return [
        base('XD-2026-121', {
            maVuViec: 'VVBT-2026-121', date: '06/10/2026', receivedAt: '08:30 06/10/2026', receivedBy: 'Đỗ Văn Chung', createdBy: 'cv_hn1', chuTri: 'cv_hn1',
            status: 'Xác minh CQGQBT', nycName: 'Kiều Văn Thịnh', nycDob: '14/02/1979', nycDocNo: '001079006611', nycPhone: '0913221144', nycEmail: 'thinh.kv@gmail.com',
            nycTinhThanh: 'Thành phố Hà Nội', nycPhuongXa: '00001 - Phường Ba Đình', nycAddressDetail: 'Số 12 Phan Đình Phùng',
            linhVuc: 'TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH', hanhVi: 'Thu hồi đất, cưỡng chế giải phóng mặt bằng khi chưa có quyết định thu hồi đất có hiệu lực của UBND cấp huyện.',
            procBasis: 'Khoản 1 Điều 35 Luật Trách nhiệm bồi thường của Nhà nước',
            procTargetAgency: 'UBND phường Cầu Giấy, Thành phố Hà Nội',
            procReason: 'Người thi hành công vụ gây thiệt hại thuộc UBND phường Cầu Giấy quản lý.',
            procDecisionFile: 'Quyet_dinh_xac_dinh_CQGQBT_XD-2026-121.pdf',
            routes: routes('cv_hn1', '06/10/2026', 'Đã xử lý'),
            history: [h('Tiếp nhận hồ sơ', 'cv_hn1', '08:30 06/10/2026', 'Chuyển lãnh đạo Sở Tư pháp Thành phố Hà Nội phân công xử lý.'), h('Chuyển đơn vị', 'gdso_hn', '09:00 06/10/2026', 'Chuyển Phòng Hành chính tư pháp - Sở Tư pháp Thành phố Hà Nội phân công.'), h('Phân công cán bộ', 'tp_hctp_hn', '14:00 06/10/2026', 'Chủ trì: Đỗ Văn Chung.'), h('Tiếp nhận hồ sơ', 'cv_hn1', '15:00 06/10/2026', 'Cán bộ xử lý tiếp nhận, nhập liệu hồ sơ. Hồ sơ chuyển [Xác minh CQGQBT].')]
        }),
        base('XD-2026-122', {
            maVuViec: 'VVBT-2026-122', date: '09/10/2026', receivedAt: '08:10 09/10/2026', receivedBy: 'Ngô Thị Lan', createdBy: 'cv_hn2', chuTri: 'cv_hn2',
            status: 'Chờ tiếp nhận', hinhThucTiepNhan: 'Qua dịch vụ bưu chính', nycName: 'Lục Thị Phương', nycGender: 'Nữ', nycDob: '21/07/1990', nycDocNo: '001190007722', nycPhone: '0936554433', nycEmail: '',
            nycTinhThanh: 'Thành phố Hà Nội', nycPhuongXa: '00010 - Phường Thanh Xuân', nycAddressDetail: 'Số 7 Khương Đình',
            linhVuc: 'TRONG HOẠT ĐỘNG THI HÀNH ÁN DÂN SỰ', hanhVi: 'Kê biên tài sản không thuộc sở hữu của người phải thi hành án.',
            routes: routes('cv_hn2', '09/10/2026', 'Chưa xử lý'),
            history: [h('Tiếp nhận hồ sơ', 'cv_hn2', '08:10 09/10/2026', 'Chuyển lãnh đạo Sở Tư pháp Thành phố Hà Nội phân công xử lý.'), h('Chuyển đơn vị', 'gdso_hn', '09:00 09/10/2026', 'Chuyển Phòng Hành chính tư pháp - Sở Tư pháp Thành phố Hà Nội phân công.'), h('Phân công cán bộ', 'tp_hctp_hn', '14:00 09/10/2026', 'Chủ trì: Ngô Thị Lan.')]
        })
    ];
}

// Dữ liệu giả lập hồ sơ có Loại người yêu cầu = Tổ chức (Bộ Tư pháp, cán bộ canbonv chủ trì).
// Nạp một lần theo cờ riêng; không ghi đè hồ sơ đã có cùng mã.
const ORG_SEED_FLAG = 'btnn_xd_org_seed_v1';
function buildOrgSeed() {
    const M = BTNN_WF.RECEIVE_METHODS;
    const common = {
        module: 'XD', loaiYeuCau: BTNN_WF.REQUEST_TYPE_XD, rootUnitId: 'BTP-01', currentUnitId: 'PLN-02',
        createdBy: 'canbonv', chuTri: 'canbonv', routes: [], approval: null, nycType: 'Tổ chức', nycCountry: 'Việt Nam',
        procBasis: '', procTargetAgency: '', procReason: '', procDecisionFile: '', claimCode: '-', vanBanCanCu: []
    };
    const h = (at, action, note) => ({ at, userId: 'canbonv', userName: BTNN_WF.userName('canbonv'), action, note });
    return [
        Object.assign({}, common, {
            id: 'WF-XD-2026-131', code: 'XD-2026-131', maVuViec: 'VVBT-2026-131', source: 'Tiếp nhận',
            date: '10/10/2026', receivedAt: '09:15 10/10/2026', receivedBy: 'Nguyễn Văn Cán Bộ', status: 'Xác minh CQGQBT',
            nycRole: 'Cá nhân, pháp nhân được ủy quyền hợp pháp',
            nycName: 'Công ty Luật TNHH Minh Phúc', nycOrgCode: '0108123456', nycOrgDocNo: '', nycOrgDocDate: '', nycOrgDocPlace: '',
            nycRepName: 'Trần Minh Phúc', nycRepPosition: 'Giám đốc', nycPhone: '0938256789', nycEmail: 'lienhe@minhphuclaw.vn',
            nycTinhThanh: 'Thành phố Hà Nội', nycPhuongXa: '00007 - Phường Cầu Giấy', nycAddressDetail: 'Tầng 6, Số 18 Trần Thái Tông',
            nbth: { name: 'Lương Văn Khải', dob: '02/03/1976', docType: 'CMND/CCCD/Chứng minh quân đội', docNo: '001076004455', docDate: '11/05/2021', docPlace: 'Cục Cảnh sát QLHC về trật tự xã hội', phone: '0912556677', email: '', country: 'Việt Nam', city: 'Thành phố Hà Nội', ward: '00010 - Phường Thanh Xuân', address: 'Số 5 ngõ 120 Khương Trung' },
            hinhThucTiepNhan: M.TRUC_TIEP, linhVuc: 'TRONG HOẠT ĐỘNG TỐ TỤNG DÂN SỰ',
            hanhVi: 'Áp dụng biện pháp khẩn cấp tạm thời phong tỏa tài sản không đúng đối tượng của TAND quận Cầu Giấy.',
            hinhThucNhan: 'Qua thư điện tử', diaChiNhanThongBao: 'lienhe@minhphuclaw.vn',
            attachedDocs: [{ name: 'Đơn yêu cầu và giấy ủy quyền', file: 'Don_yeu_cau_XD-2026-131.pdf' }],
            history: [h('09:15 10/10/2026', 'Tiếp nhận hồ sơ', 'Tiếp nhận trực tiếp; cán bộ chủ trì: Nguyễn Văn Cán Bộ.')]
        }),
        Object.assign({}, common, {
            id: 'WF-XD-2026-132', code: 'XD-2026-132', maVuViec: 'VVBT-2026-132', source: 'Tiếp nhận',
            date: '12/10/2026', receivedAt: '10:40 12/10/2026', receivedBy: 'Nguyễn Văn Cán Bộ', status: 'Chờ tiếp nhận',
            nycRole: 'Tổ chức kế thừa quyền, nghĩa vụ của tổ chức bị thiệt hại đã chấm dứt tồn tại',
            nycName: 'Công ty Cổ phần Xây dựng Hồng Hà', nycOrgCode: '0105998877', nycOrgDocNo: '0105998877', nycOrgDocDate: '15/04/2019', nycOrgDocPlace: 'Sở Kế hoạch và Đầu tư Thành phố Hà Nội',
            nycRepName: 'Phạm Thị Hồng', nycRepPosition: 'Tổng Giám đốc', nycPhone: '0904667788', nycEmail: '',
            nycTinhThanh: 'Thành phố Hà Nội', nycPhuongXa: '00004 - Phường Hoàn Kiếm', nycAddressDetail: 'Số 27 Lý Thái Tổ',
            nbthOrgName: 'Công ty TNHH Thương mại Hồng Hà', nbthOrgCode: '0101234567',
            hinhThucTiepNhan: M.TRUC_TIEP, linhVuc: 'TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH',
            hanhVi: 'Thu hồi giấy chứng nhận đăng ký doanh nghiệp trái pháp luật dẫn đến tổ chức phải chấm dứt hoạt động.',
            hinhThucNhan: 'Qua dịch vụ bưu chính', diaChiNhanThongBao: 'Số 27 Lý Thái Tổ, Phường Hoàn Kiếm, Thành phố Hà Nội',
            attachedDocs: [{ name: 'Đơn yêu cầu xác định cơ quan giải quyết bồi thường', file: 'Don_yeu_cau_XD-2026-132.pdf' }],
            history: [h('10:40 12/10/2026', 'Tiếp nhận hồ sơ', 'Tiếp nhận trực tiếp; cán bộ chủ trì: Nguyễn Văn Cán Bộ.')]
        })
    ];
}
function migrateOrgSeed() {
    let done = null;
    try { done = localStorage.getItem(ORG_SEED_FLAG); } catch (e) { done = null; }
    if (done) return;
    const records = BTNN_WF.loadRecords();
    buildOrgSeed().forEach(rec => { if (!records.some(r => r.code === rec.code)) records.push(rec); });
    BTNN_WF.saveRecords(records);
    try { localStorage.setItem(ORG_SEED_FLAG, '1'); } catch (e) { /* bỏ qua */ }
}

// Dữ liệu giả lập theo luồng Xác định CQGQBT mới (Xác minh CQGQBT, Trình ký 03 Nội dung trình, Không thụ lý, Đã chuyển CQGQBT)
// cho cán bộ canbonv (Bộ Tư pháp) và cv_hn1 (Sở Tư pháp Thành phố Hà Nội). Nạp một lần theo cờ riêng; không ghi đè hồ sơ đã có cùng mã.
const FLOW_SEED_FLAG = 'btnn_xd_flow_seed_v8';
// Mã vụ việc toàn trình: 01 Mã vụ việc chỉ gắn với 01 vụ việc. Hồ sơ mẫu XD-2026-141…145 trước đây mang VVBT-2026-141…145,
// trùng Mã vụ việc của hồ sơ mẫu Tiếp nhận hồ sơ khác người yêu cầu -> để trống cho hệ thống cấp Mã vụ việc mới
const XD_VV_CLASH_CODES = ['XD-2026-141', 'XD-2026-142', 'XD-2026-143', 'XD-2026-144', 'XD-2026-145'];
const VV_CLASH_FLAG = 'btnn_xd_vv_fix_v1';
// Dữ liệu đã lưu: hồ sơ XD- đang dùng chung Mã vụ việc với hồ sơ khác người yêu cầu -> gỡ liên kết cũ, cấp Mã vụ việc mới (chạy một lần)
function migrateVvClash() {
    let done = null;
    try { done = localStorage.getItem(VV_CLASH_FLAG); } catch (e) { done = null; }
    if (done) return;
    const records = BTNN_WF.loadRecords();
    let changed = false;
    records.forEach(r => {
        if (!r || r.module !== 'XD' || !XD_VV_CLASH_CODES.includes(r.code) || !r.maVuViec) return;
        const other = records.find(x => x && x !== r && x.maVuViec === r.maVuViec && x.code !== r.code && (x.nycName || '') !== (r.nycName || ''));
        if (!other) return;
        if (BTNN_WF.unlinkVuViec) BTNN_WF.unlinkVuViec(r.code);
        r.maVuViec = BTNN_WF.nextVuViecCode();
        if (BTNN_WF.linkVuViec) BTNN_WF.linkVuViec(r.code, r.maVuViec);
        changed = true;
    });
    if (changed) BTNN_WF.saveRecords(records);
    try { localStorage.setItem(VV_CLASH_FLAG, '1'); } catch (e) { /* bỏ qua */ }
}
// Giả lập màn Ký duyệt: Tài liệu ban hành kèm theo / Tài liệu không ban hành kèm theo do cán bộ đính kèm khi trình (XD-2026-143, Chờ duyệt cấp Cục)
function xdDemoAttachments143() {
    const unit = (BTNN_WF.getRootId && BTNN_WF.getRootId('PLN-02')) || 'BTP-01';
    const f = (name, size) => ({ id: '', name, size, type: /.docx?$/.test(name) ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' : 'application/pdf' });
    return [
        { name: 'Phụ lục danh mục tài liệu chuyển cơ quan giải quyết bồi thường', file: f('Phu_luc_danh_muc_tai_lieu_XD-2026-143.pdf', 245760), scope: 'issued', unit },
        { name: 'Bản sao Quyết định thu hồi giấy phép kinh doanh số 12/QĐ-UBND', file: f('QD_thu_hoi_GPKD_12_QD-UBND.pdf', 512000), scope: 'issued', unit },
        { name: 'Tờ trình về việc xác định cơ quan giải quyết bồi thường', file: f('To_trinh_XD-2026-143.pdf', 184320), scope: 'internal', unit },
        { name: 'Báo cáo xác minh cơ quan quản lý người thi hành công vụ', file: f('Bao_cao_xac_minh_XD-2026-143.docx', 98304), scope: 'internal', unit }
    ];
}
// Tài liệu mẫu cho lượt trình Chờ duyệt khác: 01 tệp mỗi khối, đơn vị trình = đơn vị gốc của hồ sơ
function xdDemoAttachments(rec) {
    if (rec.code === 'XD-2026-143') return xdDemoAttachments143();
    const unit = rec.rootUnitId || '';
    const f = (name, size) => ({ id: '', name, size, type: 'application/pdf' });
    return [
        { name: 'Phụ lục danh mục tài liệu kèm theo hồ sơ', file: f(`Phu_luc_tai_lieu_${rec.code}.pdf`, 204800), scope: 'issued', unit },
        { name: 'Tờ trình Lãnh đạo', file: f(`To_trinh_${rec.code}.pdf`, 163840), scope: 'internal', unit }
    ];
}
// Bản vá dữ liệu mẫu 03/11: bổ sung 02 khối tài liệu cho mọi lượt trình Xác định CQGQBT đang Chờ duyệt chưa có tài liệu (dữ liệu localStorage đã nạp trước đó)
const XD_TLKT_PATCH_KEY = 'btnn_xd_tlkt_patch';
const XD_TLKT_PATCH = '20261103t2';
function migrateXdTlktPatch() {
    try { if (localStorage.getItem(XD_TLKT_PATCH_KEY) === XD_TLKT_PATCH) return; } catch (e) { return; }
    const records = BTNN_WF.loadRecords();
    let changed = false;
    records.forEach(r => {
        if (!r || r.module !== 'XD' || r.status !== XD_ST.CHO_DUYET || !r.approval || !r.approval.signDoc) return;
        if ((r.approval.signDoc.attachments || []).length) return;
        r.approval.signDoc.attachments = xdDemoAttachments(r);
        changed = true;
    });
    if (changed) BTNN_WF.saveRecords(records);
    try { localStorage.setItem(XD_TLKT_PATCH_KEY, XD_TLKT_PATCH); } catch (e) { /* bỏ qua */ }
}
function buildFlowSeed() {
    const h = (action, userId, at, note, kind) => Object.assign({ at, userId, userName: BTNN_WF.userName(userId), action, note: note || '' }, kind ? { kind } : {});
    const btpRoutes = day => [
        { id: 'R1', type: 'unit', fromUnitId: 'BTP-01', fromUserId: 'oanhdh', toUnitId: 'CĐK-01', note: 'Giao Cục xem xét, xử lý.', at: `08:30 ${day}`, state: 'Đã xử lý' },
        { id: 'R2', type: 'unit', fromUnitId: 'CĐK-01', fromUserId: 'cuctruong', toUnitId: 'PLN-02', note: '', at: `10:00 ${day}`, state: 'Đã xử lý' },
        { id: 'R3', type: 'officer', fromUnitId: 'PLN-02', fromUserId: 'tpbt', chuTri: 'canbonv', note: '', at: `14:00 ${day}`, state: 'Đã xử lý' }
    ];
    const stpRoutes = (day, last) => [
        { id: 'R1', type: 'unit', fromUnitId: 'STP-HN', fromUserId: 'gdso_hn', toUnitId: 'STP-HN-HCTP', note: 'Giao Phòng Hành chính tư pháp xem xét, xử lý.', at: `09:00 ${day}`, state: 'Đã xử lý' },
        { id: 'R2', type: 'officer', fromUnitId: 'STP-HN-HCTP', fromUserId: 'tp_hctp_hn', chuTri: 'cv_hn1', note: '', at: `14:00 ${day}`, state: last || 'Đã xử lý' }
    ];
    const base = (code, btp, extra) => Object.assign({
        id: 'WF-' + code, code, maVuViec: XD_VV_CLASH_CODES.includes(code) ? '' : 'VVBT-' + code.slice(3), module: 'XD', loaiYeuCau: BTNN_WF.REQUEST_TYPE_XD, source: 'Tiếp nhận',
        rootUnitId: btp ? 'BTP-01' : 'STP-HN', currentUnitId: btp ? 'PLN-02' : 'STP-HN-HCTP', chuTri: btp ? 'canbonv' : 'cv_hn1', createdBy: btp ? 'canbonv' : 'cv_hn1',
        receivedBy: btp ? 'Nguyễn Văn Cán Bộ' : 'Đỗ Văn Chung', nycType: 'Cá nhân', nycRole: 'Người bị thiệt hại', nycGender: 'Nam', nycDocType: 'CMND/CCCD/Chứng minh quân đội',
        nycDocDate: '12/05/2021', nycDocPlace: 'Cục Cảnh sát QLHC về trật tự xã hội', nycCountry: 'Việt Nam', nycTinhThanh: 'Thành phố Hà Nội',
        hinhThucTiepNhan: 'Trực tiếp', hinhThucNhan: 'Qua Cổng Dịch vụ công quốc gia hoặc Ứng dụng định danh quốc gia (VNeID)', linhVuc: 'TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH',
        vanBanCanCu: [], attachedDocs: [{ name: 'Đơn yêu cầu xác định cơ quan giải quyết bồi thường', file: `Don_yeu_cau_${code}.pdf` }],
        procBasis: '', procTargetAgency: '', procTargetUnitId: '', procReason: '', procDecisionFile: '', claimCode: '-', approval: null
    }, extra);
    const kq = (unitId, reason) => ({ procBasis: 'Khoản 1 Điều 35 Luật Trách nhiệm bồi thường của Nhà nước', procTargetUnitId: unitId, procTargetAgency: BTNN_WF.unitName(unitId), procReason: reason });
    const appr = (kind, path, level, steps, assignees, at, signDoc, reason, content) => ({
        kind, content: content || 'Kính trình Lãnh đạo xem xét, ký duyệt.', files: signDoc ? [{ name: signDoc.file }] : [], draftDoc: null, signDoc, reason: reason || '',
        resultStatus: '', action: null, prevStatus: XD_ST.XAC_MINH, path, level, steps, assignees: path.map((u, i) => assignees[i] || (i === path.length - 1 ? (path[0] === 'PLN-02' ? 'cuctruong' : 'gdso_hn') : '')), submittedBy: path[0] === 'PLN-02' ? 'canbonv' : 'cv_hn1', submittedAt: at, pending: { since: at }
    });
    const online = file => ({ method: 'Ký số', file, sigBox: { x: 430, y: 820, w: 245, h: 110 } });
    const offline = file => ({ method: 'Ký ngoài', file });
    const BTP = ['PLN-02', 'CĐK-01'], STP = ['STP-HN-HCTP', 'STP-HN'];
    // Luồng trình ký đủ cấp (chốt 2026-10-28): Bộ Tư pháp đến Lãnh đạo Bộ; Sở Tư pháp đến Lãnh đạo UBND cấp tỉnh. Hồ sơ mẫu trình theo luồng cũ (BTP / STP) được bổ sung cấp cuối khi nạp (BTNN_WF.loadRecords)
    const BTP3 = BTP.concat('BTP-01'), STP3 = STP.concat('UBND-HN');
    const pd = (unitId, userId, at) => ({ unitId, userId, action: 'Ký duyệt', note: '', at });
    const p = (name, dob, docNo, phone, addr, hanhVi) => ({ nycName: name, nycDob: dob, nycDocNo: docNo, nycPhone: phone, nycEmail: '', nycPhuongXa: '00004 - Phường Hoàn Kiếm', nycAddressDetail: addr, hanhVi });
    return [
        // ----- Cán bộ canbonv (Bộ Tư pháp) -----
        base('XD-2026-141', true, Object.assign(p('Đinh Quang Hải', '11/03/1981', '001081005511', '0912141141', 'Số 14 Hàng Gai', 'Tạm giữ phương tiện quá thời hạn quy định của Đội Cảnh sát giao thông.'), {
            date: '12/10/2026', receivedAt: '08:30 12/10/2026', status: XD_ST.CHO_DUYET, routes: btpRoutes('12/10/2026'),
            approval: appr(XD_KIND.YCBS, BTP, 0, [], ['tpbt'], '09:00 15/10/2026', online('Thong_bao_YCBS_XD-2026-141.pdf'), 'Đề nghị bổ sung bản sao quyết định tạm giữ phương tiện và biên bản trả lại phương tiện.'),
            history: [h('Tiếp nhận hồ sơ', 'canbonv', '15:00 12/10/2026', 'Hồ sơ chuyển [Xác minh CQGQBT].'), h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '09:00 15/10/2026', 'Yêu cầu bổ sung. Trình Trần Văn Bồi Thường - Phòng Quản lý nghiệp vụ về bồi thường nhà nước.')]
        })),
        base('XD-2026-142', true, Object.assign(p('Lương Thị Hạnh', '22/06/1990', '001190007722', '0912141142', 'Số 9 Hàng Bạc', 'Yêu cầu bồi thường thiệt hại do hành vi đã hết thời hiệu yêu cầu bồi thường.'), {
            nycGender: 'Nữ', date: '11/10/2026', receivedAt: '09:10 11/10/2026', status: XD_ST.CHO_DUYET, routes: btpRoutes('11/10/2026'),
            approval: appr(XD_KIND.KTL, BTP, 1, [pd('PLN-02', 'tpbt', '10:00 16/10/2026')], ['tpbt', 'cuctruong'], '08:00 16/10/2026', online('Thong_bao_khong_thu_ly_XD-2026-142.pdf'), 'Thời hiệu yêu cầu bồi thường đã hết theo quy định.'),
            history: [h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '08:00 16/10/2026', 'Không thụ lý. Trình Trần Văn Bồi Thường - Phòng Quản lý nghiệp vụ về bồi thường nhà nước.'), h('Ký duyệt', 'tpbt', '10:00 16/10/2026', 'Không thụ lý: ký duyệt cấp Phòng Quản lý nghiệp vụ về bồi thường nhà nước; chuyển Nguyễn Văn Cục Trưởng - Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.', XD_KIND.KTL)]
        })),
        base('XD-2026-143', true, Object.assign(p('Tạ Văn Khánh', '05/09/1977', '001077008833', '0912141143', 'Số 3 Lò Sũ', 'Thu hồi giấy phép kinh doanh không đúng thẩm quyền của UBND phường Bạch Mai.'), kq('UBND-HM', 'Hành vi gây thiệt hại do người thi hành công vụ thuộc UBND phường Bạch Mai thực hiện.'), {
            date: '10/10/2026', receivedAt: '10:00 10/10/2026', status: XD_ST.CHO_DUYET, routes: btpRoutes('10/10/2026'),
            approval: appr(XD_KIND.KQ, BTP3, 2, [pd('PLN-02', 'tpbt', '14:00 17/10/2026'), { unitId: 'CĐK-01', userId: 'cuctruong', action: 'Ký duyệt', note: '', at: '16:00 17/10/2026' }], ['tpbt', 'cuctruong', 'oanhdh'], '09:00 17/10/2026', Object.assign(online('Ket_qua_xac_dinh_CQGQBT_XD-2026-143.pdf'), { attachments: xdDemoAttachments143() })),
            history: [h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '09:00 17/10/2026', 'Kết quả xác định CQGQBT. Trình Trần Văn Bồi Thường - Phòng Quản lý nghiệp vụ về bồi thường nhà nước.'), h('Ký duyệt', 'tpbt', '14:00 17/10/2026', 'Kết quả xác định CQGQBT: ký duyệt cấp Phòng Quản lý nghiệp vụ về bồi thường nhà nước; chuyển Nguyễn Văn Cục Trưởng - Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.', XD_KIND.KQ), h('Ký duyệt', 'cuctruong', '16:00 17/10/2026', 'Kết quả xác định CQGQBT: ký duyệt cấp Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước; chuyển Đặng Hoàng Oanh - Bộ Tư pháp.', XD_KIND.KQ)]
        })),
        base('XD-2026-144', true, Object.assign(p('Hà Minh Nhật', '19/01/1986', '001086009944', '0912141144', 'Số 21 Hàng Đào', 'Kê biên tài sản không thuộc sở hữu của người phải thi hành án.'), {
            date: '09/10/2026', receivedAt: '08:45 09/10/2026', status: XD_ST.BI_TRA_LAI, routes: btpRoutes('09/10/2026'),
            approval: Object.assign(appr(XD_KIND.YCBS, BTP, 0, [{ unitId: 'PLN-02', userId: 'tpbt', action: 'Từ chối phê duyệt', note: 'Nội dung yêu cầu bổ sung chưa nêu rõ tài liệu cần cung cấp.', at: '15:00 14/10/2026' }], ['tpbt'], '09:00 14/10/2026', online('Thong_bao_YCBS_XD-2026-144.pdf'), 'Đề nghị bổ sung tài liệu chứng minh quyền sở hữu tài sản.'), { pending: null }),
            returned: { reason: 'Nội dung yêu cầu bổ sung chưa nêu rõ tài liệu cần cung cấp.', by: 'tpbt', unitId: 'PLN-02', at: '15:00 14/10/2026', kind: XD_KIND.YCBS, prevStatus: XD_ST.XAC_MINH },
            history: [h('Tiếp nhận hồ sơ', 'canbonv', '08:45 09/10/2026', 'Tiếp nhận hồ sơ tại Bộ Tư pháp.'), h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '09:00 14/10/2026', 'Loại trình: Yêu cầu bổ sung hồ sơ. Văn bản trình ký: Thong_bao_YCBS_XD-2026-144.pdf. Người nhận: Trần Văn Bồi Thường (Phòng Quản lý nghiệp vụ về BTNN).', XD_KIND.YCBS), h('Từ chối phê duyệt', 'tpbt', '15:00 14/10/2026', 'Trả lại cán bộ chủ trì. Lý do: Nội dung yêu cầu bổ sung chưa nêu rõ tài liệu cần cung cấp.', XD_KIND.YCBS)]
        })),
        base('XD-2026-145', true, Object.assign(p('Nguyễn Thị Mai', '14/08/1985', '001185002233', '0912141145', 'Số 55 Hàng Gai', 'Yêu cầu bồi thường thiếu tài liệu chứng minh quyền yêu cầu bồi thường hợp pháp.'), {
            date: '04/10/2026', receivedAt: '08:30 04/10/2026', status: XD_ST.YCBS, routes: btpRoutes('04/10/2026'),
            supplementReason: 'Đề nghị bổ sung văn bản ủy quyền hợp pháp hoặc văn bản chứng minh tư cách thừa kế theo quy định của Luật Trách nhiệm bồi thường của Nhà nước.',
            approval: Object.assign(appr(XD_KIND.YCBS, BTP, 1, [pd('PLN-02', 'tpbt', '11:00 07/10/2026'), { unitId: 'CĐK-01', userId: 'cuctruong', action: 'Ký duyệt', note: 'Đồng ý ban hành thông báo yêu cầu bổ sung hồ sơ.', at: '16:00 07/10/2026' }], ['tpbt', 'cuctruong'], '08:30 07/10/2026', Object.assign(online('Thong_bao_YCBS_XD-2026-145.pdf'), { signedFile: 'Thong_bao_YCBS_XD-2026-145_da_ky.pdf', signedBy: 'cuctruong', signedAt: '16:00 07/10/2026' }), 'Đề nghị bổ sung văn bản ủy quyền hợp pháp hoặc văn bản chứng minh tư cách thừa kế theo quy định của Luật Trách nhiệm bồi thường của Nhà nước.'), { pending: null, done: true }),
            history: [
                h('Tiếp nhận hồ sơ', 'canbonv', '08:30 04/10/2026', 'Tiếp nhận hồ sơ tại Bộ Tư pháp; cán bộ chủ trì tiếp nhận: Nguyễn Văn Cán Bộ.'),
                h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '08:30 07/10/2026', 'Loại trình: Yêu cầu bổ sung hồ sơ. Cán bộ chủ trì: Nguyễn Văn Cán Bộ. Trình Lãnh đạo Phòng xem xét, ký duyệt. Văn bản trình ký: Thong_bao_YCBS_XD-2026-145.pdf.', XD_KIND.YCBS),
                h('Ký duyệt', 'tpbt', '11:00 07/10/2026', 'Phê duyệt cấp Phòng (Phòng Quản lý nghiệp vụ về bồi thường nhà nước); Ý kiến: Đề xuất bổ sung đúng quy định; chuyển Cục trưởng Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước ký duyệt.', XD_KIND.YCBS),
                h('Ký duyệt', 'cuctruong', '16:00 07/10/2026', 'Ký duyệt cấp cuối (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước): Đã ký số Thông báo yêu cầu bổ sung hồ sơ. Văn bản đã ký số: Thong_bao_YCBS_XD-2026-145_da_ky.pdf. Hồ sơ chuyển trạng thái [Yêu cầu bổ sung].', XD_KIND.YCBS)
            ]
        })),
        base('XD-2026-146', true, Object.assign(p('Trần Đình Trọng', '19/12/1973', '001073003344', '0912141146', 'Số 88 Lò Đúc', 'Yêu cầu bồi thường thuộc vụ việc Tòa án nhân dân đã thụ lý theo thủ tục tố tụng dân sự.'), {
            date: '02/10/2026', receivedAt: '09:15 02/10/2026', status: XD_ST.KTL, routes: btpRoutes('02/10/2026'),
            ktlReason: 'Yêu cầu bồi thường thuộc vụ việc Tòa án nhân dân có thẩm quyền đã thụ lý giải quyết theo thủ tục tố tụng dân sự (điểm b khoản 1 Điều 35 Luật TNBTCNN năm 2017).',
            approval: Object.assign(appr(XD_KIND.KTL, BTP, 1, [pd('PLN-02', 'tpbt', '10:00 05/10/2026'), { unitId: 'CĐK-01', userId: 'cuctruong', action: 'Ký duyệt', note: 'Thống nhất lý do không thụ lý.', at: '15:30 05/10/2026' }], ['tpbt', 'cuctruong'], '08:00 05/10/2026', Object.assign(online('Thong_bao_khong_thu_ly_XD-2026-146.pdf'), { signedFile: 'Thong_bao_khong_thu_ly_XD-2026-146_da_ky.pdf', signedBy: 'cuctruong', signedAt: '15:30 05/10/2026' }), 'Yêu cầu bồi thường thuộc vụ việc Tòa án nhân dân có thẩm quyền đã thụ lý giải quyết theo thủ tục tố tụng dân sự (điểm b khoản 1 Điều 35 Luật TNBTCNN năm 2017).'), { pending: null, done: true }),
            history: [
                h('Tiếp nhận hồ sơ', 'canbonv', '09:15 02/10/2026', 'Tiếp nhận hồ sơ tại Bộ Tư pháp; cán bộ chủ trì: Nguyễn Văn Cán Bộ.'),
                h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '08:00 05/10/2026', 'Loại trình: Không thụ lý hồ sơ. Cán bộ chủ trì: Nguyễn Văn Cán Bộ. Lý do: Vụ việc đã được Tòa án nhân dân thụ lý giải quyết. Văn bản trình ký: Thong_bao_khong_thu_ly_XD-2026-146.pdf. Trình Trần Văn Bồi Thường.', XD_KIND.KTL),
                h('Ký duyệt', 'tpbt', '10:00 05/10/2026', 'Phê duyệt cấp Phòng (Phòng Quản lý nghiệp vụ về bồi thường nhà nước); Ý kiến: Nhất trí căn cứ không thụ lý; chuyển Cục trưởng Nguyễn Văn Cục Trưởng ký duyệt.', XD_KIND.KTL),
                h('Ký duyệt', 'cuctruong', '15:30 05/10/2026', 'Ký duyệt cấp cuối (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước): Đã ký số Thông báo không thụ lý hồ sơ. Văn bản đã ký số: Thong_bao_khong_thu_ly_XD-2026-146_da_ky.pdf. Hồ sơ chuyển trạng thái [Không thụ lý].', XD_KIND.KTL)
            ]
        })),
        // Xác minh CQGQBT - trước đó từng bị trả lại (Lãnh đạo Phòng từ chối Kết quả xác định CQGQBT; cán bộ đã cập nhật lại kết quả)
        base('XD-2026-147', true, Object.assign(p('Phùng Văn Tài', '08/11/1984', '001084004747', '0912141147', 'Số 12 Hàng Mã', 'Thu hồi giấy chứng nhận quyền sử dụng đất trái pháp luật của UBND phường Bạch Mai.'), kq('UBND-HM', 'Quyết định thu hồi do UBND phường Bạch Mai ban hành.'), {
            date: '06/10/2026', receivedAt: '08:20 06/10/2026', status: XD_ST.XAC_MINH, routes: btpRoutes('06/10/2026'),
            approval: Object.assign(appr(XD_KIND.KQ, BTP, 0, [{ unitId: 'PLN-02', userId: 'tpbt', action: 'Từ chối phê duyệt', note: 'Đề nghị bổ sung căn cứ xác định cơ quan quản lý người thi hành công vụ.', at: '16:00 13/10/2026' }], ['tpbt'], '09:00 13/10/2026', online('Ket_qua_xac_dinh_CQGQBT_XD-2026-147.pdf')), { pending: null }),
            returned: null,
            history: [
                h('Tiếp nhận hồ sơ', 'canbonv', '09:00 06/10/2026', 'Hồ sơ chuyển [Xác minh CQGQBT].'),
                h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '09:00 13/10/2026', 'Kết quả xác định CQGQBT. Trình Trần Văn Bồi Thường - Phòng Quản lý nghiệp vụ về bồi thường nhà nước.', XD_KIND.KQ),
                h('Từ chối phê duyệt', 'tpbt', '16:00 13/10/2026', 'Trả lại cán bộ chủ trì. Lý do: Đề nghị bổ sung căn cứ xác định cơ quan quản lý người thi hành công vụ.', XD_KIND.KQ),
                h('Tham mưu kết quả xác định CQGQBT', 'canbonv', '10:00 14/10/2026', 'Tham mưu lại Kết quả xác định CQGQBT. Hồ sơ chuyển [Xác minh CQGQBT].')
            ]
        })),
        // Xác minh CQGQBT - trước đó từng Yêu cầu bổ sung (Ký số, Cục trưởng ký duyệt cấp cuối) và đã tiếp nhận hồ sơ bổ sung
        base('XD-2026-148', true, Object.assign(p('Kiều Thị Lan', '25/02/1991', '001191004848', '0912141148', 'Số 6 Hàng Đường', 'Tạm giữ hàng hóa quá thời hạn của Đội Quản lý thị trường.'), {
            nycGender: 'Nữ', date: '01/10/2026', receivedAt: '08:00 01/10/2026', status: XD_ST.XAC_MINH, routes: btpRoutes('01/10/2026'),
            supplementReason: 'Đề nghị bổ sung biên bản tạm giữ hàng hóa và quyết định xử lý tang vật của Đội Quản lý thị trường.',
            approval: Object.assign(appr(XD_KIND.YCBS, BTP, 1, [pd('PLN-02', 'tpbt', '10:00 03/10/2026'), { unitId: 'CĐK-01', userId: 'cuctruong', action: 'Ký duyệt', note: '', at: '15:00 03/10/2026' }], ['tpbt', 'cuctruong'], '08:30 03/10/2026', Object.assign(online('Thong_bao_YCBS_XD-2026-148.pdf'), { signedFile: 'Thong_bao_YCBS_XD-2026-148_da_ky.pdf', signedBy: 'cuctruong', signedAt: '15:00 03/10/2026' }), 'Đề nghị bổ sung biên bản tạm giữ hàng hóa và quyết định xử lý tang vật của Đội Quản lý thị trường.'), { pending: null, done: true }),
            supplementHistory: [{ reason: 'Đề nghị bổ sung biên bản tạm giữ hàng hóa và quyết định xử lý tang vật của Đội Quản lý thị trường.', method: 'Ký số', file: 'Thong_bao_YCBS_XD-2026-148_da_ky.pdf', by: 'cuctruong', unitId: 'CĐK-01', at: '15:00 03/10/2026' }],
            history: [
                h('Tiếp nhận hồ sơ', 'canbonv', '08:30 01/10/2026', 'Hồ sơ chuyển [Xác minh CQGQBT].'),
                h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '08:30 03/10/2026', 'Yêu cầu bổ sung. Trình Trần Văn Bồi Thường - Phòng Quản lý nghiệp vụ về bồi thường nhà nước.', XD_KIND.YCBS),
                h('Ký duyệt', 'tpbt', '10:00 03/10/2026', 'Yêu cầu bổ sung: ký duyệt cấp Phòng Quản lý nghiệp vụ về bồi thường nhà nước; chuyển Nguyễn Văn Cục Trưởng - Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.', XD_KIND.YCBS),
                h('Ký duyệt', 'cuctruong', '15:00 03/10/2026', 'Ký duyệt cấp cuối (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước) - đã ký số văn bản: Yêu cầu bổ sung. Văn bản đã ký số: Thong_bao_YCBS_XD-2026-148_da_ky.pdf. Hồ sơ chuyển [Yêu cầu bổ sung].', XD_KIND.YCBS),
                h('Tiếp nhận hồ sơ bổ sung', 'canbonv', '09:30 09/10/2026', 'Cán bộ xử lý tiếp nhận hồ sơ bổ sung, cập nhật hồ sơ. Hồ sơ chuyển [Xác minh CQGQBT].')
            ]
        })),
        // Bị trả lại - Loại trình Không thụ lý (Bộ Tư pháp)
        base('XD-2026-149', true, Object.assign(p('Đặng Quốc Huy', '17/04/1982', '001082005566', '0912141149', 'Số 29 Tràng Tiền', 'Cán bộ trình dự thảo Không thụ lý do cho rằng vụ việc thuộc thẩm quyền Tòa án; Lãnh đạo yêu cầu xác minh lại cơ quan giải quyết bồi thường.'), {
            date: '08/10/2026', receivedAt: '09:00 08/10/2026', status: XD_ST.BI_TRA_LAI, routes: btpRoutes('08/10/2026'),
            ktlReason: 'Vụ việc đã được đương sự khởi kiện tại Tòa án nhân dân có thẩm quyền.',
            approval: Object.assign(appr(XD_KIND.KTL, BTP, 0, [{ unitId: 'PLN-02', userId: 'tpbt', action: 'Từ chối phê duyệt', note: 'Chưa đủ căn cứ xác định thuộc thẩm quyền của Tòa án nhân dân; đề nghị cán bộ thụ lý thu thập thêm bản án/quyết định và xác minh lại cơ quan giải quyết bồi thường theo đúng Điều 40 Luật TNBTCNN.', at: '15:30 14/10/2026' }], ['tpbt'], '09:00 14/10/2026', online('Thong_bao_khong_thu_ly_XD-2026-149.pdf'), 'Vụ việc đã được đương sự khởi kiện tại Tòa án nhân dân có thẩm quyền.'), { pending: null }),
            returned: { reason: 'Chưa đủ căn cứ xác định thuộc thẩm quyền của Tòa án nhân dân; đề nghị cán bộ thụ lý thu thập thêm bản án/quyết định và xác minh lại cơ quan giải quyết bồi thường theo đúng Điều 40 Luật TNBTCNN.', by: 'tpbt', unitId: 'PLN-02', at: '15:30 14/10/2026', kind: XD_KIND.KTL, prevStatus: XD_ST.CHO_TIEP_NHAN },
            history: [
                h('Tiếp nhận hồ sơ', 'canbonv', '09:00 08/10/2026', 'Tiếp nhận hồ sơ tại Bộ Tư pháp.'),
                h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '09:00 14/10/2026', 'Loại trình: Không thụ lý hồ sơ. Văn bản trình ký: Thong_bao_khong_thu_ly_XD-2026-149.pdf. Người nhận: Trần Văn Bồi Thường (Phòng Quản lý nghiệp vụ về BTNN).', XD_KIND.KTL),
                h('Từ chối phê duyệt', 'tpbt', '15:30 14/10/2026', 'Trả lại cán bộ chủ trì. Lý do: Chưa đủ căn cứ xác định thuộc thẩm quyền của Tòa án nhân dân; đề nghị cán bộ thụ lý thu thập thêm bản án/quyết định và xác minh lại cơ quan giải quyết bồi thường theo đúng Điều 40 Luật TNBTCNN.', XD_KIND.KTL)
            ]
        })),
        // ----- Cán bộ cv_hn1 (Sở Tư pháp Thành phố Hà Nội) -----
        base('XD-2026-151', false, Object.assign(p('Nghiêm Thị Thu', '14/04/1992', '001192001551', '0936151151', 'Số 5 Phố Huế', 'Xử phạt vi phạm hành chính sai đối tượng của UBND phường.'), {
            nycGender: 'Nữ', date: '16/10/2026', receivedAt: '08:20 16/10/2026', status: XD_ST.CHO_TIEP_NHAN, routes: stpRoutes('16/10/2026', 'Chưa xử lý'),
            history: [h('Tiếp nhận hồ sơ', 'cv_hn2', '08:20 16/10/2026', 'Chuyển lãnh đạo Sở Tư pháp Thành phố Hà Nội phân công xử lý.'), h('Phân công cán bộ', 'tp_hctp_hn', '14:00 16/10/2026', 'Chủ trì: Đỗ Văn Chung.')]
        })),
        base('XD-2026-152', false, Object.assign(p('Khúc Văn Định', '02/02/1980', '001080001552', '0936151152', 'Số 18 Bà Triệu', 'Cưỡng chế tháo dỡ công trình khi chưa có quyết định có hiệu lực của UBND phường Cầu Giấy.'), kq('UBND-CG', 'Người thi hành công vụ gây thiệt hại thuộc UBND phường Cầu Giấy quản lý.'), {
            date: '13/10/2026', receivedAt: '09:00 13/10/2026', status: XD_ST.CHO_DUYET, routes: stpRoutes('13/10/2026'),
            approval: appr(XD_KIND.KQ, STP3, 2, [pd('STP-HN-HCTP', 'tp_hctp_hn', '14:00 17/10/2026'), { unitId: 'STP-HN', userId: 'gdso_hn', action: 'Ký duyệt', note: '', at: '09:00 18/10/2026' }], ['tp_hctp_hn', 'gdso_hn', 'ct_ubndhn'], '10:00 17/10/2026', online('Ket_qua_xac_dinh_CQGQBT_XD-2026-152.pdf')),
            history: [h('Tiếp nhận hồ sơ', 'cv_hn1', '15:00 13/10/2026', 'Hồ sơ chuyển [Xác minh CQGQBT].'), h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '10:00 17/10/2026', 'Kết quả xác định CQGQBT. Trình Vũ Thị Thanh - Phòng Hành chính tư pháp - Sở Tư pháp Thành phố Hà Nội.'), h('Ký duyệt', 'tp_hctp_hn', '14:00 17/10/2026', 'Kết quả xác định CQGQBT: ký duyệt cấp Phòng Hành chính tư pháp - Sở Tư pháp Thành phố Hà Nội; chuyển Phạm Quang Huy - Sở Tư pháp Thành phố Hà Nội.', XD_KIND.KQ), h('Ký duyệt', 'gdso_hn', '09:00 18/10/2026', 'Kết quả xác định CQGQBT: ký duyệt cấp Sở Tư pháp Thành phố Hà Nội; chuyển Tống Văn Đạt - UBND Thành phố Hà Nội.', XD_KIND.KQ)]
        })),
        base('XD-2026-153', false, Object.assign(p('Ông Văn Lộc', '27/07/1975', '001075001553', '0936151153', 'Số 30 Hàng Bông', 'Tạm giữ hành chính quá thời hạn quy định.'), {
            date: '12/10/2026', receivedAt: '10:30 12/10/2026', status: XD_ST.CHO_DUYET, routes: stpRoutes('12/10/2026'),
            approval: appr(XD_KIND.YCBS, STP, 1, [pd('STP-HN-HCTP', 'tp_hctp_hn', '11:00 16/10/2026')], ['tp_hctp_hn', 'gdso_hn'], '09:00 16/10/2026', online('Thong_bao_YCBS_XD-2026-153.pdf'), 'Đề nghị bổ sung quyết định tạm giữ và văn bản xác định hành vi trái pháp luật.'),
            history: [h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '09:00 16/10/2026', 'Yêu cầu bổ sung.'), h('Ký duyệt', 'tp_hctp_hn', '11:00 16/10/2026', 'Yêu cầu bổ sung: ký duyệt cấp Phòng Hành chính tư pháp; chuyển Phạm Quang Huy - Sở Tư pháp Thành phố Hà Nội.', XD_KIND.YCBS)]
        })),
        base('XD-2026-154', false, Object.assign(p('Mẫn Thị Dung', '09/09/1988', '001188001554', '0936151154', 'Số 2 Tràng Thi', 'Yêu cầu bồi thường thuộc vụ việc Tòa án đã thụ lý theo thủ tục tố tụng dân sự.'), {
            nycGender: 'Nữ', date: '11/10/2026', receivedAt: '14:00 11/10/2026', status: XD_ST.CHO_DUYET, routes: stpRoutes('11/10/2026'),
            approval: appr(XD_KIND.KTL, STP, 0, [], ['tp_hctp_hn'], '16:00 17/10/2026', online('Thong_bao_khong_thu_ly_XD-2026-154.pdf'), 'Yêu cầu bồi thường đã được Tòa án có thẩm quyền thụ lý theo thủ tục tố tụng dân sự.'),
            history: [h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '16:00 17/10/2026', 'Không thụ lý.')]
        })),
        base('XD-2026-155', false, Object.assign(p('Quản Văn Bình', '30/12/1983', '001083001555', '0936151155', 'Số 11 Lý Thường Kiệt', 'Thu hồi đất không đúng quy định của UBND phường Văn Miếu - Quốc Tử Giám.'), kq('UBND-DD', 'Quyết định thu hồi đất do UBND phường Văn Miếu - Quốc Tử Giám ban hành.'), {
            date: '08/10/2026', receivedAt: '08:00 08/10/2026', status: XD_ST.BI_TRA_LAI, routes: stpRoutes('08/10/2026'),
            approval: Object.assign(appr(XD_KIND.KQ, STP, 1, [pd('STP-HN-HCTP', 'tp_hctp_hn', '10:00 15/10/2026'), { unitId: 'STP-HN', userId: 'gdso_hn', action: 'Từ chối phê duyệt', note: 'Đề nghị làm rõ căn cứ xác định cơ quan quản lý người thi hành công vụ.', at: '15:00 15/10/2026' }], ['tp_hctp_hn', 'gdso_hn'], '08:30 15/10/2026', online('Ket_qua_xac_dinh_CQGQBT_XD-2026-155.pdf')), { pending: null }),
            returned: { reason: 'Đề nghị làm rõ căn cứ xác định cơ quan quản lý người thi hành công vụ.', by: 'gdso_hn', unitId: 'STP-HN', at: '15:00 15/10/2026', kind: XD_KIND.KQ, prevStatus: XD_ST.XAC_MINH },
            history: [h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '08:30 15/10/2026', 'Kết quả xác định CQGQBT.'), h('Ký duyệt', 'tp_hctp_hn', '10:00 15/10/2026', '', XD_KIND.KQ), h('Từ chối phê duyệt', 'gdso_hn', '15:00 15/10/2026', 'Trả lại cán bộ chủ trì. Lý do: Đề nghị làm rõ căn cứ xác định cơ quan quản lý người thi hành công vụ.', XD_KIND.KQ)]
        })),
        base('XD-2026-156', false, Object.assign(p('Chu Văn Tiến', '15/05/1979', '001079001556', '0936151156', 'Số 7 Hai Bà Trưng', 'Đình chỉ hoạt động kinh doanh trái pháp luật.'), {
            date: '05/10/2026', receivedAt: '09:00 05/10/2026', status: XD_ST.YCBS, routes: stpRoutes('05/10/2026'),
            supplementReason: 'Đề nghị bổ sung quyết định đình chỉ hoạt động kinh doanh số 45/QĐ-UBND và các hóa đơn, chứng từ chứng minh thiệt hại thực tế phát sinh.',
            approval: Object.assign(appr(XD_KIND.YCBS, STP, 1, [pd('STP-HN-HCTP', 'tp_hctp_hn', '10:00 08/10/2026'), { unitId: 'STP-HN', userId: 'gdso_hn', action: 'Ký duyệt', note: 'Đồng ý ban hành thông báo yêu cầu bổ sung hồ sơ.', at: '14:00 08/10/2026' }], ['tp_hctp_hn', 'gdso_hn'], '08:00 08/10/2026', Object.assign(online('Thong_bao_YCBS_XD-2026-156.pdf'), { signedFile: 'Thong_bao_YCBS_XD-2026-156_da_ky.pdf', signedBy: 'gdso_hn', signedAt: '14:00 08/10/2026' }), 'Đề nghị bổ sung quyết định đình chỉ hoạt động kinh doanh số 45/QĐ-UBND và các hóa đơn, chứng từ chứng minh thiệt hại thực tế phát sinh.'), { pending: null, done: true }),
            history: [
                h('Tiếp nhận hồ sơ', 'cv_hn1', '09:00 05/10/2026', 'Tiếp nhận hồ sơ trực tiếp; cán bộ chủ trì: Đỗ Văn Chung; chuyển bước Xác minh cơ quan giải quyết bồi thường.'),
                h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '08:00 08/10/2026', 'Loại trình: Yêu cầu bổ sung hồ sơ. Cán bộ trình: Đỗ Văn Chung. Trình Lãnh đạo Phòng Hành chính tư pháp xem xét, phê duyệt. Văn bản trình ký: Thong_bao_YCBS_XD-2026-156.pdf.', XD_KIND.YCBS),
                h('Ký duyệt', 'tp_hctp_hn', '10:00 08/10/2026', 'Phê duyệt cấp Phòng (Phòng Hành chính tư pháp); Ý kiến: Đồng ý với nội dung yêu cầu bổ sung; chuyển Giám đốc Sở Tư pháp Thành phố Hà Nội (Phạm Quang Huy) ký duyệt.', XD_KIND.YCBS),
                h('Ký duyệt', 'gdso_hn', '14:00 08/10/2026', 'Ký duyệt cấp cuối (Sở Tư pháp Thành phố Hà Nội): Đã ký số Thông báo yêu cầu bổ sung hồ sơ. Văn bản ký số: Thong_bao_YCBS_XD-2026-156_da_ky.pdf. Hồ sơ chuyển trạng thái [Yêu cầu bổ sung].', XD_KIND.YCBS)
            ]
        })),
        base('XD-2026-157', false, Object.assign(p('Lã Thị Ngân', '03/03/1994', '001194001557', '0936151157', 'Số 40 Hàng Than', 'Yêu cầu bồi thường không thuộc phạm vi trách nhiệm bồi thường của Nhà nước.'), {
            nycGender: 'Nữ', date: '02/10/2026', receivedAt: '10:00 02/10/2026', status: XD_ST.KTL, routes: stpRoutes('02/10/2026'),
            ktlReason: 'Yêu cầu bồi thường không thuộc phạm vi trách nhiệm bồi thường của Nhà nước theo quy định tại Điều 17, 18, 19 Luật TNBTCNN năm 2017.',
            approval: Object.assign(appr(XD_KIND.KTL, STP, 1, [pd('STP-HN-HCTP', 'tp_hctp_hn', '09:00 06/10/2026'), { unitId: 'STP-HN', userId: 'gdso_hn', action: 'Ký duyệt', note: '', at: '15:00 06/10/2026' }], ['tp_hctp_hn', 'gdso_hn'], '08:00 06/10/2026', Object.assign(offline('Thong_bao_khong_thu_ly_XD-2026-157_da_ky.pdf'), { signedFile: 'Thong_bao_khong_thu_ly_XD-2026-157_da_ky.pdf', signedBy: 'gdso_hn', signedAt: '15:00 06/10/2026' }), 'Yêu cầu bồi thường không thuộc phạm vi trách nhiệm bồi thường của Nhà nước theo quy định tại Điều 17, 18, 19 Luật TNBTCNN năm 2017.'), { pending: null, done: true }),
            history: [
                h('Tiếp nhận hồ sơ', 'cv_hn1', '10:00 02/10/2026', 'Tiếp nhận hồ sơ trực tiếp tại Sở Tư pháp; cán bộ chủ trì: Đỗ Văn Chung; chuyển bước Xác minh cơ quan giải quyết bồi thường.'),
                h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '08:00 06/10/2026', 'Loại trình: Không thụ lý hồ sơ. Cán bộ trình: Đỗ Văn Chung. Lý do: Yêu cầu bồi thường không thuộc phạm vi trách nhiệm bồi thường của Nhà nước. Văn bản trình ký: Thong_bao_khong_thu_ly_XD-2026-157.pdf. Trình Vũ Thị Thanh (Phòng Hành chính tư pháp).', XD_KIND.KTL),
                h('Ký duyệt', 'tp_hctp_hn', '09:00 06/10/2026', 'Phê duyệt cấp Phòng (Phòng Hành chính tư pháp); Ý kiến: Thống nhất lý do không thuộc phạm vi bồi thường; chuyển Giám đốc Sở ký duyệt ban hành.', XD_KIND.KTL),
                h('Ký duyệt', 'gdso_hn', '15:00 06/10/2026', 'Ký duyệt cấp cuối (Sở Tư pháp Thành phố Hà Nội): Ban hành Thông báo không thụ lý hồ sơ (Ký ngoài). Văn bản đã ký & đóng dấu: Thong_bao_khong_thu_ly_XD-2026-157_da_ky.pdf. Hồ sơ chuyển trạng thái [Không thụ lý].', XD_KIND.KTL)
            ]
        })),
        // Kết quả đã ký duyệt (dữ liệu cũ Chờ chuyển CQGQBT): khi nạp, hệ thống tự động chuyển CQGQBT -> Đã chuyển CQGQBT
        base('XD-2026-158', false, Object.assign(p('Từ Văn Hưng', '21/08/1982', '001082001558', '0936151158', 'Số 25 Tông Đản', 'Tạm giữ tài sản quá thời hạn của Công an phường Bạch Mai.'), kq('CA-HM', 'Người thi hành công vụ gây thiệt hại thuộc Công an phường Bạch Mai quản lý.'), {
            date: '01/10/2026', receivedAt: '08:00 01/10/2026', status: 'Chờ chuyển CQGQBT', routes: stpRoutes('01/10/2026'),
            approval: Object.assign(appr(XD_KIND.KQ, STP, 1, [pd('STP-HN-HCTP', 'tp_hctp_hn', '09:00 05/10/2026'), { unitId: 'STP-HN', userId: 'gdso_hn', action: 'Ký duyệt', note: '', at: '14:00 05/10/2026' }], ['tp_hctp_hn', 'gdso_hn'], '08:00 05/10/2026', Object.assign(online('Ket_qua_xac_dinh_CQGQBT_XD-2026-158.pdf'), { signedFile: 'Ket_qua_xac_dinh_CQGQBT_XD-2026-158_da_ky.pdf', signedBy: 'gdso_hn', signedAt: '14:00 05/10/2026' })), { pending: null, done: true }),
            history: [h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '08:00 05/10/2026', 'Kết quả xác định CQGQBT.'), h('Ký duyệt', 'tp_hctp_hn', '09:00 05/10/2026', '', XD_KIND.KQ), h('Ký duyệt', 'gdso_hn', '14:00 05/10/2026', 'Ký duyệt cấp cuối (Sở Tư pháp Thành phố Hà Nội): Kết quả xác định CQGQBT.', XD_KIND.KQ)]
        })),
        // Bị trả lại - Loại trình Không thụ lý (Sở Tư pháp)
        base('XD-2026-159', false, Object.assign(p('Ngô Thị Thu Trang', '12/11/1987', '001187001558', '0936151158', 'Số 18 Cửa Bắc', 'Cán bộ trình dự thảo Không thụ lý; Lãnh đạo Phòng từ chối do chưa tính thời gian gián đoạn do trở ngại khách quan của người yêu cầu.'), {
            nycGender: 'Nữ', date: '07/10/2026', receivedAt: '08:30 07/10/2026', status: XD_ST.BI_TRA_LAI, routes: stpRoutes('07/10/2026'),
            ktlReason: 'Thời hiệu yêu cầu bồi thường của người bị thiệt hại đã kết thúc theo quy định tại Điều 6 Luật TNBTCNN.',
            approval: Object.assign(appr(XD_KIND.KTL, STP, 0, [{ unitId: 'STP-HN-HCTP', userId: 'tp_hctp_hn', action: 'Từ chối phê duyệt', note: 'Chưa tính thời gian gián đoạn do trở ngại khách quan của người yêu cầu; thời hiệu vẫn còn. Đề nghị cán bộ thụ lý chuyển tiếp nhận và xác minh cơ quan giải quyết bồi thường.', at: '16:00 12/10/2026' }], ['tp_hctp_hn'], '09:00 12/10/2026', online('Thong_bao_khong_thu_ly_XD-2026-159.pdf'), 'Thời hiệu yêu cầu bồi thường của người bị thiệt hại đã kết thúc theo quy định tại Điều 6 Luật TNBTCNN.'), { pending: null }),
            returned: { reason: 'Chưa tính thời gian gián đoạn do trở ngại khách quan của người yêu cầu; thời hiệu vẫn còn. Đề nghị cán bộ thụ lý chuyển tiếp nhận và xác minh cơ quan giải quyết bồi thường.', by: 'tp_hctp_hn', unitId: 'STP-HN-HCTP', at: '16:00 12/10/2026', kind: XD_KIND.KTL, prevStatus: XD_ST.CHO_TIEP_NHAN },
            history: [
                h('Tiếp nhận hồ sơ', 'cv_hn1', '08:30 07/10/2026', 'Tiếp nhận tại Sở Tư pháp Thành phố Hà Nội; cán bộ xử lý: Đỗ Văn Chung.'),
                h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '09:00 12/10/2026', 'Loại trình: Không thụ lý hồ sơ. Văn bản trình ký: Thong_bao_khong_thu_ly_XD-2026-159.pdf. Người nhận: Lãnh đạo Phòng Hành chính tư pháp.', XD_KIND.KTL),
                h('Từ chối phê duyệt', 'tp_hctp_hn', '16:00 12/10/2026', 'Trả lại cán bộ chủ trì. Lý do: Chưa tính thời gian gián đoạn do trở ngại khách quan của người yêu cầu; thời hiệu vẫn còn. Đề nghị cán bộ thụ lý chuyển tiếp nhận và xác minh cơ quan giải quyết bồi thường.', XD_KIND.KTL)
            ]
        })),
        // Bị trả lại - Loại trình Kết quả xác định CQGQBT (Bộ Tư pháp; Lãnh đạo Cục trả lại ở cấp cuối). Có Văn bản làm căn cứ, Tài liệu đính kèm của kết quả
        base('XD-2026-185', true, Object.assign(p('Vương Đức Thành', '03/06/1983', '001083008585', '0912141185', 'Số 17 Hàng Chiếu', 'Thu hồi giấy phép xây dựng không đúng quy định của UBND phường Bạch Mai.'), kq('UBND-HM', 'Quyết định thu hồi giấy phép xây dựng do Chủ tịch UBND phường Bạch Mai ban hành; người thi hành công vụ thuộc UBND phường Bạch Mai quản lý.'), {
            maVuViec: '', date: '07/10/2026', receivedAt: '08:40 07/10/2026', status: XD_ST.BI_TRA_LAI, routes: btpRoutes('07/10/2026'),
            vanBanCanCu: [{ name: 'Quyết định hủy Quyết định thu hồi giấy phép xây dựng số 215/QĐ-UBND ngày 02/09/2026', file: 'QD_huy_thu_hoi_GPXD_215.pdf' }],
            procDocs: [{ name: 'Báo cáo xác minh cơ quan quản lý người thi hành công vụ', file: 'Bao_cao_xac_minh_XD-2026-185.pdf' }],
            approval: Object.assign(appr(XD_KIND.KQ, BTP, 1, [pd('PLN-02', 'tpbt', '10:30 16/10/2026'), { unitId: 'CĐK-01', userId: 'cuctruong', action: 'Từ chối phê duyệt', note: 'Đề nghị bổ sung căn cứ pháp lý về thẩm quyền quản lý người thi hành công vụ (Điều 33 Luật TNBTCNN) trước khi ký ban hành.', at: '15:30 16/10/2026' }], ['tpbt', 'cuctruong'], '08:30 16/10/2026', online('Ket_qua_xac_dinh_CQGQBT_XD-2026-185.pdf')), { pending: null }),
            returned: { reason: 'Đề nghị bổ sung căn cứ pháp lý về thẩm quyền quản lý người thi hành công vụ (Điều 33 Luật TNBTCNN) trước khi ký ban hành.', by: 'cuctruong', unitId: 'CĐK-01', at: '15:30 16/10/2026', kind: XD_KIND.KQ, prevStatus: XD_ST.XAC_MINH },
            history: [
                h('Tiếp nhận hồ sơ', 'canbonv', '09:10 07/10/2026', 'Cán bộ xử lý tiếp nhận, nhập liệu. Hồ sơ chuyển [Xác minh CQGQBT].'),
                h('Tham mưu kết quả xác định CQGQBT', 'canbonv', '08:20 16/10/2026', 'Cơ quan giải quyết bồi thường: Ủy ban nhân dân phường Bạch Mai.'),
                h('Trình ký đến ' + BTNN_WF.userName('tpbt'), 'canbonv', '08:30 16/10/2026', 'Kết quả xác định CQGQBT. Văn bản trình ký: Ket_qua_xac_dinh_CQGQBT_XD-2026-185.pdf. Trình Trần Văn Bồi Thường - Phòng Quản lý nghiệp vụ về bồi thường nhà nước.', XD_KIND.KQ),
                h('Ký duyệt', 'tpbt', '10:30 16/10/2026', 'Kết quả xác định CQGQBT: ký duyệt cấp Phòng Quản lý nghiệp vụ về bồi thường nhà nước; chuyển Nguyễn Văn Cục Trưởng - Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.', XD_KIND.KQ),
                h('Từ chối phê duyệt', 'cuctruong', '15:30 16/10/2026', 'Trả lại cán bộ chủ trì. Lý do: Đề nghị bổ sung căn cứ pháp lý về thẩm quyền quản lý người thi hành công vụ (Điều 33 Luật TNBTCNN) trước khi ký ban hành.', XD_KIND.KQ)
            ]
        })),
        // Bị trả lại - Loại trình Yêu cầu bổ sung (Sở Tư pháp Thành phố Hà Nội; Lãnh đạo Phòng trả lại ở cấp 1)
        base('XD-2026-186', false, Object.assign(p('Lò Thị Hằng', '18/10/1989', '001189008686', '0936151186', 'Số 4 Hàng Cót', 'Tạm giữ phương tiện vi phạm quá thời hạn của Đội Cảnh sát giao thông Công an phường Ba Đình.'), {
            maVuViec: '', nycGender: 'Nữ', date: '09/10/2026', receivedAt: '09:20 09/10/2026', status: XD_ST.BI_TRA_LAI, routes: stpRoutes('09/10/2026'),
            approval: Object.assign(appr(XD_KIND.YCBS, STP, 0, [{ unitId: 'STP-HN-HCTP', userId: 'tp_hctp_hn', action: 'Từ chối phê duyệt', note: 'Nội dung yêu cầu bổ sung chưa nêu rõ thời hạn và hình thức nộp tài liệu bổ sung; đề nghị cập nhật lại dự thảo thông báo.', at: '16:30 15/10/2026' }], ['tp_hctp_hn'], '09:30 15/10/2026', online('Thong_bao_YCBS_XD-2026-186.pdf'), 'Đề nghị bổ sung quyết định tạm giữ phương tiện và biên bản trả lại phương tiện của Đội Cảnh sát giao thông Công an phường Ba Đình.'), { pending: null }),
            returned: { reason: 'Nội dung yêu cầu bổ sung chưa nêu rõ thời hạn và hình thức nộp tài liệu bổ sung; đề nghị cập nhật lại dự thảo thông báo.', by: 'tp_hctp_hn', unitId: 'STP-HN-HCTP', at: '16:30 15/10/2026', kind: XD_KIND.YCBS, prevStatus: XD_ST.XAC_MINH },
            history: [
                h('Tiếp nhận hồ sơ', 'cv_hn1', '10:00 09/10/2026', 'Cán bộ xử lý tiếp nhận, nhập liệu. Hồ sơ chuyển [Xác minh CQGQBT].'),
                h('Trình ký đến ' + BTNN_WF.userName('tp_hctp_hn'), 'cv_hn1', '09:30 15/10/2026', 'Loại trình: Yêu cầu bổ sung hồ sơ. Văn bản trình ký: Thong_bao_YCBS_XD-2026-186.pdf. Người nhận: Lãnh đạo Phòng Hành chính tư pháp.', XD_KIND.YCBS),
                h('Từ chối phê duyệt', 'tp_hctp_hn', '16:30 15/10/2026', 'Trả lại cán bộ chủ trì. Lý do: Nội dung yêu cầu bổ sung chưa nêu rõ thời hạn và hình thức nộp tài liệu bổ sung; đề nghị cập nhật lại dự thảo thông báo.', XD_KIND.YCBS)
            ]
        }))
    ];
}
// Hồ sơ mẫu Bị trả lại bổ sung cho đủ các Loại trình tại mỗi đơn vị (Bộ Tư pháp: Kết quả xác định CQGQBT; Sở Tư pháp: Yêu cầu bổ sung).
// Nạp một lần theo cờ riêng, chỉ thêm khi chưa có hồ sơ cùng mã (không ghi đè hồ sơ đã có / hồ sơ người dùng tạo).
const RETURN_SEED_FLAG = 'btnn_xd_return_seed_v1';
const RETURN_SEED_CODES = ['XD-2026-185', 'XD-2026-186'];
function migrateReturnSeed() {
    let done = null;
    try { done = localStorage.getItem(RETURN_SEED_FLAG); } catch (e) { done = null; }
    if (done) return;
    const records = BTNN_WF.loadRecords();
    let added = false;
    buildFlowSeed().filter(rec => RETURN_SEED_CODES.includes(rec.code)).forEach(rec => {
        if (records.some(r => r.code === rec.code)) return;
        records.push(rec);
        added = true;
    });
    if (added) BTNN_WF.saveRecords(records);
    try { localStorage.setItem(RETURN_SEED_FLAG, '1'); } catch (e) { /* bỏ qua */ }
}
// Hồ sơ mẫu Chờ duyệt tại cấp ký duyệt cuối theo luồng trình ký đủ cấp (chốt 2026-10-28): XD-2026-143 chờ Lãnh đạo Bộ Tư pháp (oanhdh),
// XD-2026-152 chờ Lãnh đạo UBND cấp tỉnh (ct_ubndhn). Chạy một lần theo cờ riêng; chỉ cập nhật phiếu trình, lịch sử của hồ sơ còn Chờ duyệt.
const FINAL_LEVEL_SEED_FLAG = 'btnn_xd_final_level_seed_v1';
const FINAL_LEVEL_SEED_CODES = ['XD-2026-143', 'XD-2026-152'];
function migrateFinalLevelSeed() {
    let done = null;
    try { done = localStorage.getItem(FINAL_LEVEL_SEED_FLAG); } catch (e) { done = null; }
    if (done) return;
    const records = BTNN_WF.loadRecords();
    let changed = false;
    buildFlowSeed().filter(rec => FINAL_LEVEL_SEED_CODES.includes(rec.code)).forEach(rec => {
        const cur = records.find(r => r.code === rec.code);
        if (!cur || cur.status !== XD_ST.CHO_DUYET) return;
        cur.approval = rec.approval;
        cur.history = rec.history;
        changed = true;
    });
    if (changed) BTNN_WF.saveRecords(records);
    try { localStorage.setItem(FINAL_LEVEL_SEED_FLAG, '1'); } catch (e) { /* bỏ qua */ }
}
function migrateFlowSeed() {
    let done = null;
    try { done = localStorage.getItem(FLOW_SEED_FLAG); } catch (e) { done = null; }
    if (done) return;
    const records = BTNN_WF.loadRecords();
    const seeds = buildFlowSeed();
    seeds.forEach(rec => {
        const idx = records.findIndex(r => r.code === rec.code);
        if (idx >= 0) {
            records[idx] = Object.assign({}, records[idx], rec);
        } else {
            records.push(rec);
        }
    });
    BTNN_WF.saveRecords(records);
    try { localStorage.setItem(FLOW_SEED_FLAG, '1'); } catch (e) { /* bỏ qua */ }
}

// ===== Người yêu cầu bồi thường: Tư cách (DM_26) và Loại người yêu cầu (Cá nhân / Tổ chức) =====
const NYC_ROLE = {
    NBTH: 'Người bị thiệt hại',
    THUA_KE: 'Người thừa kế của người bị thiệt hại',
    DD_THUA_KE: 'Người đại diện cho những người thừa kế của người bị thiệt hại',
    TC_KE_THUA: 'Tổ chức kế thừa quyền, nghĩa vụ của tổ chức bị thiệt hại đã chấm dứt tồn tại',
    DD_PL: 'Người đại diện theo pháp luật của người bị thiệt hại',
    UY_QUYEN: 'Cá nhân, pháp nhân được ủy quyền hợp pháp'
};
const NYC_ROLE_CODES = { TCNYC_01: NYC_ROLE.NBTH, TCNYC_02: NYC_ROLE.THUA_KE, TCNYC_06: NYC_ROLE.DD_THUA_KE, TCNYC_03: NYC_ROLE.TC_KE_THUA, TCNYC_04: NYC_ROLE.DD_PL, TCNYC_05: NYC_ROLE.UY_QUYEN };
const NYC_TYPE = { CA_NHAN: 'Cá nhân', TO_CHUC: 'Tổ chức' };

// Loại người yêu cầu bắt buộc theo Tư cách: '' = cho phép chọn
function nycTypeConstraint(role) {
    if (window.BTNN_WF && typeof BTNN_WF.nycTypeConstraint === 'function') {
        try {
            const v = BTNN_WF.nycTypeConstraint(role);
            if (v === NYC_TYPE.CA_NHAN || v === NYC_TYPE.TO_CHUC || v === '' || v == null) return v || '';
        } catch (e) { /* dùng quy tắc cục bộ */ }
    }
    const r = NYC_ROLE_CODES[role] || role;
    if (r === NYC_ROLE.TC_KE_THUA) return NYC_TYPE.TO_CHUC;
    if ([NYC_ROLE.THUA_KE, NYC_ROLE.DD_THUA_KE, NYC_ROLE.DD_PL].includes(r)) return NYC_TYPE.CA_NHAN;
    return '';
}

// Loại người yêu cầu của hồ sơ: suy ra theo Tư cách (TCNYC_03 → Tổ chức; TCNYC_02/06/04 → Cá nhân); khác theo nycType, không có coi là Cá nhân
function nycTypeOf(item) {
    if (!item) return NYC_TYPE.CA_NHAN;
    return nycTypeConstraint(item.nycRole) || (item.nycType === NYC_TYPE.TO_CHUC ? NYC_TYPE.TO_CHUC : NYC_TYPE.CA_NHAN);
}

// Địa chỉ 01 dòng: [Địa chỉ chi tiết], [Phường/Xã], [Tỉnh/Thành phố] (bỏ phần trống)
function joinAddress(detail, ward, province) {
    // Dùng hàm dùng chung khi có (chữ ký 03 tham số: chi tiết, phường/xã, tỉnh/thành phố)
    if (window.BTNN_WF && typeof BTNN_WF.joinAddress === 'function' && BTNN_WF.joinAddress.length >= 3) {
        try {
            const v = BTNN_WF.joinAddress(detail, ward, province);
            if (typeof v === 'string') return v;
        } catch (e) { /* dùng quy tắc cục bộ */ }
    }
    return [detail, stripAdministrativeCode(ward), stripAdministrativeCode(province)].map(s => String(s || '').trim()).filter(Boolean).join(', ');
}

// Cột "Tên cá nhân/Tổ chức bị thiệt hại" trên lưới và bộ lọc cùng tên
function victimNameOf(item) {
    if (!item) return '-';
    if ((item.nycRole || NYC_ROLE.NBTH) === NYC_ROLE.NBTH) return item.nycName || '-';
    if (item.nycRole === NYC_ROLE.TC_KE_THUA) return item.nbthOrgName || '-';
    return (item.nbth && item.nbth.name) || '-';
}

let requestList = [];

// Active State
let currentPage = 1;
let pageSize = 20;
let filteredList = [];
let formMode = 'accept';
let formDocRows = [];
// MH03: Tài liệu đính kèm kết quả xác định (nhiều dòng)
let procDocRows = [];

const REQUEST_TYPE_XDCQ = "Xác định cơ quan giải quyết bồi thường";
const wardCatalog = {
    "Thành phố Hà Nội": ["00001 - Phường Ba Đình", "00004 - Phường Hoàn Kiếm", "00007 - Phường Cầu Giấy", "00010 - Phường Thanh Xuân"],
    "Thành phố Hồ Chí Minh": ["26734 - Phường Bến Thành", "26737 - Phường Sài Gòn", "26740 - Phường Tân Định", "26743 - Phường Chợ Lớn"],
    "Thành phố Đà Nẵng": ["20194 - Phường Hải Châu", "20197 - Phường Thanh Khê", "20200 - Phường Sơn Trà", "20203 - Phường Ngũ Hành Sơn"],
    "Tỉnh Lâm Đồng": ["24778 - Phường Xuân Hương - Đà Lạt", "24781 - Phường Lâm Viên - Đà Lạt", "24784 - Xã Đức Trọng", "24787 - Xã Di Linh"],
    "Thành phố Hải Phòng": ["11359 - Phường Hồng Bàng", "11362 - Phường Ngô Quyền", "11365 - Phường Lê Chân", "11368 - Phường Hải An"]
};

// Nhãn nhận diện hồ sơ: Mã hồ sơ - Họ và tên người yêu cầu
function getCaseName(item) {
    return item ? `${item.code || ''} - ${item.nycName || 'Người yêu cầu'}` : '';
}

// Temporary file upload cache
let fileCache = {
    procDecisionFile: null,
    claimFile: null
};

// Khởi tạo màn hình
document.addEventListener('DOMContentLoaded', () => {
    // [tn1] Từ ngày / Đến ngày mặc định (xdApplyTabDates): Từ ngày trống, Đến ngày là ngày hiện tại
    xdApplyTabDates();
    const pageSizeSelect = document.getElementById('pageSizeSelect');
    if (pageSizeSelect) pageSizeSelect.value = String(pageSize);

    // Initialize flatpickr for dates
    ["#filterFromDate", "#filterToDate", "#formNYCDob", "#formNYCDocDate", "#formNYCOrgDocDate", "#nbthDob", "#nbthDocDate"].forEach(sel => {
        if (document.querySelector(sel)) flatpickr(sel, { dateFormat: "d/m/Y", allowInput: true });
    });
    // Loại giấy tờ thân nhân: danh mục DM_10 trừ Mã số thuế
    BTNN_WF.fillPersonalDocTypeSelect('formNYCDocType', '-- Chọn loại giấy tờ --');
    BTNN_WF.fillPersonalDocTypeSelect('nbthDocType', '-- Chọn loại giấy tờ --');

    const params = new URLSearchParams(window.location.search);
    readOnlyView = params.get('readonly') === '1';
    if (!readOnlyView) BTNN_WF.mountUserSwitcher();

    initWorkflowData();
    renderUnitFilterOptions();
    renderApprovalKindOptions();
    applyScopeNotice();
    // Mở tab theo tham số (Trang chủ gửi ?tab=pending): ?tab=pending|done
    switchXdTab((window.BTNN_LD && BTNN_LD.tabParam()) || 'pending');

    const detailCode = params.get('detail');
    if (detailCode) {
        const matched = findRecordByCode(detailCode);
        if (matched) showDetailScreen(matched.id);
    }
});

// Phạm vi xem: cán bộ chủ trì, người tạo, lãnh đạo các đơn vị trên luồng phân công/phê duyệt.
// Hồ sơ Chờ phân công/Đang phân công nằm tại Tiếp nhận hồ sơ (Lãnh đạo Phân công tại tab Chờ xử lý).
// UBND cấp tỉnh: chỉ xem (chỉ đọc) hồ sơ của các Sở Tư pháp trực thuộc.
let readOnlyView = false;
const LEGACY_FLAG = 'btnn_xd_legacy_seed_v2';

function initWorkflowData() {
    migrateLegacySeed();
    migrateXdSeedPatch();
    migrateStpSeed();
    migrateOrgSeed();
    migrateFlowSeed();
    migrateReturnSeed();
    migrateFinalLevelSeed();
    migrateVvClash();
    migrateXdTlktPatch(); // sau khi nạp đủ hồ sơ mẫu
    migrateXdPendingDates();
    reloadRequestList();
}

// [vt1] Hồ sơ mẫu cũ (LEGACY_SEED) còn bước xử lý nhưng Ngày tiếp nhận trước mốc lọc mặc định "Ngày hiện tại trừ 03 tháng":
// dời Ngày tiếp nhận vào khoảng lọc mặc định để số dòng tab Chờ xử lý khớp badge số lượng (dữ liệu mẫu; chạy mỗi lần nạp, chỉ sửa hồ sơ ngoài khoảng)
function migrateXdPendingDates() {
    const codes = LEGACY_SEED.map(s => s.code);
    const from = new Date(); from.setMonth(from.getMonth() - 3); from.setHours(0, 0, 0, 0);
    const p2 = n => String(n).padStart(2, '0');
    const parse = s => { const p = String(s || '').trim().split(' ').pop().split('/'); return p.length === 3 ? new Date(+p[2], p[1] - 1, +p[0]) : null; };
    const records = BTNN_WF.loadRecords();
    let changed = false;
    records.forEach(r => {
        if (!r || r.module !== 'XD' || !codes.includes(r.code) || !XD_PENDING_STATES.includes(r.status)) return;
        const d = parse(r.receivedAt || r.date);
        if (!d || d >= from) return;
        const t = new Date(from); t.setDate(t.getDate() + 7 + codes.indexOf(r.code));
        const txt = `${p2(t.getDate())}/${p2(t.getMonth() + 1)}/${t.getFullYear()}`;
        r.date = txt;
        if (r.receivedAt) r.receivedAt = /\d{1,2}\/\d{1,2}\/\d{4}/.test(r.receivedAt) ? String(r.receivedAt).replace(/\d{1,2}\/\d{1,2}\/\d{4}/, txt) : txt;
        changed = true;
    });
    if (changed) BTNN_WF.saveRecords(records);
}

// Bổ sung một lần hồ sơ mẫu của Sở Tư pháp vào kho dùng chung; gỡ hồ sơ mẫu cũ do UBND cấp tỉnh xử lý
function migrateStpSeed() {
    let done = null;
    try { done = localStorage.getItem(STP_SEED_FLAG); } catch (e) { done = null; }
    if (done) return;
    const records = BTNN_WF.loadRecords().filter(r => !(r.module === 'XD' && OLD_UBND_SEED_CODES.includes(r.code) && /^UBND/.test(r.rootUnitId || '')));
    buildStpSeed().forEach(rec => { if (!records.some(r => r.code === rec.code)) records.push(rec); });
    BTNN_WF.saveRecords(records);
    try { localStorage.setItem(STP_SEED_FLAG, '1'); } catch (e) { /* bỏ qua */ }
}

// Bản vá dữ liệu mẫu 30/10: hồ sơ Giải quyết YCBT được tạo khi chuyển CQGQBT (XD-2026-004 -> BT-2026-081 tại UBND phường Cầu Giấy,
// XD-2026-008 -> BT-2026-082, XD-2026-018 -> BT-2026-085 tại Sở Tư pháp Thành phố Hà Nội) - khớp hồ sơ trên Giải quyết YCBT
const XD_SEED_PATCH_KEY = 'btnn_xd_seed_patch';
// Bản vá 04/11: không có hồ sơ tạo trực tiếp tại phân hệ - hồ sơ mẫu đã lưu có Nguồn "Tạo trực tiếp" chuyển "Tiếp nhận"
const XD_SEED_PATCH = '20261104tn1';
function migrateXdSeedPatch() {
    try { if (localStorage.getItem(XD_SEED_PATCH_KEY) === XD_SEED_PATCH) return; } catch (e) { return; }
    const records = BTNN_WF.loadRecords();
    let changed = false;
    records.forEach(r => {
        if (!r || r.module !== 'XD' || r.source !== 'Tạo trực tiếp') return;
        r.source = 'Tiếp nhận';
        (r.history || []).forEach(x => {
            if (x && x.action === 'Tạo yêu cầu') {
                x.action = 'Tiếp nhận hồ sơ';
                if (/^Cán bộ tạo trực tiếp/.test(x.note || '')) x.note = 'Tiếp nhận trực tiếp; cán bộ chủ trì: ' + (x.userName || '') + '.';
            }
        });
        changed = true;
    });
    LEGACY_SEED.filter(s => ['XD-2026-004', 'XD-2026-008', 'XD-2026-018'].includes(s.code)).forEach(s => {
        const r = records.find(x => x && x.code === s.code);
        if (!r) return;
        r.claimCode = s.claimCode;
        r.transfer = Object.assign({}, r.transfer || {}, JSON.parse(JSON.stringify(s.transfer)));
        changed = true;
    });
    if (changed) BTNN_WF.saveRecords(records);
    try { localStorage.setItem(XD_SEED_PATCH_KEY, XD_SEED_PATCH); } catch (e) { /* bỏ qua */ }
}

function migrateLegacySeed() {
    let done = null;
    try { done = localStorage.getItem(LEGACY_FLAG); } catch (e) { done = null; }
    const records = BTNN_WF.loadRecords();
    if (done && records.some(r => r.code === LEGACY_SEED[0].code)) return;
    LEGACY_SEED.forEach(item => {
        if (records.some(r => r.code === item.code)) return;
        const rec = JSON.parse(JSON.stringify(item));
        delete rec.caseName;
        if (rec.status === 'Hoàn thành' && (!rec.claimCode || rec.claimCode === '-')) rec.status = BTNN_WF.STATUS.CHO_CHUYEN;
        Object.assign(rec, {
            id: 'WF-' + rec.code, module: 'XD', loaiYeuCau: BTNN_WF.REQUEST_TYPE_XD, source: 'Tiếp nhận',
            rootUnitId: 'BTP-01', currentUnitId: 'PLN-02', createdBy: 'canbonv', chuTri: 'canbonv',
            routes: [], approval: null, receivedAt: rec.receivedAt || rec.date,
            history: [{ at: (rec.date || '') , userId: 'canbonv', userName: 'Nguyễn Văn Cán Bộ', action: 'Tiếp nhận hồ sơ', note: `Trạng thái: ${rec.status}.` }]
        });
        // Dữ liệu mẫu cũ Không thụ lý: lý do không thụ lý lấy theo Lý do xử lý
        if (rec.status === XD_ST.KTL && !rec.returned) rec.rejectionReason = rec.rejectionReason || rec.procReason;
        records.push(rec);
    });
    BTNN_WF.saveRecords(records);
    try { localStorage.setItem(LEGACY_FLAG, '1'); } catch (e) { /* bỏ qua */ }
}

function getMe() { return BTNN_WF.getCurrentUserId(); }

// ===== 02 tab Chờ xử lý / Đã xử lý =====
// - Cán bộ xử lý: Chờ xử lý = hồ sơ còn bước xử lý; Đã xử lý = Không thụ lý, Đã chuyển CQGQBT.
// - Lãnh đạo: Chờ xử lý = hồ sơ Chờ duyệt Lãnh đạo được giao ở cấp phê duyệt hiện hành; Đã xử lý = hồ sơ Lãnh đạo đã Phê duyệt / Ký duyệt / Từ chối phê duyệt.
const XD_ST = { CHO_TIEP_NHAN: 'Chờ tiếp nhận', XAC_MINH: 'Xác minh CQGQBT', CHO_DUYET: 'Chờ duyệt', BI_TRA_LAI: 'Bị trả lại', YCBS: 'Yêu cầu bổ sung', KTL: 'Không thụ lý', DA_CHUYEN: 'Đã chuyển CQGQBT' };
const XD_PENDING_STATES = [XD_ST.CHO_TIEP_NHAN, XD_ST.XAC_MINH, XD_ST.CHO_DUYET, XD_ST.BI_TRA_LAI, XD_ST.YCBS];
const XD_DONE_STATES = [XD_ST.KTL, XD_ST.DA_CHUYEN];
// Nội dung trình của hồ sơ Xác định CQGQBT (dòng phụ dưới trạng thái Chờ duyệt / Bị trả lại)
const XD_KIND = { KQ: 'Kết quả xác định CQGQBT', YCBS: 'Yêu cầu bổ sung', KTL: 'Không thụ lý' };
let xdTab = 'pending';
// UBND cấp tỉnh: chỉ xem (chỉ đọc) hồ sơ của các Sở Tư pháp trực thuộc
function isXdViewOnly() { return BTNN_WF.isXdViewOnlyUser(getMe()) && !canCreateXd(); }
// Lãnh đạo: thuộc Nhóm lãnh đạo của ít nhất 01 đơn vị tại luồng Xác định CQGQBT - Bộ Tư pháp / Sở Tư pháp
function isLeaderMe() {
    // UBND cấp tỉnh: là Lãnh đạo khi thuộc Nhóm lãnh đạo cấp ký duyệt cuối của luồng Xác định CQGQBT - Sở Tư pháp
    const me = getMe();
    const FT = BTNN_WF.FLOW_TYPES;
    return [FT.XD_BTP, FT.XD_STP].some(ft => {
        const cfg = BTNN_WF.getFlowConfig(ft) || {};
        return Object.keys(cfg).some(root => Object.values(cfg[root] || {}).some(n => (n.leaders || []).includes(me)));
    });
}
function xdInTab(tab, item) {
    const me = getMe();
    if (isLeaderMe()) {
        if (tab === 'pending') return BTNN_WF.canApprove(item, me);
        // UBND cấp tỉnh: ngoài hồ sơ được giao ký duyệt, các hồ sơ khác của Sở Tư pháp trực thuộc chỉ xem tại tab Đã xử lý
        if (isXdViewOnly()) return !BTNN_WF.canApprove(item, me);
        return !BTNN_WF.canApprove(item, me) && BTNN_LD.leaderActedOn(item, me, /Phê duyệt|Ký duyệt|Từ chối phê duyệt/);
    }
    // [vt1] Người dùng UBND cấp tỉnh không thuộc Nhóm lãnh đạo cấp ký duyệt cuối: chỉ xem, không có việc chờ xử lý; toàn bộ hồ sơ của Sở Tư pháp thuộc tỉnh ở tab Đã xử lý
    if (isXdViewOnly()) return tab === 'done';
    return tab === 'pending' ? XD_PENDING_STATES.includes(item.status) : XD_DONE_STATES.includes(item.status);
}
function switchXdTab(tab) {
    const prevTab = xdTab;
    xdTab = tab === 'done' ? 'done' : 'pending';
    if (prevTab !== xdTab) xdApplyTabDates(); // [tn1] Đổi tab: Từ ngày về Trống (chỉ khi đổi tab)
    document.querySelectorAll('.xd-tabs .xd-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === xdTab));
    const sel = document.getElementById('filterStatus');
    if (sel) {
        const states = (isLeaderMe() || isXdViewOnly())
            ? Array.from(new Set(requestList.filter(r => xdInTab(xdTab, r)).map(r => r.status)))
            : (xdTab === 'pending' ? XD_PENDING_STATES : XD_DONE_STATES);
        sel.innerHTML = '<option value="">Tất cả</option>' + states.map(s => `<option value="${escapeAttr(s)}">${escapeHtml(s)}</option>`).join('');
    }
    applyFilters();
}
function updateXdTabCounts() {
    const p = document.getElementById('xdCntPending');
    const n = requestList.filter(r => xdInTab('pending', r)).length;
    // Badge tab (ẩn khi bằng 0) + đồng bộ badge menu trái (tiện ích dùng chung BDG)
    if (window.BDG) BDG.report('xdcq', n, p);
    else if (p) p.textContent = n;
}
function afterXdLeaderAction() { reloadRequestList(); switchXdTab(xdTab); }

function isVisibleToMe(rec) {
    const me = getMe();
    if (rec.module !== 'XD') return false;
    if ([BTNN_WF.STATUS.CHO_PHAN_CONG, BTNN_WF.STATUS.DANG_PHAN_CONG].includes(rec.status)) return false;
    // UBND cấp tỉnh: chỉ hồ sơ của các Sở Tư pháp trực thuộc
    if (isXdViewOnly()) return BTNN_WF.xdViewOnlyStpRoots(me).includes(rec.rootUnitId);
    if (rec.chuTri === me || rec.createdBy === me) return true;
    // [ro1] Cán bộ phối hợp: chỉ xem (thao tác chỉ dành cho cán bộ chủ trì - isChuTri)
    if (BTNN_WF.isPhoiHop && BTNN_WF.isPhoiHop(rec, me)) return true;
    const units = (rec.routes || []).map(r => r.fromUnitId).concat(rec.approval ? rec.approval.path : []);
    const ft = BTNN_WF.flowTypeOf(rec);
    return units.some(u => BTNN_WF.isLeaderOf(me, u, ft));
}

function reloadRequestList() {
    requestList = BTNN_WF.loadRecords().filter(isVisibleToMe);
    normalizeRequestData();
}

function findRecordByCode(code) {
    let rec = requestList.find(r => r.code === code);
    if (!rec) {
        rec = BTNN_WF.getRecord(code);
        if (rec) { requestList.push(rec); normalizeRequestData(); }
    }
    return rec;
}

// Ghi một hồ sơ về kho dùng chung
function saveItem(item) {
    if (item) BTNN_WF.upsertRecord(item);
}

function saveRequestList() {
    requestList.forEach(saveItem);
}

// Đơn vị được áp dụng Loại hồ sơ Xác định CQGQBT (Bộ Tư pháp / Sở Tư pháp).
// Hồ sơ chỉ đến từ Tiếp nhận hồ sơ (Lãnh đạo phân công cán bộ -> Chờ tiếp nhận); không tạo hồ sơ trực tiếp tại phân hệ này.
function canCreateXd() {
    return BTNN_WF.getRequestTypesForUser().includes(REQUEST_TYPE_XDCQ);
}

function applyScopeNotice() {
    const notice = document.getElementById('xdScopeNotice');
    const allowed = canCreateXd();
    // UBND cấp tỉnh (chỉ xem): không hiển thị thông báo không áp dụng
    const viewOnly = isXdViewOnly();
    if (notice) {
        notice.style.display = allowed || viewOnly ? 'none' : 'block';
        notice.innerHTML = `<i class="fa-solid fa-circle-info"></i> Loại hồ sơ "Xác định cơ quan giải quyết bồi thường" không áp dụng cho đơn vị ${escapeHtml(BTNN_WF.unitName(BTNN_WF.getCurrentUser().unitId))} (Danh mục Loại hồ sơ - Đơn vị áp dụng). Chỉ Bộ Tư pháp và Sở Tư pháp được xử lý loại hồ sơ này.`;
    }
}

// Cơ quan xử lý hồ sơ (đơn vị gốc) và loại cơ quan có thẩm quyền: Bộ Tư pháp | Sở Tư pháp
function authorityTypeOf(item) {
    return item && item.rootUnitId ? BTNN_WF.xdAuthorityType(item.rootUnitId) : '';
}

function authorityTagHtml(type) {
    if (!type) return '';
    const cls = type === 'Sở Tư pháp' ? 'stp' : 'btp';
    return `<span class="authority-tag ${cls}">${escapeHtml(type)}</span>`;
}

// Tên cơ quan + nhãn loại cơ quan (bỏ nhãn khi trùng tên cơ quan, VD Bộ Tư pháp)
function unitWithTypeHtml(rootId, block) {
    if (!rootId) return '--';
    const name = BTNN_WF.unitName(rootId);
    const type = BTNN_WF.xdAuthorityType(rootId);
    const tag = type && type !== name ? authorityTagHtml(type) : '';
    return escapeHtml(name) + (tag ? (block ? `<div>${tag}</div>` : tag) : '');
}

// Bộ lọc Cơ quan xử lý: nhóm theo loại cơ quan có thẩm quyền Xác định CQGQBT (Bộ Tư pháp, Sở Tư pháp)
// Người dùng UBND cấp tỉnh: chỉ có các Sở Tư pháp trực thuộc
function renderUnitFilterOptions() {
    const sel = document.getElementById('filterUnit');
    if (!sel) return;
    const groups = {};
    const units = isXdViewOnly() ? BTNN_WF.xdViewOnlyStpRoots(getMe()) : BTNN_WF.XD_AUTHORITY_UNITS;
    units.forEach(u => {
        const type = BTNN_WF.xdAuthorityType(u);
        if (!type) return;
        (groups[type] = groups[type] || []).push(u);
    });
    sel.innerHTML = '<option value="">Tất cả</option>' + ['Bộ Tư pháp', 'Sở Tư pháp'].filter(t => groups[t]).map(t =>
        `<optgroup label="${escapeAttr(t)}">${groups[t].length > 1 ? `<option value="type:${escapeAttr(t)}">Tất cả ${escapeHtml(t)}</option>` : ''}${groups[t].map(u => `<option value="${escapeAttr(u)}">${escapeHtml(BTNN_WF.unitName(u))}</option>`).join('')}</optgroup>`
    ).join('');
}

// Bộ lọc Nội dung trình (áp dụng cho hồ sơ Chờ duyệt / Bị trả lại)
function renderApprovalKindOptions() {
    const sel = document.getElementById('filterApprovalKind');
    if (!sel) return;
    sel.innerHTML = '<option value="">Tất cả</option>' + (BTNN_WF.APPROVAL_KINDS.XD || []).map(k => `<option value="${escapeAttr(k)}">${escapeHtml(k)}</option>`).join('');
}

// Lịch sử xử lý: mỗi dòng kèm cơ quan và loại cơ quan của người thực hiện (thể hiện vai trò Bộ Tư pháp / Sở Tư pháp)
function renderXdHistoryHtml(rec) {
    const list = (rec.history || []).slice().reverse();
    if (!list.length) return '<div style="color:var(--text-muted); font-style:italic;">Chưa có lịch sử xử lý.</div>';
    return `<div style="display:flex; flex-direction:column; gap:10px;">${list.map(x => {
        const user = BTNN_WF.getUser(x.userId);
        const root = user ? BTNN_WF.getRootId(user.unitId) : '';
        const isReject = /Từ chối|Trả lại/.test(x.action);
        const isSign = /Ký duyệt|Ban hành|Hoàn thành/.test(x.action);
        const borderColor = isReject ? '#dc2626' : (isSign ? '#16a34a' : '#2563eb');
        return `<div style="border:1px solid #e2e8f0; border-left:3.5px solid ${borderColor}; padding:8px 14px; background:#f8fafc; border-radius:0 6px 6px 0;">
            <div style="font-weight:600; color:#0f172a; font-size:13.5px;">${escapeHtml(x.action)} <span style="font-weight:400; color:#64748b; font-size:12.5px;">- ${escapeHtml(x.userName)}${root ? ' (' + unitWithTypeHtml(root) + ')' : ''} - ${escapeHtml(x.at)}</span></div>
            ${x.note ? `<div style="color:#334155; margin-top:3px; font-size:13px; line-height:1.5;">${escapeHtml(x.note)}</div>` : ''}
        </div>`;
    }).join('')}</div>`;
}

function isChuTri(item) { return item && item.chuTri === getMe(); }

function normalizeRequestData() {
    requestList.forEach(item => {
        if (item.status === "Chờ nhập liệu") item.status = XD_ST.CHO_TIEP_NHAN;
        if (item.status === "Đang xác minh") item.status = XD_ST.XAC_MINH;
        // Chờ duyệt / Bị trả lại luôn là Ký số (Ký ngoài không trình Lãnh đạo): dữ liệu cũ có phiếu trình Ký ngoài -> Ký số
        if ((item.status === XD_ST.CHO_DUYET || item.status === XD_ST.BI_TRA_LAI) && item.approval && item.approval.signDoc && item.approval.signDoc.method === 'Ký ngoài') {
            item.approval.signDoc = { method: 'Ký số', file: String(item.approval.signDoc.file || '').replace(/_da_ky(\.pdf)$/i, '$1'), sigBox: { x: 430, y: 820, w: 245, h: 110 } };
            saveItem(item);
        }
        // Hồ sơ Chờ duyệt / Bị trả lại thiếu Văn bản trình ký (dữ liệu giả lập cũ): bổ sung văn bản Ký số trên hệ thống theo Loại trình
        if ((item.status === XD_ST.CHO_DUYET || item.status === XD_ST.BI_TRA_LAI) && item.approval && !item.approval.signDoc) {
            const k = item.approval.kind || XD_KIND.KQ;
            const base = k === XD_KIND.YCBS ? 'Thong_bao_YCBS' : (k === XD_KIND.KTL ? 'Thong_bao_khong_thu_ly' : 'Ket_qua_xac_dinh_CQGQBT');
            item.approval.signDoc = { method: 'Ký số', file: `${base}_${item.code}.pdf` };
            saveItem(item);
        }
        if (!item.nycPhuongXa) item.nycPhuongXa = inferWard(item.nycTinhThanh);
        if (!item.attachedDocs) {
            item.attachedDocs = item.attachedFile ? [{ name: "Tài liệu đính kèm", file: item.attachedFile }] : [];
        }
        if (!item.hanhVi) item.hanhVi = '';
        if (!item.linhVuc) item.linhVuc = 'TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH';
        if (!item.date) item.date = (item.receivedAt || '').split(' ').pop() || formatDateValue(new Date());
        // Chuyển CQGQBT chỉ sinh 01 mã BT- cho cả 03 giá trị Loại yêu cầu giải quyết bồi thường: dữ liệu cũ có mã PHDD- chuyển về BT-
        if (item.phddCode) {
            const seed = LEGACY_SEED.find(s => s.code === item.code);
            const hasClaim = item.claimCode && item.claimCode !== '-' && item.claimCode !== '--';
            if (!hasClaim) item.claimCode = (seed && seed.claimCode) || String(item.phddCode).replace(/^PHDD-/, 'BT-');
            delete item.phddCode;
            saveItem(item);
        }
        if (!item.claimCode) item.claimCode = '-';
    });
}

// Toggle Country input for Form (Viet Nam -> dropdown, Other -> Text input)
function toggleCountrySelect(val) {
    const viDiv = document.getElementById('countryViSelection');
    const otherDiv = document.getElementById('countryOtherSelection');
    const wardViDiv = document.getElementById('wardViSelection');
    const wardOtherDiv = document.getElementById('wardOtherSelection');
    if (val === 'Việt Nam') {
        viDiv.style.display = 'block';
        otherDiv.style.display = 'none';
        if (wardViDiv) wardViDiv.style.display = 'block';
        if (wardOtherDiv) wardOtherDiv.style.display = 'none';
        updateWardOptions();
    } else {
        viDiv.style.display = 'none';
        otherDiv.style.display = 'block';
        if (wardViDiv) wardViDiv.style.display = 'none';
        if (wardOtherDiv) wardOtherDiv.style.display = 'block';
    }
}

// Số điện thoại bắt buộc; Email không bắt buộc
function toggleFormEmailRequired() {
    const label = document.querySelector("#formNYCEmail").previousElementSibling;
    label.innerHTML = 'Email';
}

// Mặc định Phương thức nhận thông báo: Qua Cổng Dịch vụ công quốc gia hoặc Ứng dụng định danh quốc gia (VNeID)
const NOTIFY_METHOD_DEFAULT = 'Qua Cổng Dịch vụ công quốc gia hoặc Ứng dụng định danh quốc gia (VNeID)';

function normalizeNotifyMethod(val) {
    if (!val || val === 'Phương thức điện tử' || val === 'Phương thức điện tử (Email, Zalo, SMS...)' || val === 'Qua Cổng Dịch vụ công quốc gia' || val.includes('Cổng Dịch vụ công quốc gia, ứng dụng') || val.includes('hoặc phương tiện điện tử khác')) {
        return NOTIFY_METHOD_DEFAULT;
    }
    if (val === 'Hồ sơ giấy') return 'Qua dịch vụ bưu chính';
    return val;
}

function handleNotifyMethodChange(method, scope = 'xd') {
    const labelEl = document.getElementById(scope === 'xd' ? 'formDiaChiNhanLabel' : 'claimNotifyAddressLabel');
    const inputEl = document.getElementById(scope === 'xd' ? 'formDiaChiNhan' : 'claimNotifyAddress');
    if (!labelEl || !inputEl) return;

    inputEl.classList.remove('is-invalid');
    const errEl = document.getElementById(scope === 'xd' ? 'errFormDiaChiNhan' : 'errClaimNotifyAddress');
    if (errEl) errEl.style.display = 'none';

    if (method === 'Trực tiếp') {
        labelEl.innerHTML = `Địa chỉ, đầu mối nhận thông báo (Trực tiếp tại trụ sở) <span class="required">*</span>`;
        inputEl.placeholder = `Nhận trực tiếp tại trụ sở cơ quan giải quyết (hoặc thông tin người nhận)...`;
        if (!inputEl.value.trim() || inputEl.dataset.autofilled === '1') {
            inputEl.value = 'Nhận trực tiếp tại trụ sở cơ quan giải quyết bồi thường';
            inputEl.dataset.autofilled = '1';
        }
    } else if (method === 'Qua dịch vụ bưu chính') {
        labelEl.innerHTML = `Địa chỉ nhận thông báo qua dịch vụ bưu chính <span class="required">*</span>`;
        inputEl.placeholder = `Nhập địa chỉ chi tiết nhận thông báo qua dịch vụ bưu chính...`;
        if (!inputEl.value.trim() || inputEl.dataset.autofilled === '1') {
            const addr = scope === 'xd'
                ? [document.getElementById('formNYCAddressDetail')?.value, document.getElementById('formNYCPhuongXa')?.value, document.getElementById('formNYCTinhThanh')?.value].filter(Boolean).join(', ')
                : [document.getElementById('claimNYCAddress')?.value, document.getElementById('claimNYCCity')?.value].filter(Boolean).join(', ');
            inputEl.value = addr || '';
            inputEl.dataset.autofilled = addr ? '1' : '0';
        }
    } else if (method === 'Qua thư điện tử') {
        labelEl.innerHTML = `Thư điện tử (Email) nhận thông báo <span class="required">*</span>`;
        inputEl.placeholder = `Nhập địa chỉ thư điện tử nhận thông báo...`;
        if (!inputEl.value.trim() || inputEl.dataset.autofilled === '1') {
            const email = scope === 'xd' ? document.getElementById('formNYCEmail')?.value : document.getElementById('claimNYCEmail')?.value;
            inputEl.value = email || '';
            inputEl.dataset.autofilled = email ? '1' : '0';
        }
    } else if (method.includes('Cổng Dịch vụ công') || method.includes('VNeID')) {
        labelEl.innerHTML = `Địa chỉ, đầu mối nhận thông báo (Tài khoản Cổng DVC / Số ĐDCN / VNeID) <span class="required">*</span>`;
        inputEl.placeholder = `Nhập số định danh cá nhân / tài khoản VNeID hoặc tài khoản Cổng DVC nhận thông báo...`;
        if (!inputEl.value.trim() || inputEl.dataset.autofilled === '1') {
            const docNo = scope === 'xd' ? document.getElementById('formNYCDocNo')?.value : document.getElementById('claimNYCCardNo')?.value;
            const phone = scope === 'xd' ? document.getElementById('formNYCPhone')?.value : document.getElementById('claimNYCPhone')?.value;
            const text = [docNo ? `CCCD/ĐDCN: ${docNo}` : '', phone ? `SĐT: ${phone}` : ''].filter(Boolean).join(' / ');
            inputEl.value = text || 'VNeID / Cổng Dịch vụ công quốc gia';
            inputEl.dataset.autofilled = '1';
        }
    } else if (method === 'Qua phương tiện điện tử khác') {
        labelEl.innerHTML = `Địa chỉ, đầu mối nhận thông báo qua phương tiện điện tử khác <span class="required">*</span>`;
        inputEl.placeholder = `Nhập thông tin phương tiện điện tử khác (số điện thoại, tài khoản số...)...`;
        if (!inputEl.value.trim() || inputEl.dataset.autofilled === '1') {
            const phone = scope === 'xd' ? document.getElementById('formNYCPhone')?.value : document.getElementById('claimNYCPhone')?.value;
            const email = scope === 'xd' ? document.getElementById('formNYCEmail')?.value : document.getElementById('claimNYCEmail')?.value;
            const text = [phone ? `SĐT: ${phone}` : '', email ? `Email: ${email}` : ''].filter(Boolean).join(' / ');
            inputEl.value = text || '';
            inputEl.dataset.autofilled = text ? '1' : '0';
        }
    } else {
        // Mặc định
        labelEl.innerHTML = `Địa chỉ, đầu mối nhận thông báo <span class="required">*</span>`;
        inputEl.placeholder = `Nhập địa chỉ, đầu mối nhận thông báo...`;
    }
}

// Hiển thị khối Người bị thiệt hại khi Tư cách khác "Người bị thiệt hại";
// Tư cách "Tổ chức kế thừa..." hiển thị khối Tổ chức bị thiệt hại đã chấm dứt tồn tại
function toggleNbthBlock() {
    const role = document.getElementById('formNYCRole').value;
    const isOrgVictim = role === NYC_ROLE.TC_KE_THUA;
    document.getElementById('nbthBlock').style.display = role && role !== NYC_ROLE.NBTH ? 'block' : 'none';
    document.getElementById('nbthOrgBlock').style.display = isOrgVictim ? 'grid' : 'none';
    document.getElementById('nbthPersonBlock').style.display = isOrgVictim ? 'none' : 'grid';
    document.getElementById('nbthBlockTitle').innerText = isOrgVictim ? 'THÔNG TIN TỔ CHỨC BỊ THIỆT HẠI ĐÃ CHẤM DỨT TỒN TẠI' : 'THÔNG TIN NGƯỜI BỊ THIỆT HẠI';
    placeXdVictimAlive();
}

// ===== Trạng thái người bị thiệt hại (như Tiếp nhận hồ sơ / Giải quyết YCBT): giá trị theo danh mục Trạng thái của công dân [DM_59]
// (localStorage masterCategories, giá trị đang hoạt động; chưa có thì dùng 02 giá trị TTCD_01 Còn sống, TTCD_02 Đã chết).
// Vị trí: Tư cách = Người bị thiệt hại -> khối người yêu cầu; Tư cách khác -> khối Người bị thiệt hại (sau Ngày sinh).
// Người bị thiệt hại là tổ chức (Loại người yêu cầu = Tổ chức với Tư cách Người bị thiệt hại; Tư cách TCNYC_03; người bị thiệt hại Loại Tổ chức kế thừa từ Tiếp nhận): ẩn, đặt lại Còn sống.
// Tư cách người thừa kế / đại diện những người thừa kế: tự chọn Đã chết, khóa.
// Hồ sơ luồng: victimAliveStatus = tên giá trị; victimAlive = 'no' khi Đã chết, còn lại 'yes'. Hồ sơ cũ chưa có: Còn sống.
const XD_ALIVE_SONG = 'Còn sống', XD_ALIVE_CHET = 'Đã chết';
let xdNbthIsOrg = false;
function xdAliveOptions() {
    let l = [];
    try {
        l = JSON.parse(localStorage.getItem('masterCategories') || '[]')
            .filter(c => c && c.typeCode === 'DM_59' && (!c.status || c.status === 'Hoạt động'))
            .map(c => c.name).filter(Boolean);
    } catch (e) { l = []; }
    if (!l.length) return [XD_ALIVE_SONG, XD_ALIVE_CHET];
    if (!l.includes(XD_ALIVE_SONG)) l = [XD_ALIVE_SONG].concat(l);
    if (!l.includes(XD_ALIVE_CHET)) l = l.concat([XD_ALIVE_CHET]);
    return l;
}
function xdNormAlive(v) { return v === 'Đã mất' || v === 'no' ? XD_ALIVE_CHET : (v === 'yes' ? XD_ALIVE_SONG : v); }
function xdAliveFlag(v) { return xdNormAlive(v) === XD_ALIVE_CHET ? 'no' : 'yes'; }
function xdAliveOf(item) { const c = item || {}; return xdNormAlive(c.victimAliveStatus) || (c.victimAlive === 'no' ? XD_ALIVE_CHET : XD_ALIVE_SONG); }
function xdAliveRadios() { return Array.from(document.getElementsByName('xdVictimAlive')); }
function xdGetAlive() { const r = document.querySelector('input[name="xdVictimAlive"]:checked'); return r ? r.value : XD_ALIVE_SONG; }
function xdSetAlive(v) {
    const want = xdNormAlive(v) || XD_ALIVE_SONG;
    let hit = false;
    xdAliveRadios().forEach(r => { r.checked = r.value === want; if (r.checked) hit = true; });
    if (!hit) xdAliveRadios().forEach(r => { r.checked = r.value === (xdAliveFlag(want) === 'no' ? XD_ALIVE_CHET : XD_ALIVE_SONG); });
}
function renderXdVictimAlive() {
    const box = document.getElementById('xdVictimAliveOptions');
    if (!box) return;
    const cur = xdGetAlive();
    const opts = xdAliveOptions();
    box.innerHTML = opts.map(n => `<label class="nyc-type-radio"><input type="radio" name="xdVictimAlive" value="${escapeAttr(n)}"> <span>${escapeHtml(n)}</span></label>`).join('');
    xdSetAlive(opts.includes(cur) ? cur : XD_ALIVE_SONG);
}
function placeXdVictimAlive() {
    const g = document.getElementById('xdVictimAliveGroup');
    if (!g) return;
    const role = document.getElementById('formNYCRole').value || NYC_ROLE.NBTH;
    const isNbthRole = role === NYC_ROLE.NBTH, orgRole = role === NYC_ROLE.TC_KE_THUA;
    const target = document.getElementById(!isNbthRole && !orgRole ? 'xdNbthVictimAliveAnchor' : 'xdVictimAliveAnchor');
    if (target && target.nextElementSibling !== g) target.insertAdjacentElement('afterend', g);
    const orgVictim = orgRole || (isNbthRole ? getFormNycType() === NYC_TYPE.TO_CHUC : xdNbthIsOrg);
    const lock = !orgVictim && [NYC_ROLE.THUA_KE, NYC_ROLE.DD_THUA_KE].includes(role);
    g.style.display = orgVictim ? 'none' : '';
    if (orgVictim) xdSetAlive(XD_ALIVE_SONG);
    else if (lock) xdSetAlive(XD_ALIVE_CHET);
    xdAliveRadios().forEach(r => {
        r.disabled = lock;
        r.title = lock ? 'Trường hợp người yêu cầu là Người thừa kế hoặc đại diện những người thừa kế, Trạng thái người bị thiệt hại bắt buộc là ' + XD_ALIVE_CHET + '.' : '';
    });
}

// Đổi Tư cách: cập nhật khối Người bị thiệt hại
function onNycRoleChange() {
    toggleNbthBlock();
}

// Đổi Loại người yêu cầu: lọc lại danh sách Tư cách (Tư cách không còn hợp lệ về trống) và các trường phụ thuộc
function onNycTypeChange() {
    applyNycTypeConstraint();
}

function getFormNycType() {
    const r = document.querySelector('input[name="formNYCType"]:checked');
    return r ? r.value : NYC_TYPE.CA_NHAN;
}

// Danh sách tên Tư cách theo Loại người yêu cầu (Cá nhân: bỏ TCNYC_03; Tổ chức: TCNYC_01, TCNYC_03, TCNYC_05), giữ thứ tự DM_26
function nycRoleNamesForType(type) {
    if (window.BTNN_WF && typeof BTNN_WF.nycRolesForType === 'function') {
        try { return BTNN_WF.nycRolesForType(type).map(r => r.name); } catch (e) { /* dùng quy tắc cục bộ */ }
    }
    const excluded = type === NYC_TYPE.TO_CHUC ? ['TCNYC_02', 'TCNYC_06', 'TCNYC_04'] : ['TCNYC_03'];
    return Object.keys(NYC_ROLE_CODES).filter(c => !excluded.includes(c)).map(c => NYC_ROLE_CODES[c]);
}

// Loại người yêu cầu không bị khóa: chọn Loại (preferred hoặc đang chọn), nạp danh sách Tư cách theo Loại, giữ Tư cách nếu còn hợp lệ
function applyNycTypeConstraint(preferred) {
    const value = preferred || getFormNycType();
    document.querySelectorAll('input[name="formNYCType"]').forEach(r => {
        r.checked = r.value === value;
        r.disabled = false;
    });
    const sel = document.getElementById('formNYCRole');
    const current = sel.value;
    const names = nycRoleNamesForType(value);
    sel.innerHTML = `<option value="">-- Chọn tư cách người yêu cầu --</option>` + names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
    sel.value = names.includes(current) ? current : '';
    applyNycType(value);
    toggleNbthBlock();
}

// Hiển thị trường theo Loại người yêu cầu: Cá nhân (Ngày sinh, giấy tờ thân nhân) / Tổ chức (Mã số, giấy tờ thành lập, người đại diện)
function applyNycType(type) {
    const isOrg = type === NYC_TYPE.TO_CHUC;
    document.querySelectorAll('#screenForm .nyc-individual').forEach(el => { el.style.display = isOrg ? 'none' : ''; });
    document.querySelectorAll('#screenForm .nyc-org').forEach(el => { el.style.display = isOrg ? '' : 'none'; });
    const label = document.getElementById('formNYCNameLabel');
    if (label) label.innerHTML = `${isOrg ? 'Tên tổ chức' : 'Họ và tên'}<span class="required">*</span>`;
    const nameEl = document.getElementById('formNYCName');
    if (nameEl) nameEl.placeholder = isOrg ? 'Nhập tên tổ chức...' : 'Nhập họ và tên...';
    refreshOrgDocRequired();
}

// Tổ chức: Mã số tổ chức bắt buộc; Số giấy tờ thành lập/đăng ký, Ngày cấp, Nơi cấp không bắt buộc. Nhập Mã số tổ chức thì bỏ báo lỗi
function refreshOrgDocRequired() {
    const code = (document.getElementById('formNYCOrgCode')?.value || '').trim();
    if (code) ['formNYCOrgCode'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('is-invalid');
        const err = el.closest('.form-group').querySelector('.error-message');
        if (err) err.style.display = 'none';
    });
}

function fillNbth(nb) {
    nb = nb || {};
    document.getElementById('nbthName').value = nb.name || '';
    document.getElementById('nbthDob').value = nb.dob || '';
    document.getElementById('nbthDocType').value = nb.docType || '';
    document.getElementById('nbthDocNo').value = nb.docNo || '';
    document.getElementById('nbthDocDate').value = nb.docDate || '';
    document.getElementById('nbthDocPlace').value = nb.docPlace || '';
    document.getElementById('nbthPhone').value = nb.phone || '';
    document.getElementById('nbthEmail').value = nb.email || '';
    document.getElementById('nbthCountry').value = nb.country || 'Việt Nam';
    document.getElementById('nbthCity').value = nb.city || '';
    document.getElementById('nbthWard').value = nb.ward || '';
    document.getElementById('nbthAddress').value = nb.address || '';
}

function readNbth() {
    const v = id => document.getElementById(id).value.trim();
    return {
        name: v('nbthName'), dob: v('nbthDob'), docType: v('nbthDocType'), docNo: v('nbthDocNo'),
        docDate: v('nbthDocDate'), docPlace: v('nbthDocPlace'), phone: v('nbthPhone'), email: v('nbthEmail'),
        country: v('nbthCountry'), city: stripAdministrativeCode(v('nbthCity')), ward: v('nbthWard'), address: v('nbthAddress')
    };
}

// Screen Switching
function showListScreen() {
    xdProcDraft = null;
    document.getElementById('screenList').style.display = 'block';
    document.getElementById('screenForm').style.display = 'none';
    document.getElementById('screenProcess').style.display = 'none';
    document.getElementById('screenDetail').style.display = 'none';
    reloadRequestList();
    filterData();
}

function closeDetailOrReturn() {
    const params = new URLSearchParams(window.location.search);
    const returnUrl = params.get('returnUrl');
    if (returnUrl) {
        if (window.parent && window.parent !== window && typeof window.parent.openAdminModule === 'function') {
            window.parent.openAdminModule(returnUrl, returnUrl);
            return;
        }
        window.location.href = returnUrl;
        return;
    }
    showListScreen();
}

// Văn bản làm căn cứ yêu cầu bồi thường: bảng chuẩn tài liệu (STT | Tên tài liệu, văn bản | File đính kèm | Thao tác)
let basisRows = [];

// Chuyển dữ liệu cũ (01 văn bản) sang danh sách
function getBasisDocs(item) {
    if (!item) return [];
    if (Array.isArray(item.vanBanCanCu)) return item.vanBanCanCu;
    if (item.vanBanCanCuTen || item.vanBanCanCuFile) return [{ name: item.vanBanCanCuTen || '', file: item.vanBanCanCuFile || '' }];
    return [];
}

function renderBasisRows() {
    const tbody = document.getElementById('formBasisTableBody');
    if (!tbody) return;
    if (!basisRows.length) basisRows = [{ name: "", file: "", isSupplement: formMode === 'supplement' }];
    tbody.innerHTML = basisRows.map((doc, idx) => {
        let tagHtml = '';
        if (formMode === 'supplement') {
            tagHtml = doc.isSupplement
                ? `<span style="background:#FFF7ED; color:#C2410C; border:1px solid #FDBA74; border-radius:4px; padding:1px 6px; font-size:11px; font-weight:600; margin-left:6px; display:inline-flex; align-items:center; gap:3px;"><i class="fa-solid fa-circle-plus"></i> Bổ sung</span>`
                : `<span style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; border-radius:4px; padding:1px 6px; font-size:11px; font-weight:600; margin-left:6px; display:inline-flex; align-items:center; gap:3px;"><i class="fa-solid fa-file"></i> Hồ sơ gốc</span>`;
        }
        return `
        <tr>
            <td style="text-align: center;">${idx + 1}</td>
            <td>
                <div style="display:flex; align-items:center; gap:4px;">
                    <input class="form-control" id="basisName_${idx}" value="${escapeAttr(doc.name || '')}" placeholder="Nhập tên văn bản căn cứ" oninput="updateBasisName(${idx}, this.value)">
                    ${tagHtml}
                </div>
            </td>
            <td>
                ${doc.file
                    ? `<span style="font-weight: 600; color: #0F766E;"><i class="fa-solid fa-file-pdf" style="color:#EF4444;"></i> ${escapeHtml(doc.file)}</span>`
                    : `<button type="button" class="tlkt-btn-pri" onclick="document.getElementById('basisFile_${idx}').click()"><i class="fa-solid fa-cloud-arrow-up"></i> Tải file</button>`}
                <input type="file" id="basisFile_${idx}" style="display:none;" accept="${BASIS_FILE_ACCEPT}" onchange="uploadBasisFile(${idx}, this)">${doc.err ? `<div class="vbcc-row-err" style="color:#dc2626; font-size:12px; margin-top:4px;"><i class="fa-solid fa-circle-exclamation"></i> ${escapeHtml(doc.err)}</div>` : ''}
            </td>
            <td style="text-align: center;">
                <span class="tlkt-acts">
                    <button type="button" class="tlkt-ib${doc.file ? '' : ' is-disabled'}" data-admin-icon-normalized="1" title="Xem file" aria-label="Xem file" onclick="viewBasisFile(${idx})"><i class="fa-solid fa-eye"></i></button>
                    <button type="button" class="tlkt-ib tlkt-ib-del" data-admin-icon-normalized="1" title="Xóa" aria-label="Xóa" onclick="deleteBasisRow(${idx})"><i class="fa-solid fa-trash"></i></button>
                </span>
            </td>
        </tr>
    `;
    }).join('');
}

function addBasisRow() {
    basisRows.push({ name: "", file: "", isSupplement: formMode === 'supplement' });
    renderBasisRows();
}

function updateBasisName(index, value) {
    if (basisRows[index]) basisRows[index].name = value;
}

// Văn bản làm căn cứ: chỉ nhận PDF và ảnh (.pdf, .jpg, .jpeg, .png); sai định dạng: lỗi tại dòng (MSG-ERR-FILE-003), không nhận tệp
var BASIS_FILE_ACCEPT = '.pdf,.jpg,.jpeg,.png';
function uploadBasisFile(index, input) {
    if (!basisRows[index] || !input.files || !input.files[0]) return;
    const fileName = input.files[0].name;
    // Sai định dạng: MSG-ERR-FILE-003; vượt 50MB: MSG-ERR-FILE-006 (lỗi tại dòng, không nhận tệp)
    const basisErr = !/\.(pdf|jpg|jpeg|png)$/i.test(fileName)
        ? `Định dạng tệp tin ${fileName} không hợp lệ. Chỉ chấp nhận các định dạng .pdf, .jpg, .jpeg, .png.`
        : (input.files[0].size > 50 * 1024 * 1024 ? `Dung lượng tệp tin ${fileName} vượt quá 50MB. Vui lòng kiểm tra lại.` : '');
    if (basisErr) {
        input.value = '';
        basisRows[index].err = basisErr;
        renderBasisRows();
        return;
    }
    basisRows[index].err = '';
    basisRows[index].file = fileName;
    if (!basisRows[index].name) basisRows[index].name = fileName.replace(/\.[^.]+$/, '');
    renderBasisRows();
    showToast(`Đính kèm tập tin: ${fileName} thành công!`, "success");
}

function viewBasisFile(index) {
    const doc = basisRows[index];
    if (doc && doc.file) previewNamedFile(doc.file);
}

// Xóa thẳng dòng tài liệu, không hỏi xác nhận (chuẩn bảng tài liệu BTNN)
function deleteBasisRow(index) {
    if (basisRows.length === 1) basisRows = [{ name: "", file: "", isSupplement: formMode === 'supplement' }];
    else basisRows.splice(index, 1);
    renderBasisRows();
}

function getCleanBasisRows() {
    return basisRows
        .filter(doc => (doc.name || '').trim() || (doc.file || '').trim())
        .map(doc => ({ name: (doc.name || '').trim(), file: doc.file || '', isSupplement: Boolean(doc.isSupplement) }));
}

// Bảng chỉ đọc tại màn chi tiết
// nameLabel: tên cột Tên (mặc định "Tên văn bản căn cứ" cho lưới Văn bản làm căn cứ; bảng tài liệu khác truyền "Tên tài liệu, văn bản")
function basisTableHtml(docs, nameLabel) {
    if (!docs || !docs.length) return `<span style="color: var(--text-muted); font-style: italic;">Chưa cung cấp</span>`;
    return `<div style="border: 1px solid var(--border-color); border-radius: var(--border-radius-md); overflow: hidden; margin-top: 6px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 13.5px; margin: 0; background: #fff;">
            <thead>
                <tr style="background: #f8fafc; border-bottom: 1px solid var(--border-color);">
                    <th style="width: 60px; text-align: center; border-right: 1px solid var(--border-color); padding: 11px 12px; font-weight: 600; color: #1e293b;">STT</th>
                    <th style="border-right: 1px solid var(--border-color); padding: 11px 16px; font-weight: 600; color: #1e293b; text-align: center;">${nameLabel || 'Tên văn bản căn cứ'}</th>
                    <th style="width: 280px; border-right: 1px solid var(--border-color); padding: 11px 16px; font-weight: 600; color: #1e293b; text-align: center;">File đính kèm</th>
                    <th style="width: 120px; text-align: center; padding: 11px 12px; font-weight: 600; color: #1e293b;">Thao tác</th>
                </tr>
            </thead>
            <tbody>
                ${docs.map((d, i) => `
                    <tr style="border-bottom: ${i === docs.length - 1 ? 'none' : '1px solid var(--border-color)'}; background: ${i % 2 === 0 ? '#ffffff' : '#fbfcfd'};">
                        <td style="text-align: center; border-right: 1px solid var(--border-color); padding: 10px 12px; color: #475569;">${i + 1}</td>
                        <td style="border-right: 1px solid var(--border-color); padding: 10px 16px; font-weight: 500; color: #1e293b;">
                            ${escapeHtml(d.name || '--')}
                            ${d.isSupplement ? `<span style="background:#FFF7ED; color:#C2410C; border:1px solid #FDBA74; border-radius:4px; padding:2px 7px; font-size:11px; font-weight:600; margin-left:8px; display:inline-flex; align-items:center; gap:4px;"><i class="fa-solid fa-circle-plus"></i> Bổ sung</span>` : ''}
                        </td>
                        <td style="border-right: 1px solid var(--border-color); padding: 10px 16px;">
                            ${d.file ? `<span style="font-weight: 600; color: #0f766e; display: inline-flex; align-items: center; gap: 6px;"><i class="fa-solid fa-file-pdf" style="color:#ef4444; font-size: 14px;"></i>${escapeHtml(d.file)}</span>` : '<span style="color: var(--text-muted); font-style: italic;">Không có</span>'}
                        </td>
                        <td style="text-align: center; padding: 10px 12px;">
                            ${d.file ? `<span class="tlkt-acts"><button type="button" class="tlkt-ib" data-admin-icon-normalized="1" title="Xem file" aria-label="Xem file" data-f="${escapeAttr(d.file)}" onclick="previewNamedFile(this.dataset.f)"><i class="fa-solid fa-eye"></i></button><button type="button" class="tlkt-ib" data-admin-icon-normalized="1" title="Tải file" aria-label="Tải file" data-f="${escapeAttr(d.file)}" onclick="showToast('Giả lập tải file: ' + this.dataset.f, 'info')"><i class="fa-solid fa-download"></i></button></span>` : '-'}
                        </td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>`;
}
function showFormScreen(id = null, mode = null) {
    // Không tạo hồ sơ trực tiếp tại phân hệ: MH02 chỉ mở cho hồ sơ đã có (Tiếp nhận / Bổ sung hồ sơ / Sửa thông tin)
    const item = id ? requestList.find(r => r.id === id) : null;
    if (!item) return;
    document.getElementById('screenList').style.display = 'none';
    document.getElementById('screenForm').style.display = 'block';
    document.getElementById('screenProcess').style.display = 'none';
    document.getElementById('screenDetail').style.display = 'none';

    clearValidation();

    const title = document.getElementById('formScreenTitle');
    const formRequestId = document.getElementById('formRequestId');
    // accept: Tiếp nhận (Chờ tiếp nhận); supplement: Tiếp nhận hồ sơ bổ sung (Yêu cầu bổ sung); edit: Sửa thông tin hồ sơ (Xác minh CQGQBT)
    formMode = mode || (item.status === XD_ST.CHO_TIEP_NHAN ? 'accept' : item.status === XD_ST.YCBS ? 'supplement' : 'edit');

    formRequestId.value = id || '';
    setupVuViecFields(item);

    // Khối THÔNG TIN YÊU CẦU BỔ SUNG / LÝ DO BỊ TRẢ LẠI trên cùng của form: hồ sơ đang hoặc từng Yêu cầu bổ sung / Bị trả lại
    renderXdHistoryBlock('formSupplementBlock', item ? BTNN_WF.renderXdSupplementHistoryHtml(item) : '');
    renderXdHistoryBlock('formReturnedAlertBlock', item ? BTNN_WF.renderXdReturnHistoryHtml(item) : '');

    const statusGroup = document.getElementById('formStatusGroup');
    const statusBadge = document.getElementById('formStatusBadge');
    if (statusGroup && statusBadge) {
        statusGroup.style.display = 'block';
        statusBadge.innerHTML = BTNN_WF.statusBadge(item.status);
    }
    // Lưu: Tiếp nhận / Tiếp nhận hồ sơ bổ sung -> Xác minh CQGQBT (không trình Lãnh đạo); Sửa thông tin hồ sơ -> giữ trạng thái
    const submitBtn = document.getElementById('btnFormSubmit');
    if (submitBtn) {
        submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i> Lưu';
    }

    setReceiveMethodField(BTNN_WF.RECEIVE_METHODS.TRUC_TIEP);
    document.getElementById('formLinhVuc').value = 'TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH';
    document.getElementById('formNYCName').value = '';
    ['formNYCOrgCode', 'formNYCOrgDocNo', 'formNYCOrgDocDate', 'formNYCOrgDocPlace', 'formNYCRepName', 'formNYCRepPosition', 'nbthOrgName', 'nbthOrgCode']
        .forEach(fid => { document.getElementById(fid).value = ''; });
    applyNycTypeConstraint(NYC_TYPE.CA_NHAN);
    document.getElementById('formNYCRole').value = NYC_ROLE.NBTH;
    toggleNbthBlock();
    document.getElementById('formNYCDob').value = '';
    document.getElementById('formNYCDocType').value = '';
    document.getElementById('formNYCDocNo').value = '';
    document.getElementById('formNYCDocDate').value = '';
    document.getElementById('formNYCDocPlace').value = '';
    document.getElementById('formNYCPhone').value = '';
    document.getElementById('formNYCEmail').value = '';
    document.getElementById('formNYCCountry').value = 'Việt Nam';
    toggleCountrySelect('Việt Nam');
    document.getElementById('formNYCTinhThanh').value = '';
    document.getElementById('formNYCTinhThanhText').value = '';
    document.getElementById('formNYCPhuongXa').value = '';
    document.getElementById('formNYCPhuongXaText').value = '';
    document.getElementById('formNYCAddressDetail').value = '';
    document.getElementById('formHanhVi').value = '';
    const defaultRadio = document.querySelector(`input[name="formHinhThucNhan"][value="${NOTIFY_METHOD_DEFAULT}"]`);
    if (defaultRadio) defaultRadio.checked = true;
    const diaChiNhanEl = document.getElementById('formDiaChiNhan');
    if (diaChiNhanEl) {
        diaChiNhanEl.value = '';
        diaChiNhanEl.dataset.autofilled = '1';
        diaChiNhanEl.classList.remove('is-invalid');
    }
    const errDiaChiNhan = document.getElementById('errFormDiaChiNhan');
    if (errDiaChiNhan) errDiaChiNhan.style.display = 'none';
    handleNotifyMethodChange(NOTIFY_METHOD_DEFAULT, 'xd');
    toggleFormEmailRequired();
    fillNbth(null);

    // Nạp thông tin Văn bản làm căn cứ yêu cầu bồi thường
    basisRows = getBasisDocs(item).map(d => ({ name: d.name || '', file: d.file || '', isSupplement: Boolean(d.isSupplement) }));
    renderBasisRows();

    formDocRows = [{ name: "", file: "", isSupplement: formMode === 'supplement' }];
    renderFormDocs();

    if (id && item) {
        if (formMode === 'supplement') {
            title.innerHTML = `<i class="fa-solid fa-file-circle-plus"></i> BỔ SUNG HỒ SƠ YÊU CẦU XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG`;
            if (submitBtn) submitBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Lưu bổ sung`;
        } else if (formMode === 'accept') {
            title.innerHTML = `<i class="fa-solid fa-file-import"></i> TIẾP NHẬN YÊU CẦU XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG`;
            if (submitBtn) submitBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Lưu`;
        } else {
            title.innerHTML = `<i class="fa-solid fa-file-pen"></i> SỬA THÔNG TIN HỒ SƠ YÊU CẦU XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG`;
            if (submitBtn) submitBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Lưu`;
        }
        setReceiveMethodField(BTNN_WF.normalizeReceiveMethod(item.hinhThucTiepNhan), xdDvcCode(item));
        document.getElementById('formLinhVuc').value = item.linhVuc;
        document.getElementById('formNYCName').value = item.nycName || '';
        // Loại người yêu cầu trước (danh sách Tư cách lọc theo Loại), sau đó chọn Tư cách của hồ sơ
        applyNycTypeConstraint(nycTypeOf(item));
        const roleSel = document.getElementById('formNYCRole');
        roleSel.value = NYC_ROLE_CODES[item.nycRole] || item.nycRole || NYC_ROLE.NBTH;
        toggleNbthBlock();
        document.getElementById('formNYCOrgCode').value = item.nycOrgCode || '';
        document.getElementById('formNYCOrgDocNo').value = item.nycOrgDocNo || '';
        document.getElementById('formNYCOrgDocDate').value = item.nycOrgDocDate || '';
        document.getElementById('formNYCOrgDocPlace').value = item.nycOrgDocPlace || '';
        document.getElementById('formNYCRepName').value = item.nycRepName || '';
        document.getElementById('formNYCRepPosition').value = item.nycRepPosition || '';
        document.getElementById('nbthOrgName').value = item.nbthOrgName || '';
        document.getElementById('nbthOrgCode').value = item.nbthOrgCode || '';
        refreshOrgDocRequired();
        document.getElementById('formNYCDob').value = item.nycDob || '';
        document.getElementById('formNYCDocType').value = item.nycDocType || '';
        document.getElementById('formNYCDocNo').value = item.nycDocNo || '';
        document.getElementById('formNYCDocDate').value = item.nycDocDate || '';
        document.getElementById('formNYCDocPlace').value = item.nycDocPlace || '';
        document.getElementById('formNYCPhone').value = item.nycPhone || '';
        document.getElementById('formNYCEmail').value = item.nycEmail || '';
        document.getElementById('formNYCCountry').value = item.nycCountry || 'Việt Nam';
        toggleCountrySelect(item.nycCountry || 'Việt Nam');
        if ((item.nycCountry || 'Việt Nam') === 'Việt Nam') {
            document.getElementById('formNYCTinhThanh').value = normalizeProvinceOption(item.nycTinhThanh);
            updateWardOptions(item.nycPhuongXa || inferWard(item.nycTinhThanh));
        } else {
            document.getElementById('formNYCTinhThanhText').value = item.nycTinhThanh;
            document.getElementById('formNYCPhuongXaText').value = item.nycPhuongXa || "";
        }
        document.getElementById('formNYCAddressDetail').value = item.nycAddressDetail || '';
        document.getElementById('formHanhVi').value = item.hanhVi || '';
        const receiveValue = normalizeNotifyMethod(item.hinhThucNhan);
        const targetRadio = document.querySelector(`input[name="formHinhThucNhan"][value="${receiveValue}"]`);
        if (targetRadio) targetRadio.checked = true;
        else {
            const fallback = document.querySelector(`input[name="formHinhThucNhan"][value="${NOTIFY_METHOD_DEFAULT}"]`);
            if (fallback) fallback.checked = true;
        }
        const editDiaChiEl = document.getElementById('formDiaChiNhan');
        if (editDiaChiEl) {
            editDiaChiEl.value = item.diaChiNhanThongBao || '';
            editDiaChiEl.dataset.autofilled = item.diaChiNhanThongBao ? '0' : '1';
            handleNotifyMethodChange(targetRadio ? receiveValue : NOTIFY_METHOD_DEFAULT, 'xd');
            if (item.diaChiNhanThongBao) editDiaChiEl.value = item.diaChiNhanThongBao;
        }
        fillNbth(item.nbth);
        // Trạng thái người bị thiệt hại: theo hồ sơ luồng (giá trị Tiếp nhận hồ sơ đã lưu); hồ sơ cũ chưa có: Còn sống (người thừa kế: Đã chết)
        xdNbthIsOrg = Boolean(item.nbth && item.nbth.type === NYC_TYPE.TO_CHUC);
        renderXdVictimAlive();
        xdSetAlive(xdAliveOf(item));

        formDocRows = item.attachedDocs && item.attachedDocs.length
            ? item.attachedDocs.map(doc => ({ name: doc.name || "", file: doc.file || "", isSupplement: Boolean(doc.isSupplement) }))
            : item.attachedFile ? [{ name: "Tài liệu đính kèm", file: item.attachedFile, isSupplement: false }] : [{ name: "", file: "", isSupplement: formMode === 'supplement' }];
        renderFormDocs();
    }

    toggleNbthBlock();
}

// [dvc13] Mã hồ sơ DVC của hồ sơ (nguồn Dịch vụ công hoặc kế thừa khi chuyển cơ quan); hồ sơ khác: rỗng
function xdDvcCode(item) {
    return (item && window.BTNN_WF && BTNN_WF.dvcCodeOfClaim) ? (BTNN_WF.dvcCodeOfClaim(item) || '') : '';
}
// [dvc13] Hình thức tiếp nhận hiển thị: hồ sơ có Mã hồ sơ DVC cố định Dịch vụ công; còn lại theo dữ liệu (DM_25)
function xdHinhThucOf(item) {
    const M = BTNN_WF.RECEIVE_METHODS;
    return xdDvcCode(item) ? M.MOI_TRUONG_SO : (BTNN_WF.normalizeReceiveMethod(item && item.hinhThucTiepNhan) || M.TRUC_TIEP);
}
// [dvc13] Cột Hình thức tiếp nhận của lưới: badge; hồ sơ có Mã hồ sơ DVC: dòng phụ Mã hồ sơ DVC (chữ nhỏ màu xám)
function xdHinhThucCellHtml(item) {
    const M = BTNN_WF.RECEIVE_METHODS, h = xdHinhThucOf(item), dc = xdDvcCode(item);
    const cls = h === M.MOI_TRUONG_SO ? 'badge-success' : (h === M.BUU_CHINH ? 'badge-warning' : 'badge-draft');
    return `<span class="badge ${cls}" style="white-space:normal;">${escapeHtml(h)}</span>`
        + (dc ? `<div style="font-size:11.5px; color:var(--text-muted); margin-top:4px; white-space:nowrap;" title="Mã hồ sơ DVC">${escapeHtml(dc)}</div>` : '');
}

// Hình thức tiếp nhận (DM_25): mặc định theo giá trị đã tiếp nhận, cho phép điều chỉnh Trực tiếp / Qua dịch vụ bưu chính;
// [dvc13] hồ sơ có Mã hồ sơ DVC: cố định Dịch vụ công, chỉ đọc; không chọn tay Dịch vụ công cho hồ sơ khác
function setReceiveMethodField(value, dvcCode) {
    const sel = document.getElementById('formHinhThucTiepNhan');
    if (!sel) return;
    const M = BTNN_WF.RECEIVE_METHODS;
    // [dvc13] Mã hồ sơ DVC (chỉ đọc): chỉ hiển thị khi hồ sơ có mã
    { const g = document.getElementById('formDvcCodeGroup'); if (g) g.style.display = dvcCode ? '' : 'none'; const i = document.getElementById('formDvcCode'); if (i) i.value = dvcCode || ''; }
    if (dvcCode) {
        sel.innerHTML = `<option value="${escapeAttr(M.MOI_TRUONG_SO)}">${escapeHtml(M.MOI_TRUONG_SO)}</option>`;
        sel.value = M.MOI_TRUONG_SO;
        sel.disabled = true;
        sel.title = 'Hồ sơ có Mã hồ sơ DVC: Hình thức tiếp nhận cố định Dịch vụ công. Không cho phép thay đổi.';
        return;
    }
    const opts = (BTNN_WF.FORM_RECEIVE_METHODS || [M.TRUC_TIEP, M.BUU_CHINH]).slice();
    sel.innerHTML = opts.map(v => `<option value="${escapeAttr(v)}">${escapeHtml(v)}</option>`).join('');
    sel.value = opts.includes(value) ? value : M.TRUC_TIEP;
    sel.disabled = false;
    sel.title = '';
}

function showProcessScreen(id) {
    document.getElementById('screenList').style.display = 'none';
    document.getElementById('screenForm').style.display = 'none';
    document.getElementById('screenProcess').style.display = 'block';
    document.getElementById('screenDetail').style.display = 'none';

    const item = requestList.find(r => r.id === id);
    if (!item) return;
    // Quay lại từ Popup Trình ký (chưa trình): điền lại dữ liệu đang nhập chưa lưu
    const src = xdProcView(item);

    document.getElementById('processRequestId').value = id;

    // Khối Chi tiết yêu cầu xác định CQGQBT (chỉ đọc): dùng chung khối Chi tiết hồ sơ của MH04, mặc định thu gọn
    mountXdProfileCard('procProfileSlot', 'CHI TIẾT YÊU CẦU XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG');
    renderXdProfileBody(item);
    toggleDetailProfileSection(false);

    document.getElementById('procBasis').value = src.procBasis || "";
    // Cơ quan giải quyết bồi thường: chọn trên cây Cơ cấu tổ chức, có tìm kiếm; không lọc theo Nhóm Lãnh đạo
    clearValidation();
    const agencyId = (src.procTargetUnitId && BTNN_WF.getUnit(src.procTargetUnitId)) ? src.procTargetUnitId : BTNN_WF.xdTargetUnitId(src);
    mountAgencyTree(agencyId);
    document.getElementById('procReason').value = src.procReason || "";
    // Khối LÝ DO BỊ TRẢ LẠI: hồ sơ đang Bị trả lại hoặc trước đó từng bị trả lại
    renderXdHistoryBlock('procReturnedNotice', BTNN_WF.renderXdReturnHistoryHtml(item));

    procDocRows = (src.procDocs && src.procDocs.length)
        ? src.procDocs.map(d => ({ name: d.name || '', file: d.file || '', fileId: d.fileId || '' }))
        : (src.procDecisionFile ? [{ name: src.procDecisionFile.replace(/\.[^.]+$/, ''), file: src.procDecisionFile }] : []);
    renderProcDocs();
}

function statusBadgeClass(status) {
    switch (status) {
        case 'Chờ tiếp nhận': return 'badge-pending';
        case 'Yêu cầu bổ sung': return 'badge-warning';
        case 'Xác minh CQGQBT': return 'badge-verifying';
        case 'Chờ duyệt': return 'badge-approval';
        case 'Bị trả lại':
        case 'Bị trả lại': return 'badge-returned';
        case 'Không thụ lý': return 'badge-rejected';
        case 'Đã chuyển CQGQBT': return 'badge-transfer';
        default: return 'badge-draft';
    }
}

// Badge trạng thái + dòng phụ: chỉ hiển thị tên Nội dung trình (Chờ duyệt / Bị trả lại)
function statusCellHtml(item) {
    const label = BTNN_WF.approvalLabel(item);
    return `<span class="badge ${statusBadgeClass(item.status)}">${escapeHtml(item.status)}</span>${label ? `<div class="approval-sub">${escapeHtml(label)}</div>` : ''}`;
}

function fileLinksHtml(files) {
    if (!files || !files.length) return `<span style="color: var(--text-muted); font-style: italic;">Không có tệp đính kèm</span>`;
    return files.map(f => `<div style="font-weight: 600; color: #0F766E; margin-bottom: 4px;"><i class="fa-solid fa-file-pdf"></i> ${escapeHtml(f.name || f)} <a href="#" onclick="event.preventDefault(); previewNamedFile('${escapeAttr(f.name || f)}');" style="margin-left: 12px; color: var(--secondary-color); text-decoration: none;"><i class="fa-solid fa-up-right-from-square"></i> Xem file</a></div>`).join('');
}

function getClaimCodeLinkHtml(code) {
    if (!code || code === '-' || code === '--') return '';
    const url = `quan_ly_boi_thuong.html?id=${encodeURIComponent(code)}&from=xac_dinh`;
    return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="ycbt-hyperlink" title="Click để mở chi tiết Giải quyết yêu cầu bồi thường ở tab mới" style="display:inline-flex; align-items:center; gap:6px; font-weight:700; color:#7c3aed; text-decoration:none; padding:4px 10px; background:#f5f3ff; border:1px solid #ddd6fe; border-radius:6px; font-size:13px; transition:all 0.2s;" onmouseover="this.style.background='#ede9fe'; this.style.borderColor='#c4b5fd';" onmouseout="this.style.background='#f5f3ff'; this.style.borderColor='#ddd6fe';">
        <i class="fa-solid fa-scale-balanced" style="color:#7c3aed;"></i>
        <span>${escapeHtml(code)}</span>
        <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:11px; opacity:0.8;"></i>
    </a>`;
}

// Mã hồ sơ YCBT: 01 mã BT- sinh khi Chuyển CQGQBT (dùng chung cho cả hồ sơ có nhánh Phục hồi danh dự)
function hasYcbtCode(item) {
    return Boolean(item && item.claimCode && item.claimCode !== '-' && item.claimCode !== '--');
}

function renderYcbtCodesCell(item) {
    if (item.status !== XD_ST.DA_CHUYEN || !hasYcbtCode(item)) return '-';
    return `<a href="quan_ly_boi_thuong.html?id=${encodeURIComponent(item.claimCode)}&from=xac_dinh" target="_blank" rel="noopener noreferrer" style="font-weight:700; color:#7c3aed; text-decoration:none;" title="Mở chi tiết hồ sơ Giải quyết yêu cầu bồi thường ở tab mới" onclick="event.stopPropagation();">${escapeHtml(item.claimCode)}</a>`;
}

function openYcbtRecord(code) {
    window.open(`quan_ly_boi_thuong.html?id=${encodeURIComponent(code)}&from=xac_dinh`, '_blank');
}

function toggleDetailProfileSection(forceExpand) {
    const body = document.getElementById('dtProfileBody');
    const icon = document.getElementById('dtProfileToggleIcon');
    const folder = document.getElementById('dtProfileFolderIcon');
    const txt = document.getElementById('dtProfileToggleText');
    if (!body) return;
    const isExpanded = forceExpand !== undefined ? !forceExpand : (body.style.display !== 'none');
    const willOpen = !isExpanded;
    body.style.display = willOpen ? 'block' : 'none';
    if (icon) icon.className = willOpen ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
    if (folder) folder.className = willOpen ? 'fa-solid fa-folder-open' : 'fa-solid fa-folder-closed';
    if (txt) txt.textContent = willOpen ? 'Thu gọn' : 'Mở rộng';
}

// Khối Quá trình phân công (Mở rộng / Thu gọn)
function toggleDetailRoutesSection(forceExpand) {
    const body = document.getElementById('dtRoutesBody');
    const icon = document.getElementById('dtRoutesToggleIcon');
    const txt = document.getElementById('dtRoutesToggleText');
    if (!body) return;
    const willOpen = forceExpand !== undefined ? !!forceExpand : (body.style.display === 'none');
    body.style.display = willOpen ? 'block' : 'none';
    if (icon) icon.className = willOpen ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
    if (txt) txt.textContent = willOpen ? 'Thu gọn' : 'Mở rộng';
}

// Khối Lịch sử xử lý (Mở rộng / Thu gọn)
function toggleDetailHistorySection(forceExpand) {
    const body = document.getElementById('dtHistoryBody');
    const icon = document.getElementById('dtHistoryToggleIcon');
    const txt = document.getElementById('dtHistoryToggleText');
    if (!body) return;
    const willOpen = forceExpand !== undefined ? !!forceExpand : (body.style.display === 'none');
    body.style.display = willOpen ? 'block' : 'none';
    if (icon) icon.className = willOpen ? 'fa-solid fa-chevron-up' : 'fa-solid fa-chevron-down';
    if (txt) txt.textContent = willOpen ? 'Thu gọn' : 'Mở rộng';
}

// Khối Chi tiết hồ sơ xác định CQGQBT (chỉ đọc): dùng chung tại MH04 (Chi tiết hồ sơ) và MH03 (Chi tiết yêu cầu xác định CQGQBT)
// Chuyển khối vào vị trí slot của màn hình đang mở và đặt tiêu đề khối
function mountXdProfileCard(slotId, title) {
    const card = document.getElementById('xdProfileCard');
    const slot = document.getElementById(slotId);
    if (card && slot && slot.nextElementSibling !== card) slot.insertAdjacentElement('afterend', card);
    const titleEl = document.getElementById('dtProfileTitle');
    if (titleEl) titleEl.textContent = title;
}

// Điền dữ liệu khối Chi tiết hồ sơ: thông tin tiếp nhận, người yêu cầu, người bị thiệt hại, văn bản căn cứ, hành vi gây thiệt hại & phương thức nhận thông báo
function renderXdProfileBody(item) {
    document.getElementById('dtCode').innerText = item.code;
    // Các trường chi tiết tiếp nhận & người yêu cầu
    document.getElementById('dtMaVuViec').innerText = item.maVuViec || '-';
    document.getElementById('dtHinhThucTiepNhan').innerText = xdHinhThucOf(item);
    // [dvc13] Mã hồ sơ DVC: chỉ hiển thị khi hồ sơ có mã
    { const dc = xdDvcCode(item); const row = document.getElementById('dtDvcCodeRow'); if (row) row.style.display = dc ? '' : 'none'; const v = document.getElementById('dtDvcCode'); if (v) v.innerText = dc; }
    document.getElementById('dtLinhVuc').innerText = item.linhVuc || '';

    // Người yêu cầu bồi thường: Tư cách → Loại người yêu cầu → trường theo Cá nhân / Tổ chức (không hiển thị Giới tính)
    const nycType = nycTypeOf(item);
    const isOrg = nycType === NYC_TYPE.TO_CHUC;
    document.getElementById('dtNYCRole').innerText = NYC_ROLE_CODES[item.nycRole] || item.nycRole || '';
    document.getElementById('dtNYCType').innerText = nycType;
    document.getElementById('dtNYCNameLabel').innerText = isOrg ? 'Tên tổ chức' : 'Họ và tên';
    document.getElementById('dtNYCName').innerText = item.nycName || '';
    document.querySelectorAll('#xdProfileCard .dt-nyc-individual').forEach(el => { el.style.display = isOrg ? 'none' : ''; });
    document.querySelectorAll('#xdProfileCard .dt-nyc-org').forEach(el => { el.style.display = isOrg ? '' : 'none'; });
    // Trạng thái người bị thiệt hại: Tư cách = Người bị thiệt hại và Loại người yêu cầu = Cá nhân -> khối người yêu cầu; Tư cách khác -> khối Người bị thiệt hại
    const dtRole = item.nycRole || NYC_ROLE.NBTH;
    const dtAlive = xdAliveOf(item);
    const dtAliveHtml = dtAlive === XD_ALIVE_CHET ? `<span style="color: var(--danger-color); font-weight: 600;">${escapeHtml(dtAlive)}</span>` : escapeHtml(dtAlive);
    document.getElementById('dtNYCVictimAliveRow').style.display = dtRole === NYC_ROLE.NBTH && !isOrg ? '' : 'none';
    document.getElementById('dtNYCVictimAlive').innerHTML = dtAliveHtml;
    document.getElementById('dtNbthVictimAliveRow').style.display = dtRole !== NYC_ROLE.NBTH && dtRole !== NYC_ROLE.TC_KE_THUA && !(item.nbth && item.nbth.type === NYC_TYPE.TO_CHUC) ? '' : 'none';
    document.getElementById('dtNbthVictimAlive').innerHTML = dtAliveHtml;
    function getDiffBadge(fieldKey) {
        if (!item || !item.supplementDiff || !item.supplementDiff.length) return '';
        const diff = item.supplementDiff.slice().reverse().find(d => d.field === fieldKey);
        if (!diff) return '';
        return ` <span style="display:inline-flex; align-items:center; gap:4px; margin-left:8px; font-size:11px; background:#eff6ff; color:#1d4ed8; border:1px solid #bfdbfe; border-radius:4px; padding:2px 6px; font-weight:600; cursor:help;" title="Đã cập nhật bổ sung lúc ${escapeAttr(diff.at || '')} bởi ${escapeAttr(diff.by || '')}. Giá trị gốc trước bổ sung: '${escapeAttr(diff.oldVal || 'Trống')}'"><i class="fa-solid fa-clock-rotate-left"></i> Đã cập nhật bổ sung</span>`;
    }

    document.getElementById('dtNYCDob').innerHTML = (item.nycDob || '--') + getDiffBadge('nycDob');
    document.getElementById('dtNYCDocInfo').innerHTML = (item.nycDocNo ? `${BTNN_WF.normalizePersonalDocType(item.nycDocType)} - Số: ${item.nycDocNo}${item.nycDocDate ? ` (Cấp ngày: ${item.nycDocDate}${item.nycDocPlace ? ' tại ' + item.nycDocPlace : ''})` : ''}` : '--') + getDiffBadge('nycDocNo');
    document.getElementById('dtNYCOrgCode').innerHTML = (item.nycOrgCode || '--') + getDiffBadge('nycOrgCode');
    document.getElementById('dtNYCOrgDoc').innerText = item.nycOrgDocNo ? `Số: ${item.nycOrgDocNo}${item.nycOrgDocDate ? ` (Cấp ngày: ${item.nycOrgDocDate}${item.nycOrgDocPlace ? ' tại ' + item.nycOrgDocPlace : ''})` : ''}` : '--';
    document.getElementById('dtNYCRepName').innerHTML = (item.nycRepName || '--') + getDiffBadge('nycRepName');
    document.getElementById('dtNYCRepPosition').innerText = item.nycRepPosition || '--';
    document.getElementById('dtNYCPhone').innerHTML = (item.nycPhone || 'Chưa cung cấp') + getDiffBadge('nycPhone');
    document.getElementById('dtNYCEmail').innerHTML = (item.nycEmail || 'Chưa cung cấp') + getDiffBadge('nycEmail');
    document.getElementById('dtNYCCountry').innerText = item.nycCountry || 'Việt Nam';
    document.getElementById('dtNYCAddress').innerHTML = (joinAddress(item.nycAddressDetail, item.nycPhuongXa, item.nycTinhThanh) || 'Chưa cung cấp') + getDiffBadge('nycAddressDetail');

    const attachedDocs = item.attachedDocs && item.attachedDocs.length ? item.attachedDocs : (item.attachedFile ? [{ name: 'Tài liệu đính kèm', file: item.attachedFile }] : []);
    // Bảng tài liệu đính kèm (chỉ xem): cùng chuẩn bảng STT | Tên tài liệu, văn bản | File đính kèm | Thao tác (Xem file / Tải file)
    document.getElementById('dtFileAttachment').innerHTML = attachedDocs.length
        ? basisTableHtml(attachedDocs, 'Tên tài liệu, văn bản')
        : `<span style="color: var(--text-muted); font-style: italic;">Không có file đính kèm</span>`;

    // Người bị thiệt hại
    const nb = item.nbth;
    const nbBlock = document.getElementById('dtNbthBlock');
    const isOrgVictim = item.nycRole === NYC_ROLE.TC_KE_THUA;
    const showNb = isOrgVictim ? Boolean(item.nbthOrgName) : Boolean(nb && nb.name && (item.nycRole || NYC_ROLE.NBTH) !== NYC_ROLE.NBTH);
    if (showNb) {
        nbBlock.style.display = 'block';
        document.getElementById('dtNbthTitle').innerText = isOrgVictim ? 'THÔNG TIN TỔ CHỨC BỊ THIỆT HẠI ĐÃ CHẤM DỨT TỒN TẠI' : 'THÔNG TIN NGƯỜI BỊ THIỆT HẠI';
        nbBlock.querySelectorAll('.dt-nbth-org').forEach(el => { el.style.display = isOrgVictim ? '' : 'none'; });
        nbBlock.querySelectorAll('.dt-nbth-person').forEach(el => { el.style.display = isOrgVictim ? 'none' : ''; });
        if (isOrgVictim) {
            document.getElementById('dtNbthOrgName').innerText = item.nbthOrgName || '--';
            document.getElementById('dtNbthOrgCode').innerText = item.nbthOrgCode || '--';
        } else {
            document.getElementById('dtNbthName').innerText = nb.name;
            document.getElementById('dtNbthDob').innerText = nb.dob || '--';
            document.getElementById('dtNbthDoc').innerText = `${BTNN_WF.normalizePersonalDocType(nb.docType)} - Số:${nb.docNo || '--'}${nb.docDate ? ` (Cấp ngày: ${nb.docDate}${nb.docPlace ? ' tại ' + nb.docPlace : ''})` : ''}`;
            document.getElementById('dtNbthPhone').innerText = nb.phone || 'Chưa cung cấp';
            document.getElementById('dtNbthEmail').innerText = nb.email || 'Chưa cung cấp';
            document.getElementById('dtNbthAddress').innerText = joinAddress(nb.address, nb.ward, nb.city) || 'Chưa cung cấp';
        }
    } else {
        nbBlock.style.display = 'none';
    }

    document.getElementById('dtHanhVi').innerText = item.hanhVi || '';
    document.getElementById('dtHinhThucNhan').innerText = normalizeNotifyMethod(item.hinhThucNhan);
    const dtDiaChiEl = document.getElementById('dtDiaChiNhan');
    if (dtDiaChiEl) dtDiaChiEl.innerHTML = (escapeHtml(item.diaChiNhanThongBao || (item.hinhThucNhan === 'Trực tiếp' ? 'Nhận trực tiếp tại trụ sở cơ quan giải quyết bồi thường' : 'VNeID / Cổng Dịch vụ công quốc gia'))) + getDiffBadge('diaChiNhanThongBao');
    // Văn bản làm căn cứ: chỉ hiển thị khi có dữ liệu (rỗng thì ẩn cả khối)
    const dtBasisDocs = getBasisDocs(item).filter(d => d && (d.name || d.file));
    document.getElementById('dtVanBanCanCu').innerHTML = dtBasisDocs.length ? basisTableHtml(dtBasisDocs) : '';
    const dtBasisBlock = document.getElementById('dtVanBanCanCuBlock');
    if (dtBasisBlock) dtBasisBlock.style.display = dtBasisDocs.length ? '' : 'none';
    document.getElementById('dtStatus').innerHTML = statusCellHtml(item);
}

// ---------------- MH Xem chi tiết: khối theo Loại trình (Thông tin không thụ lý / Thông tin yêu cầu bổ sung / Thông tin tiếp nhận) ----------------
// Hiển thị khi trạng thái là trạng thái kết quả của Loại trình, hoặc Chờ duyệt / Bị trả lại với đúng Loại trình đó:
// - Không thụ lý: trạng thái Không thụ lý | Chờ duyệt / Bị trả lại + Loại trình Không thụ lý
// - Yêu cầu bổ sung: trạng thái Yêu cầu bổ sung | Chờ duyệt / Bị trả lại + Loại trình Yêu cầu bổ sung
// - Tiếp nhận: Chờ duyệt / Bị trả lại + Loại trình Kết quả xác định CQGQBT (hồ sơ Xác minh CQGQBT không có nội dung: không hiển thị khối)
const XD_ACT_META = {
    'Không thụ lý': { title: 'THÔNG TIN KHÔNG THỤ LÝ', icon: 'fa-ban', color: 'var(--danger-color)', finalStatus: 'Không thụ lý', fallbackFile: 'Thong_bao_khong_thu_ly_' },
    'Yêu cầu bổ sung': { title: 'THÔNG TIN YÊU CẦU BỔ SUNG', icon: 'fa-file-circle-question', color: '#c2410c', finalStatus: 'Yêu cầu bổ sung', fallbackFile: 'Thong_bao_YCBS_' },
    'Kết quả xác định CQGQBT': { title: 'THÔNG TIN TIẾP NHẬN', icon: 'fa-file-import', color: '#1d4ed8', finalStatus: 'Xác minh CQGQBT', fallbackFile: 'Ket_qua_xac_dinh_CQGQBT_' }
};
// Ngày (dd/mm/yyyy) từ chuỗi thời điểm "hh:mm dd/mm/yyyy"
function xdDateOnly(s) {
    const m = String(s || '').match(/(\d{1,2}\/\d{1,2}\/\d{4})/);
    return m ? m[1] : String(s || '');
}
function xdDetailRowHtml(label, valueHtml) {
    return `<div class="detail-row"><div class="detail-label">${escapeHtml(label)}</div><div class="detail-value" style="line-height: 1.55; white-space: pre-line;">${valueHtml}</div></div>`;
}
// Ô file: tên file + nhãn Hình thức ký + thao tác Xem file / Tải file
function xdFileCellHtml(fileName, method) {
    if (!fileName) return '<span style="color: var(--text-muted); font-style: italic;">Không có tệp</span>';
    const f = escapeAttr(fileName);
    const offline = method === 'Ký ngoài';
    const methodHtml = method
        ? ` <span class="badge xd-sign-method" style="margin-left: 8px; font-size: 10.5px; ${offline ? 'background: #fed7aa; color: #9a3412;' : 'background: #dcfce7; color: #166534;'}">${offline ? '<i class="fa-solid fa-stamp"></i> Ký ban hành ở ngoài' : '<i class="fa-solid fa-signature"></i> Ký số trên hệ thống'}</span>`
        : '';
    return `<span style="white-space: normal;"><i class="fa-solid fa-file-pdf" style="color:#ef4444;"></i> <b>${escapeHtml(fileName)}</b></span>${methodHtml}`
        + ` <a href="#" class="xd-file-view" data-f="${f}" onclick="event.preventDefault(); previewNamedFile(this.dataset.f);" style="color: var(--secondary-color); text-decoration: none; font-weight: 600; margin-left: 10px; white-space: nowrap;"><i class="fa-solid fa-eye"></i> Xem file</a>`
        + ` <a href="#" class="xd-file-download" data-f="${f}" onclick="event.preventDefault(); showToast('Giả lập tải file: ' + this.dataset.f, 'info');" style="color: var(--secondary-color); text-decoration: none; font-weight: 600; margin-left: 10px; white-space: nowrap;"><i class="fa-solid fa-download"></i> Tải file</a>`;
}
function xdActionBlockHtml(item, kind) {
    const meta = XD_ACT_META[kind];
    if (!item || !meta) return '';
    const st = item.status;
    const isReturned = st === XD_ST.BI_TRA_LAI || st === 'Bị từ chối';
    const pendingKind = st === XD_ST.CHO_DUYET ? ((item.approval && item.approval.kind) || '') : (isReturned ? returnedKindOf(item) : '');
    const isDraft = pendingKind === kind;
    if (!isDraft && st !== meta.finalStatus) return '';
    // Thông tin tiếp nhận chỉ có nội dung khi đang trình / bị trả lại Kết quả xác định CQGQBT
    if (kind === XD_KIND.KQ && !isDraft) return '';
    const a =item.approval && item.approval.kind === kind ? item.approval : null;
    const sd = (a && a.signDoc) || null;
    const rows = [];

    // Lý do bị trả lại: chỉ khi Bị trả lại với đúng Loại trình của khối
    if (isReturned && isDraft) {
        const ret = (item.returned && item.returned.reason) ? item.returned : (BTNN_WF.returnHistoryOf(item)[0] || {});
        rows.push(xdDetailRowHtml('Lý do trả lại', `<span class="xd-return-reason" style="color:#b45309; font-weight:600;">${escapeHtml(ret.reason || '--')}</span>`));
        const who = [ret.by ? BTNN_WF.userName(ret.by) : '', ret.unitId ? BTNN_WF.unitName(ret.unitId) : ''].filter(Boolean).join(' - ');
        rows.push(xdDetailRowHtml('Người trả lại', escapeHtml(who || '--')));
        rows.push(xdDetailRowHtml('Thời điểm trả lại', escapeHtml(ret.at || '--')));
    }

    // Ngày thực hiện (khối Không thụ lý / Yêu cầu bổ sung; khối Thông tin tiếp nhận không có): ngày trình (Chờ duyệt / Bị trả lại); ngày ban hành (Không thụ lý / Yêu cầu bổ sung)
    const sup = kind === XD_KIND.YCBS && !isDraft ? (BTNN_WF.supplementHistoryOf(item)[0] || null) : null;
    if (kind !== XD_KIND.KQ) {
        let doneAt = '';
        if (isDraft) {
            const trinh = (item.history || []).filter(h => /^Trình/.test(h.action || '')).pop();
            doneAt = (a && a.submittedAt) || (trinh && trinh.at) || '';
        } else {
            const lastStep = a && Array.isArray(a.steps) && a.steps.length ? a.steps[a.steps.length - 1] : null;
            doneAt = (sup && sup.at) || (sd && sd.signedAt) || (lastStep && lastStep.at) || '';
        }
        rows.push(xdDetailRowHtml('Ngày thực hiện', escapeHtml(xdDateOnly(doneAt) || '--')));
    }

    // Nội dung theo Loại trình
    if (kind === XD_KIND.KTL) {
        const reason = isDraft ? ((a && a.reason) || item.ktlReason || '') : (item.ktlReason || (a && a.reason) || item.rejectionReason || '');
        rows.push(xdDetailRowHtml('Lý do không thụ lý', escapeHtml(reason || '--')));
    } else if (kind === XD_KIND.YCBS) {
        const content = isDraft ? ((a && a.reason) || item.supplementReason || '') : (item.supplementReason || (sup && sup.reason) || (a && a.reason) || '');
        rows.push(xdDetailRowHtml('Nội dung yêu cầu bổ sung', escapeHtml(content || '--')));
    }

    // File dự thảo (Chờ duyệt / Bị trả lại) hoặc File đã ký (Không thụ lý / Yêu cầu bổ sung); Xác minh CQGQBT: bước Tiếp nhận không ban hành văn bản
    let fileName = '';
    // Hình thức ký: Chờ duyệt / Bị trả lại là Ký số trên hệ thống (Ký ngoài ban hành trực tiếp, không trình); văn bản đã ban hành theo dữ liệu
    let method = sd && sd.method === 'Ký ngoài' ? 'Ký ngoài' : 'Ký số';
    if (!isDraft && kind === XD_KIND.KTL && !sd && item.rejectionFile) method = 'Ký ngoài';
    if (!isDraft && kind === XD_KIND.YCBS && sup && sup.method) method = sup.method === 'Ký ngoài' ? 'Ký ngoài' : 'Ký số';
    if (isDraft) {
        fileName = (sd && sd.file) || (a && a.files && a.files[0] && a.files[0].name) || (kind === XD_KIND.KQ ? item.procDecisionFile : '') || `${meta.fallbackFile}${item.code}.pdf`;
        rows.push(xdDetailRowHtml('File dự thảo', xdFileCellHtml(fileName, method)));
    } else if (kind === XD_KIND.KTL) {
        fileName = (sd && (sd.signedFile || sd.file)) || item.rejectionFile || item.procDecisionFile || `${meta.fallbackFile}${item.code}.pdf`;
        rows.push(xdDetailRowHtml('File đã ký', xdFileCellHtml(fileName, method)));
    } else if (kind === XD_KIND.YCBS) {
        fileName = (sup && sup.file) || (sd && (sd.signedFile || sd.file)) || item.supplementFile || `${meta.fallbackFile}${item.code}.pdf`;
        rows.push(xdDetailRowHtml('File đã ký', xdFileCellHtml(fileName, method)));
    }

    // Tài liệu đính kèm của văn bản Không thụ lý / Yêu cầu bổ sung (không có thì ẩn); Kết quả xác định CQGQBT: tài liệu đính kèm xem tại khối Kết quả
    let tlkt = '';
    if (kind !== XD_KIND.KQ && typeof tlktViewHtml === 'function') {
        const docs = (sd && Array.isArray(sd.attachments) ? sd.attachments : null) || (!isDraft && item.offlineDoc && item.offlineDoc.attachments) || [];
        tlkt = docs.length ? tlktViewHtml(docs, { ownerUnit: item.rootUnitId || '' }) : '';
    }

    return `<div class="sub-section-title" style="margin-top: 0; color: ${meta.color}; display: flex; align-items: center; gap: 8px;"><i class="fa-solid ${meta.icon}"></i> ${meta.title}</div>`
        + rows.join('') + (tlkt ? `<div style="margin-top: 10px;">${tlkt}</div>` : '');
}

function showDetailScreen(id) {
    xdProcDraft = null;
    document.getElementById('screenList').style.display = 'none';
    document.getElementById('screenForm').style.display = 'none';
    document.getElementById('screenProcess').style.display = 'none';
    document.getElementById('screenDetail').style.display = 'block';

    const item = requestList.find(r => r.id === id);
    if (!item) return;

    // Ghi nhận thời điểm cán bộ chủ trì xem hồ sơ được phân công (không ảnh hưởng quyền thu hồi của lãnh đạo)
    if (!readOnlyView && !isXdViewOnly() && BTNN_WF.markViewed(item, getMe())) saveItem(item);

    document.getElementById('detailRequestId').value = id;
    document.getElementById('dtCode').innerText = item.code;

    // 1. Tiêu đề màn hình - Trạng thái xử lý
    const dtHeaderStatus = document.getElementById('dtHeaderStatus');
    if (dtHeaderStatus) dtHeaderStatus.innerHTML = statusCellHtml(item);

    // Khối Chi tiết hồ sơ xác định CQGQBT: mặc định thu gọn; hồ sơ Chờ tiếp nhận mở rộng
    toggleDetailProfileSection(item.status === XD_ST.CHO_TIEP_NHAN);
    // Khối Quá trình phân công: mặc định thu gọn
    toggleDetailRoutesSection(false);
    // Khối Lịch sử xử lý: mặc định mở rộng
    toggleDetailHistorySection(true);

    // Thông báo chế độ xem (nếu mở dạng liên kết read-only)
    const notice = document.getElementById('dtNoticeBlock');
    if (notice) {
        if (readOnlyView) {
            notice.innerHTML = `<i class="fa-solid fa-eye"></i> Chế độ xem: mở từ liên kết hồ sơ liên quan, không thực hiện thao tác xử lý.`;
            notice.style.cssText = 'background:#EFF6FF; border-left:4px solid #3b82f6; display:block; padding: 12px 16px; border-radius: var(--border-radius-md); margin-bottom: 16px; font-size: 13px; line-height: 1.55;';
        } else {
            notice.style.display = 'none';
            notice.innerHTML = '';
        }
    }

    // 1-3. Khối theo Loại trình (xdActionBlockHtml): THÔNG TIN KHÔNG THỤ LÝ / THÔNG TIN YÊU CẦU BỔ SUNG / THÔNG TIN TIẾP NHẬN
    // Lý do bị trả lại chỉ hiển thị trong khối đúng Loại trình bị trả lại; các lần trả lại trước xem tại Lịch sử xử lý
    [['dtKtlBlock', XD_KIND.KTL], ['dtYcbsBlock', XD_KIND.YCBS], ['dtTiepNhanBlock', XD_KIND.KQ]]
        .forEach(([elId, kind]) => renderXdHistoryBlock(elId, xdActionBlockHtml(item, kind)));

    // Khối Chi tiết hồ sơ xác định CQGQBT (dùng chung với MH03)
    mountXdProfileCard('dtProfileSlot', 'CHI TIẾT HỒ SƠ XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG');
    renderXdProfileBody(item);

    // 4. KẾT QUẢ XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG: không hiển thị khi hồ sơ Xác minh CQGQBT (kể cả đang nhập kết quả)
    const verificationBlock = document.getElementById('dtVerificationResultBlock');
    if (verificationBlock) {
        if (item.status !== XD_ST.XAC_MINH && (item.procBasis || item.procTargetAgency || item.status === XD_ST.DA_CHUYEN || item.status === 'Đã chuyển CQGQBT' || BTNN_WF.approvalKindOf(item) === BTNN_WF.KIND_KQXD)) {
            verificationBlock.style.display = 'block';
            document.getElementById('dtProcBasis').innerText = item.procBasis || 'Chưa cập nhật';
            document.getElementById('dtProcTargetAgency').innerText = item.procTargetAgency || 'Chưa cập nhật';
            document.getElementById('dtProcReason').innerText = item.procReason || 'Chưa cập nhật';
            const procFiles = (item.procDocs && item.procDocs.length) ? item.procDocs.filter(d => d.file).map(d => ({ name: d.file })) : (item.procDecisionFile ? [{ name: item.procDecisionFile }] : []);
            document.getElementById('dtProcDecisionFile').innerHTML = procFiles.length ? fileLinksHtml(procFiles) : `<span style="color: var(--text-muted); font-style: italic;">Chưa đính kèm quyết định</span>`;
        } else {
            verificationBlock.style.display = 'none';
        }
    }

    // 5. KẾT QUẢ CHUYỂN CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG: Chỉ hiển thị khi Đã chuyển CQGQBT
    // Bổ sung file PDF văn bản kết quả xác định CQGQBT (Ký số trên hệ thống hoặc Ký ban hành ở ngoài)
    const transferBlock = document.getElementById('dtTransferBlock');
    if (transferBlock) {
        const isTransferred = item.status === XD_ST.DA_CHUYEN || item.status === 'Đã chuyển CQGQBT' || item.status === 'Hoàn thành';
        if (isTransferred) {
            transferBlock.style.display = 'block';
            const tr = item.transfer || {};
            document.getElementById('dtTransferAgency').innerText = tr.targetUnitId ? BTNN_WF.unitName(tr.targetUnitId) : (item.procTargetAgency || '--');
            document.getElementById('dtTransferContent').innerText = tr.content || '--';
            document.getElementById('dtTransferFiles').innerHTML = fileLinksHtml(tr.files || []);
            document.getElementById('dtTransferAt').innerText = tr.at ? `${tr.at} - ${tr.by ? BTNN_WF.userName(tr.by) : 'Hệ thống'}${tr.auto ? ' (tự động chuyển)' : ''}` : '--';
            
            const claimCodeEl = document.getElementById('dtClaimCode');
            if (claimCodeEl) {
                claimCodeEl.innerHTML = hasYcbtCode(item) ? getClaimCodeLinkHtml(item.claimCode) : (item.claimCode || '--');
            }

            // Bổ sung file PDF văn bản kết quả xác định CQGQBT
            const a = item.approval || {};
            const sd = a.signDoc;
            const decFile = (sd && (sd.signedFile || sd.file))
                || item.procDecisionFile
                || (tr.files && tr.files[0] && tr.files[0].name)
                || `Quyet_dinh_xac_dinh_CQGQBT_${item.code}.pdf`;
            const isOffline = (sd && sd.method === 'Ký ngoài') || (item.procDecisionFile && (!sd || sd.method === 'Ký ngoài'));

            const decNameEl = document.getElementById('dtTransferDecisionFileName');
            if (decNameEl) decNameEl.textContent = decFile;
            const decBadgeEl = document.getElementById('dtTransferDecisionMethodBadge');
            if (decBadgeEl) {
                decBadgeEl.className = 'badge';
                decBadgeEl.style.cssText = isOffline
                    ? 'margin-left: 8px; font-size: 10.5px; background: #fed7aa; color: #9a3412;'
                    : 'margin-left: 8px; font-size: 10.5px; background: #dcfce7; color: #166534;';
                decBadgeEl.innerHTML = isOffline ? '<i class="fa-solid fa-stamp"></i> Ký ban hành ở ngoài' : '<i class="fa-solid fa-signature"></i> Ký số trên hệ thống';
            }
            const decLinkEl = document.getElementById('dtTransferDecisionFileLink');
            if (decLinkEl) {
                decLinkEl.onclick = function(e) {
                    e.preventDefault();
                    previewNamedFile(decFile);
                };
            }
        } else {
            transferBlock.style.display = 'none';
        }
    }

    // 7. QUÁ TRÌNH PHÂN CÔNG & 8. LỊCH SỬ XỬ LÝ (Hiển thị dạng thẻ độc lập)
    const routesEl = document.getElementById('dtRoutes');
    if (routesEl) routesEl.innerHTML = BTNN_WF.renderRoutesHtml(item);
    const historyEl = document.getElementById('dtHistory');
    if (historyEl) historyEl.innerHTML = renderXdHistoryHtml(item);

    // Nút thao tác theo trạng thái và vai trò
    const footer = document.getElementById('detailWorkflowActions');
    footer.innerHTML = `<button class="btn btn-secondary btnn-kd-dong" onclick="closeDetailOrReturn()"><i class="fa-solid fa-xmark"></i> Đóng</button>`;
    // UBND cấp tỉnh (chỉ xem): không có thao tác xử lý; chỉ Ký duyệt / Từ chối hồ sơ được giao ở cấp ký duyệt cuối
    if (readOnlyView || (isXdViewOnly() && !isLeaderMe())) return;

    // Giả lập Lãnh đạo (thuộc Nhóm lãnh đạo): ẩn toàn bộ thao tác của cán bộ, chỉ có Ký duyệt / Từ chối;
    // chỉ hiển thị khi hồ sơ Chờ duyệt được giao đích danh ở cấp hiện hành; màn chi tiết không có nút mờ
    if (isLeaderMe()) {
        const code = escapeAttr(item.code);
        if (item.status === XD_ST.CHO_DUYET && BTNN_WF.canApprove(item, getMe())) {
            footer.innerHTML += `<button class="btn btn-danger btnn-kd-tuchoi" onclick="BTNN_LD.openDecision('${code}','reject', afterXdLeaderAction)"><i class="fa-solid fa-ban"></i> Từ chối</button>`
                + `<button class="btn btn-primary btnn-kd-kyduyet" onclick="BTNN_LD.openDecision('${code}','approve', afterXdLeaderAction)"><i class="fa-solid fa-file-signature"></i> ${escapeHtml(BTNN_WF.approveVerb(item))}</button>`;
        }
        return;
    }
    if (!isChuTri(item)) return;

    // Cán bộ xử lý: thao tác theo trạng thái; nút chính (Tiếp nhận / Tham mưu kết quả / Cập nhật) luôn đặt cuối thanh nút
    // - Chờ tiếp nhận: Yêu cầu bổ sung, Không thụ lý, Tiếp nhận
    // - Xác minh CQGQBT: Tham mưu kết quả
    // - Bị trả lại: Yêu cầu bổ sung, Không thụ lý, Cập nhật (mở lại nội dung trình trước đó theo Loại trình bị trả lại)
    // - Yêu cầu bổ sung: Bổ sung hồ sơ (mở lại màn Bổ sung hồ sơ; Lưu -> Xác minh CQGQBT)
    // - Chờ duyệt / Không thụ lý / Đã chuyển CQGQBT: chỉ xem
    const btnYcbs = `<button class="btn btn-warning" onclick="openSignSubmitModal('${id}', '${XD_KIND.YCBS}')" style="background:#f59e0b; color:#fff; border:none;"><i class="fa-solid fa-file-circle-question"></i> Yêu cầu bổ sung</button>`;
    const btnKtl = `<button class="btn btn-danger" onclick="openSignSubmitModal('${id}', '${XD_KIND.KTL}')" style="background:#ef4444; color:#fff; border:none;"><i class="fa-solid fa-ban"></i> Không thụ lý</button>`;
    if (item.status === XD_ST.CHO_TIEP_NHAN) {
        footer.innerHTML += btnYcbs + btnKtl + `<button class="btn btn-success" onclick="acceptRequest('${id}', true)"><i class="fa-solid fa-check-to-slot"></i> Tiếp nhận</button>`;
    } else if (item.status === XD_ST.XAC_MINH) {
        footer.innerHTML += `<button class="btn btn-primary" onclick="showProcessScreen('${id}')"><i class="fa-solid fa-scale-balanced"></i> Tham mưu kết quả</button>`;
    } else if (item.status === XD_ST.BI_TRA_LAI) {
        footer.innerHTML += btnYcbs + btnKtl + `<button class="btn btn-primary" onclick="updateReturned('${id}')"><i class="fa-solid fa-pen-to-square"></i> Cập nhật</button>`;
    } else if (item.status === XD_ST.YCBS) {
        footer.innerHTML += `<button class="btn btn-success" onclick="showFormScreen('${id}', 'supplement')"><i class="fa-solid fa-file-import"></i> Bổ sung hồ sơ</button>`;
    }

}


// Action methods
function acceptRequest(id, fromDetail = false) {
    showFormScreen(id, 'accept');
}

// Kiểm tra nhanh các trường bắt buộc khi gửi từ màn chi tiết
function validateRequestItem(item) {
    const isOrg = nycTypeOf(item) === NYC_TYPE.TO_CHUC;
    const idOk = isOrg
        ? item.nycRepName && item.nycRepPosition && item.nycOrgCode
        : item.nycDob && item.nycDocNo;
    if (!item.nycName || !idOk || !item.nycPhone || !item.hanhVi) return "Vui lòng nhập đầy đủ thông tin bắt buộc trước khi gửi yêu cầu!";
    return '';
}

// ---------------- MH03: bảng Tài liệu đính kèm ----------------
function addProcDocRow() {
    procDocRows.push({ name: "", file: "" });
    renderProcDocs();
}

function renderProcDocs() {
    const tbody = document.getElementById('procDocsTableBody');
    if (!tbody) return;
    if (!procDocRows.length) procDocRows = [{ name: "", file: "" }];
    tbody.innerHTML = procDocRows.map((doc, idx) => `
        <tr>
            <td style="text-align: center;">${idx + 1}</td>
            <td>
                <input class="form-control" value="${escapeAttr(doc.name || '')}" placeholder="Nhập tên tài liệu, văn bản" oninput="if (procDocRows[${idx}]) procDocRows[${idx}].name = this.value">
            </td>
            <td>
                ${doc.file
                    ? `<span style="font-weight: 600; color: #0F766E;"><i class="fa-solid fa-file-pdf" style="color:#EF4444;"></i> ${escapeHtml(doc.file)}</span>`
                    : `<button type="button" class="tlkt-btn-pri" onclick="document.getElementById('procDocFile_${idx}').click()"><i class="fa-solid fa-cloud-arrow-up"></i> Tải file</button>`}
                <input type="file" id="procDocFile_${idx}" style="display:none;" onchange="uploadProcDoc(${idx}, this)">
            </td>
            <td style="text-align: center;">
                <span class="tlkt-acts">
                    <button type="button" class="tlkt-ib${doc.file ? '' : ' is-disabled'}" data-admin-icon-normalized="1" aria-label="Xem file" title="Xem file" onclick="if (procDocRows[${idx}] && procDocRows[${idx}].file) { if (procDocRows[${idx}].fileId && typeof tlktOpenFile === 'function') tlktOpenFile({ id: procDocRows[${idx}].fileId, name: procDocRows[${idx}].file }); else previewNamedFile(procDocRows[${idx}].file); }"><i class="fa-solid fa-eye"></i></button>
                    <button type="button" class="tlkt-ib tlkt-ib-del" data-admin-icon-normalized="1" title="Xóa" aria-label="Xóa" onclick="deleteProcDoc(${idx})"><i class="fa-solid fa-trash"></i></button>
                </span>
            </td>
        </tr>
    `).join('');
}

function uploadProcDoc(index, input) {
    if (!procDocRows[index] || !input.files || !input.files[0]) return;
    const fileName = input.files[0].name;
    procDocRows[index].file = fileName;
    // Giữ tệp để Lãnh đạo / cán bộ mở xem lại tại tab mới (Tài liệu đính kèm của lần trình)
    procDocRows[index].fileId = typeof tlktKeep === 'function' ? tlktKeep(input.files[0]) : '';
    if (!procDocRows[index].name) procDocRows[index].name = fileName.replace(/\.[^.]+$/, '');
    renderProcDocs();
    showToast(`Đính kèm tập tin: ${fileName} thành công!`, "success");
}

function deleteProcDoc(index) {
    const doc = procDocRows[index];
    const remove = () => {
        if (procDocRows.length === 1) procDocRows = [{ name: "", file: "" }];
        else procDocRows.splice(index, 1);
        renderProcDocs();
    };
    remove(); // Xóa thẳng, không hỏi xác nhận
}

function addFormDocRow() {
    formDocRows.push({ name: "", file: "", isSupplement: formMode === 'supplement' });
    renderFormDocs();
}

function renderFormDocs() {
    const tbody = document.getElementById('formDocsTableBody');
    if (!tbody) return;
    if (!formDocRows.length) formDocRows = [{ name: "", file: "", isSupplement: formMode === 'supplement' }];
    tbody.innerHTML = formDocRows.map((doc, idx) => {
        let tagHtml = '';
        if (formMode === 'supplement') {
            tagHtml = doc.isSupplement
                ? `<span style="background:#FFF7ED; color:#C2410C; border:1px solid #FDBA74; border-radius:4px; padding:1px 6px; font-size:11px; font-weight:600; margin-left:6px; display:inline-flex; align-items:center; gap:3px;"><i class="fa-solid fa-circle-plus"></i> Bổ sung</span>`
                : `<span style="background:#f1f5f9; color:#475569; border:1px solid #cbd5e1; border-radius:4px; padding:1px 6px; font-size:11px; font-weight:600; margin-left:6px; display:inline-flex; align-items:center; gap:3px;"><i class="fa-solid fa-file"></i> Hồ sơ gốc</span>`;
        }
        return `
        <tr>
            <td style="text-align: center;">${idx + 1}</td>
            <td>
                <div style="display:flex; align-items:center; gap:4px;">
                    <input class="form-control" id="formDocName_${idx}" value="${escapeAttr(doc.name || '')}" placeholder="Nhập tên tài liệu, văn bản" oninput="updateFormDocName(${idx}, this.value)">
                    ${tagHtml}
                </div>
            </td>
            <td>
                ${doc.file
                    ? `<span style="font-weight: 600; color: #0F766E;"><i class="fa-solid fa-file-pdf" style="color:#EF4444;"></i> ${escapeHtml(doc.file)}</span>`
                    : `<button type="button" class="tlkt-btn-pri" onclick="document.getElementById('formDocFile_${idx}').click()"><i class="fa-solid fa-cloud-arrow-up"></i> Tải file</button>`}
                <input type="file" id="formDocFile_${idx}" style="display:none;" onchange="uploadFormDoc(${idx}, this)">
            </td>
            <td style="text-align: center;">
                <span class="tlkt-acts">
                    <button type="button" class="tlkt-ib${doc.file ? '' : ' is-disabled'}" data-admin-icon-normalized="1" title="Xem file" aria-label="Xem file" onclick="viewFormDoc(${idx})"><i class="fa-solid fa-eye"></i></button>
                    <button type="button" class="tlkt-ib tlkt-ib-del" data-admin-icon-normalized="1" title="Xóa" aria-label="Xóa" onclick="deleteFormDoc(${idx})"><i class="fa-solid fa-trash"></i></button>
                </span>
            </td>
        </tr>
    `;
    }).join('');
}

function updateFormDocName(index, value) {
    if (formDocRows[index]) formDocRows[index].name = value;
}

function uploadFormDoc(index, input) {
    if (!formDocRows[index] || !input.files || !input.files[0]) return;
    const fileName = input.files[0].name;
    formDocRows[index].file = fileName;
    if (!formDocRows[index].name) formDocRows[index].name = fileName.replace(/\.[^.]+$/, '');
    renderFormDocs();
    showToast(`Đính kèm tập tin: ${fileName} thành công!`, "success");
}

function viewFormDoc(index) {
    const doc = formDocRows[index];
    if (!doc || !doc.file) return;
    previewNamedFile(doc.file);
}

function previewNamedFile(fileName) {
    const preview = window.open('', '_blank');
    if (preview) {
        preview.document.write(`<title>${escapeHtml(fileName)}</title><body style="font-family:Arial;padding:24px;"><h3>Xem file đính kèm</h3><p>${escapeHtml(fileName)}</p></body>`);
        preview.document.close();
    }
}

function deleteFormDoc(index) {
    const doc = formDocRows[index];
    const remove = () => {
        if (formDocRows.length === 1) {
            formDocRows = [{ name: "", file: "", isSupplement: formMode === 'supplement' }];
        } else {
            formDocRows.splice(index, 1);
        }
        renderFormDocs();
    };
    remove(); // Xóa thẳng, không hỏi xác nhận
}

function updateWardOptions(selectedWard = "") {
    const provinceInput = document.getElementById('formNYCTinhThanh');
    const wardInput = document.getElementById('formNYCPhuongXa');
    const wardOptions = document.getElementById('wardOptions');
    if (!provinceInput || !wardInput || !wardOptions) return;
    const province = stripAdministrativeCode(provinceInput.value);
    const wards = wardCatalog[province] || [];
    wardOptions.innerHTML = wards.map(ward => `<option value="${escapeAttr(ward)}"></option>`).join('');
    wardInput.disabled = wards.length === 0;
    wardInput.placeholder = wards.length ? "Gõ Mã hoặc Tên Phường/Xã..." : "Vui lòng chọn Tỉnh/Thành phố trước";
    if (selectedWard) {
        wardInput.value = selectedWard;
    } else if (!wards.includes(wardInput.value)) {
        wardInput.value = "";
    }
}

function stripAdministrativeCode(value) {
    return String(value || '').replace(/^\d+\s*-\s*/, '').trim();
}

function normalizeProvinceOption(value) {
    const province = stripAdministrativeCode(value);
    const options = Array.from(document.querySelectorAll('#provinceOptions option'));
    const found = options.find(option => stripAdministrativeCode(option.value) === province || option.value.includes(province));
    return found ? found.value : value || '';
}

function inferWard(provinceValue) {
    const wards = wardCatalog[stripAdministrativeCode(provinceValue)] || wardCatalog[stripAdministrativeCode(normalizeProvinceOption(provinceValue))] || [];
    return wards[0] || '';
}

function mapReceptionFieldGroup(value) {
    const map = {
        "hành chính": "TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH",
        "hình sự": "TRONG HOẠT ĐỘNG TỐ TỤNG HÌNH SỰ",
        "dân sự": "TRONG HOẠT ĐỘNG TỐ TỤNG DÂN SỰ",
        "tố tụng hành chính": "TRONG HOẠT ĐỘNG TỐ TỤNG HÀNH CHÍNH",
        "thi hành án hình sự": "TRONG HOẠT ĐỘNG THI HÀNH ÁN HÌNH SỰ",
        "thi hành án dân sự": "TRONG HOẠT ĐỘNG THI HÀNH ÁN DÂN SỰ"
    };
    return map[value] || value || "TRONG HOẠT ĐỘNG QUẢN LÝ HÀNH CHÍNH";
}

function formatDateValue(date) {
    return `${String(date.getDate()).padStart(2, '0')}/${String(date.getMonth() + 1).padStart(2, '0')}/${date.getFullYear()}`;
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

function escapeAttr(value) {
    return escapeHtml(value);
}

// File Selection Utilities
function triggerFileInput(id) {
    document.getElementById(id).click();
}

function handleFileSelected(inputId, infoDivId) {
    const input = document.getElementById(inputId);
    const infoDiv = document.getElementById(infoDivId);
    if (input.files && input.files[0]) {
        const fileName = input.files[0].name;
        fileCache[inputId] = fileName;

        // Update display
        infoDiv.style.display = 'flex';
        infoDiv.querySelector('.file-name').innerText = fileName;

        showToast(`Đính kèm tập tin: ${fileName} thành công!`, "success");
    }
}

function displayAttachedFile(inputId, infoDivId, fileName) {
    const infoDiv = document.getElementById(infoDivId);
    fileCache[inputId] = fileName;
    infoDiv.style.display = 'flex';
    infoDiv.querySelector('.file-name').innerText = fileName;
}

function clearAttachedFile(inputId, infoDivId) {
    const input = document.getElementById(inputId);
    const infoDiv = document.getElementById(infoDivId);
    if (input) input.value = '';
    fileCache[inputId] = null;
    if (infoDiv) infoDiv.style.display = 'none';
}

function removeAttachedFile(inputId, infoDivId) {
    showConfirmModal("Bạn có chắc chắn muốn gỡ tệp đính kèm này không?", () => {
        clearAttachedFile(inputId, infoDivId);
        showToast("Đã gỡ tệp đính kèm!", "info");
    });
}

function clearValidation() {
    const inputs = document.querySelectorAll('.is-invalid');
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
    });
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(err => {
        err.style.display = 'none';
    });
}

// Save Main Creation/Edition form (Removed references to formHinhThucThuLy)
// ---------------- Mã vụ việc khi Thêm mới trực tiếp ----------------
// - Vụ việc mới (mặc định): hệ thống sinh Mã vụ việc khi lưu.
// - Vụ việc đã có Mã vụ việc: bắt buộc chọn vụ việc; hồ sơ mang Mã vụ việc đã chọn, không sinh mã mới.
// - Sửa hồ sơ: Mã vụ việc chỉ đọc.
function listVuViecSafe() { return BTNN_WF.listVuViec ? BTNN_WF.listVuViec() : []; }
// Giá trị ô chọn vụ việc -> Mã vụ việc; '' khi trống; null khi không thuộc danh sách
function parseVuViecInput(raw, excludeCode) {
    const text = String(raw || '').trim();
    if (!text) return '';
    const m = text.match(/^VVBT-\d{4}-\d+/i);
    const code = m ? m[0].toUpperCase() : '';
    return code && code !== excludeCode && listVuViecSafe().some(v => v.code === code) ? code : null;
}
function setupVuViecFields(item) {
    const block = document.getElementById('formVuViecBlock');
    if (!block) return;
    block.style.display = 'none';
}
function onVvModeChange() {
    const checked = document.querySelector('input[name="formVvMode"]:checked');
    const existing = !!checked && checked.value === 'existing';
    document.getElementById('formVvExistingGroup').style.display = existing ? '' : 'none';
    ['formVvExisting'].forEach(fid => {
        const el = document.getElementById(fid);
        el.classList.remove('is-invalid');
        const err = el.closest('.form-group').querySelector('.error-message');
        if (err) err.style.display = 'none';
    });
}
// Đọc lựa chọn Mã vụ việc trên form; trả về { mode, maVuViec, invalidEl }
function readVuViecFields(item) {
    const block = document.getElementById('formVuViecBlock');
    const out = { mode: item ? (item.vvMode || '') : 'new', maVuViec: '', invalidEl: null };
    if (!block || block.style.display === 'none') return out;
    const checked = document.querySelector('input[name="formVvMode"]:checked');
    if (!item && checked && checked.value === 'existing') {
        out.mode = 'existing';
        const el = document.getElementById('formVvExisting');
        const code = parseVuViecInput(el.value, '');
        if (!code) {
            document.getElementById('errFormVvExisting').textContent = el.value.trim() ? 'Vụ việc không tồn tại trên hệ thống' : 'Đây là trường bắt buộc';
            out.invalidEl = el;
        } else out.maVuViec = code;
        return out;
    }
    return out;
}

// Số điện thoại: kiểm tra định dạng theo Quốc gia của khối (Việt Nam: đúng 10 chữ số, đầu 03/05/07/08/09; quốc gia khác: 8-15 chữ số, cho phép + ở đầu)
const XD_MSG_PHONE = 'Số điện thoại không hợp lệ (độ dài 8-15 ký tự, bắt đầu bằng 0 hoặc +)';
function xdPhoneOk(v, country) {
    const s = String(v || '').replace(/\s+/g, '');
    return (country || 'Việt Nam') === 'Việt Nam' ? /^0[35789]\d{8}$/.test(s) : /^\+?[1-9]\d{7,14}$/.test(s);
}
function xdSetErrText(el, txt) {
    const g = el && el.closest('.form-group');
    const m = g && g.querySelector('.error-message');
    if (m) m.textContent = txt;
}
// [ngsinh] MSG-ERR-VAL-008 (BR-VAL-008): Ngày sinh không lớn hơn ngày hiện tại
const XD_MSG_DATE_NOT_FUTURE = 'Ngày nhập vào không được lớn hơn ngày hiện tại';
function xdIsFutureDate(value) {
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(value || '').trim());
    if (!m) return false;
    const d = new Date(+m[3], +m[2] - 1, +m[1]);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    return d > today;
}

function markInvalid(el, firstInvalid) {
    el.classList.add('is-invalid');
    const err = el.closest('.form-group').querySelector('.error-message');
    if (err) err.style.display = 'block';
    return firstInvalid || el;
}

let submitAfterSaveId = null;
function saveForm() {
    clearValidation();

    const formRequestId = document.getElementById('formRequestId').value;
    const name = document.getElementById('formNYCName').value.trim();
    const dob = document.getElementById('formNYCDob').value.trim();
    const docNo = document.getElementById('formNYCDocNo').value.trim();
    const docDate = document.getElementById('formNYCDocDate').value.trim();
    const docPlace = document.getElementById('formNYCDocPlace').value.trim();
    const phone = document.getElementById('formNYCPhone').value.trim();
    const email = document.getElementById('formNYCEmail').value.trim();
    const country = document.getElementById('formNYCCountry').value;
    const city = country === 'Việt Nam'
        ? stripAdministrativeCode(document.getElementById('formNYCTinhThanh').value)
        : document.getElementById('formNYCTinhThanhText').value.trim();
    const ward = country === 'Việt Nam'
        ? document.getElementById('formNYCPhuongXa').value.trim()
        : document.getElementById('formNYCPhuongXaText').value.trim();
    const addressDetail = document.getElementById('formNYCAddressDetail').value.trim();
    const hanhVi = document.getElementById('formHanhVi').value.trim();
    const role = document.getElementById('formNYCRole').value;
    const nycType = getFormNycType();
    const isOrg = nycType === NYC_TYPE.TO_CHUC;
    const fv = fid => document.getElementById(fid).value.trim();
    const orgCode = isOrg ? fv('formNYCOrgCode') : '';
    const orgDocNo = isOrg ? fv('formNYCOrgDocNo') : '';
    const orgDocDate = isOrg ? fv('formNYCOrgDocDate') : '';
    const orgDocPlace = isOrg ? fv('formNYCOrgDocPlace') : '';
    const repName = isOrg ? fv('formNYCRepName') : '';
    const repPosition = isOrg ? fv('formNYCRepPosition') : '';
    const isOrgVictim = role === NYC_ROLE.TC_KE_THUA;
    const hasNbth = Boolean(role) && role !== NYC_ROLE.NBTH && !isOrgVictim;
    const nbth = hasNbth ? readNbth() : null;
    // Giữ Loại người bị thiệt hại kế thừa từ Tiếp nhận hồ sơ (form không có trường Loại)
    const formItemNb = formRequestId ? (requestList.find(r => r.id === formRequestId) || {}).nbth : null;
    if (nbth && formItemNb && formItemNb.type) nbth.type = formItemNb.type;
    const victimAliveStatus = xdGetAlive();
    const nbthOrgName = isOrgVictim ? fv('nbthOrgName') : '';
    const nbthOrgCode = isOrgVictim ? fv('nbthOrgCode') : '';
    const cleanDocs = formDocRows
        .filter(doc => (doc.name || '').trim() || (doc.file || '').trim())
        .map(doc => ({ name: (doc.name || '').trim(), file: doc.file || '', isSupplement: Boolean(doc.isSupplement) }));

    // Mã vụ việc (Mã vụ việc xác định ngay khi tạo hồ sơ)
    const formItem = formRequestId ? requestList.find(r => r.id === formRequestId) : null;
    const vv = readVuViecFields(formItem);
    if (vv.invalidEl) markInvalid(vv.invalidEl, null);

    {
        let firstInvalid = vv.invalidEl;
        // Cá nhân: Họ và tên, Ngày sinh, giấy tờ thân nhân; Tổ chức: Tên tổ chức, Mã số tổ chức, người đại diện (giấy tờ thành lập/đăng ký không bắt buộc)
        const req = isOrg
            ? [['formNYCName', name], ['formNYCOrgCode', orgCode], ['formNYCRepName', repName], ['formNYCRepPosition', repPosition]]
            : [['formNYCName', name], ['formNYCDob', dob], ['formNYCDocType', document.getElementById('formNYCDocType').value], ['formNYCDocNo', docNo]]; // [gqfx] Ngày cấp, Nơi cấp không bắt buộc
        req.unshift(['formNYCRole', role]);
        req.push(['formNYCPhone', phone], ['formNYCAddressDetail', addressDetail], ['formHanhVi', hanhVi]);
        xdSetErrText(document.getElementById('formNYCPhone'), 'Đây là trường bắt buộc');
        ['formNYCDob', 'nbthDob'].forEach(fid => xdSetErrText(document.getElementById(fid), 'Đây là trường bắt buộc'));
        req.forEach(([fid, val]) => { if (!val) firstInvalid = markInvalid(document.getElementById(fid), firstInvalid); });
        // [ngsinh][ttgt] Ngày sinh, Ngày cấp lớn hơn ngày hiện tại: vi phạm BR-VAL-008
        (isOrg ? [['formNYCOrgDocDate', orgDocDate]] : [['formNYCDob', dob], ['formNYCDocDate', docDate]]).forEach(([fid, val]) => {
            if (!xdIsFutureDate(val)) return;
            const dEl = document.getElementById(fid);
            xdSetErrText(dEl, XD_MSG_DATE_NOT_FUTURE);
            firstInvalid = markInvalid(dEl, firstInvalid);
        });
        if (phone && !xdPhoneOk(phone, country)) {
            const phoneEl = document.getElementById('formNYCPhone');
            xdSetErrText(phoneEl, XD_MSG_PHONE);
            firstInvalid = markInvalid(phoneEl, firstInvalid);
        }
        if (!city) firstInvalid = markInvalid(country === 'Việt Nam' ? document.getElementById('formNYCTinhThanh') : document.getElementById('formNYCTinhThanhText'), firstInvalid);
        if (!ward) firstInvalid = markInvalid(country === 'Việt Nam' ? document.getElementById('formNYCPhuongXa') : document.getElementById('formNYCPhuongXaText'), firstInvalid);
        if (isOrgVictim && !nbthOrgName) firstInvalid = markInvalid(document.getElementById('nbthOrgName'), firstInvalid);
        if (hasNbth) {
            [['nbthName', nbth.name], ['nbthDob', nbth.dob], ['nbthDocType', nbth.docType], ['nbthDocNo', nbth.docNo]].forEach(([fid, val]) => { if (!val) firstInvalid = markInvalid(document.getElementById(fid), firstInvalid); });
            [['nbthDob', nbth.dob], ['nbthDocDate', nbth.docDate]].forEach(([fid, val]) => {
                if (!xdIsFutureDate(val)) return;
                const nbDEl = document.getElementById(fid);
                xdSetErrText(nbDEl, XD_MSG_DATE_NOT_FUTURE);
                firstInvalid = markInvalid(nbDEl, firstInvalid);
            });
            // Số điện thoại người bị thiệt hại: không bắt buộc; có dữ liệu thì kiểm tra định dạng
            if (nbth.phone && !xdPhoneOk(nbth.phone, nbth.country)) firstInvalid = markInvalid(document.getElementById('nbthPhone'), firstInvalid);
        }
        const diaChiNhanEl = document.getElementById('formDiaChiNhan');
        const diaChiNhan = (diaChiNhanEl ? diaChiNhanEl.value : '').trim();
        if (!diaChiNhan) {
            firstInvalid = markInvalid(diaChiNhanEl, firstInvalid);
        }
        if (firstInvalid) {
            firstInvalid.focus();
            return;
        }
    }

    const notifyRadio = document.querySelector('input[name="formHinhThucNhan"]:checked');
    const notifyMethod = notifyRadio ? notifyRadio.value : NOTIFY_METHOD_DEFAULT;
    const diaChiNhan = (document.getElementById('formDiaChiNhan')?.value || '').trim();

    const data = {
        hinhThucTiepNhan: document.getElementById('formHinhThucTiepNhan').value,
        linhVuc: document.getElementById('formLinhVuc').value,
        nycType: nycType, nycName: name, nycRole: role,
        nycDob: isOrg ? '' : dob, nycDocType: isOrg ? '' : document.getElementById('formNYCDocType').value,
        nycDocNo: isOrg ? '' : docNo, nycDocDate: isOrg ? '' : docDate, nycDocPlace: isOrg ? '' : docPlace,
        nycOrgCode: orgCode, nycOrgDocNo: orgDocNo, nycOrgDocDate: orgDocDate, nycOrgDocPlace: orgDocPlace,
        nycRepName: repName, nycRepPosition: repPosition,
        nycPhone: phone, nycEmail: email, nycCountry: country, nycTinhThanh: city, nycPhuongXa: ward, nycAddressDetail: addressDetail,
        nbth: nbth, nbthOrgName: nbthOrgName, nbthOrgCode: nbthOrgCode,
        victimAliveStatus: victimAliveStatus, victimAlive: xdAliveFlag(victimAliveStatus),
        hanhVi: hanhVi,
        vanBanCanCu: getCleanBasisRows(),
        hinhThucNhan: notifyMethod,
        diaChiNhanThongBao: diaChiNhan,
        attachedDocs: cleanDocs,
        attachedFile: cleanDocs[0] ? cleanDocs[0].file : ""
    };

    if (formRequestId) {
        const item = requestList.find(r => r.id === formRequestId);
        if (!item) return;
        if (formMode === 'supplement') {
            const diffs = [];
            const me = BTNN_WF.getCurrentUser() || { name: 'Cán bộ xử lý' };
            const checkField = (fKey, fName, oldV, newV) => {
                if (String(oldV || '').trim() !== String(newV || '').trim()) {
                    diffs.push({ field: fKey, fieldName: fName, oldVal: oldV || '', newVal: newV || '', at: BTNN_WF.nowText(), by: me.name });
                }
            };
            checkField('nycAddressDetail', 'Địa chỉ chi tiết', item.nycAddressDetail, addressDetail);
            checkField('nycPhone', 'Số điện thoại', item.nycPhone, phone);
            checkField('nycEmail', 'Email', item.nycEmail, email);
            checkField('nycDocNo', 'Số giấy tờ thân nhân', item.nycDocNo, docNo);
            checkField('nycDob', 'Ngày sinh', item.nycDob, dob);
            checkField('nycRepName', 'Người đại diện', item.nycRepName, repName);
            checkField('diaChiNhanThongBao', 'Địa chỉ nhận thông báo', item.diaChiNhanThongBao, diaChiNhan);
            if (diffs.length) {
                item.supplementDiff = (item.supplementDiff || []).concat(diffs);
            }
            const suppDocsCount = cleanDocs.filter(d => d.isSupplement).length + getCleanBasisRows().filter(d => d.isSupplement).length;
            item.supplementReceived = {
                at: BTNN_WF.nowText(),
                by: me.name,
                docsCount: suppDocsCount,
                diffsCount: diffs.length
            };
        }
        Object.assign(item, data);
        if (formMode === 'accept' || formMode === 'supplement') {
            // Tiếp nhận / Bổ sung hồ sơ: Lưu -> Xác minh CQGQBT (không trình Lãnh đạo)
            const r = item.routes && item.routes.length ? item.routes[item.routes.length - 1] : null;
            if (formMode === 'accept' && r && r.state === 'Chưa xử lý') r.state = 'Đã xử lý';
            item.status = XD_ST.XAC_MINH;
            BTNN_WF.addHistory(item, formMode === 'accept' ? 'Tiếp nhận hồ sơ' : 'Bổ sung hồ sơ', `Cán bộ xử lý ${formMode === 'accept' ? 'tiếp nhận, nhập liệu' : 'tiếp nhận và cập nhật hồ sơ bổ sung.'} Hồ sơ chuyển [${XD_ST.XAC_MINH}].`);
            saveItem(item);
            showToast(formMode === 'accept' ? `Đã tiếp nhận hồ sơ ${item.code}. Trạng thái: [${XD_ST.XAC_MINH}].` : `Đã bổ sung hồ sơ ${item.code}. Trạng thái: [${XD_ST.XAC_MINH}].`, "success");
        } else {
            BTNN_WF.addHistory(item, 'Cập nhật thông tin', 'Sửa thông tin hồ sơ.');
            saveItem(item);
            showToast(`Đã lưu thông tin hồ sơ ${item.code}!`, "success");
        }
    }
    showListScreen();
}

// Kết quả xác định CQGQBT đang nhập tại MH03 (Lưu và trình ký): chưa lưu vào hồ sơ, chỉ lưu khi Trình Lãnh đạo / Ban hành (Ký ngoài) thành công
var xdProcDraft = null;
const XD_PROC_FIELDS = ['procBasis', 'procTargetUnitId', 'procTargetAgency', 'procReason', 'procDecisionFile', 'procDocs'];
// Hồ sơ kèm dữ liệu đang nhập tại MH03 (nếu có): dùng để kiểm tra, hiển thị trên Popup Trình ký
function xdProcView(item) {
    return item && xdProcDraft && xdProcDraft.id === item.id ? Object.assign({}, item, xdProcDraft.fields) : item;
}
// Ghi dữ liệu đang nhập vào hồ sơ ngay trước khi trình; trả về bản sao để hoàn tác nếu trình không thành công
function applyXdProcDraft(item) {
    if (!item || !xdProcDraft || xdProcDraft.id !== item.id) return null;
    const snap = { history: (item.history || []).slice() };
    XD_PROC_FIELDS.forEach(k => { snap[k] = item[k]; });
    Object.assign(item, xdProcDraft.fields);
    BTNN_WF.addHistory(item, 'Tham mưu kết quả xác định CQGQBT', `Cơ quan giải quyết bồi thường: ${item.procTargetAgency}.`);
    saveItem(item);
    return snap;
}
function revertXdProcDraft(item, snap) {
    if (!item || !snap) return;
    Object.assign(item, snap);
    saveItem(item);
}

// Lưu và trình ký (MH03): kiểm tra dữ liệu rồi mở Popup Trình ký Loại trình Kết quả xác định CQGQBT; chưa lưu vào hồ sơ
function saveProcessResult() {
    const id = document.getElementById('processRequestId').value;
    const basis = document.getElementById('procBasis').value.trim();
    const agencyId = document.getElementById('procTargetAgency').value;
    const reason = document.getElementById('procReason').value.trim();
    const procDocs = procDocRows.filter(d => d.name || d.file).map(d => ({ name: d.name, file: d.file, fileId: d.fileId || '' }));
    const file = (procDocs.find(d => d.file) || {}).file || '';

    clearValidation();
    let firstInvalid = null;
    if (!basis) firstInvalid = markInvalid(document.getElementById('procBasis'), firstInvalid);
    if (!agencyId) firstInvalid = markInvalid(document.getElementById('procTargetAgencyTree'), firstInvalid);
    if (!reason) firstInvalid = markInvalid(document.getElementById('procReason'), firstInvalid);
    if (firstInvalid) { showToast("Vui lòng nhập đầy đủ thông tin bắt buộc!", "error"); firstInvalid.focus(); return; }

    const item = requestList.find(r => r.id === id);
    if (!item) return;
    xdProcDraft = {
        id,
        fields: {
            procBasis: basis,
            procTargetUnitId: agencyId,
            procTargetAgency: BTNN_WF.unitName(agencyId),
            procReason: reason,
            procDecisionFile: file || '',
            procDocs
        }
    };
    openSignSubmitModal(id, XD_KIND.KQ);
}

// ---------------- Tree-Select Cơ quan giải quyết bồi thường (MH03) ----------------
// Cây Cơ cấu tổ chức (component dùng chung BTNN_WF.mountUnitTree, như Cơ quan tiếp nhận mới của Popup Chuyển CQGQBT);
// tìm theo Tên / Mã đơn vị; chọn được mọi cơ quan, đơn vị (kể cả đơn vị gốc của hồ sơ); không kiểm tra Nhóm Lãnh đạo
function mountAgencyTree(value) {
    const box = document.getElementById('procTargetAgencyTree');
    if (!box) return null;
    return BTNN_WF.mountUnitTree(box, {
        inputId: 'procTargetAgency',
        value: value || '',
        placeholder: '-- Chọn cơ quan giải quyết bồi thường --',
        onChange: id => {
            if (!id) return;
            box.classList.remove('is-invalid');
            const err = document.getElementById('procTargetAgencyError');
            if (err) err.style.display = 'none';
        }
    });
}

// Save spawned claim

// Search & Pagination Logic
function applyFilters() {
    currentPage = 1;
    filterData();
}

function resetFilters() {
    document.getElementById('filterCode').value = '';
    document.getElementById('filterCaseCode').value = '';
    document.getElementById('filterClaimCode').value = '';
    document.getElementById('filterDvcCode').value = '';
    document.getElementById('filterName').value = '';
    document.getElementById('filterVictim').value = '';
    document.getElementById('filterLinhVuc').value = '';
    document.getElementById('filterStatus').value = '';
    document.getElementById('filterApprovalKind').value = '';
    document.getElementById('filterUnit').value = '';
    xdApplyTabDates();
    currentPage = 1;
    filterData();
}

// [tn1] 03/12/2026 BA bỏ mặc định Từ ngày: Từ ngày trống ở cả 02 tab (mọi hồ sơ đều hiển thị). Đến ngày: ngày hiện tại
function xdApplyTabDates() {
    const today = new Date();
    const f = document.getElementById('filterFromDate'), t = document.getElementById('filterToDate');
    if (f) { f.value = ''; if (f._flatpickr) f._flatpickr.clear(false); }
    if (t) t.value = formatDateValue(today);
}

function filterData() {
    const code = document.getElementById('filterCode').value.trim().toLowerCase();
    const claimCode = document.getElementById('filterClaimCode').value.trim().toLowerCase();
    const dvcCodeQ = document.getElementById('filterDvcCode').value.trim().toLowerCase();
    const name = document.getElementById('filterName').value.trim().toLowerCase();
    const caseCode = document.getElementById('filterCaseCode').value.trim().toLowerCase();
    const victim = document.getElementById('filterVictim').value.trim().toLowerCase();
    const lv = document.getElementById('filterLinhVuc').value;
    const status = document.getElementById('filterStatus').value;
    const approvalKind = document.getElementById('filterApprovalKind').value;
    const unit = document.getElementById('filterUnit').value;

    const parseDate = (str) => {
        if (!str) return null;
        const p = String(str).trim().split(' ').pop().split('/');
        return p.length === 3 ? new Date(p[2], p[1] - 1, p[0]) : null;
    };
    const fromDate = parseDate(document.getElementById('filterFromDate').value);
    const toDate = parseDate(document.getElementById('filterToDate').value);

    updateXdTabCounts();
    filteredList = requestList.filter(item => {
        if (!xdInTab(xdTab, item)) return false;
        if (code && !item.code.toLowerCase().includes(code)) return false;
        if (claimCode && !(item.claimCode || '').toLowerCase().includes(claimCode)) return false;
        if (dvcCodeQ && !xdDvcCode(item).toLowerCase().includes(dvcCodeQ)) return false;
        if (name && !(item.nycName || '').toLowerCase().includes(name)) return false;
        if (caseCode && !(item.maVuViec || '').toLowerCase().includes(caseCode)) return false;
        if (victim && !String(victimNameOf(item)).replace(/^-$/, '').toLowerCase().includes(victim)) return false;
        if (lv && item.linhVuc !== lv) return false;
        if (status && item.status !== status) return false;
        // Nội dung trình chỉ áp dụng cho hồ sơ Chờ duyệt / Bị trả lại
        if (approvalKind && BTNN_WF.approvalKindOf(item) !== approvalKind) return false;
        if (unit) {
            if (unit.indexOf('type:') === 0) { if (authorityTypeOf(item) !== unit.slice(5)) return false; }
            else if (item.rootUnitId !== unit) return false;
        }
        const itemDate = parseDate(item.receivedAt || item.date);
        if (itemDate) {
            if (fromDate && itemDate < fromDate) return false;
            if (toDate && itemDate > toDate) return false;
        }
        return true;
    }).sort((a, b) => parseDate(b.receivedAt || b.date) - parseDate(a.receivedAt || a.date));

    renderTable();
}

function changePageSize(size) {
    pageSize = parseInt(size);
    currentPage = 1;
    renderTable();
}

function renderTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    const total = filteredList.length;
    const totalPages = Math.ceil(total / pageSize);

    if (total === 0) {
        tbody.innerHTML = `<tr><td colspan="14" style="text-align:center; color:var(--text-muted); padding:30px; font-style:italic;">Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.</td></tr>`;
        document.getElementById('rangeText').innerText = "Hiển thị 0-0 trong số 0 bản ghi";
        renderPagination(0);
        return;
    }

    const startIdx = (currentPage - 1) * pageSize;
    const endIdx = Math.min(startIdx + pageSize, total);
    document.getElementById('rangeText').innerText = `Hiển thị ${startIdx + 1}-${endIdx} trong số ${total} bản ghi`;

    filteredList.slice(startIdx, endIdx).forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.style.cursor = 'pointer';
        tr.onclick = (e) => {
            if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'I' && !e.target.closest('.icon-btn') && e.target.type !== 'checkbox') {
                showDetailScreen(item.id);
            }
        };
        const hanhVi = item.hanhVi || '';
        tr.innerHTML = `
            <td style="text-align:center;">${startIdx + index + 1}</td>
            <td style="text-align:center;"><strong>${escapeHtml(item.code)}</strong></td>
            <td style="text-align:center;">${escapeHtml(item.maVuViec || '-')}</td>
            <td><strong>${escapeHtml(item.nycName || '(Chưa nhập)')}</strong></td>
            <td>${escapeHtml(victimNameOf(item))}</td>
            <td style="font-size:12px; color:var(--text-muted);">${escapeHtml((item.linhVuc || '').replace("TRONG HOẠT ĐỘNG ", ""))}</td>
            <td style="font-size:12px; color:var(--text-muted);" title="${escapeAttr(hanhVi)}">${escapeHtml(hanhVi.length > 50 ? hanhVi.slice(0, 50) + "..." : hanhVi)}</td>
            <td style="text-align:center;">${escapeHtml(item.date || '')}</td>
            <td style="text-align:center;">${xdHinhThucCellHtml(item)}</td>
            <td>${unitWithTypeHtml(item.rootUnitId, true)}</td>
            <td>${escapeHtml(item.chuTri ? BTNN_WF.userName(item.chuTri) : '--')}</td>
            <td style="text-align:center;">${renderYcbtCodesCell(item)}</td>
            <td style="text-align:center;">${statusCellHtml(item)}</td>
            <td class="action-cell">
                <div class="action-flex">${getActionButtons(item) || '<span class="muted-action">-</span>'}</div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    renderPagination(totalPages);
}

// Lưới danh sách: 05 thao tác cố định theo thứ tự Tiếp nhận | Yêu cầu bổ sung | Từ chối | Cập nhật | Chuyển CQGQBT.
// Thao tác chưa đủ điều kiện thực hiện vẫn hiển thị nhưng mờ (disabled), kèm chú thích lý do.
function getActionButtons(item) {
    // UBND cấp tỉnh (chỉ xem): không có thao tác xử lý; chỉ Ký duyệt / Từ chối hồ sơ được giao ở cấp ký duyệt cuối
    if (readOnlyView || (isXdViewOnly() && !isLeaderMe())) return '';
    // Lãnh đạo: Ký duyệt / Từ chối (tab Chờ xử lý); tab Đã xử lý chỉ xem - luồng ký duyệt không có Thu hồi
    if (isLeaderMe()) {
        const me = getMe();
        // [vt1] Tab Đã xử lý: Ký duyệt / Từ chối hiển thị mờ (SRS: bấm được chỉ tại tab Chờ xử lý); nhãn Ký duyệt ở mọi cấp
        return xdTab !== 'done' && BTNN_WF.canApprove(item, me)
            // Icon chuẩn Ký duyệt / Từ chối trên lưới (dùng chung các phân hệ BTNN): fa-file-signature (accept sign) / fa-ban (delete reject)
            ? `<button class="icon-btn accept sign" data-admin-icon-normalized="1" title="${escapeAttr(BTNN_WF.approveVerb(item))}" onclick="BTNN_LD.openDecision('${escapeAttr(item.code)}','approve', afterXdLeaderAction)"><i class="fa-solid fa-file-signature"></i></button><button class="icon-btn delete reject" data-admin-icon-normalized="1" title="Từ chối" onclick="BTNN_LD.openDecision('${escapeAttr(item.code)}','reject', afterXdLeaderAction)"><i class="fa-solid fa-ban"></i></button>`
            : `<button class="icon-btn accept sign is-disabled" data-admin-icon-normalized="1" title="Ký duyệt - Chỉ khả dụng tại tab Chờ xử lý, khi hồ sơ Chờ duyệt và người dùng là Lãnh đạo được giao ở cấp phê duyệt hiện hành" disabled><i class="fa-solid fa-file-signature"></i></button><button class="icon-btn delete reject is-disabled" data-admin-icon-normalized="1" title="Từ chối - Chỉ khả dụng tại tab Chờ xử lý, khi hồ sơ Chờ duyệt và người dùng là Lãnh đạo được giao ở cấp phê duyệt hiện hành" disabled><i class="fa-solid fa-ban"></i></button>`;
    }
    const owner = isChuTri(item);
    const ACTIONS = {
        accept: { icon: 'fa-solid fa-check-to-slot', cls: 'accept', title: 'Tiếp nhận' },
        update: { icon: 'fa-solid fa-scale-balanced', cls: 'edit', title: 'Tham mưu kết quả' },
        supplement: { icon: 'fa-solid fa-file-circle-question', cls: 'edit', title: 'Yêu cầu bổ sung' },
        ktl: { icon: 'fa-solid fa-ban', cls: 'delete', title: 'Không thụ lý' }
    };
    const on = (key, onclick, title) => `<button class="icon-btn ${ACTIONS[key].cls}" title="${escapeAttr(title || ACTIONS[key].title)}" onclick="${onclick}"><i class="${ACTIONS[key].icon}"></i></button>`;
    const off = (key, title) => `<button class="icon-btn ${ACTIONS[key].cls} is-disabled" title="${escapeAttr(title || (ACTIONS[key].title + ' - Không áp dụng ở trạng thái hiện tại'))}" disabled><i class="${ACTIONS[key].icon}"></i></button>`;
    const notOwner = 'Chỉ cán bộ xử lý được thực hiện';
    const id = item.id;
    const s = item.status;
    const slots = {};
    const act = (key, onclick, title) => { slots[key] = owner ? on(key, onclick, title) : off(key, notOwner); };
    // Yêu cầu bổ sung / Không thụ lý: Chờ tiếp nhận, Bị trả lại (mở Popup Trình ký)
    if ([XD_ST.CHO_TIEP_NHAN, XD_ST.BI_TRA_LAI].includes(s)) {
        act('supplement', `openSignSubmitModal('${id}', '${XD_KIND.YCBS}')`);
        act('ktl', `openSignSubmitModal('${id}', '${XD_KIND.KTL}')`);
    }
    if (s === XD_ST.CHO_TIEP_NHAN) act('accept', `acceptRequest('${id}')`);
    else if (s === XD_ST.YCBS) act('accept', `showFormScreen('${id}', 'supplement')`, 'Bổ sung hồ sơ');
    else if (s === XD_ST.XAC_MINH) {
        act('update', `showProcessScreen('${id}')`);
    } else if (s === XD_ST.BI_TRA_LAI) {
        act('update', `updateReturned('${id}')`, `Cập nhật - ${returnedKindOf(item)}`);
    }
    return ['accept', 'update', 'supplement', 'ktl'].map(k => slots[k] || off(k)).join('');
}
// Khối lịch sử (THÔNG TIN YÊU CẦU BỔ SUNG / LÝ DO BỊ TRẢ LẠI): có nội dung thì hiển thị, rỗng thì ẩn
function renderXdHistoryBlock(id, html) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = html || '';
    el.style.display = html ? 'block' : 'none';
}
// Nội dung trình bị trả lại (dữ liệu cũ không có: Kết quả xác định CQGQBT)
function returnedKindOf(item) {
    const k = item && item.returned && item.returned.kind;
    return [XD_KIND.KQ, XD_KIND.YCBS, XD_KIND.KTL].includes(k) ? k : XD_KIND.KQ;
}
// Cập nhật hồ sơ Bị trả lại theo Nội dung trình bị trả lại: Kết quả -> màn Tham mưu kết quả (Lưu và trình ký); YCBS/KTL -> Popup Trình ký
function updateReturned(id) {
    const item = requestList.find(r => r.id === id);
    if (!item) return;
    const kind = returnedKindOf(item);
    if (kind === XD_KIND.KQ) showProcessScreen(id);
    else openSignSubmitModal(id, kind);
}
function renderPagination(totalPages) {
    const container = document.getElementById('paginationPages');
    container.innerHTML = '';

    if (totalPages <= 1) {
        container.innerHTML = `
            <span class="page-item disabled" title="Đầu">&lt;&lt;</span>
            <span class="page-item disabled" title="Trước">&lt;</span>
            <span class="page-item active">1</span>
            <span class="page-item disabled" title="Sau">&gt;</span>
            <span class="page-item disabled" title="Cuối">&gt;&gt;</span>
        `;
        return;
    }

    // Head and Prev buttons
    const headItem = document.createElement('span');
    headItem.className = 'page-item' + (currentPage === 1 ? ' disabled' : '');
    headItem.innerHTML = '&lt;&lt;';
    headItem.title = "Đầu";
    headItem.onclick = () => { currentPage = 1; renderTable(); };
    container.appendChild(headItem);

    const prevItem = document.createElement('span');
    prevItem.className = 'page-item' + (currentPage === 1 ? ' disabled' : '');
    prevItem.innerHTML = '&lt;';
    prevItem.title = "Trước";
    prevItem.onclick = () => { if (currentPage > 1) { currentPage--; renderTable(); } };
    container.appendChild(prevItem);

    // Page numbers
    for (let i = 1; i <= totalPages; i++) {
        const pageItem = document.createElement('span');
        pageItem.className = 'page-item' + (currentPage === i ? ' active' : '');
        pageItem.innerText = i;
        pageItem.onclick = () => { currentPage = i; renderTable(); };
        container.appendChild(pageItem);
    }

    // Next and Last buttons
    const nextItem = document.createElement('span');
    nextItem.className = 'page-item' + (currentPage === totalPages ? ' disabled' : '');
    nextItem.innerHTML = '&gt;';
    nextItem.title = "Sau";
    nextItem.onclick = () => { if (currentPage < totalPages) { currentPage++; renderTable(); } };
    container.appendChild(nextItem);

    const lastItem = document.createElement('span');
    lastItem.className = 'page-item' + (currentPage === totalPages ? ' disabled' : '');
    lastItem.innerHTML = '&gt;&gt;';
    lastItem.title = "Cuối";
    lastItem.onclick = () => { currentPage = totalPages; renderTable(); };
    container.appendChild(lastItem);
}

// Toast feedback popup
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.className = 'toast-notif';
    toast.classList.add(type);
    toast.querySelector('span').innerText = message;

    // Add icon classes
    const icon = toast.querySelector('i');
    icon.className = 'fa-solid';
    if (type === 'success') icon.classList.add('fa-circle-check');
    else if (type === 'error') icon.classList.add('fa-circle-xmark');
    else icon.classList.add('fa-circle-info');

    toast.classList.add('visible');
    setTimeout(() => {
        toast.classList.remove('visible');
    }, 3000);
}

// Custom Confirmation Modal Helper
let confirmCallback = null;

// Popup Xác nhận dùng chung (cùng giao diện trang Giải quyết YCBT): một giao diện cho mọi bước.
// - Mặc định: icon dấu hỏi màu xanh, nút Hủy bỏ (viền) / Đồng ý (nền xanh), tiêu đề mặc định "Xác nhận".
// - Popup xóa (options.danger, hoặc tiêu đề / nội dung là thao tác xóa, gỡ): icon cảnh báo, tiêu đề và nút Đồng ý màu đỏ, tiêu đề mặc định "Xác nhận xóa".
// - Nhãn nút luôn Hủy bỏ / Đồng ý.
const CFM_XOA = /(^|[\s"'(«])(xóa|gỡ)(?=[\s"'.,?:)»]|$)/i;
function confirmIsDelete(message, options) {
    if (options.danger === true) return true;
    if (options.danger === false) return false;
    return CFM_XOA.test(options.title || '') || CFM_XOA.test(String(message || ''));
}
function showConfirmModal(message, callback, options = {}) {
    const overlay = document.getElementById('customConfirmOverlay');
    document.getElementById('customConfirmMessage').innerText = message;
    confirmCallback = callback;
    const danger = confirmIsDelete(message, options || {});
    const box = overlay.querySelector('.confirm-modal-container');
    if (box) box.classList.toggle('is-danger', danger);
    const icon = document.getElementById('customConfirmIcon');
    if (icon) icon.className = danger ? 'fa-solid fa-circle-exclamation' : 'fa-solid fa-circle-question';

    const titleEl = document.getElementById('customConfirmTitle');
    if (titleEl) titleEl.innerText = (options && options.title) || (danger ? "Xác nhận xóa" : "Xác nhận");

    const btnYes = document.getElementById('customConfirmBtnYes');
    if (btnYes) { btnYes.innerText = "Đồng ý"; btnYes.className = "btn btn-sm cfm-btn cfm-yes"; }
    const btnNo = document.getElementById('customConfirmBtnNo');
    if (btnNo) { btnNo.innerText = "Hủy bỏ"; btnNo.className = "btn btn-sm cfm-btn cfm-no"; }

    overlay.style.display = 'flex';
    setTimeout(() => {
        overlay.classList.add('visible');
    }, 10);
}

function closeConfirmModal(result) {
    const overlay = document.getElementById('customConfirmOverlay');
    overlay.classList.remove('visible');
    setTimeout(() => {
        // Chỉ ẩn khung; giao diện được đặt lại khi mở popup sau (showConfirmModal)
        if (!overlay.classList.contains('visible')) overlay.style.display = 'none';
    }, 200);

    if (result && confirmCallback) {
        confirmCallback();
    }
    confirmCallback = null;
}
// Phím Esc tương đương Click `Hủy bỏ` của popup xác nhận [POPUP-CFM-001]
document.addEventListener('keydown', e => {
    const ov = document.getElementById('customConfirmOverlay');
    if (e.key !== 'Escape' || !ov || !ov.classList.contains('visible')) return;
    e.preventDefault(); e.stopPropagation();
    ov.querySelector('.cfm-no').click();
}, true);


// Bỏ đánh dấu lỗi khi người dùng nhập/chọn lại giá trị cho trường bắt buộc
['input', 'change'].forEach(evt => document.addEventListener(evt, function (event) {
    const el = event.target;
    if (!el || !el.classList || !el.classList.contains('is-invalid') || !String(el.value || '').trim()) return;
    el.classList.remove('is-invalid');
    const group = el.closest('.form-group');
    const err = group ? group.querySelector('.error-message') : null;
    if (err) err.style.display = 'none';
}));








// ---------------- Popup dùng chung ----------------
function openXdModal(id) {
    const modal = document.getElementById(id);
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('visible'), 10);
}

function closeXdModal(id) {
    const modal = document.getElementById(id);
    modal.classList.remove('visible');
    setTimeout(() => { modal.style.display = 'none'; }, 200);
}

// Khối tóm tắt hồ sơ trong Popup Trình ký
function approvalSummaryHtml(item, kind) {
    const agency = kind === XD_KIND.KQ ? BTNN_WF.xdTargetUnitId(item) : '';
    return `<div style="font-weight: 700; color: #1e3a8a; margin-bottom: 8px; font-size: 13px; text-transform: uppercase;">
        <i class="fa-solid fa-file-lines"></i> Tóm tắt hồ sơ yêu cầu
    </div>
    <div class="wf-summary-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px 16px;">
        <div><span style="color:#64748b;">Mã hồ sơ:</span> <b style="color:#1e3a8a;">${escapeHtml(item.code || '--')}</b></div>
        <div><span style="color:#64748b;">Mã vụ việc:</span> <b>${escapeHtml(item.maVuViec || '--')}</b></div>
        <div><span style="color:#64748b;">Tên cá nhân/Tổ chức yêu cầu:</span> <b style="color:#1e3a8a;">${escapeHtml(item.nycName || '--')}</b></div>
        <div><span style="color:#64748b;">Ngày tiếp nhận:</span> <b>${escapeHtml(item.date || item.receivedAt || '--')}</b></div>
        <div><span style="color:#64748b;">Trạng thái:</span> ${statusCellHtml(item)}</div>
        <div><span style="color:#64748b;">Cán bộ xử lý:</span> <b>${escapeHtml(item.chuTri ? BTNN_WF.userName(item.chuTri) : '--')}</b></div>
        ${(item.phoiHop || []).length ? `<div><span style="color:#64748b;">Cán bộ phối hợp:</span> <b>${escapeHtml(item.phoiHop.map(BTNN_WF.userName).join(', '))}</b></div>` : ''}
        <div><span style="color:#64748b;">Đơn vị tiếp nhận:</span> <b>${unitWithTypeHtml(item.rootUnitId)}</b></div>
        ${kind === XD_KIND.KQ ? `<div><span style="color:#64748b;">Cơ quan giải quyết bồi thường:</span> <b style="color:#0f766e;">${escapeHtml(agency ? BTNN_WF.unitName(agency) : (item.procTargetAgency || '--'))}</b></div>` : ''}
    </div>`;
}

// Ô "Lãnh đạo phê duyệt": nhóm lãnh đạo của cấp phê duyệt đầu tiên (luồng Xác định CQGQBT - Bộ Tư pháp / Sở Tư pháp)
function fillLeaderSelect(selectId, item) {
    const sel = document.getElementById(selectId);
    const leaders = BTNN_WF.firstLevelLeaders(item);
    sel.innerHTML = leaders.length
        ? '<option value="">-- Chọn Lãnh đạo phê duyệt --</option>' + leaders.map(id => `<option value="${escapeAttr(id)}">${escapeHtml(BTNN_WF.userLabel(id))}</option>`).join('')
        : '<option value="">Cấp phê duyệt đầu tiên chưa có tài khoản thuộc Nhóm Lãnh đạo</option>';
    sel.disabled = !leaders.length;
    sel.value = leaders.length === 1 ? leaders[0] : '';
    return leaders;
}

// Dòng "Luồng phê duyệt" (chỉ đọc, một dòng) đặt ngay dưới ô "Lãnh đạo phê duyệt"
function approvalPathHtml(item) {
    return BTNN_WF.approvalPathLineHtml(item)
        || '<div class="wf-path-line" style="font-size:12.5px; color:#b91c1c; margin:4px 0 0;"><b>Luồng phê duyệt:</b> Chưa xác định được cấp phê duyệt.</div>';
}

// Sau khi trình thành công: tải lại danh sách, giữ màn hình đang mở
function afterSubmitted(code, message) {
    reloadRequestList();
    showToast(message, 'success');
    const fresh = requestList.find(r => r.code === code);
    const detailScreen = document.getElementById('screenDetail');
    if (fresh && detailScreen && detailScreen.style.display !== 'none') showDetailScreen(fresh.id);
    else if (document.getElementById('screenList').style.display !== 'none') filterData();
    else showListScreen();
}

// ---------------- Popup Trình ký (dùng chung 03 Nội dung trình: Kết quả xác định CQGQBT / Yêu cầu bổ sung / Không thụ lý) ----------------
// Bước 1: Soạn thông tin & Chọn lãnh đạo (2 cấp); Bước 2 (chỉ Ký số): Định vị chữ ký Lãnh đạo Phòng & Lãnh đạo Đơn vị (02 hộp chữ ký)
const XS_META = {
    [XD_KIND.KQ]: { title: 'TRÌNH KÝ THAM MƯU KẾT QUẢ XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG', reasonLabel: '', docTitle: 'VỀ VIỆC XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG', icon: 'fa-scale-balanced', content: 'Kính trình Lãnh đạo xem xét, ký duyệt văn bản về việc xác định cơ quan giải quyết bồi thường.' },
    [XD_KIND.YCBS]: { title: 'TRÌNH KÝ YÊU CẦU BỔ SUNG HỒ SƠ', reasonLabel: 'Nội dung yêu cầu bổ sung', docTitle: 'VỀ VIỆC YÊU CẦU BỔ SUNG HỒ SƠ', icon: 'fa-file-circle-question', content: 'Kính trình Lãnh đạo xem xét, ký duyệt văn bản về việc yêu cầu bổ sung hồ sơ.' },
    [XD_KIND.KTL]: { title: 'TRÌNH KÝ KHÔNG THỤ LÝ HỒ SƠ', reasonLabel: 'Lý do không thụ lý', docTitle: 'VỀ VIỆC KHÔNG THỤ LÝ YÊU CẦU XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG', icon: 'fa-ban', content: 'Kính trình Lãnh đạo xem xét, ký duyệt văn bản về việc không thụ lý yêu cầu xác định cơ quan giải quyết bồi thường.' }
};

let xsState = {
    id: '',
    kind: '',
    method: 'Ký số',
    file: '',
    step: 1,
    enableRoomSig: true,
    sigCoords: {
        room: { x: 60, y: 860, w: 220, h: 90 },
        agency: { x: 480, y: 860, w: 245, h: 110 }
    }
};

// Ô chọn Lãnh đạo các cấp của luồng phê duyệt: Lãnh đạo Phòng duyệt = Nhóm lãnh đạo cấp 1, Lãnh đạo Đơn vị ký số = Nhóm lãnh đạo cấp cuối
// prevAssignees: Lãnh đạo đã chọn lần trình trước (hồ sơ Bị trả lại trình lại)
function fillTwoLeaderSelects(item, prevAssignees) {
    const selRoom = document.getElementById('xsOfficerRoomSelect');
    const selAgency = document.getElementById('xsOfficerAgencySelect');
    if (!selRoom || !selAgency) return;

    const path = item ? BTNN_WF.computeApprovalPath(item) : [];
    const prev = Array.isArray(prevAssignees) ? prevAssignees : [];
    let roomLeaders = [];
    let agencyLeaders = [];

    if (path.length >= 2) {
        roomLeaders = BTNN_WF.getLeaders(path[0], BTNN_WF.flowTypeOf(item));
        agencyLeaders = BTNN_WF.getLeaders(path[path.length - 1], BTNN_WF.flowTypeOf(item));
    } else if (path.length === 1) {
        agencyLeaders = BTNN_WF.getLeaders(path[0], BTNN_WF.flowTypeOf(item));
    }
    // Luồng 01 cấp: chỉ chọn Lãnh đạo Đơn vị ký số
    const roomGroup = document.getElementById('xsOfficerRoomGroup');
    if (roomGroup) roomGroup.style.display = path.length === 1 ? 'none' : '';
    const roomCard = document.getElementById('xsPanelRoomCard');
    if (roomCard) roomCard.style.display = path.length === 1 ? 'none' : '';
    const unitEl = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };
    if (path.length) { unitEl('xsPanelRoomUnit', 'Cấp 1 - ' + BTNN_WF.unitName(path[0])); unitEl('xsPanelAgencyUnit', 'Cấp ' + path.length + ' - ' + BTNN_WF.unitName(path[path.length - 1])); }
    // Nhãn "Ký nháy": chỉ hiển thị khi cấp đó được cấu hình Ký nháy tại Cấu hình luồng xử lý
    const knBadge = (id, unitId) => { const el = document.getElementById(id); if (el) el.style.display = unitId && BTNN_WF.isKyNhayUnit && BTNN_WF.isKyNhayUnit(unitId, BTNN_WF.flowTypeOf(item)) ? '' : 'none'; };
    knBadge('xsRoomKyNhayBadge', path.length >= 2 ? path[0] : '');
    knBadge('xsAgencyKyNhayBadge', path.length ? path[path.length - 1] : '');
    knBadge('xsSigRoomKyNhay', path.length >= 2 ? path[0] : '');
    knBadge('xsSigAgencyKyNhay', path.length ? path[path.length - 1] : '');
    const pick = (list, wanted) => (wanted && list.includes(wanted) ? wanted : list[0]);

    if (roomLeaders.length) {
        selRoom.innerHTML = '<option value="">-- Chọn Lãnh đạo Phòng duyệt --</option>' +
            roomLeaders.map(id => `<option value="${escapeAttr(id)}">${escapeHtml(BTNN_WF.userLabel(id))}</option>`).join('');
        selRoom.value = pick(roomLeaders, prev[0]);
    } else if (path.length === 1) {
        selRoom.innerHTML = '';
    } else {
        selRoom.innerHTML = `
            <option value="">-- Chọn Lãnh đạo Phòng duyệt --</option>
            <option value="Trần Văn Hùng" selected>Trần Văn Hùng - Trưởng phòng Nghiệp vụ BTNN</option>
            <option value="Nguyễn Thị Mai">Nguyễn Thị Mai - Phó Trưởng phòng Nghiệp vụ BTNN</option>
        `;
        selRoom.value = 'Trần Văn Hùng';
    }

    if (agencyLeaders.length) {
        selAgency.innerHTML = '<option value="">-- Chọn Lãnh đạo Đơn vị ký số --</option>' +
            agencyLeaders.map(id => `<option value="${escapeAttr(id)}">${escapeHtml(BTNN_WF.userLabel(id))}</option>`).join('');
        selAgency.value = pick(agencyLeaders, prev[path.length - 1]);
    } else {
        selAgency.innerHTML = `
            <option value="">-- Chọn Lãnh đạo Đơn vị ký số --</option>
            <option value="Lê Hoàng Nam" selected>Lê Hoàng Nam - Cục trưởng</option>
            <option value="Vũ Thu Trang">Vũ Thu Trang - Phó Cục trưởng</option>
        `;
        selAgency.value = 'Lê Hoàng Nam';
    }
    xsRenderMidLevels(item, path, prev);
}

// Cấp trung gian (Cấp 2 .. Cấp n-1): mỗi cấp 01 thẻ "Cấp [n] - [Đơn vị]" (chọn Lãnh đạo, Đặt chữ ký) và 01 ô ký trên văn bản; khóa ô ký 'l[chỉ số cấp]'
function xsMidKeys() { return (xsState.mids || []).map(i => ['l' + i, 'L' + i, i]); }
function xsLevelKeys() { return [['room', 'Room', 0]].concat(xsMidKeys(), [['agency', 'Agency', -1]]); }
function xsMidDefault(i) { return { x: 290, y: 860 + (i - 1) * 105, w: 180, h: 90 }; }
function xsRenderMidLevels(item, path, prev) {
    const ft = item ? BTNN_WF.flowTypeOf(item) : undefined;
    const mids = path.length > 2 ? path.slice(1, -1).map((u, k) => k + 1) : [];
    xsState.mids = mids;
    if (!xsState.sigCoords) xsState.sigCoords = {};
    const agencyCard = document.getElementById('xsPanelAgencyCard');
    let wrap = document.getElementById('xsPanelMidCards');
    if (!wrap && agencyCard) {
        wrap = document.createElement('div');
        wrap.id = 'xsPanelMidCards';
        wrap.style.cssText = 'display:flex; flex-direction:column; gap:12px;';
        agencyCard.parentNode.insertBefore(wrap, agencyCard);
    }
    const agencyBox = document.getElementById('xsSigBoxAgency');
    const page = agencyBox ? agencyBox.parentNode : null;
    if (page) page.querySelectorAll('.xs-mid-sig').forEach(b => b.remove());
    if (!wrap) return;
    wrap.style.display = mids.length ? 'flex' : 'none';
    wrap.innerHTML = mids.map(i => {
        const u = path[i];
        const d = xsMidDefault(i);
        const kn = BTNN_WF.isKyNhayUnit && BTNN_WF.isKyNhayUnit(u, ft);
        return `<div id="xsPanelL${i}Card" style="background:#fff; border:1px solid #c7d2fe; border-left:4px solid #4f46e5; border-radius:8px; padding:12px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
                <span style="font-size:12.5px; font-weight:700; color:#4338ca;">${escapeHtml('Cấp ' + (i + 1) + ' - ' + BTNN_WF.unitName(u))}</span>
                <span class="badge" style="${kn ? '' : 'display:none; '}background:#dbeafe; color:#1e40af; font-size:10.5px; white-space:nowrap;">Ký nháy</span>
            </div>
            <div class="form-group" style="margin-bottom:8px;">
                <select id="xsOfficerL${i}Select" class="form-control" style="font-size:13px;" onchange="xsSyncLeaderNames(); this.classList.remove('is-invalid'); this.nextElementSibling.style.display = 'none';"></select>
                <div class="error-message">Đây là trường bắt buộc</div>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="xsBtnPlaceL${i}" onclick="xsPlaceLevel('l${i}')" style="font-size:12px;"><i class="fa-solid fa-signature"></i> Đặt chữ ký</button>
            <div id="xsPlaceL${i}Err" class="error-message">Chưa đặt chữ ký</div>
            <div id="xsPanelL${i}Ctrls" style="display:none;">
                <div style="font-size:11px; color:#94a3b8; margin-bottom:6px;" id="xsPanelL${i}Coord">Trang 1</div>
                <div style="display:flex; gap:4px; align-items:center;">
                    <button type="button" class="btn btn-secondary btn-sm xs-mini" onclick="xsResizeSigBox('l${i}', 160, 75)">Nhỏ</button>
                    <button type="button" class="btn btn-secondary btn-sm xs-mini" onclick="xsResizeSigBox('l${i}', 180, 90)">Vừa</button>
                    <button type="button" class="btn btn-secondary btn-sm xs-mini" onclick="xsResizeSigBox('l${i}', 240, 110)">Lớn</button>
                    <button type="button" class="btn btn-secondary btn-sm xs-mini" onclick="xsPlaceSigBox('l${i}', ${d.x}, ${d.y})"><i class="fa-solid fa-rotate-left"></i> Đặt lại</button>
                </div>
            </div>
        </div>`;
    }).join('');
    mids.forEach(i => {
        const leaders = BTNN_WF.getLeaders(path[i], ft);
        const sel = document.getElementById('xsOfficerL' + i + 'Select');
        sel.innerHTML = '<option value="">-- Chọn Lãnh đạo --</option>' + leaders.map(id => `<option value="${escapeAttr(id)}">${escapeHtml(BTNN_WF.userLabel(id))}</option>`).join('');
        sel.value = prev && prev[i] && leaders.includes(prev[i]) ? prev[i] : (leaders[0] || '');
        if (!xsState.sigCoords['l' + i]) xsState.sigCoords['l' + i] = xsMidDefault(i);
        if (!page) return;
        const box = document.createElement('div');
        box.id = 'xsSigBoxL' + i;
        box.className = 'sig-drag-box xs-mid-sig';
        box.style.cssText = 'display:none; border:2px dashed #4f46e5; background:rgba(238, 242, 255, 0.94); box-shadow:0 4px 12px rgba(79,70,229,0.18);';
        const kn = BTNN_WF.isKyNhayUnit && BTNN_WF.isKyNhayUnit(path[i], ft);
        box.innerHTML = `<div style="display:flex; justify-content:space-between; align-items:center;">
                <span></span>
                <span class="badge" style="${kn ? '' : 'display:none; '}background:#dbeafe; color:#1e40af; font-size:9.5px; padding:1px 5px;">Ký nháy</span>
            </div>
            <div style="text-align:center; font-weight:700; color:#1e293b; font-size:12px;" id="xsSigBoxL${i}Officer"></div>
            <div style="display:flex; justify-content:space-between; font-size:10px; color:#64748b;">
                <span>Tọa độ</span>
                <span id="xsCoordL${i}Label"></span>
            </div>
            <div class="sig-resize-handle" data-target="l${i}" title="Kéo chuột để co giãn khung chữ ký"><i class="fa-solid fa-up-right-and-down-left-from-center"></i></div>`;
        page.appendChild(box);
    });
}

function openSignSubmitModal(id, kind) {
    const item = requestList.find(r => r.id === id);
    if (!item || !isChuTri(item)) return;
    const allowed = kind === XD_KIND.KQ
        ? [XD_ST.XAC_MINH, XD_ST.BI_TRA_LAI]
        : [XD_ST.CHO_TIEP_NHAN, XD_ST.BI_TRA_LAI];
    if (!allowed.includes(item.status)) { showToast(`Trạng thái [${item.status}] không cho phép trình ký ${kind}.`, 'error'); return; }
    // Kết quả xác định CQGQBT: kiểm tra theo dữ liệu đang nhập tại MH03 (chưa lưu vào hồ sơ)
    const kqView = kind === XD_KIND.KQ ? xdProcView(item) : item;
    if (kind === XD_KIND.KQ) {
        if (!(kqView.procBasis && BTNN_WF.xdTargetUnitId(kqView) && kqView.procReason)) {
            showToast(`Hồ sơ ${item.code} chưa có kết quả xác định CQGQBT. Vui lòng Tham mưu kết quả xác định CQGQBT trước khi trình ký.`, 'info');
            return;
        }
        if (!BTNN_WF.xdTargetConfigured(kqView)) { showToast(BTNN_WF.xdTargetNotConfiguredMsg(kqView), 'error'); return; }
    }
    const meta = XS_META[kind];
    const prev = item.status === XD_ST.BI_TRA_LAI && returnedKindOf(item) === kind && item.approval && item.approval.kind === kind ? item.approval : null;
    const prevSd = prev && prev.signDoc;
    xsState = {
        id,
        kind,
        method: prevSd ? prevSd.method : 'Ký số',
        file: prevSd ? prevSd.file : (kqView.procDecisionFile || ''),
        step: 1,
        enableRoomSig: prevSd && prevSd.enableRoomSig !== undefined ? prevSd.enableRoomSig : true,
        sigCoords: prevSd && prevSd.sigCoords ? JSON.parse(JSON.stringify(prevSd.sigCoords)) : {
            room: { x: 60, y: 860, w: 220, h: 90 },
            agency: { x: 480, y: 860, w: 245, h: 110 }
        }
    };
    clearValidation();
    document.getElementById('xsTitle').textContent = meta.title;
    document.getElementById('xsTitleIcon').className = `fa-solid ${meta.icon}`;

    const reasonGroup = document.getElementById('xsReasonGroup');
    if (reasonGroup) {
        reasonGroup.style.display = meta.reasonLabel ? '' : 'none';
        document.getElementById('xsReasonLabel').innerHTML = `${meta.reasonLabel}<span class="required">*</span>`;
        document.getElementById('xsReason').value = prev ? (prev.reason || '') : '';
    }

    const contentEl = document.getElementById('xsContent');
    // Nội dung trình: trình lần đầu theo câu mặc định của Loại trình; Bị trả lại theo lần trình trước
    if (contentEl) contentEl.value = prev ? (prev.content || meta.content) : meta.content;

    document.querySelectorAll('input[name="xsMethod"]').forEach(r => { r.checked = r.value === xsState.method; });

    // Bị trả lại: nạp lại Lãnh đạo các cấp đã chọn lần trình trước
    fillTwoLeaderSelects(item, item.status === XD_ST.BI_TRA_LAI && item.approval ? item.approval.assignees : null);

    const chkRoom = document.getElementById('xsEnableRoomSig');
    // Trình lại: các cấp đã đặt ô ký lần trình trước giữ nguyên vị trí
    xsState.placed = {};
    if (prevSd && prevSd.sigCoords) xsLevelKeys().forEach(([k]) => { if (prevSd.sigCoords[k]) xsState.placed[k] = true; });
    if (chkRoom) chkRoom.checked = xsState.enableRoomSig;
    xsToggleRoomSig(xsState.enableRoomSig);

    // Khối LÝ DO BỊ TRẢ LẠI: hiển thị trên form trình ký nếu hồ sơ đang bị trả lại hoặc từng bị trả lại
    renderXdHistoryBlock('xsReturnedAlertBlock', BTNN_WF.renderXdReturnHistoryHtml(item));

    // Trình lại: tệp văn bản trình ký đã tải lên lần trước (mở xem lại được) và Tài liệu ban hành kèm theo / Tài liệu không ban hành kèm theo
    if (prevSd && prevSd.fileKeepId) {
        xsState.fileKeepId = prevSd.fileKeepId;
        xsState.fileObj = (typeof tlktBlob === 'function' && tlktBlob(prevSd.fileKeepId)) || null;
        xsState.fileSize = prevSd.fileSize || '';
        xsState.fileNote = prevSd.fileNote || '';
    }
    // Tài liệu ban hành kèm theo / Tài liệu không ban hành kèm theo (mọi Loại trình; không bắt buộc). Trình lại: nạp đúng 02 khối lần trước;
    // Kết quả xác định CQGQBT trình lần đầu: khối ban hành kèm theo nạp sẵn bảng Tài liệu đính kèm tại MH03 (chuyển cùng hồ sơ sang CQGQBT)
    const xsPrevDocs = prevSd && Array.isArray(prevSd.attachments) ? prevSd.attachments : (kind === XD_KIND.KQ ? (kqView.procDocs || []).filter(d => d && (d.name || d.file)).map(d => ({ name: d.name || d.file, file: d.file ? { id: d.fileId || '', name: d.file } : null, scope: 'issued' })) : []);
    if (typeof tlktMount === 'function') tlktMount('xs', 'xsTlkt', { required: false, rows: xsPrevDocs, secClass: 'xs-sec', titleClass: 'xs-sec-title' });
    xsRenderFile();
    xsApplyMethod();
    xsShowStep(1);
    openXdModal('signSubmitModal');
}

function closeSignSubmitModal() {
    xsCancelConvert();
    const id = xsState.id;
    const kind = xsState.kind;
    closeXdModal('signSubmitModal');
    if (kind === XD_KIND.KQ && id) {
        showProcessScreen(id);
    }
}

// Hình thức ký: Ký số trên hệ thống (mặc định, 02 bước) / Ký ngoài (tải lên văn bản PDF đã ký & đóng dấu, 01 bước)
function xsSetMethod(method) {
    xsState.method = method;
    xsCancelConvert();
    if (method === 'Ký ngoài' && xsState.file && !/\.pdf$/i.test(xsState.file)) {
        xsState.file = '';
        xsState.fileObj = null;
    }
    xsRenderFile();
    xsApplyMethod();
}

function xsApplyMethod() {
    const online = xsState.method !== 'Ký ngoài';
    // Stepper 2 bước chỉ hiển thị khi Ký số; Ký ngoài thu gọn (ẩn hẳn)
    const stepper = document.getElementById('xsStepperBar');
    if (stepper) { stepper.style.display = 'flex'; stepper.classList.toggle('is-collapsed', !online); stepper.setAttribute('aria-hidden', online ? 'false' : 'true'); }
    // Thẻ Hình thức ký
    [['xsCardOn', online], ['xsCardOff', !online]].forEach(([id, on]) => {
        const card = document.getElementById(id); if (!card) return;
        card.classList.toggle('active', on);
        const ico = card.querySelector('.xs-sign-card-check i'); if (ico) ico.className = on ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle';
    });
    const errEl = document.getElementById('xsFileError');
    if (errEl) errEl.textContent = online ? 'Đây là trường bắt buộc' : XS_OFF_FILE_MSG;
    const note = document.getElementById('xsOffStatusNote');
    if (note) {
        note.style.display = online ? 'none' : '';
        note.innerHTML = `<i class="fa-solid fa-circle-info"></i> Khi bấm <strong>Ban hành văn bản</strong>, văn bản được ban hành trực tiếp (không qua bước duyệt của Lãnh đạo trên hệ thống) và ${xsOffTargetText()}.`;
    }

    const contentGroup = document.getElementById('xsContentGroup');
    if (contentGroup) contentGroup.style.display = online ? 'block' : 'none';
    // Ký số: 02 khối Tài liệu ban hành kèm theo / không ban hành kèm theo; Ký ngoài: chỉ khối Tài liệu ban hành kèm theo
    if (typeof tlktShow === 'function') tlktShow('xs', online);

    const approvalSec = document.getElementById('xsApprovalSection');
    if (approvalSec) approvalSec.style.display = online ? 'block' : 'none';

    document.getElementById('xsFileTitle').innerHTML = online
        ? '<i class="fa-solid fa-file-signature"></i> Tệp văn bản trình ký<span class="xs-req">*</span>'
        : '<i class="fa-solid fa-file-pdf"></i> Tệp văn bản đã ký &amp; đóng dấu<span class="xs-req">*</span>';
    document.getElementById('xsFileInput').accept = online ? '.pdf,.doc,.docx' : '.pdf';
    xsRenderFile();
    xsShowStep(xsState.step === 2 && online ? 2 : 1);
}

const XS_OFF_FILE_MSG = 'Vui lòng tải lên tệp văn bản PDF đã ký và đóng dấu.';
const XS_MAX_BYTES = 50 * 1024 * 1024;
// Trạng thái đích khi ban hành văn bản Ký ngoài theo Nội dung trình
function xsOffTargetText() {
    if (xsState.kind === XD_KIND.KQ) return 'hồ sơ chuyển sang trạng thái <strong>Đã chuyển CQGQBT</strong>, hệ thống tự động chuyển hồ sơ đến Cơ quan giải quyết bồi thường đã xác định';
    if (xsState.kind === XD_KIND.YCBS) return 'hồ sơ chuyển sang trạng thái <strong>Yêu cầu bổ sung</strong>';
    return 'hồ sơ chuyển sang trạng thái <strong>Không thụ lý</strong>';
}
// Popup xác nhận Ban hành văn bản (Ký ngoài): popup Xác nhận dùng chung (icon dấu hỏi, nút Hủy bỏ / Đồng ý), nằm trên Popup Trình ký
function xsConfirmIssue(message, onOk) {
    const ov = document.getElementById('customConfirmOverlay');
    const prevZ = ov ? ov.style.zIndex : '';
    const restore = () => { if (ov) ov.style.zIndex = prevZ; };
    const noBtn = document.getElementById('customConfirmBtnNo');
    showConfirmModal(message, () => { restore(); onOk(); }, { title: 'Xác nhận ban hành văn bản', danger: false });
    if (ov) ov.style.zIndex = '10050';
    if (noBtn) noBtn.addEventListener('click', restore, { once: true });
}
function xsFmtSize(b) { return b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(0.1, b / 1024).toFixed(1) + ' KB'; }
// Khóa nút Tiếp tục khi đang chuyển đổi .doc/.docx sang PDF
function xsSetBusy(busy) {
    const btn = document.getElementById('xsBtnNext'); if (!btn) return;
    btn.disabled = !!busy; btn.style.opacity = busy ? '0.55' : ''; btn.style.cursor = busy ? 'not-allowed' : '';
    btn.title = busy ? 'Đang chuyển đổi tệp sang PDF, vui lòng chờ' : '';
}
function xsCancelConvert() { xsState.converting = false; xsState.convToken = (xsState.convToken || 0) + 1; xsSetBusy(false); }
function xsDragOver(e) { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; e.currentTarget.classList.add('drag-over'); }
function xsDragLeave(e) { e.currentTarget.classList.remove('drag-over'); }
function xsDropFile(e) {
    e.preventDefault(); e.currentTarget.classList.remove('drag-over');
    const files = e.dataTransfer && e.dataTransfer.files;
    if (files && files.length) xsUploadFile({ files: [files[0]], value: '' });
}

// Ký số: đính tệp văn bản trình ký (.pdf, .doc, .docx; .doc/.docx chuyển đổi sang PDF); Ký ngoài: chỉ .pdf
function xsUploadFile(input) {
    const f = input.files && input.files[0];
    input.value = '';
    if (!f) return;
    const offline = xsState.method === 'Ký ngoài';
    const errEl = document.getElementById('xsFileError');
    const okExt = offline ? /\.pdf$/i.test(f.name) : /\.(pdf|docx?)$/i.test(f.name);
    const msg = !okExt ? `Tệp không đúng định dạng. Chỉ chấp nhận ${offline ? '.pdf' : '.pdf, .doc, .docx'}.` : (f.size > XS_MAX_BYTES ? 'Tệp vượt quá dung lượng cho phép (tối đa 50MB).' : '');
    if (msg) {
        if (errEl) { errEl.textContent = msg; errEl.style.display = 'block'; }
        showToast(msg, 'error');
        return;
    }
    if (errEl) { errEl.textContent = offline ? XS_OFF_FILE_MSG : 'Đây là trường bắt buộc'; errEl.style.display = 'none'; }
    const size = xsFmtSize(f.size);
    if (!offline && /\.docx?$/i.test(f.name)) {
        xsState.file = ''; xsState.fileObj = null; xsState.converting = true;
        const token = xsState.convToken = (xsState.convToken || 0) + 1;
        xsSetBusy(true); xsRenderFile();
        setTimeout(() => {
            if (!xsState.converting || xsState.convToken !== token) return;
            xsState.converting = false; xsSetBusy(false);
            xsState.file = f.name.replace(/\.docx?$/i, '.pdf');
            xsState.fileObj = f; xsState.fileSize = size; xsState.fileNote = 'Đã chuyển đổi từ ' + f.name;
            xsRenderFile();
        }, 1200);
        return;
    }
    xsState.file = f.name;
    xsState.fileObj = f; xsState.fileSize = size; xsState.fileNote = '';
    xsRenderFile();
}

// Xóa: gỡ tệp ngay (không hỏi xác nhận), hiển thị lại vùng kéo thả
function xsRemoveFile() {
    if (!xsState.file) return;
    xsCancelConvert();
    xsState.file = ''; xsState.fileObj = null;
    xsRenderFile();
}

// Xem file: mở chính tệp đã tải lên tại tab mới (tệp của lần trình trước không có nội dung: mở trang xem tên tệp)
function xsViewFile() {
    const f = xsState.fileObj;
    if (f && window.URL && URL.createObjectURL) {
        if (!xsState.fileUrl || xsState.fileUrlFor !== f) { xsState.fileUrl = URL.createObjectURL(f); xsState.fileUrlFor = f; }
        window.open(xsState.fileUrl, '_blank');
        return;
    }
    if (xsState.fileKeepId && typeof tlktOpenFile === 'function') { tlktOpenFile({ id: xsState.fileKeepId, name: xsState.file }); return; }
    previewNamedFile(xsState.file);
}

// Vùng kéo thả (chưa có tệp) / đang chuyển đổi sang PDF / File Card (đã có tệp)
function xsRenderFile() {
    const area = document.getElementById('xsFileArea');
    const errEl = document.getElementById('xsFileError');
    if (!area) return;
    const offline = xsState.method === 'Ký ngoài';
    if (xsState.converting) {
        area.innerHTML = '<div class="xs-converting"><span class="xs-spinner"></span> Đang chuyển đổi sang PDF...</div>';
        return;
    }
    if (!xsState.file) {
        area.innerHTML = `<div class="xs-drop" id="xsDrop" tabindex="0" role="button" onclick="document.getElementById('xsFileInput').click()" onkeydown="if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); this.click(); }" ondragover="xsDragOver(event)" ondragleave="xsDragLeave(event)" ondrop="xsDropFile(event)">
            <i class="fa-solid fa-cloud-arrow-up xs-drop-ico"></i>
            <div class="xs-drop-main">${offline ? 'Kéo thả tệp PDF đã ký &amp; đóng dấu vào đây, hoặc bấm <a>Tải file</a>' : 'Kéo thả tệp vào đây hoặc <a>Chọn tệp từ máy</a>'}</div>
            <div class="xs-drop-sub">${offline ? '(Chỉ chấp nhận .pdf, tối đa 50MB)' : 'Chấp nhận tệp .pdf, .doc, .docx (tối đa 50MB)'}</div>
        </div>`;
        return;
    }
    const isPdf = /\.pdf$/i.test(xsState.file);
    const meta = [xsState.fileObj ? xsState.fileSize : '', xsState.fileObj ? xsState.fileNote : ''].filter(Boolean).join(' · ');
    area.innerHTML = `<div class="xs-fcard"><i class="fa-solid ${isPdf ? 'fa-file-pdf pdf' : 'fa-file-word word'} xs-fcard-ico"></i><div class="xs-fcard-info"><div class="xs-fcard-name">${escapeHtml(xsState.file)}</div><div class="xs-fcard-meta">${escapeHtml(meta || (offline ? 'Văn bản đã ký ngoài hệ thống & đóng dấu' : 'Văn bản trình Lãnh đạo ký số trên hệ thống'))}</div></div><div class="xs-fcard-btns"><button type="button" class="btn btn-secondary btn-sm" onclick="xsViewFile()"><i class="fa-solid fa-eye"></i> Xem file</button><button type="button" class="btn btn-secondary btn-sm" style="color:#dc2626;" onclick="xsRemoveFile()"><i class="fa-solid fa-trash"></i> Xóa</button></div></div>`;
    if (errEl) errEl.style.display = 'none';
}

// Kiểm tra Bước 1; trả về dữ liệu trình hoặc null
function xsCollect() {
    clearValidation();
    let firstInvalid = null;
    const kind = xsState.kind;

    if (!xsState.file) {
        const fileErr = document.getElementById('xsFileError');
        if (fileErr) { fileErr.textContent = xsState.method === 'Ký ngoài' ? XS_OFF_FILE_MSG : 'Đây là trường bắt buộc'; fileErr.style.display = 'block'; }
        const dz = document.getElementById('xsDrop'); if (dz) dz.classList.add('is-error');
        if (!firstInvalid) firstInvalid = document.getElementById('xsFileBox');
    }

    if (xsState.method === 'Ký ngoài') {
        // Ký ngoài: vẫn kiểm tra và lưu Nội dung yêu cầu bổ sung / Lý do không thụ lý (hiển thị tại khối Thông tin yêu cầu bổ sung / Không thụ lý)
        const offReasonEl = document.getElementById('xsReason');
        const offReason = offReasonEl ? offReasonEl.value.trim() : '';
        if (XS_META[kind].reasonLabel && !offReason) firstInvalid = markInvalid(offReasonEl, firstInvalid);
        if (firstInvalid) {
            // [r6] Lỗi hiển thị tại ô / dưới vùng kéo thả, không toast
            if (firstInvalid.scrollIntoView) firstInvalid.scrollIntoView({ block: 'center' });
            return null;
        }
        return { kind, method: 'Ký ngoài', reason: offReason };
    }

    // Ký số: validate Reason (nếu có nhãn lý do)
    const reasonEl = document.getElementById('xsReason');
    const reason = reasonEl ? reasonEl.value.trim() : '';
    if (XS_META[kind].reasonLabel && !reason) {
        firstInvalid = markInvalid(reasonEl, firstInvalid);
    }

    // Nội dung trình (xsContent) - bắt buộc, kiểm khi Trình Lãnh đạo (Bước 2)
    const contentEl = document.getElementById('xsContent');
    const content = contentEl ? contentEl.value.trim() : '';
    if (contentEl && !content && !xsState.skipLeaders) {
        firstInvalid = markInvalid(contentEl, firstInvalid);
    }

    // Lãnh đạo Phòng
    const roomEl = document.getElementById('xsOfficerRoomSelect');
    const roomOn = !!roomEl && !xsState.skipLeaders && document.getElementById('xsOfficerRoomGroup').style.display !== 'none';
    const roomLeader = roomOn ? roomEl.value : '';
    if (roomOn && !roomLeader) {
        firstInvalid = markInvalid(roomEl, firstInvalid);
    }

    // Lãnh đạo cấp trung gian (bắt buộc từng cấp)
    const midLeaders = {};
    if (!xsState.skipLeaders) xsMidKeys().forEach(([, K, i]) => {
        const s = document.getElementById('xsOfficer' + K + 'Select');
        midLeaders[i] = s ? s.value : '';
        if (s && !s.value) firstInvalid = markInvalid(s, firstInvalid);
    });

    // Lãnh đạo Đơn vị
    const agencyEl = xsState.skipLeaders ? null : document.getElementById('xsOfficerAgencySelect');
    const agencyLeader = agencyEl ? agencyEl.value : '';
    if (agencyEl && !agencyLeader) {
        firstInvalid = markInvalid(agencyEl, firstInvalid);
    }

    // Tài liệu ban hành kèm theo / Tài liệu không ban hành kèm theo (không bắt buộc): dòng đã nhập phải đủ Tên văn bản, căn cứ và Tệp
    if (typeof tlktValidate === 'function' && !tlktValidate('xs') && !firstInvalid) firstInvalid = document.getElementById('xsTlkt');

    // [r6] Bắt buộc Đặt chữ ký: thẻ cấp cuối, thẻ cấp trung gian; thẻ Cấp 1 (luồng từ 02 cấp) chỉ khi chọn Áp dụng ký nháy Lãnh đạo cấp 1
    if (!xsState.skipLeaders) {
        const roomCard = document.getElementById('xsPanelRoomCard');
        const needRoom = !!roomCard && roomCard.style.display !== 'none' && xsState.enableRoomSig !== false;
        const placed = xsState.placed || {};
        [['room', 'Room', needRoom]].concat(xsMidKeys().map(([k, K]) => [k, K, true]), [['agency', 'Agency', true]]).forEach(([k, K, need]) => {
            if (need && !placed[k]) {
                const er = document.getElementById('xsPlace' + K + 'Err'); if (er) er.style.display = 'block';
                if (!firstInvalid) firstInvalid = document.getElementById('xsBtnPlace' + K);
            }
        });
    }

    if (firstInvalid) {
        // [r6] Lỗi hiển thị tại ô / thẻ cấp, không toast
        if (firstInvalid.focus) firstInvalid.focus();
        if (firstInvalid.scrollIntoView) firstInvalid.scrollIntoView({ block: 'center' });
        return null;
    }

    return { kind, method: 'Ký số', reason: XS_META[kind].reasonLabel ? reason : '', content, roomLeader, midLeaders, agencyLeader };
}

function xsShowStep(step) {
    xsState.step = step;
    const s2 = step === 2;
    const online = xsState.method !== 'Ký ngoài';
    document.getElementById('xsStep1Body').style.display = s2 ? 'none' : 'block';
    document.getElementById('xsStep2Body').style.display = s2 ? 'flex' : 'none';
    const box = document.getElementById('xsContainer');
    box.classList.toggle('xs-wide', s2);
    const b1 = document.getElementById('xsStep1Badge'), b2 = document.getElementById('xsStep2Badge');
    b1.innerHTML = s2 ? '<i class="fa-solid fa-check"></i>' : '1';
    b1.style.background = s2 ? '#10b981' : '#2563eb';
    document.getElementById('xsStep1Tab').style.color = s2 ? '#10b981' : '#2563eb';
    b2.style.background = s2 ? '#2563eb' : '#cbd5e1';
    b2.style.color = s2 ? '#fff' : '#475569';
    document.getElementById('xsStep2Tab').style.color = s2 ? '#2563eb' : '#64748b';
    document.getElementById('xsBtnNext').style.display = !s2 && online ? 'inline-flex' : 'none';
    document.getElementById('xsBtnSubmitOffline').style.display = !s2 && !online ? 'inline-flex' : 'none';
    document.getElementById('xsBtnBack').style.display = s2 ? 'inline-flex' : 'none';
    document.getElementById('xsBtnSubmitOnline').style.display = s2 ? 'inline-flex' : 'none';
}

// Bước 2: văn bản trình ký (mô phỏng trang A4) và 02 hộp chữ ký Lãnh đạo Phòng & Lãnh đạo Đơn vị
function xsGoStep2() {
    xsState.skipLeaders = true;
    const data = xsCollect();
    xsState.skipLeaders = false;
    if (!data) return;
    const item = requestList.find(r => r.id === xsState.id);
    if (!item) return;
    const meta = XS_META[xsState.kind];
    const path = BTNN_WF.computeApprovalPath(item);
    const lastUnit = path.length ? path[path.length - 1] : item.rootUnitId;
    const root = item.rootUnitId;
    document.getElementById('xsA4Agency').textContent = BTNN_WF.unitName(root).toUpperCase();
    document.getElementById('xsA4Unit').textContent = lastUnit !== root ? BTNN_WF.unitName(lastUnit).toUpperCase() : '';
    document.getElementById('xsA4DocTitle').textContent = meta.docTitle;
    document.getElementById('xsA4File').textContent = xsState.file;
    document.getElementById('xsA4NYC').textContent = item.nycName || '--';
    document.getElementById('xsA4Address').textContent = joinAddress(item.nycAddressDetail, item.nycPhuongXa, item.nycTinhThanh) || '--';

    let body = `<p style="margin:0 0 8px 0; text-indent:24px;">Căn cứ Luật Trách nhiệm bồi thường của Nhà nước năm 2017;</p>
        <p style="margin:0 0 8px 0; text-indent:24px;">Xét yêu cầu xác định cơ quan giải quyết bồi thường của Ông/Bà (Mã hồ sơ: <strong>${escapeHtml(item.code)}</strong>, tiếp nhận ngày ${escapeHtml(item.date || '--')}),</p>`;
    if (xsState.kind === XD_KIND.KQ) {
        const kv = xdProcView(item);
        const ag = BTNN_WF.xdTargetUnitId(kv);
        body += `<p style="margin:0 0 8px 0; text-indent:24px;">${escapeHtml(BTNN_WF.unitName(root))} xác định cơ quan giải quyết bồi thường là: <strong>${escapeHtml(BTNN_WF.unitName(ag))}</strong>.</p>
            <p style="margin:0 0 8px 0; text-indent:24px;">Căn cứ pháp lý: ${escapeHtml(kv.procBasis || '--')}.</p>
            <p style="margin:0 0 8px 0; text-indent:24px;">Lý do: ${escapeHtml(kv.procReason || '--')}</p>`;
    } else {
        const lines = (data.reason || '').split('\n').map(l => l.trim()).filter(Boolean);
        body += `<p style="margin:0 0 6px 0; text-indent:24px;">${escapeHtml(BTNN_WF.unitName(root))} thông báo ${xsState.kind === XD_KIND.YCBS ? 'và đề nghị Ông/Bà bổ sung các nội dung, tài liệu sau đây' : 'không thụ lý yêu cầu với lý do sau đây'}:</p>
            <div style="margin:6px 0 12px 20px; line-height:1.8;">${lines.map((l, i) => `<div><strong>${i + 1}.</strong> ${escapeHtml(l)}</div>`).join('')}</div>`;
    }
    document.getElementById('xsA4Body').innerHTML = body;

    const roomSelect = document.getElementById('xsOfficerRoomSelect');
    const agencySelect = document.getElementById('xsOfficerAgencySelect');
    const roomName = roomSelect && roomSelect.selectedIndex >= 0 ? roomSelect.options[roomSelect.selectedIndex].text.split('-')[0].trim() : (data.roomLeader || 'Lãnh đạo Phòng');
    const agencyName = agencySelect && agencySelect.selectedIndex >= 0 ? agencySelect.options[agencySelect.selectedIndex].text.split('-')[0].trim() : (data.agencyLeader || 'Lãnh đạo Đơn vị');
    const agencyOptionText = agencySelect && agencySelect.selectedIndex >= 0 ? agencySelect.options[agencySelect.selectedIndex].text : '';
    const agencyTitle = agencyOptionText.includes('Cục trưởng') ? 'CỤC TRƯỞNG' : (agencyOptionText.includes('Giám đốc') ? 'GIÁM ĐỐC SỞ' : 'THỦ TRƯỞNG CƠ QUAN');

    document.getElementById('xsA4SignerTitle').textContent = agencyTitle;
    document.getElementById('xsA4SignerName').textContent = agencyName.toUpperCase();

    xsSyncLeaderNames();

    xsShowStep(2);
    initXsTwoBoxDrag();
    xsApplyBothSigCoords();
    xsRefreshPlaced();
}
function xsGoStep1() { xsShowStep(1); }

// Ô ký của từng cấp chỉ sinh ra khi cán bộ bấm `Đặt chữ ký` ở thẻ cấp đó
function xsRefreshPlaced() {
    if (!xsState.placed) xsState.placed = {};
    xsLevelKeys().forEach(([k, K]) => {
        // [r6] Bỏ chọn Áp dụng ký nháy Lãnh đạo cấp 1: ẩn nút Đặt chữ ký, ô ký Cấp 1
        const off = k === 'room' && xsState.enableRoomSig === false;
        const on = !off && !!xsState.placed[k];
        const box = document.getElementById('xsSigBox' + K); if (box) box.style.display = on ? 'block' : 'none';
        const ctr = document.getElementById('xsPanel' + K + 'Ctrls'); if (ctr) ctr.style.display = on ? 'block' : 'none';
        const btn = document.getElementById('xsBtnPlace' + K); if (btn) btn.style.display = on || off ? 'none' : '';
    });
}
function xsPlaceLevel(key) {
    if (!xsState.placed) xsState.placed = {};
    xsState.placed[key] = true;
    const K = key === 'room' ? 'Room' : (key === 'agency' ? 'Agency' : key.toUpperCase());
    const pe = document.getElementById('xsPlace' + K + 'Err'); if (pe) pe.style.display = 'none';
    xsRefreshPlaced();
    const box = document.getElementById('xsSigBox' + K);
    if (box && box.scrollIntoView) box.scrollIntoView({ block: 'center', behavior: 'smooth' });
}


// Bước 2: tên Lãnh đạo đã chọn hiển thị trên ô ký và dòng ký của văn bản
function xsSyncLeaderNames() {
    const nm = id => { const s = document.getElementById(id); return s && s.selectedIndex >= 0 && s.value ? s.options[s.selectedIndex].text.split('-')[0].trim() : ''; };
    const room = nm('xsOfficerRoomSelect'), agency = nm('xsOfficerAgencySelect');
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('xsSigBoxRoomOfficer', room ? 'Cấp 1 - ' + room : 'Cấp 1');
    xsMidKeys().forEach(([, K, i]) => { const v = nm('xsOfficer' + K + 'Select'); set('xsSigBox' + K + 'Officer', v ? 'Cấp ' + (i + 1) + ' - ' + v : 'Cấp ' + (i + 1)); });
    set('xsSigBoxAgencyOfficer', agency ? 'Cấp cuối - ' + agency : 'Cấp cuối');
    set('xsA4SignerName', (agency || '').toUpperCase());
}


function xsApplyBothSigCoords() {
    const boxRoom = document.getElementById('xsSigBoxRoom');
    const boxAgency = document.getElementById('xsSigBoxAgency');

    if (boxRoom) {
        const r = xsState.sigCoords.room;
        boxRoom.style.left = r.x + 'px';
        boxRoom.style.top = r.y + 'px';
        boxRoom.style.width = r.w + 'px';
        boxRoom.style.height = r.h + 'px';
        const lbl = document.getElementById('xsCoordRoomLabel');
        const pnl = document.getElementById('xsPanelRoomCoord');
        const sz = document.getElementById('xsPanelRoomSize');
        if (lbl) lbl.textContent = `X: ${r.x}, Y: ${r.y}`;
        if (pnl) pnl.textContent = `Tọa độ: (${r.x}, ${r.y})`;
        if (sz) sz.textContent = `${r.w} x ${r.h} px`;
    }

    if (boxAgency) {
        const a = xsState.sigCoords.agency;
        boxAgency.style.left = a.x + 'px';
        boxAgency.style.top = a.y + 'px';
        boxAgency.style.width = a.w + 'px';
        boxAgency.style.height = a.h + 'px';
        const lbl = document.getElementById('xsCoordAgencyLabel');
        const pnl = document.getElementById('xsPanelAgencyCoord');
        const sz = document.getElementById('xsPanelAgencySize');
        if (lbl) lbl.textContent = `X: ${a.x}, Y: ${a.y}`;
        if (pnl) pnl.textContent = `Tọa độ: (${a.x}, ${a.y})`;
        if (sz) sz.textContent = `${a.w} x ${a.h} px`;
    }

    xsMidKeys().forEach(([k, K]) => {
        const b = document.getElementById('xsSigBox' + K), c = xsState.sigCoords[k];
        if (!b || !c) return;
        Object.assign(b.style, { left: c.x + 'px', top: c.y + 'px', width: c.w + 'px', height: c.h + 'px' });
        const lbl = document.getElementById('xsCoord' + K + 'Label'); if (lbl) lbl.textContent = `X: ${c.x}, Y: ${c.y}`;
        const pnl = document.getElementById('xsPanel' + K + 'Coord'); if (pnl) pnl.textContent = `Tọa độ: (${c.x}, ${c.y})`;
    });
}

function xsPlaceSigBox(key, x, y) {
    if (xsState.sigCoords[key]) {
        xsState.sigCoords[key].x = x;
        xsState.sigCoords[key].y = y;
        xsApplyBothSigCoords();
    }
}

function xsResizeSigBox(key, w, h) {
    if (xsState.sigCoords[key]) {
        xsState.sigCoords[key].w = w;
        xsState.sigCoords[key].h = h;
        xsApplyBothSigCoords();
    }
}

function xsAutoPlaceBothSignatures(silent) {
    const page = document.getElementById('xsA4Page');
    const area = document.getElementById('xsA4SignerArea');
    const placeholder = document.getElementById('xsA4RoomSigPlaceholder');

    if (placeholder && placeholder.offsetWidth) {
        xsState.sigCoords.room.x = Math.round(placeholder.offsetLeft);
        xsState.sigCoords.room.y = Math.round(placeholder.offsetTop);
    } else {
        xsState.sigCoords.room.x = 60;
        xsState.sigCoords.room.y = 860;
    }

    if (area && area.offsetWidth) {
        xsState.sigCoords.agency.x = Math.max(10, Math.round(area.offsetLeft + (area.offsetWidth - xsState.sigCoords.agency.w) / 2));
        xsState.sigCoords.agency.y = Math.round(area.offsetTop + 46);
    } else {
        xsState.sigCoords.agency.x = 480;
        xsState.sigCoords.agency.y = 860;
    }

    xsApplyBothSigCoords();
    if (!silent) showToast('Đã tự động căn vị trí chữ ký theo đúng chuẩn thể thức Nghị định 30!', 'success');
}

function xsToggleRoomSig(enabled) {
    xsState.enableRoomSig = enabled;
    const pe = document.getElementById('xsPlaceRoomErr'); if (pe) pe.style.display = 'none';
    xsRefreshPlaced();
    const boxRoom = document.getElementById('xsSigBoxRoom');
    const badge = document.getElementById('xsRoomSigStatusBadge');
    const card = document.getElementById('xsPanelRoomCard');
    const placeholder = document.getElementById('xsA4RoomSigPlaceholder');

    if (placeholder) placeholder.style.display = enabled ? 'block' : 'none';
    if (badge) {
        badge.textContent = enabled ? 'Áp dụng' : 'Không áp dụng';
        badge.style.background = enabled ? '#2563eb' : '#64748b';
    }
}

let xsIsDragging = false;
let xsDragTarget = null;
let xsDragOffset = { x: 0, y: 0 };
let xsIsResizing = false;
let xsResizeStart = { x: 0, y: 0, w: 0, h: 0 };
let xsDragListenerBound = false;

function initXsTwoBoxDrag() {
    const boxRoom = document.getElementById('xsSigBoxRoom');
    const boxAgency = document.getElementById('xsSigBoxAgency');
    if (!boxRoom || !boxAgency) return;

    function attachDrag(box, key) {
        box.onmousedown = function(e) {
            if (e.button !== 0) return;
            const resizeHandle = e.target.closest('.sig-resize-handle');
            if (resizeHandle) {
                e.preventDefault();
                e.stopPropagation();
                xsIsResizing = true;
                xsDragTarget = { box, key };
                xsResizeStart = {
                    x: e.clientX,
                    y: e.clientY,
                    w: xsState.sigCoords[key].w,
                    h: xsState.sigCoords[key].h
                };
                return;
            }
            e.preventDefault();
            xsIsDragging = true;
            xsDragTarget = { box, key };
            const rect = box.getBoundingClientRect();
            xsDragOffset.x = e.clientX - rect.left;
            xsDragOffset.y = e.clientY - rect.top;
            box.classList.add('dragging');
        };
    }

    attachDrag(boxRoom, 'room');
    attachDrag(boxAgency, 'agency');
    xsMidKeys().forEach(([k, K]) => { const b = document.getElementById('xsSigBox' + K); if (b) attachDrag(b, k); });

    if (!xsDragListenerBound) {
        xsDragListenerBound = true;
        document.addEventListener('mousemove', function(e) {
            if (!xsDragTarget) return;
            const pageEl = document.getElementById('xsA4Page');
            if (!pageEl) return;
            const key = xsDragTarget.key;

            if (xsIsResizing) {
                const dx = e.clientX - xsResizeStart.x;
                const dy = e.clientY - xsResizeStart.y;
                const minW = 140, maxW = 380, minH = 50, maxH = 180;
                xsState.sigCoords[key].w = Math.max(minW, Math.min(maxW, Math.round(xsResizeStart.w + dx)));
                xsState.sigCoords[key].h = Math.max(minH, Math.min(maxH, Math.round(xsResizeStart.h + dy)));
                xsApplyBothSigCoords();
                return;
            }

            if (xsIsDragging) {
                const pageRect = pageEl.getBoundingClientRect();
                let newLeft = e.clientX - pageRect.left - xsDragOffset.x;
                let newTop = e.clientY - pageRect.top - xsDragOffset.y;

                const maxLeft = pageEl.clientWidth - xsDragTarget.box.offsetWidth;
                const maxHeight = pageEl.clientHeight - xsDragTarget.box.offsetHeight;

                newLeft = Math.max(10, Math.min(newLeft, maxLeft - 10));
                newTop = Math.max(10, Math.min(newTop, maxHeight - 10));

                xsState.sigCoords[key].x = Math.round(newLeft);
                xsState.sigCoords[key].y = Math.round(newTop);
                xsApplyBothSigCoords();
            }
        });

        document.addEventListener('mouseup', function() {
            if (xsDragTarget) {
                xsDragTarget.box.classList.remove('dragging');
                xsDragTarget = null;
            }
            xsIsDragging = false;
            xsIsResizing = false;
        });
    }
}

// Trình ký: Ký ngoài -> Hoàn thành trực tiếp; Ký số -> Chuyển luồng phê duyệt Lãnh đạo
function xsSubmit(confirmed) {
    const data = xsCollect();
    if (!data) return;
    const item = requestList.find(r => r.id === xsState.id);
    if (!item) return;
    // Ký ngoài: popup xác nhận trước khi ban hành trực tiếp (bỏ qua bước duyệt của Lãnh đạo trên hệ thống)
    if (xsState.method === 'Ký ngoài' && confirmed !== true) {
        xsConfirmIssue(`Văn bản ký ngoài sẽ được ban hành trực tiếp, bỏ qua bước duyệt của Lãnh đạo trên hệ thống; ${xsOffTargetText().replace(/<[^>]+>/g, '')}. Bạn có chắc chắn muốn ban hành văn bản?`, () => xsSubmit(true));
        return;
    }
    // Kết quả xác định CQGQBT: lưu dữ liệu đang nhập tại MH03 vào hồ sơ khi trình; trình không thành công thì hoàn tác
    const procSnap = xsState.kind === XD_KIND.KQ ? applyXdProcDraft(item) : null;

    if (xsState.method === 'Ký ngoài') {
        // Ký ngoài: ban hành trực tiếp, không trình Lãnh đạo (Kết quả: tự động chuyển CQGQBT ngay)
        const res = BTNN_WF.issueXdOffline(item.code, xsState.kind, xsState.file, data.reason || '', typeof tlktGet === 'function' ? tlktGet('xs') : []);
        if (!res.ok) { revertXdProcDraft(item, procSnap); showToast(res.message, 'error'); return; }
        xdProcDraft = null;
        closeXdModal('signSubmitModal');
        reloadRequestList();
        const st = res.record.status;
        showToast(res.ycbtCode
            ? `Đã ban hành Kết quả xác định CQGQBT (Ký ngoài) hồ sơ ${item.code}. Hệ thống đã chuyển ${BTNN_WF.unitName(BTNN_WF.xdTargetUnitId(res.record))}, tạo hồ sơ GQBT ${res.ycbtCode}. Trạng thái: [${st}].`
            : `Đã ban hành ${xsState.kind} (Ký ngoài) hồ sơ ${item.code}. Trạng thái: [${st}].`, 'success');
        showListScreen();
        return;
    }

    // Ký số: Trình duyệt
    const signDoc = {
        method: 'Ký số',
        file: xsState.file,
        enableRoomSig: xsState.enableRoomSig,
        sigCoords: JSON.parse(JSON.stringify(xsState.sigCoords))
    };
    // Trình lại giữ đúng tệp đã tải lên; Tài liệu của lần trình: 02 khối Tài liệu ban hành kèm theo / không ban hành kèm theo trên popup
    const keepId = xsState.fileObj ? (xsState.fileKeepId || (typeof tlktKeep === 'function' ? tlktKeep(xsState.fileObj) : '')) : (xsState.fileKeepId || '');
    Object.assign(signDoc, { fileKeepId: keepId, fileSize: xsState.fileSize || '', fileNote: xsState.fileNote || '' });
    if (typeof tlktGet === 'function') signDoc.attachments = tlktGet('xs');
    const submitContent = data.content || 'Kính trình Lãnh đạo xem xét, phê duyệt.';
    // Lãnh đạo mọi cấp của luồng phê duyệt do cán bộ chọn tại thẻ cấp tương ứng khi trình
    const path = BTNN_WF.computeApprovalPath(item);
    const assignees = path.map((u, i) => (i === path.length - 1 ? data.agencyLeader : (i === 0 ? data.roomLeader : (data.midLeaders || {})[i])) || '');
    const res = BTNN_WF.submitForApproval(item.code, data.kind, submitContent, [{ name: xsState.file }], {
        assignee: assignees[0] || data.roomLeader || data.agencyLeader,
        assignees,
        roomLeader: data.roomLeader,
        agencyLeader: data.agencyLeader,
        signDoc,
        reason: data.reason
    });
    if (!res.ok) { revertXdProcDraft(item, procSnap); showToast(res.message, 'error'); return; }
    xdProcDraft = null;
    if (data.kind === XD_KIND.YCBS) res.record.supplementReason = data.reason;
    if (data.kind === XD_KIND.KTL) res.record.ktlReason = data.reason;
    // Lịch sử trình ký: mỗi lần trình hiển thị Tài liệu đính kèm của lần đó
    const tlktH = (res.record.history || [])[res.record.history.length - 1];
    if (tlktH && signDoc.attachments && signDoc.attachments.length) tlktH.attachments = signDoc.attachments;
    BTNN_WF.upsertRecord(res.record);
    closeXdModal('signSubmitModal');
    afterSubmitted(item.code, `Đã trình ký Lãnh đạo hồ sơ ${item.code}. Trạng thái: [Chờ duyệt] - Loại trình: ${data.kind}.`);
}
