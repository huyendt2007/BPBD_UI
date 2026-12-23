### 4.3.2.31. UC624_UC635 - Quản lý nhà nước về đăng ký biện pháp bảo đảm của các Bộ/Ngành khác

#### 4.3.2.31.1. Mục đích

\- Cho phép cán bộ của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước nắm tình hình đăng ký biện pháp bảo đảm do các cơ quan đăng ký thuộc Bộ, ngành khác thực hiện, để Bộ Tư pháp thống kê, tổng hợp và báo cáo Chính phủ về đăng ký biện pháp bảo đảm trong cả nước theo điểm h khoản 2 Điều 55 Nghị định số 99/2022/NĐ-CP.

\- Dữ liệu dùng cho các chức năng là dữ liệu do các cơ quan đăng ký khác gửi về và đã được nhận vào Hệ thống tại chức năng [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh01). Người dùng không nhập hoặc sửa dữ liệu trên các màn hình của tài liệu này.

\- Có 04 loại tài sản, ứng với 04 nhóm cơ quan đăng ký khác:

+ Quyền sử dụng đất, tài sản gắn liền với đất: Văn phòng đăng ký đất đai và Chi nhánh Văn phòng đăng ký đất đai (Điều 55 khoản 3 và khoản 6 Nghị định số 99/2022/NĐ-CP).
+ Tàu bay: Cục Hàng không Việt Nam (Điều 55 khoản 4).
+ Tàu biển: Cục Hàng hải và Đường thủy Việt Nam và các Chi cục Hàng hải (Điều 55 khoản 4).
+ Chứng khoán đã lưu ký tập trung: Tổng công ty Lưu ký và Bù trừ chứng khoán Việt Nam (Điều 55 khoản 5).

\- Mỗi loại tài sản có 03 chức năng: Báo cáo thống kê, Báo cáo tổng hợp và Tra cứu thông tin. 12 chức năng được gom thành 03 menu con của nhóm menu `Biện pháp bảo đảm > Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác` trên Website Quản trị: `Báo cáo thống kê`, `Báo cáo tổng hợp` và `Tra cứu thông tin`. Trong mỗi menu, mỗi loại tài sản là một tab, theo [Quy tắc chung số 12 - Menu và tab loại tài sản - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt12):

| Loại tài sản | Báo cáo thống kê | Báo cáo tổng hợp | Tra cứu thông tin |
| :--- | :--- | :--- | :--- |
| Quyền sử dụng đất, tài sản gắn liền với đất | UC624, WebAdmin-317 | UC625, WebAdmin-318 | UC626 |
| Tàu bay | UC627, WebAdmin-319 | UC628, WebAdmin-320 | UC629 |
| Tàu biển | UC630, WebAdmin-321 | UC631, WebAdmin-322 | UC632 |
| Chứng khoán đã lưu ký tập trung | UC633, WebAdmin-323 | UC634, WebAdmin-324 | UC635 |

\- 04 loại tài sản dùng chung 04 màn hình. Bảng «Mô tả thông tin trên màn hình» ghi rõ các điểm đổi theo loại tài sản:

+ MH01 (UC624, UC627, UC630, UC633): [MH01 - Màn hình Báo cáo thống kê - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-mh01).
+ MH02 (UC625, UC628, UC631, UC634): [MH02 - Màn hình Báo cáo tổng hợp - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-mh02).
+ MH03 (UC626, UC629, UC632, UC635): [MH03 - Màn hình Tra cứu thông tin - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-mh03).
+ MH04 (dùng chung cho MH03): [MH04 - Màn hình Xem chi tiết hồ sơ - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-mh04).

\- Báo cáo thống kê đếm số lần đăng ký phát sinh trong kỳ, chia theo một chiều người dùng chọn (cơ quan đăng ký, tháng, loại đăng ký…). Báo cáo tổng hợp cho biết với mỗi cơ quan đăng ký, đầu kỳ có bao nhiêu hồ sơ đang bảo đảm, trong kỳ tăng giảm bao nhiêu và cuối kỳ còn bao nhiêu. Tra cứu thông tin cho phép tìm và xem từng hồ sơ.

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu). Mỗi chức năng trong 12 chức năng (một tab của một menu) là một quyền riêng.

\- Tác nhân chính: Cán bộ của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước được giao theo dõi công tác quản lý nhà nước về đăng ký biện pháp bảo đảm.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền ít nhất một chức năng (tab) của menu tương ứng trong nhóm menu `Biện pháp bảo đảm > Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác`.

*c. Quy tắc chung*

<a id="qlnn-bn-qt01"></a>
1. **Nguồn dữ liệu:** Mỗi chức năng chỉ dùng dữ liệu của đúng loại tài sản của chức năng đó, lấy từ chức năng Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác.
   - Hệ thống chỉ dùng bản ghi có trạng thái `Hiệu lực`. Bản ghi `Đã hủy` không được tính vào báo cáo và không hiển thị khi tra cứu, theo [BR-NDL-006].
   - Một «bản ghi» là một lần đăng ký do cơ quan đăng ký gửi về: `Đăng ký lần đầu`, `Đăng ký thay đổi`, `Sửa chữa sai sót` hoặc `Xóa đăng ký`. Tàu bay và quyền sử dụng đất không có loại `Sửa chữa sai sót` trong dữ liệu nhận về.
   - Một «hồ sơ» gồm bản ghi `Đăng ký lần đầu` và các bản ghi sau đó của cùng hồ sơ. Hệ thống nối các bản ghi thành một hồ sơ theo cơ quan đăng ký và số đăng ký lần đầu, theo [BR-NDL-005].
   - Số liệu chỉ phản ánh dữ liệu đã nhận vào Hệ thống. Cơ quan đăng ký chưa gửi dữ liệu của kỳ nào thì số liệu kỳ đó của cơ quan này thấp hơn thực tế. Cột `Ngày nhận dữ liệu gần nhất` của MH02 giúp người dùng nhận biết trường hợp này.

<a id="qlnn-bn-qt02"></a>
2. **Phạm vi dữ liệu:** Người dùng thuộc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước xem được dữ liệu của mọi cơ quan đăng ký của loại tài sản. Danh sách cơ quan đăng ký lấy từ cấu hình cơ quan đăng ký tại [MH06 - Popup Cấu hình cơ quan đăng ký - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh06). Loại tài sản chỉ có 01 cơ quan đăng ký (tàu bay, chứng khoán) thì trường `Cơ quan đăng ký` được đặt sẵn tên cơ quan đó.

<a id="qlnn-bn-qt03"></a>
3. **Mốc thời gian:** Bản ghi thuộc kỳ báo cáo khi `Thời điểm đăng ký` của bản ghi nằm trong khoảng từ đầu ngày `Từ ngày` tới hết ngày `Đến ngày`. Hệ thống không dùng ngày nhận dữ liệu để xếp kỳ.

<a id="qlnn-bn-qt04"></a>
4. **Tình trạng hồ sơ:** Tại một ngày, hồ sơ «đang bảo đảm» khi bản ghi `Đăng ký lần đầu` có `Thời điểm đăng ký` trước hoặc trong ngày đó, và hồ sơ chưa có bản ghi `Xóa đăng ký` có `Thời điểm đăng ký` trước hoặc trong ngày đó. Tại thời điểm xem, hồ sơ có bản ghi `Xóa đăng ký` thì có tình trạng `Đã xóa đăng ký`, còn lại là `Đang bảo đảm`, theo [BR-NDL-006].

<a id="qlnn-bn-qt05"></a>
5. **Chọn nhanh kỳ:** Nhóm nút `Chọn nhanh kỳ` ở đầu khối bộ lọc của MH01 và MH02 điền sẵn `Từ ngày`, `Đến ngày`:
   - `Hôm nay`: từ ngày hiện tại tới ngày hiện tại.
   - `Tháng này`: từ ngày đầu tháng hiện tại tới ngày hiện tại.
   - `Tháng trước`: từ ngày đầu tới ngày cuối của tháng liền trước.
   - `Quý này`: từ ngày đầu quý hiện tại tới ngày hiện tại.
   - `Năm nay`: từ ngày 01/01 của năm hiện tại tới ngày hiện tại. Đây là giá trị mặc định.
   - Nút đang dùng có nền xanh đậm. Khi người dùng sửa tay `Từ ngày` hoặc `Đến ngày`, không nút nào được tô.

<a id="qlnn-bn-qt06"></a>
6. **Định dạng hiển thị:** Số lượng là số nguyên, phân cách hàng nghìn bằng dấu chấm, căn phải, ví dụ `1.250`. Ngày hiển thị `dd/mm/yyyy`, thời điểm hiển thị `dd/mm/yyyy hh:mm`.

<a id="qlnn-bn-qt07"></a>
7. **Xem danh sách hồ sơ của một số liệu:** Ô số liệu lớn hơn 0 của MH01 và các cột phát sinh trong kỳ của MH02 là liên kết màu xanh. Khi người dùng click ô, Hệ thống mở MH03 của cùng loại tài sản và thực hiện:
   - Đặt sẵn bộ lọc của MH03 theo ô đã click: `Thời điểm đăng ký từ ngày`, `Thời điểm đăng ký đến ngày` bằng kỳ báo cáo (hoặc tháng của dòng, khi thống kê theo `Tháng`), `Cơ quan đăng ký`, `Loại đăng ký`, `Loại bên bảo đảm` và chiều riêng của loại tài sản theo dòng và cột của ô, cùng các tham số lọc đang chọn ở báo cáo.
   - Hiển thị dải nền xanh nhạt trên khối bộ lọc với nội dung `Danh sách hồ sơ của số liệu <tên dòng> - <tên cột> trong <tên báo cáo>. Bộ lọc đã được đặt sẵn theo số liệu này.`, bên phải có nút `Quay lại báo cáo`.
   - Số bản ghi tìm được bằng số liệu đã click.

<a id="qlnn-bn-qt08"></a>
8. **Không có dữ liệu:**
   - MH01, MH02: bảng hiển thị 01 dòng căn giữa trên toàn bộ chiều rộng bảng với nội dung theo [MSG-INF-SYS-001]. Riêng MH02, khi kỳ không có phát sinh nhưng còn hồ sơ đang bảo đảm, bảng vẫn hiển thị số liệu.
   - MH03: lưới hiển thị 01 dòng nội dung theo [MSG-INF-SYS-001], không có thanh phân trang.
   - Khi người dùng click `Kết xuất Excel`, `Kết xuất PDF` hoặc `In báo cáo` của MH01, MH02, Hệ thống hiển thị [MSG-WRN-SYS-002] dạng Toast, không tạo tệp và không mở bản in. Khi người dùng click `Kết xuất Excel` của MH03, Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast theo [BR-EXP-040].

<a id="qlnn-bn-qt09"></a>
9. **Kết xuất và In:** MH01, MH02 kết xuất theo [BR-EXP-041]. Ngoại lệ: chỉ có hai định dạng Excel và PDF, không có DOC.
   - Tệp kết xuất và bản in lấy theo kết quả của lần `Xem báo cáo` gần nhất đang hiển thị, gồm phần đầu biểu, tiêu đề, dòng kỳ báo cáo, dòng phạm vi, đơn vị tính, bảng số liệu, `Ghi chú` và khối ký. Số liệu trong tệp là chữ thường, không có liên kết.
   - Trong lúc tạo tệp, Hệ thống hiển thị màn chờ phủ toàn trang, gồm biểu tượng vòng tròn quay, tiêu đề `Đang kết xuất tệp Excel` hoặc `Đang kết xuất tệp PDF`, thanh tiến độ, dòng bước đang làm và dòng `Vui lòng chờ, không thao tác trong lúc hệ thống kết xuất.`. Người dùng không thao tác được trên trang cho tới khi màn chờ đóng.
   - Tên tệp là `<Tiền tố>_<Mã loại tài sản>_<ddmmyyyy của Từ ngày>_<ddmmyyyy của Đến ngày>.xlsx` hoặc `.pdf`. Tiền tố là `BC_Thong_ke_BPBD` (MH01) hoặc `BC_Tong_hop_BPBD` (MH02). Mã loại tài sản là `QSDD`, `Tau_bay`, `Tau_bien` hoặc `Chung_khoan`.
   - Tệp Excel dùng phông Times New Roman cỡ 12. Tệp PDF và bản in dùng khổ A4 nằm ngang, lề 12 mm; bản in không có thanh tiêu đề, khối bộ lọc, thanh nút và Toast.
   - Khi kết xuất thành công, Hệ thống tải tệp về máy người dùng và hiển thị [MSG-SUC-SYS-005] dạng Toast.

<a id="qlnn-bn-qt10"></a>
10. **Tham số ngày không hợp lệ:** Khi ô ngày rơi vào một trong các trường hợp lỗi của chức năng `Xem báo cáo` (MH01, MH02) hoặc `Tìm kiếm` (MH03), Hệ thống không cập nhật kết quả. Ô ngày bị lỗi có viền đỏ, thông điệp lỗi hiển thị dạng Inline dưới ô. Kết quả đang hiển thị giữ nguyên kết quả của lần xem hợp lệ gần nhất. Khi người dùng click `Kết xuất Excel`, `Kết xuất PDF` hoặc `In báo cáo` lúc ô ngày đang lỗi, Hệ thống báo lỗi như `Xem báo cáo` và không tạo tệp.

<a id="qlnn-bn-qt11"></a>
11. **Chiều riêng của loại tài sản:** Hai loại tài sản có thêm một chiều để lọc và thống kê, lấy từ thông tin tài sản của bản ghi:
   - Quyền sử dụng đất, tài sản gắn liền với đất: chiều `Loại tài sản`, gồm `Quyền sử dụng đất`, `Tài sản gắn liền với đất đã được chứng nhận quyền sở hữu`, `Dự án đầu tư xây dựng nhà ở, công trình, dự án khác có sử dụng đất`, `Nhà ở, tài sản khác gắn liền với đất hình thành trong tương lai`, `Tài sản gắn liền với đất chưa được đăng ký quyền sở hữu`.
   - Chứng khoán đã lưu ký tập trung: chiều `Loại chứng khoán`, gồm `Cổ phiếu`, `Trái phiếu`, `Chứng chỉ quỹ`, `Chứng quyền có bảo đảm`, `Chứng khoán khác`.
   - Tàu bay và tàu biển không có chiều riêng.
   - Một hồ sơ có nhiều tài sản thuộc nhiều giá trị của chiều riêng, hoặc nhiều bên bảo đảm thuộc nhiều `Loại chủ thể`, thì hồ sơ được tính ở mọi giá trị tương ứng. Khi đó tổng các dòng có thể lớn hơn dòng `Tổng cộng`.

<a id="qlnn-bn-qt12"></a>
12. **Menu và tab loại tài sản:** Nhóm menu `Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác` có 03 menu con theo phân hệ: `Báo cáo thống kê` (MH01), `Báo cáo tổng hợp` (MH02) và `Tra cứu thông tin` (MH03).
   - Trong mỗi menu, thanh tab ngay dưới tiêu đề màn hình có 04 tab theo thứ tự `Quyền sử dụng đất`, `Tàu bay`, `Tàu biển`, `Chứng khoán lưu ký`. Mỗi tab là một chức năng (Use case) theo bảng ở mục Mục đích, ví dụ menu `Báo cáo thống kê`, tab `Tàu biển` là UC630.
   - Hệ thống chỉ hiển thị tab của chức năng người dùng được phân quyền. Menu chỉ hiển thị khi người dùng được phân quyền ít nhất một tab của menu đó.
   - Khi mở menu, tab đang chọn là tab đầu tiên người dùng được phân quyền. Khi chuyển tab, bộ lọc về giá trị mặc định của loại tài sản mới; giá trị lọc của tab trước không được giữ.
   - Khi người dùng click một số liệu trên MH01 hoặc MH02 để mở MH03 theo quy tắc chung số 7, MH03 mở đúng tab loại tài sản của báo cáo.

<a id="qlnn-bn-mh01"></a>
#### 4.3.2.31.2. MH01 - Màn hình Báo cáo thống kê

##### 4.3.2.31.2.1. Màn hình

![MH01 - Màn hình Báo cáo thống kê](images/QLNN_BPBD_BN_MH01_Bao_cao_thong_ke.png)

*Ảnh minh họa Báo cáo thống kê về biện pháp bảo đảm bằng tàu biển, khối Tham số mở rộng đang mở.*

<a id="qlnn-bn-mh01-mo-ta"></a>
##### 4.3.2.31.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Báo cáo thống kê BPBĐ Bộ/Ngành khác` | Control UI: Label.<br>- Vị trí: thanh tiêu đề đầu trang, chữ xanh đậm.<br>- Dòng dưới tiêu đề ghi mã và tên đầy đủ của Use case của tab đang chọn, ví dụ `UC630 - Báo cáo thống kê về biện pháp bảo đảm bằng tàu biển`. |
| Thanh tab loại tài sản | - | - | Tab đầu tiên người dùng được phân quyền | Control UI: Tab.<br>- Vị trí: ngay dưới thanh tiêu đề màn hình.<br>- Gồm 04 tab theo thứ tự: `Quyền sử dụng đất` (biểu tượng bản đồ), `Tàu bay` (biểu tượng máy bay), `Tàu biển` (biểu tượng tàu thủy), `Chứng khoán lưu ký` (biểu tượng biểu đồ đường).<br>- Tab đang chọn có chữ xanh đậm và gạch chân. Rê chuột lên tab thì hiện tên đầy đủ của Use case, ví dụ `UC630 - Báo cáo thống kê về biện pháp bảo đảm bằng tàu biển`.<br>- Chỉ hiển thị tab của chức năng Báo cáo thống kê mà người dùng được phân quyền, theo [Quy tắc chung số 12 - Menu và tab loại tài sản - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt12). |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Dòng đầu: nhóm nút `Chọn nhanh kỳ`.<br>- Các trường xếp trên một lưới 04 cột rộng bằng nhau. Hàng 1: `Từ ngày`, `Đến ngày`, `Thống kê theo`, `Cơ quan đăng ký`. Hàng 2 (khối Tham số mở rộng): `Loại đăng ký`, `Loại bên bảo đảm` và chiều riêng của loại tài sản.<br>- Hàng nút ở dưới cùng: nút `Tham số mở rộng` bên trái; nút `Xóa bộ lọc` và `Xem báo cáo` bên phải. |
| Chọn nhanh kỳ | Enum(String(50)) | Không | `Năm nay` | Control UI: Segmented control.<br>Gồm:<br>+ `Hôm nay`<br>+ `Tháng này`<br>+ `Tháng trước`<br>+ `Quý này`<br>+ `Năm nay`<br>- Cách điền ngày theo [Quy tắc chung số 5 - Chọn nhanh kỳ - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt05). |
| Từ ngày | Date | Có | `01/01/<năm hiện tại>` | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`, có biểu tượng lịch. Người dùng chọn trên lịch hoặc gõ tay.<br>- Ngày đầu kỳ, so với `Thời điểm đăng ký` theo [Quy tắc chung số 3 - Mốc thời gian - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt03). |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường `Từ ngày`.<br>- Không được sau ngày hiện tại. |
| Thống kê theo | Enum(String(50)) | Có | `Cơ quan đăng ký` | Control UI: Combobox.<br>Gồm:<br>+ `Cơ quan đăng ký`<br>+ `Tháng`<br>+ `Loại đăng ký`<br>+ `Loại bên bảo đảm`<br>+ `Loại tài sản` (chỉ có ở quyền sử dụng đất, tài sản gắn liền với đất) hoặc `Loại chứng khoán` (chỉ có ở chứng khoán đã lưu ký tập trung)<br>- Quyết định các dòng của bảng thống kê, xem trường `(2) Chiều thống kê`. |
| Cơ quan đăng ký | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các cơ quan đăng ký của loại tài sản theo [Quy tắc chung số 2 - Phạm vi dữ liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt02).<br>- Tàu bay: đặt sẵn `Cục Hàng không Việt Nam`. Chứng khoán: đặt sẵn `Tổng công ty Lưu ký và Bù trừ chứng khoán Việt Nam`. |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: hàng thứ hai của lưới bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`. |
| Loại đăng ký | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đăng ký lần đầu`<br>+ `Đăng ký thay đổi`<br>+ `Sửa chữa sai sót` (chỉ có ở tàu biển và chứng khoán)<br>+ `Xóa đăng ký` |
| Loại bên bảo đảm | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Cá nhân trong nước`<br>+ `Tổ chức trong nước`<br>+ `Cá nhân nước ngoài`<br>+ `Tổ chức nước ngoài`<br>- Hồ sơ khớp khi có ít nhất một bên bảo đảm thuộc loại đã chọn. |
| Loại tài sản / Loại chứng khoán | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Chỉ có ở quyền sử dụng đất, tài sản gắn liền với đất (nhãn `Loại tài sản`) và chứng khoán đã lưu ký tập trung (nhãn `Loại chứng khoán`).<br>- Gồm `Tất cả` và các giá trị theo [Quy tắc chung số 11 - Chiều riêng của loại tài sản - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt11).<br>- Hồ sơ khớp khi có ít nhất một tài sản thuộc giá trị đã chọn. |
| **II. Thanh nút kết xuất** | - | - | - | Control UI: Section.<br>- Vị trí: ngay trên biểu báo cáo.<br>- Bên trái là dòng `Có <số bản ghi> hồ sơ đăng ký trong kỳ báo cáo`, số in đậm, bằng cột (3) của dòng `Tổng cộng`.<br>- Bên phải là ba nút `Kết xuất Excel`, `Kết xuất PDF`, `In báo cáo`. |
| **III. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Nền trắng, trình bày theo thể thức văn bản hành chính. |
| Phần đầu biểu | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bên trái: `BỘ TƯ PHÁP`, dưới là `CỤC ĐĂNG KÝ GIAO DỊCH BẢO ĐẢM VÀ BỒI THƯỜNG NHÀ NƯỚC` in đậm, có gạch ngang ngắn bên dưới.<br>- Bên phải: `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM` in đậm, dưới là `Độc lập - Tự do - Hạnh phúc` in đậm, có gạch ngang ngắn bên dưới. |
| Tiêu đề biểu | String(255) | - | Theo loại tài sản | Control UI: Label.<br>- In hoa, in đậm, căn giữa.<br>- Mẫu: `BÁO CÁO THỐNG KÊ VỀ BIỆN PHÁP BẢO ĐẢM BẰNG <TÊN LOẠI TÀI SẢN>`, ví dụ `BÁO CÁO THỐNG KÊ VỀ BIỆN PHÁP BẢO ĐẢM BẰNG TÀU BIỂN`. |
| Dòng kỳ báo cáo | String(100) | - | Hệ thống tự sinh | Control UI: Label.<br>- In nghiêng, căn giữa. Mẫu: `Từ ngày <Từ ngày> đến ngày <Đến ngày>`. |
| Dòng phạm vi | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- In nghiêng, căn giữa, dưới dòng kỳ báo cáo.<br>- Luôn có `Cơ quan đăng ký: <tên cơ quan hoặc Tất cả>`. Các tham số mở rộng khác `Tất cả` được nối sau, cách nhau bằng dấu `\|`, ví dụ `Cơ quan đăng ký: Tất cả \| Loại bên bảo đảm: Tổ chức trong nước`. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ đăng ký` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng thống kê | Data grid | - | - | Control UI: Data grid.<br>- Kẻ ô đủ các cạnh, tiêu đề cột nền xám nhạt, mỗi tiêu đề trên một dòng.<br>- Hàng tiêu đề trên có nhóm gộp `Theo loại đăng ký` trên các cột loại đăng ký.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…, chữ nghiêng.<br>- Các dòng theo `Thống kê theo`, cuối bảng là dòng `Tổng cộng` in đậm, nền xám nhạt.<br>- Bảng rộng hơn khung thì cuộn ngang. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn giữa. Dòng `Tổng cộng` để trống. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tiêu đề cột là giá trị đang chọn tại `Thống kê theo`.<br>- `Cơ quan đăng ký`: mỗi cơ quan một dòng, theo thứ tự trong cấu hình cơ quan đăng ký; khi chọn một cơ quan tại bộ lọc thì chỉ có dòng của cơ quan đó.<br>- `Tháng`: mỗi tháng có ngày nằm trong kỳ một dòng, ghi `Tháng mm/yyyy`, tháng đầu và tháng cuối chỉ tính phần nằm trong kỳ.<br>- `Loại đăng ký`, `Loại bên bảo đảm`, `Loại tài sản`, `Loại chứng khoán`: mỗi giá trị của danh mục một dòng, theo thứ tự của danh mục.<br>- Dòng có số liệu bằng 0 vẫn hiển thị. |
| (3) Tổng số hồ sơ đăng ký | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số bản ghi thuộc kỳ báo cáo và thỏa các tham số lọc. Bằng tổng các cột loại đăng ký của cùng dòng. |
| (4) đến (7) Theo loại đăng ký | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Mỗi loại đăng ký của loại tài sản một cột, tiêu đề ngắn `Lần đầu`, `Thay đổi`, `Sửa chữa sai sót`, `Xóa đăng ký`.<br>- Quyền sử dụng đất và tàu bay có 03 cột (4) đến (6), không có `Sửa chữa sai sót`. Tàu biển và chứng khoán có 04 cột (4) đến (7).<br>- Số bản ghi của loại đăng ký đó trong dòng. |
| Số tài sản bảo đảm đăng ký lần đầu | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cột cuối, đánh số tiếp sau các cột loại đăng ký.<br>- Tổng số tài sản của các bản ghi `Đăng ký lần đầu` trên dòng. Khi dòng là một giá trị của chiều riêng, chỉ đếm tài sản thuộc giá trị đó. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng. Dòng đầu là `Ghi chú:` in đậm, mỗi câu sau là một dòng bắt đầu bằng `- `:<br>+ `Số liệu tính theo Thời điểm đăng ký của hồ sơ trong kỳ báo cáo và các tham số đã chọn, trên dữ liệu do cơ quan đăng ký gửi về và đã nhận vào hệ thống (bản ghi có trạng thái Hiệu lực).`<br>+ Công thức cột (3), ví dụ `(3) = (4) + (5) + (6) + (7).`<br>+ Khi thống kê theo `Loại bên bảo đảm` hoặc chiều riêng: câu nhắc tổng các dòng có thể lớn hơn dòng `Tổng cộng` theo [Quy tắc chung số 11 - Chiều riêng của loại tài sản - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt11).<br>+ `Click vào một số liệu để xem danh sách hồ sơ tại chức năng Tra cứu thông tin.` |
| Khối ký | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bên trái: `NGƯỜI LẬP BIỂU`, `(Ký, ghi rõ họ tên)`, họ tên người dùng đang đăng nhập.<br>- Bên phải: `Hà Nội, ngày <dd> tháng <mm> năm <yyyy>` là ngày hiện tại, `THỦ TRƯỞNG ĐƠN VỊ`, `(Ký, ghi rõ họ tên, đóng dấu)`. |

<a id="qlnn-bn-mh01-chuc-nang"></a>
##### 4.3.2.31.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Khi người dùng click menu `Báo cáo thống kê`, Hệ thống chọn tab đầu tiên người dùng được phân quyền, đặt bộ lọc theo giá trị mặc định và hiển thị biểu như TH Hợp lệ của chức năng `Xem báo cáo`. |
| 1a | Chuyển tab loại tài sản | Tab | Khi người dùng click một tab khác tab đang chọn, Hệ thống chuyển sang chức năng của loại tài sản đó theo [Quy tắc chung số 12 - Menu và tab loại tài sản - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt12): đổi dòng tên Use case dưới tiêu đề, đặt bộ lọc về giá trị mặc định của loại tài sản và hiển thị biểu như TH Hợp lệ của `Xem báo cáo`. Click tab đang chọn thì không có thay đổi. |
| 2 | Chọn nhanh kỳ | Button | Khi người dùng click một nút của nhóm `Chọn nhanh kỳ`, Hệ thống điền `Từ ngày`, `Đến ngày` theo [Quy tắc chung số 5 - Chọn nhanh kỳ - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt05), tô nút đó và cập nhật biểu như TH Hợp lệ của `Xem báo cáo`. |
| 3 | Tham số mở rộng | Link | Nút dạng chữ xanh, có biểu tượng thanh trượt và mũi tên. Khi khối Tham số mở rộng đang ẩn, người dùng click thì Hệ thống hiển thị khối, đổi chữ thành `Ẩn tham số mở rộng` và đổi mũi tên thành hướng lên. Người dùng click lần nữa thì Hệ thống ẩn khối và trả lại chữ, mũi tên ban đầu. Giá trị đã chọn trong khối được giữ nguyên khi ẩn. |
| 4 | Xem báo cáo | Button | Nút chính, có biểu tượng biểu đồ cột.<br>**TH1 - Bỏ trống trường bắt buộc:** `Từ ngày` hoặc `Đến ngày` để trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô bị trống. Không cập nhật biểu.<br>**TH2 - Dữ liệu sai định dạng:** ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật, ví dụ `31/02/2026`. Hệ thống hiển thị `"Ngày không đúng định dạng dd/mm/yyyy."` dạng Inline dưới ô đó. Không cập nhật biểu.<br>**TH3 - Ngày sau ngày hiện tại:** `Đến ngày` sau ngày hiện tại. Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô `Đến ngày`. Không cập nhật biểu.<br>**TH4 - Khoảng ngày không hợp lệ:** `Từ ngày` sau `Đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày`, theo [BR-VAL-007]. Không cập nhật biểu.<br>**TH5 - Không có dữ liệu trả về:** Hệ thống hiển thị biểu theo [Quy tắc chung số 8 - Không có dữ liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt08) và hiển thị [MSG-INF-SYS-001] dạng Toast.<br>**TH Hợp lệ:** Hệ thống bỏ viền đỏ và thông điệp lỗi của các ô ngày, tính lại bảng thống kê theo kỳ, `Thống kê theo` và mọi tham số lọc đang chọn, rồi cập nhật tiêu đề biểu, dòng kỳ báo cáo, dòng phạm vi, `Ghi chú`, khối ký và dòng `Có <số bản ghi> hồ sơ đăng ký trong kỳ báo cáo`. |
| 5 | Xóa bộ lọc | Button | Nút phụ, có biểu tượng phễu gạch chéo. Hệ thống đặt lại mọi trường của khối bộ lọc về giá trị mặc định: `Chọn nhanh kỳ` về `Năm nay`, `Thống kê theo` về `Cơ quan đăng ký`, `Cơ quan đăng ký` theo [Quy tắc chung số 2 - Phạm vi dữ liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt02), mọi trường lọc khác về `Tất cả`. Hệ thống bỏ lỗi Inline của các ô ngày, rồi cập nhật biểu như TH Hợp lệ của `Xem báo cáo`. |
| 6 | Xem danh sách hồ sơ | Link | Người dùng click một ô số liệu lớn hơn 0 ở cột (3) hoặc các cột loại đăng ký, kể cả dòng `Tổng cộng`. Hệ thống mở MH03 theo [Quy tắc chung số 7 - Xem danh sách hồ sơ của một số liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt07). Ô số liệu cũng mở được bằng phím `Enter` hoặc phím cách khi ô đang được chọn bằng phím `Tab`. Rê chuột lên ô thì hiện chú thích `Xem danh sách <số> hồ sơ tại Tra cứu thông tin`. |
| 7 | Kết xuất Excel | Button | Nút viền xanh lá, có biểu tượng tệp Excel.<br>**TH1 - Không có dữ liệu trả về:** theo [Quy tắc chung số 8 - Không có dữ liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt08).<br>**TH Hợp lệ:** Hệ thống hiển thị màn chờ `Đang kết xuất tệp Excel`, tạo tệp Excel theo [Quy tắc chung số 9 - Kết xuất và In - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt09), tiền tố tên tệp `BC_Thong_ke_BPBD`. |
| 8 | Kết xuất PDF | Button | Nút viền đỏ, có biểu tượng tệp PDF. Giống chức năng `Kết xuất Excel`. Khác: màn chờ có tiêu đề `Đang kết xuất tệp PDF` và Hệ thống tạo tệp `.pdf` theo [Quy tắc chung số 9 - Kết xuất và In - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt09). |
| 9 | In báo cáo | Button | Nút viền xanh dương, có biểu tượng máy in.<br>**TH1 - Không có dữ liệu trả về:** theo [Quy tắc chung số 8 - Không có dữ liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt08).<br>**TH Hợp lệ:** Hệ thống mở hộp thoại in của trình duyệt với nội dung biểu theo [Quy tắc chung số 9 - Kết xuất và In - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt09). |

---

<a id="qlnn-bn-mh02"></a>
#### 4.3.2.31.3. MH02 - Màn hình Báo cáo tổng hợp

##### 4.3.2.31.3.1. Màn hình

![MH02 - Màn hình Báo cáo tổng hợp](images/QLNN_BPBD_BN_MH02_Bao_cao_tong_hop.png)

*Ảnh minh họa Báo cáo tổng hợp về biện pháp bảo đảm bằng tàu biển.*

<a id="qlnn-bn-mh02-mo-ta"></a>
##### 4.3.2.31.3.2. Mô tả thông tin trên màn hình

\- MH02 giống MH01 về khối bộ lọc, thanh nút kết xuất, phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi và khối ký. Bảng dưới đây chỉ ghi các điểm khác MH01.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Báo cáo tổng hợp BPBĐ Bộ/Ngành khác` | Control UI: Label.<br>- Dòng dưới tiêu đề ghi mã và tên đầy đủ của Use case của tab đang chọn, ví dụ `UC631 - Báo cáo tổng hợp về biện pháp bảo đảm bằng tàu biển`. |
| Thanh tab loại tài sản | - | - | Tab đầu tiên người dùng được phân quyền | Control UI: Tab.<br>- Vị trí: ngay dưới thanh tiêu đề màn hình.<br>- Gồm 04 tab theo thứ tự: `Quyền sử dụng đất` (biểu tượng bản đồ), `Tàu bay` (biểu tượng máy bay), `Tàu biển` (biểu tượng tàu thủy), `Chứng khoán lưu ký` (biểu tượng biểu đồ đường).<br>- Tab đang chọn có chữ xanh đậm và gạch chân. Rê chuột lên tab thì hiện tên đầy đủ của Use case, ví dụ `UC631 - Báo cáo tổng hợp về biện pháp bảo đảm bằng tàu biển`.<br>- Chỉ hiển thị tab của chức năng Báo cáo tổng hợp mà người dùng được phân quyền, theo [Quy tắc chung số 12 - Menu và tab loại tài sản - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt12). |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Dòng đầu: nhóm nút `Chọn nhanh kỳ`, giống MH01.<br>- Hàng 1 của lưới 04 cột: `Từ ngày`, `Đến ngày`, `Cơ quan đăng ký`, `Loại bên bảo đảm`.<br>- Không có trường `Thống kê theo`, không có khối Tham số mở rộng và nút `Tham số mở rộng`.<br>- Hàng nút: `Xóa bộ lọc` và `Xem báo cáo` bên phải. |
| Từ ngày, Đến ngày, Cơ quan đăng ký, Loại bên bảo đảm | - | - | - | Giống trường cùng tên của MH01. `Loại bên bảo đảm` luôn hiển thị trên hàng 1. |
| **II. Thanh nút kết xuất** | - | - | - | Control UI: Section.<br>- Bên trái là dòng `<số hồ sơ> hồ sơ đang bảo đảm tại ngày <Đến ngày>`, số in đậm, bằng cột `Đang bảo đảm cuối kỳ` của dòng `Tổng cộng`.<br>- Bên phải là ba nút như MH01. |
| Tiêu đề biểu | String(255) | - | Theo loại tài sản | Control UI: Label.<br>- Mẫu: `BÁO CÁO TỔNG HỢP VỀ BIỆN PHÁP BẢO ĐẢM BẰNG <TÊN LOẠI TÀI SẢN>`. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label. |
| Bảng tổng hợp | Data grid | - | - | Control UI: Data grid.<br>- Kẻ ô đủ các cạnh, tiêu đề cột nền xám nhạt, mỗi tiêu đề trên một dòng hoặc ngắt dòng cố định như ảnh màn hình.<br>- Hàng tiêu đề trên có nhóm gộp `Phát sinh trong kỳ` trên các cột loại đăng ký.<br>- Dưới hàng tiêu đề là hàng đánh số cột, chữ nghiêng.<br>- Mỗi cơ quan đăng ký một dòng, theo thứ tự trong cấu hình cơ quan đăng ký; khi chọn một cơ quan tại bộ lọc thì chỉ có dòng của cơ quan đó. Cuối bảng là dòng `Tổng cộng` in đậm, nền xám nhạt. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label. Căn giữa. |
| (2) Cơ quan đăng ký | String(255) | - | Hệ thống tự sinh | Control UI: Label. |
| (3) Đang bảo đảm đầu kỳ | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số hồ sơ đang bảo đảm tại ngày liền trước `Từ ngày`, theo [Quy tắc chung số 4 - Tình trạng hồ sơ - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt04). |
| Phát sinh trong kỳ | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Mỗi loại đăng ký của loại tài sản một cột, tiêu đề ngắn `Lần đầu`, `Thay đổi`, `Sửa chữa sai sót`, `Xóa đăng ký`, đánh số từ (4).<br>- Quyền sử dụng đất và tàu bay có 03 cột (4) đến (6). Tàu biển và chứng khoán có 04 cột (4) đến (7).<br>- Số bản ghi của loại đăng ký đó thuộc kỳ báo cáo. |
| Đang bảo đảm cuối kỳ | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cột liền sau `Xóa đăng ký`: cột (7) khi có 03 cột phát sinh, cột (8) khi có 04 cột.<br>- Số hồ sơ đang bảo đảm tại `Đến ngày`. Bằng `(3) + (4) - <cột Xóa đăng ký>`. |
| Số tài sản đang bảo đảm cuối kỳ | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tổng số tài sản của các hồ sơ đang bảo đảm tại `Đến ngày`. |
| Ngày nhận dữ liệu gần nhất | Date | - | Hệ thống tự sinh | Control UI: Label.<br>- Cột cuối, căn giữa. Ngày nhận gần nhất trong các bản ghi của cơ quan đăng ký, không phụ thuộc kỳ báo cáo. Cơ quan chưa có bản ghi nào hiển thị `-`.<br>- Dòng `Tổng cộng` hiển thị ngày lớn nhất của các dòng. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng đầu là `Ghi chú:` in đậm, mỗi câu sau là một dòng bắt đầu bằng `- `:<br>+ `Số liệu lấy từ dữ liệu do cơ quan đăng ký gửi về và đã nhận vào hệ thống (bản ghi có trạng thái Hiệu lực). Hồ sơ gồm bản ghi Đăng ký lần đầu và các bản ghi đăng ký sau đó của cùng hồ sơ.`<br>+ `Hồ sơ đang bảo đảm tại một ngày là hồ sơ đã đăng ký lần đầu trước hoặc trong ngày đó và chưa có bản ghi Xóa đăng ký đến ngày đó. Cột (3) tính tại ngày liền trước Từ ngày, cột (<số cột>) tính tại Đến ngày.`<br>+ Công thức cột đang bảo đảm cuối kỳ, ví dụ `(8) = (3) + (4) - (7).`<br>+ `Cột (<số cột>) là ngày gần nhất hệ thống nhận dữ liệu của cơ quan đăng ký, giúp nhận biết cơ quan chưa gửi dữ liệu.`<br>+ `Click vào một số liệu phát sinh trong kỳ để xem danh sách hồ sơ tại chức năng Tra cứu thông tin.` |

<a id="qlnn-bn-mh02-chuc-nang"></a>
##### 4.3.2.31.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình, Chuyển tab loại tài sản, Chọn nhanh kỳ, Xem báo cáo, Xóa bộ lọc | - | Giống chức năng cùng tên của [MH01 - Màn hình Báo cáo thống kê - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-mh01-chuc-nang). Khác: `Xóa bộ lọc` không có trường `Thống kê theo`; TH5 của `Xem báo cáo` chỉ xảy ra khi không có hồ sơ đang bảo đảm đầu kỳ và không có bản ghi phát sinh trong kỳ. |
| 2 | Xem danh sách hồ sơ | Link | Người dùng click một ô số liệu lớn hơn 0 ở các cột `Phát sinh trong kỳ`. Hệ thống mở MH03 theo [Quy tắc chung số 7 - Xem danh sách hồ sơ của một số liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt07). Các cột đầu kỳ, cuối kỳ và số tài sản không có liên kết. |
| 3 | Kết xuất Excel, Kết xuất PDF, In báo cáo | Button | Giống chức năng cùng tên của MH01. Khác: tiền tố tên tệp `BC_Tong_hop_BPBD`. |

---

<a id="qlnn-bn-mh03"></a>
#### 4.3.2.31.4. MH03 - Màn hình Tra cứu thông tin

##### 4.3.2.31.4.1. Màn hình

![MH03 - Màn hình Tra cứu thông tin](images/QLNN_BPBD_BN_MH03_Tra_cuu_thong_tin.png)

*Ảnh minh họa Tra cứu thông tin về biện pháp bảo đảm bằng tàu biển.*

<a id="qlnn-bn-mh03-mo-ta"></a>
##### 4.3.2.31.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Tra cứu thông tin BPBĐ Bộ/Ngành khác` | Control UI: Label.<br>- Dòng dưới tiêu đề ghi mã và tên đầy đủ của Use case của tab đang chọn, ví dụ `UC632 - Tra cứu thông tin về biện pháp bảo đảm bằng tàu biển`. |
| Thanh tab loại tài sản | - | - | Tab đầu tiên người dùng được phân quyền | Control UI: Tab.<br>- Vị trí: ngay dưới thanh tiêu đề màn hình.<br>- Gồm 04 tab theo thứ tự: `Quyền sử dụng đất` (biểu tượng bản đồ), `Tàu bay` (biểu tượng máy bay), `Tàu biển` (biểu tượng tàu thủy), `Chứng khoán lưu ký` (biểu tượng biểu đồ đường).<br>- Tab đang chọn có chữ xanh đậm và gạch chân. Rê chuột lên tab thì hiện tên đầy đủ của Use case, ví dụ `UC632 - Tra cứu thông tin về biện pháp bảo đảm bằng tàu biển`.<br>- Chỉ hiển thị tab của chức năng Tra cứu thông tin mà người dùng được phân quyền, theo [Quy tắc chung số 12 - Menu và tab loại tài sản - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt12). |
| Dải mở từ báo cáo | String(500) | - | Ẩn | Control UI: Alert.<br>- Nền xanh nhạt, có biểu tượng biểu đồ cột, nằm trên khối bộ lọc.<br>- Chỉ hiển thị khi người dùng mở MH03 bằng cách click một số liệu của MH01 hoặc MH02, theo [Quy tắc chung số 7 - Xem danh sách hồ sơ của một số liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt07).<br>- Bên phải có nút `Quay lại báo cáo`. |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Các trường xếp trên một lưới 04 cột rộng bằng nhau. Hàng 1: `Số đăng ký`, `Loại đăng ký`, `Cơ quan đăng ký`, `Tình trạng hồ sơ`. Hàng 2: `Bên bảo đảm`, `Bên nhận bảo đảm`, `Thông tin tài sản`, `Loại bên bảo đảm`. Hàng 3: `Thời điểm đăng ký từ ngày`, `Thời điểm đăng ký đến ngày` và chiều riêng của loại tài sản (nếu có).<br>- Hàng nút ở dưới cùng, bên phải: `Xóa bộ lọc`, `Tìm kiếm`. |
| Số đăng ký | String(50) | Không | Để trống | Control UI: Input text.<br>- Nhãn đổi theo loại tài sản: `Số hồ sơ đăng ký biến động` với quyền sử dụng đất, `Số đăng ký` với các loại còn lại. Placeholder: `Nhập <nhãn viết thường>...`.<br>- Tìm gần đúng trong số của bản ghi và số của lần đăng ký đầu, bỏ qua dấu cách, dấu `-`, `.`, `/`. |
| Loại đăng ký | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox. Giá trị giống trường cùng tên của MH01. |
| Cơ quan đăng ký | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox. Gồm `Tất cả` và các cơ quan đăng ký của loại tài sản. |
| Tình trạng hồ sơ | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đang bảo đảm`<br>+ `Đã xóa đăng ký`<br>- Theo [Quy tắc chung số 4 - Tình trạng hồ sơ - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt04). |
| Bên bảo đảm | String(255) | Không | Để trống | Control UI: Input text.<br>- Placeholder: `Tên hoặc số giấy tờ...`.<br>- Tìm gần đúng, không phân biệt chữ hoa, chữ thường, trong tên và số giấy tờ của mọi bên bảo đảm của hồ sơ. |
| Bên nhận bảo đảm | String(255) | Không | Để trống | Control UI: Input text. Giống trường `Bên bảo đảm`, tìm trong các bên nhận bảo đảm. |
| Thông tin tài sản | String(255) | Không | Để trống | Control UI: Input text.<br>- Nhãn và placeholder đổi theo loại tài sản:<br>+ Quyền sử dụng đất: `Thông tin thửa đất, tài sản`, placeholder `Số thửa, tờ bản đồ, số Giấy chứng nhận, địa chỉ, tên dự án...`.<br>+ Tàu bay: `Thông tin tàu bay`, placeholder `Số hiệu đăng ký, loại tàu bay, kiểu tàu bay, số xuất xưởng...`.<br>+ Tàu biển: `Thông tin tàu biển`, placeholder `Tên tàu, số IMO, hô hiệu, số đăng ký tàu biển...`.<br>+ Chứng khoán: `Thông tin chứng khoán`, placeholder `Mã chứng khoán, tổ chức phát hành, số tài khoản lưu ký...`.<br>- Tìm gần đúng trong mọi thông tin tài sản của hồ sơ ghi tại [MH04 - Màn hình Xem chi tiết hồ sơ - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-mh04). |
| Loại bên bảo đảm | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox. Giá trị và cách lọc giống trường cùng tên của MH01. |
| Thời điểm đăng ký từ ngày | Date | Không | Để trống | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`, có biểu tượng lịch. |
| Thời điểm đăng ký đến ngày | Date | Không | Để trống | Control UI: Datepicker.<br>- Giống trường `Thời điểm đăng ký từ ngày`. Không được sau ngày hiện tại. |
| Loại tài sản / Loại chứng khoán | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox. Giống trường cùng tên của MH01, chỉ có ở quyền sử dụng đất và chứng khoán. |
| **II. Khối Danh sách** | - | - | - | Control UI: Section.<br>- Thanh trên lưới: bên trái là dòng `Tổng số: <n> hồ sơ đăng ký`, số in đậm; bên phải là nút `Kết xuất Excel`. |
| Lưới danh sách | Data grid | - | - | Control UI: Data grid.<br>- Mỗi dòng là một bản ghi (một lần đăng ký). Mặc định sắp xếp theo `Thời điểm đăng ký` giảm dần.<br>- Người dùng click tiêu đề cột có biểu tượng sắp xếp (`Số đăng ký`, `Loại đăng ký`, `Thời điểm đăng ký`, `Cơ quan đăng ký`, `Tình trạng hồ sơ`, `Ngày nhận`) để sắp xếp tăng dần, click lần nữa để sắp xếp giảm dần.<br>- Rê chuột lên dòng thì con trỏ thành bàn tay; click dòng để mở MH04.<br>- Lưới rộng hơn khung thì cuộn ngang. |
| STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label. Số thứ tự liên tục qua các trang. |
| Số đăng ký | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tiêu đề cột theo nhãn của trường lọc `Số đăng ký`.<br>- Dòng trên là số của bản ghi, in đậm. Với bản ghi không phải `Đăng ký lần đầu`, dòng dưới chữ xám nhỏ ghi `<Số của lần đầu>: <số>`; nhãn là `Số hồ sơ đăng ký thế chấp lần đầu` với quyền sử dụng đất, `Số Giấy chứng nhận đăng ký biện pháp bảo đảm đã cấp` với các loại còn lại. |
| Loại đăng ký | String(50) | - | Hệ thống tự sinh | Control UI: Badge.<br>- Màu: `Đăng ký lần đầu` xanh dương, `Đăng ký thay đổi` cam, `Sửa chữa sai sót` viền xám, `Xóa đăng ký` đỏ. |
| Thời điểm đăng ký | Datetime | - | Hệ thống tự sinh | Control UI: Label. Định dạng `dd/mm/yyyy hh:mm`. |
| Cơ quan đăng ký | String(255) | - | Hệ thống tự sinh | Control UI: Label. |
| Bên bảo đảm | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên bên bảo đảm đầu tiên; hồ sơ có nhiều bên thì thêm `(+<số bên còn lại>)`.<br>- Bản ghi `Xóa đăng ký` hiển thị `-`. |
| Bên nhận bảo đảm | String(255) | - | Hệ thống tự sinh | Control UI: Label. Giống cột `Bên bảo đảm`. |
| Tài sản | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tóm tắt tài sản đầu tiên theo mẫu của chức năng Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác, ví dụ `Tàu container PHƯƠNG NAM 56 - IMO 9696649`; hồ sơ có nhiều tài sản thì thêm `(+<số tài sản còn lại> tài sản)`.<br>- Bản ghi khác `Đăng ký lần đầu` của tàu bay, tàu biển, chứng khoán hiển thị `-`, vì dữ liệu nhận về của các lần đăng ký sau không có khối tài sản riêng. |
| Tình trạng hồ sơ | String(50) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Đang bảo đảm` xanh lá, `Đã xóa đăng ký` xám. Là tình trạng của cả hồ sơ, giống nhau ở mọi bản ghi của hồ sơ. |
| Ngày nhận | Datetime | - | Hệ thống tự sinh | Control UI: Label. Thời điểm bản ghi được nhận vào Hệ thống. |
| Thanh phân trang | - | - | 10 dòng mỗi trang | Control UI: Pagination.<br>- Bên trái: `Số dòng hiển thị` với các giá trị `10`, `20`, `50`, `100`, rồi dòng `Hiển thị <a>-<b> trong tổng số <n> bản ghi`.<br>- Bên phải: nút về trang đầu, trang trước, các nút số trang, trang sau, trang cuối. Nút trang đang chọn nền xanh đậm. |

<a id="qlnn-bn-mh03-chuc-nang"></a>
##### 4.3.2.31.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Khi người dùng click menu `Tra cứu thông tin`, Hệ thống chọn tab đầu tiên người dùng được phân quyền, đặt bộ lọc theo giá trị mặc định và hiển thị mọi bản ghi theo [Quy tắc chung số 1 - Nguồn dữ liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt01), sắp xếp theo `Thời điểm đăng ký` giảm dần. Khi mở từ MH01 hoặc MH02, Hệ thống làm theo [Quy tắc chung số 7 - Xem danh sách hồ sơ của một số liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt07). |
| 1a | Chuyển tab loại tài sản | Tab | Khi người dùng click một tab khác tab đang chọn, Hệ thống chuyển sang chức năng Tra cứu thông tin của loại tài sản đó theo [Quy tắc chung số 12 - Menu và tab loại tài sản - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt12): đổi dòng tên Use case, nhãn và placeholder của các trường đổi theo loại tài sản, đặt bộ lọc về giá trị mặc định và hiển thị mọi bản ghi như khi mở màn hình. Dải mở từ báo cáo (nếu có) được ẩn. |
| 2 | Tìm kiếm | Button | Nút chính, có biểu tượng kính lúp.<br>**TH1 - Dữ liệu sai định dạng:** ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật. Hệ thống hiển thị `"Ngày không đúng định dạng dd/mm/yyyy."` dạng Inline dưới ô đó. Không cập nhật lưới.<br>**TH2 - Ngày sau ngày hiện tại:** `Thời điểm đăng ký đến ngày` sau ngày hiện tại. Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô đó. Không cập nhật lưới.<br>**TH3 - Khoảng ngày không hợp lệ:** cả hai ô ngày có giá trị và ô từ ngày sau ô đến ngày. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Thời điểm đăng ký từ ngày`. Không cập nhật lưới.<br>**TH4 - Không có dữ liệu trả về:** Hệ thống hiển thị lưới theo [Quy tắc chung số 8 - Không có dữ liệu - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-qt08) và hiển thị [MSG-INF-SYS-001] dạng Toast.<br>**TH Hợp lệ:** Hệ thống bỏ lỗi Inline của các ô ngày, lọc bản ghi thỏa đồng thời mọi trường lọc có giá trị, sắp xếp theo `Thời điểm đăng ký` giảm dần, lưới về trang 1 và cập nhật dòng `Tổng số`. |
| 3 | Xóa bộ lọc | Button | Nút phụ, có biểu tượng phễu gạch chéo. Hệ thống xóa trắng các ô nhập và ô ngày, đặt các ô chọn về `Tất cả`, bỏ lỗi Inline, rồi hiển thị lại mọi bản ghi như khi mở màn hình. Dải mở từ báo cáo (nếu có) vẫn giữ để người dùng quay lại báo cáo. |
| 4 | Quay lại báo cáo | Button | Nút trong dải mở từ báo cáo. Hệ thống ẩn dải và hiển thị lại MH01 hoặc MH02 với bộ lọc và kết quả như trước khi người dùng click số liệu. |
| 5 | Sắp xếp và phân trang | Link, Combobox | Người dùng click tiêu đề cột có biểu tượng sắp xếp, đổi `Số dòng hiển thị` hoặc click nút trang. Hệ thống vẽ lại lưới; khi đổi `Số dòng hiển thị`, lưới về trang 1. |
| 6 | Xem chi tiết hồ sơ | Click dòng | Người dùng click một dòng của lưới. Hệ thống mở [MH04 - Màn hình Xem chi tiết hồ sơ - Quản lý nhà nước về ĐKBPBĐ Bộ/Ngành khác - Module Biện pháp bảo đảm (Website Quản trị)](#qlnn-bn-mh04) của bản ghi đó. |
| 7 | Kết xuất Excel | Button | Nút viền xanh lá, có biểu tượng tệp Excel, theo [BR-EXP-040].<br>**TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast, không tạo tệp.<br>**TH Hợp lệ:** Hệ thống hiển thị màn chờ `Đang kết xuất tệp Excel`, tạo tệp gồm tiêu đề, thời điểm kết xuất và mọi bản ghi của kết quả tìm kiếm hiện tại (không phân trang, đúng thứ tự đang sắp xếp). Các cột gồm `STT`, số của bản ghi, số của lần đăng ký đầu, `Loại đăng ký`, `Thời điểm đăng ký`, `Cơ quan đăng ký`, đủ tên mọi bên bảo đảm, mọi bên nhận bảo đảm và mọi tài sản (nối bằng `; `), `Tình trạng hồ sơ`, `Ngày nhận`. Tên tệp `Tra_cuu_BPBD_<Mã loại tài sản>_<ddmmyyyy của ngày hiện tại>.xlsx`. Kết xuất xong, Hệ thống hiển thị [MSG-SUC-SYS-005] dạng Toast. |

---

<a id="qlnn-bn-mh04"></a>
#### 4.3.2.31.5. MH04 - Màn hình Xem chi tiết hồ sơ

##### 4.3.2.31.5.1. Màn hình

![MH04 - Màn hình Xem chi tiết hồ sơ](images/QLNN_BPBD_BN_MH04_Chi_tiet_ho_so.png)

*Ảnh minh họa một bản ghi Đăng ký thay đổi của biện pháp bảo đảm bằng tàu biển.*

<a id="qlnn-bn-mh04-mo-ta"></a>
##### 4.3.2.31.5.2. Mô tả thông tin trên màn hình

\- MH04 chỉ để xem. Nội dung các khối lấy theo [MH03 - Màn hình Xem chi tiết hồ sơ đã nhận - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh03). Khác màn hình đó: MH04 không có nút sửa, hủy bản ghi và không hiển thị nguồn nhận, mã lô, trạng thái bản ghi.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Mẫu: `Chi tiết hồ sơ <số của bản ghi>`.<br>- Dòng dưới: `Biện pháp bảo đảm bằng <tên loại tài sản> - dữ liệu do <cơ quan đăng ký> gửi`. |
| **I. Khối Thông tin đăng ký** | - | - | - | Control UI: Section.<br>- Các trường xếp trên lưới 04 cột. Góc phải đầu khối có hai nhãn màu: loại đăng ký và tình trạng hồ sơ, màu như lưới của MH03. |
| Loại tài sản | String(255) | - | Hệ thống tự sinh | Control UI: Label. |
| Cơ quan đăng ký | String(255) | - | Hệ thống tự sinh | Control UI: Label. |
| Loại đăng ký | String(50) | - | Hệ thống tự sinh | Control UI: Label. |
| Số đăng ký | String(50) | - | Hệ thống tự sinh | Control UI: Label. Nhãn theo loại tài sản như cột `Số đăng ký` của MH03. |
| Số của lần đăng ký đầu | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chỉ hiển thị với bản ghi khác `Đăng ký lần đầu`. Nhãn `Số hồ sơ đăng ký thế chấp lần đầu` với quyền sử dụng đất, `Số Giấy chứng nhận đăng ký biện pháp bảo đảm đã cấp` với các loại còn lại. |
| Thời điểm đăng ký | Datetime | - | Hệ thống tự sinh | Control UI: Label. |
| Ngày nhận vào hệ thống | Datetime | - | Hệ thống tự sinh | Control UI: Label. |
| Nội dung thay đổi | String(2000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chỉ hiển thị với bản ghi `Đăng ký thay đổi` hoặc `Sửa chữa sai sót`. Chiếm cả chiều rộng khối. |
| Căn cứ xóa đăng ký | String(500) | - | Hệ thống tự sinh | Control UI: Label. Chỉ hiển thị với bản ghi `Xóa đăng ký`. |
| **II. Khối Bên bảo đảm** | - | - | - | Control UI: Section.<br>- Góc phải đầu khối ghi `<n> chủ thể`.<br>- Bảng gồm `STT`, `Loại chủ thể`, `Tên chủ thể` (in đậm), `Loại giấy tờ xác định tư cách pháp lý`, `Số giấy tờ`, `Địa chỉ`. |
| **III. Khối Bên nhận bảo đảm** | - | - | - | Control UI: Section. Giống khối Bên bảo đảm. |
| **IV. Khối Tài sản bảo đảm** | - | - | - | Control UI: Section.<br>- Góc phải đầu khối ghi `<n> tài sản`.<br>- Bảng có cột `STT`, các cột thông tin tài sản theo loại tài sản và cột `Tình trạng tài sản` (`Đang bảo đảm` xanh lá hoặc `Đã giải chấp` xám, theo [BR-NDL-006]):<br>+ Quyền sử dụng đất: `Loại tài sản`, `Thửa đất số`, `Tờ bản đồ số`, `Địa chỉ thửa đất`, `Số phát hành Giấy chứng nhận`.<br>+ Tàu bay: `Số hiệu đăng ký`, `Loại tàu bay`, `Kiểu tàu bay`, `Nhà sản xuất`, `Số xuất xưởng tàu bay`.<br>+ Tàu biển: `Tên tàu`, `Loại tàu`, `Số IMO`, `Hô hiệu`, `Số đăng ký tàu biển`.<br>+ Chứng khoán: `Mã chứng khoán`, `Tên tổ chức phát hành`, `Loại chứng khoán`, `Số lượng`, `Số tài khoản lưu ký`, `Thành viên lưu ký`. |
| **V. Khối Các lần đăng ký của hồ sơ** | - | - | - | Control UI: Section.<br>- Góc phải đầu khối ghi `<n> lần đăng ký`.<br>- Bảng gồm `STT`, `Số đăng ký`, `Loại đăng ký`, `Thời điểm đăng ký`, `Ngày nhận`, mọi bản ghi `Hiệu lực` của hồ sơ theo `Thời điểm đăng ký` tăng dần.<br>- Dòng của bản ghi đang xem có nền vàng nhạt. |
| Thanh nút | - | - | - | Control UI: Section.<br>- Cố định ở đáy màn hình khi cuộn. Bên phải có nút `Đóng`. |

<a id="qlnn-bn-mh04-chuc-nang"></a>
##### 4.3.2.31.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem lần đăng ký khác | Click dòng | Người dùng click một dòng của khối Các lần đăng ký của hồ sơ. Hệ thống hiển thị lại MH04 với bản ghi của dòng đó. |
| 2 | Đóng | Button | Nút phụ, có biểu tượng dấu `x`. Hệ thống đóng MH04 và hiển thị lại MH03 với bộ lọc, trang và thứ tự sắp xếp như trước khi mở chi tiết. |
