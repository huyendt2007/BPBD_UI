#### 4.3.1.20. Quản lý mẫu văn bản

##### 4.3.1.20.1. Mục đích

Chức năng Quản lý mẫu văn bản cho phép người dùng được phân quyền quản lý các mẫu Word (.docx) mà Hệ thống dùng để sinh văn bản của phân hệ Biện pháp bảo đảm và phân hệ Bồi thường nhà nước. Tài liệu mô tả chức năng theo hiện trạng môi trường Dev, đọc ngày 07/12/2026.

- Xem danh sách loại văn bản theo phân hệ và phiên bản mẫu đang áp dụng của từng loại.
- Xem danh mục biến của mẫu và lịch sử phiên bản mẫu.
- Tải mẫu đang áp dụng, xem trước văn bản sinh từ mẫu với giá trị mẫu.
- Tải lên phiên bản mẫu mới và khôi phục một phiên bản cũ làm phiên bản đang áp dụng.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý mẫu văn bản - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-mau-van-ban).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị và có quyền theo mục a.

*c. Quy tắc chung*

1. <a id="mvb-qt1" name="mvb-qt1"></a>**Loại văn bản do Hệ thống khai báo.**<br>- Danh sách loại văn bản là các văn bản Hệ thống sinh ra từ mẫu Word, mỗi loại thuộc một phân hệ `Biện pháp bảo đảm` hoặc `Bồi thường nhà nước`.<br>- Người dùng không thêm, không xóa loại văn bản tại chức năng này.<br>- Danh mục biến của từng loại do Hệ thống khai báo. Biến của văn bản Bồi thường nhà nước theo [Bảng mapping trường dữ liệu biểu mẫu BTNN - Biểu mẫu Bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md).
2. <a id="mvb-qt2" name="mvb-qt2"></a>**Phiên bản mẫu.**<br>- Phiên bản của mỗi loại văn bản đánh số tăng dần từ 1.<br>- `Phiên bản 1` là mẫu dựng sẵn của Hệ thống, có Nguồn `Mẫu dựng sẵn` và Người tạo `system`.<br>- Mỗi lần tải lên sinh một phiên bản mới có Nguồn `Tải lên`, số phiên bản bằng số lớn nhất đã có cộng 1.<br>- Mỗi loại văn bản có đúng 01 phiên bản đang áp dụng. Các phiên bản cũ được giữ lại để tải xuống, xem trước và khôi phục.
3. <a id="mvb-qt3" name="mvb-qt3"></a>**Hiệu lực của phiên bản đang áp dụng.**<br>- Hệ thống sinh văn bản theo phiên bản đang áp dụng của loại văn bản.<br>- Loại văn bản chưa có phiên bản tải lên thì dùng mẫu dựng sẵn.<br>- Phiên bản mới, hoặc phiên bản vừa được khôi phục, có hiệu lực ngay với các lần sinh văn bản sau đó, không cần phát hành lại Hệ thống.<br>- Văn bản đã sinh trước thời điểm đổi phiên bản không bị sinh lại.
4. <a id="mvb-qt4" name="mvb-qt4"></a>**Trạng thái nối luồng sinh văn bản.** Hệ thống xác định trạng thái của từng loại văn bản, người dùng không sửa:<br>- `Đã nối luồng sinh văn bản`: đã có chức năng nghiệp vụ dùng mẫu để sinh văn bản.<br>- `Chưa nối luồng sinh văn bản`: mẫu đã sẵn sàng nhưng chưa có chức năng nghiệp vụ dùng tới, mẫu được áp dụng khi luồng xử lý được nối.
5. <a id="mvb-qt5" name="mvb-qt5"></a>**Cách viết biến trong mẫu.**<br>- Biến viết dạng `##TenBien##`, tên biến là chữ không dấu, không có khoảng trắng.<br>- `Biến thường`: Hệ thống thay biến bằng giá trị.<br>- `Biến khối` (danh sách các bên, tài sản, chi tiết hồ sơ, căn cứ, nơi nhận): biến phải đứng riêng một đoạn. Hệ thống thay cả đoạn bằng bảng hoặc danh sách mang định dạng của chính đoạn đó.
6. <a id="mvb-qt6" name="mvb-qt6"></a>**Ghi nhật ký.** Hệ thống ghi mọi lần tải lên phiên bản mới và khôi phục phiên bản vào nhật ký hệ thống, gồm người thực hiện, thời điểm, thao tác, loại văn bản và số phiên bản.

<a id="mvb-mh01" name="mvb-mh01"></a>

##### 4.3.1.20.2. MH01 - Màn hình Quản lý mẫu văn bản

###### 4.3.1.20.2.1. Màn hình

![MH01 - Màn hình Quản lý mẫu văn bản - Tab Danh mục biến](images/MVB_MH01_Danh_muc_bien.png)

![MH01 - Màn hình Quản lý mẫu văn bản - Tab Lịch sử phiên bản](images/MVB_MH01_Lich_su_phien_ban.png)

###### 4.3.1.20.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Màn hình mở khi người dùng chọn menu `Quản trị hệ thống` > `Văn bản và lịch` > `Quản lý mẫu văn bản`.<br>- Tiêu đề `Quản lý mẫu văn bản`.<br>- Dòng mô tả bên dưới `Mẫu Word (.docx) sinh văn bản của Biện pháp bảo đảm và Bồi thường nhà nước. Loại nào chưa tải phiên bản nào thì dùng phôi dựng sẵn của hệ thống. Tải lên phiên bản mới có hiệu lực ngay, không cần phát hành lại hệ thống.` |
| **II. Khối Loại văn bản** | - | - | - | Control UI: Section.<br>- Đặt bên trái màn hình, tiêu đề khối `Loại văn bản`. |
| Phân hệ | Enum(String(50)) | Không | `Tất cả` | Control UI: Segmented control.<br>- Gồm:<br>+ `Tất cả`<br>+ `Biện pháp bảo đảm`<br>+ `Bồi thường nhà nước`<br>- Nhãn dài hơn ô thì cắt bằng dấu `…`. |
| Danh sách loại văn bản | List(Object) | - | Theo Hệ thống | Control UI: Danh sách thẻ.<br>- Mỗi mục gồm icon tệp, tên loại văn bản và dòng phụ `Phiên bản [số] · [Nguồn]` của phiên bản đang áp dụng.<br>- Thứ tự: các loại văn bản Biện pháp bảo đảm trước, rồi các loại văn bản Bồi thường nhà nước theo số mẫu tăng dần.<br>- Mục đang chọn có nền xanh nhạt, tên in đậm.<br>- Danh sách cuộn riêng khi dài hơn khối. |
| **III. Khối Chi tiết mẫu văn bản** | - | - | - | Control UI: Section.<br>- Đặt bên phải màn hình, hiển thị thông tin của loại văn bản đang chọn.<br>- Khi mở màn hình, Hệ thống chọn mục đầu tiên của danh sách. |
| Tên loại văn bản | String(255) | - | Theo Hệ thống | Control UI: Label.<br>- Chữ đậm. |
| Căn cứ | String(500) | - | Theo Hệ thống | Control UI: Label.<br>- Dạng `Căn cứ: [mẫu biểu, văn bản căn cứ của loại văn bản]`, chữ nhỏ màu xám dưới tên loại văn bản. |
| Tải mẫu đang áp dụng | - | - | - | Control UI: Button. |
| Xem trước (Word) | - | - | - | Control UI: Button. |
| Xem trước (PDF) | - | - | - | Control UI: Button. |
| Tải lên phiên bản mới | - | - | - | Control UI: Button.<br>- Nút chính màu xanh, đặt cuối hàng nút. |
| Phiên bản đang áp dụng | Object | - | Theo Hệ thống | Control UI: Label.<br>- Một dòng gồm theo thứ tự:<br>+ Nhãn `Phiên bản đang áp dụng:`.<br>+ Thẻ xanh lá `Phiên bản [số]`.<br>+ Nguồn của phiên bản: `Mẫu dựng sẵn` hoặc `Tải lên`.<br>+ `[Tên tệp] · [Người tạo] · [Ngày tạo]`, chữ màu xám, ngày tạo dạng `dd/mm/yyyy HH:mm`.<br>+ Thẻ trạng thái theo quy tắc 4: `Đã nối luồng sinh văn bản` màu xanh lam, hoặc `Chưa nối luồng sinh văn bản` màu cam kèm câu `Mẫu đã sẵn sàng nhưng chức năng nghiệp vụ chưa dùng tới - sẽ áp dụng khi luồng xử lý được nối.` |
| Tab | - | - | `Danh mục biến` | Control UI: Tab.<br>- Gồm `Danh mục biến` và `Lịch sử phiên bản`. |
| **Tab Danh mục biến** | - | - | - | Control UI: Section.<br>- Ảnh thứ nhất của mục Màn hình. |
| Hướng dẫn viết biến | - | - | - | Control UI: Alert.<br>- Loại thông tin, đặt trên bảng biến.<br>- Nội dung `Viết biến vào Word dạng ##TenBien## (chữ không dấu, không khoảng trắng). Biến khối (danh sách các bên, tài sản, chi tiết hồ sơ) phải đứng riêng một đoạn: hệ thống thay cả đoạn bằng bảng mang định dạng của chính đoạn đó.` |
| Bảng biến | List(Object) | - | Theo Hệ thống | Control UI: Data grid.<br>- Mỗi biến của loại văn bản là một dòng, theo thứ tự khai báo của Hệ thống.<br>- Hiển thị mọi biến trên một bảng, không phân trang. Bảng cuộn riêng khi dài hơn khối. |
| Biến | String(100) | - | Theo Hệ thống | Control UI: Label.<br>- Dạng `##TenBien##`, font monospace, nền xám nhạt.<br>- Cuối ô có icon `Sao chép`. |
| Loại biến | Enum(String(20)) | - | Theo Hệ thống | Control UI: Badge.<br>- Thẻ viền xám, gồm:<br>+ `Biến thường`<br>+ `Biến khối` |
| Bắt buộc | Boolean | - | Theo Hệ thống | Control UI: Label.<br>- Hiển thị `Có` hoặc `Không` theo khai báo của Hệ thống cho từng biến. |
| Mô tả, nguồn dữ liệu | String(1000) | - | Theo Hệ thống | Control UI: Label.<br>- Ý nghĩa của biến và nơi Hệ thống lấy giá trị. |
| Giá trị mẫu | String(500) | - | Theo Hệ thống | Control UI: Label.<br>- Giá trị Hệ thống dùng thay biến khi xem trước. |
| **Tab Lịch sử phiên bản** | List(Object) | - | - | Control UI: Data grid.<br>- Ảnh thứ hai của mục Màn hình.<br>- Mỗi phiên bản của loại văn bản là một dòng, phiên bản mới ở trên.<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| Phiên bản | String(20) | - | Theo bản ghi | Control UI: Label.<br>- Dạng `Phiên bản [số]`, chữ đậm.<br>- Phiên bản đang áp dụng có thêm thẻ xanh lá `Đang áp dụng` ở dòng dưới. |
| Nguồn | Enum(String(20)) | - | Theo bản ghi | Control UI: Label.<br>- `Mẫu dựng sẵn` hoặc `Tải lên`. |
| Tệp | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên tệp .docx của phiên bản. |
| Ghi chú | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Ghi chú phiên bản người dùng nhập khi tải lên. |
| Người tạo | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Tên đăng nhập của người tải lên, `system` với mẫu dựng sẵn. |
| Ngày tạo | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Tải xuống`, `Xem trước`, `Khôi phục`.<br>- `Khôi phục` bị Disabled ở phiên bản đang áp dụng, tooltip `Khôi phục - Phiên bản đang áp dụng`.<br>- Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.20.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn phân hệ | Segmented control | Hệ thống chỉ hiển thị các loại văn bản của phân hệ đã chọn, `Tất cả` thì hiển thị mọi loại.<br>- Loại văn bản đang chọn còn trong danh sách thì giữ nguyên.<br>- Loại văn bản đang chọn không còn trong danh sách thì Hệ thống chọn mục đầu tiên và hiển thị lại Khối Chi tiết mẫu văn bản. |
| 2 | Chọn loại văn bản | Row click | Người dùng click một mục hoặc nhấn Enter khi đang ở mục đó. Hệ thống đánh dấu mục được chọn và hiển thị thông tin của loại văn bản đó tại Khối Chi tiết mẫu văn bản, giữ tab đang mở. |
| 3 | Chuyển tab | Tab | Hệ thống hiển thị nội dung của tab được chọn. |
| 4 | Sao chép biến | Icon button | Hệ thống chép `##TenBien##` của dòng vào bộ nhớ tạm. Icon đổi thành dấu tích màu xanh, tooltip `Đã sao chép` trong 02 giây. |
| 5 | Tải mẫu đang áp dụng | Button | Hệ thống tải về máy tệp .docx của phiên bản đang áp dụng, tên tệp theo cột `Tệp`. |
| 6 | Xem trước (Word) | Button | Hệ thống sinh văn bản từ phiên bản đang áp dụng, thay mỗi biến bằng `Giá trị mẫu` của biến, rồi tải tệp .docx về máy. |
| 7 | Xem trước (PDF) | Button | Hệ thống sinh văn bản như chức năng 6, chuyển sang PDF và mở tệp ở tab mới của trình duyệt. |
| 8 | Tải lên phiên bản mới | Button | Hệ thống mở [MH02 - Popup Tải lên phiên bản mẫu mới](#mvb-mh02) cho loại văn bản đang chọn. |
| 9 | Tải xuống | Icon button | Hệ thống tải về máy tệp .docx của phiên bản trên dòng. |
| 10 | Xem trước | Icon button | Hệ thống sinh văn bản từ phiên bản trên dòng với `Giá trị mẫu` của các biến, chuyển sang PDF và mở tệp ở tab mới của trình duyệt. |
| 11 | Khôi phục | Icon button | Hệ thống hiển thị popup xác nhận tiêu đề `Xác nhận`, nội dung `Khôi phục Phiên bản [số] làm phiên bản đang áp dụng của mẫu "[Tên loại văn bản]"?`, nút `Hủy bỏ` và `Đồng ý`. Người dùng click `Hủy bỏ` thì Hệ thống đóng popup, không khôi phục. Người dùng click `Đồng ý`:<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Đặt phiên bản trên dòng làm phiên bản đang áp dụng, không tạo phiên bản mới. Phiên bản đang áp dụng trước đó bỏ thẻ `Đang áp dụng`.<br>+ Áp dụng phiên bản theo quy tắc 3 và ghi nhật ký theo quy tắc 6.<br>+ Đóng popup, hiển thị `Khôi phục phiên bản thành công.` dạng Toast, cập nhật dòng `Phiên bản đang áp dụng`, bảng lịch sử và dòng phụ của loại văn bản ở Khối Loại văn bản. |

<a id="mvb-mh02" name="mvb-mh02"></a>

##### 4.3.1.20.3. MH02 - Popup Tải lên phiên bản mẫu mới

###### 4.3.1.20.3.1. Màn hình

![MH02 - Popup Tải lên phiên bản mẫu mới](images/MVB_MH02_Popup_Tai_len.png)

###### 4.3.1.20.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Popup mở khi người dùng click `Tải lên phiên bản mới` tại [MH01 - Màn hình Quản lý mẫu văn bản](#mvb-mh01). Ảnh là popup khi người dùng click `Tải lên` mà chưa chọn tệp.<br>- Tiêu đề `Tải lên phiên bản mẫu mới - [Tên loại văn bản]`. Góc phải tiêu đề có nút đóng `×`.<br>- Chân popup có nút `Hủy` và `Tải lên`. |
| Tệp mẫu Word (.docx) | File | Có | Trống | Control UI: Upload file.<br>- Vùng kéo thả có icon và dòng chữ `Kéo thả tệp vào đây hoặc bấm để chọn tệp`.<br>- Nhận 01 tệp định dạng .docx, dung lượng tối đa 20MB. Chọn tệp khác thì tệp mới thay tệp đã chọn.<br>- Sau khi chọn, dưới vùng kéo thả hiển thị icon Word, tên tệp, dung lượng tính bằng MB và nút `Xóa`.<br>- Dưới vùng kéo thả có dòng hướng dẫn `Chỉ nhận .docx, tối đa 20MB. Biến viết dạng ##TenBien##; biến khối phải đứng riêng một đoạn.` |
| Ghi chú phiên bản | Text(500) | Không | Trống | Control UI: Textarea.<br>- Placeholder: `Nêu ngắn gọn nội dung sửa đổi...`.<br>- Hiển thị 03 dòng, có bộ đếm `[số ký tự] / 500` dưới ô. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Tải lên`. |
| Tải lên | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.20.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn tệp | Upload file | Người dùng click vùng kéo thả để chọn tệp hoặc kéo thả tệp vào vùng. Hệ thống kiểm tra tệp:<br>- **TH1 - Sai định dạng:** Tệp không có đuôi .docx. Hệ thống hiển thị [MSG-ERR-FILE-001] dạng Inline dưới vùng kéo thả, trong đó `[Danh sách định dạng cho phép]` là `.docx`. Không nhận tệp.<br>- **TH2 - Vượt dung lượng:** Tệp lớn hơn 20MB. Hệ thống hiển thị [MSG-ERR-FILE-002] dạng Inline dưới vùng kéo thả. Không nhận tệp.<br>- **TH Hợp lệ:** Hệ thống hiển thị tệp đã chọn dưới vùng kéo thả. |
| 2 | Xóa tệp | Button | Hệ thống bỏ tệp đã chọn. |
| 3 | Tải lên | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Chưa chọn tệp:** Hệ thống viền đỏ vùng kéo thả và hiển thị [MSG-ERR-VAL-001] dạng Inline dưới vùng. Không tải lên.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Tạo phiên bản mới của loại văn bản theo quy tắc 2, gồm tệp đã chọn, `Ghi chú phiên bản`, người tạo là tài khoản đang đăng nhập và ngày tạo là thời điểm hiện tại.<br>+ Đặt phiên bản mới làm phiên bản đang áp dụng theo quy tắc 3.<br>+ Ghi nhật ký theo quy tắc 6.<br>+ Hiển thị `Tải lên phiên bản mới thành công.` dạng Toast, đóng popup và cập nhật [MH01 - Màn hình Quản lý mẫu văn bản](#mvb-mh01). |
| 4 | Hủy | Button | Hệ thống đóng popup, không tải lên. |
| 5 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề hoặc nhấn phím Esc. Hệ thống đóng popup như nút `Hủy`. |
