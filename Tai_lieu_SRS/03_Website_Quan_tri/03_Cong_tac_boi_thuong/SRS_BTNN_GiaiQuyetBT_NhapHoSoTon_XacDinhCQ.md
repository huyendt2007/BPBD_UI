#### 4.3.3.38. Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường

<a id="xhst-muc-dich" name="xhst-muc-dich"></a>

##### 4.3.3.38.1. Mục đích

\- Cho phép người dùng nhập vào hệ thống hồ sơ yêu cầu xác định cơ quan giải quyết bồi thường đã giải quyết trên giấy, gọi là hồ sơ tồn. Người dùng chỉ nhập các bước đã làm xong trên giấy.

\- Tài liệu chỉ mô tả phần bổ sung cho [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md).

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Xác định cơ quan giải quyết bồi thường - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-xac-dinh-cqgqbt).

*b. Điều kiện thực hiện*

- Người dùng truy cập menu `Xác định cơ quan giải quyết bồi thường` trên Website quản trị.

- Người dùng được phân quyền thực hiện tính năng.

---

<a id="xhst-mh01" name="xhst-mh01"></a>

##### 4.3.3.38.2. MH01 - Màn hình Danh sách yêu cầu xác định cơ quan giải quyết bồi thường (phần bổ sung)

###### 4.3.3.38.2.1. Màn hình

![MH01 - Màn hình Danh sách yêu cầu xác định cơ quan giải quyết bồi thường - ô lọc Hồ sơ tồn, nút Nhập hồ sơ tồn](images/XHST_MH01_DS_Ho_so_ton.png)

###### 4.3.3.38.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường khác | - | - | - | Giữ nguyên như [MH01 - Màn hình Danh sách yêu cầu xác định cơ quan giải quyết bồi thường - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md). |
| Hồ sơ tồn | Enum(String(10)) | Không | `Tất cả` | Control UI: Combobox.<br>- Ô nằm ở hàng riêng, cuối khối bộ lọc.<br>- Gồm:<br>+ `Tất cả`<br>+ `Có`: chỉ hồ sơ tồn.<br>+ `Không`: chỉ hồ sơ tạo trên hệ thống. |
| Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hồ sơ tồn: ngay dưới mã có dòng chữ nhỏ `Hồ sơ tồn`.<br>- Rê chuột lên dòng chữ: hiển thị Tooltip `Hồ sơ đã giải quyết trên giấy, nhập vào hệ thống`. |

###### 4.3.3.38.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Nhập hồ sơ tồn | Button | - Nút nằm phía trên bảng danh sách, căn phải.<br>- Chỉ hiển thị với người dùng được phân quyền thực hiện tính năng.<br>- Hồ sơ tạo bằng nút này là hồ sơ tồn, không qua [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md) và không qua phân công.<br>- Hệ thống mở [MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-mh02). |
| 2 | Tìm kiếm | Button | - Hệ thống áp dụng thêm điều kiện của ô `Hồ sơ tồn`.<br>- Các trường hợp kiểm tra khác giữ nguyên như MH01. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa ô `Hồ sơ tồn` về `Tất cả` cùng các ô lọc khác của MH01. |
| 4 | Click dòng hồ sơ tồn | Row click | Hệ thống mở [MH03 - Màn hình Xem chi tiết hồ sơ tồn - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-mh03). |

---

<a id="xhst-mh02" name="xhst-mh02"></a>

##### 4.3.3.38.3. MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường

###### 4.3.3.38.3.1. Màn hình

![MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - khối Trạng thái hiện tại của hồ sơ, Thông tin chung khi Nguồn hồ sơ là Dịch vụ công](images/XHST_MH02_Trang_thai_hien_tai.png)

![MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - khối Yêu cầu bổ sung hồ sơ](images/XHST_MH02_Yeu_cau_bo_sung.png)

![MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - khối Kết quả xác định cơ quan giải quyết bồi thường](images/XHST_MH02_Ket_qua_XDCQ.png)

###### 4.3.3.38.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường khác | - | - | - | Giữ nguyên như [MH02 - Màn hình Tiếp nhận/Cập nhật xác định cơ quan giải quyết bồi thường - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md).<br>- Không có trường `Trạng thái hồ sơ` và các khối `LÝ DO BỊ TRẢ LẠI`, `THÔNG TIN YÊU CẦU BỔ SUNG`.<br>- Chế độ nhập mới: các trường để trống, trừ trường có giá trị mặc định. |
| Tiêu đề màn hình | String(255) | - | Theo chế độ | Control UI: Heading text.<br>- Nhập mới: `NHẬP HỒ SƠ TỒN XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG`.<br>- Cập nhật: `CẬP NHẬT HỒ SƠ TỒN XÁC ĐỊNH CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG`. |
| **Khối Trạng thái hiện tại của hồ sơ** | - | - | - | Control UI: Section.<br>- Nằm ngay dưới tiêu đề màn hình, trên khối `THÔNG TIN CHUNG`.<br>- Tiêu đề khối: `TRẠNG THÁI HIỆN TẠI CỦA HỒ SƠ`. |
| Thông tin hướng dẫn | - | - | - | Control UI: Alert (thông tin).<br>- Nằm đầu khối.<br>- Nội dung: `Nhập hồ sơ đã giải quyết trên giấy. Chỉ nhập các bước đã làm xong; bước hiện tại và các bước sau xử lý trên hệ thống như hồ sơ thường. Hồ sơ tồn không trình, không ký duyệt; khi lưu, hồ sơ vào thẳng trạng thái đã chọn.` |
| <a id="xhst-trang-thai" name="xhst-trang-thai"></a>Trạng thái Xác định CQGQBT hiện tại | Enum(String(50)) | Có | Trống | Control UI: Combobox.<br>- Placeholder: `-- Chọn trạng thái --`.<br>- Gồm, kèm khối bước phải nhập:<br>+ `Xác minh CQGQBT`: không có khối bước.<br>+ `Yêu cầu bổ sung`: khối Yêu cầu bổ sung hồ sơ.<br>+ `Không thụ lý`: khối Không thụ lý.<br>+ `Đã chuyển CQGQBT`: khối Kết quả xác định cơ quan giải quyết bồi thường.<br>- Không có `Chờ tiếp nhận`, `Chờ duyệt`, `Bị trả lại`.<br>- Nguồn: [Danh sách trạng thái - Bảng chuyển trạng thái BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/06_Bang_chuyen_trang_thai_BTNN.md). |
| Ngày tiếp nhận | Date | Có | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Không chọn được ngày lớn hơn ngày hiện tại.<br>- Lưu làm `Ngày tiếp nhận` của hồ sơ. |
| Nguồn hồ sơ | Enum(String(50)) | Có | `Tiếp nhận mới` | Control UI: Combobox.<br>- Nằm đầu khối `THÔNG TIN CHUNG`, trước ô `Hình thức tiếp nhận`.<br>- Gồm:<br>+ `Tiếp nhận mới`<br>+ `Dịch vụ công`<br>+ `Chuyển CQGQBT`<br>- Lưu nguồn gốc thật của hồ sơ giấy, độc lập với thuộc tính `Hồ sơ tồn`. |
| Hình thức tiếp nhận | Enum(String(50)) | Có | `Trực tiếp` | Control UI: Combobox.<br>- `Nguồn hồ sơ` là `Dịch vụ công`: giá trị `Dịch vụ công`, khóa ô.<br>- `Nguồn hồ sơ` khác: gồm `Trực tiếp`, `Qua dịch vụ bưu chính`.<br>- Đổi `Nguồn hồ sơ` từ `Dịch vụ công` sang giá trị khác: ô về `Trực tiếp` và mở khóa. |
| Số hồ sơ trên giấy | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số hồ sơ trên giấy`.<br>- Nằm ngay dưới ô `Nguồn hồ sơ`. |
| Mã hồ sơ DVC | String(100) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã hồ sơ DVC (nếu có)`.<br>- Nằm ngay sau ô `Số hồ sơ trên giấy`.<br>- Chỉ hiển thị khi `Nguồn hồ sơ` là `Dịch vụ công`.<br>- Đổi `Nguồn hồ sơ` sang giá trị khác: ẩn ô và xóa mã đã nhập.<br>- Thay cho ô Read-only `Mã hồ sơ DVC` của MH02 Tiếp nhận/Cập nhật. |
| Khối Văn bản làm căn cứ yêu cầu bồi thường | - | Có | - | Control UI: Data grid.<br>- Khối `VĂN BẢN LÀM CĂN CỨ YÊU CẦU BỒI THƯỜNG` của MH02 Tiếp nhận/Cập nhật.<br>- Phải có tối thiểu 01 dòng có tệp. |
| **Khối Các bước đã giải quyết trên hồ sơ giấy** | - | - | - | Control UI: Section.<br>- Nằm cuối form, ngay trên thanh nút.<br>- Tiêu đề khối: `CÁC BƯỚC ĐÃ GIẢI QUYẾT TRÊN HỒ SƠ GIẤY`.<br>- Đầu khối là Alert (thông tin):<br>+ Chưa chọn trạng thái: `Chọn Trạng thái Xác định CQGQBT hiện tại để hiển thị các bước cần nhập.`<br>+ Đã chọn trạng thái: trạng thái của hồ sơ khi lưu và bước xử lý tiếp trên hệ thống.<br>- Bước xử lý tiếp:<br>+ `Xác minh CQGQBT`: `Tham mưu kết quả`.<br>+ `Yêu cầu bổ sung`: `Bổ sung hồ sơ` khi nhận hồ sơ bổ sung.<br>+ `Không thụ lý`, `Đã chuyển CQGQBT`: không có bước tiếp theo.<br>- Các khối bước được đánh số từ 1. |
| Khối Yêu cầu bổ sung hồ sơ | - | - | - | Control UI: Section.<br>- Chỉ hiển thị khi trạng thái là `Yêu cầu bổ sung`.<br>- `Nội dung yêu cầu bổ sung`: Textarea, bắt buộc.<br>- Văn bản `Văn bản yêu cầu bổ sung hồ sơ`, nhập theo [Văn bản đã ban hành trên giấy - MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-van-ban). |
| Khối Không thụ lý | - | - | - | Control UI: Section.<br>- Chỉ hiển thị khi trạng thái là `Không thụ lý`.<br>- `Lý do không thụ lý`: Textarea, bắt buộc.<br>- Văn bản `Thông báo không thụ lý hồ sơ`, nhập theo [Văn bản đã ban hành trên giấy - MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-van-ban). |
| Khối Kết quả xác định cơ quan giải quyết bồi thường | - | - | - | Control UI: Section.<br>- Chỉ hiển thị khi trạng thái là `Đã chuyển CQGQBT`.<br>- `Căn cứ pháp lý xác định thẩm quyền`: Input text, bắt buộc.<br>- `Cơ quan giải quyết bồi thường`: Tree-Select, bắt buộc, giống ô cùng tên tại MH03 Tham mưu kết quả xác định cơ quan giải quyết bồi thường.<br>- `Nhận định lý do xác định cơ quan giải quyết bồi thường`: Textarea, bắt buộc.<br>- Văn bản `Văn bản kết quả xác định cơ quan giải quyết bồi thường`, nhập theo [Văn bản đã ban hành trên giấy - MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-van-ban). |
| <a id="xhst-van-ban" name="xhst-van-ban"></a>**Văn bản đã ban hành trên giấy** | - | - | - | Control UI: Section.<br>- Mỗi khối bước có 01 văn bản, gồm 04 trường bên dưới. |
| Số văn bản | String | Không | Trống | Control UI: Input text. |
| Ngày văn bản | Date | Không | Trống | Control UI: Datepicker.<br>- Không chọn được ngày lớn hơn ngày hiện tại. |
| Người ký | String | Không | Trống | Control UI: Input text. |
| Bảng Tài liệu đính kèm | List(Object) | Có | Dòng 1 ghi sẵn tên văn bản | Control UI: Data grid.<br>- Cột:<br>+ `STT`<br>+ `Tên tài liệu, văn bản`<br>+ `File đính kèm`<br>+ `Thao tác`<br>- Dòng 1 có nhãn `Bắt buộc`, nhận 01 tệp `.pdf`.<br>- Dòng thêm bằng nút `Thêm tài liệu`, không bắt buộc. |

<a id="xhst-mh02-chuc-nang" name="xhst-mh02-chuc-nang"></a>

###### 4.3.3.38.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tải file | Button | Hệ thống tải tệp vào dòng của bảng Tài liệu đính kèm và hiển thị tên tệp dưới nút. |
| 2 | Thêm tài liệu | Button | Hệ thống thêm 01 dòng trống vào cuối bảng Tài liệu đính kèm của khối. |
| 3 | Hủy bỏ | Button | - Thanh nút cuối màn hình (`Hủy bỏ`, `Lưu hồ sơ tồn`) luôn cố định dưới màn hình khi cuộn form, cả ở chế độ cập nhật.<br>- Hệ thống đóng màn hình, không lưu dữ liệu và quay về [MH01 - Màn hình Danh sách yêu cầu xác định cơ quan giải quyết bồi thường (phần bổ sung) - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-mh01). |
| 4 | Lưu hồ sơ tồn | Button | Khi người dùng click nút, ở chế độ nhập mới hoặc cập nhật, Hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (trường bắt buộc của MH02 Tiếp nhận/Cập nhật, `Trạng thái Xác định CQGQBT hiện tại`, `Ngày tiếp nhận`, `Nguồn hồ sơ`, `Hình thức tiếp nhận` và trường bắt buộc của khối bước đang hiển thị: `Nội dung yêu cầu bổ sung`, `Lý do không thụ lý`, `Căn cứ pháp lý xác định thẩm quyền`, `Cơ quan giải quyết bồi thường`, `Nhận định lý do xác định cơ quan giải quyết bồi thường`): Hệ thống tô viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô lỗi, focus vào ô lỗi đầu tiên và không lưu hồ sơ. |
|  |  |  | **TH2 - Thiếu tệp ở dòng bắt buộc**: Dòng có nhãn `Bắt buộc` của bảng Tài liệu đính kèm chưa có tệp. Hệ thống tô viền đỏ nút `Tải file` của dòng, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới nút và không lưu hồ sơ. |
|  |  |  | **TH3 - Thiếu văn bản làm căn cứ**: Khối Văn bản làm căn cứ yêu cầu bồi thường không có dòng nào có tệp. Hệ thống hiển thị dưới bảng dạng Inline `Vui lòng nhập tối thiểu 01 văn bản làm căn cứ có tệp đính kèm.` và không lưu hồ sơ. |
| <a id="xhst-ngay" name="xhst-ngay"></a> |  |  | **TH4 - Ngày tiếp nhận lớn hơn ngày hiện tại**: Hệ thống tô viền đỏ ô `Ngày tiếp nhận`, hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô, focus vào ô lỗi và không lưu hồ sơ. |
|  |  |  | **TH5 - Ngày văn bản nhỏ hơn Ngày tiếp nhận**: Chỉ kiểm tra khi `Ngày văn bản` của văn bản đã ban hành trên giấy có giá trị. Hệ thống tô viền đỏ ô `Ngày văn bản`, hiển thị dưới ô dạng Inline `Ngày văn bản không được nhỏ hơn Ngày tiếp nhận.`, focus vào ô lỗi và không lưu hồ sơ. |
|  |  |  | **TH6 - Dữ liệu sai định dạng** (`Số điện thoại`, `Ngày sinh`, tệp sai định dạng hoặc quá dung lượng): Hệ thống kiểm tra như MH02 Tiếp nhận/Cập nhật và không lưu hồ sơ. |
| <a id="xhst-ho-so-ton" name="xhst-ho-so-ton"></a><a id="xhst-khong-chuyen" name="xhst-khong-chuyen"></a><a id="xhst-sau-luu" name="xhst-sau-luu"></a> |  |  | **TH Hợp lệ - Nhập mới**: Hệ thống thực hiện:<br>- Lưu hồ sơ với thuộc tính `Hồ sơ tồn` = Có, trạng thái đã chọn và khối bước đã nhập. Thuộc tính `Hồ sơ tồn` không đổi trong suốt vòng đời hồ sơ.<br>- Cấp `Mã hồ sơ` dạng `XD-[năm]-[số thứ tự]` và `Mã vụ việc` mới như hồ sơ tạo trên hệ thống.<br>- Đơn vị xử lý là đơn vị gốc của người nhập. Người nhập là cán bộ chủ trì của hồ sơ.<br>- Lưu văn bản đã ban hành trên giấy như văn bản `Ký ngoài` của hồ sơ thường.<br>- Không trình Lãnh đạo, không ký duyệt.<br>- Không gửi kết quả về Dịch vụ công quốc gia ở mọi bước, gồm khi lưu và các bước làm sau trên hệ thống, kể cả khi hồ sơ có `Mã hồ sơ DVC`.<br>- Trạng thái `Đã chuyển CQGQBT`: chỉ ghi nhận Kết quả xác định cơ quan giải quyết bồi thường. Hệ thống không chuyển hồ sơ cho cơ quan nào và không tạo hồ sơ tại menu `Giải quyết yêu cầu bồi thường`. Cơ quan đã xác định tự nhập hồ sơ tồn của mình theo [Nhập hồ sơ tồn - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_NhapHoSoTon.md) khi cần theo dõi trên hệ thống.<br>- Ghi dòng đầu của Lịch sử xử lý là `Nhập hồ sơ tồn`, kèm người nhập, thời điểm nhập, ngày tiếp nhận và trạng thái đã chọn.<br>- Đóng màn hình, hiển thị [MSG-SUC-BTNN-HST-001] dạng Toast và tải lại MH01 ở tab của trạng thái đã chọn:<br>+ `Xác minh CQGQBT`, `Yêu cầu bổ sung`: tab `Chờ xử lý`.<br>+ `Không thụ lý`, `Đã chuyển CQGQBT`: tab `Đã xử lý`. |
|  |  |  | **TH Hợp lệ - Cập nhật** (mở từ nút `Cập nhật hồ sơ tồn` tại [Cập nhật hồ sơ tồn - MH03 - Màn hình Xem chi tiết hồ sơ tồn - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-sua-xoa)): Hệ thống xử lý như TH Hợp lệ - Nhập mới, trừ:<br>- Ghi lại hồ sơ đã có, không cấp `Mã hồ sơ`, `Mã vụ việc` mới.<br>- Giữ người nhập và ngày nhập.<br>- Ghi lại dữ liệu theo trạng thái mới, bỏ dữ liệu của trạng thái cũ.<br>- Ghi Lịch sử xử lý `Cập nhật hồ sơ tồn`. |

---

<a id="xhst-mh03" name="xhst-mh03"></a>

##### 4.3.3.38.4. MH03 - Màn hình Xem chi tiết hồ sơ tồn

###### 4.3.3.38.4.1. Màn hình

![MH03 - Màn hình Xem chi tiết hồ sơ tồn xác định cơ quan giải quyết bồi thường](images/XHST_MH03_Chi_tiet_ho_so_ton.png)

![Popup Xác nhận xóa - nút Xóa hồ sơ tồn tại MH03 - Màn hình Xem chi tiết hồ sơ tồn](images/XHST_MH03_Popup_Xac_nhan_xoa_ho_so_ton.png)

###### 4.3.3.38.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường khác | - | - | - | Giữ nguyên như [MH04 - Màn hình Chi tiết yêu cầu xác định cơ quan giải quyết bồi thường - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md). |
| Thông tin hồ sơ tồn | - | - | - | Control UI: Alert (thông tin).<br>- Nằm ngay dưới tiêu đề màn hình.<br>- Nội dung: `Hồ sơ tồn: hồ sơ đã giải quyết trên giấy, nhập vào hệ thống ngày [Ngày nhập] bởi [Người nhập], số hồ sơ trên giấy [Số hồ sơ trên giấy]. Các bước đã làm trên giấy được nhập khi tạo hồ sơ; bước hiện tại và các bước sau xử lý như hồ sơ thường.`<br>- Cụm `, số hồ sơ trên giấy [Số hồ sơ trên giấy]` chỉ có khi hồ sơ có `Số hồ sơ trên giấy`. |
| Các khối đã nhập | - | - | Theo bản ghi | Control UI: Section (Read-only).<br>- Hiển thị như khối đã hoàn thành.<br>- Văn bản đã ban hành trên giấy hiển thị như văn bản `Ký ngoài` của hồ sơ thường.<br>- Hồ sơ `Đã chuyển CQGQBT` không có khối `KẾT QUẢ CHUYỂN CƠ QUAN GIẢI QUYẾT BỒI THƯỜNG`. |

###### 4.3.3.38.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thao tác của hồ sơ | Button | - Hệ thống hiển thị các nút thao tác theo trạng thái hiện tại của hồ sơ, giống MH04 Chi tiết yêu cầu xác định cơ quan giải quyết bồi thường.<br>- Các thao tác áp dụng quy tắc của hồ sơ thường, trừ gửi kết quả về Dịch vụ công quốc gia, theo [Lưu hồ sơ tồn - MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-ho-so-ton). |
| 2 | <a id="xhst-sua-xoa" name="xhst-sua-xoa"></a>Cập nhật hồ sơ tồn | Button | - Nằm trên thanh nút, ngay trước nút `Xóa hồ sơ tồn`; icon `fa-pen-to-square`.<br>- Thứ tự các nút: `Cập nhật hồ sơ tồn`, `Xóa hồ sơ tồn`, `Đóng`.<br>- Không hiển thị trên lưới danh sách.<br>- Chỉ hiển thị khi đủ 02 điều kiện, ở mọi trạng thái, kể cả `Đã chuyển CQGQBT`:<br>+ Hồ sơ chưa có thao tác nào sau khi nhập: Lịch sử xử lý chỉ có các dòng ghi khi nhập hoặc cập nhật hồ sơ tồn, trạng thái giữ nguyên như lúc lưu.<br>+ Người dùng là người đã nhập hồ sơ tồn.<br>- Hồ sơ đã có thao tác tiếp theo trên hệ thống: không hiển thị nút; thông tin hồ sơ được cập nhật như hồ sơ thường.<br>- Hệ thống mở [MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](#xhst-mh02) ở chế độ cập nhật, điền sẵn toàn bộ dữ liệu đã lưu, gồm khối Trạng thái hiện tại, khối bước, văn bản và tài liệu đính kèm.<br>- Mọi trường được phép chỉnh sửa, kể cả trạng thái. |
| 3 | Xóa hồ sơ tồn | Button | - Nằm trên thanh nút, ngay sau nút `Cập nhật hồ sơ tồn`, ngay trước nút `Đóng`; icon `fa-trash`.<br>- Cùng điều kiện hiển thị với nút `Cập nhật hồ sơ tồn`; không hiển thị trên lưới danh sách.<br>- Hệ thống hiển thị Popup xác nhận `Bạn có chắc chắn muốn xóa hồ sơ tồn [Mã hồ sơ]? Hồ sơ đã xóa không khôi phục được.`.<br>- Người dùng chọn `Đồng ý`: Hệ thống xóa hồ sơ, tải lại MH01 và hiển thị Toast `Đã xóa hồ sơ tồn [Mã hồ sơ].`. |
