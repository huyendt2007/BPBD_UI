#### 4.3.3.33. Tập huấn, bồi dưỡng về công tác BTNN

##### 4.3.3.33.1. Mục đích

\- Menu: Bồi thường nhà nước > Nghiệp vụ quản lý nhà nước về công tác BTNN > Tập huấn, bồi dưỡng.

\- Lập kế hoạch, theo dõi tiến độ và ghi nhận kết quả các hoạt động tập huấn, hội nghị, hội thảo, tọa đàm về công tác bồi thường nhà nước.

*a. Phân quyền*

\- Quyền truy cập và quyền thao tác của người dùng theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).

\- Phạm vi dữ liệu theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập Website quản trị và được [phân quyền - Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn) truy cập menu.

*c. Quy tắc chung*

- Bản BTNN chỉ sử dụng nội dung tập huấn, hội nghị, hội thảo, tọa đàm; thanh tab và các tab "Nghiên cứu khoa học", "Nội dung khác liên quan" của bản BPBĐ được ẩn, không thuộc phạm vi chức năng này.
- Hồ sơ được lưu thẳng, không có Lưu nháp; khi thêm mới hệ thống gán Trạng thái thực hiện "Chưa thực hiện".
- Đơn vị thực hiện của hồ sơ: Sở Tư pháp của người tạo.
- Cán bộ xử lý của hồ sơ: người tạo; hệ thống tự ghi khi thêm mới, không sửa được.
- Các thao tác theo trạng thái dưới đây chỉ áp dụng khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ; trường hợp khác mọi icon thao tác hiển thị mờ, [MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-xem-chi-tiet) chỉ có nút `Đóng`.
- `Trạng thái thực hiện` "Chưa thực hiện", "Đang thực hiện" do người dùng chọn tại form Sửa; "Hoàn thành" chỉ thực hiện qua icon/nút `Hoàn thành` ([Popup Xác nhận hoàn thành - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-popup-hoan-thanh)). Thao tác được phép theo trạng thái:
  + Chưa thực hiện: `Sửa`, `Xóa`.
  + Đang thực hiện: `Sửa`, `Hoàn thành` (khi đã đủ kết quả).
  + Hoàn thành (trạng thái kết thúc): chỉ xem chi tiết, không được sửa, hoàn thành, xóa.
- Click dòng hoặc `Mã kế hoạch` trên lưới mở [MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-xem-chi-tiet) (chỉ xem) với mọi trạng thái; chân màn hình [MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-xem-chi-tiet) hiển thị đúng các thao tác đang sáng trên lưới của bản ghi.
- Mỗi lần Lưu thông tin (thêm mới, sửa, cập nhật kết quả, đổi trạng thái thực hiện) hệ thống ghi 01 dòng Lịch sử xử lý.
- Mockup còn các điểm chưa hoàn thiện, cần thống nhất khi triển khai:
  + Chưa kiểm tra `Đến ngày` lớn hơn hoặc bằng `Từ ngày` của thời gian dự kiến, thời gian thực tế trên form.
  + Kết xuất Excel mới ở mức thông báo.

<a id="th-trang-thai"></a>
**Trạng thái thực hiện**

| Trạng thái | Badge | Ghi chú |
| :--- | :--- | :--- |
| Chưa thực hiện | Xám | Giá trị gán tự động khi thêm mới.<br>- Thao tác: `Sửa`, `Xóa`; `Hoàn thành` mờ. |
| Đang thực hiện | Xanh dương | Hiển thị các trường kết quả để nhập dần (không bắt buộc).<br>- Thao tác: `Sửa`, `Hoàn thành` (khi đã đủ kết quả); `Xóa` mờ. |
| Hoàn thành | Xanh lá | Chỉ chuyển qua icon/nút `Hoàn thành` khi đã đủ kết quả, không chọn tay tại form.<br>- Trạng thái kết thúc: chỉ xem, mọi icon thao tác mờ. |

---

<a id="th-mh01"></a>
##### 4.3.3.33.3. MH01 - Màn hình Danh sách tập huấn, bồi dưỡng

###### 4.3.3.33.3.1. Màn hình

![MH01 - Màn hình Danh sách tập huấn, bồi dưỡng](images/UC_BTNN_TH_MH01_Danh_sach_ke_hoach.png)

![MH01 - Màn hình Danh sách tập huấn, bồi dưỡng (người dùng xem bản ghi của mọi Đơn vị thực hiện)](images/UC_BTNN_TH_MH01_Danh_sach_ke_hoach_BTP.png)

###### 4.3.3.33.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label "Tập huấn, bồi dưỡng". |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối tiêu đề "Bộ lọc tìm kiếm". |
| Mã kế hoạch | String | Không | Trống | Control UI: Text input. Placeholder: "Ví dụ: KH-TH-2026-0001".<br>- Tìm gần đúng, không phân biệt hoa thường. |
| Tên kế hoạch | String(250) | Không | Trống | Control UI: Text input. Placeholder: "Nhập từ khóa tên kế hoạch...".<br>- Tìm gần đúng, không phân biệt hoa thường. |
| Đơn vị thực hiện | List | Không | Tất cả | Control UI: Tree select chọn nhiều, có ô tìm kiếm theo tên đơn vị.<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Cây gồm các Sở Tư pháp và đơn vị trực thuộc theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01).<br>- Tích nút cha: tích toàn bộ nút con.<br>- "Tất cả": bỏ chọn, không lọc.<br>- Nút chọn nhanh "Các Sở Tư pháp": tích toàn bộ các Sở Tư pháp trong cây.<br>- Lọc hồ sơ có Đơn vị thực hiện hoặc đơn vị công tác của người tạo thuộc các đơn vị đã chọn. |
| Phân loại hoạt động | Enum | Không | Tất cả | Control UI: Combobox.<br>- Gồm: Tập huấn, Hội nghị, Hội thảo, Tọa đàm. |
| Trạng thái | Enum | Không | Tất cả | Control UI: Combobox.<br>- Gồm: Chưa thực hiện, Đang thực hiện, Hoàn thành. |
| Từ ngày | Date | Không | Trống | Control UI: DatePicker. Placeholder: "dd/mm/yyyy".<br>- Lọc theo `Thời gian dự kiến tổ chức`. |
| Đến ngày | Date | Không | Trống | Control UI: DatePicker. Placeholder: "dd/mm/yyyy".<br>- Lọc theo `Thời gian dự kiến tổ chức`.<br>- Không được nhỏ hơn `Từ ngày`. |
| **II. Danh sách** | - | - | 10 bản ghi/trang | Control UI: Data grid, không có tiêu đề khối.<br>- Click dòng mở [MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-xem-chi-tiet).<br>- Không có dữ liệu: 01 dòng "Không tìm thấy kế hoạch phù hợp.", ẩn phân trang.<br>- Đơn vị của người dùng không thuộc phạm vi dữ liệu: 01 dòng "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này.", ẩn phân trang. |
| STT | Integer | - | - | Control UI: Label.<br>- Đánh số theo trang. |
| Mã kế hoạch | String | - | - | Control UI: Link.<br>- Click mở [MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-xem-chi-tiet). |
| Tên kế hoạch | String | - | - | Control UI: Label in đậm.<br>- Dài hơn 80 ký tự thì cắt hiển thị 77 ký tự + "...", tooltip hiển thị đầy đủ. |
| Phân loại | Enum | - | - | Control UI: Label. |
| Thời gian dự kiến | String | - | - | Control UI: Label `Từ ngày - Đến ngày` (`dd/mm/yyyy`). |
| Hình thức | Enum | - | - | Control UI: Label Trực tiếp/Trực tuyến. |
| Kinh phí dự kiến | Number | - | - | Control UI: Label định dạng số Việt Nam + " đ".<br>- Trống hiển thị "-". |
| Cán bộ xử lý | String | - | - | Control UI: Label họ tên người tạo hồ sơ.<br>- Hiển thị với mọi người dùng. |
| Đơn vị thực hiện | String | - | - | Control UI: Label tên Sở Tư pháp của người tạo.<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn). |
| Trạng thái | Enum | - | - | Control UI: Badge theo [Trạng thái thực hiện - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-trang-thai). |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ và Trạng thái thực hiện là "Chưa thực hiện" hoặc "Đang thực hiện"; trường hợp khác hiển thị mờ.<br>+ Hoàn thành: chỉ cho phép thao tác khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ, Trạng thái thực hiện là "Đang thực hiện" và đã đủ kết quả; trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ và Trạng thái thực hiện là "Chưa thực hiện"; trường hợp khác hiển thị mờ. |
| Phân trang | - | - | 10 | Control UI: Pagination "Đang hiển thị x–y trong tổng số n kế hoạch".<br>- Số bản ghi/trang: 10, 20, 50, 100.<br>- Nút Trang đầu, ◀, số trang, ▶, Trang cuối. |

###### 4.3.3.33.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Hệ thống lọc đồng thời theo các tiêu chí, đưa về Trang 1.<br>- `Từ ngày`, `Đến ngày`: hồ sơ thỏa khi khoảng `Thời gian dự kiến tổ chức` giao với khoảng lọc; hồ sơ chỉ có 01 ngày dự kiến thì so ngày đó; nhập 01 đầu thì lọc 01 phía.<br>- `Đến ngày` nhỏ hơn `Từ ngày`: hiển thị [MSG-ERR-VAL-007], không lọc. |
| 2 | Xóa bộ lọc | Button | Hệ thống xóa các tiêu chí (gồm `Từ ngày`, `Đến ngày`), hiển thị lại toàn bộ danh sách từ Trang 1, thông báo "Đã thiết lập lại bộ lọc." |
| 3 | Thêm mới | Button | Control UI: Button.<br>- Chỉ hiển thị khi người dùng có quyền nhập liệu theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Hệ thống ẩn bộ lọc và danh sách, mở [MH02 - Màn hình Thêm mới/Sửa tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-mh02) chế độ Thêm mới. |
| 4 | Kết xuất Excel | Button | Hệ thống kết xuất danh sách tập huấn, bồi dưỡng ra Excel theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel).<br>- Toàn bộ bản ghi thỏa bộ lọc, các cột của lưới trừ `Thao tác`.<br>- Mockup chỉ hiển thị thông báo. |
| 5 | Xem chi tiết (click dòng / Mã kế hoạch) | Row click / Link | Hệ thống ẩn bộ lọc và danh sách, mở [MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-xem-chi-tiet) với dữ liệu bản ghi. |
| 6 | Sửa | Icon button | Hệ thống mở [MH02 - Màn hình Thêm mới/Sửa tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-mh02) chế độ Sửa với dữ liệu bản ghi.<br>- Chỉ thao tác được khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ và Trạng thái thực hiện khác "Hoàn thành".<br>- Hồ sơ có Đơn vị thực hiện khác đơn vị của người dùng: icon hiển thị mờ, không cho click.<br>- Hồ sơ "Hoàn thành": icon hiển thị mờ, không cho click, tooltip "Hồ sơ đã Hoàn thành, không được sửa". |
| 7 | Hoàn thành | Icon button | Hệ thống mở [Popup Xác nhận hoàn thành - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-popup-hoan-thanh).<br>- Chỉ thao tác được khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ, Trạng thái thực hiện là "Đang thực hiện" và đã đủ kết quả: `Số lượng đại biểu tham dự thực tế` (khác 0), `Đánh giá kết quả`, `Thành phần tham dự chính`, `Báo cáo tổng kết kết quả`, tối thiểu 01 dòng `Tài liệu kết quả đính kèm` có file.<br>- "Đang thực hiện" chưa đủ kết quả: icon hiển thị mờ, không cho click, tooltip "Cần cập nhật đầy đủ kết quả trước khi hoàn thành".<br>- "Chưa thực hiện", "Hoàn thành": icon hiển thị mờ, không cho click.<br>- Hồ sơ có Đơn vị thực hiện khác đơn vị của người dùng: icon hiển thị mờ, không cho click. |
| 8 | Xóa | Icon button | Hệ thống mở [Popup Xác nhận xóa - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-popup-xoa).<br>- Chỉ thao tác được khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ và Trạng thái thực hiện là "Chưa thực hiện".<br>- Hồ sơ có Đơn vị thực hiện khác đơn vị của người dùng: icon hiển thị mờ, không cho click.<br>- Hồ sơ "Đang thực hiện": icon hiển thị mờ, không cho click, tooltip "Hồ sơ Đang thực hiện, không được xóa".<br>- Hồ sơ "Hoàn thành": icon hiển thị mờ, không cho click, tooltip "Hồ sơ đã Hoàn thành, không được xóa". |
| 9 | Phân trang | Pagination | Hệ thống chuyển trang; đổi số bản ghi/trang đưa về Trang 1. |

---

<a id="th-mh02"></a>
##### 4.3.3.33.4. MH02 - Màn hình Thêm mới/Sửa tập huấn, bồi dưỡng

###### 4.3.3.33.4.1. Màn hình

![MH02 - Màn hình Thêm mới tập huấn, bồi dưỡng](images/UC_BTNN_TH_MH02_Tao_moi_ke_hoach.png)

![MH02 - Màn hình Sửa tập huấn, bồi dưỡng (Trạng thái thực hiện Đang thực hiện)](images/UC_BTNN_TH_MH02_Cap_nhat_ke_hoach.png)

###### 4.3.3.33.4.2. Mô tả thông tin trên màn hình

\- Hiển thị thay thế khu vực danh sách (không phải popup).

\- Chế độ Thêm mới: hiển thị khối `Thông tin kế hoạch ban đầu`, `Tài liệu đính kèm`, `Lịch sử xử lý`. Chế độ Sửa: hiển thị thêm khối `Kết quả, tiến độ thực tế`.

\- Chỉ người dùng có quyền nhập liệu theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn) mở được chế độ Thêm mới; chế độ Sửa chỉ mở được với hồ sơ có Đơn vị thực hiện là đơn vị của người dùng và Trạng thái thực hiện khác "Hoàn thành".

\- Các ô ngày tự định dạng `dd/mm/yyyy` khi nhập (chỉ nhận chữ số, tối đa 8 số).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề form | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Thêm mới: "Thêm mới Tập huấn, bồi dưỡng".<br>- Sửa: "Sửa Tập huấn, bồi dưỡng".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **Thông tin kế hoạch ban đầu** | - | - | - | Control UI: Khối có khung và tiêu đề riêng; lưới 03 cột. |
| Mã kế hoạch | String | Có | Tự sinh | Control UI: Text (read-only).<br>- Định dạng `KH-TH-{yyyy}-{số thứ tự 4 chữ số}`. |
| Tên kế hoạch | String(250) | Có | Trống | Control UI: Text input. Placeholder: "Nhập tên kế hoạch...". |
| Phân loại hoạt động | Enum | Có | Trống | Control UI: Combobox. Placeholder: "-- Chọn phân loại --".<br>- Gồm: Tập huấn, Hội nghị, Hội thảo, Tọa đàm. |
| Đơn vị chủ trì | Enum | Có | Trống | Control UI: Combobox. Placeholder: "-- Chọn đơn vị --".<br>- Gồm: đơn vị của người dùng (`Đơn vị thực hiện`) và các đơn vị trực thuộc theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01). |
| Đơn vị phối hợp | String | Không | Trống | Control UI: Text input. Placeholder: "Ngăn cách bằng dấu phẩy...". |
| Kinh phí dự kiến (VNĐ) | Number | Không | Trống | Control UI: Number input. Placeholder: "Ví dụ: 50000000". |
| Hình thức tổ chức | Enum | Có | Trực tiếp | Control UI: Combobox.<br>- Gồm: Trực tiếp, Trực tuyến.<br>- "Trực tuyến" chỉ là giá trị ghi nhận, không tích hợp tạo/tham gia phòng họp; chức năng hội nghị trực tuyến (góp ý khách hàng số 7) chưa đặc tả, đang chờ khách hàng phản hồi về nền tảng họp trực tuyến sử dụng. |
| Địa điểm dự kiến | String | Có điều kiện | Trống | Control UI: Text input. Placeholder: "Nhập địa điểm dự kiến...".<br>- Bắt buộc khi `Hình thức tổ chức` là Trực tiếp.<br>- Chọn Trực tuyến: ẩn trường và xóa giá trị đã nhập. |
| Thời gian dự kiến tổ chức | Date - Date | Có | Trống | Control UI: 02 ô ngày "Từ ngày", "Đến ngày" (`dd/mm/yyyy`). |
| Nội dung kế hoạch chi tiết | Text(2000) | Không | Trống | Control UI: Textarea chiếm trọn hàng. Placeholder: "Nhập tóm tắt nội dung kế hoạch...". |
| **Kết quả, tiến độ thực tế** | - | - | - | Control UI: Khối có khung và tiêu đề riêng; lưới 03 cột.<br>- Chỉ hiển thị ở chế độ Sửa. |
| Trạng thái thực hiện | Enum | Có | Theo bản ghi | Control UI: Combobox.<br>- Gồm: Chưa thực hiện, Đang thực hiện.<br>- Không có giá trị "Hoàn thành"; hồ sơ chuyển "Hoàn thành" qua icon/nút `Hoàn thành`.<br>- Chọn "Đang thực hiện": hiển thị các trường kết quả; bảng `Tài liệu đính kèm` tự thêm 01 dòng `Tài liệu kết quả đính kèm` nếu chưa có. |
| Thời gian thực tế tổ chức | Date - Date | Không | Theo bản ghi | Control UI: 02 ô ngày "Từ ngày", "Đến ngày" (`dd/mm/yyyy`). |
| Số lượng đại biểu tham dự thực tế | Integer | Không | Trống | Control UI: Number input. Placeholder: "Ví dụ: 80".<br>- Chỉ hiển thị khi Trạng thái thực hiện là "Đang thực hiện" hoặc "Hoàn thành".<br>- Không bắt buộc khi lưu; là điều kiện để `Hoàn thành`.<br>- Điều kiện `Hoàn thành`: giá trị khác 0. |
| Đánh giá kết quả | Enum | Không | Trống | Control UI: Combobox. Placeholder: "-- Chọn đánh giá --".<br>- Gồm: Xuất sắc, Đạt yêu cầu, Cần rút kinh nghiệm.<br>- Chỉ hiển thị khi Trạng thái thực hiện là "Đang thực hiện" hoặc "Hoàn thành".<br>- Không bắt buộc khi lưu; là điều kiện để `Hoàn thành`. |
| Thành phần tham dự chính | String | Không | Trống | Control UI: Text input chiếm 02 cột. Placeholder: "Các cơ quan, tổ chức tham gia...".<br>- Chỉ hiển thị khi Trạng thái thực hiện là "Đang thực hiện" hoặc "Hoàn thành".<br>- Không bắt buộc khi lưu; là điều kiện để `Hoàn thành`. |
| Nội dung tiến độ / Lý do điều chỉnh | Text | Không | Theo bản ghi | Control UI: Textarea chiếm trọn hàng. Placeholder: "Nhập lý do điều chỉnh hoặc mô tả tiến độ...". |
| Báo cáo tổng kết kết quả | Text | Không | Trống | Control UI: Textarea chiếm trọn hàng. Placeholder: "Tóm tắt kết quả đạt được, kiến nghị rút kinh nghiệm...".<br>- Chỉ hiển thị khi Trạng thái thực hiện là "Đang thực hiện" hoặc "Hoàn thành".<br>- Không bắt buộc khi lưu; là điều kiện để `Hoàn thành`. |
| **Tài liệu đính kèm** | List(File) | Có điều kiện | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Thêm mới: bảng có 01 dòng trống; Sửa: theo tài liệu đã lưu của bản ghi.<br>- Hiển thị trong khối có khung.<br>- 01 bảng chung cho tài liệu kế hoạch và tài liệu kết quả; dòng tài liệu kết quả có tên `Tài liệu kết quả đính kèm`.<br>- Định dạng .pdf, .docx, .xlsx.<br>- Điều kiện `Hoàn thành`: tối thiểu 01 dòng `Tài liệu kết quả đính kèm` có file.<br>- Khi lưu, hệ thống bỏ dòng `Tài liệu kết quả đính kèm` chưa có file.<br>- Áp dụng [BR-FILE-014]. |
| **Lịch sử xử lý** | List | - | - | Control UI: Data grid (Read-only), đặt cuối form, trên thanh nút; mới nhất ở trên.<br>- Tiêu đề khối: `Lịch sử xử lý`, có icon đồng hồ phía trước.<br>- 04 cột: `Thời gian` (`dd/mm/yyyy HH:mm`), `Người thực hiện` (họ và tên), `Thao tác`, `Nội dung xử lý`.<br>- `Thao tác` gồm: `Thêm mới tập huấn, bồi dưỡng`; `Sửa thông tin tập huấn, bồi dưỡng`; `Cập nhật kết quả tập huấn, bồi dưỡng`; `Cập nhật trạng thái thực hiện`; `Hoàn thành`.<br>- `Nội dung xử lý` của thao tác `Cập nhật trạng thái thực hiện` là "{trạng thái cũ} → {trạng thái mới}"; thao tác không có nội dung thì hiển thị `--`.<br>- Chưa có dữ liệu: hiển thị "Chưa có lịch sử xử lý.". |

###### 4.3.3.33.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu thông tin | Button | Hệ thống kiểm tra theo thứ tự, gặp lỗi thì thông báo và dừng: |
| | | | **TH1**: Thiếu Tên kế hoạch, Phân loại hoạt động, Đơn vị chủ trì, Thời gian dự kiến tổ chức (Từ/Đến): [MSG-ERR-VAL-001] dưới trường bỏ trống |
| | | | **TH2**: Hình thức Trực tiếp, thiếu Địa điểm dự kiến: [MSG-ERR-VAL-001] dưới trường bỏ trống |
| | | | **TH3**: Dòng tài liệu có dữ liệu nhưng thiếu Tên tài liệu, văn bản hoặc File: [MSG-ERR-VAL-001] dưới trường bỏ trống |
| | | | **TH4 - Hợp lệ, Thêm mới**: Lưu hồ sơ với Trạng thái thực hiện "Chưa thực hiện", ghi Lịch sử xử lý "Thêm mới tập huấn, bồi dưỡng", quay lại [MH01 - Màn hình Danh sách tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-mh01), thông báo "Thêm mới tập huấn, bồi dưỡng thành công." |
| | | | **TH5 - Hợp lệ, Sửa**: Lưu thông tin kế hoạch, kết quả, tiến độ (Trạng thái thực hiện "Chưa thực hiện" thì không lưu các trường kết quả; "Đang thực hiện" lưu các trường kết quả đã nhập); ghi Lịch sử xử lý "Sửa thông tin tập huấn, bồi dưỡng"; đổi Trạng thái thực hiện thì ghi thêm dòng "Cập nhật trạng thái thực hiện: {cũ} → {mới}"; quay lại [MH01 - Màn hình Danh sách tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-mh01), thông báo "Cập nhật thông tin tập huấn, bồi dưỡng thành công." |
| 2 | Tải file | Button | Hệ thống kiểm tra định dạng, dung lượng tệp theo [BR-FILE-014]; tệp hợp lệ hiển thị tên file tại dòng tài liệu. |
| 3 | Xem file | Icon button | Hệ thống mở tệp đã tải theo quy tắc xem file tại [BR-FILE-014]. |
| 4 | Xóa | Icon button | Hệ thống xóa dòng tài liệu khỏi bảng ngay, không hiển thị popup xác nhận. |
| 5 | Thêm tài liệu | Button | Hệ thống thêm 01 dòng trống vào cuối bảng `Tài liệu đính kèm`. |
| 6 | Hủy bỏ / Đóng | Button | Hệ thống đóng form, không lưu, hiển thị lại bộ lọc và danh sách. |

---

<a id="th-xem-chi-tiet"></a>
##### 4.3.3.33.5. MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng

###### 4.3.3.33.5.1. Màn hình

![MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng](images/UC_BTNN_TH_MH03_Xem_chi_tiet.png)

###### 4.3.3.33.5.2. Mô tả thông tin trên màn hình

\- Hiển thị thay thế khu vực danh sách (không phải popup); mở từ click dòng hoặc `Mã kế hoạch` trên [MH01 - Màn hình Danh sách tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-mh01), áp dụng cho mọi Trạng thái thực hiện.

\- Cùng bố cục, trường thông tin với [MH02 - Màn hình Thêm mới/Sửa tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-mh02) chế độ Sửa; khác biệt nêu tại bảng dưới.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề form | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Chi tiết: "Chi tiết Tập huấn, bồi dưỡng".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **Thông tin kế hoạch ban đầu** | - | - | - | Control UI: Khối có khung và tiêu đề riêng; lưới 03 cột.<br>- Mọi trường chỉ xem: ô nhập, combobox, ô ngày bị khóa, nền xám nhạt.<br>- Không hiển thị dấu bắt buộc (*) và placeholder. |
| **Kết quả, tiến độ thực tế** | - | - | - | Control UI: Khối có khung và tiêu đề riêng; lưới 03 cột.<br>- Mọi trường chỉ xem, khóa như khối trên.<br>- Các trường kết quả chỉ hiển thị khi Trạng thái thực hiện là "Đang thực hiện" hoặc "Hoàn thành". |
| **Tài liệu đính kèm** | List(File) | - | Theo bản ghi | Control UI: Khối có khung, tiêu đề "Tài liệu đính kèm"; bảng chỉ đọc gồm các cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`.<br>- Cột `Thao tác` gồm:<br>+ Xem file<br>+ Tải file (tải tệp về máy)<br>- Không có nút `Tải file` lên, icon Xóa dòng, nút `Thêm tài liệu`.<br>- Bản ghi không có tài liệu: ẩn khối. |
| **Lịch sử xử lý** | List | - | - | Control UI: Data grid (Read-only), 04 cột `Thời gian`, `Người thực hiện`, `Thao tác`, `Nội dung xử lý`, như [MH02 - Màn hình Thêm mới/Sửa tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-mh02). |

###### 4.3.3.33.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Control UI: Button, nút đầu tiên của chân màn hình.<br>- Luôn hiển thị.<br>- Hệ thống đóng màn hình, hiển thị lại bộ lọc và danh sách.<br>- Chân màn hình không có `Hủy bỏ`, `Lưu thông tin`; hiển thị đúng các thao tác đang sáng trên lưới của bản ghi, theo thứ tự icon: `Sửa`, `Hoàn thành`, `Xóa`.<br>- Hồ sơ "Hoàn thành" hoặc hồ sơ có Đơn vị thực hiện khác đơn vị của người dùng: chân màn hình chỉ có nút `Đóng`. |
| 2 | Sửa | Button | Control UI: Button.<br>- Chỉ hiển thị khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ và Trạng thái thực hiện là "Chưa thực hiện" hoặc "Đang thực hiện" (cùng điều kiện icon `Sửa` trên lưới).<br>- Hệ thống mở [MH02 - Màn hình Thêm mới/Sửa tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-mh02) chế độ Sửa với dữ liệu bản ghi. |
| 3 | Hoàn thành | Button | Control UI: Button màu xanh lá.<br>- Chỉ hiển thị khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ, Trạng thái thực hiện là "Đang thực hiện" và đã đủ kết quả (cùng điều kiện icon `Hoàn thành` trên lưới).<br>- Hệ thống mở [Popup Xác nhận hoàn thành - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-popup-hoan-thanh). |
| 4 | Xóa | Button | Control UI: Button màu đỏ.<br>- Chỉ hiển thị khi đơn vị của người dùng là Đơn vị thực hiện của hồ sơ và Trạng thái thực hiện là "Chưa thực hiện" (cùng điều kiện icon `Xóa` trên lưới).<br>- Hệ thống mở [Popup Xác nhận xóa - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-popup-xoa).<br>- Đồng ý xóa: hệ thống đóng màn hình Xem chi tiết, tải lại danh sách. |
| 5 | Xem file | Icon button | Hệ thống mở tệp theo quy tắc xem file tại [BR-FILE-014]. |
| 6 | Tải file | Icon button | Hệ thống tải tệp về máy. |

---

<a id="th-popup-xoa"></a>
##### 4.3.3.33.6. Popup Xác nhận xóa

###### 4.3.3.33.6.1. Màn hình

![Popup Xác nhận xóa](images/UC_BTNN_TH_POPUP_Xac_nhan.png)

###### 4.3.3.33.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận xóa dùng chung các màn Nghiệp vụ quản lý nhà nước về công tác BTNN.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu đỏ, kèm icon dấu hỏi màu đỏ. |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn xóa hồ sơ [Mã hồ sơ] không?" theo [MSG-CFM-SYS-001].<br>- [Mã hồ sơ]: Mã kế hoạch. |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (đỏ). |

###### 4.3.3.33.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, xóa hồ sơ khỏi danh sách, tải lại danh sách và hiển thị [MSG-SUC-SYS-006].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |

---

<a id="th-popup-hoan-thanh"></a>
##### 4.3.3.33.7. Popup Xác nhận hoàn thành

###### 4.3.3.33.7.1. Màn hình

![Popup Xác nhận hoàn thành](images/UC_BTNN_TH_POPUP_Hoan_thanh.png)

###### 4.3.3.33.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu xanh, kèm icon dấu hỏi. |
| Nội dung xác nhận | - | - | - | Control UI: Label [MSG-CFM-SYS-003] "Bạn có chắc chắn muốn hoàn thành hồ sơ [Mã kế hoạch] không?". |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (xanh lá). |

###### 4.3.3.33.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, chuyển Trạng thái thực hiện sang "Hoàn thành", ghi Lịch sử xử lý "Hoàn thành".<br>- Mở từ [MH03 - Màn hình Xem chi tiết tập huấn, bồi dưỡng - Tập huấn, bồi dưỡng về công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#th-xem-chi-tiet): đóng màn hình Xem chi tiết.<br>- Tải lại danh sách, thông báo "Đã hoàn thành hồ sơ [Mã kế hoạch]." |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không thay đổi hồ sơ. |
