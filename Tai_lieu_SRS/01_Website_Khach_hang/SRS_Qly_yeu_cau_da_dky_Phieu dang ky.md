### 4.1.12. Quản lý yêu cầu đã đăng ký - Phiếu đăng ký dành cho Khách hàng

#### 4.1.12.1. Mục đích

- Cho phép Khách hàng quản lý, tra cứu và xử lý các Phiếu đăng ký BPBĐ/hợp đồng/thông báo xử lý tài sản bảo đảm đã đăng ký trên Website Khách hàng.
- Tài liệu này chỉ mô tả Tab Phiếu đăng ký, gồm:<br>+ Tab Phiếu đăng ký.<br>+ Xem chi tiết Phiếu đăng ký.<br>+ Các thao tác nghiệp vụ phát sinh từ Phiếu đăng ký.<br>+ Thanh toán nhiều hồ sơ Chờ thanh toán trong một giao dịch.
- Không mô tả Yêu cầu cung cấp bản sao và Yêu cầu cung cấp thông tin trong tài liệu này.

*a. Phân quyền*

- Khách hàng cá nhân đã đăng nhập.
- Khách hàng tổ chức/tài khoản phụ trực thuộc tổ chức đã đăng nhập và có quyền thực hiện chức năng.

*b. Điều kiện thực hiện*

- NSD đã đăng nhập thành công.
- Phiếu đăng ký thuộc phạm vi tài khoản đang đăng nhập hoặc tài khoản được phân quyền.
- Hệ thống hoạt động bình thường.

---

<a id="41122-tab-phieu-dang-ky"></a>
#### 4.1.12.2. Tab Phiếu đăng ký

##### 4.1.12.2.1. Màn hình

![Tab Phiếu đăng ký](images/MH01_Tab_Phieu_dang_ky.png)

![Popup Xác nhận xóa hồ sơ nháp](images/MH01_Tab_Phieu_dang_ky_Popup_Xac_nhan_xoa.png)

##### 4.1.12.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :-- | :-- | :-- | :-- | :-- |
| **I. Vùng tìm kiếm/lọc** | - | - | - | Bộ lọc áp dụng cho danh sách Phiếu đăng ký. |
| Số đăng ký | String(50) | Không | Trống | Placeholder *"Nhập số đăng ký..."*. Tìm kiếm theo số đăng ký gốc hoặc số đăng ký của phiên bản liên quan. |
| Tên bên bảo đảm | String(255) | Không | Trống | Placeholder *"Nhập tên bên bảo đảm..."*. Tìm kiếm gần đúng theo tên Bên bảo đảm. |
| Người tạo | String(255) | Không | Trống | Placeholder *"Nhập tên người tạo..."*. Tìm kiếm gần đúng theo tên người đang đăng nhập đã tạo hồ sơ/phiên bản. |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Lọc theo `Thời điểm đăng ký`. Không được lớn hơn ngày hiện tại. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Lọc theo `Thời điểm đăng ký`. Không được lớn hơn ngày hiện tại. Nếu nhập cùng `Từ ngày`, áp dụng [BR-VAL-007]. |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Lưu nháp<br>+ Chờ thanh toán<br>+ Chờ duyệt<br>+ Chờ ký<br>+ Hoàn thành<br>+ Bị từ chối<br>+ Sai lệch thanh toán |
| Loại đăng ký | Enum(String(100)) | Không | Tất cả | Control UI: Combobox.<br>- Lọc theo loại đăng ký của Phiếu đăng ký.<br>- Tham chiếu Danh mục Loại trường hợp đăng ký [DM_01]. |
| Loại hình giao dịch | Enum(String(100)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Biện pháp bảo đảm<br>+ Hợp đồng |
| Loại Biện pháp/Loại HĐ | Enum(String(100)) | Không | Tất cả | Control UI: Combobox (một trường dùng chung cho Loại biện pháp và Loại hợp đồng).<br>- Danh sách giá trị phụ thuộc trường `Loại hình giao dịch`:<br>+ `Tất cả`: gồm toàn bộ Loại biện pháp bảo đảm [DM_04] và Loại hợp đồng [DM_03].<br>+ `Biện pháp bảo đảm`: chỉ gồm Loại biện pháp bảo đảm [DM_04] (Thế chấp, Bảo lưu quyền sở hữu, Cầm cố, Đặt cọc, Ký cược, Ký quỹ).<br>+ `Hợp đồng`: chỉ gồm Loại hợp đồng [DM_03] (Hợp đồng cho thuê tài chính; Hợp đồng thuê tài sản có thời hạn 1 năm trở lên; Hợp đồng chuyển giao quyền đòi nợ, khoản phải thu, quyền yêu cầu thanh toán khác; Hợp đồng ký gửi).<br>- Khi đổi `Loại hình giao dịch`, trường này được đặt lại về `Tất cả`. |
| Loại tài sản | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại tài sản bảo đảm [DM_07].<br>- Nếu chọn một loại tài sản cụ thể, hệ thống hiển thị thêm các trường lọc đặc thù của loại tài sản đó. |
| **Khối lọc động theo Loại tài sản** | - | Không | Ẩn | Chỉ hiển thị khi NSD chọn một giá trị cụ thể tại trường `Loại tài sản`. Các trường trong khối lọc động phải tương ứng với cấu trúc thông tin tài sản tại màn Đăng ký mới BPBĐ. |
| Tên phương tiện | Enum(String(255)) | Không | Trống | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`.<br>- Tham chiếu Danh mục Tên phương tiện giao thông [DM_41]. |
| Số khung | String(50) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Số máy | String(50) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Biển số | String(50) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Tên phương tiện, nhãn hiệu | String(255) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt`. |
| Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt`. |
| Số đăng ký phương tiện | String(50) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt`. |
| Cơ quan cấp giấy chứng nhận | String(255) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt`. |
| Cấp phương tiện | String(100) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt; phương tiện chuyên dùng trên đường bộ, đường thủy, đường sắt`. |
| Tên quyền | String(255) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Căn cứ phát sinh quyền | Text(2000) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Hàng hóa luân chuyển / Kho hàng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`.<br>Gồm:<br>+ Tất cả<br>+ Hàng hóa luân chuyển<br>+ Kho hàng |
| Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`. |
| Địa chỉ kho hàng | String(500) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Thời điểm đăng ký tại VSDC | Datetime/String(16) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` = `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`.<br>- Control UI: Ô nhập/chọn thời điểm dạng `HH:mm dd/MM/yyyy`.<br>- Hệ thống sử dụng giá trị gộp này để tìm kiếm theo dữ liệu gốc gồm Giờ, Phút, Ngày, Tháng, Năm. |
| Mô tả | Text(1000) | Không | Trống | Chỉ hiển thị khi `Loại tài sản` là một trong các giá trị có trường Mô tả tại màn Đăng ký mới BPBĐ, gồm:<br>+ `Cây hằng năm, công trình tạm`<br>+ `Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)` |
| **Thanh thông tin thanh toán nhiều hồ sơ** | - | - | - | Control UI: Khung nền vàng nhạt, nằm giữa Vùng tìm kiếm/lọc và Vùng kết quả hiển thị.<br>- Luôn hiển thị.<br>- Nội dung bên trái: *"Có [n] hồ sơ ở trạng thái Chờ thanh toán. Có thể chọn nhiều hồ sơ để thanh toán trong một giao dịch."*; [n] là tổng số hồ sơ Phiếu đăng ký thuộc quyền tài khoản đang ở trạng thái `Chờ thanh toán`, không phụ thuộc bộ lọc.<br>- Bên phải: nút `Thanh toán nhiều hồ sơ`. |
| Thanh toán nhiều hồ sơ | Button | - | - | Control UI: Button màu cam, biểu tượng thẻ thanh toán.<br>- Bấm được khi [n] từ 02 trở lên; [n] nhỏ hơn 02 thì nút mờ, tooltip *"Cần có từ 02 hồ sơ ở trạng thái Chờ thanh toán để thanh toán nhiều hồ sơ"*. |
| **II. Vùng kết quả hiển thị** | - | - | 10 hồ sơ gốc/trang | Control UI: Tree Grid.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải danh sách các hồ sơ gốc thuộc quyền tài khoản đang đăng nhập.<br>- Bộ lọc tìm kiếm mặc định ở trạng thái trống, các combobox ở giá trị `Tất cả`.<br>- Sắp xếp mặc định theo `Thời điểm đăng ký` giảm dần của hồ sơ gốc.<br>- Mặc định hiển thị 10 hồ sơ gốc/trang (hộp chọn số bản ghi/trang: 10, 20, 50), kèm các dòng con thụt lề bên dưới từng hồ sơ gốc (ký hiệu nhánh `├──`, `└──`).<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| STT | Integer | - | - | Chỉ hiển thị STT ở dòng cha. |
| Số đăng ký | String(50) | - | - | Dòng cha hiển thị số đăng ký gốc; dòng con hiển thị số đăng ký của phiên bản/hồ sơ liên quan. |
| Số PIN | String(20) | - | - | Mã PIN chỉ được hệ thống cấp một lần duy nhất tại thời điểm Đăng ký mới. Do đó, cột này CHỈ hiển thị giá trị Số PIN đối với dòng có `Loại đăng ký` = "Đăng ký lần đầu" (hồ sơ gốc); các dòng con thuộc loại khác (Đăng ký thay đổi, Xóa đăng ký, Thông báo xử lý tài sản bảo đảm - lần đầu/thay đổi/xóa, Yêu cầu cung cấp bản sao, Yêu cầu cung cấp thông tin,...) không phát sinh PIN mới nên hiển thị trống/"-". |
| Loại đăng ký | String(100) | - | - | Hiển thị trường hợp đăng ký của dòng dữ liệu. |
| Tên bên bảo đảm | String(255) | - | - | Hiển thị tên Bên bảo đảm của phiên bản tương ứng. |
| Tên bên nhận bảo đảm | String(255) | - | - | Hiển thị tên Bên nhận bảo đảm của phiên bản tương ứng. |
| Loại hình GD | String(100) | - | - | Tiêu đề cột *"Loại hình GD"*. Hiển thị loại hình giao dịch (Biện pháp bảo đảm/Hợp đồng). |
| Loại BP/HĐ | String(100) | - | - | Tiêu đề cột *"Loại BP/HĐ"*. Hiển thị loại Biện pháp bảo đảm hoặc loại Hợp đồng của phiên bản. |
| Loại tài sản | String(2000) | - | - | Mỗi loại tài sản hiển thị trên một dòng riêng. Nếu quá dài, hiển thị rút gọn và tooltip. |
| Cột mở rộng theo Loại tài sản | - | - | Ẩn | Chỉ hiển thị khi NSD chọn một loại tài sản cụ thể tại bộ lọc `Loại tài sản`. Các cột mở rộng trên lưới kết quả phải hiển thị đúng các trường đang hiển thị tại **Khối lọc động theo Loại tài sản**. |
| Cột động: Tên phương tiện | String(255) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số khung | String(50) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số máy | String(50) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Biển số | String(50) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Tên phương tiện, nhãn hiệu | String(255) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Số đăng ký phương tiện | String(50) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cơ quan cấp giấy chứng nhận | String(255) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cấp phương tiện | String(100) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên quyền | String(255) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Căn cứ phát sinh quyền | Text(2000) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Hàng hóa luân chuyển / Kho hàng | String(50) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Địa chỉ kho hàng | String(500) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Thời điểm đăng ký tại VSDC | Datetime/String(16) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung. Giá trị hiển thị dạng `HH:mm dd/MM/yyyy`. |
| Cột động: Mô tả | Text(1000) | - | Theo hồ sơ | Hiển thị khi bộ lọc đang chọn loại tài sản có trường `Mô tả`. |
| Thời điểm đăng ký | Datetime | - | - | Định dạng `dd/mm/yyyy HH:mm`. |
| Thời điểm có hiệu lực | Datetime | - | Theo hồ sơ | Định dạng `dd/mm/yyyy HH:mm`. Hiển thị thời điểm hồ sơ/phiên bản phát sinh hiệu lực pháp lý; nếu chưa có hiệu lực, hiển thị `"—"`. |
| Số tiền đã thanh toán (VNĐ) | Decimal(18,0) | - | Theo hồ sơ | Tiêu đề cột ghi rõ đơn vị tính `(VNĐ)`, dữ liệu từng dòng chỉ hiển thị số đã phân tách hàng nghìn, không lặp lại hậu tố `VNĐ`. Hiển thị tổng số tiền Khách hàng đã thanh toán thành công cho hồ sơ/phiên bản; nếu chưa thanh toán hoặc không phát sinh phí, hiển thị `"—"`. |
| Trạng thái | String(50) | - | - | Hiển thị trạng thái của hồ sơ/phiên bản. |
| Người tạo | String(255) | - | Theo hồ sơ | Hiển thị tên người đang đăng nhập đã tạo hồ sơ/phiên bản; không hiển thị account/email đăng nhập. |
| Thao tác | Text(1000) | Không | Theo trạng thái hồ sơ | Control UI: Fixed-slot Action Column.<br>- Hiển thị động các icon/nút thao tác theo trạng thái hồ sơ, loại hồ sơ và vị trí của hồ sơ/phiên bản trong cây hồ sơ liên quan.<br>- `Cập nhật`: Chỉ hiển thị khi hồ sơ ở trạng thái `Lưu nháp`.<br>- `Thanh toán`: Chỉ hiển thị khi hồ sơ ở trạng thái `Chờ thanh toán`.<br>- `Xóa`: Chỉ hiển thị khi hồ sơ ở trạng thái `Lưu nháp` và chỉ thực hiện sau khi NSD xác nhận tại popup xác nhận xóa.<br>- Hồ sơ ở trạng thái `Bị từ chối` tuyệt đối không được xóa vì đã được lưu vết chính thức trong CSDL hệ thống.<br>- `Thao tác khác`: Hiển thị dạng Dropdown khi hồ sơ/phiên bản đang chọn ở trạng thái `Hoàn thành` và có ít nhất một thao tác nghiệp vụ tiếp theo phù hợp.<br>- Nếu không có thao tác nghiệp vụ tiếp theo phù hợp, icon/nút `Thao tác khác` hiển thị ở trạng thái khóa mờ (Disabled).<br>- Các thao tác trong Dropdown `Thao tác khác` được xác định động theo loại hồ sơ, vị trí của hồ sơ trong cây hồ sơ liên quan và trạng thái các hồ sơ liên quan:<br>+ `Đăng ký thay đổi`: Hiển thị khi hồ sơ đang chọn là hồ sơ gốc `Đăng ký lần đầu`, trạng thái `Hoàn thành`, chưa có `Xóa đăng ký` ở trạng thái `Hoàn thành`, chưa bị `Hủy đăng ký` toàn phần và không có hồ sơ liên quan đang xử lý theo [BR-DK-022]; hồ sơ đang có Thông báo xử lý tài sản bảo đảm còn hiệu lực vẫn hiển thị; các điều kiện còn lại kiểm tra theo [BR-DK-041] khi thực hiện.<br>+ `Thông báo xử lý tài sản`: Hiển thị khi hồ sơ đang chọn là hồ sơ gốc `Đăng ký lần đầu`, trạng thái `Hoàn thành`, chưa có thông báo xử lý tài sản liên quan theo [BR-DK-023], chưa có `Xóa đăng ký` ở trạng thái `Hoàn thành` và không có hồ sơ liên quan đang xử lý theo [BR-DK-022].<br>+ `Xóa đăng ký`: Hiển thị khi hồ sơ đang chọn là hồ sơ gốc `Đăng ký lần đầu`, trạng thái `Hoàn thành`, chưa có `Xóa đăng ký` ở trạng thái `Hoàn thành` và không có hồ sơ liên quan đang xử lý theo [BR-DK-022]; các điều kiện còn lại kiểm tra theo [BR-DK-040] khi thực hiện.<br>+ `Thay đổi thông báo`: Hiển thị khi hồ sơ đang chọn là `Thông báo xử lý tài sản bảo đảm lần đầu`, trạng thái `Hoàn thành`, thông báo chưa bị xóa và không có hồ sơ liên quan đang xử lý của hồ sơ gốc theo [BR-DK-022].<br>+ `Xóa thông báo`: Hiển thị khi hồ sơ đang chọn là `Thông báo xử lý tài sản bảo đảm lần đầu`, trạng thái `Hoàn thành`, thông báo chưa bị xóa và không có hồ sơ liên quan đang xử lý của hồ sơ gốc theo [BR-DK-022].<br>+ `Yêu cầu cung cấp thông tin`: Hiển thị khi hồ sơ đang chọn ở trạng thái `Hoàn thành`.<br>+ `Yêu cầu cung cấp bản sao`: Hiển thị khi hồ sơ đang chọn ở trạng thái `Hoàn thành`. |

<a id="411223-chuc-nang-tren-man-hinh"></a>
##### 4.1.12.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :-- | :-- | :-- |
| 1 | Tìm kiếm | Button | Khi NSD click nút `Tìm kiếm`, hệ thống thực hiện kiểm tra điều kiện và lọc tìm danh sách các bản ghi thỏa mãn đồng thời các tiêu chí đã nhập/chọn. |
| | | | **TH1 - Điều kiện ngày không hợp lệ**: Nếu `Từ ngày` lớn hơn `Đến ngày`, vi phạm [BR-VAL-007], hệ thống hiển thị thông báo lỗi [MSG-ERR-VAL-007] (*"Từ ngày không được lớn hơn Đến ngày"*); nếu `Từ ngày` hoặc `Đến ngày` lớn hơn ngày hiện tại, hiển thị *"Thời gian tìm kiếm không được lớn hơn ngày hiện tại"*. Không thực hiện tìm kiếm. |
| | | | **TH Hợp lệ**: Hệ thống tải danh sách Phiếu đăng ký thỏa mãn đồng thời các điều kiện tìm kiếm, sắp xếp theo `Thời điểm đăng ký` giảm dần, hiển thị 10 hồ sơ gốc/trang và thông báo *"Tìm kiếm hoàn tất."*. |
| | | | **TH Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 yêu cầu"* và các nút điều hướng trang ở trạng thái ẩn hoặc khóa mờ (Disabled); nút `Kết xuất Excel` nếu có được khóa mờ kèm tooltip *"Không có dữ liệu để kết xuất Excel"*. |
| 2 | Xóa bộ lọc | Button | Đưa toàn bộ bộ lọc về mặc định: các ô nhập về trống, các combobox về `Tất cả`; tải lại danh sách hồ sơ gốc thuộc quyền tài khoản đang đăng nhập theo thứ tự mặc định. |
| 3 | Rowclick | Row Click | Khi NSD click trực tiếp vào một dòng dữ liệu trên Tree Grid, hệ thống mở màn hình **Phiếu đăng ký - Xem chi tiết** và hiển thị đúng phiên bản tương ứng với dòng được click. |
| 4 | Thanh toán | Button/Icon | Khi NSD click nút `Thanh toán` (chỉ click được ở trạng thái `Chờ thanh toán`; trạng thái khác nút hiển thị mờ, tooltip *"Chỉ thanh toán được hồ sơ ở trạng thái Chờ thanh toán"*), hệ thống hiển thị thông báo *"Đang mở màn hình thanh toán cho hồ sơ [Số đăng ký]..."* và chuyển sang phân hệ Thanh toán trực tuyến. |
| 5 | Cập nhật | Button/Icon | Khi NSD click nút `Cập nhật` (chỉ click được ở trạng thái `Lưu nháp`; trạng thái khác, gồm cả `Chờ duyệt`, `Chờ ký`, `Bị từ chối`, nút hiển thị mờ, tooltip *"Chỉ cập nhật được hồ sơ ở trạng thái Lưu nháp"*), hệ thống chuyển sang màn hình cập nhật của nghiệp vụ tương ứng. |
| 6 | Xóa | Button/Icon | Khi NSD click nút `Xóa` (chỉ click được ở trạng thái `Lưu nháp`; trạng thái khác, gồm cả `Bị từ chối`, nút hiển thị mờ, tooltip *"Chỉ xóa được hồ sơ ở trạng thái Lưu nháp"*), hệ thống hiển thị popup xác nhận xóa trước khi thực hiện xóa hồ sơ:<br>- Tiêu đề popup: `Xác nhận xóa hồ sơ`.<br>- Nội dung: *"Bạn có chắc chắn muốn xóa hồ sơ nháp này?"*, dòng dưới ghi `Hồ sơ: [Số đăng ký]`.<br>- Cuối popup có 02 nút `Hủy bỏ` (bên trái) và `Đồng ý` (bên phải). |
| | | | **TH1 - NSD chọn `Hủy bỏ` tại popup xác nhận**: Hệ thống đóng popup xác nhận và giữ nguyên hồ sơ. |
| | | | **TH Hợp lệ**: Sau khi NSD chọn `Đồng ý` tại popup xác nhận, hệ thống xóa hồ sơ `Lưu nháp`, ghi Audit Log và tải lại danh sách. |
| 7 | Thao tác khác | Dropdown | Khi NSD click chọn một thao tác trong Dropdown, hệ thống kiểm tra điều kiện nghiệp vụ của hồ sơ/phiên bản đang chọn và điều hướng sang màn hình nghiệp vụ tương ứng. |
| | | | **TH Đăng ký thay đổi**: Hệ thống chuyển sang màn hình **Đăng ký thay đổi biện pháp bảo đảm**, kế thừa toàn bộ thông tin hồ sơ gốc gồm `Số đăng ký`, `Số PIN`, thông tin bên bảo đảm, bên nhận bảo đảm, tài sản bảo đảm và các thông tin liên quan; hệ thống đưa NSD tới bước nhập nội dung thay đổi mà không yêu cầu nhập lại số đăng ký/số PIN. |
| | | | **TH Thông báo xử lý tài sản**: Hệ thống chuyển sang màn hình **Thông báo xử lý tài sản bảo đảm lần đầu**, kế thừa toàn bộ thông tin hồ sơ gốc gồm `Số đăng ký`, `Số PIN`, thông tin bên bảo đảm, bên nhận bảo đảm, tài sản bảo đảm và các thông tin liên quan; hệ thống mặc định `Nguồn tài sản thông báo xử lý` là `Từ hồ sơ BPBĐ đã đăng ký` và đưa NSD tới màn nhập liệu tương ứng để khai báo thông tin xử lý tài sản. |
| | | | **TH Xóa đăng ký**: Hệ thống chuyển sang màn hình **Xóa đăng ký biện pháp bảo đảm**, kế thừa thông tin hồ sơ gốc gồm `Số đăng ký`, `Số PIN`, thông tin bên bảo đảm, bên nhận bảo đảm, tài sản bảo đảm và các thông tin liên quan; hệ thống đưa NSD tới bước xác nhận yêu cầu xóa đăng ký. |
| | | | **TH Thay đổi thông báo**: Hệ thống chuyển sang màn hình **Thay đổi thông báo xử lý tài sản bảo đảm**, kế thừa thông tin của thông báo xử lý tài sản bảo đảm đang có hiệu lực gần nhất; hệ thống đưa NSD tới form cập nhật nội dung thay đổi thông báo. |
| | | | **TH Xóa thông báo**: Hệ thống chuyển sang màn hình **Xóa đăng ký thông báo xử lý tài sản bảo đảm**, kế thừa thông tin của thông báo xử lý tài sản bảo đảm đang có hiệu lực để NSD lập yêu cầu xóa thông báo. |
| | | | **TH Yêu cầu cung cấp thông tin**: Hệ thống chuyển sang màn hình **Yêu cầu cung cấp thông tin**, tự động điền `Số đăng ký` và `Số PIN` của hồ sơ đang chọn vào tiêu chí tra cứu tương ứng để NSD tiếp tục gửi yêu cầu. |
| | | | **TH Yêu cầu cung cấp bản sao**: Hệ thống chuyển sang màn hình **Yêu cầu cung cấp bản sao văn bản chứng nhận**, tự động điền `Số đăng ký` và `Số PIN` của hồ sơ gốc để NSD tiếp tục gửi yêu cầu. |
| 8 | Thanh toán nhiều hồ sơ | Button | Khi NSD bấm nút `Thanh toán nhiều hồ sơ`, hệ thống mở [Popup Thanh toán nhiều hồ sơ](#41124-popup-thanh-toan-nhieu-ho-so).<br>- **TH1 - Có ít hơn 02 hồ sơ Chờ thanh toán**: Nút mờ, không bấm được. |

<a id="41123-phieu-dang-ky---xem-chi-tiet"></a>
#### 4.1.12.3. Phiếu đăng ký - Xem chi tiết

- Phạm vi màn hình này chỉ bao gồm các Phiếu đăng ký: Đăng ký lần đầu, Đăng ký thay đổi, Xóa đăng ký, Thông báo xử lý tài sản bảo đảm lần đầu, Thay đổi thông báo xử lý tài sản bảo đảm, Xóa đăng ký thông báo xử lý tài sản bảo đảm.
- Không hiển thị chi tiết Yêu cầu cung cấp bản sao và Yêu cầu cung cấp thông tin trên màn hình này.

##### 4.1.12.3.1. Màn hình

![Phiếu đăng ký - Xem chi tiết](images/UCPS003_MH01_Phieu_dang_ky_xem_chi_tiet.png)

<a id="411232-mo-ta-thong-tin-tren-man-hinh"></a>
##### 4.1.12.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :-- | :-- | :-- | :-- | :-- |
| **I. Sidebar dòng thời gian lịch sử** | - | - | - | Chỉ hiển thị khi hồ sơ có từ 2 phiên bản trở lên. |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Lọc danh sách phiên bản theo số đăng ký của phiên bản trong Sidebar dòng thời gian. |
| Loại đăng ký | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Lọc danh sách phiên bản theo loại đăng ký.<br>Gồm:<br>+ Tất cả<br>+ Đăng ký lần đầu<br>+ Đăng ký thay đổi<br>+ Xóa đăng ký<br>+ Thông báo xử lý tài sản bảo đảm lần đầu<br>+ Thay đổi thông báo xử lý tài sản bảo đảm<br>+ Xóa đăng ký thông báo xử lý tài sản bảo đảm<br>+ Chỉnh lý thông tin<br>+ Hủy đăng ký<br>+ Khôi phục hủy đăng ký |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Lọc các phiên bản có `Thời điểm đăng ký` từ ngày này. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Lọc các phiên bản có `Thời điểm đăng ký` đến ngày này.<br>- Nếu nhập cùng `Từ ngày`, áp dụng [BR-VAL-007]. |
| Tìm kiếm | - | - | - | Control UI: Button. |
| Xóa lọc | - | - | - | Control UI: Button. |
| Danh sách các phiên bản | Text(4000) | Không | 10 phiên bản gần nhất | Control UI: Danh sách node phiên bản.<br>- Khi mở màn hình, Sidebar bên trái hiển thị tối đa 10 phiên bản gần nhất, sắp xếp theo `Thời điểm đăng ký` giảm dần.<br>- Nếu người dùng mở từ màn hình danh sách, hệ thống chọn mặc định phiên bản được click; nếu mở trực tiếp từ hồ sơ, hệ thống chọn mặc định phiên bản mới nhất đang có hiệu lực.<br>- Mỗi node hiển thị từng thông tin trên một dòng riêng.<br>- Dòng đầu hiển thị trực tiếp giá trị `Loại đăng ký`: `Đăng ký lần đầu`, `Đăng ký thay đổi`, `Xóa đăng ký`, `Thông báo xử lý tài sản bảo đảm lần đầu`, `Thay đổi thông báo xử lý tài sản bảo đảm`, `Xóa đăng ký thông báo xử lý tài sản bảo đảm`, `Chỉnh lý thông tin`, `Hủy đăng ký` hoặc `Khôi phục hủy đăng ký`; góc phải dòng đầu hiển thị Badge `Trạng thái` của phiên bản.<br>- Số đăng ký.<br>- Thời điểm đăng ký theo định dạng `dd/mm/yyyy hh:mm:ss`.<br>- Người tạo.<br>- Nếu phiên bản có văn bản kết quả, trạng thái `Hoàn thành` và đã sinh/ký số file kết quả, hiển thị icon tải/xem PDF văn bản kết quả. |
| **II. Vùng tiêu đề** | - | - | - | Hiển thị phía trên vùng chi tiết phiên bản đang chọn. |
| Tiêu đề phiên bản đang chọn | Text | Có | Theo phiên bản đang chọn | Control UI: Label / Header hiển thị thông tin phiên bản (Read-only). Gồm 2 dòng:<br>- Dòng 1: Chữ in đậm, hiển thị `[Loại đăng ký của phiên bản đang chọn] - Trạng thái: [Tên trạng thái]`. Ví dụ: "Đăng ký thay đổi - Trạng thái: Hoàn thành".<br>- Dòng 2: Chữ nhỏ hơn (muted), hiển thị: `Số đăng ký: [Số đăng ký] \| Thời điểm đăng ký: [dd/mm/yyyy hh:mm:ss]`. Ví dụ: "Số đăng ký: 1505156435-TĐ1 \| Thời điểm đăng ký: 05/06/2026 14:30:00". |
| Chỉ hiển thị vùng dữ liệu có biến động | Boolean | Không | Tắt | Control UI: Checkbox/Toggle.<br>- Chỉ hiển thị khi `Loại đăng ký` là `Đăng ký thay đổi` hoặc `Thay đổi thông báo xử lý tài sản bảo đảm`.<br>- Khi bật, chỉ hiển thị các vùng/trường có thay đổi so với phiên bản gần nhất đã có hiệu lực.<br>- Khi tắt, hiển thị đầy đủ thông tin của phiên bản đang chọn. |
| **III. Thông tin hồ sơ** | - | - | - | Khối thông tin tổng quan của phiên bản đang chọn, hiển thị Read-only. |
| Loại đăng ký | String(255) | Có | Theo phiên bản | Control UI: Text hiển thị (Read-only).<br>- Hiển thị đúng loại nghiệp vụ của phiên bản đang chọn. |
| Số đăng ký | String(50) | Có | Theo phiên bản | Hiển thị số đăng ký của phiên bản đang chọn. |
| Thời điểm đăng ký | Datetime | Có | Theo phiên bản | Thời điểm hệ thống ghi nhận hồ sơ/yêu cầu đăng ký, định dạng `dd/mm/yyyy hh:mm:ss`. |
| Thời điểm có hiệu lực | Datetime | Không | Theo phiên bản | Chính là thời điểm hồ sơ được ký duyệt/có hiệu lực trên hệ thống, định dạng `dd/mm/yyyy hh:mm:ss`.<br>- Chỉ hiển thị khi phiên bản đã có hiệu lực. |
| Trạng thái hồ sơ | Enum(String(50)) | Có | Theo phiên bản | Control UI: Badge/Text trạng thái.<br>Gồm:<br>+ Lưu nháp<br>+ Chờ thanh toán<br>+ Chờ duyệt<br>+ Chờ ký<br>+ Hoàn thành<br>+ Bị từ chối<br>+ Sai lệch thanh toán |
| Số đăng ký lần đầu | String(50) | Không | Theo hồ sơ gốc | Hiển thị khi phiên bản đang chọn không phải `Đăng ký lần đầu`. |
| Thời điểm đăng ký lần đầu | Datetime | Không | Theo hồ sơ gốc | Không hiển thị nếu `Loại đăng ký` là `Đăng ký lần đầu`.<br>- Hiển thị thời điểm đăng ký của phiên bản đăng ký lần đầu theo định dạng `dd/mm/yyyy hh:mm:ss`. |
| Văn bản kết quả | File | Không | Theo phiên bản | Control UI: Link/Icon tải file.<br>- Chỉ hiển thị khi hồ sơ đã có file văn bản kết quả, trạng thái `Hoàn thành` và file kết quả đã được sinh/ký số.<br>- Khi hiển thị, cho phép mở xem hoặc tải file PDF trực tiếp. |
| **IV. Thông tin chi tiết phiên bản** | - | - | - | Hiển thị phần thông tin nghiệp vụ chi tiết của phiên bản đang chọn. |
| Khối chi tiết phiên bản | - | Có | Theo phiên bản | Hiển thị dữ liệu Read-only theo màn Review của tài liệu nghiệp vụ tương ứng được mô tả tại chức năng `Chọn phiên bản` mục [4.1.12.3.3](#411233-chuc-nang-tren-man-hinh).<br>- Chỉ hiển thị các nhóm thông tin nghiệp vụ chưa được thể hiện tại khối **III. Thông tin hồ sơ**, tránh lặp lại cùng một nội dung trên màn hình.<br>- Chi tiết trường/cột lấy theo tài liệu nghiệp vụ được tham chiếu tương ứng.<br>- Tại khối `Thông tin người yêu cầu đăng ký`/`Thông tin người đăng ký`, trường `Họ và tên/Tên tổ chức` hiển thị tên chủ thể yêu cầu: nếu tài khoản là cá nhân thì hiển thị họ tên cá nhân; nếu tài khoản là tổ chức thì hiển thị tên tổ chức. Không dùng giá trị vai trò `Người yêu cầu đăng ký` như `Bên bảo đảm`/`Bên nhận bảo đảm` để thay cho tên chủ thể.<br>- Không hiển thị thao tác thêm/sửa/xóa/import trên các bảng dữ liệu. |
| Thông tin so sánh biến động | - | Không | Theo phiên bản | Chỉ hiển thị với `Đăng ký thay đổi` và `Thay đổi thông báo xử lý tài sản bảo đảm`.<br>- So sánh với phiên bản gần nhất đã có hiệu lực.<br>- Trường/dòng có thay đổi được đánh dấu trực quan ngay tại vị trí dữ liệu thay đổi.<br>- Cho phép xem giá trị trước đó của trường/dòng thay đổi bằng tooltip/popover lịch sử.<br>- Quy tắc hiển thị nhãn biến động:<br>+ `Đăng ký thay đổi` - `Bổ sung mới`: Hiển thị với chủ thể/tài sản/dòng dữ liệu phát sinh thêm trong phiên bản đăng ký thay đổi so với phiên bản gần nhất đã có hiệu lực. Hiển thị tag màu xanh đặt ngay sau tên dòng dữ liệu hoặc trong dòng dữ liệu tương ứng. Không hiển thị tooltip giá trị cũ vì phiên bản trước chưa có dòng dữ liệu này.<br>+ `Đăng ký thay đổi` - `Sửa thông tin`: Hiển thị với chủ thể/tài sản/dòng dữ liệu đã tồn tại ở phiên bản gần nhất đã có hiệu lực nhưng có thay đổi một hoặc nhiều trường thông tin trong phiên bản đang xem. Hiển thị tag màu vàng/cam đặt ngay sau tên dòng dữ liệu hoặc trong dòng dữ liệu tương ứng. Trường thông tin có thay đổi được đánh dấu tại đúng vị trí dữ liệu và có icon lịch sử để hover xem giá trị cũ.<br>+ `Đăng ký thay đổi` - `Rút bớt`: Hiển thị với chủ thể/tài sản/dòng dữ liệu đã tồn tại ở phiên bản gần nhất đã có hiệu lực nhưng bị rút khỏi hồ sơ trong phiên bản đăng ký thay đổi. Hiển thị tag màu đỏ đặt ngay sau tên dòng dữ liệu hoặc trong dòng dữ liệu tương ứng. Không bắt buộc hiển thị tooltip giá trị cũ nếu toàn bộ dòng dữ liệu đã được thể hiện là dòng bị rút bớt.<br>+ `Thay đổi thông báo xử lý tài sản bảo đảm` - `Bổ sung xử lý`: Hiển thị với tài sản chưa thuộc danh sách tài sản xử lý ở thông báo gần nhất đã có hiệu lực nhưng được bổ sung vào danh sách xử lý trong phiên bản thay đổi thông báo đang xem. Hiển thị tag màu xanh đặt ngay sau tên tài sản hoặc trong dòng tài sản tương ứng. Không hiển thị tooltip giá trị cũ tại các trường Thời gian xử lý/Địa điểm xử lý/Lý do xử lý cho riêng tài sản này vì phiên bản trước chưa có tài sản trong danh sách xử lý.<br>+ `Thay đổi thông báo xử lý tài sản bảo đảm` - `Rút khỏi thông báo`: Hiển thị với tài sản đang thuộc danh sách tài sản xử lý ở thông báo gần nhất đã có hiệu lực nhưng bị rút khỏi danh sách xử lý trong phiên bản thay đổi thông báo đang xem. Hiển thị tag màu đỏ đặt ngay sau tên tài sản hoặc trong dòng tài sản tương ứng. Không hiển thị tooltip giá trị cũ tại các trường Thời gian xử lý/Địa điểm xử lý/Lý do xử lý cho riêng tài sản này vì tài sản bị loại khỏi thông báo xử lý đang xem.<br>+ `Thay đổi thông báo xử lý tài sản bảo đảm` - `Sửa thông tin`: Hiển thị khi thông tin xử lý tài sản của nhóm tài sản đang tiếp tục được xử lý có thay đổi so với thông báo gần nhất đã có hiệu lực, gồm Lý do xử lý, Thời gian xử lý hoặc Địa điểm xử lý. Hiển thị tag màu vàng/cam tại khối **Thông tin xử lý tài sản** hoặc trường dữ liệu tương ứng. Trường có thay đổi hiển thị icon lịch sử để hover xem giá trị cũ.<br>- Khi bật `Chỉ hiển thị vùng dữ liệu có biến động`, hệ thống chỉ hiển thị các nhóm/dòng/trường có một trong các nhãn biến động nêu trên.<br>- Khi tắt `Chỉ hiển thị vùng dữ liệu có biến động`, hệ thống hiển thị đầy đủ dữ liệu của phiên bản đang chọn; các nhóm/dòng/trường có biến động vẫn giữ nhãn để NSD nhận biết.<br>- Không hiển thị nhãn biến động đối với `Đăng ký lần đầu`, `Xóa đăng ký`, `Thông báo xử lý tài sản bảo đảm lần đầu` và `Xóa đăng ký thông báo xử lý tài sản bảo đảm`.<br>- Đối với `Xóa đăng ký thông báo xử lý tài sản bảo đảm`, màn hình hiển thị danh sách tài sản đang thuộc thông báo xử lý có hiệu lực để đối chiếu trước khi xóa thông báo, không hiển thị các nhãn `Bổ sung xử lý`, `Rút khỏi thông báo`, `Sửa thông tin`. |
| Trạng thái tài sản | Enum(String(50)) | - | Theo dữ liệu bản ghi | Control UI: Label dạng nhãn (Tag), chỉ đọc.<br>- Trạng thái hiện hành của từng tài sản thuộc hồ sơ tại phiên bản đang xem, do hệ thống cập nhật khi giao dịch hoàn thành theo [BR-DK-039].<br>Gồm:<br>+ `Đang bảo đảm`: Tài sản thuộc hồ sơ đăng ký đang có hiệu lực.<br>+ `Đang xử lý tài sản`: Tài sản thuộc thông báo xử lý tài sản bảo đảm đang có hiệu lực.<br>+ `Đã giải chấp`: Tài sản không còn được bảo đảm do Xóa đăng ký, do rút bớt tại Đăng ký thay đổi hoặc do Xóa đăng ký thông báo đối với tài sản chưa đăng ký biện pháp bảo đảm.<br>+ `Đã hủy`: Tài sản bị hủy đăng ký (toàn phần hoặc một phần) và chưa được khôi phục.<br>- Trạng thái tài sản khác với nhãn biến động tại trường Thông tin so sánh biến động: nhãn biến động chỉ thể hiện thay đổi so với phiên bản liền trước; tài sản không có biến động chỉ hiển thị Trạng thái tài sản. |
| **V. Khối lý do bị từ chối** | - | - | Ẩn | Chỉ hiển thị khi phiên bản đang chọn có trạng thái `Bị từ chối`. |
| Lý do bị từ chối | Text(2000) | Có nếu trạng thái Bị từ chối | Theo hồ sơ | Hiển thị lý do từ chối do Cán bộ/Lãnh đạo ghi nhận tại thời điểm xử lý. |
| Thời điểm từ chối | Datetime | Không | Theo hồ sơ | Hiển thị thời điểm từ chối nếu hệ thống có ghi nhận. |
| Người từ chối | String(255) | Không | Theo hồ sơ | Hiển thị người từ chối nếu hệ thống có ghi nhận. |
| Văn bản từ chối | File/Link | Không | Theo hồ sơ | Hiển thị nếu hồ sơ có file thông báo từ chối đã sinh/đã ký số. |
| **VI. Thanh nút chức năng** | - | - | - | Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, luôn hiển thị kể cả khi nội dung ngắn hoặc khi cuộn trang.<br>- Gồm các nút theo phiên bản đang chọn: `Cập nhật`, `Thanh toán`, `Thao tác khác`; nút `Đóng` luôn hiển thị ở cuối thanh.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

<a id="411233-chuc-nang-tren-man-hinh"></a>
##### 4.1.12.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :-- | :-- | :-- |
| 1 | Chọn phiên bản | Row Click | Khi NSD click một node tại Sidebar dòng thời gian, hệ thống tải thông tin phiên bản tương ứng và hiển thị tại vùng chi tiết. |
| | | | **TH1 - Phiên bản là Đăng ký lần đầu**: Hiển thị chi tiết phiên bản đăng ký lần đầu dạng Read-only theo cấu trúc màn Review của [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md), không hiển thị chức năng `Chỉ hiển thị vùng dữ liệu có biến động`. |
| | | | **TH2 - Phiên bản là Đăng ký thay đổi**: Hiển thị chi tiết phiên bản đăng ký thay đổi dạng Read-only theo cấu trúc màn Review của [Dang_ky_thay_doi_BPBD.md](Dang_ky_thay_doi_BPBD.md), đồng thời so sánh với phiên bản gần nhất đã có hiệu lực trước đó gồm Đăng ký lần đầu hoặc Đăng ký thay đổi gần nhất; hiển thị chức năng `Chỉ hiển thị vùng dữ liệu có biến động`. |
| | | | **TH3 - Phiên bản là Xóa đăng ký**: Hiển thị chi tiết phiên bản xóa đăng ký dạng Read-only theo cấu trúc màn Review của [Xoa_dang_ky_BPBD.md](Xoa_dang_ky_BPBD.md), không hiển thị chức năng `Chỉ hiển thị vùng dữ liệu có biến động`. |
| | | | **TH4 - Phiên bản là Thông báo xử lý tài sản bảo đảm lần đầu**: Hiển thị chi tiết phiên bản thông báo xử lý tài sản bảo đảm lần đầu dạng Read-only theo cấu trúc màn Review của [Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md](Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md), không hiển thị chức năng `Chỉ hiển thị vùng dữ liệu có biến động`. |
| | | | **TH5 - Phiên bản là Thay đổi thông báo xử lý tài sản bảo đảm**: Hiển thị chi tiết phiên bản thay đổi thông báo xử lý tài sản bảo đảm dạng Read-only theo cấu trúc màn Review của [Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md](Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md), đồng thời so sánh với phiên bản thông báo gần nhất đã có hiệu lực trước đó gồm Thông báo xử lý tài sản bảo đảm lần đầu hoặc Thay đổi thông báo xử lý tài sản bảo đảm gần nhất; hiển thị chức năng `Chỉ hiển thị vùng dữ liệu có biến động`. |
| | | | **TH6 - Phiên bản là Xóa đăng ký thông báo xử lý tài sản bảo đảm**: Hiển thị chi tiết phiên bản xóa thông báo xử lý tài sản bảo đảm dạng Read-only theo cấu trúc màn Review của [Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md](Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md), không hiển thị chức năng `Chỉ hiển thị vùng dữ liệu có biến động`. |
| | | | **TH7 - Phiên bản là Chỉnh lý thông tin/Hủy đăng ký/Khôi phục hủy đăng ký**: Hiển thị chi tiết phiên bản dạng Read-only theo cấu trúc màn hình nghiệp vụ tương ứng và ghi nhận đầy đủ lịch sử xử lý. |
| | | | **TH8 - Phiên bản bị từ chối**: Hiển thị thêm khối `Lý do bị từ chối`. |
| 2 | Bật/Tắt chỉ hiển thị vùng dữ liệu có biến động | Toggle | Khi NSD bật, hệ thống chỉ hiển thị các vùng/trường có thay đổi so với phiên bản gần nhất đã có hiệu lực; khi tắt, hệ thống hiển thị đầy đủ thông tin phiên bản. |
| 3 | Tìm kiếm (trên Sidebar phiên bản) | Button | Khi NSD click nút `Tìm kiếm` tại Sidebar, hệ thống kiểm tra tính hợp lệ của khoảng ngày theo [BR-VAL-007] và lọc danh sách node phiên bản thỏa mãn đồng thời các tiêu chí `Số đăng ký`, `Loại đăng ký`, `Từ ngày`, `Đến ngày`. |
| | | | **TH1 - Điều kiện ngày không hợp lệ**: Nếu `Từ ngày` lớn hơn `Đến ngày`, vi phạm [BR-VAL-007], hệ thống hiển thị thông báo lỗi theo MessageList dùng chung. Không thực hiện lọc. |
| | | | **TH Hợp lệ**: Hệ thống hiển thị danh sách node phiên bản thỏa mãn điều kiện lọc, sắp xếp theo `Thời điểm đăng ký` giảm dần; nếu không có dữ liệu, Sidebar hiển thị thông báo rỗng theo MessageList dùng chung [MSG-INF-SYS-001]. Sidebar tiếp tục sử dụng cơ chế danh sách cuộn với `Xem thêm`/`Thu gọn`. |
| 4 | Xóa lọc (trên Sidebar phiên bản) | Button | Xóa toàn bộ tiêu chí lọc tại Sidebar, đặt `Loại đăng ký` về `Tất cả`, xóa `Số đăng ký`, `Từ ngày`, `Đến ngày` và hiển thị lại tối đa 10 phiên bản gần nhất theo thứ tự mặc định. |
| 5 | Xem thêm | Button | Hiển thị ở cuối danh sách khi còn phiên bản chưa hiển thị. Mỗi lần click, hệ thống tải thêm 10 phiên bản theo bộ lọc hiện tại. |
| 6 | Thu gọn | Button | Chỉ hiển thị khi danh sách phiên bản đang hiển thị nhiều hơn 10 phiên bản. Khi NSD click, hệ thống thu gọn danh sách về 10 phiên bản đầu tiên theo bộ lọc hiện tại. |
| 7 | Tải/Xem văn bản kết quả | Icon/Button | Nút nhãn *"Kết quả PDF"* tại từng node phiên bản trên Sidebar dòng thời gian. Khi NSD click, hệ thống mở xem trực tiếp file PDF văn bản kết quả trên tab mới hoặc tải file PDF xuống thiết bị. |
| 8 | Cập nhật | Button | Chỉ hiển thị khi phiên bản đang chọn ở trạng thái `Lưu nháp`; phiên bản ở trạng thái `Chờ duyệt`, `Chờ ký`, `Bị từ chối` và các trạng thái khác không hiển thị nút này. Khi NSD click nút `Cập nhật`, hệ thống chuyển sang màn hình cập nhật của nghiệp vụ tương ứng. |
| 9 | Thanh toán | Button | Khi NSD click nút `Thanh toán`, hệ thống chuyển sang phân hệ Thanh toán trực tuyến. |
| 10 | Thao tác khác | Dropdown | Thực hiện theo chức năng `Thao tác khác` tại mục [4.1.12.2.3](#411223-chuc-nang-tren-man-hinh). |
| 11 | Đóng | Button | Đóng màn hình và quay lại Tab Phiếu đăng ký. |

---

<a id="41124-popup-thanh-toan-nhieu-ho-so"></a>
#### 4.1.12.4. Popup Thanh toán nhiều hồ sơ

##### 4.1.12.4.1. Màn hình

- Mở khi NSD bấm nút `Thanh toán nhiều hồ sơ` tại [Tab Phiếu đăng ký](#41122-tab-phieu-dang-ky).
- Cho phép chọn từ 02 hồ sơ trở lên ở trạng thái `Chờ thanh toán` để thanh toán trong một giao dịch theo [BR-PAY-005](../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#br-pay-005).

![Popup Thanh toán nhiều hồ sơ](images/UC_QLYC_PDK_Popup_Thanh_toan_nhieu_ho_so.png)

##### 4.1.12.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :-- | :-- | :-- | :-- | :-- |
| Tiêu đề popup | - | - | `Thanh toán nhiều hồ sơ` | Control UI: Label. |
| Hướng dẫn | Text(500) | - | - | Control UI: Label, chữ xám.<br>- Nội dung: *"Chọn từ 02 hồ sơ trở lên ở trạng thái Chờ thanh toán. Hệ thống tạo một giao dịch thanh toán cho tổng lệ phí của các hồ sơ đã chọn."* |
| **I. Danh sách hồ sơ chờ thanh toán** | - | - | - | Control UI: Bảng, không phân trang.<br>- Hiển thị toàn bộ hồ sơ Phiếu đăng ký (hồ sơ gốc và phiên bản liên quan) thuộc quyền tài khoản đang đăng nhập, đang ở trạng thái `Chờ thanh toán`.<br>- Không phụ thuộc bộ lọc đang chọn tại Tab Phiếu đăng ký.<br>- Sắp xếp theo `Thời điểm đăng ký` tăng dần. |
| Cột: Chọn | Boolean | Không | Không chọn | Control UI: Checkbox trên từng dòng; checkbox ở tiêu đề cột để chọn hoặc bỏ chọn tất cả.<br>- Bấm vào dòng cũng chọn hoặc bỏ chọn dòng đó. |
| Cột: STT | Number | - | - | Số thứ tự dòng. |
| Cột: Số đăng ký | String(50) | - | Theo hồ sơ | Số đăng ký của hồ sơ. |
| Cột: Loại đăng ký | String(100) | - | Theo hồ sơ | Ví dụ: Đăng ký lần đầu, Đăng ký thay đổi, Thông báo xử lý tài sản bảo đảm lần đầu. |
| Cột: Tên bên bảo đảm | String(255) | - | Theo hồ sơ | Tên Bên bảo đảm đầu tiên của hồ sơ. |
| Cột: Thời điểm đăng ký | Datetime | - | Theo hồ sơ | Định dạng `dd/mm/yyyy HH:mm`. |
| Cột: Lệ phí (VNĐ) | Decimal(18,0) | - | Theo biểu phí | Lệ phí của từng hồ sơ, hệ thống tính theo biểu phí hiện hành; số phân tách hàng nghìn. |
| **II. Khối tổng hợp** | - | - | - | Control UI: Khung nền xám nhạt, dưới bảng, căn phải. Cập nhật ngay khi NSD chọn hoặc bỏ chọn hồ sơ. |
| Đã chọn | Number | - | 0 | Số hồ sơ đang chọn, dạng *"Đã chọn: [n] hồ sơ"*. |
| Tổng tiền thanh toán | Decimal(18,0) | - | 0 | Tổng lệ phí các hồ sơ đang chọn, dạng *"Tổng tiền thanh toán: [số tiền] VNĐ"*. |

##### 4.1.12.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :-- | :-- | :-- |
| 1 | Hủy | Button | Button viền, cùng nút `X` ở góc phải tiêu đề. Đóng popup, không tạo giao dịch, giữ nguyên trạng thái các hồ sơ. |
| 2 | Thanh toán | Button | Button chính màu cam. |
| | | | **TH1 - Chọn ít hơn 02 hồ sơ**: Hệ thống hiển thị [MSG-ERR-PAY-006](../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#msg-err-pay-006) *"Vui lòng chọn ít nhất 02 hồ sơ để thanh toán nhiều hồ sơ."*, giữ nguyên popup. |
| | | | **TH2 - Có hồ sơ không còn ở trạng thái Chờ thanh toán** (ví dụ đã được thanh toán ở phiên khác hoặc tài khoản khác cùng tổ chức): Hệ thống hiển thị [MSG-ERR-PAY-007](../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#msg-err-pay-007) *"Hồ sơ [Số đăng ký] không còn ở trạng thái Chờ thanh toán. Vui lòng tải lại danh sách."*, không tạo giao dịch. |
| | | | **TH Hợp lệ**: Hệ thống đóng popup, hiển thị *"Đang chuyển sang Cổng thanh toán..."* và tạo một giao dịch thanh toán cho các hồ sơ đã chọn theo [Thanh toán nhiều hồ sơ trong một giao dịch](SRS_Thanh%20toan%20truc%20tuyen.md#417-thanh-toan-nhieu-ho-so-trong-mot-giao-dich). Sau khi Cổng thanh toán trả kết quả thành công, hệ thống quay về Tab Phiếu đăng ký, tải lại danh sách và mở [Popup Kết quả thanh toán nhiều hồ sơ](#41125-popup-ket-qua-thanh-toan-nhieu-ho-so). Kết quả không thành công hiển thị màn hình **Giao dịch thất bại** hoặc **Phiên giao dịch hết hạn** của Thanh toán trực tuyến. |

---

<a id="41125-popup-ket-qua-thanh-toan-nhieu-ho-so"></a>
#### 4.1.12.5. Popup Kết quả thanh toán nhiều hồ sơ

##### 4.1.12.5.1. Màn hình

- Mở sau khi giao dịch thanh toán nhiều hồ sơ thành công.

![Popup Kết quả thanh toán nhiều hồ sơ](images/UC_QLYC_PDK_Popup_Ket_qua_thanh_toan_nhieu_ho_so.png)

##### 4.1.12.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :-- | :-- | :-- | :-- | :-- |
| Tiêu đề popup | - | - | `THANH TOÁN THÀNH CÔNG` | Control UI: Label in hoa, màu xanh lá, có biểu tượng dấu tích. |
| Nội dung thông báo | Text(1000) | - | - | Control UI: Label.<br>- Nội dung: *"Cảm ơn Quý khách đã sử dụng dịch vụ của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước. Các hồ sơ dưới đây đã được thanh toán và chuyển sang trạng thái Chờ duyệt. Biên lai điện tử và Mã PIN được gửi tới email của Quý khách."* |
| Mã giao dịch | String(50) | - | Theo Cổng thanh toán | Mã giao dịch Cổng thanh toán trả về, dùng chung cho mọi hồ sơ trong giao dịch. |
| Thời gian thanh toán | Datetime | - | Theo Cổng thanh toán | Định dạng `dd/mm/yyyy HH:mm:ss`. |
| Tổng tiền | Decimal(18,0) | - | Theo giao dịch | Tổng số tiền đã thanh toán, đơn vị VNĐ. |
| **I. Danh sách hồ sơ đã thanh toán** | - | - | - | Control UI: Bảng, không phân trang. |
| Cột: STT, Số đăng ký, Loại đăng ký | - | - | Theo hồ sơ | Như Popup Thanh toán nhiều hồ sơ. |
| Cột: Lệ phí (VNĐ) | Decimal(18,0) | - | Theo giao dịch | Số tiền đã thu của từng hồ sơ. |
| Cột: Mã PIN | String(20) | - | Theo hệ thống | Mã PIN được cấp cho hồ sơ khi thanh toán thành công; chỉ có với Đăng ký lần đầu và Thông báo xử lý tài sản bảo đảm lần đầu cho tài sản chưa đăng ký; trường hợp khác hiển thị `—`. |
| Cột: Trạng thái | Enum(String(50)) | - | `Chờ duyệt` | Control UI: Badge trạng thái. |
| Cột: Biên lai | - | - | - | Control UI: Button viền `Xem biên lai` trên từng dòng. |

##### 4.1.12.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :-- | :-- | :-- |
| 1 | Xem biên lai | Button | Mở biên lai điện tử của hồ sơ trên dòng, xử lý như chức năng `XEM BIÊN LAI` tại [MH02 - Màn hình Kết quả thanh toán thành công](SRS_Thanh%20toan%20truc%20tuyen.md#415-mh02---man-hinh-ket-qua-thanh-toan-thanh-cong); biên lai chưa phát hành thì hiển thị [MSG-WRN-PAY-001](../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#msg-wrn-pay-001). |
| 2 | Đóng | Button | Button chính, cùng nút `X` ở góc phải tiêu đề. Đóng popup, giữ nguyên Tab Phiếu đăng ký đã tải lại. |
