#### 4.3.3.6. UC467-476 - Quản lý chấm điểm công tác BTNN

##### 4.3.3.6.1. Mục đích

\- Cho phép Sở Tư pháp tự chấm điểm công tác bồi thường nhà nước theo Bộ tiêu chí đánh giá công tác BTNN.

\- Cho phép Bộ Tư pháp theo dõi danh sách kỳ chấm điểm, khởi tạo kỳ chấm điểm mới, đánh giá/xếp loại kết quả tự chấm của các Sở Tư pháp.

\- Cho phép kết xuất danh sách kỳ chấm điểm, kết xuất Phụ lục I và Phụ lục II theo dữ liệu chấm điểm hiện hành.

*a. Phân quyền*

\- Quyền truy cập và quyền thao tác của người dùng theo [Chức năng đang ẩn trên menu - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-chuc-nang-an).

\- Tự chấm điểm: kỳ ở trạng thái "Chưa bắt đầu" hoặc "Đang tự chấm"; bảng tự chấm chỉ được lưu khi gửi Bộ Tư pháp duyệt; hệ thống không hỗ trợ lưu tạm bảng tự chấm đang nhập.

\- Đánh giá, xếp loại: kỳ ở trạng thái "Đã gửi BTP" hoặc "BTP đang đánh giá"; kết quả thẩm định chỉ được lưu khi hoàn thành đánh giá và xếp loại; hệ thống không hỗ trợ lưu tạm kết quả thẩm định đang nhập.

*b. Điều kiện thực hiện*

\- Người dùng truy cập màn hình `Chấm điểm Bộ tiêu chí đánh giá công tác Bồi thường nhà nước (BTNN)` trên Website quản trị.

\- Xếp loại kỳ chấm điểm tham chiếu [Danh mục Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-33) [DM_33].

\- Nhóm tiêu chí chấm điểm tham chiếu [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34].

*c. Quy tắc chung*

\- Trạng thái kỳ chấm điểm gồm:

\+ Chưa bắt đầu: kỳ chấm điểm mới khởi tạo, Sở Tư pháp chưa mở bảng tự chấm.

\+ Đang tự chấm: Sở Tư pháp đã mở bảng tự chấm nhưng chưa gửi Bộ Tư pháp; hệ thống chưa lưu dữ liệu tự chấm.

\+ Đã gửi BTP: Sở Tư pháp đã gửi bảng tự chấm, chờ Bộ Tư pháp đánh giá.

\+ BTP đang đánh giá: Bộ Tư pháp đã mở chế độ đánh giá nhưng chưa hoàn thành; hệ thống chưa lưu kết quả thẩm định.

\+ Hoàn thành: Bộ Tư pháp đã hoàn thành đánh giá và xếp loại.

\+ Không đánh giá: Sở Tư pháp không được đánh giá, xếp loại do gửi kết quả tự chấm quá thời hạn theo [BR-BTNN-CD-004].

\- Quy tắc điều kiện tự chấm điểm áp dụng [BR-BTNN-CD-001].

\- Quy tắc điều kiện Bộ Tư pháp đánh giá/xếp loại áp dụng [BR-BTNN-CD-002].

---

<a id="cdbt-mh01"></a>
##### 4.3.3.6.2. MH01 - Màn hình Danh sách kỳ chấm điểm công tác BTNN

###### 4.3.3.6.2.1. Màn hình

![Màn hình Danh sách kỳ chấm điểm công tác BTNN](images/UC_BTNN_CD_MH01_Danh_sach_ky_cham_diem.png)

###### 4.3.3.6.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Năm đánh giá | Enum(String(10)) | Không | Tất cả | - Giá trị UI gồm:<br>+ Tất cả<br>+ 2026<br>+ 2025<br>+ 2024 |
| Đơn vị Sở Tư pháp | Enum(String(255)) | Không | Theo tài khoản đăng nhập | - Chỉ hiển thị với tài khoản Cán bộ nghiệp vụ Bộ Tư pháp.<br>- Với tài khoản Cán bộ Sở Tư pháp, hệ thống tự lọc theo đơn vị của tài khoản đăng nhập và không hiển thị bộ lọc này.<br>- Giá trị UI gồm:<br>+ Tất cả<br>+ Sở Tư pháp Hà Nội<br>+ Sở Tư pháp TP. Hồ Chí Minh<br>+ Sở Tư pháp Đà Nẵng<br>+ Sở Tư pháp Hải Phòng<br>+ Sở Tư pháp Cần Thơ |
| Trạng thái | Enum(String(50)) | Không | Tất cả | - Giá trị UI gồm:<br>+ Tất cả<br>+ Chưa bắt đầu<br>+ Đang tự chấm<br>+ Đã gửi BTP<br>+ BTP đang đánh giá<br>+ Hoàn thành<br>+ Không đánh giá |
| Xếp loại | Enum(String(50)) | Không | Tất cả | - Tham chiếu [Danh mục Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-33) [DM_33].<br>- Giá trị lọc gồm `Tất cả` và các giá trị thuộc [DM_33], trừ giá trị "Không đánh giá" nếu không phát sinh trong bộ lọc UI. |
| Hạn nộp từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Lọc kỳ chấm điểm có Hạn nộp lớn hơn hoặc bằng giá trị nhập; trống thì không lọc.<br>- Áp dụng rule khoảng ngày [BR-VAL-007]. |
| Hạn nộp đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Lọc kỳ chấm điểm có Hạn nộp nhỏ hơn hoặc bằng giá trị nhập; trống thì không lọc.<br>- Áp dụng rule khoảng ngày [BR-VAL-007]. |
| Thông báo nghiệp vụ | Text(1000) | Không | Theo tài khoản đăng nhập | - Chỉ đọc.<br>- Các mốc thời hạn lấy theo năm tự đánh giá hiện hành theo [BR-BTNN-CD-006]; không gán cố định ngày trên giao diện.<br>- Với tài khoản Cán bộ Sở Tư pháp, hiển thị cảnh báo:<br>+ Hạn gửi kết quả tự đánh giá, chấm điểm về Bộ Tư pháp: trước ngày 08/12/[Năm].<br>+ Gửi sau 05 ngày làm việc kể từ ngày 08/12 bị trừ 05 điểm; gửi sau 07 ngày làm việc thì không đánh giá và xếp loại theo [BR-BTNN-CD-004].<br>- Với tài khoản Cán bộ nghiệp vụ Bộ Tư pháp, hiển thị thông báo:<br>+ Số đơn vị và tên các Sở Tư pháp đã gửi bảng tự chấm đang chờ đánh giá (đếm theo dữ liệu kỳ chấm điểm ở trạng thái "Đã gửi BTP" của năm tự đánh giá).<br>+ Hạn lấy ý kiến Sở Tư pháp về dự thảo Báo cáo tổng hợp kết quả đánh giá và xếp loại: trước ngày 20/12/[Năm].<br>+ Hạn gửi Thông báo kết quả đánh giá, chấm điểm và xếp loại tới UBND cấp tỉnh và các Sở Tư pháp: trước ngày 31/12/[Năm]. |
| **Bảng danh sách kỳ chấm điểm** | Text(4000) | Không | 20 bản ghi/trang | Control UI: Data grid.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải trang đầu tiên (Trang 1) với số lượng mặc định 20 bản ghi.<br>- Sắp xếp mặc định: Sắp xếp theo "Ngày tạo" giảm dần (mới nhất hiển thị lên đầu).<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung [MSG-INF-BTNN-CD-023]; ẩn phân trang. |
| Cột: STT | Integer(10) | Không | Theo trang hiện tại | - Chỉ đọc.<br>- Hiển thị số thứ tự bản ghi theo phân trang. |
| Cột: Kỳ đánh giá | String(50) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị dạng `Kỳ chấm năm [Năm]`.<br>- Hỗ trợ sắp xếp theo năm đánh giá. |
| Cột: Đơn vị STP | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị tên Sở Tư pháp của kỳ chấm điểm. |
| Cột: Trạng thái | Enum(String(50)) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị trạng thái kỳ chấm điểm dưới dạng badge màu.<br>- Giá trị theo danh sách trạng thái kỳ chấm điểm tại mục Điều kiện thực hiện. |
| Cột: Điểm tự chấm | Decimal(5,1) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị điểm tự chấm trên thang 100.<br>- Hiển thị `-` nếu kỳ ở trạng thái "Chưa bắt đầu" hoặc "Đang tự chấm". |
| Cột: Điểm BTP đánh giá | Decimal(5,1) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị điểm Bộ Tư pháp đánh giá trên thang 100.<br>- Hiển thị `-` nếu kỳ chưa ở trạng thái "Hoàn thành". |
| Cột: Xếp loại | Enum(String(50)) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị xếp loại theo [Danh mục Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-33) [DM_33]. |
| Cột: Hạn nộp | Date | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Định dạng `dd/mm/yyyy`.<br>- Hỗ trợ sắp xếp theo hạn nộp. |
| Cột: Thao tác | String(50) | Không | Theo quyền/trạng thái | Control UI: Icon<br>+ Tự chấm điểm: hiển thị với người dùng có quyền Tự chấm điểm theo [Chức năng đang ẩn trên menu - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-chuc-nang-an); chỉ cho phép thao tác khi kỳ chấm điểm thuộc đơn vị của người dùng và ở trạng thái "Chưa bắt đầu" hoặc "Đang tự chấm" ([BR-BTNN-CD-001]); trường hợp khác hiển thị mờ.<br>+ Đánh giá & Xếp loại: hiển thị với người dùng có quyền Đánh giá, xếp loại; chỉ cho phép thao tác khi kỳ chấm điểm ở trạng thái "Đã gửi BTP" hoặc "BTP đang đánh giá" ([BR-BTNN-CD-002]); trường hợp khác hiển thị mờ.<br>- Cột cố định bên phải lưới khi cuộn ngang. |
| Số dòng hiển thị | Enum(String(10)) | Không | 20 bản ghi/trang | Control UI: Dropdown.<br>- Cho phép chọn số bản ghi hiển thị trên mỗi trang.<br>- Giá trị gồm:<br>+ `10`<br>+ `20`<br>+ `50`<br>+ `100`. |
| Phân trang | String(255) | Không | 20 bản ghi/trang | Control UI: Pagination.<br>- Cho phép chọn cấu hình số lượng bản ghi hiển thị trên mỗi trang gồm: 10, 20, 50, 100 bản ghi/trang; mặc định chọn sẵn 20 bản ghi/trang.<br>- Đầy đủ các nút điều hướng trang: Đầu (&#124;&lt;&lt;), Trước (&lt;), các số trang, Sau (&gt;), Cuối (&gt;&gt;&#124;).<br>- Hiển thị dải bản ghi: "Hiển thị [từ] - [đến] của [tổng số] bản ghi". |

###### 4.3.3.6.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | TH1 (Khoảng ngày không hợp lệ): Nếu `Hạn nộp từ ngày` lớn hơn `Hạn nộp đến ngày`, vi phạm quy tắc [BR-VAL-007]. Hệ thống tô viền đỏ 02 ô ngày, hiển thị [MSG-ERR-VAL-007] dưới ô `Hạn nộp đến ngày` và không thực hiện tìm kiếm. |
|  |  |  | TH2 (Không có dữ liệu phù hợp): Hệ thống hiển thị thông tin [MSG-INF-BTNN-CD-023] tại vùng lưới dữ liệu và ẩn phân trang. |
|  |  |  | TH Hợp lệ: Hệ thống lọc danh sách kỳ chấm điểm theo `Năm đánh giá`, `Đơn vị Sở Tư pháp`, `Trạng thái`, `Xếp loại`, khoảng `Hạn nộp`, cập nhật lưới kết quả và đưa trang hiện tại về trang 1. |
| 2 | Xóa bộ lọc | Button | Hệ thống xóa các tiêu chí lọc (gồm `Hạn nộp từ ngày`, `Hạn nộp đến ngày` và lỗi khoảng ngày), đặt lại danh sách kỳ chấm điểm theo quyền và đơn vị của tài khoản đăng nhập, đưa trang hiện tại về trang 1 và hiển thị [MSG-SUC-BTNN-CD-001]. |
| 3 | Khởi tạo Kỳ chấm điểm mới | Button | Chỉ hiển thị khi người dùng có quyền Khởi tạo kỳ chấm điểm theo [Chức năng đang ẩn trên menu - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-chuc-nang-an). Hệ thống mở **[MH05 - Popup Khởi tạo Kỳ đánh giá & Chấm điểm mới - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#cdbt-mh05)**. |
| 4 | Kết xuất Excel | Button | - Theo [Quy chuẩn Kết xuất Excel dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel): định dạng tệp, font chữ, căn lề, dòng tiêu đề, dòng thông tin, footer, ghi nhật ký.<br>- Danh sách rỗng: không kết xuất, hiển thị [MSG-WRN-SYS-001].<br>- Có dữ liệu: tải tệp `.xlsx` gồm toàn bộ kỳ chấm điểm theo bộ lọc và sắp xếp hiện tại (không theo trang), hiển thị [MSG-SUC-BTNN-CD-002].<br>- Tên tệp: `yyyyMMdd_Quan_ly_cham_diem_cong_tac_BTNN.xlsx`.<br>- Dòng 1 (tiêu đề): `DANH SÁCH KỲ CHẤM ĐIỂM CÔNG TÁC BTNN`.<br>- Dòng 2 (thông tin): `Hạn nộp: Từ ngày [Hạn nộp từ ngày] đến ngày [Hạn nộp đến ngày]`; không nhập khoảng ngày: `Thời điểm xuất: dd/mm/yyyy HH:mm`.<br>- Cột xuất: theo lưới, bỏ cột `Thao tác`. |
| 5 | Sắp xếp cột | Header cột | TH1 (Chọn lại cột đang sắp xếp): Hệ thống đảo chiều sắp xếp tăng/giảm. |
|  |  |  | TH2 (Chọn cột khác): Hệ thống đặt cột được chọn làm cột sắp xếp hiện hành và cập nhật danh sách. Các cột hỗ trợ sắp xếp gồm `Kỳ đánh giá` và `Hạn nộp`. |
| 6 | Số dòng hiển thị | Select | Khi người dùng chọn `10`, `20`, `50` hoặc `100`, hệ thống cập nhật số bản ghi hiển thị trên mỗi trang, đưa trang hiện tại về trang 1 và tải lại lưới dữ liệu; mặc định chọn sẵn `20`. |
| 7 | Chuyển trang | Pagination | Hệ thống chuyển đến trang đầu (&#124;&lt;&lt;), trang trước (&lt;), trang được chọn, trang sau (&gt;) hoặc trang cuối (&gt;&gt;&#124;) theo thao tác người dùng; dữ liệu hiển thị giữ nguyên tiêu chí lọc/sắp xếp hiện hành và cấu hình mặc định 20 bản ghi/trang. |
| 8 | Click dòng dữ liệu | Row click | TH1 (Kỳ ở trạng thái "Chưa bắt đầu" hoặc "Đang tự chấm"): Hệ thống hiển thị [MSG-ERR-BTNN-CD-018], không mở màn hình chi tiết. |
|  |  |  | TH Hợp lệ: Hệ thống mở **[MH03 - Màn hình Xem chi tiết/Đánh giá kỳ chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#cdbt-mh03)** ở chế độ chỉ xem. |
| 9 | Tự chấm điểm | Icon button | Chỉ cho phép thao tác khi kỳ chấm điểm thuộc đơn vị của người dùng và ở trạng thái "Chưa bắt đầu" hoặc "Đang tự chấm" ([BR-BTNN-CD-001]); trường hợp khác hiển thị mờ. |
|  |  |  | TH Hợp lệ: Hệ thống mở **[MH02 - Màn hình Tự chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#cdbt-mh02)** cho kỳ chấm điểm được chọn; nếu kỳ đang ở trạng thái "Chưa bắt đầu", hệ thống chuyển sang trạng thái "Đang tự chấm". |
| 10 | Đánh giá & Xếp loại | Icon button | Chỉ cho phép thao tác khi người dùng có quyền Đánh giá, xếp loại và kỳ chấm điểm ở trạng thái "Đã gửi BTP" hoặc "BTP đang đánh giá" ([BR-BTNN-CD-002]); trường hợp khác hiển thị mờ. |
|  |  |  | TH Hợp lệ: Hệ thống mở **[MH03 - Màn hình Xem chi tiết/Đánh giá kỳ chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#cdbt-mh03)** ở chế độ đánh giá; nếu kỳ đang ở trạng thái "Đã gửi BTP", hệ thống chuyển sang trạng thái "BTP đang đánh giá". |

---

<a id="cdbt-mh02"></a>
##### 4.3.3.6.3. MH02 - Màn hình Tự chấm điểm công tác BTNN

###### 4.3.3.6.3.1. Màn hình

![Màn hình Tự chấm điểm công tác BTNN](images/UC_BTNN_CD_MH02_Tu_cham_diem.png)

###### 4.3.3.6.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Thanh tổng hợp điểm | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị điểm Nhóm I/50.<br>- Hiển thị điểm Nhóm II/20.<br>- Hiển thị điểm Nhóm III/10.<br>- Hiển thị điểm Nhóm IV/10.<br>- Hiển thị điểm Nhóm V/10 hoặc `N/A`.<br>- Hiển thị điểm thưởng.<br>- Hiển thị điểm trừ.<br>- Hiển thị tổng điểm.<br>- Hiển thị xếp loại dự kiến.<br>- Hiển thị số tiêu chí đã chấm. |
| Nhóm tiêu chí | Enum(String(255)) | Có | Nhóm I | - Tham chiếu [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34].<br>- Màn hình hiển thị theo 7 bước:<br>+ Nhóm I<br>+ Nhóm II<br>+ Nhóm III<br>+ Nhóm IV<br>+ Nhóm V<br>+ Sáng kiến & Điểm trừ<br>+ Tổng kết & Gửi hồ sơ |
| Danh sách nhóm/tiêu chí chấm điểm | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị bảng tiêu chí chấm điểm theo từng nhóm trên màn hình tự chấm điểm.<br>- Bảng gồm các cột:<br>+ Mã tiêu chí<br>+ Nhóm tiêu chí<br>+ Tên tiêu chí<br>+ Điểm tối đa |
| Mã tiêu chí | String(20) | Không | Theo tiêu chí | - Chỉ đọc.<br>- Hiển thị mã tiêu chí gồm:<br>+ `I.1`<br>+ `I.2`<br>+ `I.3a`<br>+ `I.3b`<br>+ `II.1`<br>+ `III.1`<br>+ `IV.1`<br>+ `V.1` |
| Tên tiêu chí đánh giá | Text(1000) | Không | Theo tiêu chí | - Chỉ đọc.<br>- Hiển thị nội dung tiêu chí đánh giá công tác BTNN. |
| Điểm tối đa | Decimal(5,1) | Không | Theo tiêu chí | - Chỉ đọc.<br>- Hiển thị điểm tối đa của tiêu chí. |
| Không phát sinh nghiệp vụ | Boolean | Không | Theo tiêu chí | - Chỉ hiển thị với các tiêu chí có điều kiện không phát sinh trên UI.<br>- Khi tích chọn, hệ thống tự chấm điểm tối đa cho tiêu chí và ghi diễn giải tương ứng. |
| Danh sách sự kiện nghiệp vụ phát sinh | Text(1000) | Không | Trống | - Chỉ hiển thị với các tiêu chí `I.1`, `II.1`, `III.1`, `III.2` khi không chọn `Không phát sinh`.<br>- Gồm các thông tin:<br>+ `Chi tiết sự vụ / Số hiệu văn bản`<br>+ `Nội dung đánh giá`<br>+ Thao tác `Xóa` |
| Nội dung đánh giá tự chấm | Enum(String(1000)) | Có | Theo tiêu chí | - Giá trị chọn theo phương án chấm điểm của từng tiêu chí trên UI.<br>- Mỗi phương án gắn với một điểm số. |
| Điểm tự chấm tiêu chí | Decimal(5,1) | Không | 0 | - Chỉ đọc hoặc tự cập nhật theo `Nội dung đánh giá tự chấm`.<br>- Trường hợp tiêu chí có nhiều sự kiện phát sinh, hệ thống tính điểm trung bình theo các dòng sự kiện. |
| Tài liệu kiểm chứng | File | Không | Chưa đính kèm tài liệu kiểm chứng | - Cho phép đính kèm tệp kiểm chứng cho từng tiêu chí.<br>- Dung lượng tệp tối đa 10MB theo UI. |
| Diễn giải nội dung chi tiết / Lý do tự chấm | Text(2000) | Không | Trống | - Nhập cơ sở chứng minh.<br>- Nhập thông tin tài liệu.<br>- Nhập ngày ban hành quyết định.<br>- Nhập lý do tự chấm. |
| Đơn vị có được cấp kinh phí hoặc hỗ trợ kinh phí để thực hiện khảo sát đánh giá Nhóm tiêu chí V không? | Boolean | Có | Không được cấp kinh phí | - Chỉ hiển thị tại bước Nhóm V.<br>- Nếu chọn `Có, được cấp kinh phí thực hiện`, hệ thống hiển thị và yêu cầu chấm các tiêu chí:<br>+ V.1<br>+ V.2<br>+ V.3<br>+ Nếu chọn `Không được cấp kinh phí`, hệ thống ẩn Nhóm V và không tính điểm nhóm này. |
| Bảng điểm thưởng sáng kiến | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị danh sách sáng kiến/giải pháp công nhận gồm:<br>+ `STT`<br>+ `Tên sáng kiến/giải pháp công nhận`<br>+ `Số quyết định`<br>+ `Ngày ban hành`<br>+ `Quyết định đính kèm`<br>+ `Xóa`<br>+ Áp dụng [BR-BTNN-CD-004]. |
| Số điểm bị trừ | Decimal(5,1) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hệ thống tự động tính điểm trừ do gửi chậm hạn theo [BR-BTNN-CD-004]. |
| Bảng tổng hợp kết quả tự chấm điểm | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị các nội dung:<br>+ Nhóm tiêu chí<br>+ Điểm tối đa<br>+ Điểm tự chấm<br>+ Ghi chú giải trình<br>+ Điểm thưởng sáng kiến<br>+ Điểm trừ nộp muộn<br>+ Tổng điểm chung<br>+ Xếp loại dự kiến |
| Cam đoan thông tin số liệu | Boolean | Có khi gửi Bộ Tư pháp | Không chọn | - Người dùng tích chọn để xác nhận toàn bộ số điểm tự chấm, diễn giải và tài liệu kiểm chứng là đúng sự thật trước khi gửi Bộ Tư pháp duyệt. |

###### 4.3.3.6.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh sách | Button | Hệ thống đóng màn hình tự chấm điểm và quay về **[MH01 - Màn hình Danh sách kỳ chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#cdbt-mh01)**. Dữ liệu tự chấm đang nhập chưa gửi Bộ Tư pháp không được lưu; kỳ chấm điểm giữ trạng thái "Đang tự chấm". |
| 2 | Chế độ Bảng tổng hợp | Button | Hệ thống chuyển sang chế độ tự chấm nhanh dạng bảng Phụ lục I, hiển thị các cột `STT`, `Tiêu chí đánh giá`, `Điểm tối đa`, `Tự chấm`, `Tài liệu kiểm chứng`, `Cơ sở chứng minh / Diễn giải`. |
| 3 | Chế độ Từng bước | Button | Hệ thống quay lại chế độ tự chấm theo từng nhóm tiêu chí. |
| 4 | Hướng dẫn chi tiết | Icon button | Hệ thống mở **[MH06 - Popup Hướng dẫn chấm điểm tiêu chí - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#cdbt-mh06)** theo tiêu chí đang chọn. |
| 5 | Không phát sinh nghiệp vụ | Checkbox | TH1 (Được tích chọn): Hệ thống tự chấm điểm tối đa cho tiêu chí, cập nhật diễn giải tự chấm và ẩn bảng sự kiện nghiệp vụ phát sinh nếu tiêu chí có bảng sự kiện. |
|  |  |  | TH2 (Bỏ tích chọn): Hệ thống đưa điểm tiêu chí về 0, xóa diễn giải tự động và hiển thị bảng sự kiện nghiệp vụ phát sinh nếu tiêu chí có bảng sự kiện. |
| 6 | Thêm vụ việc/hoạt động | Button | Hệ thống thêm một dòng vào bảng `Danh sách sự kiện nghiệp vụ phát sinh`, tính lại điểm trung bình của tiêu chí theo các dòng sự kiện. |
| 7 | Xóa | Icon button | TH1 (Bảng sự kiện chỉ còn 1 dòng): Hệ thống hiển thị [MSG-ERR-BTNN-CD-010], không xóa dòng. |
|  |  |  | TH Hợp lệ: Hệ thống xóa dòng sự kiện được chọn và tính lại điểm trung bình của tiêu chí. |
| 8 | Đính kèm tệp | Button | TH1 (Tệp vượt quá 10MB): Hệ thống hiển thị [MSG-ERR-BTNN-CD-007] và không lưu tệp. |
|  |  |  | TH Hợp lệ: Hệ thống thêm tệp vào danh sách tài liệu kiểm chứng của tiêu chí và hiển thị [MSG-SUC-BTNN-CD-008]. |
| 9 | Xem file | Link | Cho phép xem file tại một tab riêng. |
| 10 | Xóa | Link | Hệ thống yêu cầu xác nhận xóa tệp kiểm chứng; nếu người dùng xác nhận, hệ thống xóa tệp khỏi danh sách và hiển thị [MSG-SUC-BTNN-CD-009]. |
| 11 | Thêm sáng kiến | Button | Hệ thống mở **[MH04 - Popup Thêm mới Sáng kiến / Giải pháp bồi thường nhà nước - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#cdbt-mh04)**. |
| 12 | Quay lại | Button | Hệ thống chuyển về bước trước trong quy trình tự chấm. Nút bị vô hiệu khi đang ở bước đầu tiên. |
| 13 | Tiếp tục | Button | Hệ thống chuyển sang bước tiếp theo trong quy trình tự chấm. Tại bước cuối, nút hiển thị nhãn `Tổng kết & Gửi` và không cho chuyển tiếp. |
| 14 | Xuất Phụ lục I (Bảng điểm) | Button | Hệ thống kết xuất báo cáo Phụ lục I theo bảng điểm tự chấm hiện hành và hiển thị [MSG-SUC-BTNN-CD-006]. |
| 15 | Gửi Bộ Tư pháp duyệt | Button | TH1 (Chưa tích cam đoan thông tin số liệu): Hệ thống hiển thị [MSG-ERR-BTNN-CD-004] và không gửi bảng tự chấm. |
|  |  |  | TH2 (Gửi sau 07 ngày làm việc kể từ ngày 08/12 của năm tự đánh giá): Theo [BR-BTNN-CD-004], hệ thống lưu dữ liệu tự chấm, ghi nhận ngày gửi, chuyển kỳ chấm điểm sang trạng thái "Không đánh giá", xếp loại "Không đánh giá" và hiển thị [MSG-WRN-BTNN-CD-024]. |
|  |  |  | TH Hợp lệ: Hệ thống lưu dữ liệu tự chấm, ghi nhận ngày gửi và điểm trừ nộp muộn theo [BR-BTNN-CD-004] (trừ 05 điểm nếu gửi sau 05 ngày làm việc kể từ ngày 08/12), chuyển kỳ chấm điểm sang trạng thái "Đã gửi BTP", đánh dấu đã gửi Bộ Tư pháp và hiển thị [MSG-SUC-BTNN-CD-005]. |

---

<a id="cdbt-mh03"></a>
##### 4.3.3.6.4. MH03 - Màn hình Xem chi tiết/Đánh giá kỳ chấm điểm công tác BTNN

###### 4.3.3.6.4.1. Màn hình

![Màn hình Xem chi tiết/Đánh giá kỳ chấm điểm công tác BTNN](images/UC_BTNN_CD_MH03_Danh_gia_ky_cham_diem.png)

###### 4.3.3.6.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề kỳ chấm điểm | String(255) | Không | Theo dữ liệu hệ thống | - Chỉ đọc.<br>- Hiển thị `Đánh giá kỳ chấm điểm: [Năm] - [Đơn vị]` ở chế độ đánh giá.<br>- Hiển thị `Xem chi tiết kỳ chấm điểm: [Năm] - [Đơn vị]` ở chế độ xem chi tiết. |
| Bảng so sánh đánh giá chấm điểm | String(255) | Không | Theo dữ liệu kỳ chấm điểm | - Chỉ đọc ở chế độ xem chi tiết.<br>- Cho phép nhập điểm BTP ở chế độ đánh giá.<br>- Cho phép nhập ghi chú BTP ở chế độ đánh giá. |
| Cột: STT | Integer(10) | Không | Theo thứ tự tiêu chí | - Chỉ đọc.<br>- Hiển thị số thứ tự tiêu chí trong bảng so sánh. |
| Cột: Tiêu chí đánh giá | Text(1000) | Không | Theo tiêu chí | - Chỉ đọc.<br>- Hiển thị mã tiêu chí.<br>- Hiển thị tên tiêu chí. |
| Cột: Điểm tối đa | Decimal(5,1) | Không | Theo tiêu chí | - Chỉ đọc.<br>- Hiển thị điểm tối đa của tiêu chí. |
| Cột: STP tự chấm | Decimal(5,1) | Không | Theo dữ liệu STP gửi | - Chỉ đọc.<br>- Hiển thị điểm STP tự chấm.<br>- Hiển thị phương án tự chấm đã chọn. |
| Cột: Tài liệu kiểm chứng / Giải trình STP | Text(2000) | Không | Theo dữ liệu STP gửi | - Chỉ đọc.<br>- Hiển thị file kiểm chứng STP gửi.<br>- Hiển thị giải trình của STP. |
| Cột: BTP chấm | Enum(String(1000)) | Có khi đánh giá | Theo điểm STP tự chấm | - Ở chế độ đánh giá, cho phép chọn phương án chấm điểm của BTP theo từng tiêu chí.<br>- Ở chế độ xem chi tiết, chỉ đọc điểm BTP đã chấm.<br>- Ở chế độ xem chi tiết, chỉ đọc phương án BTP đã chấm. |
| Cột: Lệch | Boolean | Không | Theo so sánh điểm | - Chỉ đọc.<br>- Hiển thị trạng thái cảnh báo lệch khi điểm BTP khác điểm STP.<br>- Hiển thị trạng thái khớp khi hai điểm bằng nhau. |
| Cột: Ghi chú ý kiến của BTP | Text(2000) | Có nếu lệch điểm | Trống | - Ở chế độ đánh giá, cho phép nhập ý kiến thẩm định nếu hạ hoặc nâng điểm.<br>- Bắt buộc khi có chênh lệch điểm theo [BR-BTNN-CD-005].<br>- Ở chế độ xem chi tiết, chỉ đọc ghi chú đã lưu. |
| Tài liệu thẩm định của BTP | File | Không | Chưa đính kèm tài liệu thẩm định | - Cho phép đính kèm file BTP tại từng tiêu chí ở chế độ đánh giá.<br>- Dung lượng tệp tối đa 10MB theo UI. |
| Tổng kết Sở Tư pháp tự chấm | Decimal(5,1) | Không | Theo dữ liệu STP gửi | - Chỉ đọc.<br>- Hiển thị tổng điểm tự chấm của Sở Tư pháp.<br>- Hiển thị xếp loại dự kiến của Sở Tư pháp. |
| Tổng kết Bộ Tư pháp đánh giá | Decimal(5,1) | Không | Theo dữ liệu BTP | - Chỉ đọc.<br>- Hiển thị tổng điểm BTP đánh giá.<br>- Hiển thị xếp loại kết luận theo [BR-BTNN-CD-003]. |

###### 4.3.3.6.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh sách | Button | Hệ thống đóng màn hình xem chi tiết/đánh giá và quay về **[MH01 - Màn hình Danh sách kỳ chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#cdbt-mh01)**. Ở chế độ đánh giá, kết quả thẩm định đang nhập chưa hoàn thành không được lưu; kỳ chấm điểm giữ trạng thái "BTP đang đánh giá". |
| 2 | Tiến hành đánh giá | Button | Chỉ hiển thị khi người dùng có quyền Đánh giá, xếp loại và kỳ chấm điểm ở trạng thái "Đã gửi BTP" hoặc "BTP đang đánh giá", tại chế độ xem chi tiết. Hệ thống chuyển màn hình sang chế độ đánh giá theo [BR-BTNN-CD-002]. |
| 3 | Xem file | Link | Cho phép xem file tại một tab riêng. |
| 4 | Đính kèm file BTP | Button | TH1 (Tệp vượt quá 10MB): Hệ thống hiển thị [MSG-ERR-BTNN-CD-007] và không lưu tệp. |
|  |  |  | TH Hợp lệ: Hệ thống thêm tệp vào danh sách tài liệu thẩm định của BTP và hiển thị [MSG-SUC-BTNN-CD-008]. |
| 5 | Xóa | Link | Hệ thống xóa tệp thẩm định của BTP khỏi tiêu chí đang chọn và hiển thị [MSG-SUC-BTNN-CD-009]. |
| 6 | Xuất Phụ lục II | Button | Hệ thống kết xuất báo cáo Phụ lục II kết quả chấm điểm của các Sở Tư pháp và hiển thị [MSG-SUC-BTNN-CD-017]. |
| 7 | Hoàn thành đánh giá & Xếp loại | Button | TH1 (Có tiêu chí chênh lệch điểm nhưng chưa nhập ý kiến BTP): Vi phạm [BR-BTNN-CD-005]. Hệ thống tô viền đỏ ô ghi chú tương ứng, hiển thị [MSG-ERR-BTNN-CD-015] và không hoàn thành đánh giá. |
|  |  |  | TH Hợp lệ: Hệ thống lưu kết quả thẩm định, tính tổng điểm/xếp loại theo [BR-BTNN-CD-003], chuyển kỳ chấm điểm sang trạng thái "Hoàn thành" và hiển thị [MSG-SUC-BTNN-CD-016]. |

---

<a id="cdbt-mh04"></a>
##### 4.3.3.6.5. MH04 - Popup Thêm mới Sáng kiến / Giải pháp bồi thường nhà nước

###### 4.3.3.6.5.1. Màn hình

![Popup Thêm mới Sáng kiến / Giải pháp bồi thường nhà nước](images/UC_BTNN_CD_MH04_Popup_Them_sang_kien.png)

###### 4.3.3.6.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tên sáng kiến/giải pháp bồi thường nhà nước | String(255) | Có | Trống | Nhập tên giải pháp, sáng kiến kinh nghiệm công tác BTNN. |
| Số quyết định công nhận | String(50) | Có | Trống | Nhập số quyết định công nhận sáng kiến/giải pháp. |
| Ngày công nhận | Date | Có | Trống | Định dạng `dd/mm/yyyy`. |
| Quyết định công nhận đính kèm | File | Có | Trống | - Đính kèm tệp quyết định công nhận sáng kiến/giải pháp.<br>- UI cho phép 1 tệp quyết định. |
| Danh sách tệp đã chọn | String(255) | Không | Trống | - Chỉ đọc.<br>- Hiển thị tên tệp đã chọn.<br>- Hiển thị thao tác xóa khỏi popup trước khi lưu. |

###### 4.3.3.6.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn tệp Quyết định | Button | Hệ thống cho phép chọn tệp quyết định công nhận đính kèm và hiển thị tên tệp trong danh sách tệp đã chọn. |
| 2 | Xóa | Link | Hệ thống xóa tệp quyết định công nhận khỏi danh sách tệp đã chọn trên popup. |
| 3 | Hủy | Button | Hệ thống đóng popup và không lưu thông tin sáng kiến/giải pháp đang nhập. |
| 4 | Lưu | Button | TH1 (Bỏ trống trường bắt buộc): Vi phạm quy tắc [BR-VAL-001]. Hệ thống hiển thị [MSG-ERR-VAL-001] dưới trường bỏ trống và không lưu sáng kiến/giải pháp. |
|  |  |  | TH Hợp lệ: Hệ thống thêm sáng kiến/giải pháp vào bảng điểm thưởng, cộng 5 điểm/sáng kiến theo [BR-BTNN-CD-004], đóng popup và hiển thị [MSG-SUC-BTNN-CD-012]. |

---

<a id="cdbt-mh05"></a>
##### 4.3.3.6.6. MH05 - Popup Khởi tạo Kỳ đánh giá & Chấm điểm mới

###### 4.3.3.6.6.1. Màn hình

![Popup Khởi tạo Kỳ đánh giá & Chấm điểm mới](images/UC_BTNN_CD_MH05_Popup_Khoi_tao_ky.png)

###### 4.3.3.6.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Năm đánh giá | Enum(String(10)) | Có | 2027 | - Giá trị UI gồm:<br>+ 2027<br>+ 2028 |
| Hạn nộp tự chấm | Date | Có | 08/12/[Năm đánh giá] | - Định dạng `dd/mm/yyyy`.<br>- Mặc định là ngày 08/12 của Năm đánh giá đã chọn theo [BR-BTNN-CD-006]; khi đổi Năm đánh giá, hệ thống tự cập nhật lại giá trị mặc định. |
| Phạm vi áp dụng | Enum(String(255)) | Có | Tất cả các Sở Tư pháp trên toàn quốc (63 tỉnh/thành) | - Cho phép chọn tất cả đơn vị.<br>- Cho phép chọn nhiều Sở Tư pháp trong danh sách.<br>- Có ô tìm kiếm nhanh theo tên đơn vị. |
| Tìm kiếm nhanh theo tên đơn vị | String(255) | Không | Trống | Lọc nhanh danh sách đơn vị trong vùng chọn phạm vi áp dụng. |

###### 4.3.3.6.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy bỏ | Button | Hệ thống đóng popup và không khởi tạo kỳ chấm điểm mới. |
| 2 | Khởi tạo kỳ chấm | Button | TH1 (Bỏ trống trường bắt buộc): Vi phạm quy tắc [BR-VAL-001]. Hệ thống hiển thị [MSG-ERR-VAL-001] dưới trường bỏ trống và không khởi tạo kỳ chấm. |
|  |  |  | TH2 (Không chọn phạm vi áp dụng): Hệ thống hiển thị [MSG-ERR-VAL-001] dưới trường Phạm vi áp dụng và không khởi tạo kỳ chấm. |
|  |  |  | TH3 (Kỳ chấm điểm đã tồn tại cho các đơn vị được chọn): Hệ thống hiển thị [MSG-ERR-BTNN-CD-021], đóng popup và không tạo bản ghi trùng. |
|  |  |  | TH Hợp lệ: Hệ thống tạo kỳ chấm điểm mới cho các đơn vị trong phạm vi áp dụng với trạng thái "Chưa bắt đầu", xếp loại "Chưa xếp loại", đóng popup, đưa danh sách về trang 1 và hiển thị [MSG-SUC-BTNN-CD-022]. |

---

<a id="cdbt-mh06"></a>
##### 4.3.3.6.7. MH06 - Popup Hướng dẫn chấm điểm tiêu chí

###### 4.3.3.6.7.1. Màn hình

![Popup Hướng dẫn chấm điểm tiêu chí](images/UC_BTNN_CD_MH06_Popup_Huong_dan_cham_diem.png)

###### 4.3.3.6.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề hướng dẫn | String(255) | Không | Theo tiêu chí | - Chỉ đọc.<br>- Hiển thị `Hướng dẫn chấm điểm: Tiêu chí [Mã tiêu chí]`. |
| Tiêu chí | Text(1000) | Không | Theo tiêu chí | - Chỉ đọc.<br>- Hiển thị tên tiêu chí.<br>- Hiển thị điểm tối đa. |
| Cơ sở pháp lý & Hướng dẫn | Text(4000) | Không | Theo tiêu chí | - Chỉ đọc.<br>- Hiển thị nội dung hướng dẫn chấm điểm tương ứng với tiêu chí. |
| Trích lục văn bản | String(255) | Không | Theo giao diện | - Chỉ đọc.<br>- Hiển thị trích lục Phụ lục I - Quyết định số 3062/QĐ-BTP ngày 11/12/2019 của Bộ trưởng Bộ Tư pháp. |

###### 4.3.3.6.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Hệ thống đóng popup hướng dẫn chấm điểm tiêu chí và quay lại màn hình đang thao tác trước đó. |
