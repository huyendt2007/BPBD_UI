<a id="lstt-tong-quan" name="lstt-tong-quan"></a>
#### 4.3.1.25. Lịch sử chạy tiến trình

<a id="lstt-muc-dich" name="lstt-muc-dich"></a>
##### 4.3.1.25.1. Mục đích

Chức năng Lịch sử chạy tiến trình cho phép người dùng được phân quyền theo dõi các lượt chạy của mọi tiến trình nền trên cùng một màn hình: tiến trình nào chạy lúc nào, mất bao lâu, kết quả ra sao và máy chủ nào chạy. Tài liệu mô tả chức năng theo hiện trạng màn hình trên môi trường Dev, đọc ngày 07/12/2026.

- Tra cứu lượt chạy theo tiến trình, trạng thái, nguồn chạy và khoảng ngày.
- Sao chép mã truy vết của lượt chạy để tra các lời gọi ra hệ thống ngoài tại [MH01 - Màn hình Danh sách lời gọi hệ thống ngoài - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](Nhat_ky_tich_hop_he_thong.md#nkth-mh01).
- Lịch chạy, tham số và thao tác `Chạy ngay` của từng tiến trình thực hiện tại [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](Cau_hinh.md#cauhinh-mh05); lịch sử chạy của riêng một tiến trình xem tại [MH07 - Popup Lịch sử chạy tiến trình - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](Cau_hinh.md#cauhinh-mh07).
- Chức năng chỉ để xem, không có thao tác thêm mới, sửa, xóa hoặc chạy tiến trình.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Lịch sử chạy tiến trình - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-lich-su-tien-trinh).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị và có quyền theo mục a.

<a id="lstt-quy-tac-chung" name="lstt-quy-tac-chung"></a>
*c. Quy tắc chung*

1. **Menu.** Chức năng mở từ menu `Quản trị hệ thống` > `Tích hợp và đồng bộ` > `Lịch sử chạy tiến trình`.
2. **Nguồn dữ liệu.** Mỗi lượt chạy của một tiến trình khai báo tại [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](Cau_hinh.md#cauhinh-mh05) là 01 dòng, gồm lượt chạy theo lịch (`Tần suất chạy (Cron)`) và lượt chạy thủ công do người dùng yêu cầu bằng `Chạy ngay`. Dữ liệu cùng nguồn với [MH07 - Popup Lịch sử chạy tiến trình - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](Cau_hinh.md#cauhinh-mh07).
3. <a id="lstt-trang-thai" name="lstt-trang-thai"></a>**Trạng thái lượt chạy.** Gồm:
   - `Thành công` (nhãn xanh lá): lượt chạy kết thúc không lỗi.
   - `Hỏng` (nhãn đỏ): lượt chạy kết thúc có lỗi; cột `Kết quả` ghi câu lỗi.
   - `Đang chạy` (nhãn vàng): lượt chạy chưa kết thúc; cột `Kết thúc` hiển thị `Chưa xong`.
4. <a id="lstt-nguon-chay" name="lstt-nguon-chay"></a>**Nguồn chạy.** Gồm `Theo lịch` và `Chạy thủ công`. Lượt chạy thủ công ghi tên người yêu cầu.
5. **Mã truy vết.** Mỗi lượt chạy có 01 `Mã truy vết`. Các lời gọi ra hệ thống ngoài của lượt chạy được ghi cùng mã này tại [Mã truy vết - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](Nhat_ky_tich_hop_he_thong.md#nkth-ma-truy-vet).
6. **Thời gian lưu.** Hệ thống dọn lượt chạy quá thời gian lưu theo tham số `soNgayGiuLuotChay` của tiến trình `JOB_DON_NHAT_KY`, cấu hình tại [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](Cau_hinh.md#cauhinh-mh05).
7. **Định dạng.** Thời điểm hiển thị dạng `dd/mm/yyyy HH:mm`; thời gian chạy hiển thị số giây có 01 chữ số thập phân kèm chữ `s`, ví dụ `0.3s`.
8. **Lưới danh sách.** Theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach).
   - Mặc định 10 dòng/trang. Ô `Số dòng hiển thị` cho chọn 10, 20, 50 hoặc 100 dòng/trang. Thanh phân trang hiển thị `Hiển thị [từ]-[đến] trong tổng số [n] bản ghi`.
   - Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, nội dung [MSG-INF-SYS-001].
   - Lưới không có cột `Thao tác`.

---

<a id="lstt-mh01" name="lstt-mh01"></a>
##### 4.3.1.25.2. MH01 - Màn hình Danh sách lượt chạy tiến trình

###### 4.3.1.25.2.1. Màn hình

![MH01 - Màn hình Danh sách lượt chạy tiến trình](images/LSTT_MH01_Danh_sach.png)

###### 4.3.1.25.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Lịch sử chạy tiến trình` | Control UI: Page Header.<br>- Dòng mô tả dưới tiêu đề: `Mỗi lượt chạy một dòng - biết tiến trình nào chạy lúc nào, mất bao lâu, pod nào chạy`. |
| **I. Khối điều kiện tìm kiếm** | Section | - | Mở rộng | Control UI: Accordion.<br>- 05 ô điều kiện xếp trên một hàng.<br>- Mặc định mở rộng; góc phải khối có nút `Thu gọn`. Khi thu gọn, khối chỉ còn nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải; giá trị đã nhập được giữ nguyên.<br>- Các điều kiện có giá trị được kết hợp với nhau (điều kiện AND). |
| Tiến trình | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm tên các tiến trình khai báo tại [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](Cau_hinh.md#cauhinh-mh05); lọc chính xác theo mã tiến trình. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm:<br>+ `Thành công`<br>+ `Hỏng`<br>+ `Đang chạy` |
| Nguồn chạy | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Lựa chọn đầu hiển thị `-- Tất cả --`.<br>- Gồm:<br>+ `Theo lịch`<br>+ `Chạy thủ công` |
| Từ ngày | Date | Không | Ngày hiện tại - 3 ngày | Control UI: Datepicker.<br>- Lọc lượt chạy có `Bắt đầu` từ ngày này. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lọc lượt chạy có `Bắt đầu` đến hết ngày này. |
| Xóa bộ lọc | Button | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | Button | - | - | Control UI: Button.<br>- Đặt bên phải nút `Xóa bộ lọc`. |
| **II. Danh sách lượt chạy** | Section | - | 10 dòng/trang | Control UI: Data grid.<br>- Không có tiêu đề lưới và nút phía trên lưới.<br>- Tải dữ liệu theo điều kiện mặc định khi mở màn hình.<br>- Sắp xếp mặc định theo `Bắt đầu` giảm dần.<br>- Phân trang và dòng không có dữ liệu theo quy tắc 8 tại [Quy tắc chung - Lịch sử chạy tiến trình - Quản trị hệ thống (Website Quản trị)](#lstt-quy-tac-chung). |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Tiến trình | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên tiến trình, dòng dưới chữ nhỏ màu xám font monospace là mã tiến trình, ví dụ `JOB_GUI_EMAIL`. |
| Bắt đầu | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Kết thúc | DateTime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`.<br>- Lượt `Đang chạy`: hiển thị `Chưa xong`. |
| Thời gian | Decimal(10,1) | - | Theo bản ghi | Control UI: Label.<br>- Căn phải, dạng số giây theo quy tắc 7 tại [Quy tắc chung - Lịch sử chạy tiến trình - Quản trị hệ thống (Website Quản trị)](#lstt-quy-tac-chung). |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Theo quy tắc 3 tại [Quy tắc chung - Lịch sử chạy tiến trình - Quản trị hệ thống (Website Quản trị)](#lstt-trang-thai). |
| Người chạy / Pod | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên: lượt `Theo lịch` hiển thị nhãn xám `Theo lịch`; lượt `Chạy thủ công` hiển thị nhãn xanh dương là họ tên người yêu cầu.<br>- Dòng dưới, chữ nhỏ màu xám: mã máy chủ (pod) đã chạy lượt này. |
| Tham số đầu vào | Text(1000) | - | Theo bản ghi | Control UI: Label.<br>- Chữ nhỏ màu xám, dạng `[tên tham số]=[giá trị]` phân cách dấu phẩy, ví dụ `kichThuocLo=20, daDenHan=0, boQua=0`.<br>- Không có tham số: hiển thị `—`. |
| Mã truy vết | String(64) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chữ nhỏ màu xám font monospace, bên phải có icon `Sao chép`. |
| Kết quả | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Câu kết quả của lượt chạy, ví dụ `Gửi 0 bản tin: 0 thành công, 0 chờ gửi lại, 0 lỗi`.<br>- Lượt `Hỏng`: chữ đỏ, đủ câu lỗi.<br>- Lượt `Đang chạy`: hiển thị `—`. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination. |

###### 4.3.1.25.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị đã nhập được giữ nguyên. |
| 2 | Tìm kiếm | Button | Hệ thống kiểm tra điều kiện ngày rồi tìm lượt chạy thỏa mãn đồng thời mọi điều kiện đã nhập:<br>- **TH1 - Dữ liệu sai định dạng**: `Từ ngày` hoặc `Đến ngày` không đúng `dd/mm/yyyy`. Hệ thống viền đỏ ô lỗi, hiển thị `Ngày không hợp lệ (dd/mm/yyyy)` dạng Inline dưới ô. Không tìm kiếm.<br>- **TH2 - Khoảng ngày không hợp lệ**: `Từ ngày` lớn hơn `Đến ngày`. Hệ thống viền đỏ ô `Đến ngày`, hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô. Không tìm kiếm.<br>- **TH3 - Không có dữ liệu trả về**: Lưới hiển thị 01 dòng [MSG-INF-SYS-001].<br>- **TH Hợp lệ**: Lưới hiển thị các lượt chạy tìm được, bắt đầu từ trang 1; ô ngày để trống thì không giới hạn phía đó. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện về giá trị mặc định (ô chọn `Tất cả`, `Từ ngày` là ngày hiện tại - 3 ngày, `Đến ngày` là ngày hiện tại), xóa lỗi tại ô và tải lại danh sách. |
| 4 | Sao chép mã truy vết | Icon button | Hệ thống chép `Mã truy vết` của dòng vào bộ nhớ tạm; icon đổi thành dấu tích, tooltip `Đã sao chép` trong 02 giây. Người dùng dán mã vào ô `Mã truy vết` tại [MH01 - Màn hình Danh sách lời gọi hệ thống ngoài - Nhật ký tích hợp hệ thống - Quản trị hệ thống (Website Quản trị)](Nhat_ky_tich_hop_he_thong.md#nkth-mh01) để xem các lời gọi của lượt chạy. |
| 5 | Phân trang | Pagination | Hệ thống chuyển trang hoặc đổi số dòng hiển thị (về trang 1), giữ điều kiện tìm kiếm. |
