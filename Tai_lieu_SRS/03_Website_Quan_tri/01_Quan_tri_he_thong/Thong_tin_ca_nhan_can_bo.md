#### 4.3.1.16. Thông tin cá nhân cán bộ

##### 4.3.1.16.1. Mục đích

\- Cho phép cán bộ đang đăng nhập Website Quản trị xem thông tin tài khoản của chính mình.

\- Màn hình phục vụ:
  + Xem thông tin tài khoản, cá nhân, tổ chức, chức vụ, chứng thư số công vụ, quyền hạn được gán
  + Cập nhật thông tin liên hệ: Họ và tên, Số điện thoại liên hệ, Email (Tên đăng nhập)
  + Tải lên, thay, xóa ảnh `Chữ ký/ký nháy`
  + Xem nhật ký hoạt động gần đây của tài khoản

*a. Phân quyền*

- Mọi tài khoản cán bộ đã đăng nhập Website Quản trị đều sử dụng được; không phân quyền chức năng riêng. [Inference]
- Phạm vi dữ liệu: chỉ thông tin của tài khoản đang đăng nhập; không xem, không sửa thông tin tài khoản khác.

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị theo [MH01 - Màn hình Đăng nhập cán bộ - Đăng nhập cán bộ - Quản trị hệ thống (Website Quản trị)](Dang_nhap_can_bo.md).

<a id="ttcn-quy-tac-chung"></a>
*c. Quy tắc chung*

| STT | Quy tắc | Mô tả |
| :--- | :--- | :--- |
| 1 | Nguồn dữ liệu | - Thông tin tài khoản, tổ chức, chức vụ, nhóm người dùng, vai trò, quyền hạn lấy theo [Quản lý tài khoản cán bộ - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md); tại màn hình này chỉ xem (Read-only).<br>- Chỉ cập nhật được thông tin liên hệ và ảnh chữ ký. |
| 2 | Số lượng ảnh | - Mỗi tài khoản có tối đa 01 ảnh `Chữ ký/ký nháy`.<br>- Tải ảnh mới thay thế ảnh đang có. |
| 3 | Quy định tệp ảnh | - Định dạng `.png`, `.jpg`, `.jpeg`.<br>- Dung lượng tối đa 1MB.<br>- Mỗi cạnh của ảnh (chiều rộng, chiều cao) từ 40 đến 2000 điểm ảnh. |
| 4 | Sử dụng ảnh `Chữ ký/ký nháy` | - Hệ thống đóng ảnh vào văn bản trình tại ô ký của cấp ký không ký số khi cấp đó áp dụng ký nháy (hồ sơ BTNN: thiết lập `Ký nháy` từng cấp tại [Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-thiet-lap-cap-ky); các phân hệ khác, gồm Báo cáo công tác BTNN: người trình tự thiết lập `Ký nháy` từng cấp khi trình).<br>- Các chức năng lấy chữ ký hình ảnh của cán bộ theo Thông tin cá nhân cán bộ dùng ảnh này, VD vị trí Người lập theo [Quy tắc chung - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-quy-tac). [Inference] |
| 5 | Văn bản đã đóng chữ ký | - Thay hoặc xóa ảnh không làm thay đổi văn bản đã đóng chữ ký trước đó; chỉ áp dụng cho lần đóng chữ ký sau. [Inference] |
| 6 | Nhật ký | - Tải lên, thay, xóa ảnh được ghi nhật ký hoạt động của tài khoản. [Inference] |

---

<a id="ttcn-mh01"></a>
##### 4.3.1.16.2. MH01 - Màn hình Thông tin cá nhân cán bộ

###### 4.3.1.16.2.1. Màn hình

![Màn hình Thông tin cá nhân cán bộ](images/MH_ThongTinCaNhanCanBo_01_Man_hinh.png)

![Khối Chữ ký/ký nháy - lỗi tệp ảnh không hợp lệ](images/MH_ThongTinCaNhanCanBo_02_Loi_tep.png)

###### 4.3.1.16.2.2. Mô tả thông tin trên màn hình

- Mở từ menu tài khoản tại góc phải thanh đầu trang Website Quản trị > `Thông tin cá nhân`.
- Màn hình gồm 2 cột: cột trái `Thông tin tài khoản & Cá nhân`, `Thông tin tổ chức & Chức vụ`; cột phải `Thông tin Chứng thư số công vụ`, `Quyền hạn hệ thống gán trực tiếp`, `Chữ ký/ký nháy`; cuối màn hình `Nhật ký hoạt động gần đây`.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Khối đầu trang** | Section | - | - | Control UI: Banner (Read-only).<br>- Ảnh đại diện (chữ viết tắt), Họ và tên, Chức vụ, trạng thái tài khoản.<br>- Thời điểm đăng nhập gần nhất, IP truy cập. |
| **I. Thông tin tài khoản & Cá nhân** | Section | - | - | Control UI: Card.<br>- Gồm Email (Tên đăng nhập), Họ và tên, Số điện thoại liên hệ.<br>- Email đồng thời là Tên đăng nhập của tài khoản.<br>- Nút `Chỉnh sửa` tại tiêu đề khối. |
| **II. Thông tin tổ chức & Chức vụ** | Section | - | - | Control UI: Card (Read-only).<br>- Gồm Đơn vị công tác, Chức vụ, Nhóm người sử dụng, Vai trò hệ thống. |
| <a id="ttcn-don-vi-cong-tac" name="ttcn-don-vi-cong-tac"></a>Đơn vị công tác | String | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Hiển thị dạng `[Tên đơn vị] - [Tên đơn vị cấp cha gần nhất]`, trong đó đơn vị cấp cha gần nhất là đơn vị cha trực tiếp của đơn vị công tác trên cây Cơ cấu tổ chức tại [MH01 - Màn hình Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](Quan_ly_co_cau_to_chuc.md#cctc-mh01).<br>- Chỉ hiển thị `[Tên đơn vị]` khi đơn vị công tác có Loại cơ quan `UBND cấp Phường/Xã` theo [DM_57 - Loại cơ quan - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-57), hoặc không có đơn vị cha trên cây Cơ cấu tổ chức. |
| **III. Thông tin Chứng thư số công vụ** | Section | - | - | Control UI: Card (Read-only).<br>- Có chứng thư: Nhà cung cấp, Mã số Serial CA, Thời hạn sử dụng, Trạng thái CA, nút `Kiểm tra thiết bị Token`.<br>- Không có chứng thư: thông báo `Chưa cấu hình chữ ký số`, Trạng thái CA `Không yêu cầu ký số`. |
| **IV. Quyền hạn hệ thống gán trực tiếp** | Section | - | - | Control UI: Card (Read-only).<br>- Danh sách quyền dạng nhãn. |
| <a id="ttcn-chu-ky-nhay"></a>**V. Chữ ký/ký nháy** | Section | - | - | Control UI: Card.<br>- Tiêu đề: icon bút + `Chữ ký/ký nháy`. |
| Mô tả | String(500) | - | `Ảnh PNG hoặc JPG nền trong suốt, tối đa 1 MB, mỗi cạnh từ 40 đến 2000 điểm ảnh. Ảnh được đóng vào văn bản trình ở cấp không ký số khi bạn chọn ký nháy.` | Control UI: Text (Read-only). |
| Ảnh chữ ký | Image | Không | Theo dữ liệu | Control UI: Image preview (Read-only).<br>- Nền ca-rô thể hiện vùng trong suốt của ảnh.<br>- Ảnh co theo khung, giữ tỉ lệ.<br>- Chưa có ảnh: khung nét đứt, icon ảnh và chữ `Chưa có ảnh`. |
| Thông tin tệp | String(300) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- `[Tên tệp] · [Thời điểm tải lên]`, thời điểm định dạng `dd/mm/yyyy HH:mm`.<br>- Chỉ hiển thị khi đã có ảnh. |
| Tải ảnh lên | Button | - | - | Control UI: Button viền xám, icon tải lên.<br>- Chỉ hiển thị khi chưa có ảnh. |
| Thay ảnh | Button | - | - | Control UI: Button viền xám, icon tải lên.<br>- Chỉ hiển thị khi đã có ảnh. |
| Xóa ảnh | Button | - | - | Control UI: Button viền đỏ, icon thùng rác.<br>- Chỉ hiển thị khi đã có ảnh. |
| Thông báo lỗi tệp | String(500) | - | Ẩn | Control UI: Text màu đỏ, dưới nút của khối.<br>- Hiển thị khi tệp chọn không hợp lệ; ẩn khi chọn tệp khác hoặc tải thành công. |
| **VI. Nhật ký hoạt động gần đây** | Section | - | 5 bản ghi/trang | Control UI: Data grid (Read-only).<br>- Cột: STT, Thời gian, IP Truy cập, Hành động / Tác vụ, Chi tiết nhật ký hoạt động, Trạng thái.<br>- Sắp xếp theo Thời gian giảm dần.<br>- Có phân trang. |

###### 4.3.1.16.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chỉnh sửa | Button | - Mở popup `Cập nhật thông tin liên hệ` gồm Họ và tên, Số điện thoại liên hệ, Email (Tên đăng nhập), đều bắt buộc, điền sẵn giá trị hiện tại.<br>- Cuối popup hiển thị khung `Lưu ý`: `Khi thay đổi Email thì tên đăng nhập cũng thay đổi.`<br>- `Lưu thay đổi`: cập nhật thông tin liên hệ, đóng popup, hiển thị [MSG-SUC-SYS-002].<br>- **TH1 - Bỏ trống trường bắt buộc**: tô viền đỏ ô bỏ trống, hiển thị [MSG-ERR-VAL-001] dưới ô; không lưu.<br>- **TH2 - Email đã được sử dụng**: Email đã nhập trùng Email (Tên đăng nhập) của tài khoản cán bộ khác: tô viền đỏ ô `Email (Tên đăng nhập)`, hiển thị [MSG-ERR-VAL-009] dưới ô (`[Tên trường]` = `Email (Tên đăng nhập)`, `[Giá trị]` = Email đã nhập); không lưu.<br>+ Phạm vi so: mọi tài khoản cán bộ khác trên toàn hệ thống, không phân biệt trạng thái tài khoản; không so với chính tài khoản đang đăng nhập.<br>+ So sánh không phân biệt chữ hoa chữ thường, bỏ khoảng trắng đầu và cuối.<br>- **TH3 - Email không đúng định dạng**: Email không theo dạng `tên@tên miền`, phần sau dấu chấm cuối gồm tối thiểu 2 chữ cái: tô viền đỏ ô `Email (Tên đăng nhập)`, hiển thị [MSG-ERR-VAL-002] dưới ô; không lưu.<br>- Sửa Email thì Tên đăng nhập của tài khoản đổi theo; thông tin trên chứng thư số công vụ không đổi. |
| 2 | Kiểm tra thiết bị Token | Button | - Chỉ hiển thị khi tài khoản có chứng thư số công vụ.<br>- Kiểm tra kết nối thiết bị Token ký số đang cắm trên máy. |
| 3 | Tải ảnh lên / Thay ảnh | Button | - Mở hộp chọn tệp của trình duyệt, chỉ chọn 01 tệp.<br>- Hệ thống kiểm tra tệp theo quy tắc 3 tại [Quy tắc chung - Thông tin cá nhân cán bộ - Quản trị hệ thống (Website Quản trị)](#ttcn-quy-tac-chung), theo thứ tự định dạng, dung lượng, kích thước.<br>- **TH Hợp lệ**: lưu ảnh cho tài khoản, thay ảnh cũ (nếu có); hiển thị ảnh xem trước, `[Tên tệp] · [Thời điểm tải lên]`, nút `Thay ảnh`, `Xóa ảnh`; hiển thị [MSG-SUC-SYS-002].<br>- **TH1 - Sai định dạng**: tệp không phải `.png`, `.jpg`, `.jpeg` hoặc không đọc được nội dung ảnh: hiển thị [MSG-ERR-FILE-007] (`Tệp không đúng định dạng. Chỉ chấp nhận .png, .jpg, .jpeg.`) dưới khối.<br>- **TH2 - Quá dung lượng**: tệp lớn hơn 1MB: hiển thị [MSG-ERR-FILE-008] dưới khối.<br>- **TH3 - Sai kích thước**: chiều rộng hoặc chiều cao nhỏ hơn 40 hoặc lớn hơn 2000 điểm ảnh: hiển thị [MSG-ERR-FILE-009] dưới khối.<br>- TH1, TH2, TH3: không lưu, giữ nguyên ảnh đang có. |
| 4 | Xóa ảnh | Button | - Hiển thị [POPUP-CFM-001] với [MSG-CFM-SYS-001] (`[Tên bản ghi]` = `Chữ ký/ký nháy`).<br>- `Xác nhận`: xóa ảnh; khối về trạng thái chưa có ảnh, chỉ còn nút `Tải ảnh lên`; hiển thị [MSG-SUC-SYS-006].<br>- `Hủy`: đóng popup, giữ nguyên ảnh. |
| 5 | Phân trang nhật ký | Pagination | - Chuyển trang danh sách `Nhật ký hoạt động gần đây`. |

---
