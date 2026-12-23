#### 4.3.3.6. UC438-442 - Quản lý công tác Phục hồi danh dự

##### 4.3.3.6.1. Mục đích

- Cho phép cán bộ chuyên viên thụ lý, lãnh đạo cơ quan giải quyết bồi thường quản lý toàn diện công tác phục hồi danh dự cho người bị thiệt hại theo quy định tại các Điều 56, 57, 58, 59 của Luật Trách nhiệm bồi thường của Nhà nước năm 2017 và Thông tư số 08/2019/TT-BTP.

- Vụ việc Phục hồi danh dự là hồ sơ độc lập có mã định dạng `PHDD-yyyy-xxx`, được khởi tạo từ chức năng "Tạo yêu cầu" trên menu Phục hồi danh dự hoặc được tự động tách ra từ yêu cầu bồi thường có loại yêu cầu "Yêu cầu cả hai (Bồi thường tiền & Phục hồi danh dự)".

- Hồ sơ Phục hồi danh dự chỉ liên kết với vụ việc Bồi thường tiền (mã `BT-yyyy-xxx`) qua trường "Vụ việc liên quan"; toàn bộ căn cứ, tiến trình thực hiện và trạng thái giải quyết của hai vụ việc diễn ra hoàn toàn độc lập với nhau. [MH03 - Màn hình Xem chi tiết vụ việc Phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh03) tuyệt đối không hiển thị các thông tin liên quan đến tiền bồi thường (thiệt hại, thương lượng tiền, quyết định bồi thường, chi trả tiền hay kinh phí).

- Cung cấp danh sách vụ việc chia thành 02 Tab nghiệp vụ chuyên biệt:
  - **[Tab Vụ việc chờ xử lý - MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01)**: Quản lý các hồ sơ đang trong tiến trình phục hồi danh dự (trạng thái: `Chờ thông báo`, `Chờ phản hồi`, `Chờ thực hiện`, `Tạm hoãn`).
  - **[Tab Vụ việc đã xử lý - MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01)**: Quản lý các hồ sơ đã kết thúc tiến trình phục hồi danh dự (trạng thái: `Hoàn thành`, `Từ chối`).

- Cung cấp chức năng "Tạo yêu cầu" (dưới dạng màn hình trang nhập liệu toàn trang - Page) cho phép tiếp nhận trực tiếp hồ sơ với trường "Loại yêu cầu giải quyết bồi thường" chỉ gồm 02 lựa chọn: `Chỉ yêu cầu phục hồi danh dự` (mặc định) và `Yêu cầu cả hai (Bồi thường tiền & Phục hồi danh dự)`. Form tiếp nhận yêu cầu không có nút "Lưu nháp", chỉ có nút "Hủy bỏ" và "Trình duyệt".

- Cung cấp chức năng "Cập nhật tiến trình phục hồi danh dự" gồm 04 bước chuẩn hóa theo luật định:
  - **Bước 1**: Ban hành Thông báo tổ chức phục hồi danh dự (Điều 57).
  - **Bước 2**: Ghi nhận ý kiến phản hồi của người yêu cầu / người bị thiệt hại (Đồng ý, Đề nghị chưa thực hiện, Từ chối hoặc Không có ý kiến).
  - **Bước 3**: Tổ chức thực hiện phục hồi danh dự (Điều 58 - Trực tiếp xin lỗi và cải chính công khai; Điều 59 - Đăng báo xin lỗi công khai 03 số liên tiếp).
  - **Bước 4**: Hoàn thành tổ chức thực hiện phục hồi danh dự (Xác nhận hoàn thành, lưu trữ hồ sơ và chuyển trạng thái).

*a. Phân quyền*

- Quyền truy cập và quyền thao tác của người dùng theo [Giải quyết yêu cầu bồi thường - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-giai-quyet-ycbt).
- Cán bộ được phân công thụ lý có quyền tạo yêu cầu mới, cập nhật tiến trình 04 bước và xác nhận hoàn thành thực hiện.
- Các cán bộ khác chỉ có quyền xem chi tiết hồ sơ trong phạm vi đơn vị.

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập thành công vào Website Quản trị bằng tài khoản cán bộ hợp lệ và truy cập menu **"Phục hồi danh dự"** (thuộc phân hệ "Bồi thường nhà nước").
- Dữ liệu danh sách được truy xuất từ cơ sở dữ liệu các hồ sơ vụ việc có yêu cầu phục hồi danh dự (`PHDD-yyyy-xxx` hoặc `BT-yyyy-xxx` có yêu cầu phục hồi danh dự chưa tách).

*c. Quy tắc chung*

**Bảng ánh xạ Business Rule và MessageList**

| STT | Mã thông báo | Loại thông báo | Nội dung thông báo hiển thị | Ghi chú & Điều kiện kích hoạt |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `[BR-VAL-001]` | Quy tắc nghiệp vụ | Kiểm tra bắt buộc nhập dữ liệu | Áp dụng khi người dùng bỏ trống các trường thông tin bắt buộc trên màn hình. |
| 2 | `[BR-VAL-007]` | Quy tắc nghiệp vụ | Kiểm tra khoảng ngày hợp lệ | Áp dụng khi chọn `Từ ngày` lớn hơn `Đến ngày`. |
| 3 | `[MSG-ERR-FILE-006]` | Lỗi (Inline) | "Dung lượng tệp tin [Tên tệp] vượt quá 50MB. Vui lòng kiểm tra lại." | Áp dụng khi tải lên tệp vượt quá 50MB tại bảng `Văn bản làm căn cứ yêu cầu bồi thường`, `Tài liệu đính kèm`. |
| 4 | `[BR-EXP-040]` | Quy tắc nghiệp vụ | Quy chuẩn xuất dữ liệu Excel | Áp dụng khi bấm nút "Kết xuất Excel". |
| 5 | `[MSG-ERR-VAL-001]` | Lỗi (Inline Red) | "Đây là trường bắt buộc" | Hiển thị chữ đỏ ngay dưới ô nhập bị bỏ trống, tô viền đỏ ô lỗi và tự động focus con trỏ. |
| 6 | `[MSG-ERR-VAL-007]` | Lỗi (Toast) | "Từ ngày không được lớn hơn Đến ngày" | Thông báo khi nhập khoảng ngày tìm kiếm không hợp lệ. |
| 7 | `[MSG-INF-SYS-001]` | Thông tin (Inline Table) | "Không tìm thấy dữ liệu phù hợp với điều kiện tìm kiếm." | Hiển thị 01 dòng căn giữa bảng dữ liệu khi không có bản ghi nào thỏa mãn điều kiện tìm kiếm. |
| 8 | `[MSG-WRN-SYS-001]` | Cảnh báo (Toast) | "Không có dữ liệu để xuất Excel." | Thông báo khi click Kết xuất Excel nhưng bảng danh sách rỗng. |
| 9 | `[MSG-CFM-SYS-001]` | Xác nhận (Custom Modal) | "Bạn có chắc chắn muốn xóa tệp đính kèm này?" | Hộp thoại xác nhận tùy chỉnh khi người dùng bấm xóa tệp đính kèm. |
| 10 | `[MSG-CFM-BTNN-PHDD-001]` | Xác nhận (Custom Modal) | "Bạn có chắc chắn muốn xác nhận hoàn thành tổ chức thực hiện phục hồi danh dự cho vụ việc này? Sau khi hoàn thành, vụ việc sẽ chuyển sang Tab Vụ việc đã xử lý." | Hộp thoại xác nhận tùy chỉnh khi cán bộ bấm nút Xác nhận hoàn thành thực hiện tại Bước 4. |
| 11 | `[MSG-SUC-BTNN-PHDD-008]` | Thành công (Toast) | "Đã tiếp nhận và trình duyệt yêu cầu phục hồi danh dự thành công!" | Thông báo sau khi tạo mới yêu cầu phục hồi danh dự tại [MH02 - Màn hình Tiếp nhận yêu cầu phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh02). |
| 12 | `[MSG-SUC-BTNN-PHDD-002]` | Thành công (Toast) | "Đã xóa bộ lọc tìm kiếm!" | Thông báo sau khi bấm nút Xóa bộ lọc tại [MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01). |
| 13 | `[MSG-SUC-BTNN-PHDD-003]` | Thành công (Toast) | "Kết xuất tệp Excel thành công" | Thông báo khi tải xuống tệp Excel danh sách. |
| 14 | `[MSG-SUC-BTNN-PHDD-004]` | Thành công (Toast) | "Đã lưu thông báo tổ chức phục hồi danh dự thành công!" | Thông báo sau khi lưu thông tin văn bản thông báo tại Bước 1. |
| 15 | `[MSG-SUC-BTNN-PHDD-005]` | Thành công (Toast) | "Đã lưu ý kiến phản hồi của người yêu cầu thành công!" | Thông báo sau khi lưu ý kiến phản hồi tại Bước 2. |
| 16 | `[MSG-SUC-BTNN-PHDD-006]` | Thành công (Toast) | "Đã lưu kết quả thực hiện phục hồi danh dự thành công!" | Thông báo sau khi lưu kết quả tổ chức tại Bước 3. |
| 17 | `[MSG-SUC-BTNN-PHDD-007]` | Thành công (Toast) | "Đã hoàn thành tổ chức thực hiện phục hồi danh dự!" | Thông báo sau khi xác nhận hoàn thành thực hiện tại Bước 4. |

---

<a id="phdd-mh01"></a>
##### 4.3.3.6.2. MH01 - Màn hình Danh sách vụ việc phục hồi danh dự

###### 4.3.3.6.2.1. Màn hình

![Danh sách vụ việc phục hồi danh dự](images/UC438_MH01_Danh_sach_phuc_hoi_danh_du.png)

###### 4.3.3.6.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tab Vụ việc chờ xử lý | Tab | Không | Active | Control UI: Tab điều hướng.<br>- Hiển thị số lượng hồ sơ đang trong quá trình thực hiện phục hồi danh dự.<br>- Khi click: Tải danh sách hồ sơ thuộc Tab Chờ xử lý. |
| Tab Vụ việc đã xử lý | Tab | Không | Inactive | Control UI: Tab điều hướng.<br>- Không hiển thị badge số lượng.<br>- Khi click: Tải danh sách hồ sơ thuộc Tab Đã xử lý. |
| Mã vụ việc | String(50) | Không | Trống | Control UI: Input text.<br>- Nhập mã vụ việc Phục hồi danh dự (`PHDD-yyyy-xxx`) hoặc mã vụ việc Bồi thường tiền liên quan (`BT-yyyy-xxx`) để tìm kiếm gần đúng, tự động loại bỏ khoảng trắng hai đầu. |
| Người bị thiệt hại | String(255) | Không | Trống | Control UI: Input text.<br>- Nhập họ tên người bị thiệt hại / người yêu cầu để tìm kiếm gần đúng, không phân biệt chữ hoa chữ thường. |
| Cơ quan giải quyết bồi thường | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox / Input có gợi ý datalist.<br>- Chọn hoặc nhập cơ quan giải quyết bồi thường.<br>- Giá trị UI gồm:<br>+ Tất cả<br>+ Sở Tư pháp Hà Nội<br>+ Tòa án nhân dân TP. Hà Nội<br>+ Sở Tư pháp Hải Phòng<br>+ Cục Thi hành án dân sự Hà Nội<br>+ Viện kiểm sát nhân dân Tối cao<br>+ Tòa án nhân dân Quận Đống Đa |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Phụ thuộc vào Tab đang chọn:<br>- Khi đang ở Tab "Vụ việc chờ xử lý", danh sách trạng thái gồm:<br>+ Tất cả<br>+ Chờ thông báo<br>+ Chờ phản hồi<br>+ Chờ thực hiện<br>+ Tạm hoãn<br>- Khi đang ở Tab "Vụ việc đã xử lý", danh sách trạng thái gồm:<br>+ Tất cả<br>+ Hoàn thành<br>+ Từ chối |
| Hình thức phục hồi danh dự | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Giá trị UI gồm:<br>+ Tất cả<br>+ Trực tiếp xin lỗi<br>+ Đăng báo xin lỗi<br>+ Cả hai hình thức |
| Thời điểm cập nhật: Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Định dạng `dd/mm/yyyy`.<br>- Lọc các hồ sơ có ngày cập nhật lớn hơn hoặc bằng giá trị chọn. |
| Thời điểm cập nhật: Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Lọc các hồ sơ có ngày cập nhật nhỏ hơn hoặc bằng giá trị chọn. |
| Bảng danh sách vụ việc phục hồi danh dự | List(Object) | Không | - | Control UI: Data grid.<br>- Hiển thị kết quả theo tab đang chọn và điều kiện lọc.<br>- Sắp xếp mặc định: Cột "Ngày cập nhật" giảm dần.<br>- Trường hợp không có dữ liệu: Hiển thị 01 dòng căn giữa bảng với thông báo [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Tự tăng | Cột bảng (chỉ đọc): Số thứ tự tăng dần của bản ghi. |
| Mã vụ việc | String(50) | Không | Theo hồ sơ | Cột bảng (chỉ đọc): Mã định dạng `PHDD-yyyy-xxx`. Hỗ trợ sắp xếp động. |
| Vụ việc BT liên quan | String(50) | Không | Theo hồ sơ | Cột bảng (chỉ đọc): Mã vụ việc Bồi thường tiền liên kết (`BT-yyyy-xxx`). Nếu không có liên kết thì hiển thị `--`. Dạng liên kết, click để mở xem chi tiết vụ việc bồi thường tiền liên quan. |
| Người bị thiệt hại | String(255) | Không | Theo hồ sơ | Cột bảng (chỉ đọc): Họ và tên người bị thiệt hại. Hỗ trợ sắp xếp động. |
| Cơ quan giải quyết bồi thường | String(255) | Không | Theo hồ sơ | Cột bảng (chỉ đọc): Tên cơ quan thụ lý giải quyết bồi thường. |
| Hình thức | Enum(String(50)) | Không | Theo hồ sơ | Cột bảng (chỉ đọc): Hình thức phục hồi danh dự gồm:<br>+ Trực tiếp xin lỗi<br>+ Đăng báo xin lỗi<br>+ Cả hai hình thức |
| Trạng thái | Enum(String(50)) | Không | Theo hồ sơ | Cột bảng (chỉ đọc): Theo dữ liệu bản ghi. |
| Thời hạn thực hiện | String(100) | Không | Theo hồ sơ | Cột bảng (chỉ đọc): Hiển thị tình trạng thời hạn thực hiện của hồ sơ:<br>+ Còn hạn<br>+ Sắp hết hạn<br>+ Quá hạn<br>+ Đã hoàn thành |
| Ngày cập nhật | Date | Không | Theo hồ sơ | Cột bảng (chỉ đọc): Định dạng `dd/mm/yyyy`. Hỗ trợ sắp xếp động. |
| Thao tác | Action Buttons | Không | - | Control UI: Icon<br>+ Cập nhật tiến trình PHDD: chỉ cho phép thao tác khi vụ việc khác trạng thái `Hoàn thành`, `Từ chối`; trường hợp khác hiển thị mờ, tooltip "Vụ việc ở trạng thái này không thể cập nhật".<br>- Tab Vụ việc chờ xử lý: hiển thị thao tác `Cập nhật tiến trình PHDD`.<br>- Tab Vụ việc đã xử lý: không có thao tác, hiển thị `--`.<br>- Cột cố định bên phải lưới khi cuộn ngang. |

###### 4.3.3.6.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển Tab danh sách | Tab button | Khi click vào tab "Vụ việc chờ xử lý" hoặc "Vụ việc đã xử lý", hệ thống chuyển đổi tab đang chọn và lọc danh sách bản ghi theo trạng thái của tab tương ứng. |
| 2 | Tìm kiếm | Button | Khi người dùng click nút, hệ thống kiểm tra điều kiện dữ liệu và thực hiện tìm kiếm theo các trường hợp bên dưới:<br>- **TH1 - Khoảng ngày không hợp lệ**: Nếu `Thời điểm cập nhật: Từ ngày` lớn hơn `Thời điểm cập nhật: Đến ngày`, vi phạm [BR-VAL-007], hệ thống hiển thị [MSG-ERR-VAL-007] và không thực hiện tìm kiếm.<br>- **TH Hợp lệ (Có dữ liệu phù hợp)**: Hệ thống lọc và hiển thị danh sách các bản ghi thỏa mãn đồng thời các tiêu chí tìm kiếm/lọc đã nhập/chọn trên tab hiện tại lên bảng.<br>- **TH Không có dữ liệu trả về**: Bảng kết quả hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với thông báo [MSG-INF-SYS-001]. |
| 3 | Xóa bộ lọc | Button | Hệ thống xóa trắng các ô nhập `Mã vụ việc`, `Người bị thiệt hại`, đưa các dropdown `Cơ quan giải quyết bồi thường`, `Trạng thái`, `Hình thức phục hồi danh dự` về giá trị mặc định "Tất cả"; đặt lại `Thời điểm cập nhật: Từ ngày` về Trống, `Thời điểm cập nhật: Đến ngày` là ngày hiện tại; tải lại danh sách theo bộ lọc mặc định của tab hiện tại và hiển thị [MSG-SUC-BTNN-PHDD-002]. |
| 4 | Tạo yêu cầu | Button | Khi người dùng click nút, hệ thống điều hướng mở [MH02 - Màn hình Tiếp nhận yêu cầu phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh02) dạng màn hình toàn trang (Page), mặc định chọn sẵn loại yêu cầu `Chỉ yêu cầu phục hồi danh dự`. |
| 5 | Kết xuất Excel | Button | - Theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel): định dạng tệp, font chữ, căn lề, dòng tiêu đề, dòng thông tin, footer, ghi nhật ký.<br>- Danh sách rỗng: không kết xuất, hiển thị [MSG-WRN-SYS-001].<br>- Có dữ liệu: tải tệp `.xlsx` gồm toàn bộ hồ sơ của tab đang xem theo bộ lọc và sắp xếp hiện tại (không theo trang), hiển thị [MSG-SUC-BTNN-PHDD-003].<br>- Tên tệp: `yyyyMMdd_Phuc_hoi_danh_du.xlsx`.<br>- Dòng 1 (tiêu đề): `DANH SÁCH VỤ VIỆC PHỤC HỒI DANH DỰ`.<br>- Dòng 2 (thông tin): `Thời điểm cập nhật: Từ ngày [Từ ngày] đến ngày [Đến ngày]`; không nhập khoảng ngày: `Thời điểm xuất: dd/mm/yyyy HH:mm`.<br>- Cột xuất: theo lưới, bỏ cột `Thao tác`. |
| 6 | Sắp xếp cột | Header cột | Khi click vào tiêu đề các cột `Mã vụ việc`, `Người bị thiệt hại` hoặc `Ngày cập nhật`, hệ thống thực hiện đảo chiều sắp xếp tăng dần / giảm dần và cập nhật lại danh sách hiển thị. |
| 7 | Click vào dòng bản ghi (Row click) | Row action | Khi click vào bất kỳ vị trí nào trên một dòng bản ghi trong bảng (trừ các thao tác tại cột Thao tác và liên kết Vụ việc BT liên quan), hệ thống mở [MH03 - Màn hình Xem chi tiết vụ việc Phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh03) hiển thị toàn bộ thông tin chi tiết của vụ việc tương ứng. |
| 8 | Cập nhật tiến trình PHDD | Icon button | Chỉ cho phép thao tác khi vụ việc khác trạng thái `Hoàn thành`, `Từ chối`; trường hợp khác hiển thị mờ.<br>- Chỉ có tại Tab "Vụ việc chờ xử lý"; Tab "Vụ việc đã xử lý" hiển thị `--`.<br>- Mở [MH04 - Màn hình Cập nhật tiến trình phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh04) tại bước xử lý tiếp theo của hồ sơ. |
| 9 | Click Mã vụ việc BT liên quan | Link | Mở [màn hình Xem chi tiết của vụ việc Bồi thường tiền liên quan - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) (`BT-yyyy-xxx`) tại Module [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md). |

---

<a id="phdd-mh02"></a>
##### 4.3.3.6.3. MH02 - Màn hình Tiếp nhận yêu cầu phục hồi danh dự

###### 4.3.3.6.3.1. Màn hình

![Tiếp nhận yêu cầu phục hồi danh dự](images/UC438_MH02_Tao_yeu_cau_phuc_hoi_danh_du.png)

###### 4.3.3.6.3.2. Mô tả thông tin trên màn hình

Màn hình được thiết kế dưới dạng **Trang nhập liệu toàn trang (Page)**, có cấu trúc các khối thông tin đồng bộ với biểu mẫu tiếp nhận giải quyết bồi thường:

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `TIẾP NHẬN YÊU CẦU PHỤC HỒI DANH DỰ / BỒI THƯỜNG` | Control UI: Heading text (Read-only). |
| **THÔNG TIN TỔNG QUAN VỤ VIỆC** | Section | - | - | Control UI: Section header. |
| **Loại yêu cầu giải quyết bồi thường** | Enum(String(50)) | Có | `Chỉ yêu cầu phục hồi danh dự` | Control UI: Radio button.<br>Gồm:<br>+ `Chỉ yêu cầu phục hồi danh dự`<br>+ `Yêu cầu cả hai (Bồi thường tiền & Phục hồi danh dự)`<br>- Khi chọn `Chỉ yêu cầu phục hồi danh dự`: Mặc định chọn. Ẩn hoàn toàn khối nhập liệu thông tin bồi thường bằng tiền.<br>- Khi chọn `Yêu cầu cả hai (Bồi thường tiền & Phục hồi danh dự)`: Hiển thị thêm khối "Thông tin bồi thường thiệt hại bằng tiền" và cơ chế tự động tách, tạo đồng thời 02 hồ sơ liên kết. |
| Hình thức tiếp nhận | Enum(String(50)) | Có | `Trực tiếp` | Control UI: Combobox.<br>- Tham chiếu [Danh mục Hình thức tiếp nhận - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-25) [DM_25].<br>- Chỉ cho chọn `Trực tiếp`, `Qua dịch vụ bưu chính`. |
| Lĩnh vực phát sinh thiệt hại | Enum(String(100)) | Có | Trống | Control UI: Combobox.<br>Tham chiếu [Danh mục Lĩnh vực phát sinh thiệt hại - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-22) [DM_22]. |
| **THÔNG TIN NGƯỜI YÊU CẦU BỒI THƯỜNG** | Section | - | - | Khối thông tin nhân thân/tổ chức của người yêu cầu. |
| Họ và tên người yêu cầu bồi thường | String(100) | Có | Trống | Control UI: Input text. Áp dụng rule bắt buộc [BR-VAL-001]. |
| Tư cách người yêu cầu bồi thường | Enum(String(100)) | Có | `Người bị thiệt hại` | Control UI: Combobox.<br>- Tham chiếu [Danh mục Tư cách người yêu cầu bồi thường - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-26) [DM_26].<br>- Khi giá trị khác `Người bị thiệt hại`: hệ thống hiển thị khối `Thông tin người bị thiệt hại`; khi chọn lại `Người bị thiệt hại`: hệ thống ẩn khối này. |
| Giới tính | Enum(String(20)) | Có | `Nam` | Control UI: Radio button.<br>Tham chiếu [Danh mục Giới tính - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-23) [DM_23]. |
| Ngày tháng năm sinh | Date | Có | Trống | Control UI: Datepicker (`dd/mm/yyyy`). Áp dụng rule bắt buộc [BR-VAL-001] và rule ngày quá khứ [BR-VAL-008]. |
| Trạng thái người bị thiệt hại | Enum(String(50)) | Có | `Còn sống` | Control UI: Radio button.<br>- Danh sách giá trị theo [Danh mục Trạng thái của công dân - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-59) [DM_59]. |
| Số điện thoại liên hệ | String(20) | Có | Trống | Control UI: Input text. Áp dụng rule số điện thoại [BR-VAL-003]. |
| Địa chỉ Email | String(255) | Không | Trống | Control UI: Input text. Nếu có dữ liệu, áp dụng quy tắc Email [BR-VAL-002]. |
| Loại giấy tờ thân nhân | Enum(String(50)) | Có | `Căn cước công dân (CCCD)` | Control UI: Combobox. Tham chiếu [Danh mục Loại giấy tờ pháp lý/thân nhân - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-10) [DM_10]. |
| Số giấy tờ thân nhân | String(20) | Có | Trống | Control UI: Input text. Áp dụng rule bắt buộc [BR-VAL-001]. Nếu loại giấy tờ là CCCD, áp dụng rule [BR-VAL-004]. |
| Ngày cấp | Date | Có | Trống | Control UI: Datepicker (`dd/mm/yyyy`). Áp dụng rule ngày quá khứ [BR-VAL-008]. |
| Nơi cấp | String(255) | Có | Trống | Control UI: Input text. Áp dụng rule bắt buộc [BR-VAL-001]. |
| Quốc gia | Enum(String(100)) | Có | `Việt Nam` | Control UI: Combobox. Tham chiếu [Danh mục Quốc tịch / Quốc gia - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-09) [DM_09]. |
| Tỉnh/Thành phố | Enum(String(100)) / String(100) | Có | Theo quốc gia | Control UI: Combobox có tìm kiếm / Input text.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố).<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản tự do. |
| Phường/Xã | Enum(String(100)) / String(100) | Có | Theo quốc gia | Control UI: Combobox có tìm kiếm / Input text.<br>- Phụ thuộc vào `Tỉnh/Thành phố` đã chọn.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Phường/Xã) (lọc động theo Tỉnh/Thành phố đã chọn).<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản tự do. |
| Địa chỉ chi tiết | Text(1000) / String(500) | Có | Trống | Control UI: Input text. Nhập số nhà, tên đường/phố, thôn/xóm/ấp... Áp dụng quy tắc bắt buộc [BR-VAL-001]. |
| **THÔNG TIN NGƯỜI BỊ THIỆT HẠI** | Section | - | Ẩn | Khối thông tin nhân thân của người bị thiệt hại.<br>- **Điều kiện hiển thị**: Chỉ hiển thị khi `Tư cách người yêu cầu bồi thường` khác `Người bị thiệt hại`.<br>- Các trường trong khối có cấu trúc tương tự khối `Thông tin người yêu cầu bồi thường`; chỉ 04 trường `Họ và tên người bị thiệt hại`, `Ngày tháng năm sinh (người bị thiệt hại)`, `Loại giấy tờ thân nhân (người bị thiệt hại)`, `Số giấy tờ thân nhân (người bị thiệt hại)` là bắt buộc (nhãn có dấu `*` màu đỏ); các trường còn lại không bắt buộc.<br>- Kiểm tra bắt buộc khi `Trình duyệt` chỉ áp dụng khi khối đang hiển thị: bỏ trống thì tô viền đỏ ô (class `.is-invalid`), hiển thị cảnh báo đỏ [MSG-ERR-VAL-001] "Đây là trường bắt buộc" ngay dưới ô và focus vào ô lỗi đầu tiên. |
| Họ và tên người bị thiệt hại | String(100) | Có (khi khối hiển thị) | Trống | Control UI: Input text. Áp dụng rule bắt buộc [BR-VAL-001]. |
| Giới tính (người bị thiệt hại) | Enum(String(20)) | Không | `Nam` | Control UI: Radio button.<br>Tham chiếu [Danh mục Giới tính - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-23) [DM_23]. |
| Ngày tháng năm sinh (người bị thiệt hại) | Date | Có (khi khối hiển thị) | Trống | Control UI: Datepicker (`dd/mm/yyyy`). Áp dụng rule bắt buộc [BR-VAL-001] và rule ngày quá khứ [BR-VAL-008]. |
| Số điện thoại liên hệ (người bị thiệt hại) | String(20) | Không | Trống | Control UI: Input text. Nếu có dữ liệu, áp dụng rule số điện thoại [BR-VAL-003]. |
| Địa chỉ Email (người bị thiệt hại) | String(255) | Không | Trống | Control UI: Input text. Nếu có dữ liệu, áp dụng quy tắc Email [BR-VAL-002]. |
| Loại giấy tờ thân nhân (người bị thiệt hại) | Enum(String(50)) | Có (khi khối hiển thị) | Trống | Control UI: Combobox, placeholder *"-- Chọn loại giấy tờ --"*. Tham chiếu [Danh mục Loại giấy tờ pháp lý/thân nhân - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-10) [DM_10]. |
| Số giấy tờ thân nhân (người bị thiệt hại) | String(20) | Có (khi khối hiển thị) | Trống | Control UI: Input text. Áp dụng rule bắt buộc [BR-VAL-001]. Nếu loại giấy tờ là CCCD, áp dụng rule [BR-VAL-004]. |
| Ngày cấp (người bị thiệt hại) | Date | Không | Trống | Control UI: Datepicker (`dd/mm/yyyy`). Nếu có dữ liệu, áp dụng rule ngày quá khứ [BR-VAL-008]. |
| Nơi cấp (người bị thiệt hại) | String(255) | Không | Trống | Control UI: Input text. |
| Quốc gia (người bị thiệt hại) | Enum(String(100)) | Không | `Việt Nam` | Control UI: Combobox. Tham chiếu [Danh mục Quốc tịch / Quốc gia - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-09) [DM_09]. |
| Tỉnh/Thành phố (người bị thiệt hại) | Enum(String(100)) / String(100) | Không | Trống | Control UI: Combobox có tìm kiếm / Input text. Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố) khi `Quốc gia` = `Việt Nam`; nhập tự do khi `Quốc gia` khác `Việt Nam`. |
| Phường/Xã (người bị thiệt hại) | Enum(String(100)) / String(100) | Không | Trống | Control UI: Combobox có tìm kiếm / Input text. Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Phường/Xã) khi `Quốc gia` = `Việt Nam`; nhập tự do khi `Quốc gia` khác `Việt Nam`. |
| Địa chỉ chi tiết (người bị thiệt hại) | Text(1000) / String(500) | Không | Trống | Control UI: Input text. Nhập số nhà, tên đường/phố, thôn/xóm... |
| **VĂN BẢN LÀM CĂN CỨ YÊU CẦU BỒI THƯỜNG** | List(Object) | Không | 01 dòng trống | Control UI: Bảng nhập liệu (Data grid) đặt ngay sau khối thông tin Người yêu cầu bồi thường / Người bị thiệt hại, trước trường `Hành vi gây thiệt hại của người thi hành công vụ`.<br>- Bảng theo [Tài liệu đính kèm - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-bang-tai-lieu-kem-theo); cột tên là `Tên văn bản căn cứ`.<br>- Khối không bắt buộc.<br>- Nút `Thêm tài liệu` đặt dưới bảng.<br>- Dòng không có tên và không có file được bỏ qua khi lưu. |
| STT | Integer(10) | - | Tự tăng | Control UI: Text (Read-only).<br>- Căn giữa. |
| Tên văn bản căn cứ | String(500) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập tên văn bản căn cứ`. |
| File đính kèm | File | Không | Chưa có file | Control UI: Nút `Tải file`.<br>- Sau khi tải lên hiển thị tên file thay cho nút.<br>- Định dạng: `.pdf`, `.jpg`, `.jpeg`, `.png`; dung lượng tối đa 50MB/tệp. |
| Thao tác | Action | - | - | Control UI: Icon<br>+ Xem file: chỉ cho phép thao tác khi dòng đã có file; trường hợp khác hiển thị mờ. Mở theo quy tắc xem file tại [BR-FILE-014].<br>+ Xóa: luôn cho phép thao tác; xóa dòng ngay, không hiển thị popup xác nhận. |
| Hành vi gây thiệt hại của người thi hành công vụ | Text(2000) | Có | Trống | Control UI: Textarea.<br>- Placeholder: `Tóm tắt hành vi gây thiệt hại của người thi hành công vụ`.<br>- Tối đa 2000 ký tự. |
| Mối quan hệ nhân quả giữa thiệt hại thực tế xảy ra và hành vi gây thiệt hại | Text(2000) | Có | Trống | Control UI: Textarea. Phân tích, làm rõ mối quan hệ nhân quả giữa hành vi trái pháp luật và các tổn thất thực tế. Áp dụng rule bắt buộc [BR-VAL-001]. |
| **HÌNH THỨC ĐỀ NGHỊ PHỤC HỒI DANH DỰ** | Section | - | - | Khối chọn hình thức (bắt buộc chọn ít nhất 01 hình thức): |
| Trực tiếp xin lỗi và cải chính công khai (Điều 58) | Boolean | Không | Checked | Control UI: Checkbox. Tổ chức trực tiếp tại nơi cư trú / nơi làm việc. |
| Đăng báo xin lỗi và cải chính công khai (Điều 59) | Boolean | Không | Checked | Control UI: Checkbox. Đăng tải trên 01 báo Trung ương và 01 báo Địa phương trong 03 số liên tiếp. |
| **THÔNG TIN BỒI THƯỜNG THIỆT HẠI BẰNG TIỀN** | Section | - | Ẩn | Chỉ hiển thị khi `Loại yêu cầu giải quyết bồi thường` = `Yêu cầu cả hai (Bồi thường tiền & Phục hồi danh dự)`: |
| Tổng số tiền yêu cầu bồi thường (VNĐ) | Currency(18,0) | Có khi hiển thị | Trống | Control UI: Input number / currency format. |
| Tài khoản ngân hàng nhận tiền bồi thường | String(255) | Không | Trống | Control UI: Input text. Số tài khoản, tên chủ tài khoản, tên ngân hàng và chi nhánh. |
| **TÀI LIỆU ĐÍNH KÈM** | List(Object) | Không | 01 dòng trống | Control UI: Data grid.<br>- Cho phép đính kèm nhiều tài liệu liên quan.<br>- Mở màn hình, hoặc hồ sơ chưa có tài liệu: bảng có sẵn 01 dòng trống để tải tệp ngay.<br>- Dòng trống không lưu.<br>- Định dạng `.pdf`, `.doc`, `.docx`, `.jpg`, `.jpeg`, `.png`; dung lượng tối đa 50MB/tệp. |
| STT | Integer(10) | - | Tự tăng | Control UI: Text (Read-only).<br>- Căn giữa. |
| Tên tài liệu, văn bản | String(255) | Có khi có file | Trống | Control UI: Input text.<br>- `Placeholder: Nhập tên tài liệu, văn bản`. |
| File đính kèm | File | Không | Trống | Control UI: Nút `Tải file`.<br>- Tải lên thành công hiển thị tên tệp thay cho nút. |
| Thao tác | Action | - | - | Control UI: Icon button có tooltip.<br>- `Xem file`: mở theo quy tắc xem file tại [BR-FILE-014].<br>- `Xóa`: xóa dòng ngay, không hiển thị popup xác nhận. |

###### 4.3.3.6.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy bỏ | Button | Khi người dùng click nút, hệ thống điều hướng quay về [MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01), không lưu lại dữ liệu đang nhập dở. |
| 2 | Trình duyệt | Button | Khi người dùng click nút, hệ thống kiểm tra dữ liệu và xử lý tuần tự theo các trường hợp bên dưới:<br><br>- **TH1 - Bỏ trống trường bắt buộc**: Áp dụng quy tắc [BR-VAL-001]. Nếu bỏ trống các trường bắt buộc đang hiển thị hoặc chưa chọn ít nhất 01 hình thức phục hồi danh dự:<br>+ Tuyệt đối không dùng thông báo Toast.<br>+ Hệ thống thực hiện highlight tô đỏ viền ô trống đầu tiên bằng class `.is-invalid`.<br>+ Hiển thị dòng chữ cảnh báo lỗi màu đỏ [MSG-ERR-VAL-001] ngay phía dưới ô nhập đó.<br>+ Tự động focus con trỏ vào ô nhập lỗi đầu tiên đó và dừng xử lý, không cho phép lưu.<br><br>- **TH2 - Dữ liệu hợp lệ (Tuần tự các hành động của hệ thống)**:<br>+ **Trường hợp Loại yêu cầu = "Chỉ yêu cầu phục hồi danh dự"**:<br>&nbsp;&nbsp;&nbsp;&nbsp;* Hệ thống sinh mã hồ sơ độc lập dạng `PHDD-yyyy-xxx` (với `yyyy` là năm hiện tại, `xxx` là số thứ tự tăng dần).<br>&nbsp;&nbsp;&nbsp;&nbsp;* Cột "Vụ việc BT liên quan" để trống (`--`).<br>&nbsp;&nbsp;&nbsp;&nbsp;* Hồ sơ được lưu vào CSDL với trạng thái ban đầu là `Chờ thông báo`.<br>&nbsp;&nbsp;&nbsp;&nbsp;* Đưa hồ sơ vào Tab "Vụ việc chờ xử lý" của [MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01).<br>+ **Trường hợp Loại yêu cầu = "Yêu cầu cả hai (Bồi thường tiền & Phục hồi danh dự)"**:<br>&nbsp;&nbsp;&nbsp;&nbsp;* Hệ thống tự động tách và tạo đồng thời 02 hồ sơ liên kết độc lập:<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;1. Hồ sơ Bồi thường tiền: Mã `BT-yyyy-xxx`, liên kết trường `relatedCode` trỏ đến mã `PHDD-yyyy-xxx`.<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;2. Hồ sơ Phục hồi danh dự: Mã `PHDD-yyyy-xxx`, liên kết trường `relatedCode` trỏ đến mã `BT-yyyy-xxx`.<br>&nbsp;&nbsp;&nbsp;&nbsp;* Hồ sơ Phục hồi danh dự được lưu vào CSDL với trạng thái ban đầu là `Chờ thông báo` và đưa vào Tab "Vụ việc chờ xử lý".<br>+ **Hoàn tất thao tác**:<br>&nbsp;&nbsp;&nbsp;&nbsp;* Ghi nhật ký Audit Log hệ thống.<br>&nbsp;&nbsp;&nbsp;&nbsp;* Hệ thống hiển thị [MSG-SUC-BTNN-PHDD-008].<br>&nbsp;&nbsp;&nbsp;&nbsp;* Điều hướng quay về MH01 và cập nhật lại danh sách dữ liệu. |
| 3 | Thêm tài liệu | Button | Thêm 01 dòng trống vào cuối bảng tương ứng. |
| 4 | Tải file | Button | Mở hộp thoại chọn tệp tin từ máy tính và kiểm tra định dạng, dung lượng:<br>- Bảng `Văn bản làm căn cứ yêu cầu bồi thường`: tệp không thuộc `.pdf`, `.jpg`, `.jpeg`, `.png` thì hiển thị [MSG-ERR-FILE-003] dưới nút `Tải file` tại dòng, không tiếp nhận tệp.<br>- Bảng `Tài liệu đính kèm`: theo [Tài liệu đính kèm - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-bang-tai-lieu-kem-theo).<br>- Tệp vượt quá 50MB: hiển thị [MSG-ERR-FILE-006], không tiếp nhận tệp. |
| 5 | Xem file | Link | Mở tệp đính kèm tại một tab trình duyệt mới. |
| 6 | Xóa file | Link | Mở Custom Confirmation Modal xác nhận theo mã [MSG-CFM-SYS-001]. Nếu người dùng chọn `Xác nhận`, hệ thống gỡ tệp khỏi danh sách; nếu chọn `Hủy bỏ`, đóng modal và giữ nguyên tệp tin. |

---

<a id="phdd-mh03"></a>
##### 4.3.3.6.4. MH03 - Màn hình Xem chi tiết vụ việc Phục hồi danh dự

###### 4.3.3.6.4.1. Màn hình

![Chi tiết vụ việc phục hồi danh dự](images/UC438_MH03_Xem_chi_tiet_phuc_hoi_danh_du.png)

###### 4.3.3.6.4.2. Mô tả thông tin trên màn hình

Màn hình dùng chung [màn hình Xem chi tiết vụ việc của Giải quyết yêu cầu bồi thường - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet), gồm 03 tab tên cố định cho mọi vụ việc: `Thông tin hồ sơ vụ việc` \| `Chi tiết giải quyết bồi thường` \| `Phục hồi danh dự`.
- `Thông tin hồ sơ vụ việc`: luôn hiển thị.
- `Chi tiết giải quyết bồi thường`: chỉ hiển thị khi Loại yêu cầu có bồi thường thiệt hại (bồi thường thiệt hại hoặc cả hai).
- `Phục hồi danh dự`: chỉ hiển thị khi Loại yêu cầu có phục hồi danh dự (phục hồi danh dự hoặc cả hai) và vụ việc đã bắt đầu tiến trình phục hồi danh dự.
- Tên tab, điều kiện hiển thị và nội dung theo [MH03 - Màn hình Cập nhật kết quả xử lý hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#mh03-mo-ta-thong-tin-xu-ly-ho-so) và [Tab Phục hồi danh dự - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#mh-chi-tiet-vu-viec-phdd).

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả & Quy tắc hiển thị |
| :--- | :--- | :--- | :--- | :--- |
| Phạm vi hiển thị màn hình | - | - | - | Màn hình chi tiết độc lập chỉ hiển thị các thông tin phục vụ công tác phục hồi danh dự; **tuyệt đối không hiển thị các thông tin liên quan đến tiền bồi thường** (không có bảng kê thiệt hại, thương lượng tiền, quyết định bồi thường tiền, tài khoản thanh toán hay kinh phí chi trả). |
| Tiêu đề màn hình | String(255) | - | Theo hồ sơ | Control UI: Heading text (Read-only).<br>- Định dạng: `CHI TIẾT VỤ VIỆC VÀ TIẾN TRÌNH GIẢI QUYẾT: [Mã vụ việc] - [Họ và tên người yêu cầu]`. |
| **TAB THÔNG TIN HỒ SƠ VỤ VIỆC** | Tab | - | Active | Tab hiển thị thông tin hồ sơ yêu cầu phục hồi danh dự ban đầu. |
| **Khối Thông tin chung vụ việc** | Section | - | - | Hiển thị thông tin nhận diện vụ việc: |
| Mã vụ việc | String(50) | - | Theo hồ sơ | Chỉ đọc. Mã định dạng `PHDD-yyyy-xxx`. |
| Vụ việc BT liên quan | String(50) | - | Theo hồ sơ | Chỉ đọc. Hiển thị mã `BT-yyyy-xxx` dạng liên kết click nếu vụ việc được tách từ "Yêu cầu cả hai"; hiển thị `Không có (Chỉ yêu cầu PHDD)` nếu là vụ việc độc lập. |
| Trạng thái tiến trình | Enum(String(50)) | - | Theo hồ sơ | Chỉ đọc. Hiển thị trạng thái giải quyết hiện tại của vụ việc. |
| Thời hạn thực hiện | String(100) | - | Theo hồ sơ | Chỉ đọc. Hiển thị tình trạng thời hạn (Còn hạn, Sắp hết hạn, Quá hạn, Đã hoàn thành). |
| Ngày cập nhật gần nhất | Date | - | Theo hồ sơ | Chỉ đọc. Định dạng `dd/mm/yyyy`. |
| Cơ quan giải quyết | String(255) | - | Theo hồ sơ | Chỉ đọc. Tên cơ quan thụ lý phục hồi danh dự. |
| **Khối Thông tin người yêu cầu bồi thường** | Section | - | - | Hiển thị thông tin định danh người yêu cầu: |
| Họ và tên người yêu cầu | String(255) | - | Theo hồ sơ | Chỉ đọc. Họ và tên người yêu cầu bồi thường. |
| Tư cách người yêu cầu | Enum(String(100)) | - | Theo hồ sơ | Chỉ đọc. Tư cách tham gia yêu cầu bồi thường. |
| Giới tính | Enum(String(20)) | - | Theo hồ sơ | Chỉ đọc. Giới tính của người yêu cầu. |
| Ngày sinh | Date | - | Theo hồ sơ | Chỉ đọc. Định dạng `dd/mm/yyyy`. |
| Số CCCD / Định danh | String(20) | - | Theo hồ sơ | Chỉ đọc. Số giấy tờ định danh cá nhân. |
| Số điện thoại | String(20) | - | Theo hồ sơ | Chỉ đọc. Số điện thoại liên hệ. |
| Địa chỉ Email | String(255) | - | Theo hồ sơ | Chỉ đọc. Địa chỉ thư điện tử (nếu có). |
| Địa chỉ cư trú chi tiết | String(500) | - | Theo hồ sơ | Chỉ đọc. Địa chỉ chi tiết, xã phường, tỉnh thành. |
| **Khối Thông tin người bị thiệt hại** | Section | - | Ẩn | Chỉ hiển thị khi tư cách người yêu cầu khác Người bị thiệt hại (Người thừa kế, Người đại diện...). |
| Họ và tên người bị thiệt hại | String(255) | - | Theo hồ sơ | Chỉ đọc. Họ và tên người bị thiệt hại. |
| Giới tính | Enum(String(20)) | - | Theo hồ sơ | Chỉ đọc. Giới tính của người bị thiệt hại. |
| Ngày sinh | Date | - | Theo hồ sơ | Chỉ đọc. Định dạng `dd/mm/yyyy`. |
| Số CCCD / Định danh | String(20) | - | Theo hồ sơ | Chỉ đọc. Số giấy tờ định danh cá nhân của người bị thiệt hại. |
| Số điện thoại | String(20) | - | Theo hồ sơ | Chỉ đọc. Số điện thoại người bị thiệt hại (nếu có). |
| Địa chỉ cư trú chi tiết | String(500) | - | Theo hồ sơ | Chỉ đọc. Địa chỉ nơi cư trú của người bị thiệt hại. |
| **Khối Văn bản làm căn cứ yêu cầu bồi thường** | Section | - | - | Hiển thị danh mục văn bản, căn cứ pháp lý và hành vi gây thiệt hại: |
| Bảng danh sách văn bản làm căn cứ | List(Object) | - | Theo hồ sơ | Control UI: Data grid chỉ đọc.<br>- Cột: `STT`, `Tên văn bản căn cứ`, `File đính kèm`, `Thao tác` (`Xem file` mở theo quy tắc xem file tại [BR-FILE-014], `Tải file`).<br>- Chỉ hiển thị khi có dữ liệu. |
| Hành vi gây thiệt hại của người thi hành công vụ | Text(2000) | - | Theo hồ sơ | Chỉ đọc. Tóm tắt hành vi khởi tố, điều tra, truy tố, xét xử hoặc thi hành án trái pháp luật. |
| Mối quan hệ nhân quả giữa thiệt hại thực tế xảy ra và hành vi gây thiệt hại | Text(2000) | - | Theo hồ sơ | Chỉ đọc. Diễn giải mối quan hệ nhân quả giữa hành vi trái pháp luật và các tổn thất thực tế xảy ra. |
| **Khối Hình thức đề nghị phục hồi danh dự** | Section | - | - | Hiển thị hình thức người yêu cầu đề nghị: |
| Trực tiếp xin lỗi và cải chính công khai (Điều 58) | Boolean | - | Theo hồ sơ | Chỉ đọc. Có hoặc Không yêu cầu tổ chức trực tiếp. |
| Đăng báo xin lỗi và cải chính công khai (Điều 59) | Boolean | - | Theo hồ sơ | Chỉ đọc. Có hoặc Không yêu cầu đăng báo công khai. |
| **Khối Tài liệu đính kèm** | List(Object) | - | Theo hồ sơ | Control UI: Data grid chỉ đọc.<br>- Hiển thị toàn bộ các tài liệu đã đính kèm theo hồ sơ.<br>- Cột: `STT`, `Tên tài liệu, văn bản`, `File đính kèm`, `Thao tác` (`Xem file` mở theo quy tắc xem file tại [BR-FILE-014], `Tải file`).<br>- Chỉ hiển thị khi có dữ liệu. |
| **TAB PHỤC HỒI DANH DỰ** | Tab | - | Inactive | Control UI: Tab nội dung.<br>- Bắt đầu từ Thanh tiến trình; không hiển thị khối tổng quan, thông tin pháp lý, nhân thân.<br>- Gồm Thanh tiến trình, khối Thông báo tổ chức phục hồi danh dự (Trình ký Thông báo tổ chức thực hiện phục hồi danh dự - [Mẫu 26/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-26)), khối Ý kiến phản hồi của người bị thiệt hại, khối Hoãn phục hồi danh dự (khi có lần hoãn), khối Tổ chức thực hiện phục hồi danh dự, Lịch sử xử lý.<br>- Mô tả chi tiết theo [Tab Phục hồi danh dự - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#mh-chi-tiet-vu-viec-phdd). |

###### 4.3.3.6.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại / Đóng | Button | Hệ thống điều hướng quay về [MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01). |
| 2 | Chuyển Tab chi tiết | Tab button | Chuyển giữa các tab `Thông tin hồ sơ vụ việc`, `Chi tiết giải quyết bồi thường`, `Phục hồi danh dự` đang hiển thị. |
| 3 | Cập nhật tiến trình PHDD | Button | Chỉ hiển thị khi vụ việc khác trạng thái `Hoàn thành`, `Từ chối`.<br>- Mở [MH04 - Màn hình Cập nhật tiến trình phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh04) tại bước xử lý tiếp theo của hồ sơ. |
| 4 | Click Mã vụ việc BT liên quan | Link | Mở [màn hình Xem chi tiết hồ sơ yêu cầu bồi thường tiền liên quan - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) (`BT-yyyy-xxx`) tại Module [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md). |
| 5 | Xem file | Link | Mở tệp tin đính kèm tại một tab trình duyệt mới. |

---

<a id="phdd-mh04"></a>
##### 4.3.3.6.5. MH04 - Màn hình Cập nhật tiến trình phục hồi danh dự

###### 4.3.3.6.5.1. Màn hình

![Cập nhật tiến trình phục hồi danh dự](images/UC438_MH04_Cap_nhat_tien_trinh_phuc_hoi_danh_du.png)

###### 4.3.3.6.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả & Quy tắc hiển thị |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề modal | String(255) | - | Theo hồ sơ | `CẬP NHẬT TIẾN TRÌNH PHỤC HỒI DANH DỰ: [Mã vụ việc] - [Họ tên người yêu cầu]`. Khung popup có Header và Footer cố định (Sticky Header & Footer). |
| **Thanh Stepper 04 bước** | Stepper | - | Theo bước hiện tại | Control UI: Stepper điều hướng 04 bước xử lý nghiệp vụ:<br>- Bước 1: `Thông báo (Đ.57)`<br>- Bước 2: `Ý kiến phản hồi`<br>- Bước 3: `Tổ chức thực hiện`<br>- Bước 4: `Hoàn thành`<br>Hiển thị trực quan trạng thái của từng bước: bước đã hoàn thành, bước đang thực hiện và bước chưa thực hiện. |
| **BƯỚC 1: THÔNG BÁO TỔ CHỨC PHỤC HỒI DANH DỰ (ĐIỀU 57)** | Section | - | - | Control UI: Khối thông tin.<br>- Lập Thông báo tổ chức thực hiện phục hồi danh dự ([Mẫu 26/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-26)) qua [Popup Trình ký Thông báo tổ chức thực hiện phục hồi danh dự - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-trinh-ky-m26).<br>- Nội dung khối theo [Tab Phục hồi danh dự - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#mh-chi-tiet-vu-viec-phdd). |
| **BƯỚC 2: TIẾP NHẬN Ý KIẾN PHẢN HỒI CỦA NGƯỜI YÊU CẦU** | Section | - | - | Khối tiếp nhận văn bản phản hồi: |
| Ý kiến của người yêu cầu | Enum(String(50)) | Có | `Đồng ý thực hiện phục hồi danh dự (Khoản 2 Điều 57)` | Control UI: Radio button.<br>- Giá trị và xử lý theo [Tab Phục hồi danh dự - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#mh-chi-tiet-vu-viec-phdd), gồm `Từ chối quyền được phục hồi danh dự (Khoản 5 Điều 57)`. |
| Ngày nhận được ý kiến | Date | Có | Ngày hiện tại | Control UI: Datepicker (`dd/mm/yyyy`). |
| Hình thức gửi phản hồi | Enum(String(50)) | Không | `Bằng văn bản` | Control UI: Combobox gồm:<br>+ `Bằng văn bản`<br>+ `Trực tiếp tại cơ quan`<br>+ `Qua bưu chính` |
| Nội dung ý kiến chi tiết / Yêu cầu điều chỉnh | Text(2000) | Không | Trống | Control UI: Textarea. Nội dung điều chỉnh ngày giờ, địa điểm (nếu có). |
| Tài liệu đính kèm | List(Object) | Có (dòng `Văn bản ý kiến phản hồi của người bị thiệt hại`) | 01 dòng `Văn bản ý kiến phản hồi của người bị thiệt hại` và 01 dòng trống | Control UI: Bảng Tài liệu đính kèm theo [Tài liệu đính kèm - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-bang-tai-lieu-kem-theo).<br>- Hiển thị với mọi ý kiến.<br>- Dòng 1 mặc định `Văn bản ý kiến phản hồi của người bị thiệt hại`, có nhãn `Bắt buộc`; tên không sửa được; không xóa được dòng (thao tác `Xóa` chỉ xóa tệp, khóa khi dòng chưa có tệp).<br>- Dòng `Văn bản ý kiến phản hồi của người bị thiệt hại`: 01 tệp, định dạng `.pdf`, dung lượng tối đa 50MB; bắt buộc với mọi ý kiến khi khối ở chế độ nhập.<br>- Các dòng khác: người dùng nhập `Tên tài liệu, văn bản`, thêm bằng nút `Thêm tài liệu`; không bắt buộc.<br>- Ghi chú dưới bảng: `Chấp nhận tệp .pdf, .doc, .docx, .jpg, .jpeg, .png (tối đa 50MB/tệp); dòng Văn bản ý kiến phản hồi của người bị thiệt hại: 01 tệp .pdf.`<br>- Sai định dạng: hiển thị [MSG-ERR-FILE-001] dưới ô của dòng, không tiếp nhận tệp.<br>- Quá dung lượng: hiển thị [MSG-ERR-FILE-006] dưới ô của dòng, không tiếp nhận tệp.<br>- Chế độ nhập khi khối cho phép cập nhật; còn lại chế độ xem. |
| **BƯỚC 3: TỔ CHỨC THỰC HIỆN (ĐIỀU 58, 59)** | Section | - | - | Khối ghi nhận kết quả thực tế tổ chức xin lỗi và đăng báo: |
| Ngày tổ chức trực tiếp thực tế | Date | Không | Trống | Control UI: Datepicker (`dd/mm/yyyy`). |
| Địa điểm tổ chức thực tế | String(255) | Không | Trống | Control UI: Input text. |
| Cơ quan chủ trì xin lỗi | String(255) | Không | Trống | Control UI: Input text. |
| Thành phần tham gia | List(Object) | Không | 01 dòng trống | Control UI: 02 bảng `a) Đại diện các cơ quan`, `b) Người yêu cầu bồi thường / người đại diện` theo [Tab Phục hồi danh dự - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#mh-chi-tiet-vu-viec-phdd). |
| Tên báo Trung ương đã đăng | String(255) | Không | Trống | Control UI: Input text. |
| Tên báo Địa phương đã đăng | String(255) | Không | Trống | Control UI: Input text. |
| Thông tin chi tiết các số báo và ngày phát hành | String(500) | Không | Trống | Control UI: Input text. Số báo phát hành và ngày đăng trong 03 số liên tiếp theo Điều 59. |
| Gửi cho UBND cấp xã nơi người bị thiệt hại cư trú | Section | - | - | Control UI: Nhóm trường gồm `Đơn vị nhận` (bắt buộc), `Ngày nhận` (bắt buộc), `Tài liệu đính kèm`.<br>- Chỉ hiển thị khi Hình thức phục hồi danh dự có Đăng báo xin lỗi và cải chính công khai.<br>- Mô tả chi tiết theo [Gửi cho UBND cấp xã nơi người bị thiệt hại cư trú - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-phdd-gui-ubnd-xa). |
| Tài liệu đính kèm | List(Object) | Có | 01 dòng trống | Control UI: Bảng Tài liệu đính kèm theo [Tài liệu đính kèm - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-bang-tai-lieu-kem-theo).<br>- Biên bản buổi xin lỗi trực tiếp, các trang báo đã đăng tải. |
| **BƯỚC 4: KẾT THÚC TỔ CHỨC THỰC HIỆN PHỤC HỒI DANH DỰ** | Section | - | - | Khối kết thúc vụ việc: |
| Ngày hoàn thành thực hiện | Date | Có | Ngày hiện tại | Control UI: Datepicker (`dd/mm/yyyy`). |
| Cán bộ chủ trì xác nhận hoàn thành | String(255) | - | Cán bộ đăng nhập | Chỉ đọc. Tên cán bộ xác nhận kết thúc vụ việc. |
| Báo cáo tóm tắt kết quả thực hiện | Text(2000) | Không | Trống | Control UI: Textarea. |

###### 4.3.3.6.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Trình ký Thông báo tổ chức thực hiện phục hồi danh dự (Bước 1) | Button tại Bước 1 | Theo [Trình ký Thông báo tổ chức thực hiện phục hồi danh dự - MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-phdd-trinh-ky-m26). |
| 2 | Lưu ý kiến phản hồi (Bước 2) | Button tại Bước 2 | Khi cán bộ click nút, hệ thống kiểm tra dữ liệu:<br>- **TH1 - Bỏ trống Ngày nhận ý kiến**: Vi phạm [BR-VAL-001], tô viền đỏ và hiển thị cảnh báo lỗi [MSG-ERR-VAL-001]. Không cho phép lưu.<br>- **TH2 - Thiếu tệp ở dòng bắt buộc**: Dòng `Văn bản ý kiến phản hồi của người bị thiệt hại` của bảng Tài liệu đính kèm chưa có tệp. Hệ thống tô viền đỏ nút `Tải file` của dòng, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô, focus vào ô lỗi đầu tiên. Không cho phép lưu.<br>- **TH3 - Hợp lệ**: Hệ thống lưu ý kiến phản hồi vào CSDL và xử lý theo từng loại ý kiến:<br>+ *Nếu chọn `Đồng ý`*: Cập nhật trạng thái hồ sơ sang `Chờ thực hiện`, hoàn thành Bước 2 và tự động chuyển sang tab Bước 3.<br>+ *Nếu chọn `Chưa thực hiện`*: Cập nhật trạng thái hồ sơ sang `Tạm hoãn`, đóng màn hình và giữ hồ sơ tại [Tab Chờ xử lý - MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01).<br>+ *Nếu chọn `Từ chối`*: Cập nhật trạng thái hồ sơ sang `Từ chối`, đóng màn hình và tự động chuyển hồ sơ sang Tab Vụ việc đã xử lý.<br>+ Hệ thống hiển thị [MSG-SUC-BTNN-PHDD-005]. |
| 3 | Lưu kết quả thực hiện (Bước 3) | Button tại Bước 3 | Khi cán bộ click nút, hệ thống lưu toàn bộ thông tin tổ chức trực tiếp xin lỗi và thông tin đăng báo vào CSDL, hoàn thành Bước 3, tự động chuyển sang tab Bước 4, cập nhật danh sách [MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01) và hiển thị [MSG-SUC-BTNN-PHDD-006]. |
| 4 | Xác nhận hoàn thành thực hiện (Bước 4) | Button tại Bước 4 | Khi cán bộ click nút, hệ thống mở Custom Confirmation Modal xác nhận theo mã [MSG-CFM-BTNN-PHDD-001]. Nếu người dùng chọn `Xác nhận`, hệ thống thực hiện tuần tự:<br>- Cập nhật trạng thái vụ việc `PHDD-yyyy-xxx` sang `Hoàn thành`.<br>- Hoàn tất Bước 4.<br>- Chuyển hồ sơ từ Tab "Vụ việc chờ xử lý" sang Tab "Vụ việc đã xử lý".<br>- Ghi nhật ký Audit Log hoàn thành thực hiện.<br>- Đóng màn hình MH04 và tải lại danh sách [MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01).<br>- Hệ thống hiển thị [MSG-SUC-BTNN-PHDD-007]. |
| 5 | Đóng | Button tại Footer | Đóng màn hình MH04 và quay về danh sách [MH01 - Màn hình Danh sách vụ việc phục hồi danh dự - Phục hồi danh dự - Công tác bồi thường nhà nước (Website Quản trị)](#phdd-mh01). |
