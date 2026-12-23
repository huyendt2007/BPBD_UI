### 4.3.3. Tra cứu Vụ việc Bồi thường nhà nước

#### 4.3.3.4. Tra cứu vụ việc

##### 4.3.3.4.1. Mục đích

\- Cho phép tra cứu vụ việc bồi thường nhà nước trên toàn hệ thống, trên 01 danh sách chung, không tách riêng vụ việc yêu cầu bồi thường thiệt hại và vụ việc yêu cầu phục hồi danh dự.

\- Danh sách gồm hồ sơ thụ lý tại cơ quan giải quyết bồi thường và vụ việc thụ lý tại Tòa án, phân biệt bằng `Nơi thụ lý`.

\- Màn hình chỉ phục vụ:
  + Tra cứu vụ việc
  + Xem chi tiết toàn trình vụ việc ở chế độ chỉ xem (chỉ vụ việc người dùng được xem chi tiết)
  + Xem chi tiết bản ghi tạm ứng kinh phí, chi trả tiền bồi thường của vụ việc ở chế độ chỉ xem (chỉ vụ việc người dùng được xem chi tiết)
  + Kết xuất danh sách ra Excel

\- Màn hình không có thao tác thêm mới, cập nhật, trình duyệt, ký duyệt hoặc xử lý nghiệp vụ.

<a id="tcvv-pham-vi-du-lieu"></a>
*a. Phân quyền và phạm vi dữ liệu*

\- **Xem danh sách**: mọi người dùng được phân quyền chức năng `Tra cứu vụ việc` tìm kiếm được vụ việc của mọi cơ quan giải quyết bồi thường trên toàn hệ thống, trong phạm vi tại [Phạm vi danh sách - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-pham-vi-trang-thai).
  + Gồm cả vụ việc tại Tòa án của mọi cơ quan giải quyết bồi thường.
  + Phạm vi danh sách này chỉ áp dụng tại màn hình Tra cứu vụ việc; danh sách của [Theo dõi vụ việc tại Tòa án - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-theo-doi-toa-an) giữ phạm vi riêng.

<a id="tcvv-quyen-xem-chi-tiet"></a>
\- **Xem chi tiết**: mở chi tiết hồ sơ theo `Mã hồ sơ GQBT` của dòng khi người dùng đang đăng nhập được xem chi tiết hồ sơ theo [Tra cứu vụ việc - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-tra-cuu-vu-viec).

\- Hồ sơ người dùng không được xem chi tiết:
  + Chỉ xem thông tin trên danh sách.
  + `Mã hồ sơ GQBT` hiển thị dạng Text, không có link, có tooltip `Chỉ Cơ quan giải quyết, đơn vị tạo vụ việc, Sở Tư pháp cùng Tỉnh/Thành phố với Cơ quan giải quyết, Bộ Tư pháp và Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước được xem chi tiết`.
  + Mở bằng đường dẫn chứa `Mã hồ sơ GQBT`: không mở chi tiết, hiển thị nội dung tooltip trên; màn hình chỉ hiển thị thông báo, không có nút.

\- Vụ việc chưa có `Mã hồ sơ GQBT`: không mở chi tiết.

\- **Xem chi tiết kinh phí**: người dùng được xem chi tiết hồ sơ thì được xem chi tiết các bản ghi tạm ứng kinh phí, chi trả tiền bồi thường của hồ sơ, ở chế độ chỉ xem, không yêu cầu quyền chức năng `Quản lý kinh phí bồi thường`; thao tác theo [Xem chi tiết kinh phí - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-xem-kinh-phi).

\- Vụ việc tại Tòa án: người dùng được xem chi tiết theo phạm vi xem vụ việc tại Tòa án tại [Tra cứu vụ việc - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-tra-cuu-vu-viec), gồm xem chi tiết bản ghi chi trả tiền bồi thường của vụ việc ở chế độ chỉ xem theo [Xem chi tiết kinh phí - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-xem-kinh-phi).

\- **Kết xuất Excel**: tải danh sách kết quả tra cứu theo bộ lọc hiện tại.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập Website quản trị và được phân quyền chức năng `Tra cứu vụ việc`.

\- Dữ liệu vụ việc lấy từ hồ sơ [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) và các phân hệ liên quan: [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md), [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md), [Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md).

*c. Quy tắc chung*

\- Xem chi tiết vụ việc của cơ quan khác: chỉ hiển thị văn bản đã ký và `Tài liệu ban hành kèm theo`; không hiển thị `Tài liệu không ban hành kèm theo` theo [Quy tắc Tài liệu ban hành kèm theo / Tài liệu không ban hành kèm theo - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-tai-lieu-ban-hanh-kem-theo).

<a id="tcvv-pham-vi-trang-thai"></a>
\- **Phạm vi danh sách**: toàn bộ vụ việc của mọi cơ quan giải quyết bồi thường trên toàn hệ thống, từ trạng thái `Chờ phân công` trở đi, gồm các Trạng thái vụ việc:
  + Chờ phân công (`Loại hồ sơ` = `Giải quyết yêu cầu bồi thường`)
  + Đang phân công (`Loại hồ sơ` = `Giải quyết yêu cầu bồi thường`)
  + Chờ thụ lý
  + Yêu cầu bổ sung
  + Không thụ lý
  + Cử người giải quyết bồi thường
  + Cử người phục hồi danh dự
  + Cử lại người giải quyết bồi thường
  + Chờ duyệt (mọi Loại trình, gồm `Thông báo thụ lý hồ sơ`, `Thông báo Không thụ lý`)
  + Bị trả lại (mọi Loại trình)
  + Xác minh thiệt hại
  + Thương lượng
  + Chờ ban hành QĐ
  + Chờ chi trả
  + Hoãn giải quyết
  + Tạm đình chỉ
  + Đình chỉ giải quyết
  + Dừng giải quyết
  + Đã chuyển CQGQBT (gồm hồ sơ chuyển do `Không thụ lý` lý do `Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình` và hồ sơ chuyển bằng thao tác `Chuyển CQGQBT`)
  + Đang phục hồi danh dự
  + Hoãn phục hồi danh dự
  + Từ chối phục hồi danh dự
  + Hoàn thành

\- Gồm vụ việc tại [Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md), mọi trạng thái:
  + Đã thụ lý
  + Đang giải quyết
  + Đã có bản án/QĐ
  + Trả lại đơn khởi kiện

\- Mỗi dòng là 01 hồ sơ [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) (`Mã hồ sơ GQBT` `BT-yyyy-xxx`; chưa có mã thì hiển thị `-`) hoặc 01 vụ việc tại Tòa án, kèm `Mã vụ việc` `VVBT-yyyy-xxx` theo [Mã vụ việc và mã hồ sơ - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-ma-vu-viec).

\- Cùng 01 `Mã vụ việc` có hồ sơ [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) và vụ việc tại Tòa án liên kết: hiển thị đủ các dòng, phân biệt bằng `Nơi thụ lý`.

\- Trạng thái:
  + Hồ sơ Giải quyết yêu cầu bồi thường: theo [Bộ lọc Trạng thái - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-trang-thai-vu-viec); `Chờ phân công`, `Đang phân công` theo [Bảng trạng thái hồ sơ - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-trang-thai).
  + Vụ việc tại Tòa án: theo [Trạng thái - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-trang-thai).

<a id="tcvv-noi-thu-ly"></a>
\- **Nơi thụ lý**: thuộc tính của vụ việc, hệ thống tự gán khi tạo, người dùng không nhập, không sửa:
  + `Thụ lý tại Tòa án`: vụ việc thêm mới tại [Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md).
  + `Thụ lý tại CQGQBT`: hồ sơ [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) mọi `Nguồn hồ sơ` (`Tiếp nhận mới`, `Dịch vụ công`, `Chuyển CQGQBT`, `Xác định CQGQBT`), kể cả hồ sơ cán bộ chủ động phục hồi danh dự.
  + Dữ liệu đã có trước khi bổ sung thuộc tính: gán theo phân hệ lưu dữ liệu ([Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md): `Thụ lý tại Tòa án`; còn lại: `Thụ lý tại CQGQBT`).

---

<a id="tcvv-mh01"></a>
##### 4.3.3.4.2. MH01 - Màn hình Tra cứu vụ việc

###### 4.3.3.4.2.1. Màn hình

![Màn hình Tra cứu vụ việc bồi thường nhà nước](images/UC_Tra_Cuu_Vu_Viec_BTNN_MH01.png)

###### 4.3.3.4.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Tra cứu vụ việc` | Control UI: Text heading (Read-only).<br>- Hiển thị đúng tên mục Menu `Tra cứu vụ việc`.<br>- Không hiển thị dòng mô tả dưới tiêu đề. |
| **I. Khối Lọc, tìm kiếm thông tin** | Section | - | - | Control UI: Filter panel.<br>- Các tiêu chí có dữ liệu kết hợp theo điều kiện AND.<br>- Tìm trên toàn hệ thống, trong phạm vi tại [Phạm vi danh sách - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-pham-vi-trang-thai).<br>- Ô nhập: tìm gần đúng, không phân biệt hoa thường, không phân biệt dấu; tự động cắt khoảng trắng đầu cuối. |
| Mã vụ việc | String(50) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập mã vụ việc`.<br>- Tìm theo cột `Mã vụ việc`. |
| Mã hồ sơ GQBT | String(50) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập mã hồ sơ GQBT`.<br>- Tìm theo cột `Mã hồ sơ GQBT`. |
| Tên cá nhân/Tổ chức yêu cầu | String(255) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập tên cá nhân/tổ chức yêu cầu`.<br>- Tìm theo cột `Tên cá nhân/Tổ chức yêu cầu`. |
| Số giấy tờ người yêu cầu | String(50) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập số giấy tờ người yêu cầu`.<br>- Tìm theo cột `Số giấy tờ người yêu cầu`. |
| Tên cá nhân/Tổ chức bị thiệt hại | String(255) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập tên cá nhân/tổ chức bị thiệt hại`.<br>- Tìm theo cột `Tên cá nhân/Tổ chức bị thiệt hại`. |
| Số giấy tờ người bị thiệt hại | String(50) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập số giấy tờ người bị thiệt hại`.<br>- Tìm theo cột `Số giấy tờ người bị thiệt hại`. |
| Văn bản làm căn cứ bồi thường | String(255) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập văn bản làm căn cứ bồi thường`.<br>- Tìm theo tên của mọi văn bản làm căn cứ bồi thường của hồ sơ; khớp 01 văn bản là thỏa mãn. |
| Lĩnh vực phát sinh thiệt hại | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>- Tham chiếu [Danh mục Lĩnh vực phát sinh thiệt hại - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-22) [DM_22].<br>- Có thêm giá trị `Tất cả`.<br>- Lọc chính xác theo Lĩnh vực phát sinh thiệt hại. |
| Cơ quan giải quyết | List(Enum(String(255))) | Không | `Tất cả` | Control UI: Combobox chọn nhiều.<br>- Danh sách: hiển thị toàn bộ cơ quan, đơn vị là cơ quan giải quyết bồi thường trên toàn hệ thống, theo [MH02 - Popup Thêm mới / Sửa cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh02), kể cả cơ quan chưa có vụ việc.<br>- Không gồm đơn vị là `Phòng` hoặc `Ban`. Cùng quy tắc với trường [Cơ quan giải quyết bồi thường - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-cqgqbt): đơn vị `Phòng`, `Ban` lấy đơn vị cấp cha gần nhất.<br>- Sắp xếp theo tên A-Z.<br>- Click vào ô: mở danh sách thả xuống ngay dưới ô, gồm:<br>+ Ô tìm nhanh, `Placeholder: Nhập để tìm...`. Lọc các dòng theo tên cơ quan, tìm gần đúng, không phân biệt hoa thường, không phân biệt dấu. Không có cơ quan nào chứa chữ đã nhập: hiển thị `Không tìm thấy cơ quan nào.`.<br>+ Nút `Chọn tất cả`: tích mọi cơ quan đang hiển thị trong danh sách.<br>+ Nút `Bỏ chọn`: bỏ tích mọi cơ quan đang hiển thị trong danh sách.<br>+ Mỗi cơ quan là 01 dòng có Checkbox. Cho phép tích nhiều cơ quan.<br>- Chữ hiển thị trong ô:<br>+ `Tất cả`: chưa tích cơ quan nào.<br>+ Tên cơ quan: tích 01 cơ quan.<br>+ `Đã chọn [n] cơ quan`: tích từ 02 cơ quan trở lên. [n] là số cơ quan đã tích.<br>- Rê chuột vào ô: Tooltip liệt kê tên các cơ quan đã tích.<br>- Danh sách thả xuống đóng khi Click ra ngoài danh sách hoặc dùng phím Esc.<br>- Lọc vụ việc có Cơ quan giải quyết trùng 01 trong các cơ quan đã tích.<br>- Chưa tích cơ quan nào: không lọc theo Cơ quan giải quyết. |
| Tỉnh/Thành phố | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố); có thêm giá trị `Tất cả`.<br>- Gõ tìm theo Mã hoặc Tên, gần đúng, không phân biệt hoa thường, không phân biệt dấu.<br>- Lọc vụ việc có `Tỉnh/Thành phố` của Cơ quan giải quyết bằng giá trị đã chọn. |
| Yêu cầu phục hồi danh dự | Enum(String(10)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ Tất cả<br>+ Có<br>+ Không<br>- `Có`: vụ việc có Loại yêu cầu `Phục hồi danh dự` hoặc `Bồi thường thiệt hại và Phục hồi danh dự`.<br>- `Không`: vụ việc có Loại yêu cầu `Bồi thường thiệt hại`.<br>- Chọn `Có` hoặc `Không`: không gồm vụ việc tại Tòa án. |
| Nơi thụ lý | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ Tất cả<br>+ Thụ lý tại Tòa án<br>+ Thụ lý tại CQGQBT<br>- Lọc chính xác theo `Nơi thụ lý` tại [Nơi thụ lý - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-noi-thu-ly).<br>- Đổi giá trị: nạp lại danh sách `Trạng thái`; trạng thái đang chọn không thuộc danh sách mới thì về `Tất cả`. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các trạng thái thuộc [Phạm vi danh sách - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-pham-vi-trang-thai), theo thứ tự tại đó.<br>- `Nơi thụ lý` = `Thụ lý tại CQGQBT`: chỉ gồm Trạng thái vụ việc Giải quyết YCBT.<br>- `Nơi thụ lý` = `Thụ lý tại Tòa án`: chỉ gồm trạng thái vụ việc tại Tòa án.<br>- `Nơi thụ lý` = `Tất cả`: gồm 02 nhóm, nhóm `Thụ lý tại CQGQBT` trước, nhóm `Thụ lý tại Tòa án` sau; tên nhóm hiển thị, không chọn được.<br>- Lọc chính xác theo Trạng thái vụ việc. |
| Xóa bộ lọc | Button | - | - | Control UI: Button. |
| Tìm kiếm | Button | - | - | Control UI: Button. |
| **II. Bảng kết quả tìm kiếm** | Section | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề và số lượng bản ghi phía trên bảng; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Tải Trang 1 khi mở màn hình.<br>- Sắp xếp mặc định theo Ngày tiếp nhận hồ sơ giảm dần; vụ việc tại Tòa án tính theo `Ngày thụ lý`; vụ việc tại Tòa án ở trạng thái `Trả lại đơn khởi kiện` (không có `Ngày thụ lý`) tính theo `Ngày trả lại đơn`.<br>- Vụ việc tại Tòa án: các cột người yêu cầu, người bị thiệt hại, văn bản làm căn cứ bồi thường, lĩnh vực phát sinh thiệt hại lấy theo dữ liệu vụ việc tại Tòa án, cùng quy tắc hiển thị của từng cột.<br>- Số dòng hiển thị: 10 / 20 / 50, mặc định 20.<br>- Click vào dòng của vụ việc người dùng được xem chi tiết: cùng hành vi click `Mã hồ sơ GQBT` tại [Xem chi tiết - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-xem-chi-tiet).<br>- Click vào dòng vụ việc tại Tòa án người dùng được xem chi tiết: mở xem chi tiết vụ việc tại Tòa án theo [Xem chi tiết - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-xem-chi-tiet).<br>- Không có dữ liệu: 01 dòng căn giữa toàn bộ chiều rộng bảng, nội dung [MSG-INF-SYS-001]. |
| Kết xuất Excel | Button | - | - | Control UI: Button.<br>- Vị trí: thanh công cụ phía trên Bảng kết quả tìm kiếm, căn phải. |
| STT | Integer(10) | - | Tự tăng | Control UI: Text (Read-only). |
| Mã vụ việc | String(50) | - | Theo dữ liệu | Control UI: Text kèm Badge (Read-only).<br>- Dòng 1: `Mã vụ việc` theo dữ liệu bản ghi.<br>- Dòng 2: badge `Nơi thụ lý` của vụ việc theo [Nơi thụ lý - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-noi-thu-ly); `Nơi thụ lý` không là cột riêng.<br>- Kiểu chữ của `Mã vụ việc` và badge `Nơi thụ lý` giống cột `Mã vụ việc` tại [MH01 - Màn hình Danh sách hồ sơ xem xét trách nhiệm hoàn trả - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#mh01-danh-sach-ho-so-hoan-tra); khác: không có tooltip. |
| Mã hồ sơ GQBT | String(50) | - | Theo dữ liệu | Control UI: HyperLink / Text (Read-only).<br>- Theo dữ liệu bản ghi.<br>- Hồ sơ người dùng được xem chi tiết: HyperLink, click mở xem chi tiết toàn trình của hồ sơ theo `Mã hồ sơ GQBT`, ở chế độ chỉ xem.<br>- Hồ sơ còn lại: Text (Read-only), không có link; tooltip `Chỉ Cơ quan giải quyết, đơn vị tạo vụ việc, Sở Tư pháp cùng Tỉnh/Thành phố với Cơ quan giải quyết, Bộ Tư pháp và Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước được xem chi tiết`.<br>- Hồ sơ `Chờ phân công`, `Đang phân công`: Text (Read-only), không có link; tooltip `Hồ sơ đang phân công tại Tiếp nhận hồ sơ, chưa có thông tin giải quyết`.<br>- Chưa có Mã hồ sơ GQBT: hiển thị `-`.<br>- Vụ việc tại Tòa án: hiển thị `-`.<br>- Quy tắc theo [Xem chi tiết - Phân quyền và phạm vi dữ liệu - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-quyen-xem-chi-tiet). |
| Tên cá nhân/Tổ chức yêu cầu | String(255) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Theo dữ liệu bản ghi: `Họ và tên` (cá nhân) hoặc `Tên tổ chức` (tổ chức) của người yêu cầu. |
| Số giấy tờ người yêu cầu | String(50) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Cá nhân: `Số giấy tờ thân nhân` của người yêu cầu.<br>- Tổ chức: `Mã số tổ chức` của người yêu cầu.<br>- Không có dữ liệu: hiển thị `-`. |
| Tên cá nhân/Tổ chức bị thiệt hại | String(255) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Cùng quy tắc cột `Tên cá nhân/Tổ chức bị thiệt hại` tại [MH01 - Màn hình Danh sách vụ việc/hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh01-danh-sach). |
| Số giấy tờ người bị thiệt hại | String(50) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Người yêu cầu là người bị thiệt hại: theo cột `Số giấy tờ người yêu cầu`.<br>- Người bị thiệt hại là cá nhân: `Số giấy tờ thân nhân` của người bị thiệt hại.<br>- Tổ chức bị thiệt hại: `Mã số tổ chức` của tổ chức bị thiệt hại.<br>- Không có dữ liệu: hiển thị `-`. |
| Văn bản làm căn cứ bồi thường | String(500) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Theo dữ liệu bản ghi: tên văn bản làm căn cứ yêu cầu bồi thường của hồ sơ.<br>- 01 văn bản: hiển thị tên văn bản.<br>- Từ 02 văn bản: hiển thị tên văn bản đầu tiên và `+n` (n là số văn bản còn lại).<br>- Tooltip: liệt kê đủ tên các văn bản, mỗi văn bản 01 dòng.<br>- Không có dữ liệu: hiển thị `-`. |
| Lĩnh vực phát sinh thiệt hại | Enum(String(100)) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Theo dữ liệu bản ghi, tham chiếu [Danh mục Lĩnh vực phát sinh thiệt hại - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-22) [DM_22].<br>- Bỏ tiền tố `Trong hoạt động`. |
| Cơ quan giải quyết | String(255) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Theo Cơ quan giải quyết bồi thường gán với hồ sơ.<br>- Vụ việc tại Tòa án: cùng giá trị cột `Cơ quan giải quyết` tại [MH01 - Màn hình Danh sách vụ việc tại Tòa án - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh01), tức là `Cơ quan giải quyết bồi thường` của vụ việc tại Tòa án. |
| Tỉnh/Thành phố | String(100) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Tên Tỉnh/Thành phố của Cơ quan giải quyết bồi thường.<br>- Không có dữ liệu: hiển thị `---`. |
| Yêu cầu phục hồi danh dự | Boolean | - | Theo dữ liệu | Control UI: Checkbox (Read-only).<br>- Tích: Loại yêu cầu `Phục hồi danh dự` hoặc `Bồi thường thiệt hại và Phục hồi danh dự`.<br>- Không tích: Loại yêu cầu `Bồi thường thiệt hại`.<br>- Vụ việc tại Tòa án: hiển thị `-`. |
| Trạng thái | Enum(String(50)) | - | Theo dữ liệu | Control UI: Badge (Read-only).<br>- Theo dữ liệu bản ghi. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Gồm Số dòng hiển thị, thông tin `Hiển thị [từ]-[đến] trong tổng số [n] bản ghi`, nút chuyển trang. |

###### 4.3.3.4.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | - Lọc danh sách theo các tiêu chí (điều kiện AND), trên toàn hệ thống.<br>- `Tỉnh/Thành phố`: lọc theo địa chỉ của Cơ quan giải quyết.<br>- Về Trang 1. |
| 2 | Xóa bộ lọc | Button | - Đưa bộ lọc về giá trị mặc định.<br>- Tải lại danh sách. |
| 3 | Phân trang | Pagination | - Chuyển trang, đổi số dòng hiển thị (về Trang 1).<br>- Giữ tiêu chí lọc. |
| 4 | Xem chi tiết | HyperLink / Dòng dữ liệu | <a id="tcvv-xem-chi-tiet"></a>- Áp dụng: vụ việc người dùng được xem chi tiết theo [Xem chi tiết - Phân quyền và phạm vi dữ liệu - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-quyen-xem-chi-tiet).<br>- Click `Mã hồ sơ GQBT` hoặc click vào dòng: mở trên 01 tab mới của trình duyệt [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) của hồ sơ theo `Mã hồ sơ GQBT` của dòng, gồm 03 tab `Thông tin hồ sơ vụ việc` \| `Chi tiết giải quyết bồi thường` \| `Phục hồi danh dự`.<br>- Hồ sơ `Chờ phân công`, `Đang phân công`: không mở chi tiết.<br>- Hồ sơ còn lại: không mở chi tiết, kể cả mở bằng đường dẫn.<br>Khác biệt ở chế độ chỉ xem:<br>- Ẩn toàn bộ nút thao tác tại thanh thao tác và trong các tab; chỉ giữ chuyển tab, xem/tải tài liệu, xem chi tiết liên kết và nút `Đóng`.<br>- Không áp dụng giới hạn chỉ cán bộ được cử giải quyết được xem hồ sơ.<br>- Tab mở mặc định: `Phục hồi danh dự` khi Trạng thái là `Đang phục hồi danh dự` / `Hoãn phục hồi danh dự`; trường hợp khác: `Thông tin hồ sơ vụ việc`.<br>- Màn hình Tra cứu vụ việc giữ nguyên ở tab cũ, giữ nguyên bộ lọc.<br>- `Đóng`: đóng tab xem chi tiết.<br><a id="tcvv-xem-kinh-phi" name="tcvv-xem-kinh-phi"></a>Xem chi tiết kinh phí (tại tab xem chi tiết hồ sơ đã mở):<br>- Vị trí: cột `Xem chi tiết` của bảng `Danh sách kinh phí` tại `Khối Chi trả tiền bồi thường theo Quyết định giải quyết bồi thường`, tab `Chi tiết giải quyết bồi thường` của [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet).<br>- Vụ việc có từ 01 bản ghi tạm ứng kinh phí hoặc chi trả tiền bồi thường: hiển thị khối kể cả khi Trạng thái chưa tới `Chờ chi trả`; mỗi bản ghi 01 dòng, có HyperLink `Xem chi tiết`.<br>- Vụ việc không có bản ghi: không có thao tác xem chi tiết kinh phí.<br>- Click `Xem chi tiết`: mở trên 01 tab mới của trình duyệt màn hình chi tiết của bản ghi, ở chế độ chỉ xem: Loại kinh phí `Tạm ứng kinh phí` mở [MH23 - Màn hình Chi tiết Tạm ứng kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-mh23); Loại kinh phí `Chi trả tiền bồi thường` mở [MH10 - Màn hình Chi tiết chi trả tiền bồi thường - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-mh10).<br>- Quyền: theo quyền xem chi tiết hồ sơ tại [Xem chi tiết - Phân quyền và phạm vi dữ liệu - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-quyen-xem-chi-tiet); không yêu cầu quyền chức năng `Quản lý kinh phí bồi thường`.<br>- Chế độ chỉ xem: ẩn toàn bộ nút thao tác; chỉ giữ mở rộng/thu gọn khối, xem/tải tài liệu, xem chi tiết liên kết và nút `Đóng`; không hiển thị danh sách bản ghi kinh phí.<br>- `Đóng`: đóng tab xem chi tiết kinh phí.<br>- Mở bằng đường dẫn: yêu cầu đăng nhập, kiểm tra lại quyền xem chi tiết hồ sơ có `Mã hồ sơ GQBT` của bản ghi; không đủ quyền: không mở chi tiết, hiển thị nội dung tooltip tại [Xem chi tiết - Phân quyền và phạm vi dữ liệu - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](#tcvv-quyen-xem-chi-tiet); màn hình chỉ hiển thị thông báo, không có nút.<br>- Bản ghi của vụ việc tại Tòa án: vị trí, quyền và đường dẫn theo khối `Vụ việc tại Tòa án` dưới đây.<br>Vụ việc tại Tòa án (`Nơi thụ lý` = `Thụ lý tại Tòa án`):<br>- Người dùng không được xem chi tiết: vẫn hiển thị dòng, không mở chi tiết khi click; tooltip dòng `Chỉ Cơ quan giải quyết bồi thường của vụ việc tại Tòa án, đơn vị tạo vụ việc, Sở Tư pháp cùng Tỉnh/Thành phố với Cơ quan giải quyết bồi thường, Bộ Tư pháp và Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước được xem chi tiết`.<br>- Người dùng được xem chi tiết, click vào dòng: mở trên 01 tab mới [MH03 - Màn hình Xem chi tiết vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh03) ở chế độ chỉ xem.<br>- Không hiển thị nút `Cập nhật`, `Xóa`.<br>- `Đóng`: đóng tab xem chi tiết.<br>- Xem chi tiết kinh phí: tại dòng `Chi trả tiền bồi thường` của MH03; vụ việc có bản ghi chi trả tiền bồi thường: `Mã đề xuất` là HyperLink, click mở trên 01 tab mới [MH10 - Màn hình Chi tiết chi trả tiền bồi thường - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-mh10) của bản ghi, chế độ chỉ xem như trên.<br>- Vụ việc chưa có bản ghi chi trả tiền bồi thường: không hiển thị dòng `Chi trả tiền bồi thường`, không có thao tác xem chi tiết kinh phí.<br>- Quyền xem chi tiết vụ việc và chi tiết kinh phí: theo phạm vi xem vụ việc tại Tòa án tại [Tra cứu vụ việc - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-tra-cuu-vu-viec); không yêu cầu quyền chức năng `Theo dõi vụ việc tại Tòa án`, `Quản lý kinh phí bồi thường`.<br>- Mở bằng đường dẫn chi tiết vụ việc từ Tra cứu vụ việc hoặc đường dẫn chi tiết bản ghi kinh phí: yêu cầu đăng nhập, kiểm tra lại phạm vi xem vụ việc tại Tòa án; không đủ quyền: không mở chi tiết, hiển thị "Chỉ Cơ quan giải quyết bồi thường của vụ việc tại Tòa án, đơn vị tạo vụ việc, Sở Tư pháp cùng Tỉnh/Thành phố với Cơ quan giải quyết bồi thường, Bộ Tư pháp và Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước được xem chi tiết."; màn hình chỉ hiển thị thông báo, không có nút. |
| 5 | Kết xuất Excel | Button | - Theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel): định dạng tệp, font chữ, căn lề, dòng tiêu đề, dòng thông tin, footer, ghi nhật ký.<br>- Danh sách rỗng: không kết xuất, hiển thị [MSG-WRN-SYS-001].<br>- Có dữ liệu: tải tệp `.xlsx` gồm toàn bộ bản ghi theo bộ lọc và sắp xếp hiện tại (không theo trang).<br>- Tên tệp: `yyyyMMdd_Tra_cuu_vu_viec.xlsx`.<br>- Dòng 1 (tiêu đề): `DANH SÁCH TRA CỨU VỤ VIỆC`.<br>- Dòng 2 (thông tin): `Thời điểm xuất: dd/mm/yyyy HH:mm`.<br>- Cột xuất theo thứ tự lưới; riêng `Nơi thụ lý` (trên lưới hiển thị cùng ô `Mã vụ việc`) xuất thành cột riêng, đặt ngay trước cột `Trạng thái`: STT, Mã vụ việc, Mã hồ sơ GQBT, Tên cá nhân/Tổ chức yêu cầu, Số giấy tờ người yêu cầu, Tên cá nhân/Tổ chức bị thiệt hại, Số giấy tờ người bị thiệt hại, Văn bản làm căn cứ bồi thường, Lĩnh vực phát sinh thiệt hại, Cơ quan giải quyết, Tỉnh/Thành phố, Yêu cầu phục hồi danh dự, Nơi thụ lý, Trạng thái.<br>- Cột `Văn bản làm căn cứ bồi thường`: liệt kê đủ tên các văn bản, phân tách bằng dấu `;`.<br>- Cột `Yêu cầu phục hồi danh dự`: `x` khi có tích, để trống khi không tích; vụ việc tại Tòa án: `-`.<br>- Cột `Nơi thụ lý`: giá trị dạng chữ. |
