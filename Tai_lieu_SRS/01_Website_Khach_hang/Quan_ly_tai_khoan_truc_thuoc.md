### 4.1.10. Quản lý tài khoản trực thuộc (Tài khoản phụ)

#### 4.1.10.1. Mục đích

- Cho phép tài khoản chính của Tổ chức quản lý danh sách các tài khoản phụ trực thuộc đơn vị của mình.  
- Hỗ trợ tra cứu, tìm kiếm tài khoản phụ theo nhiều tiêu chí lọc và sắp xếp độc lập.  
- Hỗ trợ thêm mới (tạo lập, cho phép lưu nháp khi chưa nhập đủ thông tin), cập nhật thông tin và thực hiện khóa/mở khóa/đóng tài khoản phụ trực thuộc nhằm đảm bảo phân quyền vận hành và an ninh hệ thống.  

*a. Phân quyền*

- Tài khoản chính của Tổ chức (đã đăng nhập thành công).  

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập thành công vào Website Khách hàng bằng tài khoản Tổ chức (Tài khoản chính).  
- Hệ thống hoạt động bình thường.  

---

#### 4.1.10.2. MH01 - Màn hình Tra cứu danh sách tài khoản phụ

##### 4.1.10.2.1. Màn hình

![Màn hình Tra cứu danh sách tài khoản phụ](images/MH01_Tra_cuu_danh_sach_tai_khoan_phu.png)

##### 4.1.10.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Khối các tiêu chí lọc tìm kiếm tài khoản phụ. |
| Họ và tên | String(255) | Không | Trống | Control UI: Input text.<br>- Nhập từ khóa tìm kiếm gần đúng theo Họ và tên của tài khoản phụ. |
| Email | String(255) | Không | Trống | Control UI: Input text.<br>- Nhập từ khóa tìm kiếm gần đúng theo địa chỉ Email / Tên đăng nhập. |
| Số điện thoại | String(20) | Không | Trống | Control UI: Input text.<br>- Nhập từ khóa tìm kiếm gần đúng theo Số điện thoại liên hệ. |
| Số giấy tờ | String(255) | Không | Trống | Control UI: Input text.<br>- Nhập từ khóa tìm kiếm gần đúng theo Số giấy tờ pháp lý (CCCD/CMND/Hộ chiếu). |
| Đơn vị | String(255) | Không | Trống | Control UI: Input text.<br>- Nhập từ khóa tìm kiếm theo Tên đơn vị / Phòng ban trực thuộc. |
| Từ ngày | Date | Không | Trống | Control UI: DatePicker.<br>- Lọc theo `Ngày tạo` tài khoản phụ. Định dạng `dd/mm/yyyy`. Nếu nhập cùng `Đến ngày`, áp dụng [BR-VAL-007]. |
| Đến ngày | Date | Không | Trống | Control UI: DatePicker.<br>- Lọc theo `Ngày tạo` tài khoản phụ. Định dạng `dd/mm/yyyy`. Nếu nhập cùng `Từ ngày`, áp dụng [BR-VAL-007]. |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Đang hoạt động<br>+ Bị khóa<br>+ Bị đóng<br>+ Nháp |
| Nút "Tìm kiếm" | Button | - | - | Control UI: Nút bấm.<br>- Luôn hiển thị. |
| Nút "Xóa bộ lọc" | Button | - | - | Control UI: Nút bấm.<br>- Luôn hiển thị. |
| **II. Bảng danh sách tài khoản phụ** | - | - | 20 bản ghi/trang | Control UI: Grid phẳng.<br>- Hiển thị danh sách các tài khoản phụ trực thuộc Tổ chức.<br>- Cho phép chọn cấu hình số lượng bản ghi hiển thị: 10, 20, 50, 100 bản ghi/trang (mặc định **20 bản ghi/trang**).<br>- Tích hợp thanh phân trang (Pagination) đồng bộ: Đầu (`\|<<`), Trước (`<`), các số trang cụ thể, Sau (`>`), Cuối (`>>\|`).<br>- Hỗ trợ xem chi tiết bằng thao tác click trực tiếp vào dòng dữ liệu (Row-click). |
| STT | Integer(10) | - | Tự tăng | Control UI: Text hiển thị (Read-only).<br>- Số thứ tự tăng dần của bản ghi trên trang. |
| Họ và tên | String(255) | - | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Họ và tên tài khoản phụ/nhân viên thuộc Tổ chức.<br>- Hỗ trợ sắp xếp Sortable khi bấm vào tiêu đề cột. |
| Số giấy tờ | String(255) | - | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Số giấy tờ pháp lý (CCCD/CMND/Hộ chiếu) của tài khoản phụ. |
| Email | String(255) | - | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Địa chỉ Email của tài khoản phụ, đồng thời là Tên đăng nhập đối với nguồn xác thực Nội bộ. |
| Số điện thoại | String(20) | - | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Số điện thoại liên lạc của tài khoản phụ. |
| Đơn vị | String(255) | - | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Tên đơn vị / Phòng ban trực thuộc của nhân viên. |
| Nguồn xác thực | Enum(String(50)) | - | Theo hồ sơ | Control UI: Badge/Tag hiển thị (Read-only).<br>Gồm:<br>+ VNeID<br>+ Nội bộ<br>+ VNeID, Nội bộ |
| Trạng thái | Enum(String(50)) | - | Theo hồ sơ | Control UI: Badge/Tag hiển thị (Read-only).<br>Gồm:<br>+ Đang hoạt động<br>+ Bị khóa<br>+ Bị đóng<br>+ Nháp<br>- `Nháp`: tài khoản phụ đã được lưu nháp, chưa có hiệu lực, nhân viên chưa đăng nhập được. |
| Ngày tạo | DateTime | - | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Ngày tạo lập tài khoản phụ, định dạng `dd/mm/yyyy HH:mm`.<br>- Mặc định sắp xếp danh sách theo Ngày tạo giảm dần (mới nhất lên đầu). Hỗ trợ sắp xếp Sortable khi bấm vào tiêu đề cột. |
| Thao tác | - | - | Theo trạng thái | Control UI: Nhóm icon thao tác trên lưới tài khoản phụ, căn giữa.<br>- `Cập nhật`: Cho phép chỉnh sửa khi tài khoản chưa Bị đóng.<br>- `Khóa / Mở khóa`: Khóa khi trạng thái là `Đang hoạt động` / Mở khóa khi trạng thái là `Bị khóa`.<br>- `Đóng`: Chỉ hiển thị khi trạng thái là `Đang hoạt động` hoặc `Bị khóa`.<br>- Khi trạng thái là `Nháp`: hiển thị `Cập nhật` và `Xóa bản nháp` (thay vị trí icon `Đóng`); icon `Khóa` khóa mờ (Disabled) kèm tooltip "Bản nháp chưa có hiệu lực, không khóa được". |

##### 4.1.10.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Tự động cắt bỏ khoảng trắng thừa ở hai đầu từ khóa (Trim space). Các ô nhập chữ tìm gần đúng, không phân biệt chữ hoa, chữ thường và có dấu, không dấu (ví dụ gõ «bao» tìm được «TRỊNH GIA BẢO»). Khi nhập nhiều tiêu chí, hệ thống chỉ trả về tài khoản thỏa mãn đồng thời tất cả tiêu chí (điều kiện VÀ). Lọc danh sách tài khoản phụ theo các tiêu chí đã nhập (Họ và tên, Email, Số điện thoại, Số giấy tờ, Đơn vị, Từ ngày, Đến ngày, Trạng thái):<br>- **TH Không hợp lệ hoặc Không có dữ liệu trả về**: Nếu `Từ ngày` lớn hơn `Đến ngày`, vi phạm [BR-VAL-007], hiển thị cảnh báo lỗi [MSG-ERR-VAL-007]. Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái ẩn hoặc khóa mờ (Disabled); Button Kết xuất Inactive.<br>- **TH Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống lọc và hiển thị danh sách các tài khoản phụ thuộc Tổ chức thỏa mãn tiêu chí tìm kiếm/lọc, đưa về Trang 1, sắp xếp theo `Ngày tạo` giảm dần. |
| 2 | Xóa bộ lọc | Button | Đặt lại toàn bộ các ô nhập liệu về rỗng, Combobox Trạng thái về giá trị `Tất cả` và tự động tải lại dữ liệu danh sách tài khoản phụ ban đầu. |
| 3 | Cập nhật | Icon | Mở popup Cập nhật tài khoản phụ (dùng chung MH02 - Popup Thêm mới / Cập nhật tài khoản phụ, ở chế độ Cập nhật) cho tài khoản phụ tương ứng. |
| 4 | Khóa / Mở khóa | Icon | Xử lý: Hệ thống mở popup Xác nhận Khóa/Mở khóa hoặc Đóng tài khoản trực thuộc (MH04). |
| 5 | Đóng | Icon | Xử lý: Hệ thống mở popup Xác nhận Khóa/Mở khóa hoặc Đóng tài khoản trực thuộc (MH04). |
| 6 | Click dòng dữ liệu (Row-click) | Row Click | Khi click vào bất kỳ dòng dữ liệu nào trên bảng (ngoại trừ click trực tiếp vào icon tại cột Thao tác), hệ thống mở Popup Xem chi tiết tài khoản phụ (MH03). |
| 7 | Kết xuất Excel | Button | Kiểm tra dữ liệu và kết xuất file Excel (.xlsx):<br>- **TH1 (Không có dữ liệu)**: Button Kết xuất Inactive.<br>- **TH Hợp lệ**: Hệ thống thực hiện kết xuất toàn bộ danh sách tài khoản phụ theo kết quả lọc hiện tại ra file Excel (`.xlsx`) gồm các cột: `STT`, `Họ và tên`, `Số giấy tờ`, `Email`, `Số điện thoại`, `Đơn vị`, `Nguồn xác thực`, `Trạng thái`, `Ngày tạo`. |
| 8 | Xóa bản nháp | Icon | Chỉ có ở dòng có trạng thái `Nháp`. Hệ thống mở popup Xác nhận (MH04) với thao tác `Xóa bản nháp`. |

---

#### 4.1.10.3. MH02 - Popup Thêm mới / Cập nhật tài khoản phụ

##### 4.1.10.3.1. Màn hình

![Popup Thêm mới / Cập nhật tài khoản phụ](images/MH02_Them_moi_cap_nhat_tai_khoan_phu.png)

##### 4.1.10.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Form Thêm mới / Cập nhật tài khoản phụ** | - | - | - | Hiển thị dạng Popup Modal (bố cục 2 cột cân đối).<br>- Tiêu đề popup: chế độ Thêm mới là "Thêm mới tài khoản trực thuộc"; chế độ Cập nhật là "Cập nhật thông tin tài khoản trực thuộc". |
| Họ và tên | String(255) | Có | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Nhập Họ và tên của tài khoản phụ/nhân viên.<br>- Tự động chuyển đổi thành chữ in hoa và cắt bỏ khoảng trắng thừa đầu cuối.<br>- Áp dụng quy tắc bắt buộc [BR-VAL-001].<br>- **Khi Cập nhật**: Chỉ đọc (Read-only) khi tài khoản phụ có nguồn `VNeID` hoặc `VNeID, Nội bộ` và nhân viên đã đăng nhập thành công bằng VNeID ít nhất 01 lần, vì khi đó dữ liệu đã được VNeID xác thực; các trường hợp còn lại (nguồn `Nội bộ`, hoặc nhân viên chưa đăng nhập bằng VNeID lần nào) cho phép sửa. |
| Nguồn xác thực | Enum(String(50)) | Có | Nội bộ (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Combobox / Checkbox chọn lựa nguồn xác thực.<br>Gồm:<br>+ Nội bộ<br>+ VNeID<br>+ VNeID, Nội bộ<br>- **Khi Thêm mới**: Cho phép chọn lựa nguồn xác thực cho tài khoản con (`Nội bộ`, `VNeID`, hoặc cả `VNeID, Nội bộ`). Mặc định chọn `Nội bộ`.<br>- **Khi Cập nhật**: Chỉ cho chọn thêm nguồn, không cho bỏ nguồn mà tài khoản con đang có:<br>+ Tài khoản con đang có nguồn `Nội bộ`: chỉ chọn được `Nội bộ` (giữ nguyên) hoặc `VNeID, Nội bộ` (thêm nguồn VNeID).<br>+ Tài khoản con đang có nguồn `VNeID`: chỉ chọn được `VNeID` (giữ nguyên) hoặc `VNeID, Nội bộ` (thêm nguồn Nội bộ).<br>+ Tài khoản con đang có nguồn `VNeID, Nội bộ`: Chỉ đọc (Read-only). |
| Email (Tên đăng nhập) | String(255) | Tùy thuộc Nguồn xác thực | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- **Logic bắt buộc**: Chỉ bắt buộc nhập khi Nguồn xác thực là `Nội bộ` hoặc `VNeID, Nội bộ`. Không bắt buộc nhập khi Nguồn xác thực là `VNeID`.<br>- **Khi Cập nhật**:<br>+ Tài khoản con đang có nguồn `VNeID`: cho phép nhập/sửa Email, dù người dùng giữ nguyên nguồn hay chọn thêm nguồn `Nội bộ`. Nếu chọn thêm `Nội bộ` thì Email trở thành tên đăng nhập nội bộ và bắt buộc nhập.<br>+ Tài khoản con đang có nguồn `Nội bộ` hoặc `VNeID, Nội bộ`: Chỉ đọc (Read-only), vì Email đang là tên đăng nhập của nhân viên.<br>- Áp dụng quy tắc kiểm tra định dạng email [BR-VAL-002].<br>- Ràng buộc kiểm tra tính duy nhất trên toàn hệ thống đối với các tài khoản phụ khác đang ở trạng thái `Đang hoạt động` hoặc `Bị khóa` [BR-VAL-009]. |
| Loại giấy tờ | Enum(String(50)) | Có | Căn cước công dân (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>- Tham chiếu Danh mục giấy tờ pháp lý [DM_10].<br>- **Khi Cập nhật**: Chỉ đọc (Read-only) khi tài khoản phụ có nguồn `VNeID` hoặc `VNeID, Nội bộ` và nhân viên đã đăng nhập thành công bằng VNeID ít nhất 01 lần, vì khi đó dữ liệu đã được VNeID xác thực; các trường hợp còn lại (nguồn `Nội bộ`, hoặc nhân viên chưa đăng nhập bằng VNeID lần nào) cho phép sửa, cùng với `Số giấy tờ`. |
| Số giấy tờ | String(255) | Có | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Số giấy tờ pháp lý của tài khoản phụ.<br>- Áp dụng quy tắc bắt buộc [BR-VAL-001].<br>- Ràng buộc kiểm tra tính duy nhất theo Loại giấy tờ đối với các tài khoản con hiện hành khác của Tổ chức đang ở trạng thái `Đang hoạt động` hoặc `Bị khóa` (khi Cập nhật thì loại trừ chính tài khoản đang xử lý) - [BR-VAL-009].<br>- **Khi Cập nhật**: Chỉ đọc (Read-only) khi tài khoản phụ có nguồn `VNeID` hoặc `VNeID, Nội bộ` và nhân viên đã đăng nhập thành công bằng VNeID ít nhất 01 lần, vì khi đó dữ liệu đã được VNeID xác thực; các trường hợp còn lại (nguồn `Nội bộ`, hoặc nhân viên chưa đăng nhập bằng VNeID lần nào) cho phép sửa. Số giấy tờ của tài khoản có VNeID là căn cứ để khớp tài khoản khi nhân viên đăng nhập bằng VNeID; nhập sai thì sửa lại trước khi nhân viên đăng nhập. |
| Số điện thoại | String(20) | Không | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Số điện thoại liên lạc của nhân viên.<br>- Nếu có nhập, áp dụng quy tắc kiểm tra định dạng số điện thoại [BR-VAL-003]. |
| Đơn vị | String(255) | Không | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Tên đơn vị / Phòng ban trực thuộc của nhân viên trong Tổ chức. |
| Ngày sinh | Date | Không | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: DatePicker.<br>- Ngày sinh của nhân viên, định dạng `dd/mm/yyyy`.<br>- Nếu có nhập, giá trị phải nhỏ hơn ngày hiện tại [BR-VAL-002].<br>- **Khi Cập nhật**: Chỉ đọc (Read-only) khi tài khoản phụ có nguồn `VNeID` hoặc `VNeID, Nội bộ` và nhân viên đã đăng nhập thành công bằng VNeID ít nhất 01 lần, vì khi đó dữ liệu đã được VNeID xác thực; các trường hợp còn lại (nguồn `Nội bộ`, hoặc nhân viên chưa đăng nhập bằng VNeID lần nào) cho phép sửa, cùng với `Họ và tên`, `Số giấy tờ`. |
| Quốc gia | Enum(String(50)) | Có | Việt Nam (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>- Tham chiếu Danh mục Quốc gia [DM_09].<br>- **Khi Cập nhật**: Chỉ đọc (Read-only) khi tài khoản phụ có nguồn `VNeID` hoặc `VNeID, Nội bộ` và nhân viên đã đăng nhập thành công bằng VNeID ít nhất 01 lần, vì khi đó dữ liệu đã được VNeID xác thực; các trường hợp còn lại (nguồn `Nội bộ`, hoặc nhân viên chưa đăng nhập bằng VNeID lần nào) cho phép sửa, cùng với `Họ và tên`, `Số giấy tờ`. |
| Tỉnh/Thành phố | Enum(String(100)) / String(100) | Không | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Combobox có tìm kiếm / Input text.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu Danh mục địa bàn (cấp Tỉnh/Thành phố). Cho phép gõ tìm kiếm theo Mã hoặc Tên.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản tự do. |
| Phường/Xã | Enum(String(100)) / String(100) | Không | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Combobox có tìm kiếm / Input text.<br>- Phụ thuộc vào `Tỉnh/Thành phố` đã chọn.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu Danh mục địa bàn (cấp Phường/Xã) (lọc theo Tỉnh/Thành phố đã chọn). Cho phép gõ tìm kiếm theo Mã hoặc Tên. Nếu chưa chọn Tỉnh/Thành phố thì khóa mờ (Disabled) kèm placeholder *"Vui lòng chọn Tỉnh/Thành phố trước"*.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản tự do. |
| Địa chỉ chi tiết | String(500) | Không | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Nhập số nhà, tên đường/phố, thôn/xóm/ấp... |
| Cây phân quyền | Boolean | Có | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Cây phân quyền kèm Checkbox.<br>- Lấy theo danh sách chức năng hiện tại được phân quyền của tài khoản cha (Tổ chức).<br>- Cho phép tích chọn để thay đổi, thiết lập quyền cho tài khoản con (quyền của tài khoản con là tập con trong phạm vi quyền của tài khoản cha).<br>- Có nút chức năng để **"Chọn tất cả"** hoặc **"Bỏ chọn tất cả"**. |
| Nút "Lưu nháp" | Button | - | - | Control UI: Nút bấm, đặt giữa nút `Hủy` và nút `Lưu`.<br>- Chỉ hiển thị ở chế độ Thêm mới, hoặc khi Cập nhật tài khoản phụ đang ở trạng thái `Nháp`. |
| Nút "Lưu" | Button | - | - | Control UI: Nút bấm.<br>- Luôn hiển thị. |
| Nút "Hủy" | Button | - | - | Control UI: Nút bấm.<br>- Luôn hiển thị. |

##### 4.1.10.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Kiểm tra dữ liệu trên form:<br>- **TH1 (Bỏ trống trường bắt buộc)**: Vi phạm quy tắc [BR-VAL-001]. Hệ thống highlight viền đỏ ô lỗi đầu tiên, hiển thị thông báo lỗi [MSG-ERR-VAL-001] ngay phía dưới ô nhập và tự động focus con trỏ vào ô lỗi đầu tiên đó. Không cho phép lưu.<br>- **TH2 (Dữ liệu không hợp lệ)**: Kiểm tra định dạng Email theo [BR-VAL-002], Số điện thoại theo [BR-VAL-003], Ngày sinh (vi phạm [BR-VAL-008]). Nếu vi phạm, highlight viền đỏ ô lỗi, hiển thị thông báo lỗi [MSG-ERR-VAL-002] và focus con trỏ vào ô lỗi. Không cho phép lưu.<br>- **TH3 (Trùng lặp dữ liệu)**: Kiểm tra trùng lặp cho Email và Số giấy tờ đã tồn tại với các tài khoản con khác của Tổ chức ở trạng thái `Đang hoạt động` hoặc `Bị khóa` (khi Cập nhật thì ngoại trừ chính tài khoản con đang xử lý):<br>+ Kiểm tra trùng lặp Email (nếu Nguồn xác thực là `Nội bộ` hoặc `VNeID, Nội bộ`) theo [BR-VAL-009]<br>+ Kiểm tra trùng lặp Số giấy tờ theo Loại giấy tờ theo [BR-VAL-009]<br>Nếu phát hiện trùng lặp, hiển thị thông báo lỗi [MSG-ERR-VAL-009], highlight viền đỏ ô lỗi đầu tiên và không cho phép lưu.<br>- **TH Hợp lệ (Tuần tự các hành động của hệ thống)**:<br>1. *Lưu CSDL và phân quyền*:<br>+ Đối với chế độ Thêm mới, hoặc Cập nhật tài khoản con đang ở trạng thái `Nháp`: Lưu thông tin tài khoản con vào CSDL ở trạng thái `Đang hoạt động`, liên kết trực thuộc Tổ chức chủ quản. Bản nháp được kích hoạt và xử lý tiếp như Thêm mới.<br>+ Đối với chế độ Cập nhật: Lưu thông tin chỉnh sửa và phân quyền mới của tài khoản con vào CSDL.<br>2. *Xử lý mật khẩu và gửi email thông báo*: Bước này chỉ thực hiện khi Thêm mới (kể cả khi bấm `Lưu` ở bản nháp), hoặc khi Cập nhật mà tài khoản vừa được tích thêm nguồn `Nội bộ` (khi đó chỉ sinh mật khẩu và gửi Mẫu 5, không gửi Mẫu 4). Cập nhật các thông tin khác (số điện thoại, đơn vị, địa chỉ, phân quyền…) không sinh lại mật khẩu và không gửi email; mật khẩu nhân viên đang dùng giữ nguyên.<br>+ **Nếu nguồn xác thực tài khoản con chọn là Nội bộ** (hoặc bao gồm Nội bộ): Hệ thống sinh ngẫu nhiên mật khẩu khởi tạo, thực hiện mã hóa băm mật khẩu và lưu vào hệ thống, kích hoạt cờ bắt buộc đổi mật khẩu lần đầu (ForcePasswordChange: true), gửi email thông báo khởi tạo tài khoản theo đúng **Mẫu 5: Email thông báo khởi tạo tài khoản trực thuộc Nội bộ** (Phụ lục Mẫu Email hệ thống) cho nhân viên. Nguồn xác thực là `VNeID, Nội bộ` thì hệ thống chỉ gửi 01 email theo Mẫu 5, trong đó có thêm đoạn cho biết nhân viên cũng đăng nhập được bằng tài khoản VNeID cá nhân; không gửi thêm Mẫu 4.<br>+ **Nếu nguồn xác thực tài khoản con chỉ là VNeID**: Không sinh mật khẩu khởi tạo, gửi email thông báo khởi tạo tài khoản theo đúng **Mẫu 4: Email thông báo khởi tạo tài khoản trực thuộc qua VNeID** (Phụ lục Mẫu Email hệ thống) cho nhân viên. Nếu tài khoản phụ không nhập `Email` thì hệ thống không gửi email.<br>3. *Ghi Audit Log & Hoàn tất*:<br>+ Ghi nhận toàn bộ thông tin tạo mới/thay đổi vào lịch sử Audit Log hệ thống.<br>+ Hiển thị thông báo thành công [MSG-SUC-SYS-001].<br>+ Đóng popup form và tự động làm mới lại lưới danh sách ở màn hình tra cứu (MH01). |
| 2 | Lưu nháp | Button | Lưu tạm thông tin đang nhập khi chưa đủ thông tin để tạo tài khoản:<br>- **TH1 (Chưa nhập thông tin nhận diện)**: Bắt buộc nhập ít nhất 01 trong 3 trường `Họ và tên`, `Số giấy tờ`, `Email`. Nếu cả 3 trường đều trống, hệ thống hiển thị thông báo lỗi [MSG-ERR-UC004-001] và không cho lưu.<br>- **TH2 (Dữ liệu không hợp lệ)**: Các ô đã nhập vẫn kiểm tra định dạng như nút `Lưu` (Email, Số điện thoại, Ngày sinh). Nếu vi phạm, hiển thị thông báo lỗi [MSG-ERR-VAL-002] và không cho lưu.<br>- **TH Hợp lệ**: Hệ thống không kiểm tra trùng lặp, không sinh mật khẩu và không gửi email. Thông tin được lưu ở trạng thái `Nháp`; tài khoản chưa có hiệu lực, nhân viên chưa đăng nhập được. Bản nháp chưa nhập `Họ và tên` thì cột `Họ và tên` trên lưới MH01 hiển thị chữ nghiêng "(Chưa nhập họ và tên)". Hệ thống ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-001], đóng popup và làm mới lưới MH01.<br>- Khi Cập nhật bản nháp, mọi trường đều cho sửa (không áp dụng quy tắc Chỉ đọc khi Cập nhật). Bấm `Lưu` thì hệ thống kiểm tra đầy đủ như Thêm mới và kích hoạt tài khoản. |
| 3 | Hủy | Button | Đóng popup form, không lưu thay đổi và quay lại màn hình tra cứu. |

---

#### 4.1.10.4. MH03 - Popup Xem chi tiết tài khoản phụ

##### 4.1.10.4.1. Màn hình

![Popup Xem chi tiết tài khoản phụ](images/MH03_Xem_chi_tiet_tai_khoan_phu.png)

##### 4.1.10.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Thông tin tài khoản phụ** | - | - | - | Theo thông tin bản ghi, dạng chỉ đọc (Read-only). |
| Họ và tên | String(255) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Nguồn xác thực | Enum(String(50)) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Email (Tên đăng nhập) | String(255) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Loại giấy tờ | Enum(String(50)) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Số giấy tờ | String(255) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Số điện thoại | String(20) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Đơn vị | String(255) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Ngày sinh | Date | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc.<br>- Định dạng `dd/mm/yyyy`. |
| Quốc gia | Enum(String(50)) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Tỉnh/Thành phố | String(100) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Phường/Xã | String(100) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Địa chỉ chi tiết | String(500) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Trạng thái | Enum(String(50)) | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc. |
| Ngày tạo | DateTime | - | Theo hồ sơ | Theo thông tin bản ghi, dạng chỉ đọc.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Cây phân quyền | Boolean | - | Theo hồ sơ | Control UI: Cây phân quyền chỉ đọc (Read-only). |
| **Nhóm nút thao tác cuối form** | - | - | - | Khối các nút hành động đặt tại footer của popup xem chi tiết.<br>- `Đóng`: Luôn hiển thị.<br>- `Cập nhật`: Chỉ hiển thị khi trạng thái là `Đang hoạt động` hoặc `Bị khóa`.<br>- `Khóa`: Chỉ hiển thị khi trạng thái là `Đang hoạt động`.<br>- `Mở khóa`: Chỉ hiển thị khi trạng thái là `Bị khóa`.<br>- `Đóng tài khoản`: Chỉ hiển thị khi trạng thái là `Đang hoạt động` hoặc `Bị khóa`.<br>- `Xóa bản nháp`: Chỉ hiển thị khi trạng thái là `Nháp`. Khi trạng thái là `Nháp`, nút `Cập nhật` cũng hiển thị. |

##### 4.1.10.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Đóng Popup Modal xem chi tiết và quay lại danh sách kết quả tại MH01. |
| 2 | Cập nhật | Button | Mở **MH02 - Popup Thêm mới / Cập nhật tài khoản phụ** ở chế độ Cập nhật. |
| 3 | Khóa | Button | Hệ thống mở popup Xác nhận Khóa/Mở khóa hoặc Đóng tài khoản trực thuộc (MH04) với thao tác `Khóa`. |
| 4 | Mở khóa | Button | Hệ thống mở popup Xác nhận Khóa/Mở khóa hoặc Đóng tài khoản trực thuộc (MH04) với thao tác `Mở khóa`. |
| 5 | Đóng tài khoản | Button | Hệ thống mở popup Xác nhận Khóa/Mở khóa hoặc Đóng tài khoản trực thuộc (MH04) với thao tác `Đóng`. |
| 6 | Xóa bản nháp | Button | Hệ thống mở popup Xác nhận (MH04) với thao tác `Xóa bản nháp`. |

---

#### 4.1.10.5. MH04 - Popup Xác nhận Khóa / Mở khóa / Đóng tài khoản phụ

##### 4.1.10.5.1. Màn hình

![Popup Xác nhận Khóa / Mở khóa / Đóng tài khoản phụ](images/MH04_Xac_nhan_khoa_mo_khoa_dong_tai_khoan_phu.png)

![Popup Xác nhận Xóa bản nháp tài khoản phụ](images/MH04_Xac_nhan_xoa_ban_nhap_tai_khoan_phu.png)

##### 4.1.10.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup Xác nhận** | - | - | - | Control UI: Popup Modal.<br>- Giao diện popup xác nhận dùng chung của hệ thống: tiêu đề ở đầu popup, nội dung ở giữa, cuối popup có 02 nút `Hủy bỏ` (bên trái) và `Đồng ý` (bên phải).<br>- Không có nút đóng (×) ở góc tiêu đề.<br>- Thao tác `Xóa bản nháp` hiển thị theo kiểu popup xác nhận xóa. |
| Loại thao tác | String(50) | Có | Theo hành động | Control UI: Label (tiêu đề popup).<br>- Tiêu đề theo thao tác tương ứng: `Xác nhận Khóa tài khoản`, `Xác nhận Mở khóa tài khoản`, `Xác nhận Đóng tài khoản` hoặc `Xác nhận Xóa bản nháp`. |
| Thông tin tài khoản con | Text | Có | Theo bản ghi | Hiển thị thông tin tóm tắt: Họ và tên, Tên đăng nhập/Email, Số giấy tờ của tài khoản con đang được xử lý. |
| Cảnh báo hồ sơ dở dang (khi Đóng) | Text | Tùy điều kiện | Tự động sinh | **Chỉ hiển thị khi Loại thao tác là `Đóng tài khoản` và tài khoản con có hồ sơ nháp/giao dịch chưa gửi**:<br>- Hiển thị cảnh báo: *"Tài khoản con đang có [X] hồ sơ nháp chưa gửi. Toàn bộ hồ sơ nháp này sẽ được tự động chuyển quyền quản lý về Tài khoản chính của Tổ chức sau khi đóng tài khoản."* |
| Lý do | String(500) | Có khi Khóa/Đóng | Trống | Control UI: Input text / Textarea.<br>- Nhập lý do thực hiện.<br>- **Bắt buộc nhập lý do** khi thực hiện `Khóa` hoặc `Đóng` tài khoản con.<br>- Không bắt buộc khi `Mở khóa`.<br>- Không hiển thị khi `Xóa bản nháp`. |

##### 4.1.10.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Khi người dùng click nút [Đồng ý], hệ thống kiểm tra và thực hiện tuần tự theo từng loại thao tác:<br><br>- **1. Thao tác Khóa tài khoản**:<br>+ *Kiểm tra điều kiện*: Tài khoản con phải đang ở trạng thái `Đang hoạt động`. Nếu trạng thái đã bị thay đổi hoặc đã Bị đóng, hiển thị lỗi [MSG-ERR-DK-005] và không thực hiện.<br>+ *Xử lý hệ thống*: Thu hồi / vô hiệu hóa ngay lập tức toàn bộ phiên làm việc (JWT Token/Session) đang hoạt động của tài khoản con trên mọi thiết bị; cập nhật trạng thái tài khoản con sang `Bị khóa`; ghi nhật ký Audit Log kèm lý do khóa.<br>+ *Kết quả*: Hiển thị thông báo thành công [MSG-SUC-SYS-001], đóng popup và tự động làm mới danh sách MH01.<br><br>- **2. Thao tác Mở khóa tài khoản**:<br>+ *Kiểm tra điều kiện*: Tài khoản con phải đang ở trạng thái `Bị khóa`. Nếu không đúng trạng thái, báo lỗi [MSG-ERR-DK-005].<br>+ *Xử lý hệ thống*: Cập nhật trạng thái tài khoản con sang `Đang hoạt động`; cho phép tài khoản đăng nhập trở lại bình thường; ghi nhận Audit Log.<br>+ *Kết quả*: Hiển thị thông báo thành công [MSG-SUC-SYS-001], đóng popup và tự động làm mới danh sách MH01.<br><br>- **3. Thao tác Đóng tài khoản con**:<br>+ *Kiểm tra điều kiện*: Tài khoản con phải đang ở trạng thái `Đang hoạt động` hoặc `Bị khóa`. Nếu tài khoản đã ở trạng thái `Bị đóng`, hiển thị lỗi [MSG-ERR-DK-005] và chặn thao tác (tuyệt đối không cho phép đóng tài khoản đã đóng).<br>+ *Bắt buộc nhập lý do*: Nếu chưa nhập lý do đóng tài khoản, vi phạm [BR-VAL-001], highlight viền đỏ ô lý do và hiển thị cảnh báo lỗi [MSG-ERR-VAL-001].<br>+ *Xử lý hồ sơ dở dang*: Tự động chuyển toàn bộ hồ sơ nháp (draft) do tài khoản con này tạo về quyền quản trị của Tài khoản chính; các hồ sơ đã gửi đang trong quy trình xử lý hoặc chờ thanh toán vẫn tiếp tục thực hiện dưới tên của Tổ chức.<br>+ *Thu hồi bảo mật*: Hủy bỏ ngay lập tức tất cả Session/Token đăng nhập của tài khoản con.<br>+ *Cập nhật trạng thái*: Chuyển trạng thái tài khoản con sang `Bị đóng`; ghi Audit Log chi tiết.<br>+ *Kết quả*: Hiển thị thông báo thành công [MSG-SUC-SYS-001], đóng popup và tự động làm mới danh sách MH01.<br><br>- **4. Thao tác Xóa bản nháp**:<br>+ *Kiểm tra điều kiện*: Tài khoản con phải đang ở trạng thái `Nháp`. Nếu trạng thái đã thay đổi, hiển thị lỗi [MSG-ERR-DK-005] và không thực hiện.<br>+ *Xử lý hệ thống*: Xóa hẳn bản nháp khỏi CSDL (bản nháp chưa từng có hiệu lực nên không cần giữ dấu vết như thao tác `Đóng`); ghi Audit Log.<br>+ *Kết quả*: Hiển thị thông báo thành công [MSG-SUC-SYS-001], đóng popup và tự động làm mới danh sách MH01. |
| 2 | Hủy bỏ | Button | Đóng popup xác nhận, không thực hiện thay đổi và quay lại màn hình trước đó. |
