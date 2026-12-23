#### 4.3.3.7. Văn bản quy phạm pháp luật (VBQPPL)

> Menu: Bồi thường nhà nước > Văn bản liên quan đến công tác BTNN > Văn bản quy phạm pháp luật. Màn hình mockup: `UI_Mockup/Website_Quan_tri/01_Quan_tri_he_thong/quan_ly_tu_lieu_vbqppl.html?system=btnn` (trang dùng chung với [phân hệ Biện pháp bảo đảm - Quản lý tư liệu VBQPPL - Biện pháp bảo đảm (Website Quản trị)](../2_Biện%20pháp%20bảo%20đảm/Quan_ly_tu_lieu_vbqppl.md); nội dung dưới đây áp dụng khi mở từ menu Bồi thường nhà nước).

##### 4.3.3.7.1. Mục đích

- Quản lý tập trung kho dữ liệu tư liệu văn bản quy phạm pháp luật, văn bản pháp quy phục vụ tra cứu, hướng dẫn áp dụng pháp luật trong công tác bồi thường nhà nước và công khai minh bạch hệ thống văn bản cho cá nhân, tổ chức.

- Cán bộ nghiệp vụ trực tiếp quản lý, đăng tải và cập nhật tư liệu văn bản; không có luồng phê duyệt của Lãnh đạo. Bản ghi được lưu và hiển thị trên danh sách ngay khi cán bộ bấm "Lưu thông tin".

- Quản lý Tình trạng hiệu lực pháp lý của từng văn bản để người dùng tra cứu đúng văn bản đang áp dụng.

\- Tên trường thống nhất với [Văn bản chỉ đạo, điều hành - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_VanBan_ChiDao_DieuHanh.md) (người dùng chốt 05/11/2026): `Số, ký hiệu` (String(100)) và `Trích yếu` (Text(2000)); `Số, ký hiệu` đứng trước `Trích yếu` tại vùng tìm kiếm và lưới; form Thêm mới/Sửa và Xem chi tiết theo bố cục Văn bản chỉ đạo, điều hành: `Số, ký hiệu` ở đầu form, `Trích yếu` (ô nhiều dòng) sau các trường thông tin, trước `Tóm tắt nội dung`.

\- Dữ liệu: menu Bồi thường nhà nước dùng kho dữ liệu riêng, không dùng chung với [phân hệ Biện pháp bảo đảm - Quản lý tư liệu VBQPPL - Biện pháp bảo đảm (Website Quản trị)](../2_Biện%20pháp%20bảo%20đảm/Quan_ly_tu_lieu_vbqppl.md) (người dùng chốt 05/11/2026); văn bản thêm, sửa, xóa tại menu này không hiển thị ở [phân hệ Biện pháp bảo đảm - Quản lý tư liệu VBQPPL - Biện pháp bảo đảm (Website Quản trị)](../2_Biện%20pháp%20bảo%20đảm/Quan_ly_tu_lieu_vbqppl.md) và ngược lại.

*a. Phân quyền*

- Quyền truy cập và quyền thao tác của người dùng theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan).
- Người dùng không có quyền Thêm mới, Sửa, Xóa: chỉ xem; không hiển thị nút `Thêm mới`; thao tác `Sửa`, `Xóa` trên lưới hiển thị mờ, không cho thao tác, tooltip `Không có quyền sửa văn bản này` / `Không có quyền xóa văn bản này`; [màn hình Chi tiết - MH02 - Màn hình Chi tiết thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh02) không hiển thị nút `Sửa`, `Xóa`.

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập thành công vào Website Quản trị.

- Người dùng được phân quyền truy cập chức năng `Văn bản quy phạm pháp luật` thuộc menu `Văn bản liên quan đến công tác BTNN`.

- Dữ liệu tham chiếu:
  + [Danh mục Loại văn bản quy phạm pháp luật - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-21) [DM_21]: Luật, Nghị định, Thông tư, Quyết định, Nghị quyết, Chỉ thị, Thông tư liên tịch, Khác.
  + [Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-61) [DM_61].

*c. Quy tắc dữ liệu*

- Hệ thống không tự thay đổi `Ngày ban hành`, `Ngày có hiệu lực`, `Ngày tạo` của bản ghi; các ngày chỉ thay đổi khi người dùng Sửa và lưu.
- Ngày hiển thị và nhập theo định dạng `dd/mm/yyyy` (không phụ thuộc ngôn ngữ trình duyệt); thời điểm theo định dạng `hh:mm dd/mm/yyyy`.

---

<a id="vbqppl-mh01"></a>
##### 4.3.3.7.2. MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL

###### 4.3.3.7.2.1. Màn hình

![MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL](images/UC_MH01_Danh_sach_tu_lieu_vbqppl.png)

###### 4.3.3.7.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label.<br>- Hiển thị "Văn bản quy phạm pháp luật" (tên mục Menu). |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Số, ký hiệu | String(100) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập số, ký hiệu...".<br>- Tìm gần đúng theo Số, ký hiệu; không phân biệt hoa thường, có dấu/không dấu. |
| Trích yếu | Text(2000) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập trích yếu...".<br>- Tìm gần đúng theo Trích yếu; không phân biệt hoa thường, có dấu/không dấu. |
| Loại văn bản | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Gồm "Tất cả" và các giá trị [Danh mục Loại văn bản quy phạm pháp luật - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-21) [DM_21].<br>- Chọn "Khác": lọc các văn bản có Loại văn bản là "Khác" (mọi giá trị `Loại văn bản khác`). |
| Cơ quan ban hành | String(255) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập cơ quan ban hành...".<br>- Tìm gần đúng theo tên cơ quan ban hành văn bản; không phân biệt hoa thường, có dấu/không dấu. |
| Tình trạng hiệu lực | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>- Lọc theo Tình trạng hiệu lực của văn bản.<br>- Gồm `Tất cả` và các giá trị đang hoạt động của [Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-61) [DM_61]. |
| Từ ngày ban hành | Date | Không | Trống | Control UI: Date picker, cho phép nhập tay.<br>- Placeholder: "dd/mm/yyyy".<br>- Nhập điều kiện lọc ngày ban hành bắt đầu, định dạng `dd/mm/yyyy`.<br>- Mặc định để trống để hiển thị toàn bộ văn bản (gồm văn bản ban hành đã lâu).<br>- Sai định dạng hoặc ngày không có thật: hiển thị [MSG-ERR-BTNN-HTTL-004] ngay dưới ô khi bấm `Tìm kiếm`. |
| Đến ngày ban hành | Date | Không | Trống | Control UI: Date picker, cho phép nhập tay.<br>- Placeholder: "dd/mm/yyyy".<br>- Nhập điều kiện lọc ngày ban hành kết thúc, định dạng `dd/mm/yyyy`.<br>- Sai định dạng hoặc ngày không có thật: hiển thị [MSG-ERR-BTNN-HTTL-004] ngay dưới ô khi bấm `Tìm kiếm`.<br>- `Từ ngày ban hành` lớn hơn `Đến ngày ban hành`: vi phạm [BR-VAL-007], hiển thị [MSG-ERR-VAL-007] ngay dưới ô `Đến ngày ban hành`. |
| **II. Thống kê nhanh** | | | | |
| Tất cả | Integer(10) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị tổng số bản ghi đang không bị xóa mềm.<br>- Nhấp chọn để lọc nhanh danh sách toàn bộ tư liệu văn bản; đồng thời thiết lập ô "Tình trạng hiệu lực" ở Bộ lọc tìm kiếm về giá trị mặc định ("Tất cả"). |
| [Tên giá trị Tình trạng hiệu lực] | Integer(10) | Không | Theo dữ liệu hệ thống | Control UI: Button.<br>- Mỗi giá trị đang hoạt động của [Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-61) [DM_61] 01 nút, theo thứ tự trong danh mục.<br>- Chỉ đọc.<br>- Hiển thị số văn bản có Tình trạng hiệu lực là giá trị tương ứng.<br>- Nhấp chọn để lọc nhanh danh sách theo giá trị tương ứng; đồng thời cập nhật giá trị đó vào ô "Tình trạng hiệu lực" ở khối Bộ lọc tìm kiếm. |
| **III. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải trang đầu tiên (Trang 1) với số lượng mặc định 20 bản ghi.<br>- Sắp xếp mặc định: Sắp xếp theo "Ngày ban hành" giảm dần.<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Theo trang hiện tại | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Số, ký hiệu | String(100) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Trích yếu | Text(2000) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi, hiển thị dạng văn bản thường (không phải liên kết). |
| Loại văn bản | Enum(String(50)) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi.<br>- Loại văn bản "Khác": hiển thị `Khác ([Loại văn bản khác])`. |
| Cơ quan ban hành | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Ngày ban hành | Date | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Định dạng `dd/mm/yyyy`. |
| Ngày có hiệu lực | Date | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Định dạng `dd/mm/yyyy`. |
| Cán bộ xử lý | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Họ và tên cán bộ đã thêm mới bản ghi (người tạo); hệ thống tự ghi nhận khi Thêm mới, không sửa được.<br>- Cho phép sắp xếp. |
| Đơn vị thực hiện | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Cơ quan của `Cán bộ xử lý`: Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước (đơn vị công tác thuộc Cục), Bộ Tư pháp (đơn vị công tác thuộc Bộ Tư pháp, ngoài Cục) hoặc Sở Tư pháp của người tạo; hệ thống tự ghi nhận khi Thêm mới, không sửa được; đặt ngay sau cột `Cán bộ xử lý`.<br>- Hiển thị với mọi người dùng (văn bản dùng chung toàn quốc).<br>- Cho phép sắp xếp. |
| Tình trạng | Enum(String(50)) | Không | Theo dữ liệu hệ thống | Control UI: Badge.<br>- Chỉ đọc.<br>- [Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-61) [DM_61]; hiển thị tên giá trị hiện hành của bản ghi.<br>- Màu badge theo quy tắc tại Danh mục Tình trạng hiệu lực [DM_61]. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: chỉ cho phép thao tác khi người dùng có quyền Thêm mới, Sửa, Xóa theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan); trường hợp khác hiển thị mờ, tooltip `Không có quyền sửa văn bản này`.<br>+ Xóa: chỉ cho phép thao tác khi người dùng có quyền Thêm mới, Sửa, Xóa theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan); trường hợp khác hiển thị mờ, tooltip `Không có quyền xóa văn bản này`.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Phân trang | - | - | 20 bản ghi/trang | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [quy tắc chung của hệ thống - Quy chuẩn hiển thị lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach). |

###### 4.3.3.7.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới: |
| | | | **TH1 - Ngày không hợp lệ**: `Từ ngày ban hành` hoặc `Đến ngày ban hành` sai định dạng `dd/mm/yyyy` hoặc không có thật trên lịch: hệ thống tô viền đỏ ô lỗi, hiển thị [MSG-ERR-BTNN-HTTL-004] ngay dưới ô và không thực hiện tìm kiếm. |
| | | | **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày ban hành` lớn hơn `Đến ngày ban hành`, vi phạm [BR-VAL-007]: hệ thống tô viền đỏ 02 ô, hiển thị [MSG-ERR-VAL-007] ngay dưới ô `Đến ngày ban hành` và không thực hiện tìm kiếm (danh sách giữ nguyên kết quả trước đó). |
| | | | **TH Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống lọc và hiển thị danh sách các bản ghi thỏa mãn đồng thời các tiêu chí tìm kiếm/lọc đã nhập/chọn (Ngày ban hành trong khoảng [Từ ngày; Đến ngày], bao gồm hai đầu mút), hiển thị kết quả lên bảng và đưa về Trang 1; không hiển thị thông báo Toast. |
| | | | **TH Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ (Disabled); nút "Kết xuất Excel" ở trạng thái khóa mờ kèm tooltip *"Không có dữ liệu để kết xuất Excel"*. |
| 2 | Xóa bộ lọc | Button | Hệ thống xóa toàn bộ tiêu chí tìm kiếm đã nhập/chọn, thiết lập các ô lọc về giá trị mặc định (ô nhập trống, combobox "Tất cả", `Từ ngày ban hành`/`Đến ngày ban hành` trống), ẩn thông báo lỗi ngày, đặt lọc nhanh về "Tất cả", đưa trang hiện tại về Trang 1 và tải lại danh sách tư liệu VBQPPL; không hiển thị thông báo Toast. |
| 3 | Thao tác lọc nhanh | Button | Khi người dùng nhấp chọn thẻ lọc nhanh, hệ thống lọc danh sách theo điều kiện tương ứng:<br>+ Tất cả: Hiển thị toàn bộ danh sách tư liệu văn bản đang áp dụng, đồng thời thiết lập ô "Tình trạng hiệu lực" ở Bộ lọc tìm kiếm về "Tất cả".<br>+ Nút giá trị [Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-61) [DM_61]: Lọc các văn bản có Tình trạng hiệu lực là giá trị đó, đồng thời cập nhật giá trị đó vào ô "Tình trạng hiệu lực" ở Bộ lọc tìm kiếm.<br>Đồng thời cập nhật trạng thái kích hoạt của thẻ lọc và đưa danh sách về Trang 1.<br><br>**TH Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa (`colspan`), in nghiêng với nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"*; các nút điều hướng trang bị khóa mờ; nút "Kết xuất Excel" bị khóa mờ kèm tooltip *"Không có dữ liệu để kết xuất Excel"*. |
| 4 | Thêm mới | Button | Chỉ hiển thị khi người dùng có quyền Thêm mới, Sửa, Xóa theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan).<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh03) ở chế độ Thêm mới với form thông tin để trống. |
| 5 | Kết xuất Excel | Button | - Theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel): định dạng tệp, font chữ, căn lề, dòng tiêu đề, dòng thông tin, footer, ghi nhật ký.<br>- Danh sách rỗng: nút hiển thị mờ, không click được, tooltip theo [MSG-WRN-SYS-001] ([BR-EXP-040]); gọi kết xuất từ điểm khác khi danh sách rỗng: không kết xuất, hiển thị [MSG-WRN-SYS-001].<br>- Có dữ liệu: tải tệp `.xlsx` gồm toàn bộ văn bản theo bộ lọc, lọc nhanh và sắp xếp hiện tại (không theo trang), hiển thị [MSG-SUC-BTNN-HTTL-003].<br>- Tên tệp: `yyyyMMdd_Quan_ly_thong_tin_tu_lieu_VBQPPL.xlsx`.<br>- Dòng 1 (tiêu đề): `DANH SÁCH TƯ LIỆU VĂN BẢN QUY PHẠM PHÁP LUẬT`.<br>- Dòng 2 (thông tin): `Ngày ban hành: Từ ngày [Từ ngày ban hành] đến ngày [Đến ngày ban hành]` theo khoảng ngày đang áp dụng; không nhập khoảng ngày: `Thời điểm xuất: dd/mm/yyyy HH:mm`.<br>- Cột xuất: theo lưới (gồm `Cán bộ xử lý`, `Đơn vị thực hiện`), bỏ cột `Thao tác`. |
| 6 | Sắp xếp cột | Header cột | Áp dụng trên các cột: `Số, ký hiệu`, `Trích yếu`, `Loại văn bản`, `Cơ quan ban hành`, `Ngày ban hành`, `Ngày có hiệu lực`. |
| | | | **TH1 - Chọn lại cột đang sắp xếp**: Hệ thống đảo chiều sắp xếp tăng dần / giảm dần. |
| | | | **TH2 - Chọn cột khác**: Hệ thống thiết lập cột được chọn làm tiêu chí sắp xếp hiện hành và cập nhật lại thứ tự bản ghi trên bảng. |
| 7 | Row click | Row click | Khi người dùng click vào bất kỳ vị trí nào trên dòng dữ liệu (trừ các nút thao tác), hệ thống mở [MH02 - Màn hình Chi tiết thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh02) ở chế độ chỉ xem. |
| 8 | Sửa | Icon button | Chỉ cho phép thao tác khi người dùng có quyền Thêm mới, Sửa, Xóa theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan); trường hợp khác hiển thị mờ.<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh03) ở chế độ Sửa với toàn bộ dữ liệu hiện tại của văn bản được điền sẵn vào các trường. |
| 9 | Xóa | Icon button | Chỉ cho phép thao tác khi người dùng có quyền Thêm mới, Sửa, Xóa theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan); trường hợp khác hiển thị mờ.<br>- Hệ thống hiển thị popup `Xác nhận xóa` [MSG-CFM-SYS-001] ("Bạn có chắc chắn muốn xóa bản ghi [Số, ký hiệu] không?"), nút `Hủy bỏ` / `Đồng ý` (như Văn bản chỉ đạo, điều hành). Chọn `Hủy bỏ`: đóng popup, không xóa. Chọn `Đồng ý`: hệ thống thực hiện xóa mềm bản ghi, ẩn khỏi bảng dữ liệu, cập nhật lại chỉ số thống kê và hiển thị thông báo thành công [MSG-SUC-BTNN-HTTL-008].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa (người dùng đang đăng nhập), Thời điểm xóa (`hh:mm dd/mm/yyyy`). |
| 10 | Phân trang & chuyển trang | Pagination | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [quy tắc chung của hệ thống - Quy chuẩn hiển thị lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach). |

---

<a id="vbqppl-mh02"></a>
##### 4.3.3.7.3. MH02 - Màn hình Chi tiết thông tin tư liệu VBQPPL

###### 4.3.3.7.3.1. Màn hình

![MH02 - Màn hình Chi tiết thông tin tư liệu VBQPPL](images/UC_MH02_Chi_tiet_tu_lieu_vbqppl.png)

###### 4.3.3.7.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String | Không | "Chi tiết Văn bản quy phạm pháp luật" | Control UI: Label.<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại như MH01.<br>- Dạng trang (không phải popup), hiển thị như MH03.<br>- Các trường hiển thị chỉ đọc (không cho nhập), ẩn dấu `*`. |
| **I. Thông tin văn bản** | | | | |
| Số, ký hiệu | String(100) | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc). |
| Loại văn bản | Enum(String(50)) | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc). |
| Loại văn bản khác | String(100) | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc).<br>- Chỉ hiển thị khi `Loại văn bản` là "Khác". |
| Cơ quan ban hành | String(255) | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc). |
| Ngày ban hành | Date | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc).<br>- Định dạng `dd/mm/yyyy`. |
| Ngày có hiệu lực | Date | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc).<br>- Định dạng `dd/mm/yyyy`; trống thì để trống. |
| Tình trạng hiệu lực | Enum(String(50)) | Không | Theo dữ liệu bản ghi | Control UI: Badge (chỉ đọc).<br>- [Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-61) [DM_61]; hiển thị tên giá trị hiện hành của bản ghi.<br>- Màu badge theo quy tắc tại Danh mục Tình trạng hiệu lực [DM_61]. |
| Trích yếu | Text(2000) | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc). |
| Tóm tắt nội dung | Text(2000) | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc). |
| **II. Tài liệu đính kèm** | List(Object) | Không | Theo dữ liệu bản ghi | Control UI: Bảng chỉ đọc theo [BR-FILE-014], tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` (tên tệp; dòng không có tệp hiển thị "--") \| `Thao tác` (`Xem file`, `Tải file`; chỉ hiển thị khi dòng có tệp, dòng không có tệp hiển thị "--").<br>- Bản ghi không có tài liệu: không hiển thị khối. |
| Cán bộ xử lý | String(255) | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc).<br>- Người tạo bản ghi.<br>- Hiển thị dưới bảng Tài liệu đính kèm, trên Lịch sử cập nhật (như Văn bản chỉ đạo, điều hành). |
| Đơn vị thực hiện | String(255) | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc).<br>- Cơ quan của Cán bộ xử lý, như cột `Đơn vị thực hiện` tại [MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh01). |
| Người cập nhật, thời điểm cập nhật | String | Không | Theo dữ liệu bản ghi | Control UI: Label (chỉ đọc).<br>- Dạng `{Họ tên} - hh:mm dd/mm/yyyy`: lần Thêm mới hoặc lần Sửa có thay đổi gần nhất (như Văn bản chỉ đạo, điều hành). |
| **III. Lịch sử cập nhật** | List(Object) | Không | Theo dữ liệu bản ghi | Control UI: Data grid (chỉ đọc), hiển thị ở cuối màn hình.<br>- Tiêu đề khối: `Lịch sử cập nhật`, có icon đồng hồ phía trước.<br>- 04 cột:<br>+ `Thời gian`: thời điểm lưu, định dạng `dd/mm/yyyy hh:mm`.<br>+ `Người thực hiện`: họ tên người dùng đã Sửa.<br>+ `Thao tác`: `Cập nhật thông tin`.<br>+ `Nội dung xử lý`: nội dung thay đổi, mỗi thay đổi 01 dòng.<br>- Sắp xếp mới nhất ở trên.<br>- Ghi nhận theo [Quy tắc ghi Lịch sử cập nhật - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-lich-su-cap-nhat).<br>- Bản ghi chưa có lịch sử cập nhật: không hiển thị khối.<br>- Không có chức năng sửa, xóa dòng lịch sử. |

###### 4.3.3.7.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file | Icon button | Chỉ hiển thị khi dòng có tệp.<br>- Khi click `Xem file` tại dòng tài liệu, hệ thống mở nội dung tệp theo quy tắc xem file tại [BR-FILE-014]. |
| 2 | Tải file | Icon button | Chỉ hiển thị khi dòng có tệp.<br>- Khi click `Tải file` tại dòng tài liệu, hệ thống tải tệp về máy người dùng. |
| 3 | Sửa | Button | Chỉ hiển thị khi người dùng có quyền Thêm mới, Sửa, Xóa theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan) (mục a).<br>- Khi người dùng click nút "Sửa" ở chân màn hình, hệ thống chuyển sang [MH03 - Màn hình Thêm mới/Sửa thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh03) ở chế độ Sửa với toàn bộ dữ liệu của văn bản đang xem để cán bộ chỉnh sửa. |
| 4 | Xóa | Button | Chỉ hiển thị khi người dùng có quyền Thêm mới, Sửa, Xóa theo [Văn bản liên quan đến công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-van-ban-lien-quan) (mục a).<br>- Khi người dùng click nút "Xóa" ở chân màn hình, hệ thống đóng màn hình chi tiết, quay lại [MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh01) và hiển thị popup `Xác nhận xóa` [MSG-CFM-SYS-001] ("Bạn có chắc chắn muốn xóa bản ghi [Số, ký hiệu] không?"), nút `Hủy bỏ` / `Đồng ý` (như Văn bản chỉ đạo, điều hành). Chọn `Hủy bỏ`: đóng popup, không xóa. Chọn `Đồng ý`: hệ thống thực hiện xóa mềm bản ghi, ẩn khỏi bảng dữ liệu, cập nhật lại chỉ số thống kê và hiển thị thông báo thành công [MSG-SUC-BTNN-HTTL-008].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa (người dùng đang đăng nhập), Thời điểm xóa (`hh:mm dd/mm/yyyy`). |
| 5 | Đóng | Button | Luôn hiển thị.<br>- Khi người dùng click nút "Đóng" ở chân màn hình, hệ thống đóng màn hình chi tiết và quay lại [MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh01). |

---

<a id="vbqppl-mh03"></a>
##### 4.3.3.7.4. MH03 - Màn hình Thêm mới/Sửa thông tin tư liệu VBQPPL

###### 4.3.3.7.4.1. Màn hình

![MH03 - Màn hình Thêm mới/Sửa thông tin tư liệu VBQPPL](images/UC_MH03_Them_moi_sua_tu_lieu_vbqppl.png)

###### 4.3.3.7.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String | Không | Theo chế độ | Control UI: Label.<br>- Thêm mới: "Thêm mới Văn bản quy phạm pháp luật".<br>- Sửa: "Sửa Văn bản quy phạm pháp luật".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), không có dòng tiêu đề form bên dưới; đóng form thì tiêu đề trở lại như MH01.<br>- Dạng trang (không phải popup): khi mở, ẩn danh sách MH01, form hiển thị rộng hết trang ngay dưới khối tiêu đề màn hình; đóng form thì quay lại danh sách.<br>- Các popup xác nhận, cảnh báo vẫn hiển thị dạng popup. |
| **I. Thông tin văn bản** | | | | |
| Số, ký hiệu | String(100) | Có | Trống | Control UI: Text input.<br>- Nhập số, ký hiệu pháp quy; tối đa 100 ký tự. |
| Loại văn bản | Enum(String(50)) | Có | -- Lựa chọn -- | Control UI: Combobox.<br>- Tham chiếu [Danh mục Loại văn bản quy phạm pháp luật - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-21) [DM_21]: Luật, Nghị định, Thông tư, Quyết định, Nghị quyết, Chỉ thị, Thông tư liên tịch, Khác.<br>- Chọn "Khác": hiển thị ô `Loại văn bản khác`. |
| Loại văn bản khác | String(100) | Có (khi hiển thị) | Trống | Control UI: Text input.<br>- Placeholder: "Nhập loại văn bản khác".<br>- Chỉ hiển thị khi `Loại văn bản` là "Khác"; tối đa 100 ký tự.<br>- Đổi `Loại văn bản` sang giá trị khác "Khác": ẩn ô, không lưu giá trị. |
| Cơ quan ban hành | String(255) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Nhập cơ quan ban hành".<br>- Nhập tên cơ quan ban hành văn bản; tối đa 255 ký tự.<br>- Thống nhất cách nhập giữa Văn bản quy phạm pháp luật và Văn bản chỉ đạo, điều hành (người dùng chốt 10/11/2026). |
| Ngày ban hành | Date | Có | Trống | Control UI: Date picker, cho phép nhập tay.<br>- Placeholder: "dd/mm/yyyy"; nhập hoặc chọn ngày ban hành văn bản, định dạng `dd/mm/yyyy`.<br>- Lịch chọn không cho chọn ngày sau ngày hiện tại.<br>- Ràng buộc: Ngày ban hành phải nhỏ hơn hoặc bằng ngày hiện tại; vi phạm hiển thị [MSG-ERR-VAL-008] ngay dưới ô. |
| Ngày có hiệu lực | Date | Không | Trống | Control UI: Date picker, cho phép nhập tay.<br>- Placeholder: "dd/mm/yyyy"; nhập hoặc chọn ngày có hiệu lực của văn bản, định dạng `dd/mm/yyyy`.<br>- Ràng buộc: nếu nhập, Ngày có hiệu lực phải lớn hơn hoặc bằng Ngày ban hành; vi phạm hiển thị [MSG-ERR-BTNN-HTTL-005] ngay dưới ô. |
| Tình trạng hiệu lực | Enum(String(50)) | Có | Còn hiệu lực | Control UI: Combobox.<br>- [Danh mục Tình trạng hiệu lực - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-61) [DM_61].<br>- Chọn Tình trạng hiệu lực pháp lý của văn bản.<br>- Chỉ gồm giá trị đang hoạt động; khi Sửa bản ghi có giá trị đã Ngừng hoạt động: vẫn hiển thị giá trị đó. |
| Trích yếu | Text(2000) | Có | Trống | Control UI: Textarea (3 dòng, cho phép kéo giãn dọc).<br>- Nhập trích yếu nội dung văn bản; tối đa 2000 ký tự. |
| Tóm tắt nội dung | Text(2000) | Không | Trống | Control UI: Textarea.<br>- Nhập tóm tắt nội dung chính của văn bản; tối đa 2000 ký tự. |
| **II. Tài liệu đính kèm** | List(Object) | Có | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Định dạng tệp `.pdf`; sai định dạng hiển thị [MSG-ERR-FILE-007] ngay dưới ô tệp và không nhận tệp.<br>- Dưới nút `Thêm tài liệu` hiển thị ghi chú "Chỉ nhận tệp .pdf.".<br>- Chọn tệp khi `Tên tài liệu, văn bản` đang trống: hệ thống điền tên tệp (bỏ phần mở rộng) vào ô tên.<br>- Bắt buộc tối thiểu 01 dòng đủ `Tên tài liệu, văn bản` và tệp; dòng đã nhập phải đủ cả 02 thông tin; dòng trống không lưu.<br>- Dữ liệu cũ chỉ có tên tệp: hiển thị 01 dòng/tệp, `Tên tài liệu, văn bản` là tên tệp bỏ phần mở rộng.<br>- Áp dụng [BR-FILE-014]. |

###### 4.3.3.7.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu thông tin | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và lưu trực tiếp theo các trường hợp bên dưới (không qua phê duyệt): |
| | | | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001], hệ thống tô viền đỏ các ô lỗi (`.is-invalid`), hiển thị cảnh báo lỗi [MSG-ERR-VAL-001] ngay phía dưới từng ô và tự động focus con trỏ vào ô lỗi đầu tiên; không dùng Toast.<br>- Gồm cả: `Loại văn bản` là "Khác" mà bỏ trống `Loại văn bản khác`; bảng `Tài liệu đính kèm` không có dòng nào đủ Tên + tệp, hoặc có dòng thiếu Tên/tệp ([BR-FILE-014]). |
| | | | **TH2 - Dữ liệu không hợp lệ**: Kiểm tra và phát hiện lỗi:<br>+ `Ngày ban hành` hoặc `Ngày có hiệu lực` sai định dạng `dd/mm/yyyy` hoặc không có thật trên lịch: hệ thống hiển thị [MSG-ERR-BTNN-HTTL-004] ngay dưới ô và không cho phép lưu.<br>+ `Ngày ban hành` lớn hơn ngày hiện tại (ràng buộc: Ngày ban hành ≤ ngày hiện tại): hệ thống hiển thị [MSG-ERR-VAL-008] ngay dưới ô và không cho phép lưu.<br>+ `Ngày có hiệu lực` nhỏ hơn `Ngày ban hành` (ràng buộc: Ngày có hiệu lực ≥ Ngày ban hành): hệ thống hiển thị [MSG-ERR-BTNN-HTTL-005] ngay dưới ô `Ngày có hiệu lực` và không cho phép lưu.<br>+ Tệp không phải `.pdf`: xử lý ngay khi chọn tệp, hiển thị [MSG-ERR-FILE-007]. |
| | | | **TH3 - Trùng văn bản**: Văn bản được xác định bởi 04 thông tin `Số, ký hiệu`, `Trích yếu`, `Ngày ban hành`, `Loại văn bản` (Loại văn bản "Khác" so sánh cả `Loại văn bản khác`). Nếu cả 04 thông tin trùng với một văn bản khác đang tồn tại (chưa bị xóa) trên hệ thống, hệ thống viền đỏ 04 ô này, hiển thị cảnh báo [MSG-ERR-BTNN-HTTL-006] dưới ô `Trích yếu` và không cho phép lưu.<br>- So sánh sau khi bỏ khoảng trắng thừa, không phân biệt hoa thường.<br>- Ở chế độ Sửa, hệ thống bỏ qua chính bản ghi đang sửa. |
| | | | **TH4 - Trùng Số, ký hiệu**: Dữ liệu hợp lệ, không trùng đủ 04 thông tin xác định văn bản nhưng `Số, ký hiệu` trùng với một hoặc nhiều văn bản khác đang tồn tại (chưa bị xóa); so sánh sau khi bỏ khoảng trắng thừa, không phân biệt hoa thường. Hệ thống không chặn lưu, mở [Popup Cảnh báo trùng số, ký hiệu - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-popup-trung) để người dùng quyết định:<br>+ Chọn `Tiếp tục lưu`: hệ thống lưu như TH5/TH6.<br>+ Chọn `Hủy`: hệ thống đóng popup cảnh báo, giữ nguyên dữ liệu đang nhập trên form để người dùng sửa. |
| | | | **TH5 - Hợp lệ - Thêm mới**: Hệ thống lưu bản ghi đúng các ngày người dùng đã nhập, ghi nhận người tạo (người dùng đang đăng nhập) và ngày tạo, ghi nhận người cập nhật, thời điểm cập nhật (`hh:mm dd/mm/yyyy`), không ghi Lịch sử cập nhật, đóng màn hình form, quay lại [MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh01), hiển thị ngay bản ghi trên danh sách (quy tắc hiển thị bản ghi vừa lưu bên dưới), cập nhật chỉ số thống kê và hiển thị thông báo thành công [MSG-SUC-BTNN-HTTL-004]. |
| | | | **TH6 - Hợp lệ - Sửa**: Hệ thống cập nhật bản ghi; có thay đổi thì ghi nhận người cập nhật (người dùng đang đăng nhập), thời điểm cập nhật (`hh:mm dd/mm/yyyy`) và ghi Lịch sử cập nhật theo [Quy tắc ghi Lịch sử cập nhật - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-lich-su-cap-nhat), đóng màn hình form, quay lại [MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh01), hiển thị bản ghi vừa lưu trên danh sách, làm mới chỉ số thống kê, hiển thị thông báo thành công [MSG-SUC-BTNN-HTTL-005]. |
| | | | **Hiển thị bản ghi vừa lưu (TH5, TH6)**: nếu bản ghi vừa lưu không thỏa bộ lọc tìm kiếm / lọc nhanh đang áp dụng, hệ thống đặt lại bộ lọc về giá trị mặc định (như `Xóa bộ lọc`); danh sách chuyển tới trang chứa bản ghi vừa lưu theo thứ tự sắp xếp hiện tại. |
| 2 | Tải file | Button | Tại dòng tài liệu: mở hộp chọn tệp; tệp hợp lệ theo [BR-FILE-014] hiển thị tên tệp, dung lượng thay cho nút. |
| 3 | Xem file | Icon button | Chỉ cho phép thao tác khi dòng đã có tệp; trường hợp khác hiển thị mờ.<br>- Mở tệp tại tab trình duyệt mới. |
| 4 | Xóa | Icon button | Xóa dòng tài liệu khỏi bảng ngay (không hỏi xác nhận) theo [BR-FILE-014]; chỉ có hiệu lực sau khi `Lưu thông tin`. |
| 5 | Thêm tài liệu | Button | Thêm 01 dòng trống vào cuối bảng `Tài liệu đính kèm`. |
| 6 | Hủy | Button | Khi người dùng click nút "Hủy" ở chân màn hình, hệ thống đóng màn hình form và quay lại [MH01 - Màn hình Danh sách thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh01); dữ liệu vừa nhập chưa lưu bị hủy bỏ. |

<a id="vbqppl-lich-su-cap-nhat"></a>
**Quy tắc ghi Lịch sử cập nhật**

\- Hệ thống tự ghi khi lưu bản ghi ở chế độ Sửa; không có nút, popup riêng. Thêm mới không ghi.

\- Sửa: so sánh dữ liệu trước và sau khi lưu; có ít nhất 01 thay đổi thì ghi 01 dòng, không có thay đổi thì không ghi. `Nội dung xử lý`, mỗi thay đổi 01 dòng:<br>+ `Số, ký hiệu`, `Trích yếu`, `Loại văn bản` (gồm `Loại văn bản khác`, dạng `Khác ([Loại văn bản khác])`), `Cơ quan ban hành`, `Ngày ban hành`, `Ngày có hiệu lực`, `Tình trạng hiệu lực`: dạng `[Tên trường]: [Giá trị cũ] → [Giá trị mới]`, ví dụ "Tình trạng hiệu lực: Còn hiệu lực → Hết hiệu lực"; giá trị trống ghi "(trống)".<br>+ `Tóm tắt nội dung`: chỉ ghi "Tóm tắt nội dung: đã cập nhật".<br>+ `Tài liệu đính kèm`: dòng tài liệu được thêm ghi "Tài liệu đính kèm: thêm [Tên tài liệu] ([Tên tệp])"; dòng bị xóa ghi "Tài liệu đính kèm: xóa [Tên tài liệu] ([Tên tệp])".

\- `Thời gian`: thời điểm lưu (`dd/mm/yyyy hh:mm`); `Người thực hiện`: họ tên người dùng đang đăng nhập; `Thao tác`: `Cập nhật thông tin`.

---

<a id="vbqppl-popup-trung"></a>
##### 4.3.3.7.5. Popup Cảnh báo trùng số, ký hiệu

###### 4.3.3.7.5.1. Màn hình

![Popup Cảnh báo trùng số, ký hiệu](images/UC_POPUP_Canh_bao_trung_so_hieu_vbqppl.png)

###### 4.3.3.7.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label<br>Hiển thị "Cảnh báo trùng số, ký hiệu". |
| Nội dung cảnh báo | - | - | - | Control UI: Label<br>Theo [MSG-WRN-BTNN-HTTL-002]. Hiển thị "Số, ký hiệu "[Số, ký hiệu đang nhập]" đã tồn tại ở văn bản:", tiếp theo mỗi văn bản trùng số, ký hiệu hiển thị 01 dòng dạng "- [Trích yếu] ([Loại văn bản], ban hành ngày [dd/mm/yyyy])", cuối cùng là câu hỏi "Bạn có muốn tiếp tục lưu không?". |

###### 4.3.3.7.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tiếp tục lưu | Button | Hệ thống đóng popup cảnh báo và lưu bản ghi theo TH5 (Thêm mới) hoặc TH6 (Sửa) của chức năng `Lưu thông tin` tại [MH03 - Màn hình Thêm mới/Sửa thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh03). |
| 2 | Hủy | Button | Khi người dùng click nút "Hủy" ở chân popup hoặc biểu tượng đóng ở góc phải tiêu đề popup, hệ thống đóng popup cảnh báo, không lưu và giữ nguyên dữ liệu đang nhập tại [MH03 - Màn hình Thêm mới/Sửa thông tin tư liệu VBQPPL - Văn bản quy phạm pháp luật - Công tác bồi thường nhà nước (Website Quản trị)](#vbqppl-mh03). |