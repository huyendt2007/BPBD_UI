### 4.1. Thanh toán trực tuyến

#### 4.1.1. Mục đích

- Cho phép các phân hệ nghiệp vụ trên Website Khách hàng khởi tạo giao dịch thanh toán trực tuyến và chuyển người dùng sang Cổng thanh toán.
- Chuẩn hóa một luồng thanh toán dùng chung cho các nghiệp vụ Phiếu đăng ký, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao và Cấp mã số sử dụng CSDL.
- Cho phép thanh toán nhiều hồ sơ Phiếu đăng ký trong một giao dịch theo [Mục 4.1.7](#417-thanh-toan-nhieu-ho-so-trong-mot-giao-dich).
- Cho phép Khách hàng chọn `THANH TOÁN SAU` sau khi gửi hồ sơ Phiếu đăng ký, để nộp liền nhiều hồ sơ rồi thanh toán gộp một lần.
- Tiếp nhận kết quả trả về từ Cổng thanh toán, cập nhật trạng thái giao dịch, trạng thái hồ sơ nghiệp vụ, phát hành biên lai điện tử và hiển thị kết quả thanh toán cho Khách hàng.

*a. Phân quyền*

- Khách hàng cá nhân/tổ chức đã đăng nhập Website Khách hàng và có quyền thực hiện thanh toán đối với hồ sơ/mã số thuộc phạm vi tài khoản.
- Hệ thống nghiệp vụ nội bộ được phép gọi Module Thanh toán trực tuyến để khởi tạo giao dịch thanh toán cho hồ sơ hợp lệ.

*b. Điều kiện thực hiện*

- Hồ sơ nghiệp vụ hoặc yêu cầu cấp mã đã được tạo trên hệ thống và phát sinh nghĩa vụ phí.
- Hồ sơ/mã số đang ở trạng thái được phép thanh toán.
- Hệ thống đã xác định được số tiền phải thu, đơn vị thụ hưởng, nội dung thanh toán và Return URL.
- Cổng thanh toán đang sẵn sàng tiếp nhận giao dịch.

---

#### 4.1.2. Phân loại loại thanh toán trên hệ thống

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Danh mục loại thanh toán** | - | - | - | Control UI: System enum.<br>- Dùng chung cho các Module nghiệp vụ khi gọi sang Module Thanh toán trực tuyến.<br>- Không cho phép người dùng tự sửa mã loại thanh toán. |
| LOAI_01 - THANH_TOAN_DANG_KY | Enum(String(50)) | Có | Theo Module gọi sang | Control UI: Hidden/System parameter.<br>- Thanh toán phí hồ sơ thuộc nhóm Phiếu đăng ký.<br>- Áp dụng đầy đủ cho 06 trường hợp: Đăng ký mới biện pháp bảo đảm; Đăng ký thay đổi biện pháp bảo đảm; Xóa đăng ký biện pháp bảo đảm; Thông báo xử lý tài sản bảo đảm lần đầu; Thay đổi thông báo xử lý tài sản bảo đảm; Xóa thông báo xử lý tài sản bảo đảm. |
| LOAI_02 - THANH_TOAN_CCTT | Enum(String(50)) | Có | Theo Module gọi sang | Control UI: Hidden/System parameter.<br>- Thanh toán phí Yêu cầu cung cấp thông tin.<br>- Áp dụng cho hồ sơ CCTT ở trạng thái `Chờ thanh toán`. |
| LOAI_03 - THANH_TOAN_BAN_SAO | Enum(String(50)) | Có | Theo Module gọi sang | Control UI: Hidden/System parameter.<br>- Thanh toán phí Yêu cầu cung cấp bản sao văn bản chứng nhận/bản sao phiếu đăng ký.<br>- Áp dụng cho hồ sơ bản sao phát sinh nghĩa vụ phí. |
| LOAI_04 - THANH_TOAN_CAP_MA_CSDL | Enum(String(50)) | Có | Theo Module gọi sang | Control UI: Hidden/System parameter.<br>- Thanh toán phí cấp mã số sử dụng CSDL thường xuyên hoặc mua mã tra cứu một lần.<br>- Sau khi thanh toán thành công, mã số được kích hoạt theo loại mã đã đăng ký. |

---

<a id="413-mh01---khoi-tao-giao-dich-va-chuyen-cong-thanh-toan"></a>
#### 4.1.3. MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán

<a id="4131-man-hinh"></a>
##### 4.1.3.1. Màn hình

- MH01 là bước xử lý trung gian của hệ thống.
- Với Phiếu đăng ký, Yêu cầu cung cấp thông tin và Yêu cầu cung cấp bản sao, trước bước xử lý trung gian, hệ thống hiển thị màn hình Thanh toán lệ phí. Màn hình chỉ hiển thị khối lệ phí của hồ sơ và nhóm nút thao tác.
- Việc chọn phương thức thanh toán (ngân hàng, ví điện tử, mã QR) thực hiện trên Cổng thanh toán.
- Người dùng được chuyển từ Module nghiệp vụ sang Cổng thanh toán sau khi hệ thống tạo giao dịch thanh toán thành công.
- Trường hợp cần hiển thị trong thời gian chờ chuyển hướng, màn hình hiển thị thông báo ngắn: `Đang chuyển sang Cổng thanh toán...`.

![Màn hình Thanh toán lệ phí](images/UC024_Thanh_toan_le_phi.png)

![Màn hình chuyển sang Cổng thanh toán](images/TTTT_MH01_Chuyen_cong_thanh_toan.png)

<a id="4132-mo-ta-thong-tin-tren-man-hinh"></a>
##### 4.1.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Khối lệ phí** | - | - | - | Control UI: Khung thông tin (Read-only), căn giữa màn hình.<br>- Hiển thị thông tin khoản phí của hồ sơ trước khi chuyển sang Cổng thanh toán. |
| Tiêu đề trang | String(255) | Có | Theo loại hồ sơ | Control UI: Text heading.<br>- Đăng ký mới, Xóa đăng ký, Thông báo xử lý tài sản, Yêu cầu cung cấp thông tin: `Thanh toán lệ phí`.<br>- Đăng ký thay đổi: `Thanh toán lệ phí hồ sơ thay đổi`.<br>- Yêu cầu cung cấp bản sao văn bản chứng nhận: `Thanh toán lệ phí cấp bản sao`.<br>- Yêu cầu cung cấp bản sao kèm thông báo: `Thanh toán lệ phí cung cấp bản sao kèm thông báo`. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Hiển thị dưới tiêu đề trang.<br>- Nhãn theo loại hồ sơ: `Mã hồ sơ:`; Xóa đăng ký: `Mã hồ sơ xóa đăng ký:`; Yêu cầu cung cấp bản sao: `Mã hồ sơ yêu cầu:`. |
| Loại hình giao dịch | String(255) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Hiển thị loại hình giao dịch hoặc loại đăng ký của hồ sơ đang thanh toán.<br>- Hồ sơ được miễn nghĩa vụ nộp phí: hiển thị kèm ghi chú được miễn phí. |
| Thông tin chi tiết khoản phí | String(255) | Không | Theo hồ sơ | Control UI: Text hiển thị (Read-only), dưới dòng Loại hình giao dịch.<br>- Phiếu đăng ký có loại biện pháp hoặc loại hợp đồng: `Loại biện pháp:` hoặc `Loại hợp đồng:`.<br>- Yêu cầu cung cấp thông tin: `Tiêu chí yêu cầu:`.<br>- Yêu cầu cung cấp bản sao văn bản chứng nhận: `Số lượng bản sao:`.<br>- Không hiển thị khi hồ sơ không có thông tin này. |
| Số tiền lệ phí | Decimal(18,0) | Có | Theo biểu phí | Control UI: Text tiền tệ (Read-only), chữ lớn.<br>- Định dạng `[số tiền] VNĐ`.<br>- Hồ sơ được miễn nghĩa vụ nộp phí: `0 VNĐ (Miễn lệ phí)`. |
| Ghi chú biểu phí | String(255) | Có | Theo loại hồ sơ | Control UI: Text hiển thị (Read-only), chữ nhỏ dưới Số tiền lệ phí.<br>- Nêu căn cứ thu lệ phí theo biểu phí của loại hồ sơ. |
| **II. Thông tin chuyển hướng thanh toán** | - | - | - | Control UI: System processing view.<br>- Khối xử lý trung gian, không cho phép người dùng chỉnh sửa dữ liệu. |
| Thông báo chuyển hướng | String(255) | Không | `Đang chuyển sang Cổng thanh toán...` | Control UI: Text hiển thị.<br>- Hiển thị trong thời gian hệ thống tạo giao dịch và chuyển người dùng sang Cổng thanh toán.<br>- Không hiển thị nếu hệ thống chuyển hướng tức thời. |
| Trạng thái khởi tạo giao dịch | Enum(String(50)) | Có | `Đang xử lý` | Control UI: Hidden/System state.<br>- Ghi nhận trạng thái nội bộ của phiên khởi tạo thanh toán.<br>- Giá trị được chuẩn hóa theo trạng thái xử lý của hệ thống thanh toán. |

<a id="4133-cau-truc-du-lieu-dong-goi-gui-sang-cong-thanh-toan"></a>
##### 4.1.3.3. Cấu trúc dữ liệu đóng gói gửi sang Cổng thanh toán

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Request Payload Mapping** | - | - | - | Control UI: Hidden/System payload.<br>- Bộ tham số đầu vào bắt buộc khi các Module nghiệp vụ gọi sang Module Thanh toán trực tuyến.<br>- Hệ thống không cho phép người dùng sửa trực tiếp các tham số này trên giao diện. |
| Mã loại thanh toán | Enum(String(50)) | Có | Theo Module nghiệp vụ | Control UI: Hidden/System parameter.<br>- Xác định loại phí cần thu theo nhóm loại thanh toán của Module Thanh toán trực tuyến. |
| Mã giao dịch thanh toán | String(50) | Có | Theo hệ thống | Control UI: Hidden/System parameter.<br>- Mã duy nhất sinh tự động cho phiên thanh toán nội bộ.<br>- Dùng để đối soát giữa hệ thống BPBĐ và Cổng thanh toán. |
| Mã hồ sơ / Mã đối soát | String(50) | Có | Theo Module nghiệp vụ | Control UI: Hidden/System parameter.<br>- Mã hồ sơ nghiệp vụ tương ứng.<br>- Có thể là Mã hồ sơ Phiếu đăng ký, CCTT, Bản sao hoặc Mã yêu cầu cấp mã CSDL. |
| Số tiền thanh toán | Decimal(18,0) | Có | Theo biểu phí | Control UI: Hidden/System parameter.<br>- Số tiền cần thanh toán, lấy tự động theo biểu phí của loại nghiệp vụ tương ứng.<br>- Không cho phép âm, bằng 0 hoặc khác số tiền hệ thống đã tính. |
| Nội dung thanh toán | String(500) | Có | Theo hệ thống | Control UI: Hidden/System parameter.<br>- Nội dung thanh toán chuẩn hóa theo từng loại hồ sơ.<br>- Không cho phép người dùng nhập/sửa thủ công. |
| Mã đơn vị thụ hưởng | String(50) | Có | Theo hồ sơ | Control UI: Hidden/System parameter.<br>- Mã Trung tâm đăng ký/đơn vị thụ hưởng phí.<br>- Dùng để hạch toán, phát hành biên lai và đối soát thanh toán. |
| Return URL | String(500) | Có | Theo Module nghiệp vụ | Control UI: Hidden/System parameter.<br>- Đường dẫn quay về Website Khách hàng sau khi Cổng thanh toán xử lý xong giao dịch.<br>- Return URL phải gắn được ngữ cảnh nghiệp vụ để hiển thị đúng màn hình kết quả hoặc chi tiết hồ sơ. |

<a id="4134-chuc-nang-tren-man-hinh"></a>
##### 4.1.3.4. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Khởi tạo giao dịch thanh toán | System action | Khi Module nghiệp vụ gọi sang Module Thanh toán trực tuyến, hệ thống kiểm tra dữ liệu đầu vào và tạo phiên thanh toán nội bộ. |
|  |  |  | **TH1 - Thiếu tham số bắt buộc**: Nếu thiếu `Mã loại thanh toán`, `Mã hồ sơ / Mã đối soát`, `Số tiền thanh toán`, `Mã đơn vị thụ hưởng` hoặc `Return URL`, vi phạm [BR-VAL-001], hệ thống không tạo giao dịch, ghi log lỗi và trả thông báo [MSG-ERR-VAL-001] cho Module gọi sang. |
|  |  |  | **TH2 - Mã loại thanh toán không hợp lệ**: Nếu `Mã loại thanh toán` không thuộc nhóm loại thanh toán của Module Thanh toán trực tuyến, vi phạm [BR-PAY-001], hệ thống không tạo giao dịch và trả thông báo [MSG-ERR-PAY-001]. |
|  |  |  | **TH3 - Hồ sơ không được phép thanh toán**: Nếu hồ sơ/mã số không tồn tại, không thuộc quyền người dùng hoặc không ở trạng thái được phép thanh toán, vi phạm [BR-PAY-002], hệ thống không tạo giao dịch và trả thông báo [MSG-ERR-PAY-002]. |
|  |  |  | **TH4 - Số tiền không khớp biểu phí**: Nếu số tiền đầu vào khác số tiền hệ thống tính lại theo biểu phí tại thời điểm thanh toán, vi phạm [BR-PAY-003], hệ thống không tạo giao dịch và trả thông báo [MSG-ERR-PAY-003]. |
|  |  |  | **TH Hợp lệ**: Hệ thống sinh `Mã giao dịch thanh toán`, lưu giao dịch ở trạng thái `Đang xử lý`, gọi Cổng thanh toán, ghi Audit Log và chuyển người dùng sang Cổng thanh toán. |
| 2 | THANH TOÁN SAU | Button | Button viền, đặt cạnh nút `THANH TOÁN` tại màn Thanh toán lệ phí của hồ sơ Phiếu đăng ký (Đăng ký mới, Đăng ký thay đổi, Xóa đăng ký, Thông báo xử lý tài sản bảo đảm).<br>- Hiển thị khi: người dùng vừa gửi hồ sơ và hồ sơ phải nộp lệ phí.<br>- Không hiển thị khi: hồ sơ được miễn lệ phí; người dùng mở thanh toán từ [Quản lý yêu cầu đã đăng ký - Phiếu đăng ký](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md) (hồ sơ đã ở `Chờ thanh toán`).<br>- Khi click: hệ thống không tạo giao dịch thanh toán, giữ hồ sơ ở trạng thái `Chờ thanh toán`, chuyển về màn [Quản lý yêu cầu đã đăng ký - Phiếu đăng ký](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md) và hiển thị thông báo: `Hồ sơ đã được lưu ở trạng thái Chờ thanh toán. Quý khách có thể thanh toán từng hồ sơ hoặc thanh toán nhiều hồ sơ tại Quản lý yêu cầu đã đăng ký.`<br>- Sau đó Khách hàng thanh toán từng hồ sơ hoặc chọn nhiều hồ sơ để thanh toán theo [Mục 4.1.7](#417-thanh-toan-nhieu-ho-so-trong-mot-giao-dich). |
| 3 | Quay lại hồ sơ | Button/Link | Chỉ hiển thị khi khởi tạo giao dịch thất bại hoặc Cổng thanh toán không sẵn sàng. Khi click, hệ thống quay về `Return URL` của Module nghiệp vụ và giữ nguyên trạng thái hồ sơ trước thanh toán. |
| 4 | HỦY VÀ QUAY LẠI | Button | Button viền, đặt bên trái nhóm nút của màn Thanh toán lệ phí.<br>- Khi click: hệ thống không tạo giao dịch thanh toán, quay lại màn hình trước bước thanh toán của nghiệp vụ (màn Xem trước hoặc màn lập yêu cầu).<br>- Hồ sơ giữ trạng thái `Chờ thanh toán`. |
| 5 | THANH TOÁN | Button | Button chính, đặt bên phải nhóm nút của màn Thanh toán lệ phí.<br>- Khi click: hệ thống thực hiện chức năng Khởi tạo giao dịch thanh toán (STT 1).<br>- Khởi tạo thành công: hệ thống hiển thị thông báo `Đang chuyển sang Cổng thanh toán...` và chuyển người dùng sang Cổng thanh toán.<br>- Người dùng chọn phương thức thanh toán và thanh toán trên Cổng thanh toán.<br>- Hồ sơ được miễn nghĩa vụ nộp phí: hệ thống không chuyển sang Cổng thanh toán.<br>- Xử lý gửi hồ sơ được miễn nghĩa vụ nộp phí mô tả tại SRS của nghiệp vụ. |

---

<a id="414-xu-ly-ket-qua-tra-ve-tu-cong-thanh-toan"></a>
#### 4.1.4. Xử lý kết quả trả về từ Cổng thanh toán

##### 4.1.4.1. Mô tả thông tin kết quả trả về

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **I. Response Payload Mapping** | - | - | - | Control UI: Hidden/System payload.<br>- Bộ dữ liệu do Cổng thanh toán trả về qua Return URL/callback.<br>- Hệ thống dùng để cập nhật giao dịch, hồ sơ nghiệp vụ và biên lai. |
| Mã giao dịch Cổng thanh toán | String(50) | Có | Theo Cổng thanh toán | Control UI: Hidden/System parameter.<br>- Mã giao dịch do Cổng thanh toán trả về.<br>- Dùng để tra soát, đối soát và hiển thị trên màn hình kết quả. |
| Mã giao dịch hệ thống | String(50) | Có | Theo hệ thống | Control UI: Hidden/System parameter.<br>- Mã phiên giao dịch nội bộ đã sinh tại bước khởi tạo. |
| Trạng thái thanh toán | Enum(String(50)) | Có | Theo Cổng thanh toán | Control UI: Hidden/System parameter.<br>- Ghi nhận trạng thái thanh toán do Cổng thanh toán trả về.<br>- Hệ thống chuẩn hóa trạng thái để xử lý tiếp theo. |
| Thời gian thanh toán | Datetime | Không | Theo Cổng thanh toán | Control UI: Hidden/System parameter.<br>- Thời điểm Cổng thanh toán xác nhận kết quả.<br>- Định dạng hiển thị `dd/mm/yyyy HH:mm:ss`. |
| Phương thức thanh toán | Enum(String(100)) | Không | Theo Cổng thanh toán | Control UI: Hidden/System parameter.<br>- Hiển thị phương thức thanh toán do Cổng thanh toán ghi nhận và trả về sau giao dịch. |
| Mã lỗi/Lý do lỗi | String(500) | Không | Theo Cổng thanh toán | Control UI: Hidden/System parameter.<br>- Chỉ ghi nhận khi giao dịch thất bại, bị hủy, hết hạn hoặc chưa có kết quả cuối cùng. |

<a id="4142-chuc-nang-xu-ly-ket-qua"></a>
##### 4.1.4.2. Chức năng xử lý kết quả

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tiếp nhận kết quả thanh toán | System action | Khi Cổng thanh toán trả kết quả, hệ thống xác thực giao dịch, cập nhật trạng thái và điều hướng người dùng theo từng trường hợp. |
|  |  |  | **TH1 - Thanh toán thành công hồ sơ Phiếu đăng ký**: Hệ thống cập nhật giao dịch thanh toán sang `Thành công`, cập nhật trạng thái hồ sơ sang `Chờ duyệt`, chuyển hồ sơ sang hàng đợi Cán bộ đăng ký tiếp nhận xử lý, cấp Số đăng ký và cấp Số PIN khi hồ sơ thuộc Đăng ký lần đầu hoặc Thông báo xử lý tài sản chưa đăng ký, phát hành biên lai điện tử, gửi email thông báo tiếp nhận hồ sơ kèm biên lai điện tử, ghi Audit Log và hiển thị màn hình **MH02 - Màn hình Kết quả thanh toán thành công**. |
|  |  |  | **TH2 - Thanh toán thành công hồ sơ CCTT/Bản sao**: Hệ thống cập nhật giao dịch thanh toán sang `Thành công`, cập nhật trạng thái hồ sơ sang `Chờ duyệt`, chuyển hồ sơ sang hàng đợi Cán bộ chuyên trách xử lý, phát hành biên lai điện tử, gửi email xác nhận thanh toán kèm biên lai điện tử, ghi Audit Log và hiển thị màn hình **MH02 - Màn hình Kết quả thanh toán thành công**. |
|  |  |  | **TH3 - Thanh toán thành công mã số sử dụng CSDL thường xuyên**: Hệ thống cập nhật giao dịch thanh toán sang `Thành công`, kích hoạt mã số sang trạng thái `Hoạt động`, tự động liên kết mã số vào tài khoản người dùng đang đăng nhập, thiết lập thời hạn sử dụng đến hết ngày 31/12 của năm cấp mã, cập nhật trạng thái yêu cầu sang `Hoàn thành`, phát hành biên lai điện tử, gửi email thông báo kích hoạt mã số kèm biên lai điện tử, ghi Audit Log và tự động chuyển hướng/hiển thị màn hình kết quả theo `Return URL` đã gửi từ module gọi sang (màn hình **MH05 - Thanh toán lệ phí thành công** thuộc Module Tra cứu hồ sơ theo mã số CSDL). |
|  |  |  | **TH4 - Thanh toán thành công mã số sử dụng một lần**: Hệ thống cập nhật giao dịch thanh toán sang `Thành công`, kích hoạt mã số sang trạng thái `Hoạt động` (có giá trị sử dụng cho đúng 01 lượt tra cứu thành công), không liên kết vĩnh viễn mã số vào tài khoản, cập nhật trạng thái yêu cầu sang `Hoàn thành`, phát hành biên lai điện tử, gửi email thông báo kích hoạt mã số kèm biên lai điện tử (nếu có thông tin email), ghi Audit Log và tự động chuyển hướng/hiển thị màn hình kết quả theo `Return URL` đã gửi từ module gọi sang (màn hình **MH05 - Thanh toán lệ phí thành công** thuộc Module Tra cứu hồ sơ theo mã số CSDL). |
|  |  |  | **TH5 - Thanh toán thất bại / lỗi giao dịch / không nhận được kết quả**: Áp dụng cả khi hệ thống không nhận được kết quả trả về (callback) từ Cổng thanh toán; trường hợp này được coi là giao dịch thất bại. Hệ thống cập nhật giao dịch thanh toán sang `Thất bại`, giữ nguyên hồ sơ/mã số ở trạng thái `Chờ thanh toán`, ghi Audit Log và hiển thị màn hình kết quả **Giao dịch thất bại** (xem [MH03 - Màn hình Kết quả thanh toán theo từng trường hợp](#416-mh03---man-hinh-ket-qua-thanh-toan-theo-tung-truong-hop)). |
|  |  |  | **TH6 - Người dùng hủy / hết hạn phiên**: Hệ thống cập nhật giao dịch sang `Bị hủy` hoặc `Hết hạn`, giữ nguyên hồ sơ/mã số ở trạng thái `Chờ thanh toán`, ghi Audit Log. Người dùng hủy giao dịch trên Cổng thanh toán: hiển thị màn hình kết quả **Giao dịch thất bại**. Quá 15 phút kể từ khi tạo giao dịch mà chưa có kết quả thanh toán: hiển thị màn hình kết quả **Phiên giao dịch hết hạn** (xem [MH03](#416-mh03---man-hinh-ket-qua-thanh-toan-theo-tung-truong-hop)). Người dùng tạo giao dịch thanh toán mới bằng nút `THANH TOÁN LẠI`. |
|  |  |  | **TH7 - Không xác thực được chữ ký/kết quả trả về**: Nếu dữ liệu callback/return URL không hợp lệ hoặc không xác thực được chữ ký, vi phạm [BR-PAY-004], hệ thống không cập nhật trạng thái hồ sơ, ghi log cảnh báo và hiển thị [MSG-ERR-PAY-005]. |

---

<a id="415-mh02---man-hinh-ket-qua-thanh-toan-thanh-cong"></a>
#### 4.1.5. MH02 - Màn hình Kết quả thanh toán thành công

<a id="4151-man-hinh"></a>
##### 4.1.5.1. Màn hình

- Màn hình hiển thị sau khi hệ thống xác nhận giao dịch thanh toán thành công (TH1, TH2 tại Mục 4.1.4.2).
- Bố cục: tiêu đề trang và Mã hồ sơ ở đầu màn hình; thẻ kết quả có viền trên màu xanh lá, gồm biểu tượng dấu tích, tiêu đề, nội dung thông báo, khối thông tin hồ sơ, Mã PIN (nếu có) và nhóm nút.
- Nội dung khối thông tin hồ sơ và nhóm nút hiển thị theo loại hồ sơ thanh toán (mô tả tại Mục 4.1.5.2, 4.1.5.3).

![Màn hình Kết quả thanh toán thành công](images/TTTT_MH02_Ket_qua_thanh_toan_thanh_cong.png)

<a id="4152-mo-ta-thong-tin-tren-man-hinh"></a>
##### 4.1.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề trang | String(255) | Có | Theo loại hồ sơ | Control UI: Text heading.<br>- Đăng ký mới, Xóa đăng ký, Thông báo xử lý tài sản, Yêu cầu cung cấp thông tin: `Thanh toán lệ phí`.<br>- Đăng ký thay đổi: `Thanh toán lệ phí hồ sơ thay đổi`.<br>- Yêu cầu cung cấp bản sao văn bản chứng nhận: `Thanh toán lệ phí cấp bản sao`.<br>- Yêu cầu cung cấp bản sao kèm thông báo: `Thanh toán lệ phí cung cấp bản sao kèm thông báo`. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Hiển thị dưới tiêu đề trang.<br>- Nhãn theo loại hồ sơ: `Mã hồ sơ:`; Xóa đăng ký: `Mã hồ sơ xóa đăng ký:`; Yêu cầu cung cấp bản sao: `Mã hồ sơ yêu cầu:`. |
| Biểu tượng kết quả | String(50) | Có | Dấu tích, màu xanh lá | Control UI: Icon tròn ở đầu thẻ kết quả. |
| Tiêu đề kết quả | String(255) | Có | `THANH TOÁN THÀNH CÔNG` | Control UI: Text heading, chữ in hoa, in đậm, màu xanh lá. |
| Nội dung thông báo | Text(1000) | Có | Theo loại hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Phiếu đăng ký (Đăng ký mới, Đăng ký thay đổi, Xóa đăng ký, Thông báo xử lý tài sản) và Yêu cầu cung cấp thông tin: *"Cảm ơn Quý khách đã sử dụng dịch vụ của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước. Trung tâm đăng ký thuộc Cục Đăng ký giao dịch bảo đảm sẽ kiểm duyệt và thông báo kết quả sớm nhất cho Quý khách hàng."*<br>- Yêu cầu cung cấp bản sao văn bản chứng nhận: *"Cảm ơn Quý khách. Giao dịch thanh toán lệ phí cấp bản sao thành công. Yêu cầu đã chuyển sang trạng thái Chờ duyệt để Cán bộ nghiệp vụ kiểm tra và xử lý."*<br>- Yêu cầu cung cấp bản sao kèm thông báo: *"Cảm ơn Quý khách. Giao dịch thanh toán lệ phí cung cấp bản sao kèm thông báo thế chấp thành công. Bạn có thể nhấn nút [Tải bản sao & Thông báo] để tải về bản sao chứng nhận kèm thông báo thế chấp tương ứng."* |
| **Khối thông tin hồ sơ** | - | - | - | Control UI: Khung nền xám nhạt, mỗi dòng gồm nhãn bên trái và giá trị in đậm bên phải. Các dòng hiển thị theo loại hồ sơ như dưới đây. |
| Số đăng ký | String(50) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Áp dụng cho Phiếu đăng ký. Số đăng ký được cấp cho hồ sơ.<br>- Nhãn theo loại hồ sơ: Đăng ký mới: `Số đăng ký:`; Đăng ký thay đổi: `Số đăng ký thay đổi:`; Xóa đăng ký: `Số đăng ký xóa:`; Thông báo xử lý tài sản: `Số thông báo xử lý:`. |
| Mã hồ sơ (khối thông tin) | String(50) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Áp dụng cho Yêu cầu cung cấp thông tin, nhãn `Mã hồ sơ:`.<br>- Áp dụng cho Yêu cầu cung cấp bản sao, nhãn `Số hồ sơ yêu cầu:`. |
| Số đăng ký tham chiếu | String(50) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Áp dụng cho Yêu cầu cung cấp bản sao: số đăng ký được yêu cầu cấp bản sao.<br>- Nhãn: Bản sao văn bản chứng nhận: `Số đăng ký cấp bản sao:`; Bản sao kèm thông báo: `Số đăng ký tham chiếu:`. |
| Thời điểm tiếp nhận | Datetime | Có | Theo hệ thống | Control UI: Text hiển thị (Read-only).<br>- Áp dụng cho mọi loại hồ sơ. Thời điểm hệ thống tiếp nhận hồ sơ, định dạng `dd/mm/yyyy HH:mm:ss`. |
| Mã hồ sơ gốc | String(50) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only).<br>- Áp dụng cho Phiếu đăng ký. Mã hồ sơ gốc của giao dịch thanh toán. |
| Lệ phí thanh toán | Decimal(18,0) | Có | Theo giao dịch | Control UI: Text tiền tệ (Read-only).<br>- Áp dụng cho Yêu cầu cung cấp bản sao. Số tiền đã thanh toán, định dạng `[số tiền] VNĐ`. |
| Mã PIN bảo mật tra cứu hồ sơ | String(20) | Không | Theo hệ thống | Control UI: Text hiển thị (Read-only), chữ lớn, khung viền nét đứt; nhãn `MÃ PIN BẢO MẬT TRA CỨU HỒ SƠ`.<br>- Chỉ hiển thị khi hồ sơ được cấp Số PIN: Đăng ký mới, hoặc Thông báo xử lý tài sản bảo đảm thuộc nguồn tài sản chưa đăng ký trên hệ thống Biện pháp bảo đảm.<br>- Các trường hợp khác không hiển thị. |

<a id="4153-chuc-nang-tren-man-hinh"></a>
##### 4.1.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | TRỞ VỀ TRANG CHỦ | Button | Button viền. Hiển thị với mọi loại hồ sơ. Quay về Trang chủ Website Khách hàng; khi người dùng mở thanh toán từ Quản lý yêu cầu đã đăng ký thì quay về danh sách đã mở. |
| 2 | XEM BIÊN LAI | Button | Button chính. Hiển thị với Phiếu đăng ký và Yêu cầu cung cấp thông tin. Mở biên lai thu phí điện tử dạng PDF ở tab mới.<br>- **TH1 - Biên lai đã phát hành**: Hệ thống mở file biên lai điện tử đúng với giao dịch thanh toán hiện tại; cho phép người dùng tải file PDF.<br>- **TH2 - Biên lai chưa phát hành tức thì**: Hệ thống hiển thị [MSG-WRN-PAY-001], không cho phép tải file cho đến khi biên lai được phát hành. |
| 3 | THEO DÕI YÊU CẦU | Button | Button chính. Hiển thị với Yêu cầu cung cấp bản sao văn bản chứng nhận. Chuyển sang Quản lý yêu cầu đã đăng ký, mở sẵn danh sách yêu cầu cung cấp bản sao. |
| 4 | TẢI BẢN SAO & THÔNG BÁO | Button | Button chính. Hiển thị với Yêu cầu cung cấp bản sao kèm thông báo. Tải về bản sao văn bản chứng nhận có chữ ký số điện tử kèm văn bản thông báo về việc đăng ký thế chấp. |
| 5 | Gửi email xác nhận | System action | Hệ thống tự động gửi email xác nhận thanh toán thành công cho Khách hàng sau khi cập nhật giao dịch thành công.<br>- Dùng [Email Biên nhận thanh toán lệ phí](../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#email-bien-nhan-le-phi).<br>- **TH1 - Gửi email thành công**: Hệ thống ghi nhận trạng thái gửi email thành công vào Audit Log.<br>- **TH2 - Gửi email thất bại**: Hệ thống ghi nhận lỗi gửi email vào hàng đợi email để retry; không rollback giao dịch thanh toán thành công. |

<a id="416-mh03---man-hinh-ket-qua-thanh-toan-theo-tung-truong-hop"></a>
#### 4.1.6. MH03 - Màn hình Kết quả thanh toán theo từng trường hợp

- Gồm 02 màn hình kết quả, hiển thị theo trường hợp xử lý kết quả tại [Mục 4.1.4.2 - Chức năng xử lý kết quả](#4142-chuc-nang-xu-ly-ket-qua). Trường hợp thanh toán thành công dùng MH02.
- Các màn hình dùng chung bố cục với MH02: tiêu đề trang, Mã hồ sơ, thẻ kết quả gồm biểu tượng, tiêu đề, nội dung thông báo, khối thông tin hồ sơ (nếu có), Mã PIN (nếu có) và nhóm nút.

<a id="4161-mh03a---man-hinh-giao-dich-that-bai"></a>
##### 4.1.6.1. MH03a - Màn hình Giao dịch thất bại

<a id="41611-man-hinh"></a>
###### 4.1.6.1.1. Màn hình

- Trường hợp: TH5 - Thanh toán thất bại / lỗi giao dịch / không nhận được kết quả; TH6 - Người dùng hủy (Mục 4.1.4.2).
- Màn hình hiển thị khi giao dịch thanh toán thất bại, lỗi, người dùng hủy giao dịch trên Cổng thanh toán, hoặc hệ thống không nhận được kết quả trả về từ Cổng thanh toán. Hồ sơ giữ trạng thái `Chờ thanh toán`.

![Màn hình Kết quả thanh toán - Giao dịch thất bại](images/TTTT_MH02_Ket_qua_That_bai.png)

<a id="41612-mo-ta-thong-tin-tren-man-hinh"></a>
###### 4.1.6.1.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề trang | String(255) | Có | `Thanh toán lệ phí` | Control UI: Text heading.<br>- Hiển thị cố định ở đầu màn hình. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only), dưới tiêu đề trang.<br>- Hiển thị Mã hồ sơ đang thanh toán. |
| Biểu tượng kết quả | String(50) | Có | Dấu X, màu đỏ | Control UI: Icon tròn ở đầu thẻ kết quả.<br>- Viền trên của thẻ kết quả cùng màu với biểu tượng. |
| Tiêu đề kết quả | String(255) | Có | `GIAO DỊCH THẤT BẠI` | Control UI: Text heading, chữ in hoa, in đậm, màu đỏ. |
| Nội dung thông báo | Text(1000) | Có | Theo nội dung dưới đây | Control UI: Text hiển thị (Read-only).<br>- Nội dung: *"Giao dịch thanh toán chưa thành công hoặc đã bị hủy từ phía người dùng/Ngân hàng phát hành. Vui lòng nhấn nút [Thanh toán lại] bên dưới để thực hiện lại giao dịch."* |
| Khối thông tin hồ sơ | - | - | Ẩn | Không hiển thị Số đăng ký, Thời điểm tiếp nhận, Mã hồ sơ gốc và Mã PIN. |

<a id="41613-chuc-nang-tren-man-hinh"></a>
###### 4.1.6.1.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | HỦY GIAO DỊCH | Button | Button viền. Không tạo giao dịch mới. Hệ thống thực hiện như nút `HỦY VÀ QUAY LẠI` của MH01: quay lại màn hình trước bước thanh toán của nghiệp vụ (màn Xem trước hoặc màn lập yêu cầu); hồ sơ giữ trạng thái `Chờ thanh toán`. |
| 2 | THANH TOÁN LẠI | Button | Button chính.<br>- Khi click: hệ thống tạo giao dịch thanh toán mới cho cùng hồ sơ theo **MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán**.<br>- Khởi tạo thành công: hệ thống hiển thị thông báo `Đang chuyển sang Cổng thanh toán...` và chuyển người dùng sang Cổng thanh toán. |

<a id="4162-mh03b---man-hinh-phien-giao-dich-het-han"></a>
##### 4.1.6.2. MH03b - Màn hình Phiên giao dịch hết hạn

<a id="41621-man-hinh"></a>
###### 4.1.6.2.1. Màn hình

- Trường hợp: TH6 - Hết hạn phiên (Mục 4.1.4.2).
- Màn hình hiển thị khi quá 15 phút kể từ khi tạo giao dịch mà chưa có kết quả thanh toán. Hồ sơ giữ trạng thái `Chờ thanh toán`.

![Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn](images/TTTT_MH02_Ket_qua_Het_han_phien.png)

<a id="41622-mo-ta-thong-tin-tren-man-hinh"></a>
###### 4.1.6.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tiêu đề trang | String(255) | Có | `Thanh toán lệ phí` | Control UI: Text heading.<br>- Hiển thị cố định ở đầu màn hình. |
| Mã hồ sơ | String(50) | Có | Theo hồ sơ | Control UI: Text hiển thị (Read-only), dưới tiêu đề trang.<br>- Hiển thị Mã hồ sơ đang thanh toán. |
| Biểu tượng kết quả | String(50) | Có | Dấu X, màu đỏ | Control UI: Icon tròn ở đầu thẻ kết quả.<br>- Viền trên của thẻ kết quả cùng màu với biểu tượng. |
| Tiêu đề kết quả | String(255) | Có | `PHIÊN GIAO DỊCH HẾT HẠN` | Control UI: Text heading, chữ in hoa, in đậm, màu đỏ. |
| Nội dung thông báo | Text(1000) | Có | Theo nội dung dưới đây | Control UI: Text hiển thị (Read-only).<br>- Nội dung: *"Phiên thanh toán đã hết hạn sau 15 phút. Giao dịch thanh toán chưa thành công. Vui lòng nhấn nút [Thanh toán lại] bên dưới để thực hiện lại giao dịch."* |
| Khối thông tin hồ sơ | - | - | Ẩn | Không hiển thị Số đăng ký, Thời điểm tiếp nhận, Mã hồ sơ gốc và Mã PIN. |

<a id="41623-chuc-nang-tren-man-hinh"></a>
###### 4.1.6.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | HỦY GIAO DỊCH | Button | Button viền. Không tạo giao dịch mới. Hệ thống thực hiện như nút `HỦY VÀ QUAY LẠI` của MH01: quay lại màn hình trước bước thanh toán của nghiệp vụ (màn Xem trước hoặc màn lập yêu cầu); hồ sơ giữ trạng thái `Chờ thanh toán`. |
| 2 | THANH TOÁN LẠI | Button | Button chính.<br>- Khi click: hệ thống tạo giao dịch thanh toán mới cho cùng hồ sơ theo **MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán**.<br>- Khởi tạo thành công: hệ thống hiển thị thông báo `Đang chuyển sang Cổng thanh toán...` và chuyển người dùng sang Cổng thanh toán. |

---

<a id="417-thanh-toan-nhieu-ho-so-trong-mot-giao-dich"></a>
#### 4.1.7. Thanh toán nhiều hồ sơ trong một giao dịch

- Áp dụng theo [BR-PAY-005](../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#br-pay-005) khi Khách hàng bấm `Thanh toán` tại [Popup Thanh toán nhiều hồ sơ](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md#41124-popup-thanh-toan-nhieu-ho-so) của Quản lý yêu cầu đã đăng ký - Phiếu đăng ký.
- Hồ sơ ở `Chờ thanh toán` do Khách hàng bấm `THANH TOÁN SAU` (mục 4.1.3.4) hoặc do giao dịch trước đó thất bại, bị hủy, hết hạn.
- Các bước, màn hình chuyển Cổng thanh toán, màn hình Giao dịch thất bại, Phiên giao dịch hết hạn giống thanh toán một hồ sơ (MH01, MH03); khác ở các điểm dưới đây.

| STT | Nội dung | Mô tả |
| :-- | :-- | :-- |
| 1 | Khởi tạo giao dịch | - `Mã loại thanh toán`: LOAI_01 - THANH_TOAN_DANG_KY.<br>- `Mã hồ sơ / Mã đối soát`: danh sách Mã hồ sơ đã chọn, kèm lệ phí của từng hồ sơ; hệ thống sinh một `Mã giao dịch thanh toán` cho cả danh sách.<br>- `Số tiền thanh toán`: tổng lệ phí các hồ sơ.<br>- Kiểm tra TH3 (hồ sơ không được phép thanh toán) và TH4 (số tiền không khớp biểu phí) tại [MH01](SRS_Thanh%20toan%20truc%20tuyen.md#4134-chuc-nang-tren-man-hinh) cho từng hồ sơ; một hồ sơ vi phạm thì không tạo giao dịch cho cả danh sách.<br>- Khi giao dịch ở trạng thái `Đang xử lý`, các hồ sơ trong giao dịch không được chọn ở giao dịch thanh toán khác (thanh toán một hồ sơ hoặc nhiều hồ sơ) cho tới khi có kết quả hoặc hết hạn phiên. |
| 2 | Kết quả thành công | - Hệ thống xử lý từng hồ sơ trong giao dịch như **TH1 - Thanh toán thành công hồ sơ Phiếu đăng ký** tại [Mục 4.1.4.2](SRS_Thanh%20toan%20truc%20tuyen.md#4142-chuc-nang-xu-ly-ket-qua): chuyển `Chờ duyệt`, cấp Số đăng ký, Mã PIN (khi thuộc loại được cấp), phát hành **một biên lai điện tử cho mỗi hồ sơ**, gửi [Email Biên nhận thanh toán lệ phí](../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#email-bien-nhan-le-phi) cho mỗi hồ sơ.<br>- Hiển thị [Popup Kết quả thanh toán nhiều hồ sơ](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md#41125-popup-ket-qua-thanh-toan-nhieu-ho-so) thay cho MH02. |
| 3 | Kết quả không thành công | - Giao dịch thất bại, bị hủy, hết hạn: toàn bộ hồ sơ trong giao dịch giữ trạng thái `Chờ thanh toán`; không có trường hợp thanh toán thành công một phần.<br>- Hiển thị MH03a hoặc MH03b như thanh toán một hồ sơ; nút `THANH TOÁN LẠI` tạo lại giao dịch cho cùng danh sách hồ sơ. |
| 4 | Đối soát, hoàn tiền | - Đối soát theo `Mã giao dịch thanh toán` của giao dịch; ghi nhận số tiền đã thu theo từng hồ sơ.<br>- Hoàn tiền (khi hồ sơ bị từ chối theo quy định) thực hiện riêng cho từng hồ sơ theo lệ phí của hồ sơ đó. |
