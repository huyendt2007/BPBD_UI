/*
 * Bộ tiêu chí chấm điểm (Quản trị hệ thống) - hành vi riêng của trang quan_ly_bo_tieu_chi_cham_diem.html.
 * Dựng ngày 07/12/2026 theo màn Dev /compensation/scoring-criteria; SRS Bo_tieu_chi_cham_diem.md.
 * Dữ liệu 22 tiêu chí (mã, tên, điểm tối đa, phương án, hướng dẫn) chép từ trang chấm điểm BTNN
 * (03_Boi_thuong_nha_nuoc/quan_ly_cham_diem_btnn.html, criteriaData), áp cho 5 năm 2024-2028 như Dev (110 tiêu chí).
 * Thêm, sửa, xóa, sao chép chạy giả lập trên bộ nhớ và localStorage của trang.
 */
(function () {
    'use strict';
    const $ = (s, g) => (g || document).querySelector(s);
    const $$ = (s, g) => Array.from((g || document).querySelectorAll(s));
    const esc = UI.esc;
    const KHOA = 'qtht-bo-tieu-chi-v1';
    const MSG_RONG = 'Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.';   // [MSG-INF-SYS-001]
    const MSG_BAT_BUOC = 'Đây là trường bắt buộc';                                 // [MSG-ERR-VAL-001]
    const NAM_DA_CHAM = [2024, 2025, 2026];   // năm đã có đơn vị chấm điểm (dữ liệu giả lập): tiêu chí không xóa được

    // Bộ tiêu chí mẫu (22 tiêu chí của 1 năm)
    const criteriaData = {
        "I.1": {
            code: "I.1",
            title: "1. Hướng dẫn nghiệp vụ giải quyết bồi thường theo thẩm quyền",
            maxScore: 6,
            options: [
                { text: "a. Hướng dẫn nghiệp vụ giải quyết bồi thường đầy đủ theo yêu cầu của cơ quan giải quyết bồi thường hoặc cơ quan khác có liên quan đến công tác bồi thường nhà nước", score: 6 },
                { text: "b. Hướng dẫn nghiệp vụ giải quyết bồi thường không đầy đủ theo yêu cầu của cơ quan giải quyết bồi thường hoặc cơ quan khác có liên quan đến công tác bồi thường nhà nước", score: 3 },
                { text: "c. Không thực hiện hướng dẫn nghiệp vụ giải quyết bồi thường", score: 0 }
            ],
            help: "Hình thức hướng dẫn nghiệp vụ giải quyết bồi thường thực hiện theo quy định tại điểm a khoản 1 Điều 3 Thông tư số 08/2019/TT-BTP. Việc hướng dẫn nghiệp vụ giải quyết bồi thường được coi là đầy đủ khi có văn bản yêu cầu hướng dẫn và văn bản hướng dẫn nghiệp vụ đáp ứng các nội dung nghiệp vụ theo quy định pháp luật."
        },
        "I.2": {
            code: "I.2",
            title: "2. Bồi dưỡng kỹ năng, nghiệp vụ công tác bồi thường nhà nước",
            maxScore: 6,
            options: [
                { text: "a. Tổ chức bồi dưỡng kỹ năng, nghiệp vụ công tác bồi thường nhà nước theo chỉ đạo của Bộ Tư pháp hoặc Ủy ban nhân dân cấp tỉnh", score: 6 },
                { text: "b. Không tổ chức bồi dưỡng kỹ năng, nghiệp vụ công tác bồi thường nhà nước theo chỉ đạo của Bộ Tư pháp hoặc Ủy ban nhân dân cấp tỉnh", score: 0 }
            ],
            help: "Hình thức bồi dưỡng kỹ năng nghiệp vụ giải quyết bồi thường bao gồm: tổ chức hội nghị bồi dưỡng chuyên đề hoặc lồng ghép nội dung bồi dưỡng trong các hội nghị tập huấn pháp luật khác, tọa đàm nghiệp vụ, biên soạn tờ rơi, tờ gấp phát miễn phí cho người thực hiện."
        },
        "I.3a": {
            code: "I.3a",
            title: "3.a Xác định cơ quan giải quyết bồi thường theo quy định tại điểm a, điểm b khoản 1 Điều 40 Luật Trách nhiệm bồi thường của Nhà nước",
            maxScore: 2,
            options: [
                { text: "- Xác định cơ quan giải quyết bồi thường", score: 2 },
                { text: "- Không xác định cơ quan giải quyết bồi thường", score: 0 }
            ],
            help: "Việc xác định cơ quan giải quyết bồi thường được thực hiện theo quy định tại điểm a, điểm b khoản 1 Điều 40 Luật Trách nhiệm bồi thường của Nhà nước (Luật TNBTCNN) và khoản 2 và khoản 3 Điều 32 Nghị định số 68/2018/NĐ-CP."
        },
        "I.3b": {
            code: "I.3b",
            title: "3.b Xác định cơ quan giải quyết bồi thường theo quy định tại khoản 4 Điều 41 Luật Trách nhiệm bồi thường của Nhà nước",
            maxScore: 2,
            options: [
                { text: "- Xác định cơ quan giải quyết bồi thường theo đúng thời hạn quy định của pháp luật", score: 2 },
                { text: "- Xác định cơ quan giải quyết bồi thường không đúng thời hạn quy định của pháp luật hoặc không xác định", score: 0 }
            ],
            help: "Thời hạn xác định cơ quan giải quyết bồi thường được xác định theo quy định tại khoản 1 và khoản 2 Điều 33 Nghị định số 68/2018/NĐ-CP."
        },
        "I.4": {
            code: "I.4",
            title: "4. Hướng dẫn người bị thiệt hại thực hiện thủ tục yêu cầu bồi thường theo thẩm quyền",
            maxScore: 6,
            options: [
                { text: "a. Hướng dẫn người bị thiệt hại thực hiện thủ tục yêu cầu bồi thường đầy đủ theo yêu cầu của người bị thiệt hại", score: 6 },
                { text: "b. Hướng dẫn người bị thiệt hại thực hiện thủ tục yêu cầu bồi thường không đầy đủ theo yêu cầu", score: 3 },
                { text: "c. Không hướng dẫn người bị thiệt hại thực hiện thủ tục yêu cầu bồi thường", score: 0 }
            ],
            help: "Nội dung hướng dẫn người bị thiệt hại thực hiện thủ tục yêu cầu bồi thường được xác định theo quy định tại Điều 6 Thông tư số 09/2019/TT- BTP ngày 10/12/2019 của Bộ trưởng Bộ Tư pháp quy định biện pháp hỗ trợ, hướng dẫn người bị thiệt hại thực hiện thủ tục yêu cầu bồi thường nhà nước (Thông tư số 09/2019/TT-BTP)."
        },
        "I.5a": {
            code: "I.5a",
            title: "5.a Thực hiện theo dõi công tác bồi thường nhà nước",
            maxScore: 3,
            options: [
                { text: "- Có thực hiện theo dõi công tác bồi thường nhà nước khi có căn cứ theo quy định của pháp luật", score: 3 },
                { text: "- Không thực hiện theo dõi công tác bồi thường nhà nước khi có căn cứ theo quy định của pháp luật", score: 0 }
            ],
            help: "Căn cứ thực hiện theo dõi công tác bồi thường nhà nước được xác định tại quy định tại khoản 1 Điều 9 Thông tư số 08/2019/TT-BTP."
        },
        "I.5b": {
            code: "I.5b",
            title: "5.b Lập danh mục vụ việc giải quyết yêu cầu bồi thường",
            maxScore: 3,
            options: [
                { text: "- Lập danh mục đầy đủ các vụ việc giải quyết yêu cầu bồi thường và các vụ việc trong danh mục có đầy đủ nội dung theo quy định của pháp luật", score: 3 },
                { text: "- Lập danh mục không đầy đủ các vụ việc giải quyết yêu cầu bồi thường hoặc vụ việc trong danh mục không đầy đủ nội dung theo quy định của pháp luật", score: 1 },
                { text: "- Không lập danh mục vụ việc giải quyết yêu cầu bồi thường", score: 0 }
            ],
            help: "Đầy đủ các vụ việc được đưa vào danh mục. Từng vụ việc có đầy đủ nội dung (theo tiến trình giải quyết vụ việc tính đến thời điểm tự đánh giá, chấm điểm) quy định tại Biểu mẫu số 01 ban hành kèm theo Thông tư số 08/2019/TT- BTP."
        },
        "I.6": {
            code: "I.6",
            title: "6. Đôn đốc công tác bồi thường nhà nước",
            maxScore: 5,
            options: [
                { text: "a. Thực hiện đôn đốc công tác bồi thường nhà nước khi có căn cứ theo quy định của pháp luật", score: 5 },
                { text: "b. Không thực hiện đôn đốc công tác bồi thường nhà nước khi có căn cứ theo quy định của pháp luật", score: 0 }
            ],
            help: "Căn cứ đôn đốc công tác bồi thường nhà nước được xác định theo quy định tại Điều 14 Thông tư số 08/2019/TT- BTP"
        },
        "I.7": {
            code: "I.7",
            title: "7. Thanh tra, kiểm tra công tác bồi thường nhà nước",
            maxScore: 6,
            options: [
                { text: "a. Ban hành và thực hiện kế hoạch thanh tra, kiểm tra công tác bồi thường nhà nước theo quy định của pháp luật", score: 6 },
                { text: "b. Ban hành nhưng không thực hiện kế hoạch thanh tra, kiểm tra hoặc không ban hành kế hoạch thanh tra, kiểm tra công tác bồi thường nhà nước theo quy định của pháp luật", score: 0 }
            ],
            help: "Việc ban hành kế hoạch thanh tra, kiểm tra được thực hiện theo quy định tại khoản 2 và khoản 3 Điều 34 Nghị định số 68/2018/NĐ-CP và Điều 19 Thông tư số 08/2019/TT-BTP. Việc tổ chức kế hoạch thanh tra, kiểm tra được thực hiện theo quy định tại Điều 20, 21, 22 và Điều 23 Thông tư số 08/2019/TT-BTP."
        },
        "I.8a": {
            code: "I.8a",
            title: "8.a Thời hạn thống kê, báo cáo việc thực hiện công tác bồi thường nhà nước",
            maxScore: 4,
            options: [
                { text: "- Thống kê, báo cáo việc thực hiện công tác bồi thường nhà nước gửi Bộ Tư pháp đúng thời hạn quy định của pháp luật hoặc đúng yêu cầu của cơ quan nhà nước có thẩm quyền", score: 4 },
                { text: "- Thống kê, báo cáo việc thực hiện công tác bồi thường nhà nước gửi Bộ Tư pháp không đúng thời hạn quy định của pháp luật hoặc không đúng yêu cầu của cơ quan nhà nước có thẩm quyền", score: 2 },
                { text: "- Không thống kê, báo cáo việc thực hiện công tác bồi thường nhà nước", score: 0 }
            ],
            help: "Thời hạn thống kê, báo cáo được thực hiện theo quy định tại Điều 25 Thông tư số 08/2019/TT-BTP. Cơ quan nhà nước có thẩm quyền được xác định theo quy định tại khoản 2 Điều 35 Nghị định số 68/2018/NĐ-CP."
        },
        "I.8b": {
            code: "I.8b",
            title: "8.b Nội dung thống kê, báo cáo việc thực hiện công tác bồi thường nhà nước",
            maxScore: 4,
            options: [
                { text: "- Nội dung thống kê, báo cáo việc thực hiện công tác bồi thường nhà nước đúng quy định của pháp luật hoặc đúng yêu cầu của cơ quan nhà nước có thẩm quyền", score: 4 },
                { text: "- Nội dung thống kê, báo cáo việc thực hiện công tác bồi thường nhà nước không đúng quy định của pháp luật hoặc không đúng yêu cầu của cơ quan nhà nước có thẩm quyền", score: 0 }
            ],
            help: "Nội dung thống kê, báo cáo được xác định theo Điều 24 và Biểu mẫu số 2, 3 và 4 ban hành kèm theo Thông tư số 08/2019/TT-BTP."
        },
        "I.9": {
            code: "I.9",
            title: "9. Kiến nghị cơ quan có thẩm quyền xử lý vi phạm trong việc giải quyết bồi thường, thực hiện trách nhiệm hoàn trả trong phạm vi do mình quản lý; kiến nghị người có thẩm quyền kháng nghị bản án, quyết định của Tòa án có nội dung giải quyết bồi thường theo quy định của pháp luật; yêu cầu Thủ trưởng cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại hủy quyết định giải quyết bồi thường trong trường hợp có một trong các căn cứ quy định tại khoản 1 và điểm a khoản 3 Điều 48 của Luật Trách nhiệm bồi thường của Nhà nước mà không ra quyết định hủy",
            maxScore: 3,
            options: [
                { text: "- Kiến nghị, yêu cầu theo thẩm quyền khi có căn cứ theo quy định của pháp luật", score: 3 },
                { text: "- Không thực hiện kiến nghị, yêu cầu theo thẩm quyền khi có căn cứ theo quy định của pháp luật", score: 0 }
            ],
            help: "Chỉ cần thực hiện một trong các nội dung của mục này thì Sở Tư pháp tự chấm điểm tối đa."
        },
        "II.1": {
            code: "II.1",
            title: "1. Họp liên ngành hoặc trao đổi bằng văn bản khi có phát sinh nội dung cần phối hợp theo quy định của pháp luật",
            maxScore: 20,
            options: [
                { text: "- Họp liên ngành hoặc trao đổi bằng văn bản khi có phát sinh nội dung cần phối hợp", score: 20 },
                { text: "- Không tổ chức họp liên ngành hoặc không trao đổi bằng văn bản khi có phát sinh nội dung cần phối hợp theo quy định của pháp luật", score: 0 }
            ],
            help: "Họp liên ngành hoặc trao đổi văn bản thống nhất giải quyết vụ việc hoặc tháo gỡ khó khăn vướng mắc công tác BTNN."
        },
        "III.1": {
            code: "III.1",
            title: "1. Cử đại diện tham gia xác minh thiệt hại theo quy định tại khoản 4 Điều 45 của Luật Trách nhiệm bồi thường của Nhà nước và Điều 19 của Nghị định số 68/2018/NĐ-CP ngày 15/5/2018 quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước",
            maxScore: 5,
            options: [
                { text: "a. Cử đại diện tham gia xác minh thiệt hại đúng thời hạn theo quy định của pháp luật", score: 5 },
                { text: "b. Cử đại diện tham gia xác minh thiệt hại không đúng thời hạn theo quy định của pháp luật", score: 2 },
                { text: "c. Không cử đại diện tham gia xác minh thiệt hại", score: 0 }
            ],
            help: "Thời hạn cử đại diện tham gia xác minh thiệt hại trong thời hạn 02 ngày làm việc kể từ ngày nhận được đề nghị của cơ quan giải quyết bồi thường."
        },
        "III.2": {
            code: "III.2",
            title: "2. Tham gia thương lượng việc bồi thường theo quy định tại Điều 46 của Luật Trách nhiệm bồi thường của Nhà nước và Điều 21 của Nghị định số 68/2018/NĐ-CP ngày 15/5/2018 quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước",
            maxScore: 5,
            options: [
                { text: "a. Cử đại diện tham gia thương lượng việc bồi thường và đại diện được cử thực hiện đầy đủ các nhiệm vụ theo quy định của pháp luật", score: 5 },
                { text: "b. Cử đại diện tham gia thương lượng việc bồi thường nhưng đại diện được cử không thực hiện đầy đủ các nhiệm vụ theo quy định của pháp luật", score: 2 },
                { text: "c. Không cử đại diện tham gia thương lượng việc bồi thường", score: 0 }
            ],
            help: "Đại diện tham gia thương lượng việc bồi thường có phát biểu ý kiến tại buổi thương lượng việc bồi thường và có ký vào biên bản kết quả thương lượng."
        },
        "IV.1": {
            code: "IV.1",
            title: "1. Ban hành và tổ chức thực hiện kế hoạch công tác bồi thường nhà nước",
            maxScore: 4,
            options: [
                { text: "a. Ban hành và tổ chức thực hiện kế hoạch về công tác bồi thường nhà nước đúng thời hạn theo chỉ đạo của cơ quan quản lý nhà nước về công tác bồi thường nhà nước cấp trên hoặc cơ quan có thẩm quyền", score: 4 },
                { text: "b. Ban hành nhưng không tổ chức kế hoạch về công tác bồi thường nhà nước theo chỉ đạo của cơ quan quản lý nhà nước về công tác bồi thường nhà nước cấp trên hoặc cơ quan có thẩm quyền hoặc không ban hành kế hoạch", score: 0 }
            ],
            help: "Kế hoạch công tác bồi thường nhà nước có thể xây dựng Kế hoạch riêng hoặc lồng ghép trong Kế hoạch về công tác tư pháp của địa phương."
        },
        "IV.2a": {
            code: "IV.2a",
            title: "2.a Phân công công chức thực hiện công tác bồi thường nhà nước",
            maxScore: 2,
            options: [
                { text: "- Phân công công chức thực hiện công tác bồi thường nhà nước", score: 2 },
                { text: "- Không phân công công chức thực hiện công tác bồi thường nhà nước", score: 0 }
            ],
            help: "Có phân công công chức thực hiện công tác bồi thường nhà nước (kiêm nhiệm hoặc chuyên trách) thì Sở Tư pháp đều tự chấm điểm tối đa."
        },
        "IV.2b": {
            code: "IV.2b",
            title: "2.b Bồi dưỡng kỹ năng, nghiệp vụ công tác bồi thường nhà nước",
            maxScore: 2,
            options: [
                { text: "- Thực hiện bồi dưỡng kỹ năng, nghiệp vụ", score: 2 },
                { text: "- Không thực hiện bồi dưỡng kỹ năng, nghiệp vụ", score: 0 }
            ],
            help: "Bồi dưỡng kỹ năng nghiệp vụ công tác bồi thường nhà nước thực hiện thông qua việc tự bồi dưỡng (có bài viết trên tạp chí, tự nghiên cứu, học tập, v.v.) hoặc tham gia lớp bồi dưỡng do Bộ Tư pháp (Cục Bồi thường nhà nước) tổ chức."
        },
        "IV.2c": {
            code: "IV.2c",
            title: "2.c Kinh phí thực hiện công tác bồi thường nhà nước",
            maxScore: 2,
            options: [
                { text: "- Bố trí kinh phí để thực hiện công tác bồi thường nhà nước", score: 2 },
                { text: "- Không bố trí kinh phí để thực hiện công tác bồi thường nhà nước", score: 0 }
            ],
            help: "Sở Tư pháp có đề xuất kinh phí để thực hiện các nhiệm vụ quản lý nhà nước về công tác bồi thường nhà nước và Sở Tài chính cấp hoặc không cấp thì tự chấm điểm tối đa."
        },
        "V.1": {
            code: "V.1",
            title: "1. Đánh giá việc thực hiện quản lý nhà nước về công tác bồi thường nhà nước tại địa phương",
            maxScore: 4,
            options: [
                { text: "a. Thực hiện quản lý nhà nước về công tác bồi thường nhà nước quy định tại Điều 5 của Bộ tiêu chí này", score: 4 },
                { text: "b. Không thực hiện quản lý nhà nước về công tác bồi thường nhà nước quy định tại Điều 4 của Bộ tiêu chí này", score: 0 }
            ],
            help: "Trường hợp không được cấp kinh phí hoặc không có sự hỗ trợ kinh phí thì Sở Tư pháp không đánh giá, chấm điểm đối với nhóm tiêu chí này."
        },
        "V.2": {
            code: "V.2",
            title: "2. Đánh giá công tác phối hợp thực hiện quản lý nhà nước về công tác bồi thường nhà nước",
            maxScore: 3,
            options: [
                { text: "a. Phối hợp thực hiện quản lý nhà nước về công tác bồi thường nhà nước quy định tại Điều 5 của Bộ tiêu chí này", score: 3 },
                { text: "b. Không phối hợp thực hiện quản lý nhà nước về công tác bồi thường nhà nước quy định tại Điều 5 của Bộ tiêu chí này", score: 0 }
            ],
            help: "Việc lấy ý kiến đánh giá có thể được tổ chức thông qua khảo sát, phỏng vấn, v.v."
        },
        "V.3": {
            code: "V.3",
            title: "3. Đánh giá việc tham gia giải quyết yêu cầu bồi thường",
            maxScore: 3,
            options: [
                { text: "a. Tham gia giải quyết yêu cầu bồi thường quy định tại Điều 6 của Bộ tiêu chí này", score: 3 },
                { text: "b. Không tham gia giải quyết yêu cầu bồi thường quy định tại Điều 6 của Bộ tiêu chí này", score: 0 }
            ],
            help: "Việc lấy ý kiến đánh giá có thể được tổ chức thông qua khảo sát, phỏng vấn, v.v."
        }
    };

    // Tiêu chí có bảng sự kiện nghiệp vụ phát sinh (SRS Chấm điểm BTNN: I.1, II.1, III.1, III.2)
    const THEO_VU_VIEC = ['I.1', 'II.1', 'III.1', 'III.2'];
    const KHONG_PHAT_SINH = ['I.1', 'I.3a', 'I.3b', 'I.4', 'II.1', 'III.1', 'III.2'];

    function duLieuGoc() {
        const ds = [];
        let id = 1;
        [2028, 2027, 2026, 2025, 2024].forEach(nam => {
            Object.values(criteriaData).forEach((c, i) => {
                ds.push({
                    id: id++, nam, ma: c.code, nhom: 'Nhóm ' + c.code.split('.')[0], ten: c.title, diem: c.maxScore,
                    thuTu: (i + 1) * 10, khongPhatSinh: KHONG_PHAT_SINH.includes(c.code), theoVuViec: THEO_VU_VIEC.includes(c.code),
                    conApDung: true, huongDan: c.help || '', pa: c.options.map(o => ({ nd: o.text, diem: o.score }))
                });
            });
        });
        return ds;
    }
    let ds;
    try { ds = JSON.parse(localStorage.getItem(KHOA) || 'null'); } catch (e) { ds = null; }
    if (!Array.isArray(ds) || !ds.length) ds = duLieuGoc();
    const luu = () => { try { localStorage.setItem(KHOA, JSON.stringify(ds)); } catch (e) { /* localStorage đầy hoặc bị chặn: vẫn chạy trên bộ nhớ */ } };
    const soDiem = v => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? null : n; };
    const hienDiem = n => (Math.round(n * 10) / 10).toString();
    const sapXep = () => ds.sort((a, b) => b.nam - a.nam || a.thuTu - b.thuTu || a.ma.localeCompare(b.ma, 'vi', { numeric: true }));

    /* ------------------------------------------------------------ Ô chọn năm (dạng lưới 12 năm như Dev) */
    function ganONam(wrap, khiDoi) {
        const inp = $('input', wrap), pop = document.createElement('div');
        pop.className = 'nam-pop'; wrap.appendChild(pop);
        let goc = 2020;
        const ve = () => {
            pop.innerHTML = `<div class="nam-pop-dau"><button type="button" data-lui title="10 năm trước">&laquo;</button><span>${goc}-${goc + 9}</span><button type="button" data-toi title="10 năm sau">&raquo;</button></div>
                <div class="nam-luoi">${Array.from({ length: 12 }, (_, i) => goc - 1 + i).map((n, i) => `<button type="button" data-nam="${n}" class="${i === 0 || i === 11 ? 'ngoai' : ''}${String(n) === inp.value ? ' chon' : ''}">${n}</button>`).join('')}</div>`;
        };
        inp.addEventListener('click', () => { goc = Math.floor((Number(inp.value) || new Date().getFullYear()) / 10) * 10; ve(); pop.classList.toggle('open'); });
        pop.addEventListener('mousedown', e => {
            e.preventDefault();
            const b = e.target.closest('button'); if (!b) return;
            if (b.hasAttribute('data-lui')) { goc -= 10; ve(); return; }
            if (b.hasAttribute('data-toi')) { goc += 10; ve(); return; }
            dat(b.dataset.nam); pop.classList.remove('open'); khiDoi && khiDoi();
        });
        document.addEventListener('mousedown', e => { if (!wrap.contains(e.target)) pop.classList.remove('open'); });
        $('.xoa-nam', wrap).addEventListener('click', () => { dat(''); khiDoi && khiDoi(); });
        function dat(v) { inp.value = v || ''; wrap.classList.toggle('co-gia-tri', !!v); $('.xoa-nam', wrap).style.setProperty('display', v ? 'block' : 'none', 'important'); }
        dat(inp.value);
        return { dat, lay: () => inp.value };
    }

    /* ------------------------------------------------------------ Khối điều kiện tìm kiếm thu gọn được */
    $$('[data-thu-gon-loc]').forEach(b => b.onclick = () => {
        const k = b.closest('.loc'); const thu = k.classList.toggle('loc-thu');
        b.innerHTML = thu ? '<i class="fa-solid fa-chevron-down"></i> Mở rộng' : '<i class="fa-solid fa-chevron-up"></i> Thu gọn';
    });

    /* ------------------------------------------------------------ MH01 - Lưới tiêu chí */
    const locNam = ganONam($('[data-o-nam]'));
    let loc = { ma: '', ten: '', nam: '', nhom: '' };
    const khop = (a, b) => !b || String(a || '').toLowerCase().includes(b.trim().toLowerCase());
    const trongLoc = d => khop(d.ma, loc.ma) && khop(d.ten, loc.ten) && (!loc.nam || String(d.nam) === loc.nam) && (!loc.nhom || d.nhom === loc.nhom);

    sapXep();
    const luoi = UI.luoi({
        bang: '#bangTieuChi', duLieu: ds, kichThuoc: 20, rong: MSG_RONG, locBoi: trongLoc, soNutThaoTac: 2,
        cot: [
            { hien: (d, stt) => stt },
            { hien: d => d.nam },
            { hien: d => `<span class="ma-tc">${esc(d.ma)}</span>` },
            { hien: d => esc(d.nhom) },
            { hien: d => `<div class="ten-tc">${esc(d.ten)}</div>` },
            { hien: d => hienDiem(d.diem) },
            { hien: d => d.pa.length }
        ],
        thaoTac: d => UI.nutThaoTac('cap-nhat', { title: 'Sửa tiêu chí', data: { sua: d.id } }) + UI.nutThaoTac('xoa', { data: { xoa: d.id } }),
        sauKhiVe: () => {
            $('#demTieuChi').textContent = ds.filter(trongLoc).length + ' tiêu chí';
            $$('[data-sua]', $('#bangTieuChi')).forEach(b => b.onclick = () => moTieuChi(ds.find(x => x.id === +b.dataset.sua)));
            $$('[data-xoa]:not([disabled])', $('#bangTieuChi')).forEach(b => b.onclick = () => xoaTieuChi(ds.find(x => x.id === +b.dataset.xoa)));
        }
    });
    function veLai() { sapXep(); luoi.ve(); }

    $('#btnTim').onclick = () => {
        loc = { ma: $('#locMa').value.trim(), ten: $('#locTen').value.trim(), nam: locNam.lay(), nhom: $('#locNhom').value };
        luoi.veLai();
    };
    $('#btnXoaLoc').onclick = () => {
        $('#locMa').value = ''; $('#locTen').value = ''; locNam.dat(''); $('#locNhom').value = '';
        loc = { ma: '', ten: '', nam: '', nhom: '' };
        luoi.veLai();
    };
    [$('#locMa'), $('#locTen')].forEach(o => o.addEventListener('keydown', e => { if (e.key === 'Enter') $('#btnTim').click(); }));

    /* ------------------------------------------------------------ MH02 - Popup Thêm mới / Cập nhật tiêu chí */
    let dangSua = null, paTam = [];
    function vePA() {
        const than = $('#bangPA tbody');
        than.innerHTML = paTam.length ? paTam.map((p, i) => `<tr>
            <td class="c-stt">${i + 1}</td>
            <td><div class="form-group"><input class="form-control" data-pa-nd="${i}" value="${esc(p.nd)}" placeholder="Nhập nội dung phương án chấm điểm..." required maxlength="1000"><div class="error-message"></div></div></td>
            <td class="c-diem"><div class="form-group"><input class="form-control text-right" data-pa-diem="${i}" value="${esc(p.diem)}" inputmode="decimal"><div class="error-message"></div></div></td>
            <td class="c-xoa">${UI.nutThaoTac('xoa', { title: 'Xóa phương án', data: { 'pa-xoa': i } })}</td></tr>`).join('')
            : '<tr class="rong"><td colspan="4">Không có dữ liệu</td></tr>';
        $$('[data-pa-nd]', than).forEach(o => o.oninput = () => { paTam[+o.dataset.paNd].nd = o.value; });
        $$('[data-pa-diem]', than).forEach(o => { o.oninput = () => { paTam[+o.dataset.paDiem].diem = o.value; }; o.onblur = () => chuanDiem(o, v => { paTam[+o.dataset.paDiem].diem = v; }); });
        $$('[data-pa-xoa]', than).forEach(b => b.onclick = () => { paTam.splice(+b.dataset.paXoa, 1); vePA(); });
    }
    // Ô điểm: số từ 0 đến 100, làm tròn theo bước 0,5, hiển thị 1 chữ số thập phân (như ô số của Dev)
    function chuanDiem(o, ghi) {
        const n = soDiem(o.value); if (n === null) return;
        const v = (Math.min(100, Math.max(0, Math.round(n * 2) / 2))).toFixed(1);
        o.value = v; ghi && ghi(v);
    }
    $('#tcDiem').addEventListener('blur', () => chuanDiem($('#tcDiem')));
    $('#btnThemPA').onclick = () => { paTam.push({ nd: '', diem: '0.0' }); vePA(); const o = $$('[data-pa-nd]').pop(); o && o.focus(); };

    function moTieuChi(d) {
        dangSua = d || null;
        $('#ppTieuChiTieuDe').textContent = d ? 'Cập nhật tiêu chí chấm điểm' : 'Thêm mới tiêu chí chấm điểm';
        $$('#ppTieuChiThan input, #ppTieuChiThan select, #ppTieuChiThan textarea').forEach(o => UI.xoaLoi(o));
        const namMoi = loc.nam || String(Math.max(...ds.map(x => x.nam), new Date().getFullYear()));
        $('#tcNam').value = d ? d.nam : namMoi;
        $('#tcNhom').value = d ? d.nhom : (loc.nhom || 'Nhóm I');
        $('#tcMa').value = d ? d.ma : '';
        $('#tcDiem').value = d ? Number(d.diem).toFixed(1) : '0.0';
        $('#tcThuTu').value = d ? d.thuTu : '0';
        $('#tcTen').value = d ? d.ten : '';
        $('#tcKhongPhatSinh').checked = d ? d.khongPhatSinh : false;
        $('#tcTheoVuViec').checked = d ? d.theoVuViec : false;
        $('#tcConApDung').checked = d ? d.conApDung : true;
        $('#tcHuongDan').value = d ? d.huongDan : '';
        paTam = d ? d.pa.map(p => ({ nd: p.nd, diem: Number(p.diem).toFixed(1) })) : [];
        vePA();
        $$('#ppTieuChiThan textarea[maxlength]').forEach(t => t.dispatchEvent(new Event('input')));
        UI.mo('ppTieuChi');
        $('#ppTieuChi .modal-body').scrollTop = 0;
    }
    $('#btnThem').onclick = () => moTieuChi(null);

    $('#btnLuuTC').onclick = () => {
        $$('#ppTieuChiThan input, #ppTieuChiThan textarea').forEach(o => { if (o.type !== 'checkbox' && !o.value.trim()) o.value = ''; });
        if (!UI.kiemTra('#ppTieuChiThan')) return;
        const nam = +$('#tcNam').value.trim(), ma = $('#tcMa').value.trim(), diem = soDiem($('#tcDiem').value);
        let loi = null;
        const bao = (o, s) => { UI.baoLoi(o, s); if (!loi) loi = o; };
        if (!/^\d{4}$/.test(String(nam))) bao($('#tcNam'), 'Năm áp dụng phải gồm 4 chữ số.');
        if (diem === null || diem <= 0) bao($('#tcDiem'), 'Giá trị Điểm tối đa bắt buộc phải lớn hơn 0.');   // [MSG-ERR-VAL-012]
        if (ds.some(x => x.nam === nam && x.ma.toLowerCase() === ma.toLowerCase() && (!dangSua || x.id !== dangSua.id)))
            bao($('#tcMa'), `Dữ liệu Mã tiêu chí '${ma}' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại.`);   // [MSG-ERR-VAL-009]
        paTam.forEach((p, i) => {
            const n = soDiem(p.diem), o = $(`[data-pa-diem="${i}"]`);
            if (n === null) bao(o, MSG_BAT_BUOC);
            else if (diem !== null && n > diem) bao(o, 'Điểm của phương án không được lớn hơn Điểm tối đa.');
        });
        if (loi) { setTimeout(() => { loi.focus(); loi.scrollIntoView({ block: 'center' }); }, 60); return; }
        const ban = {
            nam, ma, nhom: $('#tcNhom').value, ten: $('#tcTen').value.trim(), diem,
            thuTu: parseInt($('#tcThuTu').value, 10) || 0, khongPhatSinh: $('#tcKhongPhatSinh').checked,
            theoVuViec: $('#tcTheoVuViec').checked, conApDung: $('#tcConApDung').checked, huongDan: $('#tcHuongDan').value.trim(),
            pa: paTam.map(p => ({ nd: p.nd.trim(), diem: soDiem(p.diem) }))
        };
        if (dangSua) Object.assign(dangSua, ban); else ds.push(Object.assign({ id: Math.max(0, ...ds.map(x => x.id)) + 1 }, ban));
        luu(); UI.dong('ppTieuChi'); UI.toast('Lưu thành công.'); veLai();   // [MSG-SUC-APP-008]
    };

    /* ------------------------------------------------------------ Xóa tiêu chí */
    async function xoaTieuChi(d) {
        if (!d) return;
        const ok = await UI.xacNhan({ tieuDe: 'Xác nhận xóa', noiDung: `Bạn có chắc chắn muốn xóa bản ghi "${d.ma}" không?`, loai: 'danger' });   // [MSG-CFM-SYS-001]
        if (!ok) return;
        if (NAM_DA_CHAM.includes(d.nam)) { UI.toast('Tiêu chí của năm đã có đơn vị chấm điểm, không xóa được. Bỏ tích «Còn áp dụng» để ngừng dùng tiêu chí.', 'error'); return; }
        ds.splice(ds.indexOf(d), 1); luoi.ve();
        luu(); UI.toast('Xóa bản ghi thành công.');   // [MSG-SUC-SYS-006]
    }

    /* ------------------------------------------------------------ MH03 - Popup Sao chép từ năm */
    const kiemNutSC = () => { $('#btnLuuSC').disabled = !($('#scTu').value && $('#scSang').value.trim()); };
    $('#btnSaoChep').onclick = () => {
        const cacNam = [...new Set(ds.map(x => x.nam))].sort((a, b) => b - a);
        $('#scTu').innerHTML = '<option value=""></option>' + cacNam.map(n => `<option>${n}</option>`).join('');
        $('#scSang').value = '';
        $$('#ppSaoChepThan input, #ppSaoChepThan select').forEach(o => UI.xoaLoi(o));
        kiemNutSC(); UI.mo('ppSaoChep');
    };
    $('#scTu').addEventListener('change', kiemNutSC);
    $('#scSang').addEventListener('input', kiemNutSC);
    $('#btnLuuSC').onclick = () => {
        if (!UI.kiemTra('#ppSaoChepThan')) return;
        const tu = +$('#scTu').value, sang = $('#scSang').value.trim();
        if (!/^\d{4}$/.test(sang)) { UI.baoLoi($('#scSang'), 'Năm phải gồm 4 chữ số.'); $('#scSang').focus(); return; }
        if (+sang === tu) { UI.baoLoi($('#scSang'), 'Năm đích phải khác năm nguồn.'); $('#scSang').focus(); return; }
        const daCo = new Set(ds.filter(x => x.nam === +sang).map(x => x.ma.toLowerCase()));
        let id = Math.max(0, ...ds.map(x => x.id));
        const moi = ds.filter(x => x.nam === tu && !daCo.has(x.ma.toLowerCase()))
            .map(x => Object.assign(JSON.parse(JSON.stringify(x)), { id: ++id, nam: +sang }));
        UI.dong('ppSaoChep');
        if (!moi.length) { UI.toast(`Năm ${sang} đã có đủ các tiêu chí của năm ${tu}, không có tiêu chí nào được sao chép.`, 'info'); return; }
        ds.push(...moi); luu(); veLai();
        UI.toast(`Đã sao chép ${moi.length} tiêu chí từ năm ${tu} sang năm ${sang}.`);
    };
})();
