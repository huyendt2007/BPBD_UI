## 4.1. Quản lý yêu cầu đã đăng ký - Website Khách hàng

### 4.1.1. Quản lý yêu cầu cung cấp thông tin đã đăng ký

#### 4.1.1.1. Mục đích

- Cho phép Khách hàng tra cứu, theo dõi trạng thái, xem chi tiết, thanh toán phí và xem/tải kết quả đối với các hồ sơ Yêu cầu cung cấp thông tin đã gửi trên Website Khách hàng.

*a. Phân quyền*

- Khách hàng cá nhân, tổ chức đã đăng nhập hệ thống và có quyền quản lý hồ sơ thuộc phạm vi tài khoản.

*b. Điều kiện thực hiện*

- Hồ sơ Yêu cầu cung cấp thông tin đã được tạo thành công trên hệ thống.
- Hồ sơ thuộc phạm vi tài khoản đang đăng nhập hoặc phạm vi được phân quyền.

---

#### 4.1.1.2. MH01 - Tab Yêu cầu cung cấp thông tin

##### 4.1.1.2.1. Màn hình

![Danh sách yêu cầu cung cấp thông tin](images/UC195_CCTT_MH01_Danh_sach_yeu_cau_cung_cap_thong_tin.png)

##### 4.1.1.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :-- | :-- | :-- | :-- | :-- |
| **I. Bộ lọc tìm kiếm** | - | - | - | Vùng nhập điều kiện tìm kiếm danh sách hồ sơ. |
| Mã hồ sơ | String(50) | Không | Trống | Placeholder *"Nhập mã hồ sơ..."*. Tìm kiếm chính xác hoặc gần đúng theo Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Tiêu chí yêu cầu | Enum(String(50)) | Không | Tất cả | Gồm:<br>+ Tất cả<br>+ Số đăng ký<br>+ Bên bảo đảm<br>+ Số khung |
| Trạng thái hồ sơ | Enum(String(50)) | Không | Tất cả | Gồm:<br>+ Tất cả<br>+ Chờ duyệt<br>+ Chờ ký<br>+ Chờ thanh toán<br>+ Hoàn thành<br>+ Bị từ chối |
| Người tạo | String(255) | Không | Trống | Placeholder *"Nhập tên người tạo..."*. Tìm kiếm gần đúng theo tên người đang đăng nhập đã tạo Phiếu yêu cầu cung cấp thông tin. |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Lọc theo `Thời điểm đăng ký`. Nếu nhập cùng `Đến ngày`, áp dụng [BR-VAL-007]. |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Lọc theo `Thời điểm đăng ký`. Nếu nhập cùng `Từ ngày`, áp dụng [BR-VAL-007]. |
| Nút Tìm kiếm | Button | - | - | Thực hiện tìm kiếm theo bộ lọc đã nhập. |
| Nút Xóa bộ lọc | Button | - | - | Xóa toàn bộ tiêu chí lọc, đưa `Trạng thái hồ sơ` và `Tiêu chí yêu cầu` về `Tất cả`, các ô nhập liệu về trống. |
| **II. Bảng danh sách hồ sơ** | - | - | 20 bản ghi/trang | Control UI: Grid phẳng.<br>- Sắp xếp mặc định theo `Thời điểm đăng ký` giảm dần; click tiêu đề cột `Thời điểm đăng ký` để đổi chiều sắp xếp tăng/giảm.<br>- Thanh phân trang: dòng *"Hiển thị từ [x] đến [y] trong tổng số [n] bản ghi"*, hộp chọn *"Số dòng/trang"* (10, 20, 50; mặc định 20) và các nút chuyển trang.<br>- Click trực tiếp vào dòng dữ liệu để mở màn hình chi tiết, ngoại trừ khi click nút tại cột Thao tác.<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| STT | Integer | - | Tự tăng | Số thứ tự bản ghi trên trang hiện tại. |
| Mã hồ sơ | String(50) | - | Theo hồ sơ | Mã hồ sơ Yêu cầu cung cấp thông tin. |
| Tiêu chí yêu cầu | Enum(String(50)) | - | Theo hồ sơ | Một trong các giá trị: `Số đăng ký`, `Bên bảo đảm`, `Số khung`. |
| Dữ liệu đã nhập | Text(1000) | - | Theo hồ sơ | Hiển thị tóm tắt dữ liệu tra cứu đã gửi theo tiêu chí. |
| Thời điểm đăng ký | Datetime | - | Theo hồ sơ | Ngày giờ Khách hàng gửi hồ sơ, định dạng `dd/mm/yyyy HH:mm:ss`. |
| Số tiền đã thanh toán (VNĐ) | Decimal(18,0) | Không | Theo hồ sơ | - Tiêu đề cột ghi rõ đơn vị tính `(VNĐ)`.<br>- Dữ liệu từng dòng chỉ hiển thị số đã phân tách hàng nghìn, không lặp lại hậu tố `VNĐ`.<br>- Hiển thị tổng số tiền Khách hàng đã thanh toán thành công cho hồ sơ.<br>- Hồ sơ đã chuyển sang trạng thái "Chờ duyệt" trở về sau (Chờ duyệt, Chờ ký, Hoàn thành) đồng nghĩa đã thanh toán xong (nếu thuộc diện phải thu phí) nên luôn có giá trị.<br>- Chỉ hiển thị `"—"` khi hồ sơ đang ở trạng thái "Chờ thanh toán" hoặc thuộc diện miễn phí. |
| Trạng thái | Enum(String(50)) | - | Theo hồ sơ | Hiển thị trạng thái hiện tại của hồ sơ. |
| Người tạo | String(255) | - | Theo hồ sơ | Hiển thị tên người đang đăng nhập đã tạo Phiếu yêu cầu cung cấp thông tin; không hiển thị account/email đăng nhập. |
| Thao tác | - | - | Theo trạng thái | Control UI: Nhóm nút/icon thao tác.<br>- Thanh toán: Chỉ hiển thị khi hồ sơ ở trạng thái `Chờ thanh toán`.<br>- Xem file/Tải file: Chỉ hiển thị khi hồ sơ ở trạng thái `Hoàn thành` và có file PDF kết quả đã ký.<br>- In biên lai: Chỉ hiển thị khi hồ sơ ở trạng thái `Hoàn thành`.<br>- Các trạng thái còn lại (`Chờ duyệt`, `Chờ ký`, `Bị từ chối`): hiển thị dấu `-`. |

##### 4.1.1.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :-- | :-- | :-- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới:<br>- **TH0 (Sai định dạng ngày)**: Nếu `Từ ngày`/`Đến ngày` không đúng định dạng `dd/mm/yyyy`, hiển thị thông báo *"Ngày tìm kiếm phải nhập theo định dạng dd/mm/yyyy."* và không thực hiện tìm kiếm.<br>- **TH1 (Khoảng ngày không hợp lệ)**: Nếu `Từ ngày` lớn hơn `Đến ngày`, vi phạm [BR-VAL-007], hiển thị cảnh báo lỗi [MSG-ERR-VAL-007] (*"Từ ngày không được lớn hơn Đến ngày."*) và không thực hiện tìm kiếm.<br>- **TH Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống lọc và hiển thị danh sách các bản ghi thuộc tài khoản Khách hàng thỏa mãn tiêu chí tìm kiếm/lọc, đưa về Trang 1, sắp xếp theo `Thời điểm đăng ký` theo chiều đang chọn.<br>- **TH Không có dữ liệu trả về**: Hiển thị thông báo *"Không có dữ liệu phù hợp với điều kiện tìm kiếm."*; bảng kết quả hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung [MSG-INF-SYS-001]; các nút điều hướng trang ở trạng thái ẩn hoặc khóa mờ (Disabled). |
| 2 | Xóa bộ lọc | Button | Xóa toàn bộ tiêu chí lọc (ô nhập về trống, `Tiêu chí yêu cầu` và `Trạng thái hồ sơ` về `Tất cả`), đưa chiều sắp xếp về giảm dần và tải lại danh sách theo `Thời điểm đăng ký` giảm dần. |
| 3 | Row Click | Row | Mở màn hình chi tiết hồ sơ Yêu cầu cung cấp thông tin tương ứng. |
| 4 | Thanh toán | Button | Khi người dùng click nút:<br>- Hệ thống kiểm tra trạng thái hồ sơ. Nếu trạng thái hồ sơ đã thay đổi hoặc đã được thanh toán, hiển thị thông báo lỗi [MSG-ERR-DK-005] và tải lại danh sách.<br>- Nếu hợp lệ, hệ thống đóng gói thông tin thanh toán (Mã hồ sơ, Số tiền phải thu, Mã đơn vị thụ hưởng, Return URL) và điều hướng sang phân hệ [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md).<br>- Sau khi thanh toán thành công, hệ thống tiếp nhận kết quả phản hồi, cập nhật trạng thái hồ sơ sang `Chờ duyệt` và làm mới danh sách. |
| 5 | Xem file | Nút biểu tượng | Cho phép mở file PDF kết quả đã ký tại tab/trình xem riêng. |
| 6 | Tải file | Nút biểu tượng | Tải file PDF kết quả xuống thiết bị của Khách hàng, hiển thị thông báo *"Đang tải xuống tệp tin PDF Mẫu số 10d của hồ sơ [Mã hồ sơ]..."*. |
| 7 | In biên lai | Nút biểu tượng | Mở/in biên lai điện tử của giao dịch thanh toán, hiển thị thông báo *"Đang mở biên lai điện tử của hồ sơ [Mã hồ sơ]..."*. |
| 8 | Sắp xếp theo Thời điểm đăng ký | Tiêu đề cột | Click tiêu đề cột `Thời điểm đăng ký` để đảo chiều sắp xếp tăng dần/giảm dần. |

---

#### 4.1.1.3. MH02 - Màn hình Chi tiết yêu cầu cung cấp thông tin

##### 4.1.1.3.1. Màn hình

![Chi tiết yêu cầu cung cấp thông tin](images/UC195_CCTT_MH02_Chi_tiet_yeu_cau_cung_cap_thong_tin.png)

- Dạng hiển thị hồ sơ ở trạng thái `Hoàn thành`:

![Chi tiết yêu cầu cung cấp thông tin - Hoàn thành](images/UC195_CCTT_MH02_Chi_tiet_yeu_cau_cung_cap_thong_tin_Hoan_thanh.png)

##### 4.1.1.3.2. Mô tả thông tin trên màn hình

- Màn hình có 2 dạng hiển thị theo trạng thái hồ sơ:
  + Trạng thái `Chờ thanh toán`, `Chờ duyệt`, `Chờ ký`, `Bị từ chối`: tiêu đề *"Chi tiết yêu cầu cung cấp thông tin về biện pháp bảo đảm"*, phía trên hiển thị Mã hồ sơ và dòng *"Trạng thái hồ sơ"* kèm Badge; các khối I, II, III, IV.
  + Trạng thái `Hoàn thành`: tiêu đề *"Xem chi tiết hồ sơ yêu cầu cung cấp thông tin"*, phía trên hiển thị Mã hồ sơ, dòng *"Trạng thái hồ sơ"* kèm Badge và thông báo nền xanh *"Kết quả xử lý: Hồ sơ đã hoàn thành việc cung cấp thông tin có xác nhận của cơ quan đăng ký."*; các khối V, VI, VII, VIII.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :-- | :-- | :-- | :-- | :-- |
| **I. Thông tin hồ sơ** | - | - | - | Khối thông tin chung của hồ sơ. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Hiển thị/Read-only. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Thời điểm Khách hàng gửi hồ sơ, định dạng `dd/mm/yyyy HH:mm:ss`. |
| Nguồn tiếp nhận | Enum(String(50)) | Có | Trực tuyến | Hiển thị nguồn tạo hồ sơ.<br>- Hồ sơ gửi từ Website Khách hàng luôn có Nguồn tiếp nhận là "Trực tuyến". |
| **II. Thông tin yêu cầu cung cấp thông tin** | - | - | - | Dữ liệu yêu cầu do Khách hàng đã gửi. |
| Tiêu chí yêu cầu | Enum(String(50)) | Có | Theo hồ sơ | `Số đăng ký`, `Bên bảo đảm` hoặc `Số khung`. |
| Dữ liệu đã nhập | Text(1000) | Có | Theo hồ sơ | Hiển thị dữ liệu tra cứu đã gửi theo tiêu chí. |
| Thời điểm tra cứu | Datetime | Không | Theo hồ sơ | Chỉ hiển thị khi Cán bộ đã thực hiện tra cứu (trạng thái `Chờ ký`, `Bị từ chối`). |
| **III. Thông tin xử lý** | - | - | Theo trạng thái | Hiển thị động theo trạng thái hồ sơ; trạng thái `Chờ thanh toán`, `Chờ duyệt` chỉ hiển thị tiêu đề khối. |
| Lý do từ chối | Text(2000) | Có nếu Bị từ chối | Theo hồ sơ | Chỉ hiển thị khi hồ sơ ở trạng thái `Bị từ chối`. |
| Thời điểm trình ký | Datetime | Không | Theo hồ sơ | Chỉ hiển thị khi hồ sơ đã được trình Lãnh đạo ký (trạng thái `Chờ ký`). |
| **IV. Thông tin thanh toán** | - | - | Theo hồ sơ | Hiển thị số tiền phí của hồ sơ. |
| Số tiền phải thanh toán | Decimal(18,0) | Không | Theo hồ sơ | Hiển thị dạng `[số tiền] VNĐ`. Lấy theo biểu phí cung cấp thông tin đang có hiệu lực tại thời điểm phát sinh nghĩa vụ thanh toán. |
| **V. Thông tin chung** | - | - | - | Khối thông tin chung của hồ sơ. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Hiển thị/Read-only. |
| Người yêu cầu | String(255) | Có | Theo hồ sơ | Tên người đã tạo Phiếu yêu cầu cung cấp thông tin. |
| Thời điểm đăng ký | Datetime | Có | Theo hồ sơ | Định dạng `dd/mm/yyyy HH:mm:ss`. |
| Nguồn tiếp nhận | Enum(String(50)) | Có | Trực tuyến | Hồ sơ gửi từ Website Khách hàng luôn là "Trực tuyến". |
| Trạng thái | Enum(String(50)) | Có | Theo hồ sơ | Control UI: Badge trạng thái. |
| **VI. Khối tra cứu** | - | - | - | Hiển thị lại điều kiện tra cứu Khách hàng đã gửi (Read-only). |
| Tiêu chí yêu cầu cung cấp thông tin | Enum(String(50)) | Có | Theo hồ sơ | Hiển thị 3 lựa chọn `Số đăng ký`, `Bên bảo đảm`, `Số khung`, đánh dấu tiêu chí của hồ sơ. |
| Dữ liệu tra cứu | Text(1000) | Có | Theo hồ sơ | Nhãn theo tiêu chí đã chọn (ví dụ *"Số khung"*) và giá trị Khách hàng đã nhập. |
| **VII. Kết quả tra cứu** | - | - | Theo hồ sơ | Nội dung kết quả cung cấp thông tin được phê duyệt. |
| Thời điểm tra cứu | Datetime | Có | Theo hồ sơ | Thời điểm Cán bộ thực hiện tra cứu. |
| Tiêu chí tra cứu thực tế | Enum(String(50)) | Có | Theo hồ sơ | Tiêu chí Cán bộ đã dùng để tra cứu. |
| Dữ liệu đầu vào tra cứu | Text(1000) | Có | Theo hồ sơ | Dữ liệu Cán bộ đã dùng để tra cứu. |
| Tổng số hồ sơ phù hợp | Integer | Có | Theo kết quả tra cứu | Hiển thị *"Tổng số hồ sơ phù hợp: [n]"*. |
| Danh sách hồ sơ liên quan | Grid/Khối thông tin | Không | Theo kết quả tra cứu | Mỗi hồ sơ là một khối tiêu đề *"Hồ sơ [n] Đăng ký giao dịch bảo đảm / Hợp đồng - [Số đăng ký]"* kèm nhãn Trường hợp đăng ký, gồm: Loại hình giao dịch, Loại biện pháp, Trường hợp đăng ký, Trạng thái, Số hợp đồng, Ngày có hiệu lực của hợp đồng; Thông tin đăng ký (Số đăng ký, Thời điểm đăng ký, Thời điểm có hiệu lực); bảng Bên bảo đảm (STT, Loại chủ thể, Số giấy tờ chứng minh tư cách pháp lý, Tên, Địa chỉ); bảng Bên nhận bảo đảm (STT, Tên, Địa chỉ); Tài sản bảo đảm. Dữ liệu Read-only. |
| **VIII. Thông tin thanh toán** | - | - | Theo hồ sơ | Thông tin giao dịch thanh toán của hồ sơ. |
| Số tiền đã thanh toán | Decimal(18,0) | Không | Theo hồ sơ | Hiển thị dạng `[số tiền] VNĐ`. |
| Mã giao dịch thanh toán | String(100) | Không | Theo cổng thanh toán | Mã giao dịch do cổng thanh toán cấp. |
| Số biên lai | String(100) | Không | Theo hệ thống tài chính | Số biên lai thu phí điện tử. |
| Thời điểm thanh toán | Datetime | Không | Theo cổng thanh toán | Thời điểm thanh toán thành công. |
| Trạng thái thanh toán | Enum(String(50)) | Không | Theo hồ sơ | Ví dụ: *"Thanh toán thành công"*. |

##### 4.1.1.3.3. Chức năng trên màn hình

Thanh nút bố trí ở cuối màn hình: nút **[Quay lại]** bên trái; các nút còn lại bên phải.

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :-- | :-- | :-- |
| 1 | Quay lại | Button | Luôn hiển thị. Khi click: Quay lại tab `Yêu cầu cung cấp thông tin`, giữ nguyên bộ lọc và trang hiện tại. |
| 2 | Thanh toán | Button | Chỉ hiển thị khi hồ sơ ở trạng thái `Chờ thanh toán`. Khi người dùng click nút:<br>- Hệ thống kiểm tra trạng thái hồ sơ. Nếu trạng thái hồ sơ đã thay đổi hoặc đã được thanh toán, hiển thị thông báo lỗi [MSG-ERR-DK-005] và tải lại màn hình chi tiết.<br>- Nếu hợp lệ, hiển thị thông báo *"Đang mở màn hình thanh toán cho hồ sơ [Mã hồ sơ]..."*, đóng gói thông tin thanh toán (Mã hồ sơ, Số tiền phải thu, Mã đơn vị thụ hưởng, Return URL) và điều hướng sang phân hệ [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md).<br>- Sau khi thanh toán thành công, hệ thống tiếp nhận kết quả phản hồi, cập nhật trạng thái hồ sơ sang `Chờ duyệt` và làm mới dữ liệu màn hình chi tiết. |
| 3 | Xem file | Button | Chỉ hiển thị khi hồ sơ ở trạng thái `Hoàn thành`. Mở file PDF kết quả đã ký tại tab/trình xem riêng. |
| 4 | Tải file | Button | Chỉ hiển thị khi hồ sơ ở trạng thái `Hoàn thành`. Tải file PDF kết quả đã ký xuống thiết bị của Khách hàng, hiển thị thông báo *"Đang tải xuống tệp tin PDF Mẫu số 10d của hồ sơ [Mã hồ sơ]..."*. |
| 5 | Xem/In biên lai | Button | Chỉ hiển thị khi hồ sơ ở trạng thái `Hoàn thành`. Mở/in biên lai điện tử của giao dịch thanh toán, hiển thị thông báo *"Đang mở biên lai điện tử của hồ sơ [Mã hồ sơ]..."*. |
