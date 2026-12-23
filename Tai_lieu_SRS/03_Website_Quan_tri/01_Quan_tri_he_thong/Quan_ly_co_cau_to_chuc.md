#### 4.3.1.7. Quản lý cơ cấu tổ chức

##### 4.3.1.7.1. Mục đích
Cho phép quản lý và tra cứu cơ cấu tổ chức các cơ quan, đơn vị dưới dạng phân cấp cây đa cội (Multi-root Tree), bao gồm:
- Quản lý sơ đồ cơ cấu tổ chức của Bộ Tư pháp và các cơ quan có thẩm quyền ngoài ngành.
- Thêm cơ quan, đơn vị; thêm cơ quan, đơn vị trực thuộc; sửa và xóa cơ quan, đơn vị.
- Mỗi cơ quan, đơn vị thuộc 01 Loại cơ quan theo [Danh sách Loại cơ quan - Danh mục Loại cơ quan và Danh mục Chức vụ - Quản trị hệ thống (Website Quản trị)](Danh%20m%E1%BB%A5c%20Lo%E1%BA%A1i%20c%C6%A1%20quan%20v%C3%A0%20Danh%20m%E1%BB%A5c%20Ch%E1%BB%A9c%20v%E1%BB%A5.md#ldv-danh-sach-loai-don-vi).
- Mỗi cơ quan, đơn vị có `Cấp đơn vị` (`Trung ương` / `Tỉnh` / `Khu vực` / `Xã`). `Cấp đơn vị` dùng để xác định lựa chọn `Chuyển hồ sơ cho` tại [Chuyển hồ sơ cho - Popup Không thụ lý hồ sơ - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-ktl-quy-tac-chuyen).
- Loại cơ quan của cơ quan, đơn vị quyết định danh sách Chức vụ của cán bộ thuộc cơ quan, đơn vị đó tại [MH02 - Popup Thêm mới / Sửa tài khoản cán bộ - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#tkcb-mh02).
- Mỗi cơ quan, đơn vị có `Chức vụ người đứng đầu`. Biểu mẫu cần chức vụ người đứng đầu của cơ quan, đơn vị thì lấy giá trị này, theo [Chức vụ người đứng đầu - MH02 - Popup Thêm mới / Sửa cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-chuc-vu-nguoi-dung-dau).
- Nhận file Excel để thêm mới, cập nhật danh sách cơ quan, đơn vị hàng loạt theo [Biểu mẫu nhận file cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-bieu-mau).

*a. Phân quyền*
- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý cơ cấu tổ chức - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-co-cau-to-chuc).

*b. Điều kiện thực hiện*
- Người dùng đã đăng nhập Website Quản trị và có quyền truy cập menu `Quản trị hệ thống` > `Quản lý cơ cấu tổ chức`.
- Hệ thống hoạt động bình thường.

---

<a id="cctc-mh01"></a>
##### 4.3.1.7.2. MH01 - Màn hình Quản lý cơ cấu tổ chức

###### 4.3.1.7.2.1. Màn hình

![Màn hình Quản lý cơ cấu tổ chức](images/MH_CoCauToChuc_01_Man_hinh_chinh.png)

###### 4.3.1.7.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thanh công cụ** | - | - | - | - Khối nút thao tác tại header màn hình. |
| Nhận file Excel | String(50) | - | - | - Control UI: Button.<br>- Hiển thị khi người dùng được phân quyền `Nhận file Excel`. |
| Thêm cơ quan, đơn vị | String(50) | - | - | - Control UI: Button.<br>- Hiển thị khi người dùng được phân quyền `Thêm cơ quan, đơn vị`. |
| **II. Panel bên trái: Sơ đồ tổ chức** | - | - | - | - Khối tìm kiếm và cây cơ cấu tổ chức. |
| Tìm kiếm | String(255) | Không | Trống | - Control UI: Input text.<br>- Placeholder: "Nhập mã hoặc tên cơ quan, đơn vị".<br>- Tìm kiếm gần đúng theo Mã cơ quan, đơn vị hoặc Tên cơ quan, đơn vị.<br>- Không phân biệt hoa thường. |
| Cây cơ cấu tổ chức | Tree | - | - | - Control UI: Cây phân cấp đa cội (Multi-root).<br>- Hiển thị cơ quan, đơn vị cha và các cơ quan, đơn vị trực thuộc.<br>- Cho phép thu gọn, mở rộng từng node.<br>- Click 01 node để xem chi tiết ở Panel bên phải. |
| **III. Panel bên phải: Chi tiết cơ quan, đơn vị** | - | - | - | - Khối xem chi tiết và danh sách cán bộ của cơ quan, đơn vị đang chọn trên cây. |
| Tên cơ quan, đơn vị | String(255) | - | Theo node chọn | - Control UI: Text hiển thị (Read-only).<br>- Hiển thị tại dòng tiêu đề. |
| Mã, Loại cơ quan, đơn vị | String(255) | - | Theo node chọn | - Control UI: Text hiển thị (Read-only).<br>- Hiển thị dưới Tên cơ quan, đơn vị.<br>- Định dạng: "Mã: [Mã cơ quan, đơn vị] \| Loại cơ quan, đơn vị: [Tên loại cơ quan]".<br>- Chưa có Loại cơ quan, đơn vị: hiển thị `-`. |
| Trạng thái | Enum(String(50)) | - | Theo node chọn | - Control UI: Badge/Tag hiển thị.<br>- Gồm:<br>+ Đang hoạt động<br>+ Ngừng hoạt động |
| Tab Thông tin chung | Tab | - | Mặc định chọn | - Control UI: Tab điều hướng.<br>- Hiển thị chỉ đọc các trường tại [Thông tin chung của cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-thong-tin-chung). |
| Tab Cán bộ trực thuộc | Tab | - | - | - Control UI: Tab điều hướng.<br>- Nhãn tab: "Cán bộ trực thuộc ([Số cán bộ])".<br>- Hiển thị danh sách cán bộ thuộc cơ quan, đơn vị. |
| Bảng danh sách cán bộ | Table | - | 20 bản ghi/trang | - Control UI: Bảng/Lưới dữ liệu.<br>- Gồm các cột: STT, Họ và tên, Tên đăng nhập, Email, Số điện thoại, Vai trò, Trạng thái.<br>- Không có dữ liệu: bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng, in nghiêng, nội dung [MSG-INF-SYS-001] "Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.". |
| Xóa | String(50) | - | - | - Control UI: Button.<br>- Chỉ hiển thị khi đã chọn 01 node trên cây. |
| Sửa | String(50) | - | - | - Control UI: Button.<br>- Chỉ hiển thị khi đã chọn 01 node trên cây. |
| Thêm cơ quan, đơn vị trực thuộc | String(50) | - | - | - Control UI: Button.<br>- Chỉ hiển thị khi đã chọn 01 node trên cây. |

<a id="cctc-thong-tin-chung"></a>
**Thông tin chung của cơ quan, đơn vị** (Tab Thông tin chung):

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Mã cơ quan, đơn vị cha | String(50) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có cơ quan, đơn vị cha: hiển thị `-`. |
| Mã cơ quan, đơn vị | String(50) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only). |
| Tên cơ quan, đơn vị | String(255) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only). |
| Tên cơ quan, đơn vị viết tắt | String(100) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có giá trị: hiển thị `-`. |
| Loại cơ quan, đơn vị | String(255) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Hiển thị Tên loại cơ quan.<br>- Không có giá trị: hiển thị `-`. |
| Chức vụ người đứng đầu | String(100) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có giá trị: hiển thị `-`. |
| Cấp đơn vị | String(50) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có giá trị: hiển thị `-`. |
| Email | String(100) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có giá trị: hiển thị `-`. |
| Số điện thoại | String(10) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có giá trị: hiển thị `-`. |
| Tỉnh/Thành phố | String(100) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có giá trị: hiển thị `-`. |
| Phường/Xã | String(100) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có giá trị: hiển thị `-`. |
| Trạng thái | String(50) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only). |
| Địa chỉ chi tiết | String(500) | - | Theo bản ghi | - Control UI: Text hiển thị (Read-only).<br>- Không có giá trị: hiển thị `-`. |

###### 4.3.1.7.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Input text | Khi người dùng nhập từ khóa:<br>- **TH Không có dữ liệu**: Cây cơ cấu tổ chức hiển thị [MSG-INF-SYS-001] "Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm.".<br>- **TH Có dữ liệu**: Cây hiển thị các node khớp từ khóa kèm đường dẫn cơ quan, đơn vị cha. |
| 2 | Chọn node cây | Click Node | Tải thông tin chi tiết của cơ quan, đơn vị được chọn sang Panel bên phải (Tab Thông tin chung và Tab Cán bộ trực thuộc). |
| 3 | Nhận file Excel | Button | Mở [MH03 - Popup Nhận file cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-mh03). |
| 4 | Thêm cơ quan, đơn vị | Button | Mở [MH02 - Popup Thêm mới / Sửa cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-mh02) ở chế độ Thêm mới:<br>- Tiêu đề: "Thêm cơ quan, đơn vị".<br>- `Mã cơ quan, đơn vị cha`: "Không có". |
| 5 | Thêm cơ quan, đơn vị trực thuộc | Button | Mở [MH02 - Popup Thêm mới / Sửa cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-mh02) ở chế độ Thêm mới:<br>- Tiêu đề: "Thêm cơ quan, đơn vị trực thuộc".<br>- `Mã cơ quan, đơn vị cha`: tự động điền theo node đang chọn. |
| 6 | Sửa | Button | Mở [MH02 - Popup Thêm mới / Sửa cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-mh02) ở chế độ Sửa cho cơ quan, đơn vị đang chọn:<br>- Tiêu đề: "Sửa cơ quan, đơn vị". |
| 7 | Xóa | Button | Mở [Popup Xác nhận dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#popup-cfm-001) với `Loại thao tác` là `Xóa`:<br>- Nội dung: "Bạn có chắc chắn muốn xóa cơ quan, đơn vị [Tên cơ quan, đơn vị] ra khỏi sơ đồ cơ cấu tổ chức không?".<br>- **TH1 (Có cơ quan, đơn vị trực thuộc)**: Hệ thống chặn xóa, hiển thị thông báo lỗi "Không thể xóa do cơ quan, đơn vị này đang có cơ quan, đơn vị trực thuộc".<br>- **TH2 (Có cán bộ trực thuộc)**: Hệ thống chặn xóa, hiển thị thông báo lỗi "Không thể xóa do cơ quan, đơn vị này đang có tài khoản cán bộ trực thuộc. Vui lòng thuyên chuyển cán bộ trước.".<br>- **TH Hợp lệ**: Khi người dùng chọn "Xác nhận", hệ thống xóa cơ quan, đơn vị khỏi CSDL, ghi Audit Log, hiển thị thông báo "Xóa cơ quan, đơn vị thành công" và làm mới cây cơ cấu tổ chức. |

---

<a id="cctc-mh02"></a>
##### 4.3.1.7.3. MH02 - Popup Thêm mới / Sửa cơ quan, đơn vị

###### 4.3.1.7.3.1. Màn hình

![Popup Thêm mới / Sửa cơ quan, đơn vị](images/MH_CoCauToChuc_02_Them_sua.png)

###### 4.3.1.7.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Form Cơ quan, đơn vị** | - | - | - | - Control UI: Popup Modal.<br>- Tiêu đề Thêm mới: "Thêm cơ quan, đơn vị" hoặc "Thêm cơ quan, đơn vị trực thuộc".<br>- Tiêu đề Sửa: "Sửa cơ quan, đơn vị". |
| Mã cơ quan, đơn vị cha | String(255) | Không | Theo node chọn / "Không có" | - Control UI: Text hiển thị (Read-only).<br>- Thêm cơ quan, đơn vị trực thuộc: hiển thị "[Mã cơ quan, đơn vị cha] - [Tên cơ quan, đơn vị cha]" của node đang chọn.<br>- Thêm cơ quan, đơn vị: hiển thị "Không có".<br>- Sửa: hiển thị theo cơ quan, đơn vị cha của bản ghi; không có thì hiển thị "Không có". |
| Mã cơ quan, đơn vị | String(50) | Có | Trống (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Input text.<br>- Placeholder: "Nhập mã cơ quan, đơn vị".<br>- Sửa: khóa chỉ đọc, không cho phép sửa.<br>- Không được trùng với Mã cơ quan, đơn vị đã có trên hệ thống. |
| Tên cơ quan, đơn vị | String(255) | Có | Trống (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Input text.<br>- Placeholder: "Nhập tên cơ quan, đơn vị".<br>- Không được trùng với Tên cơ quan, đơn vị khác trong cùng cơ quan, đơn vị cha. |
| Tên cơ quan, đơn vị viết tắt | String(100) | Không | Trống (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Input text.<br>- Placeholder: "Nhập tên viết tắt". |
| Loại cơ quan, đơn vị | String(50) | Có | Trống (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Ô nhập có gợi ý (Autocomplete).<br>- Placeholder: "Nhập tên loại cơ quan".<br>- Danh sách gợi ý gồm các giá trị đang hoạt động của Danh mục Loại cơ quan [DM_57] có tên chứa nội dung đã gõ.<br>- Tìm gần đúng, không phân biệt hoa thường, nhập có dấu hoặc không dấu.<br>- Không có giá trị phù hợp: hiển thị "Không tìm thấy loại cơ quan phù hợp".<br>- Người dùng phải chọn 01 giá trị trong danh sách gợi ý.<br>- Sửa nội dung đã chọn thì bỏ giá trị đã chọn. |
| <a id="cctc-chuc-vu-nguoi-dung-dau"></a>Chức vụ người đứng đầu | Enum(String(50)) | Có (khi danh sách có giá trị) | Chức vụ người đứng đầu mặc định của Loại cơ quan (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Combobox.<br>- Danh sách gồm các giá trị đang hoạt động của Danh mục Chức vụ [DM_58] thuộc `Loại cơ quan, đơn vị` đã chọn và có `Nhóm Lãnh đạo` là `Có`.<br>- Chưa chọn `Loại cơ quan, đơn vị`: trường bị khóa.<br>- Khi chọn hoặc đổi `Loại cơ quan, đơn vị`: tải lại danh sách và chọn sẵn Chức vụ người đứng đầu mặc định của Loại cơ quan, theo [Chức vụ người đứng đầu mặc định của Loại cơ quan - Danh mục Loại cơ quan và Danh mục Chức vụ - Quản trị hệ thống (Website Quản trị)](Danh%20m%E1%BB%A5c%20Lo%E1%BA%A1i%20c%C6%A1%20quan%20v%C3%A0%20Danh%20m%E1%BB%A5c%20Ch%E1%BB%A9c%20v%E1%BB%A5.md#cv-nguoi-dung-dau).<br>- Loại cơ quan có nhiều chức vụ người đứng đầu thì người dùng chọn lại cho đúng cơ quan, đơn vị. Ví dụ: Loại cơ quan `Cơ quan ngang Bộ` chọn sẵn `Bộ trưởng`, Thanh tra Chính phủ chọn `Tổng Thanh tra`, Ngân hàng Nhà nước Việt Nam chọn `Thống đốc`.<br>- Loại cơ quan chưa có Chức vụ thuộc Nhóm Lãnh đạo: danh sách trống và trường không bắt buộc. |
| Cấp đơn vị | Enum(String(50)) | Có | `-- Chọn Cấp đơn vị --` (Thêm cơ quan, đơn vị) / Theo cơ quan, đơn vị cha (Thêm cơ quan, đơn vị trực thuộc) / Theo bản ghi (Sửa) | <a id="cctc-cap-don-vi"></a>- Control UI: Combobox.<br>- Gồm:<br>+ Trung ương<br>+ Tỉnh<br>+ Khu vực<br>+ Xã<br>- Thêm cơ quan, đơn vị trực thuộc: tự điền `Cấp đơn vị` của cơ quan, đơn vị cha; người dùng được chọn lại.<br>- `Trung ương`: cơ quan, đơn vị ở trung ương, gồm Bộ, cơ quan ngang Bộ, cơ quan thuộc Chính phủ, Tòa án nhân dân tối cao, Viện kiểm sát nhân dân tối cao.<br>- `Tỉnh`: cơ quan, đơn vị cấp tỉnh, gồm cả Tòa án nhân dân, Viện kiểm sát nhân dân cấp tỉnh.<br>- `Khu vực`: cơ quan, đơn vị cấp khu vực, gồm Tòa án nhân dân khu vực, Viện kiểm sát nhân dân khu vực.<br>- `Xã`: cơ quan, đơn vị cấp xã, gồm Ủy ban nhân dân cấp phường, xã và đơn vị trực thuộc.<br>- Dùng tại [Chuyển hồ sơ cho - Popup Không thụ lý hồ sơ - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-ktl-quy-tac-chuyen). |
| Email | String(100) | Không | Trống (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Input text.<br>- Placeholder: "Nhập email".<br>- Nếu có nhập: phải đúng định dạng email. |
| Số điện thoại | String(10) | Không | Trống (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Input text.<br>- Placeholder: "Nhập số điện thoại".<br>- Nếu có nhập: phải gồm đúng 10 chữ số. |
| Tỉnh/Thành phố | Enum(String(100)) | Có | `-- Chọn Tỉnh/Thành phố --` (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Combobox.<br>- Danh sách lấy theo Danh mục địa bàn (cấp Tỉnh/Thành phố), chỉ gồm giá trị đang hoạt động.<br>- Khi thay đổi: tải lại danh sách `Phường/Xã` và đưa `Phường/Xã` về `-- Chọn Phường/Xã --`. |
| Phường/Xã | Enum(String(100)) | Không | `-- Chọn Phường/Xã --` (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Combobox.<br>- Danh sách lấy theo Danh mục địa bàn (cấp Phường/Xã), chỉ gồm Phường/Xã thuộc `Tỉnh/Thành phố` đã chọn.<br>- Chưa chọn `Tỉnh/Thành phố`: trường bị khóa. |
| Địa chỉ chi tiết | String(500) | Không | Trống (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Input text.<br>- Placeholder: "Nhập số nhà, tên đường". |
| Trạng thái | Enum(String(50)) | Có | Đang hoạt động (Thêm mới) / Theo bản ghi (Sửa) | - Control UI: Combobox.<br>- Gồm:<br>+ Đang hoạt động<br>+ Ngừng hoạt động |
| Lưu | String(50) | - | - | - Control UI: Button.<br>- Luôn hiển thị tại footer popup. |
| Hủy | String(50) | - | - | - Control UI: Button.<br>- Luôn hiển thị tại footer popup. |

###### 4.3.1.7.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Kiểm tra dữ liệu trên form:<br>- **TH1 (Bỏ trống trường bắt buộc)**: Bỏ trống `Mã cơ quan, đơn vị`, `Tên cơ quan, đơn vị`, `Loại cơ quan, đơn vị`, `Chức vụ người đứng đầu` (khi danh sách có giá trị), `Tỉnh/Thành phố` hoặc `Cấp đơn vị` $\rightarrow$ Đánh dấu ô lỗi, hiển thị dưới ô lỗi [MSG-ERR-VAL-001] "Đây là trường bắt buộc", focus con trỏ vào ô lỗi đầu tiên và không lưu.<br>- **TH2 (Sai định dạng)**: `Email` có nhập nhưng sai định dạng $\rightarrow$ hiển thị "Địa chỉ email không đúng định dạng (ví dụ: abc@domain.com)"; `Số điện thoại` có nhập nhưng không đủ 10 chữ số $\rightarrow$ hiển thị "Số điện thoại không hợp lệ (yêu cầu 10 chữ số)"; không lưu.<br>- **TH3 (Trùng lặp dữ liệu)**: Thêm mới có `Mã cơ quan, đơn vị` đã tồn tại trên hệ thống, hoặc `Tên cơ quan, đơn vị` trùng với cơ quan, đơn vị khác trong cùng cơ quan, đơn vị cha (khi Sửa thì loại trừ chính bản ghi đang xử lý) $\rightarrow$ Hiển thị [MSG-ERR-VAL-009] "Dữ liệu [Tên trường] '[Giá trị]' đã tồn tại trên hệ thống. Vui lòng kiểm tra lại." và không lưu.<br>- **TH Hợp lệ**: Lưu thông tin vào CSDL, ghi Audit Log, hiển thị thông báo "Thêm cơ quan, đơn vị thành công" (Thêm mới) hoặc "Sửa cơ quan, đơn vị thành công" (Sửa), đóng popup, làm mới cây cơ cấu tổ chức và chọn cơ quan, đơn vị vừa lưu tại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-mh01). |
| 2 | Hủy | Button | Đóng popup, hủy bỏ các thay đổi và quay lại màn hình chính. |

---

<a id="cctc-mh03"></a>
##### 4.3.1.7.4. MH03 - Popup Nhận file cơ quan, đơn vị

###### 4.3.1.7.4.1. Màn hình

![Popup Nhận file cơ quan, đơn vị](images/MH_CoCauToChuc_03_Nhan_file.png)

###### 4.3.1.7.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup Nhận file** | - | - | - | - Control UI: Popup Modal.<br>- Tiêu đề: "Nhận file cơ quan, đơn vị". |
| Tệp dữ liệu | File (.xls, .xlsx) | Có | Trống | - Control UI: Nút chọn tệp.<br>- Chỉ chọn 01 tệp.<br>- Định dạng `.xls`, `.xlsx`; dung lượng tối đa 20MB.<br>- Dòng hướng dẫn: "Tải lên tệp Excel (.xls, .xlsx) theo biểu mẫu hệ thống, dung lượng tối đa 20MB.".<br>- Chọn tệp xong: hệ thống tự động kiểm tra tệp theo [Quy tắc kiểm tra tệp và dữ liệu nhận file - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-quy-tac-nhan-file). |
| Tải file mẫu | Link | - | - | - Control UI: Link.<br>- Luôn hiển thị cạnh dòng hướng dẫn của `Tệp dữ liệu`.<br>- Tải về tệp biểu mẫu tại [Biểu mẫu nhận file cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-bieu-mau). |
| Chế độ nhận dữ liệu | Enum(String(100)) | Có | Thêm mới và cập nhật | - Control UI: Combobox.<br>- Gồm:<br>+ Kiểm tra dữ liệu<br>+ Thêm mới<br>+ Cập nhật bản ghi hiện có<br>+ Thêm mới và cập nhật<br>- Quy tắc từng chế độ tại [Quy tắc kiểm tra tệp và dữ liệu nhận file - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-quy-tac-nhan-file).<br>- Khi thay đổi: hệ thống kiểm tra lại dữ liệu của tệp đã chọn theo chế độ mới. |
| Thông báo lỗi tệp | String(255) | - | - | - Control UI: Text hiển thị (Read-only), dưới `Tệp dữ liệu`.<br>- Chỉ hiển thị khi tệp vi phạm quy tắc kiểm tra tệp. |
| Thống kê kiểm tra | String(255) | - | - | - Control UI: Text hiển thị (Read-only).<br>- Chỉ hiển thị khi tệp hợp lệ và đã kiểm tra xong dữ liệu.<br>- Định dạng: "Tổng số: [N] dòng \| Hợp lệ: [X] dòng \| Lỗi: [Y] dòng". |
| Bảng xem trước kết quả kiểm tra | Table | - | - | - Control UI: Bảng/Lưới dữ liệu (Read-only).<br>- Chỉ hiển thị khi tệp hợp lệ và đã kiểm tra xong dữ liệu.<br>- Gồm các cột: Dòng Excel, Mã cơ quan, đơn vị, Tên cơ quan, đơn vị, Loại cơ quan, đơn vị, Kết quả kiểm tra, Chi tiết lỗi.<br>- `Kết quả kiểm tra`: nhãn `Hợp lệ` hoặc `Lỗi`.<br>- `Chi tiết lỗi`: toàn bộ lỗi của dòng, mỗi lỗi cách nhau bằng dấu `;`; dòng hợp lệ để trống. |
| Tải file chi tiết lỗi | Link | - | - | - Control UI: Link.<br>- Chỉ hiển thị khi có ít nhất 01 dòng lỗi.<br>- Tải về file chi tiết lỗi theo [File chi tiết lỗi - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-file-loi). |
| Nhận dữ liệu | String(50) | - | - | - Control UI: Button.<br>- Luôn hiển thị tại footer popup.<br>- Chỉ cho phép thao tác khi tệp hợp lệ, có ít nhất 01 dòng hợp lệ và `Chế độ nhận dữ liệu` khác `Kiểm tra dữ liệu`; còn lại khóa mờ. |
| Hủy | String(50) | - | - | - Control UI: Button.<br>- Luôn hiển thị tại footer popup. |

###### 4.3.1.7.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn tệp | Button | Người dùng chọn tệp từ máy tính:<br>- **TH1 (Tệp vi phạm quy tắc kiểm tra tệp)**: Hiển thị `Thông báo lỗi tệp` tương ứng; không hiển thị `Thống kê kiểm tra`, `Bảng xem trước kết quả kiểm tra`; khóa `Nhận dữ liệu`.<br>- **TH2 (Tệp hợp lệ)**: Hệ thống kiểm tra từng dòng dữ liệu theo `Chế độ nhận dữ liệu`, hiển thị `Thống kê kiểm tra`, `Bảng xem trước kết quả kiểm tra` và `Tải file chi tiết lỗi` (nếu có dòng lỗi). |
| 2 | Tải file mẫu | Link | Tải về máy người dùng tệp biểu mẫu, tên tệp: `yyyyMMdd_Bieu_mau_nhan_file_co_quan_don_vi.xlsx` (`yyyyMMdd` là ngày tải). |
| 3 | Tải file chi tiết lỗi | Link | Tải về máy người dùng file chi tiết lỗi theo [File chi tiết lỗi - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-file-loi). |
| 4 | Nhận dữ liệu | Button | Xử lý theo cơ chế thành công một phần:<br>1. Ghi các dòng hợp lệ vào CSDL theo `Chế độ nhận dữ liệu` (thêm mới hoặc cập nhật cơ quan, đơn vị).<br>2. Không ghi các dòng lỗi.<br>3. Ghi Audit Log.<br>4. Đóng popup Nhận file, mở [MH04 - Popup Kết quả nhận file - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-mh04) và làm mới cây cơ cấu tổ chức tại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-mh01). |
| 5 | Hủy | Button | Đóng popup, không nhận dữ liệu. |

---

<a id="cctc-mh04"></a>
##### 4.3.1.7.5. MH04 - Popup Kết quả nhận file

###### 4.3.1.7.5.1. Màn hình

![Popup Kết quả nhận file](images/MH_CoCauToChuc_04_Ket_qua_nhan_file.png)

###### 4.3.1.7.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup Kết quả nhận file** | - | - | - | - Control UI: Popup Modal.<br>- Tiêu đề: "Kết quả nhận file cơ quan, đơn vị". |
| Số bản ghi thành công | String(100) | - | - | - Control UI: Text hiển thị (Read-only).<br>- Định dạng: "Tải lên thành công: [X] bản ghi.".<br>- `X` là số dòng hợp lệ đã ghi vào hệ thống. |
| Số bản ghi thất bại | String(100) | - | - | - Control UI: Text hiển thị (Read-only).<br>- Định dạng: "Tải lên thất bại: [Y] bản ghi.".<br>- `Y` là số dòng lỗi. |
| Bảng chi tiết lỗi | Table | - | - | - Control UI: Bảng/Lưới dữ liệu (Read-only).<br>- Chỉ hiển thị khi `Y` > 0.<br>- Gồm các cột: Vị trí lỗi, Chi tiết lỗi.<br>- `Vị trí lỗi`: "Dòng [Số thứ tự dòng trong file Excel]".<br>- `Chi tiết lỗi`: toàn bộ lỗi của dòng, mỗi lỗi cách nhau bằng dấu `;`. |
| Tải file chi tiết lỗi | String(50) | - | - | - Control UI: Button.<br>- Chỉ hiển thị khi `Y` > 0. |
| Đóng | String(50) | - | - | - Control UI: Button.<br>- Luôn hiển thị tại footer popup. |

###### 4.3.1.7.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tải file chi tiết lỗi | Button | Tải về máy người dùng file chi tiết lỗi theo [File chi tiết lỗi - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-file-loi). |
| 2 | Đóng | Button | Đóng popup và quay lại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-mh01). |

---

<a id="cctc-bieu-mau"></a>
##### 4.3.1.7.6. Biểu mẫu nhận file cơ quan, đơn vị

- Tệp biểu mẫu: [Bieu_mau_nhan_file_co_quan_don_vi.xlsx](../../../Bieu_mau/Quan_tri_he_thong/Bieu_mau_nhan_file_co_quan_don_vi.xlsx).
- Phông chữ toàn bộ tệp: Times New Roman, cỡ chữ 13.
- Tệp gồm các sheet:

| STT | Sheet | Nội dung |
| :-- | :--- | :--- |
| 1 | `Huong_dan` | Hướng dẫn nhập liệu, mô tả từng cột, quy tắc từng chế độ nhận dữ liệu, danh sách lỗi và cấu trúc file chi tiết lỗi. |
| 2 | `Du_lieu` | Sheet nhập dữ liệu. Hệ thống chỉ đọc sheet này. |
| 3 | `Vi_du` | Dữ liệu ví dụ đúng định dạng; hệ thống không đọc sheet này. |
| 4 | `Danh_muc` | Danh sách giá trị hợp lệ của `Loại cơ quan, đơn vị`, `Trạng thái` và `Cấp đơn vị` (`Trung ương`, `Tỉnh`, `Khu vực`, `Xã`); dùng cho danh sách chọn tại sheet `Du_lieu`. |

- Cấu trúc sheet `Du_lieu`:
  + Dòng 1: tiêu đề cột, gồm đúng 13 cột theo thứ tự tại bảng dưới; cột bắt buộc có ký hiệu `(*)`.
  + Dòng 2: dòng hướng dẫn nhập liệu cho từng cột; hệ thống bỏ qua dòng này.
  + Từ dòng 3: dữ liệu cơ quan, đơn vị, mỗi dòng là 01 cơ quan, đơn vị.

| STT | Cột | Tên cột (dòng 1) | Kiểu dữ liệu | Bắt buộc | Quy tắc nhập và kiểm tra |
| :-- | :-- | :--- | :--- | :--- | :--- |
| 1 | A | STT | Số | Không | - Số thứ tự dòng, chỉ để tham khảo.<br>- Hệ thống không kiểm tra cột này. |
| 2 | B | Mã cơ quan, đơn vị cha | Text(50) | Không | - Bỏ trống: cơ quan, đơn vị không có cơ quan, đơn vị cha.<br>- Nếu có nhập: phải là Mã cơ quan, đơn vị đã có trên hệ thống, hoặc là `Mã cơ quan, đơn vị` của 01 dòng hợp lệ nằm phía trên trong cùng tệp.<br>- Không được trùng với `Mã cơ quan, đơn vị` của chính dòng đó.<br>- Cập nhật bản ghi đã có: phải trùng với Mã cơ quan, đơn vị cha hiện tại của bản ghi. |
| 3 | C | Mã cơ quan, đơn vị (*) | Text(50) | Có | - Không chứa khoảng trắng ở đầu, cuối (hệ thống tự cắt).<br>- Không trùng với `Mã cơ quan, đơn vị` của dòng khác trong cùng tệp.<br>- Kiểm tra tồn tại trên hệ thống theo `Chế độ nhận dữ liệu`. |
| 4 | D | Tên cơ quan, đơn vị (*) | Text(255) | Có | - Không trùng với Tên cơ quan, đơn vị khác có cùng cơ quan, đơn vị cha (trên hệ thống và trong cùng tệp). |
| 5 | E | Tên cơ quan, đơn vị viết tắt | Text(100) | Không | - Tối đa 100 ký tự. |
| 6 | F | Loại cơ quan, đơn vị (*) | Text(255) | Có | - Nhập đúng Tên loại cơ quan trong Danh mục Loại cơ quan [DM_57], đang hoạt động; không phân biệt hoa thường.<br>- Chọn từ danh sách thả xuống tại sheet `Du_lieu`. |
| 7 | G | Email | Text(100) | Không | - Nếu có nhập: phải đúng định dạng email. |
| 8 | H | Số điện thoại | Text(10) | Không | - Định dạng ô: Text, để giữ số 0 ở đầu.<br>- Nếu có nhập: phải gồm đúng 10 chữ số. |
| 9 | I | Tỉnh/Thành phố (*) | Text(100) | Có | - Nhập đúng tên Tỉnh/Thành phố trong Danh mục địa bàn (cấp Tỉnh/Thành phố), đang hoạt động; không phân biệt hoa thường. |
| 10 | J | Phường/Xã | Text(100) | Không | - Nếu có nhập: phải là tên Phường/Xã trong Danh mục địa bàn (cấp Phường/Xã), đang hoạt động và thuộc `Tỉnh/Thành phố` tại cột I. |
| 11 | K | Địa chỉ chi tiết | Text(500) | Không | - Tối đa 500 ký tự. |
| 12 | L | Trạng thái | Text(50) | Không | - Chỉ nhận `Đang hoạt động` hoặc `Ngừng hoạt động`; chọn từ danh sách thả xuống.<br>- Bỏ trống: Thêm mới thì ghi nhận `Đang hoạt động`; cập nhật thì giữ nguyên trạng thái hiện tại. |
| 13 | M | Cấp đơn vị | Text(50) | Có (thêm mới) | - Chỉ nhận `Trung ương`, `Tỉnh`, `Khu vực` hoặc `Xã`; chọn từ danh sách thả xuống.<br>- Thêm mới: bắt buộc nhập.<br>- Cập nhật bản ghi đã có mà bỏ trống: giữ nguyên giá trị hiện tại.<br>- Ý nghĩa giá trị theo [Cấp đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-cap-don-vi). |

- Tệp không có cột `Chức vụ người đứng đầu`. Dòng thêm mới, hoặc dòng cập nhật làm đổi `Loại cơ quan, đơn vị`, nhận Chức vụ người đứng đầu mặc định của Loại cơ quan theo [Chức vụ người đứng đầu - MH02 - Popup Thêm mới / Sửa cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](#cctc-chuc-vu-nguoi-dung-dau). Dòng cập nhật không đổi `Loại cơ quan, đơn vị` thì giữ nguyên `Chức vụ người đứng đầu` đang có.

<a id="cctc-quy-tac-nhan-file"></a>
##### 4.3.1.7.7. Quy tắc kiểm tra tệp và dữ liệu nhận file

Áp dụng theo [Quy chuẩn xử lý nhận file - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-nhan-file), chi tiết như sau.

**1. Kiểm tra tệp** (khi chọn tệp; vi phạm thì dừng, không đọc dữ liệu):

| STT | Quy tắc | Thông báo lỗi tệp |
| :-- | :--- | :--- |
| 1 | Tệp phải có định dạng `.xls` hoặc `.xlsx`. | "Định dạng tệp tin không hợp lệ. Chỉ chấp nhận tệp tin định dạng .xls, .xlsx." |
| 2 | Dung lượng tệp tối đa 20MB. | [MSG-ERR-FILE-002] "Dung lượng tệp tin vượt quá 20MB. Vui lòng kiểm tra lại." |
| 3 | Tệp phải có sheet `Du_lieu`; dòng 1 của sheet `Du_lieu` phải có đúng 13 cột, đúng tên và thứ tự cột theo biểu mẫu. | "Tệp không đúng cấu trúc biểu mẫu. Vui lòng tải file mẫu và nhập lại." |
| 4 | Sheet `Du_lieu` phải có ít nhất 01 dòng dữ liệu từ dòng 3. | "Tệp không có dữ liệu. Vui lòng nhập dữ liệu từ dòng 3 của sheet Du_lieu." |

**2. Kiểm tra từng dòng dữ liệu** (từ dòng 3, theo thứ tự từ trên xuống):
- Dòng không có dữ liệu ở tất cả các cột: hệ thống bỏ qua, không tính vào tổng số dòng.
- Hệ thống tự cắt khoảng trắng ở đầu, cuối giá trị của từng ô trước khi kiểm tra.
- Dòng hợp lệ: không vi phạm quy tắc nào.
- Dòng lỗi: vi phạm ít nhất 01 quy tắc; hệ thống ghi nhận toàn bộ lỗi của dòng.

**3. Quy tắc theo Chế độ nhận dữ liệu:**

| STT | Chế độ nhận dữ liệu | Quy tắc |
| :-- | :--- | :--- |
| 1 | Kiểm tra dữ liệu | - Chỉ kiểm tra dữ liệu, không ghi vào CSDL.<br>- Kiểm tra như chế độ `Thêm mới và cập nhật`.<br>- Cho phép tải file chi tiết lỗi; khóa `Nhận dữ liệu`. |
| 2 | Thêm mới | - `Mã cơ quan, đơn vị` đã tồn tại trên hệ thống: dòng lỗi.<br>- Dòng hợp lệ được thêm mới cơ quan, đơn vị. |
| 3 | Cập nhật bản ghi hiện có | - `Mã cơ quan, đơn vị` chưa tồn tại trên hệ thống: dòng lỗi.<br>- Dòng hợp lệ được cập nhật vào cơ quan, đơn vị có cùng mã.<br>- Cột không bắt buộc để trống: giữ nguyên giá trị hiện tại.<br>- Không thay đổi Mã cơ quan, đơn vị cha. |
| 4 | Thêm mới và cập nhật | - `Mã cơ quan, đơn vị` chưa tồn tại: thêm mới.<br>- `Mã cơ quan, đơn vị` đã tồn tại: cập nhật như chế độ `Cập nhật bản ghi hiện có`. |

**4. Danh sách lỗi dòng dữ liệu** (nội dung ghi tại `Chi tiết lỗi`):

| STT | Cột | Điều kiện lỗi | Nội dung lỗi |
| :-- | :--- | :--- | :--- |
| 1 | Mã cơ quan, đơn vị cha | Có nhập nhưng không tồn tại trên hệ thống và không có ở dòng hợp lệ phía trên | Mã cơ quan, đơn vị cha không tồn tại |
| 2 | Mã cơ quan, đơn vị cha | Trùng `Mã cơ quan, đơn vị` của chính dòng đó | Mã cơ quan, đơn vị cha không được trùng Mã cơ quan, đơn vị |
| 3 | Mã cơ quan, đơn vị cha | Cập nhật bản ghi đã có nhưng khác Mã cơ quan, đơn vị cha hiện tại | Không được thay đổi Mã cơ quan, đơn vị cha khi cập nhật |
| 4 | Mã cơ quan, đơn vị cha | Vượt quá 50 ký tự | Mã cơ quan, đơn vị cha vượt quá 50 ký tự |
| 5 | Mã cơ quan, đơn vị | Bỏ trống | Mã cơ quan, đơn vị không được để trống |
| 6 | Mã cơ quan, đơn vị | Vượt quá 50 ký tự | Mã cơ quan, đơn vị vượt quá 50 ký tự |
| 7 | Mã cơ quan, đơn vị | Trùng với dòng khác trong tệp | Mã cơ quan, đơn vị bị trùng với dòng [Số dòng] |
| 8 | Mã cơ quan, đơn vị | Chế độ `Thêm mới`, mã đã tồn tại trên hệ thống | Mã cơ quan, đơn vị đã tồn tại trên hệ thống |
| 9 | Mã cơ quan, đơn vị | Chế độ `Cập nhật bản ghi hiện có`, mã chưa tồn tại trên hệ thống | Mã cơ quan, đơn vị chưa tồn tại trên hệ thống |
| 10 | Tên cơ quan, đơn vị | Bỏ trống | Tên cơ quan, đơn vị không được để trống |
| 11 | Tên cơ quan, đơn vị | Vượt quá 255 ký tự | Tên cơ quan, đơn vị vượt quá 255 ký tự |
| 12 | Tên cơ quan, đơn vị | Trùng tên cơ quan, đơn vị khác có cùng cơ quan, đơn vị cha | Tên cơ quan, đơn vị đã tồn tại trong cùng cơ quan, đơn vị cha |
| 13 | Tên cơ quan, đơn vị viết tắt | Vượt quá 100 ký tự | Tên cơ quan, đơn vị viết tắt vượt quá 100 ký tự |
| 14 | Loại cơ quan, đơn vị | Bỏ trống | Loại cơ quan, đơn vị không được để trống |
| 15 | Loại cơ quan, đơn vị | Không có trong Danh mục Loại cơ quan hoặc đã ngừng hoạt động | Loại cơ quan, đơn vị không tồn tại hoặc đã ngừng hoạt động |
| 16 | Email | Có nhập nhưng sai định dạng | Email không đúng định dạng |
| 17 | Email | Vượt quá 100 ký tự | Email vượt quá 100 ký tự |
| 18 | Số điện thoại | Có nhập nhưng không gồm đúng 10 chữ số | Số điện thoại không hợp lệ (yêu cầu 10 chữ số) |
| 19 | Tỉnh/Thành phố | Bỏ trống | Tỉnh/Thành phố không được để trống |
| 20 | Tỉnh/Thành phố | Không có trong Danh mục địa bàn (cấp Tỉnh/Thành phố) hoặc đã ngừng hoạt động | Tỉnh/Thành phố không tồn tại hoặc đã ngừng hoạt động |
| 21 | Phường/Xã | Có nhập nhưng không có trong Danh mục địa bàn (cấp Phường/Xã), đã ngừng hoạt động hoặc không thuộc Tỉnh/Thành phố đã nhập | Phường/Xã không tồn tại hoặc không thuộc Tỉnh/Thành phố đã nhập |
| 22 | Địa chỉ chi tiết | Vượt quá 500 ký tự | Địa chỉ chi tiết vượt quá 500 ký tự |
| 23 | Trạng thái | Có nhập nhưng khác `Đang hoạt động`, `Ngừng hoạt động` | Trạng thái không hợp lệ (chỉ nhận Đang hoạt động hoặc Ngừng hoạt động) |
| 24 | Cấp đơn vị | Thêm mới, bỏ trống | Cấp đơn vị không được để trống |
| 25 | Cấp đơn vị | Có nhập nhưng khác `Trung ương`, `Tỉnh`, `Khu vực`, `Xã` | Cấp đơn vị không hợp lệ (chỉ nhận Trung ương, Tỉnh, Khu vực hoặc Xã) |

<a id="cctc-file-loi"></a>
**5. File chi tiết lỗi:**
- Chỉ tạo khi có ít nhất 01 dòng lỗi.
- Tên tệp: `yyyyMMdd_HHmmss_Loi_nhan_file_co_quan_don_vi.xlsx` (thời điểm tải).
- Gồm 01 sheet `Chi_tiet_loi`, chỉ chứa các dòng lỗi, giữ nguyên giá trị người dùng đã nhập.
- Cấu trúc cột:
  + Cột A `Dòng Excel`: số thứ tự dòng của dòng lỗi trong sheet `Du_lieu`.
  + Cột B đến cột N: 13 cột của sheet `Du_lieu`, đúng tên và thứ tự.
  + Cột O `Chi tiết lỗi`: toàn bộ lỗi của dòng, mỗi lỗi cách nhau bằng dấu `;`.
- Ô của cột có lỗi được tô nền để đánh dấu.
- Người dùng sửa dữ liệu theo `Chi tiết lỗi`, chép lại vào sheet `Du_lieu` của biểu mẫu (bỏ cột A và cột O) và nhận file lại.
