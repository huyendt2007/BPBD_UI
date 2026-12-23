#### 4.3.3.19. UC501-502 - Thông tin đầu mối thực hiện công tác BTNN

##### 4.3.3.19.1. Mục đích

\- Cho phép Sở Tư pháp tự cập nhật thông tin đầu mối thực hiện công tác bồi thường nhà nước (BTNN) của Tỉnh/Thành phố mình; Bộ Tư pháp theo dõi, tra cứu và kết xuất thông tin đầu mối của 34 Tỉnh/Thành phố, phục vụ liên hệ, phối hợp công tác theo Điều 8 đến Điều 15 Thông tư 08/2019/TT-BTP.

\- Đường dẫn menu: `Bồi thường nhà nước` > `Nghiệp vụ quản lý nhà nước về công tác BTNN` > `Thông tin đầu mối thực hiện công tác BTNN`.

\- Nội dung chỉ phục vụ nội bộ cán bộ quản lý, không công khai ra Website khách hàng.

*a. Phân quyền và phạm vi dữ liệu*

\- Quyền truy cập, quyền cập nhật và phạm vi Tỉnh/Thành phố hiển thị của người dùng theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn).

\- Đơn vị của người dùng không thuộc phạm vi dữ liệu: bảng danh sách hiển thị 01 dòng căn giữa, in nghiêng: "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này."; ẩn thanh phân trang.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website quản trị và được [phân quyền - Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn) truy cập chức năng `Thông tin đầu mối thực hiện công tác BTNN`.

\- Danh sách Tỉnh/Thành phố: 34 Tỉnh/Thành phố sau sắp xếp đơn vị hành chính năm 2025, tham chiếu Danh mục địa bàn (cấp Tỉnh/Thành phố). Sở Tư pháp của tỉnh xác định theo Danh mục các đơn vị trên hệ thống [DM_DON_VI - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md#cctc-mh01).

*c. Quy tắc chung*

<a id="dm-quy-tac"></a>
| Mã | Tên quy tắc | Mô tả |
| :--- | :--- | :--- |
| **[BR-DM-001]** | Quyền cập nhật | - Người dùng có quyền cập nhật theo [Nghiệp vụ quản lý nhà nước về công tác BTNN - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nghiep-vu-qlnn) chỉ cập nhật Tỉnh/Thành phố của đơn vị mình.<br>- Người dùng khác chỉ xem, xem lịch sử, kết xuất Excel. |
| **[BR-DM-002]** | Không xóa đầu mối đã lưu | - Người đã có trong phiên bản đã lưu không được xóa; khi thôi làm đầu mối chuyển `Ngừng phụ trách` (ghi nhận ngày ngừng), có thể `Phụ trách lại`.<br>- Chỉ dòng mới thêm chưa lưu được `Xóa dòng`. |
| **[BR-DM-003]** | Định dạng Số điện thoại đầu mối | - Bắt đầu bằng số 0, gồm 10 hoặc 11 chữ số (Regex `^0\d{9,10}$`). |
| **[BR-DM-004]** | Phiên bản và lịch sử thay đổi | - Mỗi lần `Lưu thông tin` có thay đổi tạo 01 phiên bản gồm: Lần (tăng dần), Thời điểm, Người cập nhật, Nội dung thay đổi, Ghi chú và toàn bộ danh sách đầu mối tại thời điểm lưu (gồm cả người `Ngừng phụ trách`).<br>- Nội dung thay đổi do hệ thống tự sinh bằng cách so sánh với phiên bản trước theo từng người: thêm người, thay đổi thông tin (`Họ và tên`, `Chức vụ`, `Số điện thoại`, `Email`, `Ngày bắt đầu`), ngừng phụ trách, phụ trách lại.<br>- Phiên bản đã lưu không sửa, không xóa.<br>- Danh sách [MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh01), chi tiết [MH02 - Màn hình Chi tiết đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh02) và Kết xuất Excel lấy theo phiên bản mới nhất. |
| **[BR-DM-005]** | Tình trạng cập nhật | - `Đã cập nhật`: Tỉnh/Thành phố có ít nhất 01 phiên bản; `Chưa cập nhật`: chưa có phiên bản nào. |

---

<a id="dmcb-mh01"></a>
##### 4.3.3.19.2. MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố

###### 4.3.3.19.2.1. Màn hình

![MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố](images/UC501_502_MH01_Danh_sach_dau_moi_btnn.png)

###### 4.3.3.19.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label<br>Hiển thị "Thông tin đầu mối thực hiện công tác BTNN"; dòng mô tả "Đầu mối Lãnh đạo Sở, Lãnh đạo Phòng, Chuyên viên thực hiện công tác bồi thường nhà nước của 34 Tỉnh/Thành phố". |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion) theo quy tắc chung. |
| Tỉnh/Thành phố | Enum(String(100)) | Không | Tất cả | Control UI: Combobox.<br>- Gồm "Tất cả" và các Tỉnh/Thành phố trong [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) của người dùng (mục a). |
| Họ tên, số điện thoại đầu mối | String(255) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập họ tên hoặc số điện thoại...".<br>- Lấy các Tỉnh/Thành phố có ít nhất 01 người `Đang phụ trách` (phiên bản mới nhất) có Họ và tên chứa từ khóa (không phân biệt hoa thường, có dấu/không dấu) hoặc Số điện thoại chứa từ khóa. |
| Tình trạng cập nhật | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Đã cập nhật<br>+ Chưa cập nhật |
| **II. Lọc nhanh tình trạng** | - | - | Tất cả | Control UI: Nhóm nút (Badge button) kèm số lượng: `Tất cả`, `Đã cập nhật`, `Chưa cập nhật`.<br>- Số lượng tính trên kết quả của bộ lọc tìm kiếm.<br>- Nút đang chọn hiển thị nổi bật. |
| **III. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Mỗi Tỉnh/Thành phố trong [phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp) là 01 dòng (Bộ Tư pháp: 34 dòng), kể cả tỉnh chưa cập nhật.<br>- Thứ tự dòng theo thứ tự Danh mục Tỉnh/Thành phố.<br>- Thông tin đầu mối lấy theo phiên bản mới nhất, chỉ gồm người `Đang phụ trách`.<br>- Empty State: 01 dòng căn giữa (`colspan`), in nghiêng [MSG-INF-SYS-001]; ẩn thanh phân trang. |
| STT | Integer(10) | Không | Theo trang hiện tại | Chỉ đọc. |
| Tỉnh/Thành phố | String(100) | Không | Theo dữ liệu hệ thống | Chỉ đọc.<br>- Dòng 1 (in đậm): tên Tỉnh/Thành phố.<br>- Dòng 2: "Sở Tư pháp [Tỉnh/Thành phố]". |
| Lãnh đạo Sở | List | Không | Theo dữ liệu hệ thống | Chỉ đọc.<br>- Mỗi người `Đang phụ trách` ở vị trí Lãnh đạo Sở hiển thị: Họ và tên; dòng phụ "[Chức vụ] - [Số điện thoại]".<br>- Hiển thị `—` nếu không có. |
| Lãnh đạo Phòng | List | Không | Theo dữ liệu hệ thống | Như cột `Lãnh đạo Sở`, áp dụng cho vị trí Lãnh đạo Phòng. |
| Chuyên viên | List | Không | Theo dữ liệu hệ thống | Như cột `Lãnh đạo Sở`, áp dụng cho vị trí Chuyên viên. |
| Cập nhật lần cuối | String | Không | Theo dữ liệu hệ thống | Chỉ đọc.<br>- Dòng 1: thời điểm lưu phiên bản mới nhất, định dạng `HH:mm dd/mm/yyyy`.<br>- Dòng 2: "[Người cập nhật] (lần [Số thứ tự phiên bản])".<br>- Hiển thị `—` nếu chưa cập nhật. |
| Tình trạng | Enum(String(50)) | Không | Theo dữ liệu hệ thống | Control UI: Badge.<br>+ `Đã cập nhật` (màu xanh): tỉnh đã có ít nhất 01 phiên bản.<br>+ `Chưa cập nhật` (màu vàng): tỉnh chưa có phiên bản nào. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Cập nhật: chỉ cho phép thao tác khi người dùng có quyền cập nhật Tỉnh/Thành phố trên dòng [BR-DM-001]; trường hợp khác hiển thị mờ, tooltip "Chỉ Sở Tư pháp của tỉnh được cập nhật".<br>+ Lịch sử thay đổi: chỉ cho phép thao tác khi tỉnh `Đã cập nhật` (có ít nhất 01 phiên bản); trường hợp khác hiển thị mờ, tooltip "Chưa có lịch sử thay đổi". |
| Phân trang | - | - | 20 bản ghi/trang | Hiển thị "Hiển thị [từ] - [đến] của [tổng] bản ghi"; số bản ghi/trang: 10, 20, 50, 100; theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.3.19.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Hệ thống lọc danh sách Tỉnh/Thành phố thỏa mãn đồng thời các tiêu chí đã nhập/chọn, cập nhật số lượng tại Lọc nhanh tình trạng và đưa về Trang 1. |
|  |  |  | **TH1 - Có dữ liệu phù hợp**: Hiển thị danh sách kết quả. |
|  |  |  | **TH2 - Không có dữ liệu**: Hiển thị Empty State [MSG-INF-SYS-001]. |
| 2 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định, chọn lại `Tất cả` tại Lọc nhanh tình trạng và tải lại danh sách từ Trang 1. |
| 3 | Lọc nhanh tình trạng | Badge button | Hệ thống lọc danh sách theo tình trạng được chọn (kết hợp với bộ lọc tìm kiếm) và đưa về Trang 1. |
| 4 | Kết xuất Excel | Button | Kết xuất bảng tổng hợp đầu mối theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel):<br>- Phạm vi: các Tỉnh/Thành phố thỏa mãn bộ lọc tìm kiếm và Lọc nhanh tình trạng hiện hành, không giới hạn theo trang.<br>- Tiêu đề: "BẢNG TỔNG HỢP ĐẦU MỐI THỰC HIỆN CÔNG TÁC BỒI THƯỜNG NHÀ NƯỚC"; dòng phụ "Số Tỉnh/Thành phố: [n]; thời điểm xuất: [HH:mm dd/mm/yyyy]"; chân bảng "Xuất ngày [HH:mm dd/mm/yyyy] bởi [Người dùng]".<br>- Mỗi người `Đang phụ trách` là 01 dòng, nhóm theo Tỉnh/Thành phố, trong mỗi tỉnh sắp theo vị trí Lãnh đạo Sở, Lãnh đạo Phòng, Chuyên viên. Tỉnh chưa có người đang phụ trách xuất 01 dòng với `Họ và tên` = "Chưa cập nhật".<br>- Cột: STT, Tỉnh/Thành phố, Sở Tư pháp, Vị trí, Họ và tên, Chức vụ, Số điện thoại, Email, Ngày bắt đầu phụ trách.<br>- Tên tệp: `yyyyMMdd_Tong_hop_dau_moi_cong_tac_BTNN.xlsx`. |
|  |  |  | **TH1 - Không có dữ liệu**: Hệ thống hiển thị [MSG-WRN-SYS-001] và không tải tệp. |
|  |  |  | **TH2 - Có dữ liệu**: Hệ thống tải tệp và hiển thị "Đã kết xuất [số dòng] dòng của [số tỉnh] Tỉnh/Thành phố." |
| 5 | Row click | Row click | Click vào dòng (trừ các nút thao tác), hệ thống mở [MH02 - Màn hình Chi tiết đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh02). |
| 6 | Cập nhật | Icon button | Chỉ cho phép thao tác khi người dùng có quyền cập nhật Tỉnh/Thành phố trên dòng [BR-DM-001]; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [MH03 - Màn hình Cập nhật đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh03). |
| 7 | Lịch sử thay đổi | Icon button | Chỉ cho phép thao tác khi tỉnh `Đã cập nhật`; trường hợp khác hiển thị mờ.<br>- Hệ thống mở [MH04 - Màn hình Lịch sử thay đổi đầu mối - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh04). |
| 8 | Phân trang & chuyển trang | Pagination | Theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

---

<a id="dmcb-mh02"></a>
##### 4.3.3.19.3. MH02 - Màn hình Chi tiết đầu mối của Tỉnh/Thành phố

###### 4.3.3.19.3.1. Màn hình

![MH02 - Màn hình Chi tiết đầu mối của Tỉnh/Thành phố](images/UC501_502_MH02_Chi_tiet_dau_moi_btnn.png)

###### 4.3.3.19.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label (dạng trang)<br>- MH02 hiển thị dạng trang toàn chiều rộng dưới tiêu đề màn hình, ẩn danh sách [MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh01); đóng màn hình quay về MH01.<br>- Hiển thị "Thông tin đầu mối - [Tỉnh/Thành phố]". |
| **I. Thông tin chung** |  |  |  |  |
| Tỉnh/Thành phố | - | - | - | Control UI: Label. |
| Sở Tư pháp | - | - | - | Control UI: Label<br>"Sở Tư pháp [Tỉnh/Thành phố]". |
| Tình trạng | - | - | - | Control UI: Badge<br>`Đã cập nhật` / `Chưa cập nhật`. |
| Cập nhật lần cuối | - | - | - | Control UI: Label<br>"[HH:mm dd/mm/yyyy] - [Người cập nhật] (lần [n])"; `—` nếu chưa cập nhật. |
| Hiển thị cả người đã ngừng phụ trách | Boolean | Không | Không chọn | Control UI: Checkbox.<br>- Chỉ hiển thị khi tỉnh `Đã cập nhật`.<br>- Không chọn: chỉ hiển thị người `Đang phụ trách`; chọn: hiển thị cả người `Ngừng phụ trách`. |
| **II. Danh sách đầu mối theo vị trí** |  |  |  | - Gồm 03 khối theo thứ tự: `Lãnh đạo Sở`, `Lãnh đạo Phòng`, `Chuyên viên`; tiêu đề khối kèm "([n] người đang phụ trách)".<br>- Dữ liệu theo phiên bản mới nhất.<br>- Khối không có người hiển thị in nghiêng "Chưa có đầu mối."<br>- Tỉnh `Chưa cập nhật`: thay toàn bộ phần này bằng dòng in nghiêng "Sở Tư pháp chưa cập nhật thông tin đầu mối." |
| STT | Integer | - | - | Control UI: Label. |
| Họ và tên | String(100) | - | - | Control UI: Label. |
| Chức vụ | String(100) | - | - | Control UI: Label. |
| Số điện thoại | String(20) | - | - | Control UI: Label. |
| Email | String(255) | - | - | Control UI: Label; `-` nếu chưa nhập. |
| Ngày bắt đầu | Date | - | - | Control UI: Label; định dạng `dd/mm/yyyy`. |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge<br>+ `Đang phụ trách` (màu xanh).<br>+ `Ngừng phụ trách` (màu xám), kèm dòng "từ [dd/mm/yyyy]"; cả dòng hiển thị màu xám. |

###### 4.3.3.19.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hiển thị cả người đã ngừng phụ trách | Checkbox | Hệ thống hiển thị lại danh sách đầu mối theo lựa chọn. |
| 2 | Đóng | Button | Control UI: Button, nút đầu tiên của chân màn hình.<br>- Luôn hiển thị.<br>- Hệ thống đóng màn hình và quay lại [MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh01).<br>- Chân màn hình hiển thị đúng các thao tác đang sáng trên lưới của tỉnh, theo thứ tự icon: `Cập nhật`, `Lịch sử thay đổi`. |
| 3 | Cập nhật | Button | Chỉ hiển thị khi người dùng có quyền cập nhật Tỉnh/Thành phố đang xem [BR-DM-001].<br>- Hệ thống chuyển sang [MH03 - Màn hình Cập nhật đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh03). |
| 4 | Lịch sử thay đổi | Button | Chỉ hiển thị khi tỉnh `Đã cập nhật`.<br>- Hệ thống mở [MH04 - Màn hình Lịch sử thay đổi đầu mối - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh04). |

---

<a id="dmcb-mh03"></a>
##### 4.3.3.19.4. MH03 - Màn hình Cập nhật đầu mối của Tỉnh/Thành phố

###### 4.3.3.19.4.1. Màn hình

![MH03 - Màn hình Cập nhật đầu mối của Tỉnh/Thành phố](images/UC501_502_MH03_Them_moi_sua_dau_moi_btnn.png)

###### 4.3.3.19.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label (dạng trang)<br>- MH03 hiển thị dạng trang toàn chiều rộng dưới tiêu đề màn hình (cùng vùng hiển thị [MH02 - Màn hình Chi tiết đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh02)), ẩn danh sách [MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh01); đóng màn hình quay về MH01.<br>- Hiển thị "Cập nhật thông tin đầu mối - [Tỉnh/Thành phố]". |
| Hướng dẫn | - | - | - | Control UI: Label<br>"Người thôi làm đầu mối: chọn "Ngừng phụ trách" (không xóa) để giữ lịch sử. Mỗi lần lưu, hệ thống ghi nhận 01 phiên bản trong Lịch sử thay đổi." |
| **I. Danh sách đầu mối theo vị trí** |  |  |  | - Gồm 03 khối: `Lãnh đạo Sở`, `Lãnh đạo Phòng`, `Chuyên viên`; mỗi khối có nút `Thêm [Tên vị trí]` ở góc phải tiêu đề.<br>- Dữ liệu điền sẵn theo phiên bản mới nhất, gồm cả người `Ngừng phụ trách`; tỉnh chưa cập nhật thì để trống.<br>- Khối không có người hiển thị in nghiêng "Chưa có đầu mối. Bấm "Thêm" để bổ sung."<br>- Dòng mới thêm có nền xanh nhạt; dòng `Ngừng phụ trách` có nền xám và khóa các ô nhập.<br>- Không giới hạn số người mỗi vị trí. |
| STT | Integer | - | Tự động | Control UI: Label. |
| Họ và tên | String(100) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Họ và tên *". |
| Chức vụ | String(100) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Chức vụ *". |
| Số điện thoại | String(20) | Có | Trống | Control UI: Text input.<br>- Placeholder: "Số điện thoại *"; tối đa 11 ký tự.<br>- Áp dụng [BR-DM-003]. |
| Email | String(255) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Email".<br>- Áp dụng [BR-VAL-002] khi có dữ liệu. |
| Ngày bắt đầu | Date | Có | Ngày hiện tại (dòng mới thêm) | Control UI: Date input.<br>- Tối đa 10 ký tự.<br>- Phải là ngày hợp lệ, không lớn hơn ngày hiện tại. |
| Thao tác | - | - | - | Control UI: Button theo trạng thái dòng:<br>+ Dòng mới thêm (chưa lưu): `Xóa dòng`.<br>+ Dòng đã lưu, `Đang phụ trách`: `Ngừng phụ trách`.<br>+ Dòng đã lưu, `Ngừng phụ trách`: `Phụ trách lại`. |
| **II. Nội dung thay đổi / ghi chú** |  |  |  |  |
| Nội dung thay đổi / ghi chú | Text(1000) | Không | Trống | Control UI: Textarea.<br>- Placeholder: "Ví dụ: Ông A chuyển công tác, bổ sung Bà B làm chuyên viên đầu mối".<br>- Lưu vào phiên bản mới, hiển thị tại [MH04 - Màn hình Lịch sử thay đổi đầu mối - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh04). |

###### 4.3.3.19.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thêm [Tên vị trí] | Button | Hệ thống thêm 01 dòng trống vào cuối khối vị trí tương ứng, `Ngày bắt đầu` mặc định ngày hiện tại, trạng thái `Đang phụ trách`. Nội dung ghi chú đang nhập được giữ nguyên. |
| 2 | Xóa dòng | Button | Chỉ áp dụng dòng mới thêm chưa lưu. Hệ thống xóa dòng ngay, không hiển thị popup xác nhận. |
| 3 | Ngừng phụ trách | Button | Hệ thống mở [Popup Xác nhận ngừng phụ trách - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-popup-ngung-phu-trach). Khi người dùng chọn `Đồng ý`, dòng chuyển trạng thái `Ngừng phụ trách`, ngày ngừng phụ trách = ngày hiện tại, khóa các ô nhập. Thay đổi chỉ ghi nhận khi `Lưu thông tin`. Áp dụng [BR-DM-002]. |
| 4 | Phụ trách lại | Button | Hệ thống chuyển dòng về `Đang phụ trách`, xóa ngày ngừng phụ trách, mở khóa các ô nhập; không hiển thị popup xác nhận. |
| 5 | Lưu thông tin | Button | Hệ thống kiểm tra dữ liệu các dòng `Đang phụ trách` (bỏ khoảng trắng thừa đầu cuối) và xử lý theo các trường hợp bên dưới. Dòng `Ngừng phụ trách` không kiểm tra. |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001] (`Họ và tên`, `Chức vụ`, `Số điện thoại`, `Ngày bắt đầu`). Hệ thống viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dưới ô và focus vào ô lỗi đầu tiên. |
|  |  |  | **TH2 - Dữ liệu không đúng định dạng**: `Số điện thoại` vi phạm [BR-DM-003], hiển thị "Số điện thoại không đúng định dạng"; `Email` có dữ liệu nhưng sai định dạng [BR-VAL-002], hiển thị "Email không đúng định dạng"; `Ngày bắt đầu` không phải ngày hợp lệ `dd/mm/yyyy` hoặc lớn hơn ngày hiện tại, hiển thị "Ngày không hợp lệ hoặc lớn hơn ngày hiện tại". Hệ thống không cho phép lưu. |
|  |  |  | **TH3 - Không có thay đổi**: Dữ liệu hợp lệ nhưng không khác phiên bản mới nhất. Hệ thống hiển thị "Không có thay đổi để lưu.", không tạo phiên bản mới và giữ nguyên màn hình. |
|  |  |  | **TH4 - Hợp lệ**: Hệ thống ghi nhận 01 phiên bản mới theo [BR-DM-004], đóng màn hình, tải lại danh sách [MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh01) và hiển thị "Đã lưu thông tin đầu mối [Tỉnh/Thành phố] (lần [n])" [MSG-SUC-SYS-002]. |
| 6 | Hủy bỏ | Button | Hệ thống đóng màn hình, không lưu dữ liệu và quay lại [MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh01). |

---

<a id="dmcb-mh04"></a>
##### 4.3.3.19.5. MH04 - Màn hình Lịch sử thay đổi đầu mối

###### 4.3.3.19.5.1. Màn hình

![MH04 - Màn hình Lịch sử thay đổi đầu mối](images/UC501_502_MH04_Lich_su_thay_doi_dau_moi_btnn.png)

###### 4.3.3.19.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label (Popup; giữ dạng popup, hiển thị trên [MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh01) hoặc [MH02 - Màn hình Chi tiết đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh02))<br>Hiển thị "Lịch sử thay đổi đầu mối - [Tỉnh/Thành phố]". |
| **I. Danh sách phiên bản** | - | - | - | Control UI: Data grid, không phân trang.<br>- Mỗi lần lưu là 01 dòng; sắp xếp theo `Lần` giảm dần (mới nhất trên cùng). |
| Lần | Integer | - | - | Control UI: Label<br>- Căn giữa.<br>- Số thứ tự phiên bản, tăng dần từ 1 theo từng Tỉnh/Thành phố. |
| Thời gian | DateTime | - | - | Control UI: Label; định dạng `HH:mm dd/mm/yyyy`. |
| Người cập nhật | String(100) | - | - | Control UI: Label<br>Họ và tên người dùng đã lưu phiên bản. |
| Nội dung thay đổi | Text | - | - | Control UI: Danh sách gạch đầu dòng, mỗi thay đổi 01 dòng, phân màu theo loại:<br>+ Thêm người (màu xanh lá): "Thêm [Vị trí]: [Họ và tên]"; "Phụ trách lại [Vị trí]: [Họ và tên]".<br>+ Thay đổi thông tin (màu cam): "[Họ và tên cũ] ([Vị trí]): [Trường] [Giá trị cũ] → [Giá trị mới]; ..."; giá trị rỗng hiển thị "(trống)".<br>+ Ngừng phụ trách (màu đỏ): "Ngừng phụ trách [Vị trí]: [Họ và tên]".<br>- Có ghi chú thì hiển thị thêm dòng "Ghi chú: [Nội dung]". |
| Đầu mối hiện tại | - | - | - | Control UI: Link "Xem danh sách". |

###### 4.3.3.19.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem danh sách | Link | Hệ thống hiển thị danh sách đầu mối của phiên bản được chọn trong cùng popup:<br>- Tiêu đề: "Đầu mối [Tỉnh/Thành phố] - lần cập nhật [n] ([HH:mm dd/mm/yyyy])".<br>- Dòng thông tin: "Người cập nhật: [Họ và tên] - Ghi chú: [Nội dung]".<br>- Danh sách 03 khối vị trí như [MH02 - Màn hình Chi tiết đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh02), luôn gồm cả người `Ngừng phụ trách`, chỉ đọc. |
| 2 | Quay lại lịch sử | Button | Hiển thị khi đang xem danh sách đầu mối của một lần cập nhật (link `Xem danh sách` tại cột `Đầu mối hiện tại`). Hệ thống quay lại danh sách phiên bản. |
| 3 | Đóng | Button | Click nút "Đóng" hoặc biểu tượng đóng ở góc phải tiêu đề, hệ thống đóng popup và quay lại màn hình trước đó ([MH01 - Màn hình Danh sách đầu mối theo Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh01) hoặc [MH02 - Màn hình Chi tiết đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh02)). |

---

<a id="dmcb-popup-ngung-phu-trach"></a>
##### 4.3.3.19.6. Popup Xác nhận ngừng phụ trách

###### 4.3.3.19.6.1. Màn hình

![Popup Xác nhận ngừng phụ trách](images/UC501_502_POPUP_Xac_nhan.png)

###### 4.3.3.19.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label<br>Hiển thị "Xác nhận ngừng phụ trách". |
| Nội dung xác nhận | - | - | - | Control UI: Label<br>Hiển thị "Chuyển "[Họ và tên]" ([Vị trí]) sang Ngừng phụ trách?". |

###### 4.3.3.19.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đóng popup và chuyển dòng tương ứng tại [MH03 - Màn hình Cập nhật đầu mối của Tỉnh/Thành phố - Thông tin đầu mối thực hiện công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#dmcb-mh03) sang `Ngừng phụ trách` (chưa lưu). |
| 2 | Hủy | Button | Click nút "Hủy" hoặc biểu tượng đóng ở góc phải tiêu đề popup, hệ thống đóng popup và không thay đổi. |
