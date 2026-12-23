### 4.3.2.7. Ký duyệt yêu cầu cung cấp thông tin

#### 4.3.2.7.1. Mục đích

\- Cho phép người ký ở cấp hiện hành xem chi tiết, `Ký duyệt` hoặc `Từ chối` hồ sơ Yêu cầu cung cấp thông tin đã được trình ký ở trạng thái **"Chờ ký"** (file PDF kết quả cung cấp thông tin).

\- Luồng trình ký nhiều cấp, Ký duyệt, Từ chối theo [Quy tắc chung - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-quy-tac).

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng.

\- Quyền của từng thao tác theo [Ký duyệt yêu cầu cung cấp thông tin - Phân quyền hệ thống - Biện pháp bảo đảm (Website Quản trị)](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-ky-duyet-tt).

\- Người ký không sửa dữ liệu hồ sơ, kết quả tra cứu và không thay thế file PDF kết quả cung cấp thông tin đã trình ký.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Hồ sơ đang ở trạng thái "Chờ ký", đã có file PDF kết quả cung cấp thông tin và người dùng là người ký ở cấp hiện hành của lượt trình.

\- Cấp hiện hành bật `Ký số`: người dùng có chứng thư số hợp lệ theo Hình thức ký số sử dụng (USB Token Ban Cơ yếu Chính phủ, SIM ký số hoặc Ký số từ xa); với USB Token, máy trạm đã cài đặt thành phần ký số cục bộ.

---

<a id="mh01"></a>
#### 4.3.2.7.2. MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký

##### 4.3.2.7.2.1. Màn hình

![Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](images/UC_CCTT_LD_MH04_Danh_sach_yeu_cau_cung_cap_thong_tin_cho_ky.png)

##### 4.3.2.7.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Người yêu cầu | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên người yêu cầu...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo tên cá nhân/tổ chức yêu cầu. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã khách hàng nộp yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Trực tuyến<br>+ Trực tiếp |
| Cán bộ xử lý | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Danh sách Cán bộ đã trình ký hồ sơ mà người dùng đăng nhập là người ký ở cấp hiện hành.<br>- Lọc chính xác theo Cán bộ đã trình ký hồ sơ. |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **II. Bảng danh sách yêu cầu cung cấp thông tin chờ ký** | - | - | - | |
| Bảng danh sách hồ sơ | Text(1000) | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm thanh phân trang.<br>- Không hiển thị tiêu đề phía trên bảng; Thanh công cụ đặt ở góc phải phía trên bảng.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp thông tin ở trạng thái "Chờ ký" mà người dùng đăng nhập là người ký ở cấp hiện hành theo [Quy tắc chung - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-quy-tac).<br>- **Mặc định khi mở màn hình**: Thời điểm đăng ký từ ngày 01 của tháng hiện tại đến ngày hiện tại, các bộ lọc còn lại là "Tất cả"/Trống, 20 bản ghi/trang.<br>- Thanh phân trang gồm: dòng số lượng *"Hiển thị từ [Từ] đến [Đến] trong tổng số [N] bản ghi"*, combobox "Số bản ghi/trang" (10, 20, 50, 100; mặc định 20) và các nút điều hướng "Trang đầu", "◀", số trang, "▶", "Trang cuối".<br>- Sắp xếp mặc định theo Thời điểm trình ký tăng dần để ưu tiên hồ sơ được trình trước.<br>- Cho phép sắp xếp khi click tiêu đề tại 02 cột: Thời điểm đăng ký, Thời điểm trình ký. Các cột còn lại không hỗ trợ sắp xếp.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"* và các nút điều hướng trang ở trạng thái khóa mờ (Disabled). |
| Thanh công cụ (Toolbar) | - | - | - | Control UI: Nhóm nút phía trên Bảng danh sách, dùng cho thao tác lô trên các hồ sơ đã tích chọn.<br>Gồm:<br>+ Ký duyệt<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Checkbox | Boolean | Không | Không tích | Control UI: Checkbox chọn dòng / Chọn tất cả.<br>- Cho phép chọn một hoặc nhiều hồ sơ để thực hiện Ký duyệt trên thanh công cụ.<br>- Hồ sơ không có file PDF chờ ký hợp lệ: checkbox ở trạng thái khóa mờ (Disabled) kèm tooltip lý do.<br>- Checkbox chọn tất cả tại tiêu đề bảng chỉ chọn các hồ sơ đủ điều kiện đang hiển thị trên trang hiện tại.<br>- Khi người dùng đổi bộ lọc tìm kiếm, trang dữ liệu hoặc số bản ghi/trang, hệ thống xóa danh sách hồ sơ đã chọn. |
| STT | Integer(10) | - | Theo trang | Control UI: Label, chỉ đọc.<br>- Số thứ tự dòng tính liên tục theo trang kết quả hiện tại. |
| Mã hồ sơ | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Link, chỉ đọc.<br>- Mã hồ sơ Yêu cầu cung cấp thông tin. Click vào giá trị mở [MH02 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin chờ ký](#mh02). |
| Thời điểm đăng ký | Datetime | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Định dạng `dd/mm/yyyy HH:mm`.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Mã khách hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên cá nhân/tổ chức yêu cầu cung cấp thông tin. |
| Địa chỉ | Text(500) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Địa chỉ của Người yêu cầu, hiển thị đầy đủ theo thứ tự: Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia (Quốc gia khác Việt Nam không có Phường/Xã, theo [BR-VAL-015]). |
| Tiêu chí yêu cầu | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị một trong các giá trị: "Số đăng ký", "Bên bảo đảm", "Số khung". |
| Dữ liệu tra cứu | Text(1000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Dữ liệu tra cứu tương ứng Tiêu chí yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị "Trực tuyến" hoặc "Trực tiếp". |
| Cán bộ xử lý | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên Cán bộ đã trình ký hồ sơ. |
| Thời điểm trình ký | Datetime | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Định dạng `dd/mm/yyyy HH:mm`.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Trạng thái | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Thao tác | - | - | - | Control UI: Nhóm icon thao tác trên dòng.<br>Gồm:<br>+ Ký duyệt: hồ sơ không có file PDF chờ ký hợp lệ hiển thị icon dạng mờ (Disabled), không ẩn<br>+ Từ chối<br>- Hiển thị với mọi Nguồn tiếp nhận.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.7.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Nút | Hệ thống tìm kiếm hồ sơ Yêu cầu cung cấp thông tin ở trạng thái "Chờ ký" mà người dùng đăng nhập là người ký ở cấp hiện hành theo các điều kiện đã nhập tại Khối Bộ lọc tìm kiếm.<br>- **TH1 (Điều kiện ngày không hợp lệ)**: Nếu `Từ ngày` lớn hơn `Đến ngày` (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày), hệ thống hiển thị [MSG-ERR-VAL-007], highlight viền đỏ ô nhập và không thực hiện tìm kiếm.<br>- **TH2 (Không có dữ liệu trả về)**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: Dòng số lượng hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br>- **TH Hợp lệ (Có dữ liệu trả về)**: Hệ thống thực hiện:<br>+ Hiển thị danh sách hồ sơ thỏa mãn đồng thời các điều kiện lọc.<br>+ Sắp xếp mặc định theo `Thời điểm trình ký` tăng dần.<br>+ Phân trang theo số dòng hiển thị đang chọn. |
| 2 | Xóa bộ lọc | Nút | Hệ thống thực hiện:<br>+ Đưa toàn bộ tiêu chí lọc về mặc định: Từ ngày là ngày 01 của tháng hiện tại, Đến ngày là ngày hiện tại, các Combobox về "Tất cả", các ô nhập về Trống.<br>+ Đặt lại phân trang về Trang 1 và tải lại danh sách. |
| 3 | Ký duyệt (thanh công cụ) | Nút trên Toolbar | Ký duyệt các hồ sơ đã tích chọn trên lưới.<br>- **TH1 (Chưa chọn hồ sơ)**: Quy định phải chọn ít nhất một hồ sơ trên lưới. Hệ thống hiển thị [MSG-ERR-CCTT-008] dạng Toast, không mở màn hình.<br>- **TH2 (Có hồ sơ không còn ở trạng thái "Chờ ký" hoặc người dùng không còn là người ký ở cấp hiện hành)**: Hệ thống hiển thị [MSG-ERR-CCTT-013], không mở màn hình.<br>- **TH Hợp lệ**:<br>+ Chọn 01 hồ sơ: Hệ thống mở [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin](#mh03) với thao tác `Ký duyệt`.<br>+ Chọn từ 02 hồ sơ trở lên: Hệ thống mở [MH04 - Popup Ký duyệt đồng thời nhiều yêu cầu cung cấp thông tin](#mh04). |
| 4 | Ký duyệt (trên lưới) | Icon trên dòng | Ký duyệt hồ sơ tại dòng được chọn.<br>- **TH1 (Hồ sơ không còn ở trạng thái "Chờ ký" hoặc người dùng không còn là người ký ở cấp hiện hành)**: Hệ thống hiển thị [MSG-ERR-CCTT-013], không mở màn hình.<br>- **TH2 (Hồ sơ không có file PDF chờ ký hợp lệ)**: Hệ thống hiển thị [MSG-ERR-CCTT-009], không mở màn hình.<br>- **TH Hợp lệ**: Hệ thống mở [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin](#mh03) với thao tác `Ký duyệt`. |
| 5 | Từ chối (trên lưới) | Icon trên dòng | Từ chối hồ sơ tại dòng được chọn, trả hồ sơ về người trình (mọi Nguồn tiếp nhận).<br>- **TH1 (Hồ sơ không còn ở trạng thái "Chờ ký" hoặc người dùng không còn là người ký ở cấp hiện hành)**: Hệ thống hiển thị [MSG-ERR-CCTT-013], không mở màn hình.<br>- **TH Hợp lệ**: Hệ thống mở [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin](#mh03) với thao tác `Từ chối`. |
| 6 | Click dòng dữ liệu | Row click | Mở [MH02 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin chờ ký](#mh02) của bản ghi được chọn. |
| 7 | Sắp xếp cột | Header cột | Chỉ áp dụng cho 02 cột: `Thời điểm đăng ký`, `Thời điểm trình ký`. Các cột còn lại không hỗ trợ sắp xếp. Khi người dùng click vào tiêu đề một trong 02 cột trên:<br>+ Lần click thứ nhất: Sắp xếp danh sách kết quả theo chiều tăng dần.<br>+ Lần click thứ hai: Sắp xếp danh sách kết quả theo chiều giảm dần.<br>+ Lần click thứ ba: Đưa về trạng thái sắp xếp mặc định (Thời điểm trình ký tăng dần).<br>+ Giữ nguyên các tiêu chí lọc đang thiết lập và đưa hiển thị về Trang 1. |
| 8 | Chọn tất cả | Checkbox header | Tích chọn hoặc bỏ chọn toàn bộ các hồ sơ đủ điều kiện đang hiển thị trên trang hiện tại phục vụ thao tác Ký duyệt trên thanh công cụ. |

---

<a id="mh02"></a>
#### 4.3.2.7.3. MH02 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin chờ ký

##### 4.3.2.7.3.1. Màn hình

![Màn hình Xem chi tiết yêu cầu cung cấp thông tin chờ ký](images/UC_CCTT_LD_MH02_Chi_tiet_ho_so_cho_duyet.png)

##### 4.3.2.7.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **Nội dung màn hình** | - | - | - | Hiển thị và xử lý giống các khối từ **I. Thông tin chung** đến **V. Kết quả tra cứu** tại [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh17), giống màn Xem chi tiết khi mở từ Tab «Hồ sơ đang chờ ký» của menu con «Yêu cầu cung cấp thông tin» tại Kiểm tra và xử lý hồ sơ.<br>- Khối `Lý do bị trả lại`: với hồ sơ đã từng bị trả lại và được Cán bộ cập nhật, trình ký lại, hệ thống hiển thị lại vết lịch sử các lần trả lại trước đó (Lý do trả lại, Người trả lại, Thời điểm trả lại, Thời điểm trình ký lại).<br>- Toàn bộ dữ liệu ở trạng thái chỉ đọc. |
| **VI. File PDF chờ ký** | - | - | - | |
| File PDF kết quả cung cấp thông tin | File | - | Lấy theo dữ liệu bản ghi | Control UI: Link `Xem file`, chỉ đọc.<br>- File PDF kết quả cung cấp thông tin đã được Cán bộ trình ký và khóa phiên bản. |
| Thanh nút chức năng | - | - | - | Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, luôn hiển thị kể cả khi nội dung ngắn hoặc khi cuộn trang.<br>Gồm:<br>+ Đóng<br>+ Từ chối: chỉ hiển thị khi người dùng là người ký ở cấp hiện hành<br>+ Ký duyệt: chỉ hiển thị khi người dùng là người ký ở cấp hiện hành |

##### 4.3.2.7.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn/Mở rộng Thông tin chung, Lý do bị trả lại | Click tiêu đề khối | Hiển thị và xử lý giống chức năng **Thu gọn/Mở rộng Thông tin chung** và **Thu gọn/Mở rộng Lý do bị trả lại** tại [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh17). |
| 2 | Xem file | Link | Cho phép xem file tại một tab riêng. |
| 3 | Đóng | Nút | Hệ thống đóng màn hình Xem chi tiết và quay lại [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](#mh01), giữ nguyên bộ lọc tìm kiếm và trang dữ liệu trước đó. |
| 4 | Từ chối | Nút | - **TH1 (Hồ sơ không còn ở trạng thái "Chờ ký" hoặc người dùng không còn là người ký ở cấp hiện hành)**: Hệ thống hiển thị [MSG-ERR-CCTT-013], không mở màn hình.<br>- **TH Hợp lệ**: Hệ thống mở [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin](#mh03) với thao tác `Từ chối` cho hồ sơ đang xem. |
| 5 | Ký duyệt | Nút | Giống chức năng `Ký duyệt (trên lưới)` tại [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](#mh01), cho hồ sơ đang xem. |

---

<a id="mh03" name="mh03"></a>
<a id="mh05" name="mh05"></a>
#### 4.3.2.7.4. MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin

##### 4.3.2.7.4.1. Màn hình

![Màn hình Ký duyệt yêu cầu cung cấp thông tin](images/UC_CCTT_LD_MH03_Ky_duyet_yeu_cau_cung_cap_thong_tin.png)

![Màn hình Từ chối yêu cầu cung cấp thông tin](images/UC_CCTT_LD_MH03_Tu_choi_yeu_cau_cung_cap_thong_tin.png)

##### 4.3.2.7.4.2. Mô tả thông tin trên màn hình

- Giống [MH03 - Màn hình Ký duyệt / Từ chối - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-ky-duyet).
- Mở khi người ký ở cấp hiện hành click `Ký duyệt` hoặc `Từ chối` với 01 hồ sơ "Chờ ký" tại [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](#mh01) hoặc [MH02 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin chờ ký](#mh02).
- Khác biệt hiển thị được mô tả tại bảng dưới.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Theo thao tác | Control UI: Heading text (Read-only).<br>- `Ký duyệt hồ sơ [Mã hồ sơ]` / `Từ chối phê duyệt hồ sơ [Mã hồ sơ]`. |
| Mã hồ sơ | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc, thuộc khối `Thông tin tổng quan`. |
| Người yêu cầu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Tiêu chí yêu cầu | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Dữ liệu tra cứu | Text(1000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Nguồn tiếp nhận | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại trình | Enum(String(100)) | - | Kết quả cung cấp thông tin | Control UI: Label, chỉ đọc. |
| Cán bộ trình | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị "[Họ tên Cán bộ trình] - [Thời điểm trình ký dd/mm/yyyy hh:mm]". |

##### 4.3.2.7.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Kiểm tra chứng thư số / Hủy bỏ / Xem file | Button / Link | Giống chức năng tương ứng tại [Chức năng trên màn hình - MH03 - Màn hình Ký duyệt / Từ chối - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-ky-duyet-chuc-nang). |
| 2 | Ký duyệt | Nút | Hệ thống kiểm tra và xử lý giống chức năng `Ký duyệt` tại [Chức năng trên màn hình - MH03 - Màn hình Ký duyệt / Từ chối - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-ky-duyet-chuc-nang), trong đó:<br>- Thông báo lỗi trạng thái: [MSG-ERR-CCTT-013]; file PDF chờ ký không hợp lệ: [MSG-ERR-CCTT-009]; chứng thư số chưa hợp lệ: [MSG-ERR-CCTT-010]; chứng thư số không thuộc người dùng: [MSG-ERR-CCTT-012]; ký số không thành công: [MSG-ERR-CCTT-011].<br>- **Chưa phải cấp cuối**: hồ sơ giữ "Chờ ký", chuyển người ký ở cấp tiếp theo; hiển thị [MSG-SUC-DK-KT-008].<br>- **Cấp cuối Ký duyệt thành công**: hệ thống thực hiện xử lý sau ký:<br>- Lưu file PDF đã ký, thông tin chứng thư số, Hình thức ký số, người ký, thời điểm ký, phiên bản file đã ký.<br>- Chuyển hồ sơ sang trạng thái "Hoàn thành".<br>- Đồng bộ trạng thái và file PDF đã ký sang Website Khách hàng để Khách hàng xem/tải kết quả cung cấp thông tin.<br>- Ghi lịch sử xử lý và Audit log.<br>- Hiển thị [MSG-SUC-CCTT-007], đóng màn hình và tải lại [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](#mh01). |
| 3 | Từ chối | Nút | Hệ thống kiểm tra và xử lý giống chức năng `Từ chối` tại [Chức năng trên màn hình - MH03 - Màn hình Ký duyệt / Từ chối - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-ky-duyet-chuc-nang), trong đó:<br>- Áp dụng với mọi Nguồn tiếp nhận.<br>- Hồ sơ chuyển "Bị trả lại", trả về Cán bộ đã trình; lưu người trả lại, thời điểm trả lại, lý do trả lại và phiên bản dữ liệu/file PDF bị trả lại vào lịch sử trả lại của hồ sơ, hiển thị tại khối `Lý do bị trả lại` khi Cán bộ cập nhật, trình ký lại.<br>- Ghi lịch sử xử lý và Audit log.<br>- Hiển thị [MSG-SUC-DK-KT-006], đóng màn hình và tải lại [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](#mh01). |

---

<a id="mh04" name="mh04"></a>
#### 4.3.2.7.5. MH04 - Popup Ký duyệt đồng thời nhiều yêu cầu cung cấp thông tin

##### 4.3.2.7.5.1. Màn hình

![Popup Ký duyệt đồng thời nhiều yêu cầu cung cấp thông tin](images/UC_CCTT_LD_MH04_Popup_ky_duyet_nhieu_yeu_cau_cung_cap_thong_tin.png)

##### 4.3.2.7.5.2. Mô tả thông tin trên màn hình

- Mở khi người dùng bấm `Ký duyệt` trên thanh công cụ và tích chọn từ 02 hồ sơ trở lên tại [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](#mh01). Không giới hạn số lượng hồ sơ trong một lần ký duyệt.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị: **"Ký duyệt yêu cầu cung cấp thông tin"**, kèm nút đóng (×) ở góc phải. |
| **I. Danh sách hồ sơ ký số** | - | - | Theo hồ sơ đã chọn | Control UI: Bảng dữ liệu, chỉ đọc.<br>- Hiển thị toàn bộ hồ sơ đã tích chọn tại [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](#mh01). |
| Tổng số hồ sơ | Integer(10) | - | Theo hồ sơ đã chọn | Control UI: Label, chỉ đọc.<br>- Hiển thị "Tổng số hồ sơ: [N]", đặt phía trên bảng. |
| Cột: STT | Integer(10) | - | Tự tăng | Control UI: Label, chỉ đọc.<br>- Số thứ tự dòng trong danh sách. |
| Cột: Mã hồ sơ | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Cột: Người yêu cầu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Cột: Tiêu chí yêu cầu | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Cột: Dữ liệu tra cứu | Text(1000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Cột: Nguồn tiếp nhận | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Cột: File PDF chờ ký | File | - | Lấy theo dữ liệu bản ghi | Control UI: Link `Xem file`, chỉ đọc. |
| Cột: Trạng thái ký số | Enum(String(50)) | - | Chưa ký | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>Gồm:<br>+ Chưa ký<br>+ Đang ký<br>+ Ký thành công<br>+ Ký lỗi<br>- Cập nhật theo kết quả ký của từng hồ sơ. |
| **II. Thông tin ký số** | - | - | - | Control UI: Khối nhập liệu.<br>- Chỉ hiển thị khi có ít nhất 01 hồ sơ trong danh sách mà cấp hiện hành bật `Ký số`.<br>- Giống khối `Thông tin ký số` tại [MH03 - Màn hình Ký duyệt / Từ chối - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-ky-duyet-mo-ta). |

##### 4.3.2.7.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file | Link | Cho phép xem file tại một tab riêng. |
| 2 | Kiểm tra chứng thư số | Nút | Giống chức năng `Kiểm tra chứng thư số` tại [Chức năng trên màn hình - MH03 - Màn hình Ký duyệt / Từ chối - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-ky-duyet-chuc-nang). |
| 3 | Hủy | Nút | Hệ thống đóng popup, giữ nguyên trạng thái hồ sơ và quay lại màn hình đã mở popup. |
| 4 | Ký duyệt | Nút | - **TH1 (Chứng thư số chưa hợp lệ)**: Khối `Thông tin ký số` đang hiển thị và Trạng thái chứng thư số khác "Chứng thư số hợp lệ": hệ thống hiển thị thông báo chứng thư số của nghiệp vụ, không thực hiện.<br>- **TH2 (Có hồ sơ không còn ở trạng thái "Chờ ký" hoặc người dùng không còn là người ký ở cấp hiện hành)**: Hệ thống hiển thị [MSG-ERR-CCTT-013], không thực hiện.<br>- **TH Hợp lệ**: Hệ thống yêu cầu xác nhận bằng [MSG-CFM-DK-018]. Sau khi người dùng xác nhận:<br>+ Có hồ sơ cần ký số: hệ thống yêu cầu xác thực ký số 01 lần cho toàn bộ danh sách (hệ thống không lưu mã PIN/mã xác thực), ký lần lượt từng hồ sơ; cột Trạng thái ký số cập nhật lần lượt "Đang ký" → "Ký thành công"/"Ký lỗi". Hồ sơ ký lỗi không làm dừng các hồ sơ còn lại và giữ nguyên trạng thái, cấp hiện hành.<br>+ Mỗi hồ sơ xử lý thành công theo cấp hiện hành: chưa phải cấp cuối thì chuyển người ký ở cấp tiếp theo, giữ "Chờ ký"; cấp cuối thì xử lý sau ký giống chức năng `Ký duyệt` tại [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin](#mh03).<br>+ Ghi Lịch sử trình ký cho từng hồ sơ.<br>+ Xử lý xong: tất cả thành công thì hiển thị [MSG-SUC-DK-KT-009], đóng popup và tải lại [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký](#mh01); có hồ sơ ký lỗi thì hiển thị [MSG-WRN-CCTT-002] kèm số hồ sơ thành công/tổng số hồ sơ, giữ popup; khi bấm `Ký duyệt` lại, hệ thống chỉ xử lý các hồ sơ có Trạng thái ký số là "Ký lỗi". |
