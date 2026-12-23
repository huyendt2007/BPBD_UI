### 4.1.15. UC195 - Tra cứu mã hồ sơ thủ tục hành chính

#### 4.1.15.1. Mục đích

\- Cho phép Khách hàng (Người nộp hồ sơ) thực hiện tra cứu trực tuyến tiến độ xử lý và kết quả của hồ sơ thủ tục hành chính (TTHC) đã nộp trên hệ thống (bao gồm hồ sơ nộp trực tuyến, hồ sơ liên kết từ cổng Dịch vụ công hoặc hồ sơ nộp trực tiếp tại quầy bưu chính) thông qua Website Khách hàng mà không bắt buộc phải đăng nhập tài khoản.  
\- Hỗ trợ người dùng tải xuống văn bản kết quả điện tử (Giấy chứng nhận đăng ký đã ký số hoặc Thông báo từ chối giải quyết) sau khi hồ sơ đã có kết quả xử lý chính thức.  

*a. Phân quyền*

\- Mọi cá nhân, tổ chức có nhu cầu tra cứu thông tin tiến độ hồ sơ (không bắt buộc có tài khoản đăng nhập).  

*b. Điều kiện thực hiện (Pre-conditions)*

\- Người dùng đã truy cập vào Website Khách hàng (phân hệ Tra cứu mã hồ sơ TTHC).  
\- Người dùng có mã hồ sơ TTHC hợp lệ do hệ thống cấp tại thời điểm tiếp nhận thành công.  
\- Hệ thống hoạt động bình thường, kết nối cơ sở dữ liệu ổn định.  

---

#### 4.1.15.2. UC195.MH01 - Màn hình Tra cứu hồ sơ thủ tục hành chính của Khách hàng

##### 4.1.15.2.1. Màn hình

\- Giao diện màn hình gồm ô nhập Mã hồ sơ ở phía trên.  
\- Bảng danh sách kết quả (Grid) hiển thị tiến độ và kết quả hồ sơ ở phía dưới.  
\- Phía trên bảng kết quả hiển thị hai nút **[Kết xuất Excel]** và **[Kết xuất PDF]** hỗ trợ khách hàng in/lưu kết quả tra cứu.  
\- Ảnh minh họa giao diện màn hình:  
![Màn hình Tra cứu hồ sơ TTHC](images/UC195_MH01.png)

##### 4.1.15.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối tìm kiếm hồ sơ** | | | | |
| Mã hồ sơ TTHC | String(50) | Có | Trống | \- Nhập chính xác mã số hồ sơ thủ tục hành chính cần tra cứu tiến độ. |
| **II. Bảng hiển thị kết quả tra cứu** | - | \- | \- | Control UI: Bảng/Lưới hiển thị.<br>Hiển thị thông tin tiến độ xử lý của hồ sơ tìm kiếm. |
| Cột: Mã hồ sơ TTHC | String(50) | \- | \- | Mã hồ sơ TTHC đã nhập. |
| Cột: Loại thủ tục hành chính | Enum(String(50)) | \- | \- | Tên loại thủ tục hành chính của hồ sơ. Màn hình tra cứu được mọi hồ sơ thủ tục hành chính của phân hệ, gồm:<br>- Hồ sơ đăng ký biện pháp bảo đảm: Đăng ký lần đầu, Đăng ký thay đổi, Xóa đăng ký...<br>- Hồ sơ Yêu cầu cung cấp thông tin.<br>- Hồ sơ Yêu cầu cung cấp bản sao (bản sao văn bản chứng nhận, bản sao kèm thông báo). |
| Cột: Ngày tiếp nhận | Datetime | \- | \- | Ngày giờ hệ thống tiếp nhận hồ sơ. Định dạng hiển thị bắt buộc: **`DD/MM/YYYY HH:mm:ss`**. |
| Cột: Ngày hẹn trả kết quả | Date | \- | \- | Ngày hẹn trả kết quả xử lý. Định dạng hiển thị bắt buộc: **`DD/MM/YYYY`**. |
| Cột: Kênh tiếp nhận | Enum(String(50)) | \- | \- | Nguồn tiếp nhận của hồ sơ, dùng cùng danh sách giá trị với trường `Nguồn tiếp nhận` của Website Quản trị ([Báo cáo quản lý BPBĐ](../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Bao_cao_quan_ly_BPBD.md)):<br>- `Trực tuyến`: hồ sơ nộp trên Website Khách hàng.<br>- `Dịch vụ công`: hồ sơ nộp qua Cổng Dịch vụ công quốc gia.<br>- `Trực tiếp`: hồ sơ giấy do cán bộ tiếp nhận tại Trung tâm. |
| Cột: Trạng thái xử lý | Enum(String(50)) | \- | \- | Trạng thái hiện tại của hồ sơ, hiển thị dạng tag màu. Hệ thống quy đổi trạng thái xử lý nội bộ của hồ sơ sang trạng thái hiển thị cho khách hàng như sau:<br>- `Chờ thanh toán`: hồ sơ đang ở trạng thái nội bộ `Chờ thanh toán` (hồ sơ trực tuyến chưa nộp lệ phí) hoặc `Chờ thu phí` (hồ sơ giấy chưa thu phí).<br>- `Đang xử lý`: hồ sơ đang ở một trong các trạng thái nội bộ `Chờ giải quyết`, `Bị trả lại`, `Chờ duyệt`, `Duyệt chờ ký`, `Chờ ký`, `Đã duyệt - chờ trả kết quả`.<br>- `Hoàn thành`: hồ sơ ở trạng thái nội bộ `Hoàn thành`.<br>- `Bị từ chối`: hồ sơ ở trạng thái nội bộ `Bị từ chối`.<br>- `Đã hủy`: hồ sơ ở trạng thái nội bộ `Đã hủy`. |
| Cột: Ý kiến phản hồi / Lý do | Text(2000) | \- | \- | Chi tiết lý do từ chối hoặc yêu cầu bổ sung hồ sơ từ cán bộ tiếp nhận (nếu có). |
| Cột: Văn bản kết quả | Text(2000) | \- | \- | Control UI: Hiển thị/Read-only.<br>- Nếu trạng thái là `Hoàn thành`: Hiển thị link tải văn bản kết quả đã ký số tương ứng với loại hồ sơ:<br>+ Hồ sơ đăng ký biện pháp bảo đảm: **Giấy chứng nhận đăng ký (PDF đã ký số)**.<br>+ Hồ sơ Yêu cầu cung cấp thông tin: **Văn bản cung cấp thông tin (PDF đã ký số)**.<br>+ Hồ sơ Yêu cầu cung cấp bản sao: **Bản sao văn bản chứng nhận hoặc bản sao kèm thông báo (PDF đã ký số)**.<br>- Nếu trạng thái là `Bị từ chối`: Hiển thị link tải **Thông báo từ chối giải quyết (PDF đã ký số)**.<br>- Các trạng thái khác hiển thị `-`. |

##### 4.1.15.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút **Tìm kiếm**, hệ thống bỏ khoảng trắng ở đầu và cuối của Mã hồ sơ TTHC, rồi kiểm tra và xử lý theo các trường hợp sau:<br>- **TH1 - Bỏ trống trường bắt buộc**: Mã hồ sơ TTHC để trống. Hệ thống chặn thao tác, highlight đỏ viền ô Mã hồ sơ TTHC và hiển thị thông báo lỗi [MSG-ERR-VAL-001] màu đỏ ngay phía dưới ô.<br>- **TH2 - Không tìm thấy hồ sơ**: Mã hồ sơ không tồn tại trên hệ thống hoặc hồ sơ chưa được tiếp nhận xử lý. Hệ thống hiển thị Bảng hiển thị kết quả tra cứu như sau:<br>+ Bảng có duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), hiển thị thông báo [MSG-INF-SYS-001].<br>+ Thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"*; các nút điều hướng trang (`&#124;&lt;&lt;`, `&lt;`, số trang, `&gt;`, `&gt;&gt;&#124;`) khóa mờ (Disabled).<br>+ Nút `Kết xuất Excel` khóa mờ (Disabled), kèm tooltip *"Không có dữ liệu để kết xuất Excel"*.<br>- **TH Hợp lệ**: Mã hồ sơ tồn tại trên hệ thống. Việc so mã không phân biệt chữ hoa, chữ thường. Hệ thống hiển thị 01 dòng thông tin của hồ sơ trên Bảng hiển thị kết quả tra cứu, gồm trạng thái xử lý, ý kiến phản hồi và link tải văn bản kết quả (nếu có). Thanh phân trang hiển thị *"Hiển thị 1-1 của 1 bản ghi"*; nút `Kết xuất Excel` và `Kết xuất PDF` được bật. |
| 2 | Kết xuất Excel | Button | Chỉ bấm được khi Bảng hiển thị kết quả tra cứu có dữ liệu.<br>Khi người dùng click nút **Kết xuất Excel**, hệ thống kết xuất file Excel (.xlsx) chứa đầy đủ các cột thông tin đang hiển thị trên Bảng hiển thị kết quả tra cứu. Tên file mặc định: `Ket_qua_tra_cuu_ho_so_TTHC_DDMMYYYY.xlsx`, trong đó `DDMMYYYY` là ngày kết xuất. |
| 3 | Kết xuất PDF | Button | Khi người dùng click nút **Kết xuất PDF**, hệ thống kết xuất file PDF in toàn bộ thông tin tiến trình xử lý của hồ sơ thủ tục hành chính đang hiển thị trên Bảng hiển thị kết quả tra cứu, phục vụ lưu trữ hoặc in ấn. |
