### 4.3.3. Hỗ trợ tư liệu - Câu hỏi và câu trả lời thường gặp (FAQ)

#### 4.3.3.8. Quản lý câu hỏi và trả lời thường gặp

##### 4.3.3.8.1. Mục đích

- Quản lý tập trung danh mục nội dung câu hỏi và câu trả lời thường gặp phục vụ số hóa tư liệu, hỗ trợ cán bộ tra cứu nghiệp vụ giải quyết yêu cầu bồi thường nhà nước và công khai hướng dẫn cho người dân, tổ chức.

- Cán bộ nghiệp vụ trực tiếp quản lý câu hỏi thường gặp, không có luồng phê duyệt của Lãnh đạo: nhập Câu hỏi, Câu trả lời, đính kèm tệp và bấm "Lưu thông tin"; bản ghi được lưu và công khai/áp dụng ngay. Ngoài ra, hỗ trợ [nhận dữ liệu hàng loạt từ file Excel - MH04 - Popup Nhận dữ liệu câu hỏi thường gặp từ file Excel - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh04) theo biểu mẫu chuẩn.

- Cán bộ nghiệp vụ có toàn quyền xem chi tiết, sửa và xóa bản ghi tại mọi thời điểm.

- Mỗi câu hỏi có `Trạng thái` `Hoạt động` hoặc `Ngưng hoạt động`; chỉ câu hỏi `Hoạt động` được công khai/áp dụng.

*a. Phân quyền*

- Cán bộ nghiệp vụ: Quyền tra cứu/tìm kiếm, xem danh sách, xem chi tiết, thêm mới, sửa và xóa bản ghi tại mọi thời điểm, nhận Excel và kết xuất Excel danh sách.

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập thành công vào Website Quản trị.

- Người dùng được phân quyền truy cập chức năng `Câu hỏi và trả lời thường gặp` thuộc phân hệ Hỗ trợ tư liệu.

---

<a id="faq-mh01"></a>
##### 4.3.3.8.2. MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp

###### 4.3.3.8.2.1. Màn hình

![MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp](images/UC_MH01_Danh_sach_faq_btnn.png)

###### 4.3.3.8.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | - | Control UI: Label.<br>- Hiển thị "Câu hỏi và trả lời thường gặp" (tên mục Menu). |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Nội dung câu hỏi | String(500) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập nội dung câu hỏi...".<br>- Tìm gần đúng theo Nội dung câu hỏi; không phân biệt hoa thường, có dấu/không dấu. |
| Nội dung câu trả lời | String(500) | Không | Trống | Control UI: Text input.<br>- Placeholder: "Nhập nội dung câu trả lời...".<br>- Tìm gần đúng theo Nội dung câu trả lời; không phân biệt hoa thường, có dấu/không dấu. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Dropdown.<br>- Gồm `Tất cả`, `Hoạt động`, `Ngưng hoạt động`.<br>- Lọc chính xác theo Trạng thái của câu hỏi. |
| Từ ngày tạo | Date | Không | Trống | Control UI: Date input.<br>- Placeholder: `dd/mm/yyyy`.<br>- Nhập điều kiện lọc ngày tạo bắt đầu, định dạng `dd/mm/yyyy`. |
| Đến ngày tạo | Date | Không | Ngày hiện tại | Control UI: Date input.<br>- Nhập điều kiện lọc ngày tạo kết thúc, định dạng `dd/mm/yyyy`. |
| **II. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải trang đầu tiên (Trang 1) với số lượng mặc định 20 bản ghi.<br>- Sắp xếp mặc định: Sắp xếp theo "Ngày tạo" giảm dần.<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Theo trang hiện tại | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Câu hỏi | Text(1000) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi, hiển thị dạng văn bản thường (không phải liên kết). |
| Thứ tự hiển thị | Integer(10) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Theo dữ liệu bản ghi. |
| Ngày tạo | Date | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Định dạng `dd/mm/yyyy`. |
| Trạng thái | Enum(String(50)) | Không | Theo dữ liệu hệ thống | Control UI: Badge, căn giữa.<br>- `Hoạt động`: màu xanh lá.<br>- `Ngưng hoạt động`: màu xám. |
| Thao tác | - | - | - | Control UI: Icon<br>+ Sửa: luôn cho phép thao tác.<br>+ Xóa: luôn cho phép thao tác.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Phân trang | - | - | 20 bản ghi/trang | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [quy tắc chung của hệ thống - Quy chuẩn hiển thị lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach). |

###### 4.3.3.8.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới: |
| | | | **TH1 - Khoảng ngày không hợp lệ**: Nếu `Từ ngày tạo` lớn hơn `Đến ngày tạo`, vi phạm [BR-VAL-007], hệ thống hiển thị cảnh báo lỗi [MSG-ERR-VAL-007] và không thực hiện tìm kiếm. |
| | | | **TH Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống lọc và hiển thị danh sách các bản ghi thỏa mãn đồng thời các tiêu chí tìm kiếm/lọc đã nhập/chọn, hiển thị kết quả lên bảng và đưa về Trang 1. |
| | | | **TH Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"*, các nút điều hướng trang ở trạng thái khóa mờ (Disabled); nút "Kết xuất Excel" ở trạng thái khóa mờ kèm tooltip *"Không có dữ liệu để kết xuất Excel"*. |
| 2 | Xóa bộ lọc | Button | Hệ thống xóa toàn bộ tiêu chí tìm kiếm đã nhập/chọn, thiết lập các ô lọc về giá trị mặc định, đưa trang hiện tại về Trang 1 và tải lại danh sách câu hỏi FAQ. |
| 3 | Thêm mới | Button | Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa câu hỏi thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh03) ở chế độ Thêm mới với form thông tin để trống. |
| 4 | Nhận Excel | Button | Hệ thống mở [MH04 - Popup Nhận dữ liệu câu hỏi thường gặp từ file Excel - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh04) cho phép tải file biểu mẫu chuẩn hoặc nạp dữ liệu câu hỏi thường gặp từ file Excel vào hệ thống. |
| 5 | Kết xuất Excel | Button | - Theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel): định dạng tệp, font chữ, căn lề, dòng tiêu đề, dòng thông tin, footer, ghi nhật ký.<br>- Danh sách rỗng: không kết xuất, hiển thị [MSG-WRN-SYS-001].<br>- Có dữ liệu: tải tệp `.xlsx` gồm toàn bộ câu hỏi theo bộ lọc và sắp xếp hiện tại (không theo trang), hiển thị [MSG-SUC-BTNN-FAQ-003].<br>- Tên tệp: `yyyyMMdd_Quan_ly_cau_hoi_va_tra_loi_thuong_gap.xlsx`.<br>- Dòng 1 (tiêu đề): `DANH SÁCH CÂU HỎI VÀ TRẢ LỜI THƯỜNG GẶP`.<br>- Dòng 2 (thông tin): `Ngày tạo: Từ ngày [Từ ngày tạo] đến ngày [Đến ngày tạo]`; không nhập khoảng ngày: `Thời điểm xuất: dd/mm/yyyy HH:mm`.<br>- Cột xuất: theo lưới, bỏ cột `Thao tác`. |
| 6 | Sắp xếp cột | Header cột | Áp dụng trên các cột: `Câu hỏi`, `Thứ tự hiển thị`, `Ngày tạo`. |
| | | | **TH1 - Chọn lại cột đang sắp xếp**: Hệ thống đảo chiều sắp xếp tăng dần / giảm dần. |
| | | | **TH2 - Chọn cột khác**: Hệ thống thiết lập cột được chọn làm tiêu chí sắp xếp hiện hành và cập nhật lại thứ tự bản ghi trên bảng. |
| 7 | Row click | Row click | Khi người dùng click vào bất kỳ vị trí nào trên dòng dữ liệu (trừ các nút thao tác), hệ thống mở [MH02 - Màn hình Chi tiết câu hỏi thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh02) ở chế độ chỉ xem. |
| 8 | Sửa | Icon button | Luôn cho phép thao tác.<br>- Hệ thống mở [MH03 - Màn hình Thêm mới/Sửa câu hỏi thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh03) ở chế độ Sửa với toàn bộ dữ liệu hiện tại của bản ghi được điền sẵn vào các trường. |
| 9 | Xóa | Icon button | Luôn cho phép thao tác.<br>- Hệ thống hiển thị Popup xác nhận "Bạn có chắc chắn muốn xóa câu hỏi [Nội dung câu hỏi] không?". Khi người dùng xác nhận "Xóa", hệ thống xóa mềm bản ghi, ẩn khỏi bảng dữ liệu, làm mới danh sách và hiển thị thông báo thành công [MSG-SUC-BTNN-FAQ-008].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 10 | Phân trang & chuyển trang | Pagination | Phân trang, chuyển trang và cấu hình số dòng hiển thị theo [quy tắc chung của hệ thống - Quy chuẩn hiển thị lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach). |

---

<a id="faq-mh02"></a>
##### 4.3.3.8.3. MH02 - Màn hình Chi tiết câu hỏi thường gặp

###### 4.3.3.8.3.1. Màn hình

![MH02 - Màn hình Chi tiết câu hỏi thường gặp](images/UC_MH02_Chi_tiet_faq_btnn.png)

###### 4.3.3.8.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | "Chi tiết Câu hỏi và trả lời thường gặp" | Control UI: Label.<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng trang thì tiêu đề trở lại tên mục Menu.<br>- Dạng trang (không phải popup): khi mở, ẩn danh sách [MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh01), form hiển thị rộng hết trang ngay dưới khối tiêu đề màn hình; đóng thì quay lại danh sách. Popup xác nhận vẫn giữ dạng popup. |
| **I. Nội dung câu hỏi & Trả lời** | | | | |
| Câu hỏi | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Nội dung trả lời | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Thứ tự hiển thị | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| Trạng thái | - | - | - | Control UI: Label<br>Theo dữ liệu bản ghi. |
| **II. Tài liệu đính kèm** | | | | |
| Tài liệu đính kèm | List(File) | - | Theo bản ghi | Control UI: Bảng chỉ đọc gồm các cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`.<br>- Cột `Thao tác` gồm:<br>+ Xem file<br>+ Tải file (tải tệp về máy)<br>- Không có nút `Tải file` lên, icon Xóa dòng, nút `Thêm tài liệu`.<br>- Bản ghi không có tài liệu: ẩn khối. |
| **III. Thao tác** | | | | |
| Đóng | Button | Không | Hiển thị | Đóng màn hình chi tiết và quay lại danh sách [MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh01). |
| Xóa | Button | Không | Hiển thị | Mở Popup xác nhận xóa câu hỏi đang xem [MSG-CFM-SYS-001]. |
| Sửa | Button | Không | Hiển thị | Mở form Sửa ([MH03 - Màn hình Thêm mới/Sửa câu hỏi thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh03)) với thông tin của câu hỏi đang xem. |

###### 4.3.3.8.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file / Tải file | Icon button | Xem file: hệ thống mở nội dung file theo quy tắc xem file tại [BR-FILE-014].<br>- Tải file: hệ thống tải tệp về máy. |
| 2 | Sửa | Button | Luôn hiển thị.<br>- Khi người dùng click nút "Sửa" ở chân màn hình, hệ thống chuyển sang [MH03 - Màn hình Thêm mới/Sửa câu hỏi thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh03) ở chế độ Sửa với toàn bộ dữ liệu của câu hỏi đang xem để cán bộ chỉnh sửa. |
| 3 | Xóa | Button | Luôn hiển thị.<br>- Khi người dùng click nút "Xóa" ở chân màn hình, hệ thống đóng màn hình chi tiết, hiển thị Popup xác nhận xóa [MSG-CFM-SYS-001] ("Bạn có chắc chắn muốn xóa câu hỏi [Nội dung câu hỏi] không?"). Khi người dùng xác nhận "Xóa", hệ thống thực hiện xóa mềm bản ghi, ẩn khỏi bảng dữ liệu và hiển thị thông báo thành công [MSG-SUC-SYS-002].<br>- Xóa theo [BR-DEL-001]: xóa mềm, lưu Người xóa, Thời điểm xóa. |
| 4 | Đóng | Button | Khi người dùng click nút "Đóng" ở chân màn hình, hệ thống đóng màn hình chi tiết và quay lại [MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh01). |

---

<a id="faq-mh03"></a>
##### 4.3.3.8.4. MH03 - Màn hình Thêm mới/Sửa câu hỏi thường gặp

###### 4.3.3.8.4.1. Màn hình

![MH03 - Màn hình Thêm mới/Sửa câu hỏi thường gặp](images/UC_MH03_Them_moi_sua_faq_btnn.png)

###### 4.3.3.8.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | Theo chế độ | Control UI: Label.<br>- Thêm mới: "Thêm mới Câu hỏi và trả lời thường gặp".<br>- Sửa: "Sửa Câu hỏi và trả lời thường gặp".<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng trang thì tiêu đề trở lại tên mục Menu.<br>- Dạng trang (không phải popup): khi mở, ẩn danh sách [MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh01), form hiển thị rộng hết trang ngay dưới khối tiêu đề màn hình; đóng thì quay lại danh sách. Popup xác nhận vẫn giữ dạng popup. |
| **I. Nội dung câu hỏi & Trả lời** | | | | |
| Câu hỏi | Text(1000) | Có | Trống | Control UI: Textarea.<br>- Nhập nội dung câu hỏi thường gặp (placeholder: "Nhập câu hỏi thường gặp..."). |
| Nội dung trả lời | Text(4000) | Có | Trống | Control UI: Rich Text Editor.<br>- Nhập nội dung câu trả lời chi tiết (placeholder: "Nhập nội dung câu trả lời chi tiết...").<br>- Hỗ trợ các công cụ định dạng trực quan trên toolbar:<br>+ In đậm (Bold)<br>+ In nghiêng (Italic)<br>+ Danh sách không thứ tự (Bullet list)<br>+ Danh sách có thứ tự (Numbered list)<br>+ Chèn liên kết (Insert link) |
| Thứ tự hiển thị | Integer(10) | Không | Trống | Control UI: Number input.<br>- Nhập số nguyên dương xác định thứ tự ưu tiên khi công bố (placeholder: "Nhập thứ tự hiển thị..."). |
| Trạng thái | Enum(String(50)) | Có | `Hoạt động` | Control UI: Dropdown.<br>- Gồm `Hoạt động`, `Ngưng hoạt động`.<br>- Sửa: theo dữ liệu bản ghi.<br>- `Hoạt động`: câu hỏi được công khai/áp dụng.<br>- `Ngưng hoạt động`: câu hỏi vẫn lưu và hiển thị trên danh sách quản lý; không công khai/áp dụng. |
| **II. Tài liệu đính kèm** | | | | |
| Tài liệu đính kèm | List(File) | Không | 01 dòng trống | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- Định dạng `.pdf`, `.jpg`, `.jpeg`, `.png`; tối đa 10MB/tệp; tối đa 5 tệp.<br>- Sai định dạng hiển thị [MSG-ERR-BTNN-FAQ-001], vượt dung lượng hiển thị [MSG-ERR-BTNN-FAQ-002] ngay dưới ô tệp và không nhận tệp; quá 5 tệp hiển thị [MSG-ERR-BTNN-FAQ-003] dưới bảng khi lưu.<br>- Chọn tệp khi `Tên tài liệu, văn bản` đang trống: hệ thống điền tên tệp (bỏ phần mở rộng) vào ô tên.<br>- Dòng đã nhập phải đủ `Tên tài liệu, văn bản` và tệp; dòng trống không lưu.<br>- Dữ liệu cũ chỉ có tên tệp: hiển thị 01 dòng/tệp, `Tên tài liệu, văn bản` là tên tệp bỏ phần mở rộng.<br>- Áp dụng [BR-BTNN-FAQ-001]. |

###### 4.3.3.8.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu thông tin | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và lưu trực tiếp theo các trường hợp bên dưới (không qua phê duyệt): |
| | | | **TH1 - Bỏ trống trường bắt buộc**: Vi phạm [BR-VAL-001], hệ thống tô viền đỏ các ô lỗi (`.is-invalid`), hiển thị cảnh báo lỗi [MSG-ERR-VAL-001] ngay phía dưới từng ô và tự động focus con trỏ vào ô lỗi đầu tiên; không dùng Toast. |
| | | | **TH2 - Dữ liệu không hợp lệ**: Kiểm tra và phát hiện lỗi:<br>+ `Thứ tự hiển thị` không phải số nguyên dương: Hệ thống hiển thị cảnh báo lỗi [MSG-ERR-BTNN-FAQ-007] và không cho phép lưu.<br>+ File tài liệu đính kèm vi phạm [BR-BTNN-FAQ-001] (sai định dạng, vượt dung lượng 10MB hoặc quá 5 file): Hệ thống hiển thị thông báo lỗi [MSG-ERR-BTNN-FAQ-001], [MSG-ERR-BTNN-FAQ-002] hoặc [MSG-ERR-BTNN-FAQ-003] tương ứng. |
| | | | **TH Trùng câu hỏi**: Nếu nội dung `Câu hỏi` bị trùng lặp với câu hỏi đã tồn tại trong hệ thống (không phân biệt hoa thường), vi phạm [BR-VAL-009], hệ thống hiển thị cảnh báo lỗi [MSG-ERR-VAL-009] ngay phía dưới ô nhập và không cho phép lưu. |
| | | | **TH Hợp lệ - Thêm mới**: Hệ thống lưu bản ghi, ghi nhận người tạo và ngày tạo; câu hỏi `Hoạt động` được công khai/áp dụng ngay; đóng màn hình, làm mới danh sách và hiển thị thông báo thành công [MSG-SUC-BTNN-FAQ-004]. |
| | | | **TH Hợp lệ - Sửa**: Hệ thống cập nhật bản ghi, ghi nhận người cập nhật và ngày cập nhật; nội dung và Trạng thái mới được áp dụng ngay; đóng màn hình, làm mới danh sách và hiển thị thông báo thành công [MSG-SUC-BTNN-FAQ-005]. |
| 2 | Tải file | Button | Tại dòng tài liệu: mở hộp chọn tệp; tệp hợp lệ theo [BR-BTNN-FAQ-001] hiển thị tên tệp, dung lượng thay cho nút. |
| 3 | Xem file | Icon button | Chỉ cho phép thao tác khi dòng đã có tệp; trường hợp khác hiển thị mờ.<br>- Mở tệp tại tab trình duyệt mới. |
| 4 | Xóa | Icon button | Xóa dòng tài liệu khỏi bảng ngay (không hỏi xác nhận); chỉ có hiệu lực sau khi `Lưu thông tin`. |
| 5 | Thêm tài liệu | Button | Thêm 01 dòng trống vào cuối bảng `Tài liệu đính kèm`. |
| 6 | Hủy | Button | Khi người dùng click nút "Hủy" ở chân màn hình, hệ thống đóng màn hình và quay lại [MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh01); dữ liệu vừa nhập chưa lưu bị hủy bỏ. |

---

<a id="faq-mh04"></a>
##### 4.3.3.8.5. MH04 - Popup Nhận dữ liệu câu hỏi thường gặp từ file Excel

###### 4.3.3.8.5.1. Màn hình

![Popup Nhận dữ liệu câu hỏi thường gặp từ Excel](images/UC_POPUP_Nhan_excel_faq_btnn.png)

###### 4.3.3.8.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | - | - | - | Control UI: Label<br>Hiển thị "Nhận dữ liệu câu hỏi thường gặp từ Excel". |
| Hướng dẫn nạp dữ liệu | - | - | - | Control UI: Alert box<br>Hiển thị hướng dẫn tải tệp biểu mẫu chuẩn, điền thông tin câu hỏi, câu trả lời, thứ tự hiển thị và thực hiện tải tệp lên hệ thống. |
| File biểu mẫu nhập liệu chuẩn | - | - | - | Control UI: Label & Download Button<br>- Hiển thị tên file mẫu và nút "Tải file mẫu".<br>- Định dạng chuẩn `.xlsx`. |
| Vùng tải tệp | File | Có | Trống | Control UI: File Upload Dropzone.<br>- Cho phép kéo thả hoặc click chọn tệp tin từ máy tính.<br>- Định dạng chấp nhận: `.xlsx`, `.xls`.<br>- Dung lượng tối đa: 10MB. |
| Thông tin tệp đã chọn | - | - | - | Control UI: File Info Panel.<br>- Hiển thị tên tệp tin và dung lượng tệp sau khi chọn thành công.<br>- Kèm theo nút "Xóa tệp" để người dùng gỡ bỏ file và chọn lại tệp khác nếu cần. |

###### 4.3.3.8.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tải file mẫu | Button | Khi người dùng click nút, hệ thống thực hiện tải về máy tính file biểu mẫu chuẩn `Mau_Import_CauHoi_ThuongGap_BTNN.xlsx`. File mẫu gồm các cột quy định: `STT`, `Câu hỏi (*)` (bắt buộc), `Câu trả lời (*)` (bắt buộc), `Thứ tự hiển thị`. |
| 2 | Chọn tệp tải lên | Upload | Người dùng click vào vùng tải tệp hoặc kéo thả file Excel vào khung. Hệ thống kiểm tra điều kiện dữ liệu tệp tin:<br>- **TH1 - File không hợp lệ**: Áp dụng [BR-IMP-030]. File không đúng định dạng (`.xlsx`, `.xls`): hiển thị [MSG-ERR-IMP-001]; vượt quá dung lượng tối đa 20MB: hiển thị [MSG-ERR-IMP-002]; không tiếp nhận file.<br>- **TH2 - Hợp lệ**: Hệ thống tiếp nhận file, hiển thị tên file, dung lượng kèm trạng thái sẵn sàng nạp và mở khóa (enable) nút `Thực hiện nhận dữ liệu`. |
| 3 | Xóa tệp | Button | Hệ thống gỡ bỏ file đang chọn khỏi vùng tải tệp, ẩn khối thông tin tệp và chuyển nút `Thực hiện nhận dữ liệu` về trạng thái khóa mờ (Disabled). |
| 4 | Thực hiện nhận dữ liệu | Button | Khi người dùng click nút, hệ thống đọc dữ liệu từ file Excel và thực hiện nạp vào hệ thống:<br>- **TH1 - File rỗng hoặc sai cấu trúc**: Nếu file không có dữ liệu hoặc tiêu đề các cột không khớp biểu mẫu chuẩn, hệ thống hiển thị cảnh báo lỗi [MSG-ERR-IMP-001] và không nạp dữ liệu.<br>- **TH2 - Có lỗi dữ liệu trên từng dòng**: Áp dụng cơ chế **Thành công một phần**: các dòng dữ liệu hợp lệ được lưu vào CSDL; các dòng vi phạm (bỏ trống `Câu hỏi`, bỏ trống `Câu trả lời`, hoặc `Thứ tự hiển thị` không phải số nguyên dương) được hệ thống tổng hợp vào file báo cáo lỗi chi tiết cho người dùng tải về.<br>- Câu hỏi nạp từ file Excel có Trạng thái `Hoạt động`.<br>- **TH3 - Hợp lệ toàn bộ**: Hệ thống nạp toàn bộ danh sách câu hỏi vào CSDL, đóng popup, làm mới danh sách dữ liệu tại [MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh01) và hiển thị thông báo thành công [MSG-SUC-BTNN-FAQ-009] ("Nhận dữ liệu từ Excel thành công! Đã nạp thành công [N] câu hỏi thường gặp vào hệ thống"). |
| 5 | Hủy | Button | Khi người dùng click nút "Hủy" ở chân popup hoặc biểu tượng đóng ở góc phải tiêu đề popup, hệ thống đóng popup và quay lại [MH01 - Màn hình Danh sách câu hỏi và trả lời thường gặp - Câu hỏi và trả lời thường gặp - Công tác bồi thường nhà nước (Website Quản trị)](#faq-mh01); tệp vừa chọn chưa thực hiện nhận dữ liệu sẽ bị hủy bỏ. |
