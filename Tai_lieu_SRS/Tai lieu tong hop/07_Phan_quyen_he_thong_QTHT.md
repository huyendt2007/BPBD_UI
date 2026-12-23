# Phân quyền hệ thống - Quản trị hệ thống (Website Quản trị)

## 1. Mục đích, phạm vi

### 1.1. Mục đích

- Liệt kê quyền truy cập menu và quyền thao tác trên từng chức năng của phân hệ Quản trị hệ thống.
- Làm căn cứ khai báo cây chức năng tại [Quản lý chức năng - Quản lý chức năng - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_chuc_nang.md), cấu hình quyền cho vai trò tại [MH01 - Màn hình Thiết lập Vai trò & Phân quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_vai_tro.md#vt-mh01) và kiểm thử phân quyền.

### 1.2. Phạm vi

- Menu nhóm `Quản trị hệ thống` trên Website Quản trị theo menu hiện tại của mockup (`HomePageAdmin.html`), tại mục 6 và mục 7.
- Chức năng có SRS trong thư mục Quản trị hệ thống nhưng đặt ngoài nhóm menu `Quản trị hệ thống`, tại mục 8.
- `Họp trực tuyến` có SRS trong thư mục Quản trị hệ thống, quyền của chức năng theo [Họp trực tuyến - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-hop-truc-tuyen).
- Phân hệ Công tác bồi thường nhà nước theo [Ma trận phân quyền - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md).
- Điều kiện theo dữ liệu (trạng thái bản ghi, bản ghi do hệ thống khởi tạo, nguồn xác thực) mô tả tại SRS từng chức năng; tài liệu này chỉ ghi tóm tắt.

<a id="pqqt-nguyen-tac" name="pqqt-nguyen-tac"></a>

## 2. Nguyên tắc phân quyền

- Ma trận này là nơi duy nhất định nghĩa người dùng được thực hiện thao tác nào trên các chức năng Quản trị hệ thống.
- SRS từng chức năng chỉ ghi «Người dùng được phân quyền thực hiện tính năng.» kèm link tới mục tương ứng của Ma trận.
- Thay đổi quyền thì sửa Ma trận, SRS chức năng giữ nguyên.
- Quyền được cấu hình tại [MH01 - Màn hình Thiết lập Vai trò & Phân quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_vai_tro.md#vt-mh01). Tài khoản nhận quyền qua vai trò gán trực tiếp hoặc qua nhóm người dùng.
- Cột vai trò tại mục 6, 7, 8 là vai trò mẫu tại mục 3, dùng để hướng dẫn cấu hình.
- Mỗi dòng thao tác tại mục 7, 8 ứng với 01 quyền thao tác, khai báo là 01 chức năng loại `THAO_TAC` thuộc chức năng (menu) tương ứng (đề xuất, chờ đối chiếu Dev), theo [Quy tắc chung - Quản lý chức năng - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_chuc_nang.md#cn-loai-thao-tac). Tên quyền thao tác trùng tên dòng.
- Hệ thống áp quyền theo [Quy tắc áp quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_vai_tro.md#vt-quy-tac-quyen):
  + Menu chỉ hiển thị khi người dùng có quyền xem menu đó.
  + Nút, thao tác chỉ hiển thị khi người dùng có quyền thao tác tương ứng; sau đó hệ thống xét điều kiện dữ liệu ghi tại SRS từng chức năng.
- Chức vụ, Nhóm Lãnh đạo và cấp đơn vị không dùng để cho phép hay ẩn chức năng. Đơn vị của người dùng chỉ quyết định phạm vi dữ liệu theo mục 4.
- Nhóm Lãnh đạo dùng để lập danh sách người ký các cấp và Người ký khi Ký ngoài, theo [Nhóm Lãnh đạo của đơn vị - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_tai_khoan_can_bo.md#tkcb-nhom-lanh-dao).
- Phân công, Thu hồi tại các phân hệ nghiệp vụ theo quyền thao tác và đơn vị của người dùng, theo Ma trận phân quyền của phân hệ.
- Vai trò, nhóm người dùng được gán thủ công cho từng tài khoản. Hệ thống không tự gán theo Chức vụ, Nhóm Lãnh đạo hoặc đơn vị.

<a id="pqqt-vai-tro-mau" name="pqqt-vai-tro-mau"></a>

## 3. Vai trò mẫu (đề xuất, chờ duyệt)

| Mã cột | Vai trò mẫu | Mô tả |
| :--- | :--- | :--- |
| `QTHT` | Quản trị hệ thống | Quản trị toàn hệ thống: khai báo chức năng, vai trò, nhóm người dùng, cơ cấu tổ chức, danh mục, cấu hình dùng chung và tài khoản khách hàng. |
| `QTĐV` | Quản trị đơn vị | Quản lý tài khoản cán bộ, gán vai trò và nhóm người dùng cho tài khoản thuộc đơn vị mình và đơn vị cấp dưới trực thuộc; theo dõi Nhật ký đồng bộ Dịch vụ công trong phạm vi dữ liệu. |
| `QTND` | Quản trị nội dung | Quản lý Slider, nội dung Trang chủ và Link liên kết của Website khách hàng. |
| `KTĐS` | Kế toán đối soát | Theo dõi, xử lý đối soát thanh toán và hoàn tiền; xem, kết xuất Biểu phí. |

- Bảng vai trò mẫu là đề xuất, chờ duyệt.
- Người dùng được phân quyền tại [MH01 - Màn hình Thiết lập Vai trò & Phân quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_vai_tro.md#vt-mh01) tạo vai trò thật và tích chọn quyền theo nhu cầu; có thể tách hoặc gộp vai trò mẫu.

<a id="pqqt-pham-vi" name="pqqt-pham-vi"></a>

## 4. Phạm vi dữ liệu

| STT | Đối tượng | Phạm vi dữ liệu |
| :-- | :--- | :--- |
| 1 | Tài khoản Cán bộ, Cơ quan có thẩm quyền | - Hiển thị và được chọn trong phạm vi đơn vị của người dùng: đơn vị mà người dùng trực thuộc và các đơn vị cấp dưới trực thuộc.<br>- Áp dụng tại Quản lý tài khoản cán bộ, Tab `Người dùng được gán` và popup Gán người dùng của Quản lý vai trò, Quản lý nhóm người dùng.<br>- Quy tắc tại [Phạm vi dữ liệu theo đơn vị - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_vai_tro.md#vt-pham-vi-don-vi) và [Phạm vi dữ liệu theo đơn vị - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_tai_khoan_can_bo.md#tkcb-pham-vi-don-vi). |
| 2 | Ô chọn đơn vị | - Bộ lọc, form và cột Mã đơn vị khi Import tài khoản cán bộ chỉ gồm đơn vị trong phạm vi tại STT 1. |
| 3 | Tài khoản Khách hàng | - Không áp dụng phạm vi theo đơn vị. |
| 4 | Người ký, Con dấu | - Người ký có `Đơn vị áp dụng`, con dấu có `Đơn vị sở hữu` thuộc phạm vi đơn vị của người dùng: đơn vị mà người dùng trực thuộc và các đơn vị cấp dưới ở mọi cấp.<br>- Người dùng được phân quyền `Cấu hình con dấu mọi đơn vị` xem và cấu hình con dấu của mọi đơn vị.<br>- Quy tắc tại [Phạm vi dữ liệu của người ký và con dấu - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-qt6). |
| 5 | Bản tin đồng bộ Dịch vụ công | - Theo cơ quan giải quyết của hồ sơ, theo [Xem chi tiết - Phân quyền và phạm vi dữ liệu - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-quyen-xem-chi-tiet) (đề xuất tại SRS). |
| 6 | Cơ quan, đơn vị trên cây Cơ cấu tổ chức | - SRS chưa quy định phạm vi; tạm áp dụng toàn hệ thống (câu hỏi mở). |
| 7 | Dữ liệu dùng chung còn lại | - Chức năng, vai trò, nhóm người dùng, danh mục, loại danh mục, địa bàn, cấu hình (trừ con dấu), nội dung Website khách hàng, hàng đợi email, đối soát thanh toán: toàn hệ thống. |

<a id="pqqt-ky-hieu" name="pqqt-ky-hieu"></a>

## 5. Ký hiệu

| Ký hiệu | Ý nghĩa |
| :--- | :--- |
| `✓` | Được phân quyền; phạm vi dữ liệu và điều kiện theo cột Phạm vi dữ liệu / Ghi chú. |
| `○` | Chỉ xem (menu): truy cập danh sách, xem chi tiết; không có thao tác thay đổi dữ liệu. |
| (trống) | Không được phân quyền. |

<a id="pqqt-menu" name="pqqt-menu"></a>

## 6. Ma trận phân quyền Menu

- Menu `Quản trị hệ thống` gồm 28 menu, gồm 26 menu theo menu trên môi trường Dev và 02 menu `Cấu hình thông tin về người ký`, `Cấu hình thông tin về con dấu` tách từ `Quản lý cấu hình` (STT 14, 15). Các menu gồm 06 menu tổ chức, tài khoản đứng trực tiếp (STT 1 - 6) và 05 nhóm menu: `Danh mục`, `Văn bản và lịch`, `Cấu hình`, `Tích hợp và đồng bộ`, `Nhật ký và sao lưu`. Dòng in đậm trong bảng là tên nhóm menu, không phân quyền riêng.
- Nhóm menu chỉ hiển thị khi người dùng được phân quyền ít nhất 01 menu trong nhóm.

| STT | Menu | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Quản lý cơ cấu tổ chức | ✓ | ○ | | | Thao tác tại mục 7.4. |
| 2 | Quản lý tài khoản cán bộ | ✓ | ✓ | | | Thao tác tại mục 7.6. |
| 3 | Quản lý tài khoản khách hàng | ✓ | | | | Thao tác tại mục 7.7. |
| 4 | Quản lý nhóm người dùng | ✓ | ✓ | | | Thao tác tại mục 7.5. |
| 5 | Quản lý vai trò | ✓ | ✓ | | | Thao tác tại mục 7.3. |
| 6 | Quản lý chức năng | ✓ | | | | Thao tác tại mục 7.2. |
| | **Danh mục** | | | | | |
| 7 | Quản lý loại danh mục | ✓ | | | | Thao tác tại mục 7.8. |
| 8 | Quản lý danh mục | ✓ | | | | Thao tác tại mục 7.9. |
| 9 | Danh mục Địa bàn | ✓ | | | | Thao tác tại mục 7.10. |
| 10 | Bộ tiêu chí chấm điểm | ✓ | | | | Thao tác tại mục 7.13. |
| | **Văn bản và lịch** | | | | | |
| 11 | Quản lý mẫu văn bản | ✓ | | | | Thao tác tại mục 7.14. |
| 12 | Quản lý lịch làm việc | ✓ | | | | Thao tác tại mục 7.15. |
| | **Cấu hình** | | | | | |
| 13 | Quản lý cấu hình | ✓ | | | | Thao tác tại mục 7.11. |
| 14 | Cấu hình thông tin về người ký | ✓ | | | | Thao tác tại mục 7.11 STT 1 - 4. |
| 15 | Cấu hình thông tin về con dấu | ✓ | | | | Thao tác tại mục 7.11 STT 1 - 4, STT 8. Phạm vi dữ liệu theo mục 4 STT 4. |
| 16 | Cấu hình luồng phân công/ký duyệt | ✓ | | | | Thao tác tại mục 7.16. |
| 17 | Quản lý nội dung (CMS) | ✓ | | ✓ | | Thao tác tại mục 7.1. |
| 18 | Quản lý hàng đợi email | ✓ | | | | Thao tác tại mục 8.2. |
| | **Tích hợp và đồng bộ** | | | | | |
| 19 | Kết nối chia sẻ dữ liệu | ✓ | | | | Thao tác tại mục 7.17. |
| 20 | Nhật ký tích hợp hệ thống | ✓ | | | | Thao tác tại mục 7.18. |
| 21 | Nhật ký đồng bộ Dịch vụ công | ✓ | ✓ | | | Thao tác tại mục 7.12. |
| 22 | Lịch sử chạy tiến trình | ✓ | | | | Thao tác tại mục 7.19. |
| | **Nhật ký và sao lưu** | | | | | |
| 23 | Quản lý nhật ký hệ thống | ✓ | | | | Thao tác tại mục 7.20. |
| 24 | Quản lý nhật ký đăng nhập | ✓ | | | | Thao tác tại mục 7.21. |
| 25 | Quản lý nhật ký lỗi | ✓ | | | | Thao tác tại mục 7.22. |
| 26 | Quản lý nhật ký quản lý tài khoản | ✓ | | | | Thao tác tại mục 7.23. |
| 27 | Quản lý lịch sử thay đổi | ✓ | | | | Thao tác tại mục 7.24. |
| 28 | Quản lý sao lưu dữ liệu | ✓ | | | | Chưa có SRS; menu mockup mở trang tạm. Bổ sung quyền thao tác khi có SRS. |

**Menu ngoài nhóm `Quản trị hệ thống` có SRS trong thư mục Quản trị hệ thống**

| STT | Menu | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Quản lý Biểu phí | ✓ | | | ○ | Thuộc nhóm menu `Biện pháp bảo đảm` > `Quản lý phí`; cũng mở từ Quản lý cấu hình. Thao tác tại mục 7.11 STT 9 - 13. |
| 2 | Quản lý đối soát thanh toán | ✓ | | | ✓ | Thuộc nhóm menu `Biện pháp bảo đảm` > `Quản lý phí`. Thao tác tại mục 8.1. |

## 7. Ma trận phân quyền thao tác

<a id="pqqt-noi-dung-cms" name="pqqt-noi-dung-cms"></a>

### 7.1. Quản lý nội dung (CMS)

- SRS hiện có 02 chức năng thuộc menu này: Quản lý cấu hình Slider/Trang chủ (mục 7.1.1) và Quản lý nội dung hỗ trợ người dùng (mục 7.1.2).
- Các tab khác trên mockup (`Khối nội dung`, `Trang nội dung`, `Thành phần trang tin`, `Biểu ngữ, Đầu trang, Chân trang`, `Thư viện media`) chưa có SRS; bổ sung dòng quyền khi có SRS.

<a id="pqqt-slider-trang-chu" name="pqqt-slider-trang-chu"></a>

#### 7.1.1. Quản lý cấu hình Slider, Trang chủ

SRS: [Quản lý cấu hình Slider/Trang chủ Website khách hàng - Quản lý cấu hình Slider/Trang chủ Website khách hàng - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_cau_hinh_slider_trang_chu.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách Slide | ✓ | | ✓ | | - Toàn hệ thống.<br>- Nguồn: MH01 - Màn hình Danh sách Slider Trang chủ. |
| 2 | Thêm mới Slide | ✓ | | ✓ | | - Nguồn: nút `Thêm mới` tại MH01; `Chọn tệp`, `Lưu` tại MH02. |
| 3 | Sửa Slide | ✓ | | ✓ | | - Nguồn: `Sửa` tại MH01; `Lưu` tại MH02. |
| 4 | Xóa Slide | ✓ | | ✓ | | - Nguồn: `Xóa` tại MH01. |
| 5 | Bật, Tắt hiển thị Slide | ✓ | | ✓ | | - Nguồn: `Bật/Tắt hiển thị` tại MH01. |
| 6 | Sắp xếp thứ tự Slide | ✓ | | ✓ | | - Nguồn: `Kéo thả sắp xếp` tại MH01. |
| 7 | Cấu hình nội dung Trang chủ | ✓ | | ✓ | | - Nguồn: `Cấu hình Nội dung Trang chủ` tại MH01; `Chọn tệp`, `Xem trước`, `Lưu` tại MH03. |

<a id="pqqt-link-lien-ket" name="pqqt-link-lien-ket"></a>

#### 7.1.2. Quản lý nội dung hỗ trợ người dùng (Link liên kết)

SRS: [Quản lý nội dung hỗ trợ người dùng - Quản lý nội dung hỗ trợ người dùng (Cấu hình Link liên kết) - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_noi_dung_ho_tro_nguoi_dung.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách Link liên kết | ✓ | | ✓ | | - Toàn hệ thống.<br>- Nguồn: MH01 - Màn hình Danh sách Link liên kết. |
| 2 | Thêm mới Link liên kết | ✓ | | ✓ | | - Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02. |
| 3 | Sửa Link liên kết | ✓ | | ✓ | | - Nguồn: `Sửa` tại MH01; `Lưu` tại MH02. |
| 4 | Xóa Link liên kết | ✓ | | ✓ | | - Nguồn: `Xóa` tại MH01. |
| 5 | Bật, Tắt hiển thị Link liên kết | ✓ | | ✓ | | - Nguồn: `Bật/Tắt hiển thị` tại MH01. |
| 6 | Sắp xếp thứ tự Link liên kết | ✓ | | ✓ | | - Nguồn: `Kéo thả sắp xếp` tại MH01. |

<a id="pqqt-chuc-nang" name="pqqt-chuc-nang"></a>

### 7.2. Quản lý chức năng

SRS: [Quản lý chức năng - Quản lý chức năng - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_chuc_nang.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem cây chức năng, Tìm kiếm quyền, Xem chi tiết chức năng | ✓ | | | | - Toàn hệ thống.<br>- Nguồn: `Phân hệ`, `Tìm kiếm quyền`, `Chọn node cây` tại MH01. |
| 2 | Thêm mới chức năng gốc | ✓ | | | | - Nguồn: `Thêm mới`, `Lưu` tại MH01. |
| 3 | Thêm chức năng con | ✓ | | | | - Gồm thêm thao tác (loại `THAO_TAC`) cho chức năng loại `MENU`.<br>- Nguồn: `Thêm con`, `Lưu` tại MH01. |
| 4 | Sửa chức năng | ✓ | | | | - Nguồn: `Sửa`, `Lưu` tại MH01. |
| 5 | Xóa chức năng | ✓ | | | | - Nguồn: `Xóa` tại MH01. |

<a id="pqqt-vai-tro" name="pqqt-vai-tro"></a>

### 7.3. Quản lý vai trò

SRS: [Thiết lập Vai trò & Phân quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_vai_tro.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách vai trò, Tìm kiếm vai trò, Xem cây phân quyền | ✓ | ✓ | | | - Danh sách vai trò toàn hệ thống.<br>- Nguồn: `Tìm kiếm vai trò`, `Chọn vai trò`, `Tìm kiếm` (Tab Phân quyền chức năng) tại MH01. |
| 2 | Thêm mới vai trò | ✓ | | | | - Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02. |
| 3 | Sửa vai trò | ✓ | | | | - Nguồn: `Sửa vai trò` tại MH01; `Lưu` tại MH02. |
| 4 | Xóa vai trò | ✓ | | | | - Nguồn: `Xóa vai trò` tại MH01; `Xóa` tại Popup Xác nhận xóa vai trò. |
| 5 | Lưu phân quyền | ✓ | | | | - Tích chọn quyền trên cây tới cấp Thao tác và lưu cho vai trò.<br>- Thay đổi áp dụng cho mọi tài khoản đang có vai trò, kể cả tài khoản ngoài đơn vị của người dùng.<br>- Nguồn: `Chọn quyền trên cây`, `Lưu phân quyền` tại MH01. |
| 6 | Xem người dùng được gán, Xem chi tiết tài khoản | ✓ | ✓ | | | - Tài khoản theo mục 4 STT 1.<br>- Nguồn: Tab `Người dùng được gán`, `Tìm kiếm`, `Xóa bộ lọc`, `Xem chi tiết tài khoản` tại MH01. |
| 7 | Gán người dùng vào vai trò | ✓ | ✓ | | | - Tài khoản theo mục 4 STT 1.<br>- Nguồn: `Gán người dùng` tại MH01; `Lưu` tại MH03. |
| 8 | Gỡ vai trò khỏi người dùng | ✓ | ✓ | | | - Tài khoản hiển thị tại Tab `Người dùng được gán` theo STT 6.<br>- Nguồn: `Gỡ vai trò` tại MH01; `Đồng ý` tại MH04. |

<a id="pqqt-co-cau-to-chuc" name="pqqt-co-cau-to-chuc"></a>

### 7.4. Quản lý cơ cấu tổ chức

SRS: [Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem cây cơ cấu tổ chức, Tìm kiếm, Xem chi tiết cơ quan, đơn vị | ✓ | ✓ | | | - Theo mục 4 STT 6.<br>- Nguồn: `Tìm kiếm`, `Chọn node cây` (Tab Thông tin chung, Tab Cán bộ trực thuộc) tại MH01. |
| 2 | Thêm cơ quan, đơn vị | ✓ | | | | - Thêm cơ quan, đơn vị gốc của cây.<br>- Nguồn: `Thêm cơ quan, đơn vị` tại MH01; `Lưu` tại MH02. |
| 3 | Thêm cơ quan, đơn vị trực thuộc | ✓ | | | | - Nguồn: `Thêm cơ quan, đơn vị trực thuộc` tại MH01; `Lưu` tại MH02. |
| 4 | Sửa cơ quan, đơn vị | ✓ | | | | - Nguồn: `Sửa` tại MH01; `Lưu` tại MH02. |
| 5 | Xóa cơ quan, đơn vị | ✓ | | | | - Nguồn: `Xóa` tại MH01. |
| 6 | Nhận file Excel | ✓ | | | | - Nguồn: `Nhận file Excel` tại MH01; `Nhận dữ liệu` tại MH03. |

<a id="pqqt-nhom-nguoi-dung" name="pqqt-nhom-nguoi-dung"></a>

### 7.5. Quản lý nhóm người dùng

SRS: [Quản lý nhóm người dùng - Quản lý nhóm người dùng - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhom_nguoi_dung.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách nhóm, Tìm kiếm nhóm, Xem vai trò và quyền hạn của nhóm | ✓ | ✓ | | | - Danh sách nhóm toàn hệ thống.<br>- Nguồn: `Tìm kiếm nhóm`, `Chọn nhóm`, Tab `Vai trò & Quyền hạn` tại MH01. |
| 2 | Thêm mới nhóm người dùng | ✓ | | | | - Gồm chọn vai trò cho nhóm.<br>- Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02. |
| 3 | Sửa nhóm người dùng | ✓ | | | | - Gồm thay đổi vai trò của nhóm.<br>- Nguồn: `Sửa nhóm` tại MH01; `Lưu` tại MH02. |
| 4 | Xóa nhóm người dùng | ✓ | | | | - Nguồn: `Xóa nhóm` tại MH01; `Xóa` tại Popup Xác nhận xóa nhóm người dùng. |
| 5 | Xem người dùng được gán, Xem chi tiết tài khoản | ✓ | ✓ | | | - Tài khoản theo mục 4 STT 1.<br>- Nguồn: Tab `Người dùng được gán` tại MH01. |
| 6 | Gán người dùng vào nhóm | ✓ | ✓ | | | - Tài khoản theo mục 4 STT 1.<br>- Nguồn: `Gán người dùng` tại MH01; `Lưu` tại MH03. |
| 7 | Gỡ người dùng khỏi nhóm | ✓ | ✓ | | | - Tài khoản hiển thị tại Tab `Người dùng được gán` theo STT 5.<br>- Nguồn: `Gỡ khỏi nhóm` tại MH01. |

<a id="pqqt-tk-can-bo" name="pqqt-tk-can-bo"></a>

### 7.6. Quản lý tài khoản cán bộ

SRS: [Quản lý tài khoản cán bộ - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_tai_khoan_can_bo.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xem chi tiết tài khoản cán bộ | ✓ | ✓ | | | - Tài khoản theo mục 4 STT 1.<br>- Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Click dòng dữ liệu` tại MH01; MH04. |
| 2 | Thêm mới tài khoản cán bộ | ✓ | ✓ | | | - Đơn vị chọn theo mục 4 STT 2.<br>- Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02. |
| 3 | Sửa tài khoản cán bộ | ✓ | ✓ | | | - Gồm chọn Nhóm người dùng, Vai trò cho tài khoản.<br>- Nguồn: `Sửa` tại MH01, MH04; `Lưu` tại MH02. |
| 4 | Import Excel | ✓ | ✓ | | | - Cột Mã đơn vị theo mục 4 STT 2.<br>- Nguồn: `Import Excel` tại MH01; `Nhận Excel` tại MH05. |
| 5 | Đặt lại mật khẩu | ✓ | ✓ | | | - Tài khoản `Đang hoạt động`.<br>- Nguồn: `Đặt lại mật khẩu` tại MH01, MH02; `Lưu mật khẩu mới` tại MH03. |
| 6 | Khóa, Mở khóa tài khoản cán bộ | ✓ | ✓ | | | - Nguồn: `Khóa / Mở khóa` tại MH01. |
| 7 | Đóng tài khoản cán bộ | ✓ | ✓ | | | - Nguồn: `Đóng` tại MH01. |
| 8 | Xóa tài khoản cán bộ | ✓ | ✓ | | | - Nguồn: `Xóa` tại MH01. |

<a id="pqqt-tk-khach-hang" name="pqqt-tk-khach-hang"></a>

### 7.7. Quản lý tài khoản khách hàng

SRS: [Quản lý tài khoản Khách hàng - Quản lý tài khoản Khách hàng - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/SRS_Quan_ly_tai_khoan_khach_hang.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xem chi tiết, Xem file | ✓ | | | | - Theo mục 4 STT 3.<br>- Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Click dòng dữ liệu` tại MH01; `Xem file` tại MH05. |
| 2 | Kết xuất Excel | ✓ | | | | - Nguồn: `Kết xuất Excel` tại MH01, MH04. |
| 3 | Thêm mới tài khoản khách hàng | ✓ | | | | - Gồm thêm tài khoản phụ trên form.<br>- Nguồn: `Thêm mới` tại MH01; `Thêm tài khoản phụ`, `Lưu tài khoản phụ`, `Lưu` tại MH02. |
| 4 | Cập nhật tài khoản khách hàng | ✓ | | | | - Gồm thêm, sửa tài khoản phụ.<br>- Nguồn: `Cập nhật` tại MH01, MH05; `Lưu Cập nhật` tại MH02. |
| 5 | Đặt lại mật khẩu | ✓ | | | | - Nguồn xác thực `Nội bộ` hoặc `VNeID, Nội bộ`, tài khoản `Đang hoạt động`.<br>- Nguồn: `Đặt lại mật khẩu` tại MH01, MH02, MH05; `Lưu mật khẩu mới` tại MH06. |
| 6 | Khóa, Mở khóa tài khoản khách hàng | ✓ | | | | - Nguồn: `Khóa / Mở khóa` tại MH01, MH02, MH05; `Đồng ý` tại MH03. |
| 7 | Đóng tài khoản khách hàng | ✓ | | | | - Nguồn: `Đóng` tại MH01, MH02, MH05; `Đồng ý` tại MH03. |
| 8 | Xóa tài khoản khách hàng | ✓ | | | | - Nguồn: `Xóa` tại MH01, MH02, MH05; `Đồng ý` tại MH03. |

<a id="pqqt-loai-danh-muc" name="pqqt-loai-danh-muc"></a>

### 7.8. Quản lý loại danh mục

SRS: [Quản lý loại danh mục - Quản lý loại danh mục - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_loai_danh_muc.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xem chi tiết loại danh mục | ✓ | | | | - Toàn hệ thống.<br>- Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem chi tiết`, `Click dòng dữ liệu` tại MH01. |
| 2 | Thêm mới loại danh mục | ✓ | | | | - Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02. |
| 3 | Sửa loại danh mục | ✓ | | | | - Gồm đổi trạng thái, `Phụ thuộc Loại danh mục`, `Phân quyền theo đơn vị`.<br>- Nguồn: `Sửa` tại MH01; `Cập nhật` tại MH03; `Lưu` tại MH02. |
| 4 | Xóa loại danh mục | ✓ | | | | - Nguồn: `Xóa` tại MH01. |

<a id="pqqt-danh-muc" name="pqqt-danh-muc"></a>

### 7.9. Quản lý danh mục

SRS: [Quản lý danh mục dùng chung (Master Data) - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xem chi tiết danh mục | ✓ | | | | - Toàn hệ thống.<br>- Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem chi tiết`, `Click dòng dữ liệu` tại MH01. |
| 2 | Thêm mới danh mục | ✓ | | | | - Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02. |
| 3 | Sửa danh mục | ✓ | | | | - Gồm đổi trạng thái, khai báo `Đơn vị áp dụng`, `Nhóm Lãnh đạo`.<br>- Giá trị đồng bộ từ TTDLQG chỉ xem, theo SRS.<br>- Nguồn: `Sửa` tại MH01; `Cập nhật` tại MH03; `Lưu` tại MH02. |
| 4 | Xóa danh mục | ✓ | | | | - Nguồn: `Xóa` tại MH01. |
| 5 | Đồng bộ từ TTDLQG | ✓ | | | | - Loại danh mục Quốc tịch / Quốc gia, Loại giấy tờ pháp lý, Giới tính, Trạng thái của công dân.<br>- Nguồn: `Đồng bộ từ TTDLQG` tại MH01. |

<a id="pqqt-dia-ban" name="pqqt-dia-ban"></a>

### 7.10. Danh mục Địa bàn

SRS: [Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản lý danh mục Địa bàn - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem cây địa bàn, Tìm kiếm, Xem chi tiết, Xem sơ đồ kế thừa | ✓ | | | | - Toàn hệ thống.<br>- Nguồn: `Mã đơn vị`, `Tên đơn vị`, `Mở rộng / Thu gọn cây`, `Chọn node cây`, `Xóa bộ lọc` tại MH01. |
| 2 | Đồng bộ từ TTDLQG | ✓ | | | | - Nguồn: `Đồng bộ từ TTDLQG` tại MH01. |
| 3 | Kết xuất Excel | ✓ | | | | - Nguồn: `Kết xuất Excel` tại MH01. |

<a id="pqqt-cau-hinh" name="pqqt-cau-hinh"></a>

### 7.11. Quản lý cấu hình

SRS: [Quản lý cấu hình - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md).

- Áp dụng cho 03 menu `Quản lý cấu hình`, `Cấu hình thông tin về người ký` và `Cấu hình thông tin về con dấu` (mục 6 STT 13 - 15).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh mục cấu hình, danh sách bản ghi cấu hình | ✓ | | | | - 11 hạng mục dùng lưới chung, gồm người ký và con dấu mở từ menu riêng; con dấu theo mục 4 STT 4.<br>- Nguồn: `Tìm kiếm`, `Lọc theo loại cấu hình`, `Quản lý`, `Click dòng` tại MH01; `Tìm kiếm`, `Xóa bộ lọc` tại màn hình danh sách của từng hạng mục; `Quay lại danh mục cấu hình` tại màn hình danh sách mở từ MH01. |
| 2 | Thêm mới bản ghi cấu hình | ✓ | | | | - Áp dụng 11 hạng mục dùng lưới chung; con dấu theo mục 4 STT 4.<br>- Nguồn: `Thêm mới` tại màn hình danh sách; `Lưu` tại popup Thêm mới / Sửa của hạng mục. |
| 3 | Sửa bản ghi cấu hình | ✓ | | | | - Như STT 2.<br>- Nguồn: `Sửa` tại màn hình danh sách; `Lưu` tại popup Thêm mới / Sửa của hạng mục. |
| 4 | Xóa bản ghi cấu hình | ✓ | | | | - Như STT 2. Bản ghi do hệ thống khởi tạo không xóa được, theo SRS.<br>- Nguồn: `Xóa` tại màn hình danh sách; `Đồng ý` tại MH02. |
| 5 | Chạy ngay tiến trình | ✓ | | | | - Hạng mục Cấu hình quản lý tiến trình tự động.<br>- Nguồn: `Chạy ngay` tại MH05; `Đồng ý` tại MH08. |
| 6 | Xem lịch sử chạy tiến trình | ✓ | | | | - Nguồn: `Lịch sử chạy` tại MH05; MH07. |
| 7 | Sửa thông báo hệ thống | ✓ | | | | - Hạng mục Thông báo hệ thống.<br>- Nguồn: `Sửa` tại MH31; `Lưu` tại MH32. |
| 8 | Cấu hình con dấu mọi đơn vị | ✓ | | | | - Mở rộng phạm vi của STT 1 - 4 với hạng mục con dấu sang mọi đơn vị, theo mục 4 STT 4.<br>- Nguồn: [Phạm vi dữ liệu của người ký và con dấu - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-qt6). |
| 9 | Xem Biểu phí | ✓ | | | ✓ | - Quyền thuộc chức năng `Quản lý Biểu phí`.<br>- Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem`, `Click dòng` tại MH21; MH23. |
| 10 | Thêm mới Biểu phí | ✓ | | | | - Nguồn: `Thêm mới` tại MH21; `Lưu` tại MH22. |
| 11 | Sửa Biểu phí | ✓ | | | | - Nguồn: `Sửa` tại MH21; `Chỉnh sửa` tại MH23; `Lưu` tại MH22. |
| 12 | Ngưng dùng, Xóa Biểu phí | ✓ | | | | - Nguồn: `Ngưng dùng / Xóa` tại MH21; `Đồng ý` tại MH24. |
| 13 | Kết xuất Excel Biểu phí | ✓ | | | ✓ | - Nguồn: `Kết xuất Excel` tại MH21. |

<a id="pqqt-nhat-ky-dvc" name="pqqt-nhat-ky-dvc"></a>

### 7.12. Nhật ký đồng bộ Dịch vụ công

SRS: [Nhật ký đồng bộ Dịch vụ công - Nhật ký đồng bộ Dịch vụ công - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Nhat_ky_dong_bo_DVC.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem Nhật ký đồng bộ Dịch vụ công | ✓ | ✓ | | | - Gồm mở màn hình, tìm kiếm, Xem chi tiết.<br>- Bản tin theo mục 4 STT 5.<br>- Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem chi tiết` tại MH01; MH02. |
| 2 | Gửi lại bản tin đồng bộ Dịch vụ công | ✓ | ✓ | | | - Bản tin có Kết quả `Lỗi`, theo mục 4 STT 5.<br>- Nguồn: `Gửi lại` tại MH01, MH02; `Gửi lại` tại MH03. |
| 3 | Kết xuất Excel Nhật ký đồng bộ Dịch vụ công | ✓ | ✓ | | | - Nguồn: `Kết xuất Excel` tại MH01. |

<a id="pqqt-bo-tieu-chi" name="pqqt-bo-tieu-chi"></a>

### 7.13. Bộ tiêu chí chấm điểm

SRS: [Bộ tiêu chí chấm điểm - Bộ tiêu chí chấm điểm - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Bo_tieu_chi_cham_diem.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách tiêu chí chấm điểm | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc` tại MH01. |
| 2 | Thêm mới tiêu chí chấm điểm | ✓ | | |  | - Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02. |
| 3 | Cập nhật tiêu chí chấm điểm | ✓ | | |  | - Nguồn: `Sửa` tại MH01; `Lưu` tại MH02. |
| 4 | Xóa tiêu chí chấm điểm | ✓ | | |  | - Nguồn: `Xóa` tại MH01. |
| 5 | Sao chép bộ tiêu chí từ năm khác | ✓ | | |  | - Nguồn: `Sao chép từ năm` tại MH01; MH03. |

<a id="pqqt-mau-van-ban" name="pqqt-mau-van-ban"></a>

### 7.14. Quản lý mẫu văn bản

SRS: [Quản lý mẫu văn bản - Quản lý mẫu văn bản - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_mau_van_ban.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem mẫu văn bản | ✓ | | |  | - Gồm Danh mục biến, Lịch sử phiên bản, Xem trước.<br>- Nguồn: MH01. |
| 2 | Tải xuống mẫu văn bản | ✓ | | |  | - Nguồn: `Tải mẫu đang áp dụng`, `Tải xuống` tại MH01. |
| 3 | Tải lên phiên bản mẫu mới | ✓ | | |  | - Nguồn: `Tải lên phiên bản mới` tại MH01; MH02. |
| 4 | Khôi phục phiên bản mẫu | ✓ | | |  | - Nguồn: `Khôi phục` tại tab Lịch sử phiên bản của MH01. |

<a id="pqqt-lich-lam-viec" name="pqqt-lich-lam-viec"></a>

### 7.15. Quản lý lịch làm việc

SRS: [Quản lý lịch làm việc - Quản lý lịch làm việc - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_lich_lam_viec.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem lịch làm việc | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem` tại MH01. |
| 2 | Thêm mới lịch làm việc | ✓ | | |  | - Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02. |
| 3 | Cập nhật lịch làm việc | ✓ | | |  | - Nguồn: `Sửa` tại MH01; `Lưu` tại MH02. |
| 4 | Xóa lịch làm việc | ✓ | | |  | - Nguồn: `Xóa` tại MH01. |

<a id="pqqt-cau-hinh-luong" name="pqqt-cau-hinh-luong"></a>

### 7.16. Cấu hình luồng phân công/ký duyệt

SRS: [Cấu hình luồng phân công/ký duyệt - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh_luong_phan_cong_ky_duyet.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem luồng phân công/ký duyệt | ✓ | | |  | - Gồm Lịch sử phiên bản.<br>- Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem chi tiết`, `Mã luồng` tại MH01; MH04. |
| 2 | Thêm mới luồng | ✓ | | |  | - Nguồn: `Thêm mới` tại MH01; `Lưu` tại MH02; MH03. |
| 3 | Cập nhật luồng | ✓ | | |  | - Nguồn: `Cập nhật` tại MH01, MH04; `Lưu` tại MH02; MH03. |
| 4 | Tạm ngưng, Kích hoạt luồng | ✓ | | |  | - Nguồn: `Tạm ngưng`, `Kích hoạt` tại MH01. |
| 5 | Xóa luồng | ✓ | | |  | - Nguồn: `Xóa` tại MH01. |

<a id="pqqt-ket-noi-chia-se" name="pqqt-ket-noi-chia-se"></a>

### 7.17. Kết nối chia sẻ dữ liệu

SRS: [Kết nối chia sẻ dữ liệu - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Ket_noi_chia_se_du_lieu.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem kết nối chia sẻ dữ liệu | ✓ | | |  | - Gồm đối tác kết nối, API chia sẻ, hồ sơ tiếp nhận qua API và các popup chi tiết.<br>- Nguồn: MH01, MH03, MH04, MH06, MH07, MH08. |
| 2 | Xem kết quả thực hiện API | ✓ | | | ○ | - KTĐS chỉ xem kết quả thực hiện API, phục vụ đối soát sản lượng truy cập tính phí (đề xuất).<br>- Nguồn: MH09. |
| 3 | Thêm mới, Cập nhật, Xóa đối tác kết nối | ✓ | | |  | - Nguồn: `Thêm mới`, `Sửa`, `Xóa` tại MH01; `Lưu` tại MH02. |
| 4 | Lấy client secret Keycloak, Cấp khóa bí mật | ✓ | | |  | - Nguồn: nút tương ứng tại MH01, MH03. |
| 5 | Thêm mới, Cập nhật, Xóa API chia sẻ | ✓ | | |  | - Nguồn: `Thêm mới`, `Sửa`, `Xóa` tại MH04; `Lưu` tại MH05. |
| 6 | Tiếp nhận, Từ chối hồ sơ tiếp nhận qua API | ✓ | | |  | - Hồ sơ `Chờ xử lý`.<br>- Nguồn: `Tiếp nhận`, `Từ chối` tại MH07, MH08. |

<a id="pqqt-nhat-ky-tich-hop" name="pqqt-nhat-ky-tich-hop"></a>

### 7.18. Nhật ký tích hợp hệ thống

SRS: [Nhật ký tích hợp hệ thống - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Nhat_ky_tich_hop_he_thong.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem nhật ký tích hợp hệ thống | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem` tại MH01; MH02. |

<a id="pqqt-lich-su-tien-trinh" name="pqqt-lich-su-tien-trinh"></a>

### 7.19. Lịch sử chạy tiến trình

SRS: [Lịch sử chạy tiến trình - Lịch sử chạy tiến trình - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Lich_su_chay_tien_trinh.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem lịch sử chạy tiến trình | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc` tại MH01. |

<a id="pqqt-nhat-ky-he-thong" name="pqqt-nhat-ky-he-thong"></a>

### 7.20. Quản lý nhật ký hệ thống

SRS: [Quản lý nhật ký hệ thống - Quản lý nhật ký hệ thống - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhat_ky_he_thong.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem nhật ký hệ thống | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Mã truy vết`, `Xem` tại MH01; MH02, MH03, MH04. |

<a id="pqqt-nhat-ky-dang-nhap" name="pqqt-nhat-ky-dang-nhap"></a>

### 7.21. Quản lý nhật ký đăng nhập

SRS: [Quản lý nhật ký đăng nhập - Quản lý nhật ký đăng nhập - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhat_ky_dang_nhap.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem nhật ký đăng nhập | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc` tại MH01. |
| 2 | Kết xuất Excel nhật ký đăng nhập | ✓ | | |  | - Nguồn: `Kết xuất Excel` tại MH01. |

<a id="pqqt-nhat-ky-loi" name="pqqt-nhat-ky-loi"></a>

### 7.22. Quản lý nhật ký lỗi

SRS: [Quản lý nhật ký lỗi - Quản lý nhật ký lỗi - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhat_ky_loi.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem nhật ký lỗi | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Mã truy vết`, `Xem` tại MH01; MH02. |
| 2 | Kết xuất Excel nhật ký lỗi | ✓ | | |  | - Nguồn: `Kết xuất Excel` tại MH01. |

<a id="pqqt-nhat-ky-tai-khoan" name="pqqt-nhat-ky-tai-khoan"></a>

### 7.23. Quản lý nhật ký quản lý tài khoản

SRS: [Quản lý nhật ký quản lý tài khoản - Quản lý nhật ký quản lý tài khoản - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhat_ky_quan_ly_tai_khoan.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem nhật ký quản lý tài khoản | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem` tại MH01; MH02. |
| 2 | Kết xuất Excel nhật ký quản lý tài khoản | ✓ | | |  | - Nguồn: `Kết xuất Excel` tại MH01. |

<a id="pqqt-lich-su-thay-doi" name="pqqt-lich-su-thay-doi"></a>

### 7.24. Quản lý lịch sử thay đổi

SRS: [Quản lý lịch sử thay đổi - Quản lý lịch sử thay đổi - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_lich_su_thay_doi.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem lịch sử thay đổi | ✓ | | |  | - Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem` tại MH01; MH02. |

## 8. Chức năng ngoài nhóm menu Quản trị hệ thống

<a id="pqqt-doi-soat" name="pqqt-doi-soat"></a>

### 8.1. Quản lý đối soát thanh toán

SRS: [Quản lý đối soát thanh toán - Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md). Menu `Biện pháp bảo đảm` > `Quản lý phí` > `Quản lý đối soát thanh toán`.

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xem chi tiết đối soát | ✓ | | | ✓ | - Toàn hệ thống.<br>- Nguồn: `Tab xử lý`, `Tìm kiếm`, `Xóa bộ lọc`, `Xem chi tiết` tại MH01; MH02. |
| 2 | Xử lý | ✓ | | | ✓ | - Cập nhật hướng xử lý với bản ghi sai lệch hoặc giao dịch chưa xác định.<br>- Nguồn: `Xử lý` tại MH01. |
| 3 | Gửi yêu cầu hoàn tiền | ✓ | | | ✓ | - Nguồn: `Gửi yêu cầu hoàn tiền` tại MH03. |
| 4 | Gửi lại yêu cầu hoàn tiền | ✓ | | | ✓ | - Yêu cầu `Hoàn tiền thất bại` hoặc `Cần xử lý thủ công`.<br>- Nguồn: `Gửi lại yêu cầu hoàn tiền` tại MH01. |
| 5 | Cập nhật xử lý thủ công | ✓ | | | ✓ | - Gồm điều chỉnh `Số tiền đề nghị hoàn`.<br>- Nguồn: `Cập nhật xử lý thủ công`, `Số tiền đề nghị hoàn` tại MH03. |
| 6 | Đóng xử lý | ✓ | | | ✓ | - Nguồn: `Đóng xử lý` tại MH01, MH03. |

<a id="pqqt-hang-doi-email" name="pqqt-hang-doi-email"></a>

### 8.2. Quản lý hàng đợi email

SRS: [Quản lý Hàng đợi Email - Quản lý Hàng đợi Email (Email Queue Manager) - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_hang_doi_email.md).

| STT | Thao tác | QTHT | QTĐV | QTND | KTĐS | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm hàng đợi email | ✓ | | | | - Toàn hệ thống.<br>- Nguồn: `Tìm kiếm`, `Xóa bộ lọc`, `Xem` tại MH01; MH02. |
| 2 | Gửi lại hàng loạt | ✓ | | | | - Nguồn: `Gửi lại hàng loạt` tại MH01. |
| 3 | Gửi lại | ✓ | | | | - Email `Lỗi vĩnh viễn/DLQ`.<br>- Nguồn: `Gửi lại` tại cột Thao tác của MH01. |
| 4 | Cập nhật địa chỉ nhận | ✓ | | | | - Nguồn: `Cập nhật địa chỉ nhận` tại cột Thao tác của MH01; `Lưu` tại MH03. |
| 5 | Kết xuất Excel | ✓ | | | | - Nguồn: `Kết xuất Excel` tại MH01. |

<a id="pqqt-khong-phan-quyen" name="pqqt-khong-phan-quyen"></a>

### 8.3. Chức năng không cần phân quyền chức năng

| STT | Chức năng | Người sử dụng | Ghi chú |
| :-- | :--- | :--- | :--- |
| 1 | [Đăng nhập tài khoản cán bộ - Đăng nhập tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Dang_nhap_can_bo.md) | Mọi tài khoản cán bộ `Đang hoạt động`. | - Sau khi đăng nhập thành công, Hệ thống mở [MH01 - Màn hình Trang chủ - Trang chủ Website Quản trị - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Trang_chu_Website_Quan_tri.md#tcqt-mh01). |
| 2 | [Thông tin cá nhân cán bộ - Thông tin cá nhân cán bộ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Thong_tin_ca_nhan_can_bo.md) | Mọi tài khoản cán bộ đã đăng nhập. | - Chỉ tài khoản của chính người dùng.<br>- SRS đang gắn nhãn [Inference], cần người dùng xác nhận. |
| 3 | [Tác vụ đối soát thanh toán tự động - Tác vụ đối soát thanh toán tự động - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Job_doi_soat_thanh_toan_tu_dong.md) | Hệ thống (tiến trình chạy ngầm). | - [Inference] Lượt chạy thủ công dùng quyền `Chạy ngay tiến trình` tại mục 7.11 STT 5; SRS ghi «màn hình quản lý kết nối», cần xác nhận. |
| 4 | [Danh mục Loại cơ quan và Danh mục Chức vụ - Danh mục Loại cơ quan và Danh mục Chức vụ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Danh%20m%E1%BB%A5c%20Lo%E1%BA%A1i%20c%C6%A1%20quan%20v%C3%A0%20Danh%20m%E1%BB%A5c%20Ch%E1%BB%A9c%20v%E1%BB%A5.md) | Không có màn hình riêng. | - Tài liệu dữ liệu khởi tạo; thao tác trên giá trị danh mục theo mục 7.9. |

## 9. Lưu ý đồng bộ SRS, mockup

| STT | Nội dung | Hiện trạng | Cần cập nhật |
| :-- | :--- | :--- | :--- |
| 1 | Cấp quyền thao tác (loại `THAO_TAC`, cây quyền 4 cấp) | SRS Quản lý chức năng, Quản lý vai trò, Quản lý nhóm người dùng, Quản lý tài khoản cán bộ đã mô tả (đề xuất, chờ đối chiếu Dev). Mockup `quan_ly_chuc_nang.html` chỉ có Loại `MENU`, `API`; mockup `quan_ly_vai_tro_phan_quyen.html`, `quan_ly_nhom_nguoi_dung.html`, `quan_ly_tk_can_bo.html` dùng cây 3 cấp (`permissions_data.js`). | Dev đối chiếu cây quyền thật; bổ sung cấp Thao tác vào mockup và dữ liệu `permissions_data.js`; chụp lại ảnh SRS sau khi sửa mockup. |
| 2 | Phạm vi con dấu | SRS cũ ghi người dùng có vai trò Quản trị hệ thống hoặc Lãnh đạo xem con dấu mọi đơn vị. | Dev kiểm tra theo quyền `Cấu hình con dấu mọi đơn vị` (mục 7.11 STT 8). |
| 3 | Thông báo Loại hồ sơ Xác định cơ quan giải quyết bồi thường | SRS Quản lý danh mục đã đổi câu thông báo thành «Loại hồ sơ "Xác định cơ quan giải quyết bồi thường" chưa áp dụng cho đơn vị [Tên đơn vị].». Mockup `xac_dinh_co_quan_boi_thuong.js` còn câu cũ. | Sửa câu thông báo trên mockup. |
| 4 | Quản lý nội dung (CMS) | Mockup có 7 tab và giả lập vai trò Cán bộ biên tập, Cán bộ duyệt nội dung; SRS chỉ có Slider, Trang chủ và Link liên kết. | Bổ sung SRS và dòng quyền mục 7.1. |
| 5 | Quản lý sao lưu dữ liệu | Menu có trên Dev nhưng chưa có SRS và trang mockup; menu mockup mở trang tạm. Ngày 07/12/2026 đã bổ sung SRS, trang mockup và quyền thao tác (mục 7.13 - 7.24) cho 12 menu Quản trị hệ thống khác dựng theo Dev. | Bổ sung SRS, trang mockup và dòng quyền thao tác. |
| 6 | Quản lý hàng đợi email | Đã đưa vào nhóm menu `Cấu hình` theo menu Dev, đã có trang mockup (07/12/2026). Dev ẩn `Cập nhật địa chỉ nhận` với email `Đã gửi thành công`, SRS vẫn cho mọi email. | BA quyết giữ theo SRS hay theo Dev. |
| 7 | Ma trận phân quyền BTNN | [Ma trận phân quyền - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md) ghi không gồm menu nhóm `Quản trị hệ thống`; mục Vai trò còn ghi Nhóm Lãnh đạo dùng cho phân công. | Thêm link tới tài liệu này; thống nhất câu Nhóm Lãnh đạo theo mục 2. |
| 8 | Menu người ký, con dấu | Mockup tách hạng mục Cấu hình thông tin về người ký và Cấu hình thông tin về con dấu khỏi `Quản lý cấu hình` thành 02 menu riêng trong nhóm menu `Cấu hình` (mục 6 STT 14, 15). Hai menu dùng chung quyền thao tác mục 7.11. Chưa đối chiếu menu trên Dev. | Dev bổ sung 02 menu và khai báo chức năng tại Quản lý chức năng. BA chốt hai menu dùng chung quyền mục 7.11 hay tách quyền riêng. |
