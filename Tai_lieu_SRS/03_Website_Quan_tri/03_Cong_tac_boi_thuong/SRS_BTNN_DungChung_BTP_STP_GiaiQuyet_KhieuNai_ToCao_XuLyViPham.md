#### 4.3.3.10. UC-BTNN-KNTC - Giải quyết khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN

##### 4.3.3.10.1. Mục đích

\- Cho phép quản lý thông tin khiếu nại, tố cáo, phản ánh, kiến nghị liên quan đến công tác bồi thường nhà nước; theo dõi quá trình xử lý, kết quả xử lý và biện pháp khắc phục/xử lý vi phạm, theo khoản 5 Điều 44 (Bộ Tư pháp) và khoản 4 Điều 45 (Ủy ban nhân dân cấp tỉnh, Sở Tư pháp giúp thực hiện) dự thảo Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước (bản gửi lấy ý kiến ngày 28/9/2026).

\- Cho phép liên kết hồ sơ với [vụ việc yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet), [hồ sơ hoàn trả - Quản lý xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#mh03-xem-chi-tiet-ho-so-hoan-tra), [hồ sơ theo dõi/đôn đốc - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_DungChung_BTP_STP_TheoDoi_DonDoc.md#tddd-mh03) hoặc [hồ sơ kiểm tra - Kiểm tra công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_DungChung_BTP_STP_KiemTra_CongTac.md#kt-mh04) khi nội dung phát sinh từ các nghiệp vụ này.

*a. Phân quyền*:

\- Quyền truy cập và quyền thao tác của người dùng theo [Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-kntc-xlvp).

\- Badge Menu trái: menu `Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN` hiển thị số hồ sơ `Đang xử lý` do đơn vị của người dùng đang đăng nhập tạo (hồ sơ đơn vị được thao tác); bằng 0 thì ẩn. Người dùng không có quyền nhập liệu: không có badge. Hồ sơ chuyển `Hoàn thành`: badge giảm tương ứng.

\- Phạm vi dữ liệu theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).

*b. Điều kiện thực hiện*:

\- Người dùng đã đăng nhập Website Quản trị và có [quyền truy cập - Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-kntc-xlvp) nhóm chức năng Công tác bồi thường nhà nước.

\- Nội dung tiếp nhận thuộc nhóm khiếu nại, tố cáo, phản ánh, kiến nghị hoặc xử lý vi phạm liên quan đến giải quyết bồi thường, cấp kinh phí/chi trả, xác định trách nhiệm hoàn trả, xử lý kỷ luật, quản lý nhà nước về công tác BTNN.

<a id="kntc-mh01"></a>
##### 4.3.3.10.2. MH01 - Màn hình Danh sách khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN

###### 4.3.3.10.2.1. Màn hình

![MH01 - Danh sách khiếu nại, tố cáo, xử lý vi phạm BTNN](images/UC_BTNN_KNTC_MH01_Danh_sach.png)

###### 4.3.3.10.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | Không | `Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN` | Control UI: Text heading (Read-only).<br>- Hiển thị đúng tên mục Menu `Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN`.<br>- Không có dòng mô tả dưới tiêu đề. |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối. |
| Mã hồ sơ | String(50) | Không | Trống | Tìm gần đúng theo mã hồ sơ. |
| Người/cơ quan gửi | String(255) | Không | Trống | Tìm gần đúng theo người/cơ quan gửi khiếu nại, tố cáo, phản ánh, kiến nghị. |
| Đơn vị thực hiện | List(String(50)) | Không | Tất cả | Control UI: Cây đơn vị chọn nhiều (Tree select) theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm theo tên.<br>- Hiển thị với mọi người dùng xem được danh sách (chốt 16/11/2026), theo [Cột và bộ lọc trên lưới - Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Cây gồm đơn vị trong phạm vi xem, theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp): người dùng thuộc Bộ Tư pháp, Cục: các Sở Tư pháp và đơn vị trực thuộc; người dùng thuộc Sở Tư pháp: Sở mình và đơn vị trực thuộc; người dùng thuộc UBND cấp tỉnh: các Sở Tư pháp trực thuộc và đơn vị trực thuộc.<br>- Mỗi nút có ô tích; tích nút cha thì tích toàn bộ nút con.<br>- `Tất cả`: không lọc.<br>- Nút `Các Sở Tư pháp`: chỉ hiển thị với người dùng thuộc Bộ Tư pháp, Cục; tích nhanh toàn bộ các Sở Tư pháp trong cây.<br>- Chọn từ 02 đơn vị trở lên: ô hiển thị "Đã chọn [n] đơn vị".<br>- Lọc bản ghi có `Đơn vị thực hiện` hoặc đơn vị công tác của `Cán bộ xử lý` thuộc các đơn vị đã tích. |
| Loại nội dung | Enum(String(100)) | Không | Tất cả | Gồm:<br>+ Tất cả<br>+ Khiếu nại<br>+ Tố cáo<br>+ Phản ánh<br>+ Kiến nghị<br>+ Xử lý vi phạm |
| Nhóm nghiệp vụ liên quan | Enum(String(100)) | Không | Tất cả | Gồm:<br>+ Tất cả<br>+ Giải quyết yêu cầu bồi thường<br>+ Cấp kinh phí bồi thường và chi trả tiền bồi thường<br>+ Xác định trách nhiệm hoàn trả<br>+ Xử lý kỷ luật<br>+ Quản lý nhà nước về công tác BTNN<br>+ Kiểm tra công tác BTNN<br>+ Đôn đốc công tác BTNN |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Gồm:<br>+ Tất cả<br>+ Đang xử lý<br>+ Hoàn thành |
| Từ ngày | Date | Không | Trống | Ngày tiếp nhận từ, áp dụng [BR-VAL-007]. |
| Đến ngày | Date | Không | Trống | Ngày tiếp nhận đến, áp dụng [BR-VAL-007]. |
| Thêm mới | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Xóa bộ lọc | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Tìm kiếm | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Kết xuất Excel | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Bảng danh sách | String(255) | Không | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề và số lượng bản ghi phía trên bảng; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Phạm vi bản ghi theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Bản ghi người dùng không được thao tác: các icon thao tác hiển thị mờ.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải trang đầu tiên (Trang 1) với số lượng mặc định 20 bản ghi.<br>- Sắp xếp mặc định: Sắp xếp theo "Ngày tiếp nhận" giảm dần (mới nhất hiển thị lên đầu).<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [Danh mục MessageList - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#danh-muc-message-list) [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Số thứ tự dòng trên trang hiện tại. |
| Mã hồ sơ | String(50) | Không | Theo dữ liệu | Người dùng click dòng dữ liệu để mở chi tiết. |
| Người/cơ quan gửi | String(255) | Không | Theo dữ liệu | Hiển thị chủ thể gửi nội dung. |
| Loại nội dung | Enum(String(100)) | Không | Theo dữ liệu | Hiển thị loại nội dung. |
| Nhóm nghiệp vụ liên quan | Enum(String(100)) | Không | Theo dữ liệu | Hiển thị nghiệp vụ BTNN liên quan. |
| Mã vụ việc liên quan | String(50) | Không | Theo dữ liệu | Hiển thị mã vụ việc nếu có liên kết. |
| Ngày tiếp nhận | Date | Không | Theo dữ liệu | Hỗ trợ sắp xếp. |
| Cán bộ xử lý | String(100) | Không | Theo dữ liệu | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập hồ sơ (người tạo). |
| Đơn vị thực hiện | String(255) | Không | Theo dữ liệu | Control UI: Text (Read-only).<br>- Hiển thị với mọi người dùng xem được danh sách (chốt 16/11/2026), theo [Cột và bộ lọc trên lưới - Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị tên đơn vị thực hiện của bản ghi. |
| Trạng thái | Enum(String(50)) | Không | Theo dữ liệu | Hiển thị dạng badge. |
| Thao tác | String(255) | Không | Theo trạng thái | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>+ Cập nhật kết quả: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>+ Hoàn thành: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý" và đã có kết quả (`Kết quả thực hiện biện pháp` đã nhập); trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Xem chi tiết bằng click dòng dữ liệu.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Phân trang | String(255) | Không | 20 bản ghi/trang | Control UI: Pagination.<br>- Cho phép chọn cấu hình số lượng bản ghi hiển thị trên mỗi trang gồm: 10, 20, 50, 100 bản ghi/trang; mặc định chọn sẵn 20 bản ghi/trang.<br>- Đầy đủ các nút điều hướng trang: Đầu (&#124;&lt;&lt;), Trước (&lt;), các số trang, Sau (&gt;), Cuối (&gt;&gt;&#124;).<br>- Hiển thị dải bản ghi: "Hiển thị [từ] - [đến] của [tổng số] bản ghi". |

###### 4.3.3.10.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thêm mới | Button | Mở [MH02 - Màn hình Thêm mới/Cập nhật khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-mh02) ở chế độ thêm mới.<br>- Chỉ hiển thị khi người dùng có quyền nhập liệu theo [Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-kntc-xlvp). |
| 2 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Nếu `Từ ngày` lớn hơn `Đến ngày`, vi phạm [BR-VAL-007], hệ thống hiển thị cảnh báo lỗi [MSG-ERR-VAL-007] và không thực hiện tìm kiếm. |
|  |  |  | **TH Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống lọc và hiển thị danh sách các bản ghi thỏa mãn đồng thời các tiêu chí tìm kiếm/lọc đã nhập/chọn, hiển thị kết quả lên bảng và đưa về Trang 1. |
|  |  |  | **TH Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [Danh mục MessageList - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#danh-muc-message-list) [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái ẩn hoặc khóa mờ (Disabled); nút "Kết xuất Excel" (nếu có) ở trạng thái khóa mờ kèm tooltip *"Không có dữ liệu để kết xuất Excel"*. |
|  |  |  | **TH Đơn vị của người dùng không thuộc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp)**: bảng kết quả hiển thị 01 dòng căn giữa, in nghiêng: "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này.". |
| 3 | Xóa bộ lọc | Button | Hệ thống xóa tiêu chí lọc, đưa về giá trị mặc định và tải lại danh sách. |
| 4 | Kết xuất Excel | Button | Kết xuất danh sách ra tệp Excel theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: toàn bộ bản ghi thỏa mãn điều kiện tìm kiếm hiện hành, không giới hạn theo trang.<br>- Cột xuất theo thứ tự lưới, không gồm cột Thao tác: STT, Mã hồ sơ, Người/cơ quan gửi, Loại nội dung, Nhóm nghiệp vụ liên quan, Mã vụ việc liên quan, Ngày tiếp nhận, Cán bộ xử lý, Trạng thái.<br>- Tên tệp: `yyyyMMdd_Danh_sach_khieu_nai_to_cao_xu_ly_vi_pham.xlsx`. |
|  |  |  | **TH1 - Không có dữ liệu**: Hệ thống hiển thị [MSG-WRN-SYS-001] và không tải tệp. |
|  |  |  | **TH2 - Có dữ liệu**: Hệ thống tải tệp Excel về máy người dùng. |
| 5 | Click dòng dữ liệu | Row click | Mở [MH02 - Màn hình Thêm mới/Cập nhật khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-mh02) ở chế độ xem chi tiết (chỉ xem) với mọi trạng thái.<br>- Mọi trường hồ sơ bị khóa (ô nhập, combobox, cây đơn vị, ô ngày), nền xám nhạt; nút `Tìm kiếm`, `Tìm kiếm nâng cao` vụ việc bị khóa.<br>- Nút chân màn hình: `Đóng` và đúng các thao tác đang sáng trên lưới của hồ sơ, theo thứ tự icon: `Sửa`, `Cập nhật kết quả`, `Hoàn thành`, `Xóa`.<br>- Hồ sơ "Hoàn thành" hoặc của đơn vị khác: chỉ xem, chân màn hình chỉ có `Đóng`.<br>- Muốn sửa phải bấm `Sửa` hoặc `Cập nhật kết quả`. |
| 6 | Sửa | Icon button | Chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Mở [MH02 - Màn hình Thêm mới/Cập nhật khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-mh02) ở chế độ Sửa. |
| 7 | Cập nhật kết quả | Icon button | Chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Mở [MH02 - Màn hình Thêm mới/Cập nhật khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-mh02) ở chế độ Cập nhật kết quả, tiêu đề "Cập nhật kết quả Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN".<br>- Chỉ nhập được trường `Kết quả thực hiện biện pháp` (khách hàng chốt 16/11/2026: 01 trường chung, không tách riêng kết quả xác minh/xử lý và biện pháp xử lý/khắc phục); các trường hồ sơ khác và bảng Tài liệu đính kèm hiển thị khóa (chỉ xem), nền xám nhạt.<br>- Nút chân màn hình: `Hủy bỏ`, `Lưu thông tin`; không có nút `Hoàn thành`.<br>- Lưu thành công: giữ nguyên trạng thái "Đang xử lý", ghi lịch sử `Cập nhật`, đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-SYS-002]. |
| 8 | Hoàn thành | Icon button | Chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý" và đã có kết quả (`Kết quả thực hiện biện pháp` đã nhập); trường hợp khác hiển thị mờ.<br>- Chưa có kết quả: icon hiển thị mờ, tooltip "Cần cập nhật kết quả trước khi hoàn thành".<br>- Hệ thống mở [Popup Xác nhận hoàn thành - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-popup-hoan-thanh), không mở form. |
| 9 | Xóa | Icon button | Chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [Popup Xác nhận xóa - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-popup-xoa). |

<a id="kntc-mh02"></a>
##### 4.3.3.10.3. MH02 - Màn hình Thêm mới/Cập nhật khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN

###### 4.3.3.10.3.1. Màn hình

![MH02 - Thêm mới hoặc cập nhật khiếu nại, tố cáo, xử lý vi phạm BTNN](images/UC_BTNN_KNTC_MH02_Form.png)

###### 4.3.3.10.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Thêm mới: "Thêm mới Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN".<br>- Sửa: "Sửa Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN".<br>- Cập nhật kết quả: "Cập nhật kết quả Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN".<br>- Chi tiết: "Chi tiết Khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| Loại nội dung | Enum(String(100)) | Có | Khiếu nại | Gồm:<br>+ Khiếu nại<br>+ Tố cáo<br>+ Phản ánh<br>+ Kiến nghị<br>+ Xử lý vi phạm |
| Ngày tiếp nhận | Date | Có | Ngày hiện tại | Áp dụng [BR-VAL-001]. |
| Người/cơ quan gửi | String(255) | Có | Trống | Tên người, cơ quan, tổ chức gửi nội dung. |
| Thông tin liên hệ | String(255) | Không | Trống | Số điện thoại, email hoặc địa chỉ liên hệ nếu có. |
| Nhóm nghiệp vụ liên quan | Enum(String(100)) | Có | Trống | Gồm các giá trị tại [MH01 - Màn hình Danh sách khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-mh01). |
| Mã vụ việc liên quan | String(50) | Không | Trống | Cho phép liên kết [vụ việc yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) hoặc [hồ sơ hoàn trả - Quản lý xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#mh03-xem-chi-tiet-ho-so-hoan-tra) nếu có. |
| Cơ quan/cá nhân bị phản ánh | String(255) | Không | Trống | Cơ quan, tổ chức, cá nhân liên quan đến nội dung phản ánh/khiếu nại/tố cáo. |
| Nội dung tiếp nhận | Text(4000) | Có | Trống | Nội dung khiếu nại, tố cáo, phản ánh, kiến nghị hoặc nội dung vi phạm cần xử lý. |
| Mức độ ưu tiên | Enum(String(50)) | Có | Bình thường | Gồm:<br>+ Bình thường<br>+ Khẩn<br>+ Rất khẩn |
| Đơn vị/cán bộ xử lý | String(255) | Có | Trống | Đơn vị hoặc cán bộ được phân công xử lý. |
| Hạn xử lý | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy".<br>- Hạn xử lý nội dung tiếp nhận.<br>- Khi có nhập: không được nhỏ hơn `Ngày tiếp nhận` (người dùng chốt 16/11/2026); vi phạm hiển thị [MSG-ERR-BTNN-KNTC-001] dưới ô, không cho lưu. |
| Kết quả thực hiện biện pháp | Text(4000) | Không | Trống | Control UI: Textarea chiếm trọn hàng.<br>- 01 trường chung ghi kết quả xác minh/xử lý, biện pháp xử lý/khắc phục và kết quả thực hiện biện pháp (khách hàng chốt 16/11/2026); không tách thành nhiều trường.<br>- Thêm mới, Sửa: không hiển thị.<br>- Cập nhật kết quả: chỉ trường này nhập được; các trường khác khóa.<br>- Xem chi tiết: hiển thị chỉ xem; chưa nhập hiển thị "-".<br>- Đã nhập thì hồ sơ đủ điều kiện `Hoàn thành`. |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa (hiển thị popup xác nhận trước khi xóa dòng)<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Thêm mới: bảng có 01 dòng trống, không có dòng tài liệu mặc định; Sửa: theo tài liệu đã lưu của bản ghi.<br>- Ở chế độ Cập nhật kết quả: bảng khóa như chế độ xem chi tiết.<br>- Ở chế độ xem chi tiết: bảng chỉ đọc, cột `Thao tác` gồm `Xem file`, `Tải file` (tải tệp về máy); không có nút `Tải file` lên, `Xóa`, `Thêm tài liệu`.<br>- Áp dụng [BR-FILE-014]. |
| **Lịch sử xử lý** | List(Object) | Không | Theo dữ liệu | Control UI: Data grid (Read-only), đặt ở cuối màn hình, dưới khối Tài liệu đính kèm; mới nhất ở trên.<br>- Tiêu đề khối: `Lịch sử xử lý`.<br>- 03 cột: `Thời điểm` (`hh:mm dd/mm/yyyy`), `Người thực hiện` (họ và tên), `Nội dung` (tên thao tác in đậm, dòng dưới là nội dung).<br>- Thao tác ghi lịch sử: `Thêm mới` ("Trạng thái: Đang xử lý."); `Cập nhật` ("Cập nhật thông tin xử lý."); `Hoàn thành` ("Trạng thái: Đang xử lý → Hoàn thành.").<br>- Thêm mới: không hiển thị khối; không có dữ liệu: không hiển thị khối. |
| Hủy bỏ | String(50) | Không | Hiển thị | Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Lưu thông tin | String(50) | Không | Hiển thị | Control UI: Button.<br>- Hiển thị ở chế độ Thêm mới, Sửa, Cập nhật kết quả.<br>- Chi tiết nghiệp vụ xem tại bảng Chức năng trên màn hình. |
| Hoàn thành | String(50) | Không | Theo điều kiện | Control UI: Button.<br>- Chỉ hiển thị ở chế độ xem chi tiết, cùng điều kiện icon `Hoàn thành` trên danh sách.<br>- Không hiển thị ở chế độ Thêm mới, Sửa, Cập nhật kết quả. |

###### 4.3.3.10.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy bỏ | Button | Đóng màn hình và quay lại danh sách, không tự động lưu dữ liệu đang nhập. |
| 2 | Lưu thông tin | Button | Hiển thị ở chế độ Thêm mới, Sửa, Cập nhật kết quả.<br>- TH1 (Bỏ trống trường bắt buộc): Vi phạm [BR-VAL-001], hệ thống hiển thị lỗi inline và không cho lưu. |
|  |  |  | TH2 (Dữ liệu không hợp lệ): `Hạn xử lý` nhỏ hơn `Ngày tiếp nhận` hiển thị [MSG-ERR-BTNN-KNTC-001]; tệp vi phạm [BR-FILE-014]; hệ thống hiển thị lỗi inline và không cho lưu. |
|  |  |  | TH Hợp lệ: Hệ thống lưu thông tin hồ sơ (Thêm mới: sinh `Mã hồ sơ`, lưu trực tiếp ở trạng thái "Đang xử lý"; Sửa/Cập nhật kết quả: giữ nguyên trạng thái), ghi lịch sử xử lý, đóng màn hình và tải lại danh sách. |
| 3 | Sửa | Button | Chỉ hiển thị ở chế độ xem chi tiết, khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý".<br>- Hệ thống chuyển màn hình sang chế độ Sửa. |
| 4 | Cập nhật kết quả | Button | Chỉ hiển thị ở chế độ xem chi tiết, khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý".<br>- Hệ thống chuyển màn hình sang chế độ Cập nhật kết quả. |
| 5 | Hoàn thành | Button | Chỉ hiển thị khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý" và đã có kết quả (`Kết quả thực hiện biện pháp` đã nhập).<br>- Hệ thống mở [Popup Xác nhận hoàn thành - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-popup-hoan-thanh). |
| 6 | Xóa hồ sơ | Button | Control UI: Button màu đỏ, nhãn `Xóa`.<br>- Chỉ hiển thị ở chế độ xem chi tiết, khi hồ sơ do đơn vị của người dùng tạo, ở trạng thái "Đang xử lý".<br>- Hệ thống mở [Popup Xác nhận xóa - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-popup-xoa); đồng ý xóa thì đóng màn hình, tải lại danh sách. |
| 7 | Xem file | Link | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. Link khóa mờ khi dòng chưa có file. |
| 8 | Tải lên | Button | Hệ thống mở trình chọn file cho dòng tài liệu tương ứng; sau khi chọn, hiển thị tên file tại cột `File đính kèm`. |
| 9 | Xóa | Icon button | Hệ thống hiển thị popup xác nhận theo [MSG-CFM-SYS-001] với nội dung "Bạn có chắc chắn muốn xóa bản ghi "[Tên tài liệu, văn bản]" không?"; dòng chưa nhập tên tài liệu thì thay bằng tên tệp (người dùng chốt 16/11/2026, thống nhất với Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường).<br>- `Đồng ý`: đóng popup, xóa dòng tài liệu khỏi bảng; bảng chỉ còn 01 dòng thì đưa dòng về trống. Tài liệu đã lưu chỉ bị xóa khi người dùng bấm `Lưu thông tin`.<br>- `Hủy bỏ`: đóng popup, giữ nguyên dòng.<br>- Không hiển thị ở chế độ xem chi tiết, Cập nhật kết quả. |
| 10 | Hủy bỏ / Đóng | Button | Ở chế độ Thêm mới, Sửa, Cập nhật kết quả: nút `Hủy bỏ`; ở chế độ xem chi tiết: nút `Đóng`. Hệ thống đóng màn hình, không lưu dữ liệu đang nhập. |

---

<a id="kntc-popup-hoan-thanh"></a>
##### 4.3.3.10.4. Popup Xác nhận hoàn thành

###### 4.3.3.10.4.1. Màn hình

![Popup Xác nhận hoàn thành](images/UC_BTNN_KNTC_POPUP_Xac_nhan_hoan_thanh.png)

###### 4.3.3.10.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận". |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn hoàn thành hồ sơ [Mã hồ sơ] không?" theo [MSG-CFM-SYS-003]. |

###### 4.3.3.10.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, chuyển hồ sơ sang trạng thái "Hoàn thành", ghi lịch sử xử lý `Hoàn thành hồ sơ`, đóng [MH02 - Màn hình Thêm mới/Cập nhật khiếu nại, tố cáo, xử lý vi phạm trong công tác BTNN - Giải quyết khiếu nại, tố cáo, xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](#kntc-mh02) (nếu đang mở) và tải lại danh sách. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, giữ nguyên trạng thái hồ sơ. |

---

<a id="kntc-popup-xoa"></a>
##### 4.3.3.10.5. Popup Xác nhận xóa

###### 4.3.3.10.5.1. Màn hình

![Popup Xác nhận xóa](images/UC_BTNN_KNTC_POPUP_Xac_nhan_xoa.png)

###### 4.3.3.10.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận xóa dùng chung các màn Nghiệp vụ quản lý nhà nước về công tác BTNN.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu đỏ, kèm icon dấu hỏi màu đỏ. |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn xóa hồ sơ [Mã hồ sơ] không?" theo [MSG-CFM-SYS-001]. |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (đỏ). |

###### 4.3.3.10.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, xóa hồ sơ khỏi danh sách, tải lại danh sách và hiển thị [MSG-SUC-SYS-006].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |
