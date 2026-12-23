#### 4.3.1.21. Quản lý lịch làm việc

##### 4.3.1.21.1. Mục đích

Chức năng Quản lý lịch làm việc cho phép người dùng được phân quyền khai báo giờ làm việc từng thứ trong tuần và danh sách ngày nghỉ lễ, ngày làm bù của từng năm. Lịch làm việc là nguồn tính ngày hẹn trả kết quả của Hệ thống. Tài liệu mô tả chức năng theo hiện trạng môi trường Dev, đọc ngày 07/12/2026.

- Tra cứu lịch làm việc theo mã lịch, tên lịch, năm áp dụng và trạng thái.
- Thêm mới, sửa, xóa lịch làm việc.
- Khai báo ngày làm việc, giờ làm việc buổi sáng và buổi chiều của từng thứ trong tuần.
- Khai báo danh sách ngày nghỉ lễ và ngày làm bù của năm.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý lịch làm việc - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-lich-lam-viec).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị và có quyền theo mục a.

*c. Quy tắc chung*

1. <a id="llv-qt1" name="llv-qt1"></a>**Một lịch đang hoạt động cho mỗi năm.**<br>- Mỗi lịch làm việc áp dụng cho một `Năm áp dụng`.<br>- Một năm có thể có nhiều lịch, nhưng chỉ có tối đa 01 lịch ở trạng thái `Đang hoạt động`. Các lịch khác của năm đó ở trạng thái `Ngừng hoạt động`.<br>- `Mã` của lịch không trùng trên toàn Hệ thống, không phân biệt chữ hoa và chữ thường.
2. <a id="llv-qt2" name="llv-qt2"></a>**Dùng lịch để tính ngày hẹn trả kết quả.** Hệ thống dùng lịch `Đang hoạt động` của năm để xác định ngày làm việc và giờ làm việc khi tính ngày hẹn trả kết quả:<br>- Thứ có `Làm việc` được tích là ngày làm việc trong tuần, trong khung giờ của các buổi đã khai.<br>- Ngày có Loại `Nghỉ lễ` không tính là ngày làm việc, trong phạm vi `Buổi` đã chọn.<br>- Ngày có Loại `Làm bù` tính là ngày làm việc, kể cả khi rơi vào ngày nghỉ hằng tuần, trong phạm vi `Buổi` đã chọn.
3. <a id="llv-qt3" name="llv-qt3"></a>**Số ngày của một dòng ngày nghỉ, lễ, bù.**<br>- `Buổi` là `Cả ngày`: số ngày dương lịch từ `Từ ngày` đến `Đến ngày`, tính cả hai đầu.<br>- `Buổi` là `Buổi sáng` hoặc `Buổi chiều`: một nửa số ngày dương lịch trên, hiển thị với dấu phẩy thập phân, ví dụ `0,5`.
4. <a id="llv-qt4" name="llv-qt4"></a>**Lịch đang hoạt động không xóa được.** Người dùng chuyển lịch sang `Ngừng hoạt động` trước khi xóa.
5. <a id="llv-qt5" name="llv-qt5"></a>**Ghi nhật ký.** Hệ thống ghi mọi thao tác thêm, sửa, xóa lịch làm việc vào nhật ký hệ thống, gồm người thực hiện, thời điểm, thao tác, mã và tên lịch.

<a id="llv-mh01" name="llv-mh01"></a>

##### 4.3.1.21.2. MH01 - Màn hình Danh sách lịch làm việc

###### 4.3.1.21.2.1. Màn hình

![MH01 - Màn hình Danh sách lịch làm việc](images/LLV_MH01_Danh_sach.png)

###### 4.3.1.21.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Màn hình mở khi người dùng chọn menu `Quản trị hệ thống` > `Văn bản và lịch` > `Quản lý lịch làm việc`.<br>- Tiêu đề `Quản lý lịch làm việc`.<br>- Dòng mô tả bên dưới `Khai giờ làm việc từng thứ và danh sách ngày nghỉ lễ - nguồn tính ngày hẹn trả kết quả.` |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Mặc định mở rộng, không hiển thị tiêu đề khối khi mở.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải.<br>- Các ô xếp trên một hàng theo thứ tự `Mã lịch`, `Tên lịch`, `Năm áp dụng`, `Trạng thái`. |
| Mã lịch | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã lịch`.<br>- Tìm gần đúng theo Mã, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Tên lịch | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên lịch`.<br>- Tìm gần đúng theo Tên, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Năm áp dụng | Integer(4) | Không | `Tất cả` | Control UI: Datepicker.<br>- Ô chọn năm: click ô thì mở bảng 12 năm, có nút chuyển sang 10 năm trước và 10 năm sau.<br>- Khi chưa chọn năm, ô hiển thị `-- Tất cả --`. Đã chọn năm thì cuối ô có nút xóa nhanh.<br>- Lọc chính xác theo Năm áp dụng. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `-- Tất cả --`<br>+ `Đang hoạt động`<br>+ `Ngừng hoạt động` |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách lịch làm việc** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách lịch làm việc`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo Năm áp dụng giảm dần. Cùng năm thì lịch `Đang hoạt động` ở trên, rồi theo Mã tăng dần.<br>- Phân trang theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach), mặc định 20 dòng/trang.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên | String(255) | - | Theo bản ghi | Control UI: Label. |
| Năm áp dụng | Integer(4) | - | Theo bản ghi | Control UI: Label.<br>- Căn giữa. |
| Số ngày làm/tuần | Integer(1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải, dạng `[n] ngày/tuần`.<br>- n là số thứ có `Làm việc` được tích trong khối `1. Cấu hình ngày làm việc trong tuần`. |
| Số ngày nghỉ | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số dòng của khối `2. Danh sách ngày nghỉ / lễ / bù`, gồm cả dòng có Loại `Làm bù`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Đang hoạt động`: nhãn màu xanh lá.<br>- `Ngừng hoạt động`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`.<br>- Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.21.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 2 | Tìm kiếm | Button | Người dùng click nút hoặc nhấn Enter tại ô `Mã lịch`, `Tên lịch`. Hệ thống tìm các lịch thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về:** Lưới hiển thị duy nhất 01 dòng căn giữa, nội dung [MSG-INF-SYS-001].<br>- **TH Hợp lệ:** Lưới hiển thị các lịch tìm được, bắt đầu từ trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định và tải lại danh sách từ trang 1. |
| 4 | Thêm mới | Button | Hệ thống mở [MH02 - Popup Thêm mới / Cấu hình lịch làm việc](#llv-mh02) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH02. |
| 5 | Sửa | Icon button | Hệ thống mở [MH02 - Popup Thêm mới / Cấu hình lịch làm việc](#llv-mh02) ở chế độ cập nhật, điền sẵn dữ liệu của lịch. |
| 6 | Xóa | Icon button | Hệ thống hiển thị popup xác nhận [MSG-CFM-SYS-001], trong đó `[Tên bản ghi]` là `Tên` của lịch đặt trong ngoặc kép. Popup có tiêu đề `Xác nhận`, nút `Hủy bỏ` và `Đồng ý`. Người dùng click `Hủy bỏ` thì Hệ thống đóng popup, không xóa. Người dùng click `Đồng ý`:<br>- **TH1 - Lịch đang hoạt động:** Vi phạm quy tắc 4. Hệ thống hiển thị `Không xóa được lịch đang hoạt động. Chuyển lịch sang Ngừng hoạt động trước khi xóa.` dạng Toast. Không xóa.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Xóa lịch cùng cấu hình ngày làm việc và danh sách ngày nghỉ, lễ, bù của lịch.<br>+ Ghi nhật ký theo quy tắc 5.<br>+ Đóng popup, hiển thị [MSG-SUC-SYS-006] dạng Toast và tải lại lưới, giữ điều kiện tìm kiếm. |

<a id="llv-mh02" name="llv-mh02"></a>

##### 4.3.1.21.3. MH02 - Popup Thêm mới / Cấu hình lịch làm việc

###### 4.3.1.21.3.1. Màn hình

![MH02 - Popup Thêm mới / Cấu hình lịch làm việc - Phần đầu](images/LLV_MH02_Popup_Lich_1.png)

![MH02 - Popup Thêm mới / Cấu hình lịch làm việc - Danh sách ngày nghỉ, lễ, bù](images/LLV_MH02_Popup_Lich_2.png)

###### 4.3.1.21.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH01 - Màn hình Danh sách lịch làm việc](#llv-mh01). Hai ảnh là popup ở chế độ cập nhật lịch `LLV-2026`: ảnh thứ nhất là phần đầu popup, ảnh thứ hai là popup đã cuộn xuống khối danh sách ngày nghỉ, lễ, bù.<br>- Tiêu đề `Thêm mới lịch làm việc` khi thêm mới, `Cấu hình lịch làm việc` khi cập nhật. Góc phải tiêu đề có nút đóng `×`.<br>- Thân popup cuộn dọc, tiêu đề và chân popup cố định. Chân popup có nút `Hủy` và `Lưu`. |
| Mã | String(50) | Có | Thêm mới: `LLV-[năm hiện tại]`.<br>Cập nhật: theo bản ghi | Control UI: Input text.<br>- Tối đa 50 ký tự. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu.<br>- Không trùng theo quy tắc 1. |
| Tên | String(255) | Có | Thêm mới: `Lịch làm việc năm [năm hiện tại]`.<br>Cập nhật: theo bản ghi | Control UI: Input text.<br>- Tối đa 255 ký tự. |
| Năm áp dụng | Integer(4) | Có | Thêm mới: năm hiện tại.<br>Cập nhật: theo bản ghi | Control UI: Datepicker.<br>- Ô chọn năm giống ô `Năm áp dụng` tại MH01, có nút xóa nhanh.<br>- Khi thêm mới, người dùng đổi năm mà `Mã` đang là `LLV-[năm cũ]` và `Tên` đang là `Lịch làm việc năm [năm cũ]` thì Hệ thống đổi hai ô này theo năm mới. Ô đã được người dùng sửa thì giữ nguyên. |
| Mô tả | String(500) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Nhập mô tả (căn cứ công bố lịch nghỉ lễ...)`. |
| Trạng thái | Enum(String(50)) | Không | `Đang hoạt động` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Radio button.<br>- Gồm:<br>+ `Đang hoạt động`<br>+ `Ngừng hoạt động`<br>- Dưới ô có dòng gợi ý `Mỗi năm chỉ có một lịch đang hiệu lực.` |
| **1. Cấu hình ngày làm việc trong tuần** | List(Object) | Có | Thêm mới: Thứ Hai đến Thứ Sáu làm việc, buổi sáng `08:00` đến `12:00`, buổi chiều `13:00` đến `17:00`; Thứ Bảy và Chủ nhật nghỉ.<br>Cập nhật: theo bản ghi | Control UI: Data grid.<br>- Tiêu đề khối có dấu `*`. Bên phải tiêu đề khối có liên kết `Áp dụng giờ ngày đầu cho mọi ngày`.<br>- Bảng có 07 dòng cố định từ `Thứ Hai` đến `Chủ nhật`. |
| Thứ | String(20) | - | Theo dòng | Control UI: Label. |
| Làm việc | Boolean | Không | Theo dòng | Control UI: Checkbox.<br>- Bỏ tích thì hai cột buổi của dòng hiển thị `Ngày nghỉ hằng tuần`, chữ nghiêng màu xám. |
| Buổi sáng | Object | Không | Theo dòng | Control UI: Datetime picker.<br>- Chỉ hiển thị khi `Làm việc` được tích.<br>- Gồm ô giờ bắt đầu và ô giờ kết thúc, chỉ chọn giờ, định dạng `HH:mm`, nối bằng mũi tên. Placeholder của mỗi ô: `Chọn thời gian`.<br>- Cuối có icon `×`, tooltip `Bỏ buổi làm việc này`. |
| Buổi chiều | Object | Không | Theo dòng | Control UI: Datetime picker.<br>- Giống cột `Buổi sáng`. |
| **2. Danh sách ngày nghỉ / lễ / bù** | List(Object) | Không | Không có dòng (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Data grid, cho phép thêm dòng.<br>- Bên phải tiêu đề khối có nút `Thêm ngày`.<br>- Phân trang mặc định 10 dòng/trang, cho chọn 10, 20 hoặc 50 dòng/trang. Chân bảng hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dòng nào: bảng hiển thị `Không có dữ liệu`. |
| Tên ngày | String(255) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Ví dụ: Tết Dương lịch`. |
| Loại | Enum(String(20)) | Có | `Nghỉ lễ` | Control UI: Combobox.<br>- Gồm:<br>+ `Nghỉ lễ`<br>+ `Làm bù`<br>- Ý nghĩa theo quy tắc 2. |
| Buổi | Enum(String(20)) | Có | `Cả ngày` | Control UI: Combobox.<br>- Gồm:<br>+ `Cả ngày`<br>+ `Buổi sáng`<br>+ `Buổi chiều` |
| Từ ngày | Date | Có | `01/01/[Năm áp dụng]` | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Thuộc `Năm áp dụng` của lịch. |
| Đến ngày | Date | Có | `01/01/[Năm áp dụng]` | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Không nhỏ hơn `Từ ngày`, thuộc `Năm áp dụng` của lịch. |
| Số ngày | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn giữa, tính theo quy tắc 3.<br>- Hệ thống tính lại ngay khi người dùng đổi `Buổi`, `Từ ngày` hoặc `Đến ngày`. Ngày chưa hợp lệ thì để trống. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Icon `Xóa`. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.21.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tích, bỏ tích Làm việc | Checkbox | - Bỏ tích: Hệ thống xóa giờ của hai buổi và hiển thị `Ngày nghỉ hằng tuần` ở hai cột buổi.<br>- Tích: Hệ thống hiển thị hai buổi với giờ mặc định buổi sáng `08:00` đến `12:00`, buổi chiều `13:00` đến `17:00`. |
| 2 | Bỏ buổi làm việc này | Icon button | Hệ thống xóa giờ bắt đầu và giờ kết thúc của buổi trên dòng. Ngày đó không làm việc buổi này. |
| 3 | Áp dụng giờ ngày đầu cho mọi ngày | Link | Hệ thống lấy giờ hai buổi của ngày làm việc đầu tiên theo thứ tự từ `Thứ Hai` đến `Chủ nhật`, chép cho mọi ngày đang tích `Làm việc`. Không có ngày nào được tích thì không làm gì. |
| 4 | Thêm ngày | Button | Hệ thống thêm 01 dòng vào cuối danh sách với giá trị mặc định theo bảng mô tả, chuyển tới trang chứa dòng mới và đặt con trỏ vào ô `Tên ngày`. |
| 5 | Xóa ngày | Icon button | Hệ thống bỏ dòng khỏi danh sách. Dòng chỉ bị xóa khỏi lịch khi người dùng click `Lưu`. |
| 6 | Chuyển trang | Button | Người dùng click số trang hoặc đổi số dòng mỗi trang của khối `2. Danh sách ngày nghỉ / lễ / bù`. Hệ thống hiển thị trang tương ứng, giữ dữ liệu đã nhập ở các trang khác. |
| 7 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup. Dòng ngày nghỉ, lễ, bù có lỗi nằm ở trang khác thì Hệ thống chuyển tới trang chứa dòng lỗi đầu tiên.<br>- **TH1 - Bỏ trống trường bắt buộc:** Gồm `Mã`, `Tên`, `Năm áp dụng`, `Tên ngày`, `Từ ngày`, `Đến ngày`, và ô giờ còn trống của buổi đã nhập một trong hai giờ. Hệ thống viền đỏ các ô còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng mã:** Vi phạm quy tắc 1, không tính chính lịch đang sửa. Hệ thống hiển thị [MSG-ERR-VAL-009] dạng Inline dưới ô `Mã`, trong đó `[Tên trường]` là `Mã`. Không lưu.<br>- **TH3 - Năm đã có lịch đang hoạt động khác:** Người dùng chọn `Đang hoạt động` mà năm áp dụng đã có lịch khác `Đang hoạt động`. Hệ thống hiển thị `Năm [Năm áp dụng] đã có lịch đang hoạt động ([Mã của lịch đó]). Mỗi năm chỉ có một lịch đang hiệu lực.` dạng Inline dưới ô `Trạng thái`. Không lưu.<br>- **TH4 - Không có ngày làm việc:** Không thứ nào được tích `Làm việc`. Hệ thống hiển thị `Phải chọn ít nhất một ngày làm việc trong tuần.` dạng Inline dưới tiêu đề khối `1. Cấu hình ngày làm việc trong tuần`. Không lưu.<br>- **TH5 - Ngày làm việc không có buổi nào:** Thứ được tích `Làm việc` nhưng cả hai buổi đều trống giờ. Hệ thống hiển thị `Ngày làm việc phải có ít nhất một buổi.` dạng Inline dưới dòng của thứ đó. Không lưu.<br>- **TH6 - Giờ của buổi không hợp lệ:** Giờ kết thúc không sau giờ bắt đầu. Hệ thống hiển thị `Giờ kết thúc phải sau giờ bắt đầu.` dạng Inline dưới buổi đó. Không lưu.<br>- **TH7 - Ngày sai định dạng:** Ngày không đúng dạng `dd/mm/yyyy` hoặc không có thật. Hệ thống hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô ngày. Không lưu.<br>- **TH8 - Từ ngày lớn hơn Đến ngày:** Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Đến ngày`. Không lưu.<br>- **TH9 - Ngày ngoài năm áp dụng:** `Từ ngày` hoặc `Đến ngày` không thuộc `Năm áp dụng`. Hệ thống hiển thị `Ngày phải thuộc năm áp dụng [Năm áp dụng].` dạng Inline dưới ô ngày đó. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu lịch, cấu hình ngày làm việc trong tuần và danh sách ngày nghỉ, lễ, bù.<br>+ Ghi nhật ký theo quy tắc 5.<br>+ Hiển thị [MSG-SUC-APP-008] dạng Toast, đóng popup và tải lại lưới tại MH01, giữ điều kiện tìm kiếm. |
| 8 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 9 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề hoặc nhấn phím Esc. Hệ thống đóng popup như nút `Hủy`. |
