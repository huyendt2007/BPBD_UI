# Bảng chuyển trạng thái BTNN và thao tác theo trạng thái - Công tác bồi thường nhà nước (Website Quản trị)

## 1. Mục đích, phạm vi, cách đọc

### 1.1. Mục đích

- Giúp Tester nắm nhanh: mỗi module có trạng thái nào, ở trạng thái đó ai được bấm thao tác gì, bấm xong hồ sơ sang trạng thái nào.
- Tài liệu tóm tắt để tra cứu; điều kiện chi tiết, thông báo lỗi, trường dữ liệu theo SRS của từng module (link cuối mỗi mục).

### 1.2. Phạm vi

- Gồm: [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md); [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md); [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) (gồm Phục hồi danh dự); [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md); [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md); Chi trả tiền bồi thường; [Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md); [Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md); [Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md); [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md); [Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md) (bước Văn thư đóng dấu, ban hành của các module trên; không có trạng thái riêng, xem mục 12).
- Không gồm: các module hỗ trợ và dùng chung, [Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md), [Bàn làm việc Lãnh đạo - Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md#dbtt-mh04), Báo cáo thống kê TT08, Dashboard, Quản trị hệ thống.
- Vai trò, ma trận quyền: [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md).
- Mã trạng thái gửi Dịch vụ công: [Mã trạng thái vụ việc - Kết nối, chia sẻ dữ liệu với Dịch vụ công quốc gia - Tài liệu tích hợp](../../../Tai_lieu_tich_hop/1.%20Dịch%20vụ%20công/Ket_noi_chia_se_Dich_vu_cong_BTNN.md#dvc-ma-trang-thai), [Bảng trạng thái liên thông - Kết nối, chia sẻ dữ liệu với Dịch vụ công quốc gia - Tài liệu tích hợp](../../../Tai_lieu_tich_hop/1.%20Dịch%20vụ%20công/Ket_noi_chia_se_Dich_vu_cong_BTNN.md#dvc-bang-trang-thai-lien-thong).

### 1.3. Quy ước chung cho mọi module

| STT | Quy ước | Nội dung |
| :-- | :--- | :--- |
| 1 | `Chờ duyệt` / `Bị trả lại` | - Là trạng thái chung cho mọi Loại trình.<br>- Dòng phụ dưới badge là tên Loại trình, không hiển thị cấp duyệt; hồ sơ `Chờ duyệt` đang ở bước Văn thư ban hành có dòng phụ `[Loại trình] - Chờ Văn thư ban hành`.<br>- Dòng phụ Loại trình hiển thị ở cả 02 tab `Chờ xử lý`, `Đã xử lý` với mọi người dùng, cùng nội dung.<br>- Mỗi hồ sơ tối đa 01 phiếu trình đang chờ duyệt. |
| 2 | Ký duyệt nhiều cấp | - Cán bộ tự thiết lập các cấp trình ký khi trình (số cấp, 01 Lãnh đạo mỗi cấp, `Ký nháy`, `Ký số`), theo [Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-thiet-lap-cap-ky); không theo luồng cấu hình sẵn.<br>- Cấp trung gian `Ký duyệt`: giữ `Chờ duyệt`, hồ sơ tự chuyển Lãnh đạo cấp tiếp theo đã chọn.<br>- Cấp cuối `Ký duyệt`, phiếu trình không tích `Đóng dấu cơ quan`: ban hành văn bản, hồ sơ sang trạng thái đích của Loại trình.<br>- Cấp cuối `Ký duyệt`, phiếu trình tích `Đóng dấu cơ quan`: hồ sơ giữ `Chờ duyệt`, văn bản chuyển Văn thư của Đơn vị ban hành; Văn thư `Đóng dấu, ban hành` thì hồ sơ sang trạng thái đích của Loại trình, Văn thư `Trả lại` thì hồ sơ `Bị trả lại`, theo [Ký duyệt cấp cuối có Đóng dấu cơ quan - Màn hình Ký duyệt / Từ chối - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-van-thu-ban-hanh).<br>- Các dòng `Ký duyệt cấp cuối` trong bảng chuyển trạng thái tách Trường hợp phiếu trình không tích / tích `Đóng dấu cơ quan`; phiếu trình tích `Đóng dấu cơ quan` thì trạng thái đích có tại thời điểm Văn thư ban hành, ghi tại bước `Văn thư đóng dấu, ban hành` của từng module (quy ước 9).<br>- Chỉ Lãnh đạo được giao đích danh ở cấp hiện hành thấy hồ sơ tại tab `Chờ xử lý` và thao tác theo quyền chức năng. |
| 3 | Từ chối | - Lãnh đạo cấp bất kỳ bấm `Từ chối`, bắt buộc nhập `Lý do từ chối`.<br>- Văn thư bấm `Trả lại` tại bước Văn thư ban hành, bắt buộc nhập `Lý do trả lại`: xử lý như Lãnh đạo Từ chối.<br>- Hồ sơ về cán bộ trình, trạng thái `Bị trả lại`, giữ Loại trình; kết quả Ký duyệt các cấp của lượt trình mất hiệu lực.<br>- Khối `Lý do bị trả lại` gồm `Lý do trả lại`, `Người trả lại` (Lãnh đạo Từ chối hoặc Văn thư Trả lại), `Thời điểm trả lại`.<br>- Cán bộ cập nhật, trình lại: bắt đầu lại từ Cấp 1; hệ thống điền sẵn thiết lập các cấp trình ký và khối `Thông tin ban hành văn bản` của lần trình trước, cán bộ được sửa. |
| 4 | Ký số / Ký ngoài | - Phiếu trình có lựa chọn `Hình thức ký`: `Ký số trên hệ thống` (mặc định) trình Lãnh đạo; `Ký ngoài` cán bộ tải văn bản đã ký, bấm `Ban hành văn bản`.<br>- `Ký ngoài`: hồ sơ đi thẳng tới trạng thái như cấp cuối Ký duyệt, không qua `Chờ duyệt`.<br>- `Số, ký hiệu văn bản`, `Ngày văn bản`: `Ký số trên hệ thống` nhập tại khối `Thông tin ban hành văn bản` ở Bước 2 popup trình, không bắt buộc; `Ký ngoài` nhập tại Bước 1. Hệ thống không tự động cấp số.<br>- Bảng chuyển trạng thái chỉ ghi dòng `Ký ngoài` ở các bước chính; các bước khác áp dụng quy ước này.<br>- [Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md) không có `Ký ngoài`. |
| 5 | Thao tác khóa | - Thao tác không thỏa điều kiện trạng thái / vai trò: hiển thị mờ, không cho click (trừ trường hợp SRS ghi "không hiển thị").<br>- Ký duyệt / Từ chối kiểm tra lại trạng thái và quyền tại máy chủ khi mở màn hình và khi xác nhận. |
| 6 | Vai trò | - Thao tác của người dùng theo quyền chức năng tại [Phân quyền hệ thống BTNN - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md).<br>- Cột `Vai trò xử lý` ghi người được giao xử lý ở trạng thái, dùng: Cán bộ chủ trì, Cán bộ được cử, Lãnh đạo được giao ở cấp hiện hành, Lãnh đạo cấp cuối, Người được giao phân công (tài khoản `Đang hoạt động` được phân quyền `Phân công`, `Cử người phục hồi danh dự` hoặc `Phân công cử lại người giải quyết bồi thường` thuộc đơn vị đang phân công, hoặc `Lãnh đạo nhận` đích danh), Người thu hồi (tài khoản được phân quyền `Thu hồi`, `Thu hồi cử người phục hồi danh dự` hoặc `Thu hồi cử lại người giải quyết bồi thường` thuộc đơn vị đã thực hiện lượt chuyển gần nhất, hoặc `Lãnh đạo nhận` của lượt `Phân công` liền trước) theo [Phân công, Thu hồi theo quyền và đơn vị - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md#pq-phan-cong-thu-hoi), Văn thư của Đơn vị ban hành, Hệ thống. |
| 7 | Tab | - Danh sách chia tab `Chờ xử lý` / `Đã xử lý`; cột `Tab` trong bảng trạng thái là tab của Cán bộ xử lý, trừ khi ghi khác.<br>- Tab của hồ sơ xác định theo điều kiện của người dùng đang đăng nhập trên hồ sơ; cùng 01 hồ sơ có thể ở tab `Chờ xử lý` của người dùng này và tab `Đã xử lý` của người dùng khác.<br>- Người dùng được giao ký duyệt: tab `Chờ xử lý` gồm hồ sơ chờ người dùng ở cấp hiện hành; tab `Đã xử lý` gồm hồ sơ người dùng đã Ký duyệt / Từ chối, trạng thái hiển thị theo hồ sơ tại thời điểm xem.<br>- Cán bộ phối hợp (chọn khi `Chuyển chuyên viên phụ trách trực tiếp`): chỉ xem, tab theo tab của cán bộ chủ trì, xem toàn bộ quá trình tại phân hệ được giao; không làm thay đổi trạng thái hồ sơ; không có dòng tại Quản lý kinh phí bồi thường, Xem xét trách nhiệm hoàn trả.<br>- Ngoại lệ: Quyết định giải quyết bồi thường không xét cán bộ chủ trì, cán bộ phối hợp; người thấy và thao tác với Quyết định theo [Người được thao tác với Quyết định - Phân quyền - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-nguoi-thao-tac).<br>- Người dùng chỉ thấy hồ sơ trong phạm vi đơn vị theo SRS của từng module.<br>- Badge tab `Chờ xử lý` tính trên toàn bộ bản ghi thuộc tab, không phụ thuộc điều kiện của bộ lọc tìm kiếm.<br>- Bộ lọc `Từ ngày` có giá trị mặc định: tab `Chờ xử lý` để trống, mọi hồ sơ đang chờ người dùng xử lý đều hiển thị; tab `Đã xử lý` theo giá trị mặc định tại SRS của từng module.<br>- Chuyển tab: `Từ ngày` đặt lại theo giá trị mặc định của tab được chọn; `Xóa bộ lọc`: đưa về giá trị mặc định của tab đang chọn. |
| 8 | Bảng chuyển trạng thái theo thao tác | - Mỗi dòng là 01 thao tác / nút từ 01 trạng thái trước; cùng nút áp dụng từ nhiều trạng thái thì mỗi trạng thái 01 dòng.<br>- Dòng tạo bản ghi: Trạng thái trước `Không có`.<br>- Không gồm thao tác không lưu dữ liệu, thao tác không có trạng thái trước và trạng thái sau, thao tác xem, tìm kiếm.<br>- `STT bước` đánh theo thứ tự luồng của từng module trong tài liệu này.<br>- `Trường hợp áp dụng`: nhánh theo Hình thức ký, Loại trình, điều kiện; `-` khi không có nhánh.<br>- `Trạng thái xử lý (Trạng thái xuyên suốt)`: chỉ có tại [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md), là Trạng thái vụ việc tổng hợp 02 nhánh Giải quyết bồi thường thiệt hại và Phục hồi danh dự.<br>- `Bước xử lý tiếp theo`: bước nhận trạng thái sau thao tác làm trạng thái đầu vào; `Kết thúc` khi trạng thái sau là trạng thái kết thúc; trống khi trạng thái không đổi.<br>- `Ghi chú`: dòng phụ Loại trình, thông tin kèm trạng thái.<br>- Bước `Văn thư đóng dấu, ban hành`, `Văn thư trả lại` của từng module đánh STT tiếp sau STT lớn nhất đã có của module, để giữ số bước cũ. |
| 9 | Đóng dấu cơ quan, Văn thư ban hành | - Áp dụng khi phiếu trình `Ký số trên hệ thống` tích `Đóng dấu cơ quan` (mặc định tích) và chọn `Đơn vị ban hành` (đơn vị có con dấu `Hoạt động`) tại khối `Thông tin ban hành văn bản`, Bước 2 popup trình. Đơn vị của Lãnh đạo cấp cuối và mọi đơn vị cấp trên không có con dấu `Hoạt động`: ô tích bị khóa, không tích.<br>- Không có trạng thái mới: Lãnh đạo cấp cuối `Ký duyệt` thì hồ sơ giữ `Chờ duyệt` (Tiếp nhận hồ sơ: `Chờ duyệt tiếp nhận`), dòng phụ `[Loại trình] - Chờ Văn thư ban hành`; văn bản vào tab `Chờ xử lý` của Văn thư (theo `Đơn vị văn thư`, `Tài khoản văn thư` của con dấu) tại menu `Ban hành văn bản`; Văn thư xử lý trước được ghi nhận.<br>- Văn thư `Đóng dấu, ban hành`: văn bản được ban hành, hồ sơ sang trạng thái đích của Loại trình như cấp cuối Ký duyệt; mọi xử lý "khi cấp cuối Ký duyệt" của module (chuyển hồ sơ, liên thông, đồng bộ Dịch vụ công, ghi Số, ký hiệu và Ngày văn bản) thực hiện tại thời điểm này.<br>- Văn thư `Trả lại`: hồ sơ `Bị trả lại`, về cán bộ trình, trình lại từ Cấp 1 (quy ước 3).<br>- Lịch sử trình ký: `Ký duyệt và chuyển Văn thư ban hành`, sự kiện đang chờ `Chờ Văn thư ban hành - [Văn thư]`, `Đóng dấu, ban hành`, `Văn thư trả lại - trả lại cán bộ trình`.<br>- Hồ sơ ở bước Văn thư không tính vào khối chờ duyệt của Lãnh đạo tại Dashboard.<br>- Chi tiết: [Ký duyệt cấp cuối có Đóng dấu cơ quan - Màn hình Ký duyệt / Từ chối - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-van-thu-ban-hanh), [Chức năng Ký duyệt - Màn hình Ký duyệt / Từ chối - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-thoi-diem-ban-hanh), mục 12. |

## 2. Vòng đời vụ việc qua các module

- 01 `Mã vụ việc` `VVBT-yyyy-xxx` giữ nguyên qua mọi module; mỗi module có `Mã hồ sơ` riêng (`XD-`, `BT-`, `HT-`).

| Module | Trạng thái vào | Trạng thái ra |
| :--- | :--- | :--- |
| [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md) | Tiếp nhận mới, Dịch vụ công, Chuyển CQGQBT, [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md) | `Chờ tiếp nhận` tại [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md) / `Chờ thụ lý` tại [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) |
| [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md) | `Chờ tiếp nhận` | `Đã chuyển CQGQBT`: hồ sơ `Chờ phân công` tại [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md) của CQGQBT |
| [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | `Chờ thụ lý` | `Chờ ban hành QĐ` → `Chờ chi trả` → `Hoàn thành` |
| [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) | Vụ việc `Chờ ban hành QĐ` | Quyết định `Có hiệu lực`: tạo bản ghi Chi trả |
| [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md) / Chi trả tiền bồi thường | Tạo QĐ tạm ứng; Quyết định `Có hiệu lực`; vụ việc Tòa án `Đã có bản án/QĐ` | Chi đủ / Trả lại ngân sách nhà nước: vụ việc `Hoàn thành` |
| [Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md) | Vụ việc đã chi trả thực tế | Cán bộ `Hoàn thành` / `Miễn hoàn trả` / `Đình chỉ hoàn trả` / `Chấm dứt hoàn trả` / `Không xem xét TNHT`; hồ sơ `Đình chỉ xem xét hoàn trả` / `Chấm dứt hoàn trả` |

## 3. Tiếp nhận hồ sơ

### 3.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Tab hiển thị |
| :--- | :--- | :--- |
| `Chờ duyệt tiếp nhận` | Hồ sơ `Tiếp nhận mới` (`Trực tiếp` / `Qua dịch vụ bưu chính`) đã trình Phiếu tiếp nhận, chờ Lãnh đạo ký; phiếu trình tích `Đóng dấu cơ quan`, Lãnh đạo cấp cuối đã Ký duyệt: chờ Văn thư ban hành, dòng phụ `Phiếu tiếp nhận - Chờ Văn thư ban hành` | Cán bộ tiếp nhận: `Chờ xử lý`; Lãnh đạo cấp đang ký: `Chờ xử lý`; Lãnh đạo đã ký cấp trước: `Đã xử lý`; Văn thư của Đơn vị ban hành: `Chờ xử lý` tại `Ban hành văn bản` |
| `Bị trả lại` | Lãnh đạo Từ chối hoặc Văn thư Trả lại Phiếu tiếp nhận; cán bộ tiếp nhận cập nhật, trình lại | Cán bộ tiếp nhận: `Chờ xử lý`; Lãnh đạo đã Ký duyệt / Từ chối: `Đã xử lý` |
| `Chờ phân công` | Hồ sơ nguồn khác `Tiếp nhận mới`; Phiếu tiếp nhận đã ban hành; hoặc đã thu hồi về đơn vị gốc | Cán bộ tiếp nhận: `Đã xử lý`; tài khoản `Đang hoạt động` được phân quyền `Phân công` thuộc đơn vị gốc: `Chờ xử lý`; hồ sơ vừa thu hồi: các tài khoản được phân quyền Phân công của đơn vị gốc `Chờ xử lý` (không chỉ người đã thu hồi) |
| `Đang phân công` | Đã `Phân công` cho đơn vị trực thuộc cấp dưới trực tiếp, chờ người được giao tại đơn vị nhận phân công tiếp | Cán bộ tiếp nhận: `Đã xử lý`; `Lãnh đạo nhận` đã chọn (không chọn: tài khoản `Đang hoạt động` được phân quyền `Phân công` thuộc đơn vị nhận): `Chờ xử lý`; Người đã `Phân công`: `Đã xử lý` |
| `Chờ tiếp nhận` / `Chờ thụ lý` | Đã `Chuyển chuyên viên phụ trách trực tiếp` cho cán bộ chủ trì; `Loại hồ sơ` Xác định cơ quan giải quyết bồi thường: `Chờ tiếp nhận`, chờ tiếp nhận; `Loại hồ sơ` Giải quyết yêu cầu bồi thường: `Chờ thụ lý`, chờ thụ lý | Cán bộ tiếp nhận: `Đã xử lý`, trạng thái từ đây cập nhật theo hồ sơ tại phân hệ xử lý; Lãnh đạo đã `Chuyển chuyên viên phụ trách trực tiếp`: `Đã xử lý` |

- Trạng thái Phiếu tiếp nhận: `Dự thảo` (hồ sơ `Chờ duyệt tiếp nhận` / `Bị trả lại`), `Đã ký duyệt, ban hành`.

### 3.2. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="11">Tiếp nhận mới và Phiếu tiếp nhận</td>
      <td rowspan="2" style="text-align: center;">1</td>
      <td rowspan="2">Lưu và trình ký Phiếu tiếp nhận</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống - trình Lãnh đạo</td>
      <td>Cán bộ tiếp nhận</td>
      <td><code>Lưu và trình ký</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td>Không có</td>
      <td><code>Chờ duyệt tiếp nhận</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài - ban hành ngay</td>
      <td>Cán bộ tiếp nhận</td>
      <td><code>Lưu và trình ký</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Không có</td>
      <td><code>Chờ phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Ký duyệt cấp trung gian</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt tiếp nhận</code></td>
      <td><code>Chờ duyệt tiếp nhận</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Chuyển Lãnh đạo cấp tiếp theo</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">3</td>
      <td rowspan="2">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt tiếp nhận</code></td>
      <td><code>Chờ phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt tiếp nhận</code></td>
      <td><code>Chờ duyệt tiếp nhận</code></td>
      <td>Bước 11, 12: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>Phiếu tiếp nhận - Chờ Văn thư ban hành</code>; văn bản chuyển tab <code>Chờ xử lý</code> của Văn thư của Đơn vị ban hành; Lịch sử trình ký <code>Ký duyệt và chuyển Văn thư ban hành</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">4</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt tiếp nhận</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 5: Cập nhật, trình lại</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">11</td>
      <td>Văn thư đóng dấu, ban hành</td>
      <td>Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt tiếp nhận</code> (chờ Văn thư ban hành)</td>
      <td><code>Chờ phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td>Phiếu tiếp nhận được ban hành tại thời điểm này; Số, ký hiệu và Ngày văn bản theo giá trị Văn thư lưu</td>
    </tr>
    <tr>
      <td style="text-align: center;">12</td>
      <td>Văn thư trả lại</td>
      <td>Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Trả lại</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt tiếp nhận</code> (chờ Văn thư ban hành)</td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 5: Cập nhật, trình lại</td>
      <td>Bắt buộc <code>Lý do trả lại</code>; <code>Người trả lại</code> là Văn thư; trình lại từ cấp 1</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">5</td>
      <td rowspan="2">Cập nhật, trình lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ tiếp nhận</td>
      <td><code>Sửa</code> &gt; <code>Lưu và trình ký</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt tiếp nhận</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Từ cấp 1</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ tiếp nhận</td>
      <td><code>Sửa</code> &gt; <code>Lưu và trình ký</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">6</td>
      <td>Xóa hồ sơ</td>
      <td>-</td>
      <td>Cán bộ tiếp nhận</td>
      <td><code>Xóa</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Không có (xóa mềm)</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td>Nhận hồ sơ nguồn khác</td>
      <td style="text-align: center;">7</td>
      <td>Nhận hồ sơ</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Nguồn <code>Dịch vụ công</code><br><b style="color:#dc2626">Trường hợp 2:</b> Nguồn <code>Chuyển CQGQBT</code><br><b style="color:#dc2626">Trường hợp 3:</b> Nguồn <code>Xác định CQGQBT</code></td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td>Không có</td>
      <td><code>Chờ phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="9">Phân công và Thu hồi</td>
      <td rowspan="4" style="text-align: center;">8</td>
      <td rowspan="4">Phân công</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Phân công cho đơn vị trực thuộc cấp dưới trực tiếp</td>
      <td rowspan="2">Người được giao phân công (tài khoản <code>Đang hoạt động</code> được phân quyền <code>Phân công</code> thuộc đơn vị đang phân công, hoặc <code>Lãnh đạo nhận</code> đích danh)</td>
      <td><code>Phân công</code> &gt; Hình thức <code>Phân công</code></td>
      <td><code>Chờ phân công</code></td>
      <td><code>Đang phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Phân công</code> &gt; Hình thức <code>Phân công</code></td>
      <td><code>Đang phân công</code></td>
      <td><code>Đang phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Chuyển chuyên viên phụ trách trực tiếp</td>
      <td rowspan="2">Người được giao phân công (tài khoản <code>Đang hoạt động</code> được phân quyền <code>Phân công</code> thuộc đơn vị đang phân công, hoặc <code>Lãnh đạo nhận</code> đích danh)</td>
      <td><code>Phân công</code> &gt; Hình thức <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Chờ phân công</code></td>
      <td><code>Chờ tiếp nhận</code> / <code>Chờ thụ lý</code> theo Loại hồ sơ</td>
      <td>Bước 10: Chuyển phân hệ xử lý</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Phân công</code> &gt; Hình thức <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Đang phân công</code></td>
      <td><code>Chờ tiếp nhận</code> / <code>Chờ thụ lý</code> theo Loại hồ sơ</td>
      <td>Bước 10: Chuyển phân hệ xử lý</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">9</td>
      <td rowspan="4">Thu hồi</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Thu hồi về đơn vị gốc</td>
      <td rowspan="2">Tài khoản được phân quyền <code>Thu hồi</code> thuộc đơn vị đã thực hiện lượt chuyển gần nhất; <code>Lãnh đạo nhận</code> của lượt <code>Phân công</code> liền trước</td>
      <td><code>Thu hồi</code></td>
      <td><code>Đang phân công</code></td>
      <td><code>Chờ phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Thu hồi</code></td>
      <td><code>Chờ tiếp nhận</code> / <code>Chờ thụ lý</code></td>
      <td><code>Chờ phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Thu hồi về đơn vị trung gian</td>
      <td rowspan="2">Tài khoản được phân quyền <code>Thu hồi</code> thuộc đơn vị đã thực hiện lượt chuyển gần nhất; <code>Lãnh đạo nhận</code> của lượt <code>Phân công</code> liền trước</td>
      <td><code>Thu hồi</code></td>
      <td><code>Đang phân công</code></td>
      <td><code>Đang phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Thu hồi</code></td>
      <td><code>Chờ tiếp nhận</code> / <code>Chờ thụ lý</code></td>
      <td><code>Đang phân công</code></td>
      <td>Bước 8: Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">10</td>
      <td rowspan="2">Chuyển phân hệ xử lý</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại hồ sơ <code>Xác định cơ quan giải quyết bồi thường</code></td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td><code>Chờ tiếp nhận</code></td>
      <td><code>Chờ tiếp nhận</code> tại <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md">Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md">Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>: Tiếp nhận</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại hồ sơ <code>Giải quyết yêu cầu bồi thường</code></td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Chờ thụ lý</code> tại <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>: Thụ lý</td>
      <td></td>
    </tr>
  </tbody>
</table>

- SRS: [Bảng trạng thái hồ sơ - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-trang-thai), [Chức năng Ký duyệt - MH04 - Màn hình Ký duyệt / Từ chối Phiếu tiếp nhận - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-phieu-tiep-nhan), [Chức năng Xác nhận - MH05 - Popup Phân công xử lý hồ sơ - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-quy-tac-phan-cong), [Chức năng Thu hồi - MH01 - Màn hình Danh sách hồ sơ tiếp nhận - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-thu-hoi).

## 4. Xác định cơ quan giải quyết bồi thường

### 4.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Tab hiển thị |
| :--- | :--- | :--- |
| `Chờ tiếp nhận` | Đã phân công, cán bộ xử lý chưa tiếp nhận | `Chờ xử lý` |
| `Xác minh CQGQBT` | Cán bộ đã tiếp nhận / bổ sung hồ sơ, đang xác minh | `Chờ xử lý` |
| `Chờ duyệt` | Phiếu trình chờ Lãnh đạo; dòng phụ Loại trình: `Kết quả xác định CQGQBT`, `Yêu cầu bổ sung`, `Không thụ lý`; chờ Văn thư ban hành: dòng phụ `[Loại trình] - Chờ Văn thư ban hành` | `Chờ xử lý` (Cán bộ; Lãnh đạo được giao cấp hiện hành; Văn thư của Đơn vị ban hành tại `Ban hành văn bản`) |
| `Bị trả lại` | Lãnh đạo Từ chối hoặc Văn thư Trả lại; giữ Loại trình | `Chờ xử lý` |
| `Yêu cầu bổ sung` | Đã ban hành yêu cầu bổ sung, chờ người yêu cầu bổ sung | `Chờ xử lý` |
| `Không thụ lý` | Đã ban hành Không thụ lý; kết thúc | `Đã xử lý` |
| `Đã chuyển CQGQBT` | Đã ban hành Kết quả xác định; hồ sơ sang CQGQBT; cột `Mã hồ sơ GQBT` có liên kết; kết thúc | `Đã xử lý` |

- `Nhập hồ sơ tồn`: hồ sơ đã giải quyết trên giấy vào thẳng trạng thái người dùng chọn (`Xác minh CQGQBT`, `Yêu cầu bổ sung`, `Không thụ lý`, `Đã chuyển CQGQBT`; không qua `Chờ tiếp nhận`, `Chờ duyệt`), các bước sau chuyển trạng thái như hồ sơ thường; hồ sơ `Đã chuyển CQGQBT` không chuyển cho cơ quan nào; hồ sơ tồn Xác định CQGQBT không gửi kết quả về Dịch vụ công quốc gia ở mọi bước; theo [Trạng thái Xác định CQGQBT hiện tại - MH02 - Màn hình Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Nhập hồ sơ tồn xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_NhapHoSoTon_XacDinhCQ.md#xhst-trang-thai).

### 4.2. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="2"><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> đã phân công</td>
      <td style="text-align: center;">1</td>
      <td>Nhận hồ sơ đã phân công</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td>Không có</td>
      <td><code>Chờ tiếp nhận</code></td>
      <td>Bước 2, 3, 6: Tiếp nhận / Trình Yêu cầu bổ sung / Trình Không thụ lý</td>
      <td>Lãnh đạo đã <code>Chuyển chuyên viên phụ trách trực tiếp</code> tại <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Tiếp nhận</td>
      <td>-</td>
      <td>Cán bộ xử lý được phân công</td>
      <td><code>Tiếp nhận</code> &gt; <code>Lưu</code></td>
      <td><code>Chờ tiếp nhận</code></td>
      <td><code>Xác minh CQGQBT</code></td>
      <td>Bước 8: Tham mưu kết quả</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="5">Yêu cầu bổ sung</td>
      <td rowspan="2" style="text-align: center;">3</td>
      <td rowspan="2">Trình Yêu cầu bổ sung</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Yêu cầu bổ sung</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ tiếp nhận</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 10, 11, 12: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Yêu cầu bổ sung</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Yêu cầu bổ sung</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ tiếp nhận</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td>Bước 5: Bổ sung hồ sơ</td>
      <td>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 23 (mã 5 <code>Yêu cầu bổ sung</code>)</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">4</td>
      <td rowspan="2">Cập nhật Yêu cầu bổ sung bị trả lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> &gt; <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md#xd-popup-trinh-ky">Popup Trình ký - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 10, 11, 12: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Popup điền sẵn lần trình trước, hiển thị khối Lý do bị trả lại; trình lại từ cấp 1</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> &gt; <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md#xd-popup-trinh-ky">Popup Trình ký - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td>Bước 5: Bổ sung hồ sơ</td>
      <td>Popup hiển thị khối Lý do bị trả lại; hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 23 (mã 5 <code>Yêu cầu bổ sung</code>)</td>
    </tr>
    <tr>
      <td style="text-align: center;">5</td>
      <td>Bổ sung hồ sơ</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Bổ sung hồ sơ</code> &gt; <code>Lưu bổ sung</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Xác minh CQGQBT</code></td>
      <td>Bước 8: Tham mưu kết quả</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4">Không thụ lý</td>
      <td rowspan="2" style="text-align: center;">6</td>
      <td rowspan="2">Trình Không thụ lý</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Không thụ lý</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ tiếp nhận</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 10, 11, 12: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Không thụ lý</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Không thụ lý</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ tiếp nhận</code></td>
      <td><code>Không thụ lý</code></td>
      <td>Kết thúc</td>
      <td>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 24 (mã 8 <code>Dừng xử lý</code>)</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">7</td>
      <td rowspan="2">Cập nhật Không thụ lý bị trả lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> &gt; <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md#xd-popup-trinh-ky">Popup Trình ký - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 10, 11, 12: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Popup điền sẵn lần trình trước, hiển thị khối Lý do bị trả lại; trình lại từ cấp 1</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> &gt; <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md#xd-popup-trinh-ky">Popup Trình ký - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Không thụ lý</code></td>
      <td>Kết thúc</td>
      <td>Popup hiển thị khối Lý do bị trả lại; hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 24 (mã 8 <code>Dừng xử lý</code>)</td>
    </tr>
    <tr>
      <td rowspan="5">Tham mưu kết quả xác định CQGQBT</td>
      <td rowspan="3" style="text-align: center;">8</td>
      <td rowspan="3">Tham mưu kết quả</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Lưu, chưa trình</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tham mưu kết quả</code> &gt; <code>Lưu</code></td>
      <td><code>Xác minh CQGQBT</code></td>
      <td><code>Xác minh CQGQBT</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tham mưu kết quả</code> &gt; <code>Lưu và trình ký</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Xác minh CQGQBT</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 10, 11, 12: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Kết quả xác định CQGQBT</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tham mưu kết quả</code> &gt; <code>Lưu và trình ký</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Xác minh CQGQBT</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 22 (mã 4, tên trạng thái <code>Đã chuyển CQGQBT [Mã cơ quan nhận mới]</code>, nội dung ghi tên cơ quan giải quyết bồi thường đã xác định)</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">9</td>
      <td rowspan="2">Cập nhật Kết quả xác định CQGQBT bị trả lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> &gt; màn Tham mưu kết quả &gt; <code>Lưu và trình ký</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 10, 11, 12: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Màn Tham mưu kết quả điền sẵn dữ liệu, hiển thị khối Lý do bị trả lại; trình lại từ cấp 1</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> &gt; màn Tham mưu kết quả &gt; <code>Lưu và trình ký</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td>Màn Tham mưu kết quả hiển thị khối Lý do bị trả lại; hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 22 (mã 4, tên trạng thái <code>Đã chuyển CQGQBT [Mã cơ quan nhận mới]</code>, nội dung ghi tên cơ quan giải quyết bồi thường đã xác định)</td>
    </tr>
    <tr>
      <td rowspan="10">Ký duyệt / Từ chối</td>
      <td style="text-align: center;">10</td>
      <td>Ký duyệt cấp trung gian</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 10, 11, 12: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Chuyển Lãnh đạo cấp tiếp theo</td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">11</td>
      <td rowspan="4">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại trình <code>Kết quả xác định CQGQBT</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối (Lãnh đạo Bộ Tư pháp / Lãnh đạo UBND cấp tỉnh)</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 22 (mã 4, tên trạng thái <code>Đã chuyển CQGQBT [Mã cơ quan nhận mới]</code>, nội dung ghi tên cơ quan giải quyết bồi thường đã xác định)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại trình <code>Yêu cầu bổ sung</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối (Lãnh đạo Bộ Tư pháp / Lãnh đạo UBND cấp tỉnh)</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td>Bước 5: Bổ sung hồ sơ</td>
      <td>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 23 (mã 5 <code>Yêu cầu bổ sung</code>)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Loại trình <code>Không thụ lý</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối (Lãnh đạo Bộ Tư pháp / Lãnh đạo UBND cấp tỉnh)</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Không thụ lý</code></td>
      <td>Kết thúc</td>
      <td>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 24 (mã 8 <code>Dừng xử lý</code>)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code> (mọi Loại trình)</td>
      <td>Lãnh đạo cấp cuối (Lãnh đạo Bộ Tư pháp / Lãnh đạo UBND cấp tỉnh)</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 13, 14: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>[Loại trình] - Chờ Văn thư ban hành</code>; văn bản chuyển tab <code>Chờ xử lý</code> của Văn thư của Đơn vị ban hành; Lịch sử trình ký <code>Ký duyệt và chuyển Văn thư ban hành</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">12</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 4, 7, 9: Cập nhật Yêu cầu bổ sung bị trả lại / Cập nhật Không thụ lý bị trả lại / Cập nhật Kết quả xác định CQGQBT bị trả lại</td>
      <td>Giữ Loại trình; kèm Lý do bị trả lại</td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">13</td>
      <td rowspan="3">Văn thư đóng dấu, ban hành</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại trình <code>Kết quả xác định CQGQBT</code>, phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td>Hệ thống tự động chuyển CQGQBT tại thời điểm Văn thư ban hành; hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 22 (mã 4, tên trạng thái <code>Đã chuyển CQGQBT [Mã cơ quan nhận mới]</code>, nội dung ghi tên cơ quan giải quyết bồi thường đã xác định)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại trình <code>Yêu cầu bổ sung</code>, phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td>Bước 5: Bổ sung hồ sơ</td>
      <td>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 23 (mã 5 <code>Yêu cầu bổ sung</code>)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Loại trình <code>Không thụ lý</code>, phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Không thụ lý</code></td>
      <td>Kết thúc</td>
      <td>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công bước 24 (mã 8 <code>Dừng xử lý</code>)</td>
    </tr>
    <tr>
      <td style="text-align: center;">14</td>
      <td>Văn thư trả lại</td>
      <td>Phiếu trình tích <code>Đóng dấu cơ quan</code> (mọi Loại trình)</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Trả lại</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 4, 7, 9: Cập nhật Yêu cầu bổ sung bị trả lại / Cập nhật Không thụ lý bị trả lại / Cập nhật Kết quả xác định CQGQBT bị trả lại</td>
      <td>Giữ Loại trình; bắt buộc <code>Lý do trả lại</code>; <code>Người trả lại</code> là Văn thư; trình lại từ cấp 1</td>
    </tr>
  </tbody>
</table>

- Luồng ký: Bộ Tư pháp: Lãnh đạo Phòng thuộc Cục → Lãnh đạo Cục → Lãnh đạo Bộ Tư pháp; Sở Tư pháp: Lãnh đạo Phòng → Lãnh đạo Sở → Lãnh đạo UBND cấp tỉnh.
- SRS: [Tab danh sách - MH01 - Màn hình Danh sách yêu cầu xác định cơ quan giải quyết bồi thường - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md#xd-tab-xu-ly), [Popup Trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-popup-trinh-ky), [Thiết lập các cấp trình ký - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-thiet-lap-cap-ky), [Màn hình Ký duyệt / Từ chối - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-ky-duyet), [Thiết lập các cấp trình ký - Popup Trình ký - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md#xd-luong-trinh-ky), [Chức năng Ký duyệt / Từ chối - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md#xd-ky-duyet-chuc-nang).

## 5. Giải quyết yêu cầu bồi thường

- Trạng thái [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) gồm 21 giá trị; gồm cả nhánh Phục hồi danh dự (không có menu riêng).

### 5.1. Danh sách trạng thái

| STT | Trạng thái | Ý nghĩa ngắn | Tab hiển thị |
| :-- | :--- | :--- | :--- |
| 1 | `Chờ thụ lý` | Hồ sơ chưa được cán bộ thụ lý | `Chờ xử lý` |
| 2 | `Chờ duyệt` | Có phiếu trình chờ Lãnh đạo ký duyệt hoặc chờ Văn thư ban hành (dòng phụ `[Loại trình] - Chờ Văn thư ban hành`) (không gồm phiếu trình `Quyết định GQBT`, `Hủy QĐ`, `Sửa chữa, bổ sung QĐ`) | `Chờ xử lý` |
| 3 | `Bị trả lại` | Lãnh đạo từ chối hoặc Văn thư trả lại phiếu trình (không gồm phiếu trình `Quyết định GQBT`, `Hủy QĐ`, `Sửa chữa, bổ sung QĐ`) | `Chờ xử lý` |
| 4 | `Cử người giải quyết bồi thường` | Vụ việc khác `Chỉ yêu cầu phục hồi danh dự` đã thụ lý, chờ trình Quyết định cử người | `Chờ xử lý` |
| 5 | `Cử người phục hồi danh dự` | Hồ sơ cán bộ chủ động PHDD đã duyệt, hoặc vụ việc `Chỉ yêu cầu phục hồi danh dự` đã thụ lý; chờ người được giao phân công | `Chờ xử lý` (người được giao: tài khoản `Đang hoạt động` được phân quyền `Cử người phục hồi danh dự` thuộc đơn vị đang phân công hoặc `Lãnh đạo nhận` đích danh) |
| 6 | `Xác minh thiệt hại` | Cán bộ được cử cập nhật kết quả xác minh | `Chờ xử lý` |
| 7 | `Thương lượng` | Cán bộ được cử cập nhật kết quả thương lượng | `Chờ xử lý` |
| 8 | `Chờ ban hành QĐ` | Chờ lập, ký, ban hành [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) | `Chờ xử lý` |
| 9 | `Chờ chi trả` | Quyết định đã ban hành, chờ chi trả | `Chờ xử lý` |
| 10 | `Hoàn thành` | Đã chi trả đủ hoặc hoàn thành Trả lại ngân sách nhà nước; PHDD hoàn thành (Chỉ yêu cầu PHDD); Yêu cầu cả hai: nhánh Giải quyết YCBT `Hoàn thành` và Trạng thái Phục hồi danh dự `Hoàn thành` / `Từ chối phục hồi danh dự`; Quyết định sửa chữa, bổ sung `Có hiệu lực` phát sinh chi trả thêm / `Chờ thu hồi`: về `Chờ chi trả` | `Đã xử lý` |
| 11 | `Đang phục hồi danh dự` | Nhánh PHDD đang thực hiện | `Chờ xử lý` |
| 12 | `Hoãn phục hồi danh dự` | PHDD tạm hoãn theo đề nghị người bị thiệt hại | `Chờ xử lý` |
| 13 | `Từ chối phục hồi danh dự` | Người bị thiệt hại từ chối PHDD (Chỉ yêu cầu PHDD); kết thúc | `Đã xử lý` |
| 14 | `Hoãn giải quyết` | Vụ việc hoãn giải quyết | `Chờ xử lý` |
| 15 | `Tạm đình chỉ` | Vụ việc tạm đình chỉ | `Chờ xử lý` |
| 16 | `Đình chỉ giải quyết` | Đã ban hành Quyết định đình chỉ; kết thúc nhánh Giải quyết bồi thường thiệt hại | `Đã xử lý` |
| 17 | `Dừng giải quyết` | Đã ban hành Thông báo dừng giải quyết; kết thúc nhánh Giải quyết bồi thường thiệt hại | `Đã xử lý` |
| 18 | `Đã chuyển CQGQBT` | Đã chuyển cơ quan giải quyết khác; kết thúc | `Đã xử lý` |
| 19 | `Không thụ lý` | Không được thụ lý; kết thúc | `Đã xử lý` |
| 20 | `Yêu cầu bổ sung` | Đã gửi yêu cầu bổ sung, chờ người yêu cầu bổ sung | `Chờ xử lý` |
| 21 | `Cử lại người giải quyết bồi thường` | Lãnh đạo đã `Cử lại người giải quyết bồi thường`; chờ phân công hoặc chờ trình Quyết định cử lại người giải quyết bồi thường | `Chờ xử lý` (người được giao phân công cử lại; cán bộ chủ trì được `Chuyển chuyên viên phụ trách trực tiếp`; Lựa chọn `Tiếp tục giải quyết yêu cầu bồi thường`: cả cán bộ giải quyết bồi thường đang được cử, chỉ `Lưu` dữ liệu của bước đang làm)<br>`Đã xử lý` (người dùng đã thực hiện `Cử lại người giải quyết bồi thường` hoặc đã phân công) |

- `Hoãn giải quyết`, `Tạm đình chỉ`, Tiếp tục, `Đình chỉ giải quyết`, `Dừng giải quyết`: chỉ áp dụng nhánh Giải quyết bồi thường thiệt hại; nhánh Phục hồi danh dự không bị ảnh hưởng.
- Trạng thái `Từ chối phục hồi danh dự`: vào khi `Ý kiến của người bị thiệt hại` = `Từ chối quyền được phục hồi danh dự` (bước 26, Trường hợp 4); chốt ngày 17/11/2026.
- [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) `Hủy quyết định`: vụ việc giữ trạng thái (`Chờ chi trả`, `Hoàn thành`...), cả trong lúc trình Hủy QĐ; sau khi Quyết định hủy được ban hành: `Đình chỉ giải quyết` (bước 20, gồm cả vụ việc `Hoàn thành`; vụ việc `Hoàn thành` không có Quyết định hủy: không Đình chỉ giải quyết) hoặc `Giải quyết lại` (vụ việc `Chờ chi trả`, `Hoàn thành`; Quyết định hủy tự `Có hiệu lực` khi văn bản được ban hành: cấp cuối Ký duyệt, Văn thư đóng dấu, ban hành hoặc ban hành Ký ngoài); `Giải quyết lại` (bước 30) không tạo trạng thái mới, chuyển ngay về trạng thái của `Bước giải quyết lại` đã chọn, không qua `Chờ duyệt`; tab hiển thị theo trạng thái đích.
- Tiến trình Tab Phục hồi danh dự (Stepper 04 bước): Bước 1 `Thông báo` → Bước 2 `Ý kiến phản hồi của người yêu cầu` → Bước 3 `Thực hiện` → Bước 4 `Hoàn thành`; người bị thiệt hại đã chết: không có bước `Ý kiến phản hồi của người yêu cầu`, Stepper còn 03 bước `Thông báo` → `Thực hiện` → `Hoàn thành`.
- Vụ việc `Yêu cầu cả hai`: Trạng thái Phục hồi danh dự cập nhật song song; Trạng thái vụ việc tổng hợp theo [Trạng thái - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-trang-thai-ca-hai); chốt ngày 01/12/2026:
  + Trạng thái Giải quyết YCBT khác `Hoàn thành` (kể cả `Đình chỉ giải quyết`, `Dừng giải quyết`, `Đã chuyển CQGQBT`): Trạng thái vụ việc là Trạng thái Giải quyết YCBT; tab Phục hồi danh dự vẫn hiển thị Trạng thái Phục hồi danh dự và bước hiện tại của nhánh.
  + Trạng thái Giải quyết YCBT `Đình chỉ giải quyết` (chốt ngày 02/12/2026) hoặc `Dừng giải quyết`, Trạng thái Phục hồi danh dự `Đang phục hồi danh dự` hoặc `Hoãn phục hồi danh dự`: vẫn cập nhật nhánh Phục hồi danh dự (bước 25 - 29): người dùng chỉ có tên ở danh sách cán bộ thực hiện phục hồi danh dự dùng `Cập nhật phục hồi danh dự` tại cột Thao tác hoặc thanh thao tác; người dùng có tên ở cả 02 danh sách dùng `Cập nhật tiến trình phục hồi danh dự` tại [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet), theo [Vụ việc Yêu cầu cả hai - Cột Thao tác - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-cap-nhat-ca-hai); vụ việc ở tab `Chờ xử lý` của cán bộ thực hiện phục hồi danh dự tới khi nhánh Phục hồi danh dự kết thúc; Trạng thái vụ việc giữ `Đình chỉ giải quyết` / `Dừng giải quyết`. `Đã chuyển CQGQBT`: tab Phục hồi danh dự chỉ xem.
  + Trạng thái Giải quyết YCBT `Hoàn thành`, Trạng thái Phục hồi danh dự `Đang phục hồi danh dự`: `Đang phục hồi danh dự`.
  + Trạng thái Giải quyết YCBT `Hoàn thành`, Trạng thái Phục hồi danh dự `Hoãn phục hồi danh dự`: `Hoãn phục hồi danh dự`.
  + Trạng thái Giải quyết YCBT `Hoàn thành`, Trạng thái Phục hồi danh dự `Hoàn thành` hoặc `Từ chối phục hồi danh dự`: `Hoàn thành`.
- Cán bộ thực hiện phục hồi danh dự (người thực hiện bước 25 - 29):
  + Vụ việc `Yêu cầu cả hai`: mọi cán bộ có tài khoản trong `Danh sách cán bộ thực hiện phục hồi danh dự` của Quyết định cử người giải quyết bồi thường; các cán bộ này có quyền như nhau, không phân biệt cán bộ chủ trì.
  + Vụ việc `Yêu cầu cả hai` có `Danh sách cán bộ thực hiện phục hồi danh dự` toàn bộ nhập tự do: mọi cán bộ thuộc cơ quan giải quyết bồi thường thực hiện.
  + Vụ việc `Chỉ yêu cầu phục hồi danh dự` và hồ sơ cán bộ chủ động phục hồi danh dự: cán bộ chủ trì được `Chuyển chuyên viên phụ trách trực tiếp` tại bước 24; cán bộ phối hợp chỉ xem.
  + Cán bộ chỉ có trong `Danh sách cán bộ giải quyết bồi thường` không thực hiện bước 25 - 29.
- Tab của từng người dùng với vụ việc đã có cán bộ được cử:
  + Cán bộ trong `Danh sách cán bộ giải quyết bồi thường` thuộc nhánh Giải quyết bồi thường thiệt hại; cán bộ thực hiện phục hồi danh dự thuộc nhánh Phục hồi danh dự.
  + Vụ việc ở tab `Chờ xử lý` của người dùng khi người dùng thuộc ít nhất 01 nhánh chưa kết thúc.
  + Vụ việc ở tab `Đã xử lý` của người dùng khi mọi nhánh của người dùng đã kết thúc.
  + Nhánh Giải quyết bồi thường thiệt hại kết thúc khi Trạng thái Giải quyết YCBT là `Hoàn thành`, `Đình chỉ giải quyết`, `Dừng giải quyết` hoặc `Đã chuyển CQGQBT`.
  + Nhánh Phục hồi danh dự kết thúc khi Trạng thái Phục hồi danh dự là `Hoàn thành` hoặc `Từ chối phục hồi danh dự`, hoặc khi vụ việc `Đã chuyển CQGQBT`.
- `Cử lại người giải quyết bồi thường` (trạng thái 21, bước 34 - 36):
  + Chỉ áp dụng nhánh Giải quyết bồi thường thiệt hại của vụ việc khác `Chỉ yêu cầu phục hồi danh dự`; nhánh Phục hồi danh dự và `Danh sách cán bộ thực hiện phục hồi danh dự` không bị ảnh hưởng.
  + Tài khoản được phân quyền `Cử lại người giải quyết bồi thường`, thuộc cơ quan giải quyết bồi thường của vụ việc (không gồm tài khoản thuộc phòng, ban trực thuộc), thấy vụ việc `Xác minh thiệt hại`, `Thương lượng`, `Chờ ban hành QĐ`, `Hoãn giải quyết`, `Tạm đình chỉ` (không có phiếu trình `Chờ duyệt` / `Bị trả lại`, kể cả phiếu trình `Quyết định GQBT`, `Hủy QĐ`, `Sửa chữa, bổ sung QĐ`) ở tab `Đã xử lý`, chỉ xem, có nút `Cử lại người giải quyết bồi thường`.
  + Khi người dùng xác nhận `Cử lại người giải quyết bồi thường`, hệ thống lưu trạng thái trước khi cử lại, `Lựa chọn cử lại` và chuyển vụ việc sang `Cử lại người giải quyết bồi thường`.
  + [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-cnl): trong lúc vụ việc ở `Cử lại người giải quyết bồi thường`, vụ việc không có người được thao tác với Quyết định; sau khi ban hành Quyết định cử lại, người được thao tác theo danh sách cán bộ được cử giải quyết bồi thường mới.
- `Nhập hồ sơ tồn`: hồ sơ đã giải quyết trên giấy vào thẳng trạng thái người dùng chọn (không qua `Chờ thụ lý`, `Chờ duyệt`), các bước sau chuyển trạng thái như hồ sơ thường; hồ sơ `Đã chuyển CQGQBT` không chuyển cho cơ quan nào; Lưu hồ sơ tồn không gửi kết quả về Dịch vụ công quốc gia, hồ sơ đang giải quyết dở có `Mã hồ sơ DVC` gửi ở các bước làm tiếp như hồ sơ thường; trạng thái chọn được theo [Trường Trạng thái Giải quyết YCBT hiện tại - MH02 - Màn hình Nhập hồ sơ tồn - Nhập hồ sơ tồn - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_NhapHoSoTon.md#hst-trang-thai).

### 5.2. Kết quả khi ban hành văn bản (cấp cuối Ký duyệt, Văn thư đóng dấu, ban hành hoặc Ký ngoài) theo Loại trình

| Loại trình | Văn bản | Trạng thái sau |
| :--- | :--- | :--- |
| `Thông báo thụ lý hồ sơ` | [Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04) | Vụ việc khác `Chỉ yêu cầu phục hồi danh dự`: `Cử người giải quyết bồi thường`<br>Vụ việc `Chỉ yêu cầu phục hồi danh dự`: `Cử người phục hồi danh dự`; hồ sơ chờ người được giao theo [Người được giao cử người phục hồi danh dự - Popup Cử người phục hồi danh dự - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-cdpd-cu-nguoi), đơn vị đang phân công ban đầu là đơn vị phê duyệt cấp cuối của Thông báo thụ lý; không ra Quyết định cử người giải quyết bồi thường |
| `Thông báo Yêu cầu bổ sung` | [Mẫu 03/BTNN - Thông báo về việc bổ sung hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-03) | `Yêu cầu bổ sung` |
| `Thông báo Không thụ lý` | [Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04) | Lý do khác: `Không thụ lý`; lý do `Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình`: `Đã chuyển CQGQBT`; `Chuyển hồ sơ cho` `Cơ quan giải quyết bồi thường khác`: tạo hồ sơ `BT-` mới `Chờ phân công` tại cơ quan nhận; `Chuyển hồ sơ cho` Bộ Tư pháp / Sở Tư pháp: tạo hồ sơ `XD-` `Chờ phân công` tại Bộ Tư pháp / Sở Tư pháp; từ lần chuyển thứ 2 bắt buộc Bộ Tư pháp / Sở Tư pháp |
| `Cử người giải quyết bồi thường` | [Mẫu 06/BTNN - Quyết định cử người giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-06) | `Xác minh thiệt hại`<br>Vụ việc `Yêu cầu cả hai`: hệ thống lưu thêm `Danh sách cán bộ thực hiện phục hồi danh dự` của phiếu trình; các cán bộ này thực hiện nhánh Phục hồi danh dự (bước 25 - 29).<br>`Danh sách cán bộ thực hiện phục hồi danh dự` không điền vào Mẫu 06/BTNN. |
| `Cử lại người giải quyết bồi thường` | [Mẫu 06/BTNN - Quyết định cử người giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-06) | `Lựa chọn cử lại` = `Giải quyết lại yêu cầu bồi thường`: `Xác minh thiệt hại`<br>`Lựa chọn cử lại` = `Tiếp tục giải quyết yêu cầu bồi thường`: trạng thái trước khi cử lại<br>Hệ thống thay `Danh sách cán bộ giải quyết bồi thường` bằng danh sách của Quyết định cử lại; `Danh sách cán bộ thực hiện phục hồi danh dự` giữ nguyên. |
| `Chuyển CQGQBT` | Tệp tải lên | `Đã chuyển CQGQBT`; hồ sơ `BT-` mới `Chờ phân công` tại cơ quan tiếp nhận mới (từ lần chuyển thứ 2: hồ sơ `XD-` Xác định cơ quan giải quyết bồi thường tại Bộ Tư pháp / Sở Tư pháp) |
| `Hoãn giải quyết bồi thường` | [Mẫu 22/BTNN - Quyết định hoãn giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-22) hoặc tệp | `Hoãn giải quyết`; lưu trạng thái trước khi hoãn |
| `Tạm đình chỉ giải quyết bồi thường` | Tệp tải lên | `Tạm đình chỉ`; lưu trạng thái trước khi tạm đình chỉ |
| `Tiếp tục giải quyết bồi thường` | [Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23) hoặc tệp | Trạng thái đã lưu khi hoãn / tạm đình chỉ |
| `Đình chỉ giải quyết bồi thường` | [Mẫu 25/BTNN - Quyết định đình chỉ giải quyết yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-25) | `Đình chỉ giải quyết`; bản ghi kinh phí chưa chi `Đã hủy`, đã chi `Chờ thu hồi` (chọn `Thu hồi`) |
| `Dừng giải quyết bồi thường` | [Mẫu 05/BTNN - Thông báo về việc dừng giải quyết yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-05) hoặc tệp | `Dừng giải quyết`; chỉ bản ghi [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md): chưa chi `Đã hủy`, đã chi `Chờ thu hồi` (không có lựa chọn `Thu hồi` / `Không thu hồi`) |
| `Thông báo tổ chức thực hiện phục hồi danh dự` | [Mẫu 26/BTNN - Thông báo về việc tổ chức thực hiện phục hồi danh dự - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-26) | Trở về trạng thái trước khi trình; nhánh PHDD sang bước Chờ ý kiến phản hồi (người bị thiệt hại đã chết: bước Tổ chức thực hiện) |
| `Chủ động phục hồi danh dự` | Tệp tải lên | `Cử người phục hồi danh dự` |

- Phiếu trình tích `Đóng dấu cơ quan`: cấp cuối Ký duyệt thì hồ sơ giữ `Chờ duyệt` (bước 7, Trường hợp 17); trạng thái sau tại bảng trên có khi Văn thư `Đóng dấu, ban hành` (bước 32), kể cả gửi Dịch vụ công và liên thông Kinh phí.
- Hồ sơ có `Mã hồ sơ DVC` chuyển sang cơ quan khác (`Chuyển CQGQBT`, `Không thụ lý` lý do `Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình`, kể cả khi cơ quan nhận tiếp tục chuyển về Bộ Tư pháp / Sở Tư pháp): vẫn gửi Dịch vụ công mã 4, tên trạng thái `Đã chuyển CQGQBT [Mã cơ quan nhận mới]`, nội dung ghi tên cơ quan tiếp nhận mới, kèm văn bản chuyển đã ký duyệt, ban hành (Ký số hoặc Ký ngoài); hồ sơ mới kế thừa `Mã hồ sơ DVC`, không gửi khi ở `Chờ phân công`, cơ quan nhận gửi tiếp các bước của mình theo [Gửi kết quả xử lý hồ sơ về Dịch vụ công - Tài liệu kết nối, chia sẻ dữ liệu với Dịch vụ công quốc gia - Tài liệu tích hợp](../../../Tai_lieu_tich_hop/1.%20Dịch%20vụ%20công/Ket_noi_chia_se_Dich_vu_cong_BTNN.md#dvc-gui-ket-qua).
- Hồ sơ kế thừa `Mã hồ sơ DVC` tại đơn vị nhận: Xác định CQGQBT (hồ sơ `Hình thức tiếp nhận` = `Dịch vụ công`, có `Mã hồ sơ DVC`) gửi bước 22 (mã 4), 23 (mã 5), 24 (mã 8) theo mục 4.2; cơ quan giải quyết bồi thường mới gửi mã 4 kèm tên trạng thái của hồ sơ sau bước và văn bản của bước, Yêu cầu bổ sung mã 5, ban hành Quyết định giải quyết bồi thường mã 10.
- Không lùi mã: hồ sơ đã gửi mã 4 không gửi lại mã 1, 2, 3; Thông báo thụ lý (bước 3 Dịch vụ công) gửi mã 4; Thông báo không thụ lý với lý do khác `Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình` (bước 2 Dịch vụ công) gửi mã 8 `Dừng xử lý`.
- Quyết định cử lại người giải quyết bồi thường được ban hành: hồ sơ có `Mã hồ sơ DVC` gửi Dịch vụ công mã 4 (bước 25 Dịch vụ công), kèm tên trạng thái `[Tên trạng thái của hồ sơ sau bước] (Cử lại lần [n])` và văn bản của bước.
- Vụ việc `Chỉ yêu cầu phục hồi danh dự`: bước Cử người phục hồi danh dự (bước 24) không có văn bản, không gửi Dịch vụ công.
- Tên trạng thái gửi kèm mã: mã 4 gửi tên trạng thái của hồ sơ trên hệ thống sau bước (mục 5.3: cột `Trạng thái xử lý (Trạng thái xuyên suốt)`; mục 4.2: cột `Trạng thái bản ghi (Trạng thái hiển thị)`), không gửi `Đang xử lý`; riêng hồ sơ `Đã chuyển CQGQBT` (bước 2 `Không thụ lý` lý do `Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình`, bước 21 `Chuyển CQGQBT`, bước 22 `Kết quả xác định CQGQBT`) luôn gửi `Đã chuyển CQGQBT [Mã cơ quan nhận mới]`, [Mã cơ quan nhận mới] là `Mã cơ quan, đơn vị` của cơ quan nhận hồ sơ; mã khác gửi tên trạng thái Dịch vụ công của mã; theo [Tên trạng thái gửi kèm mã trạng thái - Kết nối, chia sẻ dữ liệu với Dịch vụ công quốc gia - Tài liệu tích hợp](../../../Tai_lieu_tich_hop/1.%20Dịch%20vụ%20công/Ket_noi_chia_se_Dich_vu_cong_BTNN.md#dvc-ten-trang-thai).
- Lãnh đạo không ký duyệt Loại trình `Quyết định GQBT`, `Hủy QĐ`, `Sửa chữa, bổ sung QĐ` tại module này (ký tại [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md)).
- Loại trình `Quyết định GQBT`: vụ việc giữ `Chờ ban hành QĐ` khi phiếu trình `Chờ duyệt`, `Bị trả lại`, rút yêu cầu (xóa dự thảo); Quyết định được ban hành (cấp cuối Ký duyệt, Văn thư đóng dấu, ban hành hoặc Ký ngoài): vụ việc `Chờ chi trả`.
- Loại trình `Hủy QĐ`, `Sửa chữa, bổ sung QĐ`: vụ việc giữ trạng thái khi phiếu trình `Chờ duyệt`, `Bị trả lại`, rút yêu cầu và khi văn bản được ban hành (cấp cuối Ký duyệt, Văn thư đóng dấu, ban hành hoặc Ký ngoài).
- Phiếu trình `Quyết định GQBT`, `Hủy QĐ`, `Sửa chữa, bổ sung QĐ`: không hiển thị dòng phụ Loại trình dưới badge vụ việc.
- Trong lúc phiếu trình `Quyết định GQBT`, `Hủy QĐ`, `Sửa chữa, bổ sung QĐ` `Chờ duyệt` / `Bị trả lại`: các thao tác trình Lãnh đạo tại [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) (Chuyển CQGQBT, Hoãn, Tiếp tục, Đình chỉ, Tạm đình chỉ, Dừng giải quyết) hiển thị mờ.
- Quyết định hủy được ban hành (tự `Có hiệu lực`): thao tác tiếp theo là `Đình chỉ giải quyết` hoặc `Giải quyết lại` (chỉ khi Trạng thái [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) là `Chờ chi trả` hoặc `Hoàn thành`).

### 5.3. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Trạng thái xử lý (Trạng thái xuyên suốt)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="22">Tiếp nhận, thụ lý</td>
      <td style="text-align: center;">1</td>
      <td>Nhận hồ sơ đã phân công</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td>Không có</td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td>Bước 2, 3, 4: Trình Thông báo thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Yêu cầu bổ sung (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-03">Mẫu 03/BTNN - Thông báo về việc bổ sung hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Không thụ lý (Mẫu 04/BTNN)</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="7" style="text-align: center;">2</td>
      <td rowspan="7">Trình Thông báo thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ chủ trì</td>
      <td><code>Thụ lý</code> &gt; <code>Trình duyệt</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thông báo thụ lý hồ sơ</code></td>
    </tr>
    <tr>
      <td><code>Thụ lý</code> &gt; <code>Trình duyệt</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thông báo thụ lý hồ sơ</code></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài, vụ việc khác <code>Chỉ yêu cầu phục hồi danh dự</code></td>
      <td rowspan="2">Cán bộ chủ trì</td>
      <td><code>Thụ lý</code> &gt; <code>Trình duyệt</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td>Bước 10: Cử người giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-06">Mẫu 06/BTNN - Quyết định cử người giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Thụ lý</code> &gt; <code>Trình duyệt</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td>Bước 10: Cử người giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-06">Mẫu 06/BTNN - Quyết định cử người giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 3:</b> Ký ngoài, vụ việc <code>Chỉ yêu cầu phục hồi danh dự</code></td>
      <td rowspan="2">Cán bộ chủ trì</td>
      <td><code>Thụ lý</code> &gt; <code>Trình duyệt</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td>Bước 24: Cử người phục hồi danh dự</td>
      <td rowspan="2">Không ra Quyết định cử người giải quyết bồi thường, không dùng Mẫu 06/BTNN.<br>Hồ sơ chờ người được giao theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-cdpd-cu-nguoi">Người được giao cử người phục hồi danh dự - Popup Cử người phục hồi danh dự - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; đơn vị đang phân công ban đầu là đơn vị phê duyệt cấp cuối của Thông báo thụ lý.<br>Cán bộ chủ trì: vụ việc chuyển tab <code>Đã xử lý</code>, chỉ xem.</td>
    </tr>
    <tr>
      <td><code>Thụ lý</code> &gt; <code>Trình duyệt</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td>Bước 24: Cử người phục hồi danh dự</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Có hồ sơ khác cùng số giấy tờ người bị thiệt hại</td>
      <td>Cán bộ chủ trì</td>
      <td><code>Trình duyệt</code> &gt; <code>Đóng</code> (popup danh sách hồ sơ trùng)</td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td>Bước 2, 3, 4: Trình Thông báo thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Yêu cầu bổ sung (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-03">Mẫu 03/BTNN - Thông báo về việc bổ sung hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Không thụ lý (Mẫu 04/BTNN)</td>
      <td>Không trình</td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">3</td>
      <td rowspan="4">Trình Yêu cầu bổ sung (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-03">Mẫu 03/BTNN - Thông báo về việc bổ sung hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ chủ trì</td>
      <td><code>Yêu cầu bổ sung</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thông báo Yêu cầu bổ sung</code></td>
    </tr>
    <tr>
      <td><code>Yêu cầu bổ sung</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thông báo Yêu cầu bổ sung</code></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td rowspan="2">Cán bộ chủ trì</td>
      <td><code>Yêu cầu bổ sung</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td>Bước 2, 4, 5: Trình Thông báo thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Không thụ lý (Mẫu 04/BTNN) / Bổ sung hồ sơ</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Yêu cầu bổ sung</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td>Bước 2, 4, 5: Trình Thông báo thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Không thụ lý (Mẫu 04/BTNN) / Bổ sung hồ sơ</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="9" style="text-align: center;">4</td>
      <td rowspan="9">Trình Không thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="3"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="3">Cán bộ chủ trì</td>
      <td><code>Không thụ lý</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thông báo Không thụ lý</code></td>
    </tr>
    <tr>
      <td><code>Không thụ lý</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thông báo Không thụ lý</code></td>
    </tr>
    <tr>
      <td><code>Không thụ lý</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thông báo Không thụ lý</code></td>
    </tr>
    <tr>
      <td rowspan="3"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài, lý do khác <code>Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình</code></td>
      <td rowspan="3">Cán bộ chủ trì</td>
      <td><code>Không thụ lý</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Không thụ lý</code></td>
      <td><code>Không thụ lý</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Không thụ lý</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Không thụ lý</code></td>
      <td><code>Không thụ lý</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Không thụ lý</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Không thụ lý</code></td>
      <td><code>Không thụ lý</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="3"><b style="color:#dc2626">Trường hợp 3:</b> Ký ngoài, lý do <code>Yêu cầu bồi thường không thuộc thẩm quyền giải quyết của mình</code></td>
      <td rowspan="3">Cán bộ chủ trì</td>
      <td><code>Không thụ lý</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ thụ lý</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td><code>Chuyển hồ sơ cho</code> <code>Cơ quan giải quyết bồi thường khác</code>: tạo hồ sơ <code>BT-</code> mới <code>Chờ phân công</code> tại cơ quan nhận; <code>Chuyển hồ sơ cho</code> Bộ Tư pháp / Sở Tư pháp: tạo hồ sơ <code>XD-</code> <code>Chờ phân công</code> tại Bộ Tư pháp / Sở Tư pháp; từ lần chuyển thứ 2 bắt buộc Bộ Tư pháp / Sở Tư pháp</td>
    </tr>
    <tr>
      <td><code>Không thụ lý</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Không thụ lý</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">5</td>
      <td>Bổ sung hồ sơ</td>
      <td>-</td>
      <td>Cán bộ chủ trì</td>
      <td><code>Hoàn thành bổ sung</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td>Bước 2, 4, 5: Trình Thông báo thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Không thụ lý (Mẫu 04/BTNN) / Bổ sung hồ sơ</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="23">Ký duyệt / Từ chối (mọi Loại trình)</td>
      <td style="text-align: center;">6</td>
      <td>Ký duyệt cấp trung gian</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Chuyển Lãnh đạo cấp tiếp theo</td>
    </tr>
    <tr>
      <td rowspan="17" style="text-align: center;">7</td>
      <td rowspan="17">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại trình <code>Thông báo thụ lý hồ sơ</code>, vụ việc khác <code>Chỉ yêu cầu phục hồi danh dự</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td>Bước 10: Cử người giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-06">Mẫu 06/BTNN - Quyết định cử người giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại trình <code>Thông báo thụ lý hồ sơ</code>, vụ việc <code>Chỉ yêu cầu phục hồi danh dự</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td>Bước 24: Cử người phục hồi danh dự</td>
      <td>Không ra Quyết định cử người giải quyết bồi thường, không dùng Mẫu 06/BTNN.<br>Hồ sơ chờ người được giao theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-cdpd-cu-nguoi">Người được giao cử người phục hồi danh dự - Popup Cử người phục hồi danh dự - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; đơn vị đang phân công ban đầu là đơn vị phê duyệt cấp cuối của Thông báo thụ lý.<br>Cán bộ chủ trì: vụ việc chuyển tab <code>Đã xử lý</code>, chỉ xem.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Loại trình <code>Thông báo Yêu cầu bổ sung</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td><code>Yêu cầu bổ sung</code></td>
      <td>Bước 2, 4, 5: Trình Thông báo thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Không thụ lý (Mẫu 04/BTNN) / Bổ sung hồ sơ</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Loại trình <code>Thông báo Không thụ lý</code>, lý do khác không thuộc thẩm quyền, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Không thụ lý</code></td>
      <td><code>Không thụ lý</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 5:</b> Loại trình <code>Thông báo Không thụ lý</code>, lý do không thuộc thẩm quyền, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td><code>Chuyển hồ sơ cho</code> <code>Cơ quan giải quyết bồi thường khác</code>: tạo hồ sơ <code>BT-</code> mới <code>Chờ phân công</code> tại cơ quan nhận; <code>Chuyển hồ sơ cho</code> Bộ Tư pháp / Sở Tư pháp: tạo hồ sơ <code>XD-</code> <code>Chờ phân công</code> tại Bộ Tư pháp / Sở Tư pháp; từ lần chuyển thứ 2 bắt buộc Bộ Tư pháp / Sở Tư pháp</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 6:</b> Loại trình <code>Cử người giải quyết bồi thường</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td>Bước 11: Xác minh thiệt hại</td>
      <td>Cán bộ trong <code>Danh sách cán bộ giải quyết bồi thường</code> thực hiện nhánh Giải quyết bồi thường thiệt hại.<br>Vụ việc <code>Yêu cầu cả hai</code>: hệ thống lưu thêm <code>Danh sách cán bộ thực hiện phục hồi danh dự</code>; các cán bộ này thực hiện nhánh Phục hồi danh dự (bước 25 - 29).<br>Quy tắc nhận hồ sơ áp dụng riêng cho từng danh sách: danh sách có ít nhất 01 dòng có tài khoản thì các tài khoản đó nhận; toàn bộ dòng nhập tự do thì mọi cán bộ thuộc cơ quan giải quyết bồi thường nhận.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 7:</b> Loại trình <code>Chuyển CQGQBT</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td>Tạo hồ sơ <code>BT-</code> mới <code>Chờ phân công</code>; từ lần chuyển thứ 2: hồ sơ <code>XD-</code> tại Bộ Tư pháp / Sở Tư pháp; hồ sơ có <code>Mã hồ sơ DVC</code>: hồ sơ mới kế thừa <code>Mã hồ sơ DVC</code>, gửi Dịch vụ công bước 21 (mã 4, tên trạng thái <code>Đã chuyển CQGQBT [Mã cơ quan nhận mới]</code>, nội dung ghi tên cơ quan tiếp nhận mới, kèm văn bản chuyển cơ quan đã ký); vụ việc <code>Yêu cầu cả hai</code>: Trạng thái Phục hồi danh dự <code>Đang phục hồi danh dự</code> / <code>Hoãn phục hồi danh dự</code> thì chuyển cả 02 nhánh, hồ sơ mới <code>Yêu cầu cả hai</code>, tiến trình phục hồi danh dự thực hiện lại từ đầu; <code>Hoàn thành</code> / <code>Từ chối phục hồi danh dự</code> thì chỉ chuyển phần tiền, hồ sơ mới <code>Chỉ yêu cầu bồi thường thiệt hại bằng tiền</code> (theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-chuyen-pham-vi">Phạm vi chuyển - Popup Chuyển CQGQBT - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 8:</b> Loại trình <code>Hoãn giải quyết bồi thường</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td>Bước 19: Tiếp tục giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23">Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 9:</b> Loại trình <code>Tạm đình chỉ giải quyết bồi thường</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td>Bước 19: Tiếp tục giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23">Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 10:</b> Loại trình <code>Tiếp tục giải quyết bồi thường</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Trạng thái đã lưu khi hoãn / tạm đình chỉ</td>
      <td>Trạng thái đã lưu khi hoãn / tạm đình chỉ</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 11:</b> Loại trình <code>Đình chỉ giải quyết bồi thường</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đình chỉ giải quyết</code></td>
      <td><code>Đình chỉ giải quyết</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 12:</b> Loại trình <code>Dừng giải quyết bồi thường</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Dừng giải quyết</code></td>
      <td><code>Dừng giải quyết</code></td>
      <td>Kết thúc nhánh Giải quyết bồi thường thiệt hại; vụ việc Yêu cầu cả hai có Trạng thái Phục hồi danh dự <code>Đang phục hồi danh dự</code> / <code>Hoãn phục hồi danh dự</code>: Bước 25 - 29 của nhánh Phục hồi danh dự</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 13:</b> Loại trình <code>Thông báo tổ chức thực hiện phục hồi danh dự</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Trạng thái trước khi trình (vụ việc <code>Chỉ yêu cầu phục hồi danh dự</code>: <code>Đang phục hồi danh dự</code>)</td>
      <td>Trạng thái trước khi trình (vụ việc <code>Chỉ yêu cầu phục hồi danh dự</code>: <code>Đang phục hồi danh dự</code>)</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 14:</b> Loại trình <code>Chủ động phục hồi danh dự</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td>Bước 24: Cử người phục hồi danh dự</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 15:</b> Loại trình <code>Cử lại người giải quyết bồi thường</code>, <code>Lựa chọn cử lại</code> = <code>Giải quyết lại yêu cầu bồi thường</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td>Bước 11: Xác minh thiệt hại</td>
      <td>Hệ thống thay <code>Danh sách cán bộ giải quyết bồi thường</code> bằng danh sách của Quyết định cử lại và phân hồ sơ cho cán bộ mới như Trường hợp 6.<br><code>Danh sách cán bộ thực hiện phục hồi danh dự</code> giữ nguyên.<br>Kết quả Xác minh thiệt hại, Thương lượng đã có chuyển vào lịch sử, chỉ đọc, như Giải quyết lại (bước 30); cán bộ mới xác minh lại từ đầu.<br>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công mã 4 (bước 25 Dịch vụ công), tên trạng thái <code>[Tên trạng thái của hồ sơ sau bước] (Cử lại lần [n])</code>.<br>Lịch sử xử lý <code>Cử lại người giải quyết bồi thường</code>.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 16:</b> Loại trình <code>Cử lại người giải quyết bồi thường</code>, <code>Lựa chọn cử lại</code> = <code>Tiếp tục giải quyết yêu cầu bồi thường</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Trạng thái trước khi cử lại</td>
      <td>Trạng thái trước khi cử lại</td>
      <td>Theo trạng thái trước khi cử lại: Bước 11: Xác minh thiệt hại / Bước 12: Thương lượng / Bước 13: Lập Quyết định giải quyết bồi thường / Bước 19: Tiếp tục giải quyết</td>
      <td>Hệ thống thay <code>Danh sách cán bộ giải quyết bồi thường</code> bằng danh sách của Quyết định cử lại và phân hồ sơ cho cán bộ mới như Trường hợp 6.<br><code>Danh sách cán bộ thực hiện phục hồi danh dự</code> giữ nguyên.<br>Dữ liệu đã lưu của các bước giữ nguyên; cán bộ mới xem và cập nhật tiếp.<br>Cán bộ giải quyết bồi thường cũ: vụ việc chuyển tab <code>Đã xử lý</code>, chỉ xem.<br>Hồ sơ có <code>Mã hồ sơ DVC</code>: gửi Dịch vụ công mã 4 (bước 25 Dịch vụ công), tên trạng thái <code>[Tên trạng thái của hồ sơ sau bước] (Cử lại lần [n])</code>.<br>Lịch sử xử lý <code>Cử lại người giải quyết bồi thường</code>.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 17:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code> (mọi Loại trình)</td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 32, 33: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>[Loại trình] - Chờ Văn thư ban hành</code>; văn bản chuyển tab <code>Chờ xử lý</code> của Văn thư của Đơn vị ban hành; chưa gửi Dịch vụ công, chưa liên thông; Lịch sử trình ký <code>Ký duyệt và chuyển Văn thư ban hành</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">8</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 3, 4, 9: Trình Yêu cầu bổ sung (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-03">Mẫu 03/BTNN - Thông báo về việc bổ sung hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Không thụ lý (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04">Mẫu 04/BTNN - Thông báo về việc thụ lý / không thụ lý hồ sơ yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Cập nhật, trình lại</td>
      <td>Giữ Loại trình</td>
    </tr>
    <tr>
      <td style="text-align: center;">32</td>
      <td>Văn thư đóng dấu, ban hành</td>
      <td>Phiếu trình tích <code>Đóng dấu cơ quan</code> (mọi Loại trình)</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td>Như Ký duyệt cấp cuối theo Loại trình (bước 7, Trường hợp 1 - 16)</td>
      <td>Như Ký duyệt cấp cuối theo Loại trình (bước 7, Trường hợp 1 - 16)</td>
      <td>Như Ký duyệt cấp cuối theo Loại trình</td>
      <td>Kết quả theo mục 5.2; các xử lý khi ban hành (tạo hồ sơ chuyển CQGQBT, liên thông Kinh phí, đồng bộ Dịch vụ công) thực hiện tại thời điểm Văn thư ban hành</td>
    </tr>
    <tr>
      <td style="text-align: center;">33</td>
      <td>Văn thư trả lại</td>
      <td>Phiếu trình tích <code>Đóng dấu cơ quan</code> (mọi Loại trình)</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Trả lại</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Bị trả lại</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 3, 4, 9: Trình Yêu cầu bổ sung (Mẫu 03/BTNN) / Trình Không thụ lý (Mẫu 04/BTNN) / Cập nhật, trình lại</td>
      <td>Giữ Loại trình; bắt buộc <code>Lý do trả lại</code>; <code>Người trả lại</code> là Văn thư; trình lại từ cấp 1</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">9</td>
      <td rowspan="2">Cập nhật, trình lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ chủ trì / người trình</td>
      <td><code>Cập nhật</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Từ cấp 1.<br>Vụ việc <code>Yêu cầu cả hai</code> đã có 02 danh sách: chỉ người có tên ở danh sách của nhánh có phiếu bị trả lại (hoặc ở cả 02 danh sách) cập nhật và trình lại, theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-bi-tra-lai-theo-nhanh">Vụ việc Bị trả lại - Cột Thao tác - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ chủ trì / người trình</td>
      <td><code>Cập nhật</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Như Ký duyệt cấp cuối theo Loại trình</td>
      <td>Như Ký duyệt cấp cuối theo Loại trình</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="11">Cử người, xác minh, thương lượng</td>
      <td rowspan="2" style="text-align: center;">10</td>
      <td rowspan="2">Cử người giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-06">Mẫu 06/BTNN - Quyết định cử người giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ chủ trì</td>
      <td><code>Cử người giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Cử người giải quyết bồi thường</code><br>Vụ việc <code>Yêu cầu cả hai</code>: phiếu trình lưu thêm <code>Danh sách cán bộ thực hiện phục hồi danh dự</code> (không phân biệt cán bộ chủ trì, không điền vào Mẫu 06/BTNN), theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-cu-nguoi-gqbt">Popup Cử người giải quyết bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ chủ trì</td>
      <td><code>Cử người giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td>Bước 11: Xác minh thiệt hại</td>
      <td>Như bước 7, Trường hợp 6.</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">11</td>
      <td rowspan="2">Xác minh thiệt hại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Lưu từng lần xác minh</td>
      <td>Cán bộ được cử</td>
      <td><code>Cập nhật kết quả xác minh</code> &gt; <code>Lưu kết quả xác minh</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Hoàn thành xác minh</td>
      <td>Cán bộ được cử</td>
      <td><code>Cập nhật kết quả xác minh</code> &gt; <code>Hoàn thành xác minh</code> &gt; <code>Xác nhận</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Thương lượng</code></td>
      <td>Bước 12: Thương lượng</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">12</td>
      <td rowspan="2">Thương lượng</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Lưu từng lần thương lượng</td>
      <td>Cán bộ được cử</td>
      <td><code>Cập nhật kết quả thương lượng</code> &gt; <code>Lưu kết quả thương lượng</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Thương lượng</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Hoàn thành thương lượng</td>
      <td>Cán bộ được cử</td>
      <td><code>Cập nhật kết quả thương lượng</code> &gt; <code>Hoàn thành thương lượng</code> &gt; <code>Xác nhận</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td>Bước 13, 14: Lập <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> / Quyết định GQBT được ban hành</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">13</td>
      <td>Lập <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td>-</td>
      <td>Cán bộ được cử</td>
      <td><code>+ Thêm quyết định</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td>Bước 13, 14: Lập <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> / Quyết định GQBT được ban hành</td>
      <td>Mở <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; trình Lãnh đạo ký duyệt (Quyết định <code>Chờ duyệt</code> / <code>Bị trả lại</code>, xóa dự thảo): vụ việc giữ <code>Chờ ban hành QĐ</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">14</td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> được ban hành</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 15: Hoàn thành chi trả</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">15</td>
      <td>Hoàn thành chi trả</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Chi trả đủ<br><b style="color:#dc2626">Trường hợp 2:</b> Hoàn thành Trả lại ngân sách nhà nước<br><b style="color:#dc2626">Trường hợp 3:</b> Quyết định mới sau Giải quyết lại <code>Có hiệu lực</code>, không chênh lệch, không phát sinh thu hồi<br><b style="color:#dc2626">Trường hợp 4:</b> Quyết định mới sau Giải quyết lại <code>Có hiệu lực</code> thừa tiền / tạm ứng vượt: mọi bản ghi <code>Chờ thu hồi</code> nhãn <code>Theo QĐ giải quyết lại</code> (Chi trả, Tạm ứng) chuyển <code>Đã thu hồi</code><br><b style="color:#dc2626">Trường hợp 5:</b> Số tiền phải chi trả bằng 0: Quyết định <code>Có hiệu lực</code> không phát sinh chi trả (Tổng số tiền bồi thường bằng số tạm ứng đã chi), hoặc Quyết định sửa chữa, bổ sung <code>Có hiệu lực</code> làm mọi bản ghi Chi trả chưa chi <code>Đã hủy</code>, không còn bản ghi chưa hoàn tất</td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Hoàn thành</code></td>
      <td><code>Hoàn thành</code><br>Vụ việc <code>Yêu cầu cả hai</code> theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-trang-thai-ca-hai">Trạng thái - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>: Trạng thái Phục hồi danh dự <code>Hoàn thành</code> / <code>Từ chối phục hồi danh dự</code>: <code>Hoàn thành</code>; <code>Đang phục hồi danh dự</code>: <code>Đang phục hồi danh dự</code>; <code>Hoãn phục hồi danh dự</code>: <code>Hoãn phục hồi danh dự</code></td>
      <td>Kết thúc</td>
      <td>Trường hợp 3, 5: chuyển ngay khi Quyết định <code>Có hiệu lực</code>; Trường hợp 5 còn bản ghi <code>Chờ thu hồi</code>: chuyển khi thu hồi xong; Trường hợp 3, 4: còn bản ghi <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md">Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> chưa <code>Hoàn thành</code> / <code>Trả lại ngân sách nhà nước</code> / <code>Đã hủy</code> / <code>Đã thu hồi</code> thì chưa chuyển; không gửi Dịch vụ công</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">31</td>
      <td rowspan="2">Liên thông Quyết định sửa chữa, bổ sung có hiệu lực</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Quyết định sửa chữa, bổ sung cập nhật <code>Có hiệu lực</code> phát sinh bản ghi Chi trả thêm hoặc bản ghi <code>Chờ thu hồi</code></td>
      <td>Hệ thống (liên thông Kinh phí)</td>
      <td>Không có</td>
      <td><code>Hoàn thành</code></td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 31: Liên thông Quyết định sửa chữa, bổ sung có hiệu lực</td>
      <td>Ghi tiến trình <code>Chờ chi trả</code> (căn cứ Quyết định sửa chữa, bổ sung)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Các bản ghi Chi trả của vụ việc <code>Hoàn thành</code> / <code>Trả lại ngân sách nhà nước</code>, không còn bản ghi <code>Chờ thu hồi</code> theo Quyết định (Chi trả, Tạm ứng)</td>
      <td>Hệ thống (liên thông Kinh phí)</td>
      <td>Không có</td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Hoàn thành</code></td>
      <td><code>Hoàn thành</code><br>Vụ việc <code>Yêu cầu cả hai</code> theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-trang-thai-ca-hai">Trạng thái - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>: Trạng thái Phục hồi danh dự <code>Hoàn thành</code> / <code>Từ chối phục hồi danh dự</code>: <code>Hoàn thành</code>; <code>Đang phục hồi danh dự</code>: <code>Đang phục hồi danh dự</code>; <code>Hoãn phục hồi danh dự</code>: <code>Hoãn phục hồi danh dự</code></td>
      <td>Kết thúc</td>
      <td>Không gửi Dịch vụ công</td>
    </tr>
    <tr>
      <td rowspan="11">Cử lại người giải quyết bồi thường</td>
      <td rowspan="4" style="text-align: center;">34</td>
      <td rowspan="4">Cử lại người giải quyết bồi thường (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-cu-nguoi-lai">Popup Cử lại người giải quyết bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> <code>Lựa chọn cử lại</code> = <code>Giải quyết lại yêu cầu bồi thường</code>, Hình thức <code>Phân công</code></td>
      <td rowspan="4">Lãnh đạo đơn vị: tài khoản <code>Đang hoạt động</code> được phân quyền <code>Cử lại người giải quyết bồi thường</code>, thuộc cơ quan giải quyết bồi thường của vụ việc (không gồm tài khoản thuộc phòng, ban trực thuộc)</td>
      <td><code>Cử lại người giải quyết bồi thường</code> (tab <code>Đã xử lý</code>) &gt; chọn <code>Lựa chọn cử lại</code> &gt; Hình thức <code>Phân công</code></td>
      <td rowspan="4"><code>Xác minh thiệt hại</code> / <code>Thương lượng</code> / <code>Chờ ban hành QĐ</code> / <code>Hoãn giải quyết</code> / <code>Tạm đình chỉ</code>; không có phiếu trình <code>Chờ duyệt</code> / <code>Bị trả lại</code> (kể cả phiếu trình <code>Quyết định GQBT</code>, <code>Hủy QĐ</code>, <code>Sửa chữa, bổ sung QĐ</code>); vụ việc khác <code>Chỉ yêu cầu phục hồi danh dự</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Bước 35: Phân công cử lại</td>
      <td rowspan="2">Hệ thống lưu trạng thái trước khi cử lại, <code>Lựa chọn cử lại</code>.<br>Cán bộ giải quyết bồi thường đang được cử dừng ngay: không còn thấy hồ sơ, không xem, không cập nhật.<br><code>Danh sách cán bộ thực hiện phục hồi danh dự</code> và nhánh Phục hồi danh dự giữ nguyên.<br>Lịch sử xử lý <code>Cử lại người giải quyết bồi thường</code>.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> <code>Lựa chọn cử lại</code> = <code>Giải quyết lại yêu cầu bồi thường</code>, Hình thức <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code> (tab <code>Đã xử lý</code>) &gt; chọn <code>Lựa chọn cử lại</code> &gt; Hình thức <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Bước 36: Trình Quyết định cử lại người giải quyết bồi thường</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> <code>Lựa chọn cử lại</code> = <code>Tiếp tục giải quyết yêu cầu bồi thường</code>, Hình thức <code>Phân công</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code> (tab <code>Đã xử lý</code>) &gt; chọn <code>Lựa chọn cử lại</code> &gt; Hình thức <code>Phân công</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Bước 35: Phân công cử lại</td>
      <td rowspan="2">Hệ thống lưu trạng thái trước khi cử lại, <code>Lựa chọn cử lại</code>.<br>Cán bộ giải quyết bồi thường đang được cử vẫn thấy vụ việc ở tab <code>Chờ xử lý</code>, chỉ được <code>Lưu</code> dữ liệu của bước đang làm (theo trạng thái trước khi cử lại), không chuyển bước, không trình ký, tới khi Quyết định cử lại người giải quyết bồi thường được ban hành.<br><code>Danh sách cán bộ thực hiện phục hồi danh dự</code> và nhánh Phục hồi danh dự giữ nguyên.<br>Lịch sử xử lý <code>Cử lại người giải quyết bồi thường</code>.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> <code>Lựa chọn cử lại</code> = <code>Tiếp tục giải quyết yêu cầu bồi thường</code>, Hình thức <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code> (tab <code>Đã xử lý</code>) &gt; chọn <code>Lựa chọn cử lại</code> &gt; Hình thức <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Bước 36: Trình Quyết định cử lại người giải quyết bồi thường</td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">35</td>
      <td rowspan="4">Phân công cử lại (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-cu-nguoi-lai">Popup Cử lại người giải quyết bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phân công cho đơn vị trực thuộc cấp dưới trực tiếp</td>
      <td rowspan="2">Người được giao phân công (<code>Lãnh đạo nhận</code> đích danh của lượt <code>Phân công</code> gần nhất; lượt đó không chọn <code>Lãnh đạo nhận</code> thì tài khoản <code>Đang hoạt động</code> được phân quyền <code>Phân công cử lại người giải quyết bồi thường</code> thuộc đơn vị đang phân công)</td>
      <td><code>Phân công</code> &gt; Popup Cử lại người giải quyết bồi thường &gt; Hình thức <code>Phân công</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Bước 35: Phân công cử lại</td>
      <td><code>Lựa chọn cử lại</code> hiển thị Read-only.<br>Lịch sử xử lý <code>Phân công cử lại người giải quyết bồi thường</code>.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Chuyển chuyên viên phụ trách trực tiếp</td>
      <td><code>Phân công</code> &gt; Popup Cử lại người giải quyết bồi thường &gt; Hình thức <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Bước 36: Trình Quyết định cử lại người giải quyết bồi thường</td>
      <td><code>Lựa chọn cử lại</code> hiển thị Read-only.<br>Lịch sử xử lý <code>Chuyển chuyên viên phụ trách trực tiếp</code>.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Thu hồi lượt <code>Phân công</code></td>
      <td rowspan="2">Tài khoản được phân quyền <code>Thu hồi cử lại người giải quyết bồi thường</code> thuộc đơn vị đã thực hiện lượt chuyển gần nhất; <code>Lãnh đạo nhận</code> của lượt <code>Phân công</code> liền trước</td>
      <td><code>Thu hồi</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Bước 35: Phân công cử lại</td>
      <td>Áp dụng cả lượt chuyển tại bước 34.<br>Đơn vị nhận chưa chuyển xử lý tiếp.<br>Hồ sơ về tab <code>Chờ xử lý</code> của người được giao phân công theo trạng thái sau khi thu hồi, không chỉ người đã thu hồi, để phân công lại.<br>Lịch sử xử lý <code>Thu hồi</code>.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Thu hồi lượt <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Thu hồi</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Bước 35: Phân công cử lại</td>
      <td>Áp dụng cả lượt chuyển tại bước 34.<br>Cán bộ chủ trì chưa trình Quyết định cử lại người giải quyết bồi thường (chưa <code>Trình Lãnh đạo</code>, chưa <code>Ban hành văn bản</code>).<br>Hồ sơ về tab <code>Chờ xử lý</code> của người được giao phân công theo trạng thái sau khi thu hồi, không chỉ người đã thu hồi, để phân công lại.<br>Lịch sử xử lý <code>Thu hồi</code>.</td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">36</td>
      <td rowspan="3">Trình Quyết định cử lại người giải quyết bồi thường (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-06">Mẫu 06/BTNN - Quyết định cử người giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="3">Cán bộ chủ trì được <code>Chuyển chuyên viên phụ trách trực tiếp</code> tại bước 34 hoặc bước 35</td>
      <td><code>Cử người giải quyết</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-cu-nguoi-gqbt">Popup Cử người giải quyết bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>, tiêu đề <code>CỬ LẠI NGƯỜI GIẢI QUYẾT BỒI THƯỜNG</code>) &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Cử lại người giải quyết bồi thường</code> (quy ước 1).<br>Lãnh đạo từ chối (bước 8) thì vụ việc chuyển <code>Bị trả lại</code>; cán bộ chủ trì cập nhật, trình lại theo bước 9.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài, <code>Lựa chọn cử lại</code> = <code>Giải quyết lại yêu cầu bồi thường</code></td>
      <td><code>Cử người giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td>Bước 11: Xác minh thiệt hại</td>
      <td>Như bước 7, Trường hợp 15.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Ký ngoài, <code>Lựa chọn cử lại</code> = <code>Tiếp tục giải quyết yêu cầu bồi thường</code></td>
      <td><code>Cử người giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Cử lại người giải quyết bồi thường</code></td>
      <td>Trạng thái trước khi cử lại</td>
      <td>Trạng thái trước khi cử lại</td>
      <td>Theo trạng thái trước khi cử lại: Bước 11: Xác minh thiệt hại / Bước 12: Thương lượng / Bước 13: Lập Quyết định giải quyết bồi thường / Bước 19: Tiếp tục giải quyết</td>
      <td>Như bước 7, Trường hợp 16.</td>
    </tr>
    <tr>
      <td rowspan="6">Chuyển CQGQBT</td>
      <td rowspan="6" style="text-align: center;">16</td>
      <td rowspan="6">Trình Chuyển CQGQBT</td>
      <td rowspan="5"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="5">Cán bộ chủ trì / Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Chuyển CQGQBT</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Chuyển CQGQBT</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Chuyển CQGQBT</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Chuyển CQGQBT</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Chuyển CQGQBT</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Chuyển CQGQBT</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Chuyển CQGQBT</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Chuyển CQGQBT</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Chuyển CQGQBT</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Chuyển CQGQBT</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ chủ trì / Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Chuyển CQGQBT</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Như TH1 (05 trạng thái)</td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><code>Đã chuyển CQGQBT</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md">Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)</a> (cơ quan giải quyết bồi thường nhận hồ sơ): Phân công</td>
      <td>Tạo hồ sơ <code>BT-</code> mới <code>Chờ phân công</code>; từ lần chuyển thứ 2: hồ sơ <code>XD-</code> tại Bộ Tư pháp / Sở Tư pháp; hồ sơ có <code>Mã hồ sơ DVC</code>: hồ sơ mới kế thừa <code>Mã hồ sơ DVC</code>, gửi Dịch vụ công bước 21 (mã 4, tên trạng thái <code>Đã chuyển CQGQBT [Mã cơ quan nhận mới]</code>, nội dung ghi tên cơ quan tiếp nhận mới, kèm văn bản chuyển cơ quan đã ký); vụ việc <code>Yêu cầu cả hai</code>: Trạng thái Phục hồi danh dự <code>Đang phục hồi danh dự</code> / <code>Hoãn phục hồi danh dự</code> thì chuyển cả 02 nhánh, hồ sơ mới <code>Yêu cầu cả hai</code>, tiến trình phục hồi danh dự thực hiện lại từ đầu; <code>Hoàn thành</code> / <code>Từ chối phục hồi danh dự</code> thì chỉ chuyển phần tiền, hồ sơ mới <code>Chỉ yêu cầu bồi thường thiệt hại bằng tiền</code> (theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-chuyen-pham-vi">Phạm vi chuyển - Popup Chuyển CQGQBT - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
    </tr>
    <tr>
      <td rowspan="14">Hoãn, tạm đình chỉ, tiếp tục</td>
      <td rowspan="4" style="text-align: center;">17</td>
      <td rowspan="4">Hoãn giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-22">Mẫu 22/BTNN - Quyết định hoãn giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Hoãn giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Hoãn giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Hoãn giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Hoãn giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td rowspan="2">Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Hoãn giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td>Bước 19: Tiếp tục giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23">Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Hoãn giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td>Bước 19: Tiếp tục giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23">Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="6" style="text-align: center;">18</td>
      <td rowspan="6">Tạm đình chỉ (tải tệp)</td>
      <td rowspan="3"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="3">Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Tạm đình chỉ</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Tạm đình chỉ giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Tạm đình chỉ</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Tạm đình chỉ giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Tạm đình chỉ</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Tạm đình chỉ giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td rowspan="3"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td rowspan="3">Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Tạm đình chỉ</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td>Bước 19: Tiếp tục giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23">Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Tạm đình chỉ</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td>Bước 19: Tiếp tục giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23">Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Tạm đình chỉ</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td>Bước 19: Tiếp tục giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23">Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">19</td>
      <td rowspan="4">Tiếp tục giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-23">Mẫu 23/BTNN - Quyết định tiếp tục giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Tiếp tục giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Tiếp tục giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Tiếp tục giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Tiếp tục giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td rowspan="2">Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Tiếp tục giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Hoãn giải quyết</code></td>
      <td>Trạng thái trước khi hoãn</td>
      <td>Trạng thái trước khi hoãn</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Tiếp tục giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Tạm đình chỉ</code></td>
      <td>Trạng thái trước khi tạm đình chỉ</td>
      <td>Trạng thái trước khi tạm đình chỉ</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="12">Đình chỉ, dừng giải quyết</td>
      <td rowspan="7" style="text-align: center;">20</td>
      <td rowspan="7">Đình chỉ giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-25">Mẫu 25/BTNN - Quyết định đình chỉ giải quyết yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="6"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="6">Cán bộ chủ trì / Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Đình chỉ giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Đình chỉ giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Đình chỉ giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Đình chỉ giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Đình chỉ giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Đình chỉ giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Đình chỉ giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Đình chỉ giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Đình chỉ giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Đình chỉ giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Đình chỉ giải quyết</code> (thanh thao tác <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet">MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>) &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Hoàn thành</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Đình chỉ giải quyết bồi thường</code>; chỉ áp dụng vụ việc <code>Hoàn thành</code> có <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> <code>Hủy quyết định</code>, chưa có Quyết định khác (kể cả dự thảo)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ chủ trì / Cán bộ được cử</td>
      <td><code>Đình chỉ giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Như TH1 (06 trạng thái)</td>
      <td><code>Đình chỉ giải quyết</code></td>
      <td><code>Đình chỉ giải quyết</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="5" style="text-align: center;">21</td>
      <td rowspan="5">Dừng giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-05">Mẫu 05/BTNN - Thông báo về việc dừng giải quyết yêu cầu bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="4"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="4">Cán bộ chủ trì / Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Dừng giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Dừng giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Dừng giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Dừng giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Dừng giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Thương lượng</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Dừng giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><code>Thao tác khác</code> &gt; <code>Dừng giải quyết</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Dừng giải quyết bồi thường</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ chủ trì / Cán bộ được cử</td>
      <td><code>Thao tác khác</code> &gt; <code>Dừng giải quyết</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Như TH1 (04 trạng thái)</td>
      <td><code>Dừng giải quyết</code></td>
      <td><code>Dừng giải quyết</code></td>
      <td>Kết thúc nhánh Giải quyết bồi thường thiệt hại; vụ việc Yêu cầu cả hai có Trạng thái Phục hồi danh dự <code>Đang phục hồi danh dự</code> / <code>Hoãn phục hồi danh dự</code>: Bước 25 - 29 của nhánh Phục hồi danh dự</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="17">Phục hồi danh dự</td>
      <td rowspan="2" style="text-align: center;">22</td>
      <td rowspan="2">Tạo hồ sơ cán bộ chủ động phục hồi danh dự</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ tạo hồ sơ</td>
      <td><code>Tạo yêu cầu</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td>Không có</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Chủ động phục hồi danh dự</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ tạo hồ sơ</td>
      <td><code>Tạo yêu cầu</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Không có</td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td>Bước 24: Cử người phục hồi danh dự</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">23</td>
      <td>Xóa hồ sơ cán bộ chủ động phục hồi danh dự</td>
      <td>-</td>
      <td>Người tạo hồ sơ</td>
      <td><code>Thao tác khác</code> &gt; <code>Xóa hồ sơ</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Không có (hồ sơ bị xóa)</td>
      <td>Không có (hồ sơ bị xóa)</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">24</td>
      <td rowspan="4">Cử người phục hồi danh dự<br>Nguồn:<br>- Hồ sơ cán bộ chủ động phục hồi danh dự đã được phê duyệt (bước 7, Trường hợp 14; bước 22, Trường hợp 2).<br>- Vụ việc <code>Chỉ yêu cầu phục hồi danh dự</code> đã ban hành Thông báo thụ lý hồ sơ (bước 2, Trường hợp 3; bước 7, Trường hợp 2).</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phân công cho đơn vị trực thuộc cấp dưới trực tiếp</td>
      <td>Người được giao phân công (tài khoản <code>Đang hoạt động</code> được phân quyền <code>Cử người phục hồi danh dự</code> thuộc đơn vị đang phân công, hoặc <code>Lãnh đạo nhận</code> đích danh)</td>
      <td><code>Cử người phục hồi danh dự</code> &gt; Hình thức <code>Phân công</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Cử người phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td>Bước 24: Cử người phục hồi danh dự</td>
      <td>Đơn vị đang phân công ban đầu là đơn vị phê duyệt cấp cuối của phiếu trình <code>Chủ động phục hồi danh dự</code> hoặc <code>Thông báo thụ lý hồ sơ</code>.<br>Không ra văn bản, không gửi Dịch vụ công.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Chuyển chuyên viên phụ trách trực tiếp</td>
      <td>Người được giao phân công (tài khoản <code>Đang hoạt động</code> được phân quyền <code>Cử người phục hồi danh dự</code> thuộc đơn vị đang phân công, hoặc <code>Lãnh đạo nhận</code> đích danh)</td>
      <td><code>Cử người phục hồi danh dự</code> &gt; Hình thức <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Đang phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td>Bước 25, 26, 27, 28: Trình Thông báo tổ chức thực hiện phục hồi danh dự (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-26">Mẫu 26/BTNN - Thông báo về việc tổ chức thực hiện phục hồi danh dự - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ý kiến phản hồi của người bị thiệt hại / Tổ chức thực hiện / Hoàn thành phục hồi danh dự</td>
      <td>Cán bộ chủ trì là cán bộ thực hiện phục hồi danh dự, thực hiện bước 25 - 29.<br>Cán bộ phối hợp chỉ xem.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Thu hồi lượt <code>Phân công</code></td>
      <td>Tài khoản được phân quyền <code>Thu hồi cử người phục hồi danh dự</code> thuộc đơn vị đã thực hiện lượt chuyển gần nhất; <code>Lãnh đạo nhận</code> của lượt <code>Phân công</code> liền trước</td>
      <td><code>Thu hồi</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Cử người phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td>Bước 24: Cử người phục hồi danh dự</td>
      <td>Người được giao tại đơn vị nhận chưa chuyển xử lý tiếp. Hồ sơ về tab <code>Chờ xử lý</code> của người được giao phân công theo trạng thái sau khi thu hồi (các tài khoản được phân quyền Phân công của đơn vị đang phân công, hoặc Lãnh đạo nhận của lượt Phân công liền trước), không chỉ người đã thu hồi, để phân công lại.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Thu hồi lượt <code>Chuyển chuyên viên phụ trách trực tiếp</code></td>
      <td>Tài khoản được phân quyền <code>Thu hồi cử người phục hồi danh dự</code> thuộc đơn vị đã thực hiện lượt chuyển gần nhất; <code>Lãnh đạo nhận</code> của lượt <code>Phân công</code> liền trước</td>
      <td><code>Thu hồi</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Cử người phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Cử người phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td>Bước 24: Cử người phục hồi danh dự</td>
      <td>Cán bộ chủ trì chưa cập nhật Bước 1 <code>Thông báo</code>. Hồ sơ về tab <code>Chờ xử lý</code> của người được giao phân công theo trạng thái sau khi thu hồi (các tài khoản được phân quyền Phân công của đơn vị đang phân công, hoặc Lãnh đạo nhận của lượt Phân công liền trước), không chỉ người đã thu hồi, để phân công lại.</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">25</td>
      <td rowspan="2">Trình Thông báo tổ chức thực hiện phục hồi danh dự (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-26">Mẫu 26/BTNN - Thông báo về việc tổ chức thực hiện phục hồi danh dự - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Cập nhật phục hồi danh dự</code> &gt; <code>Trình ký Thông báo tổ chức thực hiện phục hồi danh dự</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Chờ duyệt</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td>Bước 6, 7, 8: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thông báo tổ chức thực hiện phục hồi danh dự</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Trình ký Thông báo tổ chức thực hiện phục hồi danh dự</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Đang phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; khi nhánh Giải quyết yêu cầu bồi thường <code>Hoàn thành</code>: <code>Đang phục hồi danh dự</code></td>
      <td>Bước 25, 26, 27, 28: Trình Thông báo tổ chức thực hiện phục hồi danh dự (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-26">Mẫu 26/BTNN - Thông báo về việc tổ chức thực hiện phục hồi danh dự - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ý kiến phản hồi của người bị thiệt hại / Tổ chức thực hiện / Hoàn thành phục hồi danh dự</td>
      <td>Sang Bước 2 <code>Ý kiến phản hồi</code><br>Người bị thiệt hại <code>Đã chết</code>: sang bước <code>Thực hiện</code> (bỏ qua bước Ý kiến phản hồi), Lịch sử xử lý ghi <code>Bỏ qua bước Ý kiến phản hồi của người yêu cầu</code></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">26</td>
      <td rowspan="4">Ý kiến phản hồi của người bị thiệt hại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> <code>Đồng ý thực hiện phục hồi danh dự</code> / <code>Ý kiến khác</code></td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Lưu thông tin</code> (Khối 2)</td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Đang phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; khi nhánh Giải quyết yêu cầu bồi thường <code>Hoàn thành</code>: <code>Đang phục hồi danh dự</code></td>
      <td>Bước 27: Tổ chức thực hiện</td>
      <td>Bước Tổ chức thực hiện</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> <code>Không đồng ý, đề xuất điều chỉnh</code></td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Lưu thông tin</code> (Khối 2)</td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Đang phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; khi nhánh Giải quyết yêu cầu bồi thường <code>Hoàn thành</code>: <code>Đang phục hồi danh dự</code></td>
      <td>Bước 27: Tổ chức thực hiện</td>
      <td>Bước Tổ chức thực hiện (theo nội dung đề xuất điều chỉnh)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> <code>Đề nghị chưa thực hiện</code></td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Lưu thông tin</code> (Khối 2)</td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Hoãn phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Hoãn phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; khi nhánh Giải quyết yêu cầu bồi thường <code>Hoàn thành</code>: <code>Hoãn phục hồi danh dự</code></td>
      <td>Bước 29: Tiếp tục thực hiện phục hồi danh dự</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> <code>Từ chối quyền được phục hồi danh dự</code></td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Lưu thông tin</code> (Khối 2)</td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Từ chối phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Từ chối phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; khi nhánh Giải quyết yêu cầu bồi thường <code>Hoàn thành</code>: <code>Hoàn thành</code></td>
      <td>Kết thúc nhánh Phục hồi danh dự</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">27</td>
      <td>Tổ chức thực hiện</td>
      <td>-</td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Lưu thông tin</code> (Khối 3)</td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Đang phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; khi nhánh Giải quyết yêu cầu bồi thường <code>Hoàn thành</code>: <code>Đang phục hồi danh dự</code></td>
      <td>Bước 28: Hoàn thành phục hồi danh dự</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">28</td>
      <td rowspan="2">Hoàn thành phục hồi danh dự</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Vụ việc <code>Chỉ yêu cầu phục hồi danh dự</code></td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Hoàn thành phục hồi danh dự</code> &gt; <code>Hoàn thành</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Hoàn thành</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Vụ việc <code>Yêu cầu cả hai</code></td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Hoàn thành phục hồi danh dự</code> &gt; <code>Hoàn thành</code></td>
      <td>Trạng thái Phục hồi danh dự <code>Đang phục hồi danh dự</code></td>
      <td>Trạng thái Phục hồi danh dự <code>Hoàn thành</code>; vụ việc <code>Hoàn thành</code> khi nhánh <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> đã <code>Hoàn thành</code></td>
      <td><code>Hoàn thành</code> khi nhánh <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> <code>Hoàn thành</code>; chưa <code>Hoàn thành</code> thì giữ Trạng thái Giải quyết YCBT</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">29</td>
      <td>Tiếp tục thực hiện phục hồi danh dự</td>
      <td>-</td>
      <td>Cán bộ được cử / được phân công phục hồi danh dự</td>
      <td><code>Cập nhật phục hồi danh dự</code> &gt; <code>Tiếp tục thực hiện phục hồi danh dự</code> &gt; <code>Xác nhận</code></td>
      <td><code>Hoãn phục hồi danh dự</code></td>
      <td><code>Đang phục hồi danh dự</code></td>
      <td>Chỉ yêu cầu phục hồi danh dự: <code>Đang phục hồi danh dự</code><br>Yêu cầu cả hai: giữ Trạng thái <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>; khi nhánh Giải quyết yêu cầu bồi thường <code>Hoàn thành</code>: <code>Đang phục hồi danh dự</code></td>
      <td>Bước 25, 26, 27, 28: Trình Thông báo tổ chức thực hiện phục hồi danh dự (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-26">Mẫu 26/BTNN - Thông báo về việc tổ chức thực hiện phục hồi danh dự - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ý kiến phản hồi của người bị thiệt hại / Tổ chức thực hiện / Hoàn thành phục hồi danh dự</td>
      <td>Về bước trước khi hoãn</td>
    </tr>
    <tr>
      <td rowspan="4"><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> bị hủy</td>
      <td rowspan="4" style="text-align: center;">30</td>
      <td rowspan="4">Giải quyết lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> <code>Bước giải quyết lại</code> = <code>Cử người giải quyết bồi thường</code></td>
      <td>Cán bộ giải quyết bồi thường</td>
      <td><code>Thao tác khác</code> / thanh thao tác <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet">MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> &gt; <code>Giải quyết lại</code> &gt; <code>Lưu</code> &gt; <code>Xác nhận</code></td>
      <td><code>Chờ chi trả</code> / <code>Hoàn thành</code>; Quyết định <code>Hủy quyết định</code>, Quyết định hủy <code>Có hiệu lực</code>; không có Quyết định khác ở trạng thái khác <code>Hủy quyết định</code>, kể cả dự thảo <code>Chờ duyệt</code> / <code>Bị trả lại</code>; người thực hiện là cán bộ nhận hồ sơ (Danh sách cán bộ giải quyết bồi thường có cán bộ chọn từ tài khoản: chỉ các cán bộ này; toàn bộ nhập tự do: tất cả cán bộ thuộc cơ quan giải quyết bồi thường; đã Giải quyết lại về <code>Cử người giải quyết bồi thường</code>, chưa ban hành Quyết định cử người mới: cán bộ được phân công xử lý hồ sơ)</td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td><code>Cử người giải quyết bồi thường</code></td>
      <td>Bước 10: Cử người giải quyết (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-06">Mẫu 06/BTNN - Quyết định cử người giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="4">Không trình Lãnh đạo; giữ Mã hồ sơ, Mã vụ việc; dữ liệu lần trước chỉ đọc; Lịch sử xử lý <code>Giải quyết lại</code>; không gửi Dịch vụ công (đã gửi mã kết thúc 10); điều kiện không thỏa mãn: <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh01-danh-sach">MH01 - Màn hình Danh sách vụ việc/hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> mục mờ kèm lý do, <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet">MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> không hiển thị nút; sau Giải quyết lại vụ việc ở trạng thái của Bước giải quyết lại nên mục mờ; Trường hợp 1: tới khi ban hành Quyết định cử người mới, chỉ cán bộ được phân công xử lý hồ sơ thấy và thao tác hồ sơ</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> <code>Bước giải quyết lại</code> = <code>Xác minh thiệt hại</code></td>
      <td>Cán bộ giải quyết bồi thường</td>
      <td><code>Thao tác khác</code> / thanh thao tác <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet">MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> &gt; <code>Giải quyết lại</code> &gt; <code>Lưu</code> &gt; <code>Xác nhận</code></td>
      <td><code>Chờ chi trả</code> / <code>Hoàn thành</code>; Quyết định <code>Hủy quyết định</code>, Quyết định hủy <code>Có hiệu lực</code>; không có Quyết định khác ở trạng thái khác <code>Hủy quyết định</code>, kể cả dự thảo <code>Chờ duyệt</code> / <code>Bị trả lại</code>; người thực hiện là cán bộ nhận hồ sơ (Danh sách cán bộ giải quyết bồi thường có cán bộ chọn từ tài khoản: chỉ các cán bộ này; toàn bộ nhập tự do: tất cả cán bộ thuộc cơ quan giải quyết bồi thường; đã Giải quyết lại về <code>Cử người giải quyết bồi thường</code>, chưa ban hành Quyết định cử người mới: cán bộ được phân công xử lý hồ sơ)</td>
      <td><code>Xác minh thiệt hại</code></td>
      <td><code>Xác minh thiệt hại</code></td>
      <td>Bước 11: Xác minh thiệt hại (thêm lần xác minh)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> <code>Bước giải quyết lại</code> = <code>Thương lượng</code></td>
      <td>Cán bộ giải quyết bồi thường</td>
      <td><code>Thao tác khác</code> / thanh thao tác <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet">MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> &gt; <code>Giải quyết lại</code> &gt; <code>Lưu</code> &gt; <code>Xác nhận</code></td>
      <td><code>Chờ chi trả</code> / <code>Hoàn thành</code>; Quyết định <code>Hủy quyết định</code>, Quyết định hủy <code>Có hiệu lực</code>; không có Quyết định khác ở trạng thái khác <code>Hủy quyết định</code>, kể cả dự thảo <code>Chờ duyệt</code> / <code>Bị trả lại</code>; người thực hiện là cán bộ nhận hồ sơ (Danh sách cán bộ giải quyết bồi thường có cán bộ chọn từ tài khoản: chỉ các cán bộ này; toàn bộ nhập tự do: tất cả cán bộ thuộc cơ quan giải quyết bồi thường; đã Giải quyết lại về <code>Cử người giải quyết bồi thường</code>, chưa ban hành Quyết định cử người mới: cán bộ được phân công xử lý hồ sơ)</td>
      <td><code>Thương lượng</code></td>
      <td><code>Thương lượng</code></td>
      <td>Bước 12: Thương lượng (lần thương lượng mới)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> <code>Bước giải quyết lại</code> = <code>Chờ ban hành QĐ</code></td>
      <td>Cán bộ giải quyết bồi thường</td>
      <td><code>Thao tác khác</code> / thanh thao tác <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet">MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> &gt; <code>Giải quyết lại</code> &gt; <code>Lưu</code> &gt; <code>Xác nhận</code></td>
      <td><code>Chờ chi trả</code> / <code>Hoàn thành</code>; Quyết định <code>Hủy quyết định</code>, Quyết định hủy <code>Có hiệu lực</code>; không có Quyết định khác ở trạng thái khác <code>Hủy quyết định</code>, kể cả dự thảo <code>Chờ duyệt</code> / <code>Bị trả lại</code>; người thực hiện là cán bộ nhận hồ sơ (Danh sách cán bộ giải quyết bồi thường có cán bộ chọn từ tài khoản: chỉ các cán bộ này; toàn bộ nhập tự do: tất cả cán bộ thuộc cơ quan giải quyết bồi thường; đã Giải quyết lại về <code>Cử người giải quyết bồi thường</code>, chưa ban hành Quyết định cử người mới: cán bộ được phân công xử lý hồ sơ)</td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><code>Chờ ban hành QĐ</code></td>
      <td><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>: lập Quyết định mới</td>
    </tr>
  </tbody>
</table>

- SRS: [Bộ lọc Trạng thái - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-trang-thai-vu-viec), [Cột Thao tác MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh01-thao-tac), [Chức năng Ký duyệt / Từ chối - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-ky-duyet-chuc-nang), [Popup Chuyển CQGQBT - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-chuyen-cqgqbt), [Hình thức tạo hồ sơ - MH02 - Màn hình Nhập liệu hồ sơ vụ việc - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-cdpd), [Tab 3 Phục hồi danh dự - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#mh-chi-tiet-vu-viec-phdd), [Popup Trình ký Thông báo dừng giải quyết yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-dung-giai-quyet), [Chức năng Hoàn thành chi trả của vụ việc - MH01 - Màn hình Danh sách Cấp kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-hoan-thanh-chi-tra).

## 6. Quyết định giải quyết bồi thường

### 6.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Tab hiển thị |
| :--- | :--- | :--- |
| `Chờ duyệt` | Quyết định hoặc yêu cầu Hủy QĐ / Sửa chữa, bổ sung QĐ chờ Lãnh đạo hoặc chờ Văn thư ban hành; dòng phụ Loại trình (chờ Văn thư: `[Loại trình] - Chờ Văn thư ban hành`) | `Chờ xử lý` (Cán bộ; Lãnh đạo được giao cấp hiện hành; Văn thư của Đơn vị ban hành tại `Ban hành văn bản`) |
| `Bị trả lại` | Một cấp Lãnh đạo Từ chối hoặc Văn thư Trả lại | `Chờ xử lý` |
| `Đã ban hành` | Quyết định được ban hành: cấp cuối Ký duyệt, Văn thư đóng dấu, ban hành hoặc Ký ngoài (vụ việc `Chờ chi trả`) hoặc Quyết định sửa chữa, bổ sung (kể cả khi trước đó `Có hiệu lực`; chưa tính kinh phí); chờ cập nhật hiệu lực | `Chờ xử lý` |
| `Có hiệu lực` | Đã cập nhật có hiệu lực (Hiệu lực của Quyết định `Sau 60 ngày kể từ ngày người yêu cầu bồi thường nhận được quyết định giải quyết bồi thường`: cán bộ cập nhật khi đủ 60 ngày kể từ Ngày người yêu cầu nhận được Quyết định giải quyết bồi thường; `Theo thỏa thuận`: hệ thống tự cập nhật vào Ngày có hiệu lực); đã tạo bản ghi Chi trả; Quyết định sửa chữa, bổ sung: kinh phí tính theo Bảng A, B | `Đã xử lý` |
| `Không có hiệu lực` | Đã cập nhật không có hiệu lực; trạng thái cuối | `Đã xử lý` |
| `Hủy quyết định` | Yêu cầu Hủy QĐ đã được ban hành, Quyết định hủy tự `Có hiệu lực`; kết thúc; vụ việc giữ trạng thái, Đình chỉ giải quyết (bước 20) hoặc Giải quyết lại (bước 30) tại [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | `Đã xử lý` |

- Không có trạng thái `Chờ ban hành`.
- Loại trình (dòng phụ): `Quyết định GQBT`, `Hủy QĐ`, `Sửa chữa, bổ sung QĐ`.
- Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực: dòng phụ `Sửa chữa, bổ sung lần [n]: chờ cập nhật hiệu lực`; không cho phép `Sửa chữa, bổ sung QĐ` tiếp; bản ghi Chi trả của Quyết định tạm chặn chi (dòng phụ `QĐ sửa chữa chờ hiệu lực`).

### 6.2. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="17">Lập và ban hành Quyết định</td>
      <td rowspan="2" style="text-align: center;">1</td>
      <td rowspan="2">Tạo mới, trình ký Quyết định</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ được cử</td>
      <td>Tạo mới &gt; <code>Tiếp tục</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td>Không có</td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Loại trình <code>Quyết định GQBT</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ được cử</td>
      <td>Tạo mới &gt; <code>Tiếp tục</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Không có</td>
      <td><code>Đã ban hành</code></td>
      <td>Bước 7, 8, 9: Cập nhật hiệu lực / Trình Hủy QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-20">Mẫu 20/BTNN - Quyết định hủy quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Sửa chữa, bổ sung QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-21">Mẫu 21/BTNN - Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td>Vụ việc <code>Chờ chi trả</code></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">2</td>
      <td rowspan="2">Ký duyệt cấp trung gian</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký duyệt thành công</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Chuyển Lãnh đạo cấp tiếp theo</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký số không thành công</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Giữ màn hình để ký lại</td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">3</td>
      <td rowspan="4">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại trình <code>Quyết định GQBT</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đã ban hành</code></td>
      <td>Bước 7, 8, 9: Cập nhật hiệu lực / Trình Hủy QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-20">Mẫu 20/BTNN - Quyết định hủy quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Sửa chữa, bổ sung QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-21">Mẫu 21/BTNN - Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td>Vụ việc <code>Chờ chi trả</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại trình <code>Hủy QĐ</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Hủy quyết định</code></td>
      <td>Quyết định hủy tự <code>Có hiệu lực</code>; <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>: bước 20 Đình chỉ giải quyết / bước 30 Giải quyết lại (vụ việc giữ trạng thái; Giải quyết lại khi vụ việc <code>Chờ chi trả</code> / <code>Hoàn thành</code>)</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Loại trình <code>Sửa chữa, bổ sung QĐ</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đã ban hành</code> (chờ cập nhật hiệu lực)</td>
      <td>Bước 11: Cập nhật hiệu lực Quyết định sửa chữa, bổ sung</td>
      <td>Kể cả khi trước khi trình <code>Có hiệu lực</code>; lưu trạng thái hiệu lực trước sửa chữa; chưa tính kinh phí</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code> (mọi Loại trình)</td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 12, 13: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>[Loại trình] - Chờ Văn thư ban hành</code>; văn bản chuyển tab <code>Chờ xử lý</code> của Văn thư của Đơn vị ban hành; vụ việc giữ trạng thái; Lịch sử trình ký <code>Ký duyệt và chuyển Văn thư ban hành</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">4</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 5: Cập nhật, trình lại</td>
      <td>Quyết định gốc giữ hiệu lực</td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">12</td>
      <td rowspan="3">Văn thư đóng dấu, ban hành</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại trình <code>Quyết định GQBT</code>, phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Đã ban hành</code></td>
      <td>Bước 7, 8, 9: Cập nhật hiệu lực / Trình Hủy QĐ (Mẫu 20/BTNN) / Trình Sửa chữa, bổ sung QĐ (Mẫu 21/BTNN)</td>
      <td>Vụ việc <code>Chờ chi trả</code>; Số, Ngày Quyết định theo giá trị Văn thư lưu khi ban hành</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại trình <code>Hủy QĐ</code>, phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Hủy quyết định</code></td>
      <td>Như bước 3, Trường hợp 2</td>
      <td>Quyết định hủy tự <code>Có hiệu lực</code> tại thời điểm Văn thư ban hành</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Loại trình <code>Sửa chữa, bổ sung QĐ</code>, phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Đã ban hành</code> (chờ cập nhật hiệu lực)</td>
      <td>Bước 11: Cập nhật hiệu lực Quyết định sửa chữa, bổ sung</td>
      <td>Như bước 3, Trường hợp 3</td>
    </tr>
    <tr>
      <td style="text-align: center;">13</td>
      <td>Văn thư trả lại</td>
      <td>Phiếu trình tích <code>Đóng dấu cơ quan</code> (mọi Loại trình)</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Trả lại</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 5: Cập nhật, trình lại</td>
      <td>Quyết định gốc giữ hiệu lực; bắt buộc <code>Lý do trả lại</code>; <code>Người trả lại</code> là Văn thư</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">5</td>
      <td rowspan="2">Cập nhật, trình lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Sửa</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Từ cấp 1</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Sửa</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Như Ký duyệt cấp cuối theo Loại trình</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">6</td>
      <td rowspan="2">Xóa dự thảo / Rút yêu cầu</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại trình <code>Quyết định GQBT</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Xóa</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Không có (xóa dự thảo)</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại trình <code>Hủy QĐ</code> / <code>Sửa chữa, bổ sung QĐ</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Xóa</code> (Rút yêu cầu)</td>
      <td><code>Bị trả lại</code></td>
      <td>Trạng thái trước khi trình (<code>Đã ban hành</code> / <code>Có hiệu lực</code>)</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4">Hiệu lực Quyết định</td>
      <td rowspan="4" style="text-align: center;">7</td>
      <td rowspan="4">Cập nhật hiệu lực</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Có hiệu lực (Hiệu lực của Quyết định <code>Sau 60 ngày kể từ ngày người yêu cầu bồi thường nhận được quyết định giải quyết bồi thường</code>)</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật hiệu lực QĐ</code></td>
      <td><code>Đã ban hành</code></td>
      <td><code>Có hiệu lực</code></td>
      <td>Bước 7, 8, 9: Cập nhật hiệu lực / Trình Hủy QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-20">Mẫu 20/BTNN - Quyết định hủy quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Sửa chữa, bổ sung QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-21">Mẫu 21/BTNN - Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td>Bắt buộc <code>Ngày người yêu cầu nhận được Quyết định giải quyết bồi thường</code> (Date picker; nguồn hồ sơ <code>Dịch vụ công</code> đã gửi thành công Quyết định đã ký ban hành về Cổng Dịch vụ công: mặc định ngày gửi thành công, cán bộ được sửa; trường hợp khác: cán bộ nhập; không nhỏ hơn Ngày quyết định, không lớn hơn ngày hiện tại); chỉ lưu khi ngày hiện tại lớn hơn hoặc bằng Ngày người yêu cầu nhận được Quyết định giải quyết bồi thường cộng 60 ngày; tạo 01 bản ghi Chi trả <code>Chờ thông báo chi trả</code>, Số tiền chi trả = Tổng số tiền bồi thường − số tạm ứng đã chi thực tế (bằng 0: không tạo, vụ việc <code>Hoàn thành</code>); Quyết định mới sau Giải quyết lại (vụ việc có bản ghi Chi trả của Quyết định đã hủy): kinh phí tính theo Bảng A (Số tiền đã chốt chi trả gồm bản ghi của Quyết định đã hủy), thu hồi tạm ứng vượt, nhãn <code>Theo QĐ giải quyết lại</code>; mỗi Quyết định mới áp dụng 01 lần; vụ việc theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> bước 15</td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Không có hiệu lực (bắt buộc lý do)</td>
      <td rowspan="2">Cán bộ xử lý</td>
      <td><code>Cập nhật hiệu lực QĐ</code></td>
      <td><code>Đã ban hành</code></td>
      <td><code>Không có hiệu lực</code></td>
      <td>Bước 10: Thao tác trên Quyết định không có hiệu lực</td>
      <td>Áp dụng cả Hiệu lực của Quyết định <code>Theo thỏa thuận</code> (popup chỉ cho chọn <code>Không có hiệu lực</code>); cập nhật trước Ngày có hiệu lực thì hệ thống không tự cập nhật <code>Có hiệu lực</code></td>
    </tr>
    <tr>
      <td><code>Cập nhật hiệu lực QĐ</code> (khóa khi bản ghi Chi trả đã chi / <code>Hoàn thành</code> / <code>Trả lại ngân sách nhà nước</code>)</td>
      <td><code>Có hiệu lực</code></td>
      <td><code>Không có hiệu lực</code></td>
      <td>Bước 10: Thao tác trên Quyết định không có hiệu lực</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Hệ thống tự cập nhật Có hiệu lực (Hiệu lực của Quyết định <code>Theo thỏa thuận</code>)</td>
      <td>Hệ thống</td>
      <td>Tự cập nhật vào Ngày có hiệu lực (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-hl-tu-dong">Hệ thống tự cập nhật Có hiệu lực - Bảng tra cứu - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Đã ban hành</code></td>
      <td><code>Có hiệu lực</code></td>
      <td>Bước 7, 8, 9: Cập nhật hiệu lực / Trình Hủy QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-20">Mẫu 20/BTNN - Quyết định hủy quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Sửa chữa, bổ sung QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-21">Mẫu 21/BTNN - Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td>Ngày có hiệu lực đã tới khi ban hành thì chuyển ngay sau bước ban hành; cán bộ không cập nhật tay <code>Có hiệu lực</code>; tạo bản ghi Chi trả như Trường hợp 1; Người cập nhật <code>Hệ thống</code>; Quyết định đã <code>Hủy quyết định</code>, đã cập nhật <code>Không có hiệu lực</code> hoặc Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực thì không tự cập nhật</td>
    </tr>
    <tr>
      <td rowspan="12">Hủy QĐ, Sửa chữa bổ sung QĐ</td>
      <td rowspan="4" style="text-align: center;">8</td>
      <td rowspan="4">Trình Hủy QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-20">Mẫu 20/BTNN - Quyết định hủy quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ xử lý</td>
      <td><code>Hủy QĐ</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Đã ban hành</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Loại trình <code>Hủy QĐ</code></td>
    </tr>
    <tr>
      <td><code>Hủy QĐ</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Có hiệu lực</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Loại trình <code>Hủy QĐ</code></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td rowspan="2">Cán bộ xử lý</td>
      <td><code>Hủy QĐ</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Đã ban hành</code></td>
      <td><code>Hủy quyết định</code></td>
      <td>Quyết định hủy tự <code>Có hiệu lực</code>; <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>: bước 20 Đình chỉ giải quyết / bước 30 Giải quyết lại (vụ việc giữ trạng thái; Giải quyết lại khi vụ việc <code>Chờ chi trả</code> / <code>Hoàn thành</code>)</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Hủy QĐ</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Có hiệu lực</code></td>
      <td><code>Hủy quyết định</code></td>
      <td>Quyết định hủy tự <code>Có hiệu lực</code>; <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>: bước 20 Đình chỉ giải quyết / bước 30 Giải quyết lại (vụ việc giữ trạng thái; Giải quyết lại khi vụ việc <code>Chờ chi trả</code> / <code>Hoàn thành</code>)</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">9</td>
      <td rowspan="4">Trình Sửa chữa, bổ sung QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-21">Mẫu 21/BTNN - Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ xử lý</td>
      <td><code>Sửa chữa, bổ sung QĐ</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Đã ban hành</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Loại trình <code>Sửa chữa, bổ sung QĐ</code></td>
    </tr>
    <tr>
      <td><code>Sửa chữa, bổ sung QĐ</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Có hiệu lực</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Loại trình <code>Sửa chữa, bổ sung QĐ</code></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td rowspan="2">Cán bộ xử lý</td>
      <td><code>Sửa chữa, bổ sung QĐ</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Đã ban hành</code></td>
      <td><code>Đã ban hành</code> (chờ cập nhật hiệu lực)</td>
      <td>Bước 11: Cập nhật hiệu lực Quyết định sửa chữa, bổ sung</td>
      <td>Lưu trạng thái hiệu lực trước sửa chữa; chưa tính kinh phí</td>
    </tr>
    <tr>
      <td><code>Sửa chữa, bổ sung QĐ</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Có hiệu lực</code></td>
      <td><code>Đã ban hành</code> (chờ cập nhật hiệu lực)</td>
      <td>Bước 11: Cập nhật hiệu lực Quyết định sửa chữa, bổ sung</td>
      <td>Lưu trạng thái hiệu lực trước sửa chữa; chưa tính kinh phí</td>
    </tr>
    <tr>
      <td style="text-align: center;">10</td>
      <td>Thao tác trên Quyết định không có hiệu lực</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td>Mọi thao tác (khóa mờ)</td>
      <td><code>Không có hiệu lực</code></td>
      <td><code>Không có hiệu lực</code></td>
      <td>Bước 10: Thao tác trên Quyết định không có hiệu lực</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">11</td>
      <td rowspan="3">Cập nhật hiệu lực Quyết định sửa chữa, bổ sung</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Có hiệu lực</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật hiệu lực QĐ</code></td>
      <td><code>Đã ban hành</code> (chờ cập nhật hiệu lực)</td>
      <td><code>Có hiệu lực</code></td>
      <td>Bước 7, 8, 9: Cập nhật hiệu lực / Trình Hủy QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-20">Mẫu 20/BTNN - Quyết định hủy quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Sửa chữa, bổ sung QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-21">Mẫu 21/BTNN - Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td>Được phép kể cả khi đã chi trả; kinh phí tính theo Bảng A (chỉ bản ghi Chi trả; Tạm ứng giữ nguyên); vụ việc <code>Hoàn thành</code> phát sinh chi trả thêm / <code>Chờ thu hồi</code>: <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> bước 31</td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Không có hiệu lực (bắt buộc Lý do, Tài liệu đính kèm)</td>
      <td rowspan="2">Cán bộ xử lý</td>
      <td><code>Cập nhật hiệu lực QĐ</code></td>
      <td><code>Đã ban hành</code> (chờ cập nhật hiệu lực), trước sửa chữa <code>Đã ban hành</code></td>
      <td><code>Đã ban hành</code></td>
      <td>Bước 7, 8, 9: Cập nhật hiệu lực / Trình Hủy QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-20">Mẫu 20/BTNN - Quyết định hủy quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Sửa chữa, bổ sung QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-21">Mẫu 21/BTNN - Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td>Bỏ lần sửa chữa, bổ sung; Quyết định về nội dung trước sửa chữa; kinh phí không đổi; không phải trạng thái cuối</td>
    </tr>
    <tr>
      <td><code>Cập nhật hiệu lực QĐ</code></td>
      <td><code>Đã ban hành</code> (chờ cập nhật hiệu lực), trước sửa chữa <code>Có hiệu lực</code></td>
      <td><code>Có hiệu lực</code></td>
      <td>Bước 7, 8, 9: Cập nhật hiệu lực / Trình Hủy QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-20">Mẫu 20/BTNN - Quyết định hủy quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình Sửa chữa, bổ sung QĐ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-21">Mẫu 21/BTNN - Quyết định sửa chữa, bổ sung quyết định giải quyết bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td>Bỏ lần sửa chữa, bổ sung; Quyết định về nội dung trước sửa chữa; kinh phí không đổi; không phải trạng thái cuối</td>
    </tr>
  </tbody>
</table>

- SRS: [Trạng thái - MH01 - Màn hình Danh sách Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-quy-tac-chung), [Chức năng Lưu - MH06 - Popup Cập nhật hiệu lực Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-quy-tac-hieu-luc), [Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực - MH07 - Màn hình Ký duyệt / Từ chối - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-hieu-luc-scbs), [Liên thông kinh phí khi Sửa chữa, bổ sung QĐ - MH06 - Popup Cập nhật hiệu lực Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-quy-tac-lien-thong-kp), [MH06 - Popup Cập nhật hiệu lực Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-mh-hieu-luc), [MH01 - Màn hình Danh sách Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-mh01), [MH07 - Màn hình Ký duyệt / Từ chối - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-mh07).

## 7. Tạm ứng kinh phí và Chi trả tiền bồi thường

- 02 menu con dùng chung [MH01 - Màn hình Danh sách Cấp kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-mh01); mỗi menu con chỉ hiển thị bản ghi của mình.
- Loại trình: `QĐ tạm ứng kinh phí` ([Mẫu 07/BTNN - Quyết định tạm ứng kinh phí bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-07)), `Thông báo chi trả` ([Mẫu 32/BTNN - Thông báo về việc chi trả tiền bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-32)).
- Tab `Đã xử lý` chỉ xem, không có cột `Thao tác`.

### 7.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Menu con | Tab hiển thị |
| :--- | :--- | :--- | :--- |
| `Chờ thông báo chi trả` | Bản ghi tự tạo từ Quyết định / Tòa án / chi trả thêm | Chi trả tiền bồi thường | `Chờ xử lý` |
| `Đề nghị cấp bổ sung kinh phí` | Cán bộ đã đề nghị cấp bổ sung | Chi trả tiền bồi thường | `Chờ xử lý` |
| `Chờ duyệt` | Đã trình Lãnh đạo, chờ Lãnh đạo ký duyệt hoặc chờ Văn thư ban hành; dòng phụ Loại trình (chờ Văn thư: `[Loại trình] - Chờ Văn thư ban hành`) | Cả 02 | `Chờ xử lý` |
| `Bị trả lại` | Lãnh đạo Từ chối hoặc Văn thư Trả lại | Cả 02 | `Chờ xử lý` |
| `Chờ chi trả` | Đã ban hành; giữ đến khi chi đủ / trả lại ngân sách; nhãn `Quá hạn 3 năm` khi quá hạn | Cả 02 | `Chờ xử lý` |
| `Chờ thu hồi` | Bản ghi đã chi bị thu hồi theo liên thông | Cả 02 | `Chờ xử lý` |
| `Hoàn thành` | Đã chi đủ | Cả 02 | `Đã xử lý` |
| `Trả lại ngân sách nhà nước` | Đã hoàn thành thủ tục trả lại ngân sách | Chi trả tiền bồi thường | `Đã xử lý` |
| `Đã thu hồi` | Lũy kế thu hồi đủ, cán bộ bấm `Hoàn thành thu hồi`; hoặc QĐ sửa chữa, bổ sung lần sau giảm Số tiền phải thu hồi về bằng số đã thu hồi | Cả 02 | `Đã xử lý` |
| `Đã hủy` | Bản ghi chưa chi bị hủy theo liên thông | Cả 02 | `Đã xử lý` |

- Dòng phụ dưới badge: `Do đình chỉ giải quyết`, `Do dừng giải quyết bồi thường`, `Theo QĐ sửa chữa, bổ sung`, `Theo QĐ giải quyết lại`, `QĐ không có hiệu lực`, `QĐ đã bị hủy`, `QĐ sửa chữa chờ hiệu lực`, `QĐ GQBT đang trình ký` (bản ghi Tạm ứng `Chờ chi trả`).
- Bản ghi chưa chi: `Chờ thông báo chi trả`, `Đề nghị cấp bổ sung kinh phí`, `Chờ duyệt`, `Bị trả lại`, `Chờ chi trả` chưa Cập nhật chi trả.
- Bản ghi đã chi: `Hoàn thành` hoặc có Số tiền chi trả lớn hơn 0.
- Sửa chữa, bổ sung QĐ: liên thông khi Quyết định sửa chữa, bổ sung được cập nhật `Có hiệu lực` (ban hành chưa liên thông; cập nhật `Không có hiệu lực`: không liên thông); xử lý chi tiết theo Bảng A tại SRS [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md), chỉ so lệch với bản ghi Chi trả; bản ghi Tạm ứng kinh phí giữ nguyên; Số tiền đã tạm ứng là số tạm ứng đã chi thực tế, không đổi theo sửa chữa, bổ sung; Số tiền phải chi trả còn lại bằng 0, không còn bản ghi chưa hoàn tất: vụ việc `Hoàn thành`.
- Tạm ứng kinh phí: Cập nhật chi trả 01 lần, Số tiền thực tế chi trả bằng Số tiền tạm ứng kinh phí; trình, ban hành [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) không bị chặn khi tạm ứng chưa hoàn thành; Quyết định GQBT `Chờ duyệt`: không cho `Cập nhật chi trả` bản ghi Tạm ứng `Chờ chi trả`; Quyết định GQBT `Đã ban hành` (kể cả Quyết định mới sau Giải quyết lại): bản ghi Tạm ứng kinh phí chưa chi `Đã hủy`.
- Sửa chữa, bổ sung QĐ và Quyết định mới sau Giải quyết lại khác nhau ở bản ghi Tạm ứng: Sửa chữa, bổ sung không xét Tạm ứng; Giải quyết lại lấy Số tiền đã tạm ứng theo số đã chi thực tế như Quyết định ban đầu, tạm ứng đã chi vượt Tổng số tiền Quyết định mới chuyển `Chờ thu hồi`.
- [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) `Có hiệu lực`: Số tiền chi trả = Tổng số tiền bồi thường − số tạm ứng đã chi thực tế; bằng 0 thì không tạo bản ghi Chi trả, vụ việc `Hoàn thành`.
- Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực: bản ghi Chi trả của Quyết định tạm chặn `Trình thông báo chi trả`, `Cập nhật chi trả`, `Ký duyệt` Thông báo chi trả (dòng phụ `QĐ sửa chữa chờ hiệu lực`); thu hồi không bị chặn; hết chặn khi Quyết định được cập nhật hiệu lực.
- Hủy QĐ: bản ghi kinh phí của Quyết định giữ trạng thái, bị chặn `Trình thông báo chi trả`, `Cập nhật chi trả` (dòng phụ `QĐ đã bị hủy`); Quyết định mới sau Giải quyết lại `Có hiệu lực`: tính theo Bảng A (đã chốt gồm bản ghi của Quyết định đã hủy; chưa chi: `Đã hủy`; `Chờ chi trả` đã chi một phần: `Hoàn thành` theo số đã chi; thiếu: tạo bản ghi `Chờ thông báo chi trả`; thừa: `Chờ thu hồi`; Tạm ứng: tạm ứng đã chi vượt Tổng số tiền bồi thường của Quyết định mới chuyển `Chờ thu hồi` phần vượt), nhãn `Theo QĐ giải quyết lại`. Vụ việc `Chờ chi trả`: không chênh lệch thì `Hoàn thành` ngay; thừa tiền / thừa tạm ứng thì `Hoàn thành` khi các bản ghi `Chờ thu hồi` nhãn `Theo QĐ giải quyết lại` chuyển `Đã thu hồi`; còn bản ghi Chi trả chưa xong thì chưa `Hoàn thành` (không gửi Dịch vụ công).
- Dừng giải quyết: chỉ xét bản ghi Tạm ứng kinh phí; không có lựa chọn `Thu hồi` / `Không thu hồi`.

### 7.2. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="10">Tạm ứng kinh phí</td>
      <td rowspan="2" style="text-align: center;">1</td>
      <td rowspan="2">Tạo Quyết định tạm ứng (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-07">Mẫu 07/BTNN - Quyết định tạm ứng kinh phí bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo QĐ tạm ứng</code> &gt; <code>Tiếp tục</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td>Không có</td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Dòng phụ Loại trình <code>QĐ tạm ứng kinh phí</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo QĐ tạm ứng</code> &gt; <code>Tiếp tục</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Không có</td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Ký duyệt cấp trung gian</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Chuyển Lãnh đạo cấp tiếp theo</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">3</td>
      <td rowspan="2">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 22, 23: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>QĐ tạm ứng kinh phí - Chờ Văn thư ban hành</code>; văn bản chuyển tab <code>Chờ xử lý</code> của Văn thư của Đơn vị ban hành</td>
    </tr>
    <tr>
      <td style="text-align: center;">4</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 5, 10, 17: Cập nhật, trình lại / Trình thông báo chi trả (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-32">Mẫu 32/BTNN - Thông báo về việc chi trả tiền bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Hủy bản ghi chưa chi</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">5</td>
      <td rowspan="3">Cập nhật, trình lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống, vụ việc còn <code>Xác minh thiệt hại</code> / <code>Thương lượng</code> / <code>Chờ ban hành QĐ</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật Quyết định tạm ứng</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Từ cấp 1</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài, cùng điều kiện TH1</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật Quyết định tạm ứng</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Vụ việc không còn ở trạng thái cho phép</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật Quyết định tạm ứng</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 5, 10, 17: Cập nhật, trình lại / Trình thông báo chi trả (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-32">Mẫu 32/BTNN - Thông báo về việc chi trả tiền bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Hủy bản ghi chưa chi</td>
      <td>Không mở màn hình</td>
    </tr>
    <tr>
      <td style="text-align: center;">6</td>
      <td>Cập nhật chi trả</td>
      <td>01 lần, Số tiền thực tế chi trả bằng Số tiền tạm ứng kinh phí, không cho sửa</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật chi trả</code></td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Bước 19: Không thu hồi</td>
      <td>Nút <code>Hoàn thành tạm ứng</code>; Trạng thái vụ việc không đổi; vụ việc có <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> <code>Chờ duyệt</code>: không cho phép (MSG-ERR-BTNN-KP-016, nhãn <code>QĐ GQBT đang trình ký</code>), hết khóa khi Quyết định <code>Bị trả lại</code>, rút yêu cầu hoặc <code>Đã ban hành</code>; bản ghi chưa chi khi Quyết định giải quyết bồi thường <code>Đã ban hành</code>: <code>Đã hủy</code></td>
    </tr>
    <tr>
      <td rowspan="20">Chi trả tiền bồi thường</td>
      <td style="text-align: center;">7</td>
      <td>Tạo bản ghi tự động</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> chuyển <code>Có hiệu lực</code><br><b style="color:#dc2626">Trường hợp 2:</b> Vụ việc tại Tòa án chuyển <code>Đã có bản án/QĐ</code><br><b style="color:#dc2626">Trường hợp 3:</b> Bản ghi chi trả thêm theo Quyết định sửa chữa, bổ sung cập nhật <code>Có hiệu lực</code><br><b style="color:#dc2626">Trường hợp 4:</b> Quyết định mới sau Giải quyết lại cập nhật <code>Có hiệu lực</code> thiếu tiền (theo Bảng A; 01 bản ghi, Số tiền chi trả bằng phần chênh lệch, nhãn <code>Theo QĐ giải quyết lại</code>)</td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td>Không có</td>
      <td><code>Chờ thông báo chi trả</code></td>
      <td>Bước 9, 10, 17: Đề nghị cấp bổ sung kinh phí / Trình thông báo chi trả (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-32">Mẫu 32/BTNN - Thông báo về việc chi trả tiền bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Hủy bản ghi chưa chi</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">8</td>
      <td rowspan="2">Tạo thông báo chi trả (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-32">Mẫu 32/BTNN - Thông báo về việc chi trả tiền bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo thông báo chi trả</code> &gt; <code>Tiếp tục</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td>Không có</td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Dòng phụ Loại trình <code>Thông báo chi trả</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo thông báo chi trả</code> &gt; <code>Tiếp tục</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Không có</td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15, 16: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">9</td>
      <td>Đề nghị cấp bổ sung kinh phí</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Đề nghị cấp bổ sung kinh phí</code></td>
      <td><code>Chờ thông báo chi trả</code></td>
      <td><code>Đề nghị cấp bổ sung kinh phí</code></td>
      <td>Bước 10, 17: Trình thông báo chi trả (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-32">Mẫu 32/BTNN - Thông báo về việc chi trả tiền bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Hủy bản ghi chưa chi</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="6" style="text-align: center;">10</td>
      <td rowspan="6">Trình thông báo chi trả (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-32">Mẫu 32/BTNN - Thông báo về việc chi trả tiền bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="3"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="3">Cán bộ xử lý</td>
      <td><code>Trình thông báo chi trả</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ thông báo chi trả</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Dòng phụ Loại trình <code>Thông báo chi trả</code>; tạm chặn bước 10 khi Quyết định có Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực (dòng phụ <code>QĐ sửa chữa chờ hiệu lực</code>)</td>
    </tr>
    <tr>
      <td><code>Trình thông báo chi trả</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Đề nghị cấp bổ sung kinh phí</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Dòng phụ Loại trình <code>Thông báo chi trả</code></td>
    </tr>
    <tr>
      <td><code>Trình thông báo chi trả</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Từ cấp 1</td>
    </tr>
    <tr>
      <td rowspan="3"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td rowspan="3">Cán bộ xử lý</td>
      <td><code>Trình thông báo chi trả</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ thông báo chi trả</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15, 16: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td>Tạm chặn bước 10 khi Quyết định có Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực (dòng phụ <code>QĐ sửa chữa chờ hiệu lực</code>)</td>
    </tr>
    <tr>
      <td><code>Trình thông báo chi trả</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Đề nghị cấp bổ sung kinh phí</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15, 16: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Trình thông báo chi trả</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15, 16: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">11</td>
      <td>Ký duyệt cấp trung gian</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Chuyển Lãnh đạo cấp tiếp theo</td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">12</td>
      <td rowspan="4">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> còn hiệu lực, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15, 16: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> <code>Không có hiệu lực</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code> (khóa mờ; chỉ <code>Từ chối</code>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> có Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực</td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code> (khóa mờ; chỉ <code>Từ chối</code>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 2, 3, 4, 11, 12, 13, 17: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Hủy bản ghi chưa chi</td>
      <td>Dòng phụ <code>QĐ sửa chữa chờ hiệu lực</code>; hết chặn khi Quyết định được cập nhật hiệu lực</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> còn hiệu lực, phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 22, 23: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>Thông báo chi trả - Chờ Văn thư ban hành</code>; văn bản chuyển tab <code>Chờ xử lý</code> của Văn thư của Đơn vị ban hành</td>
    </tr>
    <tr>
      <td style="text-align: center;">13</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 5, 10, 17: Cập nhật, trình lại / Trình thông báo chi trả (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-32">Mẫu 32/BTNN - Thông báo về việc chi trả tiền bồi thường - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Hủy bản ghi chưa chi</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">14</td>
      <td>Nhập thông tin thông báo nhận tiền</td>
      <td>Nhập 01 lần, không sửa sau khi lưu</td>
      <td>Cán bộ xử lý</td>
      <td>Nhập thông báo (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-mh10">MH10 - Màn hình Chi tiết chi trả tiền bồi thường - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> / <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-mh03">MH03 - Màn hình Cập nhật chi trả - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15, 16: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td>Tính Hạn nhận tiền bồi thường</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">15</td>
      <td rowspan="2">Cập nhật chi trả</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Còn phải chi lớn hơn 0</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật chi trả</code></td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15, 16: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td>Tạm chặn bước 15 khi Quyết định có Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực (dòng phụ <code>QĐ sửa chữa chờ hiệu lực</code>)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Còn phải chi bằng 0</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật chi trả</code></td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Bước 19: Không thu hồi</td>
      <td>Hệ thống tự chuyển khi lưu lần chi cuối, không có bước xác nhận riêng; vụ việc <code>Hoàn thành</code> (vụ việc tại Tòa án: không đổi); không gửi Dịch vụ công</td>
    </tr>
    <tr>
      <td style="text-align: center;">16</td>
      <td>Trả lại ngân sách nhà nước</td>
      <td>Quá hạn 03 năm kể từ ngày người yêu cầu nhận thông báo, chưa chi trả</td>
      <td>Cán bộ xử lý</td>
      <td><code>Trả lại ngân sách nhà nước</code></td>
      <td><code>Chờ chi trả</code></td>
      <td><code>Trả lại ngân sách nhà nước</code></td>
      <td>Kết thúc</td>
      <td>Vụ việc <code>Hoàn thành</code>; không gửi Dịch vụ công</td>
    </tr>
    <tr>
      <td rowspan="14">Liên thông và thu hồi (cả 02 menu con)</td>
      <td rowspan="5" style="text-align: center;">17</td>
      <td rowspan="5">Hủy bản ghi chưa chi</td>
      <td rowspan="5"><b style="color:#dc2626">Trường hợp 1:</b> Đình chỉ giải quyết được ban hành; Dừng giải quyết được ban hành (chỉ bản ghi <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md">Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a>)<br><b style="color:#dc2626">Trường hợp 2:</b> Quyết định sửa chữa, bổ sung cập nhật <code>Có hiệu lực</code> (theo Bảng A, chỉ bản ghi Chi trả)<br><b style="color:#dc2626">Trường hợp 3:</b> Quyết định mới sau Giải quyết lại cập nhật <code>Có hiệu lực</code>: bản ghi Chi trả tiền bồi thường chưa chi của Quyết định đã hủy (hủy phiếu trình đang chờ duyệt; nhãn <code>Theo QĐ giải quyết lại</code>)</td>
      <td rowspan="5">Hệ thống</td>
      <td>Không có</td>
      <td><code>Chờ thông báo chi trả</code></td>
      <td><code>Đã hủy</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td>Không có</td>
      <td><code>Đề nghị cấp bổ sung kinh phí</code></td>
      <td><code>Đã hủy</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td>Không có</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đã hủy</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td>Không có</td>
      <td><code>Bị trả lại</code></td>
      <td><code>Đã hủy</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td>Không có</td>
      <td><code>Chờ chi trả</code> chưa Cập nhật chi trả</td>
      <td><code>Đã hủy</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">18</td>
      <td rowspan="2">Thu hồi bản ghi đã chi</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Đình chỉ giải quyết, chọn <code>Thu hồi</code>; Dừng giải quyết (bản ghi <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md">Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> đã chi)<br><b style="color:#dc2626">Trường hợp 2:</b> Quyết định sửa chữa, bổ sung cập nhật <code>Có hiệu lực</code> (theo Bảng A, chỉ bản ghi Chi trả)<br><b style="color:#dc2626">Trường hợp 3:</b> Quyết định mới sau Giải quyết lại cập nhật <code>Có hiệu lực</code> thừa tiền (Bảng A) / tạm ứng vượt: phân bổ Số tiền phải thu hồi lần lượt từng bản ghi đã chi, mỗi bản ghi tối đa bằng Số tiền đã chi thực tế; nhãn <code>Theo QĐ giải quyết lại</code></td>
      <td rowspan="2">Hệ thống</td>
      <td>Không có</td>
      <td><code>Hoàn thành</code></td>
      <td><code>Chờ thu hồi</code></td>
      <td>Bước 20: Cập nhật thu hồi</td>
      <td></td>
    </tr>
    <tr>
      <td>Không có</td>
      <td><code>Chờ chi trả</code> đã chi một phần</td>
      <td><code>Chờ thu hồi</code></td>
      <td>Bước 20: Cập nhật thu hồi</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">19</td>
      <td rowspan="2">Không thu hồi</td>
      <td rowspan="2">Đình chỉ giải quyết, chọn <code>Không thu hồi</code></td>
      <td rowspan="2">Hệ thống</td>
      <td>Không có</td>
      <td><code>Hoàn thành</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Bước 19: Không thu hồi</td>
      <td>Giữ nguyên</td>
    </tr>
    <tr>
      <td>Không có</td>
      <td><code>Chờ chi trả</code> đã chi một phần</td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6, 14, 15, 16: Cập nhật chi trả / Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td>Giữ nguyên</td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">20</td>
      <td rowspan="4">Cập nhật thu hồi</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Lưu từng lần thu hồi</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật thu hồi</code> &gt; <code>Lưu lần thu hồi</code></td>
      <td><code>Chờ thu hồi</code></td>
      <td><code>Chờ thu hồi</code></td>
      <td></td>
      <td>Giữ <code>Chờ thu hồi</code> kể cả khi lũy kế đã bằng Số tiền phải thu hồi</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Lũy kế bằng Số tiền phải thu hồi</td>
      <td>Cán bộ xử lý</td>
      <td><code>Hoàn thành thu hồi</code></td>
      <td><code>Chờ thu hồi</code></td>
      <td><code>Đã thu hồi</code></td>
      <td>Kết thúc</td>
      <td>Không còn <code>Cập nhật thu hồi</code>; nhãn <code>Theo QĐ giải quyết lại</code>: mọi bản ghi <code>Chờ thu hồi</code> nhãn này <code>Đã thu hồi</code> thì vụ việc theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md">Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> bước 15</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> QĐ sửa chữa, bổ sung lần sau cập nhật <code>Có hiệu lực</code> giảm Số tiền phải thu hồi về bằng Số tiền đã thu hồi (đã thu ít nhất 01 lần)</td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td><code>Chờ thu hồi</code> theo QĐ sửa chữa, bổ sung</td>
      <td><code>Đã thu hồi</code></td>
      <td>Kết thúc</td>
      <td>Theo Bảng A dòng 5</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> QĐ sửa chữa, bổ sung lần sau cập nhật <code>Có hiệu lực</code> giảm Số tiền phải thu hồi về 0 (chưa thu lần nào)</td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td><code>Chờ thu hồi</code> theo QĐ sửa chữa, bổ sung</td>
      <td>Trạng thái trước khi chuyển <code>Chờ thu hồi</code></td>
      <td>Theo trạng thái trở về</td>
      <td>Không còn Khối Thu hồi kinh phí; theo Bảng A dòng 5</td>
    </tr>
    <tr>
      <td style="text-align: center;">21</td>
      <td>Chốt bản ghi đã chi một phần của Quyết định đã hủy</td>
      <td>Quyết định mới sau Giải quyết lại cập nhật <code>Có hiệu lực</code>; bản ghi <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md">Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> của Quyết định đã hủy</td>
      <td>Hệ thống</td>
      <td>Không có</td>
      <td><code>Chờ chi trả</code> đã chi một phần (bị chặn chi tiếp, dòng phụ <code>QĐ đã bị hủy</code>)</td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc; thừa tiền: Bước 18: Thu hồi bản ghi đã chi</td>
      <td>Số tiền chi trả bằng Số tiền đã chi thực tế, tính vào Số tiền đã chốt chi trả; không đổi trạng thái vụ việc; nhãn <code>Theo QĐ giải quyết lại</code></td>
    </tr>
    <tr>
      <td rowspan="4">Văn thư ban hành (cả 02 menu con; phiếu trình tích <code>Đóng dấu cơ quan</code>)</td>
      <td rowspan="3" style="text-align: center;">22</td>
      <td rowspan="3">Văn thư đóng dấu, ban hành</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại trình <code>QĐ tạm ứng kinh phí</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 6: Cập nhật chi trả</td>
      <td>Số, Ngày Quyết định tạm ứng theo giá trị Văn thư lưu khi ban hành</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại trình <code>Thông báo chi trả</code>, <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> còn hiệu lực</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Chờ chi trả</code></td>
      <td>Bước 14, 15, 16: Nhập thông tin thông báo nhận tiền / Cập nhật chi trả / Trả lại ngân sách nhà nước</td>
      <td>Không gửi Dịch vụ công</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Loại trình <code>Thông báo chi trả</code>, <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md">Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)</a> <code>Không có hiệu lực</code> hoặc có Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Chờ duyệt</code> (không ban hành)</td>
      <td>Bước 23: Văn thư trả lại</td>
      <td>Hệ thống kiểm tra lại điều kiện như bước 13, Trường hợp 2, 3; hiển thị thông báo lỗi, không ban hành</td>
    </tr>
    <tr>
      <td style="text-align: center;">23</td>
      <td>Văn thư trả lại</td>
      <td>Phiếu trình tích <code>Đóng dấu cơ quan</code> (cả 02 Loại trình)</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Trả lại</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 5, 10, 17: Cập nhật, trình lại / Trình thông báo chi trả (Mẫu 32/BTNN) / Hủy bản ghi chưa chi</td>
      <td>Bắt buộc <code>Lý do trả lại</code>; <code>Người trả lại</code> là Văn thư; trình lại từ cấp 1</td>
    </tr>
  </tbody>
</table>

- SRS: [Tab danh sách - MH01 - Màn hình Danh sách Cấp kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-tab-xu-ly), [Hình thức ký - MH06 - Popup Trình ký thông báo chi trả - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-hinh-thuc-ky), [Chức năng Tiếp nhận tự động bản ghi Chi trả tiền bồi thường - MH01 - Màn hình Danh sách Cấp kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-chi-tra-tien-bt), [Luồng Tạo Quyết định tạm ứng kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-qd-tam-ung), [Chức năng Liên thông khi vụ việc bị Đình chỉ giải quyết - MH01 - Màn hình Danh sách Cấp kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-dinh-chi), [Chức năng Liên thông khi Quyết định giải quyết bồi thường bị sửa chữa, bổ sung - MH01 - Màn hình Danh sách Cấp kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-qd-scbs-huy), [Quyết định sửa chữa, bổ sung chờ cập nhật hiệu lực - MH01 - Màn hình Danh sách Cấp kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-qd-scbs-cho-hieu-luc), [Khối Thu hồi kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-mh23-thu-hoi).

## 8. Xem xét trách nhiệm hoàn trả

- 01 vụ việc có 01 hồ sơ `HT-`, dùng chung nhiều đơn vị.
- `Nhập hồ sơ hoàn trả tồn`: hồ sơ làm ngoài hệ thống vào thẳng trạng thái kết quả (`Hoàn thành`, `Miễn hoàn trả`, `Đình chỉ xem xét hoàn trả`, `Chấm dứt hoàn trả`), không có trạng thái chi tiết theo phần việc, không chuyển trạng thái tiếp; theo [Nhập hồ sơ hoàn trả tồn - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_NhapHoSoTon_HoanTra.md).
- Trạng thái 02 tầng: trạng thái chi tiết theo phần việc (Hồ sơ, Phần đơn vị, Cán bộ) tại màn hình chi tiết; trạng thái chung tại danh sách, tổng hợp theo phạm vi dữ liệu người xem.
- Ban hành: Lãnh đạo cấp cuối `Ký duyệt` (phiếu trình không tích `Đóng dấu cơ quan`), Văn thư `Đóng dấu, ban hành` (phiếu trình tích `Đóng dấu cơ quan`) hoặc cán bộ `Ban hành văn bản` (Ký ngoài).

### 8.1. Danh sách trạng thái

| Phần việc | Trạng thái chi tiết | Ý nghĩa ngắn | Trạng thái chung (danh sách) |
| :--- | :--- | :--- | :--- |
| Hồ sơ | Hồ sơ chưa thành lập Hội đồng (không hiển thị trạng thái) | Mới khởi tạo | `Chờ xử lý` |
| Hồ sơ | `Chờ duyệt` (Loại trình `Thành lập hội đồng`) | Đã trình QĐ thành lập Hội đồng | Badge `Chờ duyệt`, dòng phụ `QĐ thành lập hội đồng` |
| Hồ sơ | `Bị trả lại` (Loại trình `Thành lập hội đồng`) | Lãnh đạo từ chối | Badge `Bị trả lại`, dòng phụ `QĐ thành lập hội đồng` |
| Hồ sơ | `Họp hội đồng` | QĐ thành lập Hội đồng đã ban hành; chờ ý kiến Hội đồng | `Chờ xử lý` |
| Hồ sơ | `Chờ duyệt` / `Bị trả lại` (Loại trình `QĐ đình chỉ`) | Đơn vị tạo Hội đồng đang trình Quyết định đình chỉ cả hồ sơ tại Bước 1 hoặc Bước 2, trước khi chốt ý kiến Hội đồng. | Badge `Chờ duyệt` / `Bị trả lại`, dòng phụ `QĐ đình chỉ` |
| Hồ sơ | `Đình chỉ xem xét hoàn trả` | Đình chỉ cả hồ sơ; kết thúc | `Đình chỉ xem xét hoàn trả` |
| Hồ sơ | `Chờ chấm dứt` | Ý kiến Hội đồng đã lưu với kết quả `Không xác định được người thi hành công vụ gây thiệt hại`, hoặc không còn người phải hoàn trả (mọi cán bộ đều `Đã chết` hoặc có Mức độ lỗi `Không có lỗi`). Hồ sơ chờ trình ký Quyết định chấm dứt việc xem xét trách nhiệm hoàn trả. | `Chờ xử lý` |
| Hồ sơ | `Chờ duyệt` / `Bị trả lại` (Loại trình `QĐ chấm dứt`) | Đơn vị tạo Hội đồng đang trình Quyết định chấm dứt việc xem xét trách nhiệm hoàn trả ([Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39), chế độ chấm dứt). | Badge `Chờ duyệt` / `Bị trả lại`, dòng phụ `QĐ chấm dứt` |
| Hồ sơ | `Chấm dứt hoàn trả` | Quyết định chấm dứt việc xem xét trách nhiệm hoàn trả đã được ban hành và áp dụng cho cả hồ sơ. Đây là trạng thái kết thúc. | `Chấm dứt hoàn trả` |
| Phần đơn vị | `Chờ ban hành QĐ hoàn trả` | Ý kiến Hội đồng đã chốt; chưa trình QĐ hoàn trả | `Chờ xử lý` |
| Phần đơn vị | `Chờ duyệt` / `Bị trả lại` (Loại trình `QĐ hoàn trả`) | Đang trình QĐ hoàn trả | `Đang xử lý` / `Chờ xử lý` |
| Cán bộ | `Chờ duyệt` / `Bị trả lại` (Loại trình `QĐ đình chỉ`) | Đơn vị tạo Hội đồng đang trình Quyết định đình chỉ cả hồ sơ tại Bước 3. Mọi cán bộ chưa kết thúc giữ trạng thái hiện tại và có thêm dòng phụ `Chờ duyệt (QĐ đình chỉ)` hoặc `Bị trả lại (QĐ đình chỉ)`. | `Đang xử lý` / `Chờ xử lý` |
| Cán bộ | `Thu tiền hoàn trả` | QĐ hoàn trả đã ban hành; còn phải thu lớn hơn 0 | `Thu tiền hoàn trả` |
| Cán bộ | `Thu tiền hoàn trả` - `Chờ duyệt` / `Bị trả lại` (Loại trình `QĐ miễn hoàn trả`, `QĐ giảm mức hoàn trả`) | Đang trình QĐ miễn / giảm bổ sung | `Thu tiền hoàn trả` |
| Cán bộ | `Miễn hoàn trả` | Miễn theo ý kiến Hội đồng hoặc QĐ miễn bổ sung; kết thúc | `Miễn hoàn trả` |
| Cán bộ | `Hoàn thành` | Đã thu đủ; kết thúc | `Hoàn thành` |
| Cán bộ | `Đình chỉ hoàn trả` | Quyết định đình chỉ cả hồ sơ trình tại Bước 3 đã được ban hành. Mọi cán bộ chưa kết thúc chuyển trạng thái này cùng lúc. Đây là trạng thái kết thúc. | `Đình chỉ xem xét hoàn trả` |
| Cán bộ | `Chấm dứt hoàn trả` | Người thi hành công vụ gây thiệt hại có trạng thái `Đã chết` khi Quyết định hoàn trả của phần đơn vị được ban hành. Cán bộ không phải thu tiền hoàn trả. Đây là trạng thái kết thúc. | Không có nhóm riêng; tính là cán bộ đã kết thúc |
| Cán bộ | `Không xem xét TNHT` | Ý kiến Hội đồng xác định Mức độ lỗi `Không có lỗi`. Cán bộ chuyển trạng thái này khi lưu ý kiến Hội đồng và không được đưa vào phần đơn vị, Quyết định hoàn trả. Đây là trạng thái kết thúc. | Không có nhóm riêng; tính là cán bộ đã kết thúc |

- Trạng thái chung sau khi chốt ý kiến Hội đồng, ưu tiên: (1) toàn bộ cán bộ kết thúc: mọi cán bộ `Đình chỉ hoàn trả` (trừ cán bộ `Không xem xét TNHT` đã kết thúc từ Bước 2) → `Đình chỉ xem xét hoàn trả`, toàn bộ `Miễn hoàn trả` → `Miễn hoàn trả`, còn lại (gồm cả cán bộ `Chấm dứt hoàn trả`, `Không xem xét TNHT`) → `Hoàn thành`; (2) có cán bộ `Thu tiền hoàn trả` → `Thu tiền hoàn trả`; (3) có phần đơn vị đang trình / đã ban hành QĐ hoàn trả, hoặc QĐ đình chỉ cả hồ sơ trình tại Bước 3 đang `Chờ duyệt` → `Đang xử lý`; (4) còn lại → `Chờ xử lý`.
- `Hoãn hoàn trả` là nhãn theo cán bộ, không phải trạng thái.
- Phiếu trình tích `Đóng dấu cơ quan`: Lãnh đạo cấp cuối Ký duyệt thì trạng thái `Chờ duyệt` của Loại trình giữ nguyên tới khi Văn thư xử lý (dòng phụ `[Loại trình] - Chờ Văn thư ban hành`); Văn thư `Đóng dấu, ban hành` cho kết quả như cấp cuối Ký duyệt (bước 29); Văn thư `Trả lại` cho kết quả như Từ chối (bước 30).
- Đình chỉ luôn áp dụng cho cả hồ sơ và chỉ đơn vị tạo Hội đồng thực hiện. Hệ thống không cho đình chỉ riêng một phần cán bộ tại Bước 2 hoặc Bước 3. Đình chỉ chỉ thực hiện khi chưa có Quyết định hoàn trả nào của hồ sơ được ban hành.
- Khi Quyết định đình chỉ cả hồ sơ trình tại Bước 3 được ban hành, mọi phần đơn vị của hồ sơ hiển thị `Đình chỉ hoàn trả` và không ban hành Quyết định hoàn trả.
- Ký ngoài tại giai đoạn `Bước 3: Ban hành QĐ` của màn chi tiết hồ sơ hoàn trả (bước 12 bảng 8.2): ban hành thẳng, không qua bước 13 - 14; hồ sơ chuyển giai đoạn `Bước 4: Thu tiền hoàn trả` (`Chờ ban hành QĐ hoàn trả` → `Thu tiền hoàn trả`).

### 8.2. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="10">Bước 1 - Thành lập Hội đồng</td>
      <td style="text-align: center;">1</td>
      <td>Lập hồ sơ hoàn trả</td>
      <td>-</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td>Lập hồ sơ hoàn trả mới (chọn vụ việc)</td>
      <td>Không có</td>
      <td>Hồ sơ chưa thành lập Hội đồng (<code>Chờ xử lý</code>)</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Xóa hồ sơ</td>
      <td>-</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Xóa</code></td>
      <td>Hồ sơ chưa thành lập Hội đồng</td>
      <td>Không có (hồ sơ bị xóa)</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">3</td>
      <td rowspan="4">Trình QĐ thành lập Hội đồng</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Cập nhật</code> &gt; Trình ký QĐ thành lập Hội đồng</td>
      <td>Hồ sơ chưa thành lập Hội đồng</td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thành lập hội đồng</code></td>
    </tr>
    <tr>
      <td><code>Cập nhật</code> &gt; Trình ký lại</td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thành lập hội đồng</code></td>
    </tr>
    <tr>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td rowspan="2">Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Cập nhật</code> &gt; <code>Ban hành văn bản</code></td>
      <td>Hồ sơ chưa thành lập Hội đồng</td>
      <td><code>Họp hội đồng</code></td>
      <td>Bước 7, 11: Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Lưu ý kiến hội đồng</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Cập nhật</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Họp hội đồng</code></td>
      <td>Bước 7, 11: Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Lưu ý kiến hội đồng</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">4</td>
      <td>Ký duyệt cấp trung gian</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>Thành lập hội đồng</code></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">5</td>
      <td rowspan="2">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Họp hội đồng</code></td>
      <td>Bước 7, 11: Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Lưu ý kiến hội đồng</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 29, 30: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>Thành lập hội đồng - Chờ Văn thư ban hành</code>; văn bản chuyển tab <code>Chờ xử lý</code> của Văn thư của Đơn vị ban hành</td>
    </tr>
    <tr>
      <td style="text-align: center;">6</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 3, 7, 10, 12: Trình QĐ thành lập Hội đồng / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình ký lại / Trình QĐ hoàn trả</td>
      <td>Dòng phụ Loại trình <code>Thành lập hội đồng</code></td>
    </tr>
    <tr>
      <td rowspan="8">Bước 1 - 2 - Đình chỉ cả hồ sơ</td>
      <td rowspan="4" style="text-align: center;">7</td>
      <td rowspan="4">Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="3"><b style="color:#dc2626">Trường hợp 1:</b> Đình chỉ cả hồ sơ, Ký số trên hệ thống</td>
      <td rowspan="3">Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Đình chỉ</code> (thanh nút chân trang) &gt; Trình ký</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ đình chỉ</code></td>
    </tr>
    <tr>
      <td><code>Đình chỉ</code> (thanh nút chân trang) &gt; Trình ký</td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ đình chỉ</code></td>
    </tr>
    <tr>
      <td><code>Đình chỉ</code> (thanh nút chân trang) &gt; Trình ký</td>
      <td><code>Họp hội đồng</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ đình chỉ</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Đình chỉ cả hồ sơ, Ký ngoài</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Đình chỉ</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ duyệt</code> / <code>Bị trả lại</code> (Loại trình <code>Thành lập hội đồng</code>), <code>Họp hội đồng</code></td>
      <td><code>Đình chỉ xem xét hoàn trả</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">8</td>
      <td rowspan="2">Ký duyệt cấp cuối QĐ đình chỉ</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Đình chỉ cả hồ sơ, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đình chỉ xem xét hoàn trả</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Đình chỉ cả hồ sơ, phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 29, 30: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>QĐ đình chỉ - Chờ Văn thư ban hành</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">9</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 3, 7, 10, 12: Trình QĐ thành lập Hội đồng / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình ký lại / Trình QĐ hoàn trả</td>
      <td>Dòng phụ Loại trình <code>QĐ đình chỉ</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">10</td>
      <td>Trình ký lại</td>
      <td>-</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Trình ký</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ đình chỉ</code></td>
    </tr>
    <tr>
      <td rowspan="2">Bước 2 - Ý kiến Hội đồng</td>
      <td rowspan="2" style="text-align: center;">11</td>
      <td rowspan="2">Lưu ý kiến hội đồng</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Còn người thi hành công vụ gây thiệt hại phải hoàn trả</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu ý kiến hội đồng</code></td>
      <td><code>Họp hội đồng</code></td>
      <td>Cán bộ, phần đơn vị <code>Chờ ban hành QĐ hoàn trả</code>; cán bộ có Mức độ lỗi <code>Không có lỗi</code>: <code>Không xem xét TNHT</code></td>
      <td>Bước 12, 16: Trình QĐ hoàn trả / Đình chỉ cả hồ sơ tại Bước 3</td>
      <td>Cán bộ <code>Không xem xét TNHT</code> không được đưa vào phần đơn vị và Quyết định hoàn trả, và được tính là cán bộ đã kết thúc. Lĩnh vực tố tụng hình sự: cơ quan ban hành khác đơn vị tạo Hội đồng chưa có tài khoản cán bộ <code>Đang hoạt động</code> không thuộc Nhóm Lãnh đạo thì không cho lưu.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Không xác định được người thi hành công vụ gây thiệt hại, hoặc không còn người phải hoàn trả</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu ý kiến hội đồng</code></td>
      <td><code>Họp hội đồng</code></td>
      <td><code>Chờ chấm dứt</code></td>
      <td>Bước 25: Trình QĐ chấm dứt (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>, chế độ chấm dứt)</td>
      <td>Không còn người phải hoàn trả khi mọi cán bộ đều <code>Đã chết</code> hoặc có Mức độ lỗi <code>Không có lỗi</code>. Hồ sơ không chia phần đơn vị và không mở khóa Bước 3.</td>
    </tr>
    <tr>
      <td rowspan="18">Bước 3 - Quyết định hoàn trả</td>
      <td rowspan="4" style="text-align: center;">12</td>
      <td rowspan="4">Trình QĐ hoàn trả</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ đơn vị ban hành QĐ hoàn trả</td>
      <td><code>Cập nhật</code> &gt; Trình ký QĐ hoàn trả</td>
      <td><code>Chờ ban hành QĐ hoàn trả</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ hoàn trả</code></td>
    </tr>
    <tr>
      <td><code>Cập nhật</code> &gt; Trình ký lại</td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ hoàn trả</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài, ý kiến Hội đồng không giảm, không miễn hoặc <code>Giảm mức hoàn trả</code></td>
      <td>Cán bộ đơn vị ban hành QĐ hoàn trả</td>
      <td><code>Cập nhật</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ ban hành QĐ hoàn trả</code> / <code>Bị trả lại</code> (Loại trình <code>QĐ hoàn trả</code>)</td>
      <td>Cán bộ <code>Thu tiền hoàn trả</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Ký ngoài, ý kiến Hội đồng <code>Miễn hoàn trả</code></td>
      <td>Cán bộ đơn vị ban hành QĐ hoàn trả</td>
      <td><code>Cập nhật</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ ban hành QĐ hoàn trả</code> / <code>Bị trả lại</code> (Loại trình <code>QĐ hoàn trả</code>)</td>
      <td>Cán bộ <code>Miễn hoàn trả</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">13</td>
      <td>Ký duyệt cấp trung gian</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6, 7, 8, 9, 13, 14, 15: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối / Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ hoàn trả</code></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">14</td>
      <td rowspan="4">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Không giảm, không miễn hoặc <code>Giảm mức hoàn trả</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Cán bộ <code>Thu tiền hoàn trả</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> <code>Miễn hoàn trả</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Cán bộ <code>Miễn hoàn trả</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Cán bộ có <code>Trạng thái người thi hành công vụ gây thiệt hại</code> là <code>Đã chết</code>, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Cán bộ <code>Chấm dứt hoàn trả</code></td>
      <td>Kết thúc</td>
      <td>Cán bộ không phải thu tiền hoàn trả. Áp dụng cả khi Quyết định hoàn trả được ban hành Ký ngoài tại bước 12.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 29, 30: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>QĐ hoàn trả - Chờ Văn thư ban hành</code>; Văn thư của Đơn vị ban hành Quyết định hoàn trả xử lý</td>
    </tr>
    <tr>
      <td style="text-align: center;">15</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 3, 7, 10, 12: Trình QĐ thành lập Hội đồng / Trình QĐ đình chỉ (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>) / Trình ký lại / Trình QĐ hoàn trả</td>
      <td>Dòng phụ Loại trình <code>QĐ hoàn trả</code></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">16</td>
      <td rowspan="3">Đình chỉ cả hồ sơ tại Bước 3 (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>)</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống; chưa có QĐ hoàn trả nào của hồ sơ được ban hành và không có Quyết định nào đang <code>Chờ duyệt</code></td>
      <td rowspan="2">Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Đình chỉ</code> (thanh nút chân trang Bước 3) &gt; Trình ký</td>
      <td>Phần đơn vị <code>Chờ ban hành QĐ hoàn trả</code></td>
      <td>Mọi cán bộ chưa kết thúc: [Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>Bước 17, 18, 19: Ký duyệt cấp trung gian QĐ đình chỉ / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối</td>
      <td>Mỗi lần đình chỉ có 01 Quyết định cho toàn bộ cán bộ chưa kết thúc ở mọi phần đơn vị. Trong thời gian trình, Hệ thống ẩn <code>Trình ký QĐ hoàn trả</code> ở mọi phần đơn vị.</td>
    </tr>
    <tr>
      <td><code>Đình chỉ</code> (thanh nút chân trang Bước 3) &gt; Trình ký</td>
      <td>Phần đơn vị <code>Bị trả lại</code> (Loại trình <code>QĐ hoàn trả</code>)</td>
      <td>Mọi cán bộ chưa kết thúc: [Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>Bước 17, 18, 19: Ký duyệt cấp trung gian QĐ đình chỉ / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối</td>
      <td>Phần đơn vị giữ <code>Bị trả lại</code> (Loại trình <code>QĐ hoàn trả</code>).</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài, cùng điều kiện TH1</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Đình chỉ</code> (thanh nút chân trang Bước 3) &gt; <code>Ban hành văn bản</code></td>
      <td>Phần đơn vị <code>Chờ ban hành QĐ hoàn trả</code> / <code>Bị trả lại</code> (Loại trình <code>QĐ hoàn trả</code>)</td>
      <td>Mọi cán bộ chưa kết thúc và mọi phần đơn vị <code>Đình chỉ hoàn trả</code>; hồ sơ <code>Đình chỉ xem xét hoàn trả</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">17</td>
      <td>Ký duyệt cấp trung gian QĐ đình chỉ</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành, trước cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td>[Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>[Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>Bước 17, 18, 19: Ký duyệt cấp trung gian QĐ đình chỉ / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối</td>
      <td>Quyết định chuyển Lãnh đạo cấp tiếp theo cán bộ đã chọn khi trình. Các cán bộ giữ dòng phụ <code>Chờ duyệt (QĐ đình chỉ)</code>.</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">18</td>
      <td rowspan="2">Ký duyệt cấp cuối QĐ đình chỉ</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối cán bộ đã chọn khi trình</td>
      <td><code>Ký duyệt</code></td>
      <td>[Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>Mọi cán bộ chưa kết thúc và mọi phần đơn vị <code>Đình chỉ hoàn trả</code>; hồ sơ <code>Đình chỉ xem xét hoàn trả</code></td>
      <td>Kết thúc</td>
      <td>Vì chưa có Quyết định hoàn trả nên không phát sinh số tiền đã nộp và không xử lý trả lại tiền.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối cán bộ đã chọn khi trình</td>
      <td><code>Ký duyệt</code></td>
      <td>[Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>[Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>Bước 29, 30: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Quyết định đình chỉ chờ Văn thư ban hành (<code>QĐ đình chỉ - Chờ Văn thư ban hành</code>)</td>
    </tr>
    <tr>
      <td style="text-align: center;">19</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td>[Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>[Trạng thái] - <code>Bị trả lại</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>Bước 20: Trình ký lại QĐ đình chỉ</td>
      <td>Trạng thái chung của hồ sơ là <code>Chờ xử lý</code>.</td>
    </tr>
    <tr>
      <td style="text-align: center;">20</td>
      <td>Trình ký lại QĐ đình chỉ</td>
      <td>-</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Trình ký</code> tại khối <code>Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - cả hồ sơ (Mẫu 39/BTNN)</code> đầu Bước 3</td>
      <td>[Trạng thái] - <code>Bị trả lại</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>[Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>Bước 17, 18, 19: Ký duyệt cấp trung gian QĐ đình chỉ / Ký duyệt cấp cuối QĐ đình chỉ / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="11">Bước 4 - Thu tiền hoàn trả</td>
      <td rowspan="2" style="text-align: center;">21</td>
      <td rowspan="2">Ghi nhận nộp tiền</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Còn phải thu sau khi nộp lớn hơn 0</td>
      <td>Cơ quan trả lương / Đơn vị tạo Hội đồng / Sở Tư pháp, Cục</td>
      <td><code>Ghi nhận nộp tiền</code></td>
      <td><code>Thu tiền hoàn trả</code></td>
      <td><code>Thu tiền hoàn trả</code></td>
      <td>Bước 21, 22: Ghi nhận nộp tiền / Trình QĐ miễn / giảm mức hoàn trả bổ sung</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Còn phải thu sau khi nộp bằng 0</td>
      <td>Cơ quan trả lương / Đơn vị tạo Hội đồng / Sở Tư pháp, Cục</td>
      <td><code>Ghi nhận nộp tiền</code></td>
      <td><code>Thu tiền hoàn trả</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">22</td>
      <td rowspan="4">Trình QĐ miễn / giảm mức hoàn trả bổ sung</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ đơn vị ban hành QĐ hoàn trả</td>
      <td><code>Miễn hoàn trả</code> / <code>Giảm mức hoàn trả</code> &gt; Trình ký</td>
      <td><code>Thu tiền hoàn trả</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code> (Loại trình <code>QĐ miễn hoàn trả</code> / <code>QĐ giảm mức hoàn trả</code>)</td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td>Trình ký lại</td>
      <td><code>Thu tiền hoàn trả</code> - <code>Bị trả lại</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code></td>
      <td>Bước 23, 24: Ký duyệt cấp cuối / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài, QĐ miễn bổ sung</td>
      <td>Cán bộ đơn vị ban hành QĐ hoàn trả</td>
      <td><code>Miễn hoàn trả</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Thu tiền hoàn trả</code></td>
      <td><code>Miễn hoàn trả</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Ký ngoài, QĐ giảm bổ sung</td>
      <td>Cán bộ đơn vị ban hành QĐ hoàn trả</td>
      <td><code>Giảm mức hoàn trả</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Thu tiền hoàn trả</code></td>
      <td>Sau giảm lớn hơn đã nộp: <code>Thu tiền hoàn trả</code>; bằng đã nộp: <code>Hoàn thành</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">23</td>
      <td rowspan="4">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> QĐ miễn hoàn trả, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code></td>
      <td><code>Miễn hoàn trả</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> QĐ giảm, số tiền sau giảm lớn hơn đã nộp, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code></td>
      <td><code>Thu tiền hoàn trả</code></td>
      <td>Bước 21, 22: Ghi nhận nộp tiền / Trình QĐ miễn / giảm mức hoàn trả bổ sung</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> QĐ giảm, số tiền sau giảm bằng đã nộp, phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code></td>
      <td>Bước 29, 30: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>[Loại trình] - Chờ Văn thư ban hành</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">24</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Bị trả lại</code></td>
      <td>Bước 22: Trình QĐ miễn / giảm mức hoàn trả bổ sung</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="7">Bước 2 - Chấm dứt việc xem xét hoàn trả</td>
      <td rowspan="3" style="text-align: center;">25</td>
      <td rowspan="3">Trình QĐ chấm dứt (<a href="../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-39">Mẫu 39/BTNN - Quyết định đình chỉ việc xem xét trách nhiệm hoàn trả - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước</a>, chế độ chấm dứt)</td>
      <td rowspan="2"><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td rowspan="2">Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Trình ký QĐ chấm dứt</code> (thanh nút chân trang) &gt; Trình ký</td>
      <td><code>Chờ chấm dứt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 26, 27, 28: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ chấm dứt</code></td>
    </tr>
    <tr>
      <td><code>Trình ký QĐ chấm dứt</code> (thanh nút chân trang) &gt; Trình ký</td>
      <td><code>Bị trả lại</code> (Loại trình <code>QĐ chấm dứt</code>)</td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 26, 27, 28: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ chấm dứt</code>. Popup điền sẵn dữ liệu của lần trình gần nhất.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ đơn vị tạo Hội đồng</td>
      <td><code>Trình ký QĐ chấm dứt</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Chờ chấm dứt</code> / <code>Bị trả lại</code> (Loại trình <code>QĐ chấm dứt</code>)</td>
      <td><code>Chấm dứt hoàn trả</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">26</td>
      <td>Ký duyệt cấp trung gian</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 26, 27, 28: Ký duyệt cấp trung gian / Ký duyệt cấp cuối / Từ chối</td>
      <td>Dòng phụ Loại trình <code>QĐ chấm dứt</code></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">27</td>
      <td rowspan="2">Ký duyệt cấp cuối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phiếu trình không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chấm dứt hoàn trả</code></td>
      <td>Kết thúc</td>
      <td>Số, ký hiệu và Ngày văn bản của Quyết định chấm dứt theo khối Thông tin ban hành văn bản, không bắt buộc. Phiếu trình tích <code>Đóng dấu cơ quan</code>: Văn thư nhận Số, Ngày cán bộ đã nhập, được sửa hoặc nhập thêm khi Đóng dấu, ban hành; hồ sơ chuyển trạng thái tại thời điểm ban hành.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Phiếu trình tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo cấp cuối</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 29, 30: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Dòng phụ <code>QĐ chấm dứt - Chờ Văn thư ban hành</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">28</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Lãnh đạo được giao ở cấp hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 25: Trình QĐ chấm dứt</td>
      <td>Dòng phụ Loại trình <code>QĐ chấm dứt</code></td>
    </tr>
    <tr>
      <td rowspan="7">Văn thư ban hành (mọi Loại trình; phiếu trình tích <code>Đóng dấu cơ quan</code>)</td>
      <td rowspan="6" style="text-align: center;">29</td>
      <td rowspan="6">Văn thư đóng dấu, ban hành</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Loại trình <code>Thành lập hội đồng</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Họp hội đồng</code></td>
      <td>Bước 7, 11: Trình QĐ đình chỉ (Mẫu 39/BTNN) / Lưu ý kiến hội đồng</td>
      <td>Số, Ngày quyết định thành lập Hội đồng theo giá trị Văn thư lưu khi ban hành</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Loại trình <code>QĐ đình chỉ</code> trình tại Bước 1, Bước 2</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Đình chỉ xem xét hoàn trả</code></td>
      <td>Kết thúc</td>
      <td>Như bước 8</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Loại trình <code>QĐ hoàn trả</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td>Cán bộ <code>Thu tiền hoàn trả</code> / <code>Miễn hoàn trả</code> / <code>Chấm dứt hoàn trả</code> theo bước 14, Trường hợp 1 - 3</td>
      <td>Như bước 14</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Loại trình <code>QĐ đình chỉ</code> trình tại Bước 3</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td>[Trạng thái] - <code>Chờ duyệt</code> (Loại trình <code>QĐ đình chỉ</code>)</td>
      <td>Mọi cán bộ chưa kết thúc và mọi phần đơn vị <code>Đình chỉ hoàn trả</code>; hồ sơ <code>Đình chỉ xem xét hoàn trả</code></td>
      <td>Kết thúc</td>
      <td>Như bước 18</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 5:</b> Loại trình <code>QĐ miễn hoàn trả</code> / <code>QĐ giảm mức hoàn trả</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Thu tiền hoàn trả</code> - <code>Chờ duyệt</code></td>
      <td><code>Miễn hoàn trả</code> / <code>Thu tiền hoàn trả</code> / <code>Hoàn thành</code> theo bước 23, Trường hợp 1 - 3</td>
      <td>Như bước 23</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 6:</b> Loại trình <code>QĐ chấm dứt</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code></td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Chấm dứt hoàn trả</code></td>
      <td>Kết thúc</td>
      <td>Số, ký hiệu, Ngày của Quyết định chấm dứt theo giá trị Văn thư lưu khi ban hành</td>
    </tr>
    <tr>
      <td style="text-align: center;">30</td>
      <td>Văn thư trả lại</td>
      <td>Phiếu trình tích <code>Đóng dấu cơ quan</code> (mọi Loại trình)</td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Trả lại</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> của Loại trình (chờ Văn thư ban hành)</td>
      <td><code>Bị trả lại</code> của Loại trình, như Từ chối (bước 6, 9, 15, 19, 24, 28)</td>
      <td>Như Từ chối theo Loại trình: bước 3, 7, 10, 12, 20, 22, 25</td>
      <td>Bắt buộc <code>Lý do trả lại</code>; <code>Người trả lại</code> là Văn thư; trình lại từ cấp 1</td>
    </tr>
  </tbody>
</table>

- SRS: [Bảng trạng thái hồ sơ hoàn trả - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#ht-trang-thai), [Bảng thao tác theo trạng thái - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#ht-thao-tac-trang-thai), [Chức năng Đình chỉ - MH04 - Màn hình Cập nhật hồ sơ hoàn trả - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#ht-dinh-chi), [Ma trận chuyển trạng thái - Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md#ht-ma-tran-chuyen-trang-thai).

## 9. Theo dõi vụ việc tại Tòa án

### 9.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Kết thúc |
| :--- | :--- | :--- |
| `Đã thụ lý` | Tòa án đã thụ lý; mặc định khi thêm mới | Không |
| `Đang giải quyết` | Tòa án đang giải quyết | Không |
| `Đã có bản án/QĐ` | Bản án / Quyết định có hiệu lực; tạo bản ghi Chi trả `Chờ thông báo chi trả` | Có |
| `Trả lại đơn khởi kiện` | Tòa án trả lại đơn; không đếm trong báo cáo thống kê | Có |

- Không có tab `Chờ xử lý` / `Đã xử lý`.

### 9.2. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="13"><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md">Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td rowspan="2" style="text-align: center;">1</td>
      <td rowspan="2">Thêm mới vụ việc</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Giữ trạng thái mặc định</td>
      <td>Cán bộ Cơ quan giải quyết bồi thường</td>
      <td><code>Thêm mới</code> &gt; <code>Lưu thông tin</code></td>
      <td>Không có</td>
      <td><code>Đã thụ lý</code></td>
      <td>Bước 2, 3, 4: Cập nhật trạng thái chưa kết thúc / Cập nhật có Bản án / Quyết định / Cập nhật trả lại đơn</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Chọn trạng thái khác</td>
      <td>Cán bộ Cơ quan giải quyết bồi thường</td>
      <td><code>Thêm mới</code> &gt; <code>Lưu thông tin</code></td>
      <td>Không có</td>
      <td><code>Đang giải quyết</code> / <code>Đã có bản án/QĐ</code> / <code>Trả lại đơn khởi kiện</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">2</td>
      <td rowspan="2">Cập nhật trạng thái chưa kết thúc</td>
      <td rowspan="2">-</td>
      <td rowspan="2">Cán bộ Cơ quan giải quyết bồi thường</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu thông tin</code></td>
      <td><code>Đã thụ lý</code></td>
      <td><code>Đang giải quyết</code></td>
      <td>Bước 2, 3, 4: Cập nhật trạng thái chưa kết thúc / Cập nhật có Bản án / Quyết định / Cập nhật trả lại đơn</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Cập nhật</code> &gt; <code>Lưu thông tin</code></td>
      <td><code>Đang giải quyết</code></td>
      <td><code>Đã thụ lý</code></td>
      <td>Bước 2, 3, 4: Cập nhật trạng thái chưa kết thúc / Cập nhật có Bản án / Quyết định / Cập nhật trả lại đơn</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">3</td>
      <td rowspan="2">Cập nhật có Bản án / Quyết định</td>
      <td rowspan="2">Bắt buộc Số, Ngày Bản án/QĐ có hiệu lực; popup xác nhận</td>
      <td rowspan="2">Cán bộ Cơ quan giải quyết bồi thường</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu thông tin</code></td>
      <td><code>Đã thụ lý</code></td>
      <td><code>Đã có bản án/QĐ</code></td>
      <td>Bước 7: Thao tác trên vụ việc có Bản án / Quyết định</td>
      <td>Tạo bản ghi Chi trả <code>Chờ thông báo chi trả</code></td>
    </tr>
    <tr>
      <td><code>Cập nhật</code> &gt; <code>Lưu thông tin</code></td>
      <td><code>Đang giải quyết</code></td>
      <td><code>Đã có bản án/QĐ</code></td>
      <td>Bước 7: Thao tác trên vụ việc có Bản án / Quyết định</td>
      <td>Tạo bản ghi Chi trả <code>Chờ thông báo chi trả</code></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">4</td>
      <td rowspan="2">Cập nhật trả lại đơn</td>
      <td rowspan="2">-</td>
      <td rowspan="2">Cán bộ Cơ quan giải quyết bồi thường</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu thông tin</code></td>
      <td><code>Đã thụ lý</code></td>
      <td><code>Trả lại đơn khởi kiện</code></td>
      <td>Bước 5: Cập nhật vụ việc đã trả lại đơn</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Cập nhật</code> &gt; <code>Lưu thông tin</code></td>
      <td><code>Đang giải quyết</code></td>
      <td><code>Trả lại đơn khởi kiện</code></td>
      <td>Bước 5: Cập nhật vụ việc đã trả lại đơn</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">5</td>
      <td>Cập nhật vụ việc đã trả lại đơn</td>
      <td>Không đổi được Trạng thái</td>
      <td>Cán bộ Cơ quan giải quyết bồi thường</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu thông tin</code></td>
      <td><code>Trả lại đơn khởi kiện</code></td>
      <td><code>Trả lại đơn khởi kiện</code></td>
      <td>Bước 6: Xóa vụ việc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">6</td>
      <td rowspan="3">Xóa vụ việc</td>
      <td rowspan="3">Xử lý theo trạng thái bản ghi kinh phí</td>
      <td rowspan="3">Cán bộ Cơ quan giải quyết bồi thường</td>
      <td><code>Xóa</code></td>
      <td><code>Đã thụ lý</code></td>
      <td>Không có (vụ việc bị xóa)</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Xóa</code></td>
      <td><code>Đang giải quyết</code></td>
      <td>Không có (vụ việc bị xóa)</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Xóa</code></td>
      <td><code>Trả lại đơn khởi kiện</code></td>
      <td>Không có (vụ việc bị xóa)</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">7</td>
      <td>Thao tác trên vụ việc có Bản án / Quyết định</td>
      <td>-</td>
      <td>Cán bộ Cơ quan giải quyết bồi thường</td>
      <td><code>Cập nhật</code>, <code>Xóa</code> (không cho phép)</td>
      <td><code>Đã có bản án/QĐ</code></td>
      <td><code>Đã có bản án/QĐ</code></td>
      <td>Bước 7: Thao tác trên vụ việc có Bản án / Quyết định</td>
      <td></td>
    </tr>
  </tbody>
</table>

- SRS: [Trạng thái - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-trang-thai), [Chức năng Lưu thông tin - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-luu).

## 10. Báo cáo công tác BTNN

- Viết theo SRS [Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md) và SRS [Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md) sửa ngày 06/11/2026 (QDDA_018, QDDA_020).
- Có 02 hình thức ký: `Ký số trên hệ thống` và `Ký ngoài (Ban hành trực tiếp)`. Với `Ký ngoài`, Cán bộ tải lên 04 tệp PDF đã ký và báo cáo chuyển `Đã gửi BTP` ngay, không qua `Chờ duyệt` (từ ngày 07/12/2026).
- Đơn vị gửi báo cáo là Ủy ban nhân dân tỉnh, do Cán bộ Sở Tư pháp lập, hoặc Bộ, cơ quan ngang Bộ, Tòa án nhân dân tối cao, Viện kiểm sát nhân dân tối cao, do Cán bộ của cơ quan đó lập (từ ngày 07/12/2026). Luồng ký có 03 cấp: Lãnh đạo Phòng ký nháy ở Cấp 1, Lãnh đạo Sở ký nháy ở Cấp 2, Lãnh đạo UBND tỉnh ký số ở Cấp 3. Trong mục này, «Báo cáo Sở» là báo cáo của Ủy ban nhân dân tỉnh do Sở Tư pháp lập.
- Từ ngày 15/12/2026, Bộ Tư pháp rà soát báo cáo đã gửi: cán bộ chủ trì kết luận `Đạt`, hoặc lập văn bản yêu cầu hiệu chỉnh (tải tệp lên, trình ký chung hoặc `Ký ngoài`). Khi văn bản được ban hành, báo cáo Sở chuyển `Yêu cầu hiệu chỉnh` (bước 11 đến 13 và mục 10.3), theo [Quy tắc 15 - Rà soát và yêu cầu hiệu chỉnh báo cáo của đơn vị - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-yeu-cau-hieu-chinh) và [Yêu cầu hiệu chỉnh của Bộ Tư pháp - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-yeu-cau-hieu-chinh). Bộ Tư pháp phân công từng báo cáo đã gửi xuống các cấp, tới cán bộ chủ trì rà soát, theo [Quy tắc 11 - Xử lý báo cáo của đơn vị tại Bộ Tư pháp - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-xu-ly) và [Quy tắc 12 - Phân công và thu hồi - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-phan-cong). Việc phân công và rà soát có trạng thái xử lý riêng tại Bộ Tư pháp (mục 10.3); chỉ việc ban hành văn bản yêu cầu hiệu chỉnh đổi trạng thái của báo cáo Sở. Báo cáo của Sở không có trạng thái `Đang phân công`. Trạng thái `Bị trả lại` của báo cáo Sở chỉ phát sinh khi Lãnh đạo trong luồng ký của đơn vị (Lãnh đạo Phòng, Lãnh đạo Sở hoặc Lãnh đạo UBND tỉnh) từ chối, hoặc khi Văn thư trả lại tại bước Văn thư ban hành.
- Cán bộ tích `Đóng dấu cơ quan` (chọn `Đơn vị ban hành`) khi Gửi phê duyệt: Lãnh đạo UBND tỉnh ký duyệt ở cấp cuối thì báo cáo giữ `Chờ duyệt`, Văn thư của Đơn vị ban hành đóng dấu bộ 04 biểu mẫu (nguồn `Tải lên từ máy`: 01 tệp PDF) rồi báo cáo mới chuyển `Đã gửi BTP`. Báo cáo không có `Số, ký hiệu văn bản`, `Ngày văn bản`.
- Báo cáo tổng hợp của Bộ Tư pháp không trình ký và không có trạng thái. Danh sách báo cáo tổng hợp chỉ ghi tình trạng `Đã lập` hoặc `Chưa lập` của từng kỳ, nên bảng dưới không có dòng chuyển trạng thái cho báo cáo này.

### 10.1. Danh sách trạng thái

| Đối tượng | Trạng thái | Ý nghĩa ngắn | Tab hiển thị |
| :--- | :--- | :--- | :--- |
| Báo cáo Sở | `Chờ nhập liệu` | Cán bộ đã tạo báo cáo nhưng chưa gửi phê duyệt. Lãnh đạo Phòng, Lãnh đạo Sở và Lãnh đạo UBND tỉnh không thấy báo cáo ở trạng thái này. | Cán bộ: `Chờ xử lý` |
| Báo cáo Sở | `Chờ duyệt` | Cán bộ đã gửi phê duyệt và báo cáo đang chờ Lãnh đạo ở cấp hiện hành. Dòng phụ ghi `Người duyệt: [Họ tên] - [Chức danh]`. Báo cáo `Đã gửi BTP` được trình phê duyệt lại cũng ở trạng thái này và được tính là chưa gửi Bộ Tư pháp. Cán bộ tích `Đóng dấu cơ quan` và Lãnh đạo UBND tỉnh đã ký duyệt ở cấp cuối: báo cáo giữ trạng thái này, dòng phụ `Báo cáo công tác BTNN - Chờ Văn thư ban hành`, tới khi Văn thư xử lý. | Cán bộ: `Đã xử lý`; Lãnh đạo được chọn ở cấp hiện hành: `Chờ xử lý`; chờ Văn thư: Văn thư của Đơn vị ban hành `Chờ xử lý` tại `Ban hành văn bản` |
| Báo cáo Sở | `Bị trả lại` | Khi Lãnh đạo ở bất kỳ cấp nào từ chối, kể cả Lãnh đạo cấp cuối, hoặc Văn thư trả lại (dòng phụ `Văn thư trả lại: [Họ tên]`), Hệ thống trả báo cáo cho Cán bộ đã trình. Hệ thống không chuyển báo cáo về Lãnh đạo ở cấp liền dưới. Ví dụ, khi Lãnh đạo UBND tỉnh ở Cấp 3 từ chối, báo cáo được trả thẳng cho Cán bộ, không qua Lãnh đạo Sở ở Cấp 2. | Cán bộ: `Chờ xử lý`; Lãnh đạo có liên quan: `Đã xử lý` |
| Báo cáo Sở | `Yêu cầu hiệu chỉnh` | Bộ Tư pháp đã ban hành văn bản yêu cầu hiệu chỉnh. Báo cáo giao cho Cán bộ đã trình lần gần nhất (dòng phụ `Cán bộ xử lý: [Họ tên]`), hoặc chờ phân công tại một đơn vị (dòng phụ `Đơn vị đang phân công: [Tên đơn vị]`). Báo cáo được tính là chưa gửi Bộ Tư pháp. | Cán bộ chủ trì và người đang được giao phân công: `Chờ xử lý`; Cán bộ khác, Lãnh đạo thuộc Nhóm Lãnh đạo của đơn vị: `Đã xử lý` |
| Báo cáo Sở | `Đã gửi BTP` | Lãnh đạo UBND tỉnh đã ký số ở Cấp 3 (cấp cuối), Văn thư đã đóng dấu, ban hành khi Cán bộ tích `Đóng dấu cơ quan`, và Hệ thống lưu bản đã ký. Cán bộ Sở Tư pháp vẫn được sửa số liệu theo bước 7, 8. | Cán bộ, Lãnh đạo Phòng, Lãnh đạo Sở và Lãnh đạo UBND tỉnh: `Đã xử lý` |

### 10.2. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="12">Báo cáo của đơn vị gửi báo cáo (Sở Tư pháp hoặc cơ quan trung ương lập)</td>
      <td style="text-align: center;">1</td>
      <td>Tạo báo cáo</td>
      <td>-</td>
      <td>Cán bộ Sở Tư pháp</td>
      <td><code>Tạo báo cáo</code> (Năm, Loại kỳ)</td>
      <td>Không có</td>
      <td><code>Chờ nhập liệu</code></td>
      <td>Bước 2, 3: Cập nhật báo cáo / Gửi phê duyệt</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">2</td>
      <td rowspan="2">Cập nhật báo cáo</td>
      <td rowspan="2">-</td>
      <td rowspan="2">Cán bộ Sở Tư pháp</td>
      <td><code>Cập nhật</code></td>
      <td><code>Chờ nhập liệu</code></td>
      <td><code>Chờ nhập liệu</code></td>
      <td>Bước 2, 3: Cập nhật báo cáo / Gửi phê duyệt</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Cập nhật</code></td>
      <td><code>Bị trả lại</code> (Lãnh đạo cấp 1 đã Từ chối hoặc Văn thư đã trả lại)</td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 2, 3: Cập nhật báo cáo / Gửi phê duyệt</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">3</td>
      <td rowspan="2">Gửi phê duyệt</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Trình lần đầu</td>
      <td>Cán bộ Sở Tư pháp</td>
      <td><code>Gửi phê duyệt</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-mh04">MH04 - Popup Gửi phê duyệt - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ nhập liệu</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6: Ký duyệt cấp trung gian (ký nháy) / Ký duyệt cấp cuối (ký số) / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Trình lại sau khi Lãnh đạo Từ chối hoặc Văn thư Trả lại</td>
      <td>Cán bộ Sở Tư pháp</td>
      <td><code>Gửi phê duyệt</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-mh04">MH04 - Popup Gửi phê duyệt - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6: Ký duyệt cấp trung gian (ký nháy) / Ký duyệt cấp cuối (ký số) / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">4</td>
      <td rowspan="2">Ký duyệt cấp trung gian (ký nháy)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Báo cáo đang chờ duyệt ở Cấp 1</td>
      <td>Lãnh đạo Phòng được chọn ở Cấp 1</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 6: Ký duyệt cấp trung gian (ký nháy) / Từ chối</td>
      <td>Báo cáo chuyển lên Lãnh đạo Sở ở Cấp 2.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Báo cáo đang chờ duyệt ở Cấp 2</td>
      <td>Lãnh đạo Sở được chọn ở Cấp 2</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 5, 6: Ký duyệt cấp cuối (ký số) / Từ chối</td>
      <td>Báo cáo chuyển lên Lãnh đạo UBND tỉnh ở Cấp 3.</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">5</td>
      <td rowspan="2">Ký duyệt cấp cuối (ký số)</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Cán bộ không tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo UBND tỉnh được chọn ở Cấp 3</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td>Bước 7, 8: Lưu số liệu sau khi gửi / Trình phê duyệt lại</td>
      <td>Hệ thống ký số tại ô ký của Thủ trưởng trên 04 biểu mẫu, lưu bản đã ký và gửi thông báo cho Cán bộ lập báo cáo và Lãnh đạo Sở. Ngày gửi Bộ Tư pháp là ngày Lãnh đạo UBND tỉnh ký số ban hành gần nhất.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Cán bộ tích <code>Đóng dấu cơ quan</code></td>
      <td>Lãnh đạo UBND tỉnh được chọn ở Cấp 3</td>
      <td><code>Ký duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 9, 10: Văn thư đóng dấu, ban hành / Văn thư trả lại</td>
      <td>Hệ thống ký số 04 biểu mẫu chưa có dấu; dòng phụ <code>Báo cáo công tác BTNN - Chờ Văn thư ban hành</code>; chưa gửi Bộ Tư pháp, chưa lưu bản đã ký; Lịch sử <code>Ký duyệt và chuyển Văn thư ban hành</code>.</td>
    </tr>
    <tr>
      <td style="text-align: center;">6</td>
      <td>Từ chối</td>
      <td>Lãnh đạo ở bất kỳ cấp nào Từ chối, kể cả Lãnh đạo cấp cuối</td>
      <td>Lãnh đạo được chọn ở cấp phê duyệt hiện hành</td>
      <td><code>Từ chối</code></td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 2, 3: Cập nhật báo cáo / Gửi phê duyệt</td>
      <td>Hệ thống trả báo cáo cho Cán bộ đã trình, không chuyển về Lãnh đạo ở cấp liền dưới. Cán bộ xem Lý do bị trả lại tại <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-mh03">MH03 - Màn hình Chi tiết / Nhập liệu báo cáo - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a>.</td>
    </tr>
    <tr>
      <td style="text-align: center;">9</td>
      <td>Văn thư đóng dấu, ban hành</td>
      <td>Cán bộ tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Đã gửi BTP</code></td>
      <td>Bước 7, 8: Lưu số liệu sau khi gửi / Trình phê duyệt lại</td>
      <td>Văn thư đóng dấu cả 04 biểu mẫu (nguồn <code>Tải lên từ máy</code>: 01 tệp PDF) trong 01 lần ban hành, không nhập Số, Ngày. Hệ thống lưu bản đã ký, gửi Bộ Tư pháp, gửi thông báo như Trường hợp 1 bước 5; Ngày ban hành là thời điểm Văn thư ban hành; người ký vẫn là Lãnh đạo UBND tỉnh.</td>
    </tr>
    <tr>
      <td style="text-align: center;">10</td>
      <td>Văn thư trả lại</td>
      <td>Cán bộ tích <code>Đóng dấu cơ quan</code></td>
      <td>Văn thư của Đơn vị ban hành</td>
      <td><code>Trả lại</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code> (chờ Văn thư ban hành)</td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 2, 3: Cập nhật báo cáo / Gửi phê duyệt</td>
      <td>Hệ thống trả báo cáo cho Cán bộ đã trình như khi Lãnh đạo Từ chối; dòng phụ <code>Báo cáo công tác BTNN</code>; khối Lý do bị trả lại ghi <code>Người trả lại</code> là Văn thư.</td>
    </tr>
    <tr>
      <td rowspan="3">Sửa báo cáo đã gửi Bộ Tư pháp</td>
      <td style="text-align: center;">7</td>
      <td>Lưu số liệu sau khi gửi</td>
      <td>-</td>
      <td>Cán bộ Sở Tư pháp</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu</code> &gt; xác nhận tại popup cảnh báo</td>
      <td><code>Đã gửi BTP</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td>Bước 7, 8: Lưu số liệu sau khi gửi / Trình phê duyệt lại</td>
      <td>Tệp báo cáo và tài liệu kèm theo giữ bản đã ký. Bộ Tư pháp lấy số liệu mới khi đồng bộ số liệu báo cáo tổng hợp. Hệ thống không gửi thông báo.</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">8</td>
      <td rowspan="2">Trình phê duyệt lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Trình thành công</td>
      <td>Cán bộ Sở Tư pháp</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu và Trình phê duyệt lại</code> &gt; <code>Gửi phê duyệt</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-mh04">MH04 - Popup Gửi phê duyệt - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Đã gửi BTP</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6: Ký duyệt cấp trung gian (ký nháy) / Ký duyệt cấp cuối (ký số) / Từ chối</td>
      <td>Bản đã ký chuyển vào khối <code>Các bản đã ký trước</code> tại <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-mh03">MH03 - Màn hình Chi tiết / Nhập liệu báo cáo - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a>. Tệp báo cáo được lập lại thành bản <code>Dự thảo</code>. Báo cáo đi lại đủ 03 cấp của luồng ký và được tính là chưa gửi Bộ Tư pháp cho tới khi Lãnh đạo UBND tỉnh ký duyệt lại (Cán bộ tích <code>Đóng dấu cơ quan</code>: tới khi Văn thư đóng dấu, ban hành).</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Hủy trình</td>
      <td>Cán bộ Sở Tư pháp</td>
      <td><code>Hủy bỏ</code> hoặc đóng <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-mh04">MH04 - Popup Gửi phê duyệt - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td><code>Đã gửi BTP</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td></td>
      <td>Hệ thống không lưu số liệu đã sửa. Báo cáo giữ bản đã ký như trước khi Cán bộ Click <code>Lưu và Trình phê duyệt lại</code>.</td>
    </tr>
    <tr>
      <td rowspan="2">Ban hành trực tiếp (Ký ngoài)</td>
      <td style="text-align: center;">9</td>
      <td>Ban hành trực tiếp</td>
      <td>Báo cáo đã được ký, đóng dấu ngoài hệ thống</td>
      <td>Cán bộ</td>
      <td><code>Gửi phê duyệt</code> &gt; chọn <code>Ký ngoài (Ban hành trực tiếp)</code> &gt; tải 04 tệp PDF đã ký &gt; <code>Ban hành văn bản</code> &gt; <code>Ban hành</code></td>
      <td><code>Chờ nhập liệu</code> hoặc <code>Bị trả lại</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td>Bước 7, 8: Lưu số liệu sau khi gửi / Trình phê duyệt lại</td>
      <td>Dòng phụ <code>Ban hành trực tiếp (Ký ngoài)</code>. Ngày gửi BTP là lúc ban hành. Bộ Tư pháp tổng hợp theo số liệu trên 04 tab, không theo tệp. Không gửi thông báo. Theo <a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-ky-ngoai">Ký ngoài - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a>.</td>
    </tr>
    <tr>
      <td style="text-align: center;">10</td>
      <td>Trình phê duyệt lại bằng Ký ngoài</td>
      <td>Báo cáo đã gửi được sửa số liệu và ký lại ngoài hệ thống</td>
      <td>Cán bộ</td>
      <td><code>Cập nhật</code> &gt; <code>Lưu và Trình phê duyệt lại</code> &gt; chọn <code>Ký ngoài (Ban hành trực tiếp)</code> &gt; <code>Ban hành văn bản</code> &gt; <code>Ban hành</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td>Bước 7, 8, 10</td>
      <td>Bản đã ký cũ chuyển vào khối <code>Các bản đã ký trước</code>, bản mới là 04 tệp vừa tải lên. Báo cáo không qua <code>Chờ duyệt</code>. Ngày gửi BTP là lúc ban hành lại.</td>
    </tr>
    <tr>
      <td rowspan="4">Yêu cầu hiệu chỉnh của Bộ Tư pháp</td>
      <td style="text-align: center;">11</td>
      <td>Bộ Tư pháp ban hành văn bản yêu cầu hiệu chỉnh</td>
      <td>Cán bộ chủ trì tại Bộ kết luận báo cáo phải hiệu chỉnh; văn bản được ban hành (Lãnh đạo Bộ ký cấp cuối, Văn thư đóng dấu, hoặc <code>Ký ngoài</code>)</td>
      <td>Hệ thống</td>
      <td>Theo mục 10.3, STT 10, 11</td>
      <td><code>Đã gửi BTP</code></td>
      <td><code>Yêu cầu hiệu chỉnh</code></td>
      <td>Bước 12, 13</td>
      <td>Báo cáo giao cho Cán bộ đã trình lần gần nhất. Bộ Tư pháp không lấy số liệu khi tổng hợp. Cán bộ xử lý và người có quyền <code>Phân công</code> của đơn vị nhận thông báo. Không ban hành được khi đơn vị đang trình phê duyệt lại.</td>
    </tr>
    <tr>
      <td style="text-align: center;">12</td>
      <td>Thu hồi, phân công lại tại đơn vị</td>
      <td>Cán bộ chủ trì chưa trình lại</td>
      <td>Người có quyền <code>Thu hồi</code>, <code>Phân công</code> của đơn vị</td>
      <td><code>Thu hồi</code> &gt; <code>Phân công</code> (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-mh08">MH08 - Popup Phân công xử lý báo cáo yêu cầu hiệu chỉnh - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td><code>Yêu cầu hiệu chỉnh</code></td>
      <td><code>Yêu cầu hiệu chỉnh</code></td>
      <td>Bước 13</td>
      <td>Dòng phụ đổi thành <code>Đơn vị đang phân công: [Tên đơn vị]</code> hoặc <code>Cán bộ xử lý: [Họ tên]</code>. Giống phân công, thu hồi của Tiếp nhận hồ sơ.</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">13</td>
      <td rowspan="2">Trình lại báo cáo đã hiệu chỉnh</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Ký số trên hệ thống</td>
      <td>Cán bộ chủ trì của đơn vị</td>
      <td><code>Cập nhật</code> &gt; <code>Gửi phê duyệt</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Yêu cầu hiệu chỉnh</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 6</td>
      <td>Lãnh đạo từ chối thì báo cáo <code>Bị trả lại</code> như thường lệ. Lãnh đạo cấp cuối ký thì báo cáo <code>Đã gửi BTP</code>, bản đã ký trước vào <code>Các bản đã ký trước</code>, và Bộ Tư pháp rà soát lần gửi mới.</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Ký ngoài</td>
      <td>Cán bộ chủ trì của đơn vị</td>
      <td><code>Gửi phê duyệt</code> &gt; chọn <code>Ký ngoài (Ban hành trực tiếp)</code> &gt; <code>Ban hành văn bản</code></td>
      <td><code>Yêu cầu hiệu chỉnh</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td>Bước 7, 8, 10</td>
      <td>Ngày gửi BTP là lúc ban hành lại. Bộ Tư pháp rà soát lần gửi mới.</td>
    </tr>
  </tbody>
</table>

### 10.3. Trạng thái xử lý tại Bộ Tư pháp

Mỗi báo cáo Sở đã gửi Bộ Tư pháp có 01 trạng thái xử lý tại Bộ Tư pháp, tách biệt với trạng thái của báo cáo Sở. Bước này gồm phân công tới cán bộ chủ trì, thu hồi lượt chuyển gần nhất, rà soát và yêu cầu hiệu chỉnh. Từ ngày 15/12/2026 có 07 trạng thái: `Chờ phân công`, `Đang phân công`, `Đã phân công`, `Chờ duyệt`, `Bị trả lại`, `Đạt`, `Yêu cầu hiệu chỉnh`. Phân công theo quyền `Phân công` và đơn vị công tác của tài khoản, không theo Nhóm Lãnh đạo. Văn bản yêu cầu hiệu chỉnh trình ký theo luồng trình ký chung, Loại trình `Yêu cầu hiệu chỉnh báo cáo công tác BTNN`.

| STT | Thao tác hoặc sự kiện | Người thực hiện | Trạng thái trước | Trạng thái sau | Ghi chú |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Lãnh đạo cấp cuối của đơn vị ký số ban hành báo cáo lần đầu | Hệ thống | - | `Chờ phân công` | Báo cáo Sở chuyển `Đã gửi BTP`. Đơn vị gốc của việc phân công là Bộ Tư pháp. |
| 2 | `Phân công` tại [MH09 - Popup Phân công xử lý báo cáo - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-mh09) | Tài khoản có quyền `Phân công` thuộc Bộ Tư pháp hoặc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước (báo cáo `Chờ phân công`), hoặc người được giao tại đơn vị nhận (báo cáo `Đang phân công`) | `Chờ phân công`, `Đang phân công` | `Đang phân công` | Giao 01 đơn vị trực thuộc cấp dưới trực tiếp, chọn thêm Lãnh đạo nhận nếu cần. |
| 3 | `Chuyển chuyên viên phụ trách trực tiếp` tại [MH09 - Popup Phân công xử lý báo cáo - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-mh09) | Như STT 2 | `Chờ phân công`, `Đang phân công` | `Đã phân công` | Giao 01 cán bộ chủ trì, chọn thêm cán bộ phối hợp nếu cần. |
| 4 | Lập báo cáo tổng hợp hoặc `Đồng bộ số liệu từ các đơn vị` | Người có quyền `Lập, Đồng bộ số liệu, Sửa, Lưu báo cáo tổng hợp` | Mọi trạng thái | Giữ nguyên | Ghi Lịch sử xử lý tại Bộ Tư pháp `Đưa vào báo cáo tổng hợp`. Từ ngày 07/12/2026, trạng thái xử lý không còn `Đang tổng hợp`, `Đã tổng hợp`. |
| 5 | Đơn vị Click `Lưu` số liệu sau khi gửi | Cán bộ của đơn vị | Mọi trạng thái | Giữ nguyên | Kể cả báo cáo `Đạt`. Tab con của báo cáo không đổi. |
| 5a | Đơn vị ban hành lại (ký số cấp cuối hoặc `Ký ngoài`) | Lãnh đạo cấp cuối hoặc Cán bộ của đơn vị | `Yêu cầu hiệu chỉnh`, `Đạt` | `Đã phân công` | `Lần gửi` tăng 1. Cán bộ chủ trì cũ rà soát lại, dấu `Chưa rà soát`. Trạng thái khác: giữ nguyên; `Đã phân công` thì dấu về `Chưa rà soát`; `Chờ duyệt`, `Bị trả lại` có dòng phụ `Đơn vị đã gửi lại lần [n]`. |
| 6 | Đơn vị Click `Lưu và Trình phê duyệt lại` | Cán bộ Sở Tư pháp | Mọi trạng thái | Giữ nguyên | Dòng phụ `Đơn vị đang trình phê duyệt lại`. Phân công đã có được giữ. |
| 7 | `Thu hồi` lượt `Phân công` tại tab con `Đã xử lý` của [MH08 - Màn hình Danh sách báo cáo cần xử lý - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-mh08) hoặc trên trang chi tiết báo cáo | Tài khoản có quyền `Thu hồi` thuộc đơn vị đã thực hiện lượt chuyển gần nhất, hoặc `Lãnh đạo nhận` của lượt `Phân công` liền trước | `Đang phân công` | `Chờ phân công` khi lượt bị thu hồi là lượt chuyển đầu tiên. `Đang phân công` tại đơn vị đã thực hiện lượt đó khi còn lượt chuyển trước | Chỉ thu hồi lượt chuyển gần nhất, khi đơn vị nhận chưa phân công tiếp. Lượt bị thu hồi bị xóa khỏi `Quá trình phân công`. Báo cáo về tab con `Chờ xử lý` của mọi người được giao phân công theo trạng thái sau thu hồi. Không có thao tác trả lại lên cấp trên. |
| 8 | `Thu hồi` lượt `Chuyển chuyên viên phụ trách trực tiếp`, tại cùng vị trí như STT 7 | Như STT 7 | `Đã phân công`, `Bị trả lại` | Như STT 7 | Không thu hồi được khi `Chờ duyệt`, `Đạt`, `Yêu cầu hiệu chỉnh`. Hệ thống bỏ cán bộ chủ trì và cán bộ phối hợp; báo cáo rời tab con của các cán bộ đó. Thu hồi báo cáo `Bị trả lại` thì văn bản bị trả lại bị hủy. |
| 9 | `Đánh dấu đã rà soát`, chọn `Đạt` tại popup `Kết quả rà soát` (hoặc `Đánh dấu đã rà soát Đạt` nhiều báo cáo `Đã phân công`, `Bị trả lại` cùng lúc) | Cán bộ chủ trì | `Đã phân công`, `Bị trả lại` | `Đạt` | Không trình ký, không gửi đơn vị. Dấu `Đã rà soát`. Không làm được khi đơn vị đang trình phê duyệt lại. Với báo cáo `Bị trả lại`, văn bản bị trả lại bị hủy. |
| 9a | `Đánh dấu chưa rà soát` trên báo cáo `Đạt` (hủy kết luận Đạt), 01 báo cáo hoặc nhiều báo cáo cùng lúc ở tab con `Đã xử lý` | Cán bộ chủ trì | `Đạt` | `Đã phân công` | Luôn qua popup xác nhận. Dấu `Chưa rà soát`; báo cáo về tab con `Chờ xử lý`. Ghi Lịch sử `Hủy kết luận Đạt`; kết quả `Đạt` của lần gửi đó ghi `Đạt (đã hủy)`. |
| 10 | `Đánh dấu đã rà soát` > chọn `Yêu cầu hiệu chỉnh` > `Tiếp tục` > `Trình Lãnh đạo` tại [MH11 - Popup Yêu cầu hiệu chỉnh báo cáo - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-mh11) | Cán bộ chủ trì | `Đã phân công`, `Bị trả lại` | `Chờ duyệt` | Văn bản tải lên, không có mẫu. Lãnh đạo Ký duyệt các cấp; cấp cuối ký (không tích `Đóng dấu cơ quan`) hoặc Văn thư đóng dấu thì văn bản ban hành: `Yêu cầu hiệu chỉnh`, báo cáo Sở `Yêu cầu hiệu chỉnh` (mục 10.2 bước 11). Lãnh đạo từ chối hoặc Văn thư trả lại: `Bị trả lại`. |
| 11 | `Đánh dấu đã rà soát` > chọn `Yêu cầu hiệu chỉnh` > `Tiếp tục` > `Ký ngoài (Ban hành trực tiếp)` > `Ban hành văn bản` tại MH11 | Cán bộ chủ trì | `Đã phân công`, `Bị trả lại` | `Yêu cầu hiệu chỉnh` | Ban hành ngay, báo cáo Sở `Yêu cầu hiệu chỉnh`. Không ban hành được khi đơn vị đang trình phê duyệt lại. |

- SRS hiện hành: [Quy tắc chung - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-quy-tac), [Phạm vi xem và 02 tab - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-tab-xu-ly), [Bản đã ký - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-ban-da-ky), [Sửa số liệu báo cáo đã gửi Bộ Tư pháp - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-sua-sau-gui), [Báo cáo tổng hợp của Bộ Tư pháp - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-bao-cao-tong-hop), [Quy tắc 11 - Xử lý báo cáo của đơn vị tại Bộ Tư pháp - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-xu-ly), [Quy tắc 12 - Phân công và thu hồi - Tổng hợp báo cáo Công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TongHop_BaoCao_CongTacBTNN.md#thbc-phan-cong).

## 11. Chấm điểm công tác BTNN

- Menu đang ẩn trên mockup; ma trận quyền tại mục Chức năng đang ẩn trên menu của [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md).

### 11.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn |
| :--- | :--- |
| `Chưa bắt đầu` | Kỳ mới khởi tạo; Sở chưa mở bảng tự chấm |
| `Đang tự chấm` | Sở đã mở bảng tự chấm, chưa gửi; chưa lưu dữ liệu |
| `Đã gửi BTP` | Sở đã gửi, chờ Bộ Tư pháp đánh giá |
| `BTP đang đánh giá` | Bộ Tư pháp đã mở chế độ đánh giá, chưa hoàn thành; chưa lưu kết quả |
| `Hoàn thành` | Đã đánh giá, xếp loại |
| `Không đánh giá` | Sở gửi quá thời hạn; xếp loại `Không đánh giá` |

### 11.2. Bảng chuyển trạng thái theo thao tác

<table>
  <thead>
    <tr>
      <th style="text-align: left; width: 110px;">Quy trình</th>
      <th style="text-align: left; width: 50px;">STT bước</th>
      <th style="text-align: left; width: 140px;">Bước xử lý</th>
      <th style="text-align: left; width: 180px;">Trường hợp áp dụng</th>
      <th style="text-align: left; width: 130px;">Vai trò xử lý</th>
      <th style="text-align: left; width: 170px;">Thao tác/Button</th>
      <th style="text-align: left; width: 140px;">Trạng thái trước khi thao tác</th>
      <th style="text-align: left; width: 150px;">Trạng thái bản ghi (Trạng thái hiển thị)</th>
      <th style="text-align: left; width: 170px;">Bước xử lý tiếp theo</th>
      <th style="text-align: left; width: 200px;">Ghi chú</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="8"><a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md">Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a></td>
      <td style="text-align: center;">1</td>
      <td>Khởi tạo kỳ chấm điểm</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ Bộ Tư pháp (Cục)</td>
      <td>Khởi tạo kỳ chấm điểm mới (<a href="../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md#cdbt-mh05">MH05 - Popup Khởi tạo Kỳ đánh giá & Chấm điểm mới - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)</a>)</td>
      <td>Không có</td>
      <td><code>Chưa bắt đầu</code></td>
      <td>Bước 2: Tự chấm điểm</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">2</td>
      <td rowspan="2">Tự chấm điểm</td>
      <td rowspan="2">-</td>
      <td rowspan="2">Cán bộ Sở Tư pháp</td>
      <td><code>Tự chấm điểm</code></td>
      <td><code>Chưa bắt đầu</code></td>
      <td><code>Đang tự chấm</code></td>
      <td>Bước 2, 3: Tự chấm điểm / Gửi Bộ Tư pháp</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Tự chấm điểm</code></td>
      <td><code>Đang tự chấm</code></td>
      <td><code>Đang tự chấm</code></td>
      <td>Bước 2, 3: Tự chấm điểm / Gửi Bộ Tư pháp</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">3</td>
      <td rowspan="2">Gửi Bộ Tư pháp</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Gửi trong thời hạn (sau 05 ngày làm việc từ 08/12: trừ 05 điểm)</td>
      <td>Cán bộ Sở Tư pháp</td>
      <td><code>Gửi Bộ Tư pháp duyệt</code></td>
      <td><code>Đang tự chấm</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td>Bước 4: Đánh giá, xếp loại</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Gửi sau 07 ngày làm việc từ 08/12</td>
      <td>Cán bộ Sở Tư pháp</td>
      <td><code>Gửi Bộ Tư pháp duyệt</code></td>
      <td><code>Đang tự chấm</code></td>
      <td><code>Không đánh giá</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">4</td>
      <td rowspan="2">Đánh giá, xếp loại</td>
      <td rowspan="2">-</td>
      <td rowspan="2">Cán bộ nghiệp vụ Bộ Tư pháp (Cục)</td>
      <td><code>Đánh giá &amp; Xếp loại</code> / <code>Tiến hành đánh giá</code></td>
      <td><code>Đã gửi BTP</code></td>
      <td><code>BTP đang đánh giá</code></td>
      <td>Bước 4, 5: Đánh giá, xếp loại / Hoàn thành đánh giá</td>
      <td></td>
    </tr>
    <tr>
      <td><code>Đánh giá &amp; Xếp loại</code> / <code>Tiến hành đánh giá</code></td>
      <td><code>BTP đang đánh giá</code></td>
      <td><code>BTP đang đánh giá</code></td>
      <td>Bước 4, 5: Đánh giá, xếp loại / Hoàn thành đánh giá</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">5</td>
      <td>Hoàn thành đánh giá</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ Bộ Tư pháp (Cục)</td>
      <td><code>Hoàn thành đánh giá &amp; Xếp loại</code></td>
      <td><code>BTP đang đánh giá</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
  </tbody>
</table>

- SRS: [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md).

## 12. Ban hành văn bản

- Chức năng của Văn thư tại menu `Ban hành văn bản` (đặt sau menu `Bàn làm việc Lãnh đạo`): đóng dấu cơ quan và ban hành, hoặc trả lại, văn bản đã được Lãnh đạo cấp cuối Ký duyệt khi phiếu trình tích `Đóng dấu cơ quan` (quy ước 9).
- Không có trạng thái riêng: cột và bộ lọc `Trạng thái` hiển thị trạng thái hiện tại của hồ sơ tại module. Dòng chuyển trạng thái ghi tại bước `Văn thư đóng dấu, ban hành`, `Văn thư trả lại` của từng module (mục 12.2).
- Phạm vi dữ liệu: văn bản có Đơn vị ban hành mà người dùng là Văn thư của ít nhất 01 con dấu `Hoạt động` của đơn vị đó. Mọi Văn thư của Đơn vị ban hành cùng thấy văn bản; người xử lý trước được ghi nhận, người xử lý sau nhận [MSG-ERR-BTNN-LXL-022].
- `Hủy bỏ` tại màn hình Đóng dấu, ban hành / Trả lại: không lưu, hồ sơ giữ `Chờ duyệt`.

### 12.1. Trạng thái hiển thị

| Thời điểm | Tab của Văn thư | Trạng thái hiển thị | Dòng phụ dưới nhãn trạng thái |
| :--- | :--- | :--- | :--- |
| Văn bản chờ Văn thư | `Chờ xử lý` | `Chờ duyệt`; Phiếu tiếp nhận: `Chờ duyệt tiếp nhận` | `[Loại trình] - Chờ Văn thư ban hành` |
| Văn thư đã đóng dấu, ban hành | `Đã xử lý` | Trạng thái hiện tại của hồ sơ; ngay sau khi ban hành là trạng thái đích của Loại trình | Không có |
| Văn thư đã trả lại | `Đã xử lý` | `Bị trả lại` (trạng thái hiện tại của hồ sơ) | `[Loại trình]` |

- Quyết định giải quyết bồi thường: trạng thái hiển thị là trạng thái của Quyết định (`Chờ duyệt`, `Đã ban hành`, `Bị trả lại`).

### 12.2. Bước Văn thư theo module

| Module | Bước `Văn thư đóng dấu, ban hành` | Bước `Văn thư trả lại` | Ghi chú |
| :--- | :-: | :-: | :--- |
| [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md) | 11 | 12 | Phiếu tiếp nhận; hồ sơ chờ Văn thư ở `Chờ duyệt tiếp nhận` |
| [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md) | 13 | 14 | 03 Loại trình |
| [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | 32 | 33 | 12 Loại trình; kết quả theo mục 5.2 |
| [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) | 12 | 13 | Trạng thái của Quyết định |
| [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md) | 23 | 24 | `QĐ tạm ứng kinh phí`, `Thông báo chi trả`; kiểm tra lại hiệu lực Quyết định khi ban hành Thông báo chi trả |
| [Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md) | 29 | 30 | 06 Loại trình |
| [Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md) | 9 | 10 | Không có Số, ký hiệu, Ngày văn bản; ban hành xong mới `Đã gửi BTP` |

- SRS: [Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md), [Cột Trạng thái - MH01 - Màn hình Danh sách văn bản - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-trang-thai), [Chức năng Đóng dấu, ban hành - MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-quy-tac-ban-hanh), [Chức năng Trả lại - MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-quy-tac-tra-lai), [Ký duyệt cấp cuối có Đóng dấu cơ quan - Màn hình Ký duyệt / Từ chối - Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TrinhKy_PheDuyet.md#tk-van-thu-ban-hanh).

## 13. Tổng hợp số lượng

| Module | Số trạng thái | Số dòng chuyển trạng thái |
| :--- | :-: | :-: |
| [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md) | 5 | 21 |
| [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md) | 7 | 26 |
| [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | 21 | 120 |
| [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) | 6 | 32 |
| [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md) / Chi trả tiền bồi thường | 10 | 49 |
| [Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md) | 19 trạng thái chi tiết, 9 trạng thái chung | 63 |
| [Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md) | 4 | 13 |
| [Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md) | 5 (báo cáo của đơn vị); 7 trạng thái xử lý tại Bộ Tư pháp | 23 |
| [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md) | 6 | 8 |
| [Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md) | 0 (hiển thị trạng thái của hồ sơ) | 0 (ghi tại bảng của từng module, mục 12.2) |

## 14. Điểm lệch giữa SRS - sơ đồ luồng - mockup, cần xác nhận

| STT | Module | Điểm lệch / cần xác nhận | Tài liệu này ghi theo |
| :-- | :--- | :--- | :--- |
| 1 | [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | Trạng thái được `Chuyển CQGQBT`. Đã chốt 17/11/2026: 05 trạng thái `Cử người giải quyết bồi thường`, `Xác minh thiệt hại`, `Thương lượng`, `Chờ ban hành QĐ`, `Hoãn giải quyết`; không gồm `Chờ chi trả`, `Hoãn phục hồi danh dự`, `Đang phục hồi danh dự`; cột Thao tác [MH01 - Màn hình Danh sách vụ việc/hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh01-danh-sach), thanh thao tác MH04 và mockup đã sửa. Chốt 04/11/2026: `Yêu cầu bổ sung` (chưa thụ lý) không được `Chuyển CQGQBT` (đã bỏ khỏi quy tắc, cột Thao tác MH01, thanh thao tác [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) và mockup). | Cột Thao tác [MH01 - Màn hình Danh sách vụ việc/hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh01-danh-sach) (05 trạng thái) |
| 2 | [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | `Dừng giải quyết`: [Popup Trình ký Thông báo dừng giải quyết yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-dung-giai-quyet), [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md), mockup có tại `Thao tác khác` [MH01 - Màn hình Danh sách vụ việc/hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh01-danh-sach); cột Thao tác MH01 của SRS không liệt kê. Đã chốt 17/11/2026: có `Dừng giải quyết` tại `Thao tác khác`; cột Thao tác MH01 đã bổ sung. | [Popup Trình ký Thông báo dừng giải quyết yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-popup-dung-giai-quyet) |
| 3 | [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | Ý kiến `Từ chối quyền được phục hồi danh dự`: SRS ghi Trạng thái PHDD `Hoàn thành`, "Không có trạng thái Từ chối"; danh sách 20 trạng thái vẫn có `Từ chối phục hồi danh dự`, không có thao tác dẫn tới. Đã chốt 17/11/2026: Trạng thái Phục hồi danh dự chuyển `Từ chối phục hồi danh dự` (như mockup); SRS đã sửa. | `Từ chối phục hồi danh dự` (bước 26, Trường hợp 4) |
| 4 | [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) / Kinh phí | Ký duyệt cấp cuối `Thông báo thụ lý hồ sơ` khởi tạo Đề nghị tạm ứng kinh phí; SRS Kinh phí ghi bản ghi Tạm ứng chỉ tạo tại `Tạo QĐ tạm ứng`. Đã xử lý 04/11/2026: mockup bỏ tự khởi tạo Đề nghị tạm ứng khi hồ sơ chuyển `Cử người giải quyết bồi thường`. | SRS Kinh phí |
| 5 | [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | Mục đích SRS có "Xóa hồ sơ ở trạng thái Chờ tiếp nhận" (nay là `Chờ thụ lý`); cột Thao tác [MH01 - Màn hình Danh sách vụ việc/hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh01-danh-sach) chỉ có Xóa hồ sơ cán bộ chủ động PHDD `Bị trả lại` (đã ghi tại [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md)). Đã chốt 17/11/2026: không có `Xóa hồ sơ` ở `Chờ thụ lý`; Mục đích của SRS hiện chỉ ghi Xóa hồ sơ cán bộ chủ động phục hồi danh dự `Bị trả lại`. | Cột Thao tác [MH01 - Màn hình Danh sách vụ việc/hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh01-danh-sach) |
| 6 | [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) | Cột `Trạng thái` [MH01 - Màn hình Danh sách Quyết định giải quyết bồi thường - Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md#qd-mh01) liệt kê giá trị `Đã hủy`; Quy tắc chung ghi `Hủy quyết định` (`Đã hủy` là dữ liệu cũ). Đã xử lý 04/11/2026: SRS MH01 ghi `Hủy quyết định`. | `Hủy quyết định` |
| 7 | Kinh phí | Quy tắc menu ghi bản ghi Chi trả tạo "khi [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md) được ban hành"; Luồng Chi trả ghi tạo khi Quyết định `Có hiệu lực`. | `Có hiệu lực` |
| 8 | Kinh phí | Thao tác Lãnh đạo ghi "cấp chưa giao đích danh thì Nhóm Lãnh đạo của cấp đó"; quy tắc trình ký dùng chung yêu cầu Lãnh đạo được giao đích danh, không có ủy quyền. | Quy tắc dùng chung |
| 9 | [Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md) | Cho `Đình chỉ` cả hồ sơ khi hồ sơ đang `Chờ duyệt` (Thành lập hội đồng); quy tắc trình ký dùng chung: mỗi hồ sơ tối đa 01 phiếu trình đang chờ duyệt. Cần xác nhận phiếu Thành lập hội đồng xử lý thế nào khi trình QĐ đình chỉ. | SRS [Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md) (ghi nhận, chưa rõ) |
| 10 | [Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_CongTacBTNN.md) | Đã đồng bộ ngày 06/11/2026: SRS, sơ đồ luồng 12 và mockup cùng theo QDDA_018 và QDDA_020. Đơn vị báo cáo là Ủy ban nhân dân tỉnh, luồng ký 3 cấp. Sở Tư pháp sửa được báo cáo `Đã gửi BTP`. Bộ Tư pháp không phân công, không rà soát và không trả lại báo cáo của Sở. Từ ngày 15/12/2026 (QDDA_053): Bộ Tư pháp phân công, rà soát và yêu cầu hiệu chỉnh bằng văn bản tải lên; báo cáo của đơn vị có thêm trạng thái `Yêu cầu hiệu chỉnh`. Sơ đồ luồng 12 và mockup cần cập nhật theo. | SRS sửa ngày 15/12/2026 |
| 11 | [Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md) | Đã thống nhất: SRS và mục 5.8 của [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md) cùng cho Cập nhật, Xóa mọi vụ việc hiển thị trong danh sách, trừ `Đã có bản án/QĐ`. | SRS và [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md) |
| 12 | [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md) | Chốt 03/11/2026: bỏ `Tạo hồ sơ` trực tiếp tại Xác định CQGQBT (hồ sơ chỉ đến từ [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md)); Bị trả lại Loại trình `Yêu cầu bổ sung` / `Không thụ lý`: `Cập nhật` mở lại [Popup Trình ký - Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md#xd-popup-trinh-ky) kèm Lý do bị trả lại; Loại trình `Kết quả xác định CQGQBT`: về màn Tham mưu kết quả; mockup, SRS, sơ đồ luồng QT2.1, QT2.2 đã cập nhật. Chốt 04/11/2026: Xác định CQGQBT không có `Thu hồi`; Lãnh đạo đã Ký duyệt thì không lấy lại được. | Chốt 03/11/2026, 04/11/2026; bảng mục 4 không ghi `Thu hồi` |
| 13 | [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md) | Phiếu tiếp nhận Loại hồ sơ XĐCQ của Sở Tư pháp: SRS chưa thống nhất cấp cuối (Lãnh đạo UBND cấp tỉnh hay Lãnh đạo Sở Tư pháp). | [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md): Lãnh đạo UBND cấp tỉnh |
| 14 | [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md) | SRS ghi "Cán bộ nghiệp vụ Bộ Tư pháp"; [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BTNN.md) chỉ cấp cho Cán bộ Cục. | Ghi "Cán bộ nghiệp vụ Bộ Tư pháp (Cục)" |
| 15 | [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md), [Xác định cơ quan giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT__Xac%20định%20cơ%20quan%20GQBT.md), [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | Đã đồng bộ ngày 12/11/2026: SRS của 03 module ghi nhánh phiếu trình tích `Đóng dấu cơ quan` tại quy tắc Ký duyệt (TH3a; Giải quyết yêu cầu bồi thường: TH2a); SRS [Cột Trạng thái - MH01 - Màn hình Danh sách văn bản - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-trang-thai) ghi trạng thái chờ Văn thư của Phiếu tiếp nhận là `Chờ duyệt tiếp nhận`. | SRS: Tiếp nhận hồ sơ ghi `Chờ duyệt tiếp nhận`, dòng phụ `Phiếu tiếp nhận - Chờ Văn thư ban hành` |
| 16 | [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) | Bảng mục 5 đã cập nhật 03 nội dung: vụ việc `Chỉ yêu cầu phục hồi danh dự` sau Thông báo thụ lý chuyển `Cử người phục hồi danh dự`, không ra Quyết định cử người giải quyết bồi thường (bước 2, 7, 24); vụ việc `Yêu cầu cả hai` có `Danh sách cán bộ thực hiện phục hồi danh dự` tại Quyết định cử người; trạng thái `Cử lại người giải quyết bồi thường` và bước 34 - 36.<br>[Giải quyết yêu cầu bồi thường - Sơ đồ luồng nghiệp vụ BTNN - Tài liệu tổng hợp](So_do_luong_nghiep_vu_BTNN/03_Giai_quyet_YCBT.md) chưa có 03 nội dung này và cần cập nhật theo. | Bảng mục 5 (bước 2, 7, 10, 24, 34 - 36) |
