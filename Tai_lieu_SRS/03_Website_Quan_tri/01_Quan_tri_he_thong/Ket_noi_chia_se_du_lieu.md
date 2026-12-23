<a id="kncs-tong-quan" name="kncs-tong-quan"></a>
#### 4.3.1.23. Kết nối chia sẻ dữ liệu

<a id="kncs-muc-dich" name="kncs-muc-dich"></a>
##### 4.3.1.23.1. Mục đích

Chức năng Kết nối chia sẻ dữ liệu cho phép người dùng được phân quyền quản lý các đối tác gọi cổng API chia sẻ dữ liệu của hệ thống, quản lý danh sách API chia sẻ, theo dõi hồ sơ đối tác gửi qua API và kết quả thực hiện API. Tài liệu mô tả chức năng theo hiện trạng màn hình trên môi trường Dev, đọc ngày 07/12/2026.

- Đối tác kết nối: tra cứu, thêm mới, cập nhật, xem chi tiết, xóa đối tác; khai báo API được phép gọi, số lượt gọi tối đa mỗi phút, phương thức xác thực, danh sách IP cho phép.
- API chia sẻ: tra cứu, thêm mới từ các API đã cài ở cổng đối tác, cập nhật, xem chi tiết, xóa API.
- Hồ sơ tiếp nhận qua API: tra cứu, xem chi tiết hồ sơ và gói tin đối tác gửi.
- Kết quả thực hiện API: thống kê theo khoảng ngày cho API tiếp nhận dữ liệu và API chia sẻ dữ liệu.
- Quy chuẩn giao thức, định dạng dữ liệu, xác thực và nhật ký kết nối theo [Quy chuẩn kỹ thuật và Bảo mật kết nối API - Phân hệ Tích hợp và Chia sẻ dữ liệu qua API - Website Quản trị](../04_Tich_hop_va_chia_se_du_lieu.md).

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Kết nối chia sẻ dữ liệu - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-ket-noi-chia-se).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị và có quyền theo mục a.

<a id="kncs-quy-tac-chung" name="kncs-quy-tac-chung"></a>
*c. Quy tắc chung*

1. **Menu và tab.** Chức năng mở từ menu `Quản trị hệ thống` > `Tích hợp và đồng bộ` > `Kết nối chia sẻ dữ liệu`. Màn hình có 04 tab dạng nút bo tròn, đặt ngay dưới tiêu đề: `Đối tác kết nối` ([MH01](#kncs-mh01)), `API chia sẻ` ([MH04](#kncs-mh04)), `Hồ sơ tiếp nhận qua API` ([MH07](#kncs-mh07)), `Kết quả thực hiện API` ([MH09](#kncs-mh09)). Tab mặc định khi mở chức năng là `Đối tác kết nối`. Tab đang chọn có nền xanh đậm, chữ trắng.
2. **Khối điều kiện tìm kiếm thu gọn được.** Khối điều kiện tìm kiếm của mỗi tab mặc định mở rộng, góc phải khối có nút `Thu gọn`. Khi thu gọn, khối chỉ còn nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị đã nhập trong khối được giữ nguyên.
3. **Mã không đổi sau khi tạo.** Ô `Mã đối tác` tại [MH02](#kncs-mh02) và ô `Mã API` tại [MH05](#kncs-mh05) bị Disabled khi cập nhật, vì đối tác và cổng API nhận diện bản ghi theo mã.
4. <a id="kncs-qt-xac-thuc" name="kncs-qt-xac-thuc"></a>**Xác thực của đối tác.** Mỗi đối tác có `Client ID` dạng `CLIENT_[Mã đối tác]`. Hệ thống tạo client này trên hệ thống xác thực tập trung (Keycloak) khi lưu đối tác. Đối tác gửi `Mã đối tác` trong header `X-Partner-Code`. Đối tác dùng một hoặc cả hai phương thức xác thực:
   - `Token + chữ ký HMAC`: đối tác gửi token và chữ ký HMAC của gói tin, ký bằng khóa ký HMAC do hệ thống cấp.
   - `Client ID + Client secret (header)`: đối tác gửi `X-Client-ID` và `X-Client-Secret` trong header, theo [Thông tin kết nối - Hướng dẫn kết nối API Hệ thống GQTTHC - Tài liệu tích hợp](../../../Tai_lieu_tich_hop/1.%20Dịch%20vụ%20công/Huong_dan_ket_noi_cong_API_GQTTHC_BTNN.md).
5. **Không hiển thị đầy đủ khóa bí mật.** Cột và trường `Khóa ký HMAC` tại [MH01](#kncs-mh01), [MH03](#kncs-mh03) chỉ hiển thị gợi ý dạng `[04 ký tự đầu]…[04 ký tự cuối]`. Màn hình danh sách và màn hình chi tiết không hiển thị Client secret.
6. **Trạng thái đối tác và API.** Đối tác và API chia sẻ có 02 trạng thái: `Đang hoạt động` (nhãn xanh lá) và `Ngừng hoạt động` (nhãn xám). Khi API ở trạng thái `Ngừng hoạt động`, cổng API chặn mọi lượt gọi API này và người dùng không cấp mới API này cho đối tác tại [MH02](#kncs-mh02).
7. <a id="kncs-qt-xoa" name="kncs-qt-xoa"></a>**Xóa bản ghi.** Thao tác `Xóa` tại [MH01](#kncs-mh01) và [MH04](#kncs-mh04) mở popup xác nhận [MSG-CFM-SYS-001], trong đó `[Tên bản ghi]` là `Tên đối tác` hoặc `Tên API (tiếng Việt)` của dòng. Popup có nút `Hủy bỏ` và `Đồng ý`.
   - Người dùng click `Đồng ý`: Hệ thống xóa bản ghi, hiển thị [MSG-SUC-SYS-006] dạng Toast và tải lại lưới.
   - Người dùng click `Hủy bỏ`: Hệ thống đóng popup, không xóa.
8. <a id="kncs-qt-ho-so" name="kncs-qt-ho-so"></a>**Hồ sơ tiếp nhận qua API.** Mỗi lượt đối tác gọi một API thuộc nhóm `Tiếp nhận hồ sơ` tạo 01 hồ sơ tiếp nhận qua API.
   - `Số tiếp nhận` có dạng `API-yyyyMMdd-nnnnnn`, trong đó `yyyyMMdd` là ngày nhận và `nnnnnn` là số thứ tự 06 chữ số.
   - Hồ sơ có 03 trạng thái: `Chờ xử lý` (nhãn vàng), `Đã tiếp nhận` (nhãn xanh lá), `Từ chối` (nhãn đỏ).
   - Hệ thống tự xử lý hồ sơ nhận được, `Người xử lý` ghi là `system`. Hồ sơ Yêu cầu bồi thường được chuyển vào màn Tiếp nhận hồ sơ của phân hệ Bồi thường nhà nước theo [Bảng Nguồn hồ sơ - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-nguon-ho-so). Khi đó `Ghi chú` của hồ sơ ghi đơn vị nhận và mã vụ việc, ví dụ `Đã chuyển vào màn Tiếp nhận của [Tên đơn vị], mã vụ việc [Mã vụ việc].`.
   - Thao tác `Tiếp nhận` và `Từ chối` tại [MH07](#kncs-mh07) chỉ thực hiện được khi hồ sơ ở trạng thái `Chờ xử lý`.
9. **Định dạng thời điểm.** Mọi thời điểm của chức năng hiển thị dạng `dd/mm/yyyy HH:mm`.
10. **Lưới danh sách.** Mọi lưới của chức năng theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach).
    - Mặc định 20 dòng/trang. Ô `Số dòng hiển thị` cho chọn 10, 20, 50 hoặc 100 dòng/trang. Thanh phân trang hiển thị `Hiển thị [từ]-[đến] trong tổng số [n] bản ghi`.
    - Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, nội dung [MSG-INF-SYS-001].
    - Lưới có cột `Thao tác` thì cột này cố định bên phải khi bảng cuộn ngang, các nút nằm trên một dòng.

---

<a id="kncs-mh01" name="kncs-mh01"></a>
##### 4.3.1.23.2. MH01 - Màn hình Danh sách đối tác kết nối

###### 4.3.1.23.2.1. Màn hình

![MH01 - Màn hình Danh sách đối tác kết nối](images/KNCS_MH01_Doi_tac_ket_noi.png)

###### 4.3.1.23.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Kết nối chia sẻ dữ liệu` | Control UI: Page Header.<br>- Dòng mô tả dưới tiêu đề: `Đối tác kết nối cổng API, API chia sẻ, hồ sơ tiếp nhận qua API và kết quả thực hiện API chia sẻ dữ liệu`. |
| Thanh tab | Tab | - | `Đối tác kết nối` | Control UI: Tab dạng nút bo tròn, đặt dưới tiêu đề màn hình.<br>- Gồm:<br>+ `Đối tác kết nối`<br>+ `API chia sẻ`<br>+ `Hồ sơ tiếp nhận qua API`<br>+ `Kết quả thực hiện API`<br>- Tab đang chọn nền xanh đậm, chữ trắng. |
| **I. Khối điều kiện tìm kiếm** | Section | - | Mở rộng | Control UI: Accordion.<br>- Thu gọn, mở rộng theo quy tắc 2 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-quy-tac-chung).<br>- Các điều kiện có giá trị được kết hợp với nhau (điều kiện AND). |
| Mã đối tác | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã đối tác`.<br>- Tìm gần đúng, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Tên đối tác | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên đối tác`.<br>- Tìm gần đúng, không phân biệt chữ hoa và chữ thường, không phân biệt dấu. |
| Loại đối tác | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm:<br>+ `Ngân hàng / Tổ chức tín dụng`<br>+ `Cổng Dịch vụ công Quốc gia`<br>+ `Cơ quan nhà nước`<br>+ `Khác` |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm:<br>+ `Đang hoạt động`<br>+ `Ngừng hoạt động` |
| Xóa bộ lọc | Button | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | Button | - | - | Control UI: Button.<br>- Đặt bên phải nút `Xóa bộ lọc`. |
| **II. Danh sách đối tác kết nối** | Section | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách đối tác kết nối` bên trái, nút `Thêm mới` bên phải cùng hàng.<br>- Tải dữ liệu khi mở tab.<br>- Sắp xếp mặc định theo `Mã đối tác` tăng dần.<br>- Phân trang, dòng không có dữ liệu và cột `Thao tác` theo quy tắc 10 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-quy-tac-chung). |
| Thêm mới | Button | - | - | Control UI: Button.<br>- Nút chính, có biểu tượng dấu cộng. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã đối tác | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm. |
| Tên đối tác | String(255) | - | Theo bản ghi | Control UI: Label. |
| Loại đối tác | Enum(String(100)) | - | Theo bản ghi | Control UI: Label. |
| API được phép gọi | List(String(100)) | - | Theo bản ghi | Control UI: Label dạng thẻ.<br>- Mỗi API là 01 thẻ ghi `Mã API`.<br>- Các API chia sẻ giá trị của một danh mục (mã dạng `SHARE_CATALOG_[Mã danh mục]`) gộp thành 01 thẻ `Danh mục ([n])`, trong đó `[n]` là số API danh mục; rê chuột lên thẻ hiển thị danh sách mã API của thẻ.<br>- API `SHARE_CATALOG_TYPES` hiển thị thẻ riêng.<br>- Đối tác chưa được cấp API thì ô để trống. |
| Số lượt gọi tối đa/phút | Integer(6) | - | Theo bản ghi | Control UI: Label.<br>- Căn phải. |
| Khóa ký HMAC | String(20) | - | Theo bản ghi | Control UI: Label.<br>- Font monospace.<br>- Hiển thị gợi ý khóa theo quy tắc 5 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-quy-tac-chung).<br>- Đối tác chưa được cấp khóa: hiển thị `—`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Đang hoạt động`: nhãn xanh lá.<br>- `Ngừng hoạt động`: nhãn xám. |
| Thao tác | Action | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Xem`, `Sửa`, `Lấy client secret Keycloak`, `Cấp khóa bí mật`, `Xóa`.<br>- Rê chuột lên biểu tượng hiển thị tooltip là tên thao tác. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination. |

###### 4.3.1.23.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn tab | Tab | - Hệ thống hiển thị nội dung của tab được chọn: `Đối tác kết nối` là MH01, `API chia sẻ` là [MH04 - Màn hình Danh sách API chia sẻ - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh04), `Hồ sơ tiếp nhận qua API` là [MH07 - Màn hình Danh sách hồ sơ tiếp nhận qua API - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh07), `Kết quả thực hiện API` là [MH09 - Màn hình Kết quả thực hiện API - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh09).<br>- Điều kiện tìm kiếm và trang đang xem của từng tab được giữ khi chuyển tab. |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các đối tác thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH1 - Không có dữ liệu trả về**: Lưới hiển thị 01 dòng [MSG-INF-SYS-001].<br>- **TH Hợp lệ**: Lưới hiển thị các đối tác tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện về giá trị mặc định (ô chữ trống, ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH02 - Popup Thêm mới / Cập nhật đối tác kết nối - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh02) ở chế độ thêm mới. |
| 6 | Xem | Icon button | Hệ thống mở [MH03 - Popup Chi tiết đối tác kết nối - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh03) của đối tác trên dòng. |
| 7 | Sửa | Icon button | Hệ thống mở [MH02 - Popup Thêm mới / Cập nhật đối tác kết nối - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh02) ở chế độ cập nhật, điền sẵn dữ liệu của đối tác. |
| 8 | Lấy client secret Keycloak | Icon button | - Tooltip `Lấy client secret Keycloak`.<br>- Thao tác áp dụng cho client `CLIENT_[Mã đối tác]` của đối tác trên dòng.<br>- Nội dung popup của thao tác chưa được mô tả trong bản này. |
| 9 | Cấp khóa bí mật | Icon button | - Tooltip `Cấp khóa bí mật`.<br>- Thao tác áp dụng cho đối tác trên dòng; kết quả cập nhật cột `Khóa ký HMAC` và trường `Thời điểm cấp khóa` tại MH03.<br>- Nội dung popup của thao tác chưa được mô tả trong bản này. |
| 10 | Xóa | Icon button | Hệ thống xử lý theo quy tắc 7 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-qt-xoa), trong đó `[Tên bản ghi]` là `Tên đối tác` của dòng. |
| 11 | Phân trang | Pagination | Hệ thống chuyển trang hoặc đổi số dòng hiển thị (về trang 1), giữ điều kiện tìm kiếm. |

---

<a id="kncs-mh02" name="kncs-mh02"></a>
##### 4.3.1.23.3. MH02 - Popup Thêm mới / Cập nhật đối tác kết nối

###### 4.3.1.23.3.1. Màn hình

![MH02 - Popup Thêm mới / Cập nhật đối tác kết nối](images/KNCS_MH02_Popup_Doi_tac.png)

###### 4.3.1.23.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Popup | Section | - | - | Control UI: Popup.<br>- Mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01).<br>- Tiêu đề `Thêm mới đối tác kết nối` khi thêm mới, `Cập nhật đối tác kết nối` khi cập nhật. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột; `API được phép gọi`, `Phương thức xác thực`, `Danh sách IP cho phép`, `Mô tả` chiếm cả hai cột.<br>- Chân popup có nút `Hủy` và `Lưu`. |
| Mã đối tác | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Chỉ nhận chữ HOA, số và dấu gạch dưới: chữ thường tự đổi thành chữ HOA khi gõ, ký tự khác bị bỏ.<br>- Dòng hướng dẫn dưới ô: `Chữ HOA, số, gạch dưới (chữ thường tự đổi thành HOA, ký tự khác bị bỏ) - đối tác gửi trong header X-Partner-Code; không đổi được sau khi tạo`.<br>- Disabled khi cập nhật. |
| Tên đối tác | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text. |
| Loại đối tác | Enum(String(100)) | Có | `Ngân hàng / Tổ chức tín dụng` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>- Gồm:<br>+ `Ngân hàng / Tổ chức tín dụng`<br>+ `Cổng Dịch vụ công Quốc gia`<br>+ `Cơ quan nhà nước`<br>+ `Khác` |
| Client ID | String(60) | - | Trống (Thêm mới), `CLIENT_[Mã đối tác]` (Cập nhật) | Control UI: Input text (Read-only).<br>- Dòng hướng dẫn dưới ô: `Tự sinh theo mã đối tác (CLIENT_<mã>); hệ thống tạo client này trên Keycloak khi lưu`. |
| API được phép gọi | List(String(100)) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox chọn nhiều có tìm kiếm.<br>- Placeholder: `Tìm theo mã, tên hoặc đường dẫn API`.<br>- Nguồn: các API `Đang hoạt động` tại [MH04 - Màn hình Danh sách API chia sẻ](#kncs-mh04), xếp theo `Nhóm API` rồi `Thứ tự hiển thị`; mỗi lựa chọn hiển thị `[Mã API] - [Tên API (tiếng Việt)]`.<br>- Tìm gần đúng theo mã, tên tiếng Việt hoặc đường dẫn API, không phân biệt dấu.<br>- Mỗi API đã chọn là 01 thẻ ghi `Mã API` trong ô, có nút `×` để bỏ chọn. |
| Số lượt gọi tối đa/phút | Integer(6) | Có | `60` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input number.<br>- Số nguyên từ 1.<br>- Cổng API giới hạn số lượt gọi của đối tác trong mỗi phút theo giá trị này. |
| Trạng thái | Enum(String(50)) | Có | `Đang hoạt động` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Radio button.<br>- Gồm:<br>+ `Đang hoạt động`<br>+ `Ngừng hoạt động` |
| Phương thức xác thực | List(Enum(String(50))) | Có | `Token + chữ ký HMAC` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Checkbox group.<br>- Gồm:<br>+ `Token + chữ ký HMAC`<br>+ `Client ID + Client secret (header)`<br>- Dòng hướng dẫn dưới nhóm: `Cách đối tác xác thực khi gọi API chia sẻ; chọn một hoặc cả hai`.<br>- Phải chọn ít nhất 01 phương thức.<br>- Ý nghĩa theo quy tắc 4 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-qt-xac-thuc). |
| Danh sách IP cho phép | Text(1000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Hiển thị 02 dòng, có bộ đếm ký tự `[n]/1000` dưới ô.<br>- Dòng hướng dẫn dưới ô: `IP hoặc dải CIDR IPv4, phân cách dấu phẩy. Để trống: không giới hạn IP`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Hiển thị 02 dòng, có bộ đếm ký tự `[n]/500` dưới ô. |
| Hủy | Button | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | Button | - | - | Control UI: Button.<br>- Nút chính. |

###### 4.3.1.23.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc**: Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô (với `Phương thức xác thực`: dưới nhóm checkbox khi chưa chọn phương thức nào), đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu**: Khi thêm mới, `Mã đối tác` đã có ở một đối tác khác. Hệ thống hiển thị [MSG-ERR-VAL-009] dạng Inline dưới ô `Mã đối tác`, trong đó `[Tên trường]` là `Mã đối tác`. Không lưu.<br>- **TH Hợp lệ**: Hệ thống thực hiện:<br>+ Lưu đối tác với các giá trị đã nhập.<br>+ Khi thêm mới, tạo client `CLIENT_[Mã đối tác]` trên Keycloak theo quy tắc 4 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-qt-xac-thuc).<br>+ Đóng popup, hiển thị [MSG-SUC-APP-008] dạng Toast và tải lại lưới tại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01). |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề hoặc nhấn phím Esc. Hệ thống đóng popup như nút `Hủy`. |

---

<a id="kncs-mh03" name="kncs-mh03"></a>
##### 4.3.1.23.4. MH03 - Popup Chi tiết đối tác kết nối

###### 4.3.1.23.4.1. Màn hình

![MH03 - Popup Chi tiết đối tác kết nối](images/KNCS_MH03_Chi_tiet_doi_tac.png)

###### 4.3.1.23.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Popup | Section | - | - | Control UI: Popup.<br>- Mở khi người dùng click icon `Xem` tại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01).<br>- Tiêu đề `Chi tiết đối tác kết nối`, góc phải có nút đóng `×`.<br>- Thân popup là bảng Nhãn - Giá trị, mỗi dòng 02 cặp; nhãn nền xám nhạt.<br>- Giá trị trống hiển thị `—`.<br>- Chân popup có nút `Đóng`. |
| Mã đối tác | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên đối tác | String(255) | - | Theo bản ghi | Control UI: Label. |
| Loại đối tác | Enum(String(100)) | - | Theo bản ghi | Control UI: Label. |
| Client ID | String(60) | - | Theo bản ghi | Control UI: Label.<br>- `CLIENT_[Mã đối tác]`. |
| Số lượt gọi tối đa/phút | Integer(6) | - | Theo bản ghi | Control UI: Label. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Label. |
| Khóa ký HMAC | String(20) | - | Theo bản ghi | Control UI: Label.<br>- Như cột `Khóa ký HMAC` tại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01). |
| Thời điểm cấp khóa | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm cấp khóa ký HMAC gần nhất, định dạng `dd/mm/yyyy HH:mm`. |
| API được phép gọi | List(Object) | - | Theo bản ghi | Control UI: Label, chiếm cả dòng, cuộn dọc khi dài.<br>- Gom theo `Nhóm API`, mỗi nhóm có dòng tiêu đề in đậm `[Nhóm API] ([n])`, `[n]` là số API của nhóm.<br>- Mỗi API hiển thị `[Mã API] - [Tên API (tiếng Việt)]`, dòng dưới là nhãn phương thức (`GET`, `POST`) và đường dẫn API font monospace. |
| Phương thức xác thực | List(Enum(String(50))) | - | Theo bản ghi | Control UI: Label.<br>- Các phương thức đã chọn, phân cách dấu phẩy. |
| Danh sách IP cho phép | Text(1000) | - | Theo bản ghi | Control UI: Label. |
| Mô tả | Text(500) | - | Theo bản ghi | Control UI: Label. |
| Đóng | Button | - | - | Control UI: Button. |

###### 4.3.1.23.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Người dùng click `Đóng`, `×` hoặc nhấn phím Esc. Hệ thống đóng popup và quay lại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01). |

---

<a id="kncs-mh04" name="kncs-mh04"></a>
##### 4.3.1.23.5. MH04 - Màn hình Danh sách API chia sẻ

###### 4.3.1.23.5.1. Màn hình

![MH04 - Màn hình Danh sách API chia sẻ](images/KNCS_MH04_API_chia_se.png)

###### 4.3.1.23.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tab `API chia sẻ` | Tab | - | - | Control UI: Tab.<br>- Mở khi người dùng click tab `API chia sẻ`; tiêu đề màn hình và thanh tab như [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01). |
| **I. Khối điều kiện tìm kiếm** | Section | - | Mở rộng | Control UI: Accordion.<br>- Như khối điều kiện tìm kiếm tại MH01. |
| Mã API | String(100) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã API`.<br>- Tìm gần đúng, không phân biệt chữ hoa và chữ thường. |
| Tên API | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên API`.<br>- Tìm gần đúng theo `Tên API (tiếng Việt)` hoặc `Tên API (tiếng Anh)`, không phân biệt chữ hoa và chữ thường, không phân biệt dấu. |
| Nhóm API | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm:<br>+ `Tiếp nhận hồ sơ`<br>+ `Chia sẻ địa bàn & tổ chức`<br>+ `Chia sẻ danh mục` |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm:<br>+ `Đang hoạt động`<br>+ `Ngừng hoạt động` |
| Xóa bộ lọc | Button | - | - | Control UI: Button. |
| Tìm kiếm | Button | - | - | Control UI: Button. |
| **II. Danh sách API chia sẻ** | Section | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách API chia sẻ` bên trái, nút `Thêm mới` bên phải cùng hàng.<br>- Sắp xếp mặc định theo `Thứ tự hiển thị` tăng dần.<br>- Phân trang, dòng không có dữ liệu và cột `Thao tác` theo quy tắc 10 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-quy-tac-chung). |
| Thêm mới | Button | - | - | Control UI: Button. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã API | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm. |
| Tên API | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `Tên API (tiếng Việt)`. |
| Nhóm API | Enum(String(100)) | - | Theo bản ghi | Control UI: Label. |
| Đường dẫn API | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Nhãn phương thức (`GET` nền xanh dương nhạt, `POST` nền xanh lá nhạt), bên phải là đường dẫn API font monospace. |
| Mô tả | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Dòng đầu của `Mô tả (mẫu đầu vào)`, font monospace; dài thì cắt bằng dấu `…`, rê chuột hiển thị đủ nội dung.<br>- Không có mô tả: hiển thị `—`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Đang hoạt động`: nhãn xanh lá.<br>- `Ngừng hoạt động`: nhãn xám. |
| Số đối tác được cấp | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số đối tác có API này trong `API được phép gọi`. |
| Thao tác | Action | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Xem`, `Sửa`, `Xóa`.<br>- Rê chuột lên biểu tượng hiển thị tooltip là tên thao tác. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination. |

###### 4.3.1.23.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Như chức năng cùng tên tại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01). |
| 2 | Tìm kiếm | Button | Hệ thống tìm các API thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH1 - Không có dữ liệu trả về**: Lưới hiển thị 01 dòng [MSG-INF-SYS-001].<br>- **TH Hợp lệ**: Lưới hiển thị các API tìm được, bắt đầu từ trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện về giá trị mặc định (ô chữ trống, ô chọn `Tất cả`) và tải lại danh sách. |
| 4 | Thêm mới | Button | Hệ thống mở [MH05 - Popup Thêm mới / Cập nhật API chia sẻ - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh05) ở chế độ thêm mới. |
| 5 | Xem | Icon button | Hệ thống mở [MH06 - Popup Chi tiết API chia sẻ - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh06) của API trên dòng. |
| 6 | Sửa | Icon button | Hệ thống mở [MH05 - Popup Thêm mới / Cập nhật API chia sẻ - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh05) ở chế độ cập nhật, điền sẵn dữ liệu của API. |
| 7 | Xóa | Icon button | - Hệ thống xử lý theo quy tắc 7 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-qt-xoa), trong đó `[Tên bản ghi]` là `Tên API (tiếng Việt)` của dòng.<br>- Sau khi xóa, mã API trở lại danh sách chọn của ô `Mã API` tại MH05. |
| 8 | Phân trang | Pagination | Hệ thống chuyển trang hoặc đổi số dòng hiển thị (về trang 1), giữ điều kiện tìm kiếm. |

---

<a id="kncs-mh05" name="kncs-mh05"></a>
##### 4.3.1.23.6. MH05 - Popup Thêm mới / Cập nhật API chia sẻ

###### 4.3.1.23.6.1. Màn hình

![MH05 - Popup Thêm mới / Cập nhật API chia sẻ](images/KNCS_MH05_Popup_API.png)

###### 4.3.1.23.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Popup | Section | - | - | Control UI: Popup.<br>- Mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH04 - Màn hình Danh sách API chia sẻ](#kncs-mh04).<br>- Tiêu đề `Thêm mới API chia sẻ` khi thêm mới, `Cập nhật API chia sẻ` khi cập nhật. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột; `Đường dẫn API`, `Trạng thái`, `Mô tả (mẫu đầu vào)` chiếm cả hai cột.<br>- Chân popup có nút `Hủy` và `Lưu`. |
| Mã API | Enum(String(100)) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>- Placeholder: `Chọn mã API đã cài`.<br>- Nguồn: các API đã cài ở cổng đối tác (do mã nguồn của cổng khai báo) mà chưa có trong danh sách tại MH04; mỗi lựa chọn hiển thị `[Mã API] - [Phương thức] [Đường dẫn API]`.<br>- Dòng hướng dẫn dưới ô: `Chọn trong các API đã cài ở cổng đối tác mà chưa khai ở danh sách này`.<br>- Khi người dùng chọn mã, Hệ thống điền `Nhóm API`, `Phương thức`, `Đường dẫn API` của API đó.<br>- Disabled khi cập nhật. |
| Nhóm API | String(100) | - | Theo `Mã API` | Control UI: Input text (Read-only).<br>- Dòng hướng dẫn dưới ô: `Do mã nguồn của cổng đối tác quyết định, không sửa ở đây`. |
| Tên API (tiếng Việt) | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text. |
| Tên API (tiếng Anh) | String(255) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text. |
| Phương thức | String(10) | - | Theo `Mã API` | Control UI: Input text (Read-only).<br>- `GET` hoặc `POST`. |
| Thứ tự hiển thị | Integer(6) | Có | `100` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input number.<br>- Số nguyên từ 0.<br>- Dùng để sắp xếp API tại MH04 và trong ô `API được phép gọi` tại [MH02 - Popup Thêm mới / Cập nhật đối tác kết nối](#kncs-mh02). |
| Đường dẫn API | String(500) | - | Theo `Mã API` | Control UI: Input text (Read-only). |
| Trạng thái | Enum(String(50)) | Có | `Đang hoạt động` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Radio button.<br>- Gồm:<br>+ `Đang hoạt động`<br>+ `Ngừng hoạt động`<br>- Dòng hướng dẫn dưới nhóm: `Ngừng hoạt động: cổng chặn mọi lượt gọi API này và không cấp mới được cho đối tác`. |
| Mô tả (mẫu đầu vào) | Text(4000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Hiển thị 06 dòng, font monospace, có bộ đếm ký tự `[n]/4000` dưới ô.<br>- Dòng hướng dẫn dưới ô: `Dòng đầu là dòng yêu cầu mẫu; các dòng sau giải thích tham số, header và thân JSON mẫu`. |
| Hủy | Button | - | - | Control UI: Button. |
| Lưu | Button | - | - | Control UI: Button.<br>- Nút chính. |

###### 4.3.1.23.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc**: Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH Hợp lệ**: Hệ thống thực hiện:<br>+ Lưu API với các giá trị đã nhập; ghi `Cập nhật lần cuối` là thời điểm lưu.<br>+ Khi thêm mới, bỏ mã API vừa lưu khỏi danh sách chọn của ô `Mã API`.<br>+ Đóng popup, hiển thị [MSG-SUC-APP-008] dạng Toast và tải lại lưới tại [MH04 - Màn hình Danh sách API chia sẻ](#kncs-mh04). |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề hoặc nhấn phím Esc. Hệ thống đóng popup như nút `Hủy`. |

---

<a id="kncs-mh06" name="kncs-mh06"></a>
##### 4.3.1.23.7. MH06 - Popup Chi tiết API chia sẻ

###### 4.3.1.23.7.1. Màn hình

![MH06 - Popup Chi tiết API chia sẻ](images/KNCS_MH06_Chi_tiet_API.png)

###### 4.3.1.23.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Popup | Section | - | - | Control UI: Popup.<br>- Mở khi người dùng click icon `Xem` tại [MH04 - Màn hình Danh sách API chia sẻ](#kncs-mh04).<br>- Tiêu đề `Chi tiết API chia sẻ`, góc phải có nút đóng `×`.<br>- Thân popup là bảng Nhãn - Giá trị như [MH03 - Popup Chi tiết đối tác kết nối](#kncs-mh03).<br>- Chân popup có nút `Đóng`. |
| Mã API | String(100) | - | Theo bản ghi | Control UI: Label. |
| Nhóm API | String(100) | - | Theo bản ghi | Control UI: Label. |
| Tên API (tiếng Việt) | String(255) | - | Theo bản ghi | Control UI: Label. |
| Tên API (tiếng Anh) | String(255) | - | Theo bản ghi | Control UI: Label. |
| Phương thức | String(10) | - | Theo bản ghi | Control UI: Label. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Label. |
| Đường dẫn API | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Nhãn phương thức và đường dẫn API font monospace. |
| Thứ tự hiển thị | Integer(6) | - | Theo bản ghi | Control UI: Label. |
| Số đối tác được cấp | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Như cột cùng tên tại MH04. |
| Mô tả (mẫu đầu vào) | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Khối chữ font monospace, giữ xuống dòng, cuộn dọc khi dài.<br>- Góc phải khối có nút `Sao chép`. |
| Cập nhật lần cuối | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Đóng | Button | - | - | Control UI: Button. |

###### 4.3.1.23.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Sao chép | Button | Hệ thống chép toàn bộ `Mô tả (mẫu đầu vào)` vào bộ nhớ tạm và đổi nhãn nút thành `Đã sao chép` trong 02 giây. |
| 2 | Đóng | Button | Người dùng click `Đóng`, `×` hoặc nhấn phím Esc. Hệ thống đóng popup và quay lại [MH04 - Màn hình Danh sách API chia sẻ](#kncs-mh04). |

---

<a id="kncs-mh07" name="kncs-mh07"></a>
##### 4.3.1.23.8. MH07 - Màn hình Danh sách hồ sơ tiếp nhận qua API

###### 4.3.1.23.8.1. Màn hình

![MH07 - Màn hình Danh sách hồ sơ tiếp nhận qua API](images/KNCS_MH07_Ho_so_tiep_nhan.png)

###### 4.3.1.23.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tab `Hồ sơ tiếp nhận qua API` | Tab | - | - | Control UI: Tab.<br>- Mở khi người dùng click tab `Hồ sơ tiếp nhận qua API`; tiêu đề màn hình và thanh tab như [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01). |
| **I. Khối điều kiện tìm kiếm** | Section | - | Mở rộng | Control UI: Accordion.<br>- Như khối điều kiện tìm kiếm tại MH01. |
| Số tiếp nhận | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số tiếp nhận`.<br>- Tìm gần đúng, không phân biệt chữ hoa và chữ thường. |
| Mã hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã hồ sơ`.<br>- Tìm gần đúng, không phân biệt chữ hoa và chữ thường. |
| Đối tác | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm các đối tác tại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01), hiển thị `[Mã đối tác] - [Tên đối tác]`. |
| API | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm các API nhóm `Tiếp nhận hồ sơ` tại [MH04 - Màn hình Danh sách API chia sẻ](#kncs-mh04), hiển thị `[Mã API] - [Tên API (tiếng Việt)]`. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm:<br>+ `Chờ xử lý`<br>+ `Đã tiếp nhận`<br>+ `Từ chối` |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc hồ sơ có `Thời điểm nhận` từ ngày này. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Lọc hồ sơ có `Thời điểm nhận` đến hết ngày này. |
| Xóa bộ lọc | Button | - | - | Control UI: Button. |
| Tìm kiếm | Button | - | - | Control UI: Button. |
| **II. Danh sách hồ sơ tiếp nhận qua API** | Section | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách hồ sơ tiếp nhận qua API`; không có nút thêm mới.<br>- Sắp xếp mặc định theo `Thời điểm nhận` giảm dần.<br>- Phân trang, dòng không có dữ liệu và cột `Thao tác` theo quy tắc 10 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-quy-tac-chung). |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Số tiếp nhận | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chữ đậm.<br>- Dạng theo quy tắc 8 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-qt-ho-so). |
| Đối tác | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là `Tên đối tác`, dòng dưới chữ nhỏ màu xám là `Mã đối tác`. |
| API | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `[Mã API] - [Tên API (tiếng Việt)]`. |
| Thời điểm nhận | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Chờ xử lý`: nhãn vàng.<br>- `Đã tiếp nhận`: nhãn xanh lá.<br>- `Từ chối`: nhãn đỏ. |
| Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Mã hồ sơ hệ thống tạo từ hồ sơ tiếp nhận, ví dụ hồ sơ Yêu cầu bồi thường `BT-yyyy-xxx`.<br>- Chưa có mã hồ sơ: hiển thị `—`. |
| Thao tác | Action | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Xem`, `Tiếp nhận`, `Từ chối`.<br>- `Tiếp nhận`, `Từ chối`: Disabled khi hồ sơ không ở trạng thái `Chờ xử lý`, rê chuột hiển thị tooltip `Hồ sơ tiếp nhận qua API đã được xử lý, không thể thao tác lại.`. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination. |

###### 4.3.1.23.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Như chức năng cùng tên tại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01). |
| 2 | Tìm kiếm | Button | Hệ thống kiểm tra điều kiện ngày rồi tìm hồ sơ thỏa mãn đồng thời mọi điều kiện đã nhập:<br>- **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng `dd/mm/yyyy`. Hệ thống viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô. Không tìm kiếm.<br>- **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô. Không tìm kiếm.<br>- **TH3 - Không có dữ liệu trả về**: Lưới hiển thị 01 dòng [MSG-INF-SYS-001].<br>- **TH Hợp lệ**: Lưới hiển thị các hồ sơ tìm được, bắt đầu từ trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện về giá trị mặc định (ô chữ và ô ngày trống, ô chọn `Tất cả`), xóa lỗi tại ô và tải lại danh sách. |
| 4 | Xem | Icon button | Hệ thống mở [MH08 - Popup Chi tiết hồ sơ tiếp nhận qua API - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-mh08) của hồ sơ trên dòng. |
| 5 | Tiếp nhận | Icon button | - Chỉ thao tác được khi hồ sơ ở trạng thái `Chờ xử lý`, theo quy tắc 8 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-qt-ho-so).<br>- Nội dung popup và kết quả của thao tác chưa được mô tả trong bản này. |
| 6 | Từ chối | Icon button | - Chỉ thao tác được khi hồ sơ ở trạng thái `Chờ xử lý`, theo quy tắc 8 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-qt-ho-so).<br>- Nội dung popup và kết quả của thao tác chưa được mô tả trong bản này. |
| 7 | Phân trang | Pagination | Hệ thống chuyển trang hoặc đổi số dòng hiển thị (về trang 1), giữ điều kiện tìm kiếm. |

---

<a id="kncs-mh08" name="kncs-mh08"></a>
##### 4.3.1.23.9. MH08 - Popup Chi tiết hồ sơ tiếp nhận qua API

###### 4.3.1.23.9.1. Màn hình

![MH08 - Popup Chi tiết hồ sơ tiếp nhận qua API](images/KNCS_MH08_Chi_tiet_ho_so.png)

###### 4.3.1.23.9.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Popup | Section | - | - | Control UI: Popup.<br>- Mở khi người dùng click icon `Xem` tại [MH07 - Màn hình Danh sách hồ sơ tiếp nhận qua API](#kncs-mh07).<br>- Tiêu đề `Chi tiết hồ sơ tiếp nhận qua API`, góc phải có nút đóng `×`.<br>- Đầu thân popup là bảng Nhãn - Giá trị, mỗi dòng 03 cặp; bên dưới là khối `Dữ liệu gói tin`.<br>- Giá trị trống hiển thị `—`.<br>- Chân popup có nút `Đóng`. |
| Số tiếp nhận | String(50) | - | Theo bản ghi | Control UI: Label. |
| Đối tác | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `[Mã đối tác] - [Tên đối tác]`. |
| API | String(255) | - | Theo bản ghi | Control UI: Label.<br>- `[Mã API] - [Tên API (tiếng Việt)]`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Như cột `Trạng thái` tại MH07. |
| Thời điểm nhận | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Thời điểm xử lý | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm hồ sơ chuyển `Đã tiếp nhận` hoặc `Từ chối`, định dạng `dd/mm/yyyy HH:mm`. |
| Người xử lý | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Hồ sơ do Hệ thống tự xử lý: `system`. |
| Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Như cột `Mã hồ sơ` tại MH07. |
| Mã truy vết | String(64) | - | Hệ thống tự sinh | Control UI: Label.<br>- Font monospace.<br>- Dùng để tra các lời gọi ra hệ thống ngoài của lượt xử lý hồ sơ tại [MH01 - Màn hình Danh sách lời gọi hệ thống ngoài - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](Nhat_ky_tich_hop_he_thong.md#nkth-mh01). |
| Ghi chú | Text(1000) | - | Theo bản ghi | Control UI: Label, chiếm cả dòng.<br>- Kết quả xử lý hồ sơ, theo quy tắc 8 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-qt-ho-so). |
| Dữ liệu gói tin | Text | - | Theo bản ghi | Control UI: Label.<br>- Tiêu đề khối `Dữ liệu gói tin`.<br>- Thân gói tin đối tác gửi, định dạng JSON thụt lề, font monospace, cuộn dọc khi dài. |
| Đóng | Button | - | - | Control UI: Button. |

###### 4.3.1.23.9.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Người dùng click `Đóng`, `×` hoặc nhấn phím Esc. Hệ thống đóng popup và quay lại [MH07 - Màn hình Danh sách hồ sơ tiếp nhận qua API](#kncs-mh07). |

---

<a id="kncs-mh09" name="kncs-mh09"></a>
##### 4.3.1.23.10. MH09 - Màn hình Kết quả thực hiện API

###### 4.3.1.23.10.1. Màn hình

![MH09 - Màn hình Kết quả thực hiện API](images/KNCS_MH09_Ket_qua_API.png)

###### 4.3.1.23.10.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tab `Kết quả thực hiện API` | Tab | - | - | Control UI: Tab.<br>- Mở khi người dùng click tab `Kết quả thực hiện API`; tiêu đề màn hình và thanh tab như [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01).<br>- Hệ thống tải 02 bảng theo khoảng ngày mặc định khi mở tab. |
| **I. Khối điều kiện tìm kiếm** | Section | - | Mở rộng | Control UI: Accordion.<br>- Như khối điều kiện tìm kiếm tại MH01.<br>- 02 ô ngày xếp hai cột. |
| Từ ngày | Date | Không | Ngày hiện tại - 29 ngày | Control UI: Datepicker.<br>- Lọc theo ngày của lượt gọi API hoặc `Thời điểm nhận` của hồ sơ, từ ngày này. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc đến hết ngày này. |
| Xóa bộ lọc | Button | - | - | Control UI: Button. |
| Tìm kiếm | Button | - | - | Control UI: Button. |
| **II. Kết quả thực hiện API tiếp nhận dữ liệu** | Section | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề bảng `Kết quả thực hiện API tiếp nhận dữ liệu (UC676)`.<br>- Mỗi dòng là 01 cặp đối tác và API nhóm `Tiếp nhận hồ sơ` có hồ sơ tiếp nhận qua API trong khoảng ngày.<br>- Sắp xếp mặc định theo `Tổng` giảm dần.<br>- Phân trang và dòng không có dữ liệu theo quy tắc 10 tại [Quy tắc chung - Kết nối chia sẻ dữ liệu - Quản trị hệ thống (Website Quản trị)](#kncs-quy-tac-chung). |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Đối tác | String(255) | - | Theo dữ liệu | Control UI: Label.<br>- Dòng trên là `Tên đối tác`, dòng dưới chữ nhỏ màu xám là `Mã đối tác`. |
| API | String(255) | - | Theo dữ liệu | Control UI: Label.<br>- `[Mã API] - [Tên API (tiếng Việt)]`. |
| Chờ xử lý | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số hồ sơ trạng thái `Chờ xử lý` tại [MH07 - Màn hình Danh sách hồ sơ tiếp nhận qua API](#kncs-mh07). |
| Đã tiếp nhận | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số hồ sơ trạng thái `Đã tiếp nhận`. |
| Từ chối | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số hồ sơ trạng thái `Từ chối`. |
| Tổng | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Tổng 03 cột trạng thái. |
| **III. Kết quả thực hiện API chia sẻ dữ liệu** | Section | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề bảng `Kết quả thực hiện API chia sẻ dữ liệu (UC684)`.<br>- Mỗi dòng là 01 cặp đối tác và đường dẫn API được gọi trong khoảng ngày; mỗi đường dẫn đầy đủ (kể cả phần mã tệp ở cuối đường dẫn) là 01 dòng.<br>- Sắp xếp mặc định theo `Tổng` giảm dần.<br>- Phân trang và dòng không có dữ liệu như Bảng II. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Đối tác | String(255) | - | Theo dữ liệu | Control UI: Label.<br>- Như cột `Đối tác` của Bảng II.<br>- Lượt gọi không xác định được đối tác (ví dụ sai thông tin xác thực): hiển thị `—`. |
| Đường dẫn API | String(500) | - | Theo dữ liệu | Control UI: Label.<br>- Font monospace. |
| Tổng | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số lượt gọi. |
| Thành công | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số lượt gọi thành công. |
| Lỗi | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số lượt gọi lỗi. |
| Thời gian xử lý TB | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Thời gian xử lý trung bình của các lượt gọi, dạng `[n] ms`. |

###### 4.3.1.23.10.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Như chức năng cùng tên tại [MH01 - Màn hình Danh sách đối tác kết nối](#kncs-mh01). |
| 2 | Tìm kiếm | Button | Hệ thống kiểm tra điều kiện ngày rồi tính lại 02 bảng:<br>- **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng `dd/mm/yyyy`. Hệ thống viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô. Không tìm kiếm.<br>- **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô. Không tìm kiếm.<br>- **TH3 - Không có dữ liệu trả về**: Bảng không có dòng nào thỏa mãn hiển thị 01 dòng [MSG-INF-SYS-001].<br>- **TH Hợp lệ**: Hệ thống hiển thị số liệu của 02 bảng trong khoảng ngày đã chọn; ô ngày để trống thì không giới hạn phía đó. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa `Từ ngày`, `Đến ngày` về giá trị mặc định, xóa lỗi tại ô và tính lại 02 bảng. |
| 4 | Phân trang | Pagination | Hệ thống chuyển trang hoặc đổi số dòng hiển thị (về trang 1) của từng bảng, giữ điều kiện tìm kiếm. |
