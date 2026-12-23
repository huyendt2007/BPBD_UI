#### 4.3.1.19. Bộ tiêu chí chấm điểm

##### 4.3.1.19.1. Mục đích

Chức năng Bộ tiêu chí chấm điểm cho phép người dùng được phân quyền khai báo bộ tiêu chí đánh giá công tác bồi thường nhà nước theo từng năm. Bộ tiêu chí là căn cứ chấm điểm tại chức năng Quản lý chấm điểm công tác BTNN. Tài liệu mô tả chức năng theo hiện trạng môi trường Dev, đọc ngày 07/12/2026.

- Tra cứu tiêu chí theo mã tiêu chí, tên tiêu chí, năm áp dụng và nhóm tiêu chí.
- Thêm mới, sửa, xóa tiêu chí, gồm phương án chấm điểm và nội dung hướng dẫn chấm điểm của từng tiêu chí.
- Sao chép bộ tiêu chí của một năm sang một năm khác.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Bộ tiêu chí chấm điểm - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-bo-tieu-chi).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị và có quyền theo mục a.

*c. Quy tắc chung*

1. <a id="btc-qt1" name="btc-qt1"></a>**Bộ tiêu chí theo năm.**<br>- Mỗi tiêu chí thuộc một `Năm áp dụng`.<br>- Khi chấm điểm công tác bồi thường nhà nước của một năm, Hệ thống chỉ dùng các tiêu chí của năm đó có `Còn áp dụng` được tích, xếp theo `Nhóm tiêu chí` rồi theo `Thứ tự hiển thị`, theo [MH02 - Màn hình Tự chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md#cdbt-mh02).
2. <a id="btc-qt2" name="btc-qt2"></a>**Mã tiêu chí không trùng trong cùng năm.**<br>- Hai tiêu chí của cùng một `Năm áp dụng` không được có cùng `Mã tiêu chí`, không phân biệt chữ hoa và chữ thường.<br>- Tiêu chí của các năm khác nhau được dùng cùng một mã.
3. <a id="btc-qt3" name="btc-qt3"></a>**Dữ liệu tiêu chí được màn hình chấm điểm sử dụng.**<br>- Mỗi dòng `Phương án chấm điểm` là một lựa chọn của ô `Nội dung đánh giá tự chấm`. `Điểm` của phương án là điểm tiêu chí nhận được khi chọn phương án đó.<br>- Tiêu chí có `Có ô tích Không phát sinh nghiệp vụ` được tích thì có ô `Không phát sinh nghiệp vụ` khi chấm điểm.<br>- Tiêu chí có `Chấm theo từng vụ việc phát sinh` được tích thì có bảng `Danh sách sự kiện nghiệp vụ phát sinh` khi chấm điểm. Điểm tiêu chí là điểm trung bình của các dòng sự kiện.<br>- Nội dung `Cơ sở pháp lý & Hướng dẫn` hiển thị tại [MH06 - Popup Hướng dẫn chấm điểm tiêu chí - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md#cdbt-mh06).
4. <a id="btc-qt4" name="btc-qt4"></a>**Tiêu chí đã dùng để chấm điểm không xóa được.**<br>- Tiêu chí của một năm đã có ít nhất một đơn vị lưu kết quả chấm điểm thì không xóa được.<br>- Người dùng bỏ tích `Còn áp dụng` để ngừng dùng tiêu chí.
5. <a id="btc-qt5" name="btc-qt5"></a>**Sao chép bộ tiêu chí sang năm khác.**<br>- Hệ thống chỉ chép các tiêu chí của năm nguồn có `Mã tiêu chí` chưa có ở năm đích, gồm mọi trường của tiêu chí và các dòng `Phương án chấm điểm`.<br>- Tiêu chí đã có ở năm đích được giữ nguyên, kể cả tiêu chí người dùng đã sửa.
6. <a id="btc-qt6" name="btc-qt6"></a>**Ghi nhật ký.** Hệ thống ghi mọi thao tác thêm, sửa, xóa và sao chép tiêu chí vào nhật ký hệ thống, gồm người thực hiện, thời điểm, thao tác, năm áp dụng và mã tiêu chí.

<a id="btc-mh01" name="btc-mh01"></a>

##### 4.3.1.19.2. MH01 - Màn hình Danh sách tiêu chí chấm điểm

###### 4.3.1.19.2.1. Màn hình

![MH01 - Màn hình Danh sách tiêu chí chấm điểm](images/BTC_MH01_Danh_sach.png)

###### 4.3.1.19.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Màn hình mở khi người dùng chọn menu `Quản trị hệ thống` > `Danh mục` > `Bộ tiêu chí chấm điểm`.<br>- Tiêu đề `Bộ tiêu chí chấm điểm công tác BTNN`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Mặc định mở rộng, không hiển thị tiêu đề khối khi mở.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải.<br>- Các ô xếp trên một hàng theo thứ tự `Mã tiêu chí`, `Tên tiêu chí`, `Năm áp dụng`, `Nhóm tiêu chí`. |
| Mã tiêu chí | String(20) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã tiêu chí`.<br>- Tìm gần đúng theo Mã tiêu chí, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Tên tiêu chí | String(1000) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên tiêu chí`.<br>- Tìm gần đúng theo Tên tiêu chí, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Năm áp dụng | Integer(4) | Không | `Tất cả` | Control UI: Datepicker.<br>- Ô chọn năm: click ô thì mở bảng 12 năm, có nút chuyển sang 10 năm trước và 10 năm sau.<br>- Khi chưa chọn năm, ô hiển thị `-- Tất cả --`. Đã chọn năm thì cuối ô có nút xóa nhanh.<br>- Lọc chính xác theo Năm áp dụng. |
| Nhóm tiêu chí | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `-- Tất cả --` và các nhóm theo [DM_34].<br>- Lọc chính xác theo Nhóm tiêu chí. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách tiêu chí** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Thanh công cụ trên lưới, căn phải, gồm theo thứ tự: số tiêu chí dạng `[n] tiêu chí` (số tiêu chí thỏa điều kiện tìm kiếm), nút `Sao chép từ năm`, nút `Thêm tiêu chí`.<br>- Sắp xếp mặc định theo Năm áp dụng giảm dần, cùng năm thì theo Thứ tự hiển thị tăng dần.<br>- Phân trang theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach), mặc định 20 dòng/trang.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Năm | Integer(4) | - | Theo bản ghi | Control UI: Label.<br>- Năm áp dụng của tiêu chí. |
| Mã tiêu chí | String(20) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị dạng thẻ nền xanh nhạt. |
| Nhóm tiêu chí | Enum(String(50)) | - | Theo bản ghi | Control UI: Label. |
| Tên tiêu chí | Text(1000) | - | Theo bản ghi | Control UI: Label.<br>- Tên dài thì xuống dòng. |
| Điểm tối đa | Decimal(5,1) | - | Theo bản ghi | Control UI: Label.<br>- Căn phải.<br>- Điểm là số nguyên thì không hiển thị phần thập phân. |
| Số phương án | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải.<br>- Số dòng `Phương án chấm điểm` của tiêu chí. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa tiêu chí`, `Xóa`.<br>- Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.19.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 2 | Tìm kiếm | Button | Người dùng click nút hoặc nhấn Enter tại ô `Mã tiêu chí`, `Tên tiêu chí`. Hệ thống tìm các tiêu chí thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về:** Lưới hiển thị duy nhất 01 dòng căn giữa, nội dung [MSG-INF-SYS-001]. Thanh công cụ hiển thị `0 tiêu chí`.<br>- **TH Hợp lệ:** Lưới hiển thị các tiêu chí tìm được, bắt đầu từ trang 1. Thanh công cụ hiển thị số tiêu chí tìm được. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định và tải lại danh sách từ trang 1. |
| 4 | Thêm tiêu chí | Button | Hệ thống mở [MH02 - Popup Thêm mới / Cập nhật tiêu chí chấm điểm](#btc-mh02) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH02. |
| 5 | Sao chép từ năm | Button | Hệ thống mở [MH03 - Popup Sao chép từ năm](#btc-mh03). |
| 6 | Sửa tiêu chí | Icon button | Hệ thống mở [MH02 - Popup Thêm mới / Cập nhật tiêu chí chấm điểm](#btc-mh02) ở chế độ cập nhật, điền sẵn dữ liệu và các dòng phương án của tiêu chí. |
| 7 | Xóa | Icon button | Hệ thống hiển thị popup xác nhận [MSG-CFM-SYS-001], trong đó `[Tên bản ghi]` là `Mã tiêu chí` của dòng đặt trong ngoặc kép. Popup có tiêu đề `Xác nhận`, nút `Hủy bỏ` và `Đồng ý`. Người dùng click `Hủy bỏ` thì Hệ thống đóng popup, không xóa. Người dùng click `Đồng ý`:<br>- **TH1 - Tiêu chí đã dùng để chấm điểm:** Tiêu chí thuộc trường hợp tại quy tắc 4. Hệ thống hiển thị `Tiêu chí của năm đã có đơn vị chấm điểm, không xóa được. Bỏ tích «Còn áp dụng» để ngừng dùng tiêu chí.` dạng Toast. Không xóa.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Xóa tiêu chí và các dòng phương án của tiêu chí.<br>+ Ghi nhật ký theo quy tắc 6.<br>+ Đóng popup, hiển thị [MSG-SUC-SYS-006] dạng Toast và tải lại lưới, giữ điều kiện tìm kiếm. |

<a id="btc-mh02" name="btc-mh02"></a>

##### 4.3.1.19.3. MH02 - Popup Thêm mới / Cập nhật tiêu chí chấm điểm

###### 4.3.1.19.3.1. Màn hình

![MH02 - Popup Thêm mới / Cập nhật tiêu chí chấm điểm](images/BTC_MH02_Popup_Tieu_chi.png)

###### 4.3.1.19.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Popup mở khi người dùng click `Thêm tiêu chí` hoặc icon `Sửa tiêu chí` tại [MH01 - Màn hình Danh sách tiêu chí chấm điểm](#btc-mh01). Ảnh là popup ở chế độ cập nhật.<br>- Tiêu đề `Thêm mới tiêu chí chấm điểm` khi thêm mới, `Cập nhật tiêu chí chấm điểm` khi cập nhật. Góc phải tiêu đề có nút đóng `×`.<br>- Hàng đầu gồm 05 ô `Năm áp dụng`, `Nhóm tiêu chí`, `Mã tiêu chí`, `Điểm tối đa`, `Thứ tự hiển thị`. Các trường còn lại chiếm cả chiều rộng popup.<br>- Chân popup có nút `Hủy` và `Lưu`. |
| Năm áp dụng | Integer(4) | Có | Thêm mới: năm áp dụng của lần tìm kiếm gần nhất trên lưới; lần tìm kiếm không lọc theo năm thì là năm lớn nhất của bộ tiêu chí, không nhỏ hơn năm hiện tại.<br>Cập nhật: theo bản ghi | Control UI: Input number.<br>- Nhập số nguyên gồm 04 chữ số. |
| Nhóm tiêu chí | Enum(String(50)) | Có | Thêm mới: nhóm tiêu chí của lần tìm kiếm gần nhất trên lưới; lần tìm kiếm không lọc theo nhóm thì là `Nhóm I`.<br>Cập nhật: theo bản ghi | Control UI: Combobox.<br>- Giá trị theo [DM_34]. |
| Mã tiêu chí | String(20) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Ví dụ I.1, I.3a, IV.2c`.<br>- Tối đa 20 ký tự. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu.<br>- Không trùng trong cùng năm theo quy tắc 2. |
| Điểm tối đa | Decimal(5,1) | Có | `0.0` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input number.<br>- Nhận số từ 0 đến 100, bước 0,5, hiển thị 01 chữ số thập phân.<br>- Khi người dùng rời ô, Hệ thống làm tròn giá trị theo bước 0,5 và đưa giá trị ngoài khoảng về giới hạn gần nhất. |
| Thứ tự hiển thị | Integer(5) | Không | `0` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input number.<br>- Số nhỏ hiển thị trước, dùng để xếp tiêu chí theo quy tắc 1. |
| Tên tiêu chí | Text(1000) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Placeholder: `Nhập nội dung tiêu chí đánh giá...`.<br>- Hiển thị 02 dòng, có bộ đếm `[số ký tự] / 1000` dưới ô. |
| Có ô tích Không phát sinh nghiệp vụ | Boolean | Không | Bỏ tích (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Checkbox.<br>- Ý nghĩa theo quy tắc 3. |
| Chấm theo từng vụ việc phát sinh | Boolean | Không | Bỏ tích (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Checkbox.<br>- Ý nghĩa theo quy tắc 3. |
| Còn áp dụng | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Checkbox.<br>- Bỏ tích thì tiêu chí không được dùng khi chấm điểm, theo quy tắc 1. |
| Cơ sở pháp lý & Hướng dẫn | Text(4000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Placeholder: `Nhập nội dung hiển thị ở popup Hướng dẫn chấm điểm tiêu chí...`.<br>- Hiển thị 03 dòng, có bộ đếm `[số ký tự] / 4000` dưới ô.<br>- Nơi hiển thị theo quy tắc 3. |
| **Phương án chấm điểm** | List(Object) | Không | Không có dòng (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Data grid, cho phép thêm dòng.<br>- Bên phải tiêu đề khối có nút `Thêm phương án`.<br>- Không có dòng nào: bảng hiển thị `Không có dữ liệu`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Nội dung đánh giá | String(1000) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Nhập nội dung phương án chấm điểm...`. |
| Điểm | Decimal(5,1) | Có | `0.0` | Control UI: Input number.<br>- Nhận số giống ô `Điểm tối đa`.<br>- Không lớn hơn `Điểm tối đa`. |
| Xóa | - | - | - | Control UI: Icon button.<br>- Icon `Xóa phương án`. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.19.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thêm phương án | Button | Hệ thống thêm 01 dòng vào cuối bảng `Phương án chấm điểm`, ô `Nội dung đánh giá` trống, ô `Điểm` là `0.0`, rồi đặt con trỏ vào ô `Nội dung đánh giá` của dòng mới. |
| 2 | Xóa phương án | Icon button | Hệ thống bỏ dòng khỏi bảng và đánh lại STT. Dòng chỉ bị xóa khỏi tiêu chí khi người dùng click `Lưu`. |
| 3 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, kể cả ô của các dòng phương án, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Năm áp dụng sai định dạng:** Năm không gồm đúng 04 chữ số. Hệ thống hiển thị `Năm áp dụng phải gồm 4 chữ số.` dạng Inline dưới ô `Năm áp dụng`. Không lưu.<br>- **TH3 - Điểm tối đa bằng 0:** Hệ thống hiển thị [MSG-ERR-VAL-012] dạng Inline dưới ô `Điểm tối đa`, trong đó `[Tên trường]` là `Điểm tối đa`. Không lưu.<br>- **TH4 - Trùng mã tiêu chí:** Vi phạm quy tắc 2, không tính chính tiêu chí đang sửa. Hệ thống hiển thị [MSG-ERR-VAL-009] dạng Inline dưới ô `Mã tiêu chí`, trong đó `[Tên trường]` là `Mã tiêu chí`. Không lưu.<br>- **TH5 - Điểm phương án lớn hơn Điểm tối đa:** Hệ thống hiển thị `Điểm của phương án không được lớn hơn Điểm tối đa.` dạng Inline dưới ô `Điểm` của từng dòng vi phạm. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu tiêu chí và các dòng phương án đang có trên bảng.<br>+ Ghi nhật ký theo quy tắc 6.<br>+ Hiển thị [MSG-SUC-APP-008] dạng Toast, đóng popup và tải lại lưới tại MH01, giữ điều kiện tìm kiếm. |
| 4 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 5 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề hoặc nhấn phím Esc. Hệ thống đóng popup như nút `Hủy`. |

<a id="btc-mh03" name="btc-mh03"></a>

##### 4.3.1.19.4. MH03 - Popup Sao chép từ năm

###### 4.3.1.19.4.1. Màn hình

![MH03 - Popup Sao chép từ năm](images/BTC_MH03_Popup_Sao_chep.png)

###### 4.3.1.19.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Popup mở khi người dùng click `Sao chép từ năm` tại [MH01 - Màn hình Danh sách tiêu chí chấm điểm](#btc-mh01).<br>- Tiêu đề `Sao chép từ năm`. Góc phải tiêu đề có nút đóng `×`.<br>- Chân popup có nút `Hủy` và `Lưu`. |
| Sao chép từ năm | Integer(4) | Có | Trống | Control UI: Combobox.<br>- Gồm các năm đang có tiêu chí, năm lớn ở trên. |
| Sang năm | Integer(4) | Có | Trống | Control UI: Input number.<br>- Nhập số nguyên gồm 04 chữ số. |
| Ghi chú | - | - | - | Control UI: Label.<br>- Chữ nghiêng màu xám dưới ô `Sang năm`, nội dung `Chỉ chép những tiêu chí năm đích chưa có, tiêu chí đã sửa tay không bị ghi đè.` |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh.<br>- Disabled khi ô `Sao chép từ năm` hoặc ô `Sang năm` còn trống. |

###### 4.3.1.19.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Sang năm sai định dạng:** Năm không gồm đúng 04 chữ số. Hệ thống hiển thị `Năm phải gồm 4 chữ số.` dạng Inline dưới ô `Sang năm`. Không sao chép.<br>- **TH2 - Năm đích trùng năm nguồn:** Hệ thống hiển thị `Năm đích phải khác năm nguồn.` dạng Inline dưới ô `Sang năm`. Không sao chép.<br>- **TH3 - Năm đích đã có mọi tiêu chí của năm nguồn:** Hệ thống đóng popup và hiển thị `Năm [Sang năm] đã có đủ các tiêu chí của năm [Sao chép từ năm], không có tiêu chí nào được sao chép.` dạng Toast.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Chép tiêu chí từ năm nguồn sang năm đích theo quy tắc 5.<br>+ Ghi nhật ký theo quy tắc 6.<br>+ Đóng popup, hiển thị `Đã sao chép [số tiêu chí] tiêu chí từ năm [Sao chép từ năm] sang năm [Sang năm].` dạng Toast và tải lại lưới tại MH01, giữ điều kiện tìm kiếm. |
| 2 | Hủy | Button | Hệ thống đóng popup, không sao chép. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề hoặc nhấn phím Esc. Hệ thống đóng popup như nút `Hủy`. |
