### 4.1.19. UC266-UC267 - Quản lý yêu cầu hỗ trợ về ĐBPBĐ/BTNN

#### 4.1.19.1. Mục đích
- Cho phép Người sử dụng (NSD) là Khách hàng (Cá nhân, Tổ chức) gửi yêu cầu hỗ trợ trực tuyến, lựa chọn đúng Cơ quan tiếp nhận xử lý (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, hoặc 1 trong 3 Trung tâm đăng ký giao dịch, tài sản).
- Cho phép Người sử dụng (NSD) là Khách hàng (Cá nhân, Tổ chức) đã đăng nhập hệ thống thực hiện tra cứu, tìm kiếm, lọc và theo dõi danh sách, trạng thái và chi tiết phản hồi của toàn bộ các yêu cầu hỗ trợ đã gửi trên một danh sách thống nhất (không phân tách theo lĩnh vực nghiệp vụ trên giao diện).
- Cho phép Khách hàng thực hiện kết xuất danh sách yêu cầu ra file Excel phục vụ lưu trữ, đối chiếu.
- Cho phép Khách hàng xem chi tiết lịch sử phản hồi (chuỗi các câu trả lời của cán bộ theo trình tự thời gian) và thực hiện đánh giá mức độ hài lòng đối với câu trả lời nhận được (Hài lòng/Không hài lòng).
- Cho phép Khách hàng thực hiện cập nhật lại thông tin đối với các yêu cầu bị yêu cầu bổ sung làm rõ (trạng thái "Yêu cầu làm rõ").

*a. Phân quyền*
- Khách hàng (Cá nhân, Tổ chức) đã đăng nhập hệ thống: được phép Tạo, Theo dõi, Xem chi tiết, Đánh giá và Cập nhật yêu cầu hỗ trợ.
- Khách vãng lai (chưa đăng nhập): chỉ được phép Tạo yêu cầu hỗ trợ mới, không có quyền tra cứu/theo dõi danh sách yêu cầu đã gửi.

*b. Điều kiện thực hiện*
- Người dùng đã truy cập thành công vào hệ thống. Đăng nhập là bắt buộc đối với các chức năng Theo dõi, Xem chi tiết, Đánh giá và Cập nhật; không bắt buộc đối với chức năng Tạo yêu cầu hỗ trợ.

---

#### 4.1.19.2. UC267.MH01 - Màn hình Theo dõi yêu cầu hỗ trợ

##### 4.1.19.2.1. Màn hình
![Màn hình Theo dõi yêu cầu hỗ trợ](images/UC267_MH01.png)

![Popup Xác nhận hủy yêu cầu hỗ trợ](images/UC267_MH01_Popup_Xac_nhan_huy_yeu_cau.png)

##### 4.1.19.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc tìm kiếm** | | | | |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Ô nhập văn bản, placeholder *"Tìm kiếm theo Tiêu đề hoặc Nội dung của yêu cầu..."*.<br>- Nhập từ khóa tìm kiếm theo Tiêu đề hoặc Nội dung của yêu cầu hỗ trợ (không phân biệt hoa thường). |
| Trạng thái | Enum(String(50)) | Không | "Tất cả" | Control UI: Hộp chọn.<br>- Lọc theo trạng thái xử lý yêu cầu: **Tất cả**, **Chờ tiếp nhận**, **Đang xử lý**, **Yêu cầu làm rõ**, **Hoàn thành**, **Đã hủy**.<br>- Khi đổi giá trị, hệ thống lọc lại bảng ngay. |
| Từ ngày | Date | Không | Ngày hiện tại trừ 2 tháng | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Ngày bắt đầu lọc theo ngày tạo yêu cầu. Khi chọn ngày, hệ thống lọc lại bảng ngay.<br>- Từ ngày phải nhỏ hơn hoặc bằng Đến ngày **[BR-VAL-007]**; nếu vi phạm, hệ thống tô viền đỏ ô Từ ngày, Đến ngày, hiển thị dưới ô Từ ngày [MSG-ERR-VAL-007] *"Từ ngày không được lớn hơn Đến ngày"* và không lọc lại bảng. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Ngày kết thúc lọc theo ngày tạo yêu cầu. Khi chọn ngày, hệ thống lọc lại bảng ngay.<br>- Kiểm tra Từ ngày ≤ Đến ngày theo **[BR-VAL-007]** (mô tả tại trường Từ ngày). |
| Mức độ ưu tiên | Enum(String(50)) | Không | "Tất cả" | Control UI: Hộp chọn.<br>- Lọc theo mức độ ưu tiên của yêu cầu: **Tất cả**, **Thấp**, **Trung bình**, **Cao**.<br>- Khi đổi giá trị, hệ thống lọc lại bảng ngay. |
| **II. Bảng danh sách kết quả** | | | |<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].|
| STT | Integer(5) | Có | Số thứ tự tăng dần | - Số thứ tự dòng trên bảng kết quả. |
| Tiêu đề | String(255) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Tiêu đề ngắn gọn của yêu cầu hỗ trợ. Gắn kèm dấu hiệu có tệp đính kèm nếu yêu cầu có file đính kèm. |
| Nội dung | Text(2000) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Hiển thị tối đa **100 ký tự đầu tiên** của nội dung yêu cầu, nếu dài hơn thì hiển thị kèm dấu ba chấm "...". |
| Nội dung phản hồi | Text(2000) | Không | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Hiển thị tối đa **100 ký tự đầu tiên** của phản hồi mới nhất từ phía cán bộ xử lý, kèm dấu ba chấm "..." nếu dài hơn. |
| Mức độ ưu tiên | Enum(String(50)) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Tag màu: **Thấp** (Xanh lá), **Trung bình** (Vàng/Cam), **Cao** (Đỏ). |
| Trạng thái | Enum(String(50)) | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Tag màu: **Chờ tiếp nhận** (Xanh lam nhạt), **Đang xử lý** (Cam/Hổ phách), **Yêu cầu làm rõ** (Tím), **Hoàn thành** (Xanh lục đậm), **Đã hủy** (Xám). |
| Ngày tạo | Date | Có | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Ngày giờ gửi yêu cầu hỗ trợ. Định dạng: `DD/MM/YYYY hh:mm`. |
| Đánh giá | String(255) | Không | Lấy từ hệ thống | Control UI: Hiển thị/Nút bấm.<br>- Bản ghi trạng thái **Hoàn thành** và chưa đánh giá: hiển thị nút **[Đánh giá]** (biểu tượng ngôi sao, viền xanh, bo tròn). Bấm nút mở popup **Đánh giá câu trả lời** (xem chức năng Đánh giá).<br>- Bản ghi đã đánh giá: hiển thị kết quả đánh giá dưới dạng nhãn (Pill Badge) bo tròn và màu sắc tương ứng:<br>+ **Hài lòng**: Nhãn màu xanh lá nhạt, viền xanh nhạt, chữ xanh đậm.<br>+ **Không hài lòng**: Nhãn màu đỏ nhạt, viền đỏ nhạt, chữ đỏ đậm.<br>+ **Ý kiến khác**: Nhãn màu xám nhạt, viền xám nhạt, chữ xám đậm.<br>- Các trường hợp còn lại: hiển thị dấu `-`. |
| Thao tác | - | Không | Lấy từ hệ thống | Control UI: Nút biểu tượng.<br>- Cột Thao tác (rộng 120px) chứa 2 nút biểu tượng xếp ngang cố định trên mọi dòng để tránh xê dịch giao diện, gồm:<br>+ **Cập nhật thông tin** (biểu tượng bút sửa): Chỉ bấm được ở trạng thái **Yêu cầu làm rõ**. Ở trạng thái khác, nút hiển thị mờ (độ mờ 0.35), chặn sự kiện click, tooltip *"Chỉ cập nhật khi có yêu cầu làm rõ từ cán bộ"*.<br>+ **Hủy yêu cầu** (biểu tượng thùng rác): Chỉ bấm được ở trạng thái **Chờ tiếp nhận**. Ở trạng thái khác, nút hiển thị mờ (độ mờ 0.35), chặn sự kiện click, tooltip *"Chỉ hủy khi yêu cầu ở trạng thái Chờ tiếp nhận"*.<br>- Không có nút Xem riêng: NSD click vào dòng bản ghi để mở màn hình Xem chi tiết. |
| **III. Thanh phân trang** | | | | |
| Số bản ghi/trang | Integer(3) | Không | 10 | Control UI: Hộp chọn, gồm các giá trị **10**, **20**, **50**, **100**.<br>- Khi đổi giá trị, hệ thống hiển thị lại bảng từ trang 1. |
| Thông tin số lượng | String(100) | - | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Định dạng *"Hiển thị [Bản ghi đầu]-[Bản ghi cuối] của [Tổng số] yêu cầu"*; không có dữ liệu: *"Hiển thị 0-0 của 0 yêu cầu"*. |
| Nút điều hướng trang | - | - | Trang 1 | Control UI: Nhóm nút &#124;&lt;&lt; (Trang đầu), &lt; (Trang trước), các số trang, &gt; (Trang sau), &gt;&gt;&#124; (Trang cuối); số trang đang xem được tô nổi bật.<br>- Ở trang đầu khóa mờ (Disabled) nút Trang đầu, Trang trước; ở trang cuối khóa mờ nút Trang sau, Trang cuối; không có dữ liệu khóa mờ toàn bộ nút.<br>- Mỗi lần Tìm kiếm/lọc lại, bảng quay về trang 1. STT đánh liên tục theo toàn bộ danh sách (trang 2 bắt đầu từ Số bản ghi/trang + 1). |

##### 4.1.19.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | TÌM KIẾM | Nút bấm | - **Thao tác:** Người dùng bấm nút **[TÌM KIẾM]**.<br>- **Xử lý:** Kiểm tra nếu *Từ ngày* > *Đến ngày*, hiển thị cảnh báo: [MSG-ERR-VAL-007] *"Từ ngày không được lớn hơn Đến ngày"* và chặn tìm kiếm. Nếu hợp lệ, hệ thống truy vấn CSDL theo các điều kiện lọc (ngày tạo, mức độ ưu tiên, trạng thái, từ khóa) và tải lại bảng.<br>- **TH Không có dữ liệu trả về**:<br>+ Bảng kết quả: Hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001].<br>+ Thanh phân trang (Pagination): Dòng số lượng hiển thị *"Hiển thị 0-0 của 0 yêu cầu"*; các nút điều hướng trang (&#124;&lt;&lt;, &lt;, các số trang, &gt;, &gt;&gt;&#124;) ở trạng thái ẩn hoặc khóa mờ (Disabled).<br>+ Nút "Kết xuất Excel" (nếu màn hình có nút này): Thiết lập ở trạng thái khóa mờ (Disabled) kèm tooltip: *"Không có dữ liệu để kết xuất Excel"*.|
| 2 | XÓA BỘ LỌC | Nút bấm | - **Thao tác:** Người dùng bấm nút **[Xóa bộ lọc]**.<br>- **Xử lý:** Đưa các điều kiện lọc về giá trị mặc định: Từ khóa tìm kiếm để trống; Trạng thái và Mức độ ưu tiên về **Tất cả**; Từ ngày = ngày hiện tại trừ 2 tháng; Đến ngày = ngày hiện tại. Hệ thống tải lại bảng theo điều kiện mặc định. |
| 3 | KẾT XUẤT (EXCEL) | Nút bấm | - **Thao tác:** Người dùng bấm nút **[Kết xuất (Excel)]**.<br>- **Xử lý:** Xuất toàn bộ danh sách đang hiển thị ra tệp Excel (.xlsx) với các thông tin tương ứng, đặt tên mặc định: `Danh_sach_Yeu_cau_Ho_tro_[YYYYMMDD].xlsx`; hiển thị thông báo toast: *"Kết xuất thành công. Đang tải xuống file Danh_sach_Yeu_cau_Ho_tro_[YYYYMMDD].xlsx"*. |
| 4 | TẠO YÊU CẦU HỖ TRỢ | Nút bấm | - **Thao tác:** NSD click chọn **[Tạo yêu cầu hỗ trợ]**.<br>- **Xử lý:** Chuyển hướng sang Màn hình Tạo yêu cầu hỗ trợ tại mục [4.1.19.3](#41193-uc266mh01---man-hinh-tao-yeu-cau-ho-tro), tự động điền thông tin người tạo/email nếu đã đăng nhập (Chỉ đọc); nếu là khách vãng lai thì để trống cho phép nhập tay. |
| 5 | Xem chi tiết | Click dòng | - **Thao tác:** Khách hàng click vào dòng bản ghi (vùng ngoài các nút trong dòng).<br>- **Xử lý:** Chuyển hướng sang Màn hình Xem chi tiết yêu cầu hỗ trợ (`UC267.MH02`). |
| 6 | Đánh giá | Nút bấm + Popup | - **Điều kiện hiển thị:** Nút **[Đánh giá]** nằm ở cột Đánh giá, chỉ hiển thị ở bản ghi trạng thái **Hoàn thành** và chưa thực hiện đánh giá.<br>- **Thao tác:** Nhấn nút **[Đánh giá]**, hệ thống mở popup **Đánh giá câu trả lời** gồm:<br>+ **Mức độ hài lòng** (bắt buộc, nút chọn một): **Hài lòng** (chọn sẵn khi mở popup), **Không hài lòng**, **Khác**.<br>+ Ô nhập lý do (Textarea, tối đa 500 ký tự): ẩn khi chọn *Hài lòng*. Khi chọn *Không hài lòng*: nhãn *"Ý kiến đóng góp / Lý do không hài lòng"* (bắt buộc), placeholder *"Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng..."*. Khi chọn *Khác*: nhãn *"Nội dung ý kiến khác"* (bắt buộc), placeholder *"Vui lòng nhập nội dung ý kiến đóng góp khác..."*.<br>+ Hai nút: **[Hủy]** (đóng popup, không lưu) và **[Gửi đánh giá]**.<br>- **Xử lý [Gửi đánh giá]:**<br>+ Nếu chọn *Không hài lòng* hoặc *Khác* mà để trống ô lý do: hiển thị lỗi đỏ dưới ô nhập (*"Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng."* hoặc *"Vui lòng nhập nội dung ý kiến đóng góp khác."*), highlight viền đỏ, chặn gửi.<br>+ Nếu hợp lệ: lưu kết quả đánh giá và nội dung đóng góp vào CSDL, đóng popup, hiển thị nhãn đánh giá tại cột Đánh giá của dòng (lựa chọn *Khác* hiển thị nhãn **Ý kiến khác**) và hiển thị thông báo toast: *"Gửi đánh giá thành công. Trân trọng cảm ơn ý kiến của bạn!"*. |
| 7 | Cập nhật thông tin | Nút biểu tượng | - **Điều kiện:** Chỉ bấm được ở bản ghi trạng thái **Yêu cầu làm rõ** (trạng thái khác nút hiển thị mờ).<br>- **Thao tác:** Khách hàng click nút biểu tượng bút sửa **Cập nhật thông tin** ở cột Thao tác.<br>- **Xử lý:** Chuyển hướng người dùng sang Màn hình Cập nhật yêu cầu hỗ trợ (`UC267.MH03`). |
| 8 | Hủy yêu cầu | Nút biểu tượng | - **Điều kiện:** Chỉ bấm được ở bản ghi trạng thái **Chờ tiếp nhận** (trạng thái khác nút hiển thị mờ).<br>- **Thao tác:** Khách hàng click nút biểu tượng thùng rác **Hủy yêu cầu** ở cột Thao tác.<br>- **Xử lý:** Hệ thống hiển thị popup xác nhận, tiêu đề `Xác nhận`, nội dung: *"Bạn có chắc chắn muốn hủy yêu cầu hỗ trợ này?"*, cuối popup có 02 nút `Hủy bỏ` (bên trái) và `Đồng ý` (bên phải).<br>+ Nếu NSD chọn `Đồng ý`: cập nhật trạng thái yêu cầu sang **Đã hủy**, tải lại bảng và hiển thị thông báo toast: *"Đã hủy yêu cầu hỗ trợ."*.<br>+ Nếu NSD chọn `Hủy bỏ`: đóng popup, không thực hiện gì thêm. |

---

<a id="41193-uc266mh01---man-hinh-tao-yeu-cau-ho-tro"></a>
#### 4.1.19.3. UC266.MH01 - Màn hình Tạo yêu cầu hỗ trợ

##### 4.1.19.3.1. Màn hình
![Màn hình Tạo yêu cầu hỗ trợ](images/UC266_MH01.png)

##### 4.1.19.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Người yêu cầu | String(200) | Có | Lấy từ thông tin đăng nhập | - Điền tên cá nhân hoặc tên tổ chức đang đăng nhập.<br>- Quy tắc xử lý:<br>+ **Đối với Người dùng đã đăng nhập**: Tự động lấy tên cá nhân/tên tổ chức từ thông tin đăng nhập hiện tại, hiển thị dạng Chỉ đọc (Read-only/Disabled) và không được phép sửa đổi.<br>+ **Đối với Khách hàng vãng lai (Chưa đăng nhập)**: Trường này để trống, placeholder *"Nhập họ và tên người yêu cầu..."*, cho phép nhập thủ công họ tên người cần hỗ trợ. |
| Email | String(200) | Có | Lấy từ thông tin đăng nhập | - Điền địa chỉ email liên hệ.<br>- Quy tắc xử lý:<br>+ **Đối với Người dùng đã đăng nhập**: Tự động lấy địa chỉ email từ tài khoản đăng nhập hiện tại, hiển thị dạng Chỉ đọc (Read-only/Disabled) và không được phép sửa đổi.<br>+ **Đối với Khách hàng vãng lai (Chưa đăng nhập)**: Trường này để trống, placeholder *"Nhập email liên hệ..."*, cho phép nhập thủ công địa chỉ email liên hệ để nhận phản hồi. |
| Mức độ ưu tiên | Enum(String(50)) | Có | "Thấp" | Control UI: Hộp chọn.<br>- Chọn mức độ khẩn cấp của yêu cầu hỗ trợ:<br>+ **Thấp**<br>+ **Trung bình**<br>+ **Cao** |
| Cơ quan tiếp nhận | Enum(String(255)) | Có | Trống ("Chọn cơ quan tiếp nhận...") | Control UI: Hộp chọn.<br>- Chọn cơ quan/đơn vị tiếp nhận xử lý yêu cầu hỗ trợ. Gồm các giá trị:<br>+ Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước<br>+ Trung tâm đăng ký giao dịch, tài sản tại TP Hà Nội<br>+ Trung tâm đăng ký giao dịch, tài sản tại TP Hồ Chí Minh<br>+ Trung tâm đăng ký giao dịch, tài sản tại TP Đà Nẵng |
| Tiêu đề | String(200) | Có | Trống | Control UI: Ô nhập văn bản, placeholder *"Nhập tiêu đề tóm tắt ngắn gọn nội dung cần hỗ trợ..."*.<br>- Nhập tiêu đề tóm tắt ngắn gọn nội dung cần hỗ trợ. Ô nhập giới hạn tối đa 200 ký tự (không cho nhập vượt). |
| Nội dung | String(2000) | Có | Trống | Control UI: Textarea, placeholder *"Nhập chi tiết nội dung sự việc, câu hỏi hoặc vấn đề cần hỗ trợ giải đáp..."*.<br>- Nhập chi tiết nội dung sự việc, câu hỏi hoặc vấn đề cần hỗ trợ giải đáp. Ô nhập giới hạn tối đa 2000 ký tự (không cho nhập vượt). |
| File đính kèm | File | Không | Trống | Control UI: Upload file.<br>- Cho phép đính kèm các tài liệu, hình ảnh, file chứng minh hoặc mô tả lỗi.<br>- Quy tắc kỹ thuật:<br>+ Số lượng tệp đính kèm: Tối đa **3 tệp tin** trong một yêu cầu.<br>+ Dung lượng mỗi tệp tin: Tối đa **20MB/tệp**.<br>+ Các định dạng tệp tin được phép tải lên: `.pdf`, `.jpg`, `.jpeg`, `.png`.<br>+ Quy cách hiển thị giao diện:<br>+ Bảng tài liệu đính kèm nhiều tệp (cùng kiểu bảng "Tài liệu đính kèm" của hệ thống), gồm các cột: **STT**; **File đính kèm** (biểu tượng loại tệp và tên tệp); **Thao tác** (biểu tượng **Xem file**, **Xóa tệp**). Chưa có tệp thì bảng hiển thị dòng "Chưa có tệp đính kèm". Dưới bảng là nút "Tải file" (mờ khi đã đủ 3 tệp) và dòng hướng dẫn: "Tối đa 3 tệp, định dạng .pdf, .jpg, .jpeg, .png. Dung lượng tệp tin tối đa 20MB.". |

##### 4.1.19.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | GỬI YÊU CẦU | Nút bấm | - Thao tác: Người dùng bấm nút **[Gửi yêu cầu]** (thanh nút cuối form gồm **[Hủy]** và **[Gửi yêu cầu]**). |
| | | | - TH1 (Bỏ trống trường bắt buộc): Hệ thống kiểm tra các trường bắt buộc nhập gồm: Người yêu cầu (nếu là khách vãng lai), Email (nếu là khách vãng lai), Cơ quan tiếp nhận, Tiêu đề, Nội dung.<br>\- Nếu phát hiện trường nào bị bỏ trống, hiển thị cảnh báo đỏ dưới trường tương ứng: [MSG-ERR-VAL-001] *"Đây là trường bắt buộc"*.<br>\- Focus và highlight viền đỏ ô lỗi. Chặn không cho gửi. (Người yêu cầu/Email đối với thành viên đã đăng nhập đã được tự động điền sẵn và khóa nên không thể bỏ trống). |
| | | | - TH1.1 (Sai định dạng Email): Hệ thống kiểm tra đối với Khách vãng lai, nếu địa chỉ email nhập vào không đúng định dạng chuẩn, hiển thị cảnh báo đỏ dưới trường Email: *"Định dạng email không hợp lệ"*. Chặn không cho gửi. |
| | | | - TH2 (Sai định dạng file đính kèm): Hệ thống kiểm tra ngay khi NSD chọn tệp, nếu có tệp đính kèm tải lên không đúng định dạng.<br>\- Định dạng tệp tin đính kèm hợp lệ: `.pdf`, `.jpg`, `.jpeg`, `.png`.<br>\- Nếu phát hiện có tệp tin tải lên có đuôi mở rộng sai định dạng, hiển thị thông báo lỗi dưới trường File đính kèm: *"Định dạng tệp tin [Tên tệp] không hợp lệ. Chỉ chấp nhận các định dạng .pdf, .jpg, .jpeg, .png."* và không thêm tệp đó vào danh sách. |
| | | | - TH3 (Vượt quá dung lượng / số lượng / độ dài): Hệ thống kiểm tra ràng buộc về kích thước và số lượng dữ liệu đầu vào:<br>  \+ Tiêu đề, Nội dung: ô nhập giới hạn tối đa lần lượt 200 ký tự và 2000 ký tự, không cho nhập vượt quá giới hạn.<br>  \+ Vượt dung lượng tệp tin (kiểm tra ngay khi chọn tệp): Nếu có tệp đính kèm dung lượng > 20MB, hiển thị thông báo lỗi: [MSG-ERR-FILE-004] *"Dung lượng tệp tin [Tên tệp] vượt quá 20MB. Vui lòng kiểm tra lại."*<br>  \+ Vượt quá số lượng tệp tin (kiểm tra ngay khi chọn tệp): Nếu tổng số tệp đã chọn > 3 tệp, hiển thị thông báo lỗi: [MSG-ERR-FILE-005] *"Hệ thống chỉ hỗ trợ đính kèm tối đa 3 tệp tin."*<br>  \+ Thông báo lỗi tệp hiển thị dưới trường File đính kèm; tệp vi phạm không được thêm vào danh sách. |
| | | | - TH4 (Trùng lặp yêu cầu): Hệ thống kiểm tra nếu phát hiện trong cơ sở dữ liệu đã có yêu cầu hỗ trợ của cùng một người dùng (NSD) có trạng thái "Chờ tiếp nhận" hoặc "Đang xử lý" và có cùng Tiêu đề trong ngày hiện tại.<br>\- Nếu trùng, hiển thị cảnh báo dưới trường Tiêu đề: *"Yêu cầu hỗ trợ với tiêu đề này đang được tiếp nhận xử lý. Vui lòng không gửi yêu cầu trùng lặp."*<br>\- Focus và highlight viền đỏ ô Tiêu đề. Chặn không cho gửi. |
| | | | - TH Hợp lệ (Xử lý gửi thành công): Nếu tất cả thông tin hợp lệ, hệ thống thực hiện:<br>  \+ Lưu thông tin yêu cầu hỗ trợ vào Cơ sở dữ liệu ở trạng thái: **Chờ tiếp nhận**.<br>  \+ Tự động sinh **Mã yêu cầu hỗ trợ** mới theo quy tắc: `HT-[YYYYMMDD]-[TỰ_TĂNG_6_SỐ]`. Ví dụ: `HT-20260601-000049`.<br>  \+ Gửi email thông báo tự động xác nhận tiếp nhận yêu cầu hỗ trợ về địa chỉ email của người tạo yêu cầu theo [Mẫu Email Tiếp nhận yêu cầu hỗ trợ](../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#email-tiep-nhan-yc-ho-tro).<br>  \+ Chuyển hướng người dùng sang Màn hình Kết quả tiếp nhận yêu cầu hỗ trợ tại mục [4.1.19.4](#41194-uc266mh02---man-hinh-ket-qua-tiep-nhan-yeu-cau-ho-tro) và hiển thị thông báo toast: *"Tiếp nhận yêu cầu hỗ trợ thành công!"*. |
| 2 | HỦY | Nút bấm | - **Thao tác:** Người dùng bấm nút **[Hủy]**.<br>- **Xử lý:** Quay lại Màn hình Theo dõi yêu cầu hỗ trợ (`UC267.MH01`), không lưu thông tin vừa nhập. |

---

<a id="41194-uc266mh02---man-hinh-ket-qua-tiep-nhan-yeu-cau-ho-tro"></a>
#### 4.1.19.4. UC266.MH02 - Màn hình Kết quả tiếp nhận yêu cầu hỗ trợ

##### 4.1.19.4.1. Màn hình

![Màn hình Kết quả tiếp nhận yêu cầu hỗ trợ](images/UC266_MH02_Ket_qua_gui_yeu_cau_ho_tro.png)

##### 4.1.19.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Mô tả |
| :--- | :--- | :--- |
| Thông điệp thông báo | String(255) | Control UI: Hiển thị/Read-only.<br>- Hiển thị: "Yêu cầu hỗ trợ của bạn đã được gửi thành công đến cơ quan quản lý. Hệ thống đã gửi email xác nhận kèm thông tin chi tiết. Trân trọng!" |
| Mã số yêu cầu hỗ trợ | String(50) | Control UI: Hiển thị/Read-only.<br>- Nhãn *"MÃ SỐ YÊU CẦU HỖ TRỢ:"*, phía dưới hiển thị mã số yêu cầu vừa được sinh ra (Ví dụ: `HT-20260601-000049`) dạng chữ nổi bật (bold). |

##### 4.1.19.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Trở lại trang chủ | Nút | NSD click để quay trở lại Màn hình trang chủ của khách hàng. |
| 2 | Theo dõi yêu cầu | Nút | NSD click để chuyển sang Màn hình Theo dõi yêu cầu hỗ trợ (`UC267.MH01`). |

---

<a id="41195-uc267mh02---man-hinh-xem-chi-tiet-yeu-cau-ho-tro"></a>
#### 4.1.19.5. UC267.MH02 - Màn hình Xem chi tiết yêu cầu hỗ trợ

##### 4.1.19.5.1. Màn hình
  ![Màn hình Xem chi tiết yêu cầu hỗ trợ](images/UC267_MH02.png)

##### 4.1.19.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- |
| **I. Thông tin Yêu cầu hỗ trợ (Read-only)** | | | |
| Mã yêu cầu hỗ trợ | String(50) | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Mã số yêu cầu hỗ trợ duy nhất. |
| Ngày tạo | Date | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Ngày giờ gửi yêu cầu hỗ trợ. Định dạng `DD/MM/YYYY hh:mm`. |
| Loại yêu cầu hỗ trợ | Enum(String(50)) | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Hiển thị theo dữ liệu hệ thống ghi nhận tại thời điểm tạo yêu cầu (Biện pháp bảo đảm/Bồi thường nhà nước). Không có control chỉnh sửa; chỉ hiển thị tham khảo tại màn Chi tiết. |
| Mức độ ưu tiên | Enum(String(50)) | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Thấp, Trung bình hoặc Cao. |
| Trạng thái | Enum(String(50)) | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Trạng thái hiện tại: Chờ tiếp nhận / Đang xử lý / Yêu cầu làm rõ / Hoàn thành. |
| Tiêu đề | String(255) | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Nội dung tiêu đề của yêu cầu hỗ trợ. Ghi nhận kèm file đính kèm gốc của khách hàng. |
| Nội dung yêu cầu | Text(2000) | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Hiển thị đầy đủ nội dung chi tiết yêu cầu hỗ trợ gốc của khách hàng. |
| File đính kèm | File | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Danh sách các tệp đính kèm gốc của yêu cầu (nếu có). Click để tải về.<br>- Nếu không có tệp: hiển thị *"Không có tệp tin đính kèm"*. |
| **II. Lịch sử phản hồi từ Cán bộ (Chỉ hiển thị khi Trạng thái khác Chờ tiếp nhận)** | | | |
| Danh sách phản hồi nhiều vòng | String(255) | Lấy từ hệ thống | - Trường hợp phát sinh nhiều vòng trao đổi (Cán bộ gửi yêu cầu bổ sung thông tin -> Khách hàng cập nhật -> Cán bộ tiếp tục xử lý và trả lời), hệ thống hiển thị toàn bộ lịch sử này dưới dạng **một danh sách tuần tự (List of Boxes) theo trình tự thời gian tăng dần** (Lần phản hồi #1, Lần phản hồi #2...).<br>- Mỗi hộp phản hồi hiển thị chi tiết:<br>+ Dòng tiêu đề hộp: *"Lần phản hồi #[n] &#124; Cán bộ: [Họ tên] ([Chức danh])"*; phản hồi phân công của lãnh đạo hiển thị *"Cán bộ: Lãnh đạo đơn vị"*.<br>+ Dòng thời gian: *"Thời gian: DD/MM/YYYY hh:mm"*.<br>+ Nội dung chi tiết câu trả lời / yêu cầu bổ sung làm rõ của lần đó.<br>+ Tải về các file đính kèm phản hồi từ cán bộ trong lần đó (nếu có). |
| **III. Đánh giá câu trả lời (Chỉ hiển thị khi Trạng thái là Hoàn thành)** | | | |
| Mức độ hài lòng | - | Trống (chưa chọn) | Control UI: Nút chọn một (Radio), có dấu * bắt buộc.<br>- Cho phép người dùng đánh giá mức độ hài lòng: **Hài lòng**, **Không hài lòng** hoặc **Ý kiến khác**.<br>- Nếu đã đánh giá: ẩn biểu mẫu, chỉ hiển thị dòng *"Kết quả đánh giá: [Hài lòng/Không hài lòng/Ý kiến khác]"*. |
| Ý kiến đóng góp / Lý do | Text(500) | Trống | Control UI: Textarea (tối đa 500 ký tự), ẩn khi chưa chọn hoặc chọn "Hài lòng".<br>- Bắt buộc nhập nếu NSD chọn "Không hài lòng" hoặc "Ý kiến khác".<br>- Nếu đã đánh giá: hiển thị dòng chỉ đọc *"Lý do không hài lòng: [nội dung]"* hoặc *"Nội dung khác: [nội dung]"*.<br>- Quy tắc hiển thị nhãn và placeholder động:<br>+ Nếu chọn **Không hài lòng**: Nhãn là *"Ý kiến đóng góp / Lý do không hài lòng"*, placeholder: *"Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng..."*.<br>+ Nếu chọn **Ý kiến khác**: Nhãn là *"Nội dung ý kiến khác"*, placeholder: *"Vui lòng nhập nội dung ý kiến đóng góp khác..."*. |

##### 4.1.19.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | GỬI ĐÁNH GIÁ | Nút bấm | - **Điều kiện hiển thị:** Chỉ hiển thị khi trạng thái là **Hoàn thành** và chưa từng đánh giá trước đó.<br>- **Thao tác:** Người dùng chọn mức độ hài lòng (Hài lòng, Không hài lòng hoặc Ý kiến khác), nhập ý kiến đóng góp (nếu chọn Không hài lòng hoặc Ý kiến khác) và bấm **[GỬI ĐÁNH GIÁ]**.<br>- **Kiểm tra nghiệp vụ (Validation Rules):**<br>+ **TH1 (Chưa chọn mức độ hài lòng):** Hiển thị thông báo toast lỗi: *"Vui lòng chọn mức độ hài lòng trước khi gửi."* và chặn không cho gửi.<br>+ **TH2 (Bỏ trống ý kiến đóng góp khi Không hài lòng hoặc Ý kiến khác):** Hiển thị cảnh báo lỗi màu đỏ dưới ô nhập: [MSG-ERR-VAL-001] với nội dung *"Vui lòng nhập lý do/ý kiến đóng góp khi đánh giá Không hài lòng."* (khi chọn Không hài lòng) hoặc *"Vui lòng nhập nội dung ý kiến đóng góp khác."* (khi chọn Ý kiến khác), highlight viền đỏ ô nhập và chặn không cho gửi.<br>+ **Xử lý hợp lệ:** Lưu kết quả đánh giá, hiển thị thông báo toast *"Gửi đánh giá thành công. Trân trọng cảm ơn ý kiến của bạn!"*, ẩn khối form đánh giá, hiển thị dòng *"Kết quả đánh giá: ..."* (kèm lý do/nội dung nếu có) trên màn chi tiết, đồng thời cập nhật nhãn đánh giá ra bảng ngoài danh sách. |
| 2 | QUAY LẠI | Nút bấm | - **Thao tác:** Người dùng bấm nút **[QUAY LẠI]**.<br>- **Xử lý:** Chuyển hướng người dùng quay trở lại Màn hình Danh sách theo dõi yêu cầu hỗ trợ (`UC267.MH01`). |

---

#### 4.1.19.6. UC267.MH03 - Màn hình Cập nhật yêu cầu hỗ trợ

##### 4.1.19.6.1. Màn hình

![Màn hình Cập nhật yêu cầu hỗ trợ](images/UC267_MH03_Cap_nhat_yeu_cau_ho_tro.png)

##### 4.1.19.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Lịch sử phản hồi từ Cán bộ | String(255) | Không | Lấy từ hệ thống | Control UI: Hiển thị/Read-only.<br>- Khối hiển thị ở đầu màn hình, tiêu đề *"Lịch sử phản hồi từ Cán bộ"*, gồm đầy đủ các phản hồi, yêu cầu bổ sung làm rõ thông tin từ cán bộ theo trình tự thời gian tăng dần.<br>- Mỗi hộp phản hồi gồm: dòng tiêu đề *"Lần phản hồi #[n] &#124; Cán bộ: [Họ tên] ([Chức danh])"* (phản hồi phân công của lãnh đạo hiển thị *"Cán bộ: Lãnh đạo đơn vị"*); dòng *"Thời gian: DD/MM/YYYY hh:mm"*; nội dung phản hồi; các file đính kèm của cán bộ trong lần đó (nếu có, click để tải về). |
| Mức độ ưu tiên | Enum(String(50)) | Có | Lấy từ yêu cầu gốc | Control UI: Hộp chọn.<br>- Cho phép chỉnh sửa lại mức độ khẩn cấp: **Thấp**, **Trung bình**, **Cao**. |
| Tiêu đề | String(200) | Có | Lấy từ yêu cầu gốc | Control UI: Ô nhập văn bản (tối đa 200 ký tự), placeholder *"Nhập tiêu đề tóm tắt ngắn gọn nội dung cần hỗ trợ..."*.<br>- Cho phép chỉnh sửa lại tiêu đề yêu cầu hỗ trợ. |
| Nội dung | String(2000) | Có | Lấy từ yêu cầu gốc | Control UI: Textarea (tối đa 2000 ký tự), placeholder *"Nhập chi tiết nội dung sự việc, câu hỏi hoặc vấn đề cần hỗ trợ giải đáp..."*.<br>- Cho phép chỉnh sửa, viết lại nội dung cần hỗ trợ chi tiết hoặc bổ sung các thông tin cán bộ đã yêu cầu làm rõ ở lần phản hồi trước. |
| File đính kèm | File | Không | Danh sách tệp tin cũ | Control UI: Upload file.<br>- Hiển thị tệp đính kèm cũ của khách hàng trong bảng tài liệu đính kèm.<br>- Cho phép đính kèm bổ sung hoặc thay thế tệp tin mới (Tổng số tệp tối đa 3 file, <20MB, định dạng `.pdf`, `.jpg`, `.jpeg`, `.png`).<br>- Quy cách hiển thị giao diện:<br>+ Bảng tài liệu đính kèm nhiều tệp (cùng kiểu bảng "Tài liệu đính kèm" của hệ thống), gồm các cột: **STT**; **File đính kèm** (biểu tượng loại tệp và tên tệp); **Thao tác** (biểu tượng **Xem file**, **Xóa tệp**). Chưa có tệp thì bảng hiển thị dòng "Chưa có tệp đính kèm". Dưới bảng là nút "Tải file" (mờ khi đã đủ 3 tệp) và dòng hướng dẫn: "Tối đa 3 tệp, định dạng .pdf, .jpg, .jpeg, .png. Dung lượng tệp tin tối đa 20MB.". |

##### 4.1.19.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | CẬP NHẬT | Nút bấm | - **Thao tác:** Người dùng nhập liệu và bấm nút **[CẬP NHẬT]**.<br>- **Kiểm tra nghiệp vụ (Validation Rules):**<br>+ **TH1 (Bỏ trống trường bắt buộc):** Kiểm tra Tiêu đề, Nội dung; trường bỏ trống hiển thị cảnh báo đỏ dưới trường: [MSG-ERR-VAL-001] *"Đây là trường bắt buộc"*, highlight viền đỏ, chặn không cho cập nhật.<br>+ **TH2 (Sai định dạng tệp đính kèm, kiểm tra ngay khi chọn tệp):** Tệp không thuộc `.pdf`, `.jpg`, `.jpeg`, `.png` hiển thị lỗi dưới trường File đính kèm: *"Định dạng tệp tin [Tên tệp] không hợp lệ. Chỉ chấp nhận các định dạng .pdf, .jpg, .jpeg, .png."* và không được thêm vào danh sách.<br>+ **TH3 (Vượt quá giới hạn):** Tiêu đề, Nội dung không cho nhập quá 200/2000 ký tự; tệp > 20MB hiển thị lỗi [MSG-ERR-FILE-004] *"Dung lượng tệp tin [Tên tệp] vượt quá 20MB. Vui lòng kiểm tra lại."*; tổng số tệp > 3 hiển thị lỗi [MSG-ERR-FILE-005] *"Hệ thống chỉ hỗ trợ đính kèm tối đa 3 tệp tin."*.<br>+ **TH4 (Trùng lặp tiêu đề):** Kiểm tra trùng lặp tiêu đề với các yêu cầu khác ở trạng thái "Chờ tiếp nhận" hoặc "Đang xử lý".<br>+ **Xử lý hợp lệ:** Nếu dữ liệu hợp lệ:<br>+ Lưu thông tin đã chỉnh sửa vào CSDL.<br>+ Cập nhật trạng thái yêu cầu chuyển sang **Chờ tiếp nhận**.<br>+ Giữ nguyên toàn bộ lịch sử phản hồi cũ của cán bộ để theo dõi tiến độ.<br>- Hiển thị thông báo toast *"Cập nhật yêu cầu hỗ trợ thành công!"* và quay lại màn hình danh sách (`UC267.MH01`). |
| 2 | QUAY LẠI | Nút bấm | - **Thao tác:** Người dùng bấm nút **[QUAY LẠI]**.<br>- **Xử lý:** Hủy bỏ thao tác cập nhật, quay trở lại Màn hình Danh sách theo dõi yêu cầu hỗ trợ (`UC267.MH01`), không lưu bất kỳ thay đổi nào. |
