### 4.3.2.37. UC277_UC279_UC287_UC289 - Báo cáo quản lý Biện pháp bảo đảm (bổ sung)

#### 4.3.2.37.1. Mục đích

\- Cho phép người dùng được phân quyền lập, xem, kết xuất và in 06 báo cáo quản lý về chỉnh lý, hủy, khôi phục đăng ký, hồ sơ bị ngăn chặn và hồ sơ chuyển tiếp theo kỳ báo cáo và các tham số lọc.

\- Tài liệu này bổ sung cho [Báo cáo quản lý Biện pháp bảo đảm - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md). Bố cục màn hình, khối bộ lọc, biểu báo cáo và các chức năng dùng chung giống tài liệu đó.

\- Mỗi báo cáo là một menu con của nhóm menu `Biện pháp bảo đảm > Báo cáo quản lý` trên Website Quản trị và được đặc tả là một màn hình trong tài liệu này:

+ MH01 (UC277, WebAdmin-118): [MH01 - Báo cáo tình hình chỉnh lý thông tin đăng ký - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-mh01).
+ MH02 (UC278, WebAdmin-119): [MH02 - Báo cáo tình hình hủy thông tin đăng ký - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-mh02).
+ MH03 (UC279, WebAdmin-120): [MH03 - Báo cáo tình hình khôi phục đăng ký đã hủy - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-mh03).
+ MH04 (UC287, WebAdmin-128): [MH04 - Báo cáo thống kê hồ sơ bị ngăn chặn - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-mh04).
+ MH05 (UC288, WebAdmin-129): [MH05 - Báo cáo thống kê về hồ sơ nhận chuyển tiếp - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-mh05).
+ MH06 (UC289, WebAdmin-130): [MH06 - Báo cáo thống kê về hồ sơ chuyển tiếp - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-mh06).

\- Các báo cáo có hai kiểu:

+ Báo cáo thống kê (MH01, MH02, MH03, MH05): bảng số liệu đếm theo nhóm. Mỗi dòng là một giá trị của chiều người dùng chọn tại trường `Thống kê theo`, dòng cuối là `Tổng cộng`.
+ Báo cáo danh sách (MH04, MH06): bảng liệt kê từng hồ sơ, có phân trang.

\- Báo cáo quản lý phục vụ theo dõi, điều hành; không thay thế biểu mẫu báo cáo theo quy định pháp luật.

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền truy cập menu của báo cáo tương ứng trong nhóm menu `Biện pháp bảo đảm > Báo cáo quản lý`.

*c. Quy tắc chung*

<a id="bcqlb-qt01"></a>
1. **Quy tắc dùng chung với báo cáo quản lý:** Các màn hình trong tài liệu này áp dụng các quy tắc chung của [Báo cáo quản lý Biện pháp bảo đảm - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md):
   - [Quy tắc chung số 1 - Phạm vi dữ liệu - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt01).
   - [Quy tắc chung số 2 - Kỳ báo cáo và mốc ngày - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt02).
   - [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt03).
   - [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt04).
   - [Quy tắc chung số 6 - Định dạng hiển thị - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt06).
   - [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt07), áp dụng cho MH04 và MH06 của tài liệu này.
   - [Quy tắc chung số 8 - Không có dữ liệu - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt08).
   - [Quy tắc chung số 9 - Kết xuất và In - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt09).
   - [Quy tắc chung số 10 - Tham số không hợp lệ - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt10).
   - [Quy tắc chung số 5 - Nhóm kết quả giải quyết - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt05) chỉ áp dụng cho MH05. MH01, MH02 và MH03 dùng quy tắc số 2 dưới đây.

<a id="bcqlb-qt02"></a>
2. **Nhóm kết quả xử lý của đề nghị:** Áp dụng cho MH01, MH02, MH03. Đề nghị chỉnh lý, hủy, khôi phục là đề nghị do cán bộ lập tại [MH02 - Màn hình Lập đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh02). Hệ thống xếp mỗi đề nghị vào một trong ba nhóm theo trạng thái tại thời điểm lập báo cáo:
   - Nhóm đã hoàn thành (`Đã chỉnh lý` ở MH01, `Đã hủy` ở MH02, `Đã khôi phục` ở MH03): đề nghị ở trạng thái `Hoàn thành`.
   - `Bị từ chối đề nghị`: đề nghị ở trạng thái `Bị từ chối đề nghị`, tức Lãnh đạo không duyệt đề nghị.
   - `Đang xử lý`: đề nghị ở một trong các trạng thái `Chờ duyệt đề nghị`, `Chờ thực hiện`, `Chờ ký số`, `Bị trả lại`.
   - Mốc ngày của ba báo cáo là `Thời điểm gửi đề nghị`: thời điểm cán bộ lập đề nghị gửi đề nghị lần đầu cho Lãnh đạo duyệt. Đề nghị bị từ chối rồi gửi lại vẫn tính theo lần gửi đầu và chỉ đếm một lần.

<a id="bcqlb-qt03"></a>
3. **Hồ sơ gốc của đề nghị:** Loại tài sản và Đơn vị giải quyết của đề nghị chỉnh lý, hủy, khôi phục lấy theo hồ sơ đăng ký mà đề nghị tác động tới:
   - Chỉnh lý: phiên bản đăng ký có sai sót.
   - Hủy: hồ sơ đăng ký lần đầu bị hủy.
   - Khôi phục: hồ sơ đăng ký lần đầu đã bị hủy trước đó.

---

<a id="bcqlb-mh01"></a>
#### 4.3.2.37.2. MH01 - Báo cáo tình hình chỉnh lý thông tin đăng ký

##### 4.3.2.37.2.1. Màn hình

![MH01 - Báo cáo tình hình chỉnh lý thông tin đăng ký](images/BCQLB_MH01_Chinh_ly_thong_tin.png)

<a id="bcqlb-mh01-mo-ta"></a>
##### 4.3.2.37.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Mốc ngày của báo cáo này là `Thời điểm gửi đề nghị` theo [Quy tắc chung số 2 - Nhóm kết quả xử lý của đề nghị - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-qt02). |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại đăng ký`<br>+ `Kết quả xử lý`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Lọc theo Trung tâm đã giải quyết hồ sơ gốc của đề nghị theo [Quy tắc chung số 3 - Hồ sơ gốc của đề nghị - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-qt03). |
| Loại đăng ký | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đăng ký lần đầu`<br>+ `Đăng ký thay đổi`<br>+ `Thông báo xử lý tài sản bảo đảm lần đầu`<br>+ `Thay đổi thông báo xử lý tài sản bảo đảm`<br>- Lọc theo loại đăng ký của phiên bản có sai sót, đúng giá trị tại trường `Loại đăng ký` của [MH01 - Màn hình Danh sách đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh01). |
| Kết quả xử lý | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã chỉnh lý`<br>+ `Đang xử lý`<br>+ `Bị từ chối đề nghị`<br>- Lọc theo nhóm kết quả của đề nghị tại thời điểm lập báo cáo, theo [Quy tắc chung số 2 - Nhóm kết quả xử lý của đề nghị - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-qt02). |
| Loại tài sản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các giá trị của [Loại tài sản bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-07) [DM_07], theo thứ tự của danh mục.<br>- Lọc theo loại tài sản của hồ sơ gốc. Hồ sơ có nhiều tài sản được lọc ra khi có ít nhất 01 tài sản thuộc loại đã chọn. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01 của Báo cáo quản lý. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO TÌNH HÌNH CHỈNH LÝ THÔNG TIN ĐĂNG KÝ` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Đề nghị` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo loại đăng ký của phiên bản sai sót`; `Kết quả xử lý tại thời điểm lập báo cáo`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`. |
| (3) Tổng số đề nghị chỉnh lý | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có loại đề nghị `Chỉnh lý thông tin sai sót`, thỏa điều kiện lọc và có mốc ngày trong kỳ. |
| (4) Lần đầu (nhóm `Theo loại đăng ký của phiên bản sai sót`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có loại đăng ký `Đăng ký lần đầu`. |
| (5) Thay đổi (nhóm `Theo loại đăng ký của phiên bản sai sót`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có loại đăng ký `Đăng ký thay đổi`. |
| (6) TB xử lý TSBĐ lần đầu (nhóm `Theo loại đăng ký của phiên bản sai sót`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có loại đăng ký `Thông báo xử lý tài sản bảo đảm lần đầu`. |
| (7) Thay đổi TB xử lý TSBĐ (nhóm `Theo loại đăng ký của phiên bản sai sót`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có loại đăng ký `Thay đổi thông báo xử lý tài sản bảo đảm`. |
| (8) Đã chỉnh lý (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Đã chỉnh lý`. |
| (9) Đang xử lý (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Đang xử lý`. |
| (10) Bị từ chối đề nghị (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Bị từ chối đề nghị`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt04). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo Thời điểm gửi đề nghị trong kỳ báo cáo và các tham số đã chọn.`<br>- Các câu công thức, mỗi câu một dòng: `(3) = (4) + (5) + (6) + (7).` và `(3) = (8) + (9) + (10).`<br>- `Chỉ tính chỉnh lý thông tin có sai sót do lỗi của cơ quan đăng ký (Điều 19 Nghị định 99/2022/NĐ-CP). Sai sót do lỗi của người yêu cầu đăng ký được sửa bằng đăng ký thay đổi, không thuộc báo cáo này.`<br>- `Đang xử lý: đề nghị ở trạng thái Chờ duyệt đề nghị, Chờ thực hiện, Chờ ký số hoặc Bị trả lại.` |

<a id="bcqlb-mh01-chuc-nang"></a>
##### 4.3.2.37.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01 của Báo cáo quản lý. Tiền tố tên tệp là `BC_Chinh_ly_thong_tin`. |

---

<a id="bcqlb-mh02"></a>
#### 4.3.2.37.3. MH02 - Báo cáo tình hình hủy thông tin đăng ký

##### 4.3.2.37.3.1. Màn hình

![MH02 - Báo cáo tình hình hủy thông tin đăng ký](images/BCQLB_MH02_Huy_dang_ky.png)

<a id="bcqlb-mh02-mo-ta"></a>
##### 4.3.2.37.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Mốc ngày của báo cáo này là `Thời điểm gửi đề nghị` theo [Quy tắc chung số 2 - Nhóm kết quả xử lý của đề nghị - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-qt02). |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Hình thức hủy`<br>+ `Căn cứ hủy`<br>+ `Kết quả xử lý`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của tài liệu này. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo tình hình chỉnh lý thông tin đăng ký - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-mh01-mo-ta). |
| Hình thức hủy | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Hủy đăng ký (Toàn phần)`<br>+ `Hủy đăng ký (Một phần)`<br>- Lọc theo loại đề nghị của đề nghị hủy. |
| Căn cứ hủy | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Bản án, quyết định của Tòa án có hiệu lực pháp luật`<br>+ `Thuộc trường hợp từ chối đăng ký`<br>+ `Xử lý đăng ký trùng lặp`<br>- Ba giá trị theo ba căn cứ hủy đăng ký tại khoản 1 Điều 21 Nghị định 99/2022/NĐ-CP.<br>- Lọc theo căn cứ hủy ghi trên đề nghị hủy. |
| Kết quả xử lý | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã hủy`<br>+ `Đang xử lý`<br>+ `Bị từ chối đề nghị`<br>- Lọc theo nhóm kết quả của đề nghị tại thời điểm lập báo cáo, theo [Quy tắc chung số 2 - Nhóm kết quả xử lý của đề nghị - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-qt02). |
| Loại tài sản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giống trường cùng tên tại MH01 của tài liệu này. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của tài liệu này. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO TÌNH HÌNH HỦY THÔNG TIN ĐĂNG KÝ` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Đề nghị` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo hình thức hủy`; `Theo căn cứ hủy`; `Kết quả xử lý tại thời điểm lập báo cáo`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`. |
| (3) Tổng số đề nghị hủy | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có loại đề nghị `Hủy đăng ký (Toàn phần)` hoặc `Hủy đăng ký (Một phần)`, thỏa điều kiện lọc và có mốc ngày trong kỳ. |
| (4) Toàn phần (nhóm `Theo hình thức hủy`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị `Hủy đăng ký (Toàn phần)`. |
| (5) Một phần (nhóm `Theo hình thức hủy`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị `Hủy đăng ký (Một phần)`. |
| (6) Bản án, quyết định của Tòa án (nhóm `Theo căn cứ hủy`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có căn cứ hủy `Bản án, quyết định của Tòa án có hiệu lực pháp luật`. |
| (7) Thuộc trường hợp từ chối ĐK (nhóm `Theo căn cứ hủy`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có căn cứ hủy `Thuộc trường hợp từ chối đăng ký`. |
| (8) Đăng ký trùng lặp (nhóm `Theo căn cứ hủy`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có căn cứ hủy `Xử lý đăng ký trùng lặp`. |
| (9) Đã hủy (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Đã hủy`. |
| (10) Đang xử lý (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Đang xử lý`. |
| (11) Bị từ chối đề nghị (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Bị từ chối đề nghị`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Giống dòng cùng tên tại MH01 của tài liệu này. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo Thời điểm gửi đề nghị trong kỳ báo cáo và các tham số đã chọn.`<br>- Các câu công thức, mỗi câu một dòng: `(3) = (4) + (5).`, `(3) = (6) + (7) + (8).` và `(3) = (9) + (10) + (11).`<br>- `Căn cứ hủy theo khoản 1 Điều 21 Nghị định 99/2022/NĐ-CP: (a) bản án, quyết định của Tòa án; (b) thuộc trường hợp từ chối đăng ký tại điểm a hoặc điểm h khoản 1 Điều 15; (c) xử lý đăng ký trùng lặp theo Điều 49.`<br>- `Đang xử lý: đề nghị ở trạng thái Chờ duyệt đề nghị, Chờ thực hiện, Chờ ký số hoặc Bị trả lại.` |

<a id="bcqlb-mh02-chuc-nang"></a>
##### 4.3.2.37.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01 của Báo cáo quản lý. Tiền tố tên tệp là `BC_Huy_dang_ky`. |

---

<a id="bcqlb-mh03"></a>
#### 4.3.2.37.4. MH03 - Báo cáo tình hình khôi phục đăng ký đã hủy

##### 4.3.2.37.4.1. Màn hình

![MH03 - Báo cáo tình hình khôi phục đăng ký đã hủy](images/BCQLB_MH03_Khoi_phuc_dang_ky.png)

<a id="bcqlb-mh03-mo-ta"></a>
##### 4.3.2.37.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Mốc ngày của báo cáo này là `Thời điểm gửi đề nghị` theo [Quy tắc chung số 2 - Nhóm kết quả xử lý của đề nghị - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-qt02). |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Căn cứ khôi phục`<br>+ `Hình thức hủy trước đây`<br>+ `Kết quả xử lý`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của tài liệu này. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo tình hình chỉnh lý thông tin đăng ký - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-mh01-mo-ta). |
| Căn cứ khôi phục | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Bản án, quyết định của Tòa án có hiệu lực pháp luật`<br>+ `Quyết định của cơ quan khác có thẩm quyền`<br>- Hai giá trị theo căn cứ khôi phục đăng ký đã hủy tại khoản 3 Điều 21 Nghị định 99/2022/NĐ-CP.<br>- Lọc theo căn cứ khôi phục ghi trên đề nghị khôi phục. |
| Hình thức hủy trước đây | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Hủy đăng ký (Toàn phần)`<br>+ `Hủy đăng ký (Một phần)`<br>- Lọc theo loại đề nghị của lần hủy mà đề nghị khôi phục nhắm tới. |
| Kết quả xử lý | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã khôi phục`<br>+ `Đang xử lý`<br>+ `Bị từ chối đề nghị`<br>- Lọc theo nhóm kết quả của đề nghị tại thời điểm lập báo cáo, theo [Quy tắc chung số 2 - Nhóm kết quả xử lý của đề nghị - Báo cáo quản lý bổ sung - Module Biện pháp bảo đảm (Website Quản trị)](#bcqlb-qt02). |
| Loại tài sản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giống trường cùng tên tại MH01 của tài liệu này. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của tài liệu này. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO TÌNH HÌNH KHÔI PHỤC ĐĂNG KÝ ĐÃ HỦY` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Đề nghị` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo căn cứ khôi phục`; `Theo hình thức hủy trước đây`; `Kết quả xử lý tại thời điểm lập báo cáo`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`. |
| (3) Tổng số đề nghị khôi phục | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có loại đề nghị `Khôi phục hủy đăng ký`, thỏa điều kiện lọc và có mốc ngày trong kỳ. |
| (4) Bản án, quyết định của Tòa án (nhóm `Theo căn cứ khôi phục`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có căn cứ khôi phục `Bản án, quyết định của Tòa án có hiệu lực pháp luật`. |
| (5) Quyết định của cơ quan khác (nhóm `Theo căn cứ khôi phục`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị có căn cứ khôi phục `Quyết định của cơ quan khác có thẩm quyền`. |
| (6) Đã hủy toàn phần (nhóm `Theo hình thức hủy trước đây`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị khôi phục lần hủy `Hủy đăng ký (Toàn phần)`. |
| (7) Đã hủy một phần (nhóm `Theo hình thức hủy trước đây`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị khôi phục lần hủy `Hủy đăng ký (Một phần)`. |
| (8) Đã khôi phục (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Đã khôi phục`. |
| (9) Đang xử lý (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Đang xử lý`. |
| (10) Bị từ chối đề nghị (nhóm `Kết quả xử lý tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số đề nghị thuộc nhóm `Bị từ chối đề nghị`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Giống dòng cùng tên tại MH01 của tài liệu này. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo Thời điểm gửi đề nghị trong kỳ báo cáo và các tham số đã chọn.`<br>- Các câu công thức, mỗi câu một dòng: `(3) = (4) + (5).`, `(3) = (6) + (7).` và `(3) = (8) + (9) + (10).`<br>- `Khôi phục theo khoản 3 Điều 21 Nghị định 99/2022/NĐ-CP. Đăng ký được khôi phục giữ nguyên thời điểm có hiệu lực và thời hạn có hiệu lực trước khi bị hủy (điểm e khoản 1 Điều 6).`<br>- `Đang xử lý: đề nghị ở trạng thái Chờ duyệt đề nghị, Chờ thực hiện, Chờ ký số hoặc Bị trả lại.` |

<a id="bcqlb-mh03-chuc-nang"></a>
##### 4.3.2.37.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01 của Báo cáo quản lý. Tiền tố tên tệp là `BC_Khoi_phuc_dang_ky`. |

---

<a id="bcqlb-mh04"></a>
#### 4.3.2.37.5. MH04 - Báo cáo thống kê hồ sơ bị ngăn chặn

##### 4.3.2.37.5.1. Màn hình

![MH04 - Báo cáo thống kê hồ sơ bị ngăn chặn](images/BCQLB_MH04_Ho_so_bi_ngan_chan.png)

<a id="bcqlb-mh04-mo-ta"></a>
##### 4.3.2.37.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Mốc ngày của báo cáo này là `Ngày bắt đầu ngăn chặn`: ngày Hệ thống ghi thông tin ngăn chặn vào hồ sơ đăng ký theo văn bản yêu cầu tạm dừng, dừng hoặc không thực hiện đăng ký của cơ quan có thẩm quyền. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Từ khóa | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Số đăng ký, bên bảo đảm, số văn bản, số khung...`.<br>- Tìm gần đúng, không phân biệt hoa thường, tự bỏ khoảng trắng thừa ở đầu và cuối, theo các trường: Số đăng ký lần đầu; Tên, số giấy tờ của bên bảo đảm; Tên bên nhận bảo đảm; Số văn bản yêu cầu; Số khung.<br>- Khi con trỏ đang ở ô này và người dùng gõ phím `Enter`, Hệ thống thực hiện chức năng `Xem báo cáo`. |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của tài liệu này. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Lọc theo Trung tâm đã giải quyết hồ sơ đăng ký lần đầu bị ngăn chặn. |
| Loại yêu cầu | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tạm dừng đăng ký`<br>+ `Dừng đăng ký`<br>+ `Không thực hiện đăng ký`<br>- Giá trị giống trường `Loại yêu cầu` tại [MH04 - Báo cáo đăng ký yêu cầu tạm dừng, dừng, không thực hiện đăng ký - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh04-mo-ta).<br>- Lọc theo loại yêu cầu ghi trên văn bản yêu cầu đã ngăn chặn hồ sơ. |
| Cơ quan yêu cầu | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tòa án`<br>+ `Cơ quan thi hành án dân sự`<br>+ `Cơ quan điều tra`<br>+ `Cơ quan có thẩm quyền khác`<br>- Giá trị giống trường `Cơ quan yêu cầu` tại MH04 của Báo cáo quản lý.<br>- Lọc theo loại cơ quan ban hành văn bản yêu cầu. |
| Tình trạng ngăn chặn | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đang ngăn chặn`<br>+ `Đã chấm dứt ngăn chặn`<br>- Tình trạng xác định tại thời điểm lập báo cáo. `Đã chấm dứt ngăn chặn` là hồ sơ mà cơ quan có thẩm quyền đã có văn bản hủy bỏ yêu cầu. |
| Loại tài sản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giống trường cùng tên tại MH01 của tài liệu này, lọc theo loại tài sản của hồ sơ bị ngăn chặn. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của Báo cáo quản lý: phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01 của Báo cáo quản lý. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ HỒ SƠ BỊ NGĂN CHẶN` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Tổng số | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: bên trái, ngang hàng với `Đơn vị tính`.<br>- Hiển thị `Tổng số: n hồ sơ`, n là số bản ghi thỏa điều kiện. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng danh sách | Data grid | - | - | Control UI: Data grid.<br>- Mỗi dòng là một lần ngăn chặn một hồ sơ đăng ký. Một văn bản yêu cầu ngăn chặn nhiều hồ sơ thì mỗi hồ sơ là một dòng.<br>- Hàng tiêu đề gồm cột (1) `STT` và các cột ở các dòng dưới; dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`….<br>- Sắp xếp mặc định: Ngày bắt đầu ngăn chặn giảm dần (mới nhất lên đầu).<br>- Phân trang theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt07). |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| (2) Số đăng ký lần đầu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số đăng ký của hồ sơ đăng ký lần đầu bị ngăn chặn, in đậm. |
| (3) Bên bảo đảm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên bên bảo đảm thứ nhất. Dòng dưới là `MST <mã số thuế>` với tổ chức hoặc `CCCD <số định danh cá nhân>` với cá nhân. |
| (4) Bên nhận bảo đảm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên bên nhận bảo đảm thứ nhất. |
| (5) Loại tài sản | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Các loại tài sản của hồ sơ theo [DM_07], ngăn cách bằng `; `. |
| (6) Số khung | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số khung của phương tiện. Hồ sơ không có số khung thì hiển thị `—`. |
| (7) Văn bản yêu cầu | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là `Số <số văn bản> ngày <dd/mm/yyyy>`. Dòng dưới là tên cơ quan ban hành văn bản. |
| (8) Loại yêu cầu | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Loại yêu cầu ghi trên văn bản: `Tạm dừng đăng ký`, `Dừng đăng ký` hoặc `Không thực hiện đăng ký`. |
| (9) Ngày bắt đầu ngăn chặn | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. |
| (10) Tình trạng | String(100) | - | Theo bản ghi | Control UI: Label.<br>- `Đang ngăn chặn` hiển thị in đậm, màu đỏ.<br>- `Đã chấm dứt` hiển thị kèm dòng dưới `ngày <dd/mm/yyyy>` là ngày Hệ thống ghi việc chấm dứt ngăn chặn. |
| (11) Đơn vị giải quyết | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên Trung tâm đã giải quyết hồ sơ đăng ký lần đầu theo [DM_08]. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo Ngày bắt đầu ngăn chặn trong kỳ báo cáo và các tham số đã chọn.`<br>- `Hồ sơ bị ngăn chặn: hồ sơ đăng ký đã hoàn thành được ghi thông tin ngăn chặn theo văn bản yêu cầu tạm dừng, dừng hoặc không thực hiện đăng ký của cơ quan có thẩm quyền (điểm i khoản 1 Điều 15 Nghị định 99/2022/NĐ-CP). Một văn bản có thể ngăn chặn nhiều hồ sơ.`<br>- `Đã chấm dứt ngăn chặn: cơ quan có thẩm quyền đã có văn bản hủy bỏ yêu cầu tại thời điểm lập báo cáo.` |

<a id="bcqlb-mh04-chuc-nang"></a>
##### 4.3.2.37.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01 của Báo cáo quản lý. Tiền tố tên tệp là `BC_HS_bi_ngan_chan`. |
| 3 | Phân trang | Pagination | Giống chức năng cùng tên tại [MH16 - Báo cáo thống kê danh sách hồ sơ đã xóa - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh16-chuc-nang). |

---

<a id="bcqlb-mh05"></a>
#### 4.3.2.37.6. MH05 - Báo cáo thống kê về hồ sơ nhận chuyển tiếp

##### 4.3.2.37.6.1. Màn hình

![MH05 - Báo cáo thống kê về hồ sơ nhận chuyển tiếp](images/BCQLB_MH05_Ho_so_nhan_chuyen_tiep.png)

<a id="bcqlb-mh05-mo-ta"></a>
##### 4.3.2.37.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Mốc ngày của báo cáo này là `Thời điểm tiếp nhận hồ sơ nhận chuyển tiếp`: thời điểm Hệ thống tiếp nhận hồ sơ đăng ký nhận chuyển tiếp biện pháp bảo đảm bằng chứng khoán. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Tài sản nhận chuyển tiếp`<br>+ `Loại biện pháp bảo đảm`<br>+ `Kết quả giải quyết`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của tài liệu này. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Lọc theo Trung tâm tiếp nhận hồ sơ nhận chuyển tiếp. |
| Tài sản nhận chuyển tiếp | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`<br>+ `Cổ tức, quyền tài sản phát sinh từ chứng khoán`<br>- Lọc theo tài sản ghi trên hồ sơ nhận chuyển tiếp. |
| Loại biện pháp bảo đảm | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thế chấp tài sản`<br>+ `Cầm cố tài sản`<br>- Tên giá trị theo [Loại biện pháp bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-02) [DM_02].<br>- Lọc theo loại biện pháp bảo đảm của hồ sơ nhận chuyển tiếp. |
| Kết quả giải quyết | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã đăng ký`<br>+ `Bị từ chối`<br>+ `Đang giải quyết`<br>- Lọc theo nhóm kết quả của hồ sơ tại thời điểm lập báo cáo, cách xếp nhóm theo [Quy tắc chung số 5 - Nhóm kết quả giải quyết - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt05). |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của tài liệu này. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ VỀ HỒ SƠ NHẬN CHUYỂN TIẾP` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo tài sản nhận chuyển tiếp`; `Theo loại biện pháp bảo đảm`; `Kết quả giải quyết`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`. |
| (3) Tổng số hồ sơ nhận chuyển tiếp | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ nhận chuyển tiếp thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Chứng khoán (nhóm `Theo tài sản nhận chuyển tiếp`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có tài sản `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`. |
| (5) Cổ tức, quyền tài sản phát sinh (nhóm `Theo tài sản nhận chuyển tiếp`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có tài sản `Cổ tức, quyền tài sản phát sinh từ chứng khoán`. |
| (6) Thế chấp (nhóm `Theo loại biện pháp bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại biện pháp `Thế chấp tài sản`. |
| (7) Cầm cố (nhóm `Theo loại biện pháp bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại biện pháp `Cầm cố tài sản`. |
| (8) Đã đăng ký (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Đã đăng ký`. |
| (9) Bị từ chối (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Bị từ chối`. |
| (10) Đang giải quyết (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Đang giải quyết`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Giống dòng cùng tên tại MH01 của tài liệu này. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo Thời điểm tiếp nhận hồ sơ nhận chuyển tiếp trong kỳ báo cáo và các tham số đã chọn.`<br>- Các câu công thức, mỗi câu một dòng: `(3) = (4) + (5).`, `(3) = (6) + (7).` và `(3) = (8) + (9) + (10).`<br>- `Hồ sơ nhận chuyển tiếp: biện pháp bảo đảm đã đăng ký tại Tổng công ty Lưu ký và Bù trừ chứng khoán Việt Nam, nay chứng khoán trở thành chứng khoán không đăng ký tập trung và được đăng ký tại Trung tâm (điểm b khoản 2 Điều 6 Nghị định 99/2022/NĐ-CP). Hiệu lực đối kháng với người thứ ba của đăng ký ban đầu không chấm dứt.` |

<a id="bcqlb-mh05-chuc-nang"></a>
##### 4.3.2.37.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01 của Báo cáo quản lý. Tiền tố tên tệp là `BC_HS_nhan_chuyen_tiep`. |

---

<a id="bcqlb-mh06"></a>
#### 4.3.2.37.7. MH06 - Báo cáo thống kê về hồ sơ chuyển tiếp

##### 4.3.2.37.7.1. Màn hình

![MH06 - Báo cáo thống kê về hồ sơ chuyển tiếp](images/BCQLB_MH06_Ho_so_chuyen_tiep.png)

<a id="bcqlb-mh06-mo-ta"></a>
##### 4.3.2.37.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Mốc ngày của báo cáo này là `Ngày chuyển tiếp`: ngày Trung tâm nhận được kết quả đăng ký chuyển tiếp của cơ quan nhận chuyển tiếp. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý. |
| Từ khóa | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Số đăng ký, bên bảo đảm, bên nhận bảo đảm...`.<br>- Tìm gần đúng, không phân biệt hoa thường, tự bỏ khoảng trắng thừa ở đầu và cuối, theo các trường: Số đăng ký lần đầu; Tên, số giấy tờ của bên bảo đảm; Tên bên nhận bảo đảm.<br>- Khi con trỏ đang ở ô này và người dùng gõ phím `Enter`, Hệ thống thực hiện chức năng `Xem báo cáo`. |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của tài liệu này. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại MH01 của Báo cáo quản lý.<br>- Lọc theo Trung tâm đã giải quyết hồ sơ đăng ký lần đầu được chuyển tiếp. |
| Loại chuyển tiếp | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Chứng khoán chưa đăng ký tập trung trở thành chứng khoán đăng ký tập trung`<br>+ `Thế chấp quyền tài sản phát sinh từ hợp đồng mua bán nhà ở, tài sản khác gắn liền với đất`<br>+ `Cây hằng năm, công trình tạm`<br>- Lọc theo loại chuyển tiếp ghi trên hồ sơ chuyển tiếp. |
| Tình trạng | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã xóa đăng ký tại Trung tâm`<br>+ `Chờ xóa đăng ký`<br>- Tình trạng xác định tại thời điểm lập báo cáo. `Chờ xóa đăng ký` là hồ sơ Trung tâm đã nhận kết quả chuyển tiếp nhưng chưa xóa đăng ký theo khoản 3 Điều 20 Nghị định 99/2022/NĐ-CP. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại MH01 của Báo cáo quản lý: phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01 của Báo cáo quản lý. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ VỀ HỒ SƠ CHUYỂN TIẾP` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Tổng số | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: bên trái, ngang hàng với `Đơn vị tính`.<br>- Hiển thị `Tổng số: n hồ sơ`, n là số bản ghi thỏa điều kiện. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng danh sách | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT` và các cột ở các dòng dưới; dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`….<br>- Sắp xếp mặc định: Ngày chuyển tiếp giảm dần (mới nhất lên đầu).<br>- Phân trang theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-qt07). |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| (2) Số đăng ký lần đầu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số đăng ký của hồ sơ đăng ký lần đầu được chuyển tiếp, in đậm. |
| (3) Ngày đăng ký | Date | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm đăng ký của hồ sơ đăng ký lần đầu, định dạng `dd/mm/yyyy`. |
| (4) Bên bảo đảm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên bên bảo đảm thứ nhất. Dòng dưới là `MST <mã số thuế>` với tổ chức hoặc `CCCD <số định danh cá nhân>` với cá nhân. |
| (5) Bên nhận bảo đảm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên bên nhận bảo đảm thứ nhất. |
| (6) Loại chuyển tiếp | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong ba giá trị của trường `Loại chuyển tiếp`. |
| (7) Cơ quan nhận chuyển tiếp | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên cơ quan đăng ký nhận chuyển tiếp ghi trên hồ sơ, ví dụ `Tổng công ty Lưu ký và Bù trừ chứng khoán Việt Nam` hoặc tên Văn phòng đăng ký đất đai. |
| (8) Ngày chuyển tiếp | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. |
| (9) Tình trạng | String(100) | - | Theo bản ghi | Control UI: Label.<br>- `Chờ xóa đăng ký` hiển thị in đậm, màu cam. |
| (10) Đơn vị giải quyết | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên Trung tâm đã giải quyết hồ sơ đăng ký lần đầu theo [DM_08]. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo Ngày chuyển tiếp trong kỳ báo cáo và các tham số đã chọn.`<br>- `Hồ sơ chuyển tiếp: biện pháp bảo đảm đã đăng ký tại Trung tâm được đăng ký chuyển tiếp tại cơ quan đăng ký khác mà hiệu lực đối kháng với người thứ ba không chấm dứt (điểm a, điểm d khoản 2 Điều 6, Điều 26 Nghị định 99/2022/NĐ-CP). Trung tâm chủ động xóa đăng ký khi nhận được kết quả đăng ký chuyển tiếp (khoản 3 Điều 20).`<br>- `Ngày chuyển tiếp: ngày Trung tâm nhận được kết quả đăng ký chuyển tiếp của cơ quan nhận chuyển tiếp.` |

<a id="bcqlb-mh06-chuc-nang"></a>
##### 4.3.2.37.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01 của Báo cáo quản lý. Tiền tố tên tệp là `BC_HS_chuyen_tiep`. |
| 3 | Phân trang | Pagination | Giống chức năng cùng tên tại [MH16 - Báo cáo thống kê danh sách hồ sơ đã xóa - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_quan_ly_BPBD.md#bcql-bpbd-mh16-chuc-nang). |
