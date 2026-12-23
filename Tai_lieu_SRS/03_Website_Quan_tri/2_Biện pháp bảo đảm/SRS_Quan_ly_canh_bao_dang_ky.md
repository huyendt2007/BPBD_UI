### 4.3.2.30. Quản lý cảnh báo đăng ký

<a id="qlcb-muc-dich" name="qlcb-muc-dich"></a>
#### 4.3.2.30.1. Mục đích

\- Cho phép người dùng nhập và theo dõi văn bản của cơ quan có thẩm quyền yêu cầu tạm dừng, dừng hoặc không thực hiện đăng ký biện pháp bảo đảm. Khi cơ quan có thẩm quyền ban hành văn bản hủy bỏ yêu cầu, người dùng chấm dứt hiệu lực văn bản đó.

\- Cho phép người dùng thiết lập bộ chỉ tiêu cảnh báo dùng khi xử lý Phiếu đăng ký: chỉ tiêu nào đang áp dụng, áp dụng cho loại hồ sơ nào, và mức xử lý của từng chỉ tiêu là `Chặn duyệt` hay `Chỉ cảnh báo`.

\- Hệ thống dùng văn bản yêu cầu và bộ chỉ tiêu để kiểm hồ sơ theo [BR-DK-042] khi người dùng `Duyệt`, `Trình ký` tại [Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md), khi người ký ở cấp hiện hành `Ký duyệt` tại [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ky_duyet_ho_so_Lanh_dao.md) và khi người dùng `Đóng dấu, ban hành` tại [Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Ban_hanh_van_ban.md). Kết quả kiểm hiển thị tại khối `Kết quả kiểm tra cảnh báo` của [Xem chi tiết hồ sơ dành cho Cán bộ - Module Biện pháp bảo đảm (Website Quản trị)](Xem_lich_su_thay_doi_can_bo.md#xlsct-canh-bao).

\- Căn cứ: điểm i khoản 1 Điều 15 Nghị định số 99/2022/NĐ-CP, cơ quan đăng ký từ chối đăng ký khi nhận được văn bản thông báo kê biên tài sản, văn bản yêu cầu tạm dừng, dừng việc đăng ký của cơ quan thi hành án dân sự, hoặc văn bản yêu cầu không thực hiện đăng ký của cơ quan có thẩm quyền, trước thời điểm ghi, cập nhật nội dung đăng ký vào Cơ sở dữ liệu.

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Quản lý cảnh báo đăng ký - Phân quyền hệ thống - Biện pháp bảo đảm (Website Quản trị)](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-canh-bao).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng truy cập menu `Quản lý cảnh báo đăng ký` của phân hệ Biện pháp bảo đảm, gồm 02 menu con: `Văn bản yêu cầu tạm dừng, dừng, không thực hiện đăng ký` mở [MH01 - Màn hình Danh sách văn bản yêu cầu](#qlcb-mh01), `Chỉ tiêu cảnh báo` mở [MH04 - Màn hình Danh sách chỉ tiêu cảnh báo](#qlcb-mh04).

<a id="qlcb-quy-tac" name="qlcb-quy-tac"></a>
*c. Quy tắc chung*

| STT | Nội dung | Quy tắc |
| :-- | :--- | :--- |
| 1 | <a id="qlcb-van-ban-hieu-luc" name="qlcb-van-ban-hieu-luc"></a>Văn bản yêu cầu đang có hiệu lực | - Văn bản yêu cầu được dùng để kiểm hồ sơ khi thỏa mãn đồng thời 03 điều kiện:<br>+ `Tình trạng` là `Đang có hiệu lực`.<br>+ Ngày kiểm lớn hơn hoặc bằng `Hiệu lực từ ngày`.<br>+ `Hiệu lực đến ngày` để trống, hoặc lớn hơn hoặc bằng ngày kiểm.<br>- `Tình trạng` gồm 02 giá trị, giống trường `Tình trạng` của [MH04 - Báo cáo đăng ký yêu cầu tạm dừng, dừng, không thực hiện đăng ký - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh04):<br>+ `Đang có hiệu lực`: văn bản đã lưu, chưa chấm dứt hiệu lực.<br>+ `Đã chấm dứt`: người dùng đã chấm dứt hiệu lực theo văn bản hủy bỏ yêu cầu của cơ quan có thẩm quyền, tại [MH03 - Popup Chấm dứt hiệu lực](#qlcb-mh03).<br>- Văn bản quá `Hiệu lực đến ngày` vẫn giữ `Tình trạng` là `Đang có hiệu lực` nhưng không dùng để kiểm; danh sách hiển thị thêm nhãn `Đã hết thời hạn` theo cột `Hiệu lực` của MH01.<br>- Văn bản `Đã chấm dứt` không sửa được, không mở lại được. |
| 2 | <a id="qlcb-chi-tieu" name="qlcb-chi-tieu"></a>Bộ chỉ tiêu cảnh báo | - Bộ chỉ tiêu gồm 05 chỉ tiêu cố định dưới đây. Người dùng không thêm, không xóa chỉ tiêu; chỉ đổi `Mức xử lý`, `Loại hồ sơ áp dụng` và `Trạng thái` tại [MH05 - Popup Sửa chỉ tiêu cảnh báo](#qlcb-mh05).<br>- `CT01 - Tài sản bảo đảm đang bị kê biên`:<br>+ Nguồn dữ liệu: API đối soát danh sách tài sản kê biên với hệ thống thi hành án dân sự, theo mục 2 của [Tích hợp và chia sẻ dữ liệu - Website Quản trị](../04_Tich_hop_va_chia_se_du_lieu.md). Hệ thống gọi API tại máy chủ ngay lúc kiểm, truyền số khung và biển số của từng tài sản.<br>+ Văn bản thông báo kê biên tài sản của cơ quan thi hành án dân sự, kể cả văn bản bằng giấy, được nhập vào hệ thống thi hành án dân sự, nên API có đủ dữ liệu kê biên. Người dùng không nhập văn bản kê biên tại chức năng này.<br>+ Hồ sơ vi phạm khi API trả về ít nhất 01 tài sản đang bị kê biên hoặc ngăn chặn.<br>+ Chỉ kiểm được tài sản có số khung hoặc biển số. Hồ sơ không có tài sản nào như vậy thì hệ thống không kiểm CT01, và khối `Kết quả kiểm tra cảnh báo` của [Xem chi tiết hồ sơ dành cho Cán bộ - Module Biện pháp bảo đảm (Website Quản trị)](Xem_lich_su_thay_doi_can_bo.md#xlsct-canh-bao) không hiển thị dòng nào cho CT01.<br>+ Mức mặc định: `Chặn duyệt`.<br>- `CT02 - Có văn bản yêu cầu tạm dừng, dừng đăng ký`:<br>+ Nguồn dữ liệu: văn bản đang có hiệu lực theo quy tắc 1, có `Loại yêu cầu` là `Tạm dừng đăng ký` hoặc `Dừng đăng ký`.<br>+ Hồ sơ vi phạm khi có bên bảo đảm hoặc tài sản bảo đảm trùng với đối tượng của văn bản, theo quy tắc 3.<br>+ Mức mặc định: `Chặn duyệt`.<br>- `CT03 - Có văn bản yêu cầu không thực hiện đăng ký`:<br>+ Nguồn dữ liệu: văn bản đang có hiệu lực theo quy tắc 1, có `Loại yêu cầu` là `Không thực hiện đăng ký`.<br>+ Hồ sơ vi phạm: như CT02.<br>+ Mức mặc định: `Chặn duyệt`.<br>- `CT04 - Hồ sơ trùng lặp chưa rà soát`:<br>+ Nguồn dữ liệu: nhóm phiếu trùng lặp theo [BR-DK-037] của [Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Loc_phieu_trung_lap.md).<br>+ Hồ sơ vi phạm khi thuộc nhóm trùng lặp chưa được đánh dấu đã rà soát theo [BR-DK-038], như [BR-DK-029].<br>+ Mức mặc định: `Chỉ cảnh báo`.<br>- `CT05 - Tài sản trùng với hồ sơ khác đang có hiệu lực`:<br>+ Nguồn dữ liệu: Cơ sở dữ liệu biện pháp bảo đảm.<br>+ Hồ sơ vi phạm khi có tài sản là cùng một tài sản với tài sản của Phiếu đăng ký khác ở trạng thái `Hoàn thành`. Hai tài sản là cùng một tài sản theo đặc điểm đối chiếu theo Loại tài sản, cách chuẩn hóa và giá trị không dùng để đối chiếu của [BR-DK-037], giống chỉ tiêu CT04.<br>+ Không tính hồ sơ đã có Xóa đăng ký ở trạng thái `Hoàn thành`, hồ sơ đã bị Hủy đăng ký toàn phần và chưa khôi phục, tài sản đã rút bớt hoặc đã bị hủy.<br>+ Không tính các Phiếu đăng ký cùng chuỗi đăng ký với hồ sơ đang kiểm, tức các phiếu có cùng Số đăng ký lần đầu.<br>+ Mức mặc định: `Chỉ cảnh báo`.<br>- `Mức xử lý` của cả 05 chỉ tiêu đổi được. Hồ sơ vi phạm chỉ tiêu ở mức `Chặn duyệt` chỉ xử lý tiếp được bằng `Từ chối`. Khi đặt CT04 hoặc CT05 ở mức `Chặn duyệt`, người từ chối hồ sơ tự xác định căn cứ từ chối theo khoản 1 Điều 15 Nghị định số 99/2022/NĐ-CP và ghi vào ô `Lý do từ chối tiếp nhận` của [MH03 - Popup Từ chối Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03).<br>- Loại hồ sơ áp dụng mặc định của cả 05 chỉ tiêu là 06 Loại đăng ký của Phiếu đăng ký, thuộc danh mục Loại hình đăng ký [DM_04]: `Đăng ký lần đầu`, `Đăng ký thay đổi`, `Xóa đăng ký`, `Thông báo xử lý tài sản bảo đảm lần đầu`, `Thay đổi thông báo xử lý tài sản bảo đảm`, `Xóa đăng ký thông báo xử lý tài sản bảo đảm`. Trạng thái mặc định: `Đang áp dụng`. |
| 3 | <a id="qlcb-doi-tuong" name="qlcb-doi-tuong"></a>Cách so đối tượng của văn bản yêu cầu với hồ sơ | - Bên bảo đảm trùng khi `Số giấy tờ` của 01 bên bảo đảm trên văn bản, sau khi chuẩn hóa, trùng số giấy tờ chứng minh tư cách pháp lý của 01 bên bảo đảm trên hồ sơ. `Loại giấy tờ` chỉ để hiển thị, không dùng để so.<br>- Tài sản trùng khi có ít nhất 01 số định danh trùng với 01 tài sản của văn bản. Hệ thống so từng cặp cùng loại số:<br>+ `Số khung` của văn bản so với số khung của tài sản trên hồ sơ.<br>+ `Số máy` của văn bản so với số máy của tài sản trên hồ sơ.<br>+ `Biển số / Số đăng ký` của văn bản so với biển số của phương tiện giao thông cơ giới đường bộ, hoặc số đăng ký phương tiện của tàu cá, phương tiện giao thông đường thủy nội địa, phương tiện giao thông đường sắt trên hồ sơ.<br>- Ngoại lệ, như [BR-DK-037]: tài sản trên văn bản và tài sản trên hồ sơ cùng có `Số khung` mà hai số khung sau chuẩn hóa khác nhau thì hai tài sản không trùng, dù `Số máy` hoặc `Biển số / Số đăng ký` trùng. Lý do: biển số định danh có thể được cấp cho phương tiện khác của cùng chủ xe.<br>- Trước khi so, hệ thống chuẩn hóa cả hai bên như [BR-DK-037]: chuyển về chữ in hoa, bỏ dấu tiếng Việt, bỏ khoảng trắng và các ký tự `-`, `.`, `/`.<br>- Sau khi chuẩn hóa, hệ thống bỏ qua giá trị không dùng để đối chiếu theo [BR-DK-037]: trống hoặc `-`, có dưới 04 ký tự, chỉ gồm chữ số 0, hoặc thuộc danh sách giá trị không có ý nghĩa như `KHONG`, `KHONGCO`, `CHUACO`.<br>- Ví dụ: biển số `30H-246.80` trên văn bản trùng biển số `30H24680` trên hồ sơ; số máy `KHONG` trên văn bản không trùng với hồ sơ nào; văn bản ghi biển số `30H-246.80` và số khung `RLH…111`, hồ sơ có biển số `30H24680` nhưng số khung `RLH…222` thì không trùng. |
| 4 | <a id="qlcb-ap-dung" name="qlcb-ap-dung"></a>Áp dụng thay đổi | - Văn bản yêu cầu mới lưu, văn bản đã sửa, văn bản đã chấm dứt hiệu lực và chỉ tiêu đã sửa được dùng ngay từ lần kiểm sau theo [BR-DK-042].<br>- Thay đổi không làm đổi kết quả của hồ sơ đã được duyệt, trình ký, ký duyệt hoặc ban hành trước đó. Hồ sơ đang ở bước sau vẫn bị kiểm lại tại bước đó theo [BR-DK-042].<br>- Mỗi lần sửa chỉ tiêu, hệ thống lưu lịch sử gồm thời điểm, người thay đổi, nội dung trước, nội dung sau và lý do, xem tại [MH06 - Popup Lịch sử thay đổi chỉ tiêu](#qlcb-mh06).<br>- Mỗi lần thêm mới, sửa hoặc chấm dứt hiệu lực văn bản yêu cầu, hệ thống ghi lịch sử thay đổi gồm người thực hiện, thời điểm, hành động, giá trị trước và giá trị sau của từng trường. Lịch sử tra cứu tại [Quản lý lịch sử thay đổi - Module Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_lich_su_thay_doi.md). Nhờ vậy, văn bản đã dùng để từ chối hồ sơ mà sau đó bị sửa vẫn truy được nội dung tại thời điểm từ chối. |
| 5 | <a id="qlcb-pham-vi" name="qlcb-pham-vi"></a>Phạm vi dữ liệu | - Văn bản yêu cầu và bộ chỉ tiêu dùng chung cho toàn hệ thống.<br>- Người dùng có quyền thì thấy và thao tác trên mọi văn bản, không giới hạn theo đơn vị.<br>- Trường `Đơn vị tiếp nhận` của văn bản chỉ dùng để thống kê theo `Đơn vị giải quyết` tại [MH04 - Báo cáo đăng ký yêu cầu tạm dừng, dừng, không thực hiện đăng ký - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh04). |
| 6 | <a id="qlcb-br-dk-021" name="qlcb-br-dk-021"></a>Dữ liệu ngăn chặn của quy tắc Hồ sơ gốc bị ngăn chặn | - Văn bản yêu cầu đang có hiệu lực theo quy tắc 1 là dữ liệu «hồ sơ gốc bị ngăn chặn» của [BR-DK-021].<br>- [BR-DK-021] được áp dụng khi khách hàng lập Đăng ký thay đổi, Xóa đăng ký, Thay đổi hoặc Xóa đăng ký thông báo xử lý tài sản bảo đảm trên Website Khách hàng, và khi người dùng nhập liệu hồ sơ giấy có hồ sơ tham chiếu.<br>- Hồ sơ gốc bị ngăn chặn khi có bên bảo đảm hoặc tài sản trùng với đối tượng của văn bản, theo quy tắc 3.<br>- Hệ thống xử lý theo thiết lập của chỉ tiêu tương ứng với `Loại yêu cầu` của văn bản: CT02 với `Tạm dừng đăng ký`, `Dừng đăng ký`; CT03 với `Không thực hiện đăng ký`.<br>+ Chỉ tiêu `Đang áp dụng`, ở mức `Chặn duyệt`, và `Loại hồ sơ áp dụng` có loại của hồ sơ đang lập: hệ thống chặn theo [BR-DK-021], hiển thị [MSG-ERR-DK-003].<br>+ Chỉ tiêu ở mức `Chỉ cảnh báo`: hệ thống không chặn. Hồ sơ được nộp, và người dùng xử lý hồ sơ thấy cảnh báo tại khối `Kết quả kiểm tra cảnh báo` của [Xem chi tiết hồ sơ dành cho Cán bộ - Module Biện pháp bảo đảm (Website Quản trị)](Xem_lich_su_thay_doi_can_bo.md#xlsct-canh-bao) khi xử lý.<br>+ Chỉ tiêu `Ngừng áp dụng`, hoặc `Loại hồ sơ áp dụng` không có loại của hồ sơ đang lập: hệ thống không chặn.<br>- Ví dụ: Chi cục Thi hành án dân sự quận Cầu Giấy yêu cầu tạm dừng đăng ký với xe biển số `30H-246.80`, CT02 đang ở mức `Chỉ cảnh báo`. Ngân hàng lập Đăng ký thay đổi cho hồ sơ thế chấp xe này thì vẫn nộp được, và người dùng xử lý hồ sơ thấy dòng cảnh báo CT02 khi mở hồ sơ. |

---

<a id="qlcb-mh01" name="qlcb-mh01"></a>
#### 4.3.2.30.2. MH01 - Màn hình Danh sách văn bản yêu cầu

##### 4.3.2.30.2.1. Màn hình

![MH01 - Màn hình Danh sách văn bản yêu cầu](images/QLCB_BPBD_MH01_Danh_sach_van_ban_yeu_cau.png)

##### 4.3.2.30.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Văn bản yêu cầu tạm dừng, dừng, không thực hiện đăng ký` | Control UI: Heading text. |
| **Khối bộ lọc tìm kiếm** | - | - | `Mở rộng` | Control UI: Accordion.<br>- Nút `Thu gọn` / `Mở rộng` ở góc phải khối.<br>- Các trường lọc đặt trong 01 lưới 04 cột rộng bằng nhau, theo thứ tự các dòng dưới đây; nút `Xóa bộ lọc`, `Tìm kiếm` ở hàng riêng, căn phải. |
| Số văn bản | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số văn bản...`.<br>- Tìm kiếm gần đúng theo `Số văn bản`, không phân biệt hoa thường, có trim khoảng trắng. |
| Loại yêu cầu | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tạm dừng đăng ký`<br>+ `Dừng đăng ký`<br>+ `Không thực hiện đăng ký` |
| Cơ quan yêu cầu | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tòa án`<br>+ `Cơ quan thi hành án dân sự`<br>+ `Cơ quan điều tra`<br>+ `Cơ quan có thẩm quyền khác` |
| Tình trạng | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đang có hiệu lực`<br>+ `Đã chấm dứt` |
| Bên bảo đảm, tài sản | String(100) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số giấy tờ, tên bên bảo đảm, số khung, biển số...`.<br>- Tìm kiếm gần đúng theo `Số giấy tờ`, `Tên bên bảo đảm` và các số định danh của tài sản bị yêu cầu, không phân biệt hoa thường.<br>- Trước khi tìm, hệ thống chuẩn hóa từ khóa và dữ liệu: bỏ dấu tiếng Việt, bỏ khoảng trắng và các ký tự `-`, `.`, `/`. Ví dụ: từ khóa `30H-246.80` tìm được tài sản có biển số `30H24680`. |
| Ngày tiếp nhận từ ngày | Date | Không | Ngày đầu năm hiện tại | Control UI: Datepicker.<br>- Lọc theo `Ngày tiếp nhận`, từ ngày. |
| Ngày tiếp nhận đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc theo `Ngày tiếp nhận`, đến ngày. |
| **Thanh công cụ** | - | - | - | Control UI: Thanh nút.<br>- Đặt phía trên bảng danh sách, căn phải.<br>- Gồm nút `Thêm mới`. |
| **Bảng danh sách văn bản yêu cầu** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Mỗi dòng là 01 văn bản yêu cầu.<br>- Sắp xếp mặc định theo `Ngày tiếp nhận` giảm dần, cùng ngày thì văn bản lưu sau đứng trước.<br>- Không có dữ liệu: bảng hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự theo trang hiện tại. |
| Số văn bản | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Dòng chữ nhỏ dưới số: `Tên cơ quan ban hành`. |
| Ngày văn bản | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. |
| Ngày tiếp nhận | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`.<br>- Dòng chữ nhỏ dưới ngày: `Đơn vị tiếp nhận`. |
| Loại yêu cầu | Enum(String(50)) | - | Theo bản ghi | Control UI: Label. |
| Cơ quan yêu cầu | Enum(String(100)) | - | Theo bản ghi | Control UI: Label. |
| Đối tượng | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dạng `[n] bên bảo đảm, [m] tài sản`; bỏ phần có số lượng bằng 0.<br>- Rê chuột thì hiển thị tooltip là danh sách `Số giấy tờ` của bên bảo đảm và số định danh đầu tiên của từng tài sản. |
| Hiệu lực | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Dạng `Từ dd/mm/yyyy`, có `Hiệu lực đến ngày` thì `Từ dd/mm/yyyy đến dd/mm/yyyy`.<br>- Văn bản `Đang có hiệu lực` đã quá `Hiệu lực đến ngày`: dòng chữ nhỏ dưới ngày là `Đã hết thời hạn`, màu xám. |
| Tình trạng | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Đang có hiệu lực`: nhãn xanh lá.<br>- `Đã chấm dứt`: nhãn xám; dòng chữ nhỏ dưới nhãn là số văn bản hủy bỏ yêu cầu. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Chấm dứt hiệu lực`.<br>- Xem chi tiết văn bản bằng cách click dòng dữ liệu, không có icon `Xem`.<br>- `Sửa`, `Chấm dứt hiệu lực`: chỉ cho phép thao tác khi `Tình trạng` là `Đang có hiệu lực`; trường hợp khác hiển thị mờ, không click được, rê chuột thì hiển thị tooltip `Văn bản đã chấm dứt hiệu lực`.<br>- Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |
| Phân trang | - | - | 20 bản ghi/trang | Control UI: Pagination.<br>- Cho phép chọn 10, 20, 50 hoặc 100 bản ghi/trang.<br>- Hiển thị `Hiển thị [từ]-[đến] trong tổng số [tổng số] bản ghi`.<br>- Nút điều hướng: Đầu, Trước, các số trang, Sau, Cuối. |

##### 4.3.2.30.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng click menu `Văn bản yêu cầu tạm dừng, dừng, không thực hiện đăng ký`.<br>- Hệ thống tự động tải Trang 1 với 20 bản ghi theo giá trị mặc định của bộ lọc. |
| 2 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện lọc và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Khoảng ngày không hợp lệ**: `Ngày tiếp nhận từ ngày` lớn hơn `Ngày tiếp nhận đến ngày`: hệ thống hiển thị [MSG-ERR-VAL-007] dưới ô `Ngày tiếp nhận đến ngày`, không tìm kiếm. |
|  |  |  | **TH2 - Không có dữ liệu trả về**: Bảng hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị `Hiển thị 0-0 trong tổng số 0 bản ghi`, các nút điều hướng khóa mờ. |
|  |  |  | **TH Hợp lệ**: Hệ thống hiển thị văn bản thỏa mãn đồng thời các điều kiện lọc, đưa về Trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định và tải lại danh sách, đưa về Trang 1. |
| 4 | Thu gọn / Mở rộng | Button | Tại góc phải khối bộ lọc. Hệ thống thu gọn hoặc mở rộng khối bộ lọc; giữ nguyên các giá trị lọc đã nhập. |
| 5 | Thêm mới | Button | Hệ thống mở [MH02 - Màn hình Thêm mới, Sửa, Xem văn bản yêu cầu](#qlcb-mh02) ở chế độ Thêm mới. |
| 6 | Click dòng dữ liệu | Row click | Khi người dùng click vào dòng dữ liệu, trừ icon trong cột `Thao tác`, hệ thống mở [MH02 - Màn hình Thêm mới, Sửa, Xem văn bản yêu cầu](#qlcb-mh02) ở chế độ Xem. |
| 7 | Sửa | Icon button | Khi người dùng click icon, hệ thống kiểm tra tại máy chủ và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Văn bản đã chấm dứt hiệu lực** (người dùng khác vừa chấm dứt): Hệ thống hiển thị [MSG-ERR-DK-CB-003] dạng Toast và tải lại danh sách. |
|  |  |  | **TH Hợp lệ**: Hệ thống mở [MH02 - Màn hình Thêm mới, Sửa, Xem văn bản yêu cầu](#qlcb-mh02) ở chế độ Sửa. |
| 8 | Chấm dứt hiệu lực | Icon button | Khi người dùng click icon, hệ thống kiểm tra tại máy chủ và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Văn bản đã chấm dứt hiệu lực**: Như TH1 của chức năng 7. |
|  |  |  | **TH Hợp lệ**: Hệ thống mở [MH03 - Popup Chấm dứt hiệu lực](#qlcb-mh03). |

---

<a id="qlcb-mh02" name="qlcb-mh02"></a>
#### 4.3.2.30.3. MH02 - Màn hình Thêm mới, Sửa, Xem văn bản yêu cầu

##### 4.3.2.30.3.1. Màn hình

![MH02 - Màn hình Thêm mới, Sửa, Xem văn bản yêu cầu](images/QLCB_BPBD_MH02_Them_moi_van_ban_yeu_cau.png)

##### 4.3.2.30.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Theo chế độ | Control UI: Heading text.<br>- Chế độ Thêm mới: `Thêm mới văn bản yêu cầu`.<br>- Chế độ Sửa: `Sửa văn bản yêu cầu`.<br>- Chế độ Xem: `Chi tiết văn bản yêu cầu`.<br>- Chế độ Xem: mọi trường hiển thị dạng Read-only, không có dấu bắt buộc. |
| **I. Thông tin văn bản** | - | - | - | Control UI: Section.<br>- Các trường đặt trong lưới 04 cột, theo thứ tự các dòng dưới đây. |
| Số văn bản | String(50) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số văn bản...`.<br>- Không được trùng với văn bản yêu cầu khác có cùng `Tên cơ quan ban hành`; hệ thống so sánh sau khi trim khoảng trắng, không phân biệt hoa thường. |
| Ngày văn bản | Date | Có | Trống | Control UI: Datepicker.<br>- Không được lớn hơn `Ngày tiếp nhận`. |
| Ngày tiếp nhận | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Ngày cơ quan đăng ký nhận được văn bản.<br>- Không được lớn hơn ngày hiện tại. |
| Đơn vị tiếp nhận | String(255) | - | Theo tài khoản đăng nhập | Control UI: Input text, Read-only.<br>- Lấy theo đơn vị của tài khoản đăng nhập khi người dùng thêm mới văn bản; khi sửa, giữ đơn vị đã lưu.<br>- Dùng để thống kê theo `Đơn vị giải quyết` tại [MH04 - Báo cáo đăng ký yêu cầu tạm dừng, dừng, không thực hiện đăng ký - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh04). |
| Loại yêu cầu | Enum(String(50)) | Có | Trống | Control UI: Combobox.<br>Gồm:<br>+ `Tạm dừng đăng ký`<br>+ `Dừng đăng ký`<br>+ `Không thực hiện đăng ký`<br>- `Tạm dừng đăng ký`, `Dừng đăng ký` dùng cho chỉ tiêu CT02; `Không thực hiện đăng ký` dùng cho chỉ tiêu CT03, theo quy tắc 2 của mục *c. Quy tắc chung*. |
| Cơ quan yêu cầu | Enum(String(100)) | Có | Trống | Control UI: Combobox.<br>Gồm:<br>+ `Tòa án`<br>+ `Cơ quan thi hành án dân sự`<br>+ `Cơ quan điều tra`<br>+ `Cơ quan có thẩm quyền khác` |
| Tên cơ quan ban hành | String(255) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên cơ quan ban hành văn bản...`.<br>- Ví dụ: `Chi cục Thi hành án dân sự quận Cầu Giấy`. |
| Hiệu lực từ ngày | Date | Có | Theo `Ngày tiếp nhận` | Control UI: Datepicker.<br>- Khi người dùng chọn `Ngày tiếp nhận`, hệ thống điền ngày đó nếu ô đang trống; người dùng sửa được. |
| Hiệu lực đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Để trống khi văn bản không ghi thời hạn; văn bản có hiệu lực tới khi chấm dứt hiệu lực.<br>- Không được nhỏ hơn `Hiệu lực từ ngày`. |
| Nội dung yêu cầu | Text(2000) | Có | Trống | Control UI: Textarea.<br>- Chiếm cả hàng.<br>- Placeholder: `Nhập trích yếu nội dung yêu cầu của văn bản...`. |
| Tệp văn bản | File | Có | Trống | Control UI: Upload file.<br>- 01 tệp, định dạng `.pdf`, dung lượng tối đa 20MB, theo [BR-FILE-010].<br>- Sau khi tải lên, hiển thị tên tệp, dung lượng, liên kết `Xem file` và icon `Xóa`; chế độ Xem chỉ có `Xem file`. |
| **II. Bên bảo đảm bị yêu cầu** | - | - | - | Control UI: Data grid.<br>- Bảng nhập nhiều dòng; chế độ Thêm mới, Sửa có nút `Thêm dòng` dưới bảng và icon `Xóa` ở cuối mỗi dòng.<br>- Chế độ Thêm mới: bảng có sẵn 01 dòng trống.<br>- Văn bản phải có ít nhất 01 bên bảo đảm hoặc 01 tài sản bị yêu cầu.<br>- Dòng để trống hoàn toàn không được lưu. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Loại giấy tờ | Enum(String(50)) | Có | Trống | Control UI: Combobox.<br>- Tham chiếu danh mục Loại giấy tờ pháp lý [DM_10], gồm cả giá trị `Mã số thuế`.<br>- Chỉ để hiển thị. Hệ thống so bên bảo đảm theo `Số giấy tờ`, theo quy tắc 3 của mục *c. Quy tắc chung*. |
| Số giấy tờ | String(50) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số giấy tờ...`. |
| Tên bên bảo đảm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên bên bảo đảm...`.<br>- Chỉ để hiển thị; hệ thống không dùng tên để so với hồ sơ. |
| **III. Tài sản bị yêu cầu** | - | - | - | Control UI: Data grid.<br>- Bảng nhập nhiều dòng, cách thêm, xóa dòng như khối II.<br>- Mỗi dòng phải có ít nhất 01 trong các số `Số khung`, `Số máy`, `Biển số / Số đăng ký`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Loại tài sản | Enum(String(255)) | Có | Trống | Control UI: Combobox.<br>- Tham chiếu danh mục Loại tài sản bảo đảm [DM_07]. |
| Số khung | String(50) | Không | Trống | Control UI: Input text. |
| Số máy | String(50) | Không | Trống | Control UI: Input text. |
| Biển số / Số đăng ký | String(50) | Không | Trống | Control UI: Input text.<br>- Biển số của phương tiện giao thông cơ giới đường bộ, hoặc số đăng ký của tàu cá, phương tiện giao thông đường thủy nội địa, phương tiện giao thông đường sắt, theo quy tắc 3 của mục *c. Quy tắc chung*. |
| Mô tả tài sản | String(500) | Không | Trống | Control UI: Input text.<br>- Chỉ để hiển thị; hệ thống không dùng mô tả để so với hồ sơ. |
| **IV. Thông tin chấm dứt hiệu lực** | - | - | - | Control UI: Section.<br>- Chỉ hiển thị ở chế độ Xem khi `Tình trạng` là `Đã chấm dứt`.<br>- Gồm các trường đã nhập tại [MH03 - Popup Chấm dứt hiệu lực](#qlcb-mh03), Read-only, kèm `Người chấm dứt` và `Thời điểm chấm dứt` định dạng `dd/mm/yyyy HH:mm`. |
| **V. Thông tin cập nhật** | - | - | - | Control UI: Label.<br>- Chỉ hiển thị ở chế độ Sửa, Xem.<br>- Gồm `Người tạo`, `Thời điểm tạo`, `Người cập nhật`, `Thời điểm cập nhật`, định dạng `dd/mm/yyyy HH:mm`. |
| **Thanh nút chức năng** | - | - | - | Control UI: Thanh nút.<br>- Cố định cuối màn hình khi cuộn, căn phải.<br>- Chế độ Thêm mới, Sửa: `Hủy bỏ`, `Lưu`.<br>- Chế độ Xem: `Đóng`; văn bản `Đang có hiệu lực` có thêm `Sửa`, `Chấm dứt hiệu lực`. |

##### 4.3.2.30.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thêm dòng | Button | Hệ thống thêm 01 dòng trống vào cuối bảng của khối II hoặc khối III. |
| 2 | Xóa dòng | Icon button | Hệ thống xóa dòng khỏi bảng, không hỏi xác nhận; dữ liệu chỉ bị xóa khỏi văn bản khi người dùng click `Lưu`. |
| 3 | Tải tệp văn bản | Upload file | Khi người dùng chọn hoặc kéo thả tệp, hệ thống kiểm tra tệp và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Sai định dạng**: Hệ thống hiển thị [MSG-ERR-FILE-001] dạng Inline dưới vùng tải tệp, với danh sách định dạng là `.pdf`; không nhận tệp. |
|  |  |  | **TH2 - Vượt dung lượng**: Hệ thống hiển thị [MSG-ERR-FILE-002] dạng Inline dưới vùng tải tệp; không nhận tệp. |
|  |  |  | **TH Hợp lệ**: Hệ thống hiển thị tệp; đã có tệp thì tệp mới thay tệp cũ. |
| 4 | Xóa tệp | Icon button | - Hệ thống bỏ tệp khỏi vùng tải tệp, không hỏi xác nhận; vùng tải tệp trở lại trạng thái chưa có tệp.<br>- Tệp chỉ bị xóa khỏi văn bản khi người dùng click `Lưu`. Người dùng click `Hủy bỏ` thì văn bản giữ tệp cũ.<br>- Không còn tệp mà người dùng click `Lưu` thì hệ thống xử lý theo TH1 của chức năng `Lưu`. |
| 5 | Xem file | Link | Hệ thống mở trang xem tệp PDF có nút `In` và `Tải về`. |
| 6 | Lưu | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Thiếu trường bắt buộc**: Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng trường còn trống, kể cả trường bắt buộc của các dòng trong khối II, III; không lưu. |
|  |  |  | **TH2 - Ngày không hợp lệ**: Hệ thống không lưu và hiển thị thông điệp dạng Inline dưới ô tương ứng với từng điều kiện sai:<br>- `Ngày tiếp nhận` lớn hơn ngày hiện tại: [MSG-ERR-VAL-008] dưới ô `Ngày tiếp nhận`.<br>- `Ngày văn bản` lớn hơn `Ngày tiếp nhận`: [MSG-ERR-DK-CB-004] dưới ô `Ngày văn bản`.<br>- `Hiệu lực từ ngày` lớn hơn `Hiệu lực đến ngày`: [MSG-ERR-VAL-007] dưới ô `Hiệu lực đến ngày`. |
|  |  |  | **TH3 - Không có đối tượng**: Khối II và khối III đều không có dòng nào, hoặc có dòng tài sản không có số định danh nào, hoặc mọi số định danh của dòng tài sản đều là giá trị không dùng để đối chiếu theo quy tắc 3 của mục *c. Quy tắc chung* (ví dụ `KHONG`, `0000`): hệ thống hiển thị [MSG-ERR-DK-CB-002] dạng Toast; không lưu. |
|  |  |  | **TH4 - Trùng số văn bản**: Đã có văn bản yêu cầu khác cùng `Số văn bản` và `Tên cơ quan ban hành`: hệ thống hiển thị [MSG-ERR-DK-CB-001] dạng Inline dưới ô `Số văn bản`; không lưu. |
|  |  |  | **TH5 - Văn bản đã chấm dứt hiệu lực** (chế độ Sửa, người dùng khác vừa chấm dứt): Hệ thống hiển thị [MSG-ERR-DK-CB-003] dạng Toast; không lưu, quay về [MH01 - Màn hình Danh sách văn bản yêu cầu](#qlcb-mh01). |
|  |  |  | **TH Hợp lệ**: Hệ thống lưu văn bản với `Tình trạng` là `Đang có hiệu lực` (chế độ Thêm mới) hoặc giữ `Tình trạng` (chế độ Sửa), ghi người cập nhật, thời điểm cập nhật và lịch sử thay đổi theo quy tắc 4 của mục *c. Quy tắc chung*, hiển thị [MSG-SUC-DK-CB-001] dạng Toast, quay về [MH01 - Màn hình Danh sách văn bản yêu cầu](#qlcb-mh01) và tải lại danh sách. Văn bản được dùng để kiểm hồ sơ từ lần kiểm sau, theo quy tắc 4 của mục *c. Quy tắc chung*. |
| 7 | Hủy bỏ | Button | Hệ thống không lưu, quay về [MH01 - Màn hình Danh sách văn bản yêu cầu](#qlcb-mh01), giữ điều kiện lọc và trang đang xem. |
| 8 | Sửa | Button | Chế độ Xem. Hệ thống thực hiện như chức năng 7 của [MH01 - Màn hình Danh sách văn bản yêu cầu](#qlcb-mh01). |
| 9 | Chấm dứt hiệu lực | Button | Chế độ Xem. Hệ thống thực hiện như chức năng 8 của [MH01 - Màn hình Danh sách văn bản yêu cầu](#qlcb-mh01). |
| 10 | Đóng | Button | Chế độ Xem. Hệ thống quay về [MH01 - Màn hình Danh sách văn bản yêu cầu](#qlcb-mh01), giữ điều kiện lọc và trang đang xem. |

---

<a id="qlcb-mh03" name="qlcb-mh03"></a>
#### 4.3.2.30.4. MH03 - Popup Chấm dứt hiệu lực

##### 4.3.2.30.4.1. Màn hình

![MH03 - Popup Chấm dứt hiệu lực](images/QLCB_BPBD_MH03_Cham_dut_hieu_luc.png)

##### 4.3.2.30.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Chấm dứt hiệu lực văn bản yêu cầu` | Control UI: Heading text.<br>- Dòng phụ dưới tiêu đề: `Văn bản số [Số văn bản] - [Tên cơ quan ban hành]`. |
| Số văn bản hủy bỏ yêu cầu | String(50) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số văn bản hủy bỏ yêu cầu...`.<br>- Số của văn bản do cơ quan có thẩm quyền ban hành để hủy bỏ yêu cầu tạm dừng, dừng hoặc không thực hiện đăng ký. |
| Ngày văn bản hủy bỏ | Date | Có | Trống | Control UI: Datepicker.<br>- Không được lớn hơn ngày hiện tại. |
| Tệp văn bản hủy bỏ | File | Có | Trống | Control UI: Upload file.<br>- Như trường `Tệp văn bản` của [MH02 - Màn hình Thêm mới, Sửa, Xem văn bản yêu cầu](#qlcb-mh02). |
| Ghi chú | Text(1000) | Không | Trống | Control UI: Textarea.<br>- Placeholder: `Nhập ghi chú...`. |
| **Thanh nút** | - | - | - | Control UI: Thanh nút.<br>- Ở chân popup, căn phải: `Hủy bỏ`, `Chấm dứt hiệu lực`. |

##### 4.3.2.30.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tải tệp văn bản hủy bỏ | Upload file | Như chức năng 3 của [MH02 - Màn hình Thêm mới, Sửa, Xem văn bản yêu cầu](#qlcb-mh02). Tệp hợp lệ thì thông điệp [MSG-ERR-VAL-001] dưới vùng tải tệp (nếu đang hiển thị) được ẩn. |
| 2 | Xóa tệp | Icon button | Hệ thống bỏ tệp khỏi vùng tải tệp, không hỏi xác nhận. |
| 3 | Xem file | Link | Như chức năng 5 của [MH02 - Màn hình Thêm mới, Sửa, Xem văn bản yêu cầu](#qlcb-mh02). |
| 4 | Chấm dứt hiệu lực | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Thiếu trường bắt buộc**: Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng trường còn trống; không lưu. |
|  |  |  | **TH2 - Ngày không hợp lệ**: `Ngày văn bản hủy bỏ` lớn hơn ngày hiện tại: hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô; không lưu. |
|  |  |  | **TH3 - Văn bản đã chấm dứt hiệu lực** (người dùng khác vừa chấm dứt): Hệ thống hiển thị [MSG-ERR-DK-CB-003] dạng Toast, đóng popup và tải lại danh sách. |
|  |  |  | **TH Hợp lệ**: Hệ thống chuyển `Tình trạng` của văn bản sang `Đã chấm dứt`, lưu thông tin chấm dứt kèm người chấm dứt và thời điểm chấm dứt, ghi lịch sử thay đổi theo quy tắc 4 của mục *c. Quy tắc chung*, hiển thị [MSG-SUC-DK-CB-002] dạng Toast, đóng popup và tải lại màn hình đang mở. Từ lần kiểm sau, hồ sơ không còn vi phạm chỉ tiêu CT02, CT03 vì văn bản này. |
| 5 | Hủy bỏ | Button | Hệ thống đóng popup, không lưu. Phím `Esc` và icon đóng ở góc phải tiêu đề cũng đóng popup như nút này. |

---

<a id="qlcb-mh04" name="qlcb-mh04"></a>
#### 4.3.2.30.5. MH04 - Màn hình Danh sách chỉ tiêu cảnh báo

##### 4.3.2.30.5.1. Màn hình

![MH04 - Màn hình Danh sách chỉ tiêu cảnh báo](images/QLCB_BPBD_MH04_Danh_sach_chi_tieu.png)

##### 4.3.2.30.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Chỉ tiêu cảnh báo` | Control UI: Heading text. |
| **Khối hướng dẫn** | - | - | - | Control UI: Alert.<br>- Màu xanh dương, đặt phía trên bảng.<br>- Nội dung: `Chỉ tiêu ở mức Chặn duyệt: hệ thống không cho Duyệt, Trình ký, Ký duyệt, Đóng dấu, ban hành Văn bản chứng nhận khi hồ sơ vi phạm. Với chỉ tiêu CT02, CT03, hệ thống còn chặn lập Đăng ký thay đổi, Xóa đăng ký, Thay đổi thông báo xử lý tài sản bảo đảm, Xóa đăng ký thông báo xử lý tài sản bảo đảm và nhập liệu hồ sơ giấy có hồ sơ tham chiếu bị ngăn chặn. Chỉ tiêu ở mức Chỉ cảnh báo: hệ thống hiển thị cảnh báo, người dùng được tiếp tục.`<br>- Chặn lập hồ sơ theo quy tắc 6 của mục *c. Quy tắc chung*. |
| **Bảng danh sách chỉ tiêu** | - | - | Toàn bộ 05 chỉ tiêu | Control UI: Data grid.<br>- Gồm 05 chỉ tiêu theo quy tắc 2 của mục *c. Quy tắc chung*, sắp xếp theo `Mã`.<br>- Không có bộ lọc, không phân trang.<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã | String(10) | - | Theo bản ghi | Control UI: Label.<br>- `CT01` đến `CT05`. |
| Tên chỉ tiêu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng chữ nhỏ dưới tên: cách nhận ra hồ sơ vi phạm, rút gọn theo quy tắc 2. |
| Nguồn dữ liệu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Ví dụ: `API hệ thống thi hành án dân sự`, `Văn bản yêu cầu tạm dừng, dừng đăng ký`, `Lọc phiếu trùng lặp`, `Cơ sở dữ liệu biện pháp bảo đảm`. |
| Loại hồ sơ áp dụng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Đủ 06 Loại đăng ký thì hiển thị `Tất cả loại Phiếu đăng ký`; trường hợp khác hiển thị danh sách Loại đăng ký, cách nhau bằng dấu phẩy. |
| Mức xử lý | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Chặn duyệt`: nhãn đỏ.<br>- `Chỉ cảnh báo`: nhãn cam. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Đang áp dụng`: nhãn xanh lá.<br>- `Ngừng áp dụng`: nhãn xám. |
| Người cập nhật | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ tên người sửa gần nhất; chưa sửa lần nào thì hiển thị `Hệ thống`.<br>- Dòng chữ nhỏ dưới họ tên: thời điểm cập nhật, định dạng `dd/mm/yyyy HH:mm`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Lịch sử`.<br>- `Lịch sử`: chỉ cho phép thao tác khi chỉ tiêu đã được sửa ít nhất 01 lần; trường hợp khác hiển thị mờ, không click được, rê chuột thì hiển thị tooltip `Chỉ tiêu chưa có lịch sử thay đổi`.<br>- Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

##### 4.3.2.30.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng click menu `Chỉ tiêu cảnh báo`.<br>- Hệ thống hiển thị 05 chỉ tiêu với thiết lập hiện tại. |
| 2 | Sửa | Icon button | Hệ thống mở [MH05 - Popup Sửa chỉ tiêu cảnh báo](#qlcb-mh05) với thiết lập hiện tại của chỉ tiêu. |
| 3 | Lịch sử | Icon button | Hệ thống mở [MH06 - Popup Lịch sử thay đổi chỉ tiêu](#qlcb-mh06) của chỉ tiêu. |

---

<a id="qlcb-mh05" name="qlcb-mh05"></a>
#### 4.3.2.30.6. MH05 - Popup Sửa chỉ tiêu cảnh báo

##### 4.3.2.30.6.1. Màn hình

![MH05 - Popup Sửa chỉ tiêu cảnh báo](images/QLCB_BPBD_MH05_Sua_chi_tieu.png)

##### 4.3.2.30.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Sửa chỉ tiêu cảnh báo` | Control UI: Heading text.<br>- Dòng phụ dưới tiêu đề: `[Mã] - [Tên chỉ tiêu]`. |
| Cách nhận ra hồ sơ vi phạm | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Read-only, nội dung theo quy tắc 2 của mục *c. Quy tắc chung*, gồm cả nguồn dữ liệu. |
| Mức xử lý | Enum(String(50)) | Có | Theo bản ghi | Control UI: Radio button.<br>Gồm:<br>+ `Chặn duyệt`<br>+ `Chỉ cảnh báo`<br>- Dòng chữ nhỏ dưới mỗi lựa chọn giải thích cách xử lý, như nội dung của khối hướng dẫn tại [MH04 - Màn hình Danh sách chỉ tiêu cảnh báo](#qlcb-mh04).<br>- Khi sửa CT02 hoặc CT03, dòng chữ dưới lựa chọn `Chặn duyệt` có thêm câu: `Hệ thống còn chặn lập Đăng ký thay đổi, Xóa đăng ký, Thay đổi thông báo xử lý tài sản bảo đảm, Xóa đăng ký thông báo xử lý tài sản bảo đảm và nhập liệu hồ sơ giấy có hồ sơ tham chiếu bị ngăn chặn.` |
| Loại hồ sơ áp dụng | List(Enum(String(100))) | Có | Theo bản ghi | Control UI: Checkbox group.<br>- Gồm 06 Loại đăng ký thuộc danh mục Loại hình đăng ký [DM_04], theo quy tắc 2.<br>- Phải chọn ít nhất 01 loại. |
| Trạng thái | Enum(String(50)) | Có | Theo bản ghi | Control UI: Radio button.<br>Gồm:<br>+ `Đang áp dụng`<br>+ `Ngừng áp dụng`<br>- Chỉ tiêu `Ngừng áp dụng` không được kiểm. |
| Lý do thay đổi | Text(1000) | Có | Trống | Control UI: Textarea.<br>- Placeholder: `Nhập lý do thay đổi thiết lập...`. |
| **Thanh nút** | - | - | - | Control UI: Thanh nút.<br>- Ở chân popup, căn phải: `Hủy bỏ`, `Lưu`. |

##### 4.3.2.30.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Thiếu trường bắt buộc**: Chưa chọn `Loại hồ sơ áp dụng` hoặc `Lý do thay đổi` để trống: hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới trường đó; không lưu. |
|  |  |  | **TH2 - Không có thay đổi**: `Mức xử lý`, `Loại hồ sơ áp dụng` và `Trạng thái` giống thiết lập hiện tại: hệ thống hiển thị [MSG-ERR-DK-CB-005] dạng Toast; không lưu. |
|  |  |  | **TH Hợp lệ**: Hệ thống lưu thiết lập mới, ghi lịch sử theo quy tắc 4 của mục *c. Quy tắc chung*, hiển thị [MSG-SUC-DK-CB-003] dạng Toast, đóng popup và tải lại [MH04 - Màn hình Danh sách chỉ tiêu cảnh báo](#qlcb-mh04). |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không lưu. Phím `Esc` và icon đóng ở góc phải tiêu đề cũng đóng popup như nút này. |

---

<a id="qlcb-mh06" name="qlcb-mh06"></a>
#### 4.3.2.30.7. MH06 - Popup Lịch sử thay đổi chỉ tiêu

##### 4.3.2.30.7.1. Màn hình

![MH06 - Popup Lịch sử thay đổi chỉ tiêu](images/QLCB_BPBD_MH06_Lich_su_thay_doi_chi_tieu.png)

##### 4.3.2.30.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Lịch sử thay đổi chỉ tiêu` | Control UI: Heading text.<br>- Dòng phụ dưới tiêu đề: `[Mã] - [Tên chỉ tiêu]`. |
| **Bảng lịch sử thay đổi** | - | - | 10 bản ghi/trang | Control UI: Data grid.<br>- Mỗi dòng là 01 lần sửa chỉ tiêu, sắp xếp theo `Thời điểm` giảm dần.<br>- Phân trang như [MH01 - Màn hình Danh sách văn bản yêu cầu](#qlcb-mh01), mặc định 10 bản ghi/trang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Thời điểm | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Người thay đổi | String(255) | - | Theo bản ghi | Control UI: Label. |
| Nội dung trước | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Chỉ ghi các trường có thay đổi, mỗi trường 01 dòng dạng `[Tên trường]: [Giá trị]`. |
| Nội dung sau | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Như `Nội dung trước`, với giá trị sau khi sửa. |
| Lý do | Text(1000) | - | Theo bản ghi | Control UI: Label. |
| **Thanh nút** | - | - | - | Control UI: Thanh nút.<br>- Ở chân popup, căn phải: `Đóng`. |

##### 4.3.2.30.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Hệ thống đóng popup. Phím `Esc` và icon đóng ở góc phải tiêu đề cũng đóng popup như nút này. |
