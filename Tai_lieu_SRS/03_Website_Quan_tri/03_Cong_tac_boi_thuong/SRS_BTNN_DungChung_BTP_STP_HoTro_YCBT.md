#### 4.3.3.9. UC479-480 - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường

##### 4.3.3.9.1. Mục đích

\- Cho phép cán bộ Sở Tư pháp ghi nhận, theo dõi và thống kê các trường hợp đã hướng dẫn, hỗ trợ người bị thiệt hại (hoặc người đại diện/người thừa kế hợp pháp) thực hiện thủ tục yêu cầu bồi thường nhà nước (chuẩn bị hồ sơ, xác định cơ quan có trách nhiệm giải quyết, hướng dẫn trình tự/thủ tục theo Luật Trách nhiệm bồi thường của Nhà nước), theo khoản 3 Điều 45 dự thảo Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước (bản gửi lấy ý kiến ngày 28/9/2026).

*a. Phân quyền*

\- Quyền truy cập và quyền thao tác của người dùng theo [Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-ho-tro-nbth).

\- Phạm vi dữ liệu theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website quản trị.

\- Người dùng được [phân quyền - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-ho-tro-nbth) truy cập màn hình `Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường`.

*c. Quy tắc chung*

<a id="ht-trang-thai"></a>
**Trạng thái hồ sơ hỗ trợ**

| Trạng thái | Badge | Ghi chú |
| :--- | :--- | :--- |
| Đang thực hiện | Xanh dương | Giá trị mặc định khi thêm mới; được sửa, xóa. |
| Dừng xử lý | Đỏ nhạt | Trạng thái kết thúc; bắt buộc nhập `Lý do dừng xử lý`; chỉ xem, không sửa, không xóa. |
| Hoàn thành | Xanh lá | Trạng thái kết thúc; chỉ xem, không sửa, không xóa. |

\- Đổi trạng thái bằng chức năng `Sửa` khi hồ sơ đang ở trạng thái `Đang thực hiện`.

<a id="ht-lich-su-cap-nhat"></a>
**Quy tắc ghi Lịch sử cập nhật**

\- Hệ thống tự ghi khi lưu bản ghi ở chế độ Sửa; không có nút, popup riêng. Thêm mới không ghi.

\- Sửa: so sánh trước và sau khi lưu; có ít nhất 01 thay đổi thì ghi 01 dòng, không có thay đổi thì không ghi. Nội dung thay đổi, mỗi thay đổi 01 dòng:<br>+ Trường tại nhóm `Thông tin người được hỗ trợ` và nhóm `Thông tin hỗ trợ`, gồm cả `Tỉnh/Thành phố`, `Phường/Xã`, `Trạng thái`, `Lý do dừng xử lý`: dạng `[Tên trường]: [Giá trị cũ] → [Giá trị mới]`, ví dụ "Trạng thái: Đang thực hiện → Hoàn thành"; giá trị trống ghi "(trống)".<br>+ `Nội dung yêu cầu hỗ trợ`, `Nội dung đã hướng dẫn/hỗ trợ`: chỉ ghi "[Tên trường]: đã cập nhật".<br>+ `Tài liệu đính kèm`: tệp được tải lên ghi "Tài liệu đính kèm: thêm [Tên tài liệu] ([Tên tệp])"; tệp bị xóa ghi "Tài liệu đính kèm: xóa [Tên tài liệu] ([Tên tệp])".

\- `Thời điểm`: thời điểm lưu; `Người cập nhật`: cán bộ đang đăng nhập.

---

<a id="ht-mh01"></a>
##### 4.3.3.9.2. MH01 - Màn hình Danh sách hỗ trợ, hướng dẫn người bị thiệt hại

###### 4.3.3.9.2.1. Màn hình

![MH01 - Màn hình Danh sách hỗ trợ, hướng dẫn người bị thiệt hại](images/UC479_480_MH01_Danh_sach_ho_tro.png)

###### 4.3.3.9.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Họ và tên người được hỗ trợ | String(255) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập họ và tên người được hỗ trợ...".<br>- Tìm gần đúng; không phân biệt hoa thường, có dấu/không dấu. |
| Số điện thoại | String(50) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số điện thoại...".<br>- Tìm gần đúng; không phân biệt hoa thường, có dấu/không dấu. |
| Đơn vị thực hiện | List(String(50)) | Không | Tất cả | Control UI: Cây đơn vị chọn nhiều (Tree select) theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm theo tên.<br>- Hiển thị với mọi người dùng xem được danh sách (chốt 16/11/2026), theo [Cột và bộ lọc trên lưới - Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Cây gồm đơn vị trong phạm vi xem, theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp): người dùng thuộc Bộ Tư pháp, Cục: các Sở Tư pháp và đơn vị trực thuộc; người dùng thuộc Sở Tư pháp: Sở mình và đơn vị trực thuộc; người dùng thuộc UBND cấp tỉnh: các Sở Tư pháp trực thuộc và đơn vị trực thuộc.<br>- Mỗi nút có ô tích; tích nút cha thì tích toàn bộ nút con.<br>- `Tất cả`: không lọc.<br>- Nút `Các Sở Tư pháp`: chỉ hiển thị với người dùng thuộc Bộ Tư pháp, Cục; tích nhanh toàn bộ các Sở Tư pháp trong cây.<br>- Chọn từ 02 đơn vị trở lên: ô hiển thị "Đã chọn [n] đơn vị".<br>- Lọc bản ghi có `Đơn vị thực hiện` hoặc đơn vị công tác của `Cán bộ xử lý` thuộc các đơn vị đã tích. |
| Hình thức hỗ trợ | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Trực tiếp tại trụ sở<br>+ Qua điện thoại<br>+ Qua văn bản/email<br>+ Khác |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Đang thực hiện<br>+ Dừng xử lý<br>+ Hoàn thành |
| Từ ngày hỗ trợ | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy". |
| Đến ngày hỗ trợ | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy". |
| **II. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề và số lượng bản ghi phía trên bảng; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Phạm vi bản ghi theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Bản ghi người dùng không được thao tác: các icon thao tác hiển thị mờ.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải Trang 1.<br>- Sắp xếp mặc định: theo "Ngày tạo" giảm dần.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [Danh mục MessageList - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#danh-muc-message-list) [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Theo trang hiện tại | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Họ và tên người được hỗ trợ | String(100) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Số điện thoại | String(20) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Hình thức hỗ trợ | Enum(String(50)) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Vụ việc liên quan | String(50) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi.<br>- Hiển thị `-` nếu chưa gắn mã vụ việc. |
| Ngày hỗ trợ | Date | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Định dạng `dd/mm/yyyy`. |
| Cán bộ xử lý | String(100) | Không | Theo dữ liệu hệ thống | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập bản ghi (người tạo). |
| Đơn vị thực hiện | String(255) | Không | Theo dữ liệu hệ thống | Control UI: Text (Read-only).<br>- Hiển thị với mọi người dùng xem được danh sách (chốt 16/11/2026), theo [Cột và bộ lọc trên lưới - Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị tên đơn vị thực hiện của bản ghi. |
| Trạng thái | Enum(String(50)) | Không | Theo dữ liệu hệ thống | Control UI: Badge theo [Trạng thái hồ sơ hỗ trợ - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-trang-thai).<br>- Chỉ đọc. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái `Đang thực hiện`; trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái `Đang thực hiện`; trường hợp khác hiển thị mờ.<br>- Xem chi tiết bằng click dòng dữ liệu.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Phân trang | - | - | 20 bản ghi/trang | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.3.9.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Nếu `Từ ngày hỗ trợ` lớn hơn `Đến ngày hỗ trợ`, vi phạm [BR-VAL-007], hệ thống hiển thị cảnh báo lỗi [MSG-ERR-VAL-007] và không thực hiện tìm kiếm. |
|  |  |  | **TH2 - Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống hiển thị danh sách các bản ghi thỏa mãn đồng thời các tiêu chí đã nhập/chọn và đưa về Trang 1. |
|  |  |  | **TH3 - Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa (`colspan`), in nghiêng với nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ. |
|  |  |  | **TH4 - Đơn vị của người dùng không thuộc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp)**: bảng kết quả hiển thị 01 dòng căn giữa, in nghiêng: "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này.". |
| 2 | Xóa bộ lọc | Button | Hệ thống xóa toàn bộ tiêu chí tìm kiếm đã nhập/chọn, thiết lập các ô lọc về giá trị mặc định. |
| 3 | Thêm mới | Button | Chỉ hiển thị khi người dùng có quyền nhập liệu theo [Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-ho-tro-nbth).<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa hỗ trợ, hướng dẫn người bị thiệt hại - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-mh03) ở chế độ Thêm mới với form thông tin để trống. |
| 4 | Kết xuất Excel | Button | Kết xuất danh sách ra tệp Excel theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: toàn bộ bản ghi thỏa mãn điều kiện tìm kiếm hiện hành, không giới hạn theo trang.<br>- Cột xuất theo thứ tự lưới, không gồm cột Thao tác: STT, Họ và tên người được hỗ trợ, Số điện thoại, Hình thức hỗ trợ, Vụ việc liên quan, Ngày hỗ trợ, Cán bộ xử lý, Trạng thái.<br>- Tên tệp: `yyyyMMdd_Danh_sach_ho_tro_nguoi_bi_thiet_hai.xlsx`. |
|  |  |  | **TH1 - Không có dữ liệu**: Hệ thống hiển thị [MSG-WRN-SYS-001] và không tải tệp. |
|  |  |  | **TH2 - Có dữ liệu**: Hệ thống tải tệp Excel về máy người dùng. |
| 5 | Sắp xếp cột | Header cột | Áp dụng trên các cột:<br>+ Họ và tên người được hỗ trợ<br>+ Số điện thoại<br>+ Hình thức hỗ trợ |
|  |  |  | **TH1 - Chọn lại cột đang sắp xếp**: Hệ thống đảo chiều sắp xếp tăng dần/giảm dần và cập nhật icon mũi tên trên tiêu đề cột. |
|  |  |  | **TH2 - Chọn cột khác**: Hệ thống sắp xếp danh sách theo cột được chọn. |
| 6 | Row click | Row click | Khi người dùng click vào bất kỳ vị trí nào trên dòng dữ liệu (trừ các nút thao tác), hệ thống mở [MH02 - Màn hình Chi tiết hỗ trợ, hướng dẫn người bị thiệt hại - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-mh02) ở chế độ chỉ xem; muốn sửa phải bấm `Sửa`. |
| 7 | Sửa | Icon button | Chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái `Đang thực hiện`; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa hỗ trợ, hướng dẫn người bị thiệt hại - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-mh03) ở chế độ Sửa với dữ liệu hiện tại của bản ghi được điền sẵn. |
| 8 | Xóa | Icon button | Chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái `Đang thực hiện`; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [Popup Xác nhận xóa - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-popup-xoa).<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 9 | Phân trang & chuyển trang | Pagination | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

---

<a id="ht-mh02"></a>
##### 4.3.3.9.3. MH02 - Màn hình Chi tiết hỗ trợ, hướng dẫn người bị thiệt hại

###### 4.3.3.9.3.1. Màn hình

![MH02 - Màn hình Chi tiết hỗ trợ, hướng dẫn người bị thiệt hại](images/UC479_480_MH02_Chi_tiet_ho_tro.png)

###### 4.3.3.9.3.2. Mô tả thông tin trên màn hình

\- Màn hình chỉ xem: các trường hiển thị dạng ô bị khóa (ô nhập, combobox, ô ngày), nền xám nhạt; không hiển thị dấu bắt buộc (*) và placeholder.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Chi tiết: "Chi tiết Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **I. Thông tin người được hỗ trợ** | - | - | - | Control UI: Tiêu đề nhóm "Thông tin người được hỗ trợ". |
| Họ và tên người được hỗ trợ | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Số điện thoại liên hệ | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Số giấy tờ thân nhân | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Tỉnh/Thành phố | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Phường/Xã | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Địa chỉ liên hệ | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| **II. Thông tin hỗ trợ** | - | - | - | Control UI: Tiêu đề nhóm "Thông tin hỗ trợ". |
| Hình thức hỗ trợ | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Hình thức hỗ trợ khác | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Hình thức hỗ trợ` là `Khác`. |
| Ngày hỗ trợ | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Trạng thái | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Lý do dừng xử lý | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Trạng thái` là `Dừng xử lý`. |
| Vụ việc yêu cầu bồi thường liên quan | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Nội dung yêu cầu hỗ trợ | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Nội dung đã hướng dẫn/hỗ trợ | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| **III. Tài liệu đính kèm** |  |  |  |  |
| Tài liệu đính kèm | List(File) | - | Theo bản ghi | Control UI: Bảng chỉ đọc gồm các cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`.<br>- Cột `Thao tác` gồm:<br>+ Xem file<br>+ Tải file (tải tệp về máy)<br>- Không có nút `Tải file` lên, icon Xóa dòng, nút `Thêm tài liệu`.<br>- Bản ghi không có tài liệu: ẩn khối. |
| **IV. Lịch sử cập nhật** |  |  |  | Chỉ xem; ghi nhận theo [Quy tắc ghi Lịch sử cập nhật - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-lich-su-cap-nhat). |
| Lịch sử cập nhật | List | - | Theo dữ liệu hệ thống | Control UI: Bảng gồm các cột:<br>+ `Thời điểm`: định dạng `hh:mm dd/mm/yyyy`.<br>+ `Người cập nhật`: họ tên cán bộ thực hiện.<br>+ `Nội dung thay đổi`: mỗi trường thay đổi trên 01 dòng.<br>- Sắp xếp mới nhất ở trên.<br>- Không có dữ liệu: hiển thị "Chưa có lịch sử cập nhật.".<br>- Không có chức năng sửa, xóa dòng lịch sử hay khôi phục phiên bản cũ. |

###### 4.3.3.9.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file / Tải file | Icon button | Xem file: hệ thống mở nội dung file theo quy tắc xem file tại [BR-FILE-014].<br>- Tải file: hệ thống tải tệp về máy. |
| 2 | Sửa | Button | Chỉ hiển thị khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái `Đang thực hiện`.<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa hỗ trợ, hướng dẫn người bị thiệt hại - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-mh03) ở chế độ Sửa với dữ liệu hiện tại của bản ghi được điền sẵn. |
| 3 | Xóa | Button | Chỉ hiển thị khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái `Đang thực hiện`.<br>- Hệ thống mở [Popup Xác nhận xóa - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-popup-xoa); nếu người dùng chọn `Đồng ý`, hệ thống xóa bản ghi, đóng màn hình chi tiết và quay lại [MH01 - Màn hình Danh sách hỗ trợ, hướng dẫn người bị thiệt hại - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-mh01).<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 4 | Đóng | Button | Control UI: Button, nút đầu tiên của chân màn hình.<br>- Luôn hiển thị.<br>- Hệ thống đóng màn hình chi tiết và quay lại [MH01 - Màn hình Danh sách hỗ trợ, hướng dẫn người bị thiệt hại - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-mh01).<br>- Chân màn hình hiển thị đúng các thao tác đang sáng trên lưới của bản ghi, theo thứ tự icon: `Sửa`, `Xóa`. |

---

<a id="ht-mh03"></a>
##### 4.3.3.9.4. MH03 - Màn hình Thêm mới/Sửa hỗ trợ, hướng dẫn người bị thiệt hại

###### 4.3.3.9.4.1. Màn hình

![MH03 - Màn hình Thêm mới/Sửa hỗ trợ, hướng dẫn người bị thiệt hại](images/UC479_480_MH03_Them_moi_sua_ho_tro.png)

###### 4.3.3.9.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Thêm mới: "Thêm mới Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường".<br>- Sửa: "Sửa Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **I. Thông tin người được hỗ trợ** | - | - | - | Control UI: Tiêu đề nhóm "Thông tin người được hỗ trợ", chiếm trọn hàng. |
| Họ và tên người được hỗ trợ | String(100) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập họ và tên người được hỗ trợ...". |
| Số điện thoại liên hệ | String(20) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số điện thoại liên hệ...".<br>- Áp dụng rule số điện thoại [BR-VAL-003] khi có nhập. |
| Số giấy tờ thân nhân | String(20) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số giấy tờ thân nhân...". |
| Tỉnh/Thành phố | Enum(String(100)) | Không | Trống | Control UI: Combobox có tìm kiếm.<br>- Tham chiếu Danh mục địa bàn (cấp Tỉnh/Thành phố).<br>- Cho phép gõ tìm theo Mã hoặc Tên.<br>- Placeholder: `Gõ Mã hoặc Tên Tỉnh/Thành phố...`.<br>- Đổi `Tỉnh/Thành phố`: xóa giá trị `Phường/Xã` không thuộc tỉnh mới. |
| Phường/Xã | Enum(String(100)) | Không | Trống | Control UI: Combobox có tìm kiếm.<br>- Tham chiếu Danh mục địa bàn (cấp Phường/Xã), lọc theo `Tỉnh/Thành phố` đã chọn.<br>- Cho phép gõ tìm theo Mã hoặc Tên.<br>- Placeholder: `Gõ Mã hoặc Tên Phường/Xã...`.<br>- Chưa chọn `Tỉnh/Thành phố`: khóa (Disabled), placeholder `Vui lòng chọn Tỉnh/Thành phố trước`. |
| Địa chỉ liên hệ | Text(1000) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập địa chỉ liên hệ...". |
| **II. Thông tin hỗ trợ** | - | - | - | Control UI: Tiêu đề nhóm "Thông tin hỗ trợ", chiếm trọn hàng. |
| Hình thức hỗ trợ | Enum(String(50)) | Có | Trực tiếp tại trụ sở | Control UI: Combobox.<br>Gồm:<br>+ Trực tiếp tại trụ sở<br>+ Qua điện thoại<br>+ Qua văn bản/email<br>+ Khác |
| Hình thức hỗ trợ khác | String(255) | Có điều kiện | Trống | Control UI: Text input.<br>- Placeholder: "Nhập hình thức hỗ trợ khác...".<br>- Chỉ hiển thị và bắt buộc (`*`) khi `Hình thức hỗ trợ` là `Khác`; chọn giá trị khác thì ẩn. |
| Ngày hỗ trợ | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy".<br>- Không lớn hơn ngày hiện tại theo [BR-VAL-008] (khi có nhập). |
| Trạng thái | Enum(String(50)) | Có | Đang thực hiện | Control UI: Combobox.<br>Gồm:<br>+ Đang thực hiện<br>+ Dừng xử lý<br>+ Hoàn thành<br>- Chọn `Dừng xử lý`: hiển thị trường `Lý do dừng xử lý`. |
| Lý do dừng xử lý | Text(2000) | Có điều kiện | Trống | Control UI: Textarea chiếm trọn hàng, nhập tự do.<br>- Placeholder: "Nhập lý do dừng xử lý...".<br>- Đặt ngay sau trường `Trạng thái`.<br>- Chỉ hiển thị và bắt buộc (`*`) khi `Trạng thái` là `Dừng xử lý`.<br>- Đổi `Trạng thái` sang giá trị khác: ẩn trường và xóa nội dung đã nhập.<br>- Tối đa 2000 ký tự. |
| Vụ việc yêu cầu bồi thường liên quan | String(50) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập vụ việc yêu cầu bồi thường liên quan...".<br>- Ghi mã vụ việc nếu người dân đã nộp yêu cầu bồi thường; không kiểm tra tồn tại trên hệ thống. |
| Nội dung yêu cầu hỗ trợ | Text(2000) | Không | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập nội dung yêu cầu hỗ trợ...". |
| Nội dung đã hướng dẫn/hỗ trợ | Text(2000) | Không | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập nội dung đã hướng dẫn/hỗ trợ...". |
| **III. Tài liệu đính kèm** |  |  |  |  |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa (hiển thị popup xác nhận trước khi xóa dòng)<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Thêm mới: bảng có 01 dòng trống, không có dòng tài liệu mặc định; Sửa: theo tài liệu đã lưu của bản ghi.<br>- Áp dụng [BR-FILE-014]. |

###### 4.3.3.9.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu thông tin | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001] (chưa nhập/chọn các trường có dấu `*`, gồm `Hình thức hỗ trợ khác` khi chọn `Khác`, `Lý do dừng xử lý` khi `Trạng thái` là `Dừng xử lý`). Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" ngay dưới từng ô và focus vào ô lỗi đầu tiên. |
|  |  |  | **TH2 - Dữ liệu không hợp lệ**: `Số điện thoại liên hệ` (khi có nhập) sai định dạng vi phạm [BR-VAL-003], hiển thị [MSG-ERR-VAL-003]; `Ngày hỗ trợ` (khi có nhập) lớn hơn ngày hiện tại vi phạm [BR-VAL-008], hiển thị [MSG-ERR-VAL-008]. Hệ thống không cho phép lưu. |
|  |  |  | **TH3 - Trùng bản ghi**: Bản ghi được xác định bởi các thông tin `Họ và tên người được hỗ trợ`, `Số điện thoại liên hệ`, `Ngày hỗ trợ`.<br>- Chỉ kiểm tra khi đã nhập đủ `Số điện thoại liên hệ` và `Ngày hỗ trợ`; còn trống 01 trong 02 trường thì không kiểm tra trùng.<br>- Nếu các thông tin này trùng với một bản ghi khác đang tồn tại, hệ thống viền đỏ các ô tương ứng, hiển thị cảnh báo "Bản ghi hỗ trợ đã tồn tại trong hệ thống (trùng Họ và tên người được hỗ trợ, Số điện thoại liên hệ và Ngày hỗ trợ)" dưới ô `Họ và tên người được hỗ trợ` và không cho phép lưu.<br>- So sánh sau khi bỏ khoảng trắng thừa, không phân biệt hoa thường.<br>- Ở chế độ Sửa, hệ thống bỏ qua chính bản ghi đang sửa. |
|  |  |  | **TH4 - Hợp lệ - Thêm mới**: Hệ thống lưu bản ghi (không ghi Lịch sử cập nhật), đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-APP-008] "Lưu thành công.". |
|  |  |  | **TH5 - Hợp lệ - Sửa**: Hệ thống cập nhật bản ghi, ghi Lịch sử cập nhật theo [Quy tắc ghi Lịch sử cập nhật - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-lich-su-cap-nhat), đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-SYS-002]. |
| 2 | Tải lên | Button | Hệ thống mở trình chọn file cho dòng tài liệu tương ứng; sau khi chọn, hiển thị tên file tại cột `File đính kèm`. |
| 3 | Xem file | Link | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. |
| 4 | Xóa | Icon button | Hệ thống hiển thị [Popup Xác nhận xóa - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-popup-xoa) với nội dung "Bạn có chắc chắn muốn xóa bản ghi "[Tên tài liệu, văn bản]" không?"; dòng chưa nhập tên tài liệu thì thay bằng tên tệp (người dùng chốt 10/11/2026).<br>- `Đồng ý`: đóng popup, xóa dòng tài liệu khỏi bảng; bảng chỉ còn 01 dòng thì đưa dòng về trống. Tài liệu đã lưu chỉ bị xóa khi người dùng bấm `Lưu thông tin` (ghi Lịch sử cập nhật "Tài liệu đính kèm: xóa ...").<br>- `Hủy bỏ`: đóng popup, giữ nguyên dòng. |
| 5 | Thêm tài liệu | Button | Hệ thống thêm 01 dòng tài liệu trống vào cuối bảng tài liệu đính kèm. |
| 6 | Hủy bỏ | Button | Khi người dùng click nút "Hủy bỏ", hệ thống đóng màn hình, không lưu dữ liệu và quay lại [MH01 - Màn hình Danh sách hỗ trợ, hướng dẫn người bị thiệt hại - Hỗ trợ người bị thiệt hại thực hiện quyền yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#ht-mh01). |

---

<a id="ht-popup-xoa"></a>
##### 4.3.3.9.5. Popup Xác nhận xóa

###### 4.3.3.9.5.1. Màn hình

![Popup Xác nhận xóa](images/UC479_480_POPUP_Xac_nhan.png)

###### 4.3.3.9.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận xóa dùng chung các màn Nghiệp vụ quản lý nhà nước về công tác BTNN.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu đỏ, kèm icon dấu hỏi màu đỏ. |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn xóa hồ sơ này không?" theo [MSG-CFM-SYS-001].<br>- Màn hình không có mã hồ sơ: dùng câu xác nhận chung, không hiển thị thông tin bản ghi. |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (đỏ). |

###### 4.3.3.9.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, xóa bản ghi khỏi danh sách, tải lại danh sách và hiển thị [MSG-SUC-SYS-006].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |
