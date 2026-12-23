#### 4.3.3.37. Nhập hồ sơ hoàn trả tồn

<a id="htt-muc-dich" name="htt-muc-dich"></a>

##### 4.3.3.37.1. Mục đích

\- Cho phép người dùng ghi nhận vào hệ thống kết quả cuối của hồ sơ xem xét trách nhiệm hoàn trả đã làm ngoài hệ thống (hồ sơ hoàn trả tồn).

\- Hồ sơ hoàn trả tồn không lập Hội đồng, không trình ký và không theo dõi nộp tiền tiếp trên hệ thống.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Xem xét trách nhiệm hoàn trả - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-hoan-tra).

*b. Điều kiện thực hiện*

- Người dùng truy cập menu `Xem xét trách nhiệm hoàn trả` trên Website quản trị và đang ở tab `Chờ xử lý`.

- Người dùng được phân quyền thực hiện tính năng.

---

<a id="htt-mh01" name="htt-mh01"></a>

##### 4.3.3.37.2. MH01 - Màn hình Danh sách hồ sơ xem xét trách nhiệm hoàn trả (phần bổ sung)

###### 4.3.3.37.2.1. Màn hình

![MH01 - Màn hình Danh sách hồ sơ xem xét trách nhiệm hoàn trả - tab Đã xử lý, ô lọc Hồ sơ tồn](images/HTT_MH01_DS_Hoan_tra_Ho_so_ton.png)

###### 4.3.3.37.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Hồ sơ tồn | Enum(String(10)) | Không | `Tất cả` | Control UI: Combobox, đặt ngay sau ô `Đến ngày` của khối bộ lọc tại [MH01 - Màn hình Danh sách hồ sơ xem xét trách nhiệm hoàn trả - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#mh01-danh-sach-ho-so-hoan-tra).<br>- Gồm:<br>+ `Tất cả`<br>+ `Có`: chỉ hồ sơ hoàn trả tồn.<br>+ `Không`: chỉ hồ sơ lập trên hệ thống. |
| Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Hồ sơ hoàn trả tồn: dòng chữ nhỏ `Hồ sơ tồn` ngay dưới mã. |
| Số tiền phải hoàn trả (đ) | Decimal(18,0) | - | Theo bản ghi | Control UI: Label.<br>- Hồ sơ hoàn trả tồn: tổng `Số tiền phải hoàn trả` của các người thi hành công vụ đã nhập. |
| Tiến độ thu tiền | - | - | Theo bản ghi | Control UI: Label.<br>- Hồ sơ hoàn trả tồn: tổng `Số tiền thực tế đã nộp` so với tổng `Số tiền phải hoàn trả`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Hồ sơ hoàn trả tồn: kết quả đã chọn khi nhập, không có trạng thái chi tiết theo phần việc. |

###### 4.3.3.37.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | <a id="htt-pham-vi" name="htt-pham-vi"></a>Mở màn hình | - | - Hồ sơ hoàn trả tồn chỉ hiển thị tại tab `Đã xử lý`.<br>- Phạm vi xem gồm đơn vị lập hồ sơ và đơn vị giám sát, theo [Phạm vi dữ liệu - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#ht-pham-vi-du-lieu). |
| 2 | Nhập hồ sơ hoàn trả tồn | Button | - Nút nằm ngay sau nút `Lập hồ sơ hoàn trả mới`, cùng điều kiện hiển thị.<br>- Hệ thống mở [MH02 - Popup Nhập hồ sơ hoàn trả tồn - Nhập hồ sơ hoàn trả tồn - Công tác bồi thường nhà nước (Website Quản trị)](#htt-mh02) ở chế độ nhập. |
| 3 | Click dòng hồ sơ hoàn trả tồn | Row click | - Hệ thống mở [MH02 - Popup Nhập hồ sơ hoàn trả tồn - Nhập hồ sơ hoàn trả tồn - Công tác bồi thường nhà nước (Website Quản trị)](#htt-mh02) ở chế độ xem, thay cho màn hình Xem chi tiết hồ sơ hoàn trả.<br>- Chế độ xem: mọi trường Read-only; ẩn nút `Lưu hồ sơ hoàn trả tồn`, `Thêm tài liệu`, `Thêm người thi hành công vụ` và icon `Xóa`. |
| 4 | Tìm kiếm | Button | - Hệ thống áp dụng thêm điều kiện của ô `Hồ sơ tồn`.<br>- Các trường hợp kiểm tra khác giữ nguyên như MH01. |
| 5 | Xóa bộ lọc | Button | Hệ thống đưa ô `Hồ sơ tồn` về `Tất cả` cùng các ô lọc khác của MH01. |

---

<a id="htt-mh02" name="htt-mh02"></a>

##### 4.3.3.37.3. MH02 - Popup Nhập hồ sơ hoàn trả tồn

###### 4.3.3.37.3.1. Màn hình

![MH02 - Popup Nhập hồ sơ hoàn trả tồn](images/HTT_MH02_Popup_Hoan_tra_ton.png)

###### 4.3.3.37.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | `Nhập hồ sơ hoàn trả tồn` | Control UI: Heading text.<br>- Chế độ xem: `Hồ sơ hoàn trả tồn [Mã hồ sơ]`. |
| Thông tin hướng dẫn | - | - | - | Control UI: Alert (thông tin).<br>- Nội dung: `Ghi nhận kết quả cuối của hồ sơ xem xét trách nhiệm hoàn trả đã làm ngoài hệ thống. Không lập Hội đồng, không trình ký; sau khi lưu không ghi nhận nộp tiền tiếp trên hệ thống.` |
| <a id="htt-vu-viec" name="htt-vu-viec"></a>Vụ việc bồi thường gốc | Enum(String(255)) | Có | Trống | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Chọn hoặc gõ để tìm vụ việc --`.<br>- Ghi chú dưới nhãn: `Hồ sơ tồn Giải quyết yêu cầu bồi thường đã «Hoàn thành» hoặc vụ việc tại Tòa án đã hoàn tất chi trả tiền bồi thường, chưa có hồ sơ hoàn trả.`<br>- Mỗi giá trị hiển thị dạng `[Mã vụ việc] - [Căn cứ chi trả] - [Tên người yêu cầu bồi thường]`.<br>- `[Căn cứ chi trả]`:<br>+ Hồ sơ tồn Giải quyết yêu cầu bồi thường: `Hồ sơ GQBT [Mã hồ sơ GQBT]`.<br>+ Vụ việc tại Tòa án: `Bản án/Quyết định số [Số Bản án/Quyết định]`.<br>- Danh sách gồm vụ việc thuộc phạm vi dữ liệu của người dùng như [MH02 - Popup Chọn vụ việc bồi thường để lập hồ sơ hoàn trả - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#mh02-popup-chon-vu-viec-boi-thuong), chưa có hồ sơ xem xét trách nhiệm hoàn trả theo [TH4 - Vụ việc đã có hồ sơ hoàn trả - Lưu hồ sơ hoàn trả tồn - MH02 - Popup Nhập hồ sơ hoàn trả tồn - Nhập hồ sơ hoàn trả tồn - Công tác bồi thường nhà nước (Website Quản trị)](#htt-kiem-trung) (BA chốt ngày 01/12/2026), thuộc 02 nguồn:<br>+ Hồ sơ tồn Giải quyết yêu cầu bồi thường `Hoàn thành`, gồm cả hồ sơ tồn nhập `Chờ chi trả` rồi hoàn tất chi trả trên hệ thống. Ngày hoàn tất chi trả và số tiền theo [Hồ sơ tồn Giải quyết yêu cầu bồi thường - Điều kiện thực hiện - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#ht-nguon-ho-so-ton) và [Chức năng Liên thông Quyết định giải quyết bồi thường và Kinh phí - MH02 - Màn hình Nhập hồ sơ tồn - Nhập hồ sơ tồn - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_NhapHoSoTon.md#hst-lien-thong).<br>+ Dòng vụ việc tại Tòa án đã hoàn tất chi trả, theo [Vụ việc tại Tòa án - Điều kiện thực hiện - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#ht-nguon-toa-an). Mỗi dòng là 01 giá trị, kể cả khi nhiều dòng cùng `Mã vụ việc`.<br>- Không gồm hồ sơ Giải quyết yêu cầu bồi thường xử lý trên hệ thống (lập hồ sơ hoàn trả bằng nút `Lập hồ sơ hoàn trả mới`).<br>- Sắp xếp theo Ngày hoàn tất chi trả tăng dần, theo [Điều kiện thực hiện - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#ht-dieu-kien).<br>- Click vào ô: mở danh sách ngay dưới ô.<br>- Gõ ký tự: lọc ngay khi gõ, theo chuỗi hiển thị của giá trị, không phân biệt hoa thường, có dấu hay không dấu.<br>- Không có giá trị chọn được hoặc khớp chuỗi đã gõ: danh sách hiển thị 01 dòng [MSG-INF-SYS-001].<br>- Chọn bằng click, hoặc phím mũi tên lên, xuống rồi Enter.<br>- Esc hoặc click ra ngoài ô: đóng danh sách; chưa chọn giá trị thì xóa chữ đã gõ.<br>- Gõ lại sau khi đã chọn: bỏ giá trị đã chọn tới khi chọn giá trị mới. |
| <a id="htt-ket-qua" name="htt-ket-qua"></a>Kết quả xem xét trách nhiệm hoàn trả | Enum(String(50)) | Có | `Hoàn thành` | Control UI: Combobox.<br>- Gồm:<br>+ `Hoàn thành`<br>+ `Miễn hoàn trả`<br>+ `Đình chỉ xem xét hoàn trả`<br>+ `Chấm dứt hoàn trả` |
| <a id="htt-van-ban" name="htt-van-ban"></a>**Khối Quyết định** | - | - | - | Control UI: Section, khung viền đứt theo [Khung văn bản đã ban hành trên giấy - MH02 - Màn hình Nhập hồ sơ tồn - Nhập hồ sơ tồn - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_NhapHoSoTon.md#hst-ky-ngoai).<br>- Tiêu đề khối là tên quyết định theo kết quả:<br>+ `Hoàn thành`: `Quyết định hoàn trả`<br>+ `Miễn hoàn trả`: `Quyết định hoàn trả (miễn hoàn trả)`<br>+ `Đình chỉ xem xét hoàn trả`: `Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả`<br>+ `Chấm dứt hoàn trả`: `Quyết định chấm dứt việc xem xét trách nhiệm hoàn trả` |
| Số văn bản | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập số, ký hiệu văn bản`. |
| Ngày văn bản | Date | Không | Trống | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`. |
| Người ký | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập họ tên, chức vụ người ký`. |
| Đơn vị ban hành | Enum(String(255)) | Có | Đơn vị của tài khoản đăng nhập | Control UI: Combobox. |
| Tài liệu đính kèm của quyết định | List(Object) | Có | 01 dòng tên quyết định + 01 dòng trống | Control UI: Data grid, theo [Bảng Tài liệu đính kèm - MH02 - Màn hình Nhập hồ sơ tồn - Nhập hồ sơ tồn - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_NhapHoSoTon.md#hst-tai-lieu).<br>- Dòng 1 là tên quyết định, có nhãn `Bắt buộc`. |
| Người thi hành công vụ gây thiệt hại | List(Object) | Có | 01 dòng trống | Control UI: Data grid.<br>- Tối thiểu 01 dòng có `Họ và tên`.<br>- Cột luôn có:<br>+ STT<br>+ `Họ và tên`: Input text, bắt buộc.<br>+ `Chức vụ`: Input text, không bắt buộc.<br>+ `Cơ quan trực tiếp quản lý`: Input text, bắt buộc.<br>+ Icon `Xóa`.<br>- Kết quả `Hoàn thành` hoặc `Miễn hoàn trả`: thêm 03 cột:<br>+ `Số tiền phải hoàn trả (đ)`: Input currency, `Decimal(18,0)`, bắt buộc.<br>+ `Số tiền thực tế đã nộp (đ)`: Input currency, `Decimal(18,0)`, bắt buộc.<br>+ `Kết quả`: Combobox, gồm `Hoàn thành` và `Miễn hoàn trả`.<br>- Kết quả `Miễn hoàn trả`: 02 cột số tiền mặc định 0. |
| Tài liệu đính kèm chứng từ | List(Object) | Có (khi hiển thị) | 01 dòng `Chứng từ nộp tiền hoàn trả` + 01 dòng trống | Control UI: Data grid, theo [Bảng Tài liệu đính kèm - MH02 - Màn hình Nhập hồ sơ tồn - Nhập hồ sơ tồn - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_NhapHoSoTon.md#hst-tai-lieu).<br>- Chỉ hiển thị khi kết quả là `Hoàn thành`.<br>- Dòng 1 là `Chứng từ nộp tiền hoàn trả`, có nhãn `Bắt buộc`. |

###### 4.3.3.37.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Hệ thống đóng popup, không lưu dữ liệu. Icon `×` ở góc phải tiêu đề popup có cùng chức năng. |
| 2 | Chọn kết quả xem xét trách nhiệm hoàn trả | Combobox | Hệ thống đổi tiêu đề `Khối Quyết định`, các cột của bảng Người thi hành công vụ gây thiệt hại và hiển thị hoặc ẩn bảng Tài liệu đính kèm chứng từ theo kết quả được chọn. |
| 3 | Thêm người thi hành công vụ | Button | Hệ thống thêm 01 dòng trống vào cuối bảng Người thi hành công vụ gây thiệt hại. |
| 4 | Thêm tài liệu | Button | Hệ thống thêm 01 dòng trống vào cuối bảng Tài liệu đính kèm tương ứng. |
| 5 | Lưu hồ sơ hoàn trả tồn | Button | Chỉ hiển thị ở chế độ nhập. Khi người dùng click nút, Hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới: |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc** (`Vụ việc bồi thường gốc`, `Kết quả xem xét trách nhiệm hoàn trả`, `Đơn vị ban hành`; cột `Cơ quan trực tiếp quản lý`, `Số tiền phải hoàn trả (đ)`, `Số tiền thực tế đã nộp (đ)` của dòng có `Họ và tên` trong bảng Người thi hành công vụ gây thiệt hại): Hệ thống tô viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] dưới ô lỗi và focus vào ô lỗi đầu tiên; không lưu hồ sơ. |
|  |  |  | **TH2 - Chưa có người thi hành công vụ**: Bảng Người thi hành công vụ gây thiệt hại không có dòng nào có `Họ và tên`. Hệ thống hiển thị [MSG-ERR-BTNN-HST-001] dưới bảng; không lưu hồ sơ. |
|  |  |  | **TH3 - Thiếu tệp ở dòng bắt buộc**: Dòng có nhãn `Bắt buộc` của bảng Tài liệu đính kèm chưa có tệp. Hệ thống tô viền đỏ nút `Tải file` của dòng, hiển thị [MSG-ERR-VAL-001] dưới nút `Tải file` của dòng; không lưu hồ sơ. |
| <a id="htt-kiem-trung" name="htt-kiem-trung"></a> |  |  | **TH4 - Vụ việc đã có hồ sơ hoàn trả**: Không rơi vào TH1 đến TH3, nhưng vụ việc đã chọn ở ô `Vụ việc bồi thường gốc` đã có hồ sơ xem xét trách nhiệm hoàn trả (lập mới hoặc nhập tồn), kể cả hồ sơ người dùng khác vừa khởi tạo hoặc vừa nhập. Hệ thống thực hiện:<br>- Kiểm tra như TH Vụ việc đã có hồ sơ hoàn trả của chức năng `Khởi tạo hồ sơ` tại [MH02 - Popup Chọn vụ việc bồi thường để lập hồ sơ hoàn trả - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#mh02-popup-chon-vu-viec-boi-thuong). Hồ sơ tồn Giải quyết yêu cầu bồi thường kiểm tra theo hồ sơ Giải quyết yêu cầu bồi thường.<br>- Hiển thị [MSG-ERR-BTNN-HT-009] dạng Toast. `[Mã vụ việc]`, `[Căn cứ chi trả]` theo vụ việc đã chọn; `[Mã hồ sơ]` là mã hồ sơ hoàn trả đã có.<br>- Làm mới danh sách của ô `Vụ việc bồi thường gốc`, ô về trống.<br>- Giữ dữ liệu đã nhập ở các ô khác.<br>- Không lưu hồ sơ. |
| <a id="htt-ho-so" name="htt-ho-so"></a> |  |  | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Cấp `Mã hồ sơ` hoàn trả mới.<br>- Lưu hồ sơ với thuộc tính `Hồ sơ tồn` = Có. Thuộc tính không đổi trong suốt vòng đời hồ sơ.<br>- Trạng thái hồ sơ bằng kết quả đã chọn. Hồ sơ không chuyển trạng thái tiếp.<br>- Lưu quyết định với Hình thức ký `Ký ngoài`.<br>- Lấy tổng `Số tiền phải hoàn trả` làm `Số tiền phải hoàn trả (đ)` của lưới danh sách.<br>- Ghi `Số tiền thực tế đã nộp` vào lịch sử nộp tiền, kèm ghi chú `Đã nộp trước khi nhập hồ sơ tồn`.<br>- Liên kết hồ sơ với vụ việc bồi thường gốc.<br>- Không tính hồ sơ vào Mẫu số 04 (TT 08/2019) - Tình hình thực hiện trách nhiệm hoàn trả của Báo cáo công tác BTNN, theo [Quy tắc lấy dữ liệu Mẫu số 04 - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-m04-cap-nhat).<br>- Đóng popup, hiển thị [MSG-SUC-BTNN-HST-002] dạng Toast và tải lại MH01. |
