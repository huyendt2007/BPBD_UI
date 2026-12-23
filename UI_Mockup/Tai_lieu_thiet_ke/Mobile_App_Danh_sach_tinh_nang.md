# Danh sách tính năng của 2 ứng dụng Mobile phân hệ Biện pháp bảo đảm

Căn cứ: mục «II. Ứng dụng Mobile» của tệp `TKCS va TKCT/20261217_BTP_GDBD_S7_2026_PM_DieuChinh_UC_v4.xlsx`, sheet «Tổng hợp sau điều chỉnh» (sửa lần cuối ngày 18/12/2026). Tên tính năng giữ đúng tên Use case trong tệp, chỉ bỏ cụm «trên mobile» ở cuối. Bản dựng thử giao diện: [Mobile_App](../Mobile_App/index.html), mỗi phần một tệp, mã màn ghi ở cột «Màn hình trong bản dựng thử» (ví dụ II.04-03 là màn số 03 của phần II.4). Bản tổng quan cũ ngày 21/12/2026: [Mobile_App_tong_quan.html](Mobile_App_tong_quan.html).

## Tóm tắt

Mục II có 114 tính năng còn hiệu lực, chia theo người dùng thành 2 ứng dụng. Mọi tính năng thuộc Giai đoạn 2.

| Ứng dụng | Người dùng | Số phần | Số tính năng |
|---|---|---|---|
| Ứng dụng Khách hàng | Cá nhân, tổ chức (NSD) | 14 | 67 |
| Ứng dụng Cán bộ | Đăng ký viên; Cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm; Cán bộ Trung tâm đăng ký, cán bộ cơ quan quản lý, quản trị hệ thống (đăng nhập) | 10 | 47 |
| Ghi «Bỏ» trong danh sách UC, vẫn dựng trong Ứng dụng Cán bộ | Đăng ký viên, Cán bộ có thẩm quyền ký; Cán bộ nghiệp vụ BTNN | 2 | 12 |

Danh sách phần của từng ứng dụng:

| Phần của Ứng dụng Khách hàng | Số tính năng |
|---|---|
| II.1 Quản lý xác thực người dùng | 4 |
| II.2 Quản lý tài khoản cá nhân/ tổ chức | 5 |
| II.3 Trang chủ, liên kết | 2 |
| II.4 Đăng ký biện pháp bảo đảm | 8 |
| II.5 Đăng ký thay đổi BPBĐ | 8 |
| II.6 Xóa đăng ký | 8 |
| II.7 Yêu cầu cung cấp thông tin | 1 |
| II.8 Yêu cầu cung cấp bản sao | 2 |
| II.9 Thông báo xử lý tài sản | 4 |
| II.10 Quản lý yêu cầu đăng ký đã thực hiện | 10 |
| II.11 Tra cứu thông tin | 5 |
| II.20 Quản lý yêu cầu hỗ trợ | 4 |
| II.22 Câu hỏi thường gặp | 4 |
| II.23 Văn bản quy phạm pháp luật | 2 |

| Phần của Ứng dụng Cán bộ | Số tính năng |
|---|---|
| II.1 Quản lý xác thực người dùng | 4 |
| II.13 Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác | 6 |
| II.14 Quản lý kiểm tra và theo dõi thi hành pháp luật | 6 |
| II.15 Quản lý hướng dẫn nghiệp vụ và thẩm định | 6 |
| II.16 Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học | 7 |
| II.17 Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo | 2 |
| II.18 Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp | 2 |
| II.19 Quản lý thực hiện theo phân công của lãnh đạo đơn vị | 2 |
| II.21 Quản lý yêu cầu hỗ trợ - quản trị | 4 |
| II.24 Báo cáo quản lý về BPBĐ | 8 |

## 1. Ứng dụng Khách hàng (67 tính năng)

Người dùng là cá nhân, tổ chức có tài khoản trên Website khách hàng. Thanh tab: Trang chủ, Đăng ký, Hồ sơ, Tra cứu, Cá nhân.

### Phần II.1 Quản lý xác thực người dùng (4 tính năng)
Vị trí trong ứng dụng: Màn Đăng nhập; Đổi mật khẩu và Đăng xuất ở tab Cá nhân.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 1 | Đăng nhập tài khoản cá nhân/ tổ chức | UC308 | II.01-01 đến 05 |
| 2 | Đăng xuất tài khoản cá nhân/ tổ chức | UC311 | II.01-10 đến 11 |
| 3 | Quên mật khẩu tài khoản cá nhân/ tổ chức | UC310 | II.01-06 đến 07 |
| 4 | Đổi mật khẩu tài khoản cá nhân/ tổ chức | UC309 | II.01-08 |

### Phần II.2 Quản lý tài khoản cá nhân/ tổ chức (5 tính năng)
Vị trí trong ứng dụng: Tab Cá nhân.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 5 | Cập nhật thông tin tài khoản người sử dụng | UC300 | II.02-03 đến 07 |
| 6 | Thêm mới người dùng trong tài khoản chính | UC301 | II.02-10 đến 14 |
| 7 | Cập nhật thông tin người dùng trong tài khoản chính | UC302 | II.02-09 đến 13, II.02-15 |
| 8 | Đóng người dùng trong tài khoản chính | UC303 | II.02-09, II.02-15 |
| 9 | Tra cứu người dùng trong tài khoản chính | UC304 | II.02-02, II.02-08 đến 09 |

### Phần II.3 Trang chủ, liên kết (2 tính năng)
Vị trí trong ứng dụng: Tab Trang chủ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 10 | Hiển thị trang chủ của hệ thống | UC306 | II.03-01, II.03-06 |
| 11 | Hiển thị thông tin liên kết | UC307 | II.03-02, II.03-04 |

### Phần II.4 Đăng ký biện pháp bảo đảm (8 tính năng)
Vị trí trong ứng dụng: Tab Đăng ký.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 12 | Đăng ký mới BPBĐ bằng tài sản là phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...) | UC312 | II.04-01, II.04-03 đến 09 |
| 13 | Đăng ký mới BPBĐ bằng tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt | UC316 | II.04-01, II.04-03 đến 09 |
| 14 | Đăng ký mới BPBĐ bằng tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản | UC320 | II.04-01, II.04-03 đến 07, II.04-09 |
| 15 | Đăng ký mới BPBĐ bằng Các động sản khác (Tài sản trí tuệ; tài sản số; tiền và giấy tờ có giá; hàng tiêu dùng; kim khí quý, đá quý; nguyên, nhiên vật liệu; nông sản; máy móc thiết bị; ...) | UC324 | II.04-01, II.04-03 đến 07, II.04-09 |
| 16 | Đăng ký mới BPBĐ bằng Cây hằng năm, công trình tạm | UC328 | II.04-01, II.04-03 đến 07, II.04-09 |
| 17 | Đăng ký mới BPBĐ bằng Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ | UC332 | II.04-01, II.04-03 đến 07, II.04-09 |
| 18 | Đăng ký mới BPBĐ bằng Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung | UC336 | II.04-01, II.04-03 đến 07, II.04-09 |
| 19 | Đăng ký mới BPBĐ bằng các loại Hợp đồng | UC340 | II.04-01, II.04-03 đến 07, II.04-09 |

### Phần II.5 Đăng ký thay đổi BPBĐ (8 tính năng)
Vị trí trong ứng dụng: Tab Hồ sơ (chọn hồ sơ đã hoàn thành) hoặc tab Đăng ký.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 20 | Đăng ký thay đổi BPBĐ bằng tài sản là phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...) | UC313 | II.05-01 đến 12, II.05-21 đến 23 |
| 21 | Đăng ký thay đổi BPBĐ bằng tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt | UC317 | II.05-01 đến 10, II.05-13 đến 14, II.05-21 đến 23 |
| 22 | Đăng ký thay đổi BPBĐ bằng tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản | UC321 | II.05-01 đến 10, II.05-15, II.05-21 đến 23 |
| 23 | Đăng ký thay đổi BPBĐ bằng Các động sản khác (Tài sản trí tuệ; tài sản số; tiền và giấy tờ có giá; hàng tiêu dùng; kim khí quý, đá quý; nguyên, nhiên vật liệu; nông sản; máy móc thiết bị; ...) | UC325 | II.05-01 đến 10, II.05-16, II.05-21 đến 23 |
| 24 | Đăng ký thay đổi BPBĐ bằng Cây hằng năm, công trình tạm | UC329 | II.05-01 đến 10, II.05-17, II.05-21 đến 23 |
| 25 | Đăng ký thay đổi BPBĐ bằng Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ | UC333 | II.05-01 đến 10, II.05-18, II.05-21 đến 23 |
| 26 | Đăng ký thay đổi BPBĐ bằng Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung | UC337 | II.05-01 đến 10, II.05-19, II.05-21 đến 23 |
| 27 | Đăng ký thay đổi BPBĐ bằng các loại Hợp đồng | UC341 | II.05-01 đến 10, II.05-12, II.05-20 đến 23 |

### Phần II.6 Xóa đăng ký (8 tính năng)
Vị trí trong ứng dụng: Tab Hồ sơ (chọn hồ sơ đã hoàn thành) hoặc tab Đăng ký.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 28 | Xóa đăng ký BPBĐ bằng tài sản là phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...) | UC314 | II.06-01 đến 12 |
| 29 | Xóa đăng ký BPBĐ bằng tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt | UC318 | II.06-01 đến 12 |
| 30 | Xóa đăng ký BPBĐ bằng tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản | UC322 | II.06-01 đến 12 |
| 31 | Xóa đăng ký BPBĐ bằng Các động sản khác (Tài sản trí tuệ; tài sản số; tiền và giấy tờ có giá; hàng tiêu dùng; kim khí quý, đá quý; nguyên, nhiên vật liệu; nông sản; máy móc thiết bị; ...) | UC326 | II.06-01 đến 12 |
| 32 | Xóa đăng ký BPBĐ bằng Cây hằng năm, công trình tạm | UC330 | II.06-01 đến 12 |
| 33 | Xóa đăng ký BPBĐ bằng Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ | UC334 | II.06-01 đến 12 |
| 34 | Xóa đăng ký BPBĐ bằng Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung | UC338 | II.06-01 đến 12 |
| 35 | Xóa đăng ký BPBĐ bằng các loại Hợp đồng | UC342 | II.06-01 đến 12 |

### Phần II.7 Yêu cầu cung cấp thông tin (1 tính năng)
Vị trí trong ứng dụng: Tab Đăng ký.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 36 | Lập yêu cầu cung cấp thông tin kèm giấy chứng nhận (có trả phí) | UC350 | II.07-01 đến 05 |

### Phần II.8 Yêu cầu cung cấp bản sao (2 tính năng)
Vị trí trong ứng dụng: Tab Đăng ký.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 37 | Lập yêu cầu cung cấp bản sao văn bản chứng nhận đăng ký giao dịch bảo đảm | UC348 | II.08-01 đến 03 |
| 38 | Lập yêu cầu cung cấp bản sao kèm thông báo về việc đăng ký thế chấp | UC349 | II.08-01, II.08-04 đến 05 |

### Phần II.9 Thông báo xử lý tài sản (4 tính năng)
Vị trí trong ứng dụng: Tab Đăng ký; tra cứu thông báo ở tab Tra cứu.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 39 | Đăng ký thông báo xử lý tài sản bảo đảm | UC344 | II.09-01 đến 08 |
| 40 | Đăng ký thay đổi thông báo xử lý tài sản bảo đảm | UC345 | II.09-01 đến 02, II.09-07, II.09-09 đến 11 |
| 41 | Xóa đăng ký thông báo xử lý tài sản bảo đảm | UC346 | II.09-01 đến 02, II.09-12 đến 13 |
| 42 | Tra cứu hồ sơ đăng ký thông báo xử lý tài sản bảo đảm | UC347 | II.09-01, II.09-14 |

### Phần II.10 Quản lý yêu cầu đăng ký đã thực hiện (10 tính năng)
Vị trí trong ứng dụng: Tab Hồ sơ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 43 | Tra cứu hồ sơ đăng ký BPBĐ bằng tài sản là phương tiện giao thông cơ giới đường bộ CÓ số khung (ô tô, mô tô, xe gắn máy...) | UC315 | II.10-01 đến 03, II.10-08 đến 09 |
| 44 | Tra cứu hồ sơ đăng ký BPBĐ bằng tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt hoặc phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt | UC319 | II.10-01 đến 03, II.10-08 đến 09 |
| 45 | Tra cứu hồ sơ đăng ký BPBĐ bằng tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản | UC323 | II.10-01 đến 03, II.10-08 đến 09 |
| 46 | Tra cứu hồ sơ đăng ký BPBĐ bằng Các động sản khác (Tài sản trí tuệ; tài sản số; tiền và giấy tờ có giá; hàng tiêu dùng; kim khí quý, đá quý; nguyên, nhiên vật liệu; nông sản; máy móc thiết bị; ...) | UC327 | II.10-01 đến 03, II.10-08 đến 09 |
| 47 | Tra cứu hồ sơ đăng ký BPBĐ bằng Cây hằng năm, công trình tạm | UC331 | II.10-01 đến 03, II.10-08 đến 09 |
| 48 | Tra cứu hồ sơ đăng ký BPBĐ bằng Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ | UC335 | II.10-01 đến 03, II.10-08 đến 09 |
| 49 | Tra cứu hồ sơ đăng ký BPBĐ bằng Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung | UC339 | II.10-01 đến 03, II.10-08 đến 09 |
| 50 | Tra cứu hồ sơ đăng ký BPBĐ bằng các loại Hợp đồng | UC343 | II.10-01 đến 03, II.10-08 đến 09 |
| 51 | Nhận kết quả hồ sơ đăng ký giao dịch bảo đảm | UC355 | II.10-02, II.10-08 đến 09 |
| 52 | Nhận kết quả yêu cầu cung cấp thông tin về giao dịch bảo đảm | UC356 | II.10-06 |

### Phần II.11 Tra cứu thông tin (5 tính năng)
Vị trí trong ứng dụng: Tab Tra cứu.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 53 | Yêu cầu cấp mã số sử dụng CSDL thường xuyên (cho tổ chức/cá nhân) | UC305 | II.11-01, II.11-06, II.11-08, II.11-10 |
| 54 | Tra cứu theo mã số sử dụng CSDL theo số đăng ký | UC351 | II.11-01 đến 02, II.11-05, II.11-07, II.11-09, II.11-13 đến 15 |
| 55 | Tra cứu theo mã số sử dụng CSDL theo bên bảo đảm | UC352 | II.11-01, II.11-03, II.11-05, II.11-07, II.11-09, II.11-13 đến 14 |
| 56 | Tra cứu theo mã số sử dụng CSDL theo số khung | UC353 | II.11-01, II.11-04 đến 05, II.11-07, II.11-09, II.11-13 đến 14 |
| 57 | Tra cứu theo mã hồ sơ thủ tục hành chính | UC354 | II.11-01, II.11-11 đến 12, II.11-14 |

### Phần II.20 Quản lý yêu cầu hỗ trợ (4 tính năng)
Vị trí trong ứng dụng: Tab Cá nhân, mục Yêu cầu hỗ trợ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 58 | Tạo yêu cầu hỗ trợ về đăng ký BPBĐ | UC394 | II.20-02 đến 03 |
| 59 | Theo dõi yêu cầu hỗ trợ về đăng ký BPBĐ | UC395 | II.20-01, II.20-04 |
| 60 | Cập nhật yêu cầu hỗ trợ về đăng ký BPBĐ | UC396 | II.20-04 đến 05 |
| 61 | Đánh giá mức độ hài lòng về đăng ký BPBĐ | UC397 | II.20-04, II.20-06 |

### Phần II.22 Câu hỏi thường gặp (4 tính năng)
Vị trí trong ứng dụng: Tab Cá nhân, mục Hỏi đáp và văn bản.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 62 | Đặt câu hỏi và trả lời về lĩnh vực đăng ký BPBĐ | UC402 | II.22-01 đến 03 |
| 63 | Tra cứu lịch sử hỏi đáp về lĩnh vực đăng ký BPBĐ | UC403 | II.22-04 đến 05 |
| 64 | Đặt câu hỏi và trả lời về lĩnh vực bồi thường nhà nước | UC519 | II.22-01 đến 03 |
| 65 | Tra cứu lịch sử hỏi đáp về lĩnh vực bồi thường nhà nước | UC520 | II.22-04 đến 05 |

### Phần II.23 Văn bản quy phạm pháp luật (2 tính năng)
Vị trí trong ứng dụng: Tab Cá nhân, mục Hỏi đáp và văn bản.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 66 | Tra cứu văn bản QPPL trong lĩnh vực BTNN | UC517 | II.23-01 |
| 67 | Xem văn bản QPPL trong lĩnh vực BTNN | UC518 | II.23-02 |

## 2. Ứng dụng Cán bộ (47 tính năng)

Người dùng là cán bộ dùng Website quản trị. Thanh tab: Trang chủ, Hỗ trợ KH, Nghiệp vụ, Báo cáo, Cá nhân. Trong mục II:

- Đăng ký viên chỉ có 4 tính năng xử lý yêu cầu hỗ trợ của khách hàng (phần II.21).
- Cán bộ quản trị hệ thống chỉ có đăng nhập, quên mật khẩu, đổi mật khẩu, đăng xuất (phần II.1). Các chức năng Quản trị hệ thống chỉ có trên Website quản trị.
- Cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm có 31 tính năng nghiệp vụ quản lý nhà nước (phần II.13 đến II.19) và 8 báo cáo (phần II.24).

### Phần II.1 Quản lý xác thực người dùng (4 tính năng)
Vị trí trong ứng dụng: Màn Đăng nhập; Đổi mật khẩu và Đăng xuất ở tab Cá nhân. Người dùng: Cán bộ TTĐK, cán bộ CQQL, QTHT.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 1 | Đăng nhập tài khoản cán bộ TTĐK, cán bộ CQQL, QTHT | UC580 | II.01-01 đến 05 |
| 2 | Đăng xuất tài khoản cán bộ TTĐK, cán bộ CQQL, QTHT | UC583 | II.01-10 đến 11 |
| 3 | Quên mật khẩu tài khoản cán bộ TTĐK, cán bộ CQQL, QTHT | UC581 | II.01-01, II.01-03, II.01-05 đến 06 |
| 4 | Đổi mật khẩu tài khoản cán bộ TTĐK, cán bộ CQQL, QTHT | UC582 | II.01-08 |

### Phần II.13 Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác (6 tính năng)
Vị trí trong ứng dụng: Tab Nghiệp vụ. Người dùng: Cán bộ nghiệp vụ về ĐKBPBĐ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 5 | Nhập thông tin tham mưu xây dựng văn bản QPPL | UC363 | II.13-03 đến 05 |
| 6 | Tra cứu thông tin tham mưu xây dựng văn bản QPPL | UC364 | II.13-01 đến 03 |
| 7 | Nhập thông tin tham mưu về chương trình, kế hoạch công tác | UC365 | II.13-07 đến 09 |
| 8 | Tra cứu thông tin tham mưu về chương trình, kế hoạch công tác | UC366 | II.13-01, II.13-06 đến 07 |
| 9 | Nhập thông tin tham mưu rà soát, hệ thống hóa, hợp nhất VB QPPL và pháp điển hệ thống QPPL | UC367 | II.13-11 đến 17 |
| 10 | Tra cứu thông tin tham mưu rà soát, hệ thống hóa, hợp nhất VB QPPL và pháp điển hệ thống QPPL | UC368 | II.13-01, II.13-10 đến 11 |

### Phần II.14 Quản lý kiểm tra và theo dõi thi hành pháp luật (6 tính năng)
Vị trí trong ứng dụng: Tab Nghiệp vụ. Người dùng: Cán bộ nghiệp vụ về ĐKBPBĐ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 11 | Cập nhật tiến độ kiểm tra chuyên ngành về đăng ký BPBĐ | UC369 | II.14-07 đến 08 |
| 12 | Quản lý kết quả kiểm tra chuyên ngành về đăng ký BPBĐ | UC370 | II.14-09 đến 11 |
| 13 | Tra cứu thông tin kiểm tra chuyên ngành về đăng ký BPBĐ | UC371 | II.14-01 đến 02 |
| 14 | Cập nhật tiến độ theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC372 | II.14-07 đến 08 |
| 15 | Quản lý kết quả theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC373 | II.14-09 đến 11 |
| 16 | Tra cứu thông tin theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC374 | II.14-01 đến 02 |

### Phần II.15 Quản lý hướng dẫn nghiệp vụ và thẩm định (6 tính năng)
Vị trí trong ứng dụng: Tab Nghiệp vụ. Người dùng: Cán bộ nghiệp vụ về ĐKBPBĐ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 17 | Nhập thông tin yêu cầu hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC375 | II.15-02 đến 03 |
| 18 | Tra cứu thông tin yêu cầu hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC376 | II.15-01 |
| 19 | Nhập thông tin văn bản hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC377 | II.15-02 đến 03 |
| 20 | Tra cứu thông tin văn bản hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC378 | II.15-01 đến 02 |
| 21 | Nhập thông tin thẩm định, góp ý dự thảo đề án, dự án, văn bản | UC379 | II.15-04 đến 05 |
| 22 | Tra cứu thông tin thẩm định, góp ý dự thảo đề án, dự án, văn bản | UC380 | II.15-01, II.15-04 |

### Phần II.16 Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (7 tính năng)
Vị trí trong ứng dụng: Tab Nghiệp vụ. Người dùng: Cán bộ nghiệp vụ về ĐKBPBĐ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 23 | Cập nhật tiến độ tập huấn, hội nghị, hội thảo, tọa đàm | UC381 | II.16-03 đến 05 |
| 24 | Quản lý kết quả tập huấn, hội nghị, hội thảo, tọa đàm | UC382 | II.16-03, II.16-05 |
| 25 | Tra cứu thông tin tập huấn, hội nghị, hội thảo, tọa đàm | UC383 | II.16-01 đến 03 |
| 26 | Cập nhật tiến độ nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC384 | II.16-07 đến 13 |
| 27 | Quản lý kết quả nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC385 | II.16-07, II.16-14 đến 15 |
| 28 | Tra cứu thông tin nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC386 | II.16-01, II.16-06 đến 07 |
| 29 | Nhập thông tin các nội dung khác liên quan | UC387 | II.16-01, II.16-16 đến 17 |

### Phần II.17 Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo (2 tính năng)
Vị trí trong ứng dụng: Tab Nghiệp vụ. Người dùng: Cán bộ nghiệp vụ về ĐKBPBĐ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 30 | Nhập thông tin công tác tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh trong đăng ký, cung cấp thông tin về BPBĐ | UC388 | II.17-02 đến 07 |
| 31 | Tra cứu thông tin công tác tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh trong đăng ký, cung cấp thông tin về BPBĐ | UC389 | II.17-01 đến 02 |

### Phần II.18 Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp (2 tính năng)
Vị trí trong ứng dụng: Tab Nghiệp vụ. Người dùng: Cán bộ nghiệp vụ về ĐKBPBĐ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 32 | Nhập thông tin phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ | UC390 | II.18-02 đến 04 |
| 33 | Tra cứu thông tin phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ | UC391 | II.18-01 đến 02 |

### Phần II.19 Quản lý thực hiện theo phân công của lãnh đạo đơn vị (2 tính năng)
Vị trí trong ứng dụng: Tab Nghiệp vụ. Người dùng: Cán bộ nghiệp vụ về ĐKBPBĐ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 34 | Nhập thông tin công tác khác theo phân công của lãnh đạo đơn vị | UC392 | II.19-02 đến 04 |
| 35 | Tra cứu thông tin công tác khác theo phân công của lãnh đạo đơn vị | UC393 | II.19-01 đến 02 |

### Phần II.21 Quản lý yêu cầu hỗ trợ - quản trị (4 tính năng)
Vị trí trong ứng dụng: Tab Hỗ trợ KH. Người dùng: Đăng ký viên.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 36 | Phân công xử lý yêu cầu hỗ trợ về đăng ký BPBĐ | UC398 | II.21-03 đến 04, II.21-07, II.21-09 |
| 37 | Quản lý trả lời yêu cầu hỗ trợ về đăng ký BPBĐ | UC399 | II.21-02, II.21-05, II.21-08 |
| 38 | Đề nghị làm rõ yêu cầu hỗ trợ về đăng ký BPBĐ | UC400 | II.21-02, II.21-06 |
| 39 | Tra cứu yêu cầu hỗ trợ về đăng ký BPBĐ | UC401 | II.21-01 đến 02, II.21-07 đến 10 |

### Phần II.24 Báo cáo quản lý về BPBĐ (8 tính năng)
Vị trí trong ứng dụng: Tab Báo cáo. Người dùng: Cán bộ nghiệp vụ về ĐKBPBĐ.

| STT | Tính năng | Mã UC | Màn hình trong bản dựng thử |
|---|---|---|---|
| 40 | Xem báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian | UC404 | II.24-01 đến 02, II.24-10 đến 16 |
| 41 | Xem báo cáo kết quả công tác theo lĩnh vực tham mưu xây dựng văn bản quy phạm pháp luật; chương trình, kế hoạch công tác; rà soát, hệ thống hóa, hợp nhất văn bản quy phạm pháp luật và pháp điển hệ thống quy phạm pháp luật | UC405 | II.24-01, II.24-03, II.24-10 đến 16 |
| 42 | Xem báo cáo kết quả công tác theo lĩnh vực kiểm tra chuyên ngành về đăng ký BPBĐ; theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC406 | II.24-01, II.24-04, II.24-10 đến 16 |
| 43 | Xem báo cáo kết quả công tác theo lĩnh vực hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ; thẩm định, góp ý dự thảo đề án, dự án, văn bản | UC407 | II.24-01, II.24-05, II.24-10 đến 16 |
| 44 | Xem báo cáo kết quả công tác theo lĩnh vực tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | UC408 | II.24-01, II.24-06, II.24-10 đến 16 |
| 45 | Xem báo cáo kết quả công tác theo lĩnh vực tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh trong đăng ký, cung cấp thông tin về BPBĐ | UC409 | II.24-01, II.24-07, II.24-10 đến 16 |
| 46 | Xem báo cáo kết quả công tác theo lĩnh vực phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ | UC410 | II.24-01, II.24-08, II.24-10 đến 16 |
| 47 | Xem báo cáo kết quả công tác theo lĩnh vực khác theo phân công của lãnh đạo đơn vị | UC411 | II.24-01, II.24-09 đến 16 |

## 3. Phần ghi «Bỏ» trong danh sách UC, vẫn dựng trong bản dựng thử (12 tính năng)

Danh sách UC điều chỉnh v4 ghi «Bỏ» hai phần này. Theo yêu cầu của BA ngày 22/12/2026, bản dựng thử vẫn dựng đủ để khách hàng xem: phần II.12 nằm ở tab Nghiệp vụ, phần II.25 nằm ở tab Báo cáo của Ứng dụng Cán bộ. Hai phần này chưa tính vào 47 tính năng của Ứng dụng Cán bộ. Phần II.12 trên ứng dụng chỉ gồm bước 1 là Lập đề nghị và Phê duyệt đề nghị, không ký số; bước 2 gồm Thực hiện chỉnh lý, hủy, khôi phục, Trình ký và Lãnh đạo ký số văn bản làm trên Website Quản trị (BA chốt ngày 22/12/2026).

| Phần | Mã UC | Tính năng | Lý do ghi trong tệp | Màn hình trong bản dựng thử |
|---|---|---|---|---|
| II.12 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký | UC357 | Lập đề nghị chỉnh lý thông tin có sai sót trong nội dung đã đăng ký | Nghiệp vụ chỉnh lý thông tin có sai sót, hủy đăng ký, khôi phục việc đăng ký đã bị hủy được thực hiện trên Website; không triển khai trên ứng dụng di động. | II.12-01 đến 07, II.12-09 đến 10 |
| II.12 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký | UC358 | Phê duyệt đề nghị chỉnh lý thông tin có sai sót trong nội dung đã đăng ký | Nghiệp vụ chỉnh lý thông tin có sai sót, hủy đăng ký, khôi phục việc đăng ký đã bị hủy được thực hiện trên Website; không triển khai trên ứng dụng di động. | II.12-01, II.12-10 đến 14 |
| II.12 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký | UC359 | Lập đề nghị hủy thông tin đăng ký | Nghiệp vụ chỉnh lý thông tin có sai sót, hủy đăng ký, khôi phục việc đăng ký đã bị hủy được thực hiện trên Website; không triển khai trên ứng dụng di động. | II.12-01 đến 07, II.12-09 đến 10 |
| II.12 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký | UC360 | Phê duyệt đề nghị hủy thông tin đăng ký | Nghiệp vụ chỉnh lý thông tin có sai sót, hủy đăng ký, khôi phục việc đăng ký đã bị hủy được thực hiện trên Website; không triển khai trên ứng dụng di động. | II.12-01, II.12-10 đến 14 |
| II.12 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký | UC361 | Lập đề nghị khôi phục việc đăng ký đã bị hủy | Nghiệp vụ chỉnh lý thông tin có sai sót, hủy đăng ký, khôi phục việc đăng ký đã bị hủy được thực hiện trên Website; không triển khai trên ứng dụng di động. | II.12-01 đến 06, II.12-08 đến 10 |
| II.12 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký | UC362 | Phê duyệt đề nghị khôi phục việc đăng ký đã bị hủy | Nghiệp vụ chỉnh lý thông tin có sai sót, hủy đăng ký, khôi phục việc đăng ký đã bị hủy được thực hiện trên Website; không triển khai trên ứng dụng di động. | II.12-01, II.12-10 đến 14 |
| II.25 Báo cáo quản lý về BTNN | UC511 | Thống kê số lượng vụ việc YCBT theo thời gian | Báo cáo, thống kê về bồi thường nhà nước được khai thác trên Website quản trị (Báo cáo quản lý Bồi thường nhà nước, Dashboard trực quan); không triển khai trên ứng dụng di động. | II.25-01 đến 02, II.25-08, II.25-11 |
| II.25 Báo cáo quản lý về BTNN | UC512 | Thống kê chi tiết vụ việc YCBT theo các cấp | Báo cáo, thống kê về bồi thường nhà nước được khai thác trên Website quản trị (Báo cáo quản lý Bồi thường nhà nước, Dashboard trực quan); không triển khai trên ứng dụng di động. | II.25-01, II.25-03, II.25-08, II.25-11 |
| II.25 Báo cáo quản lý về BTNN | UC513 | Thống kê chi tiết vụ việc YCBT theo phạm vi trách nhiệm bồi thường | Báo cáo, thống kê về bồi thường nhà nước được khai thác trên Website quản trị (Báo cáo quản lý Bồi thường nhà nước, Dashboard trực quan); không triển khai trên ứng dụng di động. | II.25-01, II.25-04, II.25-08, II.25-11 |
| II.25 Báo cáo quản lý về BTNN | UC514 | Thống kê chi tiết vụ việc YCBT theo cơ quan giải quyết bồi thường | Báo cáo, thống kê về bồi thường nhà nước được khai thác trên Website quản trị (Báo cáo quản lý Bồi thường nhà nước, Dashboard trực quan); không triển khai trên ứng dụng di động. | II.25-01, II.25-05, II.25-08, II.25-11 |
| II.25 Báo cáo quản lý về BTNN | UC515 | Thống kê kết quả giải quyết yêu cầu bồi thường tại địa phương | Báo cáo, thống kê về bồi thường nhà nước được khai thác trên Website quản trị (Báo cáo quản lý Bồi thường nhà nước, Dashboard trực quan); không triển khai trên ứng dụng di động. | II.25-01, II.25-06, II.25-09, II.25-11 |
| II.25 Báo cáo quản lý về BTNN | UC516 | Xem báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước | Theo thay đổi của Nghị định, không còn chấm điểm về công tác BTNN. | II.25-01, II.25-07, II.25-10, II.25-12 |

## 4. Việc của Đăng ký viên trên Website quản trị, không có trong mục II

Để đối chiếu: trên Website quản trị (mục III), Đăng ký viên có 64 tính năng. Mục II chỉ đưa lên mobile phần xử lý yêu cầu hỗ trợ; các việc dưới đây hiện chỉ làm trên Website quản trị.

| Phần trên Website quản trị | Số tính năng | Có trên Ứng dụng Cán bộ |
|---|---|---|
| III.1.2 Nhận chuyển tiếp hồ sơ | 3 | Không |
| III.1.3 Hồ sơ chờ xử lý | 27 | Không |
| III.1.6 Chỉnh lý thông tin/Hủy/Khôi phục đăng ký | 9 | Có một phần trong bản dựng thử (phần II.12 chỉ Lập và Phê duyệt đề nghị, danh sách UC ghi «Bỏ») |
| III.1.8 Quản lý cảnh báo đăng ký | 1 | Không |
| III.1.9 Quản lý hồ sơ đăng ký biện pháp bảo đảm | 4 | Không |
| III.1.10 Tra cứu hồ sơ | 8 | Không |
| III.1.11 Yêu cầu cung cấp thông tin | 2 | Không |
| III.1.12 Yêu cầu cung cấp bản sao | 4 | Không |
| III.1.13 Quản lý cấp mã số sử dụng CSDL | 2 | Không |
| III.1.22 Quản lý yêu cầu hỗ trợ | 4 | Có (phần II.21, UC398 đến UC401) |

Muốn đưa thêm việc nào của Đăng ký viên lên Ứng dụng Cán bộ thì phải bổ sung Use case vào mục II của danh sách UC điều chỉnh. Việc này đổi phạm vi đã thống kê, cần PM và khách hàng chốt.
