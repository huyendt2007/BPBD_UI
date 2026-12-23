### 4.3.2.29. Ban hành văn bản

<a id="bhbp-muc-dich" name="bhbp-muc-dich"></a>
#### 4.3.2.29.1. Mục đích

\- Cho phép người xử lý ban hành (xác định theo quy tắc 2 của mục *c. Quy tắc chung*) đóng dấu cơ quan và ban hành văn bản điện tử của Module Biện pháp bảo đảm đã được người ký ở cấp cuối ký số, hoặc trả lại văn bản cho người trình.

\- Văn bản điện tử của Module Biện pháp bảo đảm luôn đi qua bước đóng dấu, ban hành; hồ sơ chỉ chuyển sang trạng thái kết thúc (`Hoàn thành`, `Bị từ chối`) khi văn bản được đóng dấu, ban hành. Luồng trạng thái theo [Bảng chuyển trạng thái BPBĐ và thao tác theo trạng thái - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/06_Bang_chuyen_trang_thai_BPBD.md).

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ban hành văn bản - Phân quyền hệ thống - Biện pháp bảo đảm (Website Quản trị)](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-ban-hanh).

\- Ngoài quyền chức năng, người dùng chỉ thấy và xử lý văn bản thuộc phạm vi dữ liệu theo quy tắc 2 của mục *c. Quy tắc chung*.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng truy cập menu `Ban hành văn bản` của phân hệ Biện pháp bảo đảm, đặt ngay sau menu `Ký duyệt hồ sơ`.

<a id="bhbp-quy-tac" name="bhbp-quy-tac"></a>
*c. Quy tắc chung*

| STT | Nội dung | Quy tắc |
| :-- | :--- | :--- |
| 1 | <a id="bhbp-loai-van-ban" name="bhbp-loai-van-ban"></a>Văn bản đi qua bước đóng dấu, ban hành | - Văn bản điện tử đã được người ký ở cấp cuối ký số thành công theo [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md); hồ sơ ở trạng thái `Chờ ban hành`.<br>- Gồm 07 tên văn bản dưới đây. Mỗi văn bản ghi loại hồ sơ, mẫu, có ô Số hay không, trạng thái hồ sơ khi ban hành và xử lý khi ban hành.<br>- `Văn bản chứng nhận đăng ký biện pháp bảo đảm, thông báo xử lý tài sản bảo đảm`:<br>+ Loại hồ sơ: Phiếu đăng ký.<br>+ Mẫu: Mẫu số 05d.<br>+ Ô Số: Không.<br>+ Trạng thái hồ sơ khi ban hành: `Hoàn thành`.<br>+ Xử lý khi ban hành: cập nhật dữ liệu theo [BR-DK-039], đồng bộ Website Khách hàng; nội dung file theo [Quy tắc sinh file PDF dự thảo Văn bản chứng nhận theo Mẫu số 05d - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#43236-quy-tac-sinh-file-pdf-du-thao-van-ban-chung-nhan-theo-mau-so-05d).<br>- `Thông báo về việc từ chối tiếp nhận, từ chối giải quyết hồ sơ đăng ký biện pháp bảo đảm`:<br>+ Loại hồ sơ: Phiếu đăng ký.<br>+ Mẫu: [mẫu của dự án](../../../Bieu_mau/Bien_phap_bao_dam/Template_BPBD_Mau%20VB.docx).<br>+ Ô Số: Có.<br>+ Trạng thái hồ sơ khi ban hành: `Bị từ chối`.<br>+ Xử lý khi ban hành: hồ sơ trực tuyến tạo yêu cầu hoàn tiền, hồ sơ giấy đã thu phí tạo khoản phải hoàn, đồng bộ Website Khách hàng; nội dung file theo [Quy tắc sinh file PDF dự thảo Thông báo từ chối - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#43237-quy-tac-sinh-file-pdf-du-thao-thong-bao-tu-choi).<br>- `Văn bản cung cấp thông tin về biện pháp bảo đảm`:<br>+ Loại hồ sơ: Yêu cầu cung cấp thông tin.<br>+ Mẫu: Mẫu số 10d.<br>+ Ô Số: Không.<br>+ Trạng thái hồ sơ khi ban hành: `Hoàn thành`.<br>+ Xử lý khi ban hành: đồng bộ file sang Website Khách hàng; theo [Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md).<br>- `Bản sao văn bản chứng nhận đăng ký`:<br>+ Loại hồ sơ: Yêu cầu cung cấp bản sao có Loại cung cấp bản sao `Bản sao điện tử`.<br>+ Mẫu: theo Văn bản chứng nhận gốc.<br>+ Ô Số: Không.<br>+ Trạng thái hồ sơ khi ban hành: `Hoàn thành`.<br>+ Xử lý khi ban hành: đồng bộ file sang Website Khách hàng; theo [Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md).<br>- `Văn bản chỉnh lý`:<br>+ Loại hồ sơ: đề nghị Chỉnh lý thông tin.<br>+ Mẫu: Mẫu số 07d.<br>+ Ô Số: Có.<br>+ Trạng thái hồ sơ khi ban hành: `Hoàn thành`.<br>+ Xử lý khi ban hành: cập nhật dữ liệu hồ sơ gốc theo đề nghị, đồng bộ Website Khách hàng theo ý `Đồng bộ Website Khách hàng của 03 văn bản Mẫu số 07d` của quy tắc này.<br>- `Văn bản xác nhận hủy`:<br>+ Loại hồ sơ: đề nghị Hủy đăng ký.<br>+ Mẫu: Mẫu số 07d.<br>+ Ô Số: Có.<br>+ Trạng thái hồ sơ khi ban hành: `Hoàn thành`.<br>+ Xử lý khi ban hành: cập nhật dữ liệu hồ sơ gốc theo đề nghị, sinh Số đăng ký hủy, đồng bộ Website Khách hàng theo ý `Đồng bộ Website Khách hàng của 03 văn bản Mẫu số 07d` của quy tắc này.<br>- `Quyết định khôi phục đăng ký`:<br>+ Loại hồ sơ: đề nghị Khôi phục đăng ký.<br>+ Mẫu: Mẫu số 07d.<br>+ Ô Số: Có.<br>+ Trạng thái hồ sơ khi ban hành: `Hoàn thành`.<br>+ Xử lý khi ban hành: cập nhật dữ liệu hồ sơ gốc theo đề nghị, đồng bộ Website Khách hàng theo ý `Đồng bộ Website Khách hàng của 03 văn bản Mẫu số 07d` của quy tắc này.<br>- 03 văn bản `Văn bản chỉnh lý`, `Văn bản xác nhận hủy`, `Quyết định khôi phục đăng ký` cùng theo Mẫu số 07d; tên văn bản theo [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md); ký duyệt theo [Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md).<br>- Hồ sơ Yêu cầu cung cấp bản sao có Loại cung cấp bản sao `Bản sao giấy` không có văn bản điện tử nên không đi qua bước đóng dấu, ban hành.<br>- Mẫu văn bản: [Phụ lục Nghị định số 99/2022/NĐ-CP - Biểu mẫu](../../../Bieu_mau/Bien_phap_bao_dam/phu-luc-nghi-dinh-99-2022-nd-cp.md); Thông báo từ chối theo [mẫu của dự án](../../../Bieu_mau/Bien_phap_bao_dam/Template_BPBD_Mau%20VB.docx).<br>- Đồng bộ Website Khách hàng của 03 văn bản Mẫu số 07d: dữ liệu hồ sơ gốc sau khi chỉnh lý, hủy, khôi phục và văn bản đã ban hành được đồng bộ sang Website Khách hàng, hiển thị tại hồ sơ gốc trong tài khoản đã nộp hồ sơ gốc; hệ thống gửi email thông báo cho tài khoản đó. Đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký không hiển thị trên Website Khách hàng. Hồ sơ gốc nộp bằng bản giấy, và người nhận khác theo Điều 19, khoản 2 Điều 21 Nghị định số 99/2022/NĐ-CP (sửa đổi bởi khoản 6 Điều 11 Nghị định số 18/2026/NĐ-CP), nhận bản giấy do cơ quan đăng ký gửi. |
| 2 | <a id="bhbp-pham-vi" name="bhbp-pham-vi"></a>Phạm vi dữ liệu | - Người xử lý ban hành của văn bản là người dùng có tên trong cấu hình văn thư (`Tài khoản văn thư` hoặc `Đơn vị văn thư`) của ít nhất 01 con dấu `Hoạt động` của Đơn vị ban hành, theo [quy tắc 12 - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-qt12).<br>- Người dùng chỉ thấy văn bản mà mình là người xử lý ban hành; người dùng là người xử lý ban hành của nhiều Đơn vị ban hành thì thấy văn bản của mọi đơn vị đó.<br>- Đơn vị ban hành là đơn vị người trình chọn tại khối `Đơn vị ban hành` của [MH02 - Popup Thiết lập các cấp trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-khoi-don-vi-ban-hanh).<br>- Cấu hình văn thư của con dấu xác định theo cấu hình con dấu hiện tại tại [MH18 - Popup Thêm mới / Sửa cấu hình thông tin về con dấu - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh18); cấu hình thay đổi thì phạm vi dữ liệu thay đổi theo:<br>+ Con dấu có `Tài khoản văn thư`: các tài khoản đã chọn.<br>+ Con dấu chỉ có `Đơn vị văn thư`: các tài khoản thuộc `Đơn vị văn thư`.<br>- Hệ thống không giao văn bản đích danh cho một người. Mọi người xử lý ban hành của văn bản đều thấy văn bản tại tab `Chờ xử lý` và đều được `Đóng dấu, ban hành` hoặc `Trả lại`; người xử lý trước được ghi nhận. Tab `Đã xử lý` gồm cả văn bản do người xử lý ban hành khác xử lý. |
| 3 | <a id="bhbp-so-ngay" name="bhbp-so-ngay"></a>Số, ngày văn bản và thời điểm ban hành | - Số văn bản: người dùng nhập khi đóng dấu, ban hành, chỉ với văn bản có ô Số theo quy tắc 1. Hệ thống điền số vào chỗ trống `Số:` của mẫu, vị trí cố định theo mẫu, người dùng không kéo đổi vị trí.<br>- Số văn bản không được trùng với số của văn bản đã ban hành khác cùng Đơn vị ban hành trong cùng năm ban hành; hệ thống so sánh sau khi trim khoảng trắng, không phân biệt hoa thường.<br>- Ngày văn bản: hệ thống tự điền theo ngày đóng dấu, ban hành vào chỗ trống `[Địa danh], ngày … tháng … năm …` của mẫu; người dùng không nhập, không sửa ngày văn bản. Địa danh lấy theo Đơn vị ban hành.<br>- Văn bản chứng nhận: thời điểm cập nhật vào Cơ sở dữ liệu ghi trên văn bản (`… giờ … phút, ngày … tháng … năm …`) là thời điểm đóng dấu, ban hành, đồng thời là thời điểm có hiệu lực đăng ký theo [BR-DK-039].<br>- Mã PIN: Văn bản chứng nhận của Loại đăng ký được cấp Mã PIN theo [BR-DK-039] và [Nội dung file Văn bản chứng nhận theo Loại đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#noi-dung-file-theo-loai-dang-ky): hệ thống cấp Mã PIN khi đóng dấu, ban hành và điền vào chỗ trống mục 1.3 `Mã Pin` của Mẫu số 05d, cùng lúc với thời điểm cập nhật vào Cơ sở dữ liệu. Văn bản chứng nhận của Loại đăng ký khác không có mục 1.3.<br>- Ô Số, ô Ngày và khung chờ của Văn bản chứng nhận (thời điểm cập nhật vào Cơ sở dữ liệu, Mã PIN) không kéo thả được; chỉ ô Dấu kéo thả được. |
| 4 | <a id="bhbp-o-dau" name="bhbp-o-dau"></a>Vị trí ô Dấu | - Vị trí mặc định của ô Dấu là vị trí người trình đã đặt tại dòng `Vị trí đóng dấu` của khối `Đơn vị ban hành` khi trình.<br>- Người trình chưa đặt: ô Dấu trùm khoảng 1/3 bên trái chữ ký của người ký ở cấp cuối.<br>- Đóng dấu, ban hành từng văn bản: người dùng được kéo ô Dấu tới vị trí khác trước khi đóng dấu. Đóng dấu, ban hành nhiều văn bản: hệ thống dùng vị trí mặc định của từng văn bản.<br>- Hệ thống đặt hình ảnh con dấu tại vị trí ô Dấu, không làm mất hiệu lực chữ ký số của các cấp đã ký, rồi ký số văn bản bằng chứng thư số của Đơn vị ban hành qua USB Token. Văn bản đã đóng dấu là văn bản ban hành.<br>- Chứng thư số của Đơn vị ban hành: hệ thống kiểm tra tại máy chủ tên tổ chức của chủ thể ghi trong chứng thư số dùng để ký (trường tổ chức, O) với `Tên cơ quan, đơn vị` của Đơn vị ban hành tại [Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md); trước khi so, hệ thống trim khoảng trắng, bỏ khoảng trắng thừa giữa các từ, đưa chữ tiếng Việt về cùng một dạng mã Unicode dựng sẵn (NFC), không phân biệt hoa thường và coi `TP.`, `Tp.` là `Thành phố`. Chứng thư số có ghi mã định danh của tổ chức thì so thêm mã này với `Mã cơ quan, đơn vị`. Không trùng thì không ban hành, theo TH8 của chức năng 6 tại [MH02 - Màn hình Đóng dấu, ban hành / Trả lại](#bhbp-mh02). |
| 5 | <a id="bhbp-canh-bao" name="bhbp-canh-bao"></a>Kiểm tra chỉ tiêu cảnh báo | - Áp dụng cho `Văn bản chứng nhận đăng ký biện pháp bảo đảm, thông báo xử lý tài sản bảo đảm`. Các văn bản khác theo quy tắc 1 không bị kiểm.<br>- Khi người dùng click `Đóng dấu, ban hành` (từng văn bản hoặc nhiều văn bản), hệ thống kiểm lại hồ sơ tại máy chủ theo [BR-DK-042], trước khi yêu cầu xác thực ký số, với bộ chỉ tiêu tại [Quản lý cảnh báo đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_canh_bao_dang_ky.md#qlcb-chi-tieu). Thời điểm ban hành là thời điểm cập nhật vào Cơ sở dữ liệu theo quy tắc 3, nên đây là lần kiểm cuối theo điểm i khoản 1 Điều 15 Nghị định số 99/2022/NĐ-CP.<br>- Có chỉ tiêu `Chặn duyệt` vi phạm: hệ thống không ban hành, hiển thị [MSG-ERR-DK-030]. Người dùng `Trả lại` văn bản để hồ sơ về người trình; người trình từ chối hồ sơ theo [Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#xlpdk-qt07).<br>- Chỉ có chỉ tiêu `Chỉ cảnh báo` vi phạm: hệ thống không hỏi lại.<br>- Đóng dấu, ban hành nhiều văn bản: văn bản bị chặn được bỏ qua như văn bản lỗi, nằm trong danh sách của [MSG-ERR-DK-BH-008] và ở lại tab `Chờ xử lý`. |

---

<a id="bhbp-mh01" name="bhbp-mh01"></a>
#### 4.3.2.29.2. MH01 - Màn hình Danh sách văn bản

##### 4.3.2.29.2.1. Màn hình

![MH01 - Màn hình Danh sách văn bản - tab Chờ xử lý](images/BHBP_MH01_DS_Cho_xu_ly.png)

![MH01 - Màn hình Danh sách văn bản - tab Đã xử lý](images/BHBP_MH01_DS_Da_xu_ly.png)

##### 4.3.2.29.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Ban hành văn bản` | Control UI: Heading text. |
| **Tab danh sách** | - | - | `Chờ xử lý` | Control UI: Tab.<br>- Gồm 02 tab đặt phía trên bộ lọc:<br>+ `Chờ xử lý`: văn bản chờ đóng dấu, ban hành.<br>+ `Đã xử lý`: văn bản đã đóng dấu, ban hành hoặc đã trả lại, gồm cả văn bản do người xử lý ban hành khác xử lý.<br>- Chỉ tab `Chờ xử lý` và mục menu `Ban hành văn bản` ở menu bên trái có badge số lượng: số văn bản của tab `Chờ xử lý` thuộc phạm vi dữ liệu, không phụ thuộc điều kiện lọc; không hiển thị khi bằng 0. |
| **Khối bộ lọc tìm kiếm** | - | - | `Mở rộng` | Control UI: Accordion.<br>- Nút `Thu gọn` / `Mở rộng` ở góc phải khối.<br>- Các trường lọc đặt trong 01 lưới 04 cột rộng bằng nhau, theo thứ tự các dòng dưới đây; nút `Xóa bộ lọc`, `Tìm kiếm` ở hàng riêng, căn phải. |
| Số đăng ký / Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số đăng ký hoặc mã hồ sơ...`.<br>- Tìm kiếm gần đúng theo Số đăng ký của Phiếu đăng ký, mã hồ sơ yêu cầu cung cấp thông tin, yêu cầu cung cấp bản sao hoặc Mã đề nghị (`ĐN-YYYY/STT`); không phân biệt hoa thường, có trim khoảng trắng. |
| Loại hồ sơ | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Phiếu đăng ký<br>+ Yêu cầu cung cấp thông tin<br>+ Yêu cầu cung cấp bản sao<br>+ Chỉnh lý thông tin, Hủy và Khôi phục đăng ký |
| Tên văn bản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giá trị đầu: `Tất cả`.<br>- Danh sách 07 tên văn bản theo quy tắc 1 của mục *c. Quy tắc chung*. |
| Số văn bản | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số văn bản...`.<br>- Tìm kiếm gần đúng theo cột `Số văn bản` của tab đang chọn, không phân biệt hoa thường, có trim khoảng trắng. |
| Đơn vị trình | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giá trị đầu: `Tất cả`.<br>- Danh sách đơn vị của người trình của các văn bản thuộc phạm vi dữ liệu của người dùng. |
| Đơn vị ban hành | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giá trị đầu: `Tất cả`.<br>- Danh sách Đơn vị ban hành của các văn bản thuộc phạm vi dữ liệu của người dùng. |
| Thời điểm ký từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Chỉ hiển thị tại tab `Chờ xử lý`.<br>- Lọc theo ngày người ký ở cấp cuối ký số, từ ngày.<br>- Mặc định để trống, khác quy chuẩn 11, để danh sách không ẩn văn bản cũ. |
| Thời điểm ký đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Chỉ hiển thị tại tab `Chờ xử lý`.<br>- Lọc theo ngày người ký ở cấp cuối ký số, đến ngày. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Chỉ hiển thị tại tab `Đã xử lý`.<br>Gồm:<br>+ Tất cả<br>+ Hoàn thành<br>+ Bị từ chối<br>+ Bị trả lại |
| Thời điểm xử lý từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Chỉ hiển thị tại tab `Đã xử lý`.<br>- Lọc theo ngày đóng dấu, ban hành hoặc trả lại, từ ngày.<br>- Mặc định để trống, khác quy chuẩn 11, để danh sách không ẩn văn bản cũ. |
| Thời điểm xử lý đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Chỉ hiển thị tại tab `Đã xử lý`.<br>- Lọc theo ngày đóng dấu, ban hành hoặc trả lại, đến ngày. |
| **Thanh công cụ (tab Chờ xử lý)** | - | - | - | Control UI: Thanh nút.<br>- Đặt phía trên bảng danh sách.<br>- Chỉ hiển thị tại tab `Chờ xử lý`.<br>- Bên trái: dòng chữ số văn bản đã chọn, gồm cả văn bản đã chọn ở các trang khác: `Chưa chọn văn bản nào` hoặc `Đã chọn [n] văn bản`.<br>- Bên phải: nút `Đóng dấu, ban hành` để đóng dấu, ban hành nhiều văn bản đã chọn. |
| **Bảng danh sách văn bản (tab Chờ xử lý)** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Gồm văn bản theo quy tắc 1 của mục *c. Quy tắc chung*, hồ sơ ở trạng thái `Chờ ban hành`, chưa được đóng dấu, ban hành hoặc trả lại, thuộc phạm vi dữ liệu theo quy tắc 2.<br>- Mỗi dòng là 01 văn bản của 01 phiếu trình.<br>- Sắp xếp mặc định theo `Thời điểm ký` tăng dần.<br>- Không có dữ liệu: bảng hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| Chọn dòng | Boolean | - | Không tích | Control UI: Checkbox.<br>- Đặt ở cột đầu bảng.<br>- Ô tích ở tiêu đề cột chọn hoặc bỏ chọn mọi dòng của trang hiện tại; ô được tích khi mọi dòng của trang hiện tại đã chọn, hiển thị trạng thái chọn một phần khi chỉ một số dòng đã chọn.<br>- Các dòng đã chọn được giữ khi chuyển trang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự theo trang hiện tại. |
| Tên văn bản | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên văn bản theo quy tắc 1 của mục *c. Quy tắc chung*.<br>- Dòng chữ nhỏ dưới tên: Số đăng ký của Phiếu đăng ký, mã hồ sơ yêu cầu cung cấp thông tin, yêu cầu cung cấp bản sao, hoặc Mã đề nghị (`ĐN-YYYY/STT`). |
| Số văn bản | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Văn bản có ô Số: chưa có số thì hiển thị `Chưa có` in nghiêng.<br>- Văn bản không có ô Số: hiển thị `-`. |
| Người ký | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ tên người ký ở cấp cuối.<br>- Dòng chữ nhỏ dưới họ tên: Chức vụ của người ký ở cấp cuối. |
| Thời điểm ký | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm người ký ở cấp cuối ký số, định dạng `dd/mm/yyyy HH:mm`. |
| Đơn vị ban hành | Enum(String(255)) | - | Theo bản ghi | Control UI: Label.<br>- `Đơn vị ban hành` người trình chọn khi trình. |
| Đơn vị trình | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Đơn vị của người trình.<br>- Dòng chữ nhỏ dưới đơn vị: họ tên người trình. |
| Trạng thái | Enum(String(50)) | - | `Chờ ban hành` | Control UI: Badge.<br>- Trạng thái của hồ sơ: `Chờ ban hành`.<br>- Dòng chữ nhỏ dưới nhãn: `Chờ Văn thư ban hành`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Đóng dấu, ban hành`, `Trả lại`.<br>- Luôn cho phép thao tác.<br>- Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |
| **Bảng danh sách văn bản (tab Đã xử lý)** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Gồm văn bản đã đóng dấu, ban hành hoặc đã trả lại, thuộc phạm vi dữ liệu theo quy tắc 2.<br>- Sắp xếp mặc định theo thời điểm xử lý (dòng chữ nhỏ của cột `Người xử lý`) giảm dần.<br>- Không có dữ liệu, cột `Thao tác`: giống bảng của tab `Chờ xử lý`.<br>- Không có cột chọn dòng. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự theo trang hiện tại. |
| Tên văn bản | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Giống cột `Tên văn bản` của tab `Chờ xử lý`. |
| Số văn bản | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Đã đóng dấu, ban hành: số văn bản đã nhập khi đóng dấu, ban hành; văn bản không có ô Số hiển thị `-`.<br>- Đã trả lại: hiển thị `-`. |
| Ngày văn bản | Date | - | Theo bản ghi | Control UI: Label.<br>- Đã đóng dấu, ban hành: ngày đóng dấu, ban hành, định dạng `dd/mm/yyyy`.<br>- Đã trả lại: hiển thị `-`. |
| Người ký | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Giống cột `Người ký` của tab `Chờ xử lý`. |
| Đơn vị ban hành | Enum(String(255)) | - | Theo bản ghi | Control UI: Label.<br>- Giống cột `Đơn vị ban hành` của tab `Chờ xử lý`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Trạng thái hiện tại của hồ sơ; ngay sau khi đóng dấu, ban hành là trạng thái khi ban hành theo quy tắc 1 (`Hoàn thành` hoặc `Bị từ chối`); ngay sau khi trả lại là `Bị trả lại`.<br>- Hồ sơ `Bị trả lại`: dòng chữ nhỏ dưới nhãn là tên văn bản bị trả lại. |
| Người xử lý | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ tên người dùng đã đóng dấu, ban hành hoặc trả lại.<br>- Dòng chữ nhỏ dưới họ tên: thời điểm xử lý, định dạng `dd/mm/yyyy HH:mm`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm: `Tải văn bản`.<br>- `Tải văn bản`: chỉ cho phép thao tác khi văn bản đã đóng dấu, ban hành; trường hợp khác hiển thị mờ, không click được, rê chuột thì hiển thị tooltip `Văn bản bị trả lại, chưa ban hành`. |
| Phân trang | - | - | 20 bản ghi/trang | Control UI: Pagination.<br>- Cho phép chọn 10, 20, 50 hoặc 100 bản ghi/trang.<br>- Hiển thị `Hiển thị [từ]-[đến] trong tổng số [tổng số] bản ghi`.<br>- Nút điều hướng: Đầu, Trước, các số trang, Sau, Cuối. |

##### 4.3.2.29.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng click menu `Ban hành văn bản`.<br>- Hệ thống mở tab `Chờ xử lý`, tự động tải Trang 1 với 20 bản ghi thuộc phạm vi dữ liệu theo quy tắc 2 của mục *c. Quy tắc chung*. |
| 2 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: Ngày `từ ngày` lớn hơn ngày `đến ngày` của cùng cặp ô ngày: hệ thống hiển thị [MSG-ERR-VAL-007] dưới ô `đến ngày`, không tìm kiếm. |
|  |  |  | **TH2 - Không có dữ liệu trả về**: Bảng hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị `Hiển thị 0-0 trong tổng số 0 bản ghi`. |
|  |  |  | **TH Hợp lệ**: Hệ thống hiển thị văn bản thuộc tab đang chọn, thuộc phạm vi dữ liệu của người dùng, thỏa mãn đồng thời các điều kiện lọc; đưa về Trang 1. Tại tab `Chờ xử lý`, các dòng đã chọn còn trong kết quả được giữ, dòng không còn trong kết quả bị bỏ chọn. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định và tải lại danh sách của tab đang chọn, đưa về Trang 1; giữ các dòng đã chọn. |
| 4 | Thu gọn / Mở rộng | Button | Tại góc phải khối bộ lọc. Hệ thống thu gọn hoặc mở rộng khối bộ lọc; giữ nguyên các giá trị lọc đã nhập. |
| 5 | Chuyển tab | Tab | Hệ thống hiển thị danh sách của tab được chọn, hiển thị các ô lọc của tab đó, bỏ các dòng đã chọn và đưa về Trang 1. |
| 6 | Click dòng dữ liệu | Row click | Khi người dùng click vào dòng dữ liệu, hệ thống xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Dòng thuộc tab `Chờ xử lý`**: Hệ thống mở [MH02 - Màn hình Đóng dấu, ban hành / Trả lại](#bhbp-mh02) ở thao tác `Đóng dấu, ban hành`. |
|  |  |  | **TH2 - Dòng thuộc tab `Đã xử lý`**: Hệ thống mở [MH03 - Màn hình Xem văn bản đã xử lý](#bhbp-mh03). |
|  |  |  | **TH3 - Click vào ô chọn dòng hoặc icon trong cột `Thao tác`**: Hệ thống không thực hiện click dòng; thực hiện chức năng của ô hoặc icon được click. |
| 7 | Đóng dấu, ban hành (trên dòng) | Icon button | Tại cột `Thao tác` của tab `Chờ xử lý`. Hệ thống mở [MH02 - Màn hình Đóng dấu, ban hành / Trả lại](#bhbp-mh02) ở thao tác `Đóng dấu, ban hành`. |
| 8 | Trả lại | Icon button | Tại cột `Thao tác` của tab `Chờ xử lý`. Hệ thống mở [MH02 - Màn hình Đóng dấu, ban hành / Trả lại](#bhbp-mh02) ở thao tác `Trả lại`. |
| 9 | Đóng dấu, ban hành (thanh công cụ) | Button | Tại thanh công cụ của tab `Chờ xử lý`. Đóng dấu, ban hành nhiều văn bản đã chọn trong 01 lần. Hệ thống kiểm tra các dòng đã chọn và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Chưa chọn văn bản**: Hệ thống hiển thị [MSG-ERR-DK-008], không mở popup. |
|  |  |  | **TH2 - Có văn bản có ô Số**: Trong các văn bản đã chọn có văn bản phải nhập số văn bản theo quy tắc 1 (Thông báo từ chối, Văn bản chỉnh lý, Văn bản xác nhận hủy, Quyết định khôi phục đăng ký). Hệ thống hiển thị [MSG-ERR-DK-BH-006] kèm danh sách Số đăng ký hoặc mã hồ sơ của các văn bản đó, không mở popup. Người dùng đóng dấu, ban hành các văn bản này từng văn bản tại MH02. |
|  |  |  | **TH3 - Văn bản khác Đơn vị ban hành**: Các văn bản đã chọn không cùng 01 Đơn vị ban hành. Hệ thống hiển thị [MSG-ERR-DK-BH-007], không mở popup. |
|  |  |  | **TH Hợp lệ**: Hệ thống mở [MH04 - Popup Đóng dấu, ban hành nhiều văn bản](#bhbp-mh04) với danh sách văn bản đã chọn, gồm cả văn bản đã chọn ở các trang khác. |
| 10 | Tải văn bản | Icon button | Tại cột `Thao tác` của tab `Đã xử lý`. Chỉ click được với văn bản đã đóng dấu, ban hành; văn bản đã trả lại hiển thị mờ, tooltip `Văn bản bị trả lại, chưa ban hành`.<br>- Hệ thống tải về máy tệp PDF văn bản đã đóng dấu, ban hành. |
| 11 | Phân trang | Pagination | Hệ thống hiển thị trang được chọn hoặc số bản ghi/trang được chọn, giữ nguyên điều kiện lọc; đổi số bản ghi/trang thì đưa về Trang 1. Các dòng đã chọn được giữ khi chuyển trang hoặc đổi số bản ghi/trang. |

---

<a id="bhbp-mh02" name="bhbp-mh02"></a>
#### 4.3.2.29.3. MH02 - Màn hình Đóng dấu, ban hành / Trả lại

##### 4.3.2.29.3.1. Màn hình

![MH02 - Màn hình Đóng dấu, ban hành - Văn bản có ô Số](images/BHBP_MH02_Dong_dau_ban_hanh_Co_so.png)

![MH02 - Màn hình Đóng dấu, ban hành - Văn bản chứng nhận](images/BHBP_MH02_Dong_dau_ban_hanh_VBCN.png)

![MH02 - Màn hình Trả lại](images/BHBP_MH02_Tra_lai.png)

##### 4.3.2.29.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | - | Control UI: Heading text.<br>- Thao tác `Đóng dấu, ban hành`: `Đóng dấu, ban hành [Tên văn bản]`.<br>- Thao tác `Trả lại`: `Trả lại [Tên văn bản]`.<br>- `[Tên văn bản]` viết thường chữ cái đầu.<br>- Dòng chữ nhỏ dưới tiêu đề: `[Số đăng ký hoặc mã hồ sơ] - Đơn vị ban hành: [Tên Đơn vị ban hành]`. |
| Xem văn bản | File | - | Theo bản ghi | Control UI: Document viewer.<br>- Đặt ở vùng trái.<br>- Hiển thị văn bản đã có chữ ký của các cấp, chưa có số, ngày, dấu; ô ký cấp cuối hiển thị `Đã ký số - Cấp cuối`, họ tên người ký ở cấp cuối và thời điểm ký.<br>- Thao tác `Đóng dấu, ban hành`: hiển thị ô Số (văn bản có ô Số), ô Ngày và ô Dấu.<br>- Thao tác `Trả lại`: không hiển thị ô Số, ô Ngày, ô Dấu. |
| Ô Số | String(100) | - | `Số: ……` | Control UI: Label.<br>- Khung chữ trên văn bản, vị trí cố định tại chỗ trống `Số:` của mẫu, không kéo được.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`, với văn bản có ô Số theo quy tắc 1 của mục *c. Quy tắc chung*.<br>- Nội dung `Số: [Số văn bản]` theo giá trị đang nhập tại khối `Thông tin ban hành`; ô trống thì hiển thị khung chờ `Số: ……`.<br>- Nền trắng, che nội dung văn bản bên dưới. |
| Ô Ngày | String(100) | - | Ngày hiện tại | Control UI: Label.<br>- Khung chữ trên văn bản, vị trí cố định tại chỗ trống ngày tháng năm của mẫu, không kéo được.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`.<br>- Nội dung xem trước `[Địa danh], ngày dd tháng mm năm yyyy` theo ngày hiện tại; khi đóng dấu, ban hành, hệ thống điền theo ngày đóng dấu, ban hành theo quy tắc 3. |
| Khung chờ của Văn bản chứng nhận | String(255) | - | - | Control UI: Label.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`, với Văn bản chứng nhận; vị trí cố định theo mẫu, không kéo được.<br>- Khung chờ tại chỗ trống thời điểm cập nhật vào Cơ sở dữ liệu `… giờ … phút, ngày … tháng … năm …`; hệ thống điền khi đóng dấu, ban hành.<br>- Loại đăng ký được cấp Mã PIN: thêm khung chờ tại chỗ trống mục 1.3 `Mã Pin`; hệ thống cấp và điền Mã PIN khi đóng dấu, ban hành theo quy tắc 3. |
| Ô Dấu | - | - | - | Control UI: Khung kéo thả.<br>- Hình tròn, viền đỏ nét đứt, đặt trên văn bản tại vùng `Xem văn bản`.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`.<br>- Vị trí mặc định theo quy tắc 4 của mục *c. Quy tắc chung*.<br>- Nội dung: `Vị trí đóng dấu` và tên con dấu đang chọn; chưa chọn con dấu thì ghi `Chưa chọn con dấu`.<br>- Kích thước theo `Kích thước (px)` của con dấu đang chọn tại cấu hình con dấu; chưa chọn con dấu thì theo kích thước mặc định `150` của cấu hình con dấu. |
| **THÔNG TIN TỔNG QUAN** | - | - | - | Control UI: Section.<br>- Đặt ở đầu vùng phải. |
| Số đăng ký / Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Số đăng ký của Phiếu đăng ký, mã hồ sơ yêu cầu cung cấp thông tin, yêu cầu cung cấp bản sao, hoặc Mã đề nghị (`ĐN-YYYY/STT`). |
| Loại hồ sơ | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị theo bộ lọc `Loại hồ sơ` của MH01. |
| Tên văn bản | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Theo quy tắc 1 của mục *c. Quy tắc chung*. |
| Đơn vị trình | String(255) | - | Theo bản ghi | Control UI: Label. |
| Người trình | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `[Họ tên] - [dd/mm/yyyy HH:mm]` (thời điểm trình). |
| Người ký | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `[Họ tên] - [Chức vụ] - [dd/mm/yyyy HH:mm]` của người ký ở cấp cuối. |
| **THÔNG TIN BAN HÀNH** | - | - | - | Control UI: Section.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`. |
| Số văn bản | String(50) | Tùy điều kiện | Trống | Control UI: Input text.<br>- Chỉ hiển thị với văn bản có ô Số theo quy tắc 1 của mục *c. Quy tắc chung*.<br>- Bắt buộc khi hiển thị.<br>- Placeholder: `Nhập số văn bản`.<br>- Tối đa 50 ký tự; tự động trim khoảng trắng. |
| Ngày văn bản | String(100) | - | `Theo thời điểm ban hành` | Control UI: Label.<br>- Nội dung `Ngày văn bản: theo thời điểm ban hành`.<br>- Người dùng không nhập, không sửa ngày văn bản, theo quy tắc 3. |
| Con dấu | Enum(String(255)) | Có | - Người dùng có tên trong cấu hình văn thư của 01 con dấu `Hoạt động` của Đơn vị ban hành: con dấu đó<br>- Nhiều con dấu: Trống | Control UI: Combobox.<br>- Placeholder: `-- Chọn con dấu --`.<br>- Danh sách: con dấu `Hoạt động` của Đơn vị ban hành mà người dùng có tên trong cấu hình văn thư, tại [MH17 - Màn hình Danh sách cấu hình thông tin về con dấu - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh17); hình ảnh, kích thước con dấu theo cấu hình. Con dấu chưa có hình ảnh vẫn hiển thị trong danh sách, hệ thống kiểm tra khi đóng dấu, ban hành theo TH5 của chức năng 6.<br>- Dưới ô: ghi chú `Kéo ô dấu trên văn bản để chỉnh vị trí đóng dấu.` |
| Đặt lại vị trí | - | - | - | Control UI: Button, đặt cuối khối `Thông tin ban hành`.<br>- Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`. |
| **LỊCH SỬ TRÌNH KÝ** | List(Object) | - | Theo bản ghi | Control UI: Danh sách sự kiện.<br>- Giống khối Lịch sử trình ký tại [Lịch sử trình ký - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-lich-su-trinh-ky).<br>- Sự kiện đang chờ ở trên cùng: `Chờ Văn thư ban hành - [Người xử lý ban hành]`, người thực hiện `Văn thư`, dòng dưới là tên Đơn vị ban hành, theo quy tắc 8 của [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-lich-su-trinh-ky). |
| Lý do trả lại | Text(2000) | Tùy điều kiện | Trống | Control UI: Textarea.<br>- Chỉ hiển thị tại thao tác `Trả lại`.<br>- Bắt buộc khi hiển thị.<br>- Placeholder: `Nhập lý do trả lại...`.<br>- Tự động trim khoảng trắng. |
| **Thanh nút chức năng** | - | - | - | Control UI: Thanh nút.<br>- Cố định ở cuối màn hình, luôn hiển thị khi cuộn.<br>- Gồm `Hủy bỏ` và nút theo thao tác: `Đóng dấu, ban hành` hoặc `Trả lại`. |

##### 4.3.2.29.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng click icon `Đóng dấu, ban hành`, icon `Trả lại` hoặc click dòng dữ liệu tại tab `Chờ xử lý` của [MH01 - Màn hình Danh sách văn bản](#bhbp-mh01).<br>- Khi mở, hệ thống kiểm tra lại văn bản tại máy chủ và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Văn bản đã được xử lý** (văn bản đã được người xử lý ban hành khác đóng dấu, ban hành hoặc trả lại trước): Hệ thống hiển thị [MSG-ERR-DK-BH-001] và tải lại danh sách. |
|  |  |  | **TH2 - Người dùng không còn là người xử lý ban hành** (cấu hình văn thư của con dấu đã đổi, theo quy tắc 2): Hệ thống hiển thị [MSG-ERR-DK-BH-013] và tải lại danh sách. |
|  |  |  | **TH Hợp lệ**: Hệ thống mở màn hình toàn màn hình theo thao tác `Đóng dấu, ban hành` hoặc `Trả lại`, gồm 02 vùng:<br>- Vùng trái: xem văn bản đã được các cấp ký.<br>- Vùng phải, theo thứ tự: `Thông tin tổng quan`, `Thông tin ban hành` (thao tác `Đóng dấu, ban hành`), `Lịch sử trình ký`, `Lý do trả lại` (thao tác `Trả lại`). |
| 2 | Nhập số văn bản | Input text | Tại khối `Thông tin ban hành`. Hệ thống cập nhật ngay nội dung ô Số trên văn bản theo giá trị đang nhập. |
| 3 | Chọn con dấu | Combobox | Tại khối `Thông tin ban hành`. Hệ thống cập nhật tên con dấu và kích thước ô Dấu theo con dấu được chọn; giữ nguyên tâm ô Dấu. |
| 4 | Kéo ô Dấu | Khung kéo thả | Tại thao tác `Đóng dấu, ban hành`. Người dùng kéo ô Dấu trên văn bản trong phạm vi trang; hệ thống ghi nhận vị trí theo vị trí thả ô, không đổi kích thước ô. |
| 5 | Đặt lại vị trí | Button | Tại khối `Thông tin ban hành`. Hệ thống đưa ô Dấu về vị trí mặc định theo quy tắc 4 của mục *c. Quy tắc chung*; không đổi giá trị đã nhập. |
| 6 | <a id="bhbp-ban-hanh-mot" name="bhbp-ban-hanh-mot"></a>Đóng dấu, ban hành | Button | Chỉ hiển thị tại thao tác `Đóng dấu, ban hành`. Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Số văn bản` khi hiển thị, `Con dấu`): Hệ thống tô viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] dưới ô lỗi và focus vào ô lỗi đầu tiên; không ban hành. |
|  |  |  | **TH2 - Số văn bản đã dùng** (kiểm tra tại máy chủ, chỉ với văn bản có ô Số): `Số văn bản` trùng với số của văn bản đã ban hành khác cùng Đơn vị ban hành trong cùng năm ban hành theo quy tắc 3: Hệ thống tô viền đỏ ô `Số văn bản`, hiển thị [MSG-ERR-DK-BH-009] dưới ô và focus vào ô; không ban hành. |
|  |  |  | **TH3 - Con dấu đã chọn không còn dùng được, người dùng còn con dấu `Hoạt động` khác của Đơn vị ban hành** (kiểm tra tại máy chủ: con dấu đã chọn không còn `Hoạt động`, hoặc người dùng không còn tên trong cấu hình văn thư của con dấu đó): Hệ thống hiển thị [MSG-ERR-DK-BH-005], tải lại danh sách `Con dấu`; không ban hành. |
|  |  |  | **TH4 - Đơn vị ban hành không còn con dấu `Hoạt động`** (kiểm tra tại máy chủ): Hệ thống hiển thị [MSG-ERR-DK-BH-002]; không ban hành. |
|  |  |  | **TH5 - Con dấu chưa có hình ảnh** (kiểm tra tại máy chủ): Con dấu đã chọn chưa có `Hình ảnh con dấu` tại cấu hình con dấu: Hệ thống hiển thị [MSG-ERR-DK-BH-010]; không ban hành. |
|  |  |  | **TH6 - Văn bản đã được xử lý** (kiểm tra tại máy chủ: văn bản đã được người xử lý ban hành khác đóng dấu, ban hành hoặc trả lại trước): Hệ thống hiển thị [MSG-ERR-DK-BH-001], đóng màn hình và tải lại danh sách. |
|  |  |  | **TH7 - Người dùng không còn là người xử lý ban hành** (kiểm tra tại máy chủ, theo quy tắc 2): Hệ thống hiển thị [MSG-ERR-DK-BH-013], đóng màn hình và tải lại danh sách. |
|  |  |  | **TH8 - Chứng thư số không thuộc Đơn vị ban hành** (kiểm tra tại máy chủ theo quy tắc 4): Tên tổ chức, hoặc mã định danh của tổ chức khi có, ghi trong chứng thư số dùng để ký không trùng với Đơn vị ban hành: Hệ thống hiển thị [MSG-ERR-DK-BH-011]; hồ sơ giữ nguyên trạng thái `Chờ ban hành`, giữ màn hình để thực hiện lại. |
|  |  |  | **TH9 - Ký số không thành công** (người dùng hủy xác thực, nhập sai PIN hoặc USB Token của đơn vị lỗi): Hệ thống hiển thị [MSG-ERR-DK-BH-003]; hồ sơ giữ nguyên trạng thái `Chờ ban hành`, giữ màn hình để thực hiện lại. |
|  |  |  | **TH10 - Hồ sơ vi phạm chỉ tiêu chặn duyệt** (Văn bản chứng nhận; kiểm tra tại máy chủ theo quy tắc 5, trước khi yêu cầu xác thực ký số): Hệ thống hiển thị [MSG-ERR-DK-030] dạng Toast; không ban hành, hồ sơ giữ nguyên trạng thái `Chờ ban hành`. Người dùng click `Hủy bỏ`, rồi click icon `Trả lại` của văn bản tại MH01 để trả hồ sơ về người trình. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện tuần tự:<br>- Hiển thị màn chờ `Đang đóng dấu, ban hành văn bản...`, khóa mọi thao tác tới khi xong.<br>- Điền số văn bản (văn bản có ô Số), ngày văn bản và, với Văn bản chứng nhận, thời điểm cập nhật vào Cơ sở dữ liệu vào văn bản theo quy tắc 3; với Văn bản chứng nhận của Loại đăng ký được cấp Mã PIN, điền Mã PIN đã cấp cho hồ sơ (hồ sơ trực tuyến: cấp khi thanh toán thành công; hồ sơ giấy: cấp khi Cán bộ nhập liệu Gửi duyệt; không cấp Mã PIN mới) vào mục 1.3 `Mã Pin` của Mẫu số 05d theo quy tắc 3 của mục *c. Quy tắc chung*; đặt hình ảnh con dấu đang chọn tại vị trí ô Dấu và ký số văn bản bằng chứng thư số của Đơn vị ban hành theo quy tắc 4. Văn bản đã đóng dấu là văn bản ban hành.<br>- Lưu `Số văn bản`, ngày văn bản, `Con dấu`, vị trí ô Dấu, người ban hành, thời điểm ban hành; ghi số văn bản, ngày văn bản về dữ liệu nghiệp vụ của hồ sơ.<br>- Hồ sơ chuyển trạng thái khi ban hành và hệ thống thực hiện các xử lý khi ban hành theo quy tắc 1 (cập nhật dữ liệu, hoàn tiền hoặc khoản phải hoàn, đồng bộ Website Khách hàng).<br>- Ghi Lịch sử trình ký `Đóng dấu, ban hành`, nội dung là số văn bản (khi có); ghi lịch sử xử lý và Audit log của hồ sơ.<br>- Đóng màn hình, hiển thị [MSG-SUC-DK-BH-001], tải lại danh sách; văn bản chuyển sang tab `Đã xử lý` của [MH01 - Màn hình Danh sách văn bản](#bhbp-mh01). |
| 7 | <a id="bhbp-tra-lai" name="bhbp-tra-lai"></a>Trả lại | Button | Chỉ hiển thị tại thao tác `Trả lại`. Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Lý do trả lại`): Hệ thống tô viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] dưới ô lỗi và focus vào ô lỗi; không trả lại. |
|  |  |  | **TH2 - Văn bản đã được xử lý, hoặc người dùng không còn là người xử lý ban hành** (kiểm tra tại máy chủ): giống TH6, TH7 của chức năng `Đóng dấu, ban hành`. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện tuần tự:<br>- Lưu `Lý do trả lại`, người trả lại, thời điểm trả lại.<br>- Hồ sơ chuyển `Bị trả lại`, trả về người trình theo [Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai). Nơi hồ sơ hiển thị theo Loại hồ sơ:<br>+ Phiếu đăng ký, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao: Tab `Hồ sơ chờ nhập liệu` của menu con theo loại hồ sơ tại [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md).<br>+ Đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký: Tab `Chờ xử lý` của [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md), giao cho người thực hiện được phân công.<br>- Kết quả ký của các cấp trong lượt trình bị trả lại không còn hiệu lực; văn bản đã ký không được ban hành; người trình cập nhật và trình lại từ Cấp 1.<br>- Ghi Lịch sử trình ký `Văn thư trả lại - trả lại cán bộ trình`, nội dung là `Lý do trả lại`; ghi lịch sử xử lý và Audit log của hồ sơ.<br>- Đóng màn hình, hiển thị [MSG-SUC-DK-BH-002], tải lại danh sách; văn bản chuyển sang tab `Đã xử lý` của [MH01 - Màn hình Danh sách văn bản](#bhbp-mh01). |
| 8 | Hủy bỏ | Button | Hệ thống đóng màn hình, không lưu dữ liệu vừa nhập, quay về MH01; hồ sơ giữ nguyên trạng thái. |

---

<a id="bhbp-mh03" name="bhbp-mh03"></a>
#### 4.3.2.29.4. MH03 - Màn hình Xem văn bản đã xử lý

##### 4.3.2.29.4.1. Màn hình

![MH03 - Màn hình Xem văn bản đã xử lý](images/BHBP_MH03_Xem_van_ban.png)

##### 4.3.2.29.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Xem [Tên văn bản]` | Control UI: Heading text.<br>- `[Tên văn bản]` viết thường chữ cái đầu.<br>- Dòng chữ nhỏ dưới tiêu đề giống MH02. |
| Xem văn bản | File | - | Theo bản ghi | Control UI: Document viewer.<br>- Đặt ở vùng trái.<br>- Đã đóng dấu, ban hành: văn bản đã đóng dấu, có hình ảnh con dấu, số văn bản (khi có), ngày văn bản và, với Văn bản chứng nhận, thời điểm cập nhật vào Cơ sở dữ liệu và Mã PIN (Loại đăng ký được cấp Mã PIN).<br>- Đã trả lại: văn bản đã được các cấp ký, không có dấu. |
| **THÔNG TIN TỔNG QUAN** | - | - | - | Control UI: Section.<br>- Các trường giống khối `THÔNG TIN TỔNG QUAN` của MH02. |
| **THÔNG TIN BAN HÀNH** | - | - | - | Control UI: Section.<br>- Read-only.<br>- Chỉ hiển thị khi văn bản đã đóng dấu, ban hành.<br>- Gồm `Số văn bản`, `Ngày văn bản` (`dd/mm/yyyy`), `Con dấu`, `Người ban hành`, `Thời điểm ban hành` (`dd/mm/yyyy HH:mm`).<br>- `Số văn bản` chỉ hiển thị với văn bản có ô Số theo quy tắc 1 của mục *c. Quy tắc chung*; trường khác không có giá trị thì hiển thị `-`. |
| **LÝ DO TRẢ LẠI** | - | - | - | Control UI: Section.<br>- Read-only.<br>- Chỉ hiển thị khi văn bản đã bị trả lại.<br>- Gồm `Lý do trả lại`, `Người trả lại`, `Thời điểm trả lại` (`dd/mm/yyyy HH:mm`). |
| **LỊCH SỬ TRÌNH KÝ** | List(Object) | - | Theo bản ghi | Control UI: Danh sách sự kiện.<br>- Giống khối `LỊCH SỬ TRÌNH KÝ` của MH02; sự kiện trên cùng là `Đóng dấu, ban hành` hoặc `Văn thư trả lại - trả lại cán bộ trình`. |
| **Thanh nút chức năng** | - | - | - | Control UI: Thanh nút.<br>- Cố định ở cuối màn hình.<br>- Gồm `Đóng` và `Tải văn bản` (chỉ khi văn bản đã đóng dấu, ban hành). |

##### 4.3.2.29.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Hệ thống đóng màn hình, quay về [MH01 - Màn hình Danh sách văn bản](#bhbp-mh01), giữ nguyên tab, bộ lọc và trang dữ liệu trước đó. |
| 2 | Tải văn bản | Button | Chỉ hiển thị khi văn bản đã đóng dấu, ban hành. Hệ thống tải về máy tệp PDF văn bản đã đóng dấu, ban hành. |

---

<a id="bhbp-mh04" name="bhbp-mh04"></a>
#### 4.3.2.29.5. MH04 - Popup Đóng dấu, ban hành nhiều văn bản

##### 4.3.2.29.5.1. Màn hình

![MH04 - Popup Đóng dấu, ban hành nhiều văn bản](images/BHBP_MH04_Ban_hanh_nhieu.png)

##### 4.3.2.29.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Đóng dấu, ban hành nhiều văn bản` | Control UI: Heading text. |
| Đơn vị ban hành | Enum(String(255)) | - | Theo MH01 | Control UI: Label.<br>- Đơn vị ban hành chung của các văn bản đã chọn. |
| **Danh sách văn bản** | List(Object) | - | Theo MH01 | Control UI: Data grid.<br>- Read-only.<br>- Gồm các văn bản đã chọn tại tab `Chờ xử lý`, kể cả ở các trang khác, của [MH01 - Màn hình Danh sách văn bản](#bhbp-mh01), theo thứ tự trên danh sách.<br>- Cột: `STT`; `Tên văn bản`; `Số đăng ký / Mã hồ sơ`; `Người ký` (họ tên, dòng chữ nhỏ là chức vụ của người ký ở cấp cuối); `Thời điểm ký` (`dd/mm/yyyy HH:mm`). |
| Con dấu | Enum(String(255)) | Có | Theo MH02 | Control UI: Combobox.<br>- Giống ô `Con dấu` của MH02.<br>- Áp dụng cho mọi văn bản trong danh sách. |
| Ghi chú | String(500) | - | - | Control UI: Label.<br>- Đặt dưới ô `Con dấu`.<br>- Nội dung `Ô dấu đặt tại vị trí người trình đã đặt, chưa đặt thì trùm 1/3 chữ ký cấp cuối. Ngày văn bản theo thời điểm ban hành.` |
| **Thanh nút chức năng** | - | - | - | Control UI: Thanh nút.<br>- Cố định ở cuối popup, luôn hiển thị khi cuộn danh sách văn bản; tiêu đề popup cố định khi cuộn.<br>- Gồm `Hủy` và `Đóng dấu, ban hành`. |

##### 4.3.2.29.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Button | Hệ thống đóng popup, không ban hành; giữ nguyên các dòng đã chọn tại MH01. |
| 2 | Đóng dấu, ban hành | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Con dấu`): Hệ thống tô viền đỏ ô `Con dấu`, hiển thị [MSG-ERR-VAL-001] dưới ô; không ban hành. |
|  |  |  | **TH2 - Con dấu, Đơn vị ban hành không còn hợp lệ hoặc con dấu chưa có hình ảnh** (kiểm tra tại máy chủ): giống TH3, TH4, TH5 của chức năng `Đóng dấu, ban hành` tại MH02; không ban hành văn bản nào. |
|  |  |  | **TH3 - Người dùng không còn là người xử lý ban hành** (kiểm tra tại máy chủ): giống TH7 của chức năng `Đóng dấu, ban hành` tại [MH02 - Màn hình Đóng dấu, ban hành / Trả lại](#bhbp-mh02); không ban hành văn bản nào, đóng popup và tải lại danh sách. |
|  |  |  | **TH4 - Chứng thư số không thuộc Đơn vị ban hành**: giống TH8 của chức năng `Đóng dấu, ban hành` tại MH02; không ban hành văn bản nào, giữ popup để thực hiện lại. |
|  |  |  | **TH5 - Ký số không thành công** (người dùng hủy xác thực, nhập sai PIN hoặc USB Token lỗi trước khi ký văn bản đầu tiên): Hệ thống hiển thị [MSG-ERR-DK-BH-003]; không ban hành văn bản nào, giữ popup để thực hiện lại. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện tuần tự:<br>- Hiển thị màn chờ `Đang đóng dấu, ban hành văn bản`, dòng đếm `Đã ban hành [k]/[n] văn bản` kèm thanh tiến độ; khóa mọi thao tác tới khi xong.<br>- Người dùng xác thực ký số 01 lần cho cả danh sách; hệ thống đóng dấu, ban hành lần lượt từng văn bản như TH Hợp lệ của chức năng `Đóng dấu, ban hành` tại MH02, với vị trí ô Dấu mặc định của từng văn bản theo quy tắc 4.<br>- Mỗi văn bản được kiểm tra và ghi nhận kết quả độc lập: văn bản đã được người xử lý ban hành khác xử lý trước, ký số lỗi, hoặc Văn bản chứng nhận của hồ sơ vi phạm chỉ tiêu chặn duyệt theo quy tắc 5, thì bỏ qua văn bản đó, không dừng các văn bản khác.<br>- Xong: tắt màn chờ, đóng popup, hiển thị [MSG-SUC-DK-BH-003] với số văn bản đã ban hành; có văn bản không ban hành được thì hiển thị thêm [MSG-ERR-DK-BH-008] kèm danh sách; tải lại danh sách. Văn bản đã ban hành chuyển sang tab `Đã xử lý`, văn bản lỗi ở lại tab `Chờ xử lý` của [MH01 - Màn hình Danh sách văn bản](#bhbp-mh01).<br>- Tại MH01, hệ thống bỏ chọn các văn bản đã ban hành; văn bản không ban hành được vẫn được chọn để người dùng thực hiện lại. |
