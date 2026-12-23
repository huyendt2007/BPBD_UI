### 4.3.2.12. UC268_UC272 - Phân hệ Quản lý yêu cầu hỗ trợ (WebAdmin-08-09-01)

#### 4.3.2.12.1. Mục đích
\- Tính năng Quản lý yêu cầu hỗ trợ (WebAdmin-08-09-01) số hóa quy trình tiếp nhận, theo dõi, điều phối (phân công) và trả lời các thắc mắc, yêu cầu trợ giúp kỹ thuật hoặc nghiệp vụ từ người dùng hệ thống (Khách hàng Cá nhân, Khách hàng Tổ chức).

*a. Phân quyền*
\- Lãnh đạo đơn vị (Lãnh đạo xử lý): Xem, theo dõi toàn bộ danh sách các yêu cầu hỗ trợ; phân công cán bộ xử lý đối với các yêu cầu mới hoặc yêu cầu cần điều chuyển; hủy phân công xử lý của chuyên viên (đưa yêu cầu về trạng thái chờ tiếp nhận/phân công lại).
\- Chuyên viên nghiệp vụ (Cán bộ xử lý): Xem danh sách các yêu cầu được phân công cho mình hoặc yêu cầu chưa có người xử lý; thực hiện tiếp nhận (claim) các yêu cầu chưa được phân công; gửi câu trả lời hỗ trợ chính thức cho người yêu cầu; đề nghị người yêu cầu làm rõ thêm thông tin nếu nội dung chưa đủ căn cứ xử lý.

*b. Điều kiện thực hiện*
\- Cán bộ đã đăng nhập thành công vào hệ thống quản trị cán bộ của NRAST.
\- Tài khoản được phân vai trò tương ứng: Lãnh đạo đơn vị hoặc Chuyên viên nghiệp vụ.

*c. Nguyên tắc phân quyền dữ liệu (Data Isolation)*
\- Mỗi yêu cầu hỗ trợ do Khách hàng gửi đều gắn với đúng 01 Cơ quan tiếp nhận do Khách hàng tự chọn khi tạo yêu cầu (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, hoặc 1 trong 3 Trung tâm đăng ký giao dịch, tài sản tại Hà Nội/TP.HCM/Đà Nẵng - tham chiếu **[UC266]**).
\- Tài khoản Lãnh đạo đơn vị/Chuyên viên nghiệp vụ trực thuộc Cơ quan tiếp nhận nào thì hệ thống chỉ hiển thị danh sách các yêu cầu hỗ trợ có Cơ quan tiếp nhận đúng bằng đơn vị đó.
\- Cán bộ tuyệt đối không được xem, tìm kiếm, tiếp nhận, phân công hoặc trả lời các yêu cầu hỗ trợ thuộc Cơ quan tiếp nhận khác với đơn vị mình trực thuộc.

---

#### 4.3.2.12.2. UC268_272.MH01 - Màn hình Tra cứu yêu cầu hỗ trợ

##### 4.3.2.12.2.1. Màn hình
![Màn hình Tra cứu yêu cầu hỗ trợ](images/UC268_272_MH01.png)

##### 4.3.2.12.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thẻ thống kê** | - | - | - | Control UI: Nhóm 04 thẻ thống kê (Card) xếp ngang trên một hàng, đặt phía trên khối Bộ lọc tìm kiếm.<br>- Mỗi thẻ gồm nhãn, số lượng và biểu tượng; viền trái của thẻ có màu riêng.<br>- Số lượng chỉ tính trên các yêu cầu hỗ trợ có Cơ quan tiếp nhận đúng bằng đơn vị của Cán bộ đăng nhập (theo Nguyên tắc phân quyền dữ liệu tại mục 4.3.2.12.1); không phụ thuộc giá trị đang chọn tại Bộ lọc tìm kiếm.<br>- Số lượng được cập nhật lại sau mỗi lần tìm kiếm hoặc sau khi xử lý yêu cầu (Phân công, Hủy phân công, Tiếp nhận, Trả lời, Yêu cầu làm rõ).<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |
| Tổng số yêu cầu | Integer(10) | - | Theo dữ liệu | Control UI: Thẻ thống kê (Card).<br>- Tổng số yêu cầu hỗ trợ thuộc đơn vị của Cán bộ đăng nhập. |
| Chờ tiếp nhận | Integer(10) | - | Theo dữ liệu | Control UI: Thẻ thống kê (Card).<br>- Số yêu cầu hỗ trợ ở trạng thái "Chờ tiếp nhận". |
| Đang xử lý | Integer(10) | - | Theo dữ liệu | Control UI: Thẻ thống kê (Card).<br>- Số yêu cầu hỗ trợ ở trạng thái "Đang xử lý" hoặc "Yêu cầu làm rõ". |
| Hoàn thành | Integer(10) | - | Theo dữ liệu | Control UI: Thẻ thống kê (Card).<br>- Số yêu cầu hỗ trợ ở trạng thái "Hoàn thành". |
| **II. Bộ lọc tìm kiếm** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Không hiển thị tiêu đề khối.<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: "Nhập Tiêu đề, Nội dung, Tên người gửi, Email...".<br>- Nhập từ khóa để tìm kiếm theo Tiêu đề, Nội dung, Mã yêu cầu, Họ tên người yêu cầu hoặc Email. |
| Trạng thái | Enum(String(50)) | Không | "Tất cả trạng thái" | Control UI: Hộp chọn.<br>- Chọn trạng thái yêu cầu:<br>+ Tất cả trạng thái<br>+ Chờ tiếp nhận<br>+ Đang xử lý<br>+ Yêu cầu làm rõ<br>+ Hoàn thành |
| Mức độ ưu tiên | Enum(String(50)) | Không | "Tất cả mức độ" | Control UI: Hộp chọn.<br>- Chọn mức độ ưu tiên:<br>+ Tất cả mức độ<br>+ Thấp<br>+ Trung bình<br>+ Cao |
| Cán bộ xử lý | Enum(String(50)) | Không | "Tất cả cán bộ" (Lãnh đạo)<br>Hoặc tên Chuyên viên đăng nhập | Control UI: Hộp chọn.<br>- Chọn cán bộ xử lý để lọc danh sách.<br>Gồm:<br>+ Tất cả cán bộ<br>+ Danh sách Chuyên viên nghiệp vụ trực thuộc đơn vị<br>+ Chưa phân công<br>- Với vai trò Chuyên viên, mặc định lọc theo chính tài khoản của chuyên viên đó. |
| Từ ngày | String(10) | Không | Ngày 01 của tháng liền trước tháng hiện tại | - Nhập tay theo định dạng `dd/mm/yyyy` (tự động thêm dấu `/` khi gõ).<br>- Có biểu tượng lịch hiển thị minh họa. |
| Đến ngày | String(10) | Không | Ngày hiện tại | - Nhập tay theo định dạng `dd/mm/yyyy` (tự động thêm dấu `/` khi gõ).<br>- Có biểu tượng lịch hiển thị minh họa. |
| **III. Bảng danh sách kết quả** | | | |<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].|
| Lưới kết quả | - | Không | Lấy từ hệ thống | Control UI: Bảng/Lưới hiển thị.<br>- Hiển thị danh sách yêu cầu hỗ trợ thỏa mãn bộ lọc.<br>- Sắp xếp mặc định theo Ngày yêu cầu giảm dần. Cho phép sắp xếp theo cột `Ngày yêu cầu` và `Mức độ ưu tiên` (tiêu đề cột có biểu tượng sắp xếp).<br>- Phân trang mặc định 20 bản ghi/trang; combobox số bản ghi/trang gồm 5, 10, 20, 50; dòng số lượng "Hiển thị [n] bản ghi/trang. Tổng số: [N] bản ghi.".<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình.<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| Cột: STT | Integer(10) | Có | Số thứ tự tăng dần | - Số thứ tự dòng dữ liệu (tính liên tục theo phân trang). |
| Cột: Ngày yêu cầu | Date | Có | Lấy từ hệ thống | - Ngày giờ người dùng gửi yêu cầu hỗ trợ (định dạng `dd/mm/yyyy hh:mm`). |
| Cột: Tiêu đề | String(255) | Có | Lấy từ hệ thống | - Tiêu đề ngắn gọn của yêu cầu hỗ trợ. |
| Cột: Nội dung | Text(2000) | Có | Lấy từ hệ thống | - Nội dung chi tiết của yêu cầu. Trên lưới hiển thị rút gọn kèm dấu ba chấm `...` nếu vượt quá giới hạn. Khi chọn hoặc di chuột (Hover) sẽ hiển thị đầy đủ thông tin nội dung qua tooltip độc lập nổi trên giao diện. |
| Cột: Mức độ ưu tiên | Enum(String(50)) | Có | Lấy từ hệ thống | - Hiển thị mức độ ưu tiên bằng màu sắc tương ứng:<br>+ Đỏ (Badge Cao)<br>+ Vàng (Badge Trung bình)<br>+ Xanh (Badge Thấp) |
| Cột: Người yêu cầu | String(100) | Có | Lấy từ hệ thống | - Họ và tên khách hàng gửi yêu cầu hỗ trợ. |
| Cột: Email | String(255) | Có | Lấy từ hệ thống | - Địa chỉ email liên hệ của khách hàng. |
| Cột: Cơ quan tiếp nhận | Enum(String(255)) | Có | Lấy từ hệ thống | - Cơ quan/đơn vị tiếp nhận do Khách hàng đã chọn khi gửi yêu cầu (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, hoặc 1 trong 3 Trung tâm đăng ký giao dịch, tài sản). Chỉ hiển thị đúng bằng đơn vị mà Cán bộ đang đăng nhập trực thuộc (theo Nguyên tắc phân quyền dữ liệu tại mục 4.3.2.12.1). |
| Cột: Cán bộ xử lý | String(255) | Có | Lấy từ hệ thống | - Họ tên cán bộ xử lý được phân công. Hiển thị "Chưa phân công" nếu yêu cầu chưa có người nhận. |
| Cột: Ngày tiếp nhận/Phản hồi | Date | Có | Lấy từ hệ thống | - Thời gian cập nhật gần nhất đối với yêu cầu. |
| Cột: Trạng thái | Enum(String(50)) | Có | Lấy từ hệ thống | - Hiển thị trạng thái hiện tại dưới dạng nhãn màu sắc:<br>+ Xám nhạt: Chờ tiếp nhận<br>+ Cam: Đang xử lý<br>+ Xanh dương: Yêu cầu làm rõ<br>+ Xanh lá: Hoàn thành |
| Cột: Đánh giá | String(255) | Không | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Hiển thị kết quả đánh giá chất lượng hỗ trợ từ khách hàng (chỉ hiển thị khi yêu cầu ở trạng thái Hoàn thành và khách hàng đã thực hiện đánh giá): **Hài lòng**, **Không hài lòng** hoặc **Ý kiến khác** (Không hiển thị chi tiết nội dung đánh giá ngoài lưới). Để trống (hiển thị `—`) nếu chưa có đánh giá. |
| Cột: Thao tác | - | Có | Lấy từ hệ thống | Control UI: Nhóm icon thao tác có tooltip, số vị trí cố định theo vai trò; thao tác không khả dụng hiển thị khóa mờ (Disabled) kèm tooltip lý do, không ẩn.<br>- Lãnh đạo đơn vị: 01 icon `Phân công` (yêu cầu "Chờ tiếp nhận") hoặc `Hủy phân công` (các trạng thái còn lại).<br>- Chuyên viên nghiệp vụ: 03 icon `Tiếp nhận`, `Trả lời`, `Yêu cầu làm rõ`.<br>- Chi tiết nghiệp vụ xem ở bảng Chức năng trên màn hình. |

##### 4.3.2.12.2.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xóa bộ lọc | Nút | - Thao tác: Người dùng bấm nút **[Xóa bộ lọc]**.<br>- Xử lý: Thiết lập lại toàn bộ các bộ lọc tìm kiếm về giá trị mặc định (Từ khóa rỗng, Từ ngày là ngày 01 của tháng liền trước tháng hiện tại, Đến ngày là ngày hiện tại, trạng thái/ưu tiên/cán bộ về "Tất cả"). Tự động kích hoạt lại tìm kiếm để cập nhật lại lưới dữ liệu. |
| 2 | Tìm kiếm | Nút | - Thao tác: Người dùng bấm nút **[Tìm kiếm]**.<br>- **TH Không có dữ liệu trả về**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].<br>+ Thanh phân trang (Pagination): ẩn.<br>+ Nút "Kết xuất Excel" (nếu màn hình có nút này): Thiết lập ở trạng thái khóa mờ (Disabled) kèm tooltip: *"Không có dữ liệu để kết xuất Excel"*.|
| | | | - TH1 (Từ ngày > Đến ngày): Hệ thống hiển thị thông báo lỗi: [MSG-ERR-VAL-007] *"Từ ngày không được lớn hơn Đến ngày"* và chặn tìm kiếm. |
| | | | - TH Hợp lệ: Hệ thống lọc danh sách yêu cầu theo các tiêu chí đã nhập/chọn trên form bộ lọc, trả kết quả và phân trang lại lưới dữ liệu (20 bản ghi/trang). |
| 3 | Kết xuất Excel | Nút | - Thao tác: Người dùng bấm nút **[Kết xuất Excel]**. |
| | | | - TH1 (Danh sách kết quả rỗng): Hệ thống hiển thị thông báo lỗi: [MSG-ERR-UC009-005] *"Không có dữ liệu để export"* và chặn thực hiện. |
| | | | - TH Hợp lệ: Hệ thống xuất toàn bộ danh sách đang hiển thị ra tệp Excel (.xlsx) với các thông tin tương ứng, đặt tên mặc định: `Danh_sach_Yeu_cau_Ho_tro_[YYYYMMDD].xlsx`. |
| 4 | Xem chi tiết | Row Click | - Thao tác: NSD click vào dòng dữ liệu (ngoài cột Thao tác).<br>- Xử lý: Hệ thống hiển thị Modal xem chi tiết yêu cầu hỗ trợ (`UC268_272.MH02`). |
| 5 | Phân công | Icon trên dòng | - Thao tác: Lãnh đạo click icon phân công (tooltip "Phân công chuyên viên xử lý") trên cột Thao tác.<br>- Xử lý: Chỉ hiển thị khi yêu cầu ở trạng thái "Chờ tiếp nhận". Mở Modal phân công xử lý yêu cầu hỗ trợ (`UC268_272.MH03`). |
| 6 | Hủy phân công | Icon trên dòng | - Thao tác: Lãnh đạo click icon hủy phân công (tooltip "Hủy phân công") trên cột Thao tác.<br>- Xử lý: Hiển thị khi yêu cầu không ở trạng thái "Chờ tiếp nhận". Chỉ khả dụng khi yêu cầu đã có Cán bộ xử lý và chưa "Hoàn thành"; yêu cầu "Hoàn thành" hiển thị khóa mờ kèm tooltip "Yêu cầu đã hoàn thành xử lý, không thể hủy phân công"; yêu cầu chưa có Cán bộ xử lý hiển thị khóa mờ kèm tooltip "Yêu cầu chưa được phân công". Khi khả dụng, mở Modal hủy phân công xử lý yêu cầu hỗ trợ (`UC268_272.MH04`). |
| 7 | Tiếp nhận | Icon trên dòng | - Thao tác: Chuyên viên nghiệp vụ click icon tiếp nhận (tooltip "Tiếp nhận xử lý") trên cột Thao tác.<br>- Xử lý: Chỉ khả dụng khi yêu cầu ở trạng thái "Chờ tiếp nhận"; trạng thái khác hiển thị khóa mờ kèm tooltip "Chỉ tiếp nhận yêu cầu ở trạng thái Chờ tiếp nhận". Hệ thống gán tài khoản Chuyên viên đang đăng nhập làm cán bộ xử lý, chuyển trạng thái yêu cầu sang "Đang xử lý", hiển thị thông báo dạng Toast: *"Bạn đã tiếp nhận yêu cầu hỗ trợ thành công. Yêu cầu chuyển sang trạng thái Đang xử lý."* |
| 8 | Trả lời | Icon trên dòng | - Thao tác: Chuyên viên nghiệp vụ click icon trả lời (tooltip "Soạn câu trả lời") trên cột Thao tác.<br>- Xử lý: Chỉ khả dụng khi yêu cầu ở trạng thái "Đang xử lý" và được phân công cho chính Chuyên viên đang đăng nhập; trường hợp khác hiển thị khóa mờ kèm tooltip "Chỉ trả lời yêu cầu Đang xử lý được phân công cho bạn". Mở Modal trả lời yêu cầu hỗ trợ (`UC268_272.MH05`). |
| 9 | Yêu cầu làm rõ | Icon trên dòng | - Thao tác: Chuyên viên nghiệp vụ click icon yêu cầu làm rõ (tooltip "Yêu cầu người gửi làm rõ") trên cột Thao tác.<br>- Xử lý: Chỉ khả dụng khi yêu cầu ở trạng thái "Đang xử lý" và được phân công cho chính Chuyên viên đang đăng nhập; trường hợp khác hiển thị khóa mờ kèm tooltip "Chỉ yêu cầu làm rõ đối với yêu cầu Đang xử lý được phân công cho bạn". Mở Modal đề nghị làm rõ yêu cầu hỗ trợ (`UC268_272.MH06`). |
| 10 | Click thẻ thống kê | Click thẻ (Card) | - Thao tác: NSD click vào một thẻ thống kê tại khối I.<br>- Xử lý: Hệ thống đặt bộ lọc `Trạng thái` theo thẻ được chọn (thẻ "Tổng số yêu cầu": "Tất cả trạng thái"; thẻ "Chờ tiếp nhận", "Đang xử lý", "Hoàn thành": trạng thái cùng tên), giữ nguyên các bộ lọc khác và tự động tìm kiếm lại lưới dữ liệu. |
| 11 | Sắp xếp theo cột | Click tiêu đề cột | - Thao tác: NSD click tiêu đề cột `Ngày yêu cầu` hoặc `Mức độ ưu tiên`.<br>- Xử lý:<br>+ Click cột khác cột đang sắp xếp: Sắp xếp tăng dần theo cột vừa chọn.<br>+ Click lại cột đang sắp xếp: Đảo chiều sắp xếp (tăng dần/giảm dần).<br>+ Cột `Mức độ ưu tiên` sắp xếp theo thứ tự Thấp < Trung bình < Cao.<br>+ Biểu tượng tại tiêu đề cột thể hiện chiều sắp xếp (mũi tên lên: tăng dần, mũi tên xuống: giảm dần); cột không sắp xếp hiển thị biểu tượng sắp xếp mặc định.<br>+ Hệ thống áp dụng lại bộ lọc hiện tại và hiển thị trang đầu tiên. |

---

#### 4.3.2.12.3. UC268_272.MH02 - Màn hình Xem chi tiết yêu cầu hỗ trợ

##### 4.3.2.12.3.1. Màn hình
![Màn hình Xem chi tiết yêu cầu hỗ trợ](images/UC268_272_MH02.png)

##### 4.3.2.12.3.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Modal | - | - | - | Control UI: Label (Read-only).<br>- Hiển thị `CHI TIẾT YÊU CẦU HỖ TRỢ NGHIỆP VỤ`. |
| **I. Thông tin chung** | | | | |
| Mã yêu cầu | String(50) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Mã số yêu cầu hỗ trợ duy nhất (ví dụ: `HT-20260601-000049`). |
| Ngày tạo | Date | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Ngày giờ người dùng gửi yêu cầu hỗ trợ (định dạng `dd/mm/yyyy hh:mm`). |
| Cơ quan tiếp nhận | Enum(String(255)) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Cơ quan/đơn vị tiếp nhận do Khách hàng đã chọn khi gửi yêu cầu. |
| Mức độ ưu tiên | Enum(String(50)) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Thấp, Trung bình hoặc Cao. |
| Họ tên người gửi | String(100) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Họ và tên khách hàng gửi yêu cầu hỗ trợ. |
| Email | String(255) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Địa chỉ email liên hệ của khách hàng. |
| Trạng thái | Enum(String(50)) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Trạng thái hiện tại của yêu cầu. |
| Cán bộ phụ trách | String(255) | Không | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Họ tên kèm chức danh của Cán bộ xử lý được phân công. |
| Đơn vị / Phòng ban | String(255) | Không | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Đơn vị, phòng ban của Cán bộ phụ trách. |
| Ý kiến chỉ đạo phân công của Lãnh đạo | Text(2000) | Không | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Ý kiến giao việc từ Lãnh đạo đơn vị khi phân công cán bộ xử lý, hiển thị trong ngoặc kép.<br>- Chỉ hiển thị khi yêu cầu có ý kiến chỉ đạo. |
| **II. Thông tin nội dung yêu cầu** | | | | |
| Tiêu đề | String(255) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Tiêu đề của yêu cầu hỗ trợ. |
| Nội dung chi tiết | Text(2000) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Nội dung chi tiết của yêu cầu hỗ trợ gốc. |
| Tài liệu đính kèm | List(Object) | Không | Lấy từ hệ thống | Control UI: Data grid (Read-only).<br>- Danh sách các tệp đính kèm của khách hàng (nếu có).<br>- Gồm 04 cột `STT` (cột hẹp, căn giữa), `Tên tài liệu, văn bản` (tệp chưa có tên tài liệu hiển thị tên tệp bỏ phần mở rộng), `File đính kèm` (biểu tượng loại tệp, tên tệp, dung lượng), `Thao tác` (icon `Xem file`, `Tải file`).<br>- Không có tệp đính kèm: ẩn dòng Tài liệu đính kèm. |
| **III. Lịch sử trao đổi & phản hồi** | | | | |
| Lịch sử trao đổi | String(255) | Không | Lấy từ hệ thống | - Danh sách các vòng trao đổi giữa Chuyên viên xử lý và Khách hàng theo thứ tự thời gian tăng dần (#1, #2...). Mỗi vòng hiển thị: `#n - Người gửi: [Họ tên (chức danh)]`, `Thời gian: dd/mm/yyyy hh:mm`, Nội dung phản hồi, Tệp đính kèm (nếu có).<br>- Chưa có vòng trao đổi nào: hiển thị `Chưa phát sinh lịch sử trao đổi phản hồi.`. |
| **V. Kết quả đánh giá chất lượng** | | | | |
| Khối đánh giá chất lượng | String(255) | Không | Lấy từ hệ thống | - Chỉ hiển thị khi yêu cầu ở trạng thái Hoàn thành và khách hàng đã đánh giá.<br>- Tiêu đề khối: **KẾT QUẢ ĐÁNH GIÁ CHẤT LƯỢNG HỖ TRỢ**.<br>- Hiển thị:<br>  + Đánh giá (Hài lòng / Không hài lòng / Ý kiến khác)<br>  + Ngày đánh giá<br>  + Nội dung đóng góp / phản hồi của khách hàng. |

##### 4.3.2.12.3.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem file / Tải file | Icon button (bảng Tài liệu đính kèm) / Link (Lịch sử trao đổi) | - Thao tác: NSD click icon `Xem file` hoặc `Tải file` tại cột Thao tác của bảng Tài liệu đính kèm; tại Lịch sử trao đổi, click liên kết "Xem file" cạnh tên file đính kèm.<br>- Xử lý: `Xem file` mở xem trước file đính kèm trong tab mới của trình duyệt; `Tải file` tải tệp về máy. |
| 2 | Đóng | Nút | - Thao tác: NSD click nút **[Đóng]** ở Footer hoặc nút `x` ở góc phải Header.<br>- Xử lý: Đóng Modal Popup và quay lại lưới tra cứu. |

---

#### 4.3.2.12.4. UC268_272.MH03 - Màn hình Phân công xử lý yêu cầu hỗ trợ

##### 4.3.2.12.4.1. Màn hình
![Màn hình Phân công xử lý yêu cầu hỗ trợ](images/UC268_272_MH03.png)

##### 4.3.2.12.4.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Modal | - | - | - | Control UI: Label (Read-only).<br>- Hiển thị `PHÂN CÔNG CÁN BỘ XỬ LÝ YÊU CẦU`.<br>- Dưới tiêu đề có dòng hướng dẫn `Vui lòng chọn một chuyên viên chuyên trách từ danh sách bên dưới để giao quyền xử lý yêu cầu hỗ trợ:`. |
| Cán bộ tiếp nhận xử lý | Enum(String(50)) | Có | Trống | Control UI: Hộp chọn có ô tìm kiếm.<br>- Placeholder: "Gõ tìm kiếm hoặc chọn cán bộ từ danh sách...".<br>- Chọn Chuyên viên nghiệp vụ trực thuộc.<br>- Hỗ trợ bộ lọc tìm kiếm nhanh trực tiếp trên ô dropdown. |
| Nội dung chỉ đạo / Giao việc | String(1000) | Không | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập ý kiến chỉ đạo, yêu cầu nội dung công việc xử lý...".<br>- Nhập văn bản hướng dẫn xử lý hoặc các lưu ý đặc biệt cho chuyên viên. |

##### 4.3.2.12.4.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xác nhận phân công | Nút | - Thao tác: Lãnh đạo click nút **[Xác nhận phân công]**. |
| | | | - TH1 (Chưa chọn Cán bộ): Hệ thống hiển thị cảnh báo đỏ: [MSG-ERR-VAL-001] dưới trường bỏ trống, highlight viền đỏ ô lỗi. Chặn không cho gửi. |
| | | | - TH Hợp lệ: Hệ thống cập nhật Cán bộ xử lý cho yêu cầu hỗ trợ; chuyển trạng thái yêu cầu sang "Đang xử lý"; lưu trữ nội dung chỉ đạo; tự động gửi email thông báo giao việc đến email công vụ của Chuyên viên; đóng Modal và tải lại lưới dữ liệu với thông báo dạng Toast: *"Đã phân công thành công cho cán bộ [Họ tên cán bộ]."* |
| 2 | Hủy | Nút | - Thao tác: Lãnh đạo click nút **[Hủy]**.<br>- Xử lý: Đóng Modal Popup, không lưu thay đổi. |

---

#### 4.3.2.12.5. UC268_272.MH04 - Màn hình Hủy phân công xử lý yêu cầu hỗ trợ

##### 4.3.2.12.5.1. Màn hình
![Màn hình Hủy phân công xử lý yêu cầu hỗ trợ](images/UC268_272_MH04.png)

##### 4.3.2.12.5.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Modal | - | - | - | Control UI: Label (Read-only).<br>- Hiển thị `HỦY PHÂN CÔNG CÁN BỘ`.<br>- Dưới tiêu đề có dòng hướng dẫn `Vui lòng nhập lý do hủy phân công đối với cán bộ hiện tại. Hồ sơ sẽ quay về trạng thái Chờ tiếp nhận:`. |
| Lý do hủy phân công | String(1000) | Có | Trống | Control UI: Textarea.<br>- Placeholder: "Nhập lý do hủy phân công (Ví dụ: Cán bộ chuyển công tác, phân công nhầm chuyên môn...)".<br>- Nhập rõ lý do vì sao thực hiện rút phân công của chuyên viên. |

##### 4.3.2.12.5.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xác nhận hủy | Nút | - Thao tác: Lãnh đạo click nút **[Xác nhận hủy]**. |
| | | | - TH1 (Trống lý do): Hệ thống hiển thị cảnh báo đỏ: [MSG-ERR-VAL-001] dưới trường bỏ trống, highlight viền đỏ ô lỗi. Chặn không cho gửi. |
| | | | - TH Hợp lệ: Hệ thống xóa cán bộ xử lý khỏi yêu cầu (trở về "Chưa phân công"); chuyển trạng thái yêu cầu về "Chờ tiếp nhận"; tự động gửi email thông báo hủy phân công kèm lý do đến Chuyên viên; đóng Modal và tải lại lưới dữ liệu với thông báo dạng Toast: *"Đã hủy phân công thành công. Hồ sơ quay về hàng đợi Chờ tiếp nhận."* |
| 2 | Hủy bỏ | Nút | - Thao tác: Lãnh đạo click nút **[Hủy bỏ]**.<br>- Xử lý: Đóng Modal Popup, không lưu thay đổi. |

---

#### 4.3.2.12.6. UC268_272.MH05 - Màn hình Trả lời yêu cầu hỗ trợ

##### 4.3.2.12.6.1. Màn hình
![Màn hình Trả lời yêu cầu hỗ trợ](images/UC268_272_MH05.png)

##### 4.3.2.12.6.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Modal | - | - | - | Control UI: Label (Read-only).<br>- Hiển thị `SOẠN THẢO CÂU TRẢ LỜI HỖ TRỢ`. |
| Câu hỏi hỗ trợ | Text(2000) | - | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Nội dung chi tiết yêu cầu hỗ trợ của khách hàng, hiển thị trong ngoặc kép để Chuyên viên đối chiếu khi trả lời. |
| Nội dung câu trả lời / Hướng dẫn xử lý | String(2000) | Có | Trống | Control UI: Textarea.<br>- Placeholder: "Viết chi tiết câu trả lời hoặc các bước hướng dẫn giải quyết lỗi kỹ thuật...".<br>- Nhập chi tiết câu trả lời hoặc hướng dẫn xử lý cho khách hàng. |
| Tài liệu đính kèm | List(Object) | Không | 01 dòng trống | Control UI: Data grid nhiều dòng, tiêu đề `Tài liệu đính kèm` có biểu tượng kẹp giấy.<br>- Đính kèm tài liệu hỗ trợ giải thích.<br>- Gồm 04 cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`; nút `Thêm tài liệu` đặt dưới bảng; mở popup: bảng có sẵn 01 dòng trống.<br>- `STT`: cột hẹp, căn giữa, tự tăng.<br>- `Tên tài liệu, văn bản`: Input text, `Placeholder: Nhập tên tài liệu, văn bản`; bắt buộc khi dòng có dữ liệu; tải tệp khi ô đang trống thì hệ thống điền tên tệp (bỏ phần mở rộng).<br>- `File đính kèm`: nút `Tải file` căn giữa cột; có tệp thì hiển thị biểu tượng loại tệp, tên tệp, dung lượng.<br>- `Thao tác`: icon `Xem file` (khóa khi dòng chưa có tệp), icon `Xóa` (xóa dòng ngay, không hiển thị popup xác nhận; xóa dòng duy nhất còn lại thì bảng còn 01 dòng trống).<br>- Quy tắc kỹ thuật theo [BR-FILE-011]:<br>  + Số lượng: Tối đa **3 tệp tin**.<br>  + Định dạng hợp lệ: `.pdf`, `.jpg`, `.jpeg`, `.png`.<br>  + Chặn hoàn toàn định dạng soạn thảo `.docx`.<br>  + Dung lượng tối đa 20MB/tệp; vượt quá hiển thị [MSG-ERR-FILE-004] dưới ô.<br>- Không hiển thị dòng ghi chú định dạng, dung lượng tệp dưới bảng. |

##### 4.3.2.12.6.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Gửi câu trả lời | Nút | - Thao tác: Chuyên viên click nút **[Gửi câu trả lời]**. |
| | | | - TH1 (Trống nội dung): Hệ thống hiển thị cảnh báo lỗi: [MSG-ERR-VAL-001] dưới trường bỏ trống, highlight viền đỏ ô lỗi. Chặn không cho gửi. |
| | | | - TH2 (Sai định dạng file): Khi bấm `Tải file` chọn tệp `.docx` hoặc định dạng sai khác, báo lỗi dưới ô: *"Chỉ hỗ trợ đính kèm tệp tin pdf hoặc các định dạng ảnh. Không hỗ trợ tệp tin định dạng khác."*, highlight viền đỏ nút `Tải file`; không tiếp nhận tệp. |
| | | | - TH3 (Vượt quá số lượng file): Khi bảng đã có 3 dòng mà bấm `Thêm tài liệu`, không thêm dòng, báo lỗi dưới bảng: *"Chỉ cho phép đính kèm tối đa 3 tệp tin."*. |
| | | | - TH4 (Dòng tài liệu thiếu thông tin): Dòng Tài liệu đính kèm đã nhập nhưng thiếu `Tên tài liệu, văn bản` hoặc tệp: tô viền đỏ ô thiếu, hiển thị [MSG-ERR-VAL-001] dưới ô. Chặn không cho gửi. |
| | | | - TH Hợp lệ: Hệ thống ghi nhận nội dung phản hồi vào Lịch sử Q&A; chuyển trạng thái yêu cầu thành "Hoàn thành"; cập nhật ngày phản hồi bằng giờ hiện tại; đồng bộ trạng thái sang cổng khách hàng; đóng Modal và tải lại danh sách với thông báo dạng Toast: *"Đã gửi câu trả lời hỗ trợ thành công. Yêu cầu đổi trạng thái sang Hoàn thành."* |
| 2 | Hủy | Nút | - Thao tác: Chuyên viên click nút **[Hủy]**.<br>- Xử lý: Đóng Modal Popup, không lưu thay đổi. |

*(Ghi chú: Cột "Cơ quan tiếp nhận" và "Email" tại bảng danh sách (4.3.2.12.2), cột "Cơ quan tiếp nhận" tại Modal chi tiết (4.3.2.12.3), cùng Nguyên tắc phân quyền dữ liệu theo Cơ quan tiếp nhận (mục 4.3.2.12.1) đã được bổ sung đồng bộ vào mockup UI Cán bộ, khớp với đặc tả tại tài liệu này.)*

---

#### 4.3.2.12.7. UC268_272.MH06 - Màn hình Đề nghị làm rõ yêu cầu hỗ trợ

##### 4.3.2.12.7.1. Màn hình
![Màn hình Đề nghị làm rõ yêu cầu hỗ trợ](images/UC268_272_MH06.png)

##### 4.3.2.12.7.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Modal | - | - | - | Control UI: Label (Read-only).<br>- Hiển thị `YÊU CẦU KHÁCH HÀNG BỔ SUNG, LÀM RÕ THÔNG TIN`.<br>- Dưới tiêu đề có dòng hướng dẫn `Nhập nội dung yêu cầu bổ sung thông tin (ví dụ: yêu cầu gửi ảnh rõ nét hơn, scan bản gốc có công chứng...). Hồ sơ sẽ đổi sang trạng thái Yêu cầu làm rõ.`. |
| Nội dung yêu cầu làm rõ | String(4000) | Có | Trống | Control UI: Textarea.<br>- Placeholder: "Ví dụ: Vui lòng bổ sung tệp đính kèm bản quét màu chất lượng cao của Giấy chứng nhận quyền sở hữu phương tiện để đối chiếu lại...".<br>- Nhập rõ câu hỏi hoặc các tài liệu cần khách hàng giải trình, cung cấp bổ sung thông tin. |
| Tài liệu đính kèm | List(Object) | Không | 01 dòng trống | Control UI: Data grid nhiều dòng, tiêu đề `Tài liệu đính kèm` có biểu tượng kẹp giấy.<br>- Đính kèm tài liệu hỗ trợ giải thích.<br>- Gồm 04 cột `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác`; nút `Thêm tài liệu` đặt dưới bảng; mở popup: bảng có sẵn 01 dòng trống.<br>- `STT`: cột hẹp, căn giữa, tự tăng.<br>- `Tên tài liệu, văn bản`: Input text, `Placeholder: Nhập tên tài liệu, văn bản`; bắt buộc khi dòng có dữ liệu; tải tệp khi ô đang trống thì hệ thống điền tên tệp (bỏ phần mở rộng).<br>- `File đính kèm`: nút `Tải file` căn giữa cột; có tệp thì hiển thị biểu tượng loại tệp, tên tệp, dung lượng.<br>- `Thao tác`: icon `Xem file` (khóa khi dòng chưa có tệp), icon `Xóa` (xóa dòng ngay, không hiển thị popup xác nhận; xóa dòng duy nhất còn lại thì bảng còn 01 dòng trống).<br>- Quy tắc kỹ thuật theo [BR-FILE-011]:<br>  + Số lượng: Tối đa **3 tệp tin**.<br>  + Định dạng hợp lệ: `.pdf`, `.jpg`, `.jpeg`, `.png`.<br>  + Chặn hoàn toàn định dạng soạn thảo `.docx`.<br>  + Dung lượng tối đa 20MB/tệp; vượt quá hiển thị [MSG-ERR-FILE-004] dưới ô.<br>- Không hiển thị dòng ghi chú định dạng, dung lượng tệp dưới bảng. |

##### 4.3.2.12.7.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Gửi yêu cầu | Nút | - Thao tác: Chuyên viên click nút **[Gửi yêu cầu]**. |
| | | | - TH1 (Trống nội dung): Hệ thống hiển thị cảnh báo lỗi: [MSG-ERR-VAL-001] dưới trường bỏ trống, highlight viền đỏ ô lỗi. Chặn không cho gửi. |
| | | | - TH2 (Sai định dạng file): Khi bấm `Tải file` chọn tệp `.docx` hoặc định dạng sai khác, báo lỗi dưới ô: *"Chỉ hỗ trợ đính kèm tệp tin pdf hoặc các định dạng ảnh. Không hỗ trợ tệp tin định dạng khác."*, highlight viền đỏ nút `Tải file`; không tiếp nhận tệp. |
| | | | - TH3 (Vượt quá số lượng file): Khi bảng đã có 3 dòng mà bấm `Thêm tài liệu`, không thêm dòng, báo lỗi dưới bảng: *"Chỉ cho phép đính kèm tối đa 3 tệp tin."*. |
| | | | - TH4 (Dòng tài liệu thiếu thông tin): Dòng Tài liệu đính kèm đã nhập nhưng thiếu `Tên tài liệu, văn bản` hoặc tệp: tô viền đỏ ô thiếu, hiển thị [MSG-ERR-VAL-001] dưới ô. Chặn không cho gửi. |
| | | | - TH Hợp lệ: Hệ thống ghi nhận nội dung yêu cầu vào Lịch sử Q&A; chuyển trạng thái yêu cầu thành "Yêu cầu làm rõ"; cập nhật ngày phản hồi bằng giờ hiện tại; đồng bộ trạng thái sang cổng khách hàng; đóng Modal và tải lại danh sách với thông báo dạng Toast: *"Đã gửi yêu cầu đề nghị làm rõ thông tin bổ sung thành công."* |
| 2 | Hủy | Nút | - Thao tác: Chuyên viên click nút **[Hủy]**.<br>- Xử lý: Đóng Modal Popup, không lưu thay đổi. |
