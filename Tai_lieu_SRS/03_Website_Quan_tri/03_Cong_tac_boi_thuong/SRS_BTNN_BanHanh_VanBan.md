#### 4.3.3.35. Ban hành văn bản

<a id="bh-muc-dich" name="bh-muc-dich"></a>

##### 4.3.3.35.1. Mục đích

\- Cho phép người dùng đóng dấu cơ quan và ban hành văn bản trình ký đã được Lãnh đạo cấp cuối Ký duyệt, hoặc trả lại văn bản cho cán bộ trình.

\- Áp dụng cho văn bản của các phân hệ Bồi thường nhà nước mà cán bộ trình tích `Đóng dấu cơ quan` khi trình ký.

*a. Phân quyền*

- Quyền truy cập và quyền thao tác của người dùng theo [Ban hành văn bản - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-ban-hanh-van-ban).

*b. Điều kiện thực hiện*

- Người dùng truy cập menu `Ban hành văn bản` trên Website quản trị (phân hệ Bồi thường nhà nước, đặt ngay sau menu `Bàn làm việc Lãnh đạo`).

- Người dùng được phân quyền thực hiện tính năng.

---

<a id="bh-mh01" name="bh-mh01"></a>

##### 4.3.3.35.2. MH01 - Màn hình Danh sách văn bản

###### 4.3.3.35.2.1. Màn hình

![MH01 - Màn hình Danh sách văn bản - tab Chờ xử lý](images/BHVB_MH01_DS_Cho_xu_ly.png)

![MH01 - Màn hình Danh sách văn bản - tab Chờ xử lý - cột Trạng thái](images/BHVB_MH01_DS_Cho_xu_ly_Trang_thai.png)

![MH01 - Màn hình Danh sách văn bản - tab Đã xử lý](images/BHVB_MH01_DS_Da_xu_ly.png)

![MH01 - Màn hình Danh sách văn bản - tab Đã xử lý - cột Trạng thái](images/BHVB_MH01_DS_Da_xu_ly_Trang_thai.png)

###### 4.3.3.35.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Ban hành văn bản` | Control UI: Heading text (Read-only). |
| <a id="bh-tab-xu-ly" name="bh-tab-xu-ly"></a>**Tab danh sách** | Tab | - | `Chờ xử lý` | Control UI: 02 tab đặt phía trên bộ lọc:<br>+ Chờ xử lý: văn bản chờ đóng dấu, ban hành.<br>+ Đã xử lý: văn bản đã đóng dấu, ban hành hoặc đã trả lại, gồm cả văn bản do người dùng khác xử lý.<br>- Chỉ tab `Chờ xử lý` và mục menu `Ban hành văn bản` ở menu bên trái có badge số lượng: số văn bản của tab `Chờ xử lý`, không phụ thuộc điều kiện lọc; không hiển thị khi bằng 0. |
| **Khối bộ lọc tìm kiếm** | Section | - | Mở rộng | Control UI: Filter panel (Accordion).<br>- Nút `Thu gọn` / `Mở rộng` ở góc phải khối. |
| Mã vụ việc | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã vụ việc...`.<br>- Tìm kiếm gần đúng theo `Mã vụ việc` của hồ sơ, không phân biệt hoa thường, có trim khoảng trắng. |
| Số, ký hiệu | String(100) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số, ký hiệu...`.<br>- Tìm kiếm gần đúng theo cột `Số, ký hiệu` của tab đang chọn, không phân biệt hoa thường, có trim khoảng trắng. |
| Tên văn bản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giá trị đầu: `Tất cả`.<br>- Danh sách Tên văn bản theo [Bảng ánh xạ Loại trình - Tên văn bản - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-bang-ten-van-ban). |
| Đơn vị trình | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giá trị đầu: `Tất cả`.<br>- Danh sách đơn vị trình của các văn bản thuộc phạm vi dữ liệu của người dùng. |
| Đơn vị ban hành | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giá trị đầu: `Tất cả`.<br>- Danh sách Đơn vị ban hành của các văn bản thuộc phạm vi dữ liệu của người dùng.<br>- Lọc theo `Đơn vị ban hành` cán bộ chọn khi trình. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Chỉ hiển thị tại tab `Đã xử lý`.<br>- Giá trị đầu: `Tất cả`.<br>- Danh sách trạng thái hiện tại của các hồ sơ thuộc tab `Đã xử lý`. |
| Thời điểm ký từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Chỉ hiển thị tại tab `Chờ xử lý`.<br>- Lọc theo ngày Lãnh đạo cấp cuối Ký duyệt, từ ngày. |
| Thời điểm ký đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Chỉ hiển thị tại tab `Chờ xử lý`.<br>- Lọc theo ngày Lãnh đạo cấp cuối Ký duyệt, đến ngày. |
| Thời điểm xử lý từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Chỉ hiển thị tại tab `Đã xử lý`.<br>- Lọc theo ngày đóng dấu, ban hành hoặc trả lại, từ ngày. |
| Thời điểm xử lý đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Chỉ hiển thị tại tab `Đã xử lý`.<br>- Lọc theo ngày đóng dấu, ban hành hoặc trả lại, đến ngày. |
| <a id="bh-van-ban-cho" name="bh-van-ban-cho"></a>**Bảng danh sách văn bản (tab Chờ xử lý)** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Gồm văn bản của phiếu trình có `Hình thức ký` = `Ký số trên hệ thống`, tích `Đóng dấu cơ quan` tại [Khối Đóng dấu cơ quan, đơn vị ban hành - Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-khoi-dong-dau), Lãnh đạo cấp cuối đã Ký duyệt và ký số thành công, chưa được đóng dấu, ban hành hoặc trả lại.<br>- Mỗi dòng là 01 văn bản trình ký của 01 phiếu trình; Báo cáo công tác BTNN: bộ 04 biểu mẫu hoặc 01 tệp PDF cán bộ tải lên của 01 báo cáo, theo [Nguồn văn bản trình ký - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-nguon-van-ban).<br>- Sắp xếp mặc định theo `Thời điểm ký` tăng dần.<br>- Không có dữ liệu: bảng hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Tự tăng | Control UI: Text hiển thị (Read-only).<br>- Số thứ tự theo trang hiện tại. |
| Tên văn bản | String(255) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Tên văn bản theo Loại trình của phiếu trình, tra tại [Bảng ánh xạ Loại trình - Tên văn bản - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-bang-ten-van-ban).<br>- Dòng chữ nhỏ dưới tên:<br>+ Văn bản của hồ sơ: `Mã vụ việc` của hồ sơ.<br>+ Báo cáo công tác BTNN: `Kỳ báo cáo [Năm] - [Đơn vị báo cáo]`. |
| Số, ký hiệu | String(50) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Giá trị cán bộ nhập khi trình.<br>- Chưa có giá trị: hiển thị `Chưa có` in nghiêng.<br>- Báo cáo công tác BTNN: để trống. |
| Ngày văn bản | Date | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Giá trị cán bộ nhập khi trình, định dạng `dd/mm/yyyy`.<br>- Chưa có giá trị: hiển thị `Chưa có` in nghiêng.<br>- Báo cáo công tác BTNN: để trống. |
| Người ký | String(255) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Họ tên Lãnh đạo cấp cuối.<br>- Dòng chữ nhỏ dưới họ tên: Chức vụ của Lãnh đạo cấp cuối.<br>- Phiếu trình có tích `Ký thừa lệnh` theo [Ký thừa lệnh - Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-quyen-han-ky): dòng chữ nhỏ có thêm `TL.`, ví dụ `Giám đốc Sở - TL.`. |
| Thời điểm ký | DateTime | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Thời điểm Lãnh đạo cấp cuối Ký duyệt, định dạng `dd/mm/yyyy HH:mm`. |
| Đơn vị ban hành | String(255) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- `Đơn vị ban hành` cán bộ chọn khi trình. |
| Đơn vị trình | String(255) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Đơn vị của cán bộ trình.<br>- Dòng chữ nhỏ dưới đơn vị: họ tên cán bộ trình. |
| <a id="bh-trang-thai" name="bh-trang-thai"></a>Trạng thái | Enum(String(50)) | - | Theo dữ liệu | Control UI: Badge trạng thái (Read-only).<br>- Trạng thái của hồ sơ tại phân hệ: `Chờ duyệt`; Phiếu tiếp nhận: `Chờ duyệt tiếp nhận`.<br>- Dòng chữ nhỏ dưới nhãn: `[Loại trình] - Chờ Văn thư ban hành`.<br>- Màu nhãn của cột `Trạng thái` ở cả 02 tab theo màu của trạng thái tại phân hệ. |
| Thao tác | - | - | - | Control UI: Icon button group.<br>- Gồm theo thứ tự: `Đóng dấu, ban hành`, `Trả lại`.<br>- Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |
| **Bảng danh sách văn bản (tab Đã xử lý)** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Sắp xếp mặc định theo `Thời điểm xử lý` giảm dần.<br>- Không có dữ liệu, phân trang, cột `Thao tác`: giống bảng của tab `Chờ xử lý`. |
| STT | Integer(10) | - | Tự tăng | Control UI: Text hiển thị (Read-only).<br>- Số thứ tự theo trang hiện tại. |
| Tên văn bản | String(255) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Giống cột `Tên văn bản` của tab `Chờ xử lý`. |
| Số, ký hiệu | String(50) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Đã đóng dấu, ban hành: giá trị lưu khi đóng dấu, ban hành.<br>- Đã trả lại: để trống.<br>- Báo cáo công tác BTNN: để trống. |
| Ngày văn bản | Date | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Đã đóng dấu, ban hành: giá trị lưu khi đóng dấu, ban hành, định dạng `dd/mm/yyyy`.<br>- Đã trả lại: để trống.<br>- Báo cáo công tác BTNN: để trống. |
| Người ký | String(255) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Giống cột `Người ký` của tab `Chờ xử lý`. |
| Đơn vị ban hành | String(255) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Giống cột `Đơn vị ban hành` của tab `Chờ xử lý`. |
| Trạng thái | Enum(String(50)) | - | Theo dữ liệu | Control UI: Badge trạng thái (Read-only).<br>- Trạng thái hiện tại của hồ sơ tại phân hệ; ngay sau khi đóng dấu, ban hành là trạng thái khi ban hành văn bản của Loại trình tại [Bảng Loại trình theo phân hệ - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-bang-loai-trinh); ngay sau khi trả lại là `Bị trả lại`.<br>- Quyết định giải quyết bồi thường: trạng thái của Quyết định.<br>- Hồ sơ `Bị trả lại`: dòng chữ nhỏ dưới nhãn là `[Loại trình]`. |
| Người xử lý | String(255) | - | Theo dữ liệu | Control UI: Text hiển thị (Read-only).<br>- Họ tên người đã đóng dấu, ban hành hoặc trả lại.<br>- Dòng chữ nhỏ dưới họ tên: thời điểm xử lý, định dạng `dd/mm/yyyy HH:mm`. |
| Thao tác | - | - | - | Control UI: Icon button group.<br>- Gồm: `Tải văn bản`.<br>- Văn bản đã trả lại: icon `Tải văn bản` hiển thị mờ. |
| Phân trang | Pagination | - | 20 bản ghi/trang | Control UI: Pagination.<br>- Cho phép chọn 10, 20, 50 hoặc 100 bản ghi/trang.<br>- Hiển thị `Hiển thị [từ]-[đến] trong số [tổng số] bản ghi`.<br>- Nút điều hướng: Đầu, Trước, các số trang, Sau, Cuối. |

<a id="bh-mh01-chuc-nang" name="bh-mh01-chuc-nang"></a>

###### 4.3.3.35.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | <a id="bh-pham-vi" name="bh-pham-vi"></a>Mở màn hình | - | - Người dùng click menu `Ban hành văn bản`.<br>- Hệ thống mở tab `Chờ xử lý`, tự động tải Trang 1 với 20 bản ghi.<br>- Người dùng chỉ thấy văn bản có Đơn vị ban hành mà người dùng là người xử lý ban hành của ít nhất 01 con dấu `Hoạt động` của đơn vị đó; người dùng là người xử lý ban hành của nhiều đơn vị thì thấy văn bản của mọi đơn vị đó.<br>- Người xử lý ban hành của con dấu xác định theo cấu hình con dấu hiện tại tại [MH18 - Popup Thêm mới / Sửa cấu hình thông tin về con dấu - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh18); cấu hình thay đổi thì phạm vi dữ liệu thay đổi theo:<br>+ Con dấu có `Tài khoản văn thư`: các tài khoản đã chọn.<br>+ Con dấu chỉ có `Đơn vị văn thư`: các tài khoản thuộc `Đơn vị văn thư`.<br>- Mọi người xử lý ban hành của các con dấu `Hoạt động` thuộc cùng Đơn vị ban hành đều thấy văn bản tại tab `Chờ xử lý` và đều được `Đóng dấu, ban hành` hoặc `Trả lại`; hệ thống không giao văn bản đích danh cho một người. |
| 2 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Ngày `từ ngày` lớn hơn ngày `đến ngày` của cùng cặp ô ngày: hệ thống hiển thị [MSG-ERR-VAL-007], không tìm kiếm. |
|  |  |  | **TH2 - Không có dữ liệu trả về**: Bảng hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị `Hiển thị 0-0 trong số 0 bản ghi`. |
|  |  |  | **TH Hợp lệ**: Hệ thống hiển thị văn bản thuộc tab đang chọn, thuộc phạm vi dữ liệu của người dùng, thỏa mãn đồng thời các điều kiện lọc; đưa về Trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định và tải lại danh sách của tab đang chọn. |
| 4 | Thu gọn / Mở rộng | Button | Tại góc phải khối bộ lọc. Hệ thống thu gọn hoặc mở rộng khối bộ lọc; giữ nguyên các giá trị lọc đã nhập. |
| 5 | Chuyển tab | Tab | Hệ thống hiển thị danh sách của tab được chọn, hiển thị các ô lọc của tab đó và đưa về Trang 1. |
| 6 | Click dòng dữ liệu | Row click | Khi người dùng click vào dòng dữ liệu, hệ thống xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Dòng thuộc tab `Chờ xử lý`**: Hệ thống mở [MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-mh02) ở thao tác `Đóng dấu, ban hành`. |
|  |  |  | **TH2 - Dòng thuộc tab `Đã xử lý`**: Hệ thống mở [MH03 - Màn hình Xem văn bản đã xử lý - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-mh03). |
|  |  |  | **TH3 - Click vào icon trong cột `Thao tác`**: Hệ thống không thực hiện click dòng; thực hiện chức năng của icon được click. |
| 7 | Đóng dấu, ban hành | Icon button | Tại cột `Thao tác` của tab `Chờ xử lý`. Hệ thống mở [MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-mh02) ở thao tác `Đóng dấu, ban hành`. |
| 8 | Trả lại | Icon button | Tại cột `Thao tác` của tab `Chờ xử lý`. Hệ thống mở [MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-mh02) ở thao tác `Trả lại`. |
| 9 | Tải văn bản | Icon button | Tại cột `Thao tác` của tab `Đã xử lý`. Chỉ cho phép thao tác với văn bản đã đóng dấu, ban hành; văn bản đã trả lại hiển thị mờ.<br>- Hệ thống tải về máy tệp PDF văn bản đã đóng dấu, ban hành. |

---

<a id="bh-mh02" name="bh-mh02"></a>

##### 4.3.3.35.3. MH02 - Màn hình Đóng dấu, ban hành / Trả lại

###### 4.3.3.35.3.1. Màn hình

![MH02 - Màn hình Đóng dấu, ban hành](images/BHVB_MH02_Dong_dau_ban_hanh.png)

![MH02 - Màn hình Đóng dấu, ban hành - Báo cáo công tác BTNN](images/BHVB_MH02_Dong_dau_ban_hanh_Bao_cao.png)

![MH02 - Màn hình Trả lại](images/BHVB_MH02_Tra_lai.png)

###### 4.3.3.35.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Theo thao tác | Control UI: Heading text (Read-only).<br>- Thao tác `Đóng dấu, ban hành`: `Đóng dấu, ban hành [Tên văn bản]`.<br>- Thao tác `Trả lại`: `Trả lại [Tên văn bản]`.<br>- Dòng chữ nhỏ dưới tiêu đề:<br>+ Văn bản của hồ sơ: `Mã vụ việc [Mã vụ việc] - Đơn vị ban hành: [Tên Đơn vị ban hành]`.<br>+ Báo cáo công tác BTNN: `Kỳ báo cáo [Năm] - [Đơn vị báo cáo] - Đơn vị ban hành: [Tên Đơn vị ban hành]`. |
| Xem văn bản | File | - | Văn bản đã được các cấp Ký duyệt | Control UI: Document Viewer (Read-only), vùng trái.<br>- Hiển thị văn bản đã có chữ ký của các cấp, chưa có số, ngày, dấu; ô ký cấp cuối hiển thị `Đã ký số - Cấp cuối`, họ tên Lãnh đạo cấp cuối và thời điểm ký.<br>- Thao tác `Đóng dấu, ban hành`: hiển thị ô Số, ô Ngày, ô Dấu.<br>- Thao tác `Trả lại`: không hiển thị ô Số, ô Ngày, ô Dấu.<br>- Báo cáo công tác BTNN: phía trên vùng xem có thanh tab 04 biểu mẫu theo [Bảng ánh xạ Loại trình - Tên văn bản - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-bang-ten-van-ban).<br>- Báo cáo công tác BTNN cán bộ trình bằng nguồn `Tải lên từ máy`: vùng xem hiển thị 01 tệp tải lên, không có thanh tab biểu mẫu. |
| Ô Số | Draggable Box | - | - Vị trí đặt bằng nút `Đặt vị trí` khi trình<br>- Chưa đặt khi trình: vị trí mặc định | Control UI: Khung kéo thả trên văn bản.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`; không có với Báo cáo công tác BTNN.<br>- Vị trí mặc định theo [Khối Số, ký hiệu và ngày văn bản - Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-khoi-so-ngay).<br>- Nội dung `Số: [Số, ký hiệu văn bản]` theo giá trị đang nhập tại khối `Thông tin ban hành`; ô trống thì hiển thị khung chờ `Số: ……`.<br>- Nền trắng, che nội dung văn bản bên dưới. |
| Ô Ngày | Draggable Box | - | - Vị trí đặt bằng nút `Đặt vị trí` khi trình<br>- Chưa đặt khi trình: vị trí mặc định | Control UI: Khung kéo thả trên văn bản.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`; không có với Báo cáo công tác BTNN.<br>- Vị trí mặc định theo [Khối Số, ký hiệu và ngày văn bản - Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-khoi-so-ngay).<br>- Nội dung là dòng xem trước địa danh, ngày theo giá trị đang nhập tại khối `Thông tin ban hành`; `Ngày văn bản` trống thì hiển thị khung chờ `[Địa danh], ngày … tháng … năm …` (`Địa danh` trống thì `ngày … tháng … năm …`).<br>- Nền trắng, che nội dung văn bản bên dưới. |
| Ô Dấu | Draggable Box | - | - Vị trí đặt bằng nút `Đặt vị trí` khi trình<br>- Chưa đặt khi trình: vị trí mặc định | Control UI: Khung kéo thả hình tròn, viền đỏ nét đứt, trên văn bản.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành` khi đã có `Con dấu`.<br>- Vị trí mặc định theo [Khối Đóng dấu cơ quan, đơn vị ban hành - Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-khoi-dong-dau), trùm khoảng 1/3 chữ ký của Lãnh đạo cấp cuối về phía bên trái.<br>- Nội dung: `Vị trí đóng dấu` và tên con dấu đang chọn.<br>- Kích thước theo `Kích thước (px)` của con dấu đang chọn tại cấu hình.<br>- Báo cáo công tác BTNN: mỗi biểu mẫu có 01 ô Dấu riêng tại vị trí cán bộ đặt trên biểu mẫu đó khi trình.<br>- Báo cáo công tác BTNN cán bộ trình bằng nguồn `Tải lên từ máy`: tệp tải lên có 01 ô Dấu tại trang và vị trí cán bộ đặt khi trình. |
| Ô Chức danh ký | Object | - | Vị trí cán bộ đặt khi trình; chưa đặt thì vị trí mặc định | Control UI: Khung chữ trên văn bản (Read-only).<br>- Chỉ hiển thị khi phiếu trình có tích `Ký thừa lệnh` theo [Ký thừa lệnh - Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-quyen-han-ky).<br>- Nội dung: các dòng `Chức danh ký` cán bộ nhập khi trình, chữ in đậm, căn giữa, nền trắng che nội dung bên dưới.<br>- Người xử lý ban hành không kéo, không sửa ô này. Tiêu đề sai thì người xử lý ban hành `Trả lại` để cán bộ trình lại.<br>- Khi `Đóng dấu, ban hành`, nội dung ô được chèn vào văn bản tại vị trí này. |
| **THÔNG TIN TỔNG QUAN** | Section | - | - | Control UI: Section header, đầu vùng phải. |
| Mã vụ việc | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Không hiển thị với Báo cáo công tác BTNN. |
| Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Không hiển thị với Báo cáo công tác BTNN. |
| Tên văn bản | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Theo [Bảng ánh xạ Loại trình - Tên văn bản - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-bang-ten-van-ban). |
| Loại trình | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Loại trình của phiếu trình. |
| Đơn vị trình | String(255) | - | Theo bản ghi | Control UI: Label. |
| Cán bộ trình | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `[Họ tên] - [dd/mm/yyyy HH:mm]` (thời điểm trình). |
| Người ký | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `[Họ tên] - [Chức vụ] - [dd/mm/yyyy HH:mm]` của Lãnh đạo cấp cuối. |
| Ký thừa lệnh | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Chỉ hiển thị khi phiếu trình có tích `Ký thừa lệnh`.<br>- Nội dung: `Có`.<br>- Đơn vị ban hành là cơ quan giao ký thừa lệnh mà người trình đã chọn, ví dụ Ủy ban nhân dân Thành phố Hà Nội khi Giám đốc Sở Tư pháp ký thừa lệnh, nên văn bản thuộc tab `Chờ xử lý` của người xử lý ban hành của cơ quan đó, dù người ký thuộc đơn vị khác. |
| Chức danh ký | Text(255) | - | Theo bản ghi | Control UI: Label (nhiều dòng).<br>- Chỉ hiển thị khi phiếu trình có tích `Ký thừa lệnh`.<br>- Các dòng `Chức danh ký` cán bộ nhập khi trình, giữ nguyên xuống dòng. |
| **THÔNG TIN BAN HÀNH** | Section | - | - | Control UI: Section header.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`. |
| Số, ký hiệu văn bản | String(50) | Có (khi hiển thị) | - Theo giá trị cán bộ nhập khi trình<br>- Cán bộ không nhập: Trống | Control UI: Input text.<br>- Placeholder: `Nhập số, ký hiệu văn bản`.<br>- Tối đa 50 ký tự.<br>- Được phép chỉnh sửa.<br>- Không hiển thị với Báo cáo công tác BTNN. |
| Địa danh | String(100) | Không | - Theo giá trị cán bộ nhập khi trình<br>- Cán bộ để trống: Trống | Control UI: Input text.<br>- Placeholder: `Nhập địa danh`.<br>- Tối đa 100 ký tự.<br>- Được phép chỉnh sửa.<br>- Không hiển thị với Báo cáo công tác BTNN. |
| Ngày văn bản | Date | Có (khi hiển thị) | - Theo giá trị cán bộ nhập khi trình<br>- Cán bộ không nhập: Ngày hiện tại | Control UI: DatePicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Định dạng `dd/mm/yyyy`.<br>- Sai định dạng: hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dưới ô.<br>- Được phép chỉnh sửa, không được lớn hơn ngày hiện tại.<br>- Không hiển thị với Báo cáo công tác BTNN. |
| Dòng xem trước địa danh, ngày | String(150) | - | Ẩn | Control UI: Text (Read-only), đặt dưới ô `Ngày văn bản`.<br>- Chỉ hiển thị khi `Ngày văn bản` có giá trị hợp lệ.<br>- Nội dung `[Địa danh], ngày dd tháng mm năm yyyy`.<br>- Ngày nhỏ hơn 10 và tháng 1, tháng 2 ghi thêm số `0` phía trước; tháng từ 3 đến 12 không ghi thêm số `0`.<br>- `Địa danh` trống: nội dung bắt đầu bằng `ngày`. |
| Con dấu | Enum(String(255)) | Có | Con dấu đầu tiên của danh sách | Control UI: Combobox.<br>- Danh sách: con dấu `Hoạt động` của Đơn vị ban hành mà người dùng là người xử lý ban hành, tại [MH17 - Màn hình Danh sách cấu hình thông tin về con dấu - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh17); hình ảnh, kích thước con dấu theo cấu hình.<br>- Dưới ô: ghi chú `Kéo ô dấu trên văn bản để chỉnh vị trí đóng dấu.` |
| Đặt lại vị trí | Button | - | - | Control UI: Button, đặt cuối khối `Thông tin ban hành`.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`. |
| **TÀI LIỆU BAN HÀNH KÈM THEO** | List(Object) | - | Theo phiếu trình | Control UI: Data grid (Read-only).<br>- Chỉ hiển thị khi phiếu trình có tài liệu ban hành kèm theo.<br>- Cột:<br>+ STT<br>+ Tên tài liệu, văn bản<br>+ File đính kèm: tên tệp, dung lượng<br>+ Thao tác: `Xem file`, `Tải file` |
| <a id="bh-lich-su" name="bh-lich-su"></a>**LỊCH SỬ TRÌNH KÝ** | List(Object) | - | Theo dữ liệu bản ghi | Control UI: Danh sách sự kiện (Read-only).<br>- Giống khối `LỊCH SỬ TRÌNH KÝ` tại [Lịch sử trình ký - Màn hình Ký duyệt / Từ chối - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-lich-su-trinh-ky).<br>- Sự kiện đang chờ ở trên cùng: `Chờ Văn thư ban hành - [Văn thư]`. |
| Lý do trả lại | Text(2000) | Có (khi hiển thị) | Trống | Control UI: Textarea.<br>- Chỉ hiển thị tại thao tác `Trả lại`.<br>- Placeholder: `Nhập lý do trả lại...`. |

<a id="bh-mh02-chuc-nang" name="bh-mh02-chuc-nang"></a>

###### 4.3.3.35.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng click icon `Đóng dấu, ban hành`, icon `Trả lại` hoặc click dòng dữ liệu tại tab `Chờ xử lý` của [MH01 - Màn hình Danh sách văn bản - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](#bh-mh01).<br>- Khi mở, hệ thống kiểm tra lại văn bản tại máy chủ và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Văn bản không còn hợp lệ** (văn bản đã được người khác xử lý trước, hoặc người dùng không còn là người xử lý ban hành của con dấu `Hoạt động` của Đơn vị ban hành): Hệ thống hiển thị [MSG-ERR-BTNN-LXL-022] và tải lại danh sách. |
|  |  |  | **TH Hợp lệ**: Hệ thống mở màn hình toàn màn hình theo thao tác `Đóng dấu, ban hành` hoặc `Trả lại`, gồm 02 vùng:<br>- Vùng trái: xem văn bản đã được các cấp Ký duyệt.<br>- Vùng phải, theo thứ tự: `Thông tin tổng quan`, `Thông tin ban hành` (thao tác `Đóng dấu, ban hành`), `Tài liệu ban hành kèm theo` (khi có dữ liệu), `Lịch sử trình ký`, `Lý do trả lại` (thao tác `Trả lại`).<br>- Không hiển thị `Tài liệu không ban hành kèm theo`, theo [Quy tắc Tài liệu ban hành kèm theo / Tài liệu không ban hành kèm theo - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-tai-lieu-ban-hanh-kem-theo). |
| 2 | Chuyển tab biểu mẫu | Tab | Báo cáo công tác BTNN. Hệ thống hiển thị biểu mẫu tương ứng tại vùng xem văn bản. |
| 3 | Kéo ô Số / ô Ngày / ô Dấu | Draggable Box | Tại thao tác `Đóng dấu, ban hành`. Người dùng kéo ô trên văn bản trong phạm vi trang; hệ thống ghi nhận vị trí theo vị trí thả ô, không đổi kích thước ô. Báo cáo công tác BTNN: người dùng kéo ô Dấu trên từng tab biểu mẫu. |
| 4 | Nhập số, địa danh, ngày | Input text / DatePicker | Tại khối `Thông tin ban hành`. Hệ thống cập nhật ngay nội dung ô Số, ô Ngày và dòng xem trước địa danh, ngày theo giá trị đang nhập. |
| 5 | Chọn con dấu | Combobox | Tại khối `Thông tin ban hành`. Hệ thống cập nhật tên con dấu và kích thước ô Dấu theo con dấu được chọn; giữ nguyên vị trí ô Dấu. |
| 6 | Đặt lại vị trí | Button | Tại khối `Thông tin ban hành`. Hệ thống đưa ô Số, ô Ngày, ô Dấu về vị trí cán bộ đặt khi trình (ô chưa bấm `Đặt vị trí` khi trình: vị trí mặc định); không đổi giá trị đã nhập. |
| 7 | <a id="bh-quy-tac-ban-hanh" name="bh-quy-tac-ban-hanh"></a>Đóng dấu, ban hành | Button | Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`. Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Số, ký hiệu văn bản`, `Ngày văn bản`, `Con dấu`): Hệ thống tô viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] dưới ô lỗi và focus vào ô lỗi đầu tiên; không ban hành. |
|  |  |  | **TH2 - Ngày văn bản lớn hơn ngày hiện tại**: Hệ thống hiển thị [MSG-ERR-VAL-008] dưới ô `Ngày văn bản`; không ban hành. |
|  |  |  | **TH3 - Con dấu đã chọn không còn `Hoạt động`, Đơn vị ban hành còn con dấu `Hoạt động` khác của người dùng** (kiểm tra tại máy chủ): Hệ thống hiển thị [MSG-ERR-BTNN-LXL-027], tải lại danh sách `Con dấu`; không ban hành. |
|  |  |  | **TH4 - Đơn vị ban hành không còn con dấu `Hoạt động`** (kiểm tra tại máy chủ): Hệ thống hiển thị [MSG-ERR-BTNN-LXL-023]; không ban hành. |
|  |  |  | **TH5 - Văn bản không còn hợp lệ** (kiểm tra tại máy chủ: văn bản đã được người khác xử lý trước, hoặc người dùng không còn là người xử lý ban hành của con dấu `Hoạt động` của Đơn vị ban hành): Hệ thống hiển thị [MSG-ERR-BTNN-LXL-022], đóng màn hình và tải lại danh sách. |
|  |  |  | **TH6 - Ký số không thành công**: Hệ thống hiển thị [MSG-ERR-BTNN-LXL-025]; hồ sơ giữ nguyên trạng thái, giữ màn hình để thực hiện lại. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện tuần tự:<br>- Chèn ô Số, ô Ngày vào văn bản tại vị trí ô; đặt hình ảnh con dấu đang chọn tại vị trí ô Dấu, không làm mất hiệu lực chữ ký số của các cấp đã ký; ký số văn bản bằng chứng thư số của đơn vị ban hành qua USB Token. Văn bản đã đóng dấu là văn bản ban hành.<br>- Báo cáo công tác BTNN: đóng dấu cả 04 biểu mẫu trong 01 lần ban hành; nguồn `Tải lên từ máy`: đóng dấu 01 tệp tải lên.<br>- Lưu `Số, ký hiệu văn bản`, `Địa danh`, `Ngày văn bản`, `Con dấu`, vị trí ô Số, ô Ngày, ô Dấu, người ban hành, thời điểm ban hành; ghi `Số, ký hiệu văn bản`, `Ngày văn bản` về dữ liệu nghiệp vụ của phân hệ.<br>- Hồ sơ chuyển trạng thái khi ban hành văn bản của Loại trình và hệ thống thực hiện các xử lý khi ban hành tại phân hệ theo [Chức năng Ký duyệt - Màn hình Ký duyệt / Từ chối - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-thoi-diem-ban-hanh).<br>- Ghi Lịch sử trình ký `Đóng dấu, ban hành`, nội dung là `Số, ký hiệu văn bản` (khi có giá trị); ghi Lịch sử xử lý `Ban hành [Loại trình] (Văn thư đóng dấu)` kèm `Số, ký hiệu văn bản` (khi có giá trị).<br>- Đóng màn hình, hiển thị [MSG-SUC-BTNN-LXL-007], tải lại danh sách; văn bản chuyển sang tab `Đã xử lý`. |
| 8 | <a id="bh-quy-tac-tra-lai" name="bh-quy-tac-tra-lai"></a>Trả lại | Button | Chỉ hiển thị tại thao tác `Trả lại`. Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Lý do trả lại`): Hệ thống tô viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] dưới ô lỗi và focus vào ô lỗi; không trả lại. |
|  |  |  | **TH2 - Văn bản không còn hợp lệ** (kiểm tra tại máy chủ: văn bản đã được người khác xử lý trước, hoặc người dùng không còn là người xử lý ban hành của con dấu `Hoạt động` của Đơn vị ban hành): Hệ thống hiển thị [MSG-ERR-BTNN-LXL-022], đóng màn hình và tải lại danh sách. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện tuần tự:<br>- Lưu `Lý do trả lại`, người trả lại, thời điểm trả lại.<br>- Hồ sơ chuyển `Bị trả lại`, trả về cán bộ trình theo [Từ chối và trình lại - Màn hình Ký duyệt / Từ chối - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-tu-choi-trinh-lai).<br>- Kết quả Ký duyệt của các cấp trong lượt trình bị trả lại không còn hiệu lực; cán bộ trình cập nhật và trình lại từ Cấp 1.<br>- Ghi Lịch sử trình ký `Văn thư trả lại - trả lại cán bộ trình`, nội dung là `Lý do trả lại`; ghi Lịch sử xử lý `Văn thư trả lại` kèm `Lý do trả lại`.<br>- Đóng màn hình, hiển thị [MSG-SUC-BTNN-LXL-008], tải lại danh sách; văn bản chuyển sang tab `Đã xử lý`. |
| 9 | Hủy bỏ | Button | Đóng màn hình, không lưu dữ liệu vừa nhập; hồ sơ giữ nguyên trạng thái. |
| 10 | Xem file | Icon button | Tại cột `Thao tác` của khối `Tài liệu ban hành kèm theo`: mở tệp theo quy tắc xem file tại [BR-FILE-014]. |
| 11 | Tải file | Icon button | Tại cột `Thao tác` của khối `Tài liệu ban hành kèm theo`: tải tệp về máy. |

---

<a id="bh-mh03" name="bh-mh03"></a>

##### 4.3.3.35.4. MH03 - Màn hình Xem văn bản đã xử lý

###### 4.3.3.35.4.1. Màn hình

![MH03 - Màn hình Xem văn bản đã xử lý](images/BHVB_MH03_Xem_van_ban.png)

###### 4.3.3.35.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Xem [Tên văn bản]` | Control UI: Heading text (Read-only).<br>- Dòng chữ nhỏ dưới tiêu đề giống MH02. |
| Xem văn bản | File | - | Theo kết quả xử lý | Control UI: Document Viewer (Read-only), vùng trái.<br>- Đã đóng dấu, ban hành: văn bản đã đóng dấu, có hình ảnh con dấu và số, ký hiệu, ngày (khi có giá trị).<br>- Đã trả lại: văn bản đã được các cấp Ký duyệt, không có dấu.<br>- Báo cáo công tác BTNN: thanh tab 04 biểu mẫu hoặc 01 tệp tải lên, giống MH02. |
| **THÔNG TIN TỔNG QUAN** | Section | - | - | Control UI: Section header.<br>- Các trường giống khối `THÔNG TIN TỔNG QUAN` của MH02. |
| **THÔNG TIN BAN HÀNH** | Section | - | - | Control UI: Section header (Read-only).<br>- Chỉ hiển thị khi văn bản đã đóng dấu, ban hành.<br>- Gồm `Số, ký hiệu văn bản`, `Địa danh`, `Ngày văn bản` (`dd/mm/yyyy`), `Con dấu`, `Người ban hành`, `Thời điểm ban hành` (`dd/mm/yyyy HH:mm`).<br>- Giá trị lưu khi đóng dấu, ban hành; trường không có giá trị thì hiển thị `-`.<br>- Báo cáo công tác BTNN: chỉ gồm `Con dấu`, `Người ban hành`, `Thời điểm ban hành`. |
| **LÝ DO TRẢ LẠI** | Section | - | - | Control UI: Section header (Read-only).<br>- Chỉ hiển thị khi văn bản đã bị trả lại.<br>- Gồm `Lý do trả lại`, `Người trả lại`, `Thời điểm trả lại` (`dd/mm/yyyy HH:mm`). |
| **TÀI LIỆU BAN HÀNH KÈM THEO** | List(Object) | - | Theo phiếu trình | Control UI: Data grid (Read-only).<br>- Giống khối `TÀI LIỆU BAN HÀNH KÈM THEO` của MH02. |
| **LỊCH SỬ TRÌNH KÝ** | List(Object) | - | Theo dữ liệu bản ghi | Control UI: Danh sách sự kiện (Read-only).<br>- Giống khối `LỊCH SỬ TRÌNH KÝ` của MH02; sự kiện trên cùng là `Đóng dấu, ban hành` hoặc `Văn thư trả lại - trả lại cán bộ trình`. |

###### 4.3.3.35.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển tab biểu mẫu | Tab | Báo cáo công tác BTNN. Hệ thống hiển thị biểu mẫu tương ứng tại vùng xem văn bản. |
| 2 | Đóng | Button | Đóng màn hình, quay về danh sách. |
| 3 | Tải văn bản | Button | Chỉ hiển thị khi văn bản đã đóng dấu, ban hành. Hệ thống tải về máy tệp PDF văn bản đã đóng dấu, ban hành. |
| 4 | Xem file | Icon button | Tại cột `Thao tác` của khối `Tài liệu ban hành kèm theo`: mở tệp theo quy tắc xem file tại [BR-FILE-014]. |
| 5 | Tải file | Icon button | Tại cột `Thao tác` của khối `Tài liệu ban hành kèm theo`: tải tệp về máy. |

---

<a id="bh-bang-ten-van-ban" name="bh-bang-ten-van-ban"></a>

##### 4.3.3.35.5. Bảng ánh xạ Loại trình - Tên văn bản

\- Tên văn bản hiển thị tại cột `Tên văn bản`, bộ lọc `Tên văn bản` và tiêu đề màn hình của chức năng Ban hành văn bản.

\- Loại trình và trạng thái khi ban hành văn bản theo [Bảng Loại trình theo phân hệ - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md#tk-bang-loai-trinh); mẫu văn bản tại thư mục [Biểu mẫu Bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/).

| STT | Phân hệ | Loại trình | Tên văn bản | Mẫu văn bản |
| :-- | :--- | :--- | :--- | :--- |
| 1 | Tiếp nhận hồ sơ | Phiếu tiếp nhận | Giấy tiếp nhận yêu cầu bồi thường | Mẫu số 02/BTNN |
| 2 | Xác định cơ quan giải quyết bồi thường | Kết quả xác định CQGQBT | Văn bản kết quả xác định cơ quan giải quyết bồi thường | Tệp cán bộ tải lên |
| 3 | Xác định cơ quan giải quyết bồi thường | Yêu cầu bổ sung | Văn bản yêu cầu bổ sung hồ sơ | Tệp cán bộ tải lên |
| 4 | Xác định cơ quan giải quyết bồi thường | Không thụ lý | Văn bản không thụ lý hồ sơ | Tệp cán bộ tải lên |
| 5 | Giải quyết yêu cầu bồi thường | Thông báo thụ lý hồ sơ | Thông báo về việc thụ lý hồ sơ yêu cầu bồi thường | Mẫu số 04/BTNN |
| 6 | Giải quyết yêu cầu bồi thường | Thông báo Yêu cầu bổ sung | Thông báo về việc bổ sung hồ sơ yêu cầu bồi thường | Mẫu số 03/BTNN |
| 7 | Giải quyết yêu cầu bồi thường | Thông báo Không thụ lý | Thông báo về việc không thụ lý hồ sơ yêu cầu bồi thường | Mẫu số 04/BTNN |
| 8 | Giải quyết yêu cầu bồi thường | Chuyển CQGQBT | Văn bản chuyển cơ quan giải quyết bồi thường | Tệp cán bộ tải lên |
| 9 | Giải quyết yêu cầu bồi thường | Cử người giải quyết bồi thường | Quyết định cử người giải quyết bồi thường | Mẫu số 06/BTNN |
| 9a | Giải quyết yêu cầu bồi thường | Cử lại người giải quyết bồi thường | Quyết định cử lại người giải quyết bồi thường | Mẫu số 06/BTNN |
| 10 | Giải quyết yêu cầu bồi thường | Hoãn giải quyết bồi thường | Quyết định hoãn giải quyết bồi thường | Mẫu số 22/BTNN |
| 11 | Giải quyết yêu cầu bồi thường | Tạm đình chỉ giải quyết bồi thường | Quyết định tạm đình chỉ giải quyết yêu cầu bồi thường | Mẫu số 24/BTNN |
| 12 | Giải quyết yêu cầu bồi thường | Tiếp tục giải quyết bồi thường | Quyết định tiếp tục giải quyết bồi thường | Mẫu số 23/BTNN |
| 13 | Giải quyết yêu cầu bồi thường | Đình chỉ giải quyết bồi thường | Quyết định đình chỉ giải quyết yêu cầu bồi thường | Mẫu số 25/BTNN |
| 14 | Giải quyết yêu cầu bồi thường | Dừng giải quyết bồi thường | Thông báo về việc dừng giải quyết yêu cầu bồi thường | Mẫu số 05/BTNN |
| 15 | Giải quyết yêu cầu bồi thường | Thông báo tổ chức thực hiện phục hồi danh dự | Thông báo về việc tổ chức thực hiện phục hồi danh dự | Mẫu số 26/BTNN |
| 16 | Giải quyết yêu cầu bồi thường | Chủ động phục hồi danh dự | Văn bản chủ động phục hồi danh dự | Tệp cán bộ tải lên |
| 17 | Quyết định giải quyết bồi thường | Quyết định GQBT | Quyết định giải quyết bồi thường | Mẫu số 18/BTNN |
| 18 | Quyết định giải quyết bồi thường | Hủy QĐ | Quyết định hủy quyết định giải quyết bồi thường | Mẫu số 20/BTNN |
| 19 | Quyết định giải quyết bồi thường | Sửa chữa, bổ sung QĐ | Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường | Mẫu số 21/BTNN |
| 20 | Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường | Thông báo chi trả | Thông báo về việc chi trả tiền bồi thường | Mẫu số 32/BTNN |
| 21 | Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường | QĐ tạm ứng kinh phí | Quyết định tạm ứng kinh phí bồi thường | Mẫu số 07/BTNN |
| 22 | Xem xét trách nhiệm hoàn trả | Thành lập hội đồng | Quyết định thành lập Hội đồng xem xét trách nhiệm hoàn trả | Mẫu số 33/BTNN |
| 23 | Xem xét trách nhiệm hoàn trả | QĐ hoàn trả | Quyết định hoàn trả | Mẫu số 36/BTNN |
| 24 | Xem xét trách nhiệm hoàn trả | QĐ miễn hoàn trả | Quyết định miễn hoàn trả | Mẫu số 38/BTNN |
| 25 | Xem xét trách nhiệm hoàn trả | QĐ giảm mức hoàn trả | Quyết định giảm mức hoàn trả | Mẫu số 37/BTNN |
| 26 | Xem xét trách nhiệm hoàn trả | QĐ đình chỉ | Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả | Mẫu số 39/BTNN |
| 27 | Xem xét trách nhiệm hoàn trả | QĐ chấm dứt | Quyết định chấm dứt việc xem xét trách nhiệm hoàn trả | Tệp cán bộ tải lên |
| 28 | Báo cáo công tác BTNN | Báo cáo công tác BTNN | Báo cáo công tác bồi thường nhà nước | Mẫu số 42/BTNN, Mẫu số 41/BTNN, Mẫu số 43/BTNN, Mẫu số 04 (TT 08/2019); hoặc tệp PDF cán bộ tải lên |
| 29 | Tổng hợp báo cáo Công tác BTNN | Yêu cầu hiệu chỉnh báo cáo công tác BTNN | Văn bản yêu cầu hiệu chỉnh báo cáo công tác BTNN | Tệp cán bộ tải lên |
