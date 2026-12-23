#### 4.3.3.9. UC-BTNN-KT - Kiểm tra công tác BTNN

##### 4.3.3.9.1. Mục đích

\- Cho phép cán bộ Sở Tư pháp nhập và quản lý thông tin các cuộc kiểm tra công tác bồi thường nhà nước theo Mục 4 Chương II Thông tư 08/2019/TT-BTP. Kiểm tra là việc xem xét, đánh giá tính hợp pháp trong việc thực hiện công tác bồi thường nhà nước (khoản 1 Điều 16).


\- Mỗi cuộc kiểm tra gồm 02 khối thông tin tách biệt trên cùng màn hình:

| Khối | Thời điểm nhập | Căn cứ | Thông tin |
| :--- | :--- | :--- | :--- |
| Kế hoạch kiểm tra | Khi lập kế hoạch | Điều 17, 18, 19, 20 | Hình thức, căn cứ, các cơ quan được kiểm tra, nội dung, phạm vi, thời gian và địa điểm dự kiến, thành phần tham gia kiểm tra, tài liệu đính kèm của kế hoạch. |
| Kết quả kiểm tra | Sau khi tiến hành kiểm tra | Điều 22, 23 | Thời gian và địa điểm kiểm tra thực tế, kết quả kiểm tra, tài liệu đính kèm (biên bản, kết luận kiểm tra). |

\- Hệ thống chỉ ghi nhận thông tin; kế hoạch kiểm tra, kết luận kiểm tra được ban hành và gửi ngoài hệ thống, cán bộ tải file lên khối Tài liệu đính kèm.

*a. Phân quyền*:

\- Quyền truy cập và quyền thao tác của người dùng theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).

\- Phạm vi dữ liệu theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).

*b. Điều kiện thực hiện*:

\- Người dùng đã đăng nhập Website Quản trị và được [phân quyền - Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn) truy cập màn hình `Kiểm tra công tác BTNN`.

\- Cơ quan được kiểm tra và đơn vị của thành phần tham gia kiểm tra chọn trên cây Cơ cấu tổ chức [DM_DON_VI] tại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01).

*c. Quy tắc chung*

\- Trạng thái cuộc kiểm tra: `Chờ kiểm tra` (đã lập kế hoạch) → `Đã kiểm tra` (đã cập nhật kết quả kiểm tra).

\- `Đã kiểm tra` là trạng thái kết thúc: không sửa kế hoạch, không cập nhật/sửa kết quả kiểm tra, không xóa; chỉ xem chi tiết.

\- Xem chi tiết (click dòng) luôn ở chế độ chỉ xem với mọi trạng thái; muốn sửa phải bấm `Sửa` hoặc `Cập nhật kết quả`.

---

<a id="kt-mh01"></a>
##### 4.3.3.9.2. MH01 - Màn hình Danh sách kiểm tra công tác BTNN

###### 4.3.3.9.2.1. Màn hình

![MH01 - Danh sách kiểm tra công tác BTNN](images/UC_BTNN_KT_MH01_Danh_sach.png)

###### 4.3.3.9.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối. |
| Mã cuộc kiểm tra | String(50) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập mã cuộc kiểm tra...".<br>- Tìm gần đúng. |
| Cơ quan được kiểm tra | List(String(50)) | Không | Tất cả | Control UI: Cây đơn vị chọn nhiều (Tree select) trên cây Cơ cấu tổ chức [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm gần đúng theo tên hoặc mã đơn vị.<br>- Đơn vị hiển thị trên cây giống trường `Cơ quan được kiểm tra` tại [MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra](#kt-mh02): người dùng thuộc Bộ Tư pháp hoặc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, kể cả các đơn vị trực thuộc Cục, thấy toàn bộ cây; người dùng Sở Tư pháp chỉ thấy các đơn vị cùng `Tỉnh/Thành phố` với Sở Tư pháp, gồm cả Ủy ban nhân dân cấp tỉnh.<br>- Mỗi đơn vị trên cây có ô tích; người dùng tích được 01 hoặc nhiều đơn vị. Tích đơn vị cha không tự tích các đơn vị con.<br>- Ô chọn có kích thước cố định, cao 01 dòng. Chữ trong ô cho biết lựa chọn hiện tại:<br>+ `Tất cả` khi chưa tích đơn vị nào hoặc đã tích mọi đơn vị người dùng thấy trên cây.<br>+ Tên đơn vị khi chỉ 01 đơn vị được tích.<br>+ `Đã chọn [n] đơn vị` khi từ 02 đơn vị trở lên được tích nhưng chưa đủ mọi đơn vị. [n] là số đơn vị được tích.<br>- Rê chuột lên ô: Tooltip liệt kê tên các đơn vị đang được tích, mỗi đơn vị một dòng. Nút `x` ở cuối ô bỏ toàn bộ đơn vị đã tích, ô trở về `Tất cả`.<br>- `Tất cả`: không lọc theo cơ quan được kiểm tra.<br>- Lọc bản ghi có ít nhất 01 `Cơ quan được kiểm tra` thuộc các đơn vị đã tích. |
| Đơn vị thực hiện | List(String(50)) | Không | Tất cả | Control UI: Cây đơn vị chọn nhiều (Tree select) theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm theo tên.<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Cây gồm các Sở Tư pháp và đơn vị trực thuộc, theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Mỗi nút có ô tích; tích nút cha thì tích toàn bộ nút con.<br>- `Tất cả`: không lọc.<br>- Nút `Các Sở Tư pháp`: tích nhanh toàn bộ các Sở Tư pháp trong cây.<br>- Chọn từ 02 đơn vị trở lên: ô hiển thị "Đã chọn [n] đơn vị".<br>- Lọc bản ghi có `Đơn vị thực hiện` hoặc đơn vị công tác của `Cán bộ xử lý` thuộc các đơn vị đã tích. |
| Hình thức kiểm tra | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Kiểm tra định kỳ<br>+ Kiểm tra đột xuất |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Chờ kiểm tra<br>+ Đã kiểm tra |
| Từ ngày | Date | Không | Trống | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy".<br>- So sánh với `Thời gian kiểm tra dự kiến từ ngày`. |
| Đến ngày | Date | Không | Trống | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy". |
| **II. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề và số lượng bản ghi phía trên bảng; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Phạm vi bản ghi theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Bản ghi người dùng không được thao tác: các icon thao tác hiển thị mờ.<br>- Cuộc kiểm tra của đơn vị khác: các icon thao tác hiển thị mờ.<br>- Sắp xếp mặc định theo Mã cuộc kiểm tra giảm dần.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung [MSG-INF-SYS-001]. |
| STT | Integer(10) | - | - | Theo dữ liệu bản ghi. |
| Mã cuộc kiểm tra | String(50) | - | - | Theo dữ liệu bản ghi. |
| Cơ quan được kiểm tra | List(Object) | - | - | Control UI: Text (Read-only).<br>- Hiển thị trên 01 dòng, độ rộng cột cố định: tên các cơ quan được kiểm tra theo thứ tự chọn, cách nhau bằng dấu `; `. Không đủ chỗ thì phần tên còn lại được cắt và thay bằng dấu `...`.<br>- Rê chuột lên ô: hiển thị tooltip danh sách đầy đủ, mỗi cơ quan một dòng. |
| Hình thức kiểm tra | Enum(String(50)) | - | - | Theo dữ liệu bản ghi. |
| Thời gian kiểm tra theo kế hoạch | String(50) | - | - | Hiển thị `Từ ngày - Đến ngày` dự kiến, định dạng `dd/mm/yyyy`. |
| Thời gian kiểm tra thực tế | String(50) | - | - | Hiển thị `Từ ngày - Đến ngày` thực tế, định dạng `dd/mm/yyyy`; hiển thị `-` khi chưa cập nhật kết quả. |
| Trưởng đoàn kiểm tra | String(255) | - | - | Control UI: Text (Read-only).<br>- Họ và tên thành viên có `Vai trò` là `Trưởng đoàn` (không phân biệt hoa thường) trong bảng Thành phần tham gia kiểm tra.<br>- Nhiều thành viên: hiển thị cách nhau dấu phẩy.<br>- Không có thành viên phù hợp: hiển thị `-`. |
| Cán bộ xử lý | String(100) | - | - | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập cuộc kiểm tra (người tạo). |
| Đơn vị thực hiện | String(255) | - | - | Control UI: Text (Read-only).<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị tên đơn vị thực hiện của bản ghi. |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge, theo dữ liệu bản ghi. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra`; trường hợp khác hiển thị mờ.<br>+ Cập nhật kết quả: chỉ cho phép thao tác khi cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra`; trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra`; trường hợp khác hiển thị mờ.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Phân trang | - | - | 20 bản ghi/trang | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.3.9.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện và tìm kiếm theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Nếu `Từ ngày` lớn hơn `Đến ngày`, vi phạm [BR-VAL-007], hệ thống hiển thị [MSG-ERR-VAL-007] và không thực hiện tìm kiếm. |
|  |  |  | **TH2 - Hợp lệ**: Hệ thống hiển thị các cuộc kiểm tra thỏa mãn đồng thời các tiêu chí và đưa về Trang 1. |
|  |  |  | **TH3 - Không có dữ liệu**: Bảng hiển thị 01 dòng [MSG-INF-SYS-001]. |
|  |  |  | **TH4 - Đơn vị của người dùng không thuộc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp)**: bảng kết quả hiển thị 01 dòng căn giữa, in nghiêng: "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này.". |
| 2 | Xóa bộ lọc | Button | Hệ thống xóa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách. |
| 3 | Thêm mới | Button | Chỉ hiển thị khi người dùng có quyền nhập liệu theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Hệ thống mở [MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh02) ở chế độ Thêm mới. |
| 4 | Kết xuất Excel | Button | Kết xuất danh sách ra tệp Excel theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: toàn bộ bản ghi thỏa mãn điều kiện tìm kiếm hiện hành, không giới hạn theo trang.<br>- Cột xuất theo thứ tự lưới, không gồm cột Thao tác: STT, Mã cuộc kiểm tra, Cơ quan được kiểm tra, Hình thức kiểm tra, Thời gian kiểm tra theo kế hoạch, Thời gian kiểm tra thực tế, Trưởng đoàn kiểm tra, Trạng thái.<br>- Cột `Cơ quan được kiểm tra` ghi giống lưới: tên các cơ quan cách nhau bằng dấu `; `.<br>- Tên tệp: `yyyyMMdd_Danh_sach_kiem_tra_cong_tac_BTNN.xlsx`. |
|  |  |  | **TH1 - Không có dữ liệu**: Hệ thống hiển thị [MSG-WRN-SYS-001] và không tải tệp. |
|  |  |  | **TH2 - Có dữ liệu**: Hệ thống tải tệp Excel về máy người dùng. |
| 5 | Row click | Row click | Hệ thống mở [MH04 - Màn hình Xem chi tiết cuộc kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh04) ở chế độ chỉ xem.<br>- Cuộc kiểm tra của đơn vị khác hoặc ở trạng thái `Đã kiểm tra`: chỉ hiển thị nút `Đóng`. |
| 6 | Sửa | Icon button | Chỉ cho phép với cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra`.<br>- Trường hợp khác: icon hiển thị mờ, không cho click.<br>- Hệ thống mở [MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh02) ở chế độ Sửa. |
| 7 | Cập nhật kết quả | Icon button | Chỉ cho phép với cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra`.<br>- Trường hợp khác (gồm cuộc kiểm tra `Đã kiểm tra`): icon hiển thị mờ, không cho click.<br>- Hệ thống mở [MH03 - Màn hình Cập nhật kết quả kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh03).<br>- Hệ thống cuộn tới khối `Kết quả kiểm tra` và đặt con trỏ tại trường `Thời gian kiểm tra thực tế từ ngày`. |
| 8 | Xóa | Icon button | Chỉ cho phép với cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra`.<br>- Trường hợp khác: icon hiển thị mờ, không cho click.<br>- Hệ thống mở [Popup Xác nhận xóa - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-popup-xac-nhan). |
| 9 | Phân trang | Pagination | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

---

<a id="kt-mh02"></a>
##### 4.3.3.9.3. MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra

###### 4.3.3.9.3.1. Màn hình

![MH02 - Thêm mới kế hoạch kiểm tra](images/UC_BTNN_KT_MH02_Ke_hoach.png)

###### 4.3.3.9.3.2. Mô tả thông tin trên màn hình

\- Màn hình chỉ hiển thị khối **Kế hoạch kiểm tra**; khối Kết quả kiểm tra không hiển thị ở màn hình này. Các trường được liệt kê theo thứ tự hiển thị trên màn hình.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Thêm mới: "Thêm mới Kiểm tra công tác BTNN".<br>- Sửa: "Sửa Kiểm tra công tác BTNN".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **Kế hoạch kiểm tra** | - | - | - | Control UI: Khối có tiêu đề "Kế hoạch kiểm tra". |
| Hình thức kiểm tra | Enum(String(50)) | Có | Kiểm tra định kỳ | Control UI: Combobox (Điều 18 Thông tư 08/2019/TT-BTP).<br>Gồm:<br>+ Kiểm tra định kỳ<br>+ Kiểm tra đột xuất |
| Căn cứ kiểm tra | Text(2000) | Có | Trống | Control UI: Text Area.<br>- Placeholder: "Nhập căn cứ kiểm tra...".<br>- Ghi căn cứ kiểm tra theo Điều 17 Thông tư 08/2019/TT-BTP.<br>- Tối đa 2000 ký tự. |
| Cơ quan được kiểm tra | List(Object) | Có | Trống | Control UI: Tree select chọn nhiều trên cây Cơ cấu tổ chức [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm gần đúng theo tên hoặc mã đơn vị.<br>- Placeholder: "-- Chọn đơn vị trên cây cơ cấu tổ chức --".<br>- Mỗi đơn vị trên cây có ô tích; người dùng tích chọn được 01 hoặc nhiều đơn vị. Tích đơn vị cha không tự tích các đơn vị con, vì đơn vị cha và đơn vị con là các cơ quan được kiểm tra khác nhau.<br>- Đơn vị hiển thị trên cây theo đơn vị của người dùng:<br>+ Người dùng thuộc Bộ Tư pháp hoặc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, kể cả các đơn vị trực thuộc Cục: cây hiển thị toàn bộ đơn vị trên cây Cơ cấu tổ chức.<br>+ Người dùng Sở Tư pháp: cây chỉ hiển thị các đơn vị có `Tỉnh/Thành phố` trên cây Cơ cấu tổ chức trùng với `Tỉnh/Thành phố` của Sở Tư pháp, gồm cả Ủy ban nhân dân cấp tỉnh; đơn vị thuộc Tỉnh/Thành phố khác không hiển thị.<br>- Ô chọn có kích thước cố định, cao 01 dòng như các ô nhập liệu khác, không giãn theo số đơn vị đã chọn.<br>- Chữ trong ô cho biết lựa chọn hiện tại:<br>+ Placeholder khi chưa có đơn vị nào được tích.<br>+ Tên đơn vị khi chỉ 01 đơn vị được tích.<br>+ `Đã chọn [n] đơn vị` khi từ 02 đơn vị trở lên được tích nhưng chưa đủ mọi đơn vị người dùng được chọn trên cây. [n] là số đơn vị được tích.<br>+ `Tất cả` khi mọi đơn vị người dùng được chọn trên cây đều được tích.<br>- Rê chuột lên ô: Tooltip liệt kê tên các đơn vị đang được tích, mỗi đơn vị một dòng.<br>- Bỏ chọn một đơn vị: bỏ tích đơn vị đó trong danh sách. Nút `x` ở cuối ô xóa toàn bộ đơn vị đã chọn.<br>- Phải chọn ít nhất 01 đơn vị; chưa chọn đơn vị nào thì vi phạm [BR-VAL-001]. |
| Thời gian kiểm tra dự kiến từ ngày | Date | Có | Trống | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy". |
| Thời gian kiểm tra dự kiến đến ngày | Date | Có | Trống | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy".<br>- Không nhỏ hơn `Thời gian kiểm tra dự kiến từ ngày` theo [BR-VAL-007]. |
| Địa điểm kiểm tra dự kiến | String(255) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập địa điểm kiểm tra dự kiến...". |
| Nội dung kiểm tra | Text(4000) | Có | Trống | Control UI: Text Area.<br>- Placeholder: "Nhập nội dung kiểm tra...".<br>- Ghi các nội dung kiểm tra theo khoản 2 Điều 16: giải quyết yêu cầu bồi thường tại cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại; xác định trách nhiệm hoàn trả và thực hiện trách nhiệm hoàn trả; quản lý nhà nước về công tác bồi thường nhà nước; tổ chức thi hành pháp luật về trách nhiệm bồi thường của Nhà nước. |
| Phạm vi kiểm tra - Thời kỳ từ ngày | Date | Có | Trống | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy".<br>- Thời kỳ hoạt động của cơ quan được kiểm tra thuộc phạm vi kiểm tra (điểm c khoản 1 Điều 19). |
| Phạm vi kiểm tra - Thời kỳ đến ngày | Date | Có | Trống | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy".<br>- Không nhỏ hơn `Phạm vi kiểm tra - Thời kỳ từ ngày` theo [BR-VAL-007]. |
| Thành phần tham gia kiểm tra | List(Object) | Có | 01 dòng trống | Control UI: Bảng gồm các cột:<br>+ STT: Label, tự tăng.<br>+ Họ và tên: Text input, bắt buộc, Placeholder "Nhập họ và tên...".<br>+ Chức vụ: Text input, bắt buộc, Placeholder "Nhập chức vụ...".<br>+ Đơn vị: Tree select trên cây Cơ cấu tổ chức [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), bắt buộc; chọn được mọi đơn vị (thành viên gồm đại diện cơ quan kiểm tra và các cơ quan, đơn vị có liên quan đến nội dung kiểm tra - khoản 1 Điều 20).<br>+ Vai trò: Text input, String(100), bắt buộc, Placeholder "Nhập vai trò..." (khoản 1 Điều 20).<br>+ Thao tác: Icon Xóa thành viên.<br>- Nút `+ Thêm thành viên` dưới bảng. |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Đính kèm kế hoạch kiểm tra đã ban hành và tài liệu liên quan.<br>- Áp dụng [BR-FILE-014]. |
| Lịch sử xử lý | List(Object) | - | Theo dữ liệu | Control UI: Data grid (Read-only), đặt cuối form; mới nhất ở trên.<br>- Tiêu đề khối: `Lịch sử xử lý`, có icon đồng hồ phía trước.<br>- 04 cột: `Thời gian` (`dd/mm/yyyy hh:mm`), `Người thực hiện` (họ và tên cán bộ), `Thao tác`, `Nội dung xử lý`.<br>- `Thao tác` gồm: `Lập kế hoạch kiểm tra`, `Sửa kế hoạch kiểm tra`, `Cập nhật kết quả kiểm tra`, `Sửa kết quả kiểm tra`.<br>- `Nội dung xử lý` là câu mô tả kết quả của thao tác, ví dụ "Đã lập kế hoạch kiểm tra.", "Đã kiểm tra."; thao tác không có nội dung thì hiển thị `--`.<br>- Chưa có dữ liệu: hiển thị "Chưa có lịch sử xử lý.". |

###### 4.3.3.9.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu kế hoạch | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001]. Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dưới từng ô và cuộn tới ô lỗi đầu tiên. |
|  |  |  | **TH2 - Khoảng ngày không hợp lệ**: `Đến ngày` nhỏ hơn `Từ ngày` của Thời gian kiểm tra dự kiến hoặc Phạm vi kiểm tra, vi phạm [BR-VAL-007]. Hệ thống hiển thị [MSG-ERR-VAL-007] dưới ô `Đến ngày` và không cho lưu. |
|  |  |  | **TH3 - Thành phần tham gia kiểm tra chưa đủ thông tin**: Có dòng thiếu Họ và tên, Chức vụ, Đơn vị hoặc Vai trò. Hệ thống viền đỏ ô thiếu, hiển thị [MSG-ERR-VAL-001] dưới từng ô thiếu và không cho lưu. |
|  |  |  | **TH4 - Hợp lệ**: Hệ thống lưu kế hoạch ở trạng thái `Chờ kiểm tra` (Thêm mới: sinh `Mã cuộc kiểm tra` định dạng `KT-BTNN-yyyy-xxx`, ghi nhận Cơ quan kiểm tra là đơn vị gốc của người dùng) hoặc cập nhật kế hoạch (Sửa), ghi lịch sử xử lý, đóng màn hình và hiển thị [MSG-SUC-SYS-003]. |
| 2 | Thêm thành viên | Button | Hệ thống thêm 01 dòng trống vào cuối bảng Thành phần tham gia kiểm tra. |
| 3 | Xóa thành viên | Icon button | Hệ thống xóa dòng thành viên khỏi bảng; nếu bảng không còn dòng nào, hệ thống thêm lại 01 dòng trống. |
| 4 | Tải lên | Button | Hệ thống mở trình chọn file cho dòng tài liệu tương ứng. |
| 5 | Xem file | Link | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. |
| 6 | Xóa | Icon button | Hệ thống xóa dòng tài liệu khỏi bảng ngay, không hiển thị popup xác nhận. |
| 7 | Thêm tài liệu | Button | Hệ thống thêm 01 dòng tài liệu trống vào cuối bảng. |
| 8 | Hủy bỏ | Button | Khi người dùng click nút "Hủy bỏ", hệ thống đóng màn hình, không lưu dữ liệu và quay lại [MH01 - Màn hình Danh sách kiểm tra công tác BTNN - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh01). |

---

<a id="kt-mh03"></a>
##### 4.3.3.9.4. MH03 - Màn hình Cập nhật kết quả kiểm tra

###### 4.3.3.9.4.1. Màn hình

![MH03 - Cập nhật kết quả kiểm tra](images/UC_BTNN_KT_MH03_Ket_qua.png)

###### 4.3.3.9.4.2. Mô tả thông tin trên màn hình

\- Màn hình hiển thị khối **Kế hoạch kiểm tra** không cho phép sửa (các trường như [MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh02), Control UI: Label, theo dữ liệu bản ghi) và khối **Kết quả kiểm tra** cho phép nhập.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Cập nhật kết quả: "Cập nhật kết quả Kiểm tra công tác BTNN".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **Kết quả kiểm tra** | - | - | - | Control UI: Khối có tiêu đề "Kết quả kiểm tra", tách biệt với khối Kế hoạch kiểm tra.<br>- Khi mở màn hình, hệ thống cuộn tới khối, hiển thị khối dạng mở rộng.<br>- Con trỏ đặt tại trường `Thời gian kiểm tra thực tế từ ngày`. |
| Thời gian kiểm tra thực tế từ ngày | Date | Có | `Thời gian kiểm tra dự kiến từ ngày` | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy".<br>- Lần cập nhật đầu tiên, hệ thống điền sẵn theo kế hoạch; người dùng sửa theo thực tế. |
| Thời gian kiểm tra thực tế đến ngày | Date | Có | `Thời gian kiểm tra dự kiến đến ngày` | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy".<br>- Không nhỏ hơn `Thời gian kiểm tra thực tế từ ngày` theo [BR-VAL-007]. |
| Địa điểm kiểm tra thực tế | String(255) | Có | `Địa điểm kiểm tra dự kiến` | Control UI: Text input.<br>- Placeholder: "Nhập địa điểm kiểm tra thực tế...". |
| Kết quả kiểm tra | Text(4000) | Có | Trống | Control UI: Text Area.<br>- Placeholder: "Nhập kết quả kiểm tra...".<br>- Ghi kết quả kiểm tra, nội dung kết luận kiểm tra (Điều 22) và biện pháp xử lý sau kiểm tra (Điều 23) nếu có. |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Đính kèm biên bản kiểm tra, kết luận kiểm tra và tài liệu liên quan.<br>- Áp dụng [BR-FILE-014]. |

###### 4.3.3.9.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu kết quả kiểm tra | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001]. Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" và không cho lưu. |
|  |  |  | **TH2 - Khoảng ngày không hợp lệ**: `Thời gian kiểm tra thực tế đến ngày` nhỏ hơn `Thời gian kiểm tra thực tế từ ngày`, vi phạm [BR-VAL-007]. Hệ thống hiển thị [MSG-ERR-VAL-007] và không cho lưu. |
|  |  |  | **TH3 - Hợp lệ**: Hệ thống lưu kết quả, chuyển cuộc kiểm tra sang trạng thái `Đã kiểm tra`, ghi lịch sử xử lý, đóng màn hình và hiển thị [MSG-SUC-SYS-002]. Khối Kế hoạch kiểm tra giữ nguyên. |
| 2 | Tải file / Xem file / Xóa / Thêm tài liệu | Button/Link | Xử lý như các chức năng tương ứng tại [MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh02), áp dụng cho bảng `Tài liệu đính kèm`. |
| 3 | Hủy bỏ | Button | Hệ thống đóng màn hình, không lưu dữ liệu và quay lại [MH01 - Màn hình Danh sách kiểm tra công tác BTNN - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh01). |

---

<a id="kt-mh04"></a>
##### 4.3.3.9.5. MH04 - Màn hình Xem chi tiết cuộc kiểm tra

###### 4.3.3.9.5.1. Màn hình

![MH04 - Xem chi tiết cuộc kiểm tra](images/UC_BTNN_KT_MH04_Chi_tiet.png)

###### 4.3.3.9.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Chi tiết: "Chi tiết Kiểm tra công tác BTNN".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **Kế hoạch kiểm tra** | - | - | - | Control UI: Khối chỉ xem, theo dữ liệu bản ghi.<br>- Gồm các trường của khối Kế hoạch kiểm tra tại [MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh02).<br>- Mọi ô nhập, combobox, cây đơn vị, ô ngày bị khóa, nền xám nhạt; không cho phép sửa.<br>- Bảng Thành phần tham gia kiểm tra: các ô bị khóa, ẩn cột Thao tác và nút `+ Thêm thành viên`. |
| **Kết quả kiểm tra** | - | - | - | Control UI: Khối chỉ xem, theo dữ liệu bản ghi.<br>- Gồm các trường của khối Kết quả kiểm tra tại [MH03 - Màn hình Cập nhật kết quả kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh03).<br>- Mọi ô nhập, ô ngày bị khóa, nền xám nhạt; không cho phép sửa.<br>- Khi chưa cập nhật kết quả, chỉ hiển thị tiêu đề khối kèm "(chưa cập nhật kết quả kiểm tra)". |
| Tài liệu đính kèm | List(File) | - | Theo bản ghi | Control UI: Bảng chỉ đọc của từng khối.<br>- Cột `Thao tác` gồm:<br>+ Xem file<br>+ Tải file (tải tệp về máy)<br>- Không có nút `Tải file` lên, icon Xóa dòng, nút `Thêm tài liệu`.<br>- Khối không có tài liệu: ẩn bảng. |
| Lịch sử xử lý | List(Object) | - | Theo bản ghi | Control UI: Data grid (Read-only), 04 cột `Thời gian`, `Người thực hiện`, `Thao tác`, `Nội dung xử lý`, như khối `Lịch sử xử lý` tại [MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh02). |

###### 4.3.3.9.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Control UI: Button, nút đầu tiên của chân màn hình.<br>- Luôn hiển thị.<br>- Hệ thống đóng màn hình và quay lại [MH01 - Màn hình Danh sách kiểm tra công tác BTNN - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh01).<br>- Chân màn hình hiển thị đúng các thao tác đang sáng trên lưới của bản ghi, theo thứ tự icon: `Sửa`, `Cập nhật kết quả`, `Xóa`.<br>- Cuộc kiểm tra `Đã kiểm tra` hoặc của đơn vị khác: chân màn hình chỉ có nút `Đóng`. |
| 2 | Sửa | Button | Control UI: Button.<br>- Chỉ hiển thị khi cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra` (cùng điều kiện icon `Sửa` trên lưới).<br>- Hệ thống mở [MH02 - Màn hình Thêm mới/Sửa kế hoạch kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh02) ở chế độ Sửa. |
| 3 | Cập nhật kết quả | Button | Control UI: Button.<br>- Chỉ hiển thị khi cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra` (cùng điều kiện icon `Cập nhật kết quả` trên lưới).<br>- Hệ thống mở [MH03 - Màn hình Cập nhật kết quả kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-mh03).<br>- Hệ thống cuộn tới khối `Kết quả kiểm tra` và đặt con trỏ tại trường `Thời gian kiểm tra thực tế từ ngày`. |
| 4 | Xóa | Button | Control UI: Button màu đỏ.<br>- Chỉ hiển thị khi cuộc kiểm tra do đơn vị của người dùng lập, ở trạng thái `Chờ kiểm tra` (cùng điều kiện icon `Xóa` trên lưới).<br>- Hệ thống mở [Popup Xác nhận xóa - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#kt-popup-xac-nhan).<br>- Đồng ý xóa: hệ thống đóng màn hình Xem chi tiết, tải lại danh sách. |
| 5 | Xem file | Icon button | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. |
| 6 | Tải file | Icon button | Hệ thống tải file của dòng tài liệu về máy. |

---

<a id="kt-popup-xac-nhan"></a>
##### 4.3.3.9.6. Popup Xác nhận xóa

###### 4.3.3.9.6.1. Màn hình

![Popup Xác nhận xóa](images/UC_BTNN_KT_POPUP_Xac_nhan.png)

###### 4.3.3.9.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận xóa dùng chung các màn Nghiệp vụ quản lý nhà nước về công tác BTNN.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu đỏ, kèm icon dấu hỏi màu đỏ. |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn xóa hồ sơ [Mã hồ sơ] không?" theo [MSG-CFM-SYS-001].<br>- [Mã hồ sơ]: Mã cuộc kiểm tra. |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (đỏ). |

###### 4.3.3.9.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, xóa cuộc kiểm tra khỏi danh sách, tải lại danh sách và hiển thị [MSG-SUC-SYS-006].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |
