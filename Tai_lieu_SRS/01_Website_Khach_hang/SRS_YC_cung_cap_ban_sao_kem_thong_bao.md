### 4.1.17. UC152 - Lập yêu cầu cung cấp bản sao kèm thông báo về việc đăng ký thế chấp

#### 4.1.17.1. Mục đích
\- Cho phép Người sử dụng (NSD) là Khách hàng (Cá nhân, Tổ chức) thực hiện lập yêu cầu cung cấp bản sao kèm thông báo về việc đăng ký thế chấp đã được phê duyệt "Hoàn thành" trên hệ thống trực tuyến.
\- Người dùng chỉ cần nhập Số đăng ký. Hệ thống tự động xác thực và hiển thị thông tin hồ sơ gốc ở chế độ chỉ đọc (Read-only) với tiêu đề và nội dung động thay đổi theo từng loại nghiệp vụ gốc (Đăng ký lần đầu, Đăng ký thay đổi, Xóa đơn đăng ký, Thông báo xử lý tài sản bảo đảm, Xóa thông báo xử lý tài sản bảo đảm).
\- Hỗ trợ tính lệ phí tự động và liên kết trực tiếp sang Cổng thanh toán trực tuyến (`UC158`) để thu phí cung cấp bản sao kèm thông báo thế chấp theo quy định trước khi chuyển hồ sơ vào hàng đợi phê duyệt.

*a. Phân quyền*

\- Khách hàng (Cá nhân, Tổ chức).

*b. Điều kiện thực hiện*

\- Người dùng đã truy cập thành công vào hệ thống.
\- Hồ sơ/Số đăng ký yêu cầu cung cấp bản sao kèm thông báo thế chấp phải ở trạng thái "Hoàn thành" (đã có hiệu lực pháp lý) trong Cơ sở dữ liệu quốc gia về biện pháp bảo đảm.
\- Cổng thanh toán trực tuyến hoạt động bình thường.

---

#### 4.1.17.2. UC152.MH01 - Màn hình Yêu cầu cung cấp bản sao kèm thông báo về việc đăng ký thế chấp

##### 4.1.17.2.1. Màn hình
![Màn hình Khởi tạo yêu cầu cung cấp bản sao kèm thông báo thế chấp](images/UC152_MH01.png)

##### 4.1.17.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Số đăng ký hồ sơ gốc | String(50) | Có | Trống | - Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký để yêu cầu bản sao kèm thông báo...".<br>- Nhập chính xác số đăng ký của hồ sơ cần yêu cầu cung cấp bản sao kèm thông báo thế chấp (có thể là số đăng ký gốc lần đầu hoặc số thay đổi, số xóa, số thông báo...).<br>- Khi NSD mở chức năng từ thao tác Yêu cầu cung cấp bản sao kèm thông báo tại màn Quản lý yêu cầu đã đăng ký, hệ thống điền sẵn số đăng ký của hồ sơ được chọn và đặt con trỏ vào nút Tiếp tục. |

##### 4.1.17.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tiếp tục | Nút bấm | - **Thao tác:** Người dùng bấm nút **[Tiếp tục]**.<br>- **Kiểm tra nghiệp vụ (Validation Rules):**<br>  + **TH1 (Bỏ trống trường bắt buộc):** Hệ thống kiểm tra nếu phát hiện trường bắt buộc nhập bị bỏ trống. Hệ thống tô viền đỏ ô Số đăng ký hồ sơ gốc và hiển thị cảnh báo lỗi [MSG-ERR-VAL-001] "Đây là trường bắt buộc" màu đỏ ngay dưới trường. Chặn không cho tiếp tục.<br>  + **TH2 (Số đăng ký không tồn tại):** Hệ thống truy vấn CSDL theo số đăng ký đã nhập. Nếu không tìm thấy số đăng ký nào trùng khớp, hệ thống hiển thị tại khung thông báo lỗi chung phía trên form thông báo lỗi: [MSG-ERR-BS-010] *"Số đăng ký không tồn tại trên hệ thống. Vui lòng kiểm tra lại."* Chặn không cho tiếp tục.<br>  + **TH3 (Hồ sơ chưa có hiệu lực pháp lý):** Nếu số đăng ký cần cung cấp bản sao kèm thông báo thế chấp chưa phải là "Hoàn thành" trong CSDL, hệ thống hiển thị tại khung thông báo lỗi chung phía trên form: *"Số đăng ký này đang trong quá trình xử lý hoặc chưa được duyệt chính thức. Không thể yêu cầu cung cấp bản sao kèm thông báo thế chấp."* Chặn không cho tiếp tục.<br>  + **TH4 (Lỗi kết nối Cơ sở dữ liệu):** Nếu không truy vấn được Cơ sở dữ liệu khi kiểm tra Số đăng ký, hệ thống hiển thị tại khung thông báo lỗi chung phía trên form: *"Lỗi kết nối cơ sở dữ liệu. Vui lòng thử lại sau."* Chặn không cho tiếp tục.<br>+ **Xử lý hợp lệ:**<br>  + Hệ thống ghi nhận thông tin Số đăng ký hợp lệ.<br>  + Lấy thông tin Hồ sơ gắn với Số đăng ký đã nhập.<br>  + Điều hướng NSD sang màn hình Xem trước và xác nhận thông tin chi tiết (`UC152.MH02`). |
| 2 | Hủy | Nút bấm | Thoát khỏi chức năng, không lưu yêu cầu. Hệ thống quay về màn hình NSD đã mở chức năng này (ví dụ màn Quản lý yêu cầu đã đăng ký); nếu NSD mở trực tiếp từ menu thì quay về Trang chủ. Không hiển thị hộp xác nhận. |

---

#### 4.1.17.3. UC152.MH02 - Màn hình Xem trước thông tin yêu cầu cung cấp bản sao kèm thông báo thế chấp (Review)

##### 4.1.17.3.1. Màn hình
![Màn hình Xem trước yêu cầu cung cấp bản sao kèm thông báo thế chấp](images/UC152_MH02.png)

##### 4.1.17.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Thông tin Người đăng ký** | | | | |
| Họ và tên người đăng ký | String(100) | Có | Lấy từ hệ thống | Control UI: Label.<br>- Nếu là cá nhân tự đăng ký:<br>+ Hiển thị Họ và tên của cá nhân.<br>+ Nếu là cá nhân thuộc tổ chức (đại diện tổ chức):<br>+ Hiển thị Tên đầy đủ của Tổ chức (Ví dụ: `Tài khoản test FPT`). |
| Địa chỉ liên hệ | String(500) | Có | Lấy từ hệ thống | Control UI: Label.<br>- Nếu là cá nhân tự đăng ký:<br>+ Hiển thị địa chỉ của cá nhân.<br>+ Nếu là cá nhân thuộc tổ chức:<br>+ Hiển thị địa chỉ của Tổ chức.<br>+ Định dạng hiển thị bắt buộc:<br>+ "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" (Quốc gia khác Việt Nam không có Phường/Xã, theo [BR-VAL-015]) (Ví dụ: `25 Nguyễn Cơ Thạch, thành phố Hà Nội`). |
| **II. Hồ sơ gốc (tham chiếu theo Số đăng ký)** | Text(10000) | Có | Theo hồ sơ gốc | Control UI: Section.<br>- Khối có dòng tiêu đề động theo loại nghiệp vụ gốc (ví dụ "ĐĂNG KÝ LẦN ĐẦU", "ĐĂNG KÝ THAY ĐỔI", "XÓA ĐĂNG KÝ"), tiếp theo là thông tin hồ sơ, Danh sách Bên bảo đảm, Danh sách Bên nhận bảo đảm và khối Tài sản bảo đảm.<br>- Dữ liệu được truy vấn trực tiếp theo Số đăng ký tại thời điểm hiển thị, không lưu bản sao dữ liệu tĩnh.<br>- Từ dòng tiêu đề hồ sơ **"Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký]"** trở xuống, hiển thị theo cấu trúc dùng chung tại [Cấu trúc chi tiết danh sách hồ sơ đăng ký giao dịch bảo đảm / hợp đồng - Tra cứu theo mã số CSDL (Website Khách hàng)](SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md#cau-truc-chi-tiet-danh-sach-ho-so-dang-ky-giao-dich-bao-dam-hop-dong). |

##### 4.1.17.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại | Nút bấm | - **Thao tác:** Người dùng bấm nút **[Quay lại]**.<br>- **Xử lý:** Hệ thống chuyển người dùng quay trở lại màn hình khởi tạo `UC152.MH01` và giữ nguyên thông tin Số đăng ký vừa nhập để người dùng có thể chỉnh sửa lại. |
| 2 | Gửi đăng ký | Nút bấm | - **Thao tác:** Người dùng bấm nút **[Gửi đăng ký]** ở màn hình Review.<br>- **Xử lý:**<br>  + Bước 1: Hệ thống lưu trữ yêu cầu cung cấp bản sao kèm thông báo thế chấp vào Cơ sở dữ liệu dưới trạng thái **Chờ thanh toán**, ghi nhận Nguồn tiếp nhận là "Trực tuyến".<br>  + Bước 2: Tự động sinh **Mã hồ sơ yêu cầu** mới theo quy tắc: `BS-[YYYYMMDD]-[TỰ_TĂNG_6_SỐ]`. Ví dụ: `BS-20260601-000152`.<br>  + Bước 3: Xác định Tổng số tiền lệ phí cần thanh toán: Lấy trong Danh mục biểu phí tương ứng theo thông tin đã cấu hình.<br>  + Bước 4: Đóng gói dữ liệu yêu cầu thanh toán nghiệp vụ (Mã hồ sơ gốc, Mã hồ sơ yêu cầu cấp bản sao kèm thông báo, Số tiền lệ phí, Nội dung thanh toán mặc định: *"Thanh toan phi cung cap ban sao kem thong bao the chap ho so [MaHoSoYeuCau]"*, Mã đơn vị tiếp nhận thụ hưởng, Return URL).<br>  + Bước 5: Chuyển hướng trình duyệt của Khách hàng trực tiếp sang màn hình "Thanh toán lệ phí cung cấp bản sao kèm thông báo" thuộc chức năng [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md) để thực hiện nộp phí, với Loại hình giao dịch "Cung cấp bản sao kèm thông báo thế chấp". |
| 3 | Lắng nghe trạng thái thanh toán & Hiển thị kết quả (Auto) | Background Task / Redirect | Hệ thống thực hiện lắng nghe trạng thái thanh toán từ Cổng thanh toán (Webhook callback) và hiển thị kết quả giao dịch tại Màn hình Kết quả Giao dịch chung của hệ thống.<br>- Chi tiết quy trình xử lý Webhook cho các trường hợp TH1 đến TH7: Tham chiếu tại [Xử lý kết quả trả về từ Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#414-xu-ly-ket-qua-tra-ve-tu-cong-thanh-toan).<br>- Chi tiết giao diện và cấu hình hiển thị kết quả giao dịch: Tham chiếu tại [MH02 - Màn hình Kết quả thanh toán thành công - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#415-mh02---man-hinh-ket-qua-thanh-toan-thanh-cong). |

---

#### 4.1.17.4. Màn hình Thanh toán lệ phí và Kết quả thanh toán
- Sau khi người dùng gửi hồ sơ có phát sinh lệ phí, hệ thống chuyển sang Màn hình Thanh toán lệ phí. Màn hình chỉ hiển thị khối lệ phí của hồ sơ và nhóm nút thao tác.
- Người dùng click `THANH TOÁN` thì hệ thống tạo giao dịch thanh toán và chuyển người dùng sang Cổng thanh toán theo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#413-mh01---khoi-tao-giao-dich-va-chuyen-cong-thanh-toan). Người dùng chọn phương thức thanh toán trên Cổng thanh toán.
- Sau khi thanh toán, hệ thống tự động chuyển hướng người dùng quay trở lại hệ thống và hiển thị màn hình kết quả theo từng trường hợp dưới đây.

##### 4.1.17.4.1. Màn hình Thanh toán lệ phí

###### 4.1.17.4.1.1. Màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Màn hình (mục 4.1.3.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4131-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Thanh toán lệ phí](images/UC152_Thanh_toan_le_phi.png)

###### 4.1.17.4.1.2. Mô tả thông tin trên màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Mô tả thông tin trên màn hình (mục 4.1.3.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4132-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.17.4.1.3. Chức năng trên màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Chức năng trên màn hình (mục 4.1.3.4)](SRS_Thanh%20toan%20truc%20tuyen.md#4134-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.17.4.2. Màn hình Kết quả thanh toán thành công

###### 4.1.17.4.2.1. Màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Màn hình (mục 4.1.5.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4151-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán thành công](images/UC152_Ket_qua_thanh_toan.png)

###### 4.1.17.4.2.2. Mô tả thông tin trên màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Mô tả thông tin trên màn hình (mục 4.1.5.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4152-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.17.4.2.3. Chức năng trên màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Chức năng trên màn hình (mục 4.1.5.3)](SRS_Thanh%20toan%20truc%20tuyen.md#4153-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.17.4.3. Màn hình Kết quả thanh toán - Giao dịch thất bại

###### 4.1.17.4.3.1. Màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Màn hình (mục 4.1.6.1.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41611-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Giao dịch thất bại](images/TTTT_MH02_Ket_qua_That_bai.png)

###### 4.1.17.4.3.2. Mô tả thông tin trên màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Mô tả thông tin trên màn hình (mục 4.1.6.1.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41612-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.17.4.3.3. Chức năng trên màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Chức năng trên màn hình (mục 4.1.6.1.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41613-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.17.4.4. Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn

###### 4.1.17.4.4.1. Màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Màn hình (mục 4.1.6.2.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41621-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn](images/TTTT_MH02_Ket_qua_Het_han_phien.png)

###### 4.1.17.4.4.2. Mô tả thông tin trên màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Mô tả thông tin trên màn hình (mục 4.1.6.2.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41622-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.17.4.4.3. Chức năng trên màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Chức năng trên màn hình (mục 4.1.6.2.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41623-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).
