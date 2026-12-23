#### 4.3.1.18. Họp trực tuyến

<a id="htt-muc-dich" name="htt-muc-dich"></a>
##### 4.3.1.18.1. Mục đích

Cho phép người dùng lên lịch cuộc họp trực tuyến, mời cán bộ trên hệ thống và khách mời bên ngoài, vào phòng họp ngay từ hệ thống và hủy cuộc họp chưa diễn ra. Chức năng dùng chung cho Website Quản trị của các phân hệ Biện pháp bảo đảm, Bồi thường nhà nước và Quản trị hệ thống.

*a. Phân quyền*
- Người dùng được phân quyền thực hiện tính năng, theo [Họp trực tuyến - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-hop-truc-tuyen).

*b. Điều kiện thực hiện*
- Người dùng đã đăng nhập Website Quản trị theo [MH01 - Màn hình Đăng nhập cán bộ - Đăng nhập cán bộ - Quản trị hệ thống (Website Quản trị)](Dang_nhap_can_bo.md).
- Hệ thống đã kết nối với nền tảng họp trực tuyến qua API, theo [Chức năng Lưu - MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-nen-tang).

---

<a id="htt-quy-tac-chung" name="htt-quy-tac-chung"></a>
<a id="htt-mh01" name="htt-mh01"></a>
##### 4.3.1.18.2. MH01 - Màn hình Danh sách cuộc họp trực tuyến

###### 4.3.1.18.2.1. Màn hình

![MH01 - Màn hình Danh sách cuộc họp trực tuyến, mở từ menu Họp trực tuyến tại Website Quản trị phân hệ Bồi thường nhà nước](images/HTT_MH01_Danh_sach_cuoc_hop.png)

![MH01 - Menu Họp trực tuyến tại Website Quản trị phân hệ Quản trị hệ thống](images/HTT_MH01_Menu_khung_Quan_tri_he_thong.png)

![MH01 - Cuối danh sách cuộc họp và thanh phân trang](images/HTT_MH01_Danh_sach_phan_trang.png)

###### 4.3.1.18.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| <a id="htt-menu" name="htt-menu"></a>Menu `Họp trực tuyến` | - | - | - | Control UI: Left Menu, mục menu cấp 1.<br>- Icon máy quay, không có menu con.<br>- Đặt ngay trước nhóm menu `Quản trị hệ thống`, giống nhau ở Website Quản trị của các phân hệ Biện pháp bảo đảm, Bồi thường nhà nước và Quản trị hệ thống. |
| Tiêu đề màn hình | String(255) | - | `Họp trực tuyến` | Control UI: Page Header.<br>- Breadcrumb: `Trang chủ / Họp trực tuyến`. |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Các ô lọc xếp lưới 04 cột. |
| Tiêu đề | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tiêu đề cuộc họp...`.<br>- Tìm gần đúng theo `Tiêu đề` của cuộc họp, không phân biệt chữ hoa, chữ thường, không phân biệt dấu, tự bỏ khoảng trắng đầu và cuối. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `Sắp diễn ra`<br>+ `Đang diễn ra`<br>+ `Đã kết thúc`<br>+ `Đã hủy`<br>- Lọc theo trạng thái hiện tại của cuộc họp, theo [Cột Trạng thái - MH01 - Màn hình Danh sách cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-trang-thai). |
| Chủ trì | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và họ và tên các tài khoản cán bộ trên hệ thống.<br>- Sắp xếp theo tên, là từ cuối của họ và tên, theo thứ tự chữ cái tiếng Việt. Các cán bộ cùng tên xếp theo họ và tên đầy đủ.<br>- Lọc chính xác theo Chủ trì của cuộc họp. |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc cuộc họp có thời gian bắt đầu từ 00:00 của ngày này. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc cuộc họp có thời gian bắt đầu đến hết ngày này. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Icon phễu lọc có dấu x. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Icon kính lúp. |
| <a id="htt-sap-xep" name="htt-sap-xep"></a>**II. Danh sách cuộc họp** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Nút `Thêm mới` đặt trên lưới, căn phải.<br>- Sắp xếp:<br>+ Cuộc họp `Đang diễn ra` xếp trước.<br>+ Tiếp theo là cuộc họp `Sắp diễn ra`, theo thời gian bắt đầu tăng dần.<br>+ Cuối cùng là cuộc họp `Đã kết thúc` và `Đã hủy` xếp chung, theo thời gian bắt đầu giảm dần.<br>- Rê chuột lên một dòng: con trỏ chuột đổi thành bàn tay, tiêu đề cuộc họp gạch chân, Tooltip `Bấm để xem chi tiết cuộc họp`.<br>- Căn lề theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach).<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa theo [MSG-INF-SYS-001]. |
| Thêm mới | - | - | - | Control UI: Button.<br>- Icon dấu cộng. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục giữa các trang. |
| Tiêu đề | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `Tiêu đề` của cuộc họp, chữ đậm, hiển thị trên một hoặc nhiều dòng theo độ dài. |
| <a id="htt-hien-thi-thoi-gian" name="htt-hien-thi-thoi-gian"></a>Thời gian | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Giá trị căn giữa ô, hiển thị trên 03 dòng:<br>+ Dòng 1, chữ đậm: ngày họp `dd/mm/yyyy`.<br>+ Dòng 2: khoảng giờ họp `HH:mm – HH:mm`, gồm giờ bắt đầu và giờ kết thúc dự kiến, giờ 24. Giờ kết thúc dự kiến sang ngày khác: `HH:mm – HH:mm (dd/mm/yyyy)`, kèm ngày kết thúc.<br>+ Dòng 3, chữ nhỏ: `[Thời lượng] phút`, là `Thời lượng (phút)` của cuộc họp. |
| Chủ trì | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là họ và tên của Chủ trì.<br>- Dòng dưới, chữ nhỏ, là chức vụ của Chủ trì. |
| Thành phần | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `[n] người tham gia` ở mọi trạng thái cuộc họp.<br>- n là tổng số người tham dự của cuộc họp, gồm Chủ trì và Thành phần tham dự (cán bộ và khách mời). |
| <a id="htt-trang-thai" name="htt-trang-thai"></a>Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Nhãn căn giữa ô.<br>- Gồm 04 trạng thái:<br>+ `Sắp diễn ra`: chưa tới thời gian bắt đầu, cuộc họp chưa bị hủy. Badge nền xanh dương nhạt.<br>+ `Đang diễn ra`: từ thời gian bắt đầu tới trước thời gian kết thúc dự kiến, cuộc họp chưa bị hủy. Badge nền xanh lá, có chấm tròn nhấp nháy trước chữ.<br>+ `Đã kết thúc`: từ thời gian kết thúc dự kiến trở đi, cuộc họp chưa bị hủy. Badge nền xám.<br>+ `Đã hủy`: cuộc họp đã bị hủy tại [MH05 - Popup Hủy cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh05). Badge nền đỏ nhạt.<br>- Thời gian bắt đầu gồm `Ngày họp` và `Giờ bắt đầu`; thời gian kết thúc dự kiến bằng thời gian bắt đầu cộng `Thời lượng (phút)`.<br>- Tính theo lịch họp đã lưu, không theo việc phòng họp trên nền tảng đã mở hay đã đóng.<br>- `Đã kết thúc` và `Đã hủy` là trạng thái cuối.<br>- MH01 và MH04 đang mở tự cập nhật trạng thái mỗi 30 giây. |
| <a id="htt-dieu-kien-thao-tac" name="htt-dieu-kien-thao-tac"></a>Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở bên phải lưới.<br>- Gồm 03 nút theo thứ tự `Tham gia` hoặc `Bắt đầu cuộc họp`, `Sửa`, `Hủy cuộc họp`. Nút chỉ hiển thị khi người dùng được phân quyền thao tác tương ứng.<br>- Nút đầu: Chủ trì của cuộc họp thấy `Bắt đầu cuộc họp`; người dùng khác, kể cả Người tạo, thấy `Tham gia`.<br>- `Tham gia`: icon máy quay, Tooltip `Tham gia`.<br>+ Cuộc họp `Đang diễn ra`: nút nền xanh lá đậm, icon trắng, Tooltip `Tham gia - Cuộc họp đang diễn ra`.<br>+ Cuộc họp `Đã kết thúc` hoặc `Đã hủy`: Disabled, Tooltip `Tham gia - Cuộc họp đã kết thúc` hoặc `Tham gia - Cuộc họp đã hủy`.<br>- `Bắt đầu cuộc họp`: icon phát, Tooltip `Bắt đầu cuộc họp`.<br>+ Cuộc họp `Đang diễn ra`: nút nền xanh lá đậm, icon trắng, Tooltip `Bắt đầu cuộc họp - Cuộc họp đang diễn ra`.<br>+ Cuộc họp `Đã kết thúc` hoặc `Đã hủy`: Disabled, Tooltip `Bắt đầu cuộc họp - Cuộc họp đã kết thúc` hoặc `Bắt đầu cuộc họp - Cuộc họp đã hủy`.<br>- `Sửa`: icon bút, Tooltip `Sửa`.<br>+ Cuộc họp không ở trạng thái `Sắp diễn ra`: Disabled, Tooltip `Sửa - Chỉ sửa được cuộc họp Sắp diễn ra`.<br>+ Cuộc họp `Sắp diễn ra` và người dùng không là Người tạo, Chủ trì: Disabled, Tooltip `Sửa - Chỉ Người tạo hoặc Chủ trì được sửa cuộc họp`.<br>- `Hủy cuộc họp`: icon cấm, Tooltip `Hủy cuộc họp`.<br>+ Cuộc họp không ở trạng thái `Sắp diễn ra`: Disabled, Tooltip `Hủy cuộc họp - Chỉ hủy được cuộc họp Sắp diễn ra`.<br>+ Cuộc họp `Sắp diễn ra` và người dùng không là Người tạo, Chủ trì: Disabled, Tooltip `Hủy cuộc họp - Chỉ Người tạo hoặc Chủ trì được hủy cuộc họp`. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Ô `Số dòng hiển thị`: 10, 20, 50 hoặc 100 dòng/trang.<br>- Dòng `Hiển thị [từ]-[đến] trong tổng số [n] bản ghi` và các nút chuyển trang.<br>- Theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.1.18.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | <a id="htt-pham-vi-danh-sach" name="htt-pham-vi-danh-sach"></a>Mở màn hình | - | - Người dùng Click mục menu `Họp trực tuyến`.<br>- Hệ thống mở màn hình trong vùng nội dung, tải trang 1.<br>- Người dùng chỉ thấy cuộc họp mà người dùng là Người tạo, Chủ trì hoặc cán bộ thuộc Thành phần tham dự, ở mọi trạng thái, gồm cả `Đã kết thúc` và `Đã hủy`. |
| 2 | Tìm kiếm | Button | Người dùng Click `Tìm kiếm` hoặc nhấn phím Enter tại ô `Tiêu đề`. Hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng dạng `dd/mm/yyyy` hoặc không phải ngày có thật. Hệ thống tô viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô; không tìm kiếm. Hệ thống cũng kiểm tra ngay khi người dùng rời ô ngày. |
|  |  |  | **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống tô viền đỏ ô `Từ ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày`; không tìm kiếm. |
|  |  |  | **TH Hợp lệ**: Hệ thống hiển thị cuộc họp trong phạm vi danh sách, thỏa mãn đồng thời các tiêu chí lọc; đưa về trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định, xóa thông báo lỗi dưới các ô, rồi tải lại danh sách từ trang 1. |
| 4 | Thêm mới | Button | Hệ thống mở [MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh02) ở chế độ Thêm mới. |
| 5 | Xem chi tiết | Row click | Người dùng Click một dòng, trừ cột `Thao tác`. Hệ thống mở [MH04 - Popup Chi tiết cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh04) của cuộc họp. |
| 6 | <a id="htt-vao-phong" name="htt-vao-phong"></a>Tham gia | Icon button | Khi người dùng Click nút, Hệ thống kiểm tra lại điều kiện theo dữ liệu mới nhất và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Cuộc họp không còn đạt điều kiện**: cuộc họp vừa chuyển sang `Đã kết thúc` hoặc `Đã hủy`. Hệ thống không thực hiện thao tác, hiển thị Toast `Cuộc họp đã thay đổi trạng thái hoặc bạn không còn quyền thao tác. Vui lòng tải lại danh sách.` và tải lại MH01. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Mở Link tham gia của cuộc họp ở tab mới của trình duyệt.<br>- Ghi nhận 01 lần vào phòng họp cho người dùng khi người dùng là Chủ trì hoặc cán bộ thuộc Thành phần tham dự:<br>+ Người tạo không là người tham dự vẫn mở được phòng họp, Hệ thống không ghi nhận.<br>+ Khách mời vào phòng họp bằng Link tham gia trong email, Hệ thống không ghi nhận; khách mời luôn tính là `Chưa tham gia`.<br>+ Người tham dự có ít nhất 01 lần vào phòng họp được ghi nhận là `Đã tham gia`; chưa có lần nào là `Chưa tham gia`.<br>- Hiển thị Toast `Đã mở phòng họp trong tab mới.`<br>- Giữ trang hiện tại. |
| 7 | Bắt đầu cuộc họp | Icon button | Khi người dùng Click nút, Hệ thống kiểm tra lại điều kiện theo dữ liệu mới nhất và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Cuộc họp không còn đạt điều kiện**: cuộc họp vừa chuyển sang `Đã kết thúc` hoặc `Đã hủy`, hoặc người dùng không còn là Chủ trì. Hệ thống xử lý như TH1 của chức năng `Tham gia`. |
|  |  |  | **TH2 - Nền tảng họp trực tuyến báo lỗi**: nền tảng không phản hồi hoặc báo lỗi. Hệ thống hiển thị [MSG-ERR-SYS-002] dạng Toast; không mở phòng họp. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Lấy từ nền tảng link mở phòng họp với quyền điều hành phòng họp của Chủ trì, mở ở tab mới của trình duyệt.<br>- Ghi nhận lần vào phòng họp như chức năng `Tham gia`.<br>- Hiển thị Toast `Đã mở phòng họp với vai trò Chủ trì trong tab mới.`<br>- Giữ trang hiện tại. |
| 8 | Sửa | Icon button | Hệ thống mở MH02 ở chế độ Sửa, điền sẵn dữ liệu đang lưu của cuộc họp. |
| 9 | Hủy cuộc họp | Icon button | Hệ thống mở [MH05 - Popup Hủy cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh05) của cuộc họp trên MH01. |
| 10 | Phân trang | Pagination | Người dùng chuyển trang hoặc đổi số dòng hiển thị. Đổi số dòng hiển thị thì Hệ thống về trang 1. Hệ thống giữ bộ lọc đang áp dụng. |

---

<a id="htt-mh02" name="htt-mh02"></a>
##### 4.3.1.18.3. MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến

###### 4.3.1.18.3.1. Màn hình

![MH02 - Popup Thêm mới cuộc họp trực tuyến, khối Thông tin cuộc họp](images/HTT_MH02_Them_moi.png)

![MH02 - Ô Chủ trì đang tìm cán bộ](images/HTT_MH02_O_Chu_tri_tim_kiem.png)

![MH02 - Khối Thành phần tham dự sau khi thêm cán bộ và khách mời](images/HTT_MH02_Danh_sach_nguoi_tham_du.png)

![MH02 - Popup Sửa cuộc họp trực tuyến](images/HTT_MH02_Sua.png)

![MH02 - Lỗi bỏ trống trường bắt buộc](images/HTT_MH02_Loi_bat_buoc.png)

![MH02 - Lỗi thời gian bắt đầu đã qua](images/HTT_MH02_Gio_bat_dau_da_qua.png)

###### 4.3.1.18.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | - | Control UI: Heading text.<br>- Thêm mới: `Thêm mới cuộc họp trực tuyến`.<br>- Sửa: `Sửa cuộc họp trực tuyến`.<br>- Popup rộng tối đa 1200px, cao tối đa 92% khung nhìn; phần thân cuộn được, thanh tiêu đề và chân popup cố định. |
| Mã phòng họp (dòng phụ tiêu đề) | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Dòng chữ nhỏ ngay dưới tiêu đề popup.<br>- Nội dung `Mã phòng họp: [Mã phòng họp]`.<br>- Chỉ hiển thị khi: chế độ Sửa. |
| **Thông tin cuộc họp** | - | - | - | Control UI: Section.<br>- Các ô xếp lưới 04 cột. |
| Tiêu đề | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Ô rộng hết hàng.<br>- Placeholder: `Nhập tiêu đề cuộc họp...`.<br>- Tối đa 255 ký tự. Hệ thống bỏ khoảng trắng đầu và cuối khi lưu. |
| Ngày họp | Date | Có | Ngày của `Giờ bắt đầu` mặc định (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Ngày sai định dạng: Hệ thống hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô khi người dùng rời ô. |
| Giờ bắt đầu | String(5) | Có | Mốc phút 00 hoặc 30 gần nhất, không sớm hơn thời điểm mở popup cộng 10 phút (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Ô có icon đồng hồ. Click ô mở bảng chọn giờ, phút, bước 5 phút; người dùng được gõ trực tiếp.<br>- Placeholder: `HH:mm`.<br>- Định dạng `HH:mm`, giờ 24, từ 00:00 đến 23:59.<br>- Người dùng đổi `Ngày họp` hoặc `Giờ bắt đầu` mà thời gian bắt đầu không sau thời điểm hiện tại: Hệ thống tô viền đỏ ô và hiển thị `Thời gian bắt đầu phải sau thời điểm hiện tại` dạng Inline dưới ô ngay lúc đó. Lỗi tự mất khi thời gian bắt đầu hợp lệ. |
| Thời lượng (phút) | Integer(4) | Có | `60` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input number.<br>- Số nguyên, tối đa 04 chữ số, lớn hơn 0. |
| Giờ kết thúc dự kiến | String(20) | - | Hệ thống tự sinh | Control UI: Input text.<br>- Ô Read-only.<br>- Tooltip `Tự tính từ Ngày họp, Giờ bắt đầu và Thời lượng`.<br>- Giá trị bằng thời gian bắt đầu cộng `Thời lượng (phút)`, định dạng `HH:mm`. Khi giờ kết thúc sang ngày khác: `HH:mm ngày dd/mm/yyyy`.<br>- Ô để trống khi `Ngày họp` hoặc `Giờ bắt đầu` chưa hợp lệ, hoặc khi `Thời lượng (phút)` không lớn hơn 0. |
| <a id="htt-pham-vi-chu-tri" name="htt-pham-vi-chu-tri"></a>Chủ trì | Enum(String(255)) | Có | Theo tài khoản đăng nhập (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox có tìm kiếm.<br>- Ô có icon kính lúp ở đầu ô.<br>- Placeholder: `Nhập họ và tên để tìm cán bộ...`.<br>- Nguồn: tài khoản cán bộ `Đang hoạt động`, gồm cả cán bộ thuộc [Nhóm Lãnh đạo của đơn vị - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#tkcb-nhom-lanh-dao), thuộc:<br>+ Đơn vị của người dùng, theo `Đơn vị` của tài khoản tại [MH02 - Popup Thêm mới / Sửa tài khoản cán bộ - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#tkcb-mh02).<br>+ Các đơn vị con trực thuộc ở mọi cấp bên dưới đơn vị đó.<br>+ Các đơn vị cấp cha của đơn vị đó, từ đơn vị cấp trên trực tiếp tới đơn vị gốc.<br>- Không gồm cán bộ của đơn vị ngang cấp và của các nhánh khác. Quan hệ cấp cha, cấp con theo cây Cơ cấu tổ chức tại [Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](Quan_ly_co_cau_to_chuc.md).<br>- Sửa: Chủ trì đang lưu vẫn hiển thị kể cả khi không thuộc nguồn trên.<br>- Click hoặc gõ vào ô: hiển thị tối đa 50 gợi ý, mỗi gợi ý gồm họ và tên in đậm và dòng `[Chức vụ] · [Tên đơn vị]`. Không có gợi ý: `Không tìm thấy cán bộ`.<br>- Cách tìm: mỗi từ người dùng gõ phải khớp phần đầu của một từ trong họ và tên, không phân biệt chữ hoa, chữ thường và dấu.<br>- Phím mũi tên lên, xuống di chuyển giữa các gợi ý; phím Enter hoặc Click gợi ý để chọn.<br>- Rời ô mà chữ trong ô không khớp cán bộ đang chọn: ô trả lại họ và tên của cán bộ đang chọn. Xóa hết chữ rồi rời ô: bỏ chọn Chủ trì.<br>- Dưới ô: dòng chữ nhỏ `[Chức vụ] · [Tên đơn vị] · [Email]` của Chủ trì đang chọn. |
| Chọn | - | - | - | Control UI: Button.<br>- Icon sổ địa chỉ, đặt bên phải ô `Chủ trì`.<br>- Tooltip `Chọn người chủ trì từ danh sách cán bộ`. |
| Người tạo | String(255) | - | Theo tài khoản đăng nhập (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Ô Read-only.<br>- Họ và tên của Người tạo cuộc họp. |
| Nội dung | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Ô cao 03 dòng, rộng hết hàng.<br>- Placeholder: `Nhập nội dung, chương trình cuộc họp...`.<br>- Bộ đếm `[số ký tự]/2000` dưới ô, căn phải. Người dùng không nhập được quá 2000 ký tự. |
| **Thành phần tham dự** | - | - | - | Control UI: Section.<br>- Tiêu đề khối `Thành phần tham dự ([n])`, n là tổng số người tham dự trong bảng `Người tham dự`, gồm Chủ trì. Khi n bằng 0, tiêu đề chỉ là `Thành phần tham dự`.<br>- Khối gồm dải nút và bảng `Người tham dự` ngay bên dưới. |
| <a id="htt-nguoi-tham-du" name="htt-nguoi-tham-du"></a>**Bảng Người tham dự** | List(Object) | - | Theo tài khoản đăng nhập (Thêm mới), Theo bản ghi (Sửa) | Control UI: Data grid.<br>- Khung cuộn cao tối đa 320px, dòng tiêu đề cột cố định khi cuộn.<br>- Phía trên bảng là dải nút căn phải theo thứ tự `Gỡ người đã chọn`, `Thêm khách mời`, `Thêm cán bộ`.<br>- Người tham dự gồm Chủ trì và Thành phần tham dự:<br>+ Dòng đầu là Chủ trì, đúng 01 cán bộ.<br>+ Các dòng sau là Thành phần tham dự theo thứ tự thêm vào bảng, gồm cán bộ trên hệ thống và khách mời bên ngoài (người không có tài khoản trên hệ thống). Thành phần tham dự không bắt buộc.<br>- Người tạo chỉ là người tham dự khi Người tạo là Chủ trì hoặc thuộc Thành phần tham dự.<br>- Chưa có Thành phần tham dự: sau dòng Chủ trì có 01 dòng căn giữa `Chưa có thành phần tham dự. Bấm «Thêm cán bộ» hoặc «Thêm khách mời» để thêm.`<br>- Chưa chọn Chủ trì và chưa có Thành phần tham dự: bảng có 01 dòng căn giữa `Chưa chọn Chủ trì và thành phần tham dự.` |
| Ô chọn | Boolean | - | Trống | Control UI: Checkbox.<br>- Ô chọn ở tiêu đề cột chọn hoặc bỏ chọn mọi dòng Thành phần tham dự; Disabled khi chưa có Thành phần tham dự.<br>- Dòng Chủ trì: Disabled, Tooltip `Chủ trì luôn có trong danh sách; đổi Chủ trì tại ô Chủ trì`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Họ và tên | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ và tên in đậm.<br>- Dưới họ và tên có dòng chữ nhỏ là chức vụ: cán bộ theo chức vụ của tài khoản; khách mời theo `Chức vụ` đã nhập, không nhập thì không có dòng này. |
| Vai trò trong cuộc họp | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Chủ trì`: nền xanh đậm, chữ trắng.<br>- `Thành phần tham dự`: viền xám, nền trắng. |
| Loại | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- `Cán bộ`: nền xanh dương nhạt.<br>- `Khách mời`: nền vàng nhạt. |
| <a id="htt-ten-don-vi" name="htt-ten-don-vi"></a>Đơn vị | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Cán bộ: `Tên cơ quan, đơn vị` của đơn vị theo `Đơn vị` của tài khoản. Đơn vị trùng tên với đơn vị khác trên cây Cơ cấu tổ chức thì ghi kèm tên đơn vị cấp trên trực tiếp, dạng `[Tên đơn vị] - [Tên đơn vị cấp trên trực tiếp]`.<br>- Khách mời: `Đơn vị` đã nhập; không nhập thì `--`. |
| Email | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Cán bộ: Email (Tên đăng nhập) của tài khoản. Khách mời: Email đã nhập.<br>- Email hiển thị trên 01 dòng. Khi bảng hẹp, Email xuống dòng ngay trước ký tự `@`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Nút `Gỡ khỏi danh sách`, icon thùng rác, cột cố định bên phải.<br>- Dòng Chủ trì: Disabled, Tooltip `Gỡ khỏi danh sách - Chủ trì luôn có trong danh sách; đổi Chủ trì tại ô Chủ trì`. |
| Gỡ người đã chọn | - | - | - | Control UI: Button.<br>- Icon thùng rác.<br>- Nhãn `Gỡ người đã chọn ([n])`, n là số dòng đang tích.<br>- Disabled khi chưa tích dòng nào. |
| Thêm khách mời | - | - | - | Control UI: Button.<br>- Icon người, đứng sau nút `Gỡ người đã chọn`. |
| Thêm cán bộ | - | - | - | Control UI: Button.<br>- Icon thêm người, ngoài cùng bên phải dải nút. |
| Gửi thông báo cho người tham dự | Boolean | - | `Tích` | Control UI: Checkbox.<br>- Ô đặt bên trái chân popup.<br>- Nhãn khi Thêm mới: `Gửi thông báo mời cho người tham dự`.<br>- Nhãn khi Sửa: `Gửi thông báo cập nhật cho người tham dự`. |
| Hủy bỏ | - | - | - | Control UI: Button.<br>- Chân popup. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup. |

###### 4.3.1.18.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | <a id="htt-nen-tang" name="htt-nen-tang"></a>Lưu | Button | Khi người dùng Click nút, Hệ thống kiểm tra mọi ô của khối `Thông tin cuộc họp`, hiển thị mọi lỗi cùng lúc, cuộn tới và focus ô lỗi đầu tiên, rồi xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Tiêu đề`, `Ngày họp`, `Giờ bắt đầu`, `Thời lượng (phút)`, `Chủ trì`; ô `Chủ trì` có chữ nhưng người dùng chưa chọn cán bộ từ gợi ý cũng tính là trống): Hệ thống tô viền đỏ ô, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô; không lưu. |
|  |  |  | **TH2 - Dữ liệu sai định dạng**: Hệ thống tô viền đỏ ô lỗi, hiển thị thông báo dạng Inline dưới ô; không lưu:<br>- `Ngày họp` sai định dạng: `Ngày không hợp lệ (dd/mm/yyyy)`.<br>- `Giờ bắt đầu` không đúng dạng `HH:mm` từ 00:00 đến 23:59: `Giờ không hợp lệ (HH:mm)`.<br>- `Thời lượng (phút)` không phải số nguyên: `Chỉ được nhập số nguyên.` |
|  |  |  | **TH3 - Thời lượng không hợp lệ**: `Thời lượng (phút)` nhỏ hơn hoặc bằng 0. Hệ thống hiển thị [MSG-ERR-VAL-012] dạng Inline dưới ô, với `[Tên trường]` là `Thời lượng (phút)`; không lưu. |
|  |  |  | **TH4 - Thời gian bắt đầu đã qua**: thời gian bắt đầu không sau thời điểm hiện tại. Hệ thống hiển thị `Thời gian bắt đầu phải sau thời điểm hiện tại` dạng Inline dưới ô `Giờ bắt đầu`; không lưu. |
|  |  |  | **TH5 - Cuộc họp không còn đạt điều kiện sửa**: chỉ xét ở chế độ Sửa, theo dữ liệu mới nhất, cuộc họp không còn `Sắp diễn ra` hoặc người dùng không còn là Người tạo, Chủ trì. Hệ thống xử lý như TH1 của [Chức năng Tham gia - MH01 - Màn hình Danh sách cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-vao-phong) và đóng popup; không lưu. |
|  |  |  | **TH6 - Nền tảng họp trực tuyến báo lỗi**: nền tảng không phản hồi hoặc báo lỗi. Hệ thống hiển thị [MSG-ERR-SYS-002] dạng Toast, giữ popup và dữ liệu đã nhập; không lưu. |
|  |  |  | **TH Hợp lệ (Thêm mới)**: Hệ thống thực hiện:<br>- Gửi `Tiêu đề`, thời gian bắt đầu và `Thời lượng (phút)` tới nền tảng họp trực tuyến tích hợp qua API để tạo 01 phòng họp cho cuộc họp; lưu Mã phòng họp và Link tham gia đúng như nền tảng trả về.<br>- Lưu cuộc họp với Người tạo là người dùng, Ngày tạo là thời điểm lưu, trạng thái `Sắp diễn ra` và danh sách người tham dự theo bảng `Người tham dự`.<br>- Gửi thông báo mời khi ô `Gửi thông báo mời cho người tham dự` được tích, theo chức năng `Gửi thông báo cho người tham dự`.<br>- Đóng popup, hiển thị Toast `Thêm mới cuộc họp thành công.` Khi có gửi thông báo, Toast ghi thêm ` Đã gửi thông báo mời tới [n] người tham dự.`, n là số người tham dự.<br>- Tải lại MH01 từ trang 1. |
|  |  |  | **TH Hợp lệ (Sửa)**: Hệ thống thực hiện:<br>- Gửi giá trị mới của `Tiêu đề`, thời gian bắt đầu và `Thời lượng (phút)` tới nền tảng để cập nhật phòng họp; Mã phòng họp và Link tham gia giữ nguyên.<br>- Lưu thay đổi; Người tạo và Ngày tạo giữ nguyên; cuộc họp giữ trạng thái `Sắp diễn ra`.<br>- Gửi thông báo cập nhật khi ô `Gửi thông báo cập nhật cho người tham dự` được tích, theo chức năng `Gửi thông báo cho người tham dự`.<br>- Đóng popup, hiển thị [MSG-SUC-SYS-002] dạng Toast. Khi có gửi thông báo, Toast ghi thêm ` Đã gửi thông báo cập nhật tới [n] người tham dự.`<br>- Tải lại MH01, giữ trang hiện tại. |
| 2 | Hủy bỏ | Button | Người dùng Click `Hủy bỏ`, icon đóng ở góc phải tiêu đề popup hoặc nhấn phím Esc. Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Chọn Chủ trì từ gợi ý | Combobox có tìm kiếm | Người dùng chọn một gợi ý tại ô `Chủ trì`. Hệ thống thực hiện:<br>- Đặt cán bộ làm Chủ trì, cập nhật dòng mô tả dưới ô, xóa lỗi dưới ô.<br>- Cập nhật bảng `Người tham dự`:<br>+ Cán bộ được chọn làm Chủ trì mới, nếu đang thuộc Thành phần tham dự, được chuyển lên dòng Chủ trì.<br>+ Chủ trì cũ được chuyển xuống đầu Thành phần tham dự và gỡ được như thành phần khác. |
| 4 | Chọn | Button | Hệ thống mở [MH03 - Popup Chọn người chủ trì - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh03) trên MH02; bộ lọc về giá trị mặc định, lưới hiển thị trang 1. |
| 5 | Thêm cán bộ | Button | Hệ thống mở [MH06 - Popup Chọn cán bộ tham dự - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh06) trên MH02; xóa chữ ở hai ô tìm và bỏ các ô đã tích. |
| 6 | Thêm khách mời | Button | Hệ thống mở [MH07 - Popup Thêm khách mời bên ngoài - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh07) trên MH02. |
| 7 | Gỡ khỏi danh sách | Icon button | Hệ thống gỡ người tham dự khỏi Thành phần tham dự ngay, không hỏi xác nhận. Cán bộ vừa gỡ chọn lại được tại MH06. |
| 8 | Tích chọn người tham dự | Checkbox | Người dùng tích ô chọn của dòng Thành phần tham dự hoặc ô chọn ở tiêu đề cột. Hệ thống cập nhật số trên nút `Gỡ người đã chọn`. |
| 9 | Gỡ người đã chọn | Button | Hệ thống gỡ mọi dòng đang tích khỏi Thành phần tham dự, không hỏi xác nhận, rồi cập nhật bảng `Người tham dự`. |
| 10 | <a id="htt-thong-bao" name="htt-thong-bao"></a>Gửi thông báo cho người tham dự | Checkbox | Người dùng tích hoặc bỏ tích ô ở chân popup. Khi người dùng Click `Lưu` và ô được tích, Hệ thống gửi thông báo tới mọi người tham dự theo danh sách sau khi lưu, gồm Chủ trì và Thành phần tham dự; người bị gỡ khỏi danh sách không nhận thông báo:<br>- Cán bộ nhận thông báo trên chuông thông báo, là biểu tượng chuông trên thanh đầu trang của Website Quản trị.<br>- Khách mời nhận email gửi tới `Email` đã nhập, qua hàng đợi email theo [Quản lý Hàng đợi Email - Quản lý Hàng đợi Email (Email Queue Manager) - Quản trị hệ thống (Website Quản trị)](Quan_ly_hang_doi_email.md).<br>- Tiêu đề thông báo, cũng là tiêu đề email: Thêm mới `Mời họp trực tuyến: [Tiêu đề]`; Sửa `Cập nhật cuộc họp trực tuyến: [Tiêu đề]`. `[Tiêu đề]` là `Tiêu đề` của cuộc họp sau khi lưu.<br>- Nội dung trên chuông: `[Thứ], dd/mm/yyyy, HH:mm – HH:mm. Chủ trì: [Họ và tên Chủ trì].` `[Thứ]` như ô `Ngày họp` của MH04; khoảng giờ họp theo [Cột Thời gian - MH01 - Màn hình Danh sách cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-hien-thi-thoi-gian).<br>- Nội dung email: Tiêu đề cuộc họp, ngày họp, khoảng giờ họp, Chủ trì, Nội dung, Mã phòng họp và Link tham gia.<br>- Cán bộ Click thông báo trên chuông: Hệ thống mở menu `Họp trực tuyến` và mở [MH04 - Popup Chi tiết cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh04) của cuộc họp. |

---

<a id="htt-mh03" name="htt-mh03"></a>
##### 4.3.1.18.4. MH03 - Popup Chọn người chủ trì

###### 4.3.1.18.4.1. Màn hình

![MH03 - Popup Chọn người chủ trì](images/HTT_MH03_Chon_nguoi_chu_tri.png)

###### 4.3.1.18.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Chọn người chủ trì` | Control UI: Heading text.<br>- Popup rộng tối đa 1100px. |
| **Bộ lọc tìm kiếm** | - | - | - | Control UI: Section. |
| Họ và tên | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập họ và tên...`.<br>- Mỗi từ người dùng gõ phải khớp phần đầu của một từ trong họ và tên, không phân biệt chữ hoa, chữ thường và dấu. |
| Email (Tên đăng nhập) | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập email...`.<br>- Tìm gần đúng theo Email (Tên đăng nhập), không phân biệt chữ hoa, chữ thường và dấu. |
| Đơn vị | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các đơn vị có cán bộ thuộc nguồn của [Ô Chủ trì - MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-pham-vi-chu-tri), xếp theo cây Cơ cấu tổ chức. Tên đơn vị cấp dưới thụt lề theo cấp.<br>- Lọc cán bộ của đơn vị được chọn và các đơn vị con. |
| Xóa bộ lọc | - | - | - | Control UI: Button. |
| Tìm kiếm | - | - | - | Control UI: Button. |
| **Danh sách cán bộ** | List(Object) | - | 20 dòng/trang | Control UI: Data grid.<br>- Nguồn: như nguồn của [Ô Chủ trì - MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-pham-vi-chu-tri).<br>- Sắp xếp theo thứ tự đơn vị trên cây Cơ cấu tổ chức, đơn vị cấp cao ở trên. Trong cùng đơn vị, cán bộ xếp theo thứ tự chức vụ trong [DM_58].<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Họ và tên | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ và tên in đậm. Chủ trì đang chọn tại MH02 có nhãn `Chủ trì` ngay sau họ và tên. |
| Chức vụ | String(255) | - | Theo bản ghi | Control UI: Label. |
| Đơn vị | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Tên đơn vị theo [Cột Đơn vị - MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-ten-don-vi). |
| Email (Tên đăng nhập) | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Email hiển thị trên 01 dòng. Khi bảng hẹp, Email xuống dòng ngay trước ký tự `@`. |
| Thao tác | - | - | - | Control UI: Button.<br>- Nút `Chọn`, icon dấu tích, cột cuối của lưới, cố định bên phải.<br>- Tooltip `Chọn cán bộ này làm Chủ trì`.<br>- Dòng của Chủ trì đang chọn: Disabled, Tooltip `Cán bộ đang là Chủ trì`. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Ô `Số dòng hiển thị`: 10, 20, 50 hoặc 100 dòng/trang. |
| Đóng | - | - | - | Control UI: Button.<br>- Chân popup. |

###### 4.3.1.18.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Người dùng Click `Tìm kiếm` hoặc nhấn phím Enter tại ô `Họ và tên`, `Email (Tên đăng nhập)`. Hệ thống hiển thị cán bộ thỏa mãn đồng thời các tiêu chí lọc; đưa về trang 1. |
| 2 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định rồi tải lại danh sách từ trang 1. |
| 3 | Chọn | Button | Người dùng Click `Chọn` ở cột `Thao tác` của một dòng. Hệ thống thực hiện:<br>- Đóng MH03.<br>- Đặt cán bộ của dòng làm Chủ trì tại MH02 và cập nhật bảng `Người tham dự` như chức năng `Chọn Chủ trì từ gợi ý` của MH02.<br>- Lần mở [MH06 - Popup Chọn cán bộ tham dự - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh06) tiếp theo, khung `Đơn vị` chọn sẵn đơn vị của Chủ trì mới, mở sẵn các nhánh tới đơn vị đó. |
| 4 | Đóng | Button | Người dùng Click `Đóng`, icon đóng ở góc phải tiêu đề popup hoặc nhấn phím Esc. Hệ thống đóng MH03, giữ nguyên Chủ trì tại MH02. |
| 5 | Phân trang | Pagination | Người dùng chuyển trang hoặc đổi số dòng hiển thị. Đổi số dòng hiển thị thì Hệ thống về trang 1. Hệ thống giữ bộ lọc đang áp dụng. |

---

<a id="htt-mh04" name="htt-mh04"></a>
##### 4.3.1.18.5. MH04 - Popup Chi tiết cuộc họp trực tuyến

###### 4.3.1.18.5.1. Màn hình

![MH04 - Popup Chi tiết cuộc họp trực tuyến đang diễn ra](images/HTT_MH04_Chi_tiet_Dang_dien_ra.png)

![MH04 - Khối Thành phần tham dự](images/HTT_MH04_Thanh_phan_tham_du.png)

![MH04 - Popup Chi tiết cuộc họp trực tuyến đã hủy](images/HTT_MH04_Chi_tiet_Da_huy.png)

###### 4.3.1.18.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Chi tiết cuộc họp trực tuyến` | Control UI: Heading text.<br>- Popup rộng tối đa 1200px, cao tối đa 92% khung nhìn; phần thân cuộn được, thanh tiêu đề và chân popup cố định. |
| **Dải đầu** | - | - | - | Control UI: Section.<br>- Bên trái là tiêu đề cuộc họp và dòng thông tin thời gian; bên phải là nút vào phòng họp `Tham gia` hoặc `Bắt đầu cuộc họp`. |
| Tiêu đề cuộc họp | String(255) | - | Theo bản ghi | Control UI: Heading text.<br>- Tiêu đề in đậm, cỡ chữ lớn. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Nhãn đặt ở đầu dòng thông tin thời gian.<br>- Giá trị, màu và cách tự cập nhật theo [Cột Trạng thái - MH01 - Màn hình Danh sách cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-trang-thai). |
| Ngày họp | Date | - | Theo bản ghi | Control UI: Label.<br>- Đầu ô có icon lịch.<br>- Định dạng `[Thứ], dd/mm/yyyy`. `[Thứ]` là một trong các giá trị `Thứ Hai`, `Thứ Ba`, `Thứ Tư`, `Thứ Năm`, `Thứ Sáu`, `Thứ Bảy`, `Chủ Nhật`. |
| Khoảng giờ họp | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Đầu ô có icon đồng hồ.<br>- Khoảng giờ họp theo [Cột Thời gian - MH01 - Màn hình Danh sách cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-hien-thi-thoi-gian), kèm `([Thời lượng] phút)` ở cuối. |
| Bắt đầu cuộc họp | - | - | - | Control UI: Button.<br>- Icon phát.<br>- Tooltip `Mở phòng họp với vai trò Chủ trì`.<br>- Chỉ hiển thị khi: cuộc họp `Sắp diễn ra` hoặc `Đang diễn ra`, và người dùng là Chủ trì của cuộc họp. |
| Tham gia | - | - | - | Control UI: Button.<br>- Icon máy quay.<br>- Chỉ hiển thị khi: cuộc họp `Sắp diễn ra` hoặc `Đang diễn ra`, và người dùng không là Chủ trì của cuộc họp. |
| **Thông tin hủy** | - | - | - | Control UI: Alert.<br>- Loại thông báo lỗi, icon chấm than.<br>- Chỉ hiển thị khi: cuộc họp `Đã hủy`.<br>- Tiêu đề khối `Cuộc họp đã bị hủy`. |
| Lý do hủy | Text(500) | - | Theo bản ghi | Control UI: Label.<br>- Nội dung `Lý do hủy: [Lý do hủy]`. |
| Người hủy, Thời gian hủy | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Nội dung `Người hủy: [Họ và tên người hủy] · Thời gian hủy: dd/mm/yyyy HH:mm`. |
| **Thông tin cuộc họp** | - | - | - | Control UI: Section.<br>- Các cặp nhãn, giá trị xếp lưới 03 cột. |
| Mã phòng họp | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Mã phòng họp do nền tảng họp trực tuyến trả về. |
| Link tham gia | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm, ô chiếm 02 cột.<br>- Link tham gia do nền tảng họp trực tuyến trả về.<br>- Cuộc họp `Đã hủy`: hiển thị `--`. |
| Sao chép link | - | - | - | Control UI: Button.<br>- Nút cỡ nhỏ, icon sao chép, bên phải `Link tham gia`.<br>- Tooltip `Sao chép link tham gia để gửi cho người tham dự`.<br>- Chỉ hiển thị khi: cuộc họp không ở trạng thái `Đã hủy`. |
| Chủ trì | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là họ và tên của Chủ trì.<br>- Dòng dưới, chữ nhỏ: `[Chức vụ] · [Tên đơn vị]`. |
| Người tạo | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là họ và tên của Người tạo.<br>- Dòng dưới, chữ nhỏ: `[Chức vụ] · [Tên đơn vị]`. |
| Ngày tạo | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Nội dung | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Ô rộng hết hàng.<br>- Giữ nguyên các lần xuống dòng người dùng đã nhập.<br>- Không có nội dung: `--`. |
| **Thành phần tham dự** | - | - | - | Control UI: Section.<br>- Tiêu đề khối `Thành phần tham dự ([n])`, n là tổng số người tham dự gồm cả Chủ trì. |
| Bảng người tham dự | List(Object) | - | Theo bản ghi | Control UI: Data grid.<br>- Bảng không phân trang.<br>- Dòng đầu là Chủ trì, các dòng sau là Thành phần tham dự theo thứ tự đã thêm. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Họ và tên | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Giống cột `Họ và tên` của bảng `Người tham dự` tại MH02. |
| Vai trò trong cuộc họp | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Giống cột `Vai trò trong cuộc họp` của bảng `Người tham dự` tại MH02. |
| Loại | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Giống cột `Loại` của bảng `Người tham dự` tại MH02. |
| Đơn vị | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Giống [Cột Đơn vị - MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-ten-don-vi). |
| Email | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Giống cột `Email` của bảng `Người tham dự` tại MH02. |
| Hủy cuộc họp | - | - | - | Control UI: Button.<br>- Icon cấm, chân popup.<br>- Chỉ hiển thị khi: cuộc họp `Sắp diễn ra` và người dùng là Người tạo hoặc Chủ trì của cuộc họp. |
| Sửa | - | - | - | Control UI: Button.<br>- Icon bút, chân popup.<br>- Chỉ hiển thị khi: cuộc họp `Sắp diễn ra` và người dùng là Người tạo hoặc Chủ trì của cuộc họp. |
| Đóng | - | - | - | Control UI: Button.<br>- Chân popup. |

###### 4.3.1.18.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tham gia | Button | Khi người dùng Click nút, Hệ thống kiểm tra lại điều kiện theo dữ liệu mới nhất và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Cuộc họp không còn đạt điều kiện**: cuộc họp vừa chuyển sang `Đã kết thúc` hoặc `Đã hủy`. Hệ thống xử lý như TH1 của [Chức năng Tham gia - MH01 - Màn hình Danh sách cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-vao-phong). |
|  |  |  | **TH Hợp lệ**: Hệ thống mở Link tham gia ở tab mới của trình duyệt, ghi nhận lần vào phòng họp và hiển thị Toast như TH Hợp lệ của chức năng `Tham gia` tại MH01. |
| 2 | Bắt đầu cuộc họp | Button | Khi người dùng Click nút, Hệ thống kiểm tra lại điều kiện theo dữ liệu mới nhất và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Cuộc họp không còn đạt điều kiện**: cuộc họp vừa chuyển sang `Đã kết thúc` hoặc `Đã hủy`, hoặc người dùng không còn là Chủ trì. Hệ thống xử lý như TH1 của chức năng `Tham gia` tại MH01. |
|  |  |  | **TH2 - Nền tảng họp trực tuyến báo lỗi**: nền tảng không phản hồi hoặc báo lỗi. Hệ thống hiển thị [MSG-ERR-SYS-002] dạng Toast; không mở phòng họp. |
|  |  |  | **TH Hợp lệ**: Hệ thống mở phòng họp với quyền điều hành của Chủ trì ở tab mới của trình duyệt, ghi nhận lần vào phòng họp và hiển thị Toast như TH Hợp lệ của chức năng `Bắt đầu cuộc họp` tại MH01. |
| 3 | Sao chép link | Button | Hệ thống chép Link tham gia vào bộ nhớ tạm của máy, hiển thị Toast `Đã sao chép link tham gia.` |
| 4 | Sửa | Button | Hệ thống đóng MH04 và mở [MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh02) ở chế độ Sửa, điền sẵn dữ liệu đang lưu của cuộc họp. |
| 5 | Hủy cuộc họp | Button | Hệ thống mở [MH05 - Popup Hủy cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-mh05) trên MH04. |
| 6 | Đóng | Button | Người dùng Click `Đóng`, icon đóng ở góc phải tiêu đề popup hoặc nhấn phím Esc. Hệ thống đóng MH04. |

---

<a id="htt-mh05" name="htt-mh05"></a>
##### 4.3.1.18.6. MH05 - Popup Hủy cuộc họp trực tuyến

###### 4.3.1.18.6.1. Màn hình

![MH05 - Popup Hủy cuộc họp trực tuyến, lỗi bỏ trống Lý do hủy](images/HTT_MH05_Huy_loi_ly_do.png)

![MH05 - Cuộc họp sau khi hủy thành công](images/HTT_MH05_Huy_thanh_cong.png)

###### 4.3.1.18.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Hủy cuộc họp trực tuyến` | Control UI: Heading text.<br>- Popup rộng tối đa 600px. |
| Câu hỏi xác nhận | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Bên trái câu hỏi có icon cấm.<br>- Nội dung `Bạn có chắc chắn muốn hủy cuộc họp «[Tiêu đề]» ([Khoảng giờ họp], [Thứ], dd/mm/yyyy) không?`. Phần `«[Tiêu đề]»` in đậm.<br>- Khoảng giờ họp theo [Cột Thời gian - MH01 - Màn hình Danh sách cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-hien-thi-thoi-gian); `[Thứ]` như ô `Ngày họp` của MH04. |
| Lý do hủy | Text(500) | Có | Trống | Control UI: Textarea.<br>- Ô cao 03 dòng.<br>- Placeholder: `Nhập lý do hủy cuộc họp...`.<br>- Bộ đếm `[số ký tự]/500` dưới ô, căn phải. Người dùng không nhập được quá 500 ký tự.<br>- Hệ thống bỏ khoảng trắng đầu và cuối khi lưu. |
| Thông tin gửi thông báo | String(500) | - | Hệ thống tự sinh | Control UI: Alert.<br>- Loại thông tin, icon thông tin.<br>- Nội dung `Hệ thống gửi thông báo hủy cuộc họp tới [n] người tham dự (gồm Chủ trì). Thao tác không hoàn tác được.`, n là số người tham dự của cuộc họp. |
| Đóng | - | - | - | Control UI: Button.<br>- Chân popup. |
| Hủy cuộc họp | - | - | - | Control UI: Button.<br>- Icon cấm, chân popup. |

###### 4.3.1.18.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy cuộc họp | Button | Khi người dùng Click nút, Hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Lý do hủy`): Hệ thống tô viền đỏ ô, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô; không hủy. |
|  |  |  | **TH2 - Cuộc họp không còn đạt điều kiện hủy**: theo dữ liệu mới nhất, cuộc họp không còn `Sắp diễn ra`, hoặc người dùng không còn là Người tạo, Chủ trì. Hệ thống xử lý như TH1 của [Chức năng Tham gia - MH01 - Màn hình Danh sách cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-vao-phong) và đóng MH05; không hủy. |
|  |  |  | **TH3 - Nền tảng họp trực tuyến báo lỗi**: nền tảng không phản hồi hoặc báo lỗi. Hệ thống hiển thị [MSG-ERR-SYS-002] dạng Toast, giữ MH05; không hủy. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Gửi yêu cầu hủy phòng họp tới nền tảng họp trực tuyến.<br>- Chuyển cuộc họp sang trạng thái `Đã hủy`; lưu Lý do hủy, Người hủy là người dùng và Thời gian hủy là thời điểm hủy.<br>- Luôn gửi thông báo hủy tới mọi người tham dự, người nhận và kênh gửi theo [Chức năng Gửi thông báo cho người tham dự - MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-thong-bao):<br>+ Tiêu đề thông báo, cũng là tiêu đề email: `Hủy cuộc họp trực tuyến: [Tiêu đề]`.<br>+ Nội dung trên chuông ghi thêm `Lý do hủy: [Lý do hủy].`<br>+ Nội dung email: Tiêu đề cuộc họp, ngày họp, khoảng giờ họp và Lý do hủy.<br>- Đóng MH05, hiển thị Toast `Hủy cuộc họp thành công. Đã gửi thông báo hủy tới [n] người tham dự.`<br>- Cập nhật dòng của cuộc họp tại MH01, giữ trang hiện tại.<br>- Khi MH04 của cuộc họp đang mở, MH04 hiển thị theo trạng thái `Đã hủy`: có khối thông tin hủy, Link tham gia là `--`, ẩn các nút `Tham gia`, `Bắt đầu cuộc họp`, `Sửa`, `Hủy cuộc họp`. |
| 2 | Đóng | Button | Người dùng Click `Đóng`, icon đóng ở góc phải tiêu đề popup hoặc nhấn phím Esc. Hệ thống đóng MH05, không hủy cuộc họp. |

---

<a id="htt-mh06" name="htt-mh06"></a>
##### 4.3.1.18.7. MH06 - Popup Chọn cán bộ tham dự

###### 4.3.1.18.7.1. Màn hình

![MH06 - Popup Chọn cán bộ tham dự](images/HTT_MH06_Chon_can_bo_tham_du.png)

###### 4.3.1.18.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Chọn cán bộ tham dự` | Control UI: Heading text.<br>- Popup rộng tối đa 1100px. |
| Khung Đơn vị | - | - | - Đơn vị đang chọn ở lần mở trước<br>- Lần mở đầu tiên sau khi mở MH02: đơn vị của Chủ trì | Control UI: Tree.<br>- Khung bên trái, cao 440px, có ô tìm kiếm phía trên cây.<br>- Tiêu đề khung `Đơn vị`, icon sơ đồ tổ chức.<br>- Nguồn: cây Cơ cấu tổ chức toàn hệ thống theo [Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](Quan_ly_co_cau_to_chuc.md).<br>- Mỗi nút cây chỉ hiển thị tên đơn vị. Nút có đơn vị con có mũi tên để mở, thu nhánh. Tooltip của nút cây là tên đơn vị theo [Cột Đơn vị - MH02 - Popup Thêm mới / Sửa cuộc họp trực tuyến - Họp trực tuyến - Quản trị hệ thống (Website Quản trị)](#htt-ten-don-vi).<br>- Cây mở sẵn các nhánh từ gốc tới đơn vị đang chọn. Đơn vị đang chọn có chữ đậm.<br>- Ô tìm: Placeholder `Nhập tên đơn vị...`. Hệ thống lọc cây ngay khi người dùng gõ, tìm gần đúng theo tên đơn vị, không phân biệt chữ hoa, chữ thường và dấu. Cây chỉ giữ đơn vị khớp và các đơn vị cấp trên của đơn vị khớp, mở sẵn mọi nhánh. Không có đơn vị khớp: `Không tìm thấy đơn vị`. |
| Khung Cán bộ | List(Object) | - | Theo đơn vị đang chọn | Control UI: Data grid.<br>- Khung bên phải, cao 440px, có ô tìm kiếm phía trên lưới.<br>- Tiêu đề khung: `Cán bộ: [Tên đơn vị đang chọn]`. Khi ô tìm có chữ, tiêu đề là `Kết quả tìm trong toàn hệ thống ([n])`, n là số cán bộ tìm được.<br>- Nguồn: tài khoản cán bộ `Đang hoạt động`.<br>- Ô tìm: Placeholder `Nhập họ và tên để tìm cán bộ trong toàn hệ thống...`. Khi ô có chữ, lưới hiển thị cán bộ toàn hệ thống khớp họ và tên theo cách tìm của ô `Chủ trì`, và cây bỏ đánh dấu đơn vị đang chọn. Khi ô trống, lưới hiển thị cán bộ của đơn vị đang chọn và các đơn vị con.<br>- Cột: ô chọn, `Họ và tên`, `Chức vụ`, `Email`. Ô chọn ở tiêu đề cột chọn hoặc bỏ chọn mọi cán bộ chưa có trong bảng `Người tham dự` đang hiển thị; ô này Disabled khi không còn cán bộ để chọn.<br>- Cột `Họ và tên`: họ và tên in đậm. Cán bộ đang là Chủ trì có nhãn `Chủ trì`; cán bộ đã thuộc Thành phần tham dự có nhãn `Đã thêm`. Khi cán bộ thuộc đơn vị con hoặc khi đang tìm toàn hệ thống, dưới họ và tên có dòng chữ nhỏ là tên đơn vị.<br>- Dòng của cán bộ đã là Chủ trì hoặc đã có trong bảng `Người tham dự`: ô chọn được tích sẵn và Disabled.<br>- Không có cán bộ: `Không tìm thấy cán bộ`. |
| Đóng | - | - | - | Control UI: Button.<br>- Chân popup. |
| Thêm cả đơn vị | - | - | - | Control UI: Button.<br>- Chân popup.<br>- Nhãn `Thêm cả đơn vị ([n])`, n là số cán bộ của đơn vị đang chọn và các đơn vị con chưa có trong bảng `Người tham dự`.<br>- Ẩn khi ô tìm cán bộ có chữ.<br>- Disabled khi n bằng 0, Tooltip `Mọi cán bộ của đơn vị đã có trong danh sách`. Khi n lớn hơn 0, Tooltip `Thêm [n] cán bộ chưa có trong danh sách của [Tên đơn vị] và các đơn vị cấp dưới`. |
| Thêm người đã chọn | - | - | - | Control UI: Button.<br>- Chân popup, ngoài cùng bên phải.<br>- Nhãn `Thêm người đã chọn ([n])`, n là số cán bộ đang tích.<br>- Disabled khi chưa tích cán bộ nào. |

###### 4.3.1.18.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở, thu nhánh | Tree | Người dùng Click mũi tên của nút cây. Hệ thống mở hoặc thu nhánh. |
| 2 | Chọn đơn vị | Tree | Người dùng Click tên đơn vị. Hệ thống chọn đơn vị, mở nhánh của đơn vị, xóa chữ ở ô tìm cán bộ, bỏ các ô đã tích và hiển thị ở khung `Cán bộ` các cán bộ của đơn vị đó và các đơn vị con. |
| 3 | Tìm đơn vị | Input text | Hệ thống lọc cây ngay khi người dùng gõ vào ô tìm của khung `Đơn vị`. |
| 4 | Tìm cán bộ | Input text | Hệ thống lọc khung `Cán bộ` ngay khi người dùng gõ vào ô tìm và bỏ các ô đã tích. |
| 5 | Tích chọn cán bộ | Checkbox | Người dùng tích ô chọn hoặc Click dòng cán bộ để tích, bỏ tích. Hệ thống cập nhật số trên nút `Thêm người đã chọn`. |
| 6 | Thêm người đã chọn | Button | Hệ thống thực hiện:<br>- Thêm các cán bộ đang tích vào cuối Thành phần tham dự của bảng `Người tham dự` tại MH02, Loại `Cán bộ`, Vai trò `Thành phần tham dự`.<br>- Đóng MH06.<br>- Hiển thị Toast `Đã thêm [n] người vào danh sách người tham dự.` |
| 7 | Thêm cả đơn vị | Button | Hệ thống thêm mọi cán bộ của đơn vị đang chọn và các đơn vị con chưa có trong bảng `Người tham dự` vào cuối Thành phần tham dự, rồi xử lý như `Thêm người đã chọn`. |
| 8 | Đóng | Button | Người dùng Click `Đóng`, icon đóng ở góc phải tiêu đề popup hoặc nhấn phím Esc. Hệ thống đóng MH06, không thêm cán bộ. |

---

<a id="htt-mh07" name="htt-mh07"></a>
##### 4.3.1.18.8. MH07 - Popup Thêm khách mời bên ngoài

###### 4.3.1.18.8.1. Màn hình

![MH07 - Popup Thêm khách mời bên ngoài, nhập nhiều khách mời](images/HTT_MH07_Them_khach_moi.png)

![MH07 - Lỗi khi thêm khách mời](images/HTT_MH07_Loi_khach_moi.png)

###### 4.3.1.18.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Thêm khách mời bên ngoài` | Control UI: Heading text.<br>- Popup rộng tối đa 1100px. |
| **Bảng khách mời** | List(Object) | - | 01 dòng trống | Control UI: Data grid.<br>- Mỗi dòng là 01 khách mời, người dùng nhập trực tiếp trên dòng.<br>- Bảng không phân trang.<br>- Người dùng gõ vào ô đang báo lỗi: Hệ thống xóa lỗi của ô đó. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Hệ thống đánh lại STT từ 1 khi thêm hoặc xóa dòng. |
| Họ và tên | String(255) | Có | Trống | Control UI: Input text.<br>- Tiêu đề cột có dấu `*`.<br>- Placeholder: `Nhập họ và tên...`.<br>- Dòng để trống cả 04 ô không xét bắt buộc.<br>- Hệ thống bỏ khoảng trắng đầu và cuối khi thêm. |
| Chức vụ | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập chức vụ...`. |
| Đơn vị | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập đơn vị...`.<br>- Người dùng nhập tự do tên cơ quan, đơn vị của khách mời. |
| Email | String(255) | Có | Trống | Control UI: Input text.<br>- Tiêu đề cột có dấu `*`.<br>- Placeholder: `Nhập email...`.<br>- Dòng để trống cả 04 ô không xét bắt buộc.<br>- Email phải đúng định dạng theo biểu thức `^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Nút `Xóa dòng`, icon thùng rác.<br>- Khi bảng chỉ có 01 dòng: Disabled, Tooltip `Xóa dòng - Phải có ít nhất 01 dòng`. |
| Thêm dòng | - | - | - | Control UI: Button.<br>- Icon dấu cộng, dưới bảng, căn trái. |
| Hủy bỏ | - | - | - | Control UI: Button.<br>- Chân popup. |
| Thêm vào danh sách | - | - | - | Control UI: Button.<br>- Icon thêm người, chân popup. |

###### 4.3.1.18.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thêm dòng | Button | Người dùng Click `Thêm dòng` hoặc nhấn phím Enter tại ô `Email` của dòng cuối. Hệ thống thêm 01 dòng trống vào cuối bảng và focus ô `Họ và tên` của dòng mới. |
| 2 | Xóa dòng | Icon button | Hệ thống xóa dòng khỏi bảng ngay, không hỏi xác nhận, rồi đánh lại STT. |
| 3 | Thêm vào danh sách | Button | Khi người dùng Click nút, Hệ thống bỏ qua dòng để trống cả 04 ô, xóa lỗi cũ, kiểm tra mọi dòng còn lại cùng lúc và xử lý theo các trường hợp bên dưới. Có lỗi thì Hệ thống hiển thị mọi lỗi, focus ô lỗi đầu tiên và không thêm khách mời nào: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Họ và tên`, `Email` của dòng có dữ liệu; mọi dòng đều trống thì báo ở hai ô `Họ và tên`, `Email` của dòng 1): Hệ thống tô viền đỏ ô, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô. |
|  |  |  | **TH2 - Dữ liệu sai định dạng**: `Email` sai định dạng. Hệ thống hiển thị [MSG-ERR-VAL-002] dạng Inline dưới ô `Email`. |
|  |  |  | **TH3 - Trùng người tham dự**: `Email` trùng Email của một người tham dự trong bảng `Người tham dự` tại MH02, gồm cả cán bộ, so sánh không phân biệt chữ hoa, chữ thường. Hệ thống hiển thị `Email đã có trong danh sách người tham dự.` dạng Inline dưới ô `Email`. |
|  |  |  | **TH4 - Trùng dòng khác**: `Email` trùng Email của một dòng phía trên trong bảng khách mời, so sánh không phân biệt chữ hoa, chữ thường. Hệ thống hiển thị `Email trùng với dòng khác.` dạng Inline dưới ô `Email` của dòng phía dưới. |
|  |  |  | **TH Hợp lệ**: Hệ thống thêm các dòng vào cuối Thành phần tham dự theo thứ tự trong bảng khách mời, Loại `Khách mời`, Vai trò `Thành phần tham dự`; đóng MH07; hiển thị Toast `Đã thêm [n] khách mời vào danh sách người tham dự.`, n là số khách mời vừa thêm. |
| 4 | Hủy bỏ | Button | Người dùng Click `Hủy bỏ`, icon đóng ở góc phải tiêu đề popup hoặc nhấn phím Esc. Hệ thống đóng MH07, không thêm khách mời và bỏ dữ liệu đã nhập. |
