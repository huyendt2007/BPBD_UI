### 4.3.2.13. UC274_UC276 - Phân hệ Quản lý tư liệu VBQPPL (WebAdmin-08-09-02)

#### 4.3.2.13.1. Mục đích
\- Phân hệ Quản lý tư liệu VBQPPL (WebAdmin-08-09-02) số hóa việc quản lý, tra cứu, đăng tải và cập nhật các văn bản quy phạm pháp luật (VBQPPL) liên quan đến hoạt động nghiệp vụ đăng ký biện pháp bảo đảm. Cán bộ nghiệp vụ trực tiếp quản lý dữ liệu, không có luồng phê duyệt của Lãnh đạo; đồng thời quản lý Tình trạng hiệu lực pháp lý của từng văn bản.

*a. Phân quyền*
\- Cán bộ nghiệp vụ: Thực hiện tìm kiếm, xem chi tiết, thêm mới, chỉnh sửa và xóa tư liệu tại mọi thời điểm; bản ghi được lưu và hiển thị ngay khi bấm **[Lưu thông tin]**.

*b. Điều kiện thực hiện*
\- Cán bộ đã đăng nhập thành công vào hệ thống quản trị của NRAST.
\- Tài khoản được phân quyền chức năng Quản lý tư liệu VBQPPL.

---

#### 4.3.2.13.2. UC274_276.MH01 - Màn hình Tra cứu tư liệu VBQPPL

##### 4.3.2.13.2.1. Màn hình
\- Giao diện bao gồm vùng bộ lọc tìm kiếm phía trên, thanh thống kê KPI nhanh, thanh công cụ nút chức năng và lưới danh sách kết quả hỗ trợ phân trang ở phía dưới.
![Màn hình Tra cứu tư liệu VBQPPL](images/UC274_276_MH01.png)

##### 4.3.2.13.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Tên văn bản | String(500) | Không | Trống | Control UI: Textbox.<br>- Placeholder: "Nhập tên văn bản...".<br>- Tìm gần đúng theo Tên văn bản; không phân biệt hoa thường, có dấu/không dấu. |
| Số hiệu văn bản | String(50) | Không | Trống | Control UI: Textbox.<br>- Placeholder: "Nhập số hiệu văn bản...".<br>- Tìm gần đúng theo Số hiệu văn bản; không phân biệt hoa thường, có dấu/không dấu. |
| Loại văn bản | Enum(String(50)) | Không | "Tất cả" | Control UI: Hộp chọn.<br>- Chọn loại văn bản quy phạm pháp luật.<br>- Danh sách giá trị bao gồm:<br>  + Tất cả loại văn bản<br>  + Luật<br>  + Nghị định<br>  + Thông tư<br>  + Nghị quyết |
| Cơ quan ban hành | String(200) | Không | Trống | - Tìm gần đúng theo tên Cơ quan ban hành văn bản. |
| Tình trạng hiệu lực | Enum(String(50)) | Không | "Tất cả" | Control UI: Combobox.<br>- Lọc theo Tình trạng hiệu lực của văn bản.<br>- Gồm `Tất cả` và các giá trị đang hoạt động của Danh mục [DM_61]. |
| Từ ngày ban hành | String(10) | Không | Ngày đầu tiên của tháng hiện tại | - Nhập tay hoặc chọn từ lịch theo định dạng `dd/mm/yyyy` (tự động thêm dấu `/` khi gõ). |
| Đến ngày ban hành | String(10) | Không | Ngày hiện tại | - Nhập tay hoặc chọn từ lịch theo định dạng `dd/mm/yyyy` (tự động thêm dấu `/` khi gõ). |
| **II. Thống kê nhanh KPI** | | | | |
| Chỉ số KPI | - | Không | Lấy từ hệ thống | Control UI: Nút bấm.<br>- Thẻ đếm nhanh theo Tình trạng hiệu lực:<br>+ Tất cả: tổng số văn bản<br>+ Mỗi giá trị đang hoạt động của Danh mục [DM_61] 01 thẻ: số văn bản có Tình trạng hiệu lực là giá trị đó |
| **III. Bảng danh sách kết quả** | | | |<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].|
| Lưới kết quả | - | Không | Lấy từ hệ thống | Control UI: Bảng/Lưới hiển thị.<br>- Hiển thị danh sách các văn bản quy phạm pháp luật thỏa mãn bộ lọc.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình.<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| Cột: STT | Integer(10) | Có | Số thứ tự tăng dần | - Số thứ tự dòng dữ liệu (tính liên tục theo phân trang). |
| Cột: Tên văn bản | String(255) | Có | Lấy từ hệ thống | - Tên đầy đủ của văn bản quy phạm pháp luật. Dạng liên kết link, click mở xem chi tiết. |
| Cột: Số hiệu | String(255) | Có | Lấy từ hệ thống | - Số ký hiệu chính thức của văn bản. |
| Cột: Loại văn bản | Enum(String(50)) | Có | Lấy từ hệ thống | - Thể loại của văn bản (Luật, Nghị định, Thông tư, ...). |
| Cột: Cơ quan ban hành | String(255) | Có | Lấy từ hệ thống | - Tên cơ quan ban hành văn bản. |
| Cột: Ngày ban hành | Date | Có | Lấy từ hệ thống | - Ngày ban hành văn bản (định dạng `dd/mm/yyyy`). |
| Cột: Ngày có hiệu lực | Date | Không | Lấy từ hệ thống | - Ngày văn bản bắt đầu có hiệu lực (định dạng `dd/mm/yyyy`). |
| Cột: Tình trạng | Enum(String(50)) | Có | Lấy từ hệ thống | Control UI: Badge.<br>- Danh mục [DM_61]; hiển thị tên giá trị hiện hành của bản ghi.<br>- Màu badge theo quy tắc tại Danh mục Tình trạng hiệu lực [DM_61]. |
| Cột: Thao tác | - | Có | Lấy từ hệ thống | Control UI: Nút bấm.<br>- Cột thao tác cố định của Cán bộ nghiệp vụ, áp dụng cho mọi bản ghi:<br>+ Chỉnh sửa (icon bút)<br>+ Xóa (icon thùng rác)<br>- Xem chi tiết thực hiện bằng cách click vào dòng dữ liệu hoặc tên văn bản. |

##### 4.3.2.13.2.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xóa bộ lọc | Nút | - Thao tác: Người dùng bấm nút **[Xóa bộ lọc]**.<br>- Xử lý: Thiết lập lại toàn bộ các bộ lọc tìm kiếm về giá trị mặc định (Tên văn bản, Số hiệu văn bản rỗng, Loại văn bản và Tình trạng hiệu lực về "Tất cả", Cơ quan ban hành rỗng, ngày ban hành từ đầu tháng đến ngày hiện tại). Tự động kích hoạt lại tìm kiếm để cập nhật lại lưới dữ liệu. |
| 2 | Tìm kiếm | Nút | - Thao tác: Người dùng bấm nút **[Tìm kiếm]**.<br>- **TH Không có dữ liệu trả về**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].<br>+ Thanh phân trang (Pagination): Dòng số lượng hiển thị *"Hiển thị 0-0 của 0 bản ghi"*; các nút điều hướng trang (&#124;&lt;&lt;, &lt;, các số trang, &gt;, &gt;&gt;&#124;) ở trạng thái ẩn hoặc khóa mờ (Disabled).<br>+ Nút "Kết xuất Excel" (nếu màn hình có nút này): Thiết lập ở trạng thái khóa mờ (Disabled) kèm tooltip: *"Không có dữ liệu để kết xuất Excel"*.|
| | | | - TH1 (Từ ngày > Đến ngày): Hệ thống hiển thị thông báo lỗi: *"Từ ngày ban hành không được lớn hơn Đến ngày ban hành"* và chặn tìm kiếm. |
| | | | - TH Hợp lệ: Hệ thống lọc danh sách văn bản theo các tiêu chí đã nhập/chọn trên form bộ lọc, trả kết quả và phân trang lại lưới dữ liệu (20 bản ghi/trang). |
| 3 | Thêm mới | Nút | - Thao tác: Người dùng bấm nút **[Thêm mới]**.<br>- Xử lý: Mở Modal Thêm mới/Chỉnh sửa tư liệu VBQPPL (`UC274_276.MH03`). |
| 4 | Kết xuất Excel | Nút | - Thao tác: Người dùng bấm nút **[Kết xuất Excel]**. |
| | | | - TH1 (Danh sách kết quả rỗng): Hệ thống hiển thị thông báo lỗi: [MSG-ERR-UC009-005] *"Không có dữ liệu để export"* và chặn thực hiện. |
| | | | - TH Hợp lệ: Hệ thống xuất toàn bộ danh sách đang hiển thị ra tệp Excel (.xlsx) với các thông tin tương ứng, đặt tên mặc định: `Danh_sach_Tu_lieu_VBQPPL_[YYYYMMDD].xlsx`. |
| 5 | Lọc theo KPI | Click khối số liệu | - Thao tác: Người dùng click vào một khối KPI (Tất cả hoặc 01 giá trị của Danh mục [DM_61]).<br>- Xử lý: Hệ thống tự động lọc nhanh lưới dữ liệu theo Tình trạng hiệu lực tương ứng của KPI được chọn và cập nhật lại số lượng bản ghi hiển thị.<br>- **TH Không có dữ liệu trả về**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].<br>+ Thanh phân trang (Pagination): Dòng số lượng hiển thị *"Hiển thị 0-0 của 0 bản ghi"*; các nút điều hướng trang (&#124;&lt;&lt;, &lt;, các số trang, &gt;, &gt;&gt;&#124;) ở trạng thái ẩn hoặc khóa mờ (Disabled).<br>+ Nút "Kết xuất Excel" (nếu màn hình có nút này): Thiết lập ở trạng thái khóa mờ (Disabled) kèm tooltip: *"Không có dữ liệu để kết xuất Excel"*.|
| 6 | Xem chi tiết | Click dòng / Link | - Thao tác: Người dùng click vào dòng dữ liệu (trừ các nút thao tác) hoặc click vào tên văn bản.<br>- Xử lý: Hệ thống hiển thị Modal xem chi tiết tư liệu VBQPPL (`UC274_276.MH02`). |
| 7 | Chỉnh sửa | Nút trên dòng | - Thao tác: Người dùng click icon bút trên cột Thao tác (áp dụng cho mọi bản ghi).<br>- Xử lý: Mở Modal Thêm mới/Chỉnh sửa tư liệu VBQPPL (`UC274_276.MH03`) với dữ liệu hiện tại được điền sẵn. |
| 8 | Xóa | Nút trên dòng | - Thao tác: Người dùng click icon xóa trên cột Thao tác. |
| | | | - Xử lý: Hệ thống hiển thị Popup xác nhận tùy chỉnh (Custom Confirmation Modal), không dùng hộp thoại mặc định của trình duyệt: *"Bạn có chắc chắn muốn xóa văn bản [Số hiệu] - [Tên văn bản] không?"*. Nếu chọn **[Xóa]**, hệ thống xóa mềm bản ghi, ẩn khỏi danh sách, cập nhật KPI và hiển thị toast thông báo: [MSG-SUC-BTNN-HTTL-008] *"Xóa văn bản thành công"*. Chọn **[Hủy]** thì đóng popup, không xóa. |

---

#### 4.3.2.13.3. UC274_276.MH02 - Màn hình Chi tiết tư liệu VBQPPL

##### 4.3.2.13.2.1. Màn hình
\- Hiển thị dạng Modal Popup cố định Header và Footer, cuộn nội dung độc lập ở phần Body.
![Màn hình Chi tiết tư liệu VBQPPL](images/UC274_276_MH02.png)

##### 4.3.2.13.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin chung** | | | | |
| Tên văn bản | String(255) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Tên văn bản quy phạm pháp luật. |
| Số hiệu | String(255) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Số ký hiệu của văn bản. |
| Loại văn bản | Enum(String(50)) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Luật, Nghị định, Thông tư, v.v. |
| Cơ quan ban hành | String(255) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Tên cơ quan ban hành. |
| Ngày ban hành | Date | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Ngày ban hành văn bản. |
| Ngày có hiệu lực | Date | Không | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Ngày bắt đầu có hiệu lực (nếu có). |
| Tóm tắt nội dung | Text(2000) | Không | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Mô tả tóm tắt nội dung chính của văn bản. |
| Tình trạng | Enum(String(50)) | Có | Lấy từ hệ thống | Control UI: Badge (Read-only).<br>- Danh mục [DM_61]; hiển thị tên giá trị hiện hành của bản ghi.<br>- Màu badge theo quy tắc tại Danh mục Tình trạng hiệu lực [DM_61]. |
| **II. Tài liệu đính kèm** | | | | |
| Tài liệu đính kèm | List(Object) | Có | Lấy từ hệ thống | Control UI: Data grid (Read-only), tiêu đề `Tài liệu đính kèm` có biểu tượng kẹp giấy.<br>- Danh sách tệp Văn bản QPPL (PDF) đã đính kèm.<br>- Gồm 04 cột `STT` (cột hẹp, căn giữa), `Tên tài liệu, văn bản`, `File đính kèm` (biểu tượng loại tệp, tên tệp, dung lượng), `Thao tác` (icon `Xem file`, `Tải file`).<br>- Dữ liệu cũ chỉ có tên tệp: cột `Tên tài liệu, văn bản` hiển thị tên tệp bỏ phần mở rộng. |

##### 4.3.2.13.2.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file / Tải file | Icon button | - Thao tác: NSD click icon `Xem file` hoặc `Tải file` tại cột Thao tác của bảng Tài liệu đính kèm.<br>- Xử lý: `Xem file` mở xem trực tiếp tệp tin PDF trong tab mới; `Tải file` tải tệp tin về máy. |
| 2 | Đóng | Nút | - Thao tác: NSD click nút **[Đóng]** ở Footer hoặc nút `x` ở góc phải Header.<br>- Xử lý: Đóng Modal Popup và quay lại lưới tra cứu. Màn hình chi tiết không có nút lưu hay nút phê duyệt. |

---

#### 4.3.2.13.4. UC274_276.MH03 - Màn hình Thêm mới/Chỉnh sửa tư liệu VBQPPL

##### 4.3.2.13.2.1. Màn hình
\- Hiển thị dưới dạng Modal Popup khi người dùng click nút Thêm mới hoặc nút Sửa trên dòng bản ghi. Giao diện cố định Header và Footer, cuộn ở phần Body.
![Màn hình Thêm mới/Chỉnh sửa tư liệu VBQPPL](images/UC274_276_MH03.png)

##### 4.3.2.13.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tên văn bản | String(500) | Có | Trống | - Nhập tên đầy đủ của văn bản quy phạm pháp luật. |
| Số hiệu văn bản | String(100) | Có | Trống | - Nhập số hiệu ký hiệu chính thức của văn bản. |
| Loại văn bản | Enum(String(50)) | Có | Trống | Control UI: Hộp chọn.<br>- Chọn thể loại văn bản.<br>- Danh sách giá trị bao gồm:<br>  + Luật<br>  + Nghị định<br>  + Thông tư<br>  + Nghị quyết |
| Cơ quan ban hành | String(200) | Có | Trống | - Nhập tên cơ quan ban hành văn bản. |
| Ngày ban hành | String(10) | Có | Trống | - Nhập tay hoặc chọn từ lịch theo định dạng `dd/mm/yyyy`. Validate nhỏ hơn hoặc bằng ngày hiện tại. |
| Ngày có hiệu lực | String(10) | Không | Trống | - Nhập tay hoặc chọn từ lịch theo định dạng `dd/mm/yyyy`. Nếu nhập, validate phải lớn hơn hoặc bằng Ngày ban hành. |
| Tình trạng | Enum(String(50)) | Có | Còn hiệu lực | Control UI: Combobox.<br>- Danh mục [DM_61].<br>- Chọn Tình trạng hiệu lực pháp lý của văn bản; bắt buộc chọn.<br>- Chỉ gồm giá trị đang hoạt động; khi Sửa bản ghi có giá trị đã Ngừng hoạt động: vẫn hiển thị giá trị đó. |
| Tóm tắt nội dung | String(2000) | Không | Trống | - Nhập tóm tắt nội dung chính của văn bản. |
| Tài liệu đính kèm | List(Object) | Có | 01 dòng trống | Control UI: Data grid nhiều dòng, tiêu đề `Tài liệu đính kèm` có biểu tượng kẹp giấy và dấu `*`.<br>- Gồm 04 cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`; nút `Thêm tài liệu` đặt dưới bảng.<br>- Thêm mới: bảng có sẵn 01 dòng trống để tải tệp ngay; Chỉnh sửa: hiển thị các tệp Văn bản QPPL đã đính kèm.<br>- `STT`: cột hẹp, căn giữa, tự tăng.<br>- `Tên tài liệu, văn bản`: Input text, `Placeholder: Nhập tên tài liệu, văn bản`; bắt buộc khi dòng có dữ liệu; tải tệp khi ô đang trống thì hệ thống điền tên tệp (bỏ phần mở rộng).<br>- `File đính kèm`: nút `Tải file` căn giữa cột; có tệp thì hiển thị biểu tượng loại tệp, tên tệp, dung lượng; tên dài cắt bằng dấu `…`.<br>- `Thao tác`: icon `Xem file` (khóa khi dòng chưa có tệp), icon `Xóa` (xóa dòng ngay, không hiển thị popup xác nhận; xóa dòng duy nhất còn lại thì bảng còn 01 dòng trống).<br>- Bắt buộc tối thiểu 01 dòng đủ `Tên tài liệu, văn bản` và tệp; dòng đã nhập phải đủ `Tên tài liệu, văn bản` và tệp.<br>- Quy tắc kỹ thuật:<br>+ Định dạng: chỉ nhận tệp PDF (`.pdf`)<br>+ Dung lượng: tối đa 10MB/tệp<br>+ Số lượng: tối đa 10 tệp<br>- Dưới bảng hiển thị dòng ghi chú *"Chỉ nhận tệp .pdf."*.<br>- Tệp vi phạm bị từ chối và báo lỗi đỏ ngay dưới ô: [MSG-ERR-BTNN-HTTL-001] *"Định dạng tệp không hợp lệ. Văn bản QPPL chỉ nhận tệp .pdf."*, [MSG-ERR-BTNN-HTTL-002] *"Dung lượng tệp không được vượt quá 10MB."*; quá 10 tệp khi lưu: báo lỗi dưới bảng *"Hệ thống chỉ hỗ trợ tối đa 10 tệp Văn bản QPPL."*. |

##### 4.3.2.13.2.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu thông tin | Nút | - Thao tác: Người dùng nhập liệu và bấm nút **[Lưu thông tin]**. |
| | | | - TH1 (Bỏ trống trường bắt buộc): Hệ thống kiểm tra các trường bắt buộc (Tên văn bản, Số hiệu, Loại văn bản, Cơ quan ban hành, Ngày ban hành, Tình trạng, Tài liệu đính kèm; dòng Tài liệu đính kèm đã nhập thiếu `Tên tài liệu, văn bản` hoặc tệp cũng là lỗi bỏ trống). Ô thiếu được viền đỏ (`.is-invalid`), dòng cảnh báo đỏ [MSG-ERR-VAL-001] *"Đây là trường bắt buộc"* hiển thị ngay dưới ô, con trỏ tự động focus vào ô lỗi đầu tiên; không dùng Toast; chặn lưu. |
| | | | - TH2 (Ngày không hợp lệ): Nếu Ngày ban hành lớn hơn ngày hiện tại, báo lỗi dưới ô: *"Ngày ban hành không được lớn hơn ngày hiện tại"*. Nếu Ngày có hiệu lực nhỏ hơn Ngày ban hành, báo lỗi dưới ô: [MSG-ERR-BTNN-HTTL-005] *"Ngày có hiệu lực phải lớn hơn hoặc bằng Ngày ban hành"*. |
| | | | - TH3 (File không hợp lệ): Nếu có file vi phạm dung lượng/số lượng/định dạng, báo lỗi tương ứng bên dưới vùng chọn file và chặn lưu. |
| | | | - TH Hợp lệ (Thêm mới): Hệ thống lưu bản ghi trực tiếp vào cơ sở dữ liệu, ghi nhận người tạo và ngày tạo; đóng Modal, hiển thị ngay bản ghi trên lưới dữ liệu và toast thông báo: [MSG-SUC-BTNN-HTTL-004] *"Thêm mới văn bản thành công"*. |
| | | | - TH Hợp lệ (Chỉnh sửa): Hệ thống cập nhật bản ghi, ghi nhận người cập nhật và ngày cập nhật; đóng Modal, tải lại lưới dữ liệu và hiển thị toast thông báo: [MSG-SUC-BTNN-HTTL-005] *"Cập nhật văn bản thành công"*. |
| 2 | Tải file / Thêm tài liệu / Xóa | Nút / Icon button | - `Tải file`: mở hộp thoại chọn tệp, kiểm tra theo quy tắc kỹ thuật của trường Tài liệu đính kèm.<br>- `Thêm tài liệu`: thêm 01 dòng trống vào cuối bảng.<br>- `Xóa`: xóa dòng ngay, không hiển thị popup xác nhận. |
| 3 | Hủy | Nút | - Thao tác: Người dùng bấm nút **[Hủy]** ở Footer hoặc nút `x` ở góc phải Header.<br>- Xử lý: Đóng Modal Popup và không lưu bất kỳ thay đổi nào. |
