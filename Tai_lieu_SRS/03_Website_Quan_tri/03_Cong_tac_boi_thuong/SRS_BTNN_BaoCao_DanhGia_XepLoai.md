#### 4.3.3.25. UC509 - Báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước

##### 4.3.3.25.1. Mục đích

\- Cho phép cán bộ nghiệp vụ BTNN tổng hợp, tra cứu và kết xuất báo cáo kết quả đánh giá, xếp loại công tác bồi thường nhà nước theo năm, đơn vị, địa phương, trạng thái kỳ chấm điểm, xếp loại và nhóm tiêu chí.

\- Báo cáo sử dụng dữ liệu nguồn từ module [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_Cham_Diem.md); không phát sinh thao tác chấm điểm, duyệt hoặc trình lãnh đạo trong màn hình báo cáo này.

\- Báo cáo phục vụ theo dõi kết quả xếp loại của các Sở Tư pháp, phân bố mức xếp loại theo [Danh mục Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-33) [DM_33], so sánh điểm tự chấm với điểm Bộ Tư pháp đánh giá và xác định nhóm tiêu chí cần cải thiện theo [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34].

*a. Phân quyền*

\- Quyền truy cập và quyền thao tác của người dùng theo [Chức năng đang ẩn trên menu - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-chuc-nang-an).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website quản trị.

\- Người dùng được phân quyền truy cập menu `Báo cáo quản lý BTNN` và chức năng `Báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước`.

\- Dữ liệu kỳ chấm điểm, điểm tự chấm, điểm Bộ Tư pháp đánh giá, xếp loại và điểm theo nhóm tiêu chí đã phát sinh tại module [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_Cham_Diem.md).

\- Trạng thái kỳ chấm điểm tham chiếu danh mục [DM_32]. Xếp loại kỳ chấm điểm tham chiếu [Danh mục Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-33) [DM_33]. Nhóm tiêu chí chấm điểm tham chiếu [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34]. Tỉnh/Thành phố tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố). Đơn vị tham chiếu `[DM_DON_VI]`.

*c. Quy tắc chung*

- Báo cáo chỉ tổng hợp dữ liệu chấm điểm/xếp loại công tác BTNN tại module [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_Cham_Diem.md) (kỳ chấm điểm, điểm tự chấm, điểm Bộ Tư pháp đánh giá, điểm theo nhóm tiêu chí, điểm thưởng, điểm trừ, ngày gửi và ngày hoàn thành đánh giá); không lấy dữ liệu vụ việc YCBT của Mẫu số 01/03/04 Thông tư 08 ([Danh mục vụ việc giải quyết yêu cầu bồi thường (Mẫu số 01-TT08) - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BaoCao_Mau01_DanhMucVuViec.md), [Tổng hợp tình hình yêu cầu bồi thường, giải quyết bồi thường và chi trả tiền bồi thường (Mẫu số 03-TT08) - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BaoCao_Mau03_TongHopTinhHinh.md), [Mẫu số 04 (TT 08/2019) - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04-tt08)).
- Mỗi đơn vị Sở Tư pháp trong cùng một năm đánh giá chỉ được tính một bản ghi kỳ chấm điểm mới nhất theo dữ liệu hệ thống; trường hợp có nhiều phiên bản hoàn thành, hệ thống lấy phiên bản hoàn thành sau cùng.
- Báo cáo mặc định tổng hợp các kỳ ở trạng thái "Hoàn thành"; khi người dùng chủ động chọn trạng thái khác trong bộ lọc, hệ thống hiển thị các kỳ tương ứng, các trường điểm/xếp loại chưa phát sinh đầy đủ hiển thị theo dữ liệu hiện có.
- Tổng điểm và xếp loại cuối cùng lấy theo kết quả Bộ Tư pháp đánh giá, tính theo [BR-BTNN-CD-003].
- Điểm thưởng sáng kiến và điểm trừ nộp muộn lấy theo kết quả đã ghi nhận trong kỳ chấm điểm, tính theo [BR-BTNN-CD-004].
- Khi tính tỷ lệ, hệ thống làm tròn đến 02 chữ số thập phân; mẫu số bằng 0 thì hiển thị `0%`.
- Bảng tổng hợp theo nhóm tiêu chí chỉ sử dụng điểm của các tiêu chí thuộc nhóm tương ứng trong [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34]; không cộng điểm thưởng/điểm trừ vào từng nhóm tiêu chí.

---

<a id="dgxl-mh01"></a>
##### 4.3.3.25.2. MH01 - Màn hình Báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước

###### 4.3.3.25.2.1. Màn hình

![MH01 - Báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước](images/UC509_MH01_Bao_cao_tong_hop_xep_loai_BTNN.png)

###### 4.3.3.25.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối lọc, tìm kiếm thông tin** | - | - | - | Control UI: Khối thu gọn/mở rộng (Accordion).<br>- Mặc định hiển thị dạng mở rộng.<br>- Cho phép thu gọn/mở rộng khi click vào nút "Thu gọn"/"Mở rộng" ở góc phải khối; khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Năm đánh giá | Enum(String(10)) | Có | Năm hiện tại | Giá trị gồm 05 năm gần nhất tính đến năm hiện tại. |
| Đơn vị Sở Tư pháp | Enum(String(255)) | Không | Theo phạm vi tài khoản đăng nhập | - Tham chiếu `[DM_DON_VI]`.<br>- Với tài khoản Cán bộ Sở Tư pháp, hệ thống tự lọc theo đơn vị của tài khoản đăng nhập và chỉ hiển thị dữ liệu đơn vị đó.<br>- Với tài khoản Bộ Tư pháp/Lãnh đạo Bộ Tư pháp, cho phép chọn `Tất cả` hoặc chọn một đơn vị cụ thể. |
| Tỉnh/Thành phố | Enum(String(100)) / String(100) | Không | Tất cả | Control UI: Combobox có tìm kiếm / Input text.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố). Cho phép gõ tìm kiếm theo Mã hoặc Tên.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản để người dùng tự do nhập. |
| Phường/Xã | Enum(String(100)) / String(100) | Không | Tất cả | Control UI: Combobox có tìm kiếm / Input text.<br>- Phụ thuộc vào `Tỉnh/Thành phố` đã chọn.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Phường/Xã) (lọc động theo Tỉnh/Thành phố đã chọn). Cho phép gõ tìm kiếm theo Mã hoặc Tên. Nếu chưa chọn Tỉnh/Thành phố thì khóa mờ (Disabled) kèm placeholder *"Vui lòng chọn Tỉnh/Thành phố trước"*.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản (Input text) để người dùng tự do nhập. |
| Trạng thái kỳ chấm điểm | Enum(String(50)) | Không | Hoàn thành | - Tham chiếu [DM_32].<br>- Giá trị lọc gồm `Tất cả` và các trạng thái thuộc [DM_32].<br>- Mặc định chỉ tổng hợp các kỳ đã ở trạng thái "Hoàn thành". |
| Xếp loại | Enum(String(50)) | Không | Tất cả | - Tham chiếu [Danh mục Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-33) [DM_33].<br>- Giá trị lọc gồm `Tất cả` và các giá trị thuộc [DM_33]. |
| Nhóm tiêu chí | Enum(String(255)) | Không | Tất cả | - Tham chiếu [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34].<br>- Khi chọn một nhóm tiêu chí cụ thể, bảng tổng hợp theo nhóm tiêu chí chỉ hiển thị nhóm được chọn, bảng tổng hợp theo đơn vị vẫn hiển thị tổng điểm toàn kỳ và điểm của nhóm được chọn. |
| **II. Khối tổng quan kết quả** | | | | |
| Tổng số đơn vị được đánh giá | Integer(10) | Không | Hệ thống tính | Chỉ đọc. Đếm số đơn vị có kỳ chấm điểm thuộc điều kiện lọc hiện hành. |
| Đã hoàn thành đánh giá | Integer(10) | Không | Hệ thống tính | Chỉ đọc. Đếm số kỳ chấm điểm có trạng thái "Hoàn thành". |
| Chưa hoàn thành đánh giá | Integer(10) | Không | Hệ thống tính | Chỉ đọc. Đếm số kỳ chấm điểm có trạng thái khác "Hoàn thành" trong điều kiện lọc hiện hành. |
| Điểm Bộ Tư pháp trung bình | Decimal(5,1) | Không | Hệ thống tính | Chỉ đọc. Trung bình cộng `Điểm Bộ Tư pháp đánh giá` của các kỳ chấm điểm có dữ liệu điểm đánh giá. |
| Tỷ lệ hoàn thành đánh giá | Decimal(5,2) | Không | Hệ thống tính | Chỉ đọc. Công thức: `Đã hoàn thành đánh giá / Tổng số đơn vị được đánh giá * 100`. Nếu mẫu số bằng 0 thì hiển thị `0%`. |
| **III. Bảng kết quả tổng hợp theo đơn vị** | Text(4000) | Không | 20 bản ghi/trang | Control UI: Data grid.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải trang đầu tiên (Trang 1) với số lượng mặc định 20 bản ghi.<br>- Sắp xếp mặc định: Sắp xếp theo "Ngày tạo" giảm dần (mới nhất hiển thị lên đầu).<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| STT | Integer(10) | Không | Theo trang hiện tại | Chỉ đọc. Hiển thị số thứ tự bản ghi theo phân trang. |
| Đơn vị Sở Tư pháp | String(255) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị tên đơn vị được đánh giá. |
| Tỉnh/Thành phố | Enum(String(100)) / String(100) | Không | Theo dữ liệu hệ thống | Control UI: Combobox có tìm kiếm / Input text.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố). Cho phép gõ tìm kiếm theo Mã hoặc Tên.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản để người dùng tự do nhập. |
| Phường/Xã | Enum(String(100)) / String(100) | Không | Theo dữ liệu hệ thống | Control UI: Combobox có tìm kiếm / Input text.<br>- Phụ thuộc vào `Tỉnh/Thành phố` đã chọn.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Phường/Xã) (lọc động theo Tỉnh/Thành phố đã chọn). Cho phép gõ tìm kiếm theo Mã hoặc Tên. Nếu chưa chọn Tỉnh/Thành phố thì khóa mờ (Disabled) kèm placeholder *"Vui lòng chọn Tỉnh/Thành phố trước"*.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản (Input text) để người dùng tự do nhập. |
| Năm đánh giá | Enum(String(10)) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị năm của kỳ chấm điểm. |
| Trạng thái kỳ chấm điểm | Enum(String(50)) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị theo Danh mục DM_32 [DM_32] dưới dạng nhãn trạng thái. |
| Điểm tự chấm | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị tổng điểm tự chấm của Sở Tư pháp trên thang 100. |
| Điểm Bộ Tư pháp đánh giá | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị tổng điểm Bộ Tư pháp đánh giá trên thang 100. |
| Chênh lệch điểm | Decimal(5,1) | Không | Hệ thống tính | Chỉ đọc. Công thức: `Điểm Bộ Tư pháp đánh giá - Điểm tự chấm`. |
| Xếp loại | Enum(String(50)) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị kết quả xếp loại theo [Danh mục Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-33) [DM_33] và [BR-BTNN-CD-003]. |
| Nhóm I | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị điểm Bộ Tư pháp đánh giá của Nhóm I theo [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34]. |
| Nhóm II | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị điểm Bộ Tư pháp đánh giá của Nhóm II theo [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34]. |
| Nhóm III | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị điểm Bộ Tư pháp đánh giá của Nhóm III theo [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34]. |
| Nhóm IV | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị điểm Bộ Tư pháp đánh giá của Nhóm IV theo [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34]. |
| Nhóm V | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị điểm Bộ Tư pháp đánh giá của Nhóm V theo [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34]; hiển thị `N/A` nếu kỳ chấm điểm không áp dụng Nhóm V. |
| Điểm thưởng | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Tổng điểm thưởng sáng kiến/giải pháp theo [BR-BTNN-CD-004]. |
| Điểm trừ | Decimal(5,1) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Tổng điểm trừ nộp muộn theo [BR-BTNN-CD-004]. |
| Ngày Sở Tư pháp gửi | Date | Không | Theo dữ liệu hệ thống | Chỉ đọc. Định dạng `dd/mm/yyyy`. |
| Ngày Bộ Tư pháp hoàn thành đánh giá | Date | Không | Theo dữ liệu hệ thống | Chỉ đọc. Định dạng `dd/mm/yyyy`. |
| **IV. Bảng phân bố xếp loại** | | | | |
| Xếp loại | Enum(String(50)) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Hiển thị từng giá trị xếp loại thuộc [Danh mục Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-33) [DM_33] có phát sinh trong dữ liệu lọc. |
| Số đơn vị | Integer(10) | Không | Hệ thống tính | Chỉ đọc. Đếm số đơn vị theo từng xếp loại. |
| Tỷ lệ | Decimal(5,2) | Không | Hệ thống tính | Chỉ đọc. Công thức: `Số đơn vị của xếp loại / Tổng số đơn vị được đánh giá * 100`. |
| Điểm Bộ Tư pháp trung bình theo xếp loại | Decimal(5,1) | Không | Hệ thống tính | Chỉ đọc. Trung bình điểm Bộ Tư pháp đánh giá của các đơn vị thuộc cùng xếp loại. |
| **V. Bảng tổng hợp theo nhóm tiêu chí** | | | | |
| Nhóm tiêu chí | Enum(String(255)) | Không | Theo dữ liệu hệ thống | Chỉ đọc. Tham chiếu [Danh mục Nhóm tiêu chí chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-34) [DM_34]. |
| Điểm tối đa | Decimal(5,1) | Không | Theo danh mục tiêu chí | Chỉ đọc. Hiển thị điểm tối đa của từng nhóm tiêu chí trong bộ chấm điểm. |
| Điểm tự chấm trung bình | Decimal(5,1) | Không | Hệ thống tính | Chỉ đọc. Trung bình điểm tự chấm của các đơn vị trong điều kiện lọc. |
| Điểm Bộ Tư pháp trung bình | Decimal(5,1) | Không | Hệ thống tính | Chỉ đọc. Trung bình điểm Bộ Tư pháp đánh giá của các đơn vị trong điều kiện lọc. |
| Chênh lệch trung bình | Decimal(5,1) | Không | Hệ thống tính | Chỉ đọc. Công thức: `Điểm Bộ Tư pháp trung bình - Điểm tự chấm trung bình`. |
| Số đơn vị dưới ngưỡng | Integer(10) | Không | Hệ thống tính | Chỉ đọc. Đếm số đơn vị có điểm Bộ Tư pháp đánh giá của nhóm tiêu chí nhỏ hơn 70% điểm tối đa của nhóm đó. |
| **VI. Phân trang và trạng thái kết xuất** | | | | |
| Số dòng hiển thị | Enum(String(10)) | Không | 20 bản ghi/trang | Control UI: Dropdown.<br>- Cho phép chọn số bản ghi hiển thị trên mỗi trang.<br>- Giá trị gồm:<br>+ `10`<br>+ `20`<br>+ `50`<br>+ `100`. |
| Phân trang | String(255) | Không | 20 bản ghi/trang | Control UI: Pagination.<br>- Cho phép chọn cấu hình số lượng bản ghi hiển thị trên mỗi trang gồm: 10, 20, 50, 100 bản ghi/trang; mặc định chọn sẵn 20 bản ghi/trang.<br>- Đầy đủ các nút điều hướng trang: Đầu (&#124;&lt;&lt;), Trước (&lt;), các số trang, Sau (&gt;), Cuối (&gt;&gt;&#124;).<br>- Hiển thị dải bản ghi: "Hiển thị [từ] - [đến] của [tổng số] bản ghi". |
| Trạng thái kỳ tổng hợp | Enum(String(50)) | Không | Đang nhập liệu | - Giá trị gồm:<br>+ Đang nhập liệu<br>+ Đã kết xuất |

###### 4.3.3.25.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tổng hợp số liệu | Button | TH1 (Không có dữ liệu phù hợp): Hệ thống hiển thị [MSG-INF-BTNN-CD-023] tại vùng kết quả tổng hợp, đặt các chỉ tiêu tổng quan bằng 0, không hiển thị phân trang và làm mờ nút `Kết xuất`. |
|  |  |  | TH Hợp lệ: Hệ thống tổng hợp dữ liệu theo điều kiện lọc hiện hành; hiển thị khối tổng quan kết quả, bảng kết quả tổng hợp theo đơn vị, bảng phân bố xếp loại, bảng tổng hợp theo nhóm tiêu chí và đặt `Trạng thái kỳ tổng hợp` là "Đang nhập liệu". |
| 2 | Xóa bộ lọc | Button | Hệ thống đưa các tiêu chí lọc về giá trị mặc định, tải lại dữ liệu theo phạm vi tài khoản đăng nhập, đưa trang hiện tại về trang 1 và hiển thị [MSG-SUC-BTNN-CD-001]. |
| 3 | Kết xuất | Button/Menu | TH1 (Không có dữ liệu để kết xuất): Hệ thống kiểm tra theo [BR-EXP-041], hiển thị [MSG-WRN-SYS-002] và không sinh file. |
|  |  |  | TH Hợp lệ: Hệ thống mở menu chọn định dạng gồm `Excel`, `DOC`, `PDF`; file kết xuất giữ đúng tiêu chí lọc/sắp xếp đang áp dụng trên màn hình tại thời điểm người dùng chọn định dạng kết xuất theo [BR-EXP-041]. |
| 4 | Chọn Excel | Menu item | Hệ thống kết xuất báo cáo ra file Excel theo đúng dữ liệu đang hiển thị trên màn hình, cập nhật `Trạng thái kỳ tổng hợp` sang "Đã kết xuất", ghi lịch sử kết xuất (người thực hiện, thời điểm thực hiện, định dạng file, tiêu chí lọc, đường dẫn tệp kết xuất) và hiển thị [MSG-SUC-SYS-005]. |
| 5 | Chọn DOC | Menu item | Hệ thống kết xuất báo cáo ra file Word theo đúng dữ liệu đang hiển thị trên màn hình, cập nhật `Trạng thái kỳ tổng hợp` sang "Đã kết xuất", ghi lịch sử kết xuất (người thực hiện, thời điểm thực hiện, định dạng file, tiêu chí lọc, đường dẫn tệp kết xuất) và hiển thị [MSG-SUC-SYS-005]. |
| 6 | Chọn PDF | Menu item | Hệ thống kết xuất báo cáo ra file PDF theo đúng dữ liệu đang hiển thị trên màn hình, cập nhật `Trạng thái kỳ tổng hợp` sang "Đã kết xuất", ghi lịch sử kết xuất (người thực hiện, thời điểm thực hiện, định dạng file, tiêu chí lọc, đường dẫn tệp kết xuất) và hiển thị [MSG-SUC-SYS-005]. |
| 7 | Sắp xếp cột | Header cột | TH1 (Chọn lại cột đang sắp xếp): Hệ thống đảo chiều sắp xếp tăng/giảm và cập nhật biểu tượng sắp xếp trên tiêu đề cột. |
|  |  |  | TH2 (Chọn cột khác): Hệ thống đặt cột được chọn làm cột sắp xếp hiện hành và cập nhật lại bảng kết quả tổng hợp theo đơn vị. Các cột hỗ trợ sắp xếp gồm `Đơn vị Sở Tư pháp`, `Tỉnh/Thành phố`, `Năm đánh giá`, `Trạng thái kỳ chấm điểm`, `Điểm tự chấm`, `Điểm Bộ Tư pháp đánh giá`, `Chênh lệch điểm`, `Xếp loại`, `Ngày Sở Tư pháp gửi`, `Ngày Bộ Tư pháp hoàn thành đánh giá`. |
| 8 | Số dòng hiển thị | Select | Khi người dùng chọn `10`, `20`, `50` hoặc `100`, hệ thống cập nhật số bản ghi hiển thị trên mỗi trang, đưa trang hiện tại về trang 1 và tải lại bảng kết quả tổng hợp theo đơn vị; mặc định chọn sẵn `20`. |
| 9 | Chuyển trang | Pagination | Hệ thống chuyển đến trang đầu (&#124;&lt;&lt;), trang trước (&lt;), trang được chọn, trang sau (&gt;) hoặc trang cuối (&gt;&gt;&#124;) theo thao tác người dùng; dữ liệu hiển thị giữ nguyên tiêu chí lọc/sắp xếp hiện hành và cấu hình mặc định 20 bản ghi/trang. |
| 10 | Click dòng dữ liệu | Row click | TH1 (Kỳ ở trạng thái "Chưa bắt đầu" hoặc "Đang tự chấm"): Hệ thống hiển thị [MSG-ERR-BTNN-CD-018], không mở màn hình chi tiết. |
|  |  |  | TH Hợp lệ: Hệ thống mở **[MH03 - Màn hình Xem chi tiết/Đánh giá kỳ chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_Cham_Diem.md#cdbt-mh03)** ở chế độ chỉ xem. |
