# UCPS008 - Quản lý đối soát thanh toán

## 1. Tổng quan

### 1.1. Mục đích

Tài liệu này đặc tả chức năng **Quản lý đối soát thanh toán** trên Website quản trị, dùng để theo dõi và xử lý các sai lệch thanh toán trực tuyến, giao dịch chưa xác định và yêu cầu hoàn tiền phát sinh từ hồ sơ Online đã thanh toán nhưng bị từ chối.

### 1.2. Phạm vi

Phạm vi bắt đầu khi hệ thống ghi nhận một trong các sự kiện:

- UCPS009 phát hiện sai lệch thanh toán (lệch số tiền, nghi vấn) hoặc giao dịch không xác định.
- Hồ sơ Online đã thanh toán bị từ chối, hệ thống tạo yêu cầu hoàn tiền.
- Cổng thanh toán trả kết quả hoàn tiền thành công, thất bại hoặc cần xử lý thủ công.

Phạm vi kết thúc khi bản ghi đối soát/hoàn tiền được xử lý xong, có kết quả cuối cùng và ghi lịch sử đầy đủ.

### 1.3. Phân quyền

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý đối soát thanh toán - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-doi-soat).

### 1.4. Điều kiện thực hiện

- Người dùng đã đăng nhập Website Quản trị và có quyền truy cập menu `Biện pháp bảo đảm` > `Quản lý phí` > `Quản lý đối soát thanh toán`.
- Hệ thống hoạt động bình thường.

## 2. Nguyên tắc nghiệp vụ

1. Mỗi giao dịch thanh toán thành công chỉ được liên kết với một hồ sơ nghiệp vụ gốc.
2. Mỗi hồ sơ/giao dịch gốc chỉ được có một yêu cầu hoàn tiền đang mở tại một thời điểm.
3. Hoàn tiền Online phải đối chiếu được giao dịch thanh toán gốc, mã hồ sơ, số tiền đã thu và lý do hoàn tiền.
4. Hệ thống không tự ý hoàn tiền nếu dữ liệu giao dịch gốc không đủ điều kiện; bản ghi chuyển sang trạng thái "Cần xử lý thủ công".
5. Mọi thao tác xử lý sai lệch, gán giao dịch, gửi yêu cầu hoàn tiền, xác nhận hoàn tiền và đóng bản ghi phải ghi lịch sử đối soát.

## 3. Danh sách màn hình

| Mã màn hình | Tên màn hình | Mục đích |
| :--- | :--- | :--- |
| UCPS008.MH01 | Danh sách đối soát thanh toán | Tra cứu, lọc và xử lý các bản ghi đối soát thanh toán |
| UCPS008.MH02 | Chi tiết bản ghi đối soát | Xem thông tin giao dịch, hồ sơ liên quan, lịch sử xử lý và chứng từ |
| UCPS008.MH03 | Xử lý hoàn tiền | Gửi lại yêu cầu hoàn tiền, cập nhật kết quả hoặc chuyển xử lý thủ công |

<a id="4-ucps008mh01---danh-sach-doi-soat-thanh-toan"></a>
## 4. UCPS008.MH01 - Danh sách đối soát thanh toán

![Danh sách đối soát thanh toán](images/UCPS008_MH01_Danh_sach_doi_soat_thanh_toan.png)

### 4.1. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tab xử lý | Enum(String(50)) | Có | Sai lệch thanh toán | Gồm: Sai lệch thanh toán; Giao dịch chưa xác định; Hoàn tiền. |
| Mã hồ sơ | String(50) | Không | Trống | Tìm kiếm theo mã hồ sơ nghiệp vụ liên quan. |
| Mã giao dịch | String(100) | Không | Trống | Tìm kiếm theo mã giao dịch hệ thống hoặc mã giao dịch tại Cổng thanh toán. |
| Loại nghiệp vụ | Enum(String(100)) | Không | Tất cả | Lọc theo Phiếu đăng ký, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao hoặc nghiệp vụ thanh toán khác. |
| Loại đối soát | Enum(String(50)) | Không | Tất cả | Gồm: Lệch số tiền; Nghi vấn; Giao dịch chưa xác định; Hoàn tiền. |
| Trạng thái xử lý | Enum(String(50)) | Không | Tất cả | Gồm: Chờ xử lý; Đang xử lý; Đã xử lý; Chờ gửi yêu cầu hoàn tiền; Đã gửi yêu cầu hoàn tiền; Hoàn tiền thành công; Hoàn tiền thất bại; Cần xử lý thủ công. |
| Từ ngày | Date | Không | Trống | Lọc theo ngày phát sinh bản ghi đối soát. |
| Đến ngày | Date | Không | Trống | Lọc theo ngày phát sinh bản ghi đối soát. |
| Bảng kết quả | Table | Không | 20 bản ghi/trang | Hiển thị danh sách bản ghi đối soát thuộc phạm vi quyền dữ liệu.<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].|
| STT | Integer | Không | Tự tăng | Số thứ tự bản ghi trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo dữ liệu | Link mở chi tiết hồ sơ nghiệp vụ liên quan nếu đã xác định được hồ sơ. |
| Mã giao dịch | String(100) | Có | Theo dữ liệu | Mã giao dịch thanh toán/hoàn tiền. |
| Loại đối soát | Enum(String(50)) | Có | Theo dữ liệu | Lệch số tiền, nghi vấn, giao dịch chưa xác định hoặc hoàn tiền. |
| Số tiền phải thu | Decimal(18,0) | Không | Theo hồ sơ | Số tiền hệ thống ghi nhận phải thu. |
| Số tiền thực thu | Decimal(18,0) | Không | Theo Cổng thanh toán | Số tiền Cổng thanh toán xác nhận thu thành công. |
| Số tiền hoàn | Decimal(18,0) | Không | Theo yêu cầu hoàn tiền | Hiển thị với tab Hoàn tiền. |
| Trạng thái xử lý | Enum(String(50)) | Có | Theo dữ liệu | Trạng thái hiện tại của bản ghi đối soát/hoàn tiền. |
| Ngày phát sinh | Datetime | Có | Theo dữ liệu | Thời điểm hệ thống tạo bản ghi đối soát/hoàn tiền. |
| Thao tác | String(255) | Không | Theo trạng thái | Hiển thị Xem chi tiết, Xử lý, Gửi lại yêu cầu hoàn tiền hoặc Đóng xử lý theo trạng thái bản ghi. |

### 4.2. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Nút | Tìm kiếm bản ghi theo bộ lọc. Nếu không có dữ liệu, hiển thị trạng thái rỗng theo chuẩn danh sách.<br>- **TH Không có dữ liệu trả về**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].<br>+ Thanh phân trang (Pagination): Dòng số lượng hiển thị *"Hiển thị 0-0 của 0 bản ghi"*; các nút điều hướng trang (&#124;&lt;&lt;, &lt;, các số trang, &gt;, &gt;&gt;&#124;) ở trạng thái ẩn hoặc khóa mờ (Disabled).<br>+ Nút "Kết xuất Excel" (nếu màn hình có nút này): Thiết lập ở trạng thái khóa mờ (Disabled) kèm tooltip: *"Không có dữ liệu để kết xuất Excel"*.|
| 2 | Xóa bộ lọc | Nút | Xóa toàn bộ tiêu chí lọc và tải lại danh sách mặc định. |
| 3 | Xem chi tiết | Link/Nút | Mở UCPS008.MH02 để xem thông tin giao dịch, hồ sơ liên quan và lịch sử xử lý. |
| 4 | Xử lý | Nút | Người dùng được phân quyền `Xử lý` cập nhật hướng xử lý với bản ghi sai lệch hoặc giao dịch chưa xác định. |
| 5 | Gửi lại yêu cầu hoàn tiền | Nút | Chỉ khả dụng với yêu cầu hoàn tiền ở trạng thái "Hoàn tiền thất bại" hoặc "Cần xử lý thủ công" và còn đủ điều kiện gửi lại sang Cổng thanh toán. |

<a id="5-ucps008mh03---xu-ly-hoan-tien"></a>
## 5. UCPS008.MH03 - Xử lý hoàn tiền

![Xử lý hoàn tiền](images/UCPS008_MH03_Xu_ly_hoan_tien.png)

### 5.1. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Mã yêu cầu hoàn tiền | String(50) | Có | Theo hệ thống | Chỉ đọc. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Chỉ đọc, link mở hồ sơ nghiệp vụ liên quan. |
| Mã giao dịch thanh toán gốc | String(100) | Có | Theo giao dịch gốc | Chỉ đọc. |
| Số tiền đã thu | Decimal(18,0) | Có | Theo giao dịch gốc | Chỉ đọc. |
| Số tiền đề nghị hoàn | Decimal(18,0) | Có | Theo yêu cầu | Chỉ đọc hoặc cho phép điều chỉnh khi người dùng được phân quyền `Cập nhật xử lý thủ công`. |
| Lý do hoàn tiền | Text(1000) | Có | Theo hồ sơ bị từ chối | Chỉ đọc nếu phát sinh tự động từ hồ sơ bị từ chối. |
| Trạng thái hoàn tiền | Enum(String(50)) | Có | Theo dữ liệu | Chờ gửi yêu cầu hoàn tiền, Đã gửi yêu cầu hoàn tiền, Hoàn tiền thành công, Hoàn tiền thất bại, Cần xử lý thủ công. |
| Lịch sử hoàn tiền | Text(4000) | Không | Theo dữ liệu | Hiển thị các lần gửi yêu cầu, phản hồi từ Cổng thanh toán, lỗi và người xử lý thủ công. |

### 5.2. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Gửi yêu cầu hoàn tiền | Nút | Gửi yêu cầu hoàn tiền sang Cổng thanh toán nếu bản ghi đủ điều kiện và chưa có yêu cầu hoàn tiền đang mở khác cho cùng giao dịch gốc. |
| 2 | Cập nhật xử lý thủ công | Nút | Cho phép ghi nhận kết quả xử lý hoàn tiền ngoài hệ thống kèm chứng từ và ghi lịch sử.<br>- Khi cán bộ ghi nhận kết quả là "Hoàn tiền thành công", hệ thống gửi [Email Thông báo kết quả hoàn tiền](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#email-ket-qua-hoan-tien) cho khách hàng, dùng mã giao dịch hoàn tiền và thời gian hoàn tiền cán bộ đã nhập. |
| 3 | Đóng xử lý | Nút | Chỉ cho phép đóng khi yêu cầu hoàn tiền đã có kết quả cuối cùng hoặc đã có ghi nhận xử lý thủ công hợp lệ. |

<a id="6-quy-tac-tao-yeu-cau-hoan-tien-khi-tu-choi-ho-so-online"></a>
## 6. Quy tắc tạo yêu cầu hoàn tiền khi từ chối hồ sơ Online

Quy tắc dùng chung cho mọi chức năng từ chối hồ sơ Online (Phiếu đăng ký, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao...). Hồ sơ Online bị từ chối luôn là hồ sơ đã thanh toán thành công trên Cổng thanh toán.

### 6.1. Tạo yêu cầu hoàn tiền

Khi thao tác từ chối hồ sơ Online thực hiện thành công, hệ thống tự động tạo 01 yêu cầu hoàn tiền tại Tab "Hoàn tiền" của [UCPS008.MH01 - Danh sách đối soát thanh toán](#4-ucps008mh01---danh-sach-doi-soat-thanh-toan) với các thông tin:

| Thông tin | Giá trị ghi nhận |
| :--- | :--- |
| Mã yêu cầu hoàn tiền | Hệ thống tự sinh. |
| Loại nghiệp vụ | Loại nghiệp vụ của hồ sơ bị từ chối (Phiếu đăng ký, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao...). |
| Mã hồ sơ | Mã hồ sơ bị từ chối. |
| Mã giao dịch thanh toán gốc | Mã giao dịch thanh toán thành công của hồ sơ trên Cổng thanh toán. |
| Số tiền đã thu | Số tiền Cổng thanh toán đã xác nhận thu thành công của hồ sơ. |
| Số tiền đề nghị hoàn | Bằng Số tiền đã thu. |
| Lý do hoàn tiền | Lấy theo Lý do từ chối đã nhập khi từ chối hồ sơ. |
| Người phát sinh / Thời điểm phát sinh | Người thực hiện từ chối và thời điểm từ chối. |
| Trạng thái hoàn tiền | "Chờ gửi yêu cầu hoàn tiền". |

### 6.2. Gửi yêu cầu hoàn tiền sang Cổng thanh toán

\- Việc gửi yêu cầu hoàn tiền sang Cổng thanh toán không thực hiện tại thời điểm từ chối hồ sơ mà do [Job đối soát thanh toán tự động](Job_doi_soat_thanh_toan_tu_dong.md#5134-doi-soat-yeu-cau-hoan-tien-ho-so-online) thực hiện:

\+ Job gửi yêu cầu hoàn tiền sang Cổng thanh toán theo đúng Mã giao dịch thanh toán gốc và chuyển trạng thái sang "Đã gửi yêu cầu hoàn tiền".

\+ Khi Cổng thanh toán phản hồi, Job cập nhật trạng thái thành "Hoàn tiền thành công" hoặc "Hoàn tiền thất bại". Khi trạng thái là "Hoàn tiền thành công", hệ thống gửi [Email Thông báo kết quả hoàn tiền](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#email-ket-qua-hoan-tien) cho khách hàng.

\+ Trường hợp không tìm thấy giao dịch thanh toán gốc, Cổng thanh toán không hỗ trợ hoàn tiền tự động hoặc phản hồi lỗi: Yêu cầu hoàn tiền chuyển sang "Cần xử lý thủ công" để xử lý tại [UCPS008.MH03 - Xử lý hoàn tiền](#5-ucps008mh03---xu-ly-hoan-tien).

\- Mỗi hồ sơ chỉ được có một yêu cầu hoàn tiền đang mở tại một thời điểm để tránh hoàn trùng.

\- Mọi lần tạo, gửi yêu cầu, nhận phản hồi và cập nhật trạng thái hoàn tiền đều được ghi lịch sử đối soát.
