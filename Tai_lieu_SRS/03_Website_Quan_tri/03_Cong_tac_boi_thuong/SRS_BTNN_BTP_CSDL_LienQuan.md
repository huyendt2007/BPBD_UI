#### 4.3.3.20. UC503/UCPS018 - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN

##### 4.3.3.20.1. Mục đích

\- Cho phép cán bộ nghiệp vụ BTNN (Bộ Tư pháp) ghi nhận, quản lý và tra cứu thông tin đã tra cứu hoặc tiếp nhận từ các cơ sở dữ liệu (CSDL) bên ngoài có liên quan đến công tác bồi thường nhà nước (BTNN), gồm CSDL về bản án, quyết định của Tòa án; CSDL quốc gia về thủ tục hành chính (TTHC); CSDL quốc gia về khiếu nại, tố cáo (khoản 9 Điều 44 dự thảo Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước).

\- Thông tin ghi nhận dùng để:<br>+ Đối chiếu thông tin từ CSDL nguồn với vụ việc yêu cầu bồi thường đã có trên hệ thống.<br>+ Theo dõi, phát hiện trường hợp có căn cứ phát sinh trách nhiệm bồi thường của Nhà nước, như bản án tuyên người bị buộc tội không phạm tội.<br>+ Phục vụ tổng hợp, báo cáo công tác quản lý nhà nước về BTNN.

\- Màn hình ghi nhận thủ công thông tin do cán bộ tra cứu hoặc nhận được từ CSDL nguồn; không kết nối, đồng bộ dữ liệu tự động với các CSDL nêu trên.

\- Nội dung chỉ phục vụ nội bộ cán bộ quản lý, không công khai ra Website khách hàng.

*a. Phân quyền*

\- Quyền truy cập và quyền thao tác của người dùng theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn); người dùng có quyền nhập liệu được tra cứu, xem chi tiết, thêm mới, sửa, xóa bản ghi.

\- Người dùng không có quyền nhập liệu: chỉ tra cứu, xem chi tiết; không hiển thị nút `Thêm mới`; icon `Sửa`, `Xóa` hiển thị mờ, không cho click, tooltip "Chỉ cán bộ Bộ Tư pháp được thao tác, không được sửa/xóa"; [MH02 - Màn hình Chi tiết thông tin CSDL liên quan BTNN - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-mh02) chỉ có nút `Đóng`.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website quản trị.

\- Người dùng được [phân quyền - Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn) truy cập màn hình `Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN`.

\- Cơ quan quản lý CSDL nguồn chọn trên cây Cơ cấu tổ chức [DM_DON_VI] tại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01).

---

<a id="csdl-mh01"></a>
##### 4.3.3.20.2. MH01 - Màn hình Danh sách thông tin CSDL liên quan BTNN

###### 4.3.3.20.2.1. Màn hình

![MH01 - Màn hình Danh sách thông tin CSDL liên quan BTNN](images/UC503_MH01_Danh_sach_csdl_lien_quan_btnn.png)

###### 4.3.3.20.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Tên/Mã bản ghi tham chiếu | String(255) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập tên/Mã bản ghi tham chiếu...".<br>- Tìm gần đúng; không phân biệt hoa thường, có dấu/không dấu. |
| Tên CSDL có liên quan | String(255) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập tên CSDL có liên quan...".<br>- Tìm gần đúng; không phân biệt hoa thường, có dấu/không dấu. |
| Từ ngày trích xuất | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy". |
| Đến ngày trích xuất | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy". |
| **II. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Không hiển thị tiêu đề và số lượng bản ghi phía trên bảng; tổng số bản ghi hiển thị tại thanh phân trang.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải Trang 1.<br>- Sắp xếp mặc định: theo "Ngày tạo" giảm dần.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [Danh mục MessageList - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#danh-muc-message-list) [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Theo trang hiện tại | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Tên/Mã bản ghi tham chiếu | String(100) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Tên CSDL có liên quan | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Cơ quan quản lý CSDL nguồn | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Ngày trích xuất/nhận thông tin | Date | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Định dạng `dd/mm/yyyy`. |
| Cán bộ xử lý | String(100) | Không | Theo dữ liệu hệ thống | Control UI: Text (Read-only).<br>- Họ và tên cán bộ đã nhập bản ghi (người tạo). |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi người dùng có quyền nhập liệu; trường hợp khác hiển thị mờ.<br>+ Xóa: chỉ cho phép thao tác khi người dùng có quyền nhập liệu; trường hợp khác hiển thị mờ.<br>- Xem chi tiết bằng click dòng dữ liệu.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Phân trang | - | - | 20 bản ghi/trang | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.3.20.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Nếu `Từ ngày trích xuất` lớn hơn `Đến ngày trích xuất`, vi phạm [BR-VAL-007], hệ thống hiển thị cảnh báo lỗi [MSG-ERR-VAL-007] và không thực hiện tìm kiếm. |
|  |  |  | **TH2 - Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống hiển thị danh sách các bản ghi thỏa mãn đồng thời các tiêu chí đã nhập/chọn và đưa về Trang 1. |
|  |  |  | **TH3 - Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa (`colspan`), in nghiêng với nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ. |
| 2 | Xóa bộ lọc | Button | Hệ thống xóa toàn bộ tiêu chí tìm kiếm đã nhập/chọn, thiết lập các ô lọc về giá trị mặc định. |
| 3 | Thêm mới | Button | Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa thông tin CSDL liên quan BTNN - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-mh03) ở chế độ Thêm mới với form thông tin để trống. |
| 4 | Kết xuất Excel | Button | Kết xuất danh sách ra tệp Excel theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: toàn bộ bản ghi thỏa mãn điều kiện tìm kiếm hiện hành, không giới hạn theo trang.<br>- Cột xuất theo thứ tự lưới, không gồm cột Thao tác: STT, Tên/Mã bản ghi tham chiếu, Tên CSDL có liên quan, Cơ quan quản lý CSDL nguồn, Ngày trích xuất/nhận thông tin.<br>- Tên tệp: `yyyyMMdd_Danh_sach_thong_tin_CSDL_lien_quan_BTNN.xlsx`. |
|  |  |  | **TH1 - Không có dữ liệu**: Hệ thống hiển thị [MSG-WRN-SYS-001] và không tải tệp. |
|  |  |  | **TH2 - Có dữ liệu**: Hệ thống tải tệp Excel về máy người dùng. |
| 5 | Sắp xếp cột | Header cột | Áp dụng trên các cột:<br>+ Tên/Mã bản ghi tham chiếu<br>+ Tên CSDL có liên quan<br>+ Cơ quan quản lý CSDL nguồn |
|  |  |  | **TH1 - Chọn lại cột đang sắp xếp**: Hệ thống đảo chiều sắp xếp tăng dần/giảm dần và cập nhật icon mũi tên trên tiêu đề cột. |
|  |  |  | **TH2 - Chọn cột khác**: Hệ thống sắp xếp danh sách theo cột được chọn. |
| 6 | Row click | Row click | Khi người dùng click vào bất kỳ vị trí nào trên dòng dữ liệu (trừ các nút thao tác), hệ thống mở [MH02 - Màn hình Chi tiết thông tin CSDL liên quan BTNN - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-mh02) ở chế độ chỉ xem; muốn sửa phải bấm `Sửa`. |
| 7 | Sửa | Icon button | Chỉ cho phép thao tác khi người dùng có quyền nhập liệu; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa thông tin CSDL liên quan BTNN - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-mh03) ở chế độ Sửa với dữ liệu hiện tại của bản ghi được điền sẵn. |
| 8 | Xóa | Icon button | Chỉ cho phép thao tác khi người dùng có quyền nhập liệu; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [Popup Xác nhận xóa - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-popup-xoa).<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 9 | Phân trang & chuyển trang | Pagination | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

---

<a id="csdl-mh02"></a>
##### 4.3.3.20.3. MH02 - Màn hình Chi tiết thông tin CSDL liên quan BTNN

###### 4.3.3.20.3.1. Màn hình

![MH02 - Màn hình Chi tiết thông tin CSDL liên quan BTNN](images/UC503_MH02_Chi_tiet_csdl_lien_quan_btnn.png)

###### 4.3.3.20.3.2. Mô tả thông tin trên màn hình

\- Màn hình chỉ xem: các trường hiển thị dạng ô bị khóa (ô nhập, combobox, ô ngày), nền xám nhạt; không hiển thị dấu bắt buộc (*) và placeholder.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Chi tiết: "Chi tiết Thông tin từ các CSDL có liên quan đến công tác BTNN".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **I. Thông tin trích xuất từ CSDL** |  |  |  |  |
| Tên CSDL có liên quan | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Tên/Mã bản ghi tham chiếu | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Cơ quan quản lý CSDL nguồn | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Ngày trích xuất/nhận thông tin | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Nội dung thông tin liên quan đến BTNN | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| **II. Tài liệu đính kèm** |  |  |  |  |
| Tài liệu đính kèm | List(File) | - | Theo bản ghi | Control UI: Bảng chỉ đọc gồm các cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`.<br>- Cột `Thao tác` gồm:<br>+ Xem file<br>+ Tải file (tải tệp về máy)<br>- Không có nút `Tải file` lên, icon Xóa dòng, nút `Thêm tài liệu`.<br>- Bản ghi không có tài liệu: ẩn khối. |

###### 4.3.3.20.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file / Tải file | Icon button | Xem file (tài liệu đính kèm): hệ thống mở nội dung file theo quy tắc xem file tại [BR-FILE-014].<br>- Tải file (tài liệu đính kèm): hệ thống tải tệp về máy. |
| 2 | Sửa | Button | Chỉ hiển thị khi người dùng có quyền nhập liệu.<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa thông tin CSDL liên quan BTNN - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-mh03) ở chế độ Sửa với dữ liệu hiện tại của bản ghi được điền sẵn. |
| 3 | Xóa | Button | Chỉ hiển thị khi người dùng có quyền nhập liệu.<br>- Hệ thống mở [Popup Xác nhận xóa - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-popup-xoa); nếu người dùng chọn `Đồng ý`, hệ thống xóa bản ghi, đóng màn hình chi tiết và quay lại [MH01 - Màn hình Danh sách thông tin CSDL liên quan BTNN - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-mh01).<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 4 | Đóng | Button | Control UI: Button, nút đầu tiên của chân màn hình.<br>- Luôn hiển thị.<br>- Hệ thống đóng màn hình chi tiết và quay lại [MH01 - Màn hình Danh sách thông tin CSDL liên quan BTNN - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-mh01).<br>- Chân màn hình hiển thị đúng các thao tác đang sáng trên lưới của bản ghi, theo thứ tự icon: `Sửa`, `Xóa`. |

---

<a id="csdl-mh03"></a>
##### 4.3.3.20.4. MH03 - Màn hình Thêm mới/Sửa thông tin CSDL liên quan BTNN

###### 4.3.3.20.4.1. Màn hình

![MH03 - Màn hình Thêm mới/Sửa thông tin CSDL liên quan BTNN](images/UC503_MH03_Them_moi_sua_csdl_lien_quan_btnn.png)

###### 4.3.3.20.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo ngữ cảnh | Control UI: Label.<br>- Thêm mới: "Thêm mới Thông tin từ các CSDL có liên quan đến công tác BTNN".<br>- Sửa: "Sửa Thông tin từ các CSDL có liên quan đến công tác BTNN".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại tên mục Menu. |
| **I. Thông tin trích xuất từ CSDL** |  |  |  |  |
| Tên CSDL có liên quan | String(255) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập tên CSDL có liên quan...".<br>- Nhập tên CSDL nơi cán bộ tra cứu hoặc tiếp nhận thông tin; không chọn từ danh mục. |
| Tên/Mã bản ghi tham chiếu | String(100) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập tên/mã bản ghi tham chiếu...".<br>- Ghi mã/số hiệu bản ghi tại CSDL nguồn. |
| Cơ quan quản lý CSDL nguồn | String(255) | Có | Trống | Control UI: Tree select, chọn 01 đơn vị trên cây Cơ cấu tổ chức [DM_DON_VI].<br>- Placeholder: "-- Chọn đơn vị trên cây cơ cấu tổ chức --".<br>- Ô tìm kiếm trong cây: tìm gần đúng theo tên hoặc mã đơn vị; kết quả hiển thị đơn vị khớp kèm nhánh đơn vị cha.<br>- Đơn vị đã chọn hiển thị dạng `[Mã đơn vị] - [Tên đơn vị]`, kèm nút `x` để xóa.<br>- Không cho phép nhập tay; cơ quan chưa có trên cây do quản trị viên bổ sung tại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01). |
| Ngày trích xuất/nhận thông tin | Date | Có | Trống | Control UI: Date input.<br>- Placeholder: "dd/mm/yyyy".<br>- Không lớn hơn ngày hiện tại theo [BR-VAL-008]. |
| Nội dung thông tin liên quan đến BTNN | Text(2000) | Không | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập nội dung thông tin liên quan đến BTNN...". |
| **II. Tài liệu đính kèm** |  |  |  |  |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Thêm mới: bảng có 01 dòng trống, không có dòng tài liệu mặc định.<br>- Áp dụng [BR-FILE-014]. |


###### 4.3.3.20.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu thông tin | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001] (chưa nhập/chọn các trường có dấu `*`). Hệ thống viền đỏ các ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" ngay dưới từng ô và focus vào ô lỗi đầu tiên. |
|  |  |  | **TH2 - Ngày không hợp lệ**: `Ngày trích xuất/nhận thông tin` lớn hơn ngày hiện tại, vi phạm [BR-VAL-008]. Hệ thống hiển thị [MSG-ERR-VAL-008] ngay dưới ô và không cho phép lưu. |
|  |  |  | **TH3 - Trùng bản ghi**: Bản ghi được xác định bởi các thông tin `Tên CSDL có liên quan`, `Tên/Mã bản ghi tham chiếu`.<br>- Chỉ kiểm tra khi đã nhập `Tên/Mã bản ghi tham chiếu`.<br>- Nếu các thông tin này trùng với một bản ghi khác đang tồn tại, hệ thống viền đỏ các ô tương ứng, hiển thị cảnh báo "Thông tin đã tồn tại trong hệ thống (trùng Tên CSDL có liên quan và Tên/Mã bản ghi tham chiếu)" dưới ô `Tên CSDL có liên quan` và không cho phép lưu.<br>- So sánh sau khi bỏ khoảng trắng thừa, không phân biệt hoa thường.<br>- Ở chế độ Sửa, hệ thống bỏ qua chính bản ghi đang sửa. |
|  |  |  | **TH4 - Hợp lệ - Thêm mới**: Hệ thống lưu bản ghi, đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-SYS-003]. |
|  |  |  | **TH5 - Hợp lệ - Sửa**: Hệ thống cập nhật bản ghi, đóng màn hình, tải lại danh sách và hiển thị [MSG-SUC-SYS-002]. |
| 2 | Tải lên | Button | Hệ thống mở trình chọn file cho dòng tài liệu tương ứng; sau khi chọn, hiển thị tên file tại cột `File đính kèm`. |
| 3 | Xem file | Link | Hệ thống mở file của dòng tài liệu theo quy tắc xem file tại [BR-FILE-014]. |
| 4 | Xóa | Icon button | Hệ thống xóa dòng tài liệu khỏi bảng ngay, không hiển thị popup xác nhận. |
| 5 | Thêm tài liệu | Button | Hệ thống thêm 01 dòng tài liệu trống vào cuối bảng tài liệu đính kèm. |
| 6 | Hủy bỏ | Button | Khi người dùng click nút "Hủy bỏ", hệ thống đóng màn hình, không lưu dữ liệu và quay lại [MH01 - Màn hình Danh sách thông tin CSDL liên quan BTNN - Quản lý thông tin từ các CSDL có liên quan đến công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#csdl-mh01). |

---

<a id="csdl-popup-xoa"></a>
##### 4.3.3.20.5. Popup Xác nhận xóa

###### 4.3.3.20.5.1. Màn hình

![Popup Xác nhận xóa](images/UC503_POPUP_Xac_nhan.png)

###### 4.3.3.20.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung popup | - | - | - | Control UI: Popup xác nhận xóa dùng chung các màn Nghiệp vụ quản lý nhà nước về công tác BTNN.<br>- Hộp nền trắng, rộng 450px, bo góc; nền phía sau tối mờ.<br>- Không có biểu tượng đóng (X) ở góc tiêu đề. |
| Tiêu đề popup | - | - | - | Control UI: Label "Xác nhận" màu đỏ, kèm icon dấu hỏi màu đỏ. |
| Nội dung xác nhận | - | - | - | Control UI: Label "Bạn có chắc chắn muốn xóa hồ sơ này không?" theo [MSG-CFM-SYS-001].<br>- Màn hình không có mã hồ sơ: dùng câu xác nhận chung, không hiển thị thông tin bản ghi. |
| Thanh nút | - | - | - | Control UI: Đường kẻ mảnh phía trên; 02 nút căn phải theo thứ tự `Hủy bỏ` (xám), `Đồng ý` (đỏ). |

###### 4.3.3.20.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup, xóa bản ghi khỏi danh sách, tải lại danh sách và hiển thị [MSG-SUC-SYS-006].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |
