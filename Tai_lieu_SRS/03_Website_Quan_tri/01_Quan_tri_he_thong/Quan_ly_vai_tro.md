#### 4.3.1.1. Thiết lập Vai trò & Phân quyền

##### 4.3.1.1.1. Mục đích
Cho phép quản lý danh mục vai trò người dùng trong hệ thống, thiết lập phân quyền chức năng và quản trị danh sách người dùng được gán vào từng vai trò, bao gồm:
- Thiết lập, tra cứu danh sách vai trò áp dụng cho các đối tượng (Cán bộ, Khách hàng, Cơ quan có thẩm quyền).
- Khởi tạo mới, cập nhật thông tin vai trò.
- Thiết lập phân quyền trực tiếp các chức năng/menu và thao tác (đã được khai báo và quản lý tại phần Quản lý chức năng) cho từng vai trò trên 3 phân hệ (Website khách hàng, Ứng dụng Mobile App, Website Cán bộ).
- Quản lý danh sách tài khoản người dùng/cán bộ đang được gán vào từng vai trò.
- Cho phép gán thêm người dùng vào vai trò hoặc gỡ bỏ vai trò khỏi người dùng trực tiếp từ màn hình vai trò.
- Tra cứu nhanh thông tin chi tiết của tài khoản người dùng được gán (chuyển tiếp tới popup chi tiết tương ứng theo loại tài khoản Cán bộ, Khách hàng hoặc Cơ quan có thẩm quyền).
- Xóa các vai trò không còn sử dụng.

*a. Phân quyền*
- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý vai trò - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-vai-tro).

*b. Điều kiện thực hiện*
- Người dùng đã đăng nhập Website Quản trị và có quyền truy cập menu `Quản trị hệ thống` > `Quản lý vai trò`.
- Hệ thống hoạt động bình thường.

<a id="vt-pham-vi-don-vi"></a>
*c. Phạm vi dữ liệu theo đơn vị*
- Tài khoản Cán bộ, Cơ quan có thẩm quyền được hiển thị và được chọn để gán vai trò theo phân cấp quản lý của người dùng đang đăng nhập: chỉ gồm tài khoản thuộc Đơn vị mà người dùng trực thuộc và các Đơn vị cấp dưới trực thuộc; không gồm tài khoản thuộc Đơn vị cấp trên hoặc Đơn vị cùng cấp khác. Quy tắc phân cấp thống nhất với [MH01 - Màn hình Tra cứu danh sách tài khoản cán bộ - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#43132-mh01---màn-hình-tra-cứu-danh-sách-tài-khoản-cán-bộ).
- Tài khoản Khách hàng không thuộc Đơn vị nên không áp dụng phạm vi theo đơn vị.

<a id="vt-quy-tac-quyen" name="vt-quy-tac-quyen"></a>
*d. Quy tắc áp quyền (đề xuất, chờ đối chiếu Dev)*
- Quyền của tài khoản là hợp các quyền của vai trò gán trực tiếp và của vai trò thuộc các nhóm người dùng mà tài khoản là thành viên.
- Cây quyền gồm 4 cấp: Phân hệ, Nhóm chức năng (Menu cha), Chức năng (Menu con), Thao tác. Cấp Thao tác là các chức năng loại `THAO_TAC` tại [Quy tắc chung - Quản lý chức năng - Quản trị hệ thống (Website Quản trị)](Quan_ly_chuc_nang.md#cn-loai-thao-tac).
- Menu chỉ hiển thị khi người dùng có quyền xem menu, tức node Chức năng (Menu con) của menu đó được tích chọn.
- Nút, thao tác trên màn hình chỉ hiển thị khi người dùng có quyền thao tác tương ứng, tức node Thao tác được tích chọn.
- Sau khi có quyền, hệ thống xét điều kiện dữ liệu (trạng thái, người được giao, phạm vi dữ liệu) ghi tại SRS từng chức năng.
- Máy chủ kiểm tra cùng mã quyền khi nhận yêu cầu, kể cả yêu cầu gọi thẳng API.
- Quyền chỉ xác định theo vai trò và nhóm người dùng được gán. Chức vụ, Nhóm Lãnh đạo và cấp đơn vị không dùng để cho phép hay ẩn chức năng.
- Vai trò, nhóm người dùng chỉ được gán thủ công tại chức năng này, tại [MH01 - Màn hình Tra cứu nhóm người dùng - Quản lý nhóm người dùng - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhom_nguoi_dung.md#nnd-mh01) hoặc [MH02 - Popup Thêm mới / Sửa tài khoản cán bộ - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#tkcb-mh02). Hệ thống không tự gán theo Chức vụ, Nhóm Lãnh đạo hoặc đơn vị.
- Quyền của từng chức năng theo Ma trận phân quyền của phân hệ, VD [Ma trận phân quyền - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md).

---

<a id="vt-mh01"></a>
##### 4.3.1.1.2. MH01 - Màn hình Thiết lập Vai trò & Phân quyền

###### 4.3.1.1.2.1. Màn hình

![Màn hình Thiết lập Vai trò & Phân quyền](images/UC600.01.MH01.png)

###### 4.3.1.1.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Panel bên trái: Danh sách vai trò** | - | - | - | Khối tìm kiếm và danh sách các vai trò trong hệ thống. |
| Tìm kiếm vai trò | String(255) | Không | Trống | Control UI: Input text, placeholder "Tìm kiếm vai trò...".<br>- Nhập từ khóa để tìm kiếm nhanh (Live-search) theo Tên vai trò hoặc Mã vai trò. |
| Danh sách vai trò | List | - | - | Control UI: Danh mục cuộn dọc.<br>- **Mặc định khi truy cập:** Hiển thị toàn bộ danh sách vai trò và tự động chọn vai trò đầu tiên trong danh sách để hiển thị dữ liệu sang Panel phải.<br>- Click chọn vào dòng vai trò: Đánh dấu dòng đang chọn và hiển thị dữ liệu phân quyền cùng danh sách người dùng của vai trò tương ứng sang Panel phải.<br>- Khi không tìm thấy kết quả phù hợp với từ khóa tìm kiếm: Hiển thị dòng thông báo theo MessageList dùng chung [MSG-INF-SYS-001]. |
| Tên vai trò | String(255) | - | - | Control UI: Text hiển thị (Read-only). |
| Mã vai trò | String(50) | - | - | Control UI: Text hiển thị (Read-only, tiền tố `Mã: `). |
| Phạm vi áp dụng | Enum(String(50)) | - | - | Control UI: Badge (Read-only).<br>Gồm:<br>+ Cán bộ<br>+ Khách hàng<br>+ Cơ quan có thẩm quyền |
| Thao tác nhanh | - | - | - | Control UI: Nhóm nút thao tác (hiển thị khi rê chuột vào dòng vai trò).<br>- Sửa<br>- Xóa |
| **II. Panel bên phải: Quản lý Phân quyền & Người dùng** | - | - | - | Khối thiết lập cây phân quyền chức năng và quản lý danh sách người dùng được gán cho vai trò đang chọn. |
| Dòng thông báo hướng dẫn | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Chỉ hiển thị khi ở trạng thái Chưa chọn vai trò: *"Vui lòng chọn một Vai trò ở bên trái để thiết lập quyền và người dùng."* |
| Tiêu đề chi tiết | String(255) | - | Theo vai trò chọn | Control UI: Text hiển thị (Read-only).<br>- Hiển thị "Vai trò: [Tên vai trò]". |
| **Hệ thống Tabs điều hướng** | Tab | - | Tab Phân quyền chức năng | Control UI: Tab chuyển đổi giao diện.<br>Gồm:<br>+ Tab Phân quyền chức năng (Mặc định chọn)<br>+ Tab Người dùng được gán |
| **II.1. Tab Phân quyền chức năng** | - | - | - | Khối thiết lập cây phân quyền chức năng của vai trò. |
| Thanh thống kê số lượng chức năng | Badge | - | Tự động đếm | Control UI: Nhóm Badge hiển thị số lượng chức năng được gán theo thời gian thực (Real-time).<br>- **Các chỉ số thống kê**:<br>  + **Tổng số**: `Tổng số: X / Y chức năng`<br>  + **Website Cán bộ**: `Website Cán bộ: X_cb / Y_cb`<br>  + **Website Khách hàng**: `Website Khách hàng: X_kh / Y_kh`<br>  + **Mobile App**: `Mobile App: X_app / Y_app`<br>- Số lượng đếm cả node Thao tác (đề xuất, chờ đối chiếu Dev). |
| Tìm kiếm | String(255) | Không | Trống | Control UI: Input text, placeholder "Nhập tên tính năng".<br>- Cho phép tìm kiếm gần đúng theo tên tính năng, không phân biệt hoa thường; lọc trực tiếp các chức năng trên cây phân quyền. |
| Cây chức năng phân quyền | Tree Checkbox | - | Theo vai trò chọn | Control UI: Cây phân cấp đa cấp kèm Checkbox chọn quyền.<br>- **Cấu trúc hiển thị từng node trên cây**:<br>  + **Node Cấp 1 (Phân hệ)**: Nút đóng/mở nhánh, Checkbox chọn toàn bộ phân hệ (Cascade), Tên phân hệ và số lượng chức năng: `(X / Y)` (X là số chức năng con được chọn, Y là tổng số chức năng trực thuộc).<br>  + **Node Cấp 2 (Nhóm chức năng / Menu cha)**: Nút đóng/mở nhánh, Checkbox chọn toàn bộ nhóm, Tên nhóm chức năng và số lượng chức năng: `(X / Y)`.<br>  + **Node Cấp 3 (Chức năng / Menu con)**: Nút đóng/mở nhánh (khi chức năng có node Thao tác), Checkbox quyền xem menu, Tên chức năng và số lượng thao tác: `(X / Y)`.<br>  + **Node Cấp 4 (Thao tác)** (đề xuất, chờ đối chiếu Dev): Checkbox quyền thao tác và Tên thao tác (ví dụ `Thêm mới`, `Sửa`, `Xóa`, `Ký duyệt`, `Phân công`), theo các chức năng loại `THAO_TAC` tại [Quy tắc chung - Quản lý chức năng - Quản trị hệ thống (Website Quản trị)](Quan_ly_chuc_nang.md#cn-loai-thao-tac).<br>- **Cơ chế hoạt động & tương tác**:<br>  + Hỗ trợ đóng/mở từng nhánh cây (Accordion / Collapse).<br>  + Checkbox đa cấp (Cascade Checkbox): Tích/bỏ tích node cha tự động chọn/bỏ chọn tất cả node con các cấp, gồm node Thao tác.<br>  + Tích node Thao tác: tự động tích node Cấp 3 cha (quyền xem menu).<br>  + Bỏ tích node Thao tác: giữ nguyên trạng thái node Cấp 3 cha.<br>  + Node Cấp 1, Cấp 2 tự động cập nhật trạng thái theo node con; hệ thống tự động tính toán lại số lượng trên từng node và Thanh thống kê.<br>  + Ý nghĩa của quyền xem menu và quyền thao tác theo [Quy tắc áp quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-quy-tac-quyen).<br>  + Tìm kiếm: hệ thống chỉ hiển thị các node có tên tính năng chứa từ khóa và các node cha của chúng, tự động mở rộng nhánh cây chứa kết quả. |
| Lưu phân quyền | Button | - | - | Control UI: Nút bấm lưu phân quyền.<br>- Hiển thị tại Footer của Tab Phân quyền chức năng khi người dùng được phân quyền `Lưu phân quyền`. |
| **II.2. Tab Người dùng được gán** | - | - | - | Khối tìm kiếm và danh sách tài khoản người dùng được gán vào vai trò này. Tiêu đề Tab hiển thị tổng số người dùng đang được gán cho vai trò: `Người dùng được gán ([Tổng số])`. |
| **Bộ lọc tìm kiếm người dùng** | - | - | - | Khối các ô nhập tìm kiếm độc lập tại phần đầu của Tab. |
| Mã tài khoản | String(50) | Không | Trống | Control UI: Input text, placeholder "Mã tài khoản...".<br>- Tìm kiếm gần đúng theo mã tài khoản, không phân biệt hoa thường. |
| Tên tài khoản | String(255) | Không | Trống | Control UI: Input text, placeholder "Tên tài khoản, họ và tên...".<br>- Tìm kiếm gần đúng theo tên tài khoản hoặc họ và tên cá nhân, tên tổ chức/doanh nghiệp. |
| Email (Tên đăng nhập) | String(255) | Không | Trống | Control UI: Input text, placeholder "Email / Tên đăng nhập...".<br>- Tìm kiếm gần đúng theo địa chỉ Email hoặc Tên đăng nhập của tài khoản. |
| Tìm kiếm | Button | - | - | Control UI: Nút bấm.<br>- Luôn hiển thị tại thanh nút bấm bộ lọc để thực hiện tìm kiếm. |
| Xóa bộ lọc | Button | - | - | Control UI: Nút bấm.<br>- Xóa các tiêu chí lọc đã nhập, đưa về trạng thái mặc định và hiển thị danh sách ban đầu. |
| Gán người dùng | Button | - | - | Control UI: Nút bấm.<br>- Hiển thị tại góc phải thanh công cụ khi người dùng được phân quyền `Gán người dùng vào vai trò`.<br>- Mở [MH03 - Popup Gán người dùng vào vai trò - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh03). |
| **Bảng người dùng được gán** | Table | - | - | Khối hiển thị danh sách người dùng đang nắm giữ vai trò. |
| STT | Integer | - | - | Control UI: Text hiển thị số thứ tự tăng dần (Read-only, căn giữa). |
| Mã tài khoản | String(50) | - | - | Control UI: Text link.<br>- Click vào mã tài khoản hoặc click vào dòng dữ liệu để mở popup Xem chi tiết tài khoản tương ứng với Loại tài khoản (chức năng 14). |
| Tên | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Hiển thị Họ và tên cá nhân hoặc Tên tổ chức/doanh nghiệp. |
| Email (Tên đăng nhập) | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Hiển thị địa chỉ Email hoặc Tên đăng nhập của tài khoản. |
| Loại tài khoản | Enum(String(50)) | - | - | Control UI: Badge (Read-only).<br>Gồm:<br>+ Cán bộ<br>+ Khách hàng<br>+ Cơ quan có thẩm quyền |
| Đơn vị | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Với tài khoản Cán bộ: Ghi rõ Tên đơn vị.<br>- Đối với tài khoản Loại Khách hàng: Hiển thị `-`.<br>- Với tài khoản Cơ quan có thẩm quyền: Hiển thị Tên cơ quan hoặc `-`. |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge trạng thái (Read-only).<br>Gồm:<br>+ Đang hoạt động<br>+ Bị khóa |
| Thao tác | Action Button | - | - | Control UI: Nút thao tác.<br>- Gỡ vai trò. |

###### 4.3.1.1.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thêm mới | Button | Nằm tại Header Panel trái. Mở [MH02 - Popup Thêm mới / Sửa Vai trò - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh02) ở chế độ Thêm mới. |
| 2 | Tìm kiếm vai trò | Input text | Khi người dùng nhập từ khóa: Hệ thống tự động lọc trực tiếp danh sách vai trò ở Panel trái theo Tên hoặc Mã vai trò khớp từ khóa. |
| 3 | Chọn vai trò | Click Item | Khi click vào một vai trò trong danh sách:<br>- Đánh dấu dòng vai trò đang chọn.<br>- Cập nhật tiêu đề Panel phải thành "Vai trò: [Tên vai trò]".<br>- Tải toàn bộ cây phân quyền, tích chọn sẵn các quyền đang sở hữu, tính toán và hiển thị các chỉ số đếm số lượng chức năng trên Thanh thống kê và trên từng node phân hệ.<br>- Tải danh sách các tài khoản người dùng đang được gán vai trò này sang Tab Người dùng được gán. |
| 4 | Sửa vai trò | Button | Hiển thị khi rê chuột vào dòng vai trò. Mở [MH02 - Popup Thêm mới / Sửa Vai trò - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh02) ở chế độ Chỉnh sửa cho vai trò tương ứng. |
| 5 | Xóa vai trò | Button | Hiển thị khi rê chuột vào dòng vai trò. Mở [POPUP-CFM-001 - Popup Xác nhận xóa vai trò - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-popup-xoa) để xác nhận thao tác xóa vai trò. |
| 6 | Chuyển Tab | Tab click | Chuyển đổi qua lại giữa Tab "Phân quyền chức năng" và Tab "Người dùng được gán" cho vai trò đang chọn. Tiêu đề Tab "Người dùng được gán" hiển thị tổng số người dùng đang được gán theo thời gian thực. |
| 7 | Tìm kiếm (Tab Phân quyền chức năng) | Input text | Lọc trực tiếp các chức năng trên cây phân quyền theo tên tính năng chứa từ khóa (tìm kiếm gần đúng, không phân biệt hoa thường). Tự động mở rộng (Expand) các nhánh cây chứa chức năng khớp điều kiện lọc. |
| 8 | Đóng/Mở nhánh cây | Button | Click nút đóng/mở để đóng/mở các nhánh phân hệ hoặc nhóm chức năng con. |
| 9 | Chọn quyền trên cây | Checkbox | Tích chọn/bỏ chọn quyền hạn cho vai trò, tới cấp Thao tác. Áp dụng quy tắc Cascade Checkbox tại trường `Cây chức năng phân quyền` (chọn cha tự động chọn con; tích node Thao tác tự động tích node Chức năng cha). Hệ thống tự động cập nhật số lượng đếm tại Thanh thống kê và các node gốc tương ứng theo thời gian thực (Real-time). |
| 10 | Lưu phân quyền | Button | Nằm tại Footer Tab Phân quyền. Khi click nút "Lưu phân quyền": Lưu danh sách các quyền đã tích chọn cho vai trò vào CSDL, ghi Audit Log và hiển thị thông báo thành công [MSG-SUC-SYS-002]. |
| 11 | Tìm kiếm | Button | Nằm tại Tab Người dùng được gán. Khi click nút "Tìm kiếm":<br>- Hệ thống tiến hành lọc danh sách người dùng được gán theo các tiêu chí đã nhập (kết hợp đồng thời: Mã tài khoản, Tên tài khoản, Email (Tên đăng nhập)).<br>- **TH Không tìm thấy dữ liệu phù hợp**: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng theo [MSG-INF-SYS-001].<br>- **TH Có dữ liệu trả về**: Hiển thị danh sách các tài khoản thỏa mãn bộ lọc. |
| 12 | Xóa bộ lọc | Button | Nằm tại Tab Người dùng được gán. Khi click nút "Xóa bộ lọc": Hệ thống xóa các tiêu chí lọc đã nhập, đưa về trạng thái mặc định và hiển thị danh sách ban đầu. |
| 13 | Gán người dùng | Button | Nằm tại Header Tab Người dùng được gán. Mở [MH03 - Popup Gán người dùng vào vai trò - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh03). |
| 14 | Xem chi tiết tài khoản | Row Click / Link | Khi người dùng click vào dòng dữ liệu hoặc click vào Mã tài khoản tại bảng người dùng được gán:<br>- **Nếu `Loại tài khoản` là `Cán bộ` hoặc `Cơ quan có thẩm quyền`**: Hệ thống mở [MH04 - Popup Xem chi tiết tài khoản cán bộ - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#43135-mh04---popup-xem-chi-tiết-tài-khoản-cán-bộ).<br>- **Nếu `Loại tài khoản` là `Khách hàng`**: Hệ thống mở [MH05 - Popup Xem chi tiết tài khoản khách hàng - Quản lý tài khoản Khách hàng - Quản trị hệ thống (Website Quản trị)](SRS_Quan_ly_tai_khoan_khach_hang.md#43146-mh05---popup-xem-chi-tiết-tài-khoản-khách-hàng). |
| 15 | Gỡ vai trò | Button | Mở [MH04 - Popup Xác nhận gỡ vai trò khỏi người dùng - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh04) để xác nhận gỡ vai trò khỏi tài khoản tương ứng. |

---

<a id="vt-mh02"></a>
##### 4.3.1.1.3. MH02 - Popup Thêm mới / Sửa Vai trò

###### 4.3.1.1.3.1. Màn hình

![Popup Thêm mới / Sửa Vai trò](images/UC600.02.MH01.png)

###### 4.3.1.1.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Form Vai trò** | - | - | - | Hiển thị dạng Popup Modal. |
| Mã vai trò | String(50) | Có | Tự động sinh (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Text hiển thị / Input text (Read-only).<br>- Thêm mới: Hệ thống tự động sinh mã định danh duy nhất (định dạng `R_xxxxxx`). Khóa chỉ đọc, không cho phép chỉnh sửa.<br>- Sửa: Hiển thị mã vai trò hiện tại. Khóa chỉ đọc, không cho phép chỉnh sửa. |
| Tên vai trò | String(255) | Có | Trống (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập tên hiển thị của vai trò.<br>- Áp dụng quy tắc bắt buộc [BR-VAL-001]. |
| Phạm vi áp dụng | Enum(String(50)) | Có | `-- Chọn phạm vi áp dụng --` (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Thêm mới: hiển thị giá trị mặc định `-- Chọn phạm vi áp dụng --` (chưa chọn), người dùng bắt buộc chọn 01 giá trị.<br>Gồm:<br>+ Cán bộ<br>+ Khách hàng<br>+ Cơ quan có thẩm quyền |
| Gán mặc định khi tạo tài khoản | Boolean | Không | Tắt (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Toggle, nằm dưới trường Phạm vi áp dụng.<br>- Dòng hướng dẫn dưới trường: "Chỉ áp cho tài khoản tạo mới cùng loại, không đổi tài khoản đã có."<br>- Bật: khi tạo mới tài khoản có loại tương ứng với `Phạm vi áp dụng` của vai trò (tài khoản cán bộ với phạm vi Cán bộ, tài khoản khách hàng với phạm vi Khách hàng), Hệ thống tự gán vai trò này cho tài khoản mới.<br>- Không thay đổi vai trò của các tài khoản đã có khi bật hoặc tắt. |

###### 4.3.1.1.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Kiểm tra dữ liệu trên form:<br>- **TH1 (Bỏ trống trường bắt buộc)**: Vi phạm quy tắc [BR-VAL-001] (chưa nhập Tên vai trò hoặc chưa chọn Phạm vi áp dụng). Đánh dấu lỗi ô đầu tiên, hiển thị thông báo lỗi [MSG-ERR-VAL-001] và focus con trỏ vào ô lỗi.<br>- **TH2 (Sai độ dài dữ liệu)**: Tên vai trò vượt quá 255 ký tự (vi phạm [BR-VAL-003]) $\rightarrow$ Đánh dấu lỗi, hiển thị thông báo lỗi [MSG-ERR-VAL-003] và focus con trỏ.<br>- **TH3 (Trùng lặp dữ liệu)**: Kiểm tra trùng `Mã vai trò` hoặc `Tên vai trò` trên hệ thống đối với các bản ghi đang ở trạng thái `Đang hoạt động` theo [BR-VAL-009] (khi Sửa loại trừ chính vai trò đang xử lý). Nếu trùng, hiển thị thông báo lỗi [MSG-ERR-VAL-009].<br>- **TH Hợp lệ**: Lưu thông tin vai trò vào CSDL, ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-001], đóng popup và làm mới danh sách vai trò tại [MH01 - Màn hình Thiết lập Vai trò & Phân quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh01). |
| 2 | Hủy | Button | Đóng Popup Modal, hủy bỏ các thay đổi và quay lại màn hình chính. |

---

<a id="vt-popup-xoa"></a>
##### 4.3.1.1.4. [POPUP-CFM-001] - Popup Xác nhận xóa vai trò

###### 4.3.1.1.4.1. Màn hình

![Popup Xác nhận xóa vai trò](images/UC600.CFM001_Xac_nhan_xoa_vai_tro.png)

###### 4.3.1.1.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup Xác nhận xóa** | - | - | - | Hiển thị dạng Popup Modal xác nhận. |
| Tiêu đề popup | String(100) | - | Xác nhận xóa | Control UI: Text hiển thị (Header). |
| Nội dung cảnh báo | String(500) | - | Theo bản ghi | Control UI: Text hiển thị.<br>- Hiển thị nội dung: *"Bạn có chắc chắn muốn xóa vai trò [Tên vai trò]?"* kèm dòng cảnh báo: *"Hành động này không thể hoàn tác."*. |

###### 4.3.1.1.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xóa | Button | Khi người dùng click chọn "Xóa":<br>- **TH Xóa lỗi (Thất bại)**:<br>  + **TH Vai trò đang được sử dụng**: Vai trò đang được gán cho người dùng trong hệ thống $\rightarrow$ Hệ thống chặn xóa, đóng popup và hiển thị thông báo lỗi [MSG-ERR-SYS-003].<br>  + **TH Lỗi hệ thống**: Quá trình xử lý xóa bản ghi phát sinh lỗi kết nối cơ sở dữ liệu hoặc lỗi hệ thống $\rightarrow$ Hệ thống không xóa bản ghi, đóng popup và hiển thị thông báo lỗi [MSG-ERR-SYS-001] để người dùng thử lại sau.<br>- **TH Xóa thành công**: Vai trò không có người dùng đang gán $\rightarrow$ Hệ thống thực hiện xóa vai trò khỏi CSDL, ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-006], đóng popup và làm mới danh sách vai trò tại Panel trái của [MH01 - Màn hình Thiết lập Vai trò & Phân quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh01). Nếu vai trò vừa xóa đang được chọn ở Panel phải thì đưa Panel phải về trạng thái Chưa chọn vai trò (hiển thị thông báo Empty State). |
| 2 | Hủy | Button | Đóng Popup Modal, hủy bỏ thao tác xóa và giữ nguyên dữ liệu vai trò. |

---

<a id="vt-mh03"></a>
##### 4.3.1.1.5. MH03 - [POPUP-ASSIGN-001] - Popup Gán người dùng vào vai trò

###### 4.3.1.1.5.1. Màn hình

![Popup Gán người dùng vào vai trò](images/UC600.03.MH01.png)

Hiển thị dưới dạng Modal Popup "Gán người dùng vào vai trò: [Tên vai trò]".

###### 4.3.1.1.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(150) | - | Gán người dùng vào vai trò: [Tên vai trò] | Control UI: Text hiển thị (Header Modal). |
| **Bộ lọc tìm kiếm tài khoản** | - | - | - | Khối các tiêu chí lọc tài khoản người dùng tại phần đầu của popup. |
| Loại tài khoản | Enum(String(50)) | Không | Cán bộ | Control UI: Combobox.<br>Gồm:<br>+ Cán bộ<br>+ Khách hàng<br>+ Cơ quan có thẩm quyền |
| Mã tài khoản | String(50) | Không | Trống | Control UI: Input text, placeholder "Mã tài khoản...".<br>- Tìm kiếm gần đúng theo mã tài khoản, không phân biệt hoa thường. |
| Họ và tên (Tên) | String(255) | Không | Trống | Control UI: Input text, placeholder "Họ và tên / Tên tổ chức...".<br>- Tìm kiếm gần đúng theo họ và tên cá nhân hoặc tên tổ chức/doanh nghiệp. |
| Email (Tên đăng nhập) | String(255) | Không | Trống | Control UI: Input text, placeholder "Email / Tên đăng nhập...".<br>- Tìm kiếm gần đúng theo địa chỉ email hoặc tên đăng nhập của tài khoản. |
| Đơn vị | Enum(String(255)) | Không | Tất cả | Control UI: Combobox, giá trị đầu là "-- Tất cả đơn vị --".<br>- **Theo phân cấp quản lý**: Danh sách chỉ gồm Đơn vị mà người dùng đang đăng nhập trực thuộc và các Đơn vị cấp dưới trực thuộc (kèm phòng ban); không hiển thị Đơn vị cấp trên hoặc Đơn vị cùng cấp khác, theo [Phạm vi dữ liệu theo đơn vị - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-pham-vi-don-vi).<br>- `Tất cả` là toàn bộ các Đơn vị trong phạm vi trên.<br>- Chỉ áp dụng khi `Loại tài khoản` là `Cán bộ` hoặc `Cơ quan có thẩm quyền`; `Loại tài khoản` là `Khách hàng` thì không lọc theo đơn vị. |
| Tìm kiếm | Button | - | - | Control UI: Nút bấm.<br>- Luôn hiển thị tại thanh nút bấm bộ lọc để thực hiện tìm kiếm tài khoản theo các điều kiện lọc. |
| Xóa bộ lọc | Button | - | - | Control UI: Nút bấm.<br>- Xóa các tiêu chí lọc đã nhập, đưa về trạng thái mặc định và hiển thị danh sách ban đầu. |
| **Bảng kết quả tìm kiếm tài khoản** | Table | - | - | Khối hiển thị danh sách tài khoản khả dụng để gán vai trò.<br>- **Phạm vi dữ liệu**: Tài khoản `Cán bộ`, `Cơ quan có thẩm quyền` chỉ gồm tài khoản thuộc Đơn vị mà người dùng đang đăng nhập trực thuộc và các Đơn vị cấp dưới trực thuộc; tài khoản `Khách hàng` không áp dụng phạm vi theo đơn vị.<br>- **Khi mặc định mở Popup**: Hệ thống tự động tải và hiển thị danh sách các tài khoản thỏa mãn đồng thời: thuộc `Loại tài khoản` mặc định (`Cán bộ`), thuộc phạm vi dữ liệu theo đơn vị nêu trên, có trạng thái `Đang hoạt động` và chưa được gán vai trò đang chọn.<br>- **Số lượng bản ghi**: Mặc định hiển thị 10 bản ghi trên mỗi trang (có thanh phân trang phía dưới).<br>- **Quy tắc sắp xếp**: Mặc định sắp xếp theo `Ngày tạo` giảm dần.<br>- **Trạng thái không có dữ liệu (Empty State)**: Khi không tìm thấy kết quả phù hợp, bảng hiển thị 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng theo MessageList dùng chung [MSG-INF-SYS-001]. |
| Cột chọn | Checkbox | - | Bỏ chọn | Control UI: Checkbox chọn nhiều dòng.<br>- Checkbox chọn từng dòng và Checkbox Chọn tất cả trên Header bảng để chọn hàng loạt tài khoản gán vai trò. |
| STT | Integer | - | - | Control UI: Text hiển thị số thứ tự tăng dần (Read-only, căn giữa). |
| Mã tài khoản | String(50) | - | - | Control UI: Text hiển thị (Read-only).<br>- Hiển thị mã định danh tài khoản. |
| Họ và tên (Tên) | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Hiển thị Họ và tên cá nhân hoặc Tên tổ chức/doanh nghiệp. |
| Email (Tên đăng nhập) | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Hiển thị địa chỉ Email hoặc Tên đăng nhập của tài khoản. |
| Đơn vị | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Với tài khoản Cán bộ: Ghi rõ Tên đơn vị.<br>- Đối với tài khoản Loại Khách hàng: Hiển thị `-`.<br>- Với tài khoản Cơ quan có thẩm quyền: Hiển thị Tên cơ quan hoặc `-`. |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge trạng thái (Read-only).<br>- Chỉ tải lên các tài khoản có trạng thái `Đang hoạt động`. |
| Số lượng đã chọn | String(100) | - | Đã chọn: 0 tài khoản | Control UI: Text hiển thị số lượng bản ghi đang được tích chọn theo thời gian thực, định dạng "Đã chọn: [Số lượng] tài khoản". |

###### 4.3.1.1.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút "Tìm kiếm":<br>- Hệ thống lọc danh sách tài khoản theo các tiêu chí đã nhập (kết hợp đồng thời: Loại tài khoản, Mã tài khoản, Họ và tên (Tên), Email (Tên đăng nhập), Đơn vị), trong phạm vi dữ liệu theo đơn vị của người dùng đang đăng nhập.<br>- Chỉ tải và hiển thị các tài khoản có trạng thái `Đang hoạt động` và chưa được gán vai trò này.<br>- **TH Không tìm thấy kết quả**: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng theo [MSG-INF-SYS-001].<br>- **TH Có kết quả**: Hiển thị danh sách các tài khoản thỏa mãn, giữ nguyên các lựa chọn đã tích trước đó (nếu có). |
| 2 | Xóa bộ lọc | Button | Khi người dùng click nút "Xóa bộ lọc": Hệ thống xóa các tiêu chí lọc đã nhập, đưa về trạng thái mặc định và hiển thị danh sách ban đầu. |
| 3 | Chọn tài khoản | Checkbox | Tích chọn/bỏ chọn từng tài khoản hoặc tích chọn tất cả trên Header. Hệ thống tự động cập nhật dòng thông tin `Đã chọn: [Số lượng] tài khoản` theo thời gian thực. |
| 4 | Lưu | Button | Khi người dùng click nút "Lưu":<br>- **TH Chưa chọn tài khoản**: Chưa có tài khoản nào được tích chọn $\rightarrow$ Hệ thống hiển thị thông báo lỗi [MSG-ERR-SYS-004] ("Vui lòng chọn ít nhất một người dùng để thực hiện thao tác.").<br>- **TH Hợp lệ**: Hệ thống gán vai trò đang xem cho toàn bộ các tài khoản đã tích chọn, lưu CSDL, ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-002], đóng popup và làm mới bảng người dùng được gán tại Tab Người dùng được gán của [MH01 - Màn hình Thiết lập Vai trò & Phân quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh01). |
| 5 | Hủy | Button | Đóng Popup Modal, hủy bỏ thao tác gán và giữ nguyên dữ liệu. |

---

<a id="vt-mh04"></a>
##### 4.3.1.1.6. MH04 - [POPUP-CFM-002] - Popup Xác nhận gỡ vai trò khỏi người dùng

###### 4.3.1.1.6.1. Màn hình

![Popup Xác nhận gỡ vai trò khỏi người dùng](images/UC600.04.MH01.png)

###### 4.3.1.1.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup Xác nhận gỡ vai trò** | - | - | - | Hiển thị dạng Popup Modal xác nhận. |
| Tiêu đề popup | String(100) | - | Xác nhận gỡ vai trò | Control UI: Text hiển thị (Header). |
| Nội dung cảnh báo | String(500) | - | Theo bản ghi | Control UI: Text hiển thị.<br>- Hiển thị nội dung: *"Bạn có chắc chắn muốn gỡ vai trò [Tên vai trò] khỏi người dùng [Tên người dùng] không?"*. |
| Đồng ý | Button | - | - | Control UI: Nút bấm xác nhận tại footer popup. |
| Hủy | Button | - | - | Control UI: Nút bấm hủy tại footer popup. |

###### 4.3.1.1.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Khi người dùng click "Đồng ý":<br>- Hệ thống gỡ vai trò đang chọn khỏi tài khoản người dùng tương ứng, hủy liên kết vai trò trong CSDL, ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-002], đóng popup và làm mới bảng người dùng được gán tại Tab Người dùng được gán của [MH01 - Màn hình Thiết lập Vai trò & Phân quyền - Thiết lập Vai trò & Phân quyền - Quản trị hệ thống (Website Quản trị)](#vt-mh01).<br>- Tài khoản người dùng sau khi bị gỡ khỏi vai trò sẽ không được phép truy cập và thao tác vào các chức năng theo phân quyền của vai trò đã gỡ bỏ (áp dụng ngay từ phiên làm việc tiếp theo hoặc sau khi làm mới trang). Các quyền hạn thuộc các vai trò khác của người dùng (nếu có) vẫn được giữ nguyên; trường hợp người dùng không còn vai trò nào thì không được phép truy cập vào các phân hệ nghiệp vụ. |
| 2 | Hủy | Button | Đóng Popup Modal, giữ nguyên vai trò của người dùng. |
