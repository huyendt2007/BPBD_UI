### 4.1.16. Lập yêu cầu cung cấp bản sao văn bản chứng nhận đăng ký biện pháp bảo đảm

#### 4.1.16.1. Mục đích
- Cho phép Người sử dụng (NSD) là Khách hàng (Cá nhân, Tổ chức) thực hiện lập yêu cầu cung cấp bản sao văn bản chứng nhận đăng ký biện pháp bảo đảm hoặc hợp đồng đã được phê duyệt "Hoàn thành" trên hệ thống trực tuyến.
- Người dùng nhập Số đăng ký hồ sơ gốc, chọn Loại cung cấp bản sao, nhập Số lượng bản sao cần cấp (với bản sao giấy) và chọn Cơ quan tiếp nhận. Hệ thống tự động xác thực Số đăng ký (hồ sơ gốc có thể là Đăng ký lần đầu, Đăng ký thay đổi, Xóa đăng ký, Thông báo xử lý tài sản bảo đảm, Xóa thông báo xử lý tài sản bảo đảm) và gửi yêu cầu ngay tại màn hình nhập, không qua màn hình Xem trước.
- Hỗ trợ tính lệ phí tự động và liên kết trực tiếp sang Cổng thanh toán trực tuyến để thu phí cấp bản sao theo quy định trước khi chuyển hồ sơ vào hàng đợi phê duyệt.

*a. Phân quyền*

- Khách hàng (Cá nhân, Tổ chức).

*b. Điều kiện thực hiện*

- Người dùng đã truy cập thành công vào hệ thống.
- Hồ sơ/Số đăng ký yêu cầu cấp bản sao phải ở trạng thái "Hoàn thành" (đã có hiệu lực pháp lý) trong Cơ sở dữ liệu quốc gia về biện pháp bảo đảm.
- Cổng thanh toán trực tuyến hoạt động bình thường.

---

#### 4.1.16.2. MH01 - Màn hình Yêu cầu cấp bản sao văn bản chứng nhận đăng ký biện pháp bảo đảm

##### 4.1.16.2.1. Màn hình
![Màn hình Khởi tạo yêu cầu cung cấp bản sao](images/UC149_MH01.png)

##### 4.1.16.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Số đăng ký hồ sơ gốc | String(50) | Có | Trống | - Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký cần cấp bản sao...".<br>- Nhập chính xác số đăng ký của hồ sơ cần yêu cầu cấp bản sao (có thể là số đăng ký gốc lần đầu hoặc số thay đổi, số xóa, số thông báo...).<br>- Khi NSD mở chức năng từ thao tác Yêu cầu cung cấp bản sao tại màn Quản lý yêu cầu đã đăng ký, hệ thống điền sẵn số đăng ký của hồ sơ được chọn và đặt con trỏ vào trường Loại cung cấp bản sao. |
| Loại cung cấp bản sao | Enum(String(50)) | Có | "Bản sao giấy" | - Control UI: Combobox.<br>- Chọn một trong hai giá trị:<br>+ Bản sao điện tử<br>+ Bản sao giấy<br>+ Khi chọn "Bản sao điện tử", hệ thống ẩn trường "Số lượng bản sao" và không yêu cầu nhập, do bản sao điện tử chỉ cấp 01 file PDF duy nhất cho mỗi yêu cầu.<br>+ Khi chọn "Bản sao giấy", hệ thống hiển thị lại trường "Số lượng bản sao cần cấp" với giá trị "1" nếu trường đang trống và bắt buộc nhập. |
| Số lượng bản sao cần cấp | Integer(10) | Tùy điều kiện | "1" | - Control UI: Input number.<br>- Placeholder: "Ví dụ: 1, 2, 3...".<br>- Chỉ hiển thị và bắt buộc nhập khi Loại cung cấp bản sao là "Bản sao giấy".<br>- Nhập số lượng bản sao giấy mong muốn cần cấp.<br>- Định dạng nhập: Số nguyên dương từ 1 đến 100. |
| Cơ quan tiếp nhận | Enum(String(100)) | Có | Lấy theo thiết lập của Tổ chức/Cá nhân | - Control UI: Combobox.<br>- Tham chiếu Danh mục Trung tâm giao dịch bảo đảm [DM_08].<br>- Giá trị mặc định là Trung tâm đăng ký mặc định mà Cá nhân/Tổ chức đã thiết lập. Cho phép sửa lại.<br>- Hệ thống dùng giá trị này để đối chiếu với Cơ quan tiếp nhận thực tế đã xử lý hồ sơ gốc khi NSD bấm Gửi yêu cầu, theo quy tắc [BR-DK-032]. |

##### 4.1.16.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thay đổi Loại cung cấp bản sao | Combobox | Khi NSD chuyển từ "Bản sao giấy" sang "Bản sao điện tử", hệ thống ẩn trường "Số lượng bản sao cần cấp" và xóa dữ liệu đã nhập ở trường này. Khi chuyển ngược lại sang "Bản sao giấy", hệ thống hiển thị lại trường "Số lượng bản sao cần cấp" với giá trị mặc định "1". |
| 2 | Gửi yêu cầu | Nút bấm | - **Thao tác:** Người dùng bấm nút **[Gửi yêu cầu]**.<br>- **Kiểm tra nghiệp vụ (Validation Rules):** |
|  |  |  | - **TH1 (Bỏ trống trường bắt buộc):** Hệ thống kiểm tra nếu phát hiện trường bắt buộc nhập bị bỏ trống (Cơ quan tiếp nhận, Số đăng ký, hoặc Số lượng bản sao khi Loại cung cấp bản sao là "Bản sao giấy"). Vi phạm quy tắc [BR-VAL-001], hệ thống tô viền đỏ tất cả các ô bắt buộc đang trống và hiển thị cảnh báo lỗi màu đỏ [MSG-ERR-VAL-001] "Đây là trường bắt buộc" ngay dưới từng trường bị bỏ trống (áp dụng cho cả ô nhập và ô chọn). Chặn không cho gửi yêu cầu. |
|  |  |  | - **TH2 (Số lượng bản sao không hợp lệ):** Chỉ áp dụng khi Loại cung cấp bản sao là "Bản sao giấy". Nếu số lượng nhập vào không phải số nguyên dương (ví dụ: `<= 0` hoặc chứa chữ cái, ký tự đặc biệt), vi phạm [BR-UCPS-005], hiển thị dưới trường Số lượng bản sao cần cấp cảnh báo [MSG-ERR-VAL-012] "Số lượng bản sao phải là số nguyên dương lớn hơn 0". Nếu vượt quá giới hạn hệ thống (`> 100`), vi phạm [BR-UCPS-005], hiển thị dưới trường cảnh báo [MSG-ERR-BS-012] "Số lượng bản sao yêu cầu tối đa 100 bản trong một giao dịch". Chặn không cho gửi yêu cầu. |
|  |  |  | - **TH3 (Số đăng ký không tồn tại):** Hệ thống truy vấn CSDL theo số đăng ký đã nhập. Nếu không tìm thấy số đăng ký nào trùng khớp, vi phạm [BR-BS-012], hiển thị tại khung thông báo lỗi chung phía trên form [MSG-ERR-BS-010] "Số đăng ký không tồn tại trên hệ thống. Vui lòng kiểm tra lại.". Chặn không cho gửi yêu cầu. |
|  |  |  | - **TH4 (Cơ quan tiếp nhận không khớp Số đăng ký):** Áp dụng quy tắc [BR-DK-032]. Hệ thống xác định Cơ quan tiếp nhận thực tế đã xử lý hồ sơ gốc gắn với Số đăng ký đã nhập. Nếu Cơ quan tiếp nhận NSD đang chọn trên form khác với Cơ quan tiếp nhận thực tế đó, hệ thống chặn không cho gửi yêu cầu và hiển thị Popup xác nhận cảnh báo [MSG-CFM-DK-012], cho phép NSD chọn:<br>+ **`Đồng ý`:** Hệ thống tự động cập nhật lại giá trị Cơ quan tiếp nhận trên form về đúng Cơ quan tiếp nhận thực tế của hồ sơ gốc, đóng popup, sau đó tiếp tục thực hiện các bước kiểm tra còn lại (TH5) khi NSD bấm lại Gửi yêu cầu hoặc tự động tiếp tục kiểm tra ngay sau khi cập nhật.<br>+ **`Hủy bỏ`:** Đóng popup, giữ nguyên Cơ quan tiếp nhận hiện tại trên form, không gửi yêu cầu, cho phép NSD tự kiểm tra và chỉnh sửa lại. |
|  |  |  | - **TH5 (Hồ sơ chưa có hiệu lực pháp lý):** Nếu số đăng ký cần cấp bản sao chưa phải là "Hoàn thành" trong CSDL, vi phạm [BR-BS-012], hiển thị tại khung thông báo lỗi chung phía trên form [MSG-ERR-BS-011] "Số đăng ký này đang trong quá trình xử lý hoặc chưa được duyệt chính thức. Không thể yêu cầu cấp bản sao.". Chặn không cho gửi yêu cầu. |
|  |  |  | - **TH6 (Lỗi kết nối Cơ sở dữ liệu):** Nếu không truy vấn được Cơ sở dữ liệu khi kiểm tra Số đăng ký, hệ thống hiển thị tại khung thông báo lỗi chung phía trên form "Lỗi kết nối cơ sở dữ liệu. Vui lòng thử lại sau.". Chặn không cho gửi yêu cầu. |
|  |  |  | - **Xử lý hợp lệ:** Hệ thống gửi yêu cầu ngay tại màn hình này (không điều hướng sang màn hình Xem trước), thực hiện tuần tự:<br>  + Bước 1: Lưu hồ sơ Yêu cầu cung cấp bản sao vào Cơ sở dữ liệu; lưu Số đăng ký đã kiểm tra hợp lệ (TH3/TH5) làm khóa tham chiếu tới hồ sơ gốc, không lưu bản sao dữ liệu tĩnh của hồ sơ gốc.<br>  + Bước 2: Tự động sinh **Mã hồ sơ yêu cầu** mới theo quy tắc: `BS-[YYYYMMDD]-[TỰ_TĂNG_6_SỐ]`. Ví dụ: `BS-20260601-000149`.<br>  + Bước 3: Ghi nhận Người yêu cầu (theo tài khoản đang đăng nhập), Thời điểm đăng ký, Nguồn tiếp nhận là "Trực tuyến".<br>  + Bước 4: Tính toán Tổng số tiền lệ phí cần thanh toán theo công thức:<br>+ Nếu Loại cung cấp bản sao là "Bản sao giấy": `Tổng tiền lệ phí = Đơn giá bản sao giấy (theo Danh mục biểu phí đã cấu hình) * Số lượng bản sao`.<br>+ Nếu Loại cung cấp bản sao là "Bản sao điện tử": `Tổng tiền lệ phí = Đơn giá bản sao điện tử (theo Danh mục biểu phí đã cấu hình)`, không nhân số lượng do mỗi yêu cầu chỉ cấp 01 bản điện tử duy nhất.<br>  + Bước 5: Nếu hồ sơ thuộc diện phải thu phí, lưu hồ sơ ở trạng thái **"Chờ thanh toán"**; nếu hồ sơ thuộc diện miễn phí, lưu hồ sơ ở trạng thái **"Chờ duyệt"**.<br>  + Bước 6: Ẩn form nhập và hiển thị màn hình **MH02 - Thông báo gửi yêu cầu cung cấp bản sao thành công** (Mã hồ sơ, Trạng thái hồ sơ, Thời điểm đăng ký, Số tiền phải thanh toán). Việc chuyển sang Cổng thanh toán trực tuyến chỉ thực hiện khi NSD bấm nút **Thanh toán** trên màn hình MH02. |
| 3 | Hủy | Nút bấm | Thoát khỏi chức năng, không lưu yêu cầu. Hệ thống quay về màn hình NSD đã mở chức năng này (ví dụ màn Quản lý yêu cầu đã đăng ký); nếu NSD mở trực tiếp từ menu thì quay về Trang chủ. Không hiển thị hộp xác nhận. |
| 4 | Lắng nghe trạng thái thanh toán & Hiển thị kết quả (Auto) | Background Task / Redirect | Hệ thống thực hiện lắng nghe trạng thái thanh toán từ Cổng thanh toán (Webhook callback) và hiển thị kết quả giao dịch tại Màn hình Kết quả Giao dịch chung của hệ thống.<br>- Chi tiết xử lý kết quả trả về từ Cổng thanh toán: Tham chiếu tại [4.1.4. Xử lý kết quả trả về từ Cổng thanh toán](SRS_Thanh%20toan%20truc%20tuyen.md#414-xu-ly-ket-qua-tra-ve-tu-cong-thanh-toan).<br>- Chi tiết giao diện và cấu hình hiển thị kết quả giao dịch: Tham chiếu tại [4.1.5. MH02 - Màn hình Kết quả thanh toán thành công](SRS_Thanh%20toan%20truc%20tuyen.md#415-mh02---man-hinh-ket-qua-thanh-toan-thanh-cong). |

---

#### 4.1.16.3. MH02 - Màn hình Thông báo gửi yêu cầu cung cấp bản sao thành công

##### 4.1.16.3.1. Màn hình
![Màn hình Thông báo gửi yêu cầu cung cấp bản sao thành công](images/UC149_MH01_Gui_yeu_cau_thanh_cong.png)

##### 4.1.16.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Nội dung thông báo | Text(500) | Có | "Hồ sơ yêu cầu cung cấp bản sao đã được ghi nhận. Quý khách có thể theo dõi tại danh sách yêu cầu đã đăng ký." | - Control UI: Alert.<br>- Hiển thị trong khung nền xanh lá phía dưới tiêu đề. |
| Mã hồ sơ | String(50) | Có | Theo hệ thống | - Control UI: Label.<br>- Mã hồ sơ yêu cầu vừa sinh theo quy tắc `BS-[YYYYMMDD]-[TỰ_TĂNG_6_SỐ]`, hiển thị chữ đậm. |
| Trạng thái hồ sơ | Enum(String(50)) | Có | Theo hệ thống | - Control UI: Label.<br>- Hiển thị "Chờ thanh toán" nếu hồ sơ phải thu phí, "Chờ duyệt" nếu hồ sơ miễn phí. |
| Thời điểm đăng ký | Datetime | Có | Theo hệ thống | - Control UI: Label.<br>- Định dạng dd/mm/yyyy hh:mm. |
| Số tiền phải thanh toán | Decimal(18,0) | Có | Theo biểu phí | - Control UI: Label.<br>- Hiển thị Tổng tiền lệ phí đã tính ở Bước 4 theo định dạng "[số tiền] VNĐ" (ví dụ "60.000 VNĐ"); hiển thị "Miễn phí" nếu hồ sơ không phải thu phí. |

##### 4.1.16.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Về danh sách yêu cầu | Nút bấm | Chuyển NSD sang màn Quản lý yêu cầu đã đăng ký, mở sẵn danh sách yêu cầu cung cấp bản sao. |
| 2 | Thanh toán | Nút bấm | - Chỉ hiển thị khi Trạng thái hồ sơ là "Chờ thanh toán".<br>- Hệ thống đóng gói dữ liệu yêu cầu thanh toán (Mã hồ sơ gốc, Mã hồ sơ yêu cầu cấp bản sao, Loại cung cấp bản sao, Số tiền lệ phí, Nội dung thanh toán mặc định: *"Thanh toan phi cap ban sao ho so [MaHoSoYeuCau]"*, Mã đơn vị tiếp nhận thụ hưởng, Return URL) và chuyển sang màn hình "Thanh toán lệ phí cấp bản sao" thuộc [4.1.3. Khởi tạo giao dịch và chuyển Cổng thanh toán](SRS_Thanh%20toan%20truc%20tuyen.md#413-mh01---khoi-tao-giao-dich-va-chuyen-cong-thanh-toan), với Loại hình giao dịch "Cấp bản sao văn bản chứng nhận". |

---

<a id="41164-man-hinh-thanh-toan-le-phi-va-ket-qua-thanh-toan"></a>
#### 4.1.16.4. Màn hình Thanh toán lệ phí và Kết quả thanh toán

- Sau khi người dùng gửi hồ sơ có phát sinh lệ phí, hệ thống chuyển sang Màn hình Thanh toán lệ phí. Màn hình chỉ hiển thị khối lệ phí của hồ sơ và nhóm nút thao tác.
- Người dùng click `THANH TOÁN` thì hệ thống tạo giao dịch thanh toán và chuyển người dùng sang Cổng thanh toán theo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#413-mh01---khoi-tao-giao-dich-va-chuyen-cong-thanh-toan). Người dùng chọn phương thức thanh toán trên Cổng thanh toán.
- Sau khi thanh toán, hệ thống tự động chuyển hướng người dùng quay trở lại hệ thống và hiển thị màn hình kết quả theo từng trường hợp dưới đây.

##### 4.1.16.4.1. Màn hình Thanh toán lệ phí

###### 4.1.16.4.1.1. Màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Màn hình (mục 4.1.3.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4131-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Thanh toán lệ phí](images/UC149_Thanh_toan_le_phi.png)

###### 4.1.16.4.1.2. Mô tả thông tin trên màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Mô tả thông tin trên màn hình (mục 4.1.3.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4132-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.16.4.1.3. Chức năng trên màn hình

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Chức năng trên màn hình (mục 4.1.3.4)](SRS_Thanh%20toan%20truc%20tuyen.md#4134-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.16.4.2. Màn hình Kết quả thanh toán thành công

###### 4.1.16.4.2.1. Màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Màn hình (mục 4.1.5.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4151-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán thành công](images/UC149_Ket_qua_thanh_toan.png)

###### 4.1.16.4.2.2. Mô tả thông tin trên màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Mô tả thông tin trên màn hình (mục 4.1.5.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4152-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.16.4.2.3. Chức năng trên màn hình

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Chức năng trên màn hình (mục 4.1.5.3)](SRS_Thanh%20toan%20truc%20tuyen.md#4153-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.16.4.3. Màn hình Kết quả thanh toán - Giao dịch thất bại

###### 4.1.16.4.3.1. Màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Màn hình (mục 4.1.6.1.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41611-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Giao dịch thất bại](images/TTTT_MH02_Ket_qua_That_bai.png)

###### 4.1.16.4.3.2. Mô tả thông tin trên màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Mô tả thông tin trên màn hình (mục 4.1.6.1.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41612-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.16.4.3.3. Chức năng trên màn hình

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Chức năng trên màn hình (mục 4.1.6.1.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41613-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

##### 4.1.16.4.4. Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn

###### 4.1.16.4.4.1. Màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Màn hình (mục 4.1.6.2.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41621-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn](images/TTTT_MH02_Ket_qua_Het_han_phien.png)

###### 4.1.16.4.4.2. Mô tả thông tin trên màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Mô tả thông tin trên màn hình (mục 4.1.6.2.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41622-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.16.4.4.3. Chức năng trên màn hình

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Chức năng trên màn hình (mục 4.1.6.2.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41623-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).
