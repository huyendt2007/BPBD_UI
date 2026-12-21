# Tiêu chuẩn thiết kế UI/UX (UI/UX Design Standards)

Tài liệu này ghi nhận các quy tắc và lưu ý thiết kế giao diện (UI) dành cho dự án Đăng ký trực tuyến BPBĐ & BTNN nhằm đảm bảo tính nhất quán và tránh các lỗi lặp lại trong quá trình triển khai UI Mockups hoặc phát triển Frontend.

## 1. Thiết lập Giá trị Mặc định (Default Values)
- **Loại Chủ thể:** Đối với các dropdown (select) chọn "Loại chủ thể" (Ví dụ: Bên thế chấp, Bên nhận thế chấp, Người yêu cầu...), giá trị mặc định luôn phải được thiết lập là **"Công dân Việt Nam"** (`<option value="cd_vn" selected>Công dân Việt Nam</option>`). Đi kèm với đó, mã Javascript cần phải trigger sự kiện `change` ngay khi load trang hoặc khi mở form để render chính xác các trường dữ liệu tương ứng của "Công dân Việt Nam" (Số CMND/CCCD/Chứng minh quân đội, Họ và tên).
- **Tỉnh/Thành phố:** Các dropdown chọn Tỉnh/Thành phố bắt buộc phải có giá trị ngầm định (trống/chưa chọn) là **"Vui lòng lựa chọn Tỉnh/Thành phố"** thay vì để hiển thị mặc định tên một Tỉnh/Thành phố nào đó (VD: Hà Nội). Mã HTML cần cấu trúc `<option value="" selected>Vui lòng lựa chọn Tỉnh/Thành phố</option>`.

## 2. Định dạng Ngày tháng (Date Format)
- **Chuẩn hiển thị:** Toàn bộ hệ thống áp dụng thống nhất định dạng ngày tháng là **`dd/mm/yyyy`**.
- **Cách triển khai trên Input:** Để tránh tình trạng trình duyệt ép buộc định dạng ngày theo locale của hệ điều hành (ví dụ: `mm/dd/yyyy` ở máy tính dùng tiếng Anh), KHÔNG sử dụng `<input type="date">` cho các trường nhập ngày nếu không kèm thư viện datepicker xử lý format. Thay vào đó, sử dụng `<input type="text" placeholder="dd/mm/yyyy">` và xử lý validate format bằng Javascript. 
- *Lưu ý:* Khi lấy dữ liệu từ `type="text"`, cần chú ý parser ngày tháng theo định dạng `dd/mm/yyyy` để chuyển đổi đúng trước khi đưa vào JSON lưu trữ.

## 3. Nút Hủy (Cancel Button) ở các Form thêm mới dữ liệu
- **Logic hiển thị:** Tại các Form/Sub-form dùng để thêm mới các đối tượng bắt buộc (ví dụ: Thông tin Bên thế chấp, Bên nhận thế chấp), khi **bảng dữ liệu đang trống** (thêm mới dòng đầu tiên), form sẽ mở mặc định và **Nút HỦY phải bị ẩn**, chỉ hiển thị nút LƯU để bắt buộc người dùng hoàn thành nhập liệu.
- Khi người dùng bấm **Sửa** một dòng dữ liệu đã có, hoặc bấm **+ Thêm** để nhập dữ liệu dòng thứ 2 trở đi, **Nút HỦY phải được hiển thị** để cho phép hủy thao tác đang thực hiện.

## 4. Font chữ và Cỡ chữ (duyệt ngày 18/12/2026, chuyển nền Ant Design ngày 21/12/2026)
- **Nền thiết kế:** Ant Design v6, thư viện Dev dùng (`kg/ui-mau/NEN_ANT_DESIGN.md`). Mỗi thành phần mockup ứng với một thành phần Ant Design.
- **Quy tắc đầy đủ:** `kg/ui-mau/QUY_TAC_FONT_CHU.md`. Bản máy chạy: `Common/quy_tac_font_chu.css` và `Common/quy_tac_font_chu.js`, nạp trước `</head>` ở mọi trang Website Quản trị và Website khách hàng (trừ trang xem trước bản sao văn bản có chữ ký).
- **Một font:** Inter (`"Inter", "Segoe UI", Roboto, Arial, sans-serif`).
- **Năm cỡ chữ theo thang Ant Design:** 12px Chú thích (chỉ nhãn trạng thái, số đếm) · 14px Nội dung (mọi nội dung, nhãn, ô nhập, bảng, nút, tab, menu, phân trang, ghi chú và lỗi dưới ô, tooltip) · 16px Tiêu đề khối, tiêu đề popup · 20px Tiêu đề trang · 24px Số liệu thống kê. Không dùng 11, 13, 15, 18, 28px và số lẻ.
- **Hai độ đậm:** 400 và 600. Đậm 600 chỉ cho tiêu đề, tiêu đề cột bảng, trang đang chọn, chữ nhấn mạnh. Nhãn trường, nút, tab, menu đậm 400; mục đang chọn phân biệt bằng màu.
- **Ô nhập, ô chọn, nút** (từ 21/12/2026, theo `controlHeight` của Ant Design và số đo trên Dev): cao 32px, nút nhỏ 24px, nút chỉ có icon vuông 32px; ô nhập đệm 4px 11px, nút đệm 0 15px; bo góc 6px. Màu chủ đạo `#1E3A8A`; khoảng cách, khoảng đệm của trang mới chỉ dùng 8, 12, 16, 24px.
- **Ngoại lệ:** xem trước văn bản, biểu mẫu giữ Times New Roman và cỡ của biểu mẫu; nội dung kỹ thuật dùng Consolas 14px; icon Font Awesome không tính độ đậm.

## 5. Popup xác nhận (chốt 17/12/2026, áp cho Bồi thường nhà nước và Biện pháp bảo đảm)
- **Một giao diện chung** cho mọi hộp hỏi Có / Không trước một thao tác, cả Website Quản trị và Website khách hàng. Không dùng `confirm()` của trình duyệt.
- **Theo `Modal.confirm` của Ant Design:** tiêu đề 16px đậm 600, icon 22px, câu hỏi và nút 14px.
- **Kiểu thường:** icon dấu hỏi xanh, tiêu đề chữ đen đậm, nút **Hủy bỏ** viền xanh bên trái, nút **Đồng ý** nền xanh bên phải, không có dấu ×.
- **Kiểu xóa** (xóa, gỡ tệp): icon chấm than, tiêu đề và nút **Đồng ý** màu đỏ; nhãn nút vẫn là **Hủy bỏ** / **Đồng ý**.
- Không dùng nhãn nút khác («Xác nhận», «Ban hành», «Hoàn thành», «Xóa», «Hủy», «Có», «Không», «OK»).
- Quy tắc đầy đủ: quy tắc 25 của skill `/tao-ui`; mẫu `showConfirmModal` trong `Website_Quan_tri/03_Boi_thuong_nha_nuoc/quan_ly_boi_thuong.html`.

---
*(Cập nhật liên tục khi có các phản hồi hoặc thay đổi về UI/UX từ khách hàng/BA)*
