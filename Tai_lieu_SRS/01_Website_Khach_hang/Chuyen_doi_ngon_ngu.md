### 4.1.25. UC019 - Chuyển đổi ngôn ngữ

#### 4.1.25.1. Mục đích

\- Cho phép người dùng chuyển giao diện Website khách hàng giữa Tiếng Việt và Tiếng Anh, phục vụ người nước ngoài và tổ chức có yếu tố nước ngoài tra cứu, sử dụng dịch vụ đăng ký biện pháp bảo đảm.

*a. Phân quyền*

\- Mọi người dùng truy cập Website khách hàng, không phân biệt đã đăng nhập hay khách vãng lai.

*b. Điều kiện thực hiện*

\- Hệ thống hoạt động bình thường.

---

#### 4.1.25.2. UC019.MH01 - Nút chuyển đổi ngôn ngữ

##### 4.1.25.2.1. Vị trí chức năng

\- Nút chuyển đổi ngôn ngữ nằm ở góc phải thanh trên cùng (Header) của Website khách hàng, hiển thị trên mọi màn hình, dạng "Ngôn ngữ: Tiếng Việt | English".

![Nút chuyển đổi ngôn ngữ](images/UC019_MH01_Chuyen_doi_ngon_ngu.png)

##### 4.1.25.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Ngôn ngữ | Text(50) | Không | `Tiếng Việt` | Control UI: Label.<br>- Nhãn đứng trước hai lựa chọn ngôn ngữ. Khi giao diện ở Tiếng Anh, nhãn hiển thị `Language`. |
| Lựa chọn ngôn ngữ | Enum(String(20)) | Không | `Tiếng Việt` | Control UI: Link.<br>Gồm:<br>+ `Tiếng Việt`<br>+ `English`<br>- Hai lựa chọn ngăn cách bằng dấu `\|`. Lựa chọn đang dùng được tô đậm và gạch chân; lựa chọn còn lại hiển thị chữ thường, đổi màu khi rê chuột.<br>- Tên hai lựa chọn giữ nguyên ở cả hai ngôn ngữ để người dùng luôn nhận ra.<br>- Khi truy cập Website khách hàng lần đầu, hệ thống hiển thị Tiếng Việt.<br>- Ngôn ngữ đã chọn được ghi nhớ theo phiên làm việc trên trình duyệt:<br>+ Giữ nguyên khi người dùng tải lại trang (F5), chuyển sang trang khác trong cùng tab, đăng nhập hoặc đăng xuất trong cùng tab.<br>+ Tab mới mở từ một link của trang đang xem (Click chuột phải chọn mở trong tab mới, hoặc Ctrl + Click): hiển thị theo ngôn ngữ của trang đó.<br>+ Tab mới không mở từ link của trang đang xem (gõ địa chỉ, mở dấu trang, mở link từ email hoặc ứng dụng khác): hiển thị Tiếng Việt, kể cả khi đang có tab khác ở Tiếng Anh.<br>+ Đóng một tab không làm đổi ngôn ngữ của các tab khác đang mở.<br>+ Ngôn ngữ không lưu theo tài khoản: đăng nhập cùng tài khoản trên trình duyệt hoặc máy khác thì vẫn hiển thị Tiếng Việt. |

##### 4.1.25.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | English | Link | TH1: Nếu giao diện đang ở Tiếng Việt, hệ thống chuyển ngay trên trang hiện tại sang Tiếng Anh, tô đậm và gạch chân lựa chọn `English`, không tải lại trang và không xóa dữ liệu người dùng đang nhập dở trên trang.<br>- Nội dung được chuyển sang Tiếng Anh:<br>+ Nội dung cố định của giao diện: tên menu, tiêu đề trang, tiêu đề khối, nhãn trường, nhãn nút, tiêu đề cột, placeholder, tooltip, nhãn phân trang. Bản dịch Tiếng Anh của nội dung cố định do đơn vị phát triển cung cấp.<br>+ Nội dung thông điệp [MSG-…] và popup [POPUP-…] hiển thị trên Website khách hàng.<br>+ Tên các giá trị danh mục hệ thống hiển thị cho người dùng (ví dụ trạng thái hồ sơ, loại hồ sơ, kênh tiếp nhận).<br>+ Nội dung cấu hình tại Website quản trị (Banner Slider, khối giới thiệu Trang chủ, danh sách Link liên kết, Câu hỏi thường gặp, Văn bản quy phạm pháp luật…): hiển thị bản Tiếng Anh nếu đã được nhập; chưa nhập bản Tiếng Anh thì hiển thị bản Tiếng Việt.<br>- Nội dung không chuyển ngôn ngữ, luôn hiển thị đúng như dữ liệu đã lưu:<br>+ Dữ liệu do người dùng nhập và dữ liệu của hồ sơ (ví dụ tên bên bảo đảm, mô tả tài sản, ghi chú). Ô nhập liệu vẫn nhận Tiếng Việt có dấu.<br>+ Văn bản kết quả (Giấy chứng nhận, văn bản cung cấp thông tin, bản sao, thông báo từ chối) và tệp đính kèm.<br>+ Tệp kết xuất Excel, PDF; email và tin nhắn thông báo do hệ thống gửi.<br>+ Định dạng ngày (`dd/mm/yyyy`) và định dạng số (dấu chấm phân cách hàng nghìn).<br>TH2: Nếu giao diện đang ở Tiếng Anh, hệ thống không thay đổi gì. |
| 2 | Tiếng Việt | Link | TH1: Nếu giao diện đang ở Tiếng Anh, hệ thống chuyển ngay trên trang hiện tại các nội dung đã chuyển ở chức năng `English` về Tiếng Việt, tô đậm và gạch chân lựa chọn `Tiếng Việt`, không tải lại trang và không xóa dữ liệu người dùng đang nhập dở trên trang.<br>TH2: Nếu giao diện đang ở Tiếng Việt, hệ thống không thay đổi gì. |
