### 4.3.2.19. Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin

#### 4.3.2.19.1. Mục đích

\- Cho phép Cán bộ giải quyết hồ sơ nhập dữ liệu nghiệp vụ Yêu cầu cung cấp thông tin từ hồ sơ giấy đã được tiếp nhận và đã hoàn tất thu phí/miễn phí tại quầy, thực hiện tra cứu theo tiêu chí (Số đăng ký, Bên bảo đảm, Số khung), kiểm tra kết quả tra cứu, đối soát dữ liệu và văn bản kết quả dự thảo, thực hiện Duyệt chờ ký hoặc Trình ký hồ sơ.

\- Chức năng gồm 03 màn hình và 01 popup: Danh sách hồ sơ chờ nhập liệu, Xem chi tiết hồ sơ chờ nhập liệu, Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin và Popup Trình ký kết quả cung cấp thông tin hồ sơ giấy.

\- Danh sách hồ sơ chờ nhập liệu tại chức năng này chỉ hiển thị hồ sơ giấy có Loại đăng ký là "Yêu cầu cung cấp thông tin". Danh sách này hiển thị tại Tab "Hồ sơ chờ nhập liệu" của menu con "Yêu cầu cung cấp thông tin", cùng hồ sơ giấy ở trạng thái "Bị trả lại", theo [MH06 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ chờ nhập liệu - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh06). Hồ sơ giấy của các loại hồ sơ khác hiển thị tại menu con tương ứng của menu "Kiểm tra và xử lý hồ sơ".

\- Chức năng này áp dụng cho thủ tục "Yêu cầu cung cấp thông tin về biện pháp bảo đảm" theo quy định tại Nghị định số 99/2022/NĐ-CP (Phiếu yêu cầu theo Mẫu số 09d; Văn bản cung cấp thông tin về biện pháp bảo đảm theo Mẫu số 13).

\- Cán bộ nhập liệu được phép nhập/chỉnh sửa thông tin Người yêu cầu, Địa chỉ liên hệ, Phương thức nhận kết quả, Tiêu chí tra cứu và Dữ liệu tra cứu khi hồ sơ ở trạng thái "Chờ giải quyết" theo [BR-CCTT-008], [BR-CCTT-009].

\- Quy định về thẩm quyền và phạm vi tra cứu: Hệ thống thực hiện tra cứu trực tiếp toàn bộ dữ liệu trên Cơ sở dữ liệu quốc gia về biện pháp bảo đảm trên phạm vi toàn quốc, không giới hạn thẩm quyền theo đơn vị tiếp nhận hồ sơ gốc. Cán bộ của bất kỳ Trung tâm đăng ký nào cũng có quyền tra cứu và cấp Văn bản cung cấp thông tin theo đúng quy định.

*a. Phân quyền*

\- NSD có vai trò Cán bộ giải quyết hồ sơ: Được phép mở hồ sơ giấy chờ nhập liệu, xem thông tin tiếp nhận/thu phí, nhập/cập nhật tiêu chí tra cứu và dữ liệu tra cứu, thực hiện tra cứu trên CSDL quốc gia, xem kết quả tra cứu và file PDF dự thảo, thực hiện Duyệt chờ ký, Trình ký hồ sơ và từ chối hồ sơ giấy (tại Danh sách hồ sơ chờ nhập liệu và Xem chi tiết hồ sơ chờ nhập liệu).
*b. Điều kiện thực hiện*

\- NSD đã đăng nhập Website quản trị và có quyền nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin.

\- Hồ sơ có Nguồn tiếp nhận là "Cán bộ nhập liệu" và Loại đăng ký là "Yêu cầu cung cấp thông tin".

\- Hồ sơ đang ở trạng thái "Chờ giải quyết".

\- Hồ sơ có Trạng thái lệ phí là "Đã thu" hoặc "Miễn phí" theo [BR-UCPS-001] và [BR-UCPS-006].

<a id="432192-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu"></a>
#### 4.3.2.19.2. MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu

##### 4.3.2.19.2.1. Màn hình

![Danh sách hồ sơ chờ nhập liệu](images/CCTT_MH01_Danh_sach_ho_so_cho_nhap_lieu.png)

##### 4.3.2.19.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Mã hồ sơ | String(50) | Không | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập mã hồ sơ...".<br>- Tìm kiếm gần đúng theo Mã hồ sơ giấy, không phân biệt hoa thường, tự động trim space. |
| Số đơn giấy | String(50) | Không | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập số đơn giấy...".<br>- Tìm kiếm gần đúng theo Số đơn giấy ghi nhận tại bước tiếp nhận. |
| Người yêu cầu | String(255) | Không | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập tên người yêu cầu...".<br>- Tìm kiếm gần đúng, không phân biệt hoa thường. |
| Tiêu chí tra cứu | Enum(String(50)) | Không | "Tất cả" | - Control UI: Dropdown list.<br>Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Trạng thái lệ phí | Enum(String(50)) | Không | "Tất cả" | - Control UI: Dropdown list.<br>Gồm:<br>+ Tất cả<br>+ Đã thu<br>+ Miễn phí |
| Trạng thái hồ sơ | Enum(String(50)) | Không | "Tất cả" | - Control UI: Dropdown list.<br>Gồm:<br>+ Tất cả<br>+ Chờ giải quyết<br>+ Bị trả lại<br>- Lọc chính xác theo trạng thái hồ sơ. |
| Cán bộ tiếp nhận | String(255) | Không | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập tên cán bộ tiếp nhận...".<br>- Tìm kiếm gần đúng theo Họ và tên Cán bộ tiếp nhận. |
| Từ ngày tiếp nhận | Date | Không | Ngày 01 của tháng hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Tuân thủ [BR-VAL-007]. |
| Đến ngày tiếp nhận | Date | Không | Ngày hiện tại | - Control UI: Datepicker.<br>- Lọc theo Thời điểm tiếp nhận.<br>- Định dạng hiển thị: dd/mm/yyyy.<br>- Tuân thủ [BR-VAL-007]. |
| Tìm kiếm | - | Không | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Xóa bộ lọc | - | Không | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **II. Bảng danh sách hồ sơ chờ nhập liệu** | - | Có | 20 bản ghi/trang | - Control UI: Bảng dữ liệu (Grid) kèm phân trang.<br>- Chỉ hiển thị hồ sơ giấy có Loại đăng ký là "Yêu cầu cung cấp thông tin", trạng thái "Chờ giải quyết" hoặc "Bị trả lại" và Trạng thái lệ phí là "Đã thu" hoặc "Miễn phí" theo [BR-UCPS-001].<br>- Chỉ hiển thị hồ sơ trong phạm vi đơn vị của Cán bộ đăng nhập.<br>- Sắp xếp mặc định theo Ngày tiếp nhận giảm dần.<br>- Phân trang 20 bản ghi/trang; combobox "Số dòng hiển thị" gồm 5, 10, 20, 50; dòng số lượng *"Hiển thị [Từ]-[Đến] trong tổng số [N] bản ghi"*.<br>- Trạng thái không có dữ liệu: hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001]. |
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
| Thao tác | - | - | - | - Control UI: Icon trên dòng dữ liệu.<br>- Hiển thị theo trạng thái của hồ sơ trên dòng:<br>+ Hồ sơ "Chờ giải quyết": `Tạo hồ sơ`.<br>+ Hồ sơ "Bị trả lại": `Cập nhật`.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.19.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Nút | TH1 (Khoảng ngày không hợp lệ): "Từ ngày tiếp nhận" lớn hơn "Đến ngày tiếp nhận". Vi phạm [BR-VAL-007], hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô nhập tương ứng. Không thực hiện tìm kiếm.<br><br>TH2 (Không có dữ liệu trả về): Hệ thống hiển thị:<br>+ Bảng kết quả: 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo [MSG-INF-SYS-001].<br>+ Thanh phân trang: dòng số lượng hiển thị *"Hiển thị 0-0 trong tổng số 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ (Disabled).<br><br>TH Hợp lệ: Hệ thống tìm kiếm hồ sơ chờ nhập liệu theo điều kiện lọc và phạm vi quyền dữ liệu của Cán bộ, hiển thị kết quả lên bảng danh sách. |
| 2 | Xóa bộ lọc | Nút | Đưa toàn bộ tiêu chí lọc về giá trị mặc định và tải lại danh sách hồ sơ chờ nhập liệu. |
| 3 | Click dòng dữ liệu | Row Click | TH1 (Hồ sơ ở trạng thái "Chờ giải quyết"): Hệ thống mở [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu](#432193-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu).<br><br>TH2 (Hồ sơ ở trạng thái "Bị trả lại"): Hệ thống mở [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh17) ở chế độ chỉ đọc, hiển thị dữ liệu và kết quả tra cứu đã lưu. |
| 4 | Tạo hồ sơ | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Chờ giải quyết".<br>TH1 (Hồ sơ không còn đủ điều kiện nhập liệu): Hồ sơ không còn ở trạng thái "Chờ giải quyết" hoặc `Trạng thái lệ phí` không còn là "Đã thu"/"Miễn phí". Vi phạm [BR-CCTT-008], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở màn hình nhập liệu.<br><br>TH Hợp lệ: Hệ thống mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin](#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin). |
| 5 | Cập nhật | Icon trên dòng | Chỉ hiển thị với hồ sơ ở trạng thái "Bị trả lại". Hệ thống mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin](#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin):<br>- Điền sẵn toàn bộ dữ liệu của hồ sơ và tải sẵn kết quả tra cứu đã lưu ở lần xử lý trước (hiển thị ngay Khối IV cùng nút "Duyệt chờ ký", "Trình ký"); nếu Cán bộ sửa dữ liệu tra cứu thì bấm "Tra cứu" để lấy kết quả mới.<br>- Hiển thị thêm Khối Lý do bị trả lại ngay dưới Khối I. |

<a id="432193-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu"></a>
#### 4.3.2.19.3. MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu

##### 4.3.2.19.3.1. Màn hình

![Xem chi tiết hồ sơ chờ nhập liệu](images/CCTT_MH02_Xem_chi_tiet_ho_so_cho_nhap_lieu.png)

##### 4.3.2.19.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị theo cấu trúc "Chi tiết hồ sơ chờ nhập liệu: `Mã hồ sơ`".<br>- Dòng mô tả dưới tiêu đề: "Xem toàn bộ thông tin tiếp nhận, người yêu cầu, lệ phí và tài liệu đính kèm." |
| **Khối Thông tin tiếp nhận** | - | - | - | Control UI: Khối thông tin (Card), chỉ đọc.<br>- Góc phải tiêu đề khối hiển thị nhãn trạng thái (Badge) Trạng thái hồ sơ. |
| Mã hồ sơ | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số đơn giấy | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Nguồn tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Hình thức tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Thời điểm tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Đơn vị tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Cán bộ tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| **Khối Thông tin người yêu cầu** | - | - | - | Control UI: Khối thông tin (Card), chỉ đọc. |
| Loại khách hàng | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>Gồm:<br>+ Có tài khoản trực tuyến<br>+ Khách hàng vãng lai |
| Mã tài khoản trực tuyến | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Loại khách hàng` = "Có tài khoản trực tuyến". |
| Họ tên/Tên tổ chức | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số điện thoại | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Email | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Quốc gia | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Tỉnh/thành phố | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Phường/Xã | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi Quốc gia là Việt Nam theo [BR-VAL-015]. |
| Địa chỉ chi tiết | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Ghi chú tiếp nhận | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| **Khối Thông tin người nộp hồ sơ** | - | - | - | Control UI: Khối thông tin (Card), chỉ đọc. |
| Họ tên | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Giấy tờ định danh | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số điện thoại | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Email | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Quan hệ với người yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Phương thức nhận kết quả | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>Gồm:<br>+ Trực tiếp tại bộ phận một cửa<br>+ Qua dịch vụ bưu chính<br>+ Cách thức điện tử |
| Địa chỉ nhận kết quả | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Phương thức nhận kết quả` = "Qua dịch vụ bưu chính". |
| Email nhận kết quả | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Phương thức nhận kết quả` = "Cách thức điện tử". |
| **Khối Thông tin loại yêu cầu và lệ phí** | - | - | - | Control UI: Khối thông tin (Card), chỉ đọc.<br>- Góc phải tiêu đề khối hiển thị Trạng thái lệ phí. |
| Loại yêu cầu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Tên khoản phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Mã khoản phải thu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số tiền phải thu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. Chỉ hiển thị số tiền kèm đơn vị VNĐ, không hiển thị mã biểu phí và tên khoản phí. |
| Số tiền đã thu | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Hình thức thu phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Số biên lai/chứng từ | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Thời điểm thu phí/xác nhận miễn phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Cán bộ thu phí/xác nhận miễn phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Đối tượng miễn phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi hồ sơ có ghi nhận đối tượng miễn phí. |
| Lý do miễn phí | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi.<br>- Chỉ hiển thị khi `Trạng thái lệ phí` = "Miễn phí". |
| Trạng thái lệ phí | - | - | - | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.<br>Gồm:<br>+ Đã thu<br>+ Miễn phí |
| Trạng thái hồ sơ | - | - | - | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc. Lấy theo dữ liệu bản ghi.<br>Gồm:<br>+ Chờ giải quyết<br>+ Bị từ chối |
| **Khối Tài liệu đính kèm** | List(Object) | - | - | Control UI: Data grid (Read-only).<br>- Gồm 04 cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`; lấy theo dữ liệu bản ghi.<br>- Không có nút `Tải file`, icon `Xóa` và nút `Thêm tài liệu`.<br>- Hồ sơ không có tài liệu đính kèm: ẩn toàn bộ khối. |
| STT | Integer(10) | - | Tự tăng | Control UI: Text (Read-only).<br>- Cột hẹp, căn giữa. |
| Tên tài liệu, văn bản | String(255) | - | Lấy theo dữ liệu bản ghi | Control UI: Text (Read-only). |
| File đính kèm | File | - | Lấy theo dữ liệu bản ghi | Control UI: Text (Read-only).<br>- Hiển thị biểu tượng loại tệp, tên tệp, dung lượng.<br>- Dòng tài liệu chưa có tệp đính kèm hiển thị `--`. |
| Thao tác | Action | - | - | Control UI: Icon button có tooltip.<br>- Cột hẹp, căn giữa.<br>- `Xem file`, `Tải file`; dòng tài liệu chưa có tệp đính kèm hiển thị `--`.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| **Khối Lịch sử trạng thái** | - | - | - | Control UI: Danh sách dòng lịch sử, chỉ đọc. |
| Thời điểm | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Trạng thái | - | - | - | Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc. Lấy theo dữ liệu bản ghi. |
| Nội dung xử lý | - | - | - | Control UI: Label, chỉ đọc. Lấy theo dữ liệu bản ghi. |

##### 4.3.2.19.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file | Icon button | Hệ thống mở nội dung tệp tin đính kèm của dòng tài liệu trong một tab mới của trình duyệt. |
| 2 | Tải file | Icon button | Hệ thống tải tệp tin đính kèm của dòng tài liệu về máy người dùng, giữ nguyên tên tệp và định dạng gốc đã đính kèm. |
| 3 | Quay lại | Nút | Đóng màn hình xem chi tiết, quay về [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu](#432192-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu). |
| 4 | Tạo hồ sơ | Nút | TH1 (Hồ sơ không còn đủ điều kiện nhập liệu): Hồ sơ không còn ở trạng thái "Chờ giải quyết" hoặc `Trạng thái lệ phí` không còn là "Đã thu"/"Miễn phí". Vi phạm [BR-CCTT-008], hiển thị [MSG-ERR-DK-005] dạng Toast. Không mở màn hình nhập liệu.<br><br>TH Hợp lệ: Hệ thống mở [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin](#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin). |

<a id="432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin"></a>
#### 4.3.2.19.4. MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin

##### 4.3.2.19.4.1. Màn hình

![Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin](images/CCTT_MH03_Nhap_lieu_ho_so_giay_CCTT.png)

##### 4.3.2.19.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Thông tin tiếp nhận và thu phí** | | | | |
| Khối Thông tin tiếp nhận và thu phí | Text(1000) | Có | Thu gọn | - Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Tiêu đề khối: "I. THÔNG TIN TIẾP NHẬN VÀ THU PHÍ (Thu gọn)" kèm nhãn "Chỉ đọc"; góc phải hiển thị "Nhấp để xem/thu gọn" và biểu tượng mũi tên.<br>- Mặc định thu gọn; Cán bộ bấm vào tiêu đề khối để mở rộng/thu gọn.<br>- Toàn bộ dữ liệu chỉ đọc. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc.<br>- Mã hồ sơ giấy do hệ thống sinh khi tiếp nhận. |
| Số đơn giấy | String(50) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc. |
| Thời điểm tiếp nhận | Datetime | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm. |
| Cán bộ tiếp nhận | String(255) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc. |
| Loại yêu cầu | Enum(String(100)) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc.<br>- Lấy theo thông tin hồ sơ. |
| Số biên lai/chứng từ | String(50) | Không | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc. |
| Loại tài khoản | Enum(String(50)) | Có | Theo hồ sơ tiếp nhận | - Control UI: Label.<br>- Chỉ đọc.<br>Gồm:<br>+ Tài khoản thường<br>+ Tài khoản nộp phí sau |
| Tài liệu tiếp nhận kèm theo | List(Object) | Không | Theo hồ sơ tiếp nhận | - Control UI: Data grid (Read-only), hiển thị trong Khối I, ngay dưới các trường thông tin tiếp nhận, có tiêu đề "Tài liệu tiếp nhận kèm theo".<br>- Bảng gồm 04 cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm` (biểu tượng loại tệp, tên tệp, dung lượng), `Thao tác`.<br>- Cột `Thao tác`: icon `Xem file` (mở tệp tại một tab riêng), `Tải file` (tải xuống theo quyền).<br>- Chỉ đọc. |
| **Lý do bị trả lại** | - | Tùy điều kiện | Mở rộng | - Control UI: Khối thu gọn/mở rộng (Accordion) viền đỏ, chỉ đọc, đặt ngay dưới Khối I; tiêu đề "LÝ DO BỊ TRẢ LẠI" kèm nhãn "Bị trả lại".<br>- Chỉ hiển thị khi mở màn hình bằng chức năng "Cập nhật" với hồ sơ ở trạng thái "Bị trả lại".<br>- Gồm: Lý do trả lại (chữ màu đỏ), Người trả lại, Thời điểm trả lại (dd/mm/yyyy hh:mm). |
| **II. Thông tin Người yêu cầu cung cấp thông tin** | | | | |
| Khối Thông tin Người yêu cầu | - | Có | Mở rộng | - Control UI: Card thông tin.<br>- Dòng hướng dẫn đầu khối: "Cán bộ đối soát và điều chỉnh theo hồ sơ giấy nếu khác thông tin ghi nhận tại bước tiếp nhận. Không sửa ngược lại dữ liệu tiếp nhận gốc."<br>- Cho phép Cán bộ đối soát và điều chỉnh theo hồ sơ giấy nếu khác thông tin ghi nhận tại bước tiếp nhận. Không sửa ngược lại dữ liệu tiếp nhận gốc. |
| Người yêu cầu cung cấp thông tin | String(255) | Có | Theo hồ sơ tiếp nhận | - Control UI: Textbox.<br>- Placeholder: "Nhập tên người yêu cầu...".<br>- Tên cá nhân/tổ chức yêu cầu cung cấp thông tin.<br>- Tự động trim space theo [BR-VAL-001]. |
| Địa chỉ liên hệ | Text(500) | Có | Theo hồ sơ tiếp nhận | - Control UI: Textarea.<br>- Placeholder: "Nhập địa chỉ liên hệ...".<br>- Địa chỉ liên hệ của Người yêu cầu (gồm Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia (Quốc gia khác Việt Nam không có Phường/Xã, theo [BR-VAL-015])). |
| Phương thức nhận kết quả | Enum(String(50)) | Có | Theo hồ sơ tiếp nhận | - Control UI: Dropdown list.<br>- Cho phép điều chỉnh theo hồ sơ giấy.<br>Gồm:<br>+ Trực tiếp tại bộ phận một cửa<br>+ Qua dịch vụ bưu chính<br>+ Cách thức điện tử |
| Địa chỉ nhận kết quả | Text(500) | Tùy điều kiện | Theo hồ sơ tiếp nhận | - Control UI: Textbox.<br>- Placeholder: "Nhập địa chỉ nhận kết quả bưu điện...".<br>- Chỉ hiển thị và bắt buộc nhập khi `Phương thức nhận kết quả` = "Qua dịch vụ bưu chính". |
| Email nhận kết quả | String(255) | Tùy điều kiện | Theo hồ sơ tiếp nhận | - Control UI: Textbox.<br>- Placeholder: "example@domain.com".<br>- Chỉ hiển thị và bắt buộc nhập khi `Phương thức nhận kết quả` = "Cách thức điện tử". Kiểm tra hợp lệ theo [BR-VAL-002]. |
| **III. Tra cứu thông tin** | | | | |
| Khối Tra cứu thông tin | - | Có | Mở rộng | - Control UI: Khối Card tra cứu độc lập ở đầu biểu mẫu.<br>- Mặc định mở rộng.<br>- Bao gồm dòng hướng dẫn "Cán bộ chọn tiêu chí theo hồ sơ giấy, nhập dữ liệu tra cứu và bấm nút "Tra cứu" để hệ thống tìm kiếm thông tin trong Cơ sở dữ liệu quốc gia. Các ô nhập không bị khóa sau tra cứu thành công.", trường chọn Tiêu chí, khối nhập dữ liệu tương ứng, Ghi chú nhập liệu, nút "Tra cứu" và nút "Xóa bộ lọc". |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Có | Theo hồ sơ tiếp nhận | - Control UI: Dropdown list.<br>- Cán bộ chọn theo hồ sơ giấy.<br>Gồm:<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung<br>- Khi thay đổi tiêu chí, hệ thống chuyển đổi linh hoạt form nhập liệu tương ứng; giữ nguyên dữ liệu đã nhập ở từng tiêu chí trong phiên làm việc. |
| Số đăng ký | String(50) | Tùy điều kiện | Trống hoặc theo hồ sơ | - Control UI: Textbox.<br>- Placeholder: "Nhập số đăng ký biện pháp bảo đảm...".<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Số đăng ký". Nhập Số đăng ký của biện pháp bảo đảm cần tra cứu.<br>- Tự động trim space theo [BR-VAL-001].<br>- **Không chuyển sang chế độ chỉ đọc sau khi tra cứu thành công**, cho phép Cán bộ nhập lại Số đăng ký khác và bấm lại nút "Tra cứu" bất kỳ lúc nào. |
| Loại chủ thể | Enum(String(50)) | Tùy điều kiện | "Công dân Việt Nam" | - Control UI: Dropdown list.<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Bên bảo đảm". Tham chiếu Danh mục Loại bên bảo đảm (Chủ thể) [DM_06].<br>Gồm:<br>+ Công dân Việt Nam<br>+ Tổ chức có đăng ký kinh doanh trong nước<br>+ Người nước ngoài<br>+ Tổ chức nước ngoài<br>+ Tổ chức khác<br>+ Người không quốc tịch cư trú tại Việt Nam |
| Số CMND/Căn cước công dân/Chứng minh quân đội | String(12) | Tùy điều kiện | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập đúng 12 chữ số...".<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Công dân Việt Nam". Bắt buộc đúng 12 chữ số theo [BR-VAL-004]. |
| Mã số thuế/Số đăng ký kinh doanh | String(14) | Tùy điều kiện | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập 10 hoặc 14 chữ số...".<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Tổ chức có đăng ký kinh doanh trong nước". Bắt buộc đúng 10 hoặc 14 chữ số theo [BR-VAL-005]. |
| Họ và tên | String(255) | Tùy điều kiện | Trống | - Control UI: Textbox.<br>- Placeholder: "Họ và tên người nước ngoài..." (Loại chủ thể "Người nước ngoài") hoặc "Họ và tên..." (Loại chủ thể "Người không quốc tịch cư trú tại Việt Nam").<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người nước ngoài" hoặc "Người không quốc tịch cư trú tại Việt Nam". Tự động trim space theo [BR-VAL-001]. |
| Số Hộ chiếu | String(50) | Tùy điều kiện | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập số hộ chiếu...".<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người nước ngoài". |
| Mã số thuế/Số giấy phép đầu tư | String(50) | Tùy điều kiện | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập mã số thuế hoặc số GPĐT...".<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Tổ chức nước ngoài". |
| Tên tổ chức | String(255) | Tùy điều kiện | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập tên tổ chức...".<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Tổ chức khác". |
| Số thẻ cư trú | String(50) | Tùy điều kiện | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập số thẻ cư trú...".<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Bên bảo đảm" và Loại chủ thể là "Người không quốc tịch cư trú tại Việt Nam". |
| Số khung | String(50) | Tùy điều kiện | Trống | - Control UI: Textbox.<br>- Placeholder: "Nhập số khung phương tiện...".<br>- Chỉ hiển thị và bắt buộc khi Tiêu chí là "Số khung". Nhập số khung phương tiện giao thông cơ giới đường bộ.<br>- Tự động trim space theo [BR-VAL-001].<br>- **Không chuyển sang chế độ chỉ đọc sau khi tra cứu thành công**, cho phép Cán bộ nhập lại Số khung khác và bấm lại nút "Tra cứu" bất kỳ lúc nào. |
| Ghi chú nhập liệu | Text(1000) | Không | Trống | - Control UI: Textarea.<br>- Placeholder: "Ghi chú nội bộ nếu cần; không hiển thị trên file PDF kết quả cung cấp thông tin.".<br>- Cán bộ nhập ghi chú nội bộ nếu cần; không hiển thị trên file PDF kết quả cung cấp thông tin. |
| Tra cứu | - | Có | - | - Control UI: Button.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Xóa bộ lọc | - | Không | - | - Control UI: Button, đặt cạnh nút "Tra cứu".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Thông báo lỗi tra cứu | Text(500) | Không | Ẩn | - Control UI: Label thông báo lỗi dạng Inline.<br>- Chỉ hiển thị khi dữ liệu tra cứu không hợp lệ, vị trí ngay dưới ô nhập tương ứng của Khối III.<br>- Nội dung thông báo theo từng trường hợp tại bảng Chức năng trên màn hình.<br>- Trường hợp tra cứu không có dữ liệu: hiển thị tại "Dòng thông báo không có dữ liệu" của Khối IV. |
| **IV. Chi tiết kết quả tra cứu** | | | | Chỉ hiển thị sau khi hệ thống thực hiện tra cứu hợp lệ. Góc phải tiêu đề khối hiển thị nhãn "Đã tra cứu". Hiển thị toàn bộ các hồ sơ liên quan phù hợp với tiêu chí tìm kiếm và còn hiệu lực (chưa có Yêu cầu Xóa đăng ký được phê duyệt hoàn thành), được sắp xếp theo cây hồ sơ bắt đầu từ Hồ sơ đăng ký lần đầu tới các hồ sơ Đăng ký thay đổi, Thông báo xử lý tài sản bảo đảm... |
| Thời điểm tra cứu | Datetime | Có | Theo phiên tra cứu | - Control UI: Label, chỉ đọc.<br>- Định dạng hiển thị: dd/mm/yyyy hh:mm:ss. |
| Tiêu chí tra cứu thực tế | Enum(String(50)) | Có | Theo phiên tra cứu | - Control UI: Label dạng nhãn trạng thái (Badge), chỉ đọc.|
| Dữ liệu đầu vào tra cứu | Text(1000) | Có | Theo phiên tra cứu | - Control UI: Label, chỉ đọc.|
| Tổng số hồ sơ phù hợp | Integer(10) | Tùy điều kiện | Theo kết quả | - Control UI: Label, chỉ đọc.<br>- Chỉ hiển thị khi có hồ sơ được tìm thấy.<br>- Hiển thị và cách đếm giống trường **Tổng số hồ sơ phù hợp** tại Khối III. Kết quả tra cứu - [Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin): đếm theo tổng số lượng hồ sơ đăng ký tìm thấy trong kết quả tra cứu, định dạng "Tổng số hồ sơ phù hợp: [N]" (ví dụ: "Tổng số hồ sơ phù hợp: 3"). |
| Dòng thông báo không có dữ liệu | Text(300) | Tùy điều kiện | Theo kết quả | - Control UI: Khung cảnh báo Inline (Alert warning).<br>- Chỉ hiển thị khi kết quả tra cứu không có dữ liệu <br> - Hiển thị [MSG-WRN-CCTT-001] dạng Inline. |
| Danh sách hồ sơ đăng ký giao dịch bảo đảm/hợp đồng tìm thấy | Text(10000) | Tùy điều kiện | Theo kết quả tra cứu | - Control UI: Khối hiển thị danh sách hồ sơ, chỉ đọc (không hiển thị dạng bảng tóm tắt).<br>- Chỉ hiển thị khi có kết quả.<br>- Hiển thị giống trường **Danh sách hồ sơ đăng ký giao dịch bảo đảm/hợp đồng tìm thấy** tại Khối III. Kết quả tra cứu - [Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin):<br>+ Hiển thị lần lượt từng hồ sơ theo Thời điểm đăng ký tăng dần, từ Hồ sơ đăng ký lần đầu đến các hồ sơ liên quan.<br>+ Dòng tiêu đề mỗi hồ sơ gồm số thứ tự "Hồ sơ [n]", tiêu đề "Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký]" và nhãn Trường hợp đăng ký.<br>+ Chi tiết mỗi hồ sơ theo [Cấu trúc chi tiết danh sách hồ sơ đăng ký giao dịch bảo đảm / hợp đồng - Tra cứu theo mã số CSDL (Website Khách hàng)](../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md#cau-truc-chi-tiet-danh-sach-ho-so-dang-ky-giao-dich-bao-dam-hop-dong). |
| **V. Thanh tác vụ** | - | Có | - | - Control UI: Thanh nút cố định (Sticky) ở cuối màn hình, luôn hiển thị khi Cán bộ cuộn trang.<br>- Gồm các nút: "Hủy", "Duyệt chờ ký", "Trình ký".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
##### 4.3.2.19.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tra cứu | Nút | Xử lý: <br>- **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001], hệ thống chặn thao tác, highlight đỏ viền ô nhập bị bỏ trống đầu tiên, hiển thị thông báo lỗi [MSG-ERR-VAL-001] ngay phía dưới ô nhập và tự động focus con trỏ vào ô lỗi đó.<br>- **TH2 - Dữ liệu không hợp lệ**: Vi phạm [BR-VAL-003], hệ thống chặn thao tác và hiển thị thông báo lỗi tương ứng tại trường dữ liệu (Số định danh CCCD sai định dạng hiển thị [MSG-ERR-VAL-004], Mã số thuế sai định dạng hiển thị [MSG-ERR-VAL-005]) Không mở Khối IV.<br>**TH Hợp lệ**: Hệ thống thực hiện tra cứu gần đúng theo dữ liệu đã nhập tương ứng với tiêu chí tìm kiếm, và thực hiện trả về kết quả tra cứu tương ứng. <br> + Hiển thị Khối IV - Chi tiết Kết quả tra cứu thông tin:<br>+ Giữ nguyên các ô nhập tiêu chí và dữ liệu tra cứu ở chế độ chỉnh sửa. <br>+ Ghi nhận phiên tra cứu (tiêu chí, dữ liệu đầu vào, thời điểm tra cứu và kết quả tra cứu) làm căn cứ sinh file PDF khi Cán bộ bấm "Trình ký".<br>+ Tự động cuộn mượt màn hình xuống Khối IV để Cán bộ đối soát kết quả.<br>+ Hiển thị nút "Duyệt chờ ký" và nút "Trình ký" trên Thanh tác vụ. Khi chưa tra cứu hoặc tra cứu bị lỗi, 02 nút này ẩn hoàn toàn. |
| 2 | Thay đổi Tiêu chí tra cứu | Dropdown / Tab | Khi Cán bộ thay đổi giữa các tiêu chí ("Số đăng ký", "Bên bảo đảm", "Số khung"):<br>- Hệ thống giữ nguyên toàn bộ dữ liệu Cán bộ đã nhập ở từng tiêu chí trong phiên làm việc.<br>- Ẩn/hiện khối nhập liệu tương ứng với tiêu chí đang chọn.<br>- Nếu đã có kết quả tra cứu trước đó, hệ thống ẩn Khối IV kết quả tra cứu, hủy phiên tra cứu cũ và yêu cầu Cán bộ bấm "Tra cứu" lại cho tiêu chí mới. Nút "Duyệt chờ ký" và "Trình ký" ẩn hoàn toàn. |
| 3 | Thay đổi Loại chủ thể | Dropdown list | Khi chọn tiêu chí "Bên bảo đảm", Cán bộ thay đổi Loại chủ thể:<br>- Hệ thống tự động hiển thị đúng nhóm trường định danh tương ứng theo Danh mục Loại bên bảo đảm [DM_06].<br>- Giữ nguyên giá trị đã nhập ở các trường định danh của mọi Loại chủ thể và Ghi chú nhập liệu; khi chọn lại Loại chủ thể cũ, các trường định danh hiển thị lại đúng giá trị đã nhập trước đó.<br>- Nếu đã có kết quả tra cứu trước đó, hệ thống ẩn Khối IV, hủy phiên tra cứu cũ và ẩn hoàn toàn nút "Duyệt chờ ký", "Trình ký"; Cán bộ bấm "Tra cứu" lại để lấy kết quả theo dữ liệu mới. |
| 4 | Xóa bộ lọc | Nút | Hệ thống thực hiện:<br>- Đưa dữ liệu tra cứu của các tiêu chí về giá trị ban đầu theo hồ sơ, xóa nội dung Ghi chú nhập liệu và xóa các thông báo lỗi đang hiển thị.<br>- Hủy phiên tra cứu hiện tại: ẩn Khối IV, ẩn nút "Duyệt chờ ký" và "Trình ký".<br>- Hiển thị thông báo dạng Toast: *"Đã xóa bộ lọc tra cứu thông tin."* |
| 5 | Duyệt chờ ký | Nút | Nút ẩn hoàn toàn khi chưa tra cứu; chỉ hiển thị khi đã có phiên tra cứu xử lý thành công (bao gồm cả trường hợp có dữ liệu và không có dữ liệu).<br>- Khi bấm, hệ thống thực hiện:<br>- Ghi nhận các thông tin:<br>+ `Nguồn tiếp nhận` là "Trực tiếp".<br>+ `Cán bộ xử lý` là Họ và tên Cán bộ nhập liệu đang thực hiện thao tác.<br>+ `Mã khách hàng`:<br>* Nếu `Loại khách hàng` là "Có tài khoản trực tuyến": ghi nhận Mã khách hàng là Mã tài khoản trực tuyến của Người yêu cầu đăng ký.<br>* Nếu `Loại khách hàng` là "Khách hàng vãng lai": ghi nhận Mã khách hàng là "Vãng lai".<br>+ Ghi nhận `Thời điểm đăng ký` là ngày giờ hiện tại của hệ thống tại thời điểm thực hiện thành công, lưu đầy đủ theo định dạng dd/mm/yyyy hh:mm:ss.<br>- **Chuyển hồ sơ sang trạng thái "Duyệt chờ ký"**.<br>- Đóng màn hình nhập liệu, quay về [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu](#432192-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu) và hiển thị thông báo thành công [MSG-SUC-CCTT-005] (*"Duyệt yêu cầu cung cấp thông tin thành công."*) dạng Toast. |
| 6 | Trình ký | Nút | Nút ẩn hoàn toàn khi chưa tra cứu; chỉ hiển thị khi đã có phiên tra cứu xử lý thành công (bao gồm cả trường hợp có dữ liệu và không có dữ liệu theo [BR-CCTT-003]).<br>TH1 (Chưa có phiên tra cứu xử lý thành công hoặc dữ liệu tra cứu đã thay đổi sau lần tra cứu gần nhất): Vi phạm [BR-CCTT-004], hiển thị [MSG-ERR-CCTT-005] dạng Toast. Không mở popup trình ký.<br><br>TH Hợp lệ: Hệ thống thực hiện:<br>- Tự động sinh file PDF dự thảo Yêu cầu cung cấp thông tin theo mẫu `GCN_Mau Giay chung nhan CCTT.pdf`, sử dụng thông tin Người yêu cầu (Khối II) và phiên tra cứu gần nhất (Khối IV). Cấu trúc file và mapping dữ liệu tuân thủ [4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin).<br>- Mở [MH04 - Popup Trình ký kết quả cung cấp thông tin hồ sơ giấy](#432195-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin-ho-so-giay). |
| 7 | Hủy | Nút | TH1 (Cán bộ chưa nhập hoặc chưa thay đổi dữ liệu nào): Hệ thống đóng màn hình nhập liệu và quay về màn hình nguồn đã mở hồ sơ, không hiển thị thông báo xác nhận.<br><br>TH Hợp lệ: Cán bộ đã nhập hoặc thay đổi dữ liệu nhưng chưa duyệt/trình ký. Hệ thống thực hiện:<br>+ Hiển thị popup xác nhận [MSG-CFM-UCPS-001] - *"Dữ liệu đang nhập chưa được lưu. Bạn có chắc chắn muốn hủy bỏ?"* gồm 02 nút "Hủy bỏ" và "Đồng ý".<br>+ Chọn "Đồng ý": Hệ thống hủy toàn bộ dữ liệu đang thao tác, đóng màn hình nhập liệu, quay về màn hình nguồn đã mở hồ sơ và giữ nguyên trạng thái hồ sơ.<br>+ Chọn "Hủy bỏ": Hệ thống đóng popup, ở lại màn hình nhập liệu và giữ nguyên toàn bộ dữ liệu đang thao tác. |

<a id="432195-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin-ho-so-giay"></a>
#### 4.3.2.19.5. MH04 - Popup Trình ký kết quả cung cấp thông tin hồ sơ giấy

##### 4.3.2.19.5.1. Màn hình

![Popup Trình ký kết quả cung cấp thông tin hồ sơ giấy](images/CCTT_MH04_Popup_trinh_ky_ho_so_giay.png)

##### 4.3.2.19.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label, chỉ đọc.<br>- Hiển thị: **"Trình ký kết quả cung cấp thông tin: [Mã hồ sơ]"**, kèm nút đóng (×) ở góc phải. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Label, chỉ đọc.<br>- Mã hồ sơ giấy Yêu cầu cung cấp thông tin. |
| Số lượng kết quả tra cứu | String(50) | Có | Theo phiên tra cứu gần nhất | Control UI: Label, chỉ đọc.<br>- Có dữ liệu: hiển thị "[N] hồ sơ (Có kết quả)" (ví dụ: "03 hồ sơ (Có kết quả)").<br>- Không có dữ liệu: hiển thị "0 hồ sơ (Không có dữ liệu)". |
| File PDF kết quả cung cấp thông tin | File | Có | Theo kết xuất | Control UI: Dòng tệp đính kèm, chỉ đọc.<br>- Hiển thị biểu tượng PDF, tên tệp dạng `CCTT_[Mã hồ sơ]_Mau_13_v[Phiên bản].pdf`, dòng mô tả "Dự thảo Mẫu số 13 kèm watermark DỰ THẢO - [Dung lượng]".<br>- Kèm liên kết `Xem file` (mở tệp tại tab mới) và `Tải tệp` (tải tệp về máy).<br>- File được sinh theo [4.3.2.2.7. Quy tắc xử lý kết quả tra cứu và kết xuất PDF kết quả cung cấp thông tin](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43227-quy-tac-xu-ly-ket-qua-tra-cuu-va-ket-xuat-pdf-ket-qua-cung-cap-thong-tin). |
| Người trình ký | String(255) | Có | Cán bộ đăng nhập | Control UI: Label, chỉ đọc.<br>- Họ và tên Cán bộ đang thực hiện trình ký. |
| Dòng hướng dẫn | - | - | - | Control UI: Khung thông tin.<br>- Nội dung: "Bấm Tiếp tục để thiết lập các cấp trình ký (Lãnh đạo từng cấp, Ký nháy, Ký số, vị trí chữ ký) tại Bước 2." |
| Thiết lập các cấp trình ký | List(Object) | Có | Trình lần đầu: 01 cấp chưa chọn người ký | Control UI: Bước 2 của popup, mở khi bấm `Tiếp tục`.<br>- Tiêu đề `Trình ký kết quả cung cấp thông tin: [Mã hồ sơ]`, thanh bước gồm `Nhập thông tin` (đã xong) và `Thiết lập các cấp trình ký`.<br>- Bên trái: khung xem văn bản trình ký (chỉ xem), dòng tên tệp `KetQuaCCTT_[Mã hồ sơ].pdf · [Số trang] trang`.<br>- Bên phải: khối Thiết lập vị trí và kích thước chữ ký; mỗi cấp là một thẻ `Cấp [n]` (cấp cuối gắn nhãn `Cấp cuối`, `Ký số`) gồm `Lãnh đạo` (bắt buộc, Combobox, mặc định `-- Chọn Lãnh đạo --`, hiển thị `Họ tên - Chức vụ - Đơn vị`), checkbox `Ký nháy`, checkbox `Ký số` (cấp cuối luôn được chọn và khóa) và nút `Đặt chữ ký`.<br>- Nút `Thêm cấp`; `Nội dung trình`: Textarea, không bắt buộc, placeholder `Nhập nội dung trình Lãnh đạo...`.<br>- Thanh nút Bước 2: `Quay lại`, `Trình Lãnh đạo`.<br>- Quy tắc kiểm tra thiết lập các cấp ký theo [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-thiet-lap-cap-ky). |

##### 4.3.2.19.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file | Liên kết | Hệ thống mở file PDF dự thảo trong một tab mới của trình duyệt. |
| 2 | Tải tệp | Liên kết | Hệ thống tải file PDF dự thảo về máy người dùng. |
| 3 | Hủy | Nút | Đóng popup, không lưu file PDF dự thảo vừa sinh vào hồ sơ, giữ nguyên trạng thái hồ sơ và quay lại [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin](#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin). |
| 4 | Tiếp tục | Nút | Hệ thống mở Bước 2 `Thiết lập các cấp trình ký`, giữ nguyên dữ liệu Bước 1. |
| 5 | Quay lại | Nút (Bước 2) | Quay về Bước 1 của popup, giữ nguyên dữ liệu đã thiết lập. |
| 6 | Đặt chữ ký | Nút (Bước 2) | Hệ thống sinh ô ký của cấp tương ứng trên khung xem văn bản trình ký; Cán bộ kéo ô để đặt vị trí, kéo góc dưới phải để đổi kích thước. |
| 7 | Thêm cấp | Nút (Bước 2) | Hệ thống thêm một thẻ cấp ký mới vào khối Thiết lập vị trí và kích thước chữ ký; cấp mới thêm trở thành cấp cuối. |
| 8 | Trình Lãnh đạo | Nút (Bước 2) | TH1, TH2: Hệ thống kiểm tra thiết lập các cấp trình ký theo quy tắc của chức năng `Trình Lãnh đạo` tại [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-thiet-lap-cap-ky). |
|  |  |  | TH Hợp lệ: Hệ thống thực hiện:<br>- Khóa phiên bản dữ liệu tra cứu, kết quả tra cứu và file PDF dự thảo được trình; tạo phiếu trình gồm các cấp ký, người ký từng cấp, `Ký nháy`, `Ký số`, vị trí ô ký, `Nội dung trình`.<br>- Chuyển hồ sơ từ "Chờ giải quyết" (hoặc "Bị trả lại") sang "Chờ ký" theo [BR-CCTT-008], [BR-CCTT-009] và chuyển đến người ký ở Cấp 1.<br>- Đóng popup và MH03, quay về Tab "Hồ sơ chờ nhập liệu" - [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu](#432192-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu) và hiển thị [MSG-SUC-CCTT-008] dạng Toast. |
