#### 4.3.1.5.2. Quản lý loại danh mục

##### 4.3.1.5.2.1. Mục đích
Khai báo các Loại danh mục dùng chung (Master Data Types) mà hệ thống sử dụng và cấu hình chung của từng loại: `Phụ thuộc Loại danh mục`, `Phân quyền theo đơn vị`, `Nguồn giá trị` và `Thuộc tính bổ sung`. Loại danh mục phải được khai báo tại đây trước, sau đó mới khai báo giá trị của loại tại [Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](Quan_ly_danh_muc.md). Mỗi cấu hình làm màn hình giá trị danh mục có thêm trường hoặc đổi cách nhập; ảnh hưởng của từng cấu hình mô tả tại trường tương ứng của MH02 bên dưới. Chức năng gồm:
- Tra cứu, tìm kiếm và hiển thị danh sách các Loại danh mục.
- Khởi tạo mới, cập nhật thông tin và chuyển đổi trạng thái hoạt động (Hoạt động / Ngừng hoạt động) của Loại danh mục.
- Xóa các Loại danh mục chưa phát sinh giá trị danh mục và không phải Loại danh mục hệ thống.
- Danh sách Loại danh mục, Loại danh mục hệ thống, giá trị và màn hình sử dụng tại tệp [Danh sách loại danh mục và giá trị danh mục](../../Tai%20lieu%20tong%20hop/Danh_sach_loai_danh_muc_va_gia_tri_danh_muc.xlsx).

*a. Phân quyền*
- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý loại danh mục - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-loai-danh-muc).

*b. Điều kiện thực hiện*
- Người dùng đã đăng nhập Website Quản trị và có quyền truy cập menu `Quản trị hệ thống` > `Danh mục` > `Quản lý loại danh mục`.
- Hệ thống hoạt động bình thường.

*c. Quy tắc chung*
- Loại danh mục hệ thống: Loại danh mục mà chức năng nghiệp vụ đọc theo mã, ví dụ Loại cơ quan [DM_57], Chức vụ [DM_58] và các Loại danh mục đồng bộ từ TTDLQG. Loại danh mục hệ thống được khởi tạo cùng hệ thống, không khai báo trên giao diện; không cho Xóa; khi Sửa khóa `Mã loại danh mục`, `Phụ thuộc Loại danh mục`, `Nguồn giá trị` và các thuộc tính hệ thống.
- Thuộc tính hệ thống: thuộc tính bổ sung mà chức năng nghiệp vụ đọc theo mã, ví dụ `isLeader` (Nhóm Lãnh đạo) của Chức vụ [DM_58]; không cho xóa, khóa `Mã thuộc tính` và `Kiểu dữ liệu`.
- Danh sách Loại danh mục hệ thống và thuộc tính hệ thống tại sheet `Loại danh mục` của tệp [Danh sách loại danh mục và giá trị danh mục](../../Tai%20lieu%20tong%20hop/Danh_sach_loai_danh_muc_va_gia_tri_danh_muc.xlsx).

---

##### 4.3.1.5.2.2. MH01 - Màn hình Tra cứu loại danh mục

###### 4.3.1.5.2.2.1. Màn hình

![Màn hình Tra cứu loại danh mục](images/MH_LoaiDanhMuc_01_Danh_sach.png)

###### 4.3.1.5.2.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Bộ lọc, tìm kiếm** | - | - | - | Khối điều kiện tìm kiếm loại danh mục. |
| Mã loại danh mục | String(50) | Không | Trống | Control UI: Input text.<br>- Tìm kiếm chính xác hoặc tương đối theo Mã loại danh mục. |
| Tên loại danh mục | String(255) | Không | Trống | Control UI: Input text.<br>- Tìm kiếm chính xác hoặc tương đối theo Tên loại danh mục. |
| Trạng thái | Enum(String(50)) | Không | Tất cả | Control UI: Combobox.<br>Gồm:<br>+ Tất cả<br>+ Hoạt động<br>+ Ngừng hoạt động |
| Tìm kiếm | String(50) | - | - | Control UI: Button.<br>- Nằm ở sát góc bên phải của vùng tìm kiếm lọc, phía dưới các ô nhập liệu tìm kiếm, không nằm cùng hàng với các trường nhập. |
| Xóa bộ lọc | String(50) | - | - | Control UI: Button.<br>- Nằm ở sát góc bên phải của vùng tìm kiếm lọc, cạnh nút Tìm kiếm. |
| **II. Bảng danh sách kết quả** | - | - | 20 bản ghi/trang | Control UI: Bảng/Lưới dữ liệu.<br>- Mặc định khi truy cập màn hình: Hiển thị toàn bộ danh sách các Loại danh mục trong hệ thống.<br>- Quy tắc sắp xếp mặc định: Sắp xếp theo Mã loại danh mục tăng dần. Hỗ trợ sắp xếp động (Sortable) khi click vào tiêu đề các cột.<br>- Cho phép chọn 10, 20, 50, 100 bản ghi/trang, mặc định 20.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| STT | Integer(10) | - | - | Control UI: Text hiển thị (Read-only). |
| Mã loại danh mục | String(50) | - | - | Control UI: Text hiển thị (Read-only). |
| Tên loại danh mục | String(255) | - | - | Control UI: Text hiển thị (Read-only). |
| Mô tả | String(1000) | - | - | Control UI: Text hiển thị (Read-only). |
| Phụ thuộc Loại danh mục | String(255) | - | - | Control UI: Text hiển thị (Read-only).<br>- Tên và Mã loại danh mục cha mà loại danh mục này phụ thuộc vào.<br>- Hiển thị 2 dòng: Dòng 1 Tên loại danh mục cha; Dòng 2 Mã loại danh mục cha (màu nhạt).<br>- Hiển thị `-` nếu là loại danh mục độc lập (không phụ thuộc loại cha nào). |
| Phân quyền theo đơn vị | Enum(String(10)) | - | - | Control UI: Text hiển thị (Read-only).<br>Gồm:<br>+ Có<br>+ Không |
| Nguồn giá trị | Enum(String(50)) | - | - | Control UI: Badge/Tag hiển thị.<br>- Nằm sau cột Phân quyền theo đơn vị.<br>Gồm:<br>+ Nhập tay<br>+ Lấy từ đơn vị<br>+ Lấy từ địa bàn<br>+ Đồng bộ từ TTDLQG |
| Loại hệ thống | Enum(String(10)) | - | - | Control UI: Text hiển thị (Read-only).<br>- Nằm sau cột Nguồn giá trị.<br>Gồm:<br>+ Có: Loại danh mục hệ thống, theo *c. Quy tắc chung*.<br>+ Không |
| Trạng thái | Enum(String(50)) | - | - | Control UI: Badge/Tag hiển thị. |
| Thao tác | String(255) | - | - | Control UI: Nhóm icon thao tác.<br>- Xem chi tiết<br>- Sửa<br>- Xóa: không hiển thị với Loại danh mục hệ thống. |

###### 4.3.1.5.2.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Khi người dùng click nút "Tìm kiếm":<br>- **TH Không có dữ liệu**: Bảng hiển thị duy nhất 01 dòng căn giữa với nội dung [MSG-INF-SYS-001]; thanh phân trang hiển thị *"Hiển thị 0-0 của 0 bản ghi"* và các nút điều hướng bị khóa mờ.<br>- **TH Có dữ liệu**: Hiển thị danh sách các Loại danh mục thỏa mãn điều kiện lọc. |
| 2 | Xóa bộ lọc | Button | Đưa toàn bộ các trường trong bộ lọc tìm kiếm về giá trị mặc định (`Mã loại danh mục` = Trống, `Tên loại danh mục` = Trống, `Trạng thái` = Tất cả) và tải lại danh sách ban đầu. |
| 3 | Thêm mới | Button | Mở **MH02 - Popup Thêm mới / Cập nhật Loại danh mục** ở trạng thái rỗng để nhập mới. |
| 4 | Xem chi tiết | Icon | Mở **MH03 - Popup Xem chi tiết Loại danh mục** hiển thị toàn bộ thông tin chi tiết của bản ghi ở chế độ chỉ đọc. |
| 5 | Sửa | Icon | Mở **MH02 - Popup Thêm mới / Cập nhật Loại danh mục** và tải toàn bộ dữ liệu hiện tại của bản ghi để chỉnh sửa. |
| 6 | Xóa | Icon | Icon không hiển thị với Loại danh mục hệ thống. Với Loại danh mục khác, mở **[POPUP-CFM-001]** với `Loại thao tác` là `Xóa` kèm thông báo xác nhận [MSG-CFM-SYS-001]:<br>- **TH1 (Loại danh mục đang được sử dụng)**: Loại danh mục đã phát sinh các bản ghi danh mục chi tiết liên kết tại màn hình Quản lý danh mục $\rightarrow$ Hệ thống chặn xóa, hiển thị cảnh báo lỗi yêu cầu chuyển trạng thái sang Ngừng hoạt động.<br>- **TH Hợp lệ**: Khi người dùng chọn "Xác nhận", hệ thống xóa bản ghi khỏi CSDL, ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-001] và làm mới danh sách bảng kết quả. |
| 7 | Click dòng dữ liệu | Row Click | Mở **MH03 - Popup Xem chi tiết Loại danh mục** tương tự thao tác Xem chi tiết. |

---

##### 4.3.1.5.2.3. MH02 - Popup Thêm mới / Cập nhật Loại danh mục

###### 4.3.1.5.2.3.1. Màn hình

![Popup Thêm mới / Cập nhật Loại danh mục](images/MH_LoaiDanhMuc_02_Them_sua.png)

###### 4.3.1.5.2.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Mã loại danh mục | String(50) | Không (Thêm mới) / Có (Cập nhật) | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Input text / Read-only.<br>- Thêm mới: Người dùng tự nhập hoặc hệ thống tự động sinh mã duy nhất (định dạng `LDM_xxxx`) nếu để trống.<br>- Cập nhật: Khóa chỉ đọc (Read-only), không cho phép chỉnh sửa. |
| Tên loại danh mục | String(255) | Có | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Nhập tên loại danh mục.<br>- Áp dụng quy tắc bắt buộc [BR-VAL-001]. |
| Mô tả | Text(2000) | Không | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Nhập thông tin mô tả chi tiết nếu có. |
| <a id="ldm-phu-thuoc"></a>Phụ thuộc Loại danh mục | Enum(String(50)) | Không | Trống (Không phụ thuộc) | Control UI: Combobox.<br>- Cho phép chọn Loại danh mục cha mà Loại danh mục này phụ thuộc vào.<br>- Danh sách lựa chọn gồm: `-- Không phụ thuộc (Danh mục độc lập) --` và các Loại danh mục đang hoạt động trong hệ thống (loại trừ chính bản ghi đang cập nhật).<br>- Dòng hướng dẫn: "Chọn loại danh mục cha nếu loại danh mục này có các giá trị phụ thuộc theo danh mục cha (ví dụ: Chức vụ phụ thuộc Loại cơ quan)."<br>- Ảnh hưởng tại màn hình giá trị danh mục: chọn Loại danh mục cha thì mỗi giá trị của loại này có thêm trường mang tên Loại danh mục cha (ví dụ Chức vụ có trường `Loại cơ quan`) để chọn Mã danh mục cha, theo [Danh mục cha (Trực thuộc) - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](Quan_ly_danh_muc.md#dm-danh-muc-cha).<br>- Khóa chỉ đọc (Read-only) khi Sửa Loại danh mục hệ thống. |
| <a id="ldm-phan-quyen"></a>Phân quyền theo đơn vị | Boolean | Không | Không (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Toggle (Switch), bên phải hiển thị nhãn trạng thái hiện tại "Có" hoặc "Không".<br>- Click Toggle để chuyển giữa "Có" và "Không".<br>- Dòng hướng dẫn: "Có: mỗi giá trị của loại danh mục phải chọn Đơn vị áp dụng; chỉ người dùng thuộc đơn vị áp dụng mới thấy giá trị tại các ô chọn và bộ lọc."<br>- Ảnh hưởng tại màn hình giá trị danh mục: `Có` thì mỗi giá trị có thêm khối bắt buộc `Đơn vị áp dụng`; quy tắc hiển thị giá trị theo đơn vị tại [Phân quyền theo đơn vị và Đơn vị áp dụng - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](Quan_ly_danh_muc.md#dm-don-vi-ap-dung). |
| <a id="ldm-nguon-gia-tri"></a>Nguồn giá trị | Enum(String(50)) | Có | Nhập tay (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Radio, nằm sau trường Phân quyền theo đơn vị.<br>Gồm:<br>+ `Nhập tay`: người dùng khai tay từng giá trị gồm mã, tên và các thông tin khác. Dòng hướng dẫn: "Khai tay từng giá trị: nhập mã, tên và các thông tin khác."<br>+ `Lấy từ đơn vị`: mỗi giá trị được chọn trực tiếp từ cây đơn vị; mã giá trị là mã đơn vị, tên mặc định là tên đơn vị. Dòng hướng dẫn: "Mỗi giá trị chọn trực tiếp từ cây đơn vị, mã giá trị là mã đơn vị, tên mặc định là tên đơn vị."<br>+ `Lấy từ địa bàn`: mỗi giá trị được chọn trực tiếp từ danh mục địa bàn hành chính (tỉnh/thành, phường/xã); mã giá trị là mã địa bàn, tên mặc định là tên địa bàn. Dòng hướng dẫn: "Mỗi giá trị chọn trực tiếp từ danh mục địa bàn hành chính (tỉnh/thành, phường/xã), mã giá trị là mã địa bàn, tên mặc định là tên địa bàn."<br>+ `Đồng bộ từ TTDLQG`: giá trị do Trung tâm dữ liệu quốc gia cấp; mã, tên, trạng thái được đồng bộ và khóa; người dùng không thêm mới, không xóa tay.<br>- Dòng hướng dẫn dưới trường thay đổi theo lựa chọn đang chọn.<br>- Ảnh hưởng tại màn hình giá trị danh mục (cách lấy Mã, Tên, trường chọn nguồn, trường bị khóa) theo [Nguồn giá trị - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](Quan_ly_danh_muc.md#dm-nguon-gia-tri).<br>- Khóa chỉ đọc (Read-only) khi Sửa Loại danh mục hệ thống. |
| Loại hệ thống | Enum(String(10)) | - | Không (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Text hiển thị (Read-only).<br>- Hiển thị "Có" hoặc "Không"; không sửa trên giao diện.<br>- Quy tắc tại *c. Quy tắc chung*. |
| Trạng thái | Enum(String(50)) | Có | Hoạt động (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Combobox / Radio.<br>Gồm:<br>+ Hoạt động<br>+ Ngừng hoạt động |
| <a id="ldm-thuoc-tinh"></a>**Thuộc tính bổ sung** | List(Object) | Không | Trống (Thêm mới) / Theo bản ghi (Cập nhật) | Control UI: Bảng nhập liệu, nằm cuối popup, gồm các thành phần bên dưới.<br>- Dòng hướng dẫn: "Khai thêm cấu hình riêng cho từng giá trị của loại này (ví dụ Có/Không, danh sách lựa chọn). Không giới hạn số thuộc tính; thứ tự dòng là thứ tự hiển thị. Đã lưu rồi thì khóa mã và kiểu."<br>- Mỗi dòng của bảng là 01 thuộc tính. Thứ tự dòng là thứ tự hiển thị của thuộc tính tại màn hình Thêm mới / Cập nhật và Xem chi tiết giá trị danh mục.<br>- Ảnh hưởng tại màn hình giá trị danh mục: mỗi thuộc tính hiển thị thành 01 trường nhập của giá trị, theo [Thuộc tính bổ sung - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](Quan_ly_danh_muc.md#dm-thuoc-tinh-bo-sung).<br>- Thuộc tính hệ thống (ví dụ `isLeader` của Chức vụ [DM_58]) theo *c. Quy tắc chung*. |
| Mã thuộc tính | String(40) | Có | Trống | Control UI: Input text, placeholder "vd useOnEform".<br>- Mã định danh của thuộc tính trong loại danh mục.<br>- Khóa chỉ đọc (Read-only) sau khi thuộc tính đã được lưu.<br>- Thuộc tính hệ thống chỉ có tác dụng nghiệp vụ ở đúng Loại danh mục quy định (ví dụ `isLeader` của Chức vụ [DM_58]); Loại danh mục khác khai báo cùng mã thì không có tác dụng nghiệp vụ, hệ thống không chặn. |
| Nhãn hiển thị (VI) | String(255) | Có | Trống | Control UI: Input text.<br>- Nhãn tiếng Việt của trường nhập tương ứng tại Quản lý danh mục dùng chung. |
| Nhãn hiển thị (EN) | String(255) | Không | Trống | Control UI: Input text.<br>- Nhãn tiếng Anh của trường nhập tương ứng. |
| Kiểu dữ liệu | Enum(String(50)) | Có | Chữ | Control UI: Combobox.<br>Gồm:<br>+ Chữ<br>+ Số<br>+ Có/Không<br>+ Ngày<br>+ Danh sách lựa chọn: dưới dòng thuộc tính hiển thị khối "Danh sách lựa chọn" kèm nút `Thêm lựa chọn` để khai các lựa chọn.<br>+ Giá trị danh mục khác: dưới dòng thuộc tính hiển thị trường bắt buộc "Lấy giá trị từ loại danh mục" (Combobox, placeholder "-- Chọn loại danh mục --") để chọn Loại danh mục cung cấp giá trị.<br>- Khóa chỉ đọc (Read-only) sau khi thuộc tính đã được lưu. |
| Bắt buộc | Boolean | Không | Không | Control UI: Toggle.<br>- Bật: trường nhập tương ứng tại Quản lý danh mục dùng chung là trường bắt buộc. |
| Hiện ở danh sách | Boolean | Không | Không | Control UI: Toggle.<br>- Bật: thuộc tính hiển thị thành 01 cột tại bảng kết quả của [MH01 - Màn hình Tra cứu danh mục dùng chung - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](Quan_ly_danh_muc.md) khi lọc theo Loại danh mục đang cấu hình. |
| Giá trị mặc định | String(500) | Không | Trống | Control UI: Ô nhập theo Kiểu dữ liệu đã chọn (ví dụ Toggle với kiểu Có/Không).<br>- Giá trị điền sẵn của trường nhập tương ứng khi Thêm mới giá trị danh mục. |
| Thao tác | - | - | - | Control UI: Nhóm icon thao tác trên từng dòng.<br>- `Chuyển lên`, `Chuyển xuống`: đổi thứ tự của thuộc tính; khóa ở dòng đầu (Chuyển lên) và dòng cuối (Chuyển xuống).<br>- `Xóa`: bỏ thuộc tính khỏi bảng; không hiển thị với thuộc tính hệ thống. |
| Thêm thuộc tính | - | - | - | Control UI: Button, nằm dưới bảng thuộc tính.<br>- Thêm 01 dòng thuộc tính trống vào cuối bảng. |

###### 4.3.1.5.2.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Kiểm tra dữ liệu trên form:<br>- **TH1 (Bỏ trống trường bắt buộc)**: Vi phạm quy tắc [BR-VAL-001]. Highlight viền đỏ ô lỗi đầu tiên, hiển thị thông báo lỗi [MSG-ERR-VAL-001] và focus con trỏ vào ô lỗi.<br>- **TH2 (Sai định dạng / Độ dài)**: Dữ liệu vi phạm quy tắc [BR-VAL-002] hoặc [BR-VAL-003] $\rightarrow$ Highlight viền đỏ ô lỗi, hiển thị thông báo lỗi [MSG-ERR-VAL-002] hoặc [MSG-ERR-VAL-003] và focus con trỏ.<br>- **TH3 (Trùng lặp dữ liệu)**: Kiểm tra trùng `Mã loại danh mục` hoặc `Tên loại danh mục` đối với các bản ghi đang ở trạng thái `Hoạt động` (khi Cập nhật loại trừ chính bản ghi đang xử lý). Nếu trùng, hiển thị thông báo lỗi [MSG-ERR-VAL-009].<br>- **TH Hợp lệ**: Lưu thông tin vào CSDL, ghi Audit Log, hiển thị thông báo thành công [MSG-SUC-SYS-001], đóng popup và làm mới danh sách dữ liệu tại MH01. |
| 2 | Hủy | Button | Đóng Popup Modal, hủy bỏ các thay đổi và quay lại màn hình chính. |

---

##### 4.3.1.5.2.4. MH03 - Popup Xem chi tiết Loại danh mục

###### 4.3.1.5.2.4.1. Màn hình

![Popup Xem chi tiết Loại danh mục](images/MH_LoaiDanhMuc_03_Xem_chi_tiet.png)

###### 4.3.1.5.2.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Form Loại danh mục** | - | - | - | Hiển thị dạng Popup Modal chuẩn chỉ đọc. |
| Mã loại danh mục | String(50) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Tên loại danh mục | String(255) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Mô tả | Text(2000) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Phụ thuộc Loại danh mục | String(255) | - | Theo thông tin bản ghi | Chỉ đọc. Hiển thị `[Tên loại danh mục cha] ([Mã loại danh mục cha])` hoặc `Không (Danh mục độc lập)`. |
| Phân quyền theo đơn vị | String(10) | - | Theo thông tin bản ghi | Chỉ đọc. Hiển thị "Có" hoặc "Không". |
| Nguồn giá trị | String(50) | - | Theo thông tin bản ghi | Chỉ đọc. Hiển thị một trong các giá trị: "Nhập tay", "Lấy từ đơn vị", "Lấy từ địa bàn", "Đồng bộ từ TTDLQG". |
| Loại hệ thống | String(10) | - | Theo thông tin bản ghi | Chỉ đọc. Hiển thị "Có" hoặc "Không". |
| Trạng thái | String(50) | - | Theo thông tin bản ghi | Chỉ đọc. |
| Thuộc tính bổ sung | List(String) | - | Theo thông tin bản ghi | Chỉ đọc.<br>- Mỗi thuộc tính 01 dòng "• [Nhãn hiển thị (VI)] ([Mã thuộc tính] - [Kiểu dữ liệu])", ví dụ "• Nhóm Lãnh đạo (isLeader - Có/Không)".<br>- Theo thứ tự đã cấu hình tại MH02. |

###### 4.3.1.5.2.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button / Icon | Đóng Popup Modal Xem chi tiết và quay lại màn hình chính MH01. |
| 2 | Cập nhật | Button | Chuyển trực tiếp từ Popup Xem chi tiết sang Popup Thêm mới / Cập nhật Loại danh mục (MH02) ở chế độ Chỉnh sửa dữ liệu của bản ghi hiện tại. |


