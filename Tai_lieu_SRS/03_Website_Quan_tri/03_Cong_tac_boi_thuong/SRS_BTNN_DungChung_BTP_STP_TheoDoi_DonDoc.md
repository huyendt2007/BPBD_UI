#### 4.3.3.8. UC-BTNN-TDDD - Theo dõi, đôn đốc công tác BTNN

##### 4.3.3.8.1. Mục đích

\- Cho phép cán bộ Sở Tư pháp (giúp Ủy ban nhân dân cấp tỉnh) **nhập và quản lý thông tin** về 03 nghiệp vụ theo Mục 2, Mục 3 Chương II Thông tư 08/2019/TT-BTP:

| Nghiệp vụ | Bản chất | Căn cứ | Thông tin ghi nhận trên hệ thống |
| :--- | :--- | :--- | :--- |
| Theo dõi công tác BTNN | Cơ quan quản lý nhà nước nắm bắt thông tin đối với các vụ việc yêu cầu bồi thường, giải quyết bồi thường và thực hiện trách nhiệm hoàn trả của người thi hành công vụ gây thiệt hại. | Điều 8, khoản 1 Điều 9 | Cơ quan được theo dõi, nội dung, căn cứ, kết quả theo dõi. |
| Yêu cầu báo cáo | Yêu cầu cơ quan giải quyết bồi thường báo cáo về việc giải quyết yêu cầu bồi thường, thực hiện trách nhiệm hoàn trả và xử lý kỷ luật người thi hành công vụ; là một hình thức theo dõi. | Điểm b khoản 2 Điều 9, Điều 11 | Văn bản yêu cầu báo cáo đã ban hành, hạn báo cáo, báo cáo nhận được. |
| Đôn đốc công tác BTNN | Cơ quan quản lý nhà nước yêu cầu một hoặc một số cơ quan thực hiện công tác bồi thường nhà nước đúng quy định; thực hiện bằng văn bản, nêu rõ căn cứ pháp luật và nhiệm vụ phải thực hiện. | Điều 13, Điều 14, Điều 15 | Văn bản đôn đốc hoặc văn bản đề nghị đôn đốc đã ban hành, hạn phản hồi, phản hồi nhận được. |


\- Hệ thống **không gửi văn bản** tới cơ quan được theo dõi, được yêu cầu báo cáo, được đôn đốc hoặc được đề nghị đôn đốc. Văn bản được ký, ban hành và gửi ngoài hệ thống; cán bộ nhập thông tin văn bản, đính kèm file và tự cập nhật báo cáo/phản hồi khi nhận được.

\- Theo góp ý của khách hàng ngày 02/11/2026: bổ sung bộ lọc và cột `Địa phương / Bộ, ngành` của cơ quan đối tượng; phản hồi, báo cáo của cơ quan được cập nhật **nhiều lần** trên cả 03 nhóm nghiệp vụ và lưu thành danh sách các lần phản hồi.

*a. Phân quyền*:

\- Quyền truy cập và quyền thao tác của người dùng theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).

\- Phạm vi dữ liệu theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).

*b. Điều kiện thực hiện*:

\- Người dùng đã đăng nhập Website Quản trị và được [phân quyền - Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn) truy cập màn hình `Theo dõi, đôn đốc công tác BTNN` (Menu: `Bồi thường nhà nước` > `Nghiệp vụ quản lý nhà nước về công tác BTNN` > `Theo dõi, đôn đốc công tác BTNN`).

\- Cơ quan được theo dõi, cơ quan được yêu cầu báo cáo, cơ quan được đôn đốc, cơ quan được đề nghị đôn đốc chọn trên cây Cơ cấu tổ chức [DM_DON_VI] tại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01).

---

<a id="tddd-mh01"></a>
##### 4.3.3.8.2. MH01 - Màn hình Danh sách theo dõi, đôn đốc công tác BTNN

###### 4.3.3.8.2.1. Màn hình

![MH01 - Danh sách theo dõi, đôn đốc công tác BTNN](images/UC_BTNN_TDDD_MH01_Danh_sach.png)

###### 4.3.3.8.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tab nghiệp vụ | - | - | Theo dõi công tác BTNN | Control UI: Tab, chỉ hiển thị tên tab, không kèm số lượng hồ sơ.<br>Gồm:<br>+ Theo dõi công tác BTNN<br>+ Yêu cầu báo cáo<br>+ Đôn đốc công tác BTNN |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối.<br>- Các ô lọc thay đổi theo tab đang chọn. |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập mã hồ sơ...".<br>- Tìm gần đúng. |
| Địa phương / Bộ, ngành | List(String(255)) | Không | Tất cả | Control UI: Dropdown chọn nhiều (checkbox), có ô tìm kiếm theo tên (placeholder: "Nhập tên địa phương, Bộ, ngành...") và ô `Tất cả`.<br>- Danh sách gồm 02 nhóm:<br>+ `Bộ, ngành Trung ương`: Ngành Tòa án, Ngành Kiểm sát, Bộ Công an, Bộ Tư pháp (Thi hành án dân sự), Văn phòng Chính phủ, Thanh tra Chính phủ, Bộ Tài chính.<br>+ `Địa phương`: 34 tỉnh, thành phố (sau sắp xếp đơn vị hành chính năm 2025).<br>- `Tất cả` (không tích giá trị nào): không lọc.<br>- Chọn 01 giá trị: ô hiển thị tên giá trị; chọn từ 02 giá trị trở lên: ô hiển thị "Đã chọn [n] địa phương, Bộ, ngành".<br>- Địa phương / Bộ, ngành của cơ quan do hệ thống tự xác định theo Cơ cấu tổ chức [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01): ngành theo tên cơ quan; địa phương theo tỉnh của địa chỉ cơ quan. Cơ quan ngành dọc ở địa phương thuộc cả ngành và địa phương; cơ quan trung ương không gắn địa phương.<br>- Lọc bản ghi có cơ quan đối tượng (Cơ quan được theo dõi/được yêu cầu báo cáo/được đôn đốc) hoặc Cơ quan được đề nghị đôn đốc thuộc một trong các giá trị đã chọn.<br>- Khi đổi giá trị, hệ thống tải lại danh sách của ô `Cơ quan`. |
| Cơ quan | String(50) | Không | Tất cả | Control UI: Dropdown chọn 01 cơ quan, có ô tìm kiếm theo tên (placeholder: "Nhập tên cơ quan để tìm kiếm..."); đặt ngay sau `Địa phương / Bộ, ngành`.<br>- Nhãn theo tab: `Cơ quan được theo dõi`, `Cơ quan được yêu cầu báo cáo`, `Cơ quan được đôn đốc`.<br>- Danh sách: cơ quan cấp gốc trên Cơ cấu tổ chức [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01) (không gồm Bộ Tư pháp, các Sở Tư pháp) có xác định được Địa phương / Bộ, ngành; chỉ gồm cơ quan thuộc các giá trị `Địa phương / Bộ, ngành` đã chọn (không chọn: toàn bộ); sắp xếp theo tên.<br>- Không có cơ quan phù hợp: hiển thị "Không có cơ quan phù hợp.".<br>- Khi cơ quan đang chọn không còn thuộc `Địa phương / Bộ, ngành` đã chọn, hệ thống tự bỏ chọn (về `Tất cả`).<br>- Lọc bản ghi có cơ quan đối tượng hoặc Cơ quan được đề nghị đôn đốc là cơ quan đã chọn. |
| Đơn vị thực hiện | List(String(50)) | Không | Tất cả | Control UI: Cây đơn vị chọn nhiều (Tree select) theo [Cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01), có ô tìm kiếm theo tên.<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Cây gồm các Sở Tư pháp và đơn vị trực thuộc, theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Mỗi nút có ô tích; tích nút cha thì tích toàn bộ nút con.<br>- `Tất cả`: không lọc.<br>- Nút `Các Sở Tư pháp`: tích nhanh toàn bộ các Sở Tư pháp trong cây.<br>- Chọn từ 02 đơn vị trở lên: ô hiển thị "Đã chọn [n] đơn vị".<br>- Lọc bản ghi có `Đơn vị thực hiện` hoặc đơn vị công tác của `Cán bộ xử lý` thuộc các đơn vị đã tích. |
| Nội dung | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Nhãn và danh sách theo tab: `Nội dung theo dõi` (khoản 2 Điều 8), `Nội dung yêu cầu báo cáo` (Điều 11), `Nội dung đôn đốc` (khoản 2 Điều 13); gồm `Tất cả` và các giá trị đang hoạt động của Danh mục tương ứng: Nội dung theo dõi [DM_62 - Danh mục Nội dung theo dõi - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung), Nội dung yêu cầu báo cáo [DM_64 - Danh mục Nội dung yêu cầu báo cáo - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung), Nội dung đôn đốc [DM_65 - Danh mục Nội dung đôn đốc - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung). |
| Hình thức đôn đốc | Enum(String(100)) | Không | Tất cả | Control UI: Combobox, chỉ hiển thị ở tab `Đôn đốc công tác BTNN`.<br>Gồm:<br>+ Đôn đốc trực tiếp<br>+ Đề nghị cơ quan có thẩm quyền đôn đốc |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tab Theo dõi: `Đang theo dõi`, `Đã có phản hồi`, `Hoàn thành`.<br>- Tab Yêu cầu báo cáo, Đôn đốc: `Chờ phản hồi`, `Đã có phản hồi`, `Hoàn thành`. |
| Từ ngày | Date | Không | Trống | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy".<br>- So sánh với Ngày lập (tab Theo dõi) hoặc Ngày văn bản (tab Yêu cầu báo cáo, Đôn đốc). |
| Đến ngày | Date | Không | Trống | Control UI: DatePicker.<br>- Placeholder: "dd/mm/yyyy". |
| **II. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề và số lượng bản ghi phía trên bảng; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Phạm vi bản ghi theo [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).<br>- Bản ghi người dùng không được thao tác: các icon thao tác hiển thị mờ.<br>- Hồ sơ của đơn vị khác: các icon thao tác hiển thị mờ.<br>- Sắp xếp mặc định theo Mã hồ sơ giảm dần.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung [MSG-INF-SYS-001]. |
| **II.1. Tab Theo dõi công tác BTNN** | - | - | - | Hiển thị khi người dùng chọn tab `Theo dõi công tác BTNN`. |
| STT | Integer(10) | - | - | Theo dữ liệu bản ghi. |
| Mã hồ sơ | String(50) | - | - | Theo dữ liệu bản ghi. |
| Cơ quan được theo dõi | String(255) | - | - | Theo dữ liệu bản ghi. |
| Địa phương / Bộ, ngành | String(255) | - | - | Control UI: Text (Read-only).<br>- Địa phương / Bộ, ngành của Cơ quan được theo dõi, hệ thống tự xác định như tại bộ lọc; nhiều giá trị ngăn cách bởi dấu `;`; hiển thị `-` nếu không xác định được. |
| Nội dung theo dõi | Enum(String(255)) | - | - | Theo dữ liệu bản ghi. |
| Căn cứ theo dõi | Enum(String(255)) | - | - | Theo dữ liệu bản ghi. |
| Ngày lập | Date | - | - | Theo dữ liệu bản ghi.<br>- Định dạng `dd/mm/yyyy`. |
| Cán bộ xử lý | String(100) | - | - | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập hồ sơ (người tạo). |
| Đơn vị thực hiện | String(255) | - | - | Control UI: Text (Read-only).<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị tên đơn vị thực hiện của bản ghi. |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge, theo dữ liệu bản ghi. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Đang theo dõi`, `Đã có phản hồi`; trường hợp khác hiển thị mờ.<br>+ Cập nhật phản hồi: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Đang theo dõi`, `Đã có phản hồi`; trường hợp khác hiển thị mờ.<br>+ Hoàn thành: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Đã có phản hồi`; trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Đang theo dõi`, `Đã có phản hồi`; trường hợp khác hiển thị mờ.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| **II.2. Tab Yêu cầu báo cáo** | - | - | - | Hiển thị khi người dùng chọn tab `Yêu cầu báo cáo`. |
| STT | Integer(10) | - | - | Theo dữ liệu bản ghi. |
| Mã hồ sơ | String(50) | - | - | Theo dữ liệu bản ghi. |
| Cơ quan được yêu cầu báo cáo | String(255) | - | - | Theo dữ liệu bản ghi. |
| Địa phương / Bộ, ngành | String(255) | - | - | Control UI: Text (Read-only).<br>- Địa phương / Bộ, ngành của Cơ quan được yêu cầu báo cáo, xác định như tại tab Theo dõi. |
| Nội dung yêu cầu báo cáo | List(Enum(String(255))) | - | - | Theo dữ liệu bản ghi.<br>- Nhiều giá trị ngăn cách bởi dấu `;`. |
| Số văn bản | String(50) | - | - | Theo dữ liệu bản ghi. |
| Ngày văn bản | Date | - | - | Theo dữ liệu bản ghi.<br>- Định dạng `dd/mm/yyyy`. |
| Hạn báo cáo | Date | - | - | Theo dữ liệu bản ghi.<br>- Định dạng `dd/mm/yyyy`.<br>- Khi hồ sơ chưa có phản hồi và ngày hiện tại lớn hơn hạn, hiển thị thêm nhãn đỏ `Quá hạn`. |
| Cán bộ xử lý | String(100) | - | - | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập hồ sơ (người tạo). |
| Đơn vị thực hiện | String(255) | - | - | Control UI: Text (Read-only).<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị tên đơn vị thực hiện của bản ghi. |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge, theo dữ liệu bản ghi. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Chờ phản hồi`; trường hợp khác hiển thị mờ.<br>+ Cập nhật phản hồi: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Chờ phản hồi`, `Đã có phản hồi`; trường hợp khác hiển thị mờ.<br>+ Hoàn thành: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Đã có phản hồi`; trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Chờ phản hồi`; trường hợp khác hiển thị mờ.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| **II.3. Tab Đôn đốc công tác BTNN** | - | - | - | Hiển thị khi người dùng chọn tab `Đôn đốc công tác BTNN`. |
| STT | Integer(10) | - | - | Theo dữ liệu bản ghi. |
| Mã hồ sơ | String(50) | - | - | Theo dữ liệu bản ghi. |
| Hình thức đôn đốc | Enum(String(100)) | - | - | Theo dữ liệu bản ghi. |
| Cơ quan nhận văn bản | String(255) | - | - | Theo dữ liệu bản ghi.<br>- Hình thức `Đôn đốc trực tiếp`: hiển thị Cơ quan được đôn đốc.<br>- Hình thức `Đề nghị cơ quan có thẩm quyền đôn đốc`: hiển thị Cơ quan được đề nghị đôn đốc. |
| Cơ quan được đôn đốc | String(255) | - | - | Theo dữ liệu bản ghi. |
| Địa phương / Bộ, ngành | String(255) | - | - | Control UI: Text (Read-only).<br>- Địa phương / Bộ, ngành của Cơ quan được đôn đốc, xác định như tại tab Theo dõi. |
| Nội dung đôn đốc | Enum(String(255)) | - | - | Theo dữ liệu bản ghi. |
| Hạn phản hồi | Date | - | - | Theo dữ liệu bản ghi.<br>- Định dạng `dd/mm/yyyy`.<br>- Khi hồ sơ chưa có phản hồi và ngày hiện tại lớn hơn hạn, hiển thị thêm nhãn đỏ `Quá hạn`. |
| Cán bộ xử lý | String(100) | - | - | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập hồ sơ (người tạo). |
| Đơn vị thực hiện | String(255) | - | - | Control UI: Text (Read-only).<br>- Chỉ hiển thị khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị tên đơn vị thực hiện của bản ghi. |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge, theo dữ liệu bản ghi. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Chờ phản hồi`; trường hợp khác hiển thị mờ.<br>+ Cập nhật phản hồi: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Chờ phản hồi`, `Đã có phản hồi`; trường hợp khác hiển thị mờ.<br>+ Hoàn thành: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Đã có phản hồi`; trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi hồ sơ do đơn vị của người dùng lập, ở trạng thái `Chờ phản hồi`; trường hợp khác hiển thị mờ.<br>- Cột cố định bên phải lưới khi cuộn ngang. |

###### 4.3.3.8.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển tab | Tab | Hệ thống tải danh sách và bộ lọc theo tab được chọn, đưa về Trang 1. |
| 2 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện và tìm kiếm theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Nếu `Từ ngày` lớn hơn `Đến ngày`, vi phạm [BR-VAL-007], hệ thống hiển thị [MSG-ERR-VAL-007] và không thực hiện tìm kiếm. |
|  |  |  | **TH2 - Hợp lệ**: Hệ thống hiển thị các hồ sơ thỏa mãn đồng thời các tiêu chí và đưa về Trang 1. |
|  |  |  | **TH3 - Không có dữ liệu**: Bảng hiển thị 01 dòng [MSG-INF-SYS-001]. |
|  |  |  | **TH4 - Đơn vị của người dùng không thuộc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp)**: bảng kết quả hiển thị 01 dòng căn giữa, in nghiêng: "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này.". |
| 3 | Xóa bộ lọc | Button | Hệ thống xóa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách. |
| 4 | Thêm mới | Button | Chỉ hiển thị khi người dùng có quyền nhập liệu theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Hệ thống mở [MH02 - Màn hình Thêm mới/Sửa hồ sơ theo dõi, đôn đốc công tác BTNN - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-mh02), `Nhóm nghiệp vụ` mặc định theo tab đang chọn. |
| 5 | Kết xuất Excel | Button | Kết xuất danh sách của tab đang chọn ra tệp Excel theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: toàn bộ bản ghi của tab đang chọn thỏa mãn điều kiện tìm kiếm hiện hành, không giới hạn theo trang.<br>- Cột xuất theo thứ tự lưới của tab, không gồm cột Thao tác:<br>+ Tab Theo dõi công tác BTNN: STT, Mã hồ sơ, Cơ quan được theo dõi, Địa phương / Bộ, ngành, Nội dung theo dõi, Căn cứ theo dõi, Ngày lập, Cán bộ xử lý, Đơn vị thực hiện (\*), Trạng thái.<br>+ Tab Yêu cầu báo cáo: STT, Mã hồ sơ, Cơ quan được yêu cầu báo cáo, Địa phương / Bộ, ngành, Nội dung yêu cầu báo cáo, Số văn bản, Ngày văn bản, Hạn báo cáo, Cán bộ xử lý, Đơn vị thực hiện (\*), Trạng thái.<br>+ Tab Đôn đốc công tác BTNN: STT, Mã hồ sơ, Hình thức đôn đốc, Cơ quan nhận văn bản, Cơ quan được đôn đốc, Địa phương / Bộ, ngành, Nội dung đôn đốc, Hạn phản hồi, Cán bộ xử lý, Đơn vị thực hiện (\*), Trạng thái.<br>(\*) Chỉ có khi người dùng được xem bản ghi của mọi `Đơn vị thực hiện` theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).<br>- Tên tệp theo tab:<br>+ Tab Theo dõi công tác BTNN: `yyyyMMdd_Danh_sach_theo_doi_cong_tac_BTNN.xlsx`.<br>+ Tab Yêu cầu báo cáo: `yyyyMMdd_Danh_sach_yeu_cau_bao_cao_BTNN.xlsx`.<br>+ Tab Đôn đốc công tác BTNN: `yyyyMMdd_Danh_sach_don_doc_cong_tac_BTNN.xlsx`. |
|  |  |  | **TH1 - Không có dữ liệu**: Hệ thống hiển thị [MSG-WRN-SYS-001] và không tải tệp. |
|  |  |  | **TH2 - Có dữ liệu**: Hệ thống tải tệp Excel về máy người dùng. |
| 6 | Row click | Row click | Hệ thống mở [MH03 - Màn hình Xem chi tiết/Cập nhật phản hồi - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-mh03) ở chế độ chỉ xem.<br>- Hồ sơ của đơn vị khác hoặc ở trạng thái `Hoàn thành` (trạng thái kết thúc): chỉ hiển thị nút `Đóng`. |
| 7 | Sửa | Icon button | Chỉ cho phép với hồ sơ do đơn vị của người dùng lập: hồ sơ theo dõi ở trạng thái `Đang theo dõi`, `Đã có phản hồi`, hoặc hồ sơ yêu cầu báo cáo/đôn đốc ở trạng thái `Chờ phản hồi`.<br>- Trường hợp khác (gồm hồ sơ `Hoàn thành`): icon hiển thị mờ, không cho click.<br>- Hệ thống mở [MH02 - Màn hình Thêm mới/Sửa hồ sơ theo dõi, đôn đốc công tác BTNN - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-mh02) ở chế độ Sửa. |
| 8 | Cập nhật phản hồi | Icon button | Có ở cả 03 tab; cho phép với hồ sơ do đơn vị của người dùng lập, khi trạng thái `Đang theo dõi`, `Đã có phản hồi` (tab Theo dõi) hoặc `Chờ phản hồi`, `Đã có phản hồi` (tab Yêu cầu báo cáo, Đôn đốc); trường hợp khác icon hiển thị mờ. Được thực hiện nhiều lần, mỗi lần thêm 01 phản hồi. Hệ thống mở [MH03 - Màn hình Xem chi tiết/Cập nhật phản hồi - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-mh03) ở chế độ Cập nhật phản hồi, cuộn tới khối `Phản hồi lần [N]` và đặt con trỏ vào trường `Số văn bản phản hồi`. |
| 9 | Hoàn thành | Icon button | Có ở cả 03 tab, điều kiện như nhau.<br>- Chỉ cho phép với hồ sơ do đơn vị của người dùng lập, ở trạng thái `Đã có phản hồi` (đã có ít nhất 01 lần phản hồi); trường hợp khác icon hiển thị mờ.<br>- Hệ thống mở [Popup Xác nhận - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-popup-xac-nhan); nếu chọn `Đồng ý` thì chuyển hồ sơ sang `Hoàn thành` và ghi lịch sử xử lý. |
| 10 | Xóa | Icon button | Có ở cả 03 tab; cùng điều kiện icon `Sửa`.<br>- Chỉ cho phép với hồ sơ do đơn vị của người dùng lập:<br>+ Nhóm Theo dõi: trạng thái `Đang theo dõi`, `Đã có phản hồi`.<br>+ Nhóm Yêu cầu báo cáo, Đôn đốc: trạng thái `Chờ phản hồi`.<br>- Trường hợp khác: icon hiển thị mờ, không cho click.<br>- Hệ thống mở [Popup Xác nhận xóa - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-popup-xoa). |

---

<a id="tddd-mh02"></a>
##### 4.3.3.8.3. MH02 - Màn hình Thêm mới/Sửa hồ sơ theo dõi, đôn đốc công tác BTNN

###### 4.3.3.8.3.1. Màn hình

![MH02 - Thêm mới hồ sơ theo dõi công tác BTNN](images/UC_BTNN_TDDD_MH02_Theo_doi.png)

![MH02 - Thêm mới yêu cầu báo cáo](images/UC_BTNN_TDDD_MH02_Yeu_cau_bao_cao.png)

![MH02 - Thêm mới đề nghị đôn đốc](images/UC_BTNN_TDDD_MH02_Don_doc.png)

###### 4.3.3.8.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Thêm mới: "Thêm mới Theo dõi, đôn đốc công tác BTNN".<br>- Sửa: "Sửa Theo dõi, đôn đốc công tác BTNN".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| Nhóm nghiệp vụ | Enum(String(100)) | Có | Theo tab đang chọn | Control UI: Combobox.<br>- Luôn hiển thị.<br>Gồm:<br>+ Theo dõi công tác BTNN<br>+ Yêu cầu báo cáo<br>+ Đôn đốc công tác BTNN<br>- Khóa ở chế độ Sửa.<br>- Khi đổi giá trị, hệ thống ẩn/hiện các trường bên dưới theo cột Mô tả và giữ dữ liệu đã nhập ở các trường còn hiển thị. |
| Hình thức đôn đốc | Enum(String(100)) | Có điều kiện | Đôn đốc trực tiếp | Control UI: Combobox.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN`; bắt buộc (`*`).<br>Gồm (khoản 3, khoản 4 Điều 13 Thông tư 08/2019/TT-BTP):<br>+ Đôn đốc trực tiếp<br>+ Đề nghị cơ quan có thẩm quyền đôn đốc<br>- Người dùng Sở Tư pháp chỉ có `Đôn đốc trực tiếp`. |
| Hình thức phối hợp | Enum(String(50)) | Có điều kiện | Đề nghị bằng văn bản | Control UI: Combobox.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN` và `Hình thức đôn đốc` là `Đề nghị cơ quan có thẩm quyền đôn đốc`; bắt buộc (`*`).<br>Gồm (khoản 2 Điều 15):<br>+ Đề nghị bằng văn bản<br>+ Họp liên ngành |
| Cơ quan được đề nghị đôn đốc | String(255) | Có điều kiện | Trống | Control UI: Tree select trên cây Cơ cấu tổ chức [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01).<br>- Hiển thị cùng điều kiện với `Hình thức phối hợp`; bắt buộc (`*`).<br>- Chọn được Tòa án nhân dân tối cao, Viện kiểm sát nhân dân tối cao, các Bộ, Ủy ban nhân dân cấp tỉnh (điểm b, c khoản 3 Điều 13).<br>- Khi đổi giá trị, hệ thống tải lại phạm vi chọn của `Cơ quan được đôn đốc`. |
| Hồ sơ đề nghị đôn đốc trước đó | String(50) | Không | Trống | Control UI: Combobox, gồm Mã hồ sơ đề nghị đôn đốc của cơ quan lập đã có phản hồi hoặc đã hoàn thành.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN`, `Hình thức đôn đốc` là `Đôn đốc trực tiếp` và người dùng thuộc Bộ Tư pháp.<br>- Dùng cho trường hợp tại điểm d khoản 3 Điều 13: khi chọn, hệ thống tự điền `Cơ quan được đôn đốc` theo hồ sơ đề nghị. |
| Cơ quan được theo dõi | String(255) | Có điều kiện | Trống | Control UI: Tree select, chọn 01 đơn vị trên cây Cơ cấu tổ chức [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01).<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Theo dõi công tác BTNN`; bắt buộc (`*`).<br>- Placeholder: "-- Chọn đơn vị trên cây cơ cấu tổ chức --".<br>- Người dùng Bộ Tư pháp chọn được đơn vị trên toàn quốc; người dùng Sở Tư pháp chọn được đơn vị trên địa bàn Tỉnh/Thành phố. Đơn vị ngoài phạm vi hiển thị mờ, không chọn được. |
| Cơ quan được yêu cầu báo cáo | String(255) | Có điều kiện | Trống | Control UI: Tree select, cùng vị trí với `Cơ quan được theo dõi`.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Yêu cầu báo cáo`; bắt buộc (`*`).<br>- Người dùng Bộ Tư pháp chọn được Tòa án nhân dân tối cao, Viện kiểm sát nhân dân tối cao, các Bộ, Ủy ban nhân dân cấp tỉnh (khoản 1 Điều 11); người dùng Sở Tư pháp chọn được cơ quan giải quyết bồi thường tại địa phương, không gồm Ủy ban nhân dân cấp tỉnh (khoản 3 Điều 11). |
| Cơ quan được đôn đốc | String(255) | Có điều kiện | Trống | Control UI: Tree select, cùng vị trí với `Cơ quan được theo dõi`.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN`; bắt buộc (`*`).<br>- Hình thức `Đôn đốc trực tiếp`: người dùng Bộ Tư pháp chọn được Tòa án nhân dân tối cao, Viện kiểm sát nhân dân tối cao, các Bộ, cơ quan ở trung ương, Ủy ban nhân dân cấp tỉnh (điểm a khoản 3 Điều 13); người dùng Sở Tư pháp chọn được cơ quan hành chính, cơ quan tiến hành tố tụng, cơ quan thi hành án ở địa phương, không gồm Ủy ban nhân dân cấp tỉnh (khoản 4 Điều 13).<br>- Hình thức `Đề nghị cơ quan có thẩm quyền đôn đốc`: chọn được cơ quan thuộc phạm vi quản lý của Cơ quan được đề nghị đôn đốc. |
| Nội dung theo dõi | Enum(String(255)) | Có điều kiện | Trống | Control UI: Combobox.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Theo dõi công tác BTNN`; bắt buộc (`*`).<br>- Danh mục [DM_62 - Danh mục Nội dung theo dõi - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung); giá trị ban đầu theo khoản 2 Điều 8 Thông tư 08/2019/TT-BTP.<br>- Chỉ gồm giá trị đang hoạt động; khi Sửa bản ghi có giá trị đã Ngừng hoạt động: vẫn hiển thị giá trị đó. |
| Nội dung yêu cầu báo cáo | List(Enum(String(255))) | Có điều kiện | Trống | Control UI: Checkbox, chọn một hoặc nhiều; cùng vị trí với `Nội dung theo dõi`.<br>- Chiếm trọn hàng; hàng dưới gồm `Số văn bản yêu cầu`, `Ngày văn bản yêu cầu`, `Hạn báo cáo`.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Yêu cầu báo cáo`; bắt buộc (`*`).<br>- Danh mục [DM_64 - Danh mục Nội dung yêu cầu báo cáo - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung); giá trị ban đầu theo Điều 11 Thông tư 08/2019/TT-BTP.<br>- Chỉ gồm giá trị đang hoạt động; khi Sửa bản ghi có giá trị đã Ngừng hoạt động: vẫn hiển thị giá trị đó. |
| Nội dung đôn đốc | Enum(String(255)) | Có điều kiện | Trống | Control UI: Combobox, cùng vị trí với `Nội dung theo dõi`.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN`; bắt buộc (`*`).<br>- Danh mục [DM_65 - Danh mục Nội dung đôn đốc - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung); giá trị ban đầu theo khoản 2 Điều 13 Thông tư 08/2019/TT-BTP.<br>- Chỉ gồm giá trị đang hoạt động; khi Sửa bản ghi có giá trị đã Ngừng hoạt động: vẫn hiển thị giá trị đó. |
| Căn cứ theo dõi | Enum(String(255)) | Có điều kiện | Trống | Control UI: Combobox.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Theo dõi công tác BTNN`; bắt buộc (`*`).<br>- Danh mục [DM_63 - Danh mục Căn cứ theo dõi - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung); giá trị ban đầu theo khoản 1 Điều 9 Thông tư 08/2019/TT-BTP.<br>- Chỉ gồm giá trị đang hoạt động; khi Sửa bản ghi có giá trị đã Ngừng hoạt động: vẫn hiển thị giá trị đó. |
| Căn cứ đôn đốc | Enum(String(255)) | Có điều kiện | Trống | Control UI: Combobox, cùng vị trí với `Căn cứ theo dõi`.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN`; bắt buộc (`*`).<br>- Danh mục [DM_66 - Danh mục Căn cứ đôn đốc - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#danh-muc-dung-chung); giá trị ban đầu theo Điều 14 Thông tư 08/2019/TT-BTP.<br>- Chỉ gồm giá trị đang hoạt động; khi Sửa bản ghi có giá trị đã Ngừng hoạt động: vẫn hiển thị giá trị đó. |
| Số văn bản căn cứ | String(50) | Không | Trống | Control UI: Text input.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Theo dõi công tác BTNN`.<br>- Placeholder: "Nhập số văn bản căn cứ...". |
| Ngày văn bản căn cứ | Date | Không | Trống | Control UI: DatePicker.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Theo dõi công tác BTNN`.<br>- Placeholder: "dd/mm/yyyy". |
| Số văn bản | String(50) | Có điều kiện | Trống | Control UI: Text input, cùng vị trí với `Số văn bản căn cứ`.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Yêu cầu báo cáo` hoặc `Đôn đốc công tác BTNN`; bắt buộc (`*`).<br>- Placeholder: "Nhập số văn bản...".<br>- Nhãn theo giá trị đang chọn: `Số văn bản yêu cầu` (Yêu cầu báo cáo), `Số văn bản đôn đốc` (Đôn đốc trực tiếp), `Số văn bản đề nghị` (Đề nghị cơ quan có thẩm quyền đôn đốc). |
| Ngày văn bản | Date | Có điều kiện | Trống | Control UI: DatePicker, cùng vị trí với `Ngày văn bản căn cứ`.<br>- Hiển thị cùng điều kiện với `Số văn bản`; bắt buộc (`*`).<br>- Placeholder: "dd/mm/yyyy".<br>- Nhãn theo giá trị đang chọn: `Ngày văn bản yêu cầu`, `Ngày văn bản đôn đốc`, `Ngày văn bản đề nghị`. |
| Hạn báo cáo | Date | Có điều kiện | Trống | Control UI: DatePicker.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Yêu cầu báo cáo`; bắt buộc (`*`).<br>- Placeholder: "dd/mm/yyyy".<br>- Không nhỏ hơn `Ngày văn bản yêu cầu` theo [BR-VAL-007]. |
| Hạn phản hồi | Date | Có điều kiện | Trống | Control UI: DatePicker, cùng vị trí với `Hạn báo cáo`.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN`; bắt buộc (`*`).<br>- Placeholder: "dd/mm/yyyy".<br>- Không nhỏ hơn ngày văn bản theo [BR-VAL-007]. |
| Căn cứ pháp luật | String(500) | Có điều kiện | Trống | Control UI: Text input.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN`; bắt buộc (`*`).<br>- Placeholder: "Nhập căn cứ pháp luật...".<br>- Văn bản đôn đốc phải nêu rõ căn cứ pháp luật (khoản 1, khoản 3 Điều 15). |
| Mã vụ việc liên quan | String(50) | Không | Trống | Control UI: Text input kèm nút `Tìm kiếm` và `Tìm kiếm nâng cao`.<br>- Luôn hiển thị.<br>- Placeholder: "Nhập mã vụ việc (VVBT-yyyy-xxx)...".<br>- Chỉ lưu vụ việc được chọn từ kết quả tìm kiếm, thuộc [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) theo cấp của người dùng; khi người dùng gõ tay hoặc sửa nội dung ô, hệ thống bỏ liên kết đã chọn. |
| Liên kết hồ sơ vụ việc | Link | Không | Ẩn | Control UI: Text link.<br>- Hiển thị sau khi chọn vụ việc, dạng `Liên kết hồ sơ vụ việc: [Mã vụ việc] - [Họ và tên người yêu cầu bồi thường]`.<br>- Khi click, hệ thống mở [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) tại tab trình duyệt mới. |
| Nội dung cần theo dõi | Text(4000) | Có điều kiện | Trống | Control UI: Textarea.<br>- Chiếm trọn hàng.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Theo dõi công tác BTNN`; bắt buộc (`*`).<br>- Placeholder: "Nhập nội dung cần theo dõi...". |
| Nội dung chi tiết yêu cầu báo cáo | Text(4000) | Có điều kiện | Trống | Control UI: Textarea, cùng vị trí với `Nội dung cần theo dõi`.<br>- Chiếm trọn hàng.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Yêu cầu báo cáo`; bắt buộc (`*`).<br>- Placeholder: "Nhập nội dung chi tiết yêu cầu báo cáo...". |
| Nhiệm vụ công tác bồi thường nhà nước phải thực hiện | Text(4000) | Có điều kiện | Trống | Control UI: Textarea, cùng vị trí với `Nội dung cần theo dõi`.<br>- Chiếm trọn hàng.<br>- Hiển thị khi `Nhóm nghiệp vụ` là `Đôn đốc công tác BTNN`; bắt buộc (`*`).<br>- Placeholder: "Nhập nhiệm vụ công tác bồi thường nhà nước phải thực hiện...". |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Thêm mới: bảng có 01 dòng trống, không có dòng tài liệu mặc định; Sửa: theo tài liệu đã lưu của bản ghi.<br>- Luôn hiển thị.<br>- Đính kèm văn bản căn cứ, văn bản yêu cầu báo cáo, văn bản đôn đốc, văn bản đề nghị đôn đốc đã ký ban hành và tài liệu liên quan.<br>- Áp dụng [BR-FILE-014]. |
| Lịch sử xử lý | List(Object) | - | Theo dữ liệu | Control UI: Data grid (Read-only), luôn hiển thị, đặt cuối form, dưới khối `Tài liệu đính kèm`; mới nhất ở trên.<br>- Tiêu đề khối: `Lịch sử xử lý`, có icon đồng hồ phía trước.<br>- 04 cột: `Thời gian` (`dd/mm/yyyy hh:mm`), `Người thực hiện` (họ và tên cán bộ), `Thao tác`, `Nội dung xử lý`.<br>- `Nội dung xử lý` là ghi chú của thao tác; thao tác không có ghi chú thì hiển thị câu mô tả ngắn hoặc `--`.<br>- Chưa có dữ liệu: hiển thị "Chưa có lịch sử xử lý.". |

\- Dấu `*` chỉ hiển thị trên nhãn khi trường đang hiển thị và bắt buộc theo giá trị đang chọn. Khi đổi `Nhóm nghiệp vụ`, `Hình thức đôn đốc`, `Cơ quan được đề nghị đôn đốc` hoặc `Hồ sơ đề nghị đôn đốc trước đó`, hệ thống ẩn/hiện các trường phụ thuộc và giữ dữ liệu đã nhập ở các trường còn hiển thị.

###### 4.3.3.8.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu theo dõi | Button | Hiển thị với nhóm Theo dõi ở chế độ Thêm mới, Sửa. Khi người dùng click nút, hệ thống kiểm tra dữ liệu: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001]. Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dưới từng ô và cuộn tới ô lỗi đầu tiên. |
|  |  |  | **TH2 - Mã vụ việc chưa được chọn từ kết quả tìm kiếm**: Hệ thống viền đỏ ô `Mã vụ việc liên quan`, hiển thị "Vụ việc chưa được chọn từ danh sách tìm kiếm. Vui lòng bấm Tìm kiếm để chọn vụ việc hoặc để trống." và không cho lưu. |
|  |  |  | **TH3 - Hợp lệ**: Hệ thống lưu hồ sơ ở trạng thái `Đang theo dõi` (Thêm mới: sinh `Mã hồ sơ` định dạng `TDDD-BTNN-yyyy-xxx`, ghi nhận Cơ quan lập là đơn vị gốc của người dùng) hoặc cập nhật hồ sơ (Sửa), ghi lịch sử xử lý, đóng màn hình và hiển thị [MSG-SUC-SYS-003]. |
| 2 | Lưu thông tin | Button | Hiển thị với nhóm Yêu cầu báo cáo, Đôn đốc ở chế độ Thêm mới, Sửa. Khi người dùng click nút, hệ thống kiểm tra dữ liệu: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Xử lý như TH1 của `Lưu theo dõi`. |
|  |  |  | **TH2 - Hạn nhỏ hơn ngày văn bản**: `Hạn báo cáo`/`Hạn phản hồi` nhỏ hơn ngày văn bản, vi phạm [BR-VAL-007]. Hệ thống hiển thị [MSG-ERR-VAL-007] dưới ô hạn và không cho lưu. |
|  |  |  | **TH3 - Mã vụ việc chưa được chọn từ kết quả tìm kiếm**: Xử lý như TH2 của `Lưu theo dõi`. |
|  |  |  | **TH4 - Hợp lệ**: Hệ thống lưu hồ sơ ở trạng thái `Chờ phản hồi` (Thêm mới: sinh `Mã hồ sơ`, ghi nhận Cơ quan lập như TH3 của `Lưu theo dõi`) hoặc cập nhật hồ sơ (Sửa), ghi lịch sử xử lý kèm cơ quan nhận văn bản, đóng màn hình và hiển thị [MSG-SUC-SYS-003]. Hệ thống không gửi văn bản tới cơ quan nhận. |
| 3 | Tìm kiếm (Mã vụ việc liên quan) | Button | Hệ thống tìm theo Mã vụ việc đã nhập trong [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) theo cấp của người dùng:<br>- **TH Khớp đúng 01 vụ việc**: Hệ thống chọn vụ việc và hiển thị `Liên kết hồ sơ vụ việc`.<br>- **TH Còn lại**: Hệ thống mở [Popup chuẩn Tìm kiếm vụ việc/hồ sơ gốc liên quan - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-tim-kiem-ho-so-goc) với Mã vụ việc đã nhập. |
| 4 | Tìm kiếm nâng cao | Button | Hệ thống mở [Popup chuẩn Tìm kiếm vụ việc/hồ sơ gốc liên quan - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-tim-kiem-ho-so-goc); khi chọn vụ việc, hệ thống điền Mã vụ việc và hiển thị `Liên kết hồ sơ vụ việc`. |
| 5 | Tải lên | Button | Hệ thống mở trình chọn file cho dòng tài liệu tương ứng. |
| 6 | Xem file | Link | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. |
| 7 | Xóa | Icon button | Hệ thống xóa dòng tài liệu khỏi bảng ngay, không hiển thị popup xác nhận. |
| 8 | Thêm tài liệu | Button | Hệ thống thêm 01 dòng tài liệu trống vào cuối bảng. |
| 9 | Hủy bỏ | Button | Khi người dùng click nút "Hủy bỏ", hệ thống đóng màn hình, không lưu dữ liệu và quay lại [MH01 - Màn hình Danh sách theo dõi, đôn đốc công tác BTNN - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-mh01). |

---

<a id="tddd-mh03"></a>
##### 4.3.3.8.4. MH03 - Màn hình Xem chi tiết/Cập nhật phản hồi

###### 4.3.3.8.4.1. Màn hình

![MH03 - Cập nhật phản hồi đề nghị đôn đốc](images/UC_BTNN_TDDD_MH03_Cap_nhat_phan_hoi.png)

###### 4.3.3.8.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Chi tiết: "Chi tiết Theo dõi, đôn đốc công tác BTNN".<br>- Cập nhật phản hồi: "Cập nhật phản hồi Theo dõi, đôn đốc công tác BTNN".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| Thông tin hồ sơ | - | - | - | Control UI: Khối chỉ xem, theo dữ liệu bản ghi.<br>- Gồm các trường của nhóm nghiệp vụ tại [MH02 - Màn hình Thêm mới/Sửa hồ sơ theo dõi, đôn đốc công tác BTNN - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-mh02).<br>- Chế độ xem và chế độ Cập nhật phản hồi: mọi ô nhập, combobox, cây đơn vị, ô ngày bị khóa, nền xám nhạt; nút `Tìm kiếm`, `Tìm kiếm nâng cao` vụ việc bị khóa. |
| **Khối phản hồi nhận được** | - | - | - | Có với cả 03 nhóm nghiệp vụ (hồ sơ đã lưu).<br>- Tiêu đề: `Phản hồi, báo cáo nhận được từ [Cơ quan được theo dõi]`, `Báo cáo nhận được từ [Cơ quan được yêu cầu báo cáo]`, `Phản hồi nhận được từ [Cơ quan được đôn đốc]` hoặc `Trả lời đề nghị đôn đốc nhận được từ [Cơ quan được đề nghị đôn đốc]`.<br>- Mọi người dùng xem được hồ sơ đều xem được toàn bộ các lần phản hồi. |
| Danh sách phản hồi | List(Object) | - | - | Control UI: Bảng chỉ đọc, mỗi dòng là 01 lần phản hồi (dữ liệu `responses[]`), sắp xếp theo thứ tự nhập.<br>- Cột: `Lần` (1, 2, ...), `Ngày nhận`, `Số văn bản` (`-` nếu trống), `Nội dung` (với hồ sơ đề nghị đôn đốc: in đậm `Kết quả xử lý đề nghị`, kèm "(văn bản [Số văn bản đôn đốc đã ban hành] ngày [Ngày văn bản đôn đốc])" nếu có, xuống dòng nội dung phản hồi), `Cán bộ cập nhật` (họ tên, dòng dưới là thời điểm cập nhật `hh:mm dd/mm/yyyy`).<br>- Khi chưa có phản hồi, hiển thị "Chưa có phản hồi.".<br>- Dữ liệu cũ có 01 phản hồi được hiển thị là lần 1. |
| Phản hồi lần [N] | - | - | - | Control UI: Nhóm trường nhập dưới bảng, tiêu đề "Phản hồi lần [N]" (N = số lần đã có + 1).<br>- Chỉ hiển thị ở chế độ Cập nhật phản hồi; cán bộ nhập các trường bên dưới theo văn bản nhận được. |
| Ngày nhận phản hồi | Date | Có | Ngày hiện tại | Control UI: DatePicker. |
| Số văn bản phản hồi | String(50) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số văn bản phản hồi...". |
| Kết quả xử lý đề nghị | Enum(String(100)) | Có điều kiện | Trống | Control UI: Combobox (khoản 3 Điều 15 Thông tư 08/2019/TT-BTP).<br>Gồm:<br>+ Thống nhất, đã ban hành văn bản đôn đốc<br>+ Không thống nhất<br>- Chỉ hiển thị và bắt buộc (`*`) với hồ sơ đề nghị đôn đốc. |
| Số văn bản đôn đốc đã ban hành | String(50) | Có điều kiện | Trống | Control UI: Text input.<br>- Chỉ hiển thị và bắt buộc (`*`) khi `Kết quả xử lý đề nghị` là `Thống nhất, đã ban hành văn bản đôn đốc`. |
| Ngày văn bản đôn đốc | Date | Có điều kiện | Trống | Control UI: DatePicker.<br>- Hiển thị và bắt buộc (`*`) cùng điều kiện với `Số văn bản đôn đốc đã ban hành`. |
| Nội dung phản hồi | Text(4000) | Có | Trống | Control UI: Textarea.<br>- Nhãn theo nhóm: `Nội dung báo cáo` (yêu cầu báo cáo), `Lý do không thống nhất` (đề nghị đôn đốc, kết quả `Không thống nhất`), `Nội dung phản hồi` (trường hợp còn lại). |
| Người phản hồi, thời điểm | - | - | Hệ thống tự ghi | Không hiển thị trên form nhập; hệ thống ghi họ tên người dùng đăng nhập và thời điểm lưu vào lần phản hồi. |
| Tài liệu đính kèm | List(File) | - | Theo bản ghi | Control UI: Bảng tài liệu gồm các cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`.<br>- Chế độ xem: bảng chỉ đọc, cột `Thao tác` gồm Xem file, Tải file (tải tệp về máy); không có nút `Tải file` lên, icon Xóa dòng, nút `Thêm tài liệu`.<br>- Chế độ Cập nhật phản hồi: cán bộ được đính kèm văn bản phản hồi nhận được. |
| Lịch sử xử lý | List(Object) | - | Theo dữ liệu | Control UI: Data grid (Read-only), đặt cuối form, dưới khối `Tài liệu đính kèm`; mới nhất ở trên.<br>- 04 cột: `Thời gian` (`dd/mm/yyyy hh:mm`), `Người thực hiện` (họ và tên cán bộ), `Thao tác`, `Nội dung xử lý`.<br>- `Nội dung xử lý` ghi cơ quan nhận văn bản hoặc kết quả xử lý đề nghị; mỗi lần lưu phản hồi ghi `Thao tác` là `Cập nhật phản hồi lần [N]`, `Nội dung xử lý` là kết quả phản hồi. |

###### 4.3.3.8.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng / Hủy bỏ | Button | Control UI: Button, nút đầu tiên của chân màn hình.<br>- Chế độ xem: nút `Đóng`; chế độ Cập nhật phản hồi: nút `Hủy bỏ`.<br>- Hệ thống đóng màn hình, không lưu dữ liệu đang nhập và quay lại [MH01 - Màn hình Danh sách theo dõi, đôn đốc công tác BTNN - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-mh01).<br>- Chế độ xem: chân màn hình hiển thị đúng các thao tác đang sáng trên lưới của hồ sơ, theo thứ tự icon: `Sửa`, `Cập nhật phản hồi`, `Hoàn thành`, `Xóa`.<br>- Hồ sơ `Hoàn thành` hoặc của đơn vị khác: chân màn hình chế độ xem chỉ có nút `Đóng`. |
| 2 | Sửa | Button | Control UI: Button.<br>- Chỉ hiển thị ở chế độ xem, cùng điều kiện icon `Sửa` trên lưới:<br>+ Hồ sơ do đơn vị của người dùng lập.<br>+ Nhóm Theo dõi: trạng thái `Đang theo dõi`, `Đã có phản hồi`.<br>+ Nhóm Yêu cầu báo cáo, Đôn đốc: trạng thái `Chờ phản hồi`.<br>- Hệ thống mở [MH02 - Màn hình Thêm mới/Sửa hồ sơ theo dõi, đôn đốc công tác BTNN - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-mh02) ở chế độ Sửa. |
| 3 | Cập nhật phản hồi | Button | Hiển thị ở chế độ xem với hồ sơ do đơn vị của người dùng lập, ở trạng thái `Đang theo dõi`, `Đã có phản hồi` (nhóm Theo dõi) hoặc `Chờ phản hồi`, `Đã có phản hồi` (nhóm Yêu cầu báo cáo, Đôn đốc), cùng điều kiện icon `Cập nhật phản hồi` trên lưới; trường hợp khác không hiển thị. Hệ thống chuyển màn hình sang chế độ Cập nhật phản hồi, hiển thị form `Phản hồi lần [N]`, cuộn tới khối này và đặt con trỏ vào trường `Số văn bản phản hồi`. |
| 4 | Lưu phản hồi | Button | Hiển thị ở chế độ Cập nhật phản hồi. Khi người dùng click nút, hệ thống kiểm tra dữ liệu: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001]. Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" và không cho lưu. |
|  |  |  | **TH2 - Hợp lệ**: Hệ thống thêm 01 phần tử vào danh sách phản hồi `responses[]` (ngày nhận, số văn bản, nội dung; với đề nghị đôn đốc thêm kết quả xử lý đề nghị, số/ngày văn bản đôn đốc đã ban hành; người phản hồi, thời điểm), các lần trước được giữ nguyên.<br>- Cả 03 nhóm: chuyển (hoặc giữ) trạng thái `Đã có phản hồi`.<br>- Ghi lịch sử xử lý `Cập nhật phản hồi lần [N]` (ghi chú: kết quả xử lý đề nghị nếu có), đóng màn hình và hiển thị "Lưu phản hồi lần [N] thành công." [MSG-SUC-BTNN-TDDD-001]. |
| 5 | Hoàn thành | Button | Hiển thị ở chế độ xem với hồ sơ do đơn vị của người dùng lập, khi trạng thái `Đã có phản hồi`; áp dụng cả 03 nhóm nghiệp vụ, điều kiện như icon `Hoàn thành` trên danh sách. Hệ thống mở [Popup Xác nhận - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-popup-xac-nhan); nếu chọn `Đồng ý`, chuyển hồ sơ sang `Hoàn thành`. |
| 6 | Xóa | Button | Control UI: Button màu đỏ.<br>- Chỉ hiển thị ở chế độ xem, cùng điều kiện icon `Xóa` trên lưới (như nút `Sửa`).<br>- Hệ thống mở [Popup Xác nhận xóa - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-popup-xoa).<br>- Đồng ý xóa: hệ thống đóng màn hình Xem chi tiết, tải lại danh sách. |
| 7 | Liên kết hồ sơ vụ việc | Link | Hệ thống mở [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) tại tab trình duyệt mới. |
| 8 | Xem file | Link | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. |

---

<a id="tddd-popup-xac-nhan"></a>
##### 4.3.3.8.5. Popup Xác nhận

###### 4.3.3.8.5.1. Màn hình

![Popup Xác nhận](images/UC_BTNN_TDDD_POPUP_Xac_nhan.png)

###### 4.3.3.8.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label<br>Hiển thị "Xác nhận". |
| Nội dung xác nhận | - | - | - | Control UI: Label, áp dụng [MSG-CFM-SYS-003]:<br>- Hoàn thành: "Bạn có chắc chắn muốn hoàn thành hồ sơ [Mã hồ sơ] không?"<br>- Xóa hồ sơ dùng [Popup Xác nhận xóa - Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#tddd-popup-xoa). |

###### 4.3.3.8.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup và chuyển hồ sơ sang `Hoàn thành`. |
| 2 | Hủy bỏ | Button | Khi người dùng click nút "Hủy bỏ" hoặc biểu tượng đóng ở góc phải tiêu đề popup, hệ thống đóng popup và không thực hiện thao tác. |

---

<a id="tddd-popup-xoa"></a>
##### 4.3.3.8.6. Popup Xác nhận xóa

###### 4.3.3.8.6.1. Màn hình

![Popup Xác nhận xóa](images/UC_BTNN_TDDD_POPUP_Xac_nhan_xoa.png)

###### 4.3.3.8.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận xóa dùng chung các màn Nghiệp vụ quản lý nhà nước về công tác BTNN.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu đỏ, kèm icon dấu hỏi màu đỏ. |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn xóa hồ sơ [Mã hồ sơ] không?" theo [MSG-CFM-SYS-001]. |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (đỏ). |

###### 4.3.3.8.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, xóa hồ sơ khỏi danh sách, tải lại danh sách và hiển thị [MSG-SUC-SYS-006].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |
