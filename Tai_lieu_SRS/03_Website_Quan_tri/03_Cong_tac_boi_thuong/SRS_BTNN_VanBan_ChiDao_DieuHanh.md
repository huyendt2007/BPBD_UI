#### 4.3.3.32. Văn bản chỉ đạo, điều hành về công tác BTNN

##### 4.3.3.32.1. Mục đích

\- Lưu trữ, tra cứu văn bản chỉ đạo, điều hành về công tác bồi thường nhà nước (BTNN). Chức năng là kho lưu trữ văn bản, không có luồng xử lý/phê duyệt: bản ghi được lưu trực tiếp.

*a. Phân quyền và phạm vi dữ liệu*

Áp dụng [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp). `Đơn vị thực hiện` của bản ghi: khối Trung ương luôn là Bộ Tư pháp; khối Địa phương là Sở Tư pháp của người tạo; hệ thống tự ghi nhận khi thêm mới, không sửa được.

\- Quyền truy cập, quyền thao tác và phạm vi dữ liệu của từng khối theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan).

\- Khối Địa phương, người dùng được xem bản ghi của mọi `Đơn vị thực hiện`: có thêm cột và bộ lọc `Đơn vị thực hiện`.

\- Đơn vị của người dùng không thuộc phạm vi dữ liệu (cả 02 khối): lưới hiển thị 01 dòng căn giữa, in nghiêng "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này.", ẩn phân trang, không hiển thị nút `Thêm mới`; số đếm lọc nhanh bằng 0.

\- Không có quyền Thêm mới: ẩn nút `Thêm mới`. Không có quyền trên bản ghi: thao tác `Sửa`, `Xóa` trên lưới hiển thị mờ, không cho thao tác, tooltip "Không có quyền sửa văn bản này" / "Không có quyền xóa văn bản này"; ẩn nút `Sửa`, `Xóa` trên [MH02 - Màn hình Chi tiết văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh02) (vẫn xem chi tiết được bằng click dòng).

\- Có quyền trên bản ghi: khối Trung ương - người dùng có quyền Sửa, Xóa theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan); khối Địa phương - bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập Website quản trị và được [phân quyền - Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan) truy cập menu tương ứng.

*c. Quy tắc chung*

\- Menu 04 cấp: menu cha cấp 3 "Văn bản chỉ đạo, điều hành" gồm 02 menu con cấp 4. 01 màn hình dùng chung cho 02 menu con, phân biệt bằng tham số `menu` trên đường dẫn:

| Menu | Tham số | Phạm vi văn bản |
| :--- | :--- | :--- |
| Bồi thường nhà nước > Văn bản liên quan đến công tác BTNN > Văn bản chỉ đạo, điều hành > Văn bản chỉ đạo, điều hành do Trung ương ban hành | `?menu=tw` (mặc định khi không có/không hợp lệ) | Văn bản của Chính phủ, Thủ tướng Chính phủ, Bộ Tư pháp, Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước |
| Bồi thường nhà nước > Văn bản liên quan đến công tác BTNN > Văn bản chỉ đạo, điều hành > Văn bản chỉ đạo, điều hành do Địa phương ban hành | `?menu=dp` | Văn bản của UBND cấp tỉnh, Sở Tư pháp |

\- Tiêu đề màn hình, tiêu đề [MH02 - Màn hình Chi tiết văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh02)/[MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03) và tên tệp Excel thay đổi theo khối: "Văn bản chỉ đạo, điều hành do {Trung ương/Địa phương} ban hành".

---

<a id="vbcd-mh01"></a>
##### 4.3.3.32.2. MH01 - Màn hình Danh sách văn bản chỉ đạo, điều hành

###### 4.3.3.32.2.1. Màn hình

![MH01 - Màn hình Danh sách văn bản chỉ đạo, điều hành](images/UC_BTNN_VBCD_MH01_Danh_sach.png)

###### 4.3.3.32.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng theo quy tắc chung. |
| Số, ký hiệu | String(100) | Không | Trống | Control UI: Text input. Placeholder: "Nhập số, ký hiệu...".<br>- Tìm gần đúng, không phân biệt hoa thường. |
| Trích yếu | String(2000) | Không | Trống | Control UI: Text input. Placeholder: "Nhập trích yếu...".<br>- Tìm gần đúng, không phân biệt hoa thường. |
| Đơn vị thực hiện | Tree select | Không | Tất cả | Control UI: Cây đơn vị chọn nhiều (Tree select) theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm theo tên đơn vị (placeholder "Nhập tên đơn vị để tìm kiếm...").<br>- Chỉ hiển thị ở khối Địa phương với người dùng được xem bản ghi của mọi `Đơn vị thực hiện`; đặt sau 02 ô `Số, ký hiệu`, `Trích yếu`.<br>- Cây gồm các Sở Tư pháp và đơn vị trực thuộc (không gồm Bộ Tư pháp); mỗi nút có ô tích, tích nút cha thì tích toàn bộ nút con.<br>- Nút `Tất cả`: bỏ chọn, không lọc; nút `Các Sở Tư pháp`: tích toàn bộ các Sở Tư pháp trong cây.<br>- Chọn 01 đơn vị: ô hiển thị tên đơn vị; chọn từ 02 đơn vị trở lên: "Đã chọn [n] đơn vị".<br>- Lọc bản ghi có `Đơn vị thực hiện` thuộc các đơn vị đã tích. Theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp). |
| Loại văn bản | Enum | Không | Tất cả | Control UI: Combobox. Giá trị theo danh mục Loại văn bản (mục [MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03)). |
| Cơ quan ban hành | String(255) | Không | Trống | Control UI: Text input. Placeholder: "Nhập cơ quan ban hành...".<br>- Tìm gần đúng, không phân biệt hoa thường. |
| Tình trạng hiệu lực | Enum | Không | Tất cả | Control UI: Combobox.<br>- Lọc theo Tình trạng hiệu lực của văn bản.<br>- Gồm `Tất cả` và các giá trị đang hoạt động của Danh mục [DM_61 - Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung). |
| Từ ngày ban hành | Date | Không | Trống | Control UI: Date picker, định dạng `dd/mm/yyyy`, cho phép nhập tay.<br>- Mặc định để trống để hiển thị toàn bộ văn bản (gồm văn bản ban hành đã lâu), như Văn bản quy phạm pháp luật.<br>- Ngày nhập tay sai định dạng hoặc không có thật trên lịch (vd 31/02/2026) không được tự quy đổi sang ngày khác; kiểm tra khi `Tìm kiếm` (chức năng 1). |
| Đến ngày ban hành | Date | Không | Trống | Control UI: Date picker, định dạng `dd/mm/yyyy`, cho phép nhập tay.<br>- `Từ ngày ban hành` ≤ `Đến ngày ban hành` theo [BR-VAL-007]. |
| **II. Lọc nhanh (KPI)** | - | - | Tất cả | Control UI: Nhóm nút dạng badge.<br>Gồm:<br>+ Tất cả (n)<br>+ Mỗi giá trị đang hoạt động của Danh mục [DM_61 - Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung) 01 nút: `[Tên giá trị] (n)`, theo thứ tự trong danh mục<br>- Số đếm tính trên toàn bộ bản ghi trong [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) của người dùng (không phụ thuộc bộ lọc).<br>- Click nút: kết hợp điều kiện Tình trạng với bộ lọc hiện hành, đưa về Trang 1. |
| **III. Bảng danh sách** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Sắp xếp mặc định: Ngày ban hành giảm dần.<br>- Không có dữ liệu: 01 dòng căn giữa toàn bộ chiều rộng bảng, in nghiêng, nội dung [MSG-INF-SYS-001]; ẩn phân trang. |
| STT | Integer | - | - | Chỉ đọc, đánh số theo trang. |
| Số, ký hiệu | String | - | - | Chỉ đọc. Cho phép sắp xếp. |
| Trích yếu | String | - | - | Chỉ đọc. Cho phép sắp xếp. |
| Loại văn bản | String | - | - | Chỉ đọc. Cho phép sắp xếp. |
| Cơ quan ban hành | String | - | - | Chỉ đọc. Cho phép sắp xếp. |
| Ngày ban hành | Date | - | - | Chỉ đọc, `dd/mm/yyyy`. Cho phép sắp xếp (theo giá trị ngày). |
| Ngày có hiệu lực | Date | - | - | Chỉ đọc, `dd/mm/yyyy`; trống thì để trống. Cho phép sắp xếp (theo giá trị ngày). Thứ tự cột thống nhất với [MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_HoTroTuLieu_VBQPPL.md#vbqppl-mh01). |
| Cán bộ xử lý | String(255) | - | Theo bản ghi | Chỉ đọc. Họ và tên cán bộ đã thêm mới bản ghi (người tạo); hệ thống tự ghi nhận khi Thêm mới, không sửa được. Cho phép sắp xếp.<br>- Hiển thị với mọi người dùng, ở cả 02 khối. |
| Đơn vị thực hiện | String(255) | - | Theo bản ghi | Chỉ đọc. Cơ quan của `Cán bộ xử lý`: Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước (đơn vị công tác thuộc Cục), Bộ Tư pháp (đơn vị công tác thuộc Bộ Tư pháp, ngoài Cục) hoặc Sở Tư pháp của người tạo; hệ thống tự ghi nhận khi Thêm mới, không sửa được; đặt ngay sau cột `Cán bộ xử lý`. Cho phép sắp xếp.<br>- Khối Trung ương: hiển thị với mọi người dùng (văn bản dùng chung toàn quốc).<br>- Khối Địa phương: chỉ hiển thị với người dùng được xem bản ghi của mọi `Đơn vị thực hiện`, theo Quy tắc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp). |
| Tình trạng | Enum | - | - | Control UI: Badge.<br>- Chỉ đọc.<br>- Danh mục [DM_61 - Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung); hiển thị tên giá trị hiện hành của bản ghi.<br>- Màu badge theo quy tắc tại Danh mục Tình trạng hiệu lực [DM_61]. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi có quyền trên bản ghi (mục a); trường hợp khác hiển thị mờ, tooltip "Không có quyền sửa văn bản này".<br>+ Xóa: chỉ cho phép thao tác khi có quyền trên bản ghi (mục a); trường hợp khác hiển thị mờ, tooltip "Không có quyền xóa văn bản này".<br>- Không có thao tác Xem chi tiết: xem chi tiết bằng click dòng. |
| Phân trang | - | - | 20 | Số bản ghi/trang: 10, 20, 50, 100. Hiển thị "Hiển thị x - y của n bản ghi". |

###### 4.3.3.32.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Kiểm tra khoảng Ngày ban hành và xử lý: |
| | | | **TH1 - Ngày không hợp lệ**: `Từ ngày ban hành`/`Đến ngày ban hành` sai định dạng `dd/mm/yyyy` hoặc không có thật trên lịch: viền đỏ ô lỗi, hiển thị [MSG-ERR-BTNN-HTTL-004] dưới ô; không thực hiện lọc, giữ nguyên kết quả đang hiển thị. |
| | | | **TH2 - Từ ngày > Đến ngày** ([BR-VAL-007]): viền đỏ 02 ô, hiển thị [MSG-ERR-VAL-007] dưới ô `Từ ngày ban hành`; không thực hiện lọc, giữ nguyên kết quả đang hiển thị. |
| | | | **TH3 - Hợp lệ**: Xóa thông báo lỗi; lọc danh sách theo đồng thời các tiêu chí đã nhập/chọn (kết hợp lọc nhanh KPI đang chọn), đưa về Trang 1. Ngày ban hành nằm trong khoảng [Từ ngày; Đến ngày] (bao gồm hai đầu mút). |
| 2 | Xóa bộ lọc | Button | Xóa các tiêu chí về mặc định (khoảng ngày để trống, bộ lọc `Đơn vị thực hiện` về Tất cả), xóa thông báo lỗi ngày, đặt lọc nhanh về `Tất cả` và tải lại danh sách. |
| 3 | Thêm mới | Button | Chỉ hiển thị khi có quyền (mục a). Mở [MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03) ở chế độ Thêm mới. |
| 4 | Kết xuất Excel | Button | Kết xuất theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: toàn bộ bản ghi thỏa bộ lọc đã áp dụng (lần `Tìm kiếm` hợp lệ gần nhất), lọc nhanh và thứ tự sắp xếp hiện tại, không giới hạn theo trang.<br>- Tiêu đề: "DANH SÁCH VĂN BẢN CHỈ ĐẠO, ĐIỀU HÀNH DO {TRUNG ƯƠNG/ĐỊA PHƯƠNG} BAN HÀNH"; dòng phụ: "Ngày ban hành: Từ ngày ... đến ngày ..." (khi có lọc ngày) hoặc "Thời điểm xuất: dd/mm/yyyy hh:mm"; khi có chọn bộ lọc `Đơn vị thực hiện`: thêm dòng "Đơn vị thực hiện: {các đơn vị đã chọn, ngăn cách dấu ;}"; dòng cuối: "Xuất ngày ... bởi {người dùng}".<br>- Cột: STT, Số, ký hiệu, Trích yếu, Loại văn bản, Cơ quan ban hành, Ngày ban hành, Ngày có hiệu lực, Người ký, Cán bộ xử lý, Đơn vị thực hiện (chỉ khi cột hiển thị trên lưới), Tình trạng hiệu lực.<br>- Tên tệp: `yyyyMMdd_Van_ban_chi_dao_dieu_hanh_{Trung_uong/Dia_phuong}.xlsx`.<br>**TH1 - Không có dữ liệu**: Thông báo [MSG-WRN-SYS-001], không tải tệp.<br>**TH2 - Có dữ liệu**: Tải tệp, thông báo [MSG-SUC-SYS-005]. |
| 5 | Sắp xếp cột | Header cột | Chọn lại cột đang sắp xếp: đảo chiều; chọn cột khác: sắp xếp tăng dần theo cột đó. |
| 6 | Xem chi tiết | Row click | Click dòng: mở [MH02 - Màn hình Chi tiết văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh02). |
| 7 | Sửa | Icon button | Chỉ cho phép thao tác khi có quyền trên bản ghi (mục a); trường hợp khác hiển thị mờ. Mở [MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03) ở chế độ Sửa với dữ liệu bản ghi. |
| 8 | Xóa | Icon button | Chỉ cho phép thao tác khi có quyền trên bản ghi (mục a); trường hợp khác hiển thị mờ. Mở [Popup Xác nhận - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-popup-xac-nhan). Xóa theo [BR-DEL-001]. |
| 9 | Phân trang | Pagination | Trang đầu, trang trước, số trang, trang sau, trang cuối; đổi số bản ghi/trang đưa về Trang 1. |

---

<a id="vbcd-mh02"></a>
##### 4.3.3.32.3. MH02 - Màn hình Chi tiết văn bản

###### 4.3.3.32.3.1. Màn hình

![MH02 - Màn hình Chi tiết văn bản](images/UC_BTNN_VBCD_MH02_Chi_tiet.png)

###### 4.3.3.32.3.2. Mô tả thông tin trên màn hình

\- Tiêu đề: "Chi tiết Văn bản chỉ đạo, điều hành do {Trung ương/Địa phương} ban hành". Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại như MH01. Dạng trang (không phải popup), hiển thị như [MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03).

\- Hiển thị toàn bộ trường của [MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03) ở chế độ chỉ đọc: ẩn dấu `*`; `Tình trạng hiệu lực` hiển thị dạng badge.

###### 4.3.3.32.3.1. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin văn bản** | - | - | - | Các trường như [MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03) mục I, chỉ đọc. |
| **II. Tài liệu đính kèm** | Table | - | Theo bản ghi | Control UI: Bảng chuẩn Tài liệu đính kèm BTNN ([BR-FILE-014]), chế độ xem: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- File đính kèm: tên tệp; dòng không có tệp hiển thị "--".<br>- Thao tác: `Xem file`, `Tải file`; chỉ hiển thị khi dòng có tệp, dòng không có tệp hiển thị "--".<br>- Bảng rỗng: không hiển thị khối. |
| Cán bộ xử lý | String(255) | - | Theo bản ghi | Chỉ đọc. Người tạo bản ghi. Hiển thị dưới bảng Tài liệu đính kèm, trên Lịch sử cập nhật. |
| Đơn vị thực hiện | String(255) | - | Theo bản ghi | Chỉ đọc. Cơ quan của Cán bộ xử lý, như cột `Đơn vị thực hiện` tại [MH01 - Màn hình Danh sách văn bản chỉ đạo, điều hành - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh01). |
| Người cập nhật, thời điểm cập nhật | String | - | Theo bản ghi | Chỉ đọc. Dạng `{Họ tên} - hh:mm dd/mm/yyyy`: lần Thêm mới hoặc lần Sửa có thay đổi gần nhất. |
| **III. Lịch sử cập nhật** | Table | - | Theo bản ghi | Control UI: Bảng chỉ đọc ở cuối màn hình; tiêu đề khối `Lịch sử cập nhật` có icon đồng hồ phía trước.<br>- 04 cột: `Thời gian` (`dd/mm/yyyy hh:mm`), `Người thực hiện` (họ tên), `Thao tác` (`Cập nhật thông tin`), `Nội dung xử lý`; mới nhất ở trên.<br>- Ghi nhận khi Sửa có thay đổi ([MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03) TH6): mỗi trường thay đổi 01 dòng "{Tên trường}: {giá trị cũ} → {giá trị mới}" (giá trị rỗng ghi "(trống)"); tài liệu đính kèm: "Tài liệu đính kèm: thêm/xóa {Tên tài liệu} ({tên tệp})".<br>- Thêm mới không ghi; Sửa không có thay đổi không ghi.<br>- Chưa có lịch sử: không hiển thị khối. |

###### 4.3.3.32.3.2. Chức năng trên màn hình

###### 4.3.3.32.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file | Icon button | Chỉ hiển thị khi dòng có tệp. Mở tệp tại tab trình duyệt mới. |
| 2 | Tải file | Icon button | Chỉ hiển thị khi dòng có tệp. Tải tệp về máy. |
| 3 | Sửa | Button | Chỉ hiển thị khi có quyền trên bản ghi (mục a). Chuyển sang [MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03) chế độ Sửa. |
| 4 | Xóa | Button | Chỉ hiển thị khi có quyền trên bản ghi (mục a). Đóng màn hình chi tiết, mở [Popup Xác nhận - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-popup-xac-nhan). Xóa theo [BR-DEL-001]. |
| 5 | Đóng | Button | Đóng màn hình, quay lại [MH01 - Màn hình Danh sách văn bản chỉ đạo, điều hành - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh01). |

---

<a id="vbcd-mh03"></a>
##### 4.3.3.32.4. MH03 - Màn hình Thêm mới/Sửa văn bản

###### 4.3.3.32.4.1. Màn hình

![MH03 - Màn hình Thêm mới/Sửa văn bản](images/UC_BTNN_VBCD_MH03_Them_moi_sua.png)

###### 4.3.3.32.4.2. Mô tả thông tin trên màn hình

\- Tiêu đề: "Thêm mới/Sửa Văn bản chỉ đạo, điều hành do {Trung ương/Địa phương} ban hành". Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại như MH01. Dạng trang (không phải popup): khi mở, ẩn danh sách [MH01 - Màn hình Danh sách văn bản chỉ đạo, điều hành - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh01), form hiển thị rộng hết trang ngay dưới khối tiêu đề màn hình; đóng form thì quay lại danh sách. Các popup xác nhận/cảnh báo vẫn giữ dạng popup.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin văn bản** | | | | |
| Số, ký hiệu | String(100) | Có | Trống | Control UI: Text input. |
| Loại văn bản | Enum | Có | -- Lựa chọn -- | Control UI: Combobox. Gồm: Chiến lược, chính sách; Kế hoạch; Quyết định; Chỉ thị; Công văn chỉ đạo; Thông báo kết luận; Khác.<br>- "Chiến lược, chính sách" là 01 loại văn bản (khách hàng chốt 02/11/2026). |
| Cơ quan ban hành | String(255) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập cơ quan ban hành".<br>- Nhập tên cơ quan ban hành văn bản; tối đa 255 ký tự.<br>- Thống nhất cách nhập giữa Văn bản quy phạm pháp luật và Văn bản chỉ đạo, điều hành (người dùng chốt 10/11/2026). |
| Ngày ban hành | Date | Có | Trống | Control UI: Date picker `dd/mm/yyyy`, cho phép nhập tay; không chọn được ngày sau ngày hiện tại. |
| Ngày có hiệu lực | Date | Không | Trống | Control UI: Date picker `dd/mm/yyyy`, cho phép nhập tay. |
| Người ký | String(100) | Không | Trống | Control UI: Text input. |
| Tình trạng hiệu lực | Enum | Có | Còn hiệu lực | Control UI: Combobox.<br>- Danh mục [DM_61 - Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung).<br>- Chọn Tình trạng hiệu lực của văn bản.<br>- Chỉ gồm giá trị đang hoạt động; khi Sửa bản ghi có giá trị đã Ngừng hoạt động: vẫn hiển thị giá trị đó. |
| Trích yếu | Text(2000) | Có | Trống | Control UI: Textarea (3 dòng, cho phép kéo giãn dọc). |
| Tóm tắt nội dung | Text(2000) | Không | Trống | Control UI: Textarea (3 dòng, cho phép kéo giãn dọc).<br>- Tóm tắt nội dung chính của văn bản; tối đa 2000 ký tự.<br>- Thống nhất với trường `Tóm tắt nội dung` tại Văn bản quy phạm pháp luật (thay trường `Ghi chú`, người dùng chốt 05/11/2026). |
| **II. Tài liệu đính kèm** | | | | |
| Tài liệu đính kèm | Table | Có | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Bắt buộc tối thiểu 01 dòng đủ `Tên tài liệu, văn bản` và tệp; dòng đã nhập phải đủ Tên + tệp; dòng trống không lưu.<br>- Quy tắc tệp theo [BR-FILE-014]: định dạng `.pdf`, `.doc`, `.docx`, `.jpg`, `.jpeg`, `.png`; tối đa 50MB/tệp; tối đa 10 tài liệu.<br>- `Tên tài liệu, văn bản` tối đa 500 ký tự; khi tải tệp mà Tên đang trống, hệ thống điền sẵn tên tệp (bỏ đuôi).<br>- Dòng đã có tệp: cột `File đính kèm` hiển thị tên tệp + dung lượng.<br>- Áp dụng [BR-FILE-014]. |

###### 4.3.3.32.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu thông tin | Button | Kiểm tra dữ liệu và xử lý: |
| | | | **TH1 - Bỏ trống trường bắt buộc** ([BR-VAL-001]): Viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] dưới từng ô (với bảng Tài liệu đính kèm: dưới ô Tên/nút `Tải file` của dòng lỗi), cuộn và focus vào ô lỗi đầu tiên. |
| | | | **TH2 - Ngày ban hành không hợp lệ**: Sai định dạng hoặc không có thật trên lịch: [MSG-ERR-BTNN-HTTL-004]; lớn hơn ngày hiện tại: [MSG-ERR-VAL-008]. Hiển thị dưới ô, không lưu. |
| | | | **TH3 - Ngày có hiệu lực không hợp lệ**: Sai định dạng hoặc không có thật trên lịch: [MSG-ERR-BTNN-HTTL-004]; nhỏ hơn Ngày ban hành: [MSG-ERR-BTNN-HTTL-005]. |
| | | | **TH4 - Trùng văn bản (cảnh báo, không chặn)**: Trong cùng đơn vị của bản ghi đã có bản ghi khác (chưa xóa) trùng `Số, ký hiệu` (bỏ khoảng trắng thừa, không phân biệt hoa thường) và `Ngày ban hành`. Hệ thống mở [Popup Xác nhận - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-popup-xac-nhan) "Cảnh báo trùng văn bản" với nội dung [MSG-WRN-BTNN-HTTL-001]: "Văn bản số "{Số}" ban hành ngày {Ngày} đã tồn tại:" kèm danh sách trích yếu bản ghi trùng, "Bạn có muốn tiếp tục lưu không?". `Tiếp tục lưu`: lưu như TH5/TH6; `Hủy bỏ`: quay lại form. Chế độ Sửa bỏ qua chính bản ghi đang sửa. |
| | | | **TH5 - Hợp lệ - Thêm mới**: Lưu bản ghi (`Đơn vị thực hiện` = Bộ Tư pháp với khối Trung ương; Sở Tư pháp của người dùng với khối Địa phương), ghi nhận người cập nhật, thời điểm cập nhật (`hh:mm dd/mm/yyyy`); không ghi Lịch sử cập nhật. Đóng màn hình form, quay lại và tải lại danh sách, thông báo [MSG-SUC-BTNN-HTTL-004]. |
| | | | **TH6 - Hợp lệ - Sửa**: Cập nhật bản ghi. Có thay đổi (trường thông tin hoặc tài liệu đính kèm thêm/xóa): cập nhật người cập nhật, thời điểm cập nhật (`hh:mm dd/mm/yyyy`) và ghi 01 dòng Lịch sử cập nhật ([MH02 - Màn hình Chi tiết văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh02) mục III); không có thay đổi: không ghi lịch sử. Thông báo [MSG-SUC-BTNN-HTTL-005]. |
| 2 | Tải file | Button | Chọn 01 tệp cho dòng tài liệu, kiểm tra theo [BR-FILE-014]:<br>- Sai định dạng (ngoài `.pdf`, `.doc`, `.docx`, `.jpg`, `.jpeg`, `.png`): hiển thị [MSG-ERR-FILE-007] dưới nút `Tải file`, viền đỏ, không nhận tệp.<br>- Vượt 50MB: hiển thị [MSG-ERR-FILE-006] dưới nút `Tải file`, viền đỏ, không nhận tệp.<br>- Hợp lệ: dòng hiển thị tên tệp + dung lượng; Tên tài liệu đang trống thì điền sẵn tên tệp (bỏ đuôi). |
| 3 | Thêm tài liệu | Button | Thêm 01 dòng trống cuối bảng.<br>- Bảng đã có 10 dòng: không thêm dòng, thông báo (Toast) [MSG-ERR-BTNN-HTTL-003] |
| 4 | Xem file | Icon button | Chỉ cho phép thao tác khi dòng đã có tệp; trường hợp khác hiển thị mờ. Mở tệp của dòng tại tab trình duyệt mới. |
| 5 | Xóa | Icon button | Xóa ngay dòng tài liệu khỏi bảng, không hỏi xác nhận (chưa lưu cho đến khi `Lưu thông tin`); không thuộc [BR-DEL-001]. |
| 6 | Hủy / Đóng (X) | Button | Đóng màn hình form, không lưu, quay lại [MH01 - Màn hình Danh sách văn bản chỉ đạo, điều hành - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh01). |

---

<a id="vbcd-popup-xac-nhan"></a>
##### 4.3.3.32.5. Popup Xác nhận

###### 4.3.3.32.5.1. Màn hình

![Popup Xác nhận xóa văn bản](images/UC_BTNN_VBCD_POPUP_Xac_nhan_xoa.png)

###### 4.3.3.32.5.2. Mô tả thông tin trên màn hình

| Trường hợp | Tiêu đề | Nội dung | Nút |
| :--- | :--- | :--- | :--- |
| Xóa văn bản | Xác nhận xóa | [MSG-CFM-SYS-001], [Tên bản ghi] = `Số, ký hiệu`: "Bạn có chắc chắn muốn xóa bản ghi {Số, ký hiệu} không?" | `Đồng ý` (nút đỏ): Xóa theo [BR-DEL-001] - không xóa vật lý, lưu `Đã xóa`, `Người xóa` (tài khoản thực hiện), `Thời điểm xóa` (`hh:mm dd/mm/yyyy`); tài liệu đính kèm, lịch sử cập nhật giữ nguyên; bản ghi đã xóa không hiển thị trên danh sách, tìm kiếm, Kết xuất Excel, không tính lọc nhanh, không xét trùng. Tải lại danh sách, thông báo [MSG-SUC-BTNN-HTTL-008]. `Hủy bỏ`/X: đóng popup. |
| Cảnh báo trùng | Cảnh báo trùng văn bản | Như [MH03 - Màn hình Thêm mới/Sửa văn bản - Văn bản chỉ đạo, điều hành về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#vbcd-mh03) TH4 | `Tiếp tục lưu` / `Hủy bỏ` |

###### 4.3.3.32.5.3. Chức năng trên màn hình

- Theo cột `Nút` của bảng tại Mô tả thông tin trên màn hình.

---

##### 4.3.3.32.6. Ghi chú

\- Danh mục Loại văn bản theo khách hàng chốt 02/11/2026: "Chiến lược, chính sách" là 01 loại văn bản.

\- Thông điệp dùng chung với Văn bản quy phạm pháp luật: [MSG-ERR-BTNN-HTTL-003], [MSG-ERR-BTNN-HTTL-004], [MSG-ERR-BTNN-HTTL-005].

\- Mockup xuất Excel đuôi `.xls` (bảng HTML); hệ thống thật xuất `.xlsx` theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel).
