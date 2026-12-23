# Các điểm cần BA xác nhận của bản dựng thử Mobile

Tệp gom các ghi chú «Cần BA xác nhận» trong thuyết minh của từng phần và từng màn (khung bên phải khi mở bản dựng thử). Mỗi dòng ghi mã màn để mở đúng chỗ, ví dụ `App_Khach_hang/index.html?demo=II.04-03`. Trả lời xong thì sửa tệp phần tương ứng và xóa ghi chú ở màn đó.

Sinh ngày 22/12/2026 từ bản dựng thử. Ghi chú trùng nhau ở nhiều màn chỉ giữ một dòng.

## Ứng dụng Khách hàng

### Phần II.01 Xác thực người dùng

- (màn II.01-03) SRS Xác nhận thông tin tạo tài khoản không liệt kê nội dung Cây phân quyền; bản dựng theo trang Website HomePage_KH.html.
- (màn II.01-03, II.01-12) Website bắt buộc Số điện thoại và có Số điện thoại tổ chức; SRS không bắt buộc và không có trường này. Bản dựng theo SRS.
- (cả phần) Cách VNeID xác định người dùng đăng nhập với tư cách cá nhân hay tổ chức; bản dựng cho chọn ở trang VNeID để xem hai trường hợp.

### Phần II.02 Quản lý tài khoản cá nhân/ tổ chức

- (cả phần) SRS Quản lý tài khoản trực thuộc dùng thông điệp [MSG-SUC-SYS-001] «Lưu nháp hồ sơ thành công» cho cả Lưu, Khóa, Mở khóa, Đóng. Bản dựng dùng câu riêng cho từng thao tác theo Website.
- (cả phần) Tên Trung tâm Đăng ký mặc định lấy theo tệp danh mục dùng chung («Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội»), khác cách ghi trong SRS Yêu cầu hỗ trợ («Trung tâm đăng ký giao dịch, tài sản tại TP Hà Nội»).
- (màn II.02-11 Thêm mới, cập nhật tài khoản trực thuộc: bước Nhân viên) SRS ghi TH2 dùng [MSG-ERR-VAL-002] cho mọi lỗi định dạng; bản dựng báo câu riêng cho số điện thoại theo [MSG-ERR-VAL-003].
- (màn II.02-13 Thêm mới, cập nhật tài khoản trực thuộc: bước Xem lại) Nguồn chỉ VNeID mà không có Email thì hệ thống gửi thông báo Mẫu 4 qua kênh nào.
- (màn II.02-16 Ngôn ngữ) Website ghi nhớ ngôn ngữ theo phiên trình duyệt; ứng dụng đề xuất ghi nhớ trên thiết bị cho các lần mở sau.
- (màn II.02-17 Cài đặt thông báo) Danh sách loại thông báo và việc cho phép tắt thông báo hệ thống.
- (cả phần) Tên trường Email, Số điện thoại ở SRS Xem thông tin và SRS Cập nhật thông tin tài khoản khác nhau (có và không có chữ «cá nhân»).

### Phần II.03 Trang chủ, liên kết

- (màn II.03-03 Thông báo) Danh mục sự kiện gửi thông báo đẩy và thời gian lưu thông báo trên ứng dụng.
- (màn II.03-06 Giới thiệu hệ thống) Chức năng 7 «Đăng ký» (yêu cầu cấp tài khoản) trên mobile thực hiện qua đăng nhập bằng VNeID: lần đầu xác thực thì hệ thống mở màn xác nhận thông tin để tạo tài khoản. Cần BA xác nhận có cần thêm màn Đăng ký tài khoản mới không qua VNeID.

### Phần II.04 Đăng ký biện pháp bảo đảm

- (cả phần) Lệ phí 80.000 VNĐ lấy từ biểu phí trong SRS Tiếp nhận hồ sơ giấy (Website Quản trị) và trang Website; SRS Đăng ký mới chỉ ghi lấy theo Danh mục cấu hình Biểu phí.
- (cả phần) Tên Trung tâm theo [DM_08] trong SRS là «Trung tâm đăng ký giao dịch, tài sản tại TP …»; trang Website ghi «Trung tâm đăng ký, giao dịch tài sản tại TP …». Bản dựng thử dùng câu chữ SRS.
- (cả phần) SRS MH02 không có ô cam đoan; bản mobile bổ sung ô tích theo câu của Mẫu số 01 kèm Nghị định số 99/2022/NĐ-CP, chưa tích thì báo «Vui lòng tích xác nhận cam đoan trước khi gửi hồ sơ.».
- (cả phần) SRS chỉ ghi «CẢNH BÁO: Phương tiện không thuộc sở hữu...» (TH5); câu đầy đủ trên màn do bản dựng thử đề xuất.
- (màn II.04-09 Bước 5: Xem lại và gửi hồ sơ) «Sửa» ở đầu từng mục mở lại bước tương ứng (bổ sung cho mobile). Ô cam đoan bổ sung theo Mẫu số 01 (xem Cần BA xác nhận ở thuyết minh phần).
- (cả phần) SRS ghi 5 lớp kiểm tra dữ liệu «chi tiết sẽ confirm thêm với Khách hàng».
- (cả phần) Kiểu dữ liệu Số hợp đồng ở màn nhập là String(100), ở màn xem trước là Decimal(18,0); Biển số String(255) nhưng độ dài tối đa 50. Điểm này có ở cả SRS Đăng ký mới, Thay đổi, Xóa, Thông báo xử lý. Bản dựng dùng 100 và 50 ký tự.
- (màn II.04-07) SRS không nêu khoảng giá trị hợp lệ của Giờ, Phút, Ngày, Tháng, Năm ở khối Chứng khoán.

### Phần II.05 Đăng ký thay đổi biện pháp bảo đảm

- (cả phần) SRS và Website không có bước «cam đoan» trước khi nộp nên bản dựng thử không thêm bước này.
- (cả phần) Mức phí đăng ký thay đổi (bản dựng thử dùng 60.000 đồng của trang Website); tiêu đề động khối III khi loại hình là Hợp đồng (bản dựng thử dùng «Thông tin chung»).
- (cả phần) SRS dùng chữ in hoa cho tiêu đề «Gửi Hồ Sơ Thành Công» và nút «ĐỒNG Ý»; mobile viết hoa chữ đầu câu.
- (cả phần) SRS vừa mô tả Số đăng ký và Cơ quan cấp giấy chứng nhận là một cột nhập gộp, vừa mô tả hai cột riêng; bản dựng dùng một cột gộp như Đăng ký mới.
- (cả phần) Người yêu cầu đăng ký và Loại hợp đồng cùng dẫn mã [DM_03]; SRS Xóa đăng ký ghi [DM_17] cho Người yêu cầu đăng ký.

### Phần II.06 Xóa đăng ký biện pháp bảo đảm

- (cả phần) SRS và Website không có bước «cam đoan» trước khi gửi nên bản dựng thử không thêm bước này.
- (cả phần) SRS ghi chỉ hiển thị «các căn cứ xóa đăng ký được phép áp dụng cho khách hàng» nhưng không liệt kê; bản dựng thử dùng 9 căn cứ đầu của danh mục Căn cứ xóa đăng ký.
- (cả phần) Lệ phí 20.000 đồng theo ví dụ của SRS và trang Đăng ký (II.04); Số đăng ký xóa mẫu có dạng «<số đăng ký lần đầu>-XĐ»; «Mã hồ sơ gốc» ở khối kết quả miễn phí hiểu là mã hồ sơ đăng ký lần đầu.
- (cả phần) Khi cập nhật hồ sơ nháp, SRS ẩn «Quay lại», «Lưu nháp», «Tiếp tục»; mobile đi tuần tự nên vẫn có «Tiếp tục» để mở các phần sau, «Cập nhật» đặt trên thanh điều hướng.
- (cả phần) Thông báo bắt buộc [MSG-ERR-VAL-001] ghi hai câu khác nhau trong SRS Xóa: «Trường này bắt buộc nhập» (MH01) và «Đây là trường bắt buộc» (MH02); bản dựng dùng câu thứ hai theo danh mục thông điệp.

### Phần II.07 Yêu cầu cung cấp thông tin

- (cả phần) SRS không có trường «Hình thức nhận kết quả»; bản dựng thử không thêm trường này, kết quả nhận bằng tệp PDF ký số trên ứng dụng.
- (cả phần) SRS không ghi mức lệ phí; bản dựng thử dùng 15.000 VNĐ theo trang Website. Điều kiện miễn phí theo biểu phí cấu hình, SRS chưa nêu cụ thể.
- (màn II.07-02 Xem lại yêu cầu trước khi gửi) Có giữ bước Xem lại trên mobile hay gửi ngay như Website.
- (cả phần) Khối «Tài liệu kèm theo» có trong danh sách UC v4 nhưng SRS và Website chưa có (áp dụng cả II.08).

### Phần II.08 Yêu cầu cung cấp bản sao

- (cả phần) SRS Bản sao văn bản chứng nhận ghi câu lỗi Số lượng không hợp lệ «Số lượng bản sao phải là số nguyên dương lớn hơn 0», trong khi danh mục thông điệp [MSG-ERR-VAL-012] là «Giá trị [Tên trường] bắt buộc phải lớn hơn 0.». Bản dựng thử dùng câu trong SRS.
- (cả phần) Đơn giá 30.000 VNĐ một bản lấy theo trang Website, SRS chỉ ghi tính theo biểu phí.
- (cả phần) SRS dùng câu «tối đa 100 bản» cho cả trường hợp nhập không phải số nguyên dương.

### Phần II.09 Thông báo xử lý tài sản bảo đảm

- (cả phần) MH01 vừa ghi nhập Số thông báo xử lý vào ô «Số đăng ký lần đầu», vừa có trường riêng «Số thông báo xử lý» cho thông báo có nguồn Tài sản chưa đăng ký BPBĐ, nhưng chưa nêu cách xác định nguồn trước khi tra cứu. Bản dựng thử dùng một ô nhận cả hai loại số.
- (cả phần) SRS dẫn danh mục [DM_03] cho Người yêu cầu đăng ký, nhưng tại tài liệu tổng hợp mã này là Loại hợp đồng. Bản dựng thử dùng 02 giá trị SRS liệt kê.
- (cả phần) Lệ phí 80.000 VNĐ lấy theo trang Website cho cả ba loại thông báo; SRS chỉ ghi tính theo biểu phí.
- (cả phần) UC347 Tra cứu hồ sơ đăng ký thông báo xử lý chưa có mô tả riêng trong SRS. Màn II.09-14 dựng theo SRS Quản lý yêu cầu đã đăng ký (bộ lọc, trạng thái, thao tác theo trạng thái) và giao dịch của UC (hiển thị mặc định, tra cứu theo tham số, sắp xếp, kết xuất ra tệp).
- (màn II.09-10 Thay đổi thông báo: tài sản xử lý) Nút «Thêm tài sản bổ sung mới» áp dụng cho mọi nguồn tài sản hay chỉ thông báo có nguồn Tài sản chưa đăng ký BPBĐ; bản dựng thử hiển thị cho mọi nguồn.
- (cả phần) Lý do xử lý: 500 ký tự ở màn nhập, 2000 ở xem trước; Địa điểm xử lý: 500 và 255; Thời gian xử lý: Date và Datetime. Bản dựng theo màn nhập.
- (cả phần) Thời điểm đăng ký, hiệu lực ở luồng thay đổi lấy theo hồ sơ gốc, ở luồng xóa lấy theo thông báo gốc.
- (cả phần) Luồng xóa có nút Cập nhật, Hủy cho hồ sơ Lưu nháp nhưng không có nút Lưu nháp.

### Phần TT Thanh toán trực tuyến

- (cả phần) SRS chỉ gọi chung là «Cổng thanh toán», chưa nêu tên, địa chỉ và giao diện của cổng; nội dung trang cổng ở TT-02 là minh họa.
- (màn TT-01) SRS có trường «Ghi chú biểu phí» dưới Số tiền lệ phí nhưng không nêu câu chữ theo từng loại hồ sơ; bản dựng không hiện trường này theo quy tắc không đưa ghi chú nguồn lên màn hình.

### Phần II.10 Quản lý yêu cầu đăng ký đã thực hiện

- (cả phần) SRS không có thao tác «Bổ sung hồ sơ», «Rút yêu cầu», «Sao chép hồ sơ» cho khách hàng; bản dựng thử không dựng các thao tác này.
- (cả phần) Hồ sơ Chờ thanh toán đã có Số đăng ký chưa (SRS Thanh toán nhiều hồ sơ hiển thị cột Số đăng ký; Trang chủ để trống). Bản dựng thử hiển thị Mã hồ sơ khi chưa có Số đăng ký.
- (cả phần) SRS Tab Phiếu đăng ký tham chiếu «Danh mục Loại trường hợp đăng ký [DM_01]» nhưng danh mục chung DM_01 là Loại hình giao dịch; bộ lọc dùng 6 giá trị theo Website.
- (cả phần) Định dạng tệp và danh sách cột khi kết xuất hồ sơ; dạng Số đăng ký của thay đổi, xóa thông báo xử lý (mẫu đang dùng -TBXL-01, -TBXL-XĐ).

### Phần II.11 Tra cứu thông tin

- (cả phần) Nội dung mã QR in trên văn bản chứng nhận (bản dựng thử coi là Mã hồ sơ thủ tục hành chính).
- (màn II.11-16 Quét mã QR trên văn bản chứng nhận) Nội dung mã QR (mã hồ sơ thủ tục hành chính hay số đăng ký) và việc in mã QR trên văn bản chứng nhận.
- (cả phần) Trường định danh theo Loại chủ thể khác nhau giữa SRS Tra cứu và SRS Yêu cầu cung cấp thông tin dù cùng dẫn [DM_06] (ví dụ Tổ chức khác: Mã số thuế và Tên tổ chức; Công dân Việt Nam: 9 hoặc 12 số và chỉ 12 số). Bản dựng theo đúng từng SRS.
- (cả phần) Mức phí cấp mã 300.000 và 10.000 VNĐ lấy theo trang Website.

### Phần II.20 Quản lý yêu cầu hỗ trợ

- (cả phần) SRS dùng «Khác» ở popup Đánh giá của danh sách và «Ý kiến khác» ở màn chi tiết; bản dựng dùng thống nhất «Ý kiến khác».
- (cả phần) Cách hệ thống xác định Loại yêu cầu hỗ trợ (Biện pháp bảo đảm hoặc Bồi thường nhà nước) khi tạo trên ứng dụng; bản dựng ghi Biện pháp bảo đảm.
- (cả phần) Tên ba Trung tâm trong danh sách Cơ quan tiếp nhận theo SRS này khác tên trong danh mục Trung tâm giao dịch bảo đảm.
- (màn II.20-08, II.20-09) Mã yêu cầu của khách vãng lai dạng HT-[YYYY]-[4 số], của người dùng đã đăng nhập dạng HT-[YYYYMMDD]-[6 số]; hai câu lỗi tệp cũng khác nhau. SRS ghi yêu cầu của khách vãng lai chưa lưu vào danh sách chung.
- (màn II.20-07, II.20-08) Địa chỉ ba Trung tâm trong SRS còn ghi quận, phường cũ (Q. Nam Từ Liêm, Q.3, Q. Sơn Trà).

### Phần II.22 Câu hỏi thường gặp

- (cả phần) Website gọi là «Trợ lý AI»; trên ứng dụng đặt tên «Trợ lý hỏi đáp» cho dễ hiểu. Cần BA xác nhận tên hiển thị.
- (cả phần) Lĩnh vực ghi cho câu hỏi bị từ chối tư vấn (bản dựng ghi «Không thuộc lĩnh vực hỗ trợ», chỉ hiện ở tab Tất cả của Lịch sử).
- (màn II.22-03) Thang chấm điểm câu trả lời (bản dựng dùng 1 đến 5 sao); chấm điểm và đánh giá là hai thao tác hay một. Giao dịch này có trong UC v4, SRS và Website chưa có.
- (màn II.22-04) Cách sắp xếp «Mức độ liên quan» khi không có từ khóa.

### Phần II.23 Văn bản quy phạm pháp luật

- (cả phần) UC517, UC518 trong danh sách UC chỉ ghi lĩnh vực Bồi thường nhà nước; SRS Website có hai tab Biện pháp bảo đảm (mặc định) và Bồi thường nhà nước nên bản dựng giữ cả hai tab.
- (cả phần) Tệp danh mục dùng chung có thêm giá trị Tình trạng hiệu lực «Chưa có hiệu lực». Văn bản đã ban hành nhưng chưa có hiệu lực (ví dụ Luật số 15/2026/QH16, có hiệu lực từ 01/3/2027) hiển thị tình trạng nào; bản dựng chưa đưa văn bản này vào dữ liệu mẫu.
- (màn II.23-02) Tệp văn bản chính và «Tài liệu đính kèm» là hai loại tệp hay một.

## Ứng dụng Cán bộ

### Phần II.01 Quản lý xác thực người dùng

- (cả phần) (1) đăng nhập nhanh bằng sinh trắc có thay cho bước OTP khi nhóm tài khoản bật xác thực đa nhân tố không; (2) SRS chưa có màn Đổi mật khẩu chủ động của cán bộ (UC582), bản dựng thử dùng lại quy tắc MH02.

### Phần TC Trang chủ, thông báo và cá nhân

- (cả phần) (1) Trang chủ chỉ hiện thẻ của chức năng có trên ứng dụng (Quản lý yêu cầu hỗ trợ); các thẻ khác của Website (Tiếp nhận hồ sơ, Phiếu đăng ký, Ký duyệt hồ sơ, Quản trị hệ thống…) không hiện vì nghiệp vụ đó chỉ làm trên Website; (2) chưa có SRS cho danh sách thông báo và cài đặt thông báo, bản dựng thử theo trang Website danh_sach_thong_bao.html; (3) loại thông báo trên ứng dụng cán bộ.
- (màn TC-04 Nghiệp vụ) Ô chỉ hiện khi tài khoản được phân quyền menu tương ứng trên Website (như Trang chủ Website).
- (màn TC-07 Cài đặt thông báo) Danh sách loại thông báo (bản dựng thử đề xuất theo nghiệp vụ có trên ứng dụng).

### Phần II.21 Quản lý yêu cầu hỗ trợ - quản trị

- (cả phần) (1) SRS ghi mặc định «Cán bộ xử lý» của Chuyên viên là chính tài khoản đó, khi đó yêu cầu Chờ tiếp nhận (chưa phân công) bị ẩn và thẻ Trang chủ mở ra không có dữ liệu; mobile để mặc định «Tất cả cán bộ» trong phạm vi được xem; (2) khách hàng cập nhật thông tin làm rõ thì yêu cầu về Chờ tiếp nhận, Cán bộ xử lý giữ nguyên hay bỏ.
- (màn II.21-05 Trả lời yêu cầu hỗ trợ) Khác Website: mobile không có cột «Tên tài liệu, văn bản» cho từng tệp; tên tài liệu lấy theo tên tệp (bỏ phần mở rộng). Cần BA xác nhận.

### Phần II.12 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký

- (cả phần) Tài liệu đính kèm trên điện thoại lấy tên tệp làm «Tên tài liệu, văn bản», chưa có ô sửa tên; lỗi định dạng (CLDK-003) và dung lượng (FILE-004) chưa minh họa vì bảng chọn tệp chung chỉ có tệp hợp lệ. Ô chọn có tìm kiếm (Người thực hiện) dùng danh sách chọn chung chưa có ô tìm.
- (màn II.12-05 Lập đề nghị: Tài liệu đính kèm (phần 3/4)) Khác Website: không có ô «Tên tài liệu, văn bản»; tên tài liệu lấy theo tên tệp (Cần BA xác nhận).
- (màn II.12-10 Lịch sử xử lý đề nghị) SRS chưa có màn hiển thị lịch sử xử lý của đề nghị.

### Phần II.13 Quản lý tham mưu xây dựng VBQPPL, chương trình, kế hoạch công tác

- (cả phần) SRS dùng mã UC231 đến UC236; danh sách UC v4 dùng UC363 đến UC368. Cần BA xác nhận: thống nhất mã UC trong SRS.
- (cả phần) Danh mục cơ quan ban hành, cơ quan giải quyết kiến nghị, 45 chủ đề và 265 đề mục pháp điển chưa có trong danh mục dùng chung: giá trị trên màn là minh họa. Cần BA xác nhận nguồn danh mục.
- (màn II.13-04 Thêm mới, cập nhật tham mưu xây dựng VBQPPL) Tệp: .pdf, .doc, .docx, .zip, .rar, .xls, .xlsx; tối đa 25MB. Loại văn bản lấy theo danh mục Loại văn bản QPPL (SRS ghi mã danh mục riêng, bản dựng dùng các giá trị của danh mục dùng chung). Cần BA xác nhận mã danh mục.
- (màn II.13-06 Tra cứu chương trình, kế hoạch công tác) SRS ghi Loại kế hoạch «năm, quý, tháng, chuyên đề» nhưng form Nhập không có trường Loại kế hoạch; Trạng thái thực hiện ghi «Đang triển khai, Hoàn thành, Trễ hạn...» khác danh sách trạng thái của form.
- (màn II.13-15 Thêm mới, cập nhật hồ sơ rà soát - Bước 4: Hệ thống hóa, hợp nhất, pháp điển) Tự tính: Thời điểm hệ thống hóa (31/12 năm cuối kỳ); Mã đề mục theo chủ đề và đề mục; Thời hạn hoàn thành hợp nhất. Cần BA xác nhận: mốc tính thời hạn hợp nhất (bản dựng lấy Ngày ban hành ở bước 2 cộng 5 ngày làm việc), cách xác định văn bản phức tạp, định dạng mã đề mục.

### Phần II.14 Quản lý kiểm tra và theo dõi thi hành pháp luật

- (cả phần) Danh sách UC v4 mục II không có UC lập kế hoạch (SRS UC224, UC228); bản dựng vẫn có các màn Thêm mới, cập nhật kế hoạch (II.14-03 đến II.14-06) để trọn luồng.
- (màn II.14-09 Danh sách kết quả thực hiện) Thêm kết quả: chỉ cho đợt Hoàn thành chưa có kết quả; không còn đợt nào thì báo «Không có đơn vị đã hoàn thành đợt để thêm kết quả.» (Cần BA xác nhận câu thông báo).

### Phần II.15 Quản lý hướng dẫn nghiệp vụ và thẩm định

- (cả phần) SRS ghi thông báo «Đã reset bộ lọc.»; bản dựng dùng «Đã thiết lập lại bộ lọc.» theo văn phong chuẩn mực. Danh sách đơn vị gửi yêu cầu, cơ quan chủ trì soạn thảo là ví dụ trong SRS.

### Phần II.16 Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học

- (cả phần) Danh sách tính năng Mobile không có Use case tạo kế hoạch tập huấn (UC238) và tạo kế hoạch nghiên cứu khoa học (UC242) của Website; bản dựng vẫn có màn tạo mới (II.16-04, II.16-08) và gắn vào UC381, UC384.
- (màn II.16-04 Tạo kế hoạch mới, sửa thông tin kế hoạch) «Cập nhật» (chức năng 6): thiếu trường bắt buộc [MSG-ERR-VAL-001] (TH1); kinh phí không phải số nguyên không âm (TH2, cần BA xác nhận câu thông báo); Từ ngày lớn hơn Đến ngày [MSG-ERR-VAL-007] dưới ô Từ ngày (TH3).
- (màn II.16-15 Xóa kết quả nghiệm thu) Bổ sung cho mobile: «Xác thực bằng Face ID» (Android: vân tay) thay cho nhập mật khẩu. Cần BA xác nhận vì SRS yêu cầu mật khẩu quản trị. Bản dựng coi mật khẩu dưới 6 ký tự là sai để minh họa TH3.

### Phần II.17 Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo

- (cả phần) [BR_TCD_02] cho sửa hạn giải quyết nhưng bảng mô tả ghi trường Thời hạn giải quyết chỉ đọc; bản dựng để chỉ đọc. Trường «Quốc gia» được nhắc ở Tỉnh/Thành phố nhưng không có trong bảng; bản dựng chỉ làm địa bàn Việt Nam.
- (màn II.17-01 Danh sách hồ sơ tiếp công dân) Xuất Excel: rỗng báo «Không có dữ liệu để kết xuất Excel»; hợp lệ báo «Hệ thống đang kết xuất Sổ theo dõi...», sau 1,5 giây báo «Kết xuất file Excel thành công!» rồi mở bảng chia sẻ tệp. Khác Website: bỏ vế «Trình duyệt bắt đầu tải xuống» vì ứng dụng không có trình duyệt. Cần BA xác nhận tên tệp; bản dựng dùng So_theo_doi_tiep_cong_dan_KNTC_22122026.xlsx.
- (màn II.17-02 Xem chi tiết hồ sơ tiếp công dân) Tố cáo có bảo mật mà cán bộ đang xem không phải người nhập hồ sơ: họ tên, số định danh, địa chỉ, số điện thoại, email thay bằng «[Được bảo mật danh tính]» [BR_TCD_04]. Cần BA xác nhận: cán bộ này có được Chỉnh sửa, Xóa hồ sơ không; bản dựng ẩn hai thao tác.
- (màn II.17-04 Thêm mới, cập nhật hồ sơ - Phần 2 Người gửi) Kiểm tra định dạng (TH8): CCCD 12 chữ số; Mã số thuế 10 hoặc 14 chữ số; số điện thoại Việt Nam 10 số bắt đầu bằng 0 hoặc nước ngoài 8 đến 15 ký tự có dấu +; email. Ngày sinh nhỏ hơn ngày hiện tại; Ngày cấp nhỏ hơn ngày hiện tại và lớn hơn Ngày sinh. Cần BA xác nhận câu thông báo lỗi định dạng (SRS chưa ghi câu chữ) và giá trị danh mục Giới tính [DM_23] (bản dựng dùng Nam, Nữ).
- (màn II.17-04 Thêm mới, cập nhật hồ sơ - Phần 2 Người gửi) «Lưu nháp» (góc phải thanh tiêu đề, có từ phần 2 đến Xem lại): chỉ bắt buộc Họ và tên công dân hoặc Tên tổ chức (TH1); lưu trạng thái Lưu nháp (sửa hồ sơ thì giữ trạng thái cũ), báo «Đã lưu nháp dữ liệu hồ sơ tiếp công dân thành công!», về danh sách. Cần BA xác nhận: bộ lọc Trạng thái hồ sơ chưa có giá trị Lưu nháp.
- (màn II.17-05 Thêm mới, cập nhật hồ sơ - Phần 3 Nội dung vụ việc) Chức năng 2 TH2 ghi điều kiện lớn hơn 20MB nhưng câu báo ghi «vượt quá 25MB».
- (màn II.17-07 Thêm mới, cập nhật hồ sơ - Xem lại) Khi không tích gửi Email, câu thông báo bỏ vế «Đã gửi Email...» (bản dựng chỉ giữ vế đầu).

### Phần II.18 Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp

- (cả phần) Lãnh đạo Cục, Lãnh đạo đơn vị chỉ được xem, tra cứu, kết xuất. Danh sách tính năng Mobile chỉ ghi Cán bộ nghiệp vụ dùng phần này; nếu Lãnh đạo dùng ứng dụng thì ẩn nút thêm mới, Cập nhật, menu ⋯.

### Phần II.19 Quản lý thực hiện theo phân công của lãnh đạo đơn vị

- (cả phần) Lãnh đạo Cục, Lãnh đạo đơn vị chỉ được xem, tra cứu, kết xuất. Danh sách tính năng Mobile chỉ ghi Cán bộ nghiệp vụ dùng phần này; nếu Lãnh đạo dùng ứng dụng thì ẩn nút thêm mới, Cập nhật, menu ⋯.
- (cả phần) Giá trị lãnh đạo giao việc theo SRS chỉ gồm Cục trưởng, Phó Cục trưởng phụ trách; nhiệm vụ do lãnh đạo Trung tâm giao chưa có giá trị phù hợp.

### Phần II.24 Báo cáo quản lý về BPBĐ

- (cả phần) 8 tính năng UC404 đến UC411 ứng với 8 báo cáo MH01 đến MH08 của SRS Báo cáo kết quả công tác BPBĐ (trên Website là UC292 đến UC299). SRS Báo cáo quản lý BPBĐ và bản bổ sung là các báo cáo thống kê hồ sơ đăng ký, không thuộc 8 tính năng này. Cần BA xác nhận căn cứ này.
- (cả phần) Tên Trung tâm lấy đúng Danh mục Trung tâm giao dịch bảo đảm [DM_08] («Trung tâm đăng ký, giao dịch tài sản tại TP Hà Nội»), khác cách ghi trên Website («Trung tâm Đăng ký giao dịch, tài sản tại Hà Nội»).

### Phần II.25 Báo cáo quản lý về BTNN

- (cả phần) Danh mục Loại cơ quan báo cáo [DM_43] chưa liệt kê giá trị (SRS và tệp danh mục chỉ có mặc định «UBND cấp tỉnh»); các dòng của MH02 lấy theo trang Website. MH02 vừa nhóm theo Loại cơ quan báo cáo vừa có trường lọc bắt buộc cùng tên, mặc định «UBND cấp tỉnh».
- (cả phần) Đơn vị báo cáo [DM_DON_VI], Tỉnh/Thành phố, Phường/Xã (danh mục địa bàn) không liệt kê giá trị nên bản dựng thử để chỉ đọc. Tên tệp kết xuất SRS không quy định; bản dựng thử đặt theo tên báo cáo và năm.
- (màn II.25-05 Thống kê chi tiết vụ việc YCBT theo cơ quan giải quyết bồi thường) Loại cơ quan của «Tòa án nhân dân tỉnh Lâm Đồng» trên Website là «Tòa án», không thuộc 04 giá trị đang dùng ở MH02; bản dựng thử ghi «Tòa án nhân dân tối cao».

