### 4.3.2.1. Kiểm tra và xử lý hồ sơ

#### 4.3.2.1.1. Mục đích

\- Cho phép người dùng theo dõi và xử lý hồ sơ theo 03 menu con của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu, mỗi menu con là một loại hồ sơ: "Phiếu đăng ký", "Yêu cầu cung cấp thông tin", "Yêu cầu cung cấp bản sao".

\- Mỗi menu con mở màn hình danh sách của đúng loại hồ sơ đó. Màn hình chia thành 05 Tab trạng thái theo thứ tự: "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký", "Hồ sơ đang chờ ký", "Hồ sơ đã xử lý".

\- Nghiệp vụ chi tiết của từng danh sách, màn hình xem chi tiết và popup được liên kết tới tài liệu SRS tương ứng, không mô tả lại.

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Kiểm tra và xử lý hồ sơ - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-kiem-tra-xu-ly).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

<a id="ktxl-quy-tac-chung" name="ktxl-quy-tac-chung"></a>
*c. Quy tắc chung*

1. Loại hồ sơ theo menu con:
   - Menu "Phiếu đăng ký": hồ sơ có Loại đăng ký thuộc nhóm Phiếu đăng ký (Đăng ký lần đầu, Đăng ký thay đổi, Xóa đăng ký, Thông báo xử lý tài sản bảo đảm lần đầu, Thay đổi thông báo xử lý tài sản bảo đảm, Xóa đăng ký thông báo xử lý tài sản bảo đảm).
   - Menu "Yêu cầu cung cấp thông tin": hồ sơ Yêu cầu cung cấp thông tin.
   - Menu "Yêu cầu cung cấp bản sao": hồ sơ Yêu cầu cung cấp bản sao văn bản chứng nhận và hồ sơ Yêu cầu cung cấp bản sao kèm thông báo.
2. Trạng thái hồ sơ hiển thị tại từng Tab trạng thái, áp dụng cho cả 03 menu con:
   - Tab "Hồ sơ chờ nhập liệu": hồ sơ giấy ở trạng thái "Chờ giải quyết" (đã thu phí hoặc miễn phí, chưa nhập liệu) và hồ sơ giấy ở trạng thái "Bị trả lại" (Lãnh đạo trả lại để người dùng cập nhật và trình ký lại).
   - Tab "Hồ sơ chờ duyệt": hồ sơ ở trạng thái "Chờ duyệt".
   - Tab "Hồ sơ duyệt chờ ký": hồ sơ ở trạng thái "Duyệt chờ ký".
   - Tab "Hồ sơ đang chờ ký": hồ sơ ở trạng thái "Chờ ký".
   - Tab "Hồ sơ đã xử lý": hồ sơ ở trạng thái "Hoàn thành" hoặc "Bị từ chối". Riêng menu "Yêu cầu cung cấp bản sao" hiển thị thêm hồ sơ ở trạng thái "Đã duyệt - chờ trả kết quả".
3. Tab mở mặc định:
   - Khi người dùng click menu con trên Left Menu, Hệ thống mở Tab "Hồ sơ chờ duyệt".
   - Khi người dùng đóng hoặc hoàn tất màn Nhập liệu hồ sơ giấy, Hệ thống quay về Tab "Hồ sơ chờ nhập liệu" của menu con theo loại hồ sơ, và đánh dấu menu con đó trên Left Menu.
   - Khi người dùng đóng màn Xem chi tiết, Hệ thống quay về đúng menu con và Tab đã mở màn hình, giữ nguyên bộ lọc.
4. Chỉ hiển thị và chỉ đếm hồ sơ thuộc phạm vi dữ liệu của người dùng theo [Phạm vi dữ liệu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-pham-vi).
5. Badge số lượng hồ sơ:
   - Badge Tab trạng thái hiển thị bên phải tên 04 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký", "Hồ sơ đang chờ ký". Giá trị bằng số hồ sơ của loại hồ sơ theo menu con đang mở, ở các trạng thái của Tab đó theo quy tắc 2. Tab "Hồ sơ đã xử lý" không có badge.
   - Badge menu con hiển thị bên phải tên từng menu con trên Left Menu. Giá trị bằng số hồ sơ đang chờ người dùng xử lý của loại hồ sơ đó, tức tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký". Menu cha "Kiểm tra và xử lý hồ sơ" không có badge.
   - Badge không phụ thuộc bộ lọc tìm kiếm đang nhập.
   - Badge chỉ hiển thị khi giá trị lớn hơn 0; giá trị bằng 0 thì ẩn badge, không hiển thị số 0. Giá trị lớn hơn 99 hiển thị "99+".
   - Hệ thống cập nhật lại badge ngay, không cần tải lại trang: khi mở màn hình và sau mỗi thao tác làm thay đổi trạng thái hồ sơ (Tạo hồ sơ, Duyệt chờ ký, Gửi duyệt, Trình ký, Từ chối, Hủy duyệt, Cập nhật, Ký số, Trả lại).
6. Bố cục chung của Bộ lọc tìm kiếm và Danh sách hồ sơ tại mọi Tab:
   - Khối Bộ lọc tìm kiếm không hiển thị tiêu đề khối; mặc định hiển thị dạng mở rộng, cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.
   - Bảng danh sách không hiển thị tiêu đề phía trên bảng; Thanh công cụ (nếu có) đặt ở góc phải phía trên bảng; cột Thao tác cố định bên phải bảng, có độ rộng co theo số lượng nút hiển thị trên dòng.
   - Tab "Hồ sơ đang chờ ký" và Tab "Hồ sơ đã xử lý" chỉ để xem: không hiển thị cột chọn dòng (Checkbox), Thanh công cụ; danh sách không có nút thao tác trên dòng thì không hiển thị cột Thao tác. Click dòng để xem chi tiết.
7. Kết quả tra cứu của hồ sơ Yêu cầu cung cấp thông tin và Yêu cầu cung cấp bản sao:
   - Khi hồ sơ chuyển sang trạng thái "Chờ duyệt", Hệ thống tự động tra cứu và lưu kết quả tra cứu vào hồ sơ: Yêu cầu cung cấp thông tin tra cứu theo tiêu chí và dữ liệu Khách hàng đã nhập; Yêu cầu cung cấp bản sao tra cứu hồ sơ gốc theo Số đăng ký.
   - Các thao tác Duyệt, Trình ký tại Tab "Hồ sơ chờ duyệt" và màn Xem chi tiết dùng kết quả tra cứu đã lưu, Cán bộ không phải mở màn hình xử lý riêng để tra cứu.

<a id="ktxl-mh01" name="ktxl-mh01"></a>
<a id="43212-mh01---man-hinh-danh-sach-phieu-dang-ky" name="43212-mh01---man-hinh-danh-sach-phieu-dang-ky"></a>
<a id="43212-mh01---man-hinh-ho-so-cho-xu-ly" name="43212-mh01---man-hinh-ho-so-cho-xu-ly"></a>
#### 4.3.2.1.2. MH01 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ nhập liệu

##### 4.3.2.1.2.1. Màn hình

![MH01 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ nhập liệu](images/KTXL_MH01_Phieu_dang_ky_Ho_so_cho_nhap_lieu.png)

##### 4.3.2.1.2.2. Mô tả thông tin trên màn hình

Màn hình mở khi người dùng click menu con "Phiếu đăng ký" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu. Tiêu đề màn hình là "Phiếu đăng ký". Màn hình gồm 05 Tab trạng thái, mỗi Tab mô tả tại một màn hình từ MH01 đến MH05; tài liệu này là Tab "Hồ sơ chờ nhập liệu".

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số Phiếu đăng ký của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Mã hồ sơ giấy, không phân biệt hoa thường, tự động trim space. |
| Số đơn giấy | String(50) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Số đơn giấy ghi nhận tại bước tiếp nhận. |
| Người yêu cầu | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng, không phân biệt hoa thường. |
| Người nộp hồ sơ | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng, không phân biệt hoa thường. |
| Loại đăng ký | Enum(String(100)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Đăng ký lần đầu<br>+ Đăng ký thay đổi<br>+ Xóa đăng ký<br>+ Thông báo xử lý tài sản bảo đảm lần đầu<br>+ Thay đổi thông báo xử lý tài sản bảo đảm<br>+ Xóa đăng ký thông báo xử lý tài sản bảo đảm |
| Trạng thái lệ phí | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Đã thu<br>+ Miễn phí |
| Trạng thái hồ sơ | Enum(String(50)) | Không | Tất cả | Control UI: Combobox, thuộc Bộ lọc tìm kiếm.<br>Gồm:<br>- Tất cả<br>- Chờ giải quyết<br>- Bị trả lại<br>- Lọc chính xác theo trạng thái hồ sơ. |
| Cán bộ tiếp nhận | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Họ và tên Cán bộ tiếp nhận. |
| Từ ngày tiếp nhận | Date | Không | Ngày 01 của tháng hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Tuân thủ [BR-VAL-007]. |
| Đến ngày tiếp nhận | Date | Không | Ngày hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Tuân thủ [BR-VAL-007]. |
| Tìm kiếm | - | Không | - | - Control UI: Button .<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Xóa bộ lọc | - | Không | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Có | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị hồ sơ giấy có Loại đăng ký thuộc nhóm Phiếu đăng ký, trạng thái "Chờ giải quyết" hoặc "Bị trả lại" và Trạng thái lệ phí là "Đã thu" hoặc "Miễn phí" theo [BR-UCPS-001].<br>- Chỉ hiển thị hồ sơ trong phạm vi đơn vị của Cán bộ đăng nhập.<br>- Sắp xếp mặc định theo Ngày tiếp nhận giảm dần.<br>- Phân trang 20 bản ghi/trang.<br>- Trạng thái không có dữ liệu: hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Có | Theo trang | Số thứ tự dòng trên trang kết quả. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Chỉ đọc. |
| Số đơn giấy | String(50) | Có | Theo hồ sơ tiếp nhận | Chỉ đọc. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ tiếp nhận | Tên cá nhân/tổ chức yêu cầu đăng ký. |
| Người nộp hồ sơ | String(255) | Không | Theo hồ sơ tiếp nhận | Người trực tiếp nộp hồ sơ giấy. |
| Loại đăng ký | Enum(String(100)) | Có | Theo hồ sơ tiếp nhận | Xác định khối nhập liệu nghiệp vụ được mở khi Cán bộ chọn "Tạo hồ sơ". |
| Ngày tiếp nhận | Datetime | Có | Theo hồ sơ tiếp nhận | Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái lệ phí | Enum(String(50)) | Có | Theo thông tin thu phí | Hiển thị dạng nhãn trạng thái (Badge), gồm:<br>- "Đã thu"<br>- "Miễn phí" |
| Số tiền đã thu | Decimal(18,0) | Có | Theo thông tin thu phí | Hiển thị số tiền đã thu; trường hợp miễn phí hiển thị "Miễn phí". |
| Trạng thái hồ sơ | Enum(String(50)) | Có | Theo hồ sơ | Hiển thị dạng nhãn trạng thái (Badge), <br>- Hiển thị theo dữ liệu bản ghi: "Chờ giải quyết" hoặc "Bị trả lại". |
| Cán bộ tiếp nhận | String(255) | Có | Theo hồ sơ tiếp nhận | Họ và tên Cán bộ đã tiếp nhận hồ sơ giấy. |
| Thao tác | - | - | - | Control UI: Nút trên dòng dữ liệu.<br>- Hiển thị theo trạng thái của hồ sơ trên dòng:<br>+ Hồ sơ "Chờ giải quyết": Tạo hồ sơ, Từ chối.<br>+ Hồ sơ "Bị trả lại": Cập nhật, Từ chối.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Phiếu đăng ký" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Phiếu đăng ký" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Hiển thị Thanh công cụ theo Tab đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Khoảng ngày không hợp lệ): "Từ ngày tiếp nhận" lớn hơn "Đến ngày tiếp nhận". Vi phạm [BR-VAL-007], hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm. |
|  |  |  | TH2 (Không có dữ liệu trả về): Hệ thống hiển thị:<br>+ Bảng kết quả: 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ (Disabled). |
|  |  |  | TH Hợp lệ: Hệ thống tìm kiếm hồ sơ chờ nhập liệu theo điều kiện lọc và phạm vi quyền dữ liệu của Cán bộ, hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ nhập liệu. |
| 4 | Click dòng dữ liệu | Row Click | TH1 (Hồ sơ ở trạng thái "Chờ giải quyết"): Hệ thống mở [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432173-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu).<br><br>TH2 (Hồ sơ ở trạng thái "Bị trả lại"): Hệ thống mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#43233-mh02---man-hinh-xem-chi-tiet-phieu-dang-ky) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; thanh nút gồm Cập nhật, Đóng. |
| 5 | Tạo hồ sơ | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Chờ giải quyết". Hệ thống xác định Loại đăng ký của dòng hồ sơ và mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Phiếu đăng ký](SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432174-mh03---man-hinh-nhap-lieu-ho-so-giay-phieu-dang-ky) với khối nhập liệu nghiệp vụ tương ứng. |
| 6 | Cập nhật | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Bị trả lại". Hệ thống thực hiện:<br>+ Mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Phiếu đăng ký - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432174-mh03---man-hinh-nhap-lieu-ho-so-giay-phieu-dang-ky).<br>+ Điền sẵn toàn bộ dữ liệu của hồ sơ theo bản ghi đã chọn trên danh sách lên màn Nhập liệu để người dùng cập nhật lại thông tin.<br>+ Tải sẵn dữ liệu tra cứu đã lưu ở lần xử lý trước, người dùng không phải click "Tra cứu" lại; nếu người dùng sửa dữ liệu tra cứu thì click "Tra cứu" để lấy kết quả mới.<br>+ Với Loại đăng ký cần hồ sơ tham chiếu (Đăng ký thay đổi, Xóa đăng ký, Thông báo xử lý tài sản bảo đảm và các loại thay đổi, xóa thông báo): tự động điền Số tham chiếu và tải sẵn dữ liệu hồ sơ tham chiếu vào biểu mẫu.<br>+ Hiển thị thêm Khối Lý do bị trả lại ngay dưới Khối Thông tin tiếp nhận và thu phí: khối thu gọn/mở rộng (Accordion) viền đỏ, chỉ đọc, mặc định mở rộng; liệt kê các lần hồ sơ bị trả lại theo Thời điểm trả lại giảm dần, mỗi lần gồm Lý do trả lại (chữ màu đỏ), Người trả lại, Thời điểm trả lại (dd/mm/yyyy hh:mm) và Thời điểm trình ký lại (chỉ hiển thị khi hồ sơ đã được trình ký lại sau lần trả lại đó).<br>+ Sau khi cập nhật, người dùng trình ký lại theo chức năng tại màn Nhập liệu. |
| 7 | Từ chối | Icon trên dòng | Áp dụng cho hồ sơ ở trạng thái "Chờ giải quyết" hoặc "Bị trả lại". Hiển thị trên dòng dữ liệu tại cột Thao tác, theo quyền của Cán bộ giải quyết. |
|  |  |  | TH1 (Hồ sơ không còn đủ điều kiện xử lý): Hồ sơ không còn ở trạng thái "Chờ giải quyết" hoặc "Bị trả lại". Vi phạm [BR-DK-026], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở popup từ chối. |
|  |  |  | TH2 (Bỏ trống Lý do từ chối): Vi phạm [BR-DK-025]. Hệ thống tô viền đỏ ô trống và hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô nhập. Không thực hiện từ chối. |
|  |  |  | TH3 (File căn cứ không hợp lệ): File không đúng định dạng `.pdf` hoặc vượt quá 20MB. Vi phạm [BR-FILE-010], hiển thị [MSG-ERR-FILE-001] (sai định dạng) hoặc [MSG-ERR-FILE-002] (vượt quá 20MB) dạng Inline dưới ô đính kèm. Không thực hiện từ chối. |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>- Mở popup Từ chối hồ sơ gồm:<br>+ `Lý do từ chối`: Control UI Textarea, Text(2000), bắt buộc nhập theo [BR-DK-025].<br>+ `File căn cứ`: Control UI Bảng Tài liệu đính kèm chuẩn, tiêu đề khối "File căn cứ" có icon kẹp giấy, không bắt buộc. Bảng gồm 04 cột STT, Tên tài liệu, văn bản (Textbox, Text(500), để trống khi tải tệp thì tự điền theo tên tệp bỏ phần mở rộng), File đính kèm (nút "Tải file"; đã tải thì hiển thị icon loại tệp, tên tệp, dung lượng), Thao tác (icon Xem file, Xóa); dưới bảng có nút "Thêm tài liệu". Cho phép đính kèm tối đa 01 file định dạng `.pdf`, dung lượng tối đa 20MB theo [BR-FILE-010]; bấm "Thêm tài liệu" khi đã có 01 dòng thì hiển thị "Chỉ được đính kèm 01 tệp File căn cứ." dạng Inline dưới bảng. Dòng có Tên tài liệu, văn bản nhưng chưa có tệp (hoặc ngược lại) thì khi Xác nhận hệ thống tô viền đỏ ô thiếu, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô đó và không thực hiện từ chối.<br>+ 02 nút "Xác nhận" và "Hủy".<br>- Chọn "Hủy": đóng popup, giữ nguyên trạng thái hồ sơ.<br>- Chọn "Xác nhận": hiển thị thông báo xác nhận [MSG-CFM-DK-015]. Sau khi Cán bộ đồng ý, hệ thống lưu Lý do từ chối và File căn cứ, ghi nhận Cán bộ từ chối và thời điểm từ chối, chuyển hồ sơ sang trạng thái "Bị từ chối", loại hồ sơ khỏi danh sách chờ nhập liệu và hiển thị [MSG-SUC-DK-KT-003]. |

<a id="ktxl-mh02" name="ktxl-mh02"></a>
#### 4.3.2.1.3. MH02 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ duyệt

##### 4.3.2.1.3.1. Màn hình

![MH02 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ duyệt](images/KTXL_MH02_Phieu_dang_ky_Ho_so_cho_duyet.png)

##### 4.3.2.1.3.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ chờ duyệt" tại màn hình "Phiếu đăng ký" (menu con "Phiếu đăng ký" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu). Đây là Tab mở mặc định khi người dùng click menu con.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ chờ duyệt`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số Phiếu đăng ký của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Số đăng ký của Phiếu đăng ký. |
| Tên bên bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên bên bảo đảm...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Tên bên bảo đảm; hồ sơ có nhiều Bên bảo đảm được trả về nếu một trong các Bên bảo đảm thỏa mãn. |
| Tên bên nhận bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên bên nhận bảo đảm...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Tên bên nhận bảo đảm; hồ sơ có nhiều Bên nhận bảo đảm được trả về nếu một trong các Bên nhận bảo đảm thỏa mãn. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã khách hàng nộp hồ sơ. |
| Số biên lai | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số biên lai...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Số biên lai/biên nhận thanh toán lệ phí của hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Dịch vụ công<br>+ Trực tuyến<br>+ Trực tiếp |
| Loại đăng ký | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại hình đăng ký [DM_04].<br>- Chỉ lọc trong phạm vi nhóm Phiếu đăng ký, không trả về hồ sơ Yêu cầu cung cấp thông tin/Yêu cầu cung cấp bản sao. |
| Loại hình giao dịch | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại hình giao dịch [DM_01].<br>- Khi chọn "Biện pháp bảo đảm", hệ thống cập nhật danh sách Loại biện pháp/Hợp đồng theo Danh mục Loại biện pháp bảo đảm [DM_02].<br>- Khi chọn "Hợp đồng", hệ thống cập nhật danh sách Loại biện pháp/Hợp đồng theo Danh mục Loại hợp đồng [DM_03]. |
| Loại biện pháp / Hợp đồng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại biện pháp bảo đảm [DM_02] hoặc [DM_03] theo Loại hình giao dịch đã chọn.<br>- Nếu chưa chọn Loại hình giao dịch, chỉ hiển thị "Tất cả". |
| Loại tài sản | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại tài sản bảo đảm [DM_07].<br>- Nếu chọn một loại tài sản cụ thể, hệ thống hiển thị thêm **Khối lọc động theo Loại tài sản** và các cột động tương ứng trên Bảng danh sách. |
| **Khối lọc động theo Loại tài sản** | - | Không | Ẩn | - Không hiển thị tiêu đề khối; các trường lọc động hiển thị ngay dưới các trường lọc chung.<br>- Chỉ hiển thị khi Cán bộ chọn một giá trị cụ thể tại trường `Loại tài sản`. Các trường trong khối lọc động tương ứng với cấu trúc thông tin tài sản tại [Màn hình Nhập liệu Đăng ký mới BPBĐ - Đăng ký mới Biện pháp bảo đảm, Hợp đồng (Website Khách hàng)](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md#4112-uc024mh01---man-hinh-nhap-lieu-dang-ky-moi-bpbd). |
| Tên phương tiện | Enum(String(255)) | Không | Trống | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`.<br>- Tham chiếu Danh mục Tên phương tiện giao thông [DM_41]. |
| Số khung | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Số máy | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Biển số | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Tên phương tiện, nhãn hiệu | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Số đăng ký phương tiện | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Cơ quan cấp giấy chứng nhận | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Cấp phương tiện | String(100) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Tên quyền | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Căn cứ phát sinh quyền | Text(2000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Hàng hóa luân chuyển / Kho hàng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`.<br>Gồm:<br>+ Tất cả<br>+ Hàng hóa luân chuyển<br>+ Kho hàng |
| Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`. |
| Địa chỉ kho hàng | String(500) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Thời điểm đăng ký tại VSDC | Datetime/String(16) | Không | Trống | Control UI: Ô nhập/chọn thời điểm dạng `HH:mm dd/MM/yyyy`.<br>- Chỉ hiển thị khi `Loại tài sản` = `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`.<br>- Hệ thống sử dụng giá trị gộp này để tìm kiếm theo dữ liệu gốc gồm Giờ, Phút, Ngày, Tháng, Năm. |
| Mô tả | Text(1000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` là một trong các giá trị có trường Mô tả tại màn Đăng ký mới BPBĐ, gồm:<br>+ `Cây hằng năm, công trình tạm`<br>+ `Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)` |
| Từ ngày | Date | Không | Ngày hiện tại trừ 3 tháng | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| Trùng lặp | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Lọc theo kết quả xác định trùng lặp theo [BR-DK-037]; chỉ áp dụng với Phiếu Đăng ký lần đầu và Đăng ký thay đổi.<br>Gồm:<br>+ Tất cả<br>+ Có hồ sơ trùng chưa rà soát<br>+ Có hồ sơ trùng đã rà soát<br>+ Không trùng lặp |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm thanh phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị Phiếu đăng ký ở trạng thái "Chờ duyệt", thuộc đơn vị được phân công của Cán bộ đăng nhập.<br>- **Mặc định khi mở màn hình**: Thời điểm đăng ký trong 3 tháng gần nhất (từ ngày hiện tại trừ 3 tháng đến ngày hiện tại), các bộ lọc còn lại là "Tất cả"/Trống, không hiển thị cột động, 20 bản ghi/trang.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên hồ sơ đến trước.<br>- Cho phép sắp xếp khi click tiêu đề tại 03 cột: Thời điểm đăng ký, Tên bên bảo đảm, Tên bên nhận bảo đảm. Các cột còn lại không hỗ trợ sắp xếp.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"* và các nút điều hướng trang ở trạng thái khóa mờ (Disabled). |
| Thanh công cụ (Toolbar) | - | - | - | Control UI: Nhóm nút phía trên Bảng danh sách, dùng cho thao tác lô trên các hồ sơ đã tích chọn.<br>Gồm:<br>+ Duyệt<br>+ Trình ký<br>+ Từ chối |
| Checkbox | Boolean | Không | Không tích | Control UI: Checkbox chọn dòng / Chọn tất cả.<br>- Cho phép chọn một hoặc nhiều hồ sơ để thực hiện thao tác lô (Duyệt, Trình ký, Từ chối) trên thanh công cụ.<br>- Checkbox chọn tất cả tại tiêu đề bảng chỉ chọn các hồ sơ đang hiển thị trên trang hiện tại.<br>- Khi Cán bộ đổi Tab nhóm nghiệp vụ, bộ lọc tìm kiếm hoặc số bản ghi/trang, hệ thống xóa danh sách hồ sơ đã chọn. |
| STT | Integer(10) | - | Theo trang | Control UI: Label, chỉ đọc.<br>- Số thứ tự dòng tính liên tục theo trang kết quả hiện tại. |
| Thời điểm đăng ký | Datetime | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Định dạng `dd/mm/yyyy HH:mm`.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Số đăng ký | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Link, chỉ đọc.<br>- Số đăng ký của Phiếu đăng ký. Click vào giá trị mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh02).<br>- Nếu phiếu thuộc nhóm trùng lặp theo [BR-DK-037] chưa được đánh dấu đã rà soát: Hiển thị nhãn `[Có hồ sơ trùng]` màu cam ngay dưới Số đăng ký; rê chuột vào nhãn hiển thị Tooltip gồm Mức trùng và Số phiếu trùng. |
| Mã PIN | String(20) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị mã PIN bảo mật của hồ sơ nếu đã phát sinh. |
| Tên bên bảo đảm | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Tên bên nhận bảo đảm | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Loại đăng ký | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại hình GD | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại biện pháp / Hợp đồng | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại tài sản | Enum(String(255)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Nếu hồ sơ có nhiều Loại tài sản, hiển thị mỗi Loại tài sản trên một dòng riêng trong cùng ô. |
| Cột mở rộng theo Loại tài sản | - | - | Ẩn | Chỉ hiển thị khi Cán bộ chọn một loại tài sản cụ thể tại bộ lọc `Loại tài sản`. Các cột mở rộng hiển thị đúng các trường đang hiển thị tại **Khối lọc động theo Loại tài sản**, đặt ngay sau cột Loại tài sản. |
| Cột động: Tên phương tiện | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số khung | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số máy | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Biển số | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Tên phương tiện, nhãn hiệu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Số đăng ký phương tiện | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cơ quan cấp giấy chứng nhận | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cấp phương tiện | String(100) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên quyền | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Căn cứ phát sinh quyền | Text(2000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Hàng hóa luân chuyển / Kho hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Địa chỉ kho hàng | String(500) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Thời điểm đăng ký tại VSDC | Datetime/String(16) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung. Giá trị hiển thị dạng `HH:mm dd/MM/yyyy`. |
| Cột động: Mô tả | Text(1000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản có trường `Mô tả`. |
| Mã khách hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị Mã khách hàng nộp hồ sơ nếu có. |
| Số biên lai | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị số biên lai/biên nhận thanh toán lệ phí nếu có. |
| Trạng thái | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Người yêu cầu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên người yêu cầu đăng ký; nếu hồ sơ không lưu Người yêu cầu riêng, hệ thống hiển thị theo Tên bên bảo đảm/người nộp hồ sơ theo dữ liệu hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị "Dịch vụ công", "Trực tuyến" hoặc "Trực tiếp" (hồ sơ giấy do Cán bộ nhập liệu gửi duyệt). |
| Cán bộ xử lý | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên Cán bộ đang được phân công xử lý hồ sơ. |
| Thao tác | - | - | - | Control UI: Nhóm icon thao tác trên dòng .<br>Gồm:<br>+ Duyệt<br>+ Trình ký<br>+ Từ chối |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Phiếu đăng ký" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Phiếu đăng ký" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Hiển thị Thanh công cụ theo Tab đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | Hệ thống tìm kiếm Phiếu đăng ký ở trạng thái "Chờ duyệt" theo các điều kiện đã nhập tại Khối Bộ lọc tìm kiếm (bao gồm Khối lọc động theo Loại tài sản nếu đang hiển thị), trong phạm vi đơn vị được phân quyền của Cán bộ đăng nhập.<br>- **TH1 (Điều kiện ngày không hợp lệ)**: Nếu `Từ ngày` lớn hơn `Đến ngày` (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày), hệ thống hiển thị [MSG-ERR-VAL-007], highlight viền đỏ ô nhập và không thực hiện tìm kiếm.<br>- **TH2 (Không có dữ liệu trả về)**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: Dòng số lượng hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br>- **TH Hợp lệ (Có dữ liệu trả về)**: Hệ thống thực hiện:<br>+ Hiển thị danh sách Phiếu đăng ký thỏa mãn đồng thời các điều kiện lọc.<br>+ Sắp xếp mặc định theo `Thời điểm đăng ký` tăng dần.<br>+ Phân trang theo số dòng hiển thị đang chọn. |
| 3 | Xóa bộ lọc | Nút | Hệ thống thực hiện:<br>+ Đưa toàn bộ tiêu chí lọc về mặc định: Từ ngày là ngày hiện tại trừ 3 tháng, Đến ngày là ngày hiện tại, các Combobox về "Tất cả", các ô nhập về Trống.<br>+ Ẩn Khối lọc động và các cột động theo Loại tài sản.<br>+ Đặt lại phân trang về Trang 1 và tải lại danh sách. |
| 4 | Chọn Loại tài sản | Combobox | - **TH1 (Chọn một loại tài sản cụ thể)**: Hệ thống hiển thị **Khối lọc động theo Loại tài sản** với các trường tương ứng loại tài sản đã chọn, đồng thời hiển thị các **Cột động** tương ứng trên Bảng danh sách.<br>- **TH2 (Đổi sang loại tài sản khác)**: Hệ thống xóa giá trị đã nhập ở các trường lọc động của loại cũ, hiển thị bộ trường lọc động và cột động của loại mới.<br>- **TH3 (Chọn lại "Tất cả")**: Hệ thống ẩn Khối lọc động, xóa giá trị các trường lọc động và ẩn toàn bộ cột động. |
| 5 | Duyệt (thanh công cụ) | Nút trên Toolbar | Duyệt nhiều hồ sơ đã tích chọn trên lưới cùng một lúc.<br>- **TH1 (Chưa chọn hồ sơ)**: Quy định phải chọn ít nhất một hồ sơ trên lưới. Hệ thống hiển thị [MSG-ERR-DK-008], không thực hiện duyệt.<br>- **TH (Phát hiện hồ sơ trùng lặp)**: Nếu trong danh sách đã chọn có hồ sơ thuộc nhóm trùng lặp chưa được đánh dấu đã rà soát theo [BR-DK-029], hệ thống hiển thị [MSG-CFM-DK-010] kèm danh sách Số đăng ký có trùng lặp. Chọn "Đồng ý": thực hiện theo TH Hợp lệ; chọn "Hủy bỏ": dừng thao tác.<br>- **TH Hợp lệ**: Hệ thống thực hiện:<br>+ Cập nhật toàn bộ hồ sơ đã chọn sang trạng thái "Duyệt chờ ký".<br>+ Ghi nhận Cán bộ duyệt, thời điểm duyệt, trạng thái trước/sau cho từng hồ sơ.<br>+ Ghi lịch sử xử lý và Audit log cho từng hồ sơ.<br>+ Loại các hồ sơ khỏi danh sách chờ duyệt.<br>+ Hiển thị thông báo thành công kèm tổng số hồ sơ đã duyệt. |
| 6 | Duyệt (trên lưới) | Icon trên dòng | Duyệt hồ sơ tại dòng được chọn.<br>- **TH (Phát hiện hồ sơ trùng lặp)**: Nếu hồ sơ thuộc nhóm trùng lặp chưa được đánh dấu đã rà soát theo [BR-DK-029], hệ thống hiển thị [MSG-CFM-DK-010]. Chọn "Đồng ý": thực hiện theo TH Hợp lệ; chọn "Hủy bỏ": dừng thao tác để Cán bộ kiểm tra thêm.<br>- **TH Hợp lệ**: Hệ thống thực hiện:<br>+ Cập nhật hồ sơ sang trạng thái "Duyệt chờ ký".<br>+ Ghi nhận Cán bộ duyệt, thời điểm duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Loại hồ sơ khỏi danh sách chờ duyệt.<br>+ Hiển thị [MSG-SUC-DK-KT-001]. |
| 7 | Trình ký (thanh công cụ) | Nút trên Toolbar | Trình ký nhiều hồ sơ đã tích chọn trên lưới cùng một lúc.<br>- **TH1 (Chưa chọn hồ sơ)**: Quy định phải chọn ít nhất một hồ sơ trên lưới. Hệ thống hiển thị [MSG-ERR-DK-008], không mở popup trình ký.<br>- **TH2 (Vượt quá số lượng hồ sơ trình ký/lần)**: Nếu số hồ sơ được chọn lớn hơn giới hạn cấu hình (mặc định 20 hồ sơ/lần), hệ thống hiển thị cảnh báo theo [MSG-WRN-DK-001] và không mở popup trình ký.<br>- **TH (Phát hiện hồ sơ trùng lặp)**: Nếu trong danh sách đã chọn có hồ sơ thuộc nhóm trùng lặp chưa được đánh dấu đã rà soát theo [BR-DK-029], hệ thống hiển thị [MSG-CFM-DK-010] kèm danh sách Số đăng ký có trùng lặp. Chọn "Đồng ý": thực hiện theo TH Hợp lệ; chọn "Hủy bỏ": dừng thao tác.<br>- **TH Hợp lệ**: Hệ thống thực hiện:<br>+ Mở [MH04 - Popup Trình ký Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh04) và truyền danh sách hồ sơ đã chọn vào popup.<br>+ Trường "Lãnh đạo ký" chỉ hiển thị người có thẩm quyền ký toàn bộ hồ sơ trong danh sách. |
| 8 | Trình ký (trên lưới) | Icon trên dòng | Trình ký hồ sơ tại dòng được chọn.<br>- **TH (Phát hiện hồ sơ trùng lặp)**: Nếu hồ sơ thuộc nhóm trùng lặp chưa được đánh dấu đã rà soát theo [BR-DK-029], hệ thống hiển thị [MSG-CFM-DK-010]. Chọn "Đồng ý": thực hiện theo TH Hợp lệ; chọn "Hủy bỏ": dừng thao tác để Cán bộ kiểm tra thêm.<br>- **TH Hợp lệ**: Hệ thống mở [MH04 - Popup Trình ký Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh04) cho hồ sơ tại dòng được chọn. |
| 9 | Từ chối (thanh công cụ) | Nút trên Toolbar | Từ chối nhiều hồ sơ đã tích chọn trên lưới cùng một lúc.<br>- **TH1 (Chưa chọn hồ sơ)**: Quy định phải chọn ít nhất một hồ sơ trên lưới. Hệ thống hiển thị [MSG-ERR-DK-008], không mở popup từ chối.<br>- **TH Hợp lệ**: Hệ thống thực hiện:<br>+ Mở [MH03 - Popup Từ chối Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03) và truyền danh sách hồ sơ đã chọn vào popup.<br>+ Lý do từ chối áp dụng cho toàn bộ hồ sơ trong danh sách.<br>+ Trường "Lãnh đạo ký văn bản từ chối" chỉ hiển thị người có thẩm quyền ký toàn bộ văn bản từ chối trong danh sách. |
| 10 | Từ chối (trên lưới) | Icon trên dòng | Từ chối hồ sơ tại dòng được chọn.<br>- **TH Hợp lệ**: Hệ thống mở [MH03 - Popup Từ chối Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03) cho hồ sơ tại dòng được chọn. |
| 11 | Click dòng dữ liệu | Row click | Mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh02) của bản ghi được chọn. |
| 12 | Sắp xếp cột | Header cột | Chỉ áp dụng cho 03 cột: `Thời điểm đăng ký`, `Tên bên bảo đảm`, `Tên bên nhận bảo đảm`. Các cột còn lại không hỗ trợ sắp xếp. Khi Cán bộ click vào tiêu đề một trong 03 cột trên:<br>+ Lần click thứ nhất: Sắp xếp danh sách kết quả theo chiều tăng dần.<br>+ Lần click thứ hai: Sắp xếp danh sách kết quả theo chiều giảm dần.<br>+ Lần click thứ ba: Đưa về trạng thái sắp xếp mặc định ban đầu của hệ thống.<br>+ Giữ nguyên các tiêu chí lọc đang thiết lập và đưa hiển thị về Trang 1. |
| 13 | Chọn tất cả | Checkbox header | Tích chọn hoặc bỏ chọn toàn bộ các bản ghi đang hiển thị trên trang hiện tại phục vụ thao tác lô (Duyệt, Trình ký, Từ chối) trên thanh công cụ. |

<a id="ktxl-mh03" name="ktxl-mh03"></a>
#### 4.3.2.1.4. MH03 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ duyệt chờ ký

##### 4.3.2.1.4.1. Màn hình

![MH03 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ duyệt chờ ký](images/KTXL_MH03_Phieu_dang_ky_Ho_so_duyet_cho_ky.png)

##### 4.3.2.1.4.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ duyệt chờ ký" tại màn hình "Phiếu đăng ký" (menu con "Phiếu đăng ký" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ duyệt chờ ký`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số Phiếu đăng ký của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Số đăng ký của Phiếu đăng ký. |
| Tên bên bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên bên bảo đảm...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Tên bên bảo đảm; hồ sơ có nhiều Bên bảo đảm được trả về nếu một trong các Bên bảo đảm thỏa mãn. |
| Tên bên nhận bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên bên nhận bảo đảm...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Tên bên nhận bảo đảm; hồ sơ có nhiều Bên nhận bảo đảm được trả về nếu một trong các Bên nhận bảo đảm thỏa mãn. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã khách hàng nộp hồ sơ. |
| Số biên lai | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số biên lai...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Số biên lai/biên nhận thanh toán lệ phí của hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Dịch vụ công<br>+ Trực tuyến<br>+ Trực tiếp |
| Loại đăng ký | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại hình đăng ký [DM_04].<br>- Chỉ lọc trong phạm vi nhóm Phiếu đăng ký, không trả về hồ sơ Yêu cầu cung cấp thông tin/Yêu cầu cung cấp bản sao. |
| Loại hình giao dịch | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại hình giao dịch [DM_01].<br>- Khi chọn "Biện pháp bảo đảm", hệ thống cập nhật danh sách Loại biện pháp/Hợp đồng theo Danh mục Loại biện pháp bảo đảm [DM_02].<br>- Khi chọn "Hợp đồng", hệ thống cập nhật danh sách Loại biện pháp/Hợp đồng theo Danh mục Loại hợp đồng [DM_03]. |
| Loại biện pháp / Hợp đồng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại biện pháp bảo đảm [DM_02] hoặc [DM_03] theo Loại hình giao dịch đã chọn.<br>- Nếu chưa chọn Loại hình giao dịch, chỉ hiển thị "Tất cả". |
| Loại tài sản | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại tài sản bảo đảm [DM_07].<br>- Nếu chọn một loại tài sản cụ thể, hệ thống hiển thị thêm **Khối lọc động theo Loại tài sản** và các cột động tương ứng trên Bảng danh sách. |
| **Khối lọc động theo Loại tài sản** | - | Không | Ẩn | - Không hiển thị tiêu đề khối; các trường lọc động hiển thị ngay dưới các trường lọc chung.<br>- Chỉ hiển thị khi Cán bộ chọn một giá trị cụ thể tại trường `Loại tài sản`. Các trường trong khối lọc động tương ứng với cấu trúc thông tin tài sản tại [Màn hình Nhập liệu Đăng ký mới BPBĐ - Đăng ký mới Biện pháp bảo đảm, Hợp đồng (Website Khách hàng)](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md#4112-uc024mh01---man-hinh-nhap-lieu-dang-ky-moi-bpbd). |
| Tên phương tiện | Enum(String(255)) | Không | Trống | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`.<br>- Tham chiếu Danh mục Tên phương tiện giao thông [DM_41]. |
| Số khung | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Số máy | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Biển số | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Tên phương tiện, nhãn hiệu | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Số đăng ký phương tiện | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Cơ quan cấp giấy chứng nhận | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Cấp phương tiện | String(100) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Tên quyền | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Căn cứ phát sinh quyền | Text(2000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Hàng hóa luân chuyển / Kho hàng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`.<br>Gồm:<br>+ Tất cả<br>+ Hàng hóa luân chuyển<br>+ Kho hàng |
| Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`. |
| Địa chỉ kho hàng | String(500) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Thời điểm đăng ký tại VSDC | Datetime/String(16) | Không | Trống | Control UI: Ô nhập/chọn thời điểm dạng `HH:mm dd/MM/yyyy`.<br>- Chỉ hiển thị khi `Loại tài sản` = `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`.<br>- Hệ thống sử dụng giá trị gộp này để tìm kiếm theo dữ liệu gốc gồm Giờ, Phút, Ngày, Tháng, Năm. |
| Mô tả | Text(1000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` là một trong các giá trị có trường Mô tả tại màn Đăng ký mới BPBĐ, gồm:<br>+ `Cây hằng năm, công trình tạm`<br>+ `Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)` |
| Từ ngày | Date | Không | Ngày hiện tại trừ 3 tháng | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| Trùng lặp | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Lọc theo kết quả xác định trùng lặp theo [BR-DK-037]; chỉ áp dụng với Phiếu Đăng ký lần đầu và Đăng ký thay đổi.<br>Gồm:<br>+ Tất cả<br>+ Có hồ sơ trùng chưa rà soát<br>+ Có hồ sơ trùng đã rà soát<br>+ Không trùng lặp |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm thanh phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị Phiếu đăng ký ở trạng thái "Duyệt chờ ký", thuộc đơn vị được phân công của Cán bộ đăng nhập.<br>- **Mặc định khi mở màn hình**: Thời điểm đăng ký trong 3 tháng gần nhất (từ ngày hiện tại trừ 3 tháng đến ngày hiện tại), các bộ lọc còn lại là "Tất cả"/Trống, không hiển thị cột động, 20 bản ghi/trang.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên hồ sơ đến trước.<br>- Cho phép sắp xếp khi click tiêu đề tại 03 cột: Thời điểm đăng ký, Tên bên bảo đảm, Tên bên nhận bảo đảm. Các cột còn lại không hỗ trợ sắp xếp.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"* và các nút điều hướng trang ở trạng thái khóa mờ (Disabled). |
| Thanh công cụ (Toolbar) | - | - | - | Control UI: Nhóm nút phía trên Bảng danh sách, dùng cho thao tác lô trên các hồ sơ đã tích chọn.<br>Gồm:<br>+ Từ chối<br>+ Trình ký |
| Checkbox | Boolean | Không | Không tích | Control UI: Checkbox chọn dòng / Chọn tất cả.<br>- Cho phép chọn một hoặc nhiều hồ sơ để thực hiện thao tác lô (Trình ký, Từ chối) trên thanh công cụ.<br>- Checkbox chọn tất cả tại tiêu đề bảng chỉ chọn các hồ sơ đang hiển thị trên trang hiện tại.<br>- Khi Cán bộ đổi Tab nhóm nghiệp vụ, bộ lọc tìm kiếm hoặc số bản ghi/trang, hệ thống xóa danh sách hồ sơ đã chọn. |
| STT | Integer(10) | - | Theo trang | Control UI: Label, chỉ đọc.<br>- Số thứ tự dòng tính liên tục theo trang kết quả hiện tại. |
| Thời điểm đăng ký | Datetime | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Định dạng `dd/mm/yyyy HH:mm`.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Số đăng ký | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Link, chỉ đọc.<br>- Số đăng ký của Phiếu đăng ký. Click vào giá trị mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh02).<br>- Nếu phiếu thuộc nhóm trùng lặp theo [BR-DK-037] chưa được đánh dấu đã rà soát: Hiển thị nhãn `[Có hồ sơ trùng]` màu cam ngay dưới Số đăng ký; rê chuột vào nhãn hiển thị Tooltip gồm Mức trùng và Số phiếu trùng. |
| Mã PIN | String(20) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị mã PIN bảo mật của hồ sơ nếu đã phát sinh. |
| Tên bên bảo đảm | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Tên bên nhận bảo đảm | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Loại đăng ký | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại hình GD | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại biện pháp / Hợp đồng | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại tài sản | Enum(String(255)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Nếu hồ sơ có nhiều Loại tài sản, hiển thị mỗi Loại tài sản trên một dòng riêng trong cùng ô. |
| Cột mở rộng theo Loại tài sản | - | - | Ẩn | Chỉ hiển thị khi Cán bộ chọn một loại tài sản cụ thể tại bộ lọc `Loại tài sản`. Các cột mở rộng hiển thị đúng các trường đang hiển thị tại **Khối lọc động theo Loại tài sản**, đặt ngay sau cột Loại tài sản. |
| Cột động: Tên phương tiện | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số khung | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số máy | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Biển số | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Tên phương tiện, nhãn hiệu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Số đăng ký phương tiện | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cơ quan cấp giấy chứng nhận | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cấp phương tiện | String(100) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên quyền | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Căn cứ phát sinh quyền | Text(2000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Hàng hóa luân chuyển / Kho hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Địa chỉ kho hàng | String(500) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Thời điểm đăng ký tại VSDC | Datetime/String(16) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung. Giá trị hiển thị dạng `HH:mm dd/MM/yyyy`. |
| Cột động: Mô tả | Text(1000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản có trường `Mô tả`. |
| Mã khách hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị Mã khách hàng nộp hồ sơ nếu có. |
| Số biên lai | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị số biên lai/biên nhận thanh toán lệ phí nếu có. |
| Trạng thái | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Người yêu cầu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên người yêu cầu đăng ký; nếu hồ sơ không lưu Người yêu cầu riêng, hệ thống hiển thị theo Tên bên bảo đảm/người nộp hồ sơ theo dữ liệu hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị "Dịch vụ công", "Trực tuyến" hoặc "Trực tiếp" (hồ sơ giấy do Cán bộ nhập liệu gửi duyệt). |
| Cán bộ xử lý | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên Cán bộ đang được phân công xử lý hồ sơ. |
| Thao tác | - | - | - | Control UI: Nhóm icon thao tác trên dòng.<br>Gồm:<br>+ Trình ký<br>+ Hủy duyệt<br>+ Từ chối<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Phiếu đăng ký" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Phiếu đăng ký" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Hiển thị Thanh công cụ theo Tab đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | Hệ thống tìm kiếm Phiếu đăng ký ở trạng thái "Chờ duyệt" theo các điều kiện đã nhập tại Khối Bộ lọc tìm kiếm (bao gồm Khối lọc động theo Loại tài sản nếu đang hiển thị), trong phạm vi đơn vị được phân quyền của Cán bộ đăng nhập.<br>- **TH1 (Điều kiện ngày không hợp lệ)**: Nếu `Từ ngày` lớn hơn `Đến ngày` (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày), hệ thống hiển thị [MSG-ERR-VAL-007], highlight viền đỏ ô nhập và không thực hiện tìm kiếm.<br>- **TH2 (Không có dữ liệu trả về)**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: Dòng số lượng hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br>- **TH Hợp lệ (Có dữ liệu trả về)**: Hệ thống thực hiện:<br>+ Hiển thị danh sách Phiếu đăng ký thỏa mãn đồng thời các điều kiện lọc.<br>+ Sắp xếp mặc định theo `Thời điểm đăng ký` tăng dần.<br>+ Phân trang theo số dòng hiển thị đang chọn. |
| 3 | Xóa bộ lọc | Nút | Hệ thống thực hiện:<br>+ Đưa toàn bộ tiêu chí lọc về mặc định: Từ ngày là ngày hiện tại trừ 3 tháng, Đến ngày là ngày hiện tại, các Combobox về "Tất cả", các ô nhập về Trống.<br>+ Ẩn Khối lọc động và các cột động theo Loại tài sản.<br>+ Đặt lại phân trang về Trang 1 và tải lại danh sách. |
| 4 | Chọn Loại tài sản | Combobox | - **TH1 (Chọn một loại tài sản cụ thể)**: Hệ thống hiển thị **Khối lọc động theo Loại tài sản** với các trường tương ứng loại tài sản đã chọn, đồng thời hiển thị các **Cột động** tương ứng trên Bảng danh sách.<br>- **TH2 (Đổi sang loại tài sản khác)**: Hệ thống xóa giá trị đã nhập ở các trường lọc động của loại cũ, hiển thị bộ trường lọc động và cột động của loại mới.<br>- **TH3 (Chọn lại "Tất cả")**: Hệ thống ẩn Khối lọc động, xóa giá trị các trường lọc động và ẩn toàn bộ cột động. |
| 5 | Sắp xếp cột | Header cột | Chỉ áp dụng cho 03 cột: `Thời điểm đăng ký`, `Tên bên bảo đảm`, `Tên bên nhận bảo đảm`. Các cột còn lại không hỗ trợ sắp xếp. Khi Cán bộ click vào tiêu đề một trong 03 cột trên:<br>+ Lần click thứ nhất: Sắp xếp danh sách kết quả theo chiều tăng dần.<br>+ Lần click thứ hai: Sắp xếp danh sách kết quả theo chiều giảm dần.<br>+ Lần click thứ ba: Đưa về trạng thái sắp xếp mặc định ban đầu của hệ thống.<br>+ Giữ nguyên các tiêu chí lọc đang thiết lập và đưa hiển thị về Trang 1. |
| 6 | Chọn tất cả | Checkbox header | Tích chọn hoặc bỏ chọn toàn bộ các bản ghi đang hiển thị trên trang hiện tại phục vụ thao tác lô (Duyệt, Trình ký, Từ chối) trên thanh công cụ. |
| 7 | Click dòng dữ liệu | Row Click | Mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#43233-mh02---man-hinh-xem-chi-tiet-phieu-dang-ky) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; thanh nút gồm Trình ký, Hủy duyệt, Từ chối, Đóng. |
| 8 | Trình ký | Nút trên thanh công cụ | Trình ký nhiều hồ sơ đã tích chọn trên lưới cùng một lúc.<br>- **TH1 (Chưa chọn hồ sơ)**: Quy định phải chọn ít nhất một hồ sơ trên lưới. Hệ thống hiển thị [MSG-ERR-DK-008], không mở popup trình ký.<br>- **TH2 (Vượt quá số lượng hồ sơ trình ký/lần)**: Nếu số hồ sơ được chọn lớn hơn giới hạn cấu hình (mặc định 20 hồ sơ/lần), hệ thống hiển thị cảnh báo theo [MSG-WRN-DK-001] và không mở popup trình ký.<br>- **TH (Phát hiện hồ sơ trùng lặp)**: Nếu trong danh sách đã chọn có hồ sơ thuộc nhóm trùng lặp chưa được đánh dấu đã rà soát theo [BR-DK-029], hệ thống hiển thị [MSG-CFM-DK-010] kèm danh sách Số đăng ký có trùng lặp. Chọn "Đồng ý": thực hiện theo TH Hợp lệ; chọn "Hủy bỏ": dừng thao tác.<br>- **TH Hợp lệ**: Hệ thống thực hiện:<br>+ Mở [MH04 - Popup Trình ký Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh04) và truyền danh sách hồ sơ đã chọn vào popup.<br>+ Trường "Lãnh đạo ký" chỉ hiển thị người có thẩm quyền ký toàn bộ hồ sơ trong danh sách. |
| 9 | Từ chối | Nút trên thanh công cụ | Từ chối nhiều hồ sơ đã tích chọn trên lưới cùng một lúc.<br>- **TH1 (Chưa chọn hồ sơ)**: Quy định phải chọn ít nhất một hồ sơ trên lưới. Hệ thống hiển thị [MSG-ERR-DK-008], không mở popup từ chối.<br>- **TH Hợp lệ**: Hệ thống thực hiện:<br>+ Mở [MH03 - Popup Từ chối Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03) và truyền danh sách hồ sơ đã chọn vào popup.<br>+ Lý do từ chối áp dụng cho toàn bộ hồ sơ trong danh sách.<br>+ Trường "Lãnh đạo ký văn bản từ chối" chỉ hiển thị người có thẩm quyền ký toàn bộ văn bản từ chối trong danh sách. |
| 10 | Trình ký | Icon trên dòng | Trình ký hồ sơ tại dòng được chọn.<br>- **TH (Phát hiện hồ sơ trùng lặp)**: Nếu hồ sơ thuộc nhóm trùng lặp chưa được đánh dấu đã rà soát theo [BR-DK-029], hệ thống hiển thị [MSG-CFM-DK-010]. Chọn "Đồng ý": thực hiện theo TH Hợp lệ; chọn "Hủy bỏ": dừng thao tác để Cán bộ kiểm tra thêm.<br>- **TH Hợp lệ**: Hệ thống mở [MH04 - Popup Trình ký Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh04) cho hồ sơ tại dòng được chọn. |
| 11 | Hủy duyệt | Icon trên dòng | Hệ thống thực hiện:<br>+ Chuyển hồ sơ từ trạng thái "Duyệt chờ ký" về "Chờ duyệt".<br>+ Ghi nhận người hủy duyệt, thời điểm hủy duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-DK-KT-004] và tải lại danh sách. |
| 12 | Từ chối | Icon trên dòng | Từ chối hồ sơ tại dòng được chọn.<br>- **TH Hợp lệ**: Hệ thống mở [MH03 - Popup Từ chối Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03) cho hồ sơ tại dòng được chọn. |

<a id="ktxl-mh04" name="ktxl-mh04"></a>
#### 4.3.2.1.5. MH04 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ đang chờ ký

##### 4.3.2.1.5.1. Màn hình

![MH04 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ đang chờ ký](images/KTXL_MH04_Phieu_dang_ky_Ho_so_dang_cho_ky.png)

##### 4.3.2.1.5.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ đang chờ ký" tại màn hình "Phiếu đăng ký" (menu con "Phiếu đăng ký" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ đang chờ ký`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số Phiếu đăng ký của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Số đăng ký của Phiếu đăng ký. |
| Tên bên bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên bên bảo đảm...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Tên bên bảo đảm; hồ sơ có nhiều Bên bảo đảm được trả về nếu một trong các Bên bảo đảm thỏa mãn. |
| Tên bên nhận bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên bên nhận bảo đảm...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Tên bên nhận bảo đảm; hồ sơ có nhiều Bên nhận bảo đảm được trả về nếu một trong các Bên nhận bảo đảm thỏa mãn. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã khách hàng nộp hồ sơ. |
| Số biên lai | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số biên lai...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Số biên lai/biên nhận thanh toán lệ phí của hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Dịch vụ công<br>+ Trực tuyến<br>+ Trực tiếp |
| Loại đăng ký | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại hình đăng ký [DM_04].<br>- Chỉ lọc trong phạm vi nhóm Phiếu đăng ký, không trả về hồ sơ Yêu cầu cung cấp thông tin/Yêu cầu cung cấp bản sao. |
| Loại hình giao dịch | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại hình giao dịch [DM_01].<br>- Khi chọn "Biện pháp bảo đảm", hệ thống cập nhật danh sách Loại biện pháp/Hợp đồng theo Danh mục Loại biện pháp bảo đảm [DM_02].<br>- Khi chọn "Hợp đồng", hệ thống cập nhật danh sách Loại biện pháp/Hợp đồng theo Danh mục Loại hợp đồng [DM_03]. |
| Loại biện pháp / Hợp đồng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại biện pháp bảo đảm [DM_02] hoặc [DM_03] theo Loại hình giao dịch đã chọn.<br>- Nếu chưa chọn Loại hình giao dịch, chỉ hiển thị "Tất cả". |
| Loại tài sản | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại tài sản bảo đảm [DM_07].<br>- Nếu chọn một loại tài sản cụ thể, hệ thống hiển thị thêm **Khối lọc động theo Loại tài sản** và các cột động tương ứng trên Bảng danh sách. |
| **Khối lọc động theo Loại tài sản** | - | Không | Ẩn | - Không hiển thị tiêu đề khối; các trường lọc động hiển thị ngay dưới các trường lọc chung.<br>- Chỉ hiển thị khi Cán bộ chọn một giá trị cụ thể tại trường `Loại tài sản`. Các trường trong khối lọc động tương ứng với cấu trúc thông tin tài sản tại [Màn hình Nhập liệu Đăng ký mới BPBĐ - Đăng ký mới Biện pháp bảo đảm, Hợp đồng (Website Khách hàng)](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md#4112-uc024mh01---man-hinh-nhap-lieu-dang-ky-moi-bpbd). |
| Tên phương tiện | Enum(String(255)) | Không | Trống | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`.<br>- Tham chiếu Danh mục Tên phương tiện giao thông [DM_41]. |
| Số khung | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Số máy | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Biển số | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Tên phương tiện, nhãn hiệu | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Số đăng ký phương tiện | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Cơ quan cấp giấy chứng nhận | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Cấp phương tiện | String(100) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Tên quyền | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Căn cứ phát sinh quyền | Text(2000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Hàng hóa luân chuyển / Kho hàng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`.<br>Gồm:<br>+ Tất cả<br>+ Hàng hóa luân chuyển<br>+ Kho hàng |
| Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`. |
| Địa chỉ kho hàng | String(500) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Thời điểm đăng ký tại VSDC | Datetime/String(16) | Không | Trống | Control UI: Ô nhập/chọn thời điểm dạng `HH:mm dd/MM/yyyy`.<br>- Chỉ hiển thị khi `Loại tài sản` = `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`.<br>- Hệ thống sử dụng giá trị gộp này để tìm kiếm theo dữ liệu gốc gồm Giờ, Phút, Ngày, Tháng, Năm. |
| Mô tả | Text(1000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` là một trong các giá trị có trường Mô tả tại màn Đăng ký mới BPBĐ, gồm:<br>+ `Cây hằng năm, công trình tạm`<br>+ `Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)` |
| Từ ngày | Date | Không | Ngày hiện tại trừ 3 tháng | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| Trùng lặp | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Lọc theo kết quả xác định trùng lặp theo [BR-DK-037]; chỉ áp dụng với Phiếu Đăng ký lần đầu và Đăng ký thay đổi.<br>Gồm:<br>+ Tất cả<br>+ Có hồ sơ trùng chưa rà soát<br>+ Có hồ sơ trùng đã rà soát<br>+ Không trùng lặp |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm thanh phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Không hiển thị cột chọn dòng (Checkbox), Thanh công cụ và cột Thao tác; người dùng chỉ được xem, click dòng để xem chi tiết.<br>- Chỉ hiển thị Phiếu đăng ký ở trạng thái "Chờ ký", thuộc đơn vị được phân công của Cán bộ đăng nhập.<br>- **Mặc định khi mở màn hình**: Thời điểm đăng ký trong 3 tháng gần nhất (từ ngày hiện tại trừ 3 tháng đến ngày hiện tại), các bộ lọc còn lại là "Tất cả"/Trống, không hiển thị cột động, 20 bản ghi/trang.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên hồ sơ đến trước.<br>- Cho phép sắp xếp khi click tiêu đề tại 03 cột: Thời điểm đăng ký, Tên bên bảo đảm, Tên bên nhận bảo đảm. Các cột còn lại không hỗ trợ sắp xếp.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"* và các nút điều hướng trang ở trạng thái khóa mờ (Disabled). |
| STT | Integer(10) | - | Theo trang | Control UI: Label, chỉ đọc.<br>- Số thứ tự dòng tính liên tục theo trang kết quả hiện tại. |
| Thời điểm đăng ký | Datetime | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Định dạng `dd/mm/yyyy HH:mm`.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Số đăng ký | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Link, chỉ đọc.<br>- Số đăng ký của Phiếu đăng ký. Click vào giá trị mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh02).<br>- Nếu phiếu thuộc nhóm trùng lặp theo [BR-DK-037] chưa được đánh dấu đã rà soát: Hiển thị nhãn `[Có hồ sơ trùng]` màu cam ngay dưới Số đăng ký; rê chuột vào nhãn hiển thị Tooltip gồm Mức trùng và Số phiếu trùng. |
| Mã PIN | String(20) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị mã PIN bảo mật của hồ sơ nếu đã phát sinh. |
| Tên bên bảo đảm | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Tên bên nhận bảo đảm | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Loại đăng ký | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại hình GD | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại biện pháp / Hợp đồng | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại tài sản | Enum(String(255)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Nếu hồ sơ có nhiều Loại tài sản, hiển thị mỗi Loại tài sản trên một dòng riêng trong cùng ô. |
| Cột mở rộng theo Loại tài sản | - | - | Ẩn | Chỉ hiển thị khi Cán bộ chọn một loại tài sản cụ thể tại bộ lọc `Loại tài sản`. Các cột mở rộng hiển thị đúng các trường đang hiển thị tại **Khối lọc động theo Loại tài sản**, đặt ngay sau cột Loại tài sản. |
| Cột động: Tên phương tiện | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số khung | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số máy | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Biển số | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Tên phương tiện, nhãn hiệu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Số đăng ký phương tiện | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cơ quan cấp giấy chứng nhận | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cấp phương tiện | String(100) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên quyền | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Căn cứ phát sinh quyền | Text(2000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Hàng hóa luân chuyển / Kho hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Địa chỉ kho hàng | String(500) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Thời điểm đăng ký tại VSDC | Datetime/String(16) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung. Giá trị hiển thị dạng `HH:mm dd/MM/yyyy`. |
| Cột động: Mô tả | Text(1000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản có trường `Mô tả`. |
| Mã khách hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị Mã khách hàng nộp hồ sơ nếu có. |
| Số biên lai | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị số biên lai/biên nhận thanh toán lệ phí nếu có. |
| Trạng thái | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Người yêu cầu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên người yêu cầu đăng ký; nếu hồ sơ không lưu Người yêu cầu riêng, hệ thống hiển thị theo Tên bên bảo đảm/người nộp hồ sơ theo dữ liệu hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị "Dịch vụ công", "Trực tuyến" hoặc "Trực tiếp" (hồ sơ giấy do Cán bộ nhập liệu gửi duyệt). |
| Cán bộ xử lý | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên Cán bộ đang được phân công xử lý hồ sơ. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Phiếu đăng ký" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Phiếu đăng ký" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Hiển thị Thanh công cụ theo Tab đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | Hệ thống tìm kiếm Phiếu đăng ký ở trạng thái "Chờ duyệt" theo các điều kiện đã nhập tại Khối Bộ lọc tìm kiếm (bao gồm Khối lọc động theo Loại tài sản nếu đang hiển thị), trong phạm vi đơn vị được phân quyền của Cán bộ đăng nhập.<br>- **TH1 (Điều kiện ngày không hợp lệ)**: Nếu `Từ ngày` lớn hơn `Đến ngày` (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày), hệ thống hiển thị [MSG-ERR-VAL-007], highlight viền đỏ ô nhập và không thực hiện tìm kiếm.<br>- **TH2 (Không có dữ liệu trả về)**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: Dòng số lượng hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br>- **TH Hợp lệ (Có dữ liệu trả về)**: Hệ thống thực hiện:<br>+ Hiển thị danh sách Phiếu đăng ký thỏa mãn đồng thời các điều kiện lọc.<br>+ Sắp xếp mặc định theo `Thời điểm đăng ký` tăng dần.<br>+ Phân trang theo số dòng hiển thị đang chọn. |
| 3 | Xóa bộ lọc | Nút | Hệ thống thực hiện:<br>+ Đưa toàn bộ tiêu chí lọc về mặc định: Từ ngày là ngày hiện tại trừ 3 tháng, Đến ngày là ngày hiện tại, các Combobox về "Tất cả", các ô nhập về Trống.<br>+ Ẩn Khối lọc động và các cột động theo Loại tài sản.<br>+ Đặt lại phân trang về Trang 1 và tải lại danh sách. |
| 4 | Chọn Loại tài sản | Combobox | - **TH1 (Chọn một loại tài sản cụ thể)**: Hệ thống hiển thị **Khối lọc động theo Loại tài sản** với các trường tương ứng loại tài sản đã chọn, đồng thời hiển thị các **Cột động** tương ứng trên Bảng danh sách.<br>- **TH2 (Đổi sang loại tài sản khác)**: Hệ thống xóa giá trị đã nhập ở các trường lọc động của loại cũ, hiển thị bộ trường lọc động và cột động của loại mới.<br>- **TH3 (Chọn lại "Tất cả")**: Hệ thống ẩn Khối lọc động, xóa giá trị các trường lọc động và ẩn toàn bộ cột động. |
| 5 | Sắp xếp cột | Header cột | Chỉ áp dụng cho 03 cột: `Thời điểm đăng ký`, `Tên bên bảo đảm`, `Tên bên nhận bảo đảm`. Các cột còn lại không hỗ trợ sắp xếp. Khi Cán bộ click vào tiêu đề một trong 03 cột trên:<br>+ Lần click thứ nhất: Sắp xếp danh sách kết quả theo chiều tăng dần.<br>+ Lần click thứ hai: Sắp xếp danh sách kết quả theo chiều giảm dần.<br>+ Lần click thứ ba: Đưa về trạng thái sắp xếp mặc định ban đầu của hệ thống.<br>+ Giữ nguyên các tiêu chí lọc đang thiết lập và đưa hiển thị về Trang 1. |
| 6 | Click dòng dữ liệu | Row Click | Mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#43233-mh02---man-hinh-xem-chi-tiet-phieu-dang-ky) ở chế độ chỉ đọc, chỉ hiển thị nút "Đóng".<br>- Riêng hồ sơ ở trạng thái "Bị từ chối": màn Xem chi tiết hiển thị thêm Khối Thông tin từ chối theo mô tả tại màn Xem chi tiết đó. |

<a id="ktxl-mh05" name="ktxl-mh05"></a>
#### 4.3.2.1.6. MH05 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ đã xử lý

##### 4.3.2.1.6.1. Màn hình

![MH05 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ đã xử lý](images/KTXL_MH05_Phieu_dang_ky_Ho_so_da_xu_ly.png)

##### 4.3.2.1.6.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ đã xử lý" tại màn hình "Phiếu đăng ký" (menu con "Phiếu đăng ký" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ đã xử lý`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số Phiếu đăng ký của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Số đăng ký của Phiếu đăng ký. |
| Tên bên bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên bên bảo đảm...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Tên bên bảo đảm; hồ sơ có nhiều Bên bảo đảm được trả về nếu một trong các Bên bảo đảm thỏa mãn. |
| Tên bên nhận bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên bên nhận bảo đảm...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Tên bên nhận bảo đảm; hồ sơ có nhiều Bên nhận bảo đảm được trả về nếu một trong các Bên nhận bảo đảm thỏa mãn. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã khách hàng nộp hồ sơ. |
| Số biên lai | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số biên lai...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Số biên lai/biên nhận thanh toán lệ phí của hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Dịch vụ công<br>+ Trực tuyến<br>+ Trực tiếp |
| Loại đăng ký | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại hình đăng ký [DM_04].<br>- Chỉ lọc trong phạm vi nhóm Phiếu đăng ký, không trả về hồ sơ Yêu cầu cung cấp thông tin/Yêu cầu cung cấp bản sao. |
| Loại hình giao dịch | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại hình giao dịch [DM_01].<br>- Khi chọn "Biện pháp bảo đảm", hệ thống cập nhật danh sách Loại biện pháp/Hợp đồng theo Danh mục Loại biện pháp bảo đảm [DM_02].<br>- Khi chọn "Hợp đồng", hệ thống cập nhật danh sách Loại biện pháp/Hợp đồng theo Danh mục Loại hợp đồng [DM_03]. |
| Loại biện pháp / Hợp đồng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại biện pháp bảo đảm [DM_02] hoặc [DM_03] theo Loại hình giao dịch đã chọn.<br>- Nếu chưa chọn Loại hình giao dịch, chỉ hiển thị "Tất cả". |
| Loại tài sản | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Tham chiếu Danh mục Loại tài sản bảo đảm [DM_07].<br>- Nếu chọn một loại tài sản cụ thể, hệ thống hiển thị thêm **Khối lọc động theo Loại tài sản** và các cột động tương ứng trên Bảng danh sách. |
| Trạng thái xử lý | Enum(String(50)) | Không | Tất cả | Control UI: Combobox, thuộc Bộ lọc tìm kiếm.<br>Gồm:<br>- Tất cả<br>- Hoàn thành<br>- Bị từ chối |
| **Khối lọc động theo Loại tài sản** | - | Không | Ẩn | - Không hiển thị tiêu đề khối; các trường lọc động hiển thị ngay dưới các trường lọc chung.<br>- Chỉ hiển thị khi Cán bộ chọn một giá trị cụ thể tại trường `Loại tài sản`. Các trường trong khối lọc động tương ứng với cấu trúc thông tin tài sản tại [Màn hình Nhập liệu Đăng ký mới BPBĐ - Đăng ký mới Biện pháp bảo đảm, Hợp đồng (Website Khách hàng)](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md#4112-uc024mh01---man-hinh-nhap-lieu-dang-ky-moi-bpbd). |
| Tên phương tiện | Enum(String(255)) | Không | Trống | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`.<br>- Tham chiếu Danh mục Tên phương tiện giao thông [DM_41]. |
| Số khung | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Số máy | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Biển số | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| Tên phương tiện, nhãn hiệu | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Số đăng ký phương tiện | String(50) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Cơ quan cấp giấy chứng nhận | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Cấp phương tiện | String(100) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| Tên quyền | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Căn cứ phát sinh quyền | Text(2000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| Hàng hóa luân chuyển / Kho hàng | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`.<br>Gồm:<br>+ Tất cả<br>+ Hàng hóa luân chuyển<br>+ Kho hàng |
| Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`. |
| Địa chỉ kho hàng | String(500) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` = `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ` và `Hàng hóa luân chuyển / Kho hàng` = `Kho hàng`. |
| Thời điểm đăng ký tại VSDC | Datetime/String(16) | Không | Trống | Control UI: Ô nhập/chọn thời điểm dạng `HH:mm dd/MM/yyyy`.<br>- Chỉ hiển thị khi `Loại tài sản` = `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`.<br>- Hệ thống sử dụng giá trị gộp này để tìm kiếm theo dữ liệu gốc gồm Giờ, Phút, Ngày, Tháng, Năm. |
| Mô tả | Text(1000) | Không | Trống | Control UI: Input text.<br>- Chỉ hiển thị khi `Loại tài sản` là một trong các giá trị có trường Mô tả tại màn Đăng ký mới BPBĐ, gồm:<br>+ `Cây hằng năm, công trình tạm`<br>+ `Các động sản khác (TIỀN VÀ GIẤY TỜ CÓ GIÁ, hàng tiêu dùng; kim khí quý, đá quý; NGUYÊN, NHIÊN VẬT LIỆU, NÔNG SẢN, MÁY MÓC THIẾT BỊ, CHỨNG KHOÁN KHÔNG ĐĂNG KÝ TẬP TRUNG...)` |
| Từ ngày | Date | Không | Ngày hiện tại trừ 3 tháng | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| Trùng lặp | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Lọc theo kết quả xác định trùng lặp theo [BR-DK-037]; chỉ áp dụng với Phiếu Đăng ký lần đầu và Đăng ký thay đổi.<br>Gồm:<br>+ Tất cả<br>+ Có hồ sơ trùng chưa rà soát<br>+ Có hồ sơ trùng đã rà soát<br>+ Không trùng lặp |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm thanh phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Không hiển thị cột chọn dòng (Checkbox), Thanh công cụ và cột Thao tác; người dùng chỉ được xem, click dòng để xem chi tiết.<br>- Chỉ hiển thị Phiếu đăng ký ở trạng thái "Hoàn thành" hoặc "Bị từ chối", thuộc đơn vị được phân công của Cán bộ đăng nhập.<br>- **Mặc định khi mở màn hình**: Thời điểm đăng ký trong 3 tháng gần nhất (từ ngày hiện tại trừ 3 tháng đến ngày hiện tại), các bộ lọc còn lại là "Tất cả"/Trống, không hiển thị cột động, 20 bản ghi/trang.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên hồ sơ đến trước.<br>- Cho phép sắp xếp khi click tiêu đề tại 03 cột: Thời điểm đăng ký, Tên bên bảo đảm, Tên bên nhận bảo đảm. Các cột còn lại không hỗ trợ sắp xếp.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"* và các nút điều hướng trang ở trạng thái khóa mờ (Disabled). |
| STT | Integer(10) | - | Theo trang | Control UI: Label, chỉ đọc.<br>- Số thứ tự dòng tính liên tục theo trang kết quả hiện tại. |
| Thời điểm đăng ký | Datetime | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Định dạng `dd/mm/yyyy HH:mm`.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Số đăng ký | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Link, chỉ đọc.<br>- Số đăng ký của Phiếu đăng ký. Click vào giá trị mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh02).<br>- Nếu phiếu thuộc nhóm trùng lặp theo [BR-DK-037] chưa được đánh dấu đã rà soát: Hiển thị nhãn `[Có hồ sơ trùng]` màu cam ngay dưới Số đăng ký; rê chuột vào nhãn hiển thị Tooltip gồm Mức trùng và Số phiếu trùng. |
| Mã PIN | String(20) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị mã PIN bảo mật của hồ sơ nếu đã phát sinh. |
| Tên bên bảo đảm | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Tên bên nhận bảo đảm | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề cột. |
| Loại đăng ký | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại hình GD | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại biện pháp / Hợp đồng | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc. |
| Loại tài sản | Enum(String(255)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Nếu hồ sơ có nhiều Loại tài sản, hiển thị mỗi Loại tài sản trên một dòng riêng trong cùng ô. |
| Cột mở rộng theo Loại tài sản | - | - | Ẩn | Chỉ hiển thị khi Cán bộ chọn một loại tài sản cụ thể tại bộ lọc `Loại tài sản`. Các cột mở rộng hiển thị đúng các trường đang hiển thị tại **Khối lọc động theo Loại tài sản**, đặt ngay sau cột Loại tài sản. |
| Cột động: Tên phương tiện | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số khung | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Số máy | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Biển số | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản phương tiện giao thông cơ giới đường bộ có số khung. |
| Cột động: Tên phương tiện, nhãn hiệu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên/Họ tên chủ phương tiện/Chủ sở hữu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Số đăng ký phương tiện | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cơ quan cấp giấy chứng nhận | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Cấp phương tiện | String(100) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản tàu cá/phương tiện giao thông đường thủy nội địa/đường sắt. |
| Cột động: Tên quyền | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Căn cứ phát sinh quyền | Text(2000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản quyền tài sản hoặc một phần quyền tài sản. |
| Cột động: Hàng hóa luân chuyển / Kho hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Giá trị hàng hóa/Tên, loại hàng hóa | Text(2000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng. |
| Cột động: Địa chỉ kho hàng | String(500) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản hàng hóa luân chuyển/kho hàng và dữ liệu là Kho hàng. |
| Cột động: Thời điểm đăng ký tại VSDC | Datetime/String(16) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung. Giá trị hiển thị dạng `HH:mm dd/MM/yyyy`. |
| Cột động: Mô tả | Text(1000) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị khi bộ lọc đang chọn loại tài sản có trường `Mô tả`. |
| Mã khách hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị Mã khách hàng nộp hồ sơ nếu có. |
| Số biên lai | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị số biên lai/biên nhận thanh toán lệ phí nếu có. |
| Trạng thái | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Người yêu cầu | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên người yêu cầu đăng ký; nếu hồ sơ không lưu Người yêu cầu riêng, hệ thống hiển thị theo Tên bên bảo đảm/người nộp hồ sơ theo dữ liệu hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Hiển thị "Dịch vụ công", "Trực tuyến" hoặc "Trực tiếp" (hồ sơ giấy do Cán bộ nhập liệu gửi duyệt). |
| Cán bộ xử lý | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Tên Cán bộ đang được phân công xử lý hồ sơ. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Phiếu đăng ký" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Phiếu đăng ký" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Hiển thị Thanh công cụ theo Tab đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | Hệ thống tìm kiếm Phiếu đăng ký ở trạng thái "Chờ duyệt" theo các điều kiện đã nhập tại Khối Bộ lọc tìm kiếm (bao gồm Khối lọc động theo Loại tài sản nếu đang hiển thị), trong phạm vi đơn vị được phân quyền của Cán bộ đăng nhập.<br>- **TH1 (Điều kiện ngày không hợp lệ)**: Nếu `Từ ngày` lớn hơn `Đến ngày` (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày), hệ thống hiển thị [MSG-ERR-VAL-007], highlight viền đỏ ô nhập và không thực hiện tìm kiếm.<br>- **TH2 (Không có dữ liệu trả về)**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: Dòng số lượng hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br>- **TH Hợp lệ (Có dữ liệu trả về)**: Hệ thống thực hiện:<br>+ Hiển thị danh sách Phiếu đăng ký thỏa mãn đồng thời các điều kiện lọc.<br>+ Sắp xếp mặc định theo `Thời điểm đăng ký` tăng dần.<br>+ Phân trang theo số dòng hiển thị đang chọn. |
| 3 | Xóa bộ lọc | Nút | Hệ thống thực hiện:<br>+ Đưa toàn bộ tiêu chí lọc về mặc định: Từ ngày là ngày hiện tại trừ 3 tháng, Đến ngày là ngày hiện tại, các Combobox về "Tất cả", các ô nhập về Trống.<br>+ Ẩn Khối lọc động và các cột động theo Loại tài sản.<br>+ Đặt lại phân trang về Trang 1 và tải lại danh sách. |
| 4 | Chọn Loại tài sản | Combobox | - **TH1 (Chọn một loại tài sản cụ thể)**: Hệ thống hiển thị **Khối lọc động theo Loại tài sản** với các trường tương ứng loại tài sản đã chọn, đồng thời hiển thị các **Cột động** tương ứng trên Bảng danh sách.<br>- **TH2 (Đổi sang loại tài sản khác)**: Hệ thống xóa giá trị đã nhập ở các trường lọc động của loại cũ, hiển thị bộ trường lọc động và cột động của loại mới.<br>- **TH3 (Chọn lại "Tất cả")**: Hệ thống ẩn Khối lọc động, xóa giá trị các trường lọc động và ẩn toàn bộ cột động. |
| 5 | Sắp xếp cột | Header cột | Chỉ áp dụng cho 03 cột: `Thời điểm đăng ký`, `Tên bên bảo đảm`, `Tên bên nhận bảo đảm`. Các cột còn lại không hỗ trợ sắp xếp. Khi Cán bộ click vào tiêu đề một trong 03 cột trên:<br>+ Lần click thứ nhất: Sắp xếp danh sách kết quả theo chiều tăng dần.<br>+ Lần click thứ hai: Sắp xếp danh sách kết quả theo chiều giảm dần.<br>+ Lần click thứ ba: Đưa về trạng thái sắp xếp mặc định ban đầu của hệ thống.<br>+ Giữ nguyên các tiêu chí lọc đang thiết lập và đưa hiển thị về Trang 1. |
| 6 | Click dòng dữ liệu | Row Click | Mở [MH02 - Màn hình Xem chi tiết Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#43233-mh02---man-hinh-xem-chi-tiet-phieu-dang-ky) ở chế độ chỉ đọc, chỉ hiển thị nút "Đóng".<br>- Riêng hồ sơ ở trạng thái "Bị từ chối": màn Xem chi tiết hiển thị thêm Khối Thông tin từ chối theo mô tả tại màn Xem chi tiết đó. |

<a id="ktxl-mh06" name="ktxl-mh06"></a>
<a id="43213-mh02---man-hinh-danh-sach-yeu-cau-cung-cap-thong-tin" name="43213-mh02---man-hinh-danh-sach-yeu-cau-cung-cap-thong-tin"></a>
#### 4.3.2.1.7. MH06 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ chờ nhập liệu

##### 4.3.2.1.7.1. Màn hình

![MH06 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ chờ nhập liệu](images/KTXL_MH06_Yeu_cau_cung_cap_thong_tin_Ho_so_cho_nhap_lieu.png)

##### 4.3.2.1.7.2. Mô tả thông tin trên màn hình

Màn hình mở khi người dùng click menu con "Yêu cầu cung cấp thông tin" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu. Tiêu đề màn hình là "Yêu cầu cung cấp thông tin". Màn hình gồm 05 Tab trạng thái, mỗi Tab mô tả tại một màn hình từ MH06 đến MH10; tài liệu này là Tab "Hồ sơ chờ nhập liệu".

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp thông tin của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Mã hồ sơ giấy, không phân biệt hoa thường, tự động trim space. |
| Số đơn giấy | String(50) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Số đơn giấy ghi nhận tại bước tiếp nhận. |
| Người yêu cầu | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng, không phân biệt hoa thường. |
| Tiêu chí tra cứu | Enum(String(50)) | Không | "Tất cả" | - Control UI: Dropdown list.<br>Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Trạng thái lệ phí | Enum(String(50)) | Không | "Tất cả" | - Control UI: Dropdown list.<br>Gồm:<br>+ Tất cả<br>+ Đã thu<br>+ Miễn phí |
| Trạng thái hồ sơ | Enum(String(50)) | Không | Tất cả | Control UI: Combobox, thuộc Bộ lọc tìm kiếm.<br>Gồm:<br>- Tất cả<br>- Chờ giải quyết<br>- Bị trả lại<br>- Lọc chính xác theo trạng thái hồ sơ. |
| Cán bộ tiếp nhận | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Họ và tên Cán bộ tiếp nhận. |
| Từ ngày tiếp nhận | Date | Không | Ngày 01 của tháng hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Tuân thủ [BR-VAL-007]. |
| Đến ngày tiếp nhận | Date | Không | Ngày hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Tuân thủ [BR-VAL-007]. |
| Tìm kiếm | - | Không | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Xóa bộ lọc | - | Không | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Có | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị hồ sơ giấy có Loại đăng ký là "Yêu cầu cung cấp thông tin", trạng thái "Chờ giải quyết" hoặc "Bị trả lại" và Trạng thái lệ phí là "Đã thu" hoặc "Miễn phí" theo [BR-UCPS-001].<br>- Chỉ hiển thị hồ sơ trong phạm vi đơn vị của Cán bộ đăng nhập.<br>- Sắp xếp mặc định theo Ngày tiếp nhận giảm dần.<br>- Phân trang 20 bản ghi/trang.<br>- Trạng thái không có dữ liệu: hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Có | Theo trang | Số thứ tự dòng trên trang kết quả. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Chỉ đọc. |
| Số đơn giấy | String(50) | Có | Theo hồ sơ tiếp nhận | Chỉ đọc. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ tiếp nhận | Tên cá nhân/tổ chức yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | - | Lấy theo dữ liệu bản ghi | Control UI: Label, chỉ đọc.<br>- Nếu `Loại khách hàng` là "Có tài khoản trực tuyến": Thì hiển thị Mã khách hàng đã nhập theo dữ liệu đã nhập.<br>* Nếu `Loại khách hàng` là "Khách hàng vãng lai": thì hiển thị "Vãng lai" |
| Ngày tiếp nhận | Datetime | Có | Theo hồ sơ tiếp nhận | Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái lệ phí | Enum(String(50)) | Có | Theo thông tin thu phí | - Control UI: Label dạng nhãn trạng thái (Badge).<br>Gồm:<br>+ Đã thu<br>+ Miễn phí |
| Số tiền đã thu (VNĐ) | Decimal(18,0) | Có | Theo thông tin thu phí | Hiển thị số tiền đã thu (VNĐ); trường hợp miễn phí hiển thị "Miễn phí". |
| Trạng thái hồ sơ | Enum(String(50)) | Có | Theo hồ sơ | - Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị theo dữ liệu bản ghi: "Chờ giải quyết" hoặc "Bị trả lại". |
| Cán bộ tiếp nhận | String(255) | Có | Theo hồ sơ tiếp nhận | Họ và tên Cán bộ đã tiếp nhận hồ sơ giấy. |
| Thao tác | - | - | - | Control UI: Icon trên dòng dữ liệu.<br>- Hiển thị theo trạng thái của hồ sơ trên dòng:<br>+ Hồ sơ "Chờ giải quyết": Tạo hồ sơ.<br>+ Hồ sơ "Bị trả lại": Cập nhật.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp thông tin" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp thông tin" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Khoảng ngày không hợp lệ): "Từ ngày tiếp nhận" lớn hơn "Đến ngày tiếp nhận". Vi phạm [BR-VAL-007], hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về): Hệ thống hiển thị:<br>+ Bảng kết quả: 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ chờ nhập liệu theo điều kiện lọc và phạm vi quyền dữ liệu của Cán bộ, hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ nhập liệu. |
| 4 | Click dòng dữ liệu | Row Click | TH1 (Hồ sơ ở trạng thái "Chờ giải quyết"): Hệ thống mở [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432193-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu).<br><br>TH2 (Hồ sơ ở trạng thái "Bị trả lại"): Hệ thống mở [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin](#ktxl-mh17) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; nút trên màn Xem chi tiết hiển thị theo nhóm chức năng "Nếu mở từ: Tab Hồ sơ chờ nhập liệu (hồ sơ Bị trả lại)" của MH17. |
| 5 | Tạo hồ sơ | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Chờ giải quyết". TH1 (Hồ sơ không còn đủ điều kiện nhập liệu): Hồ sơ không còn ở trạng thái "Chờ giải quyết" hoặc `Trạng thái lệ phí` không còn là "Đã thu"/"Miễn phí". Vi phạm [BR-CCTT-008], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở màn hình nhập liệu.<br><br>TH Hợp lệ: Hệ thống mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin). |
| 6 | Cập nhật | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Bị trả lại". Hệ thống thực hiện:<br>+ Mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin).<br>+ Điền sẵn toàn bộ dữ liệu của hồ sơ theo bản ghi đã chọn trên danh sách lên màn Nhập liệu để người dùng cập nhật lại thông tin.<br>+ Tải sẵn dữ liệu tra cứu đã lưu ở lần xử lý trước, người dùng không phải click "Tra cứu" lại; nếu người dùng sửa dữ liệu tra cứu thì click "Tra cứu" để lấy kết quả mới.<br>+ Hiển thị thêm Khối Lý do bị trả lại ngay dưới Khối Thông tin tiếp nhận và thu phí: khối thu gọn/mở rộng (Accordion) viền đỏ, chỉ đọc, mặc định mở rộng; liệt kê các lần hồ sơ bị trả lại theo Thời điểm trả lại giảm dần, mỗi lần gồm Lý do trả lại (chữ màu đỏ), Người trả lại, Thời điểm trả lại (dd/mm/yyyy hh:mm) và Thời điểm trình ký lại (chỉ hiển thị khi hồ sơ đã được trình ký lại sau lần trả lại đó).<br>+ Hiển thị ngay Chi tiết kết quả tra cứu đã lưu cùng nút "Duyệt chờ ký", "Trình ký".<br>+ Sau khi cập nhật, người dùng trình ký lại theo chức năng tại màn Nhập liệu. |

<a id="ktxl-mh07" name="ktxl-mh07"></a>
#### 4.3.2.1.8. MH07 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ chờ duyệt

##### 4.3.2.1.8.1. Màn hình

![MH07 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ chờ duyệt](images/KTXL_MH07_Yeu_cau_cung_cap_thong_tin_Ho_so_cho_duyet.png)

##### 4.3.2.1.8.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ chờ duyệt" tại màn hình "Yêu cầu cung cấp thông tin" (menu con "Yêu cầu cung cấp thông tin" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu). Đây là Tab mở mặc định khi người dùng click menu con.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ chờ duyệt`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp thông tin của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ CCTT...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Cán bộ xử lý | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Chọn Cán bộ xử lý hồ sơ hoặc chọn "Tất cả".<br>- Danh sách lấy theo cán bộ thuộc phạm vi Trung tâm đăng ký của người dùng đăng nhập. |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp thông tin ở trạng thái "Chờ duyệt", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu cung cấp thông tin. |
| Địa chỉ | Text(500) | Không | Theo hồ sơ | Control UI: Label.<br>- Địa chỉ của Người yêu cầu theo thông tin Khách hàng đã gửi trong hồ sơ. |
| Tiêu chí yêu cầu | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi |
| Dữ liệu đã nhập | Text(1000) | Có | Theo hồ sơ | Control UI: Label.<br>- Tóm tắt dữ liệu Khách hàng đã gửi theo tiêu chí yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị nguồn tiếp nhận của hồ sơ. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| Thao tác | - | - | - | Control UI: Nhóm nút thao tác trên dòng.<br>Gồm:<br>+ Duyệt<br>+ Trình ký<br>+ Từ chối |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp thông tin" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp thông tin" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo bộ lọc, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 4 | Click dòng dữ liệu | Row Click | Mở [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin](#ktxl-mh17) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; nút trên màn Xem chi tiết hiển thị theo nhóm chức năng "Nếu mở từ: Tab Hồ sơ chờ duyệt" của MH17. |
| 5 | Duyệt | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Quy định chỉ được duyệt hồ sơ đang ở trạng thái "Chờ duyệt". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không thực hiện duyệt.<br><br>TH2 (Chưa có kết quả tra cứu): Hồ sơ chưa có kết quả tra cứu đã lưu và Hệ thống tra cứu lại không thành công. Hệ thống hiển thị [MSG-ERR-CCTT-005] dạng Toast. Không thực hiện duyệt.<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>+ Cập nhật hồ sơ sang trạng thái "Duyệt chờ ký", giữ nguyên kết quả tra cứu đã lưu.<br>+ Ghi nhận Cán bộ duyệt (là Cán bộ xử lý nếu hồ sơ chưa có Cán bộ xử lý), thời điểm duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-CCTT-005] và tải lại danh sách. |
| 6 | Trình ký | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup trình ký.<br><br>TH Hợp lệ: hệ thống thực hiện:<br>- Tự động sinh file PDF dự thảo kết quả cung cấp thông tin theo [4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin).<br>- Mở [MH04 - Popup Trình ký kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin). |
| 7 | Từ chối | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Quy định chỉ được từ chối hồ sơ đang ở trạng thái "Chờ duyệt". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup từ chối.<br><br>TH Hợp lệ: Mở [MH05 - Popup Từ chối yêu cầu cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin). |

<a id="ktxl-mh08" name="ktxl-mh08"></a>
#### 4.3.2.1.9. MH08 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ duyệt chờ ký

##### 4.3.2.1.9.1. Màn hình

![MH08 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ duyệt chờ ký](images/KTXL_MH08_Yeu_cau_cung_cap_thong_tin_Ho_so_duyet_cho_ky.png)

##### 4.3.2.1.9.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ duyệt chờ ký" tại màn hình "Yêu cầu cung cấp thông tin" (menu con "Yêu cầu cung cấp thông tin" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ duyệt chờ ký`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp thông tin của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ CCTT...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Cán bộ xử lý | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Chọn Cán bộ xử lý hồ sơ hoặc chọn "Tất cả".<br>- Danh sách lấy theo cán bộ thuộc phạm vi Trung tâm đăng ký của người dùng đăng nhập. |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp thông tin ở trạng thái "Duyệt chờ ký", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu cung cấp thông tin. |
| Địa chỉ | Text(500) | Không | Theo hồ sơ | Control UI: Label.<br>- Địa chỉ của Người yêu cầu theo thông tin Khách hàng đã gửi trong hồ sơ. |
| Tiêu chí yêu cầu | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi |
| Dữ liệu đã nhập | Text(1000) | Có | Theo hồ sơ | Control UI: Label.<br>- Tóm tắt dữ liệu Khách hàng đã gửi theo tiêu chí yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị nguồn tiếp nhận của hồ sơ. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| Thao tác | - | - | - | Control UI: Nhóm nút thao tác trên dòng.<br>Gồm:<br>+ Trình ký<br>+ Hủy duyệt<br>+ Từ chối<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp thông tin" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp thông tin" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.9.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo bộ lọc, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 4 | Click dòng dữ liệu | Row Click | Mở [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin](#ktxl-mh17) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; nút trên màn Xem chi tiết hiển thị theo nhóm chức năng "Nếu mở từ: Tab Hồ sơ duyệt chờ ký" của MH17. |
| 5 | Trình ký | Icon trên dòng | Hệ thống thực hiện:<br>- Tự động sinh file PDF dự thảo kết quả cung cấp thông tin theo [4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin).<br>- Mở [MH04 - Popup Trình ký kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin). |
| 6 | Hủy duyệt | Icon trên dòng | Hệ thống thực hiện:<br>+ Chuyển hồ sơ từ trạng thái "Duyệt chờ ký" về "Chờ duyệt".<br>+ Ghi nhận người hủy duyệt, thời điểm hủy duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-DK-KT-004] và tải lại danh sách. |
| 7 | Từ chối | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Duyệt chờ ký"): Quy định chỉ được từ chối hồ sơ đang ở trạng thái "Duyệt chờ ký". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup từ chối.<br><br>TH Hợp lệ: Mở [MH05 - Popup Từ chối yêu cầu cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin). |

<a id="ktxl-mh09" name="ktxl-mh09"></a>
#### 4.3.2.1.10. MH09 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ đang chờ ký

##### 4.3.2.1.10.1. Màn hình

![MH09 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ đang chờ ký](images/KTXL_MH09_Yeu_cau_cung_cap_thong_tin_Ho_so_dang_cho_ky.png)

##### 4.3.2.1.10.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ đang chờ ký" tại màn hình "Yêu cầu cung cấp thông tin" (menu con "Yêu cầu cung cấp thông tin" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ đang chờ ký`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp thông tin của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ CCTT...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Cán bộ xử lý | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Chọn Cán bộ xử lý hồ sơ hoặc chọn "Tất cả".<br>- Danh sách lấy theo cán bộ thuộc phạm vi Trung tâm đăng ký của người dùng đăng nhập. |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Không hiển thị cột Thao tác; người dùng chỉ được xem, click dòng để xem chi tiết.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp thông tin ở trạng thái "Chờ ký", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu cung cấp thông tin. |
| Địa chỉ | Text(500) | Không | Theo hồ sơ | Control UI: Label.<br>- Địa chỉ của Người yêu cầu theo thông tin Khách hàng đã gửi trong hồ sơ. |
| Tiêu chí yêu cầu | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi |
| Dữ liệu đã nhập | Text(1000) | Có | Theo hồ sơ | Control UI: Label.<br>- Tóm tắt dữ liệu Khách hàng đã gửi theo tiêu chí yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị nguồn tiếp nhận của hồ sơ. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp thông tin" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp thông tin" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.10.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo bộ lọc, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 4 | Click dòng dữ liệu | Row Click | Mở [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin](#ktxl-mh17) ở chế độ chỉ đọc, chỉ hiển thị nút "Đóng".<br>- Riêng hồ sơ ở trạng thái "Bị từ chối": màn Xem chi tiết hiển thị thêm Khối Thông tin từ chối. |

<a id="ktxl-mh10" name="ktxl-mh10"></a>
#### 4.3.2.1.11. MH10 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ đã xử lý

##### 4.3.2.1.11.1. Màn hình

![MH10 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ đã xử lý](images/KTXL_MH10_Yeu_cau_cung_cap_thong_tin_Ho_so_da_xu_ly.png)

##### 4.3.2.1.11.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ đã xử lý" tại màn hình "Yêu cầu cung cấp thông tin" (menu con "Yêu cầu cung cấp thông tin" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ đã xử lý`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp thông tin của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ CCTT...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Cán bộ xử lý | Enum(String(255)) | Không | Tất cả | Control UI: Combobox.<br>- Chọn Cán bộ xử lý hồ sơ hoặc chọn "Tất cả".<br>- Danh sách lấy theo cán bộ thuộc phạm vi Trung tâm đăng ký của người dùng đăng nhập. |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Trạng thái xử lý | Enum(String(50)) | Không | Tất cả | Control UI: Combobox, thuộc Bộ lọc tìm kiếm.<br>Gồm:<br>- Tất cả<br>- Hoàn thành<br>- Bị từ chối |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Không hiển thị cột Thao tác; người dùng chỉ được xem, click dòng để xem chi tiết.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp thông tin ở trạng thái "Hoàn thành" hoặc "Bị từ chối", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu cung cấp thông tin. |
| Địa chỉ | Text(500) | Không | Theo hồ sơ | Control UI: Label.<br>- Địa chỉ của Người yêu cầu theo thông tin Khách hàng đã gửi trong hồ sơ. |
| Tiêu chí yêu cầu | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị theo dữ liệu bản ghi |
| Dữ liệu đã nhập | Text(1000) | Có | Theo hồ sơ | Control UI: Label.<br>- Tóm tắt dữ liệu Khách hàng đã gửi theo tiêu chí yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label.<br>- Hiển thị nguồn tiếp nhận của hồ sơ. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp thông tin" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp thông tin" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.11.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo bộ lọc, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 4 | Click dòng dữ liệu | Row Click | Mở [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin](#ktxl-mh17) ở chế độ chỉ đọc, chỉ hiển thị nút "Đóng".<br>- Riêng hồ sơ ở trạng thái "Bị từ chối": màn Xem chi tiết hiển thị thêm Khối Thông tin từ chối. |

<a id="ktxl-mh11" name="ktxl-mh11"></a>
<a id="43214-mh03---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao" name="43214-mh03---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao"></a>
#### 4.3.2.1.12. MH11 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ chờ nhập liệu

##### 4.3.2.1.12.1. Màn hình

![MH11 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ chờ nhập liệu](images/KTXL_MH11_Yeu_cau_cung_cap_ban_sao_Ho_so_cho_nhap_lieu.png)

##### 4.3.2.1.12.2. Mô tả thông tin trên màn hình

Màn hình mở khi người dùng click menu con "Yêu cầu cung cấp bản sao" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu. Tiêu đề màn hình là "Yêu cầu cung cấp bản sao". Màn hình gồm 05 Tab trạng thái, mỗi Tab mô tả tại một màn hình từ MH11 đến MH15; tài liệu này là Tab "Hồ sơ chờ nhập liệu".

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp bản sao của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Mã hồ sơ giấy, không phân biệt hoa thường, tự động trim space. |
| Số đơn giấy | String(50) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Số đơn giấy ghi nhận tại bước tiếp nhận. |
| Người yêu cầu | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng, không phân biệt hoa thường. |
| Loại cung cấp bản sao | Enum(String(50)) | Không | "Tất cả" | - Control UI: Dropdown list.<br>Gồm:<br>+ Tất cả<br>+ Bản sao điện tử<br>+ Bản sao giấy |
| Trạng thái hồ sơ | Enum(String(50)) | Không | Tất cả | Control UI: Combobox, thuộc Bộ lọc tìm kiếm.<br>Gồm:<br>- Tất cả<br>- Chờ giải quyết<br>- Bị trả lại<br>- Lọc chính xác theo trạng thái hồ sơ. |
| Cán bộ tiếp nhận | String(255) | Không | Trống | - Control UI: Textbox.<br>- Tìm kiếm gần đúng theo Họ và tên Cán bộ tiếp nhận. |
| Từ ngày tiếp nhận | Date | Không | Ngày 01 của tháng hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Tuân thủ [BR-VAL-007]. |
| Đến ngày tiếp nhận | Date | Không | Ngày hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Tuân thủ [BR-VAL-007]. |
| Tìm kiếm | - | Không | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Xóa bộ lọc | - | Không | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Có | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị hồ sơ giấy có Loại đăng ký thuộc nhóm Yêu cầu cung cấp bản sao, trạng thái "Chờ giải quyết" hoặc "Bị trả lại" và Trạng thái lệ phí là "Đã thu" hoặc "Miễn phí".<br>- Chỉ hiển thị hồ sơ trong phạm vi đơn vị của Cán bộ đăng nhập.<br>- Sắp xếp mặc định theo Ngày tiếp nhận giảm dần.<br>- Phân trang 20 bản ghi/trang.<br>- Trạng thái không có dữ liệu: hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Có | Theo trang | Số thứ tự dòng trên trang kết quả. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Chỉ đọc. |
| Số đơn giấy | String(50) | Có | Theo hồ sơ tiếp nhận | Chỉ đọc. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ tiếp nhận | Tên cá nhân/tổ chức yêu cầu cấp bản sao. |
| Loại đăng ký | Enum(String(100)) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label. <br>- Theo thông tin bản ghi |
| Loại cung cấp bản sao | Enum(String(50)) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label dạng nhãn (Badge).<br>- Theo thông tin bản ghi.<br>Gồm:<br>+ Bản sao điện tử<br>+ Bản sao giấy |
| Số lượng bản sao | Integer(10) | Tùy điều kiện | Theo hồ sơ tiếp nhận | Chỉ hiển thị số lượng khi Loại cung cấp bản sao là "Bản sao giấy"; trường hợp "Bản sao điện tử" hiển thị dấu `-`. |
| Ngày tiếp nhận | Datetime | Có | Theo hồ sơ tiếp nhận | Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái lệ phí | Enum(String(50)) | Có | Theo thông tin thu phí | - Control UI: Label dạng nhãn trạng thái (Badge).<br>Gồm:<br>+ Đã thu<br>+ Miễn phí |
| Số tiền đã thu (VNĐ) | Decimal(18,0) | Có | Theo thông tin thu phí | Hiển thị số tiền đã thu (VNĐ); trường hợp miễn phí hiển thị "Miễn phí". |
| Trạng thái hồ sơ | Enum(String(50)) | Có | Theo hồ sơ | - Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị theo dữ liệu bản ghi: "Chờ giải quyết" hoặc "Bị trả lại". |
| Cán bộ tiếp nhận | String(255) | Có | Control UI: Label <br>- Theo hồ sơ tiếp nhận | Họ và tên Cán bộ đã tiếp nhận hồ sơ giấy. |
| Thao tác | - | - | - | Control UI: Nút trên dòng dữ liệu.<br>- Hiển thị theo trạng thái của hồ sơ trên dòng:<br>+ Hồ sơ "Chờ giải quyết": Tạo hồ sơ, Từ chối.<br>+ Hồ sơ "Bị trả lại": Cập nhật.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp bản sao" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp bản sao" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.12.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Khoảng ngày không hợp lệ): "Từ ngày tiếp nhận" lớn hơn "Đến ngày tiếp nhận". Vi phạm [BR-VAL-007], hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm. |
|  |  |  | TH2 (Không có dữ liệu trả về): Hệ thống hiển thị:<br>+ Bảng kết quả: 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ (Disabled). |
|  |  |  | TH Hợp lệ: Hệ thống tìm kiếm hồ sơ chờ nhập liệu theo điều kiện lọc và phạm vi quyền dữ liệu của Cán bộ, hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ nhập liệu. |
| 4 | Click dòng dữ liệu | Row Click | TH1 (Hồ sơ ở trạng thái "Chờ giải quyết"): Hệ thống mở [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432183-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu).<br><br>TH2 (Hồ sơ ở trạng thái "Bị trả lại"): Hệ thống mở [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao](#ktxl-mh16) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; nút trên màn Xem chi tiết hiển thị theo nhóm chức năng "Nếu mở từ: Tab Hồ sơ chờ nhập liệu (hồ sơ Bị trả lại)" của MH16. |
| 5 | Tạo hồ sơ | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Chờ giải quyết". TH1 (Hồ sơ không còn đủ điều kiện nhập liệu): Hồ sơ không còn ở trạng thái "Chờ giải quyết" hoặc `Trạng thái lệ phí` không còn là "Đã thu"/"Miễn phí". Vi phạm [BR-BS-008], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở màn hình nhập liệu. |
|  |  |  | TH Hợp lệ: Hệ thống mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432184-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-ban-sao). |
| 6 | Từ chối | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Chờ giải quyết". Hiển thị trên dòng dữ liệu tại cột Thao tác, theo quyền của Cán bộ giải quyết. |
|  |  |  | TH1 (Hồ sơ không còn đủ điều kiện xử lý): Hồ sơ không còn ở trạng thái "Chờ giải quyết". Vi phạm [BR-BS-007], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở popup từ chối. |
|  |  |  | TH2 (Bỏ trống Lý do từ chối): Vi phạm [BR-VAL-001]. Hệ thống tô viền đỏ ô trống và hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô nhập. Không thực hiện từ chối. |
|  |  |  | TH3 (File căn cứ không hợp lệ): File không đúng định dạng `.pdf` hoặc vượt quá 20MB. Vi phạm [BR-FILE-010], hiển thị [MSG-ERR-FILE-001] (sai định dạng) hoặc [MSG-ERR-FILE-002] (vượt quá 20MB) dạng Inline dưới ô đính kèm. Không thực hiện từ chối. |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>- Mở popup Từ chối hồ sơ gồm:<br>+ `Lý do từ chối`: Control UI Textarea, Text(2000), bắt buộc nhập theo [BR-DK-025].<br>+ `File căn cứ`: Control UI Bảng Tài liệu đính kèm chuẩn, tiêu đề khối "File căn cứ" có icon kẹp giấy, không bắt buộc. Bảng gồm 04 cột STT, Tên tài liệu, văn bản (Textbox, Text(500), để trống khi tải tệp thì tự điền theo tên tệp bỏ phần mở rộng), File đính kèm (nút "Tải file"; đã tải thì hiển thị icon loại tệp, tên tệp, dung lượng), Thao tác (icon Xem file, Xóa); dưới bảng có nút "Thêm tài liệu". Cho phép đính kèm tối đa 01 file định dạng `.pdf`, dung lượng tối đa 20MB theo [BR-FILE-010]; bấm "Thêm tài liệu" khi đã có 01 dòng thì hiển thị "Chỉ được đính kèm 01 tệp File căn cứ." dạng Inline dưới bảng. Dòng có Tên tài liệu, văn bản nhưng chưa có tệp (hoặc ngược lại) thì khi Xác nhận hệ thống tô viền đỏ ô thiếu, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô đó và không thực hiện từ chối.<br>+ 02 nút "Xác nhận" và "Hủy".<br>- Chọn "Hủy": đóng popup, giữ nguyên trạng thái hồ sơ.<br>- Chọn "Xác nhận": hiển thị thông báo xác nhận [MSG-CFM-BS-001]. Sau khi Cán bộ đồng ý, hệ thống lưu Lý do từ chối và File căn cứ, ghi nhận Cán bộ từ chối và thời điểm từ chối, chuyển hồ sơ sang trạng thái "Bị từ chối", loại hồ sơ khỏi danh sách chờ nhập liệu và hiển thị [MSG-SUC-BS-004]. |
| 7 | Cập nhật | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Bị trả lại". Hệ thống thực hiện:<br>+ Mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432184-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-ban-sao).<br>+ Điền sẵn toàn bộ dữ liệu của hồ sơ theo bản ghi đã chọn trên danh sách lên màn Nhập liệu để người dùng cập nhật lại thông tin.<br>+ Tải sẵn dữ liệu tra cứu đã lưu ở lần xử lý trước, người dùng không phải click "Tra cứu" lại; nếu người dùng sửa dữ liệu tra cứu thì click "Tra cứu" để lấy kết quả mới.<br>+ Hiển thị thêm Khối Lý do bị trả lại ngay dưới Khối Thông tin tiếp nhận và thu phí: khối thu gọn/mở rộng (Accordion) viền đỏ, chỉ đọc, mặc định mở rộng; liệt kê các lần hồ sơ bị trả lại theo Thời điểm trả lại giảm dần, mỗi lần gồm Lý do trả lại (chữ màu đỏ), Người trả lại, Thời điểm trả lại (dd/mm/yyyy hh:mm) và Thời điểm trình ký lại (chỉ hiển thị khi hồ sơ đã được trình ký lại sau lần trả lại đó).<br>+ Hiển thị ngay Cấu trúc chi tiết hồ sơ gốc đã lưu cùng nút "Duyệt chờ ký", "Trình ký".<br>+ Sau khi cập nhật, người dùng trình ký lại theo chức năng tại màn Nhập liệu. |

<a id="ktxl-mh12" name="ktxl-mh12"></a>
#### 4.3.2.1.13. MH12 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ chờ duyệt

##### 4.3.2.1.13.1. Màn hình

![MH12 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ chờ duyệt](images/KTXL_MH12_Yeu_cau_cung_cap_ban_sao_Ho_so_cho_duyet.png)

##### 4.3.2.1.13.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ chờ duyệt" tại màn hình "Yêu cầu cung cấp bản sao" (menu con "Yêu cầu cung cấp bản sao" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu). Đây là Tab mở mặc định khi người dùng click menu con.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ chờ duyệt`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp bản sao của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Người yêu cầu | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên người yêu cầu...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường theo tên cá nhân/tổ chức yêu cầu. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, tự động trim space theo Số đăng ký của hồ sơ gốc gắn với yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Bản sao điện tử<br>+ Bản sao giấy |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp bản sao ở trạng thái "Chờ duyệt", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu. |
| Số đăng ký | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Số đăng ký của hồ sơ gốc Khách hàng đã nhập khi gửi yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label. |
| Số lượng bản sao | Integer(10) | Tùy điều kiện | Theo hồ sơ | Control UI: Label.<br>- Chỉ hiển thị giá trị khi Loại cung cấp bản sao là "Bản sao giấy"; nếu là "Bản sao điện tử", hiển thị `"—"`. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| Thao tác | - | - | - | Control UI: Nhóm nút thao tác trên dòng.<br>Gồm:<br>+ Duyệt<br>+ Trình ký<br>+ Từ chối |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp bản sao" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp bản sao" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.13.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo các tiêu chí lọc đã nhập, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 4 | Duyệt | Icon trên dòng | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-DK-005] dạng Toast. Không thực hiện duyệt.<br><br>TH2 (Không tìm thấy hồ sơ gốc): Kết quả tra cứu đã lưu không có hồ sơ gốc theo Số đăng ký. Vi phạm [BR-BS-012], hiển thị [MSG-ERR-BS-010] dạng Toast. Không thực hiện duyệt.<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>+ Cập nhật hồ sơ sang trạng thái "Duyệt chờ ký", giữ nguyên kết quả tra cứu hồ sơ gốc đã lưu.<br>+ Ghi nhận Cán bộ duyệt, thời điểm duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-BS-001] và tải lại danh sách. |
| 5 | Trình ký | Icon trên dòng | TH1 (Không tìm thấy hồ sơ gốc): Vi phạm [BR-BS-012], hiển thị [MSG-ERR-BS-010] dạng Toast. Không mở popup trình ký.<br><br>TH Hợp lệ: khi bấm, hệ thống phân biệt mở popup theo Loại cung cấp bản sao của hồ sơ:<br>+ **Nếu Loại cung cấp bản sao là "Bản sao điện tử"**: Hệ thống tự động trích xuất dữ liệu hồ sơ gốc theo Số đăng ký, tự động sinh file PDF dự thảo Bản sao điện tử văn bản chứng nhận đăng ký biện pháp bảo đảm (có watermark "DỰ THẢO" in chéo) theo đúng [Quy tắc sinh file PDF và Bảng Ánh xạ ra PDF Bản sao điện tử để Lãnh đạo ký sao điện tử - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432186-quy-tac-sinh-file-pdf-va-bang-anh-xa-ra-pdf-ban-sao-dien-tu-de-lanh-dao-ky-sao-dien-tu) và mở [MH03a - Popup Trình ký bản sao điện tử](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432541-mh03a---popup-trinh-ky-ban-sao-dien-tu).<br>+ **Nếu Loại cung cấp bản sao là "Bản sao giấy"**: Hệ thống không sinh file PDF và mở [MH03b - Popup Trình ký bản sao giấy](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432542-mh03b---popup-trinh-ky-ban-sao-giay). |
| 6 | Từ chối | Icon trên dòng | Mở [MH04 - Popup Từ chối yêu cầu cung cấp bản sao](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao). |
| 7 | Click dòng dữ liệu | Row Click | Mở [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao](#ktxl-mh16) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; nút trên màn Xem chi tiết hiển thị theo nhóm chức năng "Nếu mở từ: Tab Hồ sơ chờ duyệt" của MH16. |

<a id="ktxl-mh13" name="ktxl-mh13"></a>
#### 4.3.2.1.14. MH13 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ duyệt chờ ký

##### 4.3.2.1.14.1. Màn hình

![MH13 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ duyệt chờ ký](images/KTXL_MH13_Yeu_cau_cung_cap_ban_sao_Ho_so_duyet_cho_ky.png)

##### 4.3.2.1.14.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ duyệt chờ ký" tại màn hình "Yêu cầu cung cấp bản sao" (menu con "Yêu cầu cung cấp bản sao" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ duyệt chờ ký`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp bản sao của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Người yêu cầu | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên người yêu cầu...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường theo tên cá nhân/tổ chức yêu cầu. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, tự động trim space theo Số đăng ký của hồ sơ gốc gắn với yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Bản sao điện tử<br>+ Bản sao giấy |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp bản sao ở trạng thái "Duyệt chờ ký", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu. |
| Số đăng ký | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Số đăng ký của hồ sơ gốc Khách hàng đã nhập khi gửi yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label. |
| Số lượng bản sao | Integer(10) | Tùy điều kiện | Theo hồ sơ | Control UI: Label.<br>- Chỉ hiển thị giá trị khi Loại cung cấp bản sao là "Bản sao giấy"; nếu là "Bản sao điện tử", hiển thị `"—"`. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| Thao tác | - | - | - | Control UI: Nhóm nút thao tác trên dòng.<br>Gồm:<br>+ Trình ký<br>+ Hủy duyệt<br>+ Từ chối<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp bản sao" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp bản sao" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.14.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo các tiêu chí lọc đã nhập, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 4 | Click dòng dữ liệu | Row Click | Mở [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao](#ktxl-mh16) ở chế độ chỉ đọc, hiển thị ngay dữ liệu và kết quả tra cứu đã lưu, không tra cứu lại; nút trên màn Xem chi tiết hiển thị theo nhóm chức năng "Nếu mở từ: Tab Hồ sơ duyệt chờ ký" của MH16. |
| 5 | Trình ký | Icon trên dòng | Khi bấm, hệ thống phân biệt mở popup theo Loại cung cấp bản sao của hồ sơ:<br>+ **Nếu Loại cung cấp bản sao là "Bản sao điện tử"**: Hệ thống tự động trích xuất dữ liệu hồ sơ gốc theo Số đăng ký, tự động sinh file PDF dự thảo Bản sao điện tử văn bản chứng nhận đăng ký biện pháp bảo đảm (có watermark "DỰ THẢO" in chéo) theo đúng [Quy tắc sinh file PDF và Bảng Ánh xạ ra PDF Bản sao điện tử để Lãnh đạo ký sao điện tử - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432186-quy-tac-sinh-file-pdf-va-bang-anh-xa-ra-pdf-ban-sao-dien-tu-de-lanh-dao-ky-sao-dien-tu) và mở [MH03a - Popup Trình ký bản sao điện tử](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432541-mh03a---popup-trinh-ky-ban-sao-dien-tu).<br>+ **Nếu Loại cung cấp bản sao là "Bản sao giấy"**: Hệ thống không sinh file PDF và mở [MH03b - Popup Trình ký bản sao giấy](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432542-mh03b---popup-trinh-ky-ban-sao-giay). |
| 6 | Hủy duyệt | Icon trên dòng | Hệ thống thực hiện:<br>+ Chuyển hồ sơ từ trạng thái "Duyệt chờ ký" về "Chờ duyệt".<br>+ Ghi nhận người hủy duyệt, thời điểm hủy duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-DK-KT-004] và tải lại danh sách. |
| 7 | Từ chối | Icon trên dòng | Mở [MH04 - Popup Từ chối yêu cầu cung cấp bản sao](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao). |

<a id="ktxl-mh14" name="ktxl-mh14"></a>
#### 4.3.2.1.15. MH14 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ đang chờ ký

##### 4.3.2.1.15.1. Màn hình

![MH14 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ đang chờ ký](images/KTXL_MH14_Yeu_cau_cung_cap_ban_sao_Ho_so_dang_cho_ky.png)

##### 4.3.2.1.15.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ đang chờ ký" tại màn hình "Yêu cầu cung cấp bản sao" (menu con "Yêu cầu cung cấp bản sao" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ đang chờ ký`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp bản sao của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Người yêu cầu | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên người yêu cầu...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường theo tên cá nhân/tổ chức yêu cầu. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, tự động trim space theo Số đăng ký của hồ sơ gốc gắn với yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Bản sao điện tử<br>+ Bản sao giấy |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Không hiển thị cột Thao tác; người dùng chỉ được xem, click dòng để xem chi tiết.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp bản sao ở trạng thái "Chờ ký", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu. |
| Số đăng ký | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Số đăng ký của hồ sơ gốc Khách hàng đã nhập khi gửi yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label. |
| Số lượng bản sao | Integer(10) | Tùy điều kiện | Theo hồ sơ | Control UI: Label.<br>- Chỉ hiển thị giá trị khi Loại cung cấp bản sao là "Bản sao giấy"; nếu là "Bản sao điện tử", hiển thị `"—"`. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp bản sao" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp bản sao" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.15.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo các tiêu chí lọc đã nhập, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 4 | Click dòng dữ liệu | Row Click | Mở [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao](#ktxl-mh16) ở chế độ chỉ đọc, chỉ hiển thị nút "Đóng".<br>- Riêng hồ sơ ở trạng thái "Bị từ chối": màn Xem chi tiết hiển thị thêm Khối Thông tin từ chối. |

<a id="ktxl-mh15" name="ktxl-mh15"></a>
#### 4.3.2.1.16. MH15 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ đã xử lý

##### 4.3.2.1.16.1. Màn hình

![MH15 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ đã xử lý](images/KTXL_MH15_Yeu_cau_cung_cap_ban_sao_Ho_so_da_xu_ly.png)

##### 4.3.2.1.16.2. Mô tả thông tin trên màn hình

Màn hình hiển thị khi người dùng chọn Tab "Hồ sơ đã xử lý" tại màn hình "Yêu cầu cung cấp bản sao" (menu con "Yêu cầu cung cấp bản sao" của menu "Kiểm tra và xử lý hồ sơ" trên Left Menu).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Tab trạng thái** | | | | |
| Tab trạng thái | Enum(String(50)) | Có | Hồ sơ chờ duyệt | Control UI: Tab, kèm badge số lượng hồ sơ.<br>Gồm 05 Tab theo thứ tự:<br>- Hồ sơ chờ nhập liệu<br>- Hồ sơ chờ duyệt<br>- Hồ sơ duyệt chờ ký<br>- Hồ sơ đang chờ ký<br>- Hồ sơ đã xử lý<br>- Trạng thái hồ sơ của từng Tab và Tab mở mặc định theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung).<br>- Tab đang chọn: `Hồ sơ đã xử lý`. |
| Badge Tab trạng thái | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên Tab trạng thái.<br>- Giá trị bằng số hồ sơ Yêu cầu cung cấp bản sao của Tab đó.<br>- Tab "Hồ sơ đã xử lý" không hiển thị badge.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên.<br>- Bố cục chung theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã hồ sơ...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space theo Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Người yêu cầu | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập tên người yêu cầu...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường theo tên cá nhân/tổ chức yêu cầu. |
| Mã khách hàng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập mã khách hàng...".<br>- Tìm kiếm gần đúng theo Mã khách hàng nộp yêu cầu. |
| Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập số đăng ký...".<br>- Tìm kiếm gần đúng, tự động trim space theo Số đăng ký của hồ sơ gốc gắn với yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Bản sao điện tử<br>+ Bản sao giấy |
| Trạng thái xử lý | Enum(String(50)) | Không | Tất cả | Control UI: Combobox, thuộc Bộ lọc tìm kiếm.<br>Gồm:<br>- Tất cả<br>- Hoàn thành<br>- Bị từ chối<br>- Đã duyệt - chờ trả kết quả |
| Từ ngày | Date | Không | Ngày 01 của tháng hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo Thời điểm đăng ký.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Đến ngày phải lớn hơn hoặc bằng Từ ngày. |
| **III. Bảng danh sách hồ sơ** | - | - | - |  |
| Bảng danh sách hồ sơ | Data grid | Không | 20 bản ghi/trang | Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Không hiển thị tiêu đề phía trên bảng.<br>- Chỉ hiển thị hồ sơ Yêu cầu cung cấp bản sao ở trạng thái "Hoàn thành", "Bị từ chối" hoặc "Đã duyệt - chờ trả kết quả", thuộc phạm vi xử lý của Cán bộ.<br>- Sắp xếp mặc định theo Thời điểm đăng ký tăng dần để ưu tiên xử lý hồ sơ đến trước.<br>- Trạng thái không có dữ liệu (Empty State): bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Control UI: Label.<br>- Số thứ tự dòng dữ liệu trên trang hiện tại. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Mã hồ sơ Yêu cầu cung cấp bản sao. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Control UI: Label.<br>- Thời điểm Khách hàng gửi yêu cầu.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Mã khách hàng | String(50) | Không | Theo hồ sơ | Control UI: Label.<br>- Mã khách hàng gắn với tài khoản nộp yêu cầu, nếu có. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Control UI: Label.<br>- Tên cá nhân/tổ chức yêu cầu. |
| Số đăng ký | String(50) | Có | Theo hồ sơ | Control UI: Label.<br>- Số đăng ký của hồ sơ gốc Khách hàng đã nhập khi gửi yêu cầu. |
| Loại cung cấp bản sao | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label. |
| Số lượng bản sao | Integer(10) | Tùy điều kiện | Theo hồ sơ | Control UI: Label.<br>- Chỉ hiển thị giá trị khi Loại cung cấp bản sao là "Bản sao giấy"; nếu là "Bản sao điện tử", hiển thị `"—"`. |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Label dạng nhãn trạng thái (Badge).<br>- Hiển thị trạng thái hiện tại của hồ sơ. |
| Cán bộ xử lý | String(255) | Không | Theo phân công | Control UI: Label.<br>- Hiển thị Cán bộ đang được phân công xử lý, nếu đã có. |
| Thao tác | - | - | - | Control UI: Nút thao tác trên dòng.<br>- Chỉ hiển thị nút "Xác nhận trả kết quả" với hồ sơ Bản sao giấy ở trạng thái "Đã duyệt - chờ trả kết quả".<br>- Danh sách không có hồ sơ nào hiển thị nút này thì không hiển thị cột Thao tác.<br>- Click dòng để xem chi tiết. |
| **IV. Badge trên Left Menu** | | | | |
| Badge menu "Yêu cầu cung cấp bản sao" | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Badge số đếm, chỉ đọc, hiển thị bên phải tên menu con "Yêu cầu cung cấp bản sao" trên Left Menu.<br>- Giá trị bằng tổng badge của 03 Tab "Hồ sơ chờ nhập liệu", "Hồ sơ chờ duyệt", "Hồ sơ duyệt chờ ký" tại màn hình này.<br>- Cách đếm và cách hiển thị theo [Quy tắc chung - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](#ktxl-quy-tac-chung). |

##### 4.3.2.1.16.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Tab trạng thái | Tab | Hệ thống thực hiện:<br>+ Hiển thị Bộ lọc tìm kiếm và Danh sách hồ sơ tương ứng Tab trạng thái đã chọn.<br>+ Đưa bộ lọc về mặc định và phân trang về Trang 1. |
| 2 | Tìm kiếm | Nút | TH1 (Điều kiện ngày không hợp lệ): Từ ngày lớn hơn Đến ngày (quy định: Từ ngày phải nhỏ hơn hoặc bằng Đến ngày). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về):<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ ở trạng thái "Chờ duyệt" theo các tiêu chí lọc đã nhập, trong phạm vi hồ sơ thuộc quyền xử lý của Cán bộ và hiển thị kết quả lên bảng danh sách. |
| 3 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ duyệt. |
| 4 | Click dòng dữ liệu | Row Click | Mở [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao](#ktxl-mh16) ở chế độ chỉ đọc, thanh nút cuối màn hình hiển thị nút "Đóng".<br>- Riêng hồ sơ có Loại cung cấp bản sao là "Bản sao giấy" ở trạng thái "Đã duyệt - chờ trả kết quả": màn Xem chi tiết hiển thị thêm dòng thông báo "Trạng thái hồ sơ: Đã duyệt bản sao giấy, chờ cán bộ thực hiện in ấn và trả kết quả cho người yêu cầu." và nút "Xác nhận trả kết quả" bên trái nút "Đóng". Bấm nút này: hệ thống đóng màn Xem chi tiết và thực hiện chức năng Xác nhận trả kết quả theo [MH05 - Popup Xác nhận trả kết quả bản sao giấy - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43256-mh05---man-hinh-danh-sach-va-xac-nhan-tra-ket-qua-ban-sao-giay).<br>- Riêng hồ sơ ở trạng thái "Bị từ chối": màn Xem chi tiết hiển thị thêm Khối Thông tin từ chối. |
| 5 | Xác nhận trả kết quả | Icon trên dòng | Chỉ hiển thị tại Tab Hồ sơ đã xử lý, với hồ sơ Bản sao giấy ở trạng thái "Đã duyệt - chờ trả kết quả". TH1 (Hồ sơ không còn ở trạng thái "Đã duyệt - chờ trả kết quả"): Quy định chỉ được xác nhận trả kết quả đối với hồ sơ "Bản sao giấy" đang ở trạng thái "Đã duyệt - chờ trả kết quả". Hệ thống hiển thị [MSG-ERR-DK-005] dạng Toast, không cho phép xác nhận.<br><br>TH Hợp lệ: Hệ thống hiển thị popup xác nhận [MSG-CFM-BS-005]:<br>+ Chọn "Đồng ý": Hệ thống lưu người xác nhận, thời điểm trả kết quả, chuyển hồ sơ sang "Hoàn thành" và hiển thị [MSG-SUC-BS-006] dạng Toast.<br>+ Chọn "Hủy bỏ": Đóng popup xác nhận, giữ nguyên trạng thái hồ sơ. |

<a id="43215-mh04---man-hinh-xem-chi-tiet-yeu-cau-cung-cap-ban-sao" name="43215-mh04---man-hinh-xem-chi-tiet-yeu-cau-cung-cap-ban-sao"></a>
<a id="ktxl-mh16" name="ktxl-mh16"></a>
#### 4.3.2.1.17. MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao

##### 4.3.2.1.17.1. Màn hình

![Màn hình Xem chi tiết yêu cầu cung cấp bản sao](images/KTXL_MH16_Xem_chi_tiet_yeu_cau_cung_cap_ban_sao.png)

##### 4.3.2.1.17.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **Thông tin yêu cầu cung cấp bản sao** | - | - | - | Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Số đăng ký | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Loại cung cấp bản sao | - | - | - | Control UI: Label dạng nhãn (Badge), chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Số lượng bản sao | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Loại cung cấp bản sao là "Bản sao giấy". |
| **Lý do bị trả lại** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion) viền đỏ, đặt ngay dưới Khối Thông tin yêu cầu cung cấp bản sao.<br>- Hiển thị khi hồ sơ đang ở trạng thái "Bị trả lại", hoặc hồ sơ đã từng bị trả lại và được Cán bộ cập nhật, trình ký lại (hệ thống giữ lại vết lịch sử các lần trả lại trước đó).<br>- Mặc định mở rộng khi hồ sơ đang ở trạng thái "Bị trả lại"; mặc định thu gọn khi hồ sơ đã được trình ký lại.<br>- Liệt kê lần lượt các lần hồ sơ bị trả lại, sắp xếp theo Thời điểm trả lại giảm dần (lần gần nhất ở trên cùng); mỗi lần trả lại gồm các trường bên dưới.<br>- Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Lý do trả lại | - | - | - | Control UI: Label, chỉ đọc, chữ màu đỏ.<br>- Hiển thị theo dữ liệu bản ghi. |
| Người trả lại | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Thời điểm trả lại | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Thời điểm trình ký lại | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm.<br>- Chỉ hiển thị khi hồ sơ đã được Cán bộ trình ký lại sau lần trả lại đó. |
| **Thông tin từ chối** | - | - | - | Control UI: Khối thông tin viền đỏ, chỉ đọc, đặt ngay dưới Khối Thông tin yêu cầu cung cấp bản sao.<br>- Chỉ hiển thị khi hồ sơ ở trạng thái "Bị từ chối".<br>- Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Lý do từ chối | - | - | - | Control UI: Label, chỉ đọc, chữ màu đỏ.<br>- Hiển thị theo dữ liệu bản ghi. |
| Người từ chối | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Họ tên Cán bộ hoặc Lãnh đạo đã thực hiện từ chối. |
| Thời điểm từ chối | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Lãnh đạo ký văn bản từ chối | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi văn bản từ chối được trình Lãnh đạo ký. |
| Văn bản từ chối đã ký | - | - | - | Control UI: Link "Xem file", chỉ đọc.<br>- Hiển thị file Thông báo/Văn bản từ chối đã được Lãnh đạo ký số.<br>- Chỉ hiển thị khi hồ sơ có văn bản từ chối đã ký. |
| Tài liệu đính kèm lý do từ chối | - | - | - | Control UI: Link "Xem file", chỉ đọc.<br>- Hiển thị tài liệu Cán bộ đính kèm khi từ chối (đối với hồ sơ giấy).<br>- Chỉ hiển thị khi có tài liệu đính kèm. |
| **Kết quả tra cứu** | - | - | - | Control UI: Khối hiển thị nổi bật, chỉ đọc, đặt dưới khối Thông tin yêu cầu cung cấp bản sao (hoặc dưới Lý do bị trả lại / Thông tin từ chối nếu có).<br>- Khối có khung viền riêng; dòng tiêu đề "Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký]" in đậm trên nền màu nhấn để Cán bộ nhận biết ngay hồ sơ gốc cần cấp bản sao.<br>- Hiển thị dữ liệu hồ sơ gốc đã tra cứu theo Số đăng ký tại bước xử lý; hệ thống không tra cứu lại, Cán bộ không phải bấm "Tra cứu".<br>- Gồm lần lượt các thông tin và khối bên dưới: thông tin chung của hồ sơ, Thông tin đăng ký, Bên bảo đảm, Bên nhận bảo đảm, Tài sản bảo đảm. |
| Loại hình giao dịch | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Loại biện pháp | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Loại hợp đồng | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Trường hợp đăng ký | - | - | - | Control UI: Label in đậm, viết hoa, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Trạng thái | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Số hợp đồng | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Ngày có hiệu lực của hợp đồng | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| **Thông tin đăng ký** | - | - | - | |
| Số đăng ký | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Thời điểm đăng ký | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Thời điểm có hiệu lực | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| **Bên bảo đảm** | - | - | - | Control UI: Bảng dữ liệu (Grid), chỉ đọc. |
| Cột: Loại chủ thể | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Cột: Số giấy tờ chứng minh tư cách pháp lý | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Cột: Tên | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Cột: Địa chỉ | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng: "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]. |
| **Bên nhận bảo đảm** | - | - | - | Control UI: Bảng dữ liệu (Grid), chỉ đọc. |
| Cột: Tên | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Cột: Địa chỉ | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng: "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]. |
| **Tài sản bảo đảm** | - | - | - | Hiển thị lần lượt từng tài sản bảo đảm của hồ sơ gốc. |
| Loại tài sản | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Mô tả | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Bảng thông tin Số khung | - | - | - | Control UI: Bảng dữ liệu (Grid), chỉ đọc.<br>- Gồm các cột: Tên phương tiện, Nhãn hiệu, màu sơn, Số khung, Số máy, Biển số.<br>- Hiển thị theo dữ liệu bản ghi. |
| Bảng thông tin Phương tiện | - | - | - | Control UI: Bảng dữ liệu (Grid), chỉ đọc.<br>- Gồm các cột: Tên phương tiện, nhãn hiệu; Tên/Họ tên chủ phương tiện/Chủ sở hữu; Số đăng ký; Cơ quan cấp giấy chứng nhận; Cấp phương tiện.<br>- Hiển thị theo dữ liệu bản ghi. |
| Tên quyền | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Căn cứ phát sinh quyền | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Hàng hóa luân chuyển / Kho hàng | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Giá trị hàng hóa/Tên, loại hàng hóa | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Địa chỉ kho hàng | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Bảng thông tin Thời điểm đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung | - | - | - | Control UI: Bảng dữ liệu (Grid), chỉ đọc.<br>- Gồm các cột: Giờ, Phút, Ngày, Tháng, Năm.<br>- Hiển thị theo dữ liệu bản ghi. |
| **V. Thanh nút chức năng** | - | - | - | Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, luôn hiển thị kể cả khi nội dung ngắn hoặc khi cuộn trang.<br>- Nút hiển thị theo Tab trạng thái đã mở màn hình.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.1.17.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn/Mở rộng Lý do bị trả lại | Click tiêu đề khối | Áp dụng khi Khối II. Lý do bị trả lại được hiển thị.<br>TH1 (Khối đang mở rộng): Hệ thống thu gọn Khối II. Lý do bị trả lại.<br><br>TH2 (Khối đang thu gọn): Hệ thống mở rộng Khối II. Lý do bị trả lại, hiển thị đầy đủ các lần bị trả lại. |
| 2 | Xem file | Link | Áp dụng tại Khối III. Thông tin từ chối. Cho phép xem file tại một tab riêng. |
| **Nếu mở từ: Tab Hồ sơ chờ duyệt** | | | |
| 3 | Duyệt | Nút | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-DK-005] dạng Toast. Không thực hiện duyệt.<br><br>TH2 (Không tìm thấy hồ sơ gốc): Kết quả tra cứu đã lưu không có hồ sơ gốc theo Số đăng ký. Vi phạm [BR-BS-012], hiển thị [MSG-ERR-BS-010] dạng Toast. Không thực hiện duyệt.<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>+ Cập nhật hồ sơ sang trạng thái "Duyệt chờ ký", giữ nguyên kết quả tra cứu hồ sơ gốc đã lưu.<br>+ Ghi nhận Cán bộ duyệt, thời điểm duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-BS-001] đóng màn hình và tải lại danh sách. |
| 4 | Trình ký | Nút | TH1 (Không tìm thấy hồ sơ gốc): Vi phạm [BR-BS-012], hiển thị [MSG-ERR-BS-010] dạng Toast. Không mở popup trình ký.<br><br>TH Hợp lệ: khi bấm, hệ thống phân biệt mở popup theo Loại cung cấp bản sao của hồ sơ:<br>+ **Nếu Loại cung cấp bản sao là "Bản sao điện tử"**: Hệ thống tự động trích xuất dữ liệu hồ sơ gốc theo Số đăng ký, tự động sinh file PDF dự thảo Bản sao điện tử văn bản chứng nhận đăng ký biện pháp bảo đảm (có watermark "DỰ THẢO" in chéo) theo đúng [Quy tắc sinh file PDF và Bảng Ánh xạ ra PDF Bản sao điện tử để Lãnh đạo ký sao điện tử - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432186-quy-tac-sinh-file-pdf-va-bang-anh-xa-ra-pdf-ban-sao-dien-tu-de-lanh-dao-ky-sao-dien-tu) và mở [MH03a - Popup Trình ký bản sao điện tử](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432541-mh03a---popup-trinh-ky-ban-sao-dien-tu).<br>+ **Nếu Loại cung cấp bản sao là "Bản sao giấy"**: Hệ thống không sinh file PDF và mở [MH03b - Popup Trình ký bản sao giấy](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432542-mh03b---popup-trinh-ky-ban-sao-giay). |
| 5 | Từ chối | Nút | Mở [MH04 - Popup Từ chối yêu cầu cung cấp bản sao](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao). |
| 6 | Đóng | Nút | Đóng màn hình, quay về [MH12 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ chờ duyệt](#ktxl-mh12), giữ nguyên bộ lọc. |
| **Nếu mở từ: Tab Hồ sơ duyệt chờ ký** | | | |
| 7 | Trình ký | Nút | Khi bấm, hệ thống phân biệt mở popup theo Loại cung cấp bản sao của hồ sơ:<br>+ **Nếu Loại cung cấp bản sao là "Bản sao điện tử"**: Hệ thống tự động trích xuất dữ liệu hồ sơ gốc theo Số đăng ký, tự động sinh file PDF dự thảo Bản sao điện tử văn bản chứng nhận đăng ký biện pháp bảo đảm (có watermark "DỰ THẢO" in chéo) theo đúng [Quy tắc sinh file PDF và Bảng Ánh xạ ra PDF Bản sao điện tử để Lãnh đạo ký sao điện tử - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432186-quy-tac-sinh-file-pdf-va-bang-anh-xa-ra-pdf-ban-sao-dien-tu-de-lanh-dao-ky-sao-dien-tu) và mở [MH03a - Popup Trình ký bản sao điện tử](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432541-mh03a---popup-trinh-ky-ban-sao-dien-tu).<br>+ **Nếu Loại cung cấp bản sao là "Bản sao giấy"**: Hệ thống không sinh file PDF và mở [MH03b - Popup Trình ký bản sao giấy](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432542-mh03b---popup-trinh-ky-ban-sao-giay). |
| 8 | Hủy duyệt | Nút | Hệ thống thực hiện:<br>+ Chuyển hồ sơ từ trạng thái "Duyệt chờ ký" về "Chờ duyệt".<br>+ Ghi nhận người hủy duyệt, thời điểm hủy duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-DK-KT-004], đóng màn hình và tải lại danh sách. |
| 9 | Từ chối | Nút | Mở [MH04 - Popup Từ chối yêu cầu cung cấp bản sao](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao). |
| 10 | Đóng | Nút | Đóng màn hình, quay về [MH13 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ duyệt chờ ký](#ktxl-mh13), giữ nguyên bộ lọc. |
| **Nếu mở từ: Tab Hồ sơ chờ nhập liệu (hồ sơ Bị trả lại)** | | | |
| 11 | Cập nhật | Nút | Hệ thống thực hiện:<br>+ Mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432184-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-ban-sao).<br>+ Điền sẵn toàn bộ dữ liệu của hồ sơ theo bản ghi đã chọn trên danh sách lên màn Nhập liệu để người dùng cập nhật lại thông tin.<br>+ Tải sẵn dữ liệu tra cứu đã lưu ở lần xử lý trước, người dùng không phải click "Tra cứu" lại; nếu người dùng sửa dữ liệu tra cứu thì click "Tra cứu" để lấy kết quả mới.<br>+ Hiển thị thêm Khối Lý do bị trả lại ngay dưới Khối Thông tin tiếp nhận và thu phí: khối thu gọn/mở rộng (Accordion) viền đỏ, chỉ đọc, mặc định mở rộng; liệt kê các lần hồ sơ bị trả lại theo Thời điểm trả lại giảm dần, mỗi lần gồm Lý do trả lại (chữ màu đỏ), Người trả lại, Thời điểm trả lại (dd/mm/yyyy hh:mm) và Thời điểm trình ký lại (chỉ hiển thị khi hồ sơ đã được trình ký lại sau lần trả lại đó).<br>+ Hiển thị ngay Cấu trúc chi tiết hồ sơ gốc đã lưu cùng nút "Duyệt chờ ký", "Trình ký".<br>+ Sau khi cập nhật, người dùng trình ký lại theo chức năng tại màn Nhập liệu. |
| 12 | Từ chối | Nút | Áp dụng cho hồ sơ đang ở trạng thái "Bị trả lại". |
|  |  |  | TH1 (Hồ sơ không còn đủ điều kiện xử lý): Hồ sơ không còn ở trạng thái "Bị trả lại". Vi phạm [BR-BS-007], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở popup từ chối. |
|  |  |  | TH2 (Bỏ trống Lý do từ chối): Vi phạm [BR-VAL-001]. Hệ thống tô viền đỏ ô trống và hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô nhập. Không thực hiện từ chối. |
|  |  |  | TH3 (File căn cứ không hợp lệ): File không đúng định dạng `.pdf` hoặc vượt quá 20MB. Vi phạm [BR-FILE-010], hiển thị [MSG-ERR-FILE-001] (sai định dạng) hoặc [MSG-ERR-FILE-002] (vượt quá 20MB) dạng Inline dưới ô đính kèm. Không thực hiện từ chối. |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>- Mở popup Từ chối hồ sơ gồm:<br>+ `Lý do từ chối`: Control UI Textarea, Text(2000), bắt buộc nhập theo [BR-DK-025].<br>+ `File căn cứ`: Control UI Bảng Tài liệu đính kèm chuẩn, tiêu đề khối "File căn cứ" có icon kẹp giấy, không bắt buộc. Bảng gồm 04 cột STT, Tên tài liệu, văn bản (Textbox, Text(500), để trống khi tải tệp thì tự điền theo tên tệp bỏ phần mở rộng), File đính kèm (nút "Tải file"; đã tải thì hiển thị icon loại tệp, tên tệp, dung lượng), Thao tác (icon Xem file, Xóa); dưới bảng có nút "Thêm tài liệu". Cho phép đính kèm tối đa 01 file định dạng `.pdf`, dung lượng tối đa 20MB theo [BR-FILE-010]; bấm "Thêm tài liệu" khi đã có 01 dòng thì hiển thị "Chỉ được đính kèm 01 tệp File căn cứ." dạng Inline dưới bảng. Dòng có Tên tài liệu, văn bản nhưng chưa có tệp (hoặc ngược lại) thì khi Xác nhận hệ thống tô viền đỏ ô thiếu, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô đó và không thực hiện từ chối.<br>+ 02 nút "Xác nhận" và "Hủy".<br>- Chọn "Hủy": đóng popup, giữ nguyên trạng thái hồ sơ.<br>- Chọn "Xác nhận": hiển thị thông báo xác nhận [MSG-CFM-BS-001]. Sau khi Cán bộ đồng ý, hệ thống lưu Lý do từ chối và File căn cứ, ghi nhận Cán bộ từ chối và thời điểm từ chối, chuyển hồ sơ sang trạng thái "Bị từ chối", loại hồ sơ khỏi danh sách chờ nhập liệu và hiển thị [MSG-SUC-BS-004]. |
| 13 | Đóng | Nút | Đóng màn hình, quay về [MH11 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ chờ nhập liệu](#ktxl-mh11), giữ nguyên bộ lọc. |
| **Nếu mở từ: Tab Hồ sơ đang chờ ký hoặc Tab Hồ sơ đã xử lý** | | | |
| 14 | Đóng | Nút | Màn hình ở chế độ chỉ đọc, chỉ hiển thị nút Đóng. Đóng màn hình, quay về Tab đã mở màn hình, giữ nguyên bộ lọc. |

<a id="43216-mh05---man-hinh-xem-chi-tiet-yeu-cau-cung-cap-thong-tin" name="43216-mh05---man-hinh-xem-chi-tiet-yeu-cau-cung-cap-thong-tin"></a>
<a id="ktxl-mh17" name="ktxl-mh17"></a>
#### 4.3.2.1.18. MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin

##### 4.3.2.1.18.1. Màn hình

![Màn hình Xem chi tiết yêu cầu cung cấp thông tin](images/KTXL_MH17_Xem_chi_tiet_yeu_cau_cung_cap_thong_tin.png)

##### 4.3.2.1.18.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Thông tin chung** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion), đặt trên cùng, phía trên Khối IV. Khối tra cứu.<br>- Mặc định hiển thị dạng thu gọn: chỉ hiển thị dòng tiêu đề khối kèm Mã hồ sơ và Trạng thái; Cán bộ bấm vào tiêu đề khối để mở rộng xem đầy đủ thông tin.<br>- Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Mã khách hàng | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Người yêu cầu | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Địa chỉ | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Hiển thị đầy đủ theo thứ tự: Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia (Quốc gia khác Việt Nam không có Phường/Xã, theo [BR-VAL-015]). |
| Thời điểm đăng ký | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Trạng thái | - | - | - | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| **II. Lý do bị trả lại** | - | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion) viền đỏ, đặt ngay dưới Khối I. Thông tin chung.<br>- Hiển thị khi hồ sơ đang ở trạng thái "Bị trả lại", hoặc hồ sơ đã từng bị trả lại và được Cán bộ cập nhật, trình ký lại (hệ thống giữ lại vết lịch sử các lần trả lại trước đó).<br>- Mặc định mở rộng khi hồ sơ đang ở trạng thái "Bị trả lại"; mặc định thu gọn khi hồ sơ đã được trình ký lại.<br>- Liệt kê lần lượt các lần hồ sơ bị trả lại, sắp xếp theo Thời điểm trả lại giảm dần (lần gần nhất ở trên cùng); mỗi lần trả lại gồm các trường bên dưới.<br>- Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Lý do trả lại | - | - | - | Control UI: Label, chỉ đọc, chữ màu đỏ.<br>- Hiển thị theo dữ liệu bản ghi. |
| Người trả lại | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Thời điểm trả lại | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Thời điểm trình ký lại | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm.<br>- Chỉ hiển thị khi hồ sơ đã được Cán bộ trình ký lại sau lần trả lại đó. |
| **III. Thông tin từ chối** | - | - | - | - | Control UI: Khối thông tin viền đỏ, chỉ đọc, đặt ngay dưới Khối I. Thông tin chung.<br>- Chỉ hiển thị khi hồ sơ ở trạng thái "Bị từ chối".<br>- Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Lý do từ chối | - | - | - | Control UI: Label, chỉ đọc, chữ màu đỏ.<br>- Hiển thị theo dữ liệu bản ghi. |
| Người từ chối | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Họ tên Cán bộ hoặc Lãnh đạo đã thực hiện từ chối. |
| Thời điểm từ chối | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Lãnh đạo ký văn bản từ chối | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi văn bản từ chối được trình Lãnh đạo ký. |
| Văn bản từ chối đã ký | - | - | - | Control UI: Link "Xem file", chỉ đọc.<br>- Hiển thị file Thông báo/Văn bản từ chối đã được Lãnh đạo ký số.<br>- Chỉ hiển thị khi hồ sơ có văn bản từ chối đã ký. |
| Tài liệu đính kèm lý do từ chối | - | - | - | Control UI: Link "Xem file", chỉ đọc.<br>- Hiển thị tài liệu Cán bộ đính kèm khi từ chối (đối với hồ sơ giấy).<br>- Chỉ hiển thị khi có tài liệu đính kèm. |
| **IV. Khối tra cứu** | - | - | - | Toàn bộ dữ liệu chỉ đọc, không cho phép sửa. |
| Tiêu chí yêu cầu cung cấp thông tin | - | - | - | Control UI: Segmented control, chỉ đọc (segment theo hồ sơ tô nổi bật, các segment còn lại mờ).<br>- Hiển thị theo dữ liệu bản ghi. |
| Số đăng ký | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Số đăng ký". |
| Loại chủ thể | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm". |
| Số giấy tờ theo Loại chủ thể | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi (Số CMND/CCCD/Chứng minh quân đội, Mã số thuế, Số Hộ chiếu, Tên tổ chức hoặc Số thẻ cư trú tương ứng Loại chủ thể).<br>- Chỉ hiển thị khi Tiêu chí là "Bên bảo đảm". |
| Số khung | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Tiêu chí là "Số khung". |
| **V. Kết quả tra cứu** | - | - | - | Control UI: Khối hiển thị nổi bật, chỉ đọc, đặt ngay dưới Khối IV.<br>- Hiển thị kết quả tra cứu đã lưu vào hồ sơ ở lần xử lý trước; hệ thống không tra cứu lại, Cán bộ không phải bấm "Tra cứu". |
| Thời điểm tra cứu | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Tiêu chí tra cứu thực tế | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Dữ liệu đầu vào tra cứu | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi. |
| Thông báo không có dữ liệu | - | - | - | Control UI: Khung cảnh báo Inline, chỉ đọc.<br>- Chỉ hiển thị khi kết quả tra cứu đã lưu không có dữ liệu, nội dung [MSG-WRN-CCTT-001]. |
| Tổng số hồ sơ phù hợp | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi kết quả tra cứu có dữ liệu. |
| Danh sách hồ sơ đăng ký giao dịch bảo đảm/hợp đồng tìm thấy | - | - | - | Control UI: Khối danh sách, chỉ đọc.<br>- Chỉ hiển thị khi kết quả tra cứu có dữ liệu.<br>- Hiển thị lần lượt từng hồ sơ theo Thời điểm đăng ký tăng dần, dòng tiêu đề mỗi hồ sơ gồm "Hồ sơ [n]", "Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký]" và nhãn Trường hợp đăng ký.<br>- Chi tiết mỗi hồ sơ gồm lần lượt (chỉ đọc, hiển thị theo dữ liệu bản ghi):<br>+ Thông tin chung: Loại hình giao dịch, Loại biện pháp, Loại hợp đồng, Trường hợp đăng ký (in đậm, viết hoa), Trạng thái, Số hợp đồng, Ngày có hiệu lực của hợp đồng.<br>+ Thông tin đăng ký: Số đăng ký, Thời điểm đăng ký, Thời điểm có hiệu lực.<br>+ Bên bảo đảm (bảng): Loại chủ thể, Số giấy tờ chứng minh tư cách pháp lý, Tên, Địa chỉ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]).<br>+ Bên nhận bảo đảm (bảng): Tên, Địa chỉ (định dạng như trên).<br>+ Tài sản bảo đảm, hiển thị lần lượt từng tài sản: Loại tài sản, Mô tả, Bảng thông tin Số khung (Tên phương tiện, Nhãn hiệu, màu sơn, Số khung, Số máy, Biển số), Bảng thông tin Phương tiện (Tên phương tiện, nhãn hiệu; Tên/Họ tên chủ phương tiện/Chủ sở hữu; Số đăng ký; Cơ quan cấp giấy chứng nhận; Cấp phương tiện), Tên quyền, Căn cứ phát sinh quyền, Hàng hóa luân chuyển / Kho hàng, Giá trị hàng hóa/Tên, loại hàng hóa, Địa chỉ kho hàng, Số hiệu kho hàng/Dấu hiệu khác của vị trí kho hàng, Bảng thông tin Thời điểm đăng ký biện pháp bảo đảm bằng chứng khoán đã đăng ký tập trung (Giờ, Phút, Ngày, Tháng, Năm). |
| **VI. Thanh nút chức năng** | - | - | - | Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, luôn hiển thị kể cả khi nội dung ngắn hoặc khi cuộn trang.<br>- Nút hiển thị theo Tab trạng thái đã mở màn hình.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.1.18.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn/Mở rộng Thông tin chung | Click tiêu đề khối | Áp dụng khi mở từ cả hai Tab.<br>TH1 (Khối đang thu gọn): Hệ thống mở rộng Khối I. Thông tin chung, hiển thị đầy đủ các trường thông tin.<br><br>TH2 (Khối đang mở rộng): Hệ thống thu gọn Khối I. Thông tin chung về dạng mặc định. |
| 2 | Thu gọn/Mở rộng Lý do bị trả lại | Click tiêu đề khối | Áp dụng khi Khối II. Lý do bị trả lại được hiển thị.<br>TH1 (Khối đang mở rộng): Hệ thống thu gọn Khối II. Lý do bị trả lại.<br><br>TH2 (Khối đang thu gọn): Hệ thống mở rộng Khối II. Lý do bị trả lại, hiển thị đầy đủ các lần bị trả lại. |
| 3 | Xem file | Link | Áp dụng tại Khối III. Thông tin từ chối. Cho phép xem file tại một tab riêng. |
| **Nếu mở từ: Tab Hồ sơ chờ duyệt** | | | |
| 4 | Duyệt | Nút | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Quy định chỉ được duyệt hồ sơ đang ở trạng thái "Chờ duyệt". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không thực hiện duyệt.<br><br>TH2 (Chưa có kết quả tra cứu): Hồ sơ chưa có kết quả tra cứu đã lưu và Hệ thống tra cứu lại không thành công. Hệ thống hiển thị [MSG-ERR-CCTT-005] dạng Toast. Không thực hiện duyệt.<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>+ Cập nhật hồ sơ sang trạng thái "Duyệt chờ ký", giữ nguyên kết quả tra cứu đã lưu.<br>+ Ghi nhận Cán bộ duyệt (là Cán bộ xử lý nếu hồ sơ chưa có Cán bộ xử lý), thời điểm duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-CCTT-005] đóng màn hình và tải lại danh sách. |
| 5 | Trình ký | Nút | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup trình ký.<br><br>TH Hợp lệ: hệ thống thực hiện:<br>- Tự động sinh file PDF dự thảo kết quả cung cấp thông tin theo [4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin).<br>- Mở [MH04 - Popup Trình ký kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin). |
| 6 | Từ chối | Nút | TH1 (Hồ sơ không còn ở trạng thái "Chờ duyệt"): Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup từ chối.<br><br>TH Hợp lệ: Mở [MH05 - Popup Từ chối yêu cầu cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin). |
| 7 | Đóng | Nút | Đóng màn hình, quay về [MH07 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ chờ duyệt](#ktxl-mh07), giữ nguyên bộ lọc. |
| **Nếu mở từ: Tab Hồ sơ duyệt chờ ký** | | | |
| 8 | Trình ký | Nút | Hệ thống thực hiện:<br>- Tự động sinh file PDF dự thảo kết quả cung cấp thông tin theo [4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin).<br>- Mở [MH04 - Popup Trình ký kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin). |
| 9 | Hủy duyệt | Nút | Hệ thống thực hiện:<br>+ Chuyển hồ sơ từ trạng thái "Duyệt chờ ký" về "Chờ duyệt".<br>+ Ghi nhận người hủy duyệt, thời điểm hủy duyệt, trạng thái trước/sau.<br>+ Ghi lịch sử xử lý và Audit log.<br>+ Hiển thị [MSG-SUC-DK-KT-004], đóng màn hình và tải lại danh sách. |
| 10 | Từ chối | Nút | TH1 (Hồ sơ không còn ở trạng thái "Duyệt chờ ký"): Quy định chỉ được từ chối hồ sơ đang ở trạng thái "Duyệt chờ ký". Hệ thống hiển thị [MSG-ERR-CCTT-002] dạng Toast. Không mở popup từ chối.<br><br>TH Hợp lệ: Mở [MH05 - Popup Từ chối yêu cầu cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin). |
| 11 | Đóng | Nút | Đóng màn hình, quay về [MH08 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ duyệt chờ ký](#ktxl-mh08), giữ nguyên bộ lọc. |
| **Nếu mở từ: Tab Hồ sơ chờ nhập liệu (hồ sơ Bị trả lại)** | | | |
| 12 | Cập nhật | Nút | Hệ thống thực hiện:<br>+ Mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin).<br>+ Điền sẵn toàn bộ dữ liệu của hồ sơ theo bản ghi đã chọn trên danh sách lên màn Nhập liệu để người dùng cập nhật lại thông tin.<br>+ Tải sẵn dữ liệu tra cứu đã lưu ở lần xử lý trước, người dùng không phải click "Tra cứu" lại; nếu người dùng sửa dữ liệu tra cứu thì click "Tra cứu" để lấy kết quả mới.<br>+ Hiển thị thêm Khối Lý do bị trả lại ngay dưới Khối Thông tin tiếp nhận và thu phí: khối thu gọn/mở rộng (Accordion) viền đỏ, chỉ đọc, mặc định mở rộng; liệt kê các lần hồ sơ bị trả lại theo Thời điểm trả lại giảm dần, mỗi lần gồm Lý do trả lại (chữ màu đỏ), Người trả lại, Thời điểm trả lại (dd/mm/yyyy hh:mm) và Thời điểm trình ký lại (chỉ hiển thị khi hồ sơ đã được trình ký lại sau lần trả lại đó).<br>+ Hiển thị ngay Chi tiết kết quả tra cứu đã lưu cùng nút "Duyệt chờ ký", "Trình ký".<br>+ Sau khi cập nhật, người dùng trình ký lại theo chức năng tại màn Nhập liệu. |
| 13 | Đóng | Nút | Đóng màn hình, quay về [MH06 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ chờ nhập liệu](#ktxl-mh06), giữ nguyên bộ lọc. |
| **Nếu mở từ: Tab Hồ sơ đang chờ ký hoặc Tab Hồ sơ đã xử lý** | | | |
| 14 | Đóng | Nút | Màn hình ở chế độ chỉ đọc, chỉ hiển thị nút Đóng. Đóng màn hình, quay về Tab đã mở màn hình, giữ nguyên bộ lọc. |
