# Các điểm chờ xác nhận của bản dựng thử Mobile

Tệp gom các ghi chú «Chờ khách hàng» (ứng dụng Khách hàng) và «Cần BA xác nhận» (ứng dụng Cán bộ) trong thuyết minh của từng phần và từng màn (khung bên phải khi mở bản dựng thử). Mỗi dòng ghi mã màn để mở đúng chỗ, ví dụ `App_Khach_hang/index.html?demo=II.04-03`. Trả lời xong thì sửa tệp phần tương ứng và xóa ghi chú ở màn đó.

Lập ngày 22/12/2026, cập nhật ngày 24/12/2026. Ghi chú trùng nhau ở nhiều màn chỉ giữ một dòng.

## Ứng dụng Khách hàng

Các điểm còn lại đều chờ khách hàng cung cấp thông tin. Bản dựng đang dùng giá trị ghi ở cột «Bản dựng hiện tại».

| Phần, màn | Nội dung chờ khách hàng | Bản dựng hiện tại |
|---|---|---|
| II.01-03, II.01-12 | Cách VNeID xác định người dùng đăng nhập với tư cách cá nhân hay tổ chức | Cho chọn ở trang VNeID để xem hai trường hợp |
| II.02-17, II.03-03 | Danh mục sự kiện gửi thông báo đẩy, thời gian lưu thông báo, loại thông báo người dùng được tắt | Ba loại Hồ sơ, Hỗ trợ, Hệ thống |
| II.04 | Nội dung chi tiết 5 lớp kiểm tra dữ liệu (SRS ghi sẽ xác nhận thêm với khách hàng) | Theo các trường hợp SRS đã nêu |
| II.07-01, II.08-02, II.08-04 | Loại tài liệu, định dạng, dung lượng, số tệp tối đa của khối «Tài liệu kèm theo» (có trong danh sách UC v4, SRS và Website chưa có) | Không bắt buộc đính kèm |
| II.08-05 | Mức phí bản sao kèm thông báo (Cấu hình biểu phí chưa có) | 30.000 đồng theo trang Website |
| II.10-01 | Định dạng và các cột của tệp kết xuất hồ sơ | Excel, PDF; các cột như trên thẻ hồ sơ |
| II.11-16 | Nội dung mã QR trên văn bản chứng nhận và việc in mã QR | Coi là Mã hồ sơ thủ tục hành chính |
| II.20-01 | Nội dung bản in danh sách yêu cầu hỗ trợ | Theo các cột của danh sách |
| II.20-07, II.20-08 | Địa chỉ mới của ba Trung tâm (SRS còn ghi quận, phường cũ) | Giữ theo SRS |
| II.22-03 | Thang chấm điểm câu trả lời; chấm điểm và đánh giá là một hay hai thao tác | 1 đến 5 sao, hai thao tác riêng |
| TT-02 | Tên, địa chỉ và giao diện của Cổng thanh toán | Trang minh họa |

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

### Phần II.25 Báo cáo quản lý về BTNN

- (cả phần) Danh mục Loại cơ quan báo cáo [DM_43] chưa liệt kê giá trị (SRS và tệp danh mục chỉ có mặc định «UBND cấp tỉnh»); các dòng của MH02 lấy theo trang Website. MH02 vừa nhóm theo Loại cơ quan báo cáo vừa có trường lọc bắt buộc cùng tên, mặc định «UBND cấp tỉnh».
- (cả phần) Đơn vị báo cáo [DM_DON_VI], Tỉnh/Thành phố, Phường/Xã (danh mục địa bàn) không liệt kê giá trị nên bản dựng thử để chỉ đọc. Tên tệp kết xuất SRS không quy định; bản dựng thử đặt theo tên báo cáo và năm.
- (màn II.25-05 Thống kê chi tiết vụ việc YCBT theo cơ quan giải quyết bồi thường) Loại cơ quan của «Tòa án nhân dân tỉnh Lâm Đồng» trên Website là «Tòa án», không thuộc 04 giá trị đang dùng ở MH02; bản dựng thử ghi «Tòa án nhân dân tối cao».

