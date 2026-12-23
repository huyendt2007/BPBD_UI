### 4.3.2.32. Quản lý kiểm tra và theo dõi thi hành pháp luật

#### 4.3.2.32.1. Mục đích

\- Cho phép cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm lập kế hoạch, cập nhật tiến độ, quản lý kết quả và tra cứu hai loại hoạt động: kiểm tra chuyên ngành về đăng ký biện pháp bảo đảm, và theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm.

\- Chức năng là menu `Biện pháp bảo đảm > Quản lý nghiệp vụ chuyên ngành > Quản lý kiểm tra và theo dõi thi hành pháp luật` trên Website Quản trị. Hai loại hoạt động dùng chung các màn hình. Loại hoạt động của kế hoạch quyết định các điểm khác nhau, ghi rõ tại bảng «Mô tả thông tin trên màn hình» của từng màn hình.

\- Dữ liệu của chức năng là nguồn của [MH03 - Báo cáo kết quả công tác kiểm tra chuyên ngành và theo dõi thi hành pháp luật - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-mh03). Báo cáo này đếm kế hoạch theo trạng thái, `Ngày bắt đầu`, `Hạn hoàn thành` và `Ngày hoàn thành` định nghĩa tại [Quy tắc chung số 3 - Trạng thái kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt03).

\- Chức năng gồm 08 Use case, đặc tả trên 08 màn hình:

| Mã UC | Tên Use case | Màn hình đặc tả |
| :--- | :--- | :--- |
| UC224 | Tạo kế hoạch kiểm tra chuyên ngành về đăng ký BPBĐ | MH03, MH02 |
| UC225 | Cập nhật tiến độ kiểm tra chuyên ngành về đăng ký BPBĐ | MH01, MH04, MH05 |
| UC226 | Quản lý kết quả kiểm tra chuyên ngành về đăng ký BPBĐ | MH06, MH07, MH08 |
| UC227 | Tra cứu thông tin kiểm tra chuyên ngành về đăng ký BPBĐ | MH01, MH02 |
| UC228 | Tạo kế hoạch theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | MH03, MH02 |
| UC229 | Cập nhật tiến độ theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | MH01, MH04, MH05 |
| UC230 | Quản lý kết quả theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | MH06, MH07, MH08 |
| UC231 | Tra cứu thông tin theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | MH01, MH02 |

\- Danh sách màn hình:

+ MH01: [MH01 - Màn hình Tra cứu tổng hợp - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh01).
+ MH02: [MH02 - Màn hình Xem chi tiết kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh02).
+ MH03: [MH03 - Màn hình Thêm mới, cập nhật kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh03).
+ MH04: [MH04 - Màn hình Cập nhật tiến độ thực hiện - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh04).
+ MH05: [MH05 - Popup Thêm, cập nhật đơn vị kiểm tra, theo dõi - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh05).
+ MH06: [MH06 - Màn hình Danh sách kết quả thực hiện - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh06).
+ MH07: [MH07 - Màn hình Thêm mới, cập nhật kết quả - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh07).
+ MH08: [MH08 - Màn hình Xem chi tiết kết quả - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh08).

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền truy cập menu `Quản lý kiểm tra và theo dõi thi hành pháp luật` trong nhóm menu `Biện pháp bảo đảm > Quản lý nghiệp vụ chuyên ngành`.

*c. Quy tắc chung*

<a id="ktth-qt01"></a>
1. **Đối tượng dữ liệu:** Chức năng quản lý ba loại bản ghi lồng nhau.
   - «Kế hoạch» là một kế hoạch kiểm tra chuyên ngành hoặc một kế hoạch theo dõi thi hành pháp luật. Trường `Loại hoạt động` của kế hoạch nhận giá trị `Kiểm tra chuyên ngành` hoặc `Theo dõi thi hành PL`. Giá trị `Kiểm tra chuyên ngành` ứng với UC224 đến UC227; giá trị `Theo dõi thi hành PL` ứng với UC228 đến UC231.
   - «Đợt thực hiện», gọi tắt là «đợt», là một lần kiểm tra hoặc theo dõi tại một đơn vị cụ thể thuộc kế hoạch. Mỗi đợt là một dòng của bảng tiến độ tại MH04. Một kế hoạch có từ 0 đến nhiều đợt.
   - «Kết quả» là kết luận kiểm tra hoặc báo cáo theo dõi của một đợt. Mỗi đợt có tối đa 01 kết quả. Người dùng chỉ thêm được kết quả cho đợt có `Tình trạng thực hiện` là `Hoàn thành`.

<a id="ktth-qt02"></a>
2. **Phạm vi dữ liệu:** Hệ thống chỉ hiển thị và chỉ cho thao tác trên các kế hoạch thuộc phạm vi dữ liệu của người dùng theo [Phạm vi dữ liệu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-pham-vi).
   - Khi người dùng tạo kế hoạch, Hệ thống ghi nhận đơn vị của người dùng (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước hoặc một Trung tâm đăng ký giao dịch, tài sản) làm đơn vị của kế hoạch. Giá trị này không hiển thị trên màn hình và không đổi khi sửa kế hoạch.
   - Người dùng thuộc một Trung tâm chỉ thấy kế hoạch của Trung tâm đó. Người dùng thuộc Cục thấy kế hoạch của mọi đơn vị.

<a id="ktth-qt03"></a>
3. **Trạng thái kế hoạch:** Mỗi kế hoạch có một trong các trạng thái sau. Người dùng chọn trạng thái tại trường `Trạng thái kế hoạch` của MH03.
   - `Dự thảo`: kế hoạch đang soạn, chưa ban hành. Badge nền xám.
   - `Đã ban hành`: kế hoạch đã được Lãnh đạo ký ban hành nhưng chưa bắt đầu thực hiện. Badge nền xanh lá.
   - `Đang thực hiện`: kế hoạch đang được thực hiện tại các đơn vị. Badge nền xanh dương nhạt.
   - `Hoàn thành`: kế hoạch đã thực hiện xong. Badge nền xanh lá.
   - `Hủy`: kế hoạch không thực hiện nữa. Badge nền đỏ nhạt. Kế hoạch ở trạng thái này vẫn được lưu và tra cứu được tại MH01.
   - Ba mốc ngày dùng cho báo cáo được xác định như sau. `Ngày bắt đầu` là giá trị trường `Thời gian dự kiến bắt đầu`. `Hạn hoàn thành` là giá trị trường `Thời gian dự kiến kết thúc`. `Ngày hoàn thành` là ngày Hệ thống ghi nhận khi người dùng lưu kế hoạch với trạng thái `Hoàn thành`; khi người dùng đổi kế hoạch từ `Hoàn thành` sang trạng thái khác, Hệ thống xóa `Ngày hoàn thành`. `Ngày hoàn thành` không hiển thị trên màn hình.

<a id="ktth-qt04"></a>
4. **Tình trạng thực hiện của đợt:** Mỗi đợt có một trong các tình trạng sau. Người dùng chọn tình trạng tại trường `Tình trạng thực hiện` của MH05.
   - `Chưa thực hiện`: đợt chưa diễn ra. Badge nền xám.
   - `Đang thực hiện`: đoàn đang làm việc tại đơn vị. Badge nền xanh dương nhạt.
   - `Hoàn thành`: đợt đã kết thúc. Badge nền xanh lá.
   - `Hoãn`: đợt được dời sang thời điểm khác. Badge nền vàng. Người dùng phải nhập lý do và được nhập ngày dự kiến thực hiện lại.
   - `Hủy`: đợt không thực hiện nữa. Badge nền đỏ nhạt. Người dùng phải nhập lý do.
   - Mỗi lần người dùng lưu đợt với tình trạng khác tình trạng đang lưu, Hệ thống ghi một dòng lịch sử gồm người sửa, thời điểm sửa, tình trạng cũ và tình trạng mới. Lịch sử hiển thị tại khối `Lịch sử thay đổi tình trạng` của MH05.

<a id="ktth-qt05"></a>
5. **Thang đánh giá và hình thức xử lý theo loại hoạt động:** Danh sách giá trị của trường `Đánh giá tổng thể` và `Hình thức xử lý` tại MH07 phụ thuộc `Loại hoạt động` của kế hoạch.
   - `Kiểm tra chuyên ngành`: `Đánh giá tổng thể` gồm `Tốt` (badge xanh lá), `Khá` (badge xanh dương nhạt), `Trung bình` (badge vàng), `Yếu` (badge cam), `Vi phạm nghiêm trọng` (badge đỏ nhạt). `Hình thức xử lý` gồm `Nhắc nhở`, `Cảnh báo`, `Xử phạt HC`, `Kiến nghị thu hồi`, `Chuyển cơ quan có thẩm quyền`.
   - `Theo dõi thi hành PL`: `Đánh giá tổng thể` gồm `Nghiêm túc` (badge xanh lá), `Cơ bản đáp ứng` (badge xanh dương nhạt), `Chưa đáp ứng` (badge cam). `Hình thức xử lý` gồm `Kiến nghị chấn chỉnh`, `Kiến nghị sửa đổi VB`, `Không có kiến nghị`.
   - Trường `Đánh giá kết quả` của bộ lọc MH01 gộp hai thang thành 03 nhóm. Nhóm `Tốt / Nghiêm túc` gồm `Tốt` và `Nghiêm túc`. Nhóm `Khá / Cơ bản đáp ứng` gồm `Khá` và `Cơ bản đáp ứng`. Nhóm `Chưa đáp ứng / Yếu / Vi phạm` gồm `Trung bình`, `Yếu`, `Chưa đáp ứng` và `Vi phạm nghiêm trọng`.

<a id="ktth-qt06"></a>
6. **Trạng thái xử lý của kết quả:** Trường `Trạng thái xử lý` của kết quả cho biết đơn vị đã khắc phục tồn tại, sai phạm tới đâu. Người dùng chọn giá trị tại MH07.
   - `Chưa xử lý`: badge nền xám.
   - `Đang xử lý`: badge nền xanh dương nhạt.
   - `Đã khắc phục`: badge nền xanh lá.
   - `Không khắc phục`: badge nền cam.
   - `Quá hạn`: badge nền đỏ nhạt.
   - Kết quả «chờ xử lý» là kết quả có `Trạng thái xử lý` là `Chưa xử lý` hoặc `Quá hạn`. Thẻ `Chờ xử lý/Quá hạn` của MH01 và dòng `Chưa xử lý / Quá hạn` của MH02 đếm theo định nghĩa này.

<a id="ktth-qt07"></a>
7. **Tiến độ của kế hoạch:** Tiến độ là số đợt có tình trạng `Hoàn thành` trên tổng số đợt của kế hoạch, ví dụ `2/3`. Tỷ lệ phần trăm bằng số đợt `Hoàn thành` chia tổng số đợt, nhân 100, làm tròn tới số nguyên. Kế hoạch chưa có đợt nào có tiến độ `0/0` và tỷ lệ 0%.

<a id="ktth-qt08"></a>
8. **Số hiệu kế hoạch:** Hệ thống tự sinh số hiệu khi người dùng mở MH03 ở chế độ thêm mới và ghi số hiệu vào kế hoạch ở lần lưu đầu tiên.
   - Mẫu: `KH-KT-<yyyy>-<nnn>` khi `Loại hoạt động` là `Kiểm tra chuyên ngành`; `KH-TD-<yyyy>-<nnn>` khi `Loại hoạt động` là `Theo dõi thi hành PL`. `<yyyy>` là `Năm kế hoạch`. `<nnn>` là số thứ tự 03 chữ số, tăng dần trong một năm kế hoạch và dùng chung cho hai loại hoạt động. Ví dụ: kế hoạch đầu tiên của năm 2026 là `KH-KT-2026-001`, kế hoạch thứ hai là theo dõi thì có số hiệu `KH-TD-2026-002`.
   - Trước lần lưu đầu tiên, khi người dùng đổi `Loại hoạt động` hoặc `Năm kế hoạch`, Hệ thống sinh lại số hiệu theo giá trị mới. Sau lần lưu đầu tiên, số hiệu không đổi.

<a id="ktth-qt09"></a>
9. **Tệp đính kèm:** Mỗi tệp có dung lượng tối đa 20MB. Tệp vượt dung lượng thì Hệ thống hiển thị [MSG-ERR-FILE-004] dạng Inline dưới nút tải tệp và không nhận tệp đó.
   - Định dạng cho phép của tệp `Văn bản kế hoạch chính thức`, `Quyết định thành lập đoàn kiểm tra` và `File văn bản kết luận / báo cáo chính thức` là `.pdf`. Định dạng cho phép của các tệp còn lại là `.pdf`, `.doc`, `.docx`. Tệp sai định dạng thì Hệ thống hiển thị [MSG-ERR-FILE-001] dạng Inline dưới nút tải tệp và không nhận tệp đó.
   - Tệp đã tải lên hiển thị thành một dòng dưới nút tải tệp, gồm biểu tượng loại tệp, tên tệp kèm dung lượng tính bằng MB và icon `Xóa file` (thùng rác). Khi người dùng click icon `Xóa file`, Hệ thống bỏ tệp khỏi danh sách và hiển thị `"Đã xóa file đính kèm."` dạng Toast. Khi tải tệp thành công, Hệ thống hiển thị `"Đã tải tài liệu thành công."` dạng Toast.
   - Tại MH02 và MH08, mỗi tệp hiển thị thành một thẻ có icon `Tải file`. Khi người dùng click icon này, Hệ thống tải tệp về máy người dùng.

<a id="ktth-qt10"></a>
10. **Kiểm tra ô ngày:** Mọi ô ngày của chức năng dùng Datepicker, định dạng `dd/mm/yyyy`, người dùng chọn trên lịch hoặc gõ tay. Khi gõ tay, Hệ thống chỉ nhận chữ số và tự chèn dấu `/` sau ký tự thứ hai và thứ tư.
    - Ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật, ví dụ `31/02/2026`: Hệ thống hiển thị `"Ngày không đúng định dạng dd/mm/yyyy."` dạng Inline dưới ô đó.
    - Cặp ngày bắt đầu và ngày kết thúc mà ngày bắt đầu sau ngày kết thúc: Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô ngày bắt đầu, theo [BR-VAL-007]. Các cặp ngày gồm `Từ ngày` và `Đến ngày` của bộ lọc MH01; `Thời gian dự kiến bắt đầu` và `Thời gian dự kiến kết thúc` của MH03; `Ngày dự kiến bắt đầu` và `Ngày dự kiến kết thúc`, `Ngày thực tế bắt đầu` và `Ngày thực tế kết thúc` của MH05; hai ô `Thời gian thực hiện thực tế` của MH07.
    - Ô ngày là ngày đã xảy ra mà sau ngày hiện tại: Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô đó. Các ô này gồm `Ngày ban hành kế hoạch` của MH03, `Ngày thực tế bắt đầu`, `Ngày thực tế kết thúc` của MH05 và `Ngày ký văn bản` của MH07.

<a id="ktth-qt11"></a>
11. **Xóa dữ liệu:** Mọi thao tác xóa đều mở Popup xác nhận có hai nút `Đồng ý` và `Hủy bỏ`. Hệ thống chỉ xóa khi người dùng click `Đồng ý`.
    - Xóa kế hoạch thì Hệ thống xóa cả các đợt và các kết quả của kế hoạch đó.
    - Xóa đợt thì Hệ thống xóa cả kết quả của đợt đó.
    - Sau khi xóa, Hệ thống cập nhật lại các thẻ số liệu của MH01, tiến độ tại lưới MH01 và các dải tóm tắt tại MH04, MH06.

<a id="ktth-qt12"></a>
12. **Thanh tab của trang:** Đầu trang có thanh tab gồm 04 tab `Tra cứu tổng hợp` (MH01), `Kế hoạch` (MH03), `Tiến độ thực hiện` (MH04) và `Kết quả thực hiện` (MH06, MH07, MH08). Tab đang mở có nền trắng, chữ xanh đậm.
    - Tab `Tra cứu tổng hợp` và `Kế hoạch` luôn hiển thị.
    - Tab `Tiến độ thực hiện` chỉ hiển thị sau khi người dùng mở MH04 của một kế hoạch. Tab `Kết quả thực hiện` chỉ hiển thị sau khi người dùng mở MH06 của một kế hoạch. Khi người dùng quay về tab `Tra cứu tổng hợp`, Hệ thống ẩn hai tab này.
    - Khi người dùng click tab `Kế hoạch` mà không qua chức năng `Thêm mới` hoặc `Sửa`, Hệ thống mở MH03 ở chế độ đang dùng gần nhất. Khi chưa mở MH03 lần nào, MH03 ở chế độ thêm mới.

<a id="ktth-qt13"></a>
13. **Định dạng hiển thị:** Ngày hiển thị `dd/mm/yyyy`, thời điểm hiển thị `dd/mm/yyyy HH:mm`. Khoảng thời gian hiển thị `<ngày bắt đầu> — <ngày kết thúc>`. Trường không có giá trị hiển thị `-`.

<a id="ktth-mh01"></a>
#### 4.3.2.32.2. MH01 - Màn hình Tra cứu tổng hợp

##### 4.3.2.32.2.1. Màn hình

![MH01 - Màn hình Tra cứu tổng hợp](images/KTTH_MH01_Tra_cuu_tong_hop.png)

*Ảnh minh họa màn hình Tra cứu tổng hợp, dòng kế hoạch đầu tiên đang mở rộng danh sách đợt.*

<a id="ktth-mh01-mo-ta"></a>
##### 4.3.2.32.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề trang | String(255) | - | `Quản lý kiểm tra và theo dõi thi hành pháp luật` | Control UI: Page Header.<br>- Vị trí: dải nền xanh đậm chuyển xanh nhạt ở đầu trang, tên màn hình chữ trắng in đậm. Bên phải dải có biểu tượng cán cân.<br>- Dòng dưới tiêu đề: `Hệ thống hỗ trợ lập kế hoạch, cập nhật tiến độ và quản lý kết quả nghiệp vụ kiểm tra chuyên ngành & theo dõi thi hành pháp luật`.<br>- Tiêu đề và thanh tab hiển thị ở mọi màn hình của chức năng. |
| Thanh tab | - | - | `Tra cứu tổng hợp` | Control UI: Tab.<br>- Các tab và điều kiện hiển thị theo [Quy tắc chung số 12 - Thanh tab của trang - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt12). |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Tiêu đề khối: `Bộ lọc tìm kiếm`, có biểu tượng phễu.<br>- Hàng 1: `Từ khóa tìm kiếm`, `Loại hoạt động`, `Năm kế hoạch`, `Trạng thái kế hoạch`.<br>- Hàng 2: `Địa bàn`, `Loại đối tượng`, `Tình trạng thực hiện đợt`, `Trạng thái xử lý`.<br>- Hàng 3: `Đánh giá kết quả`, `Từ ngày`, `Đến ngày`.<br>- Hàng nút ở dưới cùng, bên phải: `Xóa bộ lọc`, `Tìm kiếm`. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Tên kế hoạch, số hiệu, đơn vị, kết luận...`.<br>- Tìm kiếm gần đúng, không phân biệt hoa thường, tự động trim space.<br>- Kế hoạch khớp khi từ khóa nằm trong `Tên kế hoạch`, `Số hiệu kế hoạch`, tên đơn vị của ít nhất một đợt, hoặc số kết luận, số báo cáo của ít nhất một kết quả. |
| Loại hoạt động | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Kiểm tra chuyên ngành`<br>+ `Theo dõi thi hành PL` |
| Năm kế hoạch | Enum(Integer(4)) | Có | Năm hiện tại | Control UI: Combobox.<br>- Gồm năm hiện tại và 02 năm liền trước, xếp từ năm mới tới năm cũ, ví dụ `2026`, `2025`, `2024`.<br>- Không có lựa chọn `Tất cả`. Kế hoạch khớp khi `Năm kế hoạch` bằng giá trị đã chọn. |
| Trạng thái kế hoạch | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Dự thảo`<br>+ `Đã ban hành`<br>+ `Đang thực hiện`<br>+ `Hoàn thành`<br>+ `Hủy`<br>- Ý nghĩa theo [Quy tắc chung số 3 - Trạng thái kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt03). |
| Địa bàn | List(Enum(String(255))) | Không | `Tất cả` | Control UI: Combobox chọn nhiều, có ô tìm kiếm.<br>- Ô đóng hiển thị `Tất cả` khi chưa chọn tỉnh, thành phố nào; chọn 01 hoặc 02 thì hiển thị tên, cách nhau bằng dấu phẩy; chọn từ 03 trở lên thì hiển thị 02 tên đầu kèm `(+<số còn lại>)`, ví dụ `Hà Nội, Hải Phòng (+1)`. Rê chuột lên ô thì hiện đủ tên đã chọn.<br>- Người dùng click ô thì Hệ thống mở danh sách thả xuống. Đầu danh sách có ô tìm nhanh, Placeholder: `Tìm nhanh tỉnh/thành...`. Khi người dùng gõ, Hệ thống chỉ hiện các tỉnh, thành phố có tên chứa chữ đã gõ, không phân biệt hoa thường và không phân biệt dấu; không còn tỉnh, thành phố nào thì hiện dòng `Không tìm thấy tỉnh/thành phù hợp.`.<br>- Dưới ô tìm có hai nút chữ: `Chọn tất cả` đánh dấu mọi tỉnh, thành phố đang hiện; `Bỏ chọn` bỏ đánh dấu mọi tỉnh, thành phố đang hiện.<br>- Mỗi tỉnh, thành phố một dòng có ô đánh dấu, danh sách cao tối đa 220px, cuộn dọc. Danh sách đóng khi người dùng click ra ngoài hoặc nhấn Esc; giá trị đã chọn được giữ.<br>- Nguồn dữ liệu: các tỉnh, thành phố cấp 1 của danh mục địa bàn tại [Quản lý danh mục Địa bàn - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md).<br>- Không chọn ô nào thì không lọc theo địa bàn. Kế hoạch khớp khi `Phạm vi địa bàn (Tỉnh/Thành)` của kế hoạch có ít nhất một tỉnh, thành phố đã chọn. |
| Loại đối tượng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `VPĐK đất đai`<br>+ `Tổ chức tín dụng`<br>+ `Tổ chức hành nghề công chứng`<br>+ `Cục ĐKGDBĐ khu vực`<br>- Kế hoạch khớp khi `Loại đối tượng KT/TD` của kế hoạch có giá trị đã chọn. |
| Tình trạng thực hiện đợt | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Chưa thực hiện`<br>+ `Đang thực hiện`<br>+ `Hoàn thành`<br>+ `Hoãn`<br>+ `Hủy`<br>- Kế hoạch khớp khi có ít nhất một đợt có tình trạng đã chọn. |
| Trạng thái xử lý | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Chưa xử lý`<br>+ `Đang xử lý`<br>+ `Đã khắc phục`<br>+ `Quá hạn`<br>- Kế hoạch khớp khi có ít nhất một kết quả có `Trạng thái xử lý` đã chọn. |
| Đánh giá kết quả | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tốt / Nghiêm túc`<br>+ `Khá / Cơ bản đáp ứng`<br>+ `Chưa đáp ứng / Yếu / Vi phạm`<br>- Kế hoạch khớp khi có ít nhất một kết quả có `Đánh giá tổng thể` thuộc nhóm đã chọn theo [Quy tắc chung số 5 - Thang đánh giá và hình thức xử lý theo loại hoạt động - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt05). |
| Từ ngày | Date | Không | Ngày hiện tại lùi 02 tháng | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Ví dụ ngày hiện tại là 18/12/2026 thì giá trị mặc định là 18/10/2026.<br>- Kế hoạch khớp khi khoảng từ `Thời gian dự kiến bắt đầu` tới `Thời gian dự kiến kết thúc` của kế hoạch có ít nhất một ngày nằm trong khoảng từ `Từ ngày` tới `Đến ngày`. Ô nào để trống thì phía đó không giới hạn.<br>- Kiểm tra theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10). |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường `Từ ngày`. |
| **II. Khối Thẻ số liệu** | - | - | - | Control UI: Section.<br>- Vị trí: giữa khối bộ lọc và khối danh sách.<br>- Gồm 06 thẻ trên một hàng, mỗi thẻ có viền màu bên trái, tên thẻ chữ in hoa nhỏ, số liệu chữ lớn và biểu tượng bên phải.<br>- Số liệu tính trên các kế hoạch thỏa bộ lọc của lần `Tìm kiếm` gần nhất, không chỉ trên trang đang xem. |
| Tổng kế hoạch | Integer(10) | - | Hệ thống tự sinh | Control UI: Thẻ số liệu.<br>- Số kế hoạch thỏa bộ lọc. Viền xanh đậm. |
| Đang thực hiện | Integer(10) | - | Hệ thống tự sinh | Control UI: Thẻ số liệu.<br>- Số kế hoạch có trạng thái `Đang thực hiện`. Viền xanh dương. |
| Hoàn thành | Integer(10) | - | Hệ thống tự sinh | Control UI: Thẻ số liệu.<br>- Số kế hoạch có trạng thái `Hoàn thành`. Viền xanh lá. |
| Tổng đơn vị | Integer(10) | - | Hệ thống tự sinh | Control UI: Thẻ số liệu.<br>- Tổng số đợt của các kế hoạch. Viền xám. |
| Tổng sai phạm | Integer(10) | - | Hệ thống tự sinh | Control UI: Thẻ số liệu.<br>- Tổng `Số tồn tại, sai phạm phát hiện` của mọi kết quả thuộc các kế hoạch. Viền và chữ số màu đỏ. |
| Chờ xử lý/Quá hạn | Integer(10) | - | Hệ thống tự sinh | Control UI: Thẻ số liệu.<br>- Số kết quả «chờ xử lý» theo [Quy tắc chung số 6 - Trạng thái xử lý của kết quả - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt06). Viền và chữ số màu vàng cam. |
| **III. Khối Danh sách kế hoạch** | - | - | - | Control UI: Section.<br>- Tiêu đề khối: `Danh sách kế hoạch kiểm tra & theo dõi thi hành pháp luật`.<br>- Thanh nút ngay trên lưới, bên phải: `Thêm mới`, `Kết xuất Excel`. |
| Lưới kế hoạch | - | - | - | Control UI: Data grid.<br>- Sắp xếp mặc định: `Ngày tạo` giảm dần, kế hoạch mới tạo ở đầu lưới.<br>- Phân trang: chọn `10`, `20`, `50`, `100` bản ghi mỗi trang, mặc định `10`. Bên trái thanh phân trang ghi `Hiển thị từ <a> đến <b> trong tổng số <n> bản ghi`. Bên phải là ô chọn số bản ghi mỗi trang kèm chữ `bản ghi/trang`, rồi các nút `«` (trang đầu), `‹` (trang trước), các nút số trang, `›` (trang sau), `»` (trang cuối). Nút trang đang xem nền xanh đậm, chữ trắng.<br>- Khi người dùng click vào một dòng, trừ ô đánh dấu và các icon, Hệ thống mở MH02 của kế hoạch đó.<br>- Không có dữ liệu: lưới hiển thị 01 dòng căn giữa với nội dung theo [MSG-INF-SYS-001], không có thanh phân trang. |
| Ô đánh dấu | Boolean | Không | Không đánh dấu | Control UI: Checkbox.<br>- Cột đầu tiên. Ô ở tiêu đề cột đánh dấu hoặc bỏ đánh dấu mọi dòng của trang đang xem.<br>- Dùng để chọn kế hoạch cần kết xuất Excel. |
| Số hiệu KH | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm, màu xanh đậm. Giá trị theo [Quy tắc chung số 8 - Số hiệu kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt08). |
| Tên kế hoạch | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Tên dài hơn 60 ký tự thì hiển thị 57 ký tự đầu kèm `...`. Rê chuột lên ô thì Tooltip hiện đủ tên. |
| Loại hoạt động | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Kiểm tra chuyên ngành` nền xanh dương nhạt, chữ xanh dương. `Theo dõi thi hành PL` nền tím nhạt, chữ tím. |
| Năm KH | Integer(4) | - | Theo bản ghi | Control UI: Label. |
| Địa bàn | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị tối đa 02 tỉnh, thành phố đầu tiên của `Phạm vi địa bàn (Tỉnh/Thành)`, cách nhau bằng dấu phẩy. Kế hoạch có nhiều hơn 02 thì thêm `, +<số còn lại> tỉnh`, ví dụ `Hà Nội, Hà Nam, +1 tỉnh`. |
| Số đơn vị | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số đợt của kế hoạch, hiển thị `<số> đơn vị` kèm mũi tên phía trước, ví dụ `› 3 đơn vị`. Chữ xanh đậm, rê chuột thì gạch chân, Tooltip `Xem danh sách đơn vị con`.<br>- Mũi tên chỉ sang phải khi dòng đang thu gọn, chỉ xuống khi dòng đang mở rộng. Click thì Hệ thống thực hiện chức năng `Xem danh sách đơn vị con`. |
| Tiến độ | String(20) | - | Hệ thống tự sinh | Control UI: Label.<br>- Thanh tiến độ màu xanh lá theo tỷ lệ phần trăm, bên dưới là chữ `<số đợt Hoàn thành>/<tổng số đợt>`, theo [Quy tắc chung số 7 - Tiến độ của kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt07). |
| Trạng thái kế hoạch | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu theo [Quy tắc chung số 3 - Trạng thái kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt03). |
| Lãnh đạo ký | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ tên của `Lãnh đạo phụ trách ký KH`, không kèm chức vụ, ví dụ `Nguyễn Văn A`. |
| Thời gian thực hiện | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `<Thời gian dự kiến bắt đầu> — <Thời gian dự kiến kết thúc>`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>- Các nút:<br>+ `Sửa kế hoạch` (biểu tượng bút trên khung).<br>+ `Xóa kế hoạch` (biểu tượng thùng rác). |
| **III.1. Bảng đợt thực hiện của kế hoạch** | - | - | - | Control UI: Data grid.<br>- Vị trí: dòng phụ ngay dưới dòng kế hoạch, chỉ hiển thị khi người dùng click ô `Số đơn vị` của dòng đó. Dòng phụ có tiêu đề `Danh sách các đợt thực hiện:` và một bảng con, mỗi đợt một dòng.<br>- Kế hoạch chưa có đợt: bảng con hiển thị 01 dòng căn giữa với nội dung `Chưa có đơn vị thực hiện nào thuộc kế hoạch này. Bấm vào chi tiết để cập nhật tiến độ.`. |
| Tên đơn vị được KT/TD | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm. Tên đơn vị của đợt. |
| Loại đơn vị | Enum(String(100)) | - | Theo bản ghi | Control UI: Badge.<br>- Nền xanh dương nhạt. |
| Địa bàn | String(255) | - | Theo bản ghi | Control UI: Label. |
| Ngày thực tế | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `<Ngày thực tế bắt đầu> - <Ngày thực tế kết thúc>`. Chưa có ngày thực tế kết thúc thì phần sau ghi `Đang thực hiện`. Chưa có ngày thực tế bắt đầu thì cả ô ghi `Chưa diễn ra`. |
| Tình trạng thực hiện đợt | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu theo [Quy tắc chung số 4 - Tình trạng thực hiện của đợt - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt04). |
| Đánh giá kết quả | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Đánh giá tổng thể` của kết quả của đợt, màu theo [Quy tắc chung số 5 - Thang đánh giá và hình thức xử lý theo loại hoạt động - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt05). Đợt chưa có kết quả thì hiển thị `-`. |
| Số sai phạm | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Căn giữa, chữ đậm. Số lớn hơn 0 thì chữ màu đỏ. Đợt chưa có kết quả thì hiển thị `-`. |
| Trạng thái xử lý | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu theo [Quy tắc chung số 6 - Trạng thái xử lý của kết quả - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt06). Đợt chưa có kết quả thì hiển thị `-`. |
| Số VB kết luận / Báo cáo | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Số kết luận hoặc số báo cáo của kết quả, có biểu tượng tệp PDF đứng trước. Đợt chưa có kết quả hoặc kết quả chưa có số thì hiển thị `-`. |
| Thao tác (bảng đợt) | - | - | - | Control UI: Link.<br>- Liên kết `Xem KQ`, chữ xanh lá. |

<a id="ktth-mh01-chuc-nang"></a>
##### 4.3.2.32.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Khi người dùng click menu `Quản lý kiểm tra và theo dõi thi hành pháp luật`, Hệ thống mở tab `Tra cứu tổng hợp`, đặt bộ lọc theo giá trị mặc định, rồi hiển thị lưới và các thẻ số liệu như TH Hợp lệ của chức năng `Tìm kiếm`, nhưng không hiển thị Toast. |
| 2 | Tìm kiếm | Button | Nút chính, có biểu tượng kính lúp.<br>**TH1 - Dữ liệu sai định dạng:** ô `Từ ngày` hoặc `Đến ngày` sai định dạng theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10). Hệ thống hiển thị thông điệp lỗi dạng Inline dưới ô đó. Không cập nhật lưới.<br>**TH2 - Khoảng ngày không hợp lệ:** `Từ ngày` sau `Đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày`. Không cập nhật lưới.<br>**TH3 - Không có dữ liệu trả về:** Hệ thống hiển thị lưới theo dòng «Không có dữ liệu» của trường `Lưới kế hoạch`, đặt mọi thẻ số liệu về 0 và hiển thị `"Tìm thấy 0 kế hoạch phù hợp."` dạng Toast.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Bỏ viền đỏ và thông điệp lỗi của các ô ngày.<br>- Lọc các kế hoạch thuộc phạm vi dữ liệu theo [Quy tắc chung số 2 - Phạm vi dữ liệu - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt02) và thỏa đồng thời mọi trường lọc đang có giá trị.<br>- Hiển thị kết quả ở trang 1 của lưới, tính lại 06 thẻ số liệu.<br>- Hiển thị `"Tìm thấy <số kế hoạch> kế hoạch phù hợp."` dạng Toast.<br>- Khi người dùng chọn ngày trên lịch của ô `Từ ngày` hoặc `Đến ngày`, Hệ thống tự chạy chức năng này. |
| 3 | Xóa bộ lọc | Button | Nút phụ, viền xanh. Hệ thống đặt lại mọi trường của khối bộ lọc về giá trị mặc định: `Từ khóa tìm kiếm` để trống, `Năm kế hoạch` về năm hiện tại, `Địa bàn` bỏ mọi ô đã chọn, `Từ ngày` và `Đến ngày` theo cột «Mặc định», các trường còn lại về `Tất cả`. Hệ thống bỏ lỗi Inline của các ô ngày, cập nhật lưới và thẻ số liệu như TH Hợp lệ của `Tìm kiếm`, rồi hiển thị `"Đã thiết lập lại bộ lọc."` dạng Toast. |
| 4 | Thêm mới | Button | Nút chính, có biểu tượng dấu cộng. Hệ thống mở MH03 ở chế độ thêm mới tại bước 1, các trường theo cột «Mặc định» của MH03. |
| 5 | Kết xuất Excel | Button | Nút viền, có biểu tượng tệp Excel.<br>**TH1 - Chưa chọn bản ghi:** người dùng chưa đánh dấu kế hoạch nào. Hệ thống hiển thị `"Vui lòng chọn ít nhất 1 kế hoạch để kết xuất."` dạng Toast. Không tạo tệp.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Tạo tệp Excel gồm các kế hoạch đã đánh dấu, mỗi kế hoạch một dòng, các cột giống các cột của lưới trừ cột ô đánh dấu và cột `Thao tác`. Cột `Địa bàn` trong tệp ghi đủ các tỉnh, thành phố.<br>- Đặt tên tệp `DS_Ke_hoach_kiem_tra_theo_doi_<ddmmyyyy của ngày hiện tại>.xlsx` và tải tệp về máy người dùng.<br>- Hiển thị `"Đã xuất excel danh sách cho <số kế hoạch> kế hoạch được chọn."` dạng Toast. |
| 6 | Xem chi tiết | Row click | Người dùng click vào một dòng của lưới. Hệ thống mở MH02 của kế hoạch đó ngay dưới khối danh sách và cuộn trang tới MH02. Khi MH02 đang mở cho đúng kế hoạch này, Hệ thống đóng MH02. |
| 7 | Sửa kế hoạch | Icon button | Hệ thống mở MH03 ở chế độ sửa tại bước 1, các trường hiển thị giá trị đang lưu của kế hoạch. |
| 8 | Xóa kế hoạch | Icon button | Hệ thống hiển thị Popup xác nhận với nội dung `"Bạn có chắc chắn muốn xóa kế hoạch này cùng tất cả tiến độ đợt và kết quả đi kèm?"`.<br>- Người dùng click `Hủy bỏ`: Hệ thống đóng Popup, không xóa.<br>- Người dùng click `Đồng ý`: Hệ thống xóa kế hoạch theo [Quy tắc chung số 11 - Xóa dữ liệu - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt11), đóng MH02 nếu đang mở, cập nhật lưới, thẻ số liệu và hiển thị `"Đã xóa kế hoạch thành công."` dạng Toast. |
| 9 | Xem danh sách đơn vị con | Link | Người dùng click ô `Số đơn vị` của dòng kế hoạch. Khi dòng đang thu gọn, Hệ thống hiển thị bảng đợt thực hiện của kế hoạch ngay dưới dòng và đổi mũi tên của ô `Số đơn vị` sang hướng xuống. Khi dòng đang mở rộng, Hệ thống ẩn bảng và đổi mũi tên về hướng sang phải. |
| 10 | Tải văn bản kết luận | Link | Người dùng click số văn bản tại cột `Số VB kết luận / Báo cáo` của bảng đợt. Hệ thống tải tệp `File văn bản kết luận / báo cáo chính thức` của kết quả về máy người dùng. |
| 11 | Xem KQ | Link | Hệ thống mở MH06 của kế hoạch chứa đợt. Khi đợt đã có kết quả, Hệ thống mở tiếp MH08 của kết quả đó. |
| 12 | Phân trang | Button | Người dùng click nút trang hoặc đổi số bản ghi mỗi trang. Hệ thống hiển thị trang tương ứng theo bộ lọc đang áp dụng. Đổi số bản ghi mỗi trang thì Hệ thống về trang 1. Nút `«`, `‹` ở trạng thái Disabled khi đang ở trang 1. Nút `›`, `»` ở trạng thái Disabled khi đang ở trang cuối. |

---

<a id="ktth-mh02"></a>
#### 4.3.2.32.3. MH02 - Màn hình Xem chi tiết kế hoạch

##### 4.3.2.32.3.1. Màn hình

![MH02 - Màn hình Xem chi tiết kế hoạch](images/KTTH_MH02_Xem_chi_tiet_ke_hoach.png)

*Ảnh minh họa khung Chi tiết kế hoạch của một kế hoạch kiểm tra chuyên ngành đã hoàn thành.*

<a id="ktth-mh02-mo-ta"></a>
##### 4.3.2.32.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Khung chi tiết kế hoạch | - | - | - | Control UI: Section.<br>- Vị trí: trong tab `Tra cứu tổng hợp`, ngay dưới khối danh sách kế hoạch của MH01.<br>- Phần đầu khung: dòng chữ nhỏ in hoa `CHI TIẾT KẾ HOẠCH`, dưới là `Tên kế hoạch` chữ đậm màu xanh đậm. Bên phải có nút `Đóng`.<br>- Thân khung chia hai cột: cột trái là Phần A, cột phải là Phần B, C, D.<br>- Chân khung là thanh nút căn phải: `Xóa kế hoạch`, `In kế hoạch`, `Xem kết quả đầy đủ`, `Cập nhật tiến độ`, `Chỉnh sửa kế hoạch`. |
| **I. Phần A — Thông tin kế hoạch** | - | - | - | Control UI: Section.<br>- Mỗi trường một dòng, nhãn bên trái, giá trị bên phải. |
| Số hiệu / Loại hoạt động | String(100) | - | Theo bản ghi | Control UI: Label.<br>- `Số hiệu kế hoạch` chữ đậm màu xanh đậm, dấu `/`, rồi badge `Loại hoạt động` cùng màu như cột `Loại hoạt động` của MH01. |
| Năm kế hoạch | Integer(4) | - | Theo bản ghi | Control UI: Label. |
| Căn cứ ban hành | String(500) | - | Theo bản ghi | Control UI: Label. |
| Đơn vị chủ trì | String(255) | - | Theo bản ghi | Control UI: Label. |
| Lãnh đạo phụ trách | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của `Lãnh đạo phụ trách ký KH`, dạng `<Họ tên> - <Chức vụ>`. |
| Phạm vi địa bàn | String(2000) | - | Theo bản ghi | Control UI: Label.<br>- Đủ các tỉnh, thành phố của kế hoạch, cách nhau bằng dấu phẩy. |
| Loại đối tượng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Các giá trị của `Loại đối tượng KT/TD`, cách nhau bằng dấu phẩy. |
| Căn cứ pháp lý kiểm tra / Căn cứ pháp lý theo dõi | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Nhãn là `Căn cứ pháp lý kiểm tra:` khi `Loại hoạt động` là `Kiểm tra chuyên ngành`, là `Căn cứ pháp lý theo dõi:` khi `Loại hoạt động` là `Theo dõi thi hành PL`. |
| Nội dung | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của `Nội dung kiểm tra / theo dõi`. |
| Thời gian dự kiến | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `<Thời gian dự kiến bắt đầu> — <Thời gian dự kiến kết thúc>`. |
| Thành phần đoàn công tác | - | - | - | Control UI: Data grid.<br>- Tiêu đề bảng: `Thành phần đoàn công tác:`.<br>- Các cột: `STT`, `Họ tên` (chữ đậm), `Chức vụ`, `Vai trò` (badge nền xanh dương nhạt), `Đơn vị`.<br>- Kế hoạch chưa có thành viên: bảng hiển thị 01 dòng căn giữa với nội dung `Chưa gán thành viên đoàn`. |
| **II. Phần B — Tóm tắt tiến độ** | - | - | - | Control UI: Section. |
| Tổng số đơn vị | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số đợt của kế hoạch, hiển thị `<số> đơn vị`, số in đậm. |
| Đã hoàn thành | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Thanh tiến độ màu xanh lá, bên phải ghi `<số đợt Hoàn thành> / <tổng số đợt> (<tỷ lệ>%)` theo [Quy tắc chung số 7 - Tiến độ của kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt07). |
| Đang thực hiện | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số đợt có tình trạng `Đang thực hiện`. |
| Chưa thực hiện | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số đợt có tình trạng `Chưa thực hiện`. |
| Hoãn / Hủy | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số đợt có tình trạng `Hoãn` hoặc `Hủy`. |
| **III. Phần C — Tóm tắt kết quả (nếu có)** | - | - | - | Control UI: Section. |
| Số đơn vị đã có kết quả | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Hiển thị `<số kết quả> / <tổng số đợt>`, số kết quả in đậm. |
| Tổng sai phạm phát hiện | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tổng `Số tồn tại, sai phạm phát hiện` của các kết quả của kế hoạch. Chữ đậm, màu đỏ. |
| Đã khắc phục xong | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số kết quả có `Trạng thái xử lý` là `Đã khắc phục`, hiển thị `<số> đơn vị`. |
| Chưa xử lý / Quá hạn | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số kết quả «chờ xử lý» theo [Quy tắc chung số 6 - Trạng thái xử lý của kết quả - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt06), hiển thị `<số> đơn vị`, chữ màu vàng cam. |
| Phân bố đánh giá | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Hiển thị `Tốt/Nghiêm túc: <số> \| Khá/Cơ bản: <số> \| Yếu/Chưa đạt: <số>`.<br>- `Tốt/Nghiêm túc` đếm kết quả có đánh giá `Tốt` hoặc `Nghiêm túc`. `Khá/Cơ bản` đếm kết quả có đánh giá `Khá` hoặc `Cơ bản đáp ứng`. `Yếu/Chưa đạt` đếm các kết quả còn lại. |
| **IV. Phần D — Đính kèm tài liệu kế hoạch** | - | - | - | Control UI: Section. |
| Tài liệu đính kèm | List(File) | - | Theo bản ghi | Control UI: Nhóm thẻ tệp.<br>- Mọi tệp đã đính kèm tại bước 4 của MH03, mỗi tệp một thẻ gồm biểu tượng loại tệp, tên tệp kèm dung lượng và icon `Tải file`.<br>- Kế hoạch chưa có tệp: hiển thị dòng chữ xám `Không có tài liệu đính kèm`. |

<a id="ktth-mh02-chuc-nang"></a>
##### 4.3.2.32.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Nút viền xám, có biểu tượng dấu nhân. Hệ thống ẩn khung chi tiết kế hoạch. |
| 2 | Tải file | Icon button | Hệ thống tải tệp tương ứng về máy người dùng. |
| 3 | Xóa kế hoạch | Button | Nút nền đỏ, có biểu tượng thùng rác. Giống chức năng `Xóa kế hoạch` của [MH01 - Màn hình Tra cứu tổng hợp - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh01-chuc-nang). |
| 4 | In kế hoạch | Button | Nút viền xanh, có biểu tượng máy in. Hệ thống mở hộp thoại in của trình duyệt với nội dung của khung chi tiết kế hoạch, gồm Phần A, B, C và danh sách tên tệp của Phần D. Bản in không có các nút. |
| 5 | Xem kết quả đầy đủ | Button | Nút nền xanh lá, có biểu tượng biểu đồ. Hệ thống mở MH06 của kế hoạch. |
| 6 | Cập nhật tiến độ | Button | Nút nền xanh dương, có biểu tượng danh sách việc. Hệ thống mở MH04 của kế hoạch. |
| 7 | Chỉnh sửa kế hoạch | Button | Nút chính, có biểu tượng bút. Giống chức năng `Sửa kế hoạch` của MH01. |

---

<a id="ktth-mh03"></a>
#### 4.3.2.32.4. MH03 - Màn hình Thêm mới, cập nhật kế hoạch

##### 4.3.2.32.4.1. Màn hình

![MH03 - Màn hình Thêm mới, cập nhật kế hoạch - Bước 1](images/KTTH_MH03_Buoc1_Dinh_danh_ke_hoach.png)

*Bước 1 «Định danh kế hoạch», chế độ sửa kế hoạch.*

![MH03 - Màn hình Thêm mới, cập nhật kế hoạch - Bước 2](images/KTTH_MH03_Buoc2_Pham_vi_noi_dung.png)

*Bước 2 «Phạm vi & Nội dung».*

![MH03 - Màn hình Thêm mới, cập nhật kế hoạch - Bước 3](images/KTTH_MH03_Buoc3_Thanh_phan_doan.png)

*Bước 3 «Thành phần đoàn».*

![MH03 - Màn hình Thêm mới, cập nhật kế hoạch - Bước 4](images/KTTH_MH03_Buoc4_Dinh_kem_tai_lieu.png)

*Bước 4 «Đính kèm tài liệu».*

<a id="ktth-mh03-mo-ta"></a>
##### 4.3.2.32.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Tạo kế hoạch kiểm tra & theo dõi mới` | Control UI: Heading text.<br>- Vị trí: trong tab `Kế hoạch`, đầu khối nhập liệu, bên trái. Bên phải có nút `Quay lại tra cứu`.<br>- Chế độ thêm mới: `Tạo kế hoạch kiểm tra & theo dõi mới`, có biểu tượng lịch.<br>- Chế độ sửa: `Chỉnh sửa kế hoạch: <Số hiệu kế hoạch>`, số hiệu màu cam, có biểu tượng bút. |
| Thanh bước | - | - | Bước 1 | Control UI: Stepper.<br>- Gồm 04 bước: `1` `Định danh kế hoạch`, `2` `Phạm vi & Nội dung`, `3` `Thành phần đoàn`, `4` `Đính kèm tài liệu`.<br>- Bước đang mở có vòng tròn nền xanh đậm. Bước đã qua được đánh dấu hoàn thành. Người dùng chuyển bước bằng nút `Tiếp theo` và `Quay lại`, không click trực tiếp lên thanh bước.<br>- Mỗi lúc chỉ hiển thị nội dung của một bước, trong khung nền xám nhạt dưới thanh bước. |
| **I. Bước 1 - Định danh kế hoạch** | - | - | - | Control UI: Section.<br>- Thanh nút cuối bước, bên phải: `Lưu nháp`, `Tiếp theo`. |
| Số hiệu kế hoạch | String(50) | - | Hệ thống tự sinh | Control UI: Input text.<br>- Read-only. Placeholder: `Hệ thống tự động sinh khi ban hành`.<br>- Giá trị theo [Quy tắc chung số 8 - Số hiệu kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt08). |
| Ngày tạo | Date | - | Ngày hiện tại (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Read-only. Ngày người dùng lưu kế hoạch lần đầu. |
| Loại hoạt động | Enum(String(50)) | Có | `Kiểm tra chuyên ngành` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>Gồm:<br>+ `Kiểm tra chuyên ngành`<br>+ `Theo dõi thi hành PL`<br>- Khi người dùng đổi giá trị, Hệ thống đổi các điểm sau theo loại mới: nhãn và giá trị của trường căn cứ pháp lý ở bước 2, sự hiện diện của trường `Quyết định thành lập đoàn kiểm tra` ở bước 4, và `Số hiệu kế hoạch` theo [Quy tắc chung số 8 - Số hiệu kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt08). |
| Tên kế hoạch | String(500) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Nhập tên kế hoạch...`.<br>- Tự động trim space. |
| Năm kế hoạch | Enum(Integer(4)) | Có | Năm hiện tại (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm năm hiện tại và 02 năm liền trước, ví dụ `2026`, `2025`, `2024`. |
| Căn cứ ban hành | String(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Căn cứ VB pháp lý ban hành...`. |
| Số QĐ/CV giao nhiệm vụ | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Số quyết định hoặc công văn...`.<br>- Số quyết định hoặc công văn giao nhiệm vụ kiểm tra, theo dõi, ví dụ `102/QĐ-BTP`. |
| Đơn vị chủ trì | Enum(String(255)) | Có | Giá trị đầu tiên (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm các phòng, đơn vị thuộc cơ cấu tổ chức của đơn vị người dùng, ví dụ `Phòng Đăng ký biện pháp bảo đảm`, `Phòng Bồi thường nhà nước`, `Văn phòng Cục`. |
| Lãnh đạo phụ trách ký KH | Enum(String(255)) | Có | Giá trị đầu tiên (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm các tài khoản cán bộ có chức vụ lãnh đạo của đơn vị người dùng, mỗi giá trị hiển thị `<Họ tên> - <Chức vụ>`, ví dụ `Nguyễn Văn A - Cục trưởng`. |
| Ngày ban hành kế hoạch | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Không được sau ngày hiện tại. Kiểm tra theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10). |
| Trạng thái kế hoạch | Enum(String(50)) | Có | `Dự thảo` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>Gồm:<br>+ `Dự thảo`<br>+ `Đã ban hành`<br>+ `Đang thực hiện`<br>+ `Hoàn thành`<br>- Ý nghĩa và cách ghi `Ngày hoàn thành` theo [Quy tắc chung số 3 - Trạng thái kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt03). |
| Ghi chú | Text(1000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nhập ghi chú kế hoạch...`.<br>- Ô rộng hết khung bước. |
| **II. Bước 2 - Phạm vi & Nội dung** | - | - | - | Control UI: Section.<br>- Thanh nút cuối bước, bên phải: `Quay lại`, `Lưu nháp`, `Tiếp theo`. |
| Phạm vi địa bàn (Tỉnh/Thành) | List(Enum(String(255))) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox group.<br>- Phía trên danh sách có hai nút nhỏ `Chọn tất cả`, `Bỏ chọn tất cả`, rồi ô tìm nhanh có Placeholder `Tìm nhanh tỉnh/thành...`. Ô tìm nhanh lọc danh sách giống trường `Địa bàn` của MH01.<br>- Nguồn dữ liệu giống trường `Địa bàn` của MH01.<br>- Phải chọn ít nhất 01 tỉnh, thành phố. |
| Loại đối tượng KT/TD | List(Enum(String(100))) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox group.<br>Gồm:<br>+ `Văn phòng Đăng ký đất đai`<br>+ `Tổ chức tín dụng`<br>+ `Tổ chức hành nghề công chứng`<br>+ `Cục Đăng ký GDBĐ khu vực`<br>+ `Khác`<br>- Phải chọn ít nhất 01 giá trị.<br>- Trên lưới và bộ lọc của MH01, `Văn phòng Đăng ký đất đai` hiển thị gọn là `VPĐK đất đai`, `Cục Đăng ký GDBĐ khu vực` hiển thị gọn là `Cục ĐKGDBĐ khu vực`. |
| Số lượng đơn vị dự kiến | Integer(10) | Không | `1` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input number.<br>- Số nguyên từ 1 trở lên. Đây là số đơn vị dự kiến kiểm tra, theo dõi khi lập kế hoạch, không phải số đợt thực tế ở MH04. |
| Thời gian dự kiến bắt đầu | Date | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Là `Ngày bắt đầu` của kế hoạch theo [Quy tắc chung số 3 - Trạng thái kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt03).<br>- Kiểm tra theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10). |
| Thời gian dự kiến kết thúc | Date | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Là `Hạn hoàn thành` của kế hoạch. Không được trước `Thời gian dự kiến bắt đầu`. |
| Căn cứ pháp lý kiểm tra | String(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Nhập căn cứ pháp lý kiểm tra chuyên ngành...`.<br>- Chỉ hiển thị khi `Loại hoạt động` là `Kiểm tra chuyên ngành`. |
| Căn cứ pháp lý theo dõi | String(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Nhập căn cứ pháp lý theo dõi thi hành pháp luật...`.<br>- Chỉ hiển thị khi `Loại hoạt động` là `Theo dõi thi hành PL`. |
| Nội dung kiểm tra / theo dõi | Text(2000) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nội dung chuyên đề chi tiết...`. |
| Mục tiêu / Yêu cầu | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Mục tiêu hoặc yêu cầu cần đạt được...`. |
| **III. Bước 3 - Thành phần đoàn** | - | - | - | Control UI: Section.<br>- Tiêu đề: `Danh sách thành viên đoàn kiểm tra / tổ công tác`, bên phải có nút `Thêm thành viên`.<br>- Thanh nút cuối bước, bên phải: `Quay lại`, `Lưu nháp`, `Tiếp theo`. |
| Bảng thành viên | List(Object) | Tùy điều kiện | 01 dòng trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Data grid.<br>- Cho phép thêm dòng, mỗi thành viên một dòng, các ô của dòng là ô nhập.<br>- Bắt buộc khi: `Loại hoạt động` là `Kiểm tra chuyên ngành`. Khi đó bảng phải có ít nhất 01 thành viên có `Vai trò trong đoàn` là `Trưởng đoàn`.<br>- Dòng để trống mọi ô thì Hệ thống bỏ qua khi lưu. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đánh lại từ 1 sau mỗi lần thêm hoặc xóa dòng. |
| Họ và tên | String(255) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Họ và tên...`.<br>- Bắt buộc khi dòng có ít nhất một ô khác đã nhập. |
| Chức vụ | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Chức vụ...`. |
| Vai trò trong đoàn | Enum(String(50)) | Có | `Thành viên` | Control UI: Combobox.<br>Gồm:<br>+ `Trưởng đoàn`<br>+ `Phó đoàn`<br>+ `Thành viên`<br>+ `Thư ký` |
| Đơn vị công tác | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Đơn vị...`. |
| Số điện thoại | String(20) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Số điện thoại...`.<br>- Kiểm tra theo [BR-VAL-003]. Sai định dạng thì Hệ thống hiển thị [MSG-ERR-VAL-003] dạng Inline dưới ô. |
| Hành động | - | - | - | Control UI: Icon button.<br>- Icon `Xóa` (thùng rác). Khi người dùng click, Hệ thống bỏ dòng khỏi bảng, không hỏi xác nhận. Thay đổi chỉ được ghi khi người dùng lưu kế hoạch. |
| **IV. Bước 4 - Đính kèm tài liệu** | - | - | - | Control UI: Section.<br>- Mỗi loại tài liệu có nhãn, nút `Tải tài liệu lên` (biểu tượng đám mây) và danh sách tệp đã tải ngay dưới nút, theo [Quy tắc chung số 9 - Tệp đính kèm - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt09).<br>- Thanh nút cuối bước: nút `Hủy bỏ` nền đỏ ở bên trái; `Quay lại`, `Lưu nháp`, `Lưu & Hoàn thành` ở bên phải. |
| Văn bản kế hoạch chính thức | File | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- 01 tệp `.pdf`. |
| Quyết định thành lập đoàn kiểm tra | File | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- 01 tệp `.pdf`.<br>- Chỉ hiển thị khi `Loại hoạt động` là `Kiểm tra chuyên ngành`. |
| Đề cương kiểm tra / theo dõi | File | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- 01 tệp. |
| Tài liệu khác đính kèm (Tối đa 20MB/file) | List(File) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Chọn được nhiều tệp trong một lần. |

<a id="ktth-mh03-chuc-nang"></a>
##### 4.3.2.32.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn loại hoạt động | Combobox | Khi người dùng đổi `Loại hoạt động`, Hệ thống đổi giao diện theo dòng `Loại hoạt động` ở bảng trên. Giá trị đã nhập ở trường căn cứ pháp lý của loại cũ không được lưu. |
| 2 | Tiếp theo | Button | Nút chính, có mũi tên sang phải. Hệ thống kiểm tra các trường của bước đang mở.<br>**TH1 - Bỏ trống trường bắt buộc:** một trường có cột «Bắt buộc» là `Có` của bước đang mở để trống, hoặc chưa chọn ô nào ở `Phạm vi địa bàn (Tỉnh/Thành)`, `Loại đối tượng KT/TD`. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng trường lỗi. Không chuyển bước.<br>**TH2 - Dữ liệu sai định dạng:** ô ngày hoặc ô số điện thoại của bước đang mở sai định dạng. Hệ thống hiển thị thông điệp lỗi dạng Inline dưới ô đó theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10) hoặc theo dòng `Số điện thoại` ở bảng trên. Không chuyển bước.<br>**TH3 - Khoảng ngày không hợp lệ:** tại bước 2, `Thời gian dự kiến bắt đầu` sau `Thời gian dự kiến kết thúc`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Thời gian dự kiến bắt đầu`. Không chuyển bước.<br>**TH4 - Thiếu Trưởng đoàn:** tại bước 3, `Loại hoạt động` là `Kiểm tra chuyên ngành` và bảng thành viên không có thành viên nào là `Trưởng đoàn`. Hệ thống hiển thị `"Nghiệp vụ Kiểm tra chuyên ngành bắt buộc có tối thiểu 1 Trưởng đoàn công tác."` dạng Toast. Không chuyển bước.<br>**TH Hợp lệ:** Hệ thống đánh dấu bước đang mở là đã hoàn thành trên thanh bước, rồi mở bước kế tiếp. |
| 3 | Quay lại | Button | Nút viền xám, có mũi tên sang trái. Hệ thống mở bước liền trước, không kiểm tra dữ liệu. Dữ liệu đã nhập ở các bước được giữ nguyên. |
| 4 | Thêm thành viên | Button | Nút viền xanh lá, có biểu tượng dấu cộng. Hệ thống thêm một dòng trống vào cuối bảng thành viên, `Vai trò trong đoàn` đặt sẵn `Thành viên`. |
| 5 | Chọn tất cả, Bỏ chọn tất cả | Button | `Chọn tất cả`: Hệ thống đánh dấu mọi tỉnh, thành phố của `Phạm vi địa bàn (Tỉnh/Thành)`. `Bỏ chọn tất cả`: Hệ thống bỏ mọi ô đã đánh dấu. |
| 6 | Tải tài liệu lên | Upload file | Hệ thống mở hộp chọn tệp của trình duyệt, rồi kiểm tra và hiển thị tệp theo [Quy tắc chung số 9 - Tệp đính kèm - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt09). Với trường chỉ nhận 01 tệp, tệp mới thay tệp đang có. |
| 7 | Lưu nháp | Button | Nút viền xanh. Có ở cả 04 bước. Hệ thống không kiểm tra trường bắt buộc, chỉ kiểm tra định dạng các ô đã nhập.<br>**TH1 - Dữ liệu sai định dạng:** giống TH2 của chức năng `Tiếp theo`, áp dụng cho mọi bước. Hệ thống mở bước đầu tiên có lỗi. Không lưu.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Lưu mọi dữ liệu đã nhập ở 04 bước. Kế hoạch mới được lưu với trạng thái `Dự thảo`. Kế hoạch đã có được lưu với trạng thái đang chọn tại `Trạng thái kế hoạch`.<br>- Giữ người dùng ở bước đang mở. Kế hoạch mới chuyển sang chế độ sửa.<br>- Hiển thị `"Đã lưu nháp kế hoạch thành công (Trạng thái Dự thảo)."` dạng Toast. Với kế hoạch đã có trạng thái khác `Dự thảo`, Hệ thống hiển thị [MSG-SUC-SYS-002] dạng Toast. |
| 8 | Lưu & Hoàn thành | Button | Nút nền xanh lá, có dấu tích. Chỉ có ở bước 4.<br>**TH1 - Bỏ trống trường bắt buộc:** giống TH1 của chức năng `Tiếp theo`, áp dụng cho cả 04 bước. Hệ thống mở bước đầu tiên có lỗi và hiển thị thông điệp lỗi dạng Inline. Không lưu.<br>**TH2 - Dữ liệu sai định dạng:** giống TH2 của chức năng `Tiếp theo`, áp dụng cho cả 04 bước. Hệ thống mở bước đầu tiên có lỗi. Không lưu.<br>**TH3 - Khoảng ngày không hợp lệ:** giống TH3 của chức năng `Tiếp theo`. Hệ thống mở bước 2. Không lưu.<br>**TH4 - Thiếu Trưởng đoàn:** giống TH4 của chức năng `Tiếp theo`. Hệ thống mở bước 3. Không lưu.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Lưu kế hoạch với trạng thái đang chọn tại `Trạng thái kế hoạch`, ghi `Ngày hoàn thành` theo [Quy tắc chung số 3 - Trạng thái kế hoạch - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt03).<br>- Kế hoạch mới được đặt ở đầu lưới của MH01.<br>- Chuyển về tab `Tra cứu tổng hợp`, cập nhật lưới, thẻ số liệu và mở MH02 của kế hoạch vừa lưu.<br>- Hiển thị `"Tạo mới kế hoạch thành công."` (chế độ thêm mới) hoặc `"Cập nhật kế hoạch thành công."` (chế độ sửa) dạng Toast. |
| 9 | Hủy bỏ, Quay lại tra cứu | Button | Nút `Hủy bỏ` nền đỏ ở bước 4 và nút `Quay lại tra cứu` ở đầu khối có cùng chức năng. Hệ thống không lưu dữ liệu đã nhập từ lần lưu gần nhất và chuyển về tab `Tra cứu tổng hợp`. |

---

<a id="ktth-mh04"></a>
#### 4.3.2.32.5. MH04 - Màn hình Cập nhật tiến độ thực hiện

##### 4.3.2.32.5.1. Màn hình

![MH04 - Màn hình Cập nhật tiến độ thực hiện](images/KTTH_MH04_Cap_nhat_tien_do.png)

*Ảnh minh họa tiến độ của một kế hoạch theo dõi thi hành pháp luật có 03 đợt.*

<a id="ktth-mh04-mo-ta"></a>
##### 4.3.2.32.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(1000) | - | Theo bản ghi | Control UI: Heading text.<br>- Vị trí: tab `Tiến độ thực hiện`, đầu khối. Bên phải có nút `Quay lại tra cứu`.<br>- Nội dung: `Cập nhật tiến độ đợt của kế hoạch: <Số hiệu kế hoạch> — <Tên kế hoạch>`, phần số hiệu và tên in đậm. |
| **I. Dải Tiến độ chung** | - | - | - | Control UI: Section.<br>- Vị trí: dưới tiêu đề, nền xám nhạt, có viền.<br>- Bên trái là chữ `Tiến độ chung:`, tiếp theo là 05 badge trên một hàng. |
| Tổng đơn vị | Integer(10) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Tổng đơn vị: <số>`, nền xanh dương nhạt. Số đợt của kế hoạch. |
| Hoàn thành | Integer(10) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Hoàn thành: <số>`, nền xanh lá. Số đợt có tình trạng `Hoàn thành`. |
| Đang thực hiện | Integer(10) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Đang thực hiện: <số>`, nền xanh nhạt. Số đợt có tình trạng `Đang thực hiện`. |
| Chưa thực hiện | Integer(10) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Chưa thực hiện: <số>`, nền xám. Số đợt có tình trạng `Chưa thực hiện`. |
| Hoãn/Hủy | Integer(10) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Hoãn/Hủy: <số>`, nền vàng. Số đợt có tình trạng `Hoãn` hoặc `Hủy`. |
| **II. Khối bảng tiến độ** | - | - | - | Control UI: Section.<br>- Thanh nút ngay trên bảng, bên phải: `Thêm đơn vị KT/TD`, `Xuất file tiến độ`. |
| Bảng tiến độ | - | - | - | Control UI: Data grid.<br>- Mỗi đợt một dòng. Sắp xếp mặc định: thời điểm thêm đợt tăng dần, đợt thêm trước ở trên. Không phân trang.<br>- Kế hoạch chưa có đợt: bảng hiển thị 01 dòng căn giữa với nội dung `Chưa gán đơn vị thực hiện nào cho kế hoạch này. Click Thêm đơn vị KT/TD phía trên để bắt đầu.`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Tên đơn vị được KT/TD | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm. |
| Loại đơn vị | Enum(String(100)) | - | Theo bản ghi | Control UI: Badge.<br>- Nền xanh dương nhạt. |
| Địa bàn | String(255) | - | Theo bản ghi | Control UI: Label. |
| Ngày dự kiến | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `<Ngày dự kiến bắt đầu> — <Ngày dự kiến kết thúc>`. |
| Ngày thực tế | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `<Ngày thực tế bắt đầu> — <Ngày thực tế kết thúc>`. Chưa có ngày thực tế kết thúc thì phần sau ghi `đang thực hiện`. Chưa có ngày thực tế bắt đầu thì cả ô ghi `Chưa diễn ra`. |
| Tình trạng thực hiện | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu theo [Quy tắc chung số 4 - Tình trạng thực hiện của đợt - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt04). |
| Người phụ trách đợt | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ tên người phụ trách đợt. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>- `Sửa tiến độ` (biểu tượng bút trên khung) và `Xóa đợt` (biểu tượng thùng rác). |

<a id="ktth-mh04-chuc-nang"></a>
##### 4.3.2.32.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Người dùng click nút `Cập nhật tiến độ` tại MH02. Hệ thống hiển thị tab `Tiến độ thực hiện`, mở tab này và hiển thị dải tiến độ, bảng tiến độ của kế hoạch. |
| 2 | Quay lại tra cứu | Button | Nút nền xám, có mũi tên sang trái. Hệ thống chuyển về tab `Tra cứu tổng hợp` và ẩn tab `Tiến độ thực hiện`, `Kết quả thực hiện`. |
| 3 | Thêm đơn vị KT/TD | Button | Nút chính, có biểu tượng dấu cộng. Hệ thống mở MH05 ở chế độ thêm mới. |
| 4 | Xuất file tiến độ | Button | Nút viền, có biểu tượng tệp Excel.<br>**TH1 - Không có dữ liệu trả về:** kế hoạch chưa có đợt. Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast. Không tạo tệp.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Tạo tệp Excel gồm dòng tiêu đề ghi số hiệu và tên kế hoạch, dòng `Tiến độ chung` với 05 số liệu của dải tiến độ, rồi bảng tiến độ với các cột như trên màn hình trừ cột `Thao tác`. Tệp có thêm các cột `Địa chỉ cụ thể`, `Lý do hoãn / hủy`, `Ngày dự kiến thực hiện lại` và `Ghi chú tiến độ` của từng đợt.<br>- Đặt tên tệp `Tien_do_<Số hiệu kế hoạch>_<ddmmyyyy của ngày hiện tại>.xlsx` và tải tệp về máy người dùng.<br>- Hiển thị `"Đã xuất excel bảng tiến độ của kế hoạch hiện tại."` dạng Toast. |
| 5 | Sửa tiến độ | Icon button | Hệ thống mở MH05 ở chế độ sửa, hiển thị giá trị đang lưu của đợt. |
| 6 | Xóa đợt | Icon button | Hệ thống hiển thị Popup xác nhận với nội dung `"Bạn có chắc chắn muốn xóa đợt thực hiện này?"`.<br>- Người dùng click `Hủy bỏ`: Hệ thống đóng Popup, không xóa.<br>- Người dùng click `Đồng ý`: Hệ thống xóa đợt theo [Quy tắc chung số 11 - Xóa dữ liệu - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt11), cập nhật dải tiến độ, bảng tiến độ và hiển thị `"Đã xóa đợt thực hiện."` dạng Toast. |

---

<a id="ktth-mh05"></a>
#### 4.3.2.32.6. MH05 - Popup Thêm, cập nhật đơn vị kiểm tra, theo dõi

##### 4.3.2.32.6.1. Màn hình

![MH05 - Popup Thêm, cập nhật đơn vị kiểm tra, theo dõi](images/KTTH_MH05_Popup_Don_vi_kiem_tra_theo_doi.png)

*Ảnh minh họa Popup ở chế độ sửa, đợt có tình trạng `Hoãn`.*

<a id="ktth-mh05-mo-ta"></a>
##### 4.3.2.32.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Popup | - | - | - | Control UI: Popup.<br>- Popup trượt từ mép phải màn hình, cao bằng màn hình, phần còn lại của trang bị phủ nền xám mờ.<br>- Tiêu đề: `Thêm đơn vị kiểm tra / theo dõi` (chế độ thêm mới) hoặc `Cập nhật tiến độ đợt thực hiện` (chế độ sửa). Bên phải tiêu đề có icon đóng (dấu nhân).<br>- Chân Popup cố định: `Hủy bỏ`, `Lưu`. |
| Tên đơn vị được KT/TD | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Tên cơ quan, đơn vị, tổ chức...`.<br>- Tự động trim space. |
| Loại đơn vị | Enum(String(100)) | Có | `VPĐK đất đai` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>Gồm:<br>+ `VPĐK đất đai`<br>+ `Tổ chức tín dụng`<br>+ `Tổ chức hành nghề công chứng`<br>+ `Khác` |
| Địa bàn (Tỉnh/Thành) | Enum(String(255)) | Có | Giá trị đầu tiên (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm các tỉnh, thành phố đã chọn tại `Phạm vi địa bàn (Tỉnh/Thành)` của kế hoạch. |
| Địa chỉ cụ thể | String(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Nhập địa chỉ cơ quan...`. |
| Ngày dự kiến bắt đầu | Date | Không | `Thời gian dự kiến bắt đầu` của kế hoạch (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Kiểm tra theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10). |
| Ngày dự kiến kết thúc | Date | Không | `Thời gian dự kiến kết thúc` của kế hoạch (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Không được trước `Ngày dự kiến bắt đầu`. |
| Ngày thực tế bắt đầu | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Không được sau ngày hiện tại. |
| Ngày thực tế kết thúc | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Không được sau ngày hiện tại và không được trước `Ngày thực tế bắt đầu`. |
| Tình trạng thực hiện | Enum(String(50)) | Có | `Chưa thực hiện` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>Gồm:<br>+ `Chưa thực hiện`<br>+ `Đang thực hiện`<br>+ `Hoàn thành`<br>+ `Hoãn`<br>+ `Hủy`<br>- Ý nghĩa theo [Quy tắc chung số 4 - Tình trạng thực hiện của đợt - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt04). |
| Người phụ trách đợt | Enum(String(255)) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Lựa chọn đầu tiên là `-- Chọn người phụ trách --`.<br>- Các lựa chọn còn lại là thành viên trong bảng thành viên của kế hoạch, mỗi giá trị hiển thị `<Họ và tên> (<Vai trò trong đoàn>)`, ví dụ `Phạm Văn P (Trưởng đoàn)`. |
| Lý do hoãn / hủy | Text(2000) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Mô tả lý do hoãn hoặc hủy đợt kiểm tra...`.<br>- Chỉ hiển thị khi `Tình trạng thực hiện` là `Hoãn` hoặc `Hủy`.<br>- Bắt buộc khi: trường hiển thị. |
| Ngày dự kiến thực hiện lại | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Chỉ hiển thị khi `Tình trạng thực hiện` là `Hoãn`. |
| Ghi chú tiến độ | Text(1000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nhập ghi chú...`. |
| Lịch sử thay đổi tình trạng | - | - | Theo bản ghi | Control UI: Data grid.<br>- Chỉ hiển thị ở chế độ sửa, dưới ô `Ghi chú tiến độ`.<br>- Các cột: `Người sửa` (họ tên), `Thời điểm` (`dd/mm/yyyy HH:mm`), `Trạng thái cũ` (badge), `Trạng thái mới` (badge). Màu badge theo [Quy tắc chung số 4 - Tình trạng thực hiện của đợt - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt04).<br>- Sắp xếp theo `Thời điểm` giảm dần.<br>- Nguồn dữ liệu: dòng lịch sử Hệ thống ghi theo quy tắc chung số 4. |

<a id="ktth-mh05-chuc-nang"></a>
##### 4.3.2.32.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn tình trạng thực hiện | Combobox | Khi người dùng đổi `Tình trạng thực hiện`, Hệ thống hiển thị hoặc ẩn `Lý do hoãn / hủy` và `Ngày dự kiến thực hiện lại` theo điều kiện ở bảng trên. Giá trị của trường bị ẩn không được lưu. |
| 2 | Lưu | Button | Nút chính, có biểu tượng đĩa.<br>**TH1 - Bỏ trống trường bắt buộc:** `Tên đơn vị được KT/TD` để trống, hoặc `Lý do hoãn / hủy` để trống khi đang hiển thị. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới trường đó. Không lưu.<br>**TH2 - Dữ liệu sai định dạng:** một ô ngày sai định dạng theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10). Hệ thống hiển thị thông điệp lỗi dạng Inline dưới ô đó. Không lưu.<br>**TH3 - Khoảng ngày không hợp lệ:** ngày dự kiến bắt đầu sau ngày dự kiến kết thúc, hoặc ngày thực tế bắt đầu sau ngày thực tế kết thúc. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô ngày bắt đầu của cặp đó. Không lưu.<br>**TH4 - Ngày thực tế sau ngày hiện tại:** Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô đó. Không lưu.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Lưu đợt. Đợt mới được thêm vào cuối bảng tiến độ.<br>- Ghi dòng lịch sử khi tình trạng thay đổi, theo [Quy tắc chung số 4 - Tình trạng thực hiện của đợt - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt04).<br>- Đóng Popup, cập nhật dải tiến độ, bảng tiến độ của MH04, lưới và thẻ số liệu của MH01.<br>- Hiển thị `"Thêm mới đợt thành công."` (chế độ thêm mới) hoặc `"Cập nhật tiến độ đợt thành công."` (chế độ sửa) dạng Toast. |
| 3 | Hủy bỏ, Đóng | Button | Nút `Hủy bỏ` ở chân Popup và icon đóng ở tiêu đề có cùng chức năng. Hệ thống đóng Popup, không lưu dữ liệu đã nhập. |

---

<a id="ktth-mh06"></a>
#### 4.3.2.32.7. MH06 - Màn hình Danh sách kết quả thực hiện

##### 4.3.2.32.7.1. Màn hình

![MH06 - Màn hình Danh sách kết quả thực hiện](images/KTTH_MH06_Danh_sach_ket_qua.png)

*Ảnh minh họa danh sách kết quả của một kế hoạch kiểm tra chuyên ngành có 03 đợt đã có kết quả.*

<a id="ktth-mh06-mo-ta"></a>
##### 4.3.2.32.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(1000) | - | Theo bản ghi | Control UI: Heading text.<br>- Vị trí: tab `Kết quả thực hiện`, đầu khối. Bên phải có nút `Quay lại tra cứu`.<br>- Nội dung: `Kết quả kiểm tra / theo dõi của kế hoạch: <Số hiệu kế hoạch> — <Tên kế hoạch>`, phần số hiệu và tên in đậm. |
| **I. Dải Tóm tắt kết quả** | - | - | - | Control UI: Section.<br>- Vị trí: dưới tiêu đề, nền xám nhạt, có viền. Bên trái là chữ `Tóm tắt kết quả:`, tiếp theo là 03 badge.<br>- Số liệu tính trên các kết quả đang hiển thị trong bảng, tức sau khi áp bộ lọc nhanh. |
| Đã báo cáo | Integer(10) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Đã báo cáo: <số> đợt`, nền xanh dương nhạt. Số kết quả. |
| Đạt yêu cầu / Tốt | Integer(10) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Đạt yêu cầu / Tốt: <số>`, nền xanh lá. Số kết quả có `Đánh giá tổng thể` là `Tốt` hoặc `Nghiêm túc`. |
| Tổng sai phạm | Integer(10) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Tổng sai phạm: <số> vụ`, nền đỏ nhạt. Tổng `Số tồn tại, sai phạm phát hiện` của các kết quả. |
| **II. Dải Lọc nhanh** | - | - | - | Control UI: Section.<br>- Vị trí: dưới dải tóm tắt, nền xám nhạt. Gồm hai ô lọc và nút `Xóa bộ lọc` trên một hàng.<br>- Hệ thống lọc bảng ngay khi người dùng đổi giá trị một ô lọc, không có nút `Tìm kiếm`. |
| Lọc Đánh giá | Enum(String(50)) | Không | `-- Lọc Đánh giá --` | Control UI: Combobox.<br>- Lựa chọn đầu tiên `-- Lọc Đánh giá --` nghĩa là không lọc.<br>- Các lựa chọn còn lại là thang `Đánh giá tổng thể` của loại hoạt động của kế hoạch theo [Quy tắc chung số 5 - Thang đánh giá và hình thức xử lý theo loại hoạt động - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt05). |
| Lọc Trạng thái xử lý | Enum(String(50)) | Không | `-- Lọc Trạng thái xử lý --` | Control UI: Combobox.<br>Gồm:<br>+ `-- Lọc Trạng thái xử lý --` (không lọc)<br>+ `Chưa xử lý`<br>+ `Đang xử lý`<br>+ `Đã khắc phục`<br>+ `Quá hạn` |
| **III. Khối bảng kết quả** | - | - | - | Control UI: Section.<br>- Thanh nút ngay trên bảng, bên phải: `Thêm kết quả`, `Báo cáo tổng hợp (Word)`, `Kết xuất Excel`. |
| Bảng kết quả | - | - | - | Control UI: Data grid.<br>- Mỗi kết quả một dòng. Sắp xếp mặc định: thời điểm thêm kết quả tăng dần, kết quả thêm trước ở trên. Không phân trang.<br>- Khi người dùng click vào một dòng, trừ các icon và liên kết, Hệ thống mở MH08 của kết quả đó.<br>- Kế hoạch chưa có kết quả: bảng hiển thị 01 dòng căn giữa với nội dung `Chưa nhập kết quả nào cho kế hoạch này. Click Thêm kết quả phía trên để bắt đầu.`.<br>- Kế hoạch có kết quả nhưng không kết quả nào thỏa bộ lọc nhanh: bảng hiển thị 01 dòng căn giữa với nội dung theo [MSG-INF-SYS-001]. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Đơn vị được kiểm tra / theo dõi | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm. Tên đơn vị của đợt có kết quả. |
| Đánh giá kết quả | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu theo [Quy tắc chung số 5 - Thang đánh giá và hình thức xử lý theo loại hoạt động - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt05). |
| Số sai phạm | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Căn phải, chữ đậm. Số lớn hơn 0 thì chữ màu đỏ. |
| Trạng thái xử lý | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu theo [Quy tắc chung số 6 - Trạng thái xử lý của kết quả - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt06). |
| Số kết luận / báo cáo | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Số kết luận hoặc số báo cáo, có biểu tượng tệp PDF đứng trước. Kết quả chưa có số thì hiển thị `Chưa ban hành`, không là liên kết. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>- `Sửa kết quả` (biểu tượng bút trên khung) và `Xóa kết quả` (biểu tượng thùng rác). |

<a id="ktth-mh06-chuc-nang"></a>
##### 4.3.2.32.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Người dùng click nút `Xem kết quả đầy đủ` tại MH02 hoặc liên kết `Xem KQ` tại MH01. Hệ thống hiển thị tab `Kết quả thực hiện`, mở tab này, đặt hai ô lọc nhanh về giá trị mặc định và hiển thị dải tóm tắt, bảng kết quả của kế hoạch. |
| 2 | Quay lại tra cứu | Button | Giống chức năng `Quay lại tra cứu` của [MH04 - Màn hình Cập nhật tiến độ thực hiện - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-mh04-chuc-nang). |
| 3 | Lọc nhanh | Combobox | Khi người dùng đổi `Lọc Đánh giá` hoặc `Lọc Trạng thái xử lý`, Hệ thống chỉ hiển thị các kết quả thỏa đồng thời hai ô lọc và tính lại dải tóm tắt. |
| 4 | Xóa bộ lọc | Button | Nút nền xám, có biểu tượng phễu gạch chéo. Hệ thống đặt hai ô lọc nhanh về giá trị mặc định, hiển thị lại mọi kết quả và tính lại dải tóm tắt. |
| 5 | Thêm kết quả | Button | Nút chính, có biểu tượng dấu cộng. Hệ thống mở MH07 ở chế độ thêm mới trong cùng tab, thay cho khối danh sách. |
| 6 | Báo cáo tổng hợp (Word) | Button | Nút viền, có biểu tượng tệp Word.<br>**TH1 - Không có dữ liệu trả về:** kế hoạch chưa có kết quả. Hệ thống hiển thị [MSG-WRN-SYS-002] dạng Toast. Không tạo tệp.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Hiển thị `"Đang tạo báo cáo tổng hợp chuẩn Bộ Tư pháp định dạng DOCX..."` dạng Toast.<br>- Tạo tệp `.docx` tổng hợp kết quả của mọi đợt của kế hoạch, không theo bộ lọc nhanh. Tệp gồm thông tin kế hoạch như Phần A của MH02, bảng tóm tắt tiến độ như Phần B của MH02, bảng kết quả mỗi đợt một dòng với các cột của bảng kết quả, rồi nội dung tồn tại, sai phạm, nguyên nhân, kiến nghị và hình thức xử lý của từng đợt.<br>- Đặt tên tệp `BC_Tong_hop_ket_qua_<Số hiệu kế hoạch>.docx`, tải tệp về máy người dùng và hiển thị [MSG-SUC-SYS-005] dạng Toast. |
| 7 | Kết xuất Excel | Button | Nút viền, có biểu tượng tệp Excel.<br>**TH1 - Không có dữ liệu trả về:** bảng không có kết quả nào đang hiển thị. Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast. Không tạo tệp, theo [BR-EXP-040].<br>**TH Hợp lệ:** Hệ thống tạo tệp Excel gồm các kết quả đang hiển thị theo bộ lọc nhanh, các cột như bảng kết quả trừ cột `Thao tác`, cộng thêm mọi trường của MH07 trừ các tệp đính kèm. Tên tệp `Ket_qua_<Số hiệu kế hoạch>_<ddmmyyyy của ngày hiện tại>.xlsx`. Hệ thống tải tệp về máy người dùng và hiển thị `"Đã kết xuất Excel danh sách kết quả."` dạng Toast. |
| 8 | Tải văn bản kết luận | Link | Người dùng click số văn bản tại cột `Số kết luận / báo cáo`. Hệ thống tải tệp `File văn bản kết luận / báo cáo chính thức` của kết quả về máy người dùng. |
| 9 | Xem chi tiết | Row click | Người dùng click vào một dòng của bảng. Hệ thống mở MH08 của kết quả đó trong cùng tab, thay cho khối danh sách. |
| 10 | Sửa kết quả | Icon button | Hệ thống mở MH07 ở chế độ sửa, hiển thị giá trị đang lưu của kết quả. |
| 11 | Xóa kết quả | Icon button | Hệ thống hiển thị Popup xác nhận với nội dung `"Bạn có chắc chắn muốn xóa báo cáo kết quả này?"`.<br>- Người dùng click `Hủy bỏ`: Hệ thống đóng Popup, không xóa.<br>- Người dùng click `Đồng ý`: Hệ thống xóa kết quả, cập nhật dải tóm tắt, bảng kết quả, lưới và thẻ số liệu của MH01, rồi hiển thị `"Đã xóa báo cáo kết quả."` dạng Toast. Đợt của kết quả vừa xóa lại xuất hiện trong danh sách `Đơn vị được kiểm tra / theo dõi` của MH07 ở chế độ thêm mới. |

---

<a id="ktth-mh07"></a>
#### 4.3.2.32.8. MH07 - Màn hình Thêm mới, cập nhật kết quả

##### 4.3.2.32.8.1. Màn hình

![MH07 - Màn hình Thêm mới, cập nhật kết quả](images/KTTH_MH07_Them_moi_cap_nhat_ket_qua.png)

*Ảnh minh họa màn hình ở chế độ sửa kết quả của một đợt kiểm tra chuyên ngành.*

<a id="ktth-mh07-mo-ta"></a>
##### 4.3.2.32.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Thêm mới kết quả kiểm tra / theo dõi` | Control UI: Heading text.<br>- Vị trí: tab `Kết quả thực hiện`, đầu khối, có biểu tượng bút. Bên phải có nút `Đóng`.<br>- Chế độ thêm mới: `Thêm mới kết quả kiểm tra / theo dõi`. Chế độ sửa: `Chỉnh sửa báo cáo kết quả`.<br>- Biểu mẫu nằm trong khung nền xám nhạt, chia ba nhóm có tiêu đề màu xanh và gạch chân nét đứt. Thanh nút cuối biểu mẫu, bên phải: `Hủy bỏ`, `Lưu nháp`, `Lưu`. |
| **I. Nhóm 6: Kết quả kiểm tra / theo dõi chính** | - | - | - | Control UI: Section. |
| Đơn vị được kiểm tra / theo dõi | Enum(String(255)) | Có | `-- Chọn đơn vị (Đã hoàn thành đợt) --` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Chế độ thêm mới: lựa chọn đầu tiên là `-- Chọn đơn vị (Đã hoàn thành đợt) --`, nghĩa là chưa chọn. Các lựa chọn còn lại là tên đơn vị của các đợt thuộc kế hoạch có tình trạng `Hoàn thành` và chưa có kết quả.<br>- Chế độ sửa: Disabled, chỉ có tên đơn vị của đợt đang sửa. |
| Thời gian thực hiện thực tế (Từ ngày - Đến ngày) | - | - | - | Control UI: Section.<br>- Gồm hai ô ngày đặt cạnh nhau trên một hàng: ô thứ nhất là ngày bắt đầu, ô thứ hai là ngày kết thúc của thời gian thực hiện thực tế. |
| Từ ngày (thực tế) | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Khi người dùng chọn `Đơn vị được kiểm tra / theo dõi`, Hệ thống điền `Ngày thực tế bắt đầu` của đợt. Đợt chưa có đủ hai ngày thực tế thì Hệ thống điền `Ngày dự kiến bắt đầu`. Người dùng sửa được giá trị đã điền.<br>- Kiểm tra theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10). |
| Đến ngày (thực tế) | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Giống ô `Từ ngày (thực tế)`, Hệ thống điền `Ngày thực tế kết thúc` hoặc `Ngày dự kiến kết thúc` của đợt.<br>- Không được trước ô `Từ ngày (thực tế)`. |
| Đánh giá tổng thể | Enum(String(50)) | Có | Giá trị đầu tiên của thang (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Thang theo loại hoạt động của kế hoạch, theo [Quy tắc chung số 5 - Thang đánh giá và hình thức xử lý theo loại hoạt động - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt05). Giá trị đầu tiên là `Tốt` hoặc `Nghiêm túc`. |
| Số văn bản / giao dịch được kiểm tra | Integer(10) | Không | `0` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input number.<br>- Số nguyên từ 0 trở lên. |
| Số tồn tại, sai phạm phát hiện | Integer(10) | Không | `0` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input number.<br>- Số nguyên từ 0 trở lên. |
| Nội dung tồn tại, sai phạm | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Mô tả cụ thể các sai phạm...`. |
| Nguyên nhân sai phạm | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nguyên nhân khách quan và chủ quan...`. |
| **II. Nhóm 7: Kiến nghị & Xử lý** | - | - | - | Control UI: Section. |
| Kiến nghị với đơn vị được kiểm tra / theo dõi | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nội dung kiến nghị khắc phục gửi đơn vị...`. |
| Kiến nghị với cơ quan cấp trên | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Kiến nghị cơ chế, chính sách...`. |
| Hình thức xử lý | List(Enum(String(100))) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox group.<br>- Danh sách theo loại hoạt động của kế hoạch, theo [Quy tắc chung số 5 - Thang đánh giá và hình thức xử lý theo loại hoạt động - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt05).<br>- Danh sách cao cố định, cuộn dọc. Chọn được nhiều giá trị. |
| Thời hạn khắc phục | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`. |
| Trạng thái xử lý | Enum(String(50)) | Có | `Chưa xử lý` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>Gồm:<br>+ `Chưa xử lý`<br>+ `Đang xử lý`<br>+ `Đã khắc phục`<br>+ `Không khắc phục`<br>+ `Quá hạn`<br>- Ý nghĩa theo [Quy tắc chung số 6 - Trạng thái xử lý của kết quả - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt06). |
| Ghi chú xử lý | Text(1000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Ghi chú chi tiết xử lý...`. |
| **III. Nhóm 8: Văn bản kết luận / Báo cáo theo dõi** | - | - | - | Control UI: Section. |
| Số kết luận kiểm tra / Số báo cáo theo dõi | String(50) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Số hiệu văn bản...`.<br>- Nhãn là `Số kết luận kiểm tra` khi `Loại hoạt động` của kế hoạch là `Kiểm tra chuyên ngành`, là `Số báo cáo theo dõi` khi `Loại hoạt động` là `Theo dõi thi hành PL`.<br>- Bắt buộc khi: người dùng click `Lưu`. Không bắt buộc khi người dùng click `Lưu nháp`. |
| Ngày ký văn bản | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Không được sau ngày hiện tại. |
| Người ký văn bản | Enum(String(255)) | Không | Giá trị đầu tiên (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Nguồn dữ liệu giống trường `Lãnh đạo phụ trách ký KH` của MH03. |
| File văn bản kết luận / báo cáo chính thức | File | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Nhãn có dấu `* (khi lưu)` màu đỏ. Nút tải tệp ghi `Chọn PDF scan có chữ ký`.<br>- 01 tệp `.pdf`, theo [Quy tắc chung số 9 - Tệp đính kèm - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt09).<br>- Bắt buộc khi: người dùng click `Lưu`. |
| File biên bản làm việc | File | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Nút tải tệp ghi `Chọn tài liệu`. 01 tệp. |
| Tài liệu thu thập liên quan khác | List(File) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Nút tải tệp ghi `Chọn nhiều tài liệu`. Chọn được nhiều tệp trong một lần. |

<a id="ktth-mh07-chuc-nang"></a>
##### 4.3.2.32.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn đơn vị | Combobox | Khi người dùng chọn một đơn vị tại `Đơn vị được kiểm tra / theo dõi`, Hệ thống điền hai ô thời gian thực hiện thực tế theo dòng `Từ ngày (thực tế)` và `Đến ngày (thực tế)` ở bảng trên. |
| 2 | Tải tệp | Upload file | Hệ thống mở hộp chọn tệp của trình duyệt, rồi kiểm tra và hiển thị tệp theo [Quy tắc chung số 9 - Tệp đính kèm - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt09). |
| 3 | Lưu nháp | Button | Nút viền xanh.<br>**TH1 - Bỏ trống trường bắt buộc:** chưa chọn `Đơn vị được kiểm tra / theo dõi`. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới trường này. Không lưu.<br>**TH2 - Dữ liệu sai định dạng:** một ô ngày sai định dạng theo [Quy tắc chung số 10 - Kiểm tra ô ngày - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt10), hoặc ô số âm. Hệ thống hiển thị thông điệp lỗi dạng Inline dưới ô đó. Không lưu.<br>**TH3 - Khoảng ngày không hợp lệ:** ô `Từ ngày (thực tế)` sau ô `Đến ngày (thực tế)`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày (thực tế)`. Không lưu.<br>**TH Hợp lệ:** Hệ thống lưu kết quả, đóng MH07, mở lại khối danh sách của MH06, cập nhật dải tóm tắt, bảng kết quả, lưới và thẻ số liệu của MH01, rồi hiển thị `"Lưu nháp kết quả thành công."` dạng Toast. |
| 4 | Lưu | Button | Nút nền xanh lá, có dấu tích tròn.<br>**TH1 - Bỏ trống trường bắt buộc:** chưa chọn `Đơn vị được kiểm tra / theo dõi`, hoặc để trống `Số kết luận kiểm tra` (`Số báo cáo theo dõi`), hoặc chưa tải `File văn bản kết luận / báo cáo chính thức`. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng trường lỗi. Không lưu.<br>**TH2 - Dữ liệu sai định dạng:** giống TH2 của chức năng `Lưu nháp`.<br>**TH3 - Khoảng ngày không hợp lệ:** giống TH3 của chức năng `Lưu nháp`.<br>**TH Hợp lệ:** Hệ thống lưu kết quả, đóng MH07, mở lại khối danh sách của MH06, cập nhật dải tóm tắt, bảng kết quả, lưới và thẻ số liệu của MH01, rồi hiển thị `"Lưu kết quả thành công."` dạng Toast. |
| 5 | Hủy bỏ, Đóng | Button | Nút `Hủy bỏ` ở cuối biểu mẫu và nút `Đóng` ở đầu khối có cùng chức năng. Hệ thống không lưu dữ liệu đã nhập, đóng MH07 và mở lại khối danh sách của MH06. |

---

<a id="ktth-mh08"></a>
#### 4.3.2.32.9. MH08 - Màn hình Xem chi tiết kết quả

##### 4.3.2.32.9.1. Màn hình

![MH08 - Màn hình Xem chi tiết kết quả](images/KTTH_MH08_Xem_chi_tiet_ket_qua.png)

*Ảnh minh họa chi tiết kết quả của một đợt kiểm tra chuyên ngành có đánh giá `Yếu`.*

<a id="ktth-mh08-mo-ta"></a>
##### 4.3.2.32.9.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Chi tiết kết quả kiểm tra / theo dõi` | Control UI: Heading text.<br>- Vị trí: tab `Kết quả thực hiện`, đầu khối. Bên phải có nút `In kết luận` và `Đóng`.<br>- Thân màn hình chia hai cột: cột trái là khối `Thông tin kết quả chính`, cột phải là khối `Kiến nghị & Xử lý`. Dưới hai cột, ngăn bằng đường nét đứt, là khối `Văn bản & Đính kèm`.<br>- Mỗi trường một dòng, nhãn bên trái, giá trị bên phải. |
| **I. Khối Thông tin kết quả chính** | - | - | - | Control UI: Section. |
| Đơn vị | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên đơn vị của đợt. |
| Thời gian thực tế | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `<Từ ngày (thực tế)> - <Đến ngày (thực tế)>`. |
| Đánh giá tổng thể | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu theo [Quy tắc chung số 5 - Thang đánh giá và hình thức xử lý theo loại hoạt động - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt05). |
| Số VB kiểm tra | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `<số> văn bản`. |
| Số sai phạm phát hiện | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm, màu đỏ. |
| Nội dung sai phạm | Text(2000) | - | Theo bản ghi | Control UI: Label. |
| Nguyên nhân | Text(2000) | - | Theo bản ghi | Control UI: Label. |
| **II. Khối Kiến nghị & Xử lý** | - | - | - | Control UI: Section. |
| Kiến nghị đơn vị | Text(2000) | - | Theo bản ghi | Control UI: Label. |
| Kiến nghị cấp trên | Text(2000) | - | Theo bản ghi | Control UI: Label. |
| Hình thức xử lý | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Các hình thức đã chọn, cách nhau bằng dấu phẩy. |
| Thời hạn khắc phục | Date | - | Theo bản ghi | Control UI: Label.<br>- Kết quả không có thời hạn thì hiển thị `Không yêu cầu`. |
| Trạng thái xử lý | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu theo [Quy tắc chung số 6 - Trạng thái xử lý của kết quả - Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](#ktth-qt06). |
| Ghi chú xử lý | Text(1000) | - | Theo bản ghi | Control UI: Label. |
| **III. Khối Văn bản & Đính kèm** | - | - | - | Control UI: Section. |
| Số kết luận kiểm tra / Số báo cáo theo dõi | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Nhãn đổi theo loại hoạt động như trường cùng tên của MH07. Kết quả chưa có số thì hiển thị `Chưa có`. |
| Ngày ký / Người ký | String(300) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `<Ngày ký văn bản> — <Người ký văn bản>`. Chưa có ngày ký thì phần trước ghi `-`. Chưa có người ký thì phần sau ghi `chưa ký`. |
| Tài liệu đính kèm | List(File) | - | Theo bản ghi | Control UI: Nhóm thẻ tệp.<br>- Mọi tệp đã đính kèm tại Nhóm 8 của MH07, mỗi tệp một thẻ gồm biểu tượng loại tệp, tên tệp kèm dung lượng và icon `Tải file`. |

<a id="ktth-mh08-chuc-nang"></a>
##### 4.3.2.32.9.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | In kết luận | Button | Nút viền xanh, có biểu tượng máy in. Hệ thống tạo tệp PDF gồm nội dung ba khối của màn hình và tải tệp về máy người dùng. Tên tệp `Ket_qua_<Số hiệu kế hoạch>_<tên đơn vị không dấu, nối bằng dấu gạch dưới>.pdf`. Trong lúc tạo tệp, Hệ thống hiển thị `"Đang kết xuất tệp PDF kết luận kiểm tra chuyên ngành..."` dạng Toast. Khi tạo tệp xong, Hệ thống hiển thị [MSG-SUC-SYS-005] dạng Toast. |
| 2 | Tải file | Icon button | Hệ thống tải tệp tương ứng về máy người dùng. |
| 3 | Đóng | Button | Nút nền xám, có biểu tượng dấu nhân. Hệ thống đóng MH08 và mở lại khối danh sách của MH06. |
