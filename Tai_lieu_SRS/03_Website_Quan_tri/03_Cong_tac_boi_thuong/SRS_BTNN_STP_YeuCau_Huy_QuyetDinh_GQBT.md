#### 4.3.3.12. UC485-486 - Yêu cầu Thủ trưởng cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại hủy quyết định GQBT

##### 4.3.3.12.1. Mục đích

\- Cho phép cán bộ Sở Tư pháp lập, quản lý và theo dõi văn bản yêu cầu Thủ trưởng cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại hủy quyết định giải quyết bồi thường (GQBT) khi có căn cứ quyết định đó trái quy định pháp luật, theo Điều 29 Thông tư 08/2019/TT-BTP và khoản 8 Điều 45 dự thảo Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước (bản gửi lấy ý kiến ngày 28/9/2026): yêu cầu hủy quyết định giải quyết bồi thường trong trường hợp có một trong các căn cứ quy định tại khoản 1 và điểm a khoản 3 Điều 48 của Luật mà Thủ trưởng cơ quan không ra quyết định hủy.

\- Cho phép theo dõi trạng thái xử lý và kết quả phản hồi của cơ quan nhận yêu cầu.

\- Mỗi lần cập nhật kết quả phản hồi được lưu thành 01 lần phản hồi (không ghi đè lần trước) để Sở Tư pháp, Bộ Tư pháp và UBND cấp tỉnh xem đầy đủ kết quả tại [MH02 - Màn hình Chi tiết yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh02) theo [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) (góp ý khách hàng số 6 ngày 02/11/2026).

*a. Phân quyền*

\- Quyền truy cập và quyền thao tác của người dùng theo [Yêu cầu, kiến nghị các vụ việc BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-yeu-cau-kien-nghi).

\- Phạm vi dữ liệu theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website quản trị.

\- Người dùng được [phân quyền - Yêu cầu, kiến nghị các vụ việc BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-yeu-cau-kien-nghi) truy cập màn hình `Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT` (menu `Bồi thường nhà nước > Yêu cầu, kiến nghị các vụ việc BTNN > Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT`).

\- Cơ quan ban hành Quyết định, Thủ trưởng cơ quan quản lý người thi hành công vụ (nhận yêu cầu) tham chiếu Danh mục các đơn vị trên hệ thống [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01).

*c. Quy tắc chung*

\- Trạng thái xử lý gồm: "Đã gửi - Chờ phản hồi", "Đã phản hồi - Đang xử lý", "Đã thực hiện", "Không thực hiện". Bản ghi được lưu và gửi trong cùng một thao tác nên trạng thái khởi tạo là "Đã gửi - Chờ phản hồi"; hệ thống tự chuyển trạng thái theo kết quả phản hồi, người dùng không sửa trực tiếp. "Đã thực hiện", "Không thực hiện" là trạng thái kết thúc: chỉ xem chi tiết, mọi icon thao tác hiển thị mờ.

---

<a id="ychqd-mh01"></a>
##### 4.3.3.12.2. MH01 - Màn hình Danh sách yêu cầu hủy quyết định GQBT

###### 4.3.3.12.2.1. Màn hình

![MH01 - Màn hình Danh sách yêu cầu hủy quyết định GQBT](images/UC485_486_MH01_Danh_sach_yeu_cau_huy_qd.png)

###### 4.3.3.12.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Số văn bản yêu cầu | String(50) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số văn bản yêu cầu...".<br>- Tìm gần đúng; không phân biệt hoa thường, có dấu/không dấu. |
| Số Quyết định GQBT bị yêu cầu hủy | String(50) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số Quyết định GQBT bị yêu cầu hủy...".<br>- Tìm gần đúng; không phân biệt hoa thường, có dấu/không dấu. |
| Đơn vị thực hiện | List(String(50)) | Không | Tất cả | Control UI: Cây đơn vị chọn nhiều (Tree select) theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm theo tên.<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Yêu cầu, kiến nghị các vụ việc BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-yeu-cau-kien-nghi).<br>- Cây gồm các Sở Tư pháp và đơn vị trực thuộc, theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Mỗi nút có ô tích; tích nút cha thì tích toàn bộ nút con.<br>- `Tất cả`: không lọc.<br>- Nút `Các Sở Tư pháp`: tích nhanh toàn bộ các Sở Tư pháp trong cây.<br>- Chọn từ 02 đơn vị trở lên: ô hiển thị "Đã chọn [n] đơn vị".<br>- Lọc bản ghi có `Đơn vị thực hiện` hoặc đơn vị công tác của `Cán bộ xử lý` thuộc các đơn vị đã tích. |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Đã gửi - Chờ phản hồi<br>+ Đã phản hồi - Đang xử lý<br>+ Đã thực hiện<br>+ Không thực hiện |
| Từ ngày gửi | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy". |
| Đến ngày gửi | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy". |
| **II. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề và số lượng bản ghi phía trên bảng; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Phạm vi bản ghi theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Bản ghi người dùng không được thao tác: cột `Thao tác` hiển thị mọi icon khóa mờ, xem chi tiết bằng click dòng.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải Trang 1.<br>- Sắp xếp mặc định: theo "Ngày tạo" giảm dần.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [Danh mục MessageList - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#danh-muc-message-list) [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Theo trang hiện tại | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Số văn bản yêu cầu | String(50) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Số Quyết định GQBT bị yêu cầu hủy | String(50) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Cơ quan nhận yêu cầu | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Ngày gửi | Date | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Định dạng `dd/mm/yyyy`. |
| Cán bộ xử lý | String(100) | Không | Theo dữ liệu hệ thống | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập bản ghi (người tạo). |
| Đơn vị thực hiện | String(255) | Không | Theo dữ liệu hệ thống | Control UI: Text (Read-only).<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Yêu cầu, kiến nghị các vụ việc BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-yeu-cau-kien-nghi).<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị tên đơn vị thực hiện của bản ghi. |
| Trạng thái | Enum(String(50)) | Không | Theo dữ liệu hệ thống | Control UI: Badge.<br>- Chỉ đọc.<br>- Theo dữ liệu bản ghi:<br>+ Đã gửi - Chờ phản hồi: màu vàng.<br>+ Đã phản hồi - Đang xử lý: màu xanh dương.<br>+ Đã thực hiện: màu xanh lá.<br>+ Không thực hiện: màu đỏ nhạt. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi"; trường hợp khác hiển thị mờ.<br>+ Cập nhật phản hồi: chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi" hoặc "Đã phản hồi - Đang xử lý"; trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi"; trường hợp khác hiển thị mờ.<br>- Xem chi tiết bằng click dòng dữ liệu.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Phân trang | - | - | 20 bản ghi/trang | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.3.12.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Nếu `Từ ngày gửi` lớn hơn `Đến ngày gửi`, vi phạm [BR-VAL-007], hệ thống hiển thị cảnh báo lỗi [MSG-ERR-VAL-007] và không thực hiện tìm kiếm. |
|  |  |  | **TH2 - Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống hiển thị danh sách các bản ghi thỏa mãn đồng thời các tiêu chí đã nhập/chọn và đưa về Trang 1. |
|  |  |  | **TH3 - Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa (`colspan`), in nghiêng với nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ. |
|  |  |  | **TH4 - Đơn vị của người dùng không thuộc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp)**: bảng kết quả hiển thị 01 dòng căn giữa, in nghiêng: "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này.". |
| 2 | Xóa bộ lọc | Button | Hệ thống xóa toàn bộ tiêu chí tìm kiếm đã nhập/chọn, thiết lập các ô lọc về giá trị mặc định. |
| 3 | Thêm mới | Button | Chỉ hiển thị khi người dùng có quyền nhập liệu theo [Yêu cầu, kiến nghị các vụ việc BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-yeu-cau-kien-nghi).<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh03) ở chế độ Thêm mới với form thông tin để trống. |
| 4 | Kết xuất Excel | Button | Kết xuất danh sách ra tệp Excel theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: toàn bộ bản ghi thỏa mãn điều kiện tìm kiếm hiện hành, không giới hạn theo trang.<br>- Cột xuất theo thứ tự lưới, không gồm cột Thao tác: STT, Số văn bản yêu cầu, Số Quyết định GQBT bị yêu cầu hủy, Cơ quan nhận yêu cầu, Ngày gửi, Trạng thái.<br>- Tên tệp: `yyyyMMdd_Danh_sach_yeu_cau_huy_quyet_dinh_GQBT.xlsx`. |
|  |  |  | **TH1 - Không có dữ liệu**: Hệ thống hiển thị [MSG-WRN-SYS-001] và không tải tệp. |
|  |  |  | **TH2 - Có dữ liệu**: Hệ thống tải tệp Excel về máy người dùng. |
| 5 | Sắp xếp cột | Header cột | Áp dụng trên các cột:<br>+ Số văn bản yêu cầu<br>+ Số Quyết định GQBT bị yêu cầu hủy<br>+ Cơ quan nhận yêu cầu |
|  |  |  | **TH1 - Chọn lại cột đang sắp xếp**: Hệ thống đảo chiều sắp xếp tăng dần/giảm dần và cập nhật icon mũi tên trên tiêu đề cột. |
|  |  |  | **TH2 - Chọn cột khác**: Hệ thống sắp xếp danh sách theo cột được chọn. |
| 6 | Row click | Row click | Khi người dùng click vào bất kỳ vị trí nào trên dòng dữ liệu (trừ các nút thao tác), hệ thống mở [MH02 - Màn hình Chi tiết yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh02) ở chế độ chỉ xem; muốn sửa phải bấm `Sửa`.<br>- Chân màn hình hiển thị nút `Đóng` và đúng các thao tác đang sáng trên lưới của bản ghi. |
| 7 | Sửa | Icon button | Chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi"; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh03) ở chế độ Sửa với dữ liệu hiện tại của bản ghi được điền sẵn. |
| 8 | Cập nhật phản hồi | Icon button | Chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi" hoặc "Đã phản hồi - Đang xử lý"; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [Popup Cập nhật kết quả phản hồi - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-popup-phan-hoi). |
| 9 | Xóa | Icon button | Chỉ cho phép thao tác khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi"; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [Popup Xác nhận xóa - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-popup-xoa).<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 10 | Phân trang & chuyển trang | Pagination | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

---

<a id="ychqd-mh02"></a>
##### 4.3.3.12.3. MH02 - Màn hình Chi tiết yêu cầu hủy quyết định GQBT

###### 4.3.3.12.3.1. Màn hình

![MH02 - Màn hình Chi tiết yêu cầu hủy quyết định GQBT](images/UC485_486_MH02_Chi_tiet_yeu_cau_huy_qd.png)

###### 4.3.3.12.3.2. Mô tả thông tin trên màn hình

\- Màn hình chỉ xem: các trường hiển thị dạng ô bị khóa (ô nhập, combobox, ô ngày), nền xám nhạt; không hiển thị dấu bắt buộc (*) và placeholder; nút `Tìm kiếm`, `Tìm kiếm nâng cao` vụ việc/quyết định liên quan bị khóa.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label<br>- Hiển thị "Xem chi tiết yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT".<br>- Kèm badge `Trạng thái` theo dữ liệu bản ghi. |
| **I. Thông tin yêu cầu** |  |  |  |  |
| Số Quyết định GQBT | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Cơ quan ban hành Quyết định | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Ngày ban hành Quyết định | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Vụ việc yêu cầu bồi thường liên quan | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Thủ trưởng cơ quan quản lý người thi hành công vụ (nhận yêu cầu) | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Số văn bản yêu cầu | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Ngày lập văn bản | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Người ký | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Chức vụ | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Căn cứ cho rằng Quyết định trái pháp luật | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Căn cứ pháp lý yêu cầu | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Nội dung yêu cầu | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| **II. Tài liệu đính kèm** |  |  |  |  |
| Tài liệu đính kèm | List(File) | - | Theo bản ghi | Control UI: Bảng chỉ đọc gồm các cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`.<br>- Cột `Thao tác` gồm:<br>+ Xem file<br>+ Tải file (tải tệp về máy)<br>- Không có nút `Tải file` lên, icon Xóa dòng, nút `Thêm tài liệu`.<br>- Bản ghi không có tài liệu: ẩn khối. |
| **III. Kết quả phản hồi** | - | - | - | Control UI: Bảng (chỉ đọc).<br>- Hiển thị toàn bộ các lần cập nhật phản hồi của bản ghi theo thứ tự cập nhật (lần đầu ở trên).<br>- Hiển thị cho mọi người dùng xem được bản ghi theo [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp). Không cho sửa, xóa lần phản hồi.<br>- Chưa có lần phản hồi: hiển thị dòng in nghiêng "Chưa có phản hồi.". |
| Lần | Integer | - | - | Control UI: Label<br>Số thứ tự lần phản hồi. |
| Ngày phản hồi | Date | - | - | Control UI: Label<br>Định dạng `dd/mm/yyyy`. |
| Kết quả phản hồi | Enum(String(50)) | - | - | Control UI: Label (in đậm)<br>Đã phản hồi - Đang xử lý/Đã thực hiện/Không thực hiện. |
| Nội dung phản hồi | Text(2000) | - | - | Control UI: Label<br>Hiển thị `-` khi trống.<br>- Lần phản hồi có `Quyết định hủy liên kết`: hiển thị thêm dòng "Quyết định GQBT đã hủy: <Số quyết định>".<br>- Lần phản hồi "Không thực hiện": hiển thị "Lý do không thực hiện: [nội dung]". |
| Tài liệu phản hồi | File | - | - | Control UI: File link<br>Tên file kèm liên kết `Xem file`; hiển thị `-` khi không có. |
| Cán bộ cập nhật | String(100) | - | - | Control UI: Label<br>Họ và tên cán bộ cập nhật, kèm thời điểm cập nhật `HH:mm dd/mm/yyyy`. |

###### 4.3.3.12.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file / Tải file | Icon button | Xem file (tài liệu đính kèm hoặc tài liệu phản hồi): hệ thống mở nội dung file theo quy tắc xem file tại [BR-FILE-014].<br>- Tải file (tài liệu đính kèm): hệ thống tải tệp về máy. |
| 2 | Đóng | Button | Control UI: Button, nút đầu tiên của chân màn hình.<br>- Luôn hiển thị.<br>- Hệ thống đóng màn hình chi tiết và quay lại [MH01 - Màn hình Danh sách yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh01).<br>- Chân màn hình hiển thị đúng các thao tác đang sáng trên lưới của bản ghi, theo thứ tự icon: `Sửa`, `Cập nhật phản hồi`, `Xóa`.<br>- Bản ghi "Đã thực hiện", "Không thực hiện" hoặc của đơn vị khác: chân màn hình chỉ có nút `Đóng`. |
| 3 | Sửa | Button | Chỉ hiển thị khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi".<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh03) ở chế độ Sửa với dữ liệu hiện tại của bản ghi được điền sẵn. |
| 4 | Cập nhật phản hồi | Button | Chỉ hiển thị khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi" hoặc "Đã phản hồi - Đang xử lý".<br>- Hệ thống mở [Popup Cập nhật kết quả phản hồi - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-popup-phan-hoi). |
| 5 | Xóa | Button | Chỉ hiển thị khi bản ghi có `Đơn vị thực hiện` là đơn vị của người dùng, ở trạng thái "Đã gửi - Chờ phản hồi".<br>- Hệ thống mở [Popup Xác nhận xóa - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-popup-xoa); nếu người dùng chọn `Đồng ý`, hệ thống xóa bản ghi, đóng màn hình chi tiết và quay lại [MH01 - Màn hình Danh sách yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh01).<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |

---

<a id="ychqd-mh03"></a>
##### 4.3.3.12.4. MH03 - Màn hình Thêm mới/Sửa yêu cầu hủy quyết định GQBT

###### 4.3.3.12.4.1. Màn hình

![MH03 - Màn hình Thêm mới/Sửa yêu cầu hủy quyết định GQBT](images/UC485_486_MH03_Them_moi_sua_yeu_cau_huy_qd.png)

###### 4.3.3.12.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label<br>Hiển thị "Thêm mới yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT" hoặc "Sửa yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT". |
| **I. Thông tin yêu cầu** |  |  |  |  |
| Số Quyết định GQBT | String(50) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số quyết định gqbt...". |
| Cơ quan ban hành Quyết định | Enum(String(255)) | Có | Trống | Control UI: Combobox.<br>- Tham chiếu Danh mục các đơn vị trên hệ thống [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01). |
| Ngày ban hành Quyết định | Date | Có | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy".<br>- Không lớn hơn ngày hiện tại theo [BR-VAL-008]. |
| Vụ việc yêu cầu bồi thường liên quan | String(255) | Không | Trống | Control UI: Text input kèm nút `Tìm kiếm` và `Tìm kiếm nâng cao`.<br>- Placeholder: "Nhập mã vụ việc YCBT...".<br>- Khi click nút tìm kiếm, hệ thống mở [Popup chuẩn Tìm kiếm vụ việc/hồ sơ gốc liên quan - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-tim-kiem-ho-so-goc).<br>- Chỉ lưu bản ghi được chọn từ popup, thuộc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) theo cấp của người dùng đăng nhập; khi người dùng gõ tay hoặc sửa nội dung ô, hệ thống bỏ liên kết đã chọn. |
| Liên kết hồ sơ gốc | Link | Không | Ẩn | Control UI: Text link.<br>- Chỉ hiển thị sau khi người dùng chọn bản ghi từ [Popup chuẩn Tìm kiếm vụ việc/hồ sơ gốc liên quan - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-tim-kiem-ho-so-goc) hoặc khi mở lại bản ghi đã có liên kết.<br>- Hiển thị `Mã vụ việc - Họ và tên người yêu cầu bồi thường`; khi click, hệ thống mở [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) ở chế độ chỉ xem. |
| Thủ trưởng cơ quan quản lý người thi hành công vụ (nhận yêu cầu) | Enum(String(255)) | Có | Trống | Control UI: Combobox.<br>- Tham chiếu Danh mục các đơn vị trên hệ thống [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01). |
| Số văn bản yêu cầu | String(50) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số văn bản yêu cầu...". |
| Ngày lập văn bản | Date | Có | Ngày hiện tại | Control UI: Date input.<br>- Không lớn hơn ngày hiện tại theo [BR-VAL-008]. |
| Người ký | String(100) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập người ký...". |
| Chức vụ | String(100) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập chức vụ...". |
| Căn cứ cho rằng Quyết định trái pháp luật | Text(2000) | Không | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập căn cứ cho rằng quyết định trái pháp luật...". |
| Căn cứ pháp lý yêu cầu | Text(1000) | Không | Khoản 1 và điểm a khoản 3 Điều 48 Luật Trách nhiệm bồi thường của Nhà nước; khoản 8 Điều 45 Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước; Điều 29 Thông tư 08/2019/TT-BTP | Control UI: Textarea.<br>- Cho phép sửa giá trị mặc định. |
| Nội dung yêu cầu | Text(2000) | Không | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập nội dung yêu cầu...". |
| **II. Tài liệu đính kèm** |  |  |  |  |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Thêm mới: bảng có 01 dòng trống, không có dòng tài liệu mặc định; Sửa: theo tài liệu đã lưu của bản ghi.<br>- Áp dụng [BR-FILE-014]. |

###### 4.3.3.12.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Gửi yêu cầu | Button | Hiển thị ở chế độ Thêm mới. Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001] (chưa nhập/chọn các trường có dấu `*`). Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" ngay dưới từng ô và focus vào ô lỗi đầu tiên. |
|  |  |  | **TH2 - Ngày không hợp lệ**: `Ngày ban hành Quyết định` hoặc `Ngày lập văn bản` lớn hơn ngày hiện tại vi phạm [BR-VAL-008], hiển thị [MSG-ERR-VAL-008]. Hệ thống không cho phép lưu/gửi. |
|  |  |  | **TH2b - Vụ việc liên quan chưa được chọn từ [Popup chuẩn Tìm kiếm vụ việc/hồ sơ gốc liên quan - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-tim-kiem-ho-so-goc)**: Ô tìm kiếm vụ việc/quyết định liên quan có dữ liệu nhưng không phải bản ghi đã chọn từ popup trong [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) theo cấp của người dùng. Hệ thống viền đỏ ô, hiển thị "Vụ việc chưa được chọn từ danh sách tìm kiếm. Vui lòng bấm Tìm kiếm để chọn vụ việc hoặc để trống." và không cho phép lưu/gửi. |
|  |  |  | **TH3 - Trùng bản ghi**: Bản ghi được xác định bởi các thông tin `Số văn bản yêu cầu`, `Ngày lập văn bản`. Nếu các thông tin này trùng với một bản ghi khác đang tồn tại, hệ thống viền đỏ các ô tương ứng, hiển thị cảnh báo "Văn bản yêu cầu đã tồn tại trong hệ thống (trùng Số văn bản yêu cầu và Ngày lập văn bản)" dưới ô `Số văn bản yêu cầu` và không cho phép lưu.<br>- So sánh sau khi bỏ khoảng trắng thừa, không phân biệt hoa thường.<br>- Ở chế độ Sửa, hệ thống bỏ qua chính bản ghi đang sửa. |
|  |  |  | **TH4 - Hợp lệ**: Hệ thống mở [Popup Xác nhận - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-popup-xac-nhan) với nội dung xác nhận gửi yêu cầu. Nếu người dùng chọn `Đồng ý`, hệ thống lưu bản ghi ở trạng thái "Đã gửi - Chờ phản hồi", ghi nhận ngày gửi là ngày hiện tại, đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-SYS-003]. |
| 2 | Lưu thông tin | Button | Hiển thị ở chế độ Sửa. Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001] (chưa nhập/chọn các trường có dấu `*`). Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" ngay dưới từng ô và focus vào ô lỗi đầu tiên. |
|  |  |  | **TH2 - Ngày không hợp lệ**: `Ngày ban hành Quyết định` hoặc `Ngày lập văn bản` lớn hơn ngày hiện tại vi phạm [BR-VAL-008], hiển thị [MSG-ERR-VAL-008]. Hệ thống không cho phép lưu/gửi. |
|  |  |  | **TH2b - Vụ việc liên quan chưa được chọn từ [Popup chuẩn Tìm kiếm vụ việc/hồ sơ gốc liên quan - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-tim-kiem-ho-so-goc)**: Ô tìm kiếm vụ việc/quyết định liên quan có dữ liệu nhưng không phải bản ghi đã chọn từ popup trong [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) theo cấp của người dùng. Hệ thống viền đỏ ô, hiển thị "Vụ việc chưa được chọn từ danh sách tìm kiếm. Vui lòng bấm Tìm kiếm để chọn vụ việc hoặc để trống." và không cho phép lưu/gửi. |
|  |  |  | **TH3 - Trùng bản ghi**: Bản ghi được xác định bởi các thông tin `Số văn bản yêu cầu`, `Ngày lập văn bản`. Nếu các thông tin này trùng với một bản ghi khác đang tồn tại, hệ thống viền đỏ các ô tương ứng, hiển thị cảnh báo "Văn bản yêu cầu đã tồn tại trong hệ thống (trùng Số văn bản yêu cầu và Ngày lập văn bản)" dưới ô `Số văn bản yêu cầu` và không cho phép lưu.<br>- So sánh sau khi bỏ khoảng trắng thừa, không phân biệt hoa thường.<br>- Ở chế độ Sửa, hệ thống bỏ qua chính bản ghi đang sửa. |
|  |  |  | **TH4 - Hợp lệ**: Hệ thống lưu thông tin đã sửa, giữ nguyên trạng thái "Đã gửi - Chờ phản hồi" và ngày gửi, đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-SYS-002]. |
| 3 | Tìm kiếm | Button | Hệ thống mở [Popup chuẩn Tìm kiếm vụ việc/hồ sơ gốc liên quan - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-tim-kiem-ho-so-goc), tự điền giá trị đang nhập vào tiêu chí tìm kiếm và hiển thị danh sách bản ghi phù hợp để người dùng chọn. |
| 4 | Tìm kiếm nâng cao | Button | Hệ thống mở [Popup chuẩn Tìm kiếm vụ việc/hồ sơ gốc liên quan - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-tim-kiem-ho-so-goc) với đầy đủ tiêu chí tìm kiếm nâng cao. |
| 5 | Liên kết hồ sơ gốc | Link | Hệ thống mở [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) ở chế độ chỉ xem. |
| 6 | Tải lên | Button | Hệ thống mở trình chọn file cho dòng tài liệu tương ứng; sau khi chọn, hiển thị tên file tại cột `File đính kèm`. |
| 7 | Xem file | Link | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. |
| 8 | Xóa | Icon button | Hệ thống xóa dòng tài liệu khỏi bảng ngay, không hiển thị popup xác nhận. |
| 9 | Thêm tài liệu | Button | Hệ thống thêm 01 dòng tài liệu trống vào cuối bảng tài liệu đính kèm. |
| 10 | Hủy bỏ | Button | Khi người dùng click nút "Hủy bỏ", hệ thống đóng màn hình, không lưu dữ liệu và quay lại [MH01 - Màn hình Danh sách yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh01). |

---

<a id="ychqd-popup-xac-nhan"></a>
##### 4.3.3.12.5. Popup Xác nhận

###### 4.3.3.12.5.1. Màn hình

![Popup Xác nhận](images/UC485_486_POPUP_Xac_nhan.png)

###### 4.3.3.12.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label<br>Hiển thị "Xác nhận". |
| Nội dung xác nhận | - | - | - | Control UI: Label<br>Theo thao tác, áp dụng [MSG-CFM-SYS-002]:<br>+ Gửi yêu cầu: "Bạn có chắc chắn muốn gửi yêu cầu này không?"<br>- Xóa bản ghi dùng [Popup Xác nhận xóa - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-popup-xoa). |

###### 4.3.3.12.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup và thực hiện thao tác Gửi:<br>+ Gửi yêu cầu: lưu bản ghi ở trạng thái "Đã gửi - Chờ phản hồi", ghi nhận ngày gửi là ngày hiện tại, đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-SYS-003]. |
| 2 | Hủy bỏ | Button | Khi người dùng click nút "Hủy bỏ" hoặc biểu tượng đóng ở góc phải tiêu đề popup, hệ thống đóng popup và không thực hiện thao tác. |

---

<a id="ychqd-popup-phan-hoi"></a>
##### 4.3.3.12.6. Popup Cập nhật kết quả phản hồi

###### 4.3.3.12.6.1. Màn hình

![Popup Cập nhật kết quả phản hồi](images/UC485_486_POPUP_Cap_nhat_phan_hoi.png)

###### 4.3.3.12.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label<br>Hiển thị "Cập nhật kết quả phản hồi yêu cầu hủy quyết định GQBT". |
| Ngày phản hồi | Date | Có | Ngày hiện tại | Control UI: Date input.<br>- Không lớn hơn ngày hiện tại theo [BR-VAL-008]. |
| Kết quả phản hồi | Enum(String(50)) | Có | Đã phản hồi - Đang xử lý | Control UI: Combobox.<br>Gồm:<br>+ Đã phản hồi - Đang xử lý<br>+ Đã thực hiện<br>+ Không thực hiện |
| Nội dung phản hồi | Text(2000) | Có điều kiện | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập nội dung phản hồi/kết quả xử lý...".<br>- Ghi nội dung phản hồi/kết quả xử lý của cơ quan nhận yêu cầu.<br>- `Kết quả phản hồi` là "Không thực hiện": nhãn đổi thành "Lý do không thực hiện", bắt buộc (`*`), placeholder "Nhập lý do không thực hiện...".<br>- Đổi sang giá trị khác: nhãn trở lại "Nội dung phản hồi", không bắt buộc. |
| Quyết định hủy liên kết | String(50) | Có điều kiện | Trống | Control UI: Text input kèm nút `Tìm kiếm`.<br>- Placeholder: "Nhập số quyết định GQBT đã hủy...".<br>- Chỉ hiển thị và bắt buộc (`*`) khi `Kết quả phản hồi` là `Đã thực hiện` (Thủ trưởng cơ quan đã hủy Quyết định giải quyết bồi thường).<br>- Chỉ cho phép chọn Quyết định giải quyết bồi thường ở trạng thái `Hủy quyết định` (đã thực hiện thao tác [MH05 - Popup Hủy Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-mh05)) tại Module [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md).<br>- Sau khi chọn, hệ thống hiển thị khung thông tin chỉ đọc gồm Số quyết định, Ngày quyết định, Cơ quan ban hành, Ngày hủy, Vụ việc và liên kết `Xem chi tiết quyết định` mở [MH03 - Màn hình Chi tiết Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-mh03) tại tab trình duyệt mới. |
| Tài liệu phản hồi đính kèm | File | Không | Trống | Control UI: Button `Tải lên`.<br>- Áp dụng [BR-FILE-014]. |

###### 4.3.3.12.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001] (gồm `Lý do không thực hiện` khi `Kết quả phản hồi` là "Không thực hiện"). Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" ngay dưới từng ô và focus vào ô lỗi đầu tiên. |
|  |  |  | **TH2 - Ngày phản hồi không hợp lệ**: `Ngày phản hồi` lớn hơn ngày hiện tại, vi phạm [BR-VAL-008]. Hệ thống hiển thị [MSG-ERR-VAL-008] và không cho phép lưu. |
|  |  |  | **TH3 - Chưa chọn Quyết định hủy liên kết**: `Kết quả phản hồi` là `Đã thực hiện` nhưng chưa chọn `Quyết định hủy liên kết`, vi phạm [BR-VAL-001]. Hệ thống viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" và không cho phép lưu. |
|  |  |  | **TH4 - Hợp lệ**: Hệ thống lưu thêm 01 lần phản hồi gồm các thông tin trên popup, cán bộ cập nhật và thời điểm cập nhật (không ghi đè các lần trước; hiển thị tại khối `Kết quả phản hồi` của [MH02 - Màn hình Chi tiết yêu cầu hủy quyết định GQBT - Yêu cầu Thủ trưởng cơ quan hủy quyết định GQBT - Công tác bồi thường nhà nước (Website Quản trị)](#ychqd-mh02)), cập nhật trạng thái bản ghi theo `Kết quả phản hồi` đã chọn, gắn liên kết hai chiều giữa bản ghi yêu cầu hủy và Quyết định hủy tại Module [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) (nếu có), đóng popup, tải lại danh sách và hiển thị [MSG-SUC-SYS-002]. |
| 2 | Tìm kiếm (Quyết định hủy liên kết) | Button | Khi người dùng click nút, hệ thống tìm gần đúng theo số quyết định đã nhập trong các Quyết định giải quyết bồi thường ở trạng thái `Hủy quyết định` và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Có dữ liệu phù hợp**: Hệ thống chọn quyết định tìm được, điền đầy đủ số quyết định vào ô nhập và hiển thị khung thông tin quyết định kèm liên kết `Xem chi tiết quyết định`. |
|  |  |  | **TH2 - Không có dữ liệu phù hợp**: Hệ thống viền đỏ ô nhập, hiển thị ngay dưới ô nội dung [MSG-INF-SYS-001] và bỏ chọn quyết định trước đó (nếu có). |
| 3 | Xem chi tiết quyết định | Link | Hệ thống mở [MH03 - Màn hình Chi tiết Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-mh03) tại tab trình duyệt mới. |
| 4 | Tải lên | Button | Hệ thống mở trình chọn file cho `Tài liệu phản hồi đính kèm`; áp dụng [BR-FILE-014]. |
| 5 | Hủy bỏ | Button | Khi người dùng click nút "Hủy bỏ" hoặc biểu tượng đóng ở góc phải tiêu đề popup, hệ thống đóng popup và không lưu dữ liệu. |

---

<a id="ychqd-popup-xoa"></a>
##### 4.3.3.12.7. Popup Xác nhận xóa

###### 4.3.3.12.7.1. Màn hình

![Popup Xác nhận xóa](images/UC485_486_POPUP_Xac_nhan_xoa.png)

###### 4.3.3.12.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận xóa dùng chung các màn Nghiệp vụ quản lý nhà nước về công tác BTNN.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu đỏ, kèm icon dấu hỏi màu đỏ. |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn xóa hồ sơ này không?" theo [MSG-CFM-SYS-001].<br>- Màn hình không có mã hồ sơ: dùng câu xác nhận chung, không hiển thị thông tin bản ghi. |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (đỏ). |

###### 4.3.3.12.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, xóa bản ghi khỏi danh sách, tải lại danh sách và hiển thị [MSG-SUC-SYS-006].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |
