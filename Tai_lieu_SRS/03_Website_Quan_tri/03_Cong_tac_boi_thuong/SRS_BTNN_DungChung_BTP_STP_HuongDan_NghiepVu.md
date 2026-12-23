#### 4.3.3.7. UC-BTNN-HD - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN

##### 4.3.3.7.1. Mục đích

\- Cho phép Cán bộ quản lý nhà nước tiếp nhận, tra cứu, cập nhật và theo dõi hồ sơ hướng dẫn nghiệp vụ công tác bồi thường nhà nước, giải đáp vướng mắc trong việc áp dụng pháp luật về trách nhiệm bồi thường của Nhà nước theo Mục 1 Thông tư 08/2019/TT-BTP.

\- Cho phép quản lý cả hình thức hướng dẫn bằng văn bản, hướng dẫn trực tiếp, giải đáp bằng văn bản, giải đáp qua Cổng thông tin điện tử hoặc hòm thư điện tử.

\- Cho phép ghi nhận hoạt động bồi dưỡng kỹ năng, nghiệp vụ công tác bồi thường nhà nước và hoạt động truyền thông, tuyên truyền, phổ biến pháp luật về trách nhiệm bồi thường của Nhà nước theo khoản 3 Điều 44 (Bộ Tư pháp) và khoản 1 Điều 45 (Ủy ban nhân dân cấp tỉnh, Sở Tư pháp giúp thực hiện) dự thảo Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước (bản gửi lấy ý kiến ngày 28/9/2026).

*a. Phân quyền*:

\- Quyền truy cập và quyền thao tác của người dùng theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).

\- Phạm vi dữ liệu theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).

*b. Điều kiện thực hiện*:

\- Người dùng đã đăng nhập Website Quản trị và có [quyền truy cập - Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn) nhóm chức năng Công tác bồi thường nhà nước (Menu: `Bồi thường nhà nước` > `Nghiệp vụ quản lý nhà nước về công tác BTNN` > `Hướng dẫn nghiệp vụ`).

\- Nội dung xử lý thuộc phạm vi hướng dẫn nghiệp vụ, giải đáp vướng mắc quy định tại Điều 3 đến Điều 7 Thông tư 08/2019/TT-BTP.

<a id="hd-mh01"></a>
##### 4.3.3.7.2. MH01 - Màn hình Danh sách hướng dẫn nghiệp vụ, giải đáp vướng mắc

###### 4.3.3.7.2.1. Màn hình

![MH01 - Danh sách hướng dẫn nghiệp vụ, giải đáp vướng mắc](images/UC_BTNN_HD_MH01_Danh_sach.png)

###### 4.3.3.7.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | Không | `Hướng dẫn nghiệp vụ` | Control UI: Text heading (Read-only).<br>- Hiển thị đúng tên mục Menu `Hướng dẫn nghiệp vụ`.<br>- Không có dòng mô tả dưới tiêu đề. |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối. |
| Mã hồ sơ | String(50) | Không | Trống | Tìm gần đúng theo mã hồ sơ, tự động trim space. |
| Cơ quan/cá nhân đề nghị | String(255) | Không | Trống | Tìm gần đúng theo tên cơ quan, tổ chức, cá nhân đề nghị. |
| Đơn vị thực hiện | List(String(50)) | Không | Tất cả | Control UI: Cây đơn vị chọn nhiều (Tree select) theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm theo tên.<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Cây gồm các Sở Tư pháp và đơn vị trực thuộc, theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Mỗi nút có ô tích; tích nút cha thì tích toàn bộ nút con.<br>- `Tất cả`: không lọc.<br>- Nút `Các Sở Tư pháp`: tích nhanh toàn bộ các Sở Tư pháp trong cây.<br>- Chọn từ 02 đơn vị trở lên: ô hiển thị "Đã chọn [n] đơn vị".<br>- Lọc bản ghi có `Đơn vị thực hiện` hoặc đơn vị công tác của `Cán bộ xử lý` thuộc các đơn vị đã tích. |
| Loại nội dung | Enum(String(100)) | Không | Tất cả | Gồm:<br>+ Tất cả<br>+ Hướng dẫn nghiệp vụ<br>+ Giải đáp vướng mắc<br>+ Bồi dưỡng kỹ năng, nghiệp vụ<br>+ Truyền thông, tuyên truyền, phổ biến pháp luật |
| Hình thức thực hiện | Enum(String(100)) | Không | Tất cả | Gồm:<br>+ Tất cả<br>+ Văn bản<br>+ Trực tiếp<br>+ Cổng thông tin điện tử<br>+ Hòm thư điện tử<br>+ Họp liên ngành<br>+ Khác |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Gồm:<br>+ Tất cả<br>+ Đang xử lý<br>+ Hoàn thành |
| Từ ngày | Date | Không | Trống | Ngày tiếp nhận từ, áp dụng [BR-VAL-007]. |
| Đến ngày | Date | Không | Trống | Ngày tiếp nhận đến, áp dụng [BR-VAL-007]. |
| Thêm mới | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Xóa bộ lọc | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Tìm kiếm | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Kết xuất Excel | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Bảng danh sách | String(255) | Không | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề và số lượng bản ghi phía trên bảng; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Phạm vi bản ghi theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Bản ghi người dùng không được thao tác: các icon thao tác hiển thị mờ.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải trang đầu tiên (Trang 1) với số lượng mặc định 20 bản ghi.<br>- Sắp xếp mặc định: Sắp xếp theo "Ngày tiếp nhận" giảm dần (mới nhất hiển thị lên đầu).<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [Danh mục MessageList - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#danh-muc-message-list) [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Số thứ tự dòng trên trang hiện tại. |
| Mã hồ sơ | String(50) | Không | Theo dữ liệu | Hiển thị mã hồ sơ. Người dùng click dòng dữ liệu để mở chi tiết. |
| Cơ quan/cá nhân đề nghị | String(255) | Không | Theo dữ liệu | Hiển thị tên cơ quan, tổ chức, cá nhân đề nghị. |
| Loại nội dung | Enum(String(100)) | Không | Theo dữ liệu | Hiển thị giá trị `Loại nội dung` của hồ sơ. |
| Hình thức thực hiện | Enum(String(100)) | Không | Theo dữ liệu | Control UI: Text (Read-only).<br>- Hiển thị hình thức thực hiện.<br>- Hồ sơ chọn `Khác`: hiển thị nội dung `Hình thức khác` đã nhập. |
| Ngày tiếp nhận | Date | Không | Theo dữ liệu | Hỗ trợ sắp xếp. |
| Cán bộ xử lý | String(100) | Không | Theo dữ liệu | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập hồ sơ (người tạo). |
| Đơn vị thực hiện | String(255) | Không | Theo dữ liệu | Control UI: Text (Read-only).<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị tên đơn vị thực hiện của bản ghi. |
| Trạng thái | Enum(String(50)) | Không | Theo dữ liệu | Hiển thị dạng badge. |
| Thao tác | String(255) | Không | Theo trạng thái | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>+ Cập nhật kết quả: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>+ Hoàn thành: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý" và đã có kết quả (`Nội dung hướng dẫn/giải đáp`/`Kết quả thực hiện` đã nhập); trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Xem chi tiết bằng click dòng dữ liệu.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Phân trang | String(255) | Không | 20 bản ghi/trang | Control UI: Pagination.<br>- Cho phép chọn cấu hình số lượng bản ghi hiển thị trên mỗi trang gồm: 10, 20, 50, 100 bản ghi/trang; mặc định chọn sẵn 20 bản ghi/trang.<br>- Đầy đủ các nút điều hướng trang: Đầu (&#124;&lt;&lt;), Trước (&lt;), các số trang, Sau (&gt;), Cuối (&gt;&gt;&#124;).<br>- Hiển thị dải bản ghi: "Hiển thị [từ] - [đến] của [tổng số] bản ghi". |

###### 4.3.3.7.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thêm mới | Button | Mở [MH02 - Màn hình Thêm mới/Cập nhật hướng dẫn nghiệp vụ, giải đáp vướng mắc - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-mh02) ở chế độ thêm mới.<br>- Chỉ hiển thị khi người dùng có quyền nhập liệu theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn). |
| 2 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Nếu `Từ ngày` lớn hơn `Đến ngày`, vi phạm [BR-VAL-007], hệ thống hiển thị cảnh báo lỗi [MSG-ERR-VAL-007] và không thực hiện tìm kiếm. |
|  |  |  | **TH Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống lọc và hiển thị danh sách các bản ghi thỏa mãn đồng thời các tiêu chí tìm kiếm/lọc đã nhập/chọn, hiển thị kết quả lên bảng và đưa về Trang 1. |
|  |  |  | **TH Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [Danh mục MessageList - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#danh-muc-message-list) [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái ẩn hoặc khóa mờ (Disabled); nút "Kết xuất Excel" (nếu có) ở trạng thái khóa mờ kèm tooltip *"Không có dữ liệu để kết xuất Excel"*. |
|  |  |  | **TH Đơn vị của người dùng không thuộc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp)**: bảng kết quả hiển thị 01 dòng căn giữa, in nghiêng: "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này.". |
| 3 | Xóa bộ lọc | Button | Hệ thống xóa các tiêu chí lọc, đưa về giá trị mặc định và tải lại danh sách. |
| 4 | Kết xuất Excel | Button | Kết xuất danh sách ra tệp Excel theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: toàn bộ bản ghi thỏa mãn điều kiện tìm kiếm hiện hành, không giới hạn theo trang.<br>- Cột xuất theo thứ tự lưới, không gồm cột Thao tác: STT, Mã hồ sơ, Cơ quan/cá nhân đề nghị, Loại nội dung, Hình thức thực hiện, Ngày tiếp nhận, Cán bộ xử lý, Trạng thái.<br>- Tên tệp: `yyyyMMdd_Danh_sach_huong_dan_nghiep_vu_BTNN.xlsx`. |
|  |  |  | **TH1 - Không có dữ liệu**: Hệ thống hiển thị [MSG-WRN-SYS-001] và không tải tệp. |
|  |  |  | **TH2 - Có dữ liệu**: Hệ thống tải tệp Excel về máy người dùng. |
| 5 | Click dòng dữ liệu | Row click | Mở [MH02 - Màn hình Thêm mới/Cập nhật hướng dẫn nghiệp vụ, giải đáp vướng mắc - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-mh02) ở chế độ xem chi tiết (chỉ xem) với mọi trạng thái; muốn sửa phải bấm `Sửa` hoặc `Cập nhật kết quả`.<br>- Nút chân màn hình: `Đóng` và đúng các thao tác đang sáng trên lưới của hồ sơ, theo thứ tự icon: `Sửa`, `Cập nhật kết quả`, `Hoàn thành`, `Xóa`.<br>- Hồ sơ "Hoàn thành" hoặc của đơn vị khác: chỉ xem, chân màn hình chỉ có `Đóng`. |
| 6 | Sửa | Icon button | Chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Mở [MH02 - Màn hình Thêm mới/Cập nhật hướng dẫn nghiệp vụ, giải đáp vướng mắc - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-mh02) ở chế độ Sửa. |
| 7 | Cập nhật kết quả | Icon button | Chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Mở [MH02 - Màn hình Thêm mới/Cập nhật hướng dẫn nghiệp vụ, giải đáp vướng mắc - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-mh02) ở chế độ Cập nhật kết quả để nhập `Nội dung hướng dẫn/giải đáp`/`Kết quả thực hiện` và tài liệu xử lý.<br>- Nút chân màn hình: `Hủy bỏ`, `Lưu thông tin`; không có nút `Hoàn thành`. |
| 8 | Hoàn thành | Icon button | Chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý" và đã có kết quả (`Nội dung hướng dẫn/giải đáp`/`Kết quả thực hiện` đã nhập); trường hợp khác hiển thị mờ.<br>- Chưa có kết quả: icon hiển thị mờ, tooltip "Cần cập nhật kết quả trước khi hoàn thành".<br>- Hệ thống mở [Popup Xác nhận hoàn thành - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-popup-hoan-thanh), không mở form. |
| 9 | Xóa | Icon button | Chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [Popup Xác nhận xóa - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-popup-xoa). |

<a id="hd-mh02"></a>
##### 4.3.3.7.3. MH02 - Màn hình Thêm mới/Cập nhật hướng dẫn nghiệp vụ, giải đáp vướng mắc

###### 4.3.3.7.3.1. Màn hình

![MH02 - Thêm mới hoặc cập nhật hướng dẫn nghiệp vụ, giải đáp vướng mắc](images/UC_BTNN_HD_MH02_Form.png)

###### 4.3.3.7.3.2. Mô tả thông tin trên màn hình

\- Chế độ xem chi tiết: mọi trường hồ sơ chỉ xem; ô nhập, combobox, cây đơn vị, ô ngày bị khóa, nền xám nhạt.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Thêm mới: "Thêm mới Hướng dẫn nghiệp vụ".<br>- Sửa: "Sửa Hướng dẫn nghiệp vụ".<br>- Chi tiết: "Chi tiết Hướng dẫn nghiệp vụ".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| Loại nội dung | Enum(String(100)) | Có | Hướng dẫn nghiệp vụ | Gồm:<br>+ Hướng dẫn nghiệp vụ<br>+ Giải đáp vướng mắc<br>+ Bồi dưỡng kỹ năng, nghiệp vụ<br>+ Truyền thông, tuyên truyền, phổ biến pháp luật |
| Cơ quan/cá nhân đề nghị | String(255) | Có điều kiện | Trống | Tên cơ quan, tổ chức, cá nhân đề nghị. Luôn hiển thị; bắt buộc (`*`) khi `Loại nội dung` là `Hướng dẫn nghiệp vụ` hoặc `Giải đáp vướng mắc`. Xem bảng [Quy tắc hiển thị và bắt buộc theo Loại nội dung - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-quy-tac-hien-thi). |
| Lĩnh vực nội dung | String(255) | Có | Trống | Control UI: Dropdown chọn 01 giá trị.<br>- Danh mục [DM_67 - Danh mục Lĩnh vực nội dung - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung).<br>- Placeholder: "-- Chọn lĩnh vực nội dung --".<br>- Chỉ gồm giá trị đang hoạt động; bản ghi đã chọn giá trị Ngừng hoạt động vẫn hiển thị đúng tên đã lưu.<br>- Chọn `Khác`: hiển thị trường `Lĩnh vực khác`.<br>- Ở chế độ xem chi tiết, hồ sơ chọn `Khác`: hiển thị nội dung `Lĩnh vực khác` đã nhập thay cho `Khác`. |
| Lĩnh vực khác | String(255) | Có điều kiện | Trống | Control UI: Text input.<br>- Placeholder: "Nhập lĩnh vực khác...".<br>- Đặt ngay sau trường `Lĩnh vực nội dung`.<br>- Chỉ hiển thị và bắt buộc (`*`) khi `Lĩnh vực nội dung` là `Khác`.<br>- Tối đa 255 ký tự.<br>- Ở chế độ xem chi tiết: không hiển thị. |
| Hình thức thực hiện | Enum(String(100)) | Có | Văn bản | Control UI: Dropdown chọn 01 giá trị.<br>- Gồm:<br>+ Văn bản<br>+ Trực tiếp<br>+ Cổng thông tin điện tử<br>+ Hòm thư điện tử<br>+ Họp liên ngành<br>+ Khác<br>- Chọn `Khác`: hiển thị trường `Hình thức khác`.<br>- Ở chế độ xem chi tiết, hồ sơ chọn `Khác`: hiển thị nội dung `Hình thức khác` đã nhập thay cho `Khác`. |
| Hình thức khác | String(255) | Có điều kiện | Trống | Control UI: Text input.<br>- Placeholder: "Nhập hình thức khác...".<br>- Đặt ngay sau trường `Hình thức thực hiện`.<br>- Chỉ hiển thị và bắt buộc (`*`) khi `Hình thức thực hiện` là `Khác`.<br>- Tối đa 255 ký tự.<br>- Ở chế độ xem chi tiết: không hiển thị. |
| Ngày tiếp nhận | Date | Có | Ngày hiện tại | Áp dụng [BR-VAL-001]. Với `Loại nội dung` là `Bồi dưỡng kỹ năng, nghiệp vụ` hoặc `Truyền thông, tuyên truyền, phổ biến pháp luật`, trường hiển thị nhãn `Ngày thực hiện`. |
| Đối tượng tham gia | Text(1000) | Có điều kiện | Trống | Chỉ hiển thị và bắt buộc khi `Loại nội dung` là `Bồi dưỡng kỹ năng, nghiệp vụ` hoặc `Truyền thông, tuyên truyền, phổ biến pháp luật`. Ghi nhận cơ quan, cán bộ, công chức hoặc nhóm người dân được bồi dưỡng/truyền thông. |
| Số lượng người tham gia | Integer(10) | Không | Trống | Chỉ hiển thị khi `Loại nội dung` là `Bồi dưỡng kỹ năng, nghiệp vụ` hoặc `Truyền thông, tuyên truyền, phổ biến pháp luật`. Số nguyên dương. |
| Cơ quan phối hợp | String(255) | Không | Trống | Control UI: Tree select, chọn 01 đơn vị trên cây Cơ cấu tổ chức [DM_DON_VI].<br>- Placeholder: "-- Chọn đơn vị trên cây cơ cấu tổ chức --".<br>- Chọn được mọi đơn vị trên cây.<br>- Ô tìm kiếm trong cây: tìm gần đúng theo tên hoặc mã đơn vị; kết quả hiển thị đơn vị khớp kèm nhánh đơn vị cha.<br>- Đơn vị đã chọn hiển thị dạng `[Mã đơn vị] - [Tên đơn vị]`, kèm nút `x` để xóa.<br>- Không cho phép nhập tay; cơ quan chưa có trên cây do quản trị viên bổ sung tại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01). |
| Nội dung đề nghị | Text(4000) | Có | Trống | Nội dung đề xuất, kiến nghị hoặc vướng mắc cần xử lý. Với `Bồi dưỡng kỹ năng, nghiệp vụ` hoặc `Truyền thông, tuyên truyền, phổ biến pháp luật`, trường hiển thị nhãn `Nội dung chương trình` và ghi nội dung bồi dưỡng/truyền thông dự kiến thực hiện. |
| Nội dung hướng dẫn/giải đáp | Text(4000) | Không | Trống | Nội dung trả lời chính thức; đã nhập thì hồ sơ đủ điều kiện `Hoàn thành`. Với `Bồi dưỡng kỹ năng, nghiệp vụ` hoặc `Truyền thông, tuyên truyền, phổ biến pháp luật`, trường hiển thị nhãn `Kết quả thực hiện`. |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Thêm mới: bảng có 01 dòng trống, không có dòng tài liệu mặc định; Sửa: theo tài liệu đã lưu của bản ghi.<br>- Ở chế độ xem chi tiết: bảng chỉ đọc, cột `Thao tác` gồm `Xem file`, `Tải file` (tải tệp về máy); không có nút `Tải file` lên, `Xóa`, `Thêm tài liệu`.<br>- Áp dụng [BR-FILE-014]. |
| **Lịch sử xử lý** | List(Object) | Không | Theo dữ liệu | Control UI: Data grid (Read-only), đặt ở cuối màn hình, dưới khối Tài liệu đính kèm; mới nhất ở trên.<br>- Tiêu đề khối: `Lịch sử xử lý`.<br>- 04 cột: `Thời gian` (`dd/mm/yyyy hh:mm`), `Người thực hiện` (họ và tên), `Thao tác`, `Nội dung xử lý`.<br>- Thao tác ghi lịch sử (cột `Thao tác`; nội dung hiển thị tại cột `Nội dung xử lý`): `Thêm mới` ("Trạng thái: Đang xử lý."); `Cập nhật` ("Cập nhật thông tin xử lý."); `Hoàn thành` ("Trạng thái: Đang xử lý → Hoàn thành.").<br>- Thêm mới: không hiển thị khối; không có dữ liệu: không hiển thị khối. |
| Hủy bỏ | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Lưu thông tin | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Hoàn thành | String(50) | Không | Theo điều kiện | Control UI: Button.<br>- Chỉ hiển thị ở chế độ xem chi tiết, cùng điều kiện icon `Hoàn thành` trên danh sách.<br>- Không hiển thị ở chế độ Thêm mới, Sửa, Cập nhật kết quả.<br>- Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |

<a id="hd-quy-tac-hien-thi"></a>
**Quy tắc hiển thị và bắt buộc theo `Loại nội dung`**

| Trường thông tin | Hướng dẫn nghiệp vụ / Giải đáp vướng mắc | Bồi dưỡng kỹ năng, nghiệp vụ / Truyền thông, tuyên truyền, phổ biến pháp luật |
| :--- | :--- | :--- |
| Cơ quan/cá nhân đề nghị | Hiển thị, bắt buộc (`*`) | Hiển thị, không bắt buộc |
| Ngày tiếp nhận | Nhãn `Ngày tiếp nhận`, bắt buộc (`*`) | Nhãn `Ngày thực hiện`, bắt buộc (`*`) |
| Đối tượng tham gia | Ẩn | Hiển thị, bắt buộc (`*`) |
| Số lượng người tham gia | Ẩn | Hiển thị, không bắt buộc |
| Nội dung đề nghị | Nhãn `Nội dung đề nghị`, bắt buộc (`*`) | Nhãn `Nội dung chương trình`, bắt buộc (`*`) |
| Nội dung hướng dẫn/giải đáp | Nhãn `Nội dung hướng dẫn/giải đáp`, không bắt buộc; là điều kiện Hoàn thành | Nhãn `Kết quả thực hiện`, không bắt buộc; là điều kiện Hoàn thành |

\- Dấu `*` chỉ hiển thị trên nhãn khi trường bắt buộc theo giá trị đang chọn; nhãn không kèm chú thích điều kiện.

\- Khi người dùng đổi giá trị trường điều khiển, hệ thống cập nhật ngay nhãn, dấu `*` và trạng thái ẩn/hiện của các trường phụ thuộc; trường chuyển sang ẩn được xóa giá trị và xóa thông báo lỗi.

\- `Nội dung hướng dẫn/giải đáp`/`Kết quả thực hiện` không hiển thị dấu `*`; hồ sơ chưa nhập trường này thì icon/nút `Hoàn thành` không thao tác được.

\- Khi vi phạm, hệ thống tô viền đỏ các trường lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dưới trường và focus trường lỗi đầu tiên.

###### 4.3.3.7.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy bỏ | Button | Đóng màn hình và quay lại danh sách, không tự động lưu dữ liệu đang nhập. |
| 2 | Lưu thông tin | Button | Hiển thị ở chế độ Thêm mới, Sửa, Cập nhật kết quả. Khi người dùng click nút, hệ thống kiểm tra dữ liệu: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001], gồm cả `Lĩnh vực khác`, `Hình thức khác` khi đang hiển thị. Hệ thống hiển thị lỗi inline và không cho lưu. |
|  |  |  | **TH2 - Dữ liệu không hợp lệ**: Vi phạm [BR-VAL-007] hoặc [BR-FILE-014], hệ thống hiển thị lỗi inline và không cho lưu. |
|  |  |  | **TH3 - Hợp lệ**: Hệ thống lưu thông tin hướng dẫn/giải đáp, ghi lịch sử xử lý, đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-SYS-002].<br>- Hồ sơ thêm mới: hệ thống sinh `Mã hồ sơ`, lưu trực tiếp ở trạng thái "Đang xử lý".<br>- Hồ sơ đang cập nhật: giữ nguyên trạng thái hiện hành.<br>- `Lĩnh vực khác`, `Hình thức khác` chỉ lưu khi chọn `Khác`. |
| 3 | Sửa | Button | Chỉ hiển thị ở chế độ xem chi tiết, khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý".<br>- Hệ thống chuyển màn hình sang chế độ Sửa. |
| 4 | Cập nhật kết quả | Button | Chỉ hiển thị ở chế độ xem chi tiết, khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý".<br>- Hệ thống chuyển màn hình sang chế độ Cập nhật kết quả. |
| 5 | Hoàn thành | Button | Chỉ hiển thị khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý" và đã có kết quả (`Nội dung hướng dẫn/giải đáp`/`Kết quả thực hiện` đã nhập).<br>- Hệ thống mở [Popup Xác nhận hoàn thành - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-popup-hoan-thanh). |
| 6 | Xóa hồ sơ | Button | Control UI: Button màu đỏ, nhãn `Xóa`.<br>- Chỉ hiển thị ở chế độ xem chi tiết, khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý".<br>- Hệ thống mở [Popup Xác nhận xóa - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-popup-xoa); đồng ý xóa thì đóng màn hình, tải lại danh sách. |
| 7 | Xem file | Link | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. Link khóa mờ khi dòng chưa có file. |
| 8 | Tải lên | Button | Hệ thống mở trình chọn file cho dòng tài liệu tương ứng; sau khi chọn, hiển thị tên file tại cột `File đính kèm`. |
| 9 | Xóa | Icon button | Hệ thống xóa dòng tài liệu khỏi bảng ngay, không hiển thị popup xác nhận.<br>- Không hiển thị ở chế độ xem chi tiết. |
| 10 | Hủy bỏ / Đóng | Button | Ở chế độ Thêm mới, Sửa, Cập nhật kết quả: nút `Hủy bỏ`; ở chế độ xem chi tiết: nút `Đóng`. Hệ thống đóng màn hình, không lưu dữ liệu đang nhập. |

---

<a id="hd-popup-hoan-thanh"></a>
##### 4.3.3.7.4. Popup Xác nhận hoàn thành

###### 4.3.3.7.4.1. Màn hình

![Popup Xác nhận hoàn thành](images/UC_BTNN_HD_POPUP_Xac_nhan_hoan_thanh.png)

###### 4.3.3.7.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận". |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn hoàn thành hồ sơ [Mã hồ sơ] không?" theo [MSG-CFM-SYS-003]. |

###### 4.3.3.7.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, chuyển hồ sơ sang trạng thái "Hoàn thành", ghi lịch sử xử lý `Hoàn thành hồ sơ`, đóng [MH02 - Màn hình Thêm mới/Cập nhật hướng dẫn nghiệp vụ, giải đáp vướng mắc - Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#hd-mh02) (nếu đang mở) và tải lại danh sách. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, giữ nguyên trạng thái hồ sơ. |

---

<a id="hd-popup-xoa"></a>
##### 4.3.3.7.5. Popup Xác nhận xóa

###### 4.3.3.7.5.1. Màn hình

![Popup Xác nhận xóa](images/UC_BTNN_HD_POPUP_Xac_nhan_xoa.png)

###### 4.3.3.7.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận xóa dùng chung các màn Nghiệp vụ quản lý nhà nước về công tác BTNN.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu đỏ, kèm icon dấu hỏi màu đỏ. |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn xóa hồ sơ [Mã hồ sơ] không?" theo [MSG-CFM-SYS-001]. |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (đỏ). |

###### 4.3.3.7.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, xóa hồ sơ khỏi danh sách, tải lại danh sách và hiển thị [MSG-SUC-SYS-006].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |
