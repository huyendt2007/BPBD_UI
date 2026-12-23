#### 4.3.1.5. Quản lý danh mục dùng chung (Master Data)

##### 4.3.1.5.1. Mục đích
Khai báo và quản lý các **giá trị** của từng Loại danh mục dùng chung (Master Data) của hệ thống Đăng ký biện pháp bảo đảm và Bồi thường nhà nước. Loại danh mục và cấu hình của loại (`Phụ thuộc Loại danh mục`, `Phân quyền theo đơn vị`, `Nguồn giá trị`, `Thuộc tính bổ sung`) phải được khai báo trước tại [Quản lý loại danh mục - Quản trị hệ thống (Website Quản trị)](Quan_ly_loai_danh_muc.md); các trường của giá trị thay đổi theo cấu hình đó. Chức năng gồm:
- Tra cứu, lọc giá trị danh mục theo Mã danh mục, Tên danh mục, Loại danh mục, Trạng thái và giá trị danh mục cha.
- Thêm mới, chỉnh sửa giá trị danh mục.
- Chuyển đổi trạng thái hoạt động (Hoạt động / Ngừng hoạt động) và xóa các giá trị chưa phát sinh ràng buộc dữ liệu.
- Khai báo Đơn vị áp dụng cho từng giá trị của các Loại danh mục có `Phân quyền theo đơn vị` = `Có`.
- Đồng bộ từ TTDLQG giá trị của các Loại danh mục Quốc tịch / Quốc gia [DM_09], Loại giấy tờ pháp lý [DM_10], Giới tính [DM_23], Trạng thái của công dân [DM_59]; với giá trị đồng bộ, mã, tên và trạng thái do TTDLQG cấp được khóa, người dùng không Thêm mới, không Xóa; các thông tin bổ sung (tên tiếng Anh, viết tắt / mô tả, danh mục cha, ghi chú, thứ tự hiển thị, thuộc tính bổ sung) vẫn sửa được. Giá trị `Mã số thuế` của [DM_10] là giá trị bổ sung của hệ thống (không đồng bộ), được Sửa, Xóa như giá trị thường. Chi tiết tích hợp tại [Các bước đồng bộ - Kết nối, chia sẻ dữ liệu với TTDLQG - Tài liệu tích hợp C12 Trung tâm dữ liệu quốc gia](../../../Tai_lieu_tich_hop/2.%20C12_Trung%20tam%20DL%20quoc%20gia/Ket_noi_chia_se_TTDLQG.md).
- Loại hồ sơ [DM_54] có 02 giá trị cố định của hệ thống: người dùng chỉ sửa `Đơn vị áp dụng` của từng giá trị; không Thêm mới, không Xóa, không sửa Mã, Tên, Trạng thái và các thông tin khác.
- Danh sách Loại danh mục, giá trị và màn hình sử dụng tại tệp [Danh sách loại danh mục và giá trị danh mục](../../Tai%20lieu%20tong%20hop/Danh_sach_loai_danh_muc_va_gia_tri_danh_muc.xlsx); giá trị khởi tạo của Loại cơ quan [DM_57] và Chức vụ [DM_58] tại [Danh mục Loại cơ quan và Danh mục Chức vụ - Quản trị hệ thống (Website Quản trị)](Danh%20m%E1%BB%A5c%20Lo%E1%BA%A1i%20c%C6%A1%20quan%20v%C3%A0%20Danh%20m%E1%BB%A5c%20Ch%E1%BB%A9c%20v%E1%BB%A5.md).

*a. Phân quyền*
- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý danh mục - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-danh-muc).

*b. Điều kiện thực hiện*
- Người dùng đã đăng nhập Website Quản trị và có quyền truy cập menu `Quản trị hệ thống` > `Danh mục` > `Quản lý danh mục`.
- Loại danh mục của giá trị đã được khai báo tại Quản lý loại danh mục và đang ở trạng thái `Hoạt động`.
- Hệ thống hoạt động bình thường.

---

##### 4.3.1.5.2. MH01 - Màn hình Tra cứu danh mục dùng chung

###### 4.3.1.5.2.1. Màn hình

![Màn hình Tra cứu danh mục dùng chung](images/MH_DanhMuc_01_Danh_sach.png)

![Màn hình Tra cứu danh mục dùng chung - Lọc Loại danh mục Loại hồ sơ](images/MH_DanhMuc_LoaiYeuCau_01_Danh_sach.png)

![Màn hình Tra cứu danh mục dùng chung - Lọc Loại danh mục đồng bộ từ TTDLQG](images/MH_DanhMuc_04_Dong_bo_TTDLQG.png)

###### 4.3.1.5.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc, tìm kiếm** | - | - | - | Khối điều kiện tìm kiếm danh mục. |
| Mã danh mục | String(50) | Không | Trống | Control UI: Input text, placeholder "Nhập mã danh mục".<br>- Tìm kiếm gần đúng theo Mã danh mục, không phân biệt hoa thường. |
| Tên danh mục | String(255) | Không | Trống | Control UI: Input text, placeholder "Nhập tên danh mục".<br>- Tìm kiếm gần đúng theo Tên danh mục, không phân biệt hoa thường, nhập có dấu hoặc không dấu. |
| Loại danh mục | Enum(String(50)) | Không | Tất cả | Control UI: Combobox có ô tìm kiếm, placeholder "Tất cả".<br>- Danh sách gồm các Loại danh mục trên hệ thống, mỗi lựa chọn hiển thị "[Tên loại danh mục] ([Mã loại danh mục])", ví dụ "Chức vụ (DM_58)".<br>- Người dùng gõ để lọc danh sách theo tên hoặc mã loại, rồi chọn 01 Loại danh mục. |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Hoạt động<br>+ Ngừng hoạt động |
| Áp dụng theo danh mục cha | Enum(String(50)) | Không | Trống | Control UI: Combobox có ô tìm kiếm, nằm hàng thứ hai của bộ lọc.<br>- Khóa mờ (Disabled) với placeholder "Chọn Loại danh mục có danh mục cha" khi bộ lọc `Loại danh mục` chưa chọn hoặc đang chọn Loại danh mục không có Loại danh mục cha.<br>- Mở khi bộ lọc `Loại danh mục` chọn Loại danh mục có Loại danh mục cha. Danh sách gồm các giá trị của Loại danh mục cha, ví dụ chọn Chức vụ [DM_58] thì danh sách gồm các Loại cơ quan *Bộ*, *Cơ quan ngang Bộ*, *Vụ*, *Văn phòng*...<br>- Lọc các giá trị có Mã danh mục cha là giá trị đã chọn và các giá trị không có Mã danh mục cha (áp dụng cho mọi giá trị của loại cha). |
| Tìm kiếm | String(50) | - | - | Control UI: Button.<br>- Nằm ở sát góc bên phải của vùng tìm kiếm lọc, phía dưới các ô nhập liệu tìm kiếm, không nằm cùng hàng với các trường nhập. |
| Xóa bộ lọc | String(50) | - | - | Control UI: Button.<br>- Nằm ở sát góc bên phải của vùng tìm kiếm lọc, cạnh nút Tìm kiếm. |
| **II. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Bảng/Lưới dữ liệu.<br>- Cho phép chọn 10, 20, 50, 100 bản ghi/trang, mặc định 20.<br>- Click vào dòng dữ liệu để mở MH03 ở chế độ Xem chi tiết danh mục.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| STT | Integer(10) | - | - | Control UI: Text hiển thị (Read-only). |
| Mã danh mục | String(50) | - | - | Control UI: Text hiển thị (Read-only). |
| Tên danh mục | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Tên hiển thị tiếng Việt của danh mục. |
| Tên danh mục (EN) | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Tên hiển thị tiếng Anh của danh mục. |
| Loại danh mục | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Nằm sau cột Tên danh mục (EN).<br>- Hiển thị thành 2 dòng gồm:<br>+ Dòng 1: Tên loại danh mục.<br>+ Dòng 2: Mã loại danh mục (chữ nhỏ hơn, màu mờ/xám). |
| Viết tắt / Mô tả | String(1000) | - | - | Control UI: Text hiển thị (Read-only).<br>- Cắt ngắn kèm tooltip nếu nội dung quá dài. |
| Viết tắt / Mô tả (EN) | String(1000) | - | - | Control UI: Text hiển thị (Read-only). |
| Đơn vị áp dụng | String(1000) | - | - | Control UI: Text hiển thị (Read-only).<br>- Tên các đơn vị đã chọn tại `Đơn vị áp dụng` của giá trị danh mục, mỗi đơn vị hiển thị trên 01 dòng.<br>- Hiển thị tối đa 02 đơn vị; nếu nhiều hơn 02 đơn vị thì dòng cuối hiển thị "+[Số đơn vị còn lại] đơn vị khác".<br>- Để trống với giá trị thuộc Loại danh mục có `Phân quyền theo đơn vị` = `Không`. |
| Áp dụng theo danh mục cha | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Nằm trước cột Trạng thái.<br>- Thể hiện giá trị danh mục cha mà bản ghi hiện tại trực thuộc hoặc áp dụng theo (ví dụ: Chức vụ *Bộ trưởng* áp dụng cho Loại cơ quan là *Bộ*).<br>- Hiển thị thành 2 dòng:<br>+ Dòng 1: Tên giá trị danh mục cha đã chọn (ví dụ: *Bộ*, *Phòng*...) hoặc *Mọi [tên loại danh mục cha]* với giá trị không có Mã danh mục cha (ví dụ: *Mọi loại cơ quan*).<br>+ Dòng 2: Tên Loại danh mục cha (màu nhạt, ví dụ: *Loại cơ quan*).<br>- Hiển thị dấu gạch ngang `-` đối với bản ghi thuộc Loại danh mục độc lập (không phụ thuộc loại cha nào). |
| Cột thuộc tính bổ sung | String(500) | - | - | Control UI: Text hiển thị (Read-only).<br>- Nằm sau cột Áp dụng theo danh mục cha, mỗi thuộc tính 01 cột, theo thứ tự đã cấu hình.<br>- Chỉ hiển thị khi bộ lọc `Loại danh mục` đang chọn 01 Loại danh mục có thuộc tính bổ sung bật `Hiện ở danh sách` (cấu hình tại [MH02 - Popup Thêm mới / Cập nhật Loại danh mục - Quản lý loại danh mục - Quản trị hệ thống (Website Quản trị)](Quan_ly_loai_danh_muc.md)).<br>- Tiêu đề cột là Nhãn hiển thị (VI) của thuộc tính; nội dung là giá trị của thuộc tính tại bản ghi.<br>- Ví dụ: lọc Chức vụ [DM_58] thì có cột `Nhóm Lãnh đạo` (thuộc tính `isLeader`), hiển thị `Có` hoặc `Không`. |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge/Tag hiển thị.<br>Gồm:<br>+ Hoạt động<br>+ Ngừng hoạt động |
| Thao tác | String(255) | - | - | Control UI: Nhóm icon thao tác.<br>- `Xem chi tiết`: Luôn hiển thị.<br>- `Sửa`: Luôn hiển thị. Với giá trị thuộc Loại danh mục đồng bộ từ TTDLQG [DM_09], [DM_10], [DM_23], [DM_59], popup Sửa khóa các trường do TTDLQG cấp (xem [MH02](#dm-mh02)). Với giá trị thuộc Loại hồ sơ [DM_54], popup Sửa chỉ cho sửa `Đơn vị áp dụng` (quy tắc 2 tại [Phân quyền theo đơn vị và Đơn vị áp dụng](#dm-don-vi-ap-dung)).<br>- `Xóa`: Không hiển thị với giá trị thuộc Loại danh mục [DM_09], [DM_10], [DM_23], [DM_59] (trừ giá trị `Mã số thuế` của [DM_10]) và Loại hồ sơ [DM_54]. |
| Thêm mới | String(50) | - | - | Control UI: Button.<br>- Nằm phía trên bảng dữ liệu.<br>- Không hiển thị khi hiển thị nút `Đồng bộ từ TTDLQG`.<br>- Không hiển thị khi bộ lọc `Loại danh mục` đang chọn Loại hồ sơ [DM_54]. |
| Đồng bộ lần cuối | DateTime | - | Theo lần đồng bộ gần nhất | Control UI: Label.<br>- Chỉ hiển thị khi bộ lọc `Loại danh mục` đang chọn 01 Loại danh mục đồng bộ từ TTDLQG: Quốc tịch / Quốc gia [DM_09], Loại giấy tờ pháp lý [DM_10], Giới tính [DM_23], Trạng thái của công dân [DM_59].<br>- Nằm phía trên bảng dữ liệu, bên trái nút `Đồng bộ từ TTDLQG`.<br>- Nội dung: `Dữ liệu đồng bộ từ TTDLQG · Đồng bộ lần cuối: dd/mm/yyyy HH:mm` theo Loại danh mục tại bộ lọc. |
| Đồng bộ từ TTDLQG | String(50) | - | - | Control UI: Button.<br>- Chỉ hiển thị khi bộ lọc `Loại danh mục` đang chọn 01 Loại danh mục đồng bộ từ TTDLQG: Quốc tịch / Quốc gia [DM_09], Loại giấy tờ pháp lý [DM_10], Giới tính [DM_23], Trạng thái của công dân [DM_59].<br>- Nằm phía trên bảng dữ liệu, thay vị trí nút `Thêm mới`. |

###### 4.3.1.5.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút "Tìm kiếm":<br>- **TH Không có dữ liệu**: Bảng hiển thị duy nhất 01 dòng căn giữa với nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"* và các nút điều hướng bị khóa mờ.<br>- **TH Có dữ liệu**: Hiển thị danh sách các bản ghi danh mục thỏa mãn điều kiện lọc. |
| 2 | Xóa bộ lọc | Button | Đưa toàn bộ các trường trong bộ lọc tìm kiếm về giá trị mặc định (`Mã danh mục` = Trống, `Tên danh mục` = Trống, `Loại danh mục` = Tất cả, `Trạng thái` = Tất cả, `Áp dụng theo danh mục cha` = Trống và khóa mờ) và tải lại danh sách ban đầu. |
| 3 | Thêm mới | Button | Mở **[MH02 - Popup Thêm mới / Cập nhật giá trị danh mục - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](#dm-mh02)** ở trạng thái rỗng để nhập mới. Nếu bộ lọc `Loại danh mục` đang chọn 01 Loại danh mục thì tự động điền sẵn Loại danh mục đó. |
| 4 | Xem chi tiết | Icon | Mở **MH03 - Popup Xem chi tiết giá trị danh mục** hiển thị toàn bộ thông tin chi tiết của bản ghi ở chế độ chỉ đọc. |
| 5 | Sửa | Icon | Mở **MH02 - Popup Thêm mới / Cập nhật giá trị danh mục** và tải toàn bộ dữ liệu hiện tại của bản ghi để chỉnh sửa. |
| 6 | Xóa | Icon | Mở **[POPUP-CFM-001]** với `Loại thao tác` là `Xóa` kèm thông báo xác nhận [MSG-CFM-SYS-001]:<br>- **TH1 (Danh mục đang được sử dụng)**: Danh mục đã được sử dụng trong các hồ sơ, tài khoản hoặc đang làm Danh mục cha cho các danh mục con khác $\rightarrow$ Hệ thống chặn xóa, hiển thị cảnh báo lỗi yêu cầu chuyển trạng thái sang Ngừng hoạt động.<br>- **TH Hợp lệ**: Khi người dùng chọn "Xác nhận", hệ thống xóa bản ghi khỏi CSDL, ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-001] và làm mới danh sách bảng kết quả. |
| 7 | Click dòng dữ liệu | Row Click | Mở **MH03 - Popup Xem chi tiết giá trị danh mục** tương tự thao tác Xem chi tiết. |
| 8 | Đồng bộ từ TTDLQG | Button | Khi người dùng click nút:<br>- Hệ thống khóa nút, đổi nhãn thành `Đang đồng bộ...`.<br>- Hệ thống lấy toàn bộ giá trị của Loại danh mục tại bộ lọc từ TTDLQG theo link tại cột `API chia sẻ qua LGSP`, sheet `API chia sẻ & Đối soát` - [Danh sách API chia sẻ - Tài liệu tích hợp C12 Trung tâm dữ liệu quốc gia](../../../Tai_lieu_tich_hop/2.%20C12_Trung%20tam%20DL%20quoc%20gia/20261030_Danh%20s%C3%A1ch%20API%20chia%20s%E1%BA%BB.xlsx), dòng:<br>+ [DM_09]: `Danh mục Quốc Gia`.<br>+ [DM_10]: `Danh mục Loại giấy tờ tùy thân`.<br>+ [DM_23]: `Danh mục Giới tính`.<br>+ [DM_59]: `Trạng thái của công dân`.<br>- **TH1 - Lỗi kết nối hoặc TTDLQG trả về lỗi**: Hệ thống giữ nguyên dữ liệu hiện có, mở lại nút và hiển thị [MSG-ERR-SYS-002].<br>- **TH2 - Thành công**:<br>+ Thêm mới giá trị chưa có trên hệ thống; cập nhật giá trị đã có theo `Mã danh mục` (mã giá trị trên TTDLQG).<br>+ Giá trị không còn trong dữ liệu TTDLQG: không xóa, chuyển `Trạng thái` sang `Ngừng hoạt động`.<br>+ Không thay đổi giá trị `Mã số thuế` của [DM_10].<br>+ Gửi tổng số bản ghi nhận được về TTDLQG theo link tại cột `API đối soát qua LGSP` cùng dòng.<br>+ Cập nhật `Đồng bộ lần cuối`, ghi Audit Log, làm mới danh sách, mở lại nút và hiển thị [MSG-SUC-SYS-002].<br>- **TH3 - Cập nhật dữ liệu thành công, gửi đối soát lỗi**: Hệ thống giữ dữ liệu đã cập nhật, cập nhật `Đồng bộ lần cuối`, ghi Audit Log, mở lại nút và hiển thị [MSG-WRN-SYS-003]; người dùng bấm lại `Đồng bộ từ TTDLQG` để gửi lại đối soát.<br>- Chi tiết tích hợp tại [Các bước đồng bộ - Kết nối, chia sẻ dữ liệu với TTDLQG - Tài liệu tích hợp C12 Trung tâm dữ liệu quốc gia](../../../Tai_lieu_tich_hop/2.%20C12_Trung%20tam%20DL%20quoc%20gia/Ket_noi_chia_se_TTDLQG.md). |

---

<a id="dm-mh02"></a>
##### 4.3.1.5.3. MH02 - Popup Thêm mới / Cập nhật giá trị danh mục

###### 4.3.1.5.3.1. Màn hình

![Popup Thêm mới / Cập nhật giá trị danh mục](images/MH_DanhMuc_02_Them_sua.png)

![Popup Cập nhật Danh mục - Loại hồ sơ, trường Đơn vị áp dụng](images/MH_DanhMuc_LoaiYeuCau_02_Cap_nhat_Don_vi_ap_dung.png)

###### 4.3.1.5.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Form Danh mục** | - | - | - | Hiển thị dạng Popup Modal.<br>- Tiêu đề popup: `Thêm mới giá trị danh mục` (Thêm mới), `Cập nhật giá trị danh mục` (Sửa).<br>- Sửa giá trị thuộc Loại hồ sơ [DM_54]: chỉ khối `Đơn vị áp dụng` cho phép sửa, các trường khác khóa chỉ đọc (Read-only) (quy tắc 2 tại [Phân quyền theo đơn vị và Đơn vị áp dụng](#dm-don-vi-ap-dung)). |
| Loại danh mục | Enum(String(50)) | Có | Lựa chọn hiện tại (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Danh sách lấy từ các Loại danh mục đang hoạt động.<br>- Thêm mới: danh sách không gồm Loại danh mục đồng bộ từ TTDLQG [DM_09], [DM_10], [DM_23], [DM_59] và Loại hồ sơ [DM_54].<br>- Khóa chỉ đọc (Read-only) khi ở chế độ Sửa. |
| Mã danh mục | String(50) | Có | Tự động sinh (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Text hiển thị (Read-only).<br>- `Nguồn giá trị` = `Nhập tay`: tự động sinh mã định danh duy nhất. Nguồn khác: mã lấy theo nguồn, theo [Nguồn giá trị](#dm-nguon-gia-tri).<br>- Không cho phép sửa. |
| Tên danh mục | String(255) | Có | Trống (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập tên tiếng Việt của danh mục.<br>- Áp dụng quy tắc bắt buộc [BR-VAL-001].<br>- Khóa chỉ đọc (Read-only) khi Sửa giá trị thuộc Loại danh mục đồng bộ từ TTDLQG [DM_09], [DM_10], [DM_23], [DM_59], trừ giá trị `Mã số thuế` của [DM_10]. |
| Tên danh mục (EN) | String(255) | Không | Trống (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập tên tiếng Anh của danh mục. |
| Viết tắt / Mô tả | Text(2000) | Tùy điều kiện | Trống (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Bắt buộc đối với các loại danh mục đặc thù (như Tooltip, Mẫu email...). |
| Viết tắt / Mô tả (EN) | Text(2000) | Tùy điều kiện | Trống (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Bắt buộc đối với các loại danh mục đặc thù cần đa ngôn ngữ. |
| <a id="dm-danh-muc-cha"></a>Danh mục cha (Trực thuộc) | Enum(String(50)) | Có (khi trường hiển thị) | Trống (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Ô nhập có gợi ý (Autocomplete) theo [Ô nhập có gợi ý (Autocomplete) - Quy tắc xử lý dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#qt-o-nhap-goi-y).<br>- Chỉ hiển thị khi Loại danh mục có `Phụ thuộc Loại danh mục` (cấu hình tại [Phụ thuộc Loại danh mục - MH02 - Popup Thêm mới / Cập nhật Loại danh mục - Quản lý loại danh mục - Quản trị hệ thống (Website Quản trị)](Quan_ly_loai_danh_muc.md#ldm-phu-thuoc)); ẩn với Loại danh mục độc lập.<br>- Nhãn trường là Tên của Loại danh mục cha; ví dụ Chức vụ [DM_58] phụ thuộc Loại cơ quan [DM_57] thì nhãn là "Loại cơ quan", placeholder "Nhập tên loại cơ quan".<br>- Danh sách gợi ý gồm `-- Mọi [tên loại danh mục cha] --` (ví dụ `-- Mọi loại cơ quan --`) và các giá trị đang hoạt động của Loại danh mục cha.<br>- Chọn 01 giá trị của loại cha: giá trị đang khai báo có Mã danh mục cha là giá trị đã chọn; tại các ô chọn nghiệp vụ, giá trị chỉ hiển thị khi giá trị cha đang xét đúng là giá trị đã chọn (ví dụ Chức vụ `Giám đốc` của Loại cơ quan `Sở` chỉ hiển thị cho đơn vị thuộc Loại cơ quan `Sở`).<br>- Chọn `-- Mọi [tên loại danh mục cha] --`: giá trị không có Mã danh mục cha, áp dụng cho mọi giá trị của Loại danh mục cha và hiển thị tại ô chọn nghiệp vụ với mọi giá trị cha.<br>- Hệ thống không phân biệt danh mục dạng cây: bảng tại MH01 và các ô chọn nghiệp vụ hiển thị danh sách phẳng, chỉ lọc theo Mã danh mục cha. |
| <a id="dm-thuoc-tinh-bo-sung"></a>Thuộc tính bổ sung | Theo Kiểu dữ liệu của thuộc tính | Theo cấu hình `Bắt buộc` của thuộc tính | Giá trị mặc định của thuộc tính (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Theo Kiểu dữ liệu của thuộc tính: Input text (Chữ), Input number (Số), Toggle (Có/Không), Datepicker (Ngày), Combobox gồm các lựa chọn đã khai (Danh sách lựa chọn), Combobox gồm các giá trị đang hoạt động của Loại danh mục được chọn (Giá trị danh mục khác).<br>- Mỗi thuộc tính bổ sung của Loại danh mục 01 trường, nhãn trường là Nhãn hiển thị (VI), theo thứ tự đã cấu hình tại [MH02 - Popup Thêm mới / Cập nhật Loại danh mục - Quản lý loại danh mục - Quản trị hệ thống (Website Quản trị)](Quan_ly_loai_danh_muc.md#ldm-thuoc-tinh).<br>- Chỉ hiển thị với Loại danh mục có thuộc tính bổ sung; ẩn với các loại danh mục khác.<br>- Thuộc tính bật `Bắt buộc` mà bỏ trống: áp dụng TH1 của chức năng `Lưu`.<br>- Ví dụ: Chức vụ [DM_58] có thuộc tính hệ thống `Nhóm Lãnh đạo` (mã `isLeader`, kiểu Có/Không, Control UI Toggle, dòng hướng dẫn "Cán bộ có chức vụ này thuộc Nhóm Lãnh đạo của đơn vị mình."): bật thì Chức vụ thuộc Nhóm Lãnh đạo; thuộc tính dùng để lập danh sách người ký các cấp và Người ký khi Ký ngoài, theo [Nhóm Lãnh đạo của đơn vị - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#tkcb-nhom-lanh-dao). |
| **Đơn vị áp dụng** | List(String) | Có (chỉ với Loại danh mục có `Phân quyền theo đơn vị` = `Có`) | Trống (Thêm mới) / Theo bản ghi (Sửa) | Khối chọn đơn vị trên cây Cơ cấu tổ chức, gồm các thành phần bên dưới (các dòng bắt đầu bằng `+`).<br>- Chỉ hiển thị khi Loại danh mục có `Phân quyền theo đơn vị` = `Có`.<br>- Dòng hướng dẫn: "Chọn đơn vị cha thì áp dụng cho toàn bộ đơn vị trực thuộc. Chỉ người dùng thuộc đơn vị áp dụng mới thấy giá trị này tại các ô chọn và bộ lọc." |
| + Lọc theo loại cơ quan | String(255) | Không | Trống | Control UI: Ô nhập có gợi ý (Autocomplete) theo [Ô nhập có gợi ý (Autocomplete) - Quy tắc xử lý dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#qt-o-nhap-goi-y), placeholder "Nhập tên loại cơ quan".<br>- Danh sách gợi ý gồm `-- Tất cả loại cơ quan --` và các giá trị đang hoạt động của Danh mục Loại cơ quan [DM_57].<br>- Chọn 01 Loại cơ quan: cây đơn vị chỉ gồm các đơn vị thuộc Loại cơ quan đã chọn và các đơn vị cấp trên của chúng; đơn vị cấp trên không thuộc Loại cơ quan đã chọn chỉ hiển thị để xác định vị trí, không chọn được.<br>- Chọn `-- Tất cả loại cơ quan --` hoặc xóa nội dung: bỏ điều kiện lọc theo Loại cơ quan.<br>- Loại cơ quan của từng đơn vị lấy theo thông tin đơn vị tại Cơ cấu tổ chức. |
| + Tìm kiếm đơn vị | String(255) | Không | Trống | Control UI: Input text, placeholder "Nhập mã hoặc tên đơn vị".<br>- Tìm kiếm gần đúng theo Mã đơn vị hoặc Tên đơn vị, không phân biệt hoa thường, nhập có dấu hoặc không dấu; lọc trực tiếp trên cây đơn vị khi nhập.<br>- Cây đơn vị chỉ gồm các đơn vị thỏa điều kiện và các đơn vị cấp trên của chúng; đơn vị cấp trên không thỏa điều kiện chỉ hiển thị để xác định vị trí, không chọn được.<br>- Không có đơn vị thỏa điều kiện: cây hiển thị "Không tìm thấy đơn vị phù hợp". |
| + Chọn tất cả đơn vị | Boolean | Không | Theo dữ liệu đã chọn | Control UI: Checkbox, nhãn "Chọn tất cả đơn vị ([Số đơn vị thỏa điều kiện tìm kiếm])".<br>- Tích chọn: chọn toàn bộ đơn vị thỏa điều kiện `Lọc theo loại cơ quan` và `Tìm kiếm đơn vị` hiện tại; không nhập điều kiện thì chọn toàn bộ đơn vị trên cây.<br>- Bỏ tích: bỏ chọn các đơn vị thỏa điều kiện tìm kiếm hiện tại.<br>- Ở trạng thái đã tích khi mọi đơn vị thỏa điều kiện đều đã chọn (chọn trực tiếp hoặc theo đơn vị cha).<br>- Khóa khi không có đơn vị thỏa điều kiện. |
| + Cây đơn vị | List(String) | - | Thu gọn, chỉ hiển thị đơn vị cấp cao nhất | Control UI: Cây chọn nhiều (Tree Multi-select) theo cây Cơ cấu tổ chức.<br>- Mỗi dòng gồm: biểu tượng thu gọn/mở rộng (chỉ với đơn vị có đơn vị trực thuộc), checkbox, "[Tên đơn vị] ([Mã đơn vị])", "• [Tên loại cơ quan]" (nếu đơn vị có Loại cơ quan).<br>- Thu gọn/mở rộng theo từng đơn vị: click biểu tượng tại dòng đơn vị để ẩn/hiện các đơn vị trực thuộc trực tiếp của đơn vị đó; không ảnh hưởng đến các đơn vị khác trên cây.<br>- Khi nhập hoặc thay đổi điều kiện `Lọc theo loại cơ quan`, `Tìm kiếm đơn vị`: cây mở rộng các cấp của kết quả; người dùng vẫn thu gọn/mở rộng được từng đơn vị.<br>- Cho phép tích chọn 01 hoặc nhiều đơn vị.<br>- Chọn đơn vị cha thì áp dụng cho toàn bộ đơn vị trực thuộc: các đơn vị con hiển thị đã chọn, bị khóa, kèm nhãn "(áp dụng theo đơn vị cha)"; không chọn riêng được. |
| + Danh sách đơn vị đã chọn | List(String) | - | Theo dữ liệu đã chọn | Control UI: Danh sách thẻ (Tag), hiển thị dưới khối chọn đơn vị.<br>- Mỗi đơn vị đã chọn 01 thẻ "[Tên đơn vị]" kèm nút `x` để bỏ chọn đơn vị đó.<br>- Hiển thị tối đa 05 thẻ; còn lại hiển thị thẻ "+[Số đơn vị còn lại] đơn vị", click để hiển thị toàn bộ. |
| Ghi chú | Text(2000) | Không | Trống (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Ghi chú nội bộ của giá trị danh mục. |
| Thứ tự hiển thị | Integer(10) | Không | Trống (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Input number, nằm sau trường Ghi chú.<br>- Thứ tự của giá trị trong danh sách lựa chọn của Loại danh mục tại các màn hình nghiệp vụ; số nhỏ hiển thị trước. |
| Trạng thái | Enum(String(50)) | Có | Hoạt động (Thêm mới) / Theo bản ghi (Sửa) | Control UI: Combobox / Radio.<br>Gồm:<br>+ Hoạt động<br>+ Ngừng hoạt động<br>- Khóa chỉ đọc (Read-only) khi Sửa giá trị thuộc Loại danh mục đồng bộ từ TTDLQG [DM_09], [DM_10], [DM_23], [DM_59], trừ giá trị `Mã số thuế` của [DM_10]. |

###### 4.3.1.5.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Kiểm tra dữ liệu trên form:<br>- **TH1 (Bỏ trống trường bắt buộc)**: Vi phạm quy tắc [BR-VAL-001]. Highlight viền đỏ ô lỗi đầu tiên, hiển thị thông báo lỗi [MSG-ERR-VAL-001] và focus con trỏ vào ô lỗi.<br>- **TH2 (Sai định dạng / Độ dài)**: Dữ liệu vi phạm quy tắc [BR-VAL-002] hoặc [BR-VAL-003] $\rightarrow$ Highlight viền đỏ ô lỗi, hiển thị thông báo lỗi [MSG-ERR-VAL-002] hoặc [MSG-ERR-VAL-003] và focus con trỏ.<br>- **TH2b (Chưa chọn Đơn vị áp dụng)**: Loại danh mục có `Phân quyền theo đơn vị` = `Có` và chưa chọn đơn vị nào tại `Đơn vị áp dụng` $\rightarrow$ Hiển thị dưới trường thông báo lỗi "Vui lòng chọn ít nhất một đơn vị áp dụng." và không lưu.<br>- **TH3 (Trùng lặp dữ liệu)**: Kiểm tra trùng `Tên danh mục` trong cùng một `Loại danh mục` đối với các bản ghi đang ở trạng thái `Hoạt động` (khi Sửa loại trừ chính bản ghi đang xử lý). Nếu trùng, hiển thị thông báo lỗi [MSG-ERR-VAL-009].<br>- **TH Hợp lệ**: Lưu thông tin vào CSDL, ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-001], đóng popup và làm mới danh sách dữ liệu tại MH01. Dữ liệu có trạng thái "Ngừng hoạt động" sẽ không xuất hiện trong các combobox nghiệp vụ mới nhưng vẫn duy trì toàn vẹn dữ liệu cho các hồ sơ lịch sử. |
| 2 | Hủy | Button | Đóng Popup Modal, hủy bỏ các thay đổi và quay lại màn hình chính. |

---

##### 4.3.1.5.4. MH03 - Popup Xem chi tiết giá trị danh mục

###### 4.3.1.5.4.1. Màn hình

![Popup Xem chi tiết giá trị danh mục](images/MH_DanhMuc_03_Xem_chi_tiet.png)

![Popup Xem chi tiết giá trị danh mục - Loại hồ sơ, trường Đơn vị áp dụng](images/MH_DanhMuc_LoaiYeuCau_03_Xem_chi_tiet.png)

###### 4.3.1.5.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Form Danh mục** | - | - | - | Hiển thị dạng Popup Modal chuẩn chỉ đọc. |
| Loại danh mục | String(50) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Mã danh mục | String(50) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Tên danh mục | String(255) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Tên danh mục (EN) | String(255) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Viết tắt / Mô tả | Text(2000) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Viết tắt / Mô tả (EN) | Text(2000) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Danh mục cha (Trực thuộc) | String(50) | - | Theo thông tin bản ghi | Chỉ đọc. Chỉ hiển thị khi Loại danh mục có `Phụ thuộc Loại danh mục`.<br>- Nhãn trường là Tên của Loại danh mục cha (ví dụ Chức vụ [DM_58]: "Loại cơ quan").<br>- Hiển thị Tên giá trị cha; giá trị không có Mã danh mục cha hiển thị `Mọi [tên loại danh mục cha]`. |
| Thuộc tính bổ sung | Theo Kiểu dữ liệu của thuộc tính | - | Theo thông tin bản ghi | Chỉ đọc. Mỗi thuộc tính bổ sung của Loại danh mục 01 trường, nhãn trường là Nhãn hiển thị (VI), theo thứ tự đã cấu hình; ẩn với các loại danh mục không có thuộc tính bổ sung.<br>- Ví dụ: Chức vụ [DM_58] có trường `Nhóm Lãnh đạo`, hiển thị `Có` hoặc `Không`. |
| Đơn vị áp dụng | List(String) | - | Theo thông tin bản ghi | Chỉ đọc. Chỉ hiển thị với Loại danh mục có `Phân quyền theo đơn vị` = `Có`.<br>- Mỗi đơn vị đã chọn 01 dòng "• [Tên đơn vị]"; đơn vị có đơn vị trực thuộc thêm "(gồm đơn vị trực thuộc)".<br>- Chưa chọn: "Chưa chọn". |
| Ghi chú | Text(2000) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Thứ tự hiển thị | Integer(10) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Trạng thái | String(50) | - | Theo thông tin bản ghi | Chỉ đọc. |

###### 4.3.1.5.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button / Icon | Đóng Popup Modal Xem chi tiết và quay lại màn hình chính MH01. |
| 2 | Cập nhật | Button | Chuyển trực tiếp từ Popup Xem chi tiết sang Popup Thêm mới / Cập nhật giá trị danh mục (MH02) ở chế độ Chỉnh sửa dữ liệu của bản ghi hiện tại.<br>- Luôn hiển thị. Với giá trị thuộc Loại danh mục đồng bộ từ TTDLQG [DM_09], [DM_10], [DM_23], [DM_59], popup Sửa khóa Mã, Tên và Trạng thái. Với giá trị thuộc Loại hồ sơ [DM_54], popup Sửa chỉ cho sửa `Đơn vị áp dụng`. |

---

<a id="dm-don-vi-ap-dung"></a>
##### 4.3.1.5.5. Phân quyền theo đơn vị và Đơn vị áp dụng

| STT | Nội dung | Quy tắc |
| :--- | :--- | :--- |
| 1 | Phân quyền theo đơn vị | Cấu hình theo từng Loại danh mục tại trường `Phân quyền theo đơn vị` (`Có` / `Không`) của [MH02 - Popup Thêm mới / Cập nhật Loại danh mục - Quản lý loại danh mục - Quản trị hệ thống (Website Quản trị)](Quan_ly_loai_danh_muc.md).<br>- `Có`: mỗi giá trị của Loại danh mục có trường `Đơn vị áp dụng`, bắt buộc, chọn 01 hoặc nhiều đơn vị trên cây Cơ cấu tổ chức.<br>- `Không`: giá trị của Loại danh mục không có trường `Đơn vị áp dụng` và không bị giới hạn theo đơn vị.<br>- `Phân quyền theo đơn vị` chỉ giới hạn giá trị danh mục hiển thị cho người dùng theo đơn vị (phạm vi dữ liệu). Quyền thao tác theo Ma trận phân quyền của phân hệ. |
| 2 | Loại danh mục Loại hồ sơ | Mã `DM_54`, tên "Loại hồ sơ", dùng cho phân hệ Bồi thường nhà nước; `Phân quyền theo đơn vị` = `Có`.<br>- Gồm 02 giá trị:<br>+ `LYC_01` - Xác định cơ quan giải quyết bồi thường.<br>+ `LYC_02` - Giải quyết yêu cầu bồi thường.<br>- Đơn vị được áp dụng từng giá trị theo cấu hình tại trường `Đơn vị áp dụng`.<br>- 02 giá trị là giá trị cố định của hệ thống: không Thêm mới, không Xóa.<br>- Khi Sửa, chỉ cho phép sửa `Đơn vị áp dụng`; `Mã danh mục`, `Tên danh mục`, `Trạng thái` và các trường khác khóa chỉ đọc (Read-only).<br>- Danh sách hồ sơ theo quy tắc 5.<br>- Thao tác trên hồ sơ theo [Tiếp nhận hồ sơ - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-tiep-nhan) và [Xác định cơ quan giải quyết bồi thường - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-xac-dinh-cqgqbt). |
| 3 | Chọn đơn vị | Người dùng lọc cây đơn vị theo `Lọc theo loại cơ quan` (Danh mục Loại cơ quan [DM_57]) và tìm theo Mã hoặc Tên đơn vị; thu gọn/mở rộng theo từng đơn vị trên cây; dùng `Chọn tất cả đơn vị` để chọn toàn bộ đơn vị thỏa điều kiện tìm kiếm. Chi tiết tại [MH02 - Popup Thêm mới / Cập nhật giá trị danh mục - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](#dm-mh02). |
| 4 | Đơn vị cha | Chọn đơn vị cha thì giá trị áp dụng cho toàn bộ đơn vị trực thuộc các cấp.<br>- Trên cây, đơn vị con của đơn vị đã chọn hiển thị đã chọn, bị khóa, kèm nhãn "(áp dụng theo đơn vị cha)".<br>- Khi chọn đơn vị cha, các đơn vị con đã chọn riêng trước đó được bỏ khỏi dữ liệu lưu (chỉ lưu đơn vị cha). |
| 5 | Hiệu lực tại các màn hình nghiệp vụ | Với Loại danh mục có `Phân quyền theo đơn vị` = `Có`: ô chọn và bộ lọc dùng Loại danh mục đó ở mọi màn hình chỉ hiển thị giá trị ở trạng thái `Hoạt động` có Đơn vị áp dụng chứa đơn vị của người dùng hoặc một đơn vị cấp trên của đơn vị đó.<br>Loại hồ sơ [DM_54] áp dụng tại: [Tiếp nhận hồ sơ - Tiếp nhận hồ sơ - Bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md); [Xác định cơ quan giải quyết bồi thường - Xác định cơ quan giải quyết bồi thường - Bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md).<br>- Danh sách hồ sơ chỉ gồm hồ sơ có Loại hồ sơ áp dụng cho người dùng.<br>- Màn hình Xác định cơ quan giải quyết bồi thường: danh sách hồ sơ theo phạm vi dữ liệu tại [Xác định cơ quan giải quyết bồi thường - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-xac-dinh-cqgqbt).<br>- Đơn vị của người dùng chưa được áp dụng `LYC_01` và người dùng không có phạm vi xem hồ sơ Xác định cơ quan giải quyết bồi thường: màn hình hiển thị thông báo "Loại hồ sơ "Xác định cơ quan giải quyết bồi thường" chưa áp dụng cho đơn vị [Tên đơn vị].". |
| 6 | Ghi chú | Quy tắc chọn đơn vị cha áp dụng cho đơn vị trực thuộc được áp dụng theo mặc định, chưa được xác nhận chính thức. |

---

<a id="dm-nguon-gia-tri"></a>
##### 4.3.1.5.6. Nguồn giá trị

Cách lấy Mã, Tên của giá trị danh mục theo `Nguồn giá trị` của Loại danh mục (cấu hình tại [Nguồn giá trị - MH02 - Popup Thêm mới / Cập nhật Loại danh mục - Quản lý loại danh mục - Quản trị hệ thống (Website Quản trị)](Quan_ly_loai_danh_muc.md#ldm-nguon-gia-tri)):

| STT | Nguồn giá trị | Quy tắc tại MH02 - Popup Thêm mới / Cập nhật giá trị danh mục |
| :--- | :--- | :--- |
| 1 | `Nhập tay` | `Mã danh mục` tự động sinh; người dùng nhập `Tên danh mục` và các thông tin khác. |
| 2 | `Lấy từ đơn vị` | Popup có thêm trường `Chọn đơn vị` (bắt buộc), nằm sau trường `Loại danh mục`. Control UI: Cây chọn 01 đơn vị (Tree Single-select) theo cây Cơ cấu tổ chức; cách lọc, tìm kiếm giống khối `Đơn vị áp dụng`.<br>- `Mã danh mục` lấy theo Mã đơn vị đã chọn, chỉ đọc.<br>- `Tên danh mục` điền sẵn Tên đơn vị đã chọn, người dùng sửa được.<br>- Khi Sửa: khóa `Chọn đơn vị`. |
| 3 | `Lấy từ địa bàn` | Popup có thêm trường `Chọn địa bàn` (bắt buộc), nằm sau trường `Loại danh mục`. Control UI: Ô nhập có gợi ý theo [Ô nhập có gợi ý (Autocomplete) - Quy tắc xử lý dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#qt-o-nhap-goi-y); danh sách gợi ý gồm các tỉnh/thành, phường/xã đang hoạt động của [Quản lý danh mục địa bàn - Quản trị hệ thống (Website Quản trị)](Quan_ly_danh_muc_dia_ban.md).<br>- `Mã danh mục` lấy theo mã địa bàn đã chọn, chỉ đọc.<br>- `Tên danh mục` điền sẵn tên địa bàn đã chọn, người dùng sửa được.<br>- Khi Sửa: khóa `Chọn địa bàn`. |
| 4 | `Đồng bộ từ TTDLQG` | Không Thêm mới, không Xóa trên giao diện; `Mã danh mục`, `Tên danh mục`, `Trạng thái` do TTDLQG cấp được khóa; giá trị được cập nhật bằng chức năng `Đồng bộ từ TTDLQG` của MH01. |
