# Bảng chuyển trạng thái BPBĐ và thao tác theo trạng thái - Biện pháp bảo đảm (Website Quản trị, Website Khách hàng)

## 1. Mục đích, phạm vi, cách đọc

### 1.1. Mục đích

- Giúp Tester nắm nhanh: mỗi nhóm hồ sơ có trạng thái nào, ở trạng thái đó ai được bấm thao tác gì, bấm xong hồ sơ sang trạng thái nào.
- Tài liệu tóm tắt để tra cứu; điều kiện chi tiết, thông báo lỗi, trường dữ liệu theo SRS của từng chức năng (link trong từng dòng và cuối mỗi mục).
- Bố cục giống [Bảng chuyển trạng thái BTNN và thao tác theo trạng thái - Công tác bồi thường nhà nước - Tài liệu tổng hợp](../Bồi%20thường%20nhà%20nước/06_Bang_chuyen_trang_thai_BTNN.md).

### 1.2. Phạm vi

- Gồm hồ sơ của phân hệ Biện pháp bảo đảm có trạng thái:
  - Phiếu đăng ký (06 Loại đăng ký: `Đăng ký lần đầu`, `Đăng ký thay đổi`, `Xóa đăng ký`, `Thông báo xử lý tài sản bảo đảm lần đầu`, `Thay đổi thông báo xử lý tài sản bảo đảm`, `Xóa đăng ký thông báo xử lý tài sản bảo đảm`): nộp trực tuyến tại [Đăng ký mới biện pháp bảo đảm - Website Khách hàng](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md), [Đăng ký thay đổi biện pháp bảo đảm - Website Khách hàng](../../01_Website_Khach_hang/Dang_ky_thay_doi_BPBD.md), [Xóa đăng ký biện pháp bảo đảm - Website Khách hàng](../../01_Website_Khach_hang/Xoa_dang_ky_BPBD.md), [Đăng ký, thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website Khách hàng](../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md); hồ sơ giấy tại [Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md), [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md), [Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md); xử lý tại [Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md); ký tại [Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md).
  - Yêu cầu cung cấp thông tin: [Yêu cầu cung cấp thông tin - Website Khách hàng](../../01_Website_Khach_hang/SRS%20yêu%20cầu%20cung%20cấp%20thông%20tin.md), [Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md), [Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md), [Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md).
  - Yêu cầu cung cấp bản sao: [Yêu cầu cung cấp bản sao văn bản chứng nhận - Website Khách hàng](../../01_Website_Khach_hang/SRS_YC_cung_cap_ban_sao_van_ban_chung_nhan.md), [Yêu cầu cung cấp bản sao kèm thông báo - Website Khách hàng](../../01_Website_Khach_hang/SRS_YC_cung_cap_ban_sao_kem_thong_bao.md), [Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md), [Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md), [Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md).
  - Đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký: [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md), [Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md).
  - Yêu cầu và mã số sử dụng CSDL: [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md).
  - Khoản thu, khoản hoàn và thanh toán: [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md), [Thanh toán trực tuyến - Website Khách hàng](../../01_Website_Khach_hang/SRS_Thanh%20toan%20truc%20tuyen.md), [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md).
  - Dữ liệu nhận từ cơ quan đăng ký khác: [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md), [Nhận dữ liệu BPBĐ bằng tàu bay - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bay.md), [Nhận dữ liệu BPBĐ bằng tàu biển - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bien.md).
  - Nhóm phiếu trùng lặp: [Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md).
- Màn danh sách dùng chung (không có trạng thái riêng): [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) (03 menu con theo loại hồ sơ `Phiếu đăng ký`, `Yêu cầu cung cấp thông tin`, `Yêu cầu cung cấp bản sao`, mỗi menu con 06 Tab trạng thái), [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md).
- Không gồm: [Tra cứu hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Tra_cuu_ho_so_Can_bo.md), Quản lý tiếp nhận hỗ trợ, Quản lý tiếp dân và giải quyết khiếu nại tố cáo, Quản lý tham mưu VBQPPL và kế hoạch công tác, Tư liệu VBQPPL, Câu hỏi thường gặp, Quản lý biểu phí (Quản trị hệ thống).
- Vai trò, ma trận quyền: [Phân quyền hệ thống - Biện pháp bảo đảm - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BPBD.md).
- Sơ đồ luồng các bước: [Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](So_do_luong_nghiep_vu_BPBD/00_Tong_quan_luong_BPBD.md).

### 1.3. Quy ước chung

| STT | Quy ước | Nội dung |
| :-- | :--- | :--- |
| 1 | Nguồn hồ sơ | - Hồ sơ trực tuyến: Khách hàng lập trên Website Khách hàng, Nguồn tiếp nhận `Trực tuyến`.<br>- Hồ sơ giấy: Cán bộ tiếp nhận tại quầy, Cán bộ thu phí thu phí, Cán bộ xử lý nhập liệu; Nguồn tiếp nhận `Trực tiếp` (một số SRS ghi `Cán bộ nhập liệu`, xem mục 15). |
| 2 | Loại file chờ ký, chờ ban hành | - Phiếu đăng ký ở `Chờ ký` có 02 loại file: `Văn bản chứng nhận` (Cán bộ `Trình ký`) hoặc `Thông báo từ chối` (Cán bộ `Từ chối`).<br>- Người ký ở cấp cuối `Ký duyệt` (ký số) thành công thì hồ sơ chuyển `Chờ ban hành`, chưa kết thúc. Văn thư ban hành `Văn bản chứng nhận` thì hồ sơ `Hoàn thành`; Văn thư ban hành `Thông báo từ chối` thì hồ sơ `Bị từ chối`.<br>- Văn bản điện tử đi qua Văn thư ban hành: `Văn bản chứng nhận`, `Thông báo từ chối` (mục 5); văn bản kết quả cung cấp thông tin (mục 6); bản sao điện tử (mục 7); Văn bản chỉnh lý, Văn bản xác nhận hủy, Quyết định khôi phục đăng ký (mục 8).<br>- Bản sao giấy không có văn bản điện tử nên không qua Văn thư ban hành (mục 7). |
| 3 | Trình ký nhiều cấp | - Người trình thiết lập các cấp trình ký và chọn đích danh người ký của từng cấp tại Bước 2 `Thiết lập các cấp trình ký` của popup trình, theo [Quy tắc chung - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-quy-tac).<br>- Hồ sơ chờ ký chỉ hiển thị trong danh sách ký của người ký ở cấp hiện hành. Người ký ở cấp chưa phải cấp cuối `Ký duyệt` thì hồ sơ giữ trạng thái chờ ký và chuyển người ký ở cấp tiếp theo; người ký ở cấp cuối `Ký duyệt` thì hồ sơ chuyển `Chờ ban hành` (trừ bản sao giấy).<br>- Ký số lỗi (hủy xác thực, sai PIN/OTP, dịch vụ ký lỗi): hồ sơ giữ trạng thái chờ ký, người ký ký lại; ký theo lô thì hồ sơ lỗi không dừng hồ sơ khác. |
| 4 | Từ chối của người ký, Trả lại của Văn thư | - Người ký ở bất kỳ cấp nào `Từ chối`, hoặc Văn thư `Trả lại`, thì hồ sơ của mọi Nguồn tiếp nhận chuyển `Bị trả lại`, về người trình; bắt buộc nhập lý do; theo [Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai).<br>- Nơi hồ sơ `Bị trả lại` hiển thị theo Loại hồ sơ:<br>+ Phiếu đăng ký, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao, mọi Nguồn tiếp nhận: Tab `Hồ sơ chờ nhập liệu` của menu con theo loại hồ sơ.<br>+ Đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký: Tab `Chờ xử lý` của [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md), giao cho người thực hiện được phân công (mục 8).<br>- Hồ sơ giấy ở Tab `Hồ sơ chờ nhập liệu`: `Cập nhật` mở màn nhập liệu hồ sơ giấy; hồ sơ trực tuyến, Dịch vụ công: `Cập nhật` mở màn hình xử lý hồ sơ để trình ký lại hoặc từ chối.<br>- `Từ chối` của người ký là trả hồ sơ về người trình, không phải từ chối đăng ký. Việc từ chối đăng ký, từ chối cung cấp thông tin hoặc bản sao do Cán bộ xử lý thực hiện:<br>+ Phiếu đăng ký: Cán bộ xử lý lập và trình ký `Thông báo từ chối`; hồ sơ giấy ở bước nhập liệu được từ chối không qua trình ký.<br>+ Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao: hồ sơ chuyển thẳng `Bị từ chối`, không có văn bản ký. |
| 5 | Thu phí, hoàn phí | - Hồ sơ trực tuyến phải nộp phí: `Chờ thanh toán`, thanh toán thành công thì `Chờ duyệt`; miễn phí thì `Chờ duyệt` ngay khi gửi.<br>- Hồ sơ giấy: thu phí tại quầy trước khi nhập liệu (`Chờ thu phí` → `Chờ giải quyết`); không qua `Chờ thanh toán`.<br>- Từ chối hồ sơ trực tuyến đã thanh toán: tạo yêu cầu hoàn tiền (mục 11); từ chối hồ sơ giấy đã thu phí: tạo khoản phải hoàn `Chờ hoàn phí` (mục 4). |
| 6 | Vai trò | - Thao tác theo quyền chức năng tại [Phân quyền hệ thống - Biện pháp bảo đảm - Tài liệu tổng hợp](05_Phan_quyen_he_thong_BPBD.md).<br>- Cột `Vai trò xử lý` ghi người thao tác trên bản ghi: Khách hàng, Cán bộ tiếp nhận, Cán bộ thu phí, Cán bộ xử lý, Người ký ở cấp hiện hành (người trình chọn tại Bước 2 của popup trình), Văn thư, Lãnh đạo duyệt đề nghị, Người thực hiện được phân công, Cán bộ nghiệp vụ, Người dùng nhận dữ liệu, Hệ thống. |
| 7 | Tab / menu | - Cán bộ xử lý: [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) gồm 03 menu con theo loại hồ sơ: `Phiếu đăng ký`, `Yêu cầu cung cấp thông tin`, `Yêu cầu cung cấp bản sao`. Mỗi menu con có 06 Tab trạng thái: `Hồ sơ chờ nhập liệu` = `Chờ giải quyết` (hồ sơ giấy) và `Bị trả lại` (mọi Nguồn tiếp nhận), `Hồ sơ chờ duyệt` = `Chờ duyệt`, `Hồ sơ duyệt chờ ký` = `Duyệt chờ ký`, `Hồ sơ đang chờ ký` = `Chờ ký` (chỉ xem), `Hồ sơ chờ ban hành` = `Chờ ban hành` (chỉ xem), `Hồ sơ đã xử lý` = `Hoàn thành`, `Bị từ chối` (menu `Yêu cầu cung cấp bản sao` thêm `Đã duyệt - chờ trả kết quả`).<br>- Lãnh đạo: [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md), 04 Tab nghiệp vụ.<br>- Văn thư: [Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md). |
| 8 | Bảng chuyển trạng thái theo thao tác | - Mỗi dòng là 01 thao tác / nút từ 01 trạng thái trước; cùng nút áp dụng từ nhiều trạng thái thì tách `Trường hợp`.<br>- Dòng tạo bản ghi: Trạng thái trước `Không có`.<br>- Dòng của tác vụ tự động (đối soát) áp dụng nhiều trạng thái thì ghi gộp 01 dòng.<br>- Không gồm thao tác không lưu dữ liệu (`Hủy`, `Đóng`, `Quay lại`, xem, tìm kiếm, in).<br>- `Bước xử lý tiếp theo`: bước nhận trạng thái sau làm trạng thái đầu vào; `Kết thúc` khi trạng thái sau là trạng thái kết thúc; trống khi trạng thái không đổi. |
| 9 | Trạng thái `Chờ ban hành` trên Website Khách hàng | - Hồ sơ `Chờ ban hành` hiển thị là `Chờ ký` trên Website Khách hàng (danh sách, bộ lọc `Trạng thái`, màn xem chi tiết); Website Khách hàng không có giá trị `Chờ ban hành`.<br>- Đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký không hiển thị trên Website Khách hàng. Văn bản Mẫu số 07d đã ban hành (`Văn bản chỉnh lý`, `Văn bản xác nhận hủy`, `Quyết định khôi phục đăng ký`) và dữ liệu hồ sơ gốc sau khi chỉnh lý, hủy, khôi phục được đồng bộ sang Website Khách hàng, hiển thị tại hồ sơ gốc trong tài khoản đã nộp hồ sơ gốc, theo [Văn bản đi qua bước đóng dấu, ban hành - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-loai-van-ban). |

## 2. Vòng đời hồ sơ qua các chức năng

| Nhóm hồ sơ | Trạng thái vào | Trạng thái ra |
| :--- | :--- | :--- |
| Phiếu đăng ký trực tuyến (mục 3) | Khách hàng `Lưu nháp` / gửi hồ sơ | `Chờ duyệt` (sau thanh toán hoặc miễn phí) → mục 5 |
| Hồ sơ giấy - tiếp nhận, thu phí (mục 4) | Cán bộ tiếp nhận `Hoàn tất tiếp nhận` | `Chờ giải quyết` → mục 5 (Phiếu đăng ký), mục 6 (Yêu cầu cung cấp thông tin), mục 7 (Yêu cầu cung cấp bản sao) |
| Phiếu đăng ký - nhập liệu, xử lý, ký (mục 5) | `Chờ giải quyết` (giấy) / `Chờ duyệt` (trực tuyến) | `Hoàn thành` (cập nhật hồ sơ gốc, tài sản theo mục 13) / `Bị từ chối` |
| Yêu cầu cung cấp thông tin (mục 6) | Khách hàng `Gửi yêu cầu` / `Chờ giải quyết` | `Hoàn thành` / `Bị từ chối` |
| Yêu cầu cung cấp bản sao (mục 7) | Khách hàng `Gửi yêu cầu` / `Chờ giải quyết` | `Hoàn thành` (bản sao điện tử ký số; bản sao giấy sau `Xác nhận trả kết quả`) / `Bị từ chối` |
| Đề nghị Chỉnh lý, Hủy, Khôi phục (mục 8) | Hồ sơ gốc `Hoàn thành` | `Hoàn thành` (cập nhật dữ liệu, tài sản `Đã hủy` / khôi phục) |
| Mã số sử dụng CSDL (mục 9) | Cán bộ nghiệp vụ lập / Khách hàng yêu cầu | `Hoạt động` → `Hết hạn` / `Khóa` / `Đã sử dụng` |

## 3. Phiếu đăng ký - nộp hồ sơ trực tuyến (Website Khách hàng)

### 3.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Thao tác của Khách hàng |
| :--- | :--- | :--- |
| `Lưu nháp` | Khách hàng đã lưu dữ liệu đang nhập, chưa gửi. `Xóa đăng ký thông báo xử lý tài sản bảo đảm` không có `Lưu nháp`. | `Cập nhật`, `Xóa` tại [Quản lý yêu cầu đã đăng ký - Phiếu đăng ký - Website Khách hàng](../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md) |
| `Chờ thanh toán` | Hồ sơ đã gửi, phải nộp phí, chưa thanh toán thành công (Khách hàng bấm `THANH TOÁN SAU`, hoặc giao dịch thất bại, bị hủy, hết hạn). | `Thanh toán` |
| `Sai lệch thanh toán` | Tác vụ đối soát phát hiện lệch số tiền hoặc nghi vấn giao dịch; hồ sơ bị tạm khóa. | Chỉ xem; Cán bộ thu phí xử lý tại [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md) |
| `Chờ duyệt` trở đi | Theo mục 5. | Chỉ xem, theo dõi trạng thái. `Hoàn thành`: `Thao tác khác` (Đăng ký thay đổi, Thông báo xử lý tài sản, Xóa đăng ký, Thay đổi / Xóa thông báo, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao) |

- Hồ sơ `Bị từ chối` không được xóa, không được cập nhật trên Website Khách hàng.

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
      <td rowspan="7">Lập và gửi hồ sơ</td>
      <td style="text-align: center;">1</td>
      <td>Lưu nháp</td>
      <td>-</td>
      <td>Khách hàng</td>
      <td><code>Lưu nháp</code> (màn Nhập liệu)</td>
      <td>Không có</td>
      <td><code>Lưu nháp</code></td>
      <td>Bước 2, 3, 4: Cập nhật hồ sơ nháp / Xóa hồ sơ nháp / Gửi hồ sơ</td>
      <td>Không áp dụng <code>Xóa đăng ký thông báo xử lý tài sản bảo đảm</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Cập nhật hồ sơ nháp</td>
      <td>-</td>
      <td>Khách hàng</td>
      <td><code>Cập nhật</code> (<a href="../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md">Quản lý yêu cầu đã đăng ký - Phiếu đăng ký - Website Khách hàng</a>) &gt; <code>Lưu nháp</code></td>
      <td><code>Lưu nháp</code></td>
      <td><code>Lưu nháp</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">3</td>
      <td>Xóa hồ sơ nháp</td>
      <td>-</td>
      <td>Khách hàng</td>
      <td><code>Xóa</code> (<a href="../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md">Quản lý yêu cầu đã đăng ký - Phiếu đăng ký - Website Khách hàng</a>) &gt; xác nhận</td>
      <td><code>Lưu nháp</code></td>
      <td>Không còn (xóa bản ghi)</td>
      <td>Kết thúc</td>
      <td>Ghi Audit log</td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center;">4</td>
      <td rowspan="4">Gửi hồ sơ</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phải nộp phí, hồ sơ mới</td>
      <td>Khách hàng</td>
      <td><code>Tiếp tục</code> &gt; màn Xem trước: <code>TIẾP TỤC</code> (Đăng ký lần đầu) / <code>LƯU ĐĂNG KÝ</code> (Đăng ký thay đổi) / <code>GỬI ĐĂNG KÝ</code> (Xóa đăng ký) / <code>Tiếp tục</code> (thông báo xử lý tài sản)</td>
      <td>Không có</td>
      <td><code>Chờ thanh toán</code></td>
      <td>Bước 5, 6: Thanh toán</td>
      <td>Kiểm tra lại điều kiện hồ sơ gốc khi gửi ([BR-DK-022], [BR-DK-040], [BR-DK-041]); Đăng ký thay đổi / Xóa đăng ký sinh Số đăng ký thay đổi / xóa, không cấp Mã PIN mới</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Phải nộp phí, hồ sơ <code>Lưu nháp</code></td>
      <td>Khách hàng</td>
      <td>Như TH1</td>
      <td><code>Lưu nháp</code></td>
      <td><code>Chờ thanh toán</code></td>
      <td>Bước 5, 6: Thanh toán</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Miễn phí, hồ sơ mới</td>
      <td>Khách hàng</td>
      <td>Như TH1</td>
      <td>Không có</td>
      <td><code>Chờ duyệt</code></td>
      <td>Mục 5 bước 3, 4, 6: Duyệt / Trình ký / Từ chối</td>
      <td>Nguồn tiếp nhận <code>Trực tuyến</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Miễn phí, hồ sơ <code>Lưu nháp</code></td>
      <td>Khách hàng</td>
      <td>Như TH1</td>
      <td><code>Lưu nháp</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Mục 5 bước 3, 4, 6: Duyệt / Trình ký / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="6">Thanh toán</td>
      <td style="text-align: center;">5</td>
      <td>Thanh toán thành công</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Khách hàng <code>Thanh toán</code> &gt; Cổng thanh toán trả kết quả thành công</td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Mục 5 bước 3, 4, 6: Duyệt / Trình ký / Từ chối</td>
      <td>Biên lai điện tử, email; Đăng ký lần đầu và thông báo xử lý tài sản chưa đăng ký BPBĐ: cấp Số đăng ký / Số thông báo và Mã PIN; theo <a href="../../01_Website_Khach_hang/SRS_Thanh%20toan%20truc%20tuyen.md">Thanh toán trực tuyến - Website Khách hàng</a></td>
    </tr>
    <tr>
      <td style="text-align: center;">6</td>
      <td>Thanh toán không thành công</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Cổng thanh toán trả thất bại / hủy / hết hạn phiên</td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Chờ thanh toán</code></td>
      <td></td>
      <td>Khách hàng <code>Thanh toán lại</code></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">7</td>
      <td rowspan="3">Đối soát tự động</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Tìm thấy giao dịch, khớp số tiền</td>
      <td>Hệ thống (tác vụ đối soát)</td>
      <td>Theo lịch <a href="../../03_Website_Quan_tri/01_Quan_tri_he_thong/Job_doi_soat_thanh_toan_tu_dong.md">Job đối soát thanh toán tự động - Quản trị hệ thống (Website Quản trị)</a></td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Mục 5 bước 3, 4, 6</td>
      <td>Ghi nhận thanh toán, gửi email biên nhận</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Lệch số tiền (thực thu khác phải thu)</td>
      <td>Hệ thống (tác vụ đối soát)</td>
      <td>Theo lịch <a href="../../03_Website_Quan_tri/01_Quan_tri_he_thong/Job_doi_soat_thanh_toan_tu_dong.md">Job đối soát thanh toán tự động - Quản trị hệ thống (Website Quản trị)</a></td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Sai lệch thanh toán</code></td>
      <td>Bước 8: Xử lý sai lệch</td>
      <td>Tạm khóa hồ sơ; tạo bản ghi tra soát Lệch số tiền; không gửi email cho khách hàng. Số tiền cố định theo mã QR, mã đã quét không quét lại được, nên không có nộp thiếu, nộp thừa, nộp trùng</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Hồ sơ đã ghi nhận thanh toán nhưng Cổng không có giao dịch</td>
      <td>Hệ thống (tác vụ đối soát)</td>
      <td>Theo lịch <a href="../../03_Website_Quan_tri/01_Quan_tri_he_thong/Job_doi_soat_thanh_toan_tu_dong.md">Job đối soát thanh toán tự động - Quản trị hệ thống (Website Quản trị)</a></td>
      <td><code>Chờ duyệt</code> / <code>Duyệt chờ ký</code> / <code>Chờ ký</code> / <code>Bị từ chối</code></td>
      <td><code>Sai lệch thanh toán</code></td>
      <td>Bước 8: Xử lý sai lệch</td>
      <td>Tạm khóa hồ sơ; email cảnh báo khẩn</td>
    </tr>
    <tr>
      <td style="text-align: center;">8</td>
      <td>Xử lý sai lệch</td>
      <td>-</td>
      <td>Cán bộ thu phí</td>
      <td>Xử lý bản ghi tra soát tại <a href="../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md">Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)</a></td>
      <td><code>Sai lệch thanh toán</code></td>
      <td>Chưa quy định</td>
      <td></td>
      <td>SRS chưa quy định trạng thái hồ sơ sau khi xử lý, xem mục 15</td>
    </tr>
  </tbody>
</table>

## 4. Hồ sơ giấy - tiếp nhận, thu phí, hoàn phí

### 4.1. Danh sách trạng thái

| Đối tượng | Trạng thái | Ý nghĩa ngắn | Màn hình |
| :--- | :--- | :--- | :--- |
| Hồ sơ | `Chờ thu phí` | Đã hoàn tất tiếp nhận, khoản phải thu đã tạo. | [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md); Cán bộ tiếp nhận, Cán bộ xử lý chỉ xem |
| Hồ sơ | `Chờ giải quyết` | Đã thu phí hoặc miễn phí, chờ nhập liệu. | Tab `Hồ sơ chờ nhập liệu` của [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) |
| Khoản phải thu | `Chờ thu phí` / `Đã thu` / `Miễn phí` | Trạng thái khoản thu của hồ sơ giấy. | [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md) |
| Khoản phải hoàn | `Chờ hoàn phí` / `Cần bổ sung chứng từ` / `Đã hoàn` | Phát sinh khi hồ sơ giấy đã thu phí bị từ chối. | [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md) |

- Tiếp nhận không có lưu nháp: thông tin chỉ lưu khi `Hoàn tất tiếp nhận`.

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
      <td>Tiếp nhận</td>
      <td style="text-align: center;">1</td>
      <td>Hoàn tất tiếp nhận</td>
      <td>-</td>
      <td>Cán bộ tiếp nhận</td>
      <td><code>Tiếp nhận mới</code> &gt; <code>Hoàn tất tiếp nhận</code> / <code>Hoàn tất &amp; In phiếu</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh02">MH02 - Màn hình Tiếp nhận hồ sơ giấy - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td>Không có</td>
      <td><code>Chờ thu phí</code></td>
      <td>Bước 2: Xác nhận thu phí</td>
      <td>Sinh Mã hồ sơ, mã QR/mã vạch; tạo khoản phải thu <code>Chờ thu phí</code> theo biểu phí đang hiệu lực; in Phiếu tiếp nhận, Tem hồ sơ</td>
    </tr>
    <tr>
      <td rowspan="2">Thu phí</td>
      <td rowspan="2" style="text-align: center;">2</td>
      <td rowspan="2">Xác nhận thu phí</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Thu tiền mặt / chuyển khoản</td>
      <td>Cán bộ thu phí</td>
      <td><code>Xác nhận thu phí</code> &gt; <code>Chỉ xác nhận thu</code> / <code>Xác nhận &amp; In biên lai</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh03">MH03 - Popup Xác nhận thu phí &amp; Phát hành biên lai - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ thu phí</code></td>
      <td><code>Chờ giải quyết</code></td>
      <td>Phiếu đăng ký: mục 5 bước 1, 2; Yêu cầu cung cấp thông tin: mục 6 bước 7, 8; Yêu cầu cung cấp bản sao: mục 7 bước 8, 9, 10</td>
      <td>Khoản phải thu <code>Đã thu</code>; phát hành biên lai</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Miễn phí</td>
      <td>Cán bộ thu phí</td>
      <td>Như TH1, chọn Miễn phí, nhập lý do</td>
      <td><code>Chờ thu phí</code></td>
      <td><code>Chờ giải quyết</code></td>
      <td>Như TH1</td>
      <td>Khoản phải thu <code>Miễn phí</code></td>
    </tr>
    <tr>
      <td>Hoàn phí</td>
      <td style="text-align: center;">3</td>
      <td>Xác nhận hoàn phí</td>
      <td>-</td>
      <td>Cán bộ thu phí</td>
      <td><code>Xác nhận hoàn phí</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh05">MH05 - Popup Xác nhận hoàn phí - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td>Khoản phải hoàn <code>Chờ hoàn phí</code> / <code>Cần bổ sung chứng từ</code></td>
      <td>Khoản phải hoàn <code>Đã hoàn</code></td>
      <td>Kết thúc</td>
      <td>Hồ sơ giữ <code>Bị từ chối</code>; <code>Lưu nháp</code> tại MH05 giữ <code>Chờ hoàn phí</code>; số tiền hoàn không lớn hơn số phải hoàn</td>
    </tr>
  </tbody>
</table>

## 5. Phiếu đăng ký - nhập liệu hồ sơ giấy, xử lý, ký duyệt

### 5.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Tab hiển thị |
| :--- | :--- | :--- |
| `Chờ giải quyết` | Hồ sơ giấy đã thu phí, chờ nhập dữ liệu Phiếu đăng ký. | Cán bộ xử lý: `Hồ sơ chờ nhập liệu` |
| `Chờ duyệt` | Hồ sơ đủ điều kiện thẩm định (trực tuyến đã thanh toán / miễn phí; giấy đã gửi duyệt). | Cán bộ xử lý: `Hồ sơ chờ duyệt` |
| `Duyệt chờ ký` | Cán bộ đã duyệt, chưa trình ký. | Cán bộ xử lý: `Hồ sơ duyệt chờ ký` |
| `Chờ ký` | Đã khóa phiên bản dữ liệu và file PDF dự thảo (`Văn bản chứng nhận` hoặc `Thông báo từ chối`), chờ người ký ở các cấp `Ký duyệt`. | Người ký ở cấp hiện hành: [Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md); Cán bộ xử lý: `Hồ sơ đang chờ ký` (chỉ xem) |
| `Chờ ban hành` | Người ký ở cấp cuối đã ký số `Văn bản chứng nhận` hoặc `Thông báo từ chối`, chờ Văn thư ban hành. Website Khách hàng hiển thị `Chờ ký`. | Văn thư: [Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md); Cán bộ xử lý: `Hồ sơ chờ ban hành` (chỉ xem) |
| `Bị trả lại` | Người ký ở một cấp `Từ chối`, hoặc Văn thư `Trả lại`; áp dụng mọi Nguồn tiếp nhận. | Cán bộ xử lý: Tab `Hồ sơ chờ nhập liệu` |
| `Hoàn thành` | Văn thư đã ban hành Văn bản chứng nhận; đăng ký có hiệu lực từ thời điểm ban hành. | `Hồ sơ đã xử lý`; Khách hàng tải văn bản kết quả |
| `Bị từ chối` | Văn thư đã ban hành Thông báo từ chối, hoặc Cán bộ từ chối hồ sơ giấy ở bước nhập liệu. | `Hồ sơ đã xử lý`; Khách hàng xem lý do |

### 5.2. Bảng chuyển trạng thái theo thao tác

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
      <td rowspan="2">Nhập liệu hồ sơ giấy</td>
      <td style="text-align: center;">1</td>
      <td>Nhập liệu, gửi duyệt</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo hồ sơ</code> &gt; nhập liệu, <code>Tra cứu</code> hồ sơ tham chiếu &gt; <code>Tiếp tục</code> &gt; <code>Gửi duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432175-mh04---man-hinh-xem-truoc-ho-so-giay-phieu-dang-ky">MH04 - Màn hình Xem trước hồ sơ giấy Phiếu đăng ký - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ giải quyết</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 3, 4, 6: Duyệt / Trình ký / Từ chối</td>
      <td>Cấp Số đăng ký; Mã PIN với Đăng ký lần đầu và thông báo xử lý tài sản chưa đăng ký BPBĐ; ghi Thời điểm đăng ký; cảnh báo trùng lặp khi <code>Tiếp tục</code> ([BR-DK-029])</td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Từ chối hồ sơ giấy</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> &gt; nhập <code>Lý do từ chối</code>, <code>File căn cứ</code> &gt; <code>Xác nhận</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432172-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu">MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ giải quyết</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td>Không trình ký; tạo khoản phải hoàn <code>Chờ hoàn phí</code> khi đã thu phí</td>
    </tr>
    <tr>
      <td rowspan="6">Xử lý</td>
      <td style="text-align: center;">3</td>
      <td>Duyệt</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Duyệt</code> (thanh công cụ, trên lưới, <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh02">MH02 - Màn hình Xem chi tiết Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Duyệt chờ ký</code></td>
      <td>Bước 4, 5, 6: Trình ký / Hủy duyệt / Từ chối</td>
      <td>Duyệt được nhiều hồ sơ; phiếu thuộc nhóm trùng lặp chưa rà soát: cảnh báo, không chặn ([BR-DK-029])</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">4</td>
      <td rowspan="2">Trình ký</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Từ <code>Chờ duyệt</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Trình ký</code> &gt; xem dự thảo &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh04">MH04 - Popup Trình ký Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 7 - 9: Ký duyệt / Ký lỗi / Từ chối</td>
      <td>Loại file chờ ký <code>Văn bản chứng nhận</code> (dự thảo Mẫu số 05d, khóa phiên bản)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Từ <code>Duyệt chờ ký</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Trình ký</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 7 - 9</td>
      <td>Như TH1</td>
    </tr>
    <tr>
      <td style="text-align: center;">5</td>
      <td>Hủy duyệt</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Hủy duyệt</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 3, 4, 6</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">6</td>
      <td rowspan="2">Từ chối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Từ <code>Chờ duyệt</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> &gt; nhập <code>Lý do từ chối tiếp nhận</code>, <code>Hướng dẫn hoàn thiện hồ sơ</code>, xem dự thảo &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03">MH03 - Popup Từ chối Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 7 - 9: Ký duyệt / Ký lỗi / Từ chối</td>
      <td>Loại file chờ ký <code>Thông báo từ chối</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Từ <code>Duyệt chờ ký</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 7 - 9</td>
      <td>Như TH1</td>
    </tr>
    <tr>
      <td rowspan="4">Ký duyệt</td>
      <td rowspan="2" style="text-align: center;">7</td>
      <td rowspan="2">Ký duyệt</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Cấp chưa phải cấp cuối</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Ký duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh03">MH03 - Màn hình Ký duyệt / Từ chối Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>), hoặc chọn nhiều hồ sơ &gt; <code>Ký duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh04">MH04 - Popup Ký duyệt đồng thời nhiều Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 7 - 9 (cấp tiếp theo)</td>
      <td>Hồ sơ chuyển người ký ở cấp tiếp theo mà người trình đã chọn; cấp bật <code>Ký số</code> thì ký số Văn bản chứng nhận hoặc Thông báo từ chối, cấp không bật thì gán chữ ký hoặc chữ ký nháy</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Cấp cuối</td>
      <td>Người ký ở cấp hiện hành</td>
      <td>Như TH1</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ban hành</code></td>
      <td>Bước 10, 11: Ban hành / Trả lại</td>
      <td>Cấp cuối luôn ký số; file đã ký chưa có ngày văn bản, thời điểm cập nhật vào Cơ sở dữ liệu (Văn bản chứng nhận) và số thông báo (Thông báo từ chối); Website Khách hàng hiển thị <code>Chờ ký</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">8</td>
      <td>Ký lỗi</td>
      <td>-</td>
      <td>Người ký ở cấp hiện hành, Hệ thống</td>
      <td><code>Ký duyệt</code> ký số lỗi</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td></td>
      <td>Hiển thị [MSG-ERR-DK-013], ký lại</td>
    </tr>
    <tr>
      <td style="text-align: center;">9</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Từ chối</code> &gt; nhập <code>Lý do từ chối</code> &gt; xác nhận (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh03">MH03 - Màn hình Ký duyệt / Từ chối Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ký</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 12, 13: Cập nhật, trình lại / Từ chối</td>
      <td>Áp dụng mọi cấp, mọi Nguồn tiếp nhận; trả hồ sơ về người trình theo <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai">Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>; kết quả <code>Ký duyệt</code> của các cấp trong lượt trình không còn hiệu lực</td>
    </tr>
    <tr>
      <td rowspan="3">Ban hành</td>
      <td rowspan="2" style="text-align: center;">10</td>
      <td rowspan="2">Ban hành</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> File <code>Văn bản chứng nhận</code></td>
      <td>Văn thư</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td>Hệ thống điền ngày văn bản và thời điểm cập nhật vào Cơ sở dữ liệu theo thời điểm ban hành; cập nhật hồ sơ gốc, phiên bản, Mã PIN, tài sản theo mục 13 ([BR-DK-039]); đồng bộ Website Khách hàng</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> File <code>Thông báo từ chối</code></td>
      <td>Văn thư</td>
      <td>Như TH1</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td>Văn thư nhập số thông báo; ngày ban hành điền vào văn bản; hồ sơ trực tuyến: tạo yêu cầu hoàn tiền (mục 11); hồ sơ giấy đã thu phí: khoản phải hoàn; đồng bộ Website Khách hàng</td>
    </tr>
    <tr>
      <td style="text-align: center;">11</td>
      <td>Trả lại</td>
      <td>-</td>
      <td>Văn thư</td>
      <td><code>Trả lại</code> &gt; nhập lý do trả lại (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 12, 13: Cập nhật, trình lại / Từ chối</td>
      <td>Áp dụng mọi Nguồn tiếp nhận; văn bản đã ký không được ban hành; người trình trình ký lại từ Cấp 1</td>
    </tr>
    <tr>
      <td rowspan="3">Bị trả lại</td>
      <td rowspan="2" style="text-align: center;">12</td>
      <td rowspan="2">Cập nhật, trình lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Hồ sơ giấy</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> (Tab <code>Hồ sơ chờ nhập liệu</code>) &gt; sửa &gt; <code>Tiếp tục</code> &gt; <code>Gửi duyệt</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 3, 4, 6</td>
      <td>Giữ Số đăng ký, Mã PIN, Thời điểm đăng ký; hồ sơ tham chiếu được kiểm tra lại</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Hồ sơ trực tuyến, Dịch vụ công</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> (Tab <code>Hồ sơ chờ nhập liệu</code>) mở <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh02">MH02 - Màn hình Xem chi tiết Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a> &gt; <code>Trình ký</code> hoặc <code>Từ chối</code> &gt; <code>Tiếp tục</code> &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 7 - 9</td>
      <td>Bước 2 của popup trình điền lại thiết lập các cấp của lần trình trước theo <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai">Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a></td>
    </tr>
    <tr>
      <td style="text-align: center;">13</td>
      <td>Từ chối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Hồ sơ giấy</td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> (Tab <code>Hồ sơ chờ nhập liệu</code>) &gt; <code>Xác nhận</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td>Như bước 2; hồ sơ trực tuyến từ chối theo bước 12 Trường hợp 2</td>
    </tr>
  </tbody>
</table>


## 6. Yêu cầu cung cấp thông tin

### 6.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Tab hiển thị |
| :--- | :--- | :--- |
| `Chờ thanh toán` | Hồ sơ trực tuyến phải nộp phí, chưa thanh toán. | Khách hàng: [Quản lý yêu cầu đã đăng ký - Yêu cầu cung cấp thông tin - Website Khách hàng](../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_YC%20Cung%20cap%20thong%20tin.md) |
| `Chờ giải quyết` | Hồ sơ giấy đã thu phí, chờ nhập liệu. | Cán bộ xử lý: `Hồ sơ chờ nhập liệu` |
| `Chờ duyệt` | Hồ sơ trực tuyến đã thanh toán / miễn phí. | Cán bộ xử lý: `Hồ sơ chờ duyệt` |
| `Duyệt chờ ký` | Đã có kết quả tra cứu, chưa trình ký. | Cán bộ xử lý: `Hồ sơ duyệt chờ ký` |
| `Chờ ký` | Đã khóa kết quả tra cứu và file PDF (lá mặt Mẫu số 10d và phần kết quả), chờ người ký ở các cấp `Ký duyệt`. | Người ký ở cấp hiện hành: [Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md) |
| `Chờ ban hành` | Người ký ở cấp cuối đã ký số file kết quả, chờ Văn thư ban hành. Website Khách hàng hiển thị `Chờ ký`. | Văn thư: [Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md); Cán bộ xử lý: `Hồ sơ chờ ban hành` (chỉ xem) |
| `Bị trả lại` | Người ký ở một cấp `Từ chối`, hoặc Văn thư `Trả lại`; áp dụng mọi Nguồn tiếp nhận. | Cán bộ xử lý: Tab `Hồ sơ chờ nhập liệu` |
| `Hoàn thành` | Văn thư đã ban hành văn bản kết quả cung cấp thông tin. | `Hồ sơ đã xử lý`; Khách hàng xem, tải PDF đã ban hành |
| `Bị từ chối` | Cán bộ xử lý từ chối; hồ sơ chuyển thẳng, không có văn bản ký. Không dùng cho trường hợp tra cứu không có dữ liệu ([BR-CCTT-003]). | `Hồ sơ đã xử lý` |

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
      <td rowspan="9">Hồ sơ trực tuyến</td>
      <td rowspan="2" style="text-align: center;">1</td>
      <td rowspan="2">Gửi yêu cầu</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phải nộp phí</td>
      <td>Khách hàng</td>
      <td>Chọn 01 tiêu chí (<code>Số đăng ký</code> / <code>Bên bảo đảm</code> / <code>Số khung</code>) &gt; <code>Gửi yêu cầu</code> (<a href="../../01_Website_Khach_hang/SRS%20yêu%20cầu%20cung%20cấp%20thông%20tin.md">Yêu cầu cung cấp thông tin - Website Khách hàng</a>)</td>
      <td>Không có</td>
      <td><code>Chờ thanh toán</code></td>
      <td>Bước 2: Thanh toán</td>
      <td>Mã hồ sơ <code>CCTT-...</code>; thanh toán không thành công, đối soát: như mục 3 bước 6, 7</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Miễn phí</td>
      <td>Khách hàng</td>
      <td>Như TH1</td>
      <td>Không có</td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 3, 4, 6</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Thanh toán thành công</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Cổng thanh toán trả kết quả thành công</td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 3, 4, 6: Duyệt chờ ký / Trình ký / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">3</td>
      <td>Duyệt chờ ký</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Xử lý hồ sơ</code> (hệ thống tự tra cứu theo tiêu chí Khách hàng đã gửi) &gt; <code>Duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin">MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Duyệt chờ ký</code></td>
      <td>Bước 4, 5, 6: Trình ký / Hủy duyệt / Từ chối</td>
      <td>Lưu kết quả tra cứu (có hoặc không có dữ liệu); tiêu chí tra cứu chỉ đọc</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">4</td>
      <td rowspan="2">Trình ký</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Từ <code>Chờ duyệt</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Xử lý hồ sơ</code> &gt; <code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin">MH04 - Popup Trình ký kết quả cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 9 - 11: Ký duyệt / Ký lỗi / Từ chối</td>
      <td>Sinh, khóa file PDF kết quả (kể cả không có dữ liệu)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Từ <code>Duyệt chờ ký</code> (cả hồ sơ giấy)</td>
      <td>Cán bộ xử lý</td>
      <td><code>Trình ký</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 9 - 11</td>
      <td>Như TH1</td>
    </tr>
    <tr>
      <td style="text-align: center;">5</td>
      <td>Hủy duyệt</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Hủy duyệt</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 3, 4, 6</td>
      <td>Hồ sơ giấy <code>Duyệt chờ ký</code> cũng về <code>Chờ duyệt</code>, xem mục 15</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">6</td>
      <td rowspan="2">Từ chối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Từ <code>Chờ duyệt</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> &gt; nhập <code>Lý do từ chối</code> &gt; <code>Xác nhận từ chối</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin">MH05 - Popup Từ chối yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td>Không trình ký, không có văn bản; tạo yêu cầu hoàn tiền (mục 11)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Từ <code>Duyệt chờ ký</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td>Như TH1</td>
    </tr>
    <tr>
      <td rowspan="2">Hồ sơ giấy</td>
      <td style="text-align: center;">7</td>
      <td>Nhập liệu, duyệt chờ ký</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo hồ sơ</code> &gt; nhập Người yêu cầu, tiêu chí &gt; <code>Tra cứu</code> &gt; <code>Duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin">MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ giải quyết</code></td>
      <td><code>Duyệt chờ ký</code></td>
      <td>Bước 4 (TH2), 5, 6 (TH2)</td>
      <td>Ghi Thời điểm đăng ký; khác quy tắc chung [BR-CCTT-008], xem mục 15</td>
    </tr>
    <tr>
      <td style="text-align: center;">8</td>
      <td>Nhập liệu, trình ký</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo hồ sơ</code> &gt; nhập liệu &gt; <code>Tra cứu</code> &gt; <code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Chờ giải quyết</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 9 - 11</td>
      <td>Không qua <code>Chờ duyệt</code>, <code>Chờ thanh toán</code></td>
    </tr>
    <tr>
      <td rowspan="4">Ký duyệt</td>
      <td rowspan="2" style="text-align: center;">9</td>
      <td rowspan="2">Ký duyệt</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Cấp chưa phải cấp cuối</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Ký duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh03">MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)</a>), hoặc chọn nhiều hồ sơ &gt; <code>Ký duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh04">MH04 - Popup Ký duyệt đồng thời nhiều yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 9 - 11 (cấp tiếp theo)</td>
      <td>Hồ sơ chuyển người ký ở cấp tiếp theo mà người trình đã chọn; cấp bật <code>Ký số</code> thì ký số file kết quả, cấp không bật thì gán chữ ký hoặc chữ ký nháy</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Cấp cuối</td>
      <td>Người ký ở cấp hiện hành</td>
      <td>Như TH1</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ban hành</code></td>
      <td>Bước 12, 13: Ban hành / Trả lại</td>
      <td>Cấp cuối luôn ký số; file đã ký chưa có ngày văn bản; Website Khách hàng hiển thị <code>Chờ ký</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">10</td>
      <td>Ký lỗi</td>
      <td>-</td>
      <td>Người ký ở cấp hiện hành, Hệ thống</td>
      <td><code>Ký duyệt</code> ký số lỗi</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td></td>
      <td>Ký lại</td>
    </tr>
    <tr>
      <td style="text-align: center;">11</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Từ chối</code> &gt; nhập <code>Lý do từ chối</code> &gt; xác nhận (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh03">MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ký</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 14: Cập nhật, trình lại</td>
      <td>Áp dụng mọi cấp, mọi Nguồn tiếp nhận; trả hồ sơ về người trình theo <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai">Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>; kết quả <code>Ký duyệt</code> của các cấp trong lượt trình không còn hiệu lực</td>
    </tr>
    <tr>
      <td rowspan="2">Ban hành</td>
      <td style="text-align: center;">12</td>
      <td>Ban hành</td>
      <td>Văn bản kết quả cung cấp thông tin</td>
      <td>Văn thư</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td>Ngày văn bản lấy theo ngày ban hành; lưu file đã ban hành; đồng bộ file sang Website Khách hàng</td>
    </tr>
    <tr>
      <td style="text-align: center;">13</td>
      <td>Trả lại</td>
      <td>-</td>
      <td>Văn thư</td>
      <td><code>Trả lại</code> &gt; nhập lý do trả lại (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 14: Cập nhật, trình lại</td>
      <td>Áp dụng mọi Nguồn tiếp nhận; văn bản đã ký không được ban hành; người trình trình ký lại từ Cấp 1</td>
    </tr>
    <tr>
      <td rowspan="2">Bị trả lại</td>
      <td rowspan="2" style="text-align: center;">14</td>
      <td rowspan="2">Cập nhật, trình lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Hồ sơ giấy</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> (Tab <code>Hồ sơ chờ nhập liệu</code>) &gt; sửa tiêu chí, <code>Tra cứu</code> lại &gt; <code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 9 - 11</td>
      <td>Tăng phiên bản xử lý; hiển thị khối Thông tin trả lại ([BR-CCTT-009])</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Hồ sơ trực tuyến, Dịch vụ công</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> (Tab <code>Hồ sơ chờ nhập liệu</code>) mở <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin">MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)</a> &gt; <code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 9 - 11</td>
      <td>Bước 2 của popup trình điền lại thiết lập các cấp của lần trình trước theo <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai">Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a></td>
    </tr>
  </tbody>
</table>

## 7. Yêu cầu cung cấp bản sao

### 7.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Tab hiển thị |
| :--- | :--- | :--- |
| `Chờ thanh toán`, `Chờ giải quyết`, `Chờ duyệt`, `Duyệt chờ ký`, `Bị trả lại`, `Bị từ chối` | Như mục 6. | Như mục 6 |
| `Chờ ký` | Bản sao điện tử: đã khóa file dự thảo bản sao; bản sao giấy: không có file. Chờ người ký ở các cấp `Ký duyệt`. | Người ký ở cấp hiện hành: [Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md) |
| `Chờ ban hành` | Chỉ bản sao điện tử: người ký ở cấp cuối đã ký số bản sao, chờ Văn thư ban hành. Website Khách hàng hiển thị `Chờ ký`. | Văn thư: [Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md); Cán bộ xử lý: `Hồ sơ chờ ban hành` (chỉ xem) |
| `Đã duyệt - chờ trả kết quả` | Chỉ bản sao giấy: người ký ở cấp cuối đã `Ký duyệt` (không ký số, không qua Văn thư ban hành), chờ in, sao và trả bản giấy. | Cán bộ xử lý: `Hồ sơ đã xử lý` (Tab Yêu cầu cung cấp bản sao), [MH05 - Popup Xác nhận trả kết quả bản sao giấy - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43256-mh05---man-hinh-danh-sach-va-xac-nhan-tra-ket-qua-ban-sao-giay) |
| `Hoàn thành` | Bản sao điện tử đã được Văn thư ban hành, hoặc bản sao giấy đã trả. | `Hồ sơ đã xử lý`; Khách hàng xem chi tiết hồ sơ gốc, tải bản sao |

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
      <td rowspan="11">Hồ sơ trực tuyến</td>
      <td rowspan="2" style="text-align: center;">1</td>
      <td rowspan="2">Gửi yêu cầu bản sao văn bản chứng nhận</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Phải nộp phí</td>
      <td>Khách hàng</td>
      <td>Nhập <code>Số đăng ký</code>, <code>Loại cung cấp bản sao</code>, <code>Số lượng</code> &gt; <code>Gửi yêu cầu</code> (<a href="../../01_Website_Khach_hang/SRS_YC_cung_cap_ban_sao_van_ban_chung_nhan.md">Yêu cầu cung cấp bản sao văn bản chứng nhận - Website Khách hàng</a>)</td>
      <td>Không có</td>
      <td><code>Chờ thanh toán</code></td>
      <td>Bước 3: Thanh toán</td>
      <td>Hồ sơ gốc phải <code>Hoàn thành</code> ([BR-BS-012]); thanh toán không thành công, đối soát: như mục 3 bước 6, 7</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Miễn phí</td>
      <td>Khách hàng</td>
      <td>Như TH1</td>
      <td>Không có</td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 7</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Gửi yêu cầu bản sao kèm thông báo</td>
      <td>-</td>
      <td>Khách hàng</td>
      <td><code>Tiếp tục</code> &gt; <code>Gửi đăng ký</code> (<a href="../../01_Website_Khach_hang/SRS_YC_cung_cap_ban_sao_kem_thong_bao.md">Yêu cầu cung cấp bản sao kèm thông báo - Website Khách hàng</a>)</td>
      <td>Không có</td>
      <td><code>Chờ thanh toán</code></td>
      <td>Bước 3: Thanh toán</td>
      <td>Không có nhánh miễn phí</td>
    </tr>
    <tr>
      <td style="text-align: center;">3</td>
      <td>Thanh toán thành công</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Cổng thanh toán trả kết quả thành công</td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 7: Duyệt chờ ký / Trình ký / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">4</td>
      <td>Duyệt chờ ký</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Xử lý hồ sơ</code> (tra cứu hồ sơ gốc) &gt; <code>Duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao">MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp bản sao - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Duyệt chờ ký</code></td>
      <td>Bước 5, 6, 7</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">5</td>
      <td rowspan="3">Trình ký</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Bản sao điện tử, từ <code>Chờ duyệt</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Trình ký</code> &gt; xem dự thảo bản sao &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432541-mh03a---popup-trinh-ky-ban-sao-dien-tu">MH03a - Popup Trình ký bản sao điện tử - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 11 - 13</td>
      <td>Khóa file dự thảo bản sao ([BR-BS-004])</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Bản sao giấy, từ <code>Chờ duyệt</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432542-mh03b---popup-trinh-ky-ban-sao-giay">MH03b - Popup Trình ký bản sao giấy - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 11 - 13</td>
      <td>Không sinh file</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Từ <code>Duyệt chờ ký</code> (cả hồ sơ giấy)</td>
      <td>Cán bộ xử lý</td>
      <td><code>Trình ký</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 11 - 13</td>
      <td>Như TH1 / TH2 theo Loại cung cấp bản sao</td>
    </tr>
    <tr>
      <td style="text-align: center;">6</td>
      <td>Hủy duyệt</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Hủy duyệt</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Chờ duyệt</code></td>
      <td>Bước 4, 5, 7</td>
      <td>Hồ sơ giấy, xem mục 15</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">7</td>
      <td rowspan="2">Từ chối</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Từ <code>Chờ duyệt</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> &gt; nhập lý do &gt; <code>Xác nhận từ chối</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao">MH04 - Popup Từ chối yêu cầu cung cấp bản sao - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td>Không trình ký, không có văn bản; tạo yêu cầu hoàn tiền (mục 11)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Từ <code>Duyệt chờ ký</code></td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> tại Tab <code>Hồ sơ duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md">Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Duyệt chờ ký</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td>Như TH1</td>
    </tr>
    <tr>
      <td rowspan="3">Hồ sơ giấy</td>
      <td style="text-align: center;">8</td>
      <td>Nhập liệu, duyệt chờ ký</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo hồ sơ</code> &gt; nhập <code>Số đăng ký</code> &gt; <code>Tra cứu</code> &gt; <code>Duyệt chờ ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432184-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-ban-sao">MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ giải quyết</code></td>
      <td><code>Duyệt chờ ký</code></td>
      <td>Bước 5 (TH3), 6, 7 (TH2)</td>
      <td>Bản sao giấy chỉ do đơn vị đã xử lý hồ sơ gốc cấp</td>
    </tr>
    <tr>
      <td style="text-align: center;">9</td>
      <td>Nhập liệu, trình ký</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Tạo hồ sơ</code> &gt; nhập liệu &gt; <code>Tra cứu</code> &gt; <code>Trình ký</code> &gt; <code>Xác nhận trình ký</code> (MH03a / MH03b)</td>
      <td><code>Chờ giải quyết</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 11 - 13</td>
      <td>Không qua <code>Chờ duyệt</code>, <code>Chờ thanh toán</code> ([BR-BS-008])</td>
    </tr>
    <tr>
      <td style="text-align: center;">10</td>
      <td>Từ chối hồ sơ giấy</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Từ chối</code> &gt; nhập <code>Lý do từ chối</code> &gt; <code>Xác nhận</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432182-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu">MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ giải quyết</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td>Tạo khoản phải hoàn</td>
    </tr>
    <tr>
      <td rowspan="5">Ký duyệt</td>
      <td rowspan="3" style="text-align: center;">11</td>
      <td rowspan="3">Ký duyệt</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Cấp chưa phải cấp cuối</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Ký duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh03">MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp bản sao - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a>), hoặc chọn nhiều hồ sơ &gt; <code>Ký duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh04">MH04 - Popup Ký duyệt đồng thời nhiều yêu cầu cung cấp bản sao - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 11 - 13 (cấp tiếp theo)</td>
      <td>Hồ sơ chuyển người ký ở cấp tiếp theo mà người trình đã chọn; cấp bật <code>Ký số</code> thì ký số bản sao điện tử, cấp không bật thì gán chữ ký hoặc chữ ký nháy</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Cấp cuối, bản sao điện tử</td>
      <td>Người ký ở cấp hiện hành</td>
      <td>Như TH1</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ban hành</code></td>
      <td>Bước 14, 15: Ban hành / Trả lại</td>
      <td>Chỉ bản sao điện tử; cấp cuối luôn ký số; Website Khách hàng hiển thị <code>Chờ ký</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Cấp cuối, bản sao giấy</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Ký duyệt</code> &gt; xác nhận</td>
      <td><code>Chờ ký</code></td>
      <td><code>Đã duyệt - chờ trả kết quả</code></td>
      <td>Bước 17: Xác nhận trả kết quả</td>
      <td>Không ký số, không dùng chứng thư số, không qua Văn thư ban hành; áp dụng cả hồ sơ trực tuyến ([BR-BS-013])</td>
    </tr>
    <tr>
      <td style="text-align: center;">12</td>
      <td>Ký lỗi</td>
      <td>-</td>
      <td>Người ký ở cấp hiện hành, Hệ thống</td>
      <td><code>Ký duyệt</code> ký số lỗi</td>
      <td><code>Chờ ký</code></td>
      <td><code>Chờ ký</code></td>
      <td></td>
      <td>Ký lại</td>
    </tr>
    <tr>
      <td style="text-align: center;">13</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Từ chối</code> &gt; nhập <code>Lý do từ chối</code> &gt; xác nhận (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh03">MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp bản sao - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ký</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 16: Cập nhật, trình lại</td>
      <td>Áp dụng mọi cấp, mọi Nguồn tiếp nhận; trả hồ sơ về người trình theo <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai">Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>; kết quả <code>Ký duyệt</code> của các cấp trong lượt trình không còn hiệu lực</td>
    </tr>
    <tr>
      <td rowspan="2">Ban hành</td>
      <td style="text-align: center;">14</td>
      <td>Ban hành</td>
      <td>Bản sao điện tử</td>
      <td>Văn thư</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td>Lưu file đã ban hành; đồng bộ file sang Website Khách hàng</td>
    </tr>
    <tr>
      <td style="text-align: center;">15</td>
      <td>Trả lại</td>
      <td>-</td>
      <td>Văn thư</td>
      <td><code>Trả lại</code> &gt; nhập lý do trả lại (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 16: Cập nhật, trình lại</td>
      <td>Áp dụng mọi Nguồn tiếp nhận; văn bản đã ký không được ban hành; người trình trình ký lại từ Cấp 1</td>
    </tr>
    <tr>
      <td rowspan="2">Bị trả lại</td>
      <td rowspan="2" style="text-align: center;">16</td>
      <td rowspan="2">Cập nhật, trình lại</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Hồ sơ giấy</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> (Tab <code>Hồ sơ chờ nhập liệu</code>) &gt; sửa <code>Số đăng ký</code> / <code>Loại cung cấp bản sao</code> / <code>Số lượng bản sao</code> &gt; <code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 11 - 13</td>
      <td>[BR-BS-009]</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Hồ sơ trực tuyến, Dịch vụ công</td>
      <td>Cán bộ xử lý</td>
      <td><code>Cập nhật</code> (Tab <code>Hồ sơ chờ nhập liệu</code>) mở <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao">MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp bản sao - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a> &gt; <code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ ký</code></td>
      <td>Bước 11 - 13</td>
      <td>Bước 2 của popup trình điền lại thiết lập các cấp của lần trình trước theo <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai">Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a></td>
    </tr>
    <tr>
      <td>Trả kết quả</td>
      <td style="text-align: center;">17</td>
      <td>Xác nhận trả kết quả</td>
      <td>-</td>
      <td>Cán bộ xử lý</td>
      <td><code>Xác nhận trả kết quả</code> &gt; <code>Có</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43256-mh05---man-hinh-danh-sach-va-xac-nhan-tra-ket-qua-ban-sao-giay">MH05 - Popup Xác nhận trả kết quả bản sao giấy - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Đã duyệt - chờ trả kết quả</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td>Lưu người xác nhận, thời điểm trả kết quả ([BR-BS-010])</td>
    </tr>
  </tbody>
</table>

## 8. Chỉnh lý thông tin, Hủy và Khôi phục đăng ký

### 8.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Người xử lý |
| :--- | :--- | :--- |
| `Chờ duyệt đề nghị` | Đề nghị đã gửi, chờ Lãnh đạo duyệt chủ trương. | Lãnh đạo: Tab Chỉnh lý/Hủy/Khôi phục đăng ký tại [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md) |
| `Bị từ chối đề nghị` | Lãnh đạo từ chối đề nghị; vẫn tính là đề nghị chưa kết thúc. | Cán bộ lập đề nghị |
| `Chờ thực hiện` | Đề nghị đã duyệt, đã phân công Người thực hiện. | Người thực hiện được phân công |
| `Chờ ký số` | Dữ liệu đã đóng băng, file PDF chờ người ký ở các cấp `Ký duyệt`. | Người ký ở cấp hiện hành |
| `Chờ ban hành` | Người ký ở cấp cuối đã ký số văn bản, chờ Văn thư ban hành. | Văn thư: [Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md); Người thực hiện được phân công: Tab `Chờ ban hành` (chỉ theo dõi) |
| `Bị trả lại` | Người ký ở một cấp `Từ chối`, hoặc Văn thư `Trả lại`. | Người thực hiện được phân công |
| `Hoàn thành` | Văn thư đã ban hành văn bản, dữ liệu hồ sơ đã cập nhật. | Xem |

- 04 Loại đề nghị: `Chỉnh lý thông tin sai sót`, `Hủy đăng ký (Toàn phần)`, `Hủy đăng ký (Một phần)`, `Khôi phục hủy đăng ký`.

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
      <td rowspan="2">Lập đề nghị</td>
      <td rowspan="2" style="text-align: center;">1</td>
      <td rowspan="2">Gửi đề nghị</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Lập mới</td>
      <td>Cán bộ lập đề nghị</td>
      <td><code>Lập đề nghị mới</code> &gt; chọn Loại đề nghị, <code>Tra cứu</code> Số đăng ký, nhập căn cứ, lý do &gt; <code>Gửi đề nghị</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh02">MH02 - Màn hình Lập đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td>Không có</td>
      <td><code>Chờ duyệt đề nghị</code></td>
      <td>Bước 2, 3: Duyệt đề nghị / Từ chối đề nghị</td>
      <td>Sinh Mã đề nghị <code>ĐN-YYYY/STT</code>; kiểm tra hồ sơ gốc và đề nghị khác chưa kết thúc</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Từ nhóm phiếu trùng lặp</td>
      <td>Cán bộ lập đề nghị</td>
      <td><code>Lập đề nghị Hủy đăng ký</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh02">MH02 - Màn hình Xem chi tiết nhóm phiếu trùng lặp - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)</a>) &gt; <code>Gửi đề nghị</code></td>
      <td>Không có</td>
      <td><code>Chờ duyệt đề nghị</code></td>
      <td>Bước 2, 3</td>
      <td>Số đăng ký lần đầu điền sẵn</td>
    </tr>
    <tr>
      <td rowspan="3">Duyệt đề nghị</td>
      <td style="text-align: center;">2</td>
      <td>Duyệt đề nghị</td>
      <td>-</td>
      <td>Lãnh đạo duyệt đề nghị</td>
      <td><code>Duyệt đề nghị</code> &gt; chọn Người thực hiện, Hạn hoàn thành, Ý kiến chỉ đạo &gt; <code>Xác nhận duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh04">MH04 - Popup Duyệt đề nghị và Phân công người thực hiện - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt đề nghị</code></td>
      <td><code>Chờ thực hiện</code></td>
      <td>Bước 5: Thực hiện, trình ký</td>
      <td>Không ký số; hồ sơ gốc không còn đủ điều kiện thì báo lỗi, giữ <code>Chờ duyệt đề nghị</code></td>
    </tr>
    <tr>
      <td style="text-align: center;">3</td>
      <td>Từ chối đề nghị</td>
      <td>-</td>
      <td>Lãnh đạo duyệt đề nghị</td>
      <td><code>Từ chối đề nghị</code> &gt; nhập lý do &gt; <code>Xác nhận từ chối</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh05">MH05 - Popup Từ chối đề nghị - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ duyệt đề nghị</code></td>
      <td><code>Bị từ chối đề nghị</code></td>
      <td>Bước 4: Cập nhật, gửi lại</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">4</td>
      <td>Cập nhật, gửi lại</td>
      <td>-</td>
      <td>Cán bộ lập đề nghị</td>
      <td><code>Cập nhật đề nghị</code> &gt; <code>Tra cứu</code> lại &gt; <code>Gửi đề nghị</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh02">MH02 - Màn hình Lập đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Bị từ chối đề nghị</code></td>
      <td><code>Chờ duyệt đề nghị</code></td>
      <td>Bước 2, 3</td>
      <td>Giữ Mã đề nghị</td>
    </tr>
    <tr>
      <td rowspan="1">Thực hiện</td>
      <td style="text-align: center;">5</td>
      <td>Thực hiện, trình ký</td>
      <td>-</td>
      <td>Người thực hiện được phân công</td>
      <td><code>Thực hiện đề nghị</code> &gt; cập nhật dữ liệu (Chỉnh lý) &gt; <code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh06">MH06 - Popup Trình ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ thực hiện</code></td>
      <td><code>Chờ ký số</code></td>
      <td>Bước 6, 7, 8: Ký duyệt / Ký lỗi / Từ chối</td>
      <td>Đóng băng phiên bản; file PDF Văn bản chỉnh lý / Văn bản xác nhận hủy / Quyết định khôi phục đăng ký</td>
    </tr>
    <tr>
      <td rowspan="4">Ký duyệt</td>
      <td rowspan="2" style="text-align: center;">6</td>
      <td rowspan="2">Ký duyệt</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Cấp chưa phải cấp cuối</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Ký duyệt</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh06">MH06 - Màn hình Ký duyệt / Từ chối hồ sơ trình ký - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ký số</code></td>
      <td><code>Chờ ký số</code></td>
      <td>Bước 6 - 8 (cấp tiếp theo)</td>
      <td>Hồ sơ chuyển người ký ở cấp tiếp theo mà người trình đã chọn; cấp bật <code>Ký số</code> thì ký số văn bản, cấp không bật thì gán chữ ký hoặc chữ ký nháy</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Cấp cuối</td>
      <td>Người ký ở cấp hiện hành</td>
      <td>Như TH1</td>
      <td><code>Chờ ký số</code></td>
      <td><code>Chờ ban hành</code></td>
      <td>Bước 9, 10: Ban hành / Trả lại</td>
      <td>Cấp cuối luôn ký số; dữ liệu hồ sơ chưa được cập nhật</td>
    </tr>
    <tr>
      <td style="text-align: center;">7</td>
      <td>Ký lỗi</td>
      <td>-</td>
      <td>Người ký ở cấp hiện hành, Hệ thống</td>
      <td><code>Ký duyệt</code> ký số lỗi</td>
      <td><code>Chờ ký số</code></td>
      <td><code>Chờ ký số</code></td>
      <td></td>
      <td>Ký lại. Hồ sơ đã xóa đăng ký, đã hủy toàn phần hoặc số hủy đã được khôi phục thì người ký <code>Từ chối</code> để trả hồ sơ</td>
    </tr>
    <tr>
      <td style="text-align: center;">8</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Người ký ở cấp hiện hành</td>
      <td><code>Từ chối</code> &gt; nhập <code>Lý do từ chối</code> &gt; xác nhận (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh06">MH06 - Màn hình Ký duyệt / Từ chối hồ sơ trình ký - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ký số</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 11: Sửa, trình ký lại</td>
      <td>Áp dụng mọi cấp, mọi Nguồn tiếp nhận; trả hồ sơ về người trình theo <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-tu-choi-trinh-lai">Từ chối và trình lại - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)</a>; kết quả <code>Ký duyệt</code> của các cấp trong lượt trình không còn hiệu lực</td>
    </tr>
    <tr>
      <td rowspan="4">Ban hành</td>
      <td rowspan="3" style="text-align: center;">9</td>
      <td rowspan="3">Ban hành</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Chỉnh lý thông tin sai sót</td>
      <td>Văn thư</td>
      <td><code>Đóng dấu, ban hành</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td>Cập nhật phiên bản sai sót và các phiên bản sau; đồng bộ Website Khách hàng</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Hủy đăng ký (Toàn phần / Một phần)</td>
      <td>Văn thư</td>
      <td>Như TH1</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td>Sinh Số đăng ký hủy; tài sản được hủy chuyển <code>Đã hủy</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Khôi phục hủy đăng ký</td>
      <td>Văn thư</td>
      <td>Như TH1</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Hoàn thành</code></td>
      <td>Kết thúc</td>
      <td>Tài sản thuộc Số đăng ký hủy trở lại trạng thái trước khi hủy</td>
    </tr>
    <tr>
      <td style="text-align: center;">10</td>
      <td>Trả lại</td>
      <td>-</td>
      <td>Văn thư</td>
      <td><code>Trả lại</code> &gt; nhập lý do trả lại (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-mh02">MH02 - Màn hình Đóng dấu, ban hành / Trả lại - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chờ ban hành</code></td>
      <td><code>Bị trả lại</code></td>
      <td>Bước 11: Sửa, trình ký lại</td>
      <td>Áp dụng mọi Nguồn tiếp nhận; văn bản đã ký không được ban hành; người trình trình ký lại từ Cấp 1</td>
    </tr>
    <tr>
      <td>Bị trả lại</td>
      <td style="text-align: center;">11</td>
      <td>Sửa, trình ký lại</td>
      <td>-</td>
      <td>Người thực hiện được phân công</td>
      <td><code>Sửa hồ sơ trình ký</code> &gt; <code>Trình ký</code> &gt; <code>Tiếp tục</code> &gt; thiết lập các cấp trình ký &gt; <code>Trình Lãnh đạo</code></td>
      <td><code>Bị trả lại</code></td>
      <td><code>Chờ ký số</code></td>
      <td>Bước 6, 7, 8</td>
      <td>Hiển thị khối Thông tin trả lại</td>
    </tr>
  </tbody>
</table>

## 9. Mã số sử dụng CSDL

### 9.1. Danh sách trạng thái

| Trạng thái | Ý nghĩa ngắn | Thao tác của Cán bộ nghiệp vụ |
| :--- | :--- | :--- |
| `Lưu nháp` | Yêu cầu đã lưu, mã số dự kiến chưa dùng được. | `Sửa`, `Xóa` |
| `Chờ thanh toán` | Yêu cầu của Khách hàng chờ nộp phí. | `Kích hoạt`, `Từ chối` |
| `Hoạt động` | Mã số tra cứu được. | `Khóa` |
| `Hết hạn` | Mã thường xuyên quá ngày hết hạn (31/12 năm cấp). | `Gia hạn` |
| `Khóa` | Mã bị tạm khóa kèm lý do. | `Mở khóa` |
| `Ngưng sử dụng` | Mã không còn dùng được. | Chỉ xem |
| `Bị từ chối` | Yêu cầu chờ thanh toán bị từ chối. | `Tạo bản sao` |
| `Đã sử dụng` | Mã một lần đã dùng cho 01 lượt tra cứu ([Tra cứu theo mã số CSDL - Website Khách hàng](../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md)). | Chỉ xem |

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
      <td rowspan="3">Lập yêu cầu</td>
      <td style="text-align: center;">1</td>
      <td>Lưu nháp</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ</td>
      <td><code>Lưu nháp</code> (MH02 - Popup Tạo mới/Chỉnh sửa yêu cầu cấp mã số sử dụng CSDL)</td>
      <td>Không có / <code>Lưu nháp</code></td>
      <td><code>Lưu nháp</code></td>
      <td>Bước 2, 3: Cấp mã / Xóa</td>
      <td>Sinh Mã yêu cầu <code>RQ-YYYYMMDD-XXXX</code>, mã số dự kiến</td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Cấp mã</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ</td>
      <td><code>Cấp mã</code> (MH02)</td>
      <td>Không có / <code>Lưu nháp</code></td>
      <td><code>Hoạt động</code></td>
      <td>Bước 8: Khóa</td>
      <td>Ghi nhận đóng phí; email thông báo</td>
    </tr>
    <tr>
      <td style="text-align: center;">3</td>
      <td>Xóa</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ</td>
      <td><code>Xóa</code> &gt; xác nhận (MH07)</td>
      <td><code>Lưu nháp</code></td>
      <td>Không còn (xóa bản ghi)</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="4">Yêu cầu của Khách hàng</td>
      <td style="text-align: center;">4</td>
      <td>Gửi yêu cầu cấp mã</td>
      <td>-</td>
      <td>Khách hàng</td>
      <td>Cấp mã Thường xuyên / Cấp mã Một lần (<a href="../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md">Tra cứu theo mã số CSDL - Website Khách hàng</a>)</td>
      <td>Không có</td>
      <td><code>Chờ thanh toán</code></td>
      <td>Bước 5, 6, 7: Thanh toán / Kích hoạt / Từ chối</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">5</td>
      <td>Thanh toán thành công</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Cổng thanh toán trả kết quả thành công, hoặc đối soát khớp</td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Hoạt động</code></td>
      <td>Bước 8, 11</td>
      <td>Biên lai; email kích hoạt</td>
    </tr>
    <tr>
      <td style="text-align: center;">6</td>
      <td>Kích hoạt</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ</td>
      <td><code>Kích hoạt</code> (MH03 - Popup Kích hoạt)</td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Hoạt động</code></td>
      <td>Bước 8, 11</td>
      <td>Đối soát chứng từ; Số biên lai / Mã giao dịch không trùng ([BR-DK-028])</td>
    </tr>
    <tr>
      <td style="text-align: center;">7</td>
      <td>Từ chối</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ</td>
      <td><code>Từ chối</code> &gt; nhập lý do (MH04 - Popup Từ chối)</td>
      <td><code>Chờ thanh toán</code></td>
      <td><code>Bị từ chối</code></td>
      <td>Kết thúc</td>
      <td><code>Tạo bản sao</code> lập yêu cầu mới, yêu cầu gốc giữ <code>Bị từ chối</code></td>
    </tr>
    <tr>
      <td rowspan="4">Mã số</td>
      <td style="text-align: center;">8</td>
      <td>Khóa</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ</td>
      <td><code>Khóa</code> &gt; nhập lý do (MH06 - Popup Khóa / Mở khóa)</td>
      <td><code>Hoạt động</code></td>
      <td><code>Khóa</code></td>
      <td>Bước 9: Mở khóa</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">9</td>
      <td>Mở khóa</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ</td>
      <td><code>Mở khóa</code> &gt; nhập lý do (MH06)</td>
      <td><code>Khóa</code></td>
      <td><code>Hoạt động</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">10</td>
      <td>Gia hạn</td>
      <td>-</td>
      <td>Cán bộ nghiệp vụ</td>
      <td><code>Gia hạn</code> (MH05 - Popup Gia hạn)</td>
      <td><code>Hết hạn</code></td>
      <td><code>Hoạt động</code></td>
      <td></td>
      <td>Ngày hết hạn mới 31/12 năm gia hạn</td>
    </tr>
    <tr>
      <td style="text-align: center;">11</td>
      <td>Sử dụng mã một lần</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Tra cứu thành công bằng mã một lần (<a href="../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md">Tra cứu theo mã số CSDL - Website Khách hàng</a>)</td>
      <td><code>Hoạt động</code></td>
      <td><code>Đã sử dụng</code></td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
  </tbody>
</table>

- Chuyển `Hoạt động` → `Hết hạn` và chuyển sang `Ngưng sử dụng`: SRS chưa đặc tả thao tác, xem mục 15.

## 10. Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác

### 10.1. Danh sách trạng thái

| Đối tượng | Trạng thái | Ý nghĩa ngắn |
| :--- | :--- | :--- |
| Bản ghi | `Hiệu lực` | Đã ghi nhận; dùng cho tra cứu nội bộ, báo cáo, cảnh báo trùng. |
| Bản ghi | `Đã hủy` | Hủy do nhận nhầm; không xóa vật lý, không khôi phục. |
| Hồ sơ (các bản ghi cùng Loại tài sản, Cơ quan đăng ký, Số Giấy chứng nhận) | `Đang bảo đảm` / `Đã xóa đăng ký` | Hệ thống tính lại theo bản ghi `Hiệu lực`. |
| Tài sản | `Đang bảo đảm` / `Đã giải chấp` | Hệ thống tính lại theo nội dung hiện hành. |

- Áp dụng tab Quyền sử dụng đất, tài sản gắn liền với đất; Tàu bay ([Nhận dữ liệu BPBĐ bằng tàu bay - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bay.md)); Tàu biển ([Nhận dữ liệu BPBĐ bằng tàu biển - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bien.md)); khác nhau ở bộ trường và quy tắc kiểm tra.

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
      <td rowspan="5">Nhận dữ liệu</td>
      <td style="text-align: center;">1</td>
      <td>Nhận từ Excel</td>
      <td>-</td>
      <td>Người dùng nhận dữ liệu</td>
      <td><code>Nhận từ Excel</code> &gt; chọn tệp &gt; <code>Kiểm tra dữ liệu</code> &gt; <code>Ghi nhận [N] hồ sơ</code> &gt; <code>Đồng ý</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh02">MH02 - Popup Nhận dữ liệu từ Excel - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td>Không có</td>
      <td>Bản ghi <code>Hiệu lực</code></td>
      <td>Bước 3, 4: Sửa / Hủy bản ghi</td>
      <td>Chỉ ghi hồ sơ hợp lệ; sinh Mã lô <code>LO-[yyyy]-[4 chữ số]</code>; N = 0 thì báo lỗi, không ghi</td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Thêm mới thủ công</td>
      <td>-</td>
      <td>Người dùng nhận dữ liệu</td>
      <td><code>Thêm mới</code> &gt; <code>Lưu</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh04">MH04 - Màn hình Thêm mới/Sửa hồ sơ - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td>Không có</td>
      <td>Bản ghi <code>Hiệu lực</code></td>
      <td>Bước 3, 4</td>
      <td>Cảnh báo chưa có hồ sơ gốc / trùng tài sản: chọn <code>Đồng ý</code> để lưu</td>
    </tr>
    <tr>
      <td style="text-align: center;">3</td>
      <td>Sửa</td>
      <td>-</td>
      <td>Người dùng nhận dữ liệu</td>
      <td><code>Sửa</code> &gt; nhập <code>Lý do sửa</code> &gt; <code>Lưu</code> (MH04)</td>
      <td>Bản ghi <code>Hiệu lực</code></td>
      <td>Bản ghi <code>Hiệu lực</code></td>
      <td></td>
      <td>Không sửa Loại tài sản, Loại đăng ký</td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">4</td>
      <td rowspan="2">Hủy bản ghi</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> 01 bản ghi</td>
      <td>Người dùng nhận dữ liệu</td>
      <td><code>Hủy bản ghi</code> &gt; nhập <code>Lý do hủy</code> &gt; <code>Lưu</code></td>
      <td>Bản ghi <code>Hiệu lực</code></td>
      <td>Bản ghi <code>Đã hủy</code></td>
      <td>Kết thúc</td>
      <td>Bản ghi Đăng ký lần đầu còn bản ghi <code>Hiệu lực</code> khác cùng hồ sơ: không cho hủy</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Nhiều bản ghi</td>
      <td>Người dùng nhận dữ liệu</td>
      <td><code>Hủy bản ghi đã chọn ([N])</code> &gt; nhập <code>Lý do hủy</code> &gt; <code>Lưu</code></td>
      <td>Bản ghi <code>Hiệu lực</code></td>
      <td>Bản ghi <code>Đã hủy</code></td>
      <td>Kết thúc</td>
      <td>Cùng Lý do hủy</td>
    </tr>
    <tr>
      <td rowspan="4">Tính lại tình trạng</td>
      <td rowspan="4" style="text-align: center;">5</td>
      <td rowspan="4">Ghi nhận bản ghi</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Bản ghi đầu tiên <code>Hiệu lực</code> của hồ sơ</td>
      <td>Hệ thống</td>
      <td>Sau bước 1, 2</td>
      <td>Không có</td>
      <td>Hồ sơ <code>Đang bảo đảm</code>; tài sản <code>Đang bảo đảm</code></td>
      <td></td>
      <td>Liên kết theo Số Giấy chứng nhận</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Bản ghi Xóa đăng ký <code>Hiệu lực</code></td>
      <td>Hệ thống</td>
      <td>Sau bước 1, 2</td>
      <td>Hồ sơ <code>Đang bảo đảm</code></td>
      <td>Hồ sơ <code>Đã xóa đăng ký</code>; tài sản <code>Đã giải chấp</code></td>
      <td></td>
      <td>Chặn ghi nhận thêm thay đổi</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Đăng ký thay đổi rút bớt tài sản</td>
      <td>Hệ thống</td>
      <td>Sau bước 1, 2</td>
      <td>Tài sản <code>Đang bảo đảm</code></td>
      <td>Tài sản <code>Đã giải chấp</code></td>
      <td></td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 4:</b> Hủy bản ghi Xóa đăng ký</td>
      <td>Hệ thống</td>
      <td>Sau bước 4</td>
      <td>Hồ sơ <code>Đã xóa đăng ký</code></td>
      <td>Hồ sơ <code>Đang bảo đảm</code>; tài sản <code>Đang bảo đảm</code> (thuộc nội dung hiện hành)</td>
      <td></td>
      <td></td>
    </tr>
  </tbody>
</table>

## 11. Thanh toán trực tuyến, đối soát, hoàn tiền

### 11.1. Danh sách trạng thái

| Đối tượng | Trạng thái | Ý nghĩa ngắn |
| :--- | :--- | :--- |
| Giao dịch thanh toán | `Đang xử lý` / `Thành công` / `Thất bại` / `Bị hủy` / `Hết hạn` | Phiên thanh toán của Khách hàng trên Cổng thanh toán. |
| Bản ghi tra soát | `Chờ xử lý` / `Đang xử lý` / `Đã xử lý` / `Chưa gán` | Lệch số tiền, nghi vấn; giao dịch không tìm thấy hồ sơ (`Chưa gán`). |
| Yêu cầu hoàn tiền | `Chờ gửi yêu cầu hoàn tiền` / `Đã gửi yêu cầu hoàn tiền` / `Hoàn tiền thành công` / `Hoàn tiền thất bại` / `Cần xử lý thủ công` | Phát sinh khi từ chối hồ sơ trực tuyến đã thanh toán. |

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
      <td rowspan="4">Thanh toán</td>
      <td style="text-align: center;">1</td>
      <td>Khởi tạo giao dịch</td>
      <td>-</td>
      <td>Khách hàng, Hệ thống</td>
      <td><code>Thanh toán</code> (<a href="../../01_Website_Khach_hang/SRS_Thanh%20toan%20truc%20tuyen.md">Thanh toán trực tuyến - Website Khách hàng</a>)</td>
      <td>Hồ sơ <code>Chờ thanh toán</code></td>
      <td>Giao dịch <code>Đang xử lý</code></td>
      <td>Bước 2</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="3" style="text-align: center;">2</td>
      <td rowspan="3">Nhận kết quả</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Thành công</td>
      <td>Hệ thống</td>
      <td>Cổng thanh toán trả kết quả</td>
      <td>Giao dịch <code>Đang xử lý</code></td>
      <td>Giao dịch <code>Thành công</code></td>
      <td>Kết thúc</td>
      <td>Hồ sơ sang <code>Chờ duyệt</code> (mục 3 bước 5) hoặc mã số <code>Hoạt động</code> (mục 9 bước 5)</td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Thất bại</td>
      <td>Hệ thống</td>
      <td>Cổng thanh toán trả kết quả</td>
      <td>Giao dịch <code>Đang xử lý</code></td>
      <td>Giao dịch <code>Thất bại</code></td>
      <td>Kết thúc</td>
      <td>Hồ sơ giữ <code>Chờ thanh toán</code></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 3:</b> Bị hủy / Hết hạn</td>
      <td>Hệ thống</td>
      <td>Cổng thanh toán trả kết quả</td>
      <td>Giao dịch <code>Đang xử lý</code></td>
      <td>Giao dịch <code>Bị hủy</code> / <code>Hết hạn</code></td>
      <td>Kết thúc</td>
      <td>Hồ sơ giữ <code>Chờ thanh toán</code></td>
    </tr>
    <tr>
      <td rowspan="2">Đối soát</td>
      <td style="text-align: center;">3</td>
      <td>Phát hiện sai lệch</td>
      <td>-</td>
      <td>Hệ thống (tác vụ đối soát)</td>
      <td>Theo lịch <a href="../../03_Website_Quan_tri/01_Quan_tri_he_thong/Job_doi_soat_thanh_toan_tu_dong.md">Job đối soát thanh toán tự động - Quản trị hệ thống (Website Quản trị)</a></td>
      <td>Không có</td>
      <td>Bản ghi tra soát <code>Chờ xử lý</code> / <code>Chưa gán</code></td>
      <td>Bước 4</td>
      <td>Kèm mục 3 bước 7</td>
    </tr>
    <tr>
      <td style="text-align: center;">4</td>
      <td>Xử lý tra soát</td>
      <td>-</td>
      <td>Cán bộ thu phí</td>
      <td>Cập nhật hướng xử lý tại <a href="../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md">Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)</a></td>
      <td>Bản ghi tra soát <code>Chờ xử lý</code> / <code>Chưa gán</code></td>
      <td>Bản ghi tra soát <code>Đang xử lý</code> / <code>Đã xử lý</code></td>
      <td></td>
      <td>SRS chưa đặc tả bước chuyển chi tiết, xem mục 15</td>
    </tr>
    <tr>
      <td rowspan="6">Hoàn tiền</td>
      <td style="text-align: center;">5</td>
      <td>Tạo yêu cầu hoàn tiền</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Cán bộ xử lý / Lãnh đạo từ chối hồ sơ trực tuyến đã thanh toán (mục 5 bước 10 Trường hợp 2; mục 6 bước 6; mục 7 bước 7)</td>
      <td>Không có</td>
      <td><code>Chờ gửi yêu cầu hoàn tiền</code></td>
      <td>Bước 6</td>
      <td></td>
    </tr>
    <tr>
      <td rowspan="2" style="text-align: center;">6</td>
      <td rowspan="2">Gửi yêu cầu hoàn tiền</td>
      <td><b style="color:#dc2626">Trường hợp 1:</b> Gửi được</td>
      <td>Hệ thống (tác vụ đối soát)</td>
      <td>Gửi theo giao dịch gốc</td>
      <td><code>Chờ gửi yêu cầu hoàn tiền</code></td>
      <td><code>Đã gửi yêu cầu hoàn tiền</code></td>
      <td>Bước 7</td>
      <td></td>
    </tr>
    <tr>
      <td><b style="color:#dc2626">Trường hợp 2:</b> Không tìm thấy giao dịch gốc / Cổng không hỗ trợ / lỗi</td>
      <td>Hệ thống (tác vụ đối soát)</td>
      <td>Gửi theo giao dịch gốc</td>
      <td><code>Chờ gửi yêu cầu hoàn tiền</code> / <code>Đã gửi yêu cầu hoàn tiền</code></td>
      <td><code>Cần xử lý thủ công</code></td>
      <td>Bước 8, 9</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">7</td>
      <td>Nhận phản hồi</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Cổng trả kết quả</td>
      <td><code>Đã gửi yêu cầu hoàn tiền</code></td>
      <td><code>Hoàn tiền thành công</code> / <code>Hoàn tiền thất bại</code></td>
      <td>Kết thúc / Bước 8</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">8</td>
      <td>Gửi lại</td>
      <td>-</td>
      <td>Cán bộ thu phí</td>
      <td>Gửi lại yêu cầu hoàn tiền (<a href="../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md">Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)</a>)</td>
      <td><code>Hoàn tiền thất bại</code> / <code>Cần xử lý thủ công</code></td>
      <td><code>Đã gửi yêu cầu hoàn tiền</code></td>
      <td>Bước 7</td>
      <td></td>
    </tr>
    <tr>
      <td style="text-align: center;">9</td>
      <td>Đóng xử lý thủ công</td>
      <td>-</td>
      <td>Cán bộ thu phí</td>
      <td>Cập nhật xử lý thủ công, đính kèm chứng từ &gt; Đóng xử lý (<a href="../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md">Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)</a>)</td>
      <td><code>Cần xử lý thủ công</code></td>
      <td>Đã đóng</td>
      <td>Kết thúc</td>
      <td></td>
    </tr>
  </tbody>
</table>

## 12. Nhóm phiếu trùng lặp

### 12.1. Danh sách trạng thái

| Trạng thái rà soát | Ý nghĩa ngắn |
| :--- | :--- |
| `Chưa rà soát` | Nhóm từ 02 Phiếu đăng ký trở lên có cùng tài sản ([BR-DK-037]); hiển thị nhãn `Có hồ sơ trùng`, cảnh báo khi Duyệt / Trình ký. |
| `Đã rà soát` | Đã đánh dấu kèm Kết quả rà soát, Ghi chú rà soát; không hiển thị nhãn, không cảnh báo. |

- Nhóm không làm thay đổi trạng thái Phiếu đăng ký.

### 12.2. Bảng chuyển trạng thái theo thao tác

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
      <td rowspan="3">Nhóm trùng lặp</td>
      <td style="text-align: center;">1</td>
      <td>Tạo nhóm / bổ sung phiếu</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Phiếu Đăng ký lần đầu / Đăng ký thay đổi sang <code>Chờ duyệt</code></td>
      <td>Không có / <code>Đã rà soát</code></td>
      <td><code>Chưa rà soát</code></td>
      <td>Bước 2: Đánh dấu đã rà soát</td>
      <td>Nhóm đã rà soát có thêm phiếu mới: tự đưa về <code>Chưa rà soát</code>, giữ lịch sử rà soát</td>
    </tr>
    <tr>
      <td style="text-align: center;">2</td>
      <td>Đánh dấu đã rà soát</td>
      <td>-</td>
      <td>Cán bộ xử lý / Người ký ở cấp hiện hành</td>
      <td><code>Đánh dấu đã rà soát</code> &gt; chọn <code>Kết quả rà soát</code>, nhập <code>Ghi chú rà soát</code> &gt; <code>Xác nhận</code> (<a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh03">MH03 - Popup Đánh dấu đã rà soát - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)</a>)</td>
      <td><code>Chưa rà soát</code></td>
      <td><code>Đã rà soát</code></td>
      <td></td>
      <td>Có tại <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md">Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)</a>, <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md">Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a>, <a href="../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md">Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)</a> ([BR-DK-038])</td>
    </tr>
    <tr>
      <td style="text-align: center;">3</td>
      <td>Đóng nhóm</td>
      <td>-</td>
      <td>Hệ thống</td>
      <td>Nhóm còn dưới 02 phiếu (Từ chối, Xóa đăng ký / Hủy đăng ký, rút bớt tài sản, chỉnh lý)</td>
      <td><code>Chưa rà soát</code> / <code>Đã rà soát</code></td>
      <td>Nhóm đóng (không hiển thị)</td>
      <td>Kết thúc</td>
      <td>Giữ lịch sử nhóm</td>
    </tr>
  </tbody>
</table>

## 13. Trạng thái tài sản và hồ sơ gốc khi Phiếu đăng ký hoàn thành

| Loại đăng ký / đề nghị | Hồ sơ gốc | Tài sản |
| :--- | :--- | :--- |
| `Đăng ký lần đầu` | Tạo hồ sơ gốc (phiên bản 01), cấp Mã PIN | Toàn bộ `Đang bảo đảm` |
| `Đăng ký thay đổi` | Phiên bản mới là phiên bản hiện hành; không cấp Mã PIN | Bổ sung: `Đang bảo đảm`; rút bớt: `Đã giải chấp`; sửa thông tin: giữ trạng thái |
| `Xóa đăng ký` | Chấm dứt hiệu lực; thông báo xử lý đang hiệu lực chấm dứt ("Chấm dứt do Xóa đăng ký") | Tài sản chưa `Đã giải chấp`, `Đã hủy` (kể cả `Đang xử lý tài sản`): `Đã giải chấp` |
| `Thông báo xử lý tài sản bảo đảm lần đầu` | Có thông báo xử lý đang hiệu lực; tài sản chưa đăng ký BPBĐ: tạo hồ sơ thông báo mới, cấp Mã PIN | Thuộc thông báo: `Đang xử lý tài sản` |
| `Thay đổi thông báo xử lý tài sản bảo đảm` | Phiên bản thông báo mới | Bổ sung xử lý: `Đang xử lý tài sản`; rút khỏi thông báo: `Đang bảo đảm` |
| `Xóa đăng ký thông báo xử lý tài sản bảo đảm` | Thông báo chấm dứt hiệu lực | Thuộc thông báo: `Đang bảo đảm` (tài sản chưa đăng ký BPBĐ: `Đã giải chấp`) |
| `Hủy đăng ký` (mục 8) | Sinh Số đăng ký hủy; hủy toàn phần chặn giao dịch tiếp theo | Được hủy: `Đã hủy` |
| `Khôi phục hủy đăng ký` (mục 8) | Khôi phục hiệu lực | Trở lại trạng thái trước khi hủy |

- Căn cứ: [BR-DK-039] tại [Danh mục và Phụ lục - Tài liệu tổng hợp](../04_Danh_muc_va_Phu_luc.md).

## 14. Tổng hợp số lượng

| Nhóm hồ sơ | Số trạng thái | Số dòng chuyển trạng thái |
| :--- | :-: | :-: |
| Phiếu đăng ký - nộp trực tuyến (mục 3) | 3 (cộng các trạng thái mục 5) | 13 |
| Hồ sơ giấy - tiếp nhận, thu phí, hoàn phí (mục 4) | 2 trạng thái hồ sơ; 3 khoản phải thu; 3 khoản phải hoàn | 4 |
| Phiếu đăng ký - nhập liệu, xử lý, ký duyệt (mục 5) | 8 | 18 |
| Yêu cầu cung cấp thông tin (mục 6) | 9 | 19 |
| Yêu cầu cung cấp bản sao (mục 7) | 10 | 24 |
| Chỉnh lý thông tin, Hủy và Khôi phục đăng ký (mục 8) | 7 | 15 |
| Mã số sử dụng CSDL (mục 9) | 8 | 11 |
| Nhận dữ liệu từ cơ quan đăng ký khác (mục 10) | 2 bản ghi; 2 hồ sơ; 2 tài sản | 9 |
| Thanh toán trực tuyến, đối soát, hoàn tiền (mục 11) | 5 giao dịch; 4 tra soát; 5 hoàn tiền | 12 |
| Nhóm phiếu trùng lặp (mục 12) | 2 | 3 |

## 15. Điểm lệch giữa SRS, quy tắc chung, cần xác nhận

| STT | Nội dung | Nguồn | Khuyến nghị |
| :-- | :--- | :--- | :--- |
| 1 | Quy tắc chung Yêu cầu cung cấp thông tin ghi luồng cũ: trình duyệt "Chờ tiếp nhận" → "Chờ duyệt", Lãnh đạo duyệt rồi "Chờ ký"; SRS chức năng: Cán bộ `Duyệt chờ ký` / `Trình ký` từ `Chờ duyệt`, Lãnh đạo ký số tại `Chờ ký`. | [BR-CCTT-003], [BR-CCTT-004] tại [Danh mục và Phụ lục - Tài liệu tổng hợp](../04_Danh_muc_va_Phu_luc.md); [Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md); [Yêu cầu cung cấp thông tin - Website Khách hàng](../../01_Website_Khach_hang/SRS%20yêu%20cầu%20cung%20cấp%20thông%20tin.md) | Sửa quy tắc chung theo SRS chức năng (bảng này vẽ theo SRS chức năng). |
| 2 | Quy tắc từ chối bản sao: Cán bộ từ chối hồ sơ trực tuyến ở "Chờ tiếp nhận", Lãnh đạo từ chối ở "Chờ duyệt"; SRS chức năng: Cán bộ từ chối ở `Chờ duyệt`, Lãnh đạo chỉ từ chối hồ sơ giấy ở `Chờ ký`. | [BR-BS-007]; [Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md); [Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md) | Đã sửa [BR-BS-007] theo SRS chức năng: Cán bộ từ chối hồ sơ trực tuyến ở `Chờ duyệt`, `Duyệt chờ ký`; người ký ở các cấp không từ chối yêu cầu, thao tác `Từ chối` tại màn Ký duyệt là trả hồ sơ về người trình. |
| 3 | Hồ sơ giấy Yêu cầu cung cấp thông tin: quy tắc chung ghi không dùng `Duyệt chờ ký`; SRS nhập liệu có nút `Duyệt chờ ký`. | [BR-CCTT-008], [BR-DK-026], [BR-UCPS-001]; [Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md) | Chốt có hay không `Duyệt chờ ký`, sửa nơi còn lại. |
| 4 | `Hủy duyệt` hồ sơ giấy (Yêu cầu cung cấp thông tin, bản sao) ở `Duyệt chờ ký`: SRS chuyển về `Chờ duyệt`, trong khi hồ sơ giấy vào luồng từ `Chờ giải quyết`. | [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) | Xác nhận trạng thái đích cho hồ sơ giấy (khuyến nghị `Chờ giải quyết`). |
| 5 | Giá trị Nguồn tiếp nhận của hồ sơ giấy: phần lớn SRS ghi `Trực tiếp`, một số chỗ ghi `Cán bộ nhập liệu`. | [Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md); [BR-CCTT-008], [BR-CCTT-009], [BR-DK-036] | Thống nhất 01 giá trị. |
| 6 | Khách hàng cập nhật hồ sơ `Bị từ chối`: danh sách Phiếu đăng ký chỉ cho `Cập nhật` ở `Lưu nháp`, `Bị từ chối` không được sửa; quy tắc chung vẫn nhắc "Cập nhật hồ sơ Bị từ chối để gửi lại". | [Quản lý yêu cầu đã đăng ký - Phiếu đăng ký - Website Khách hàng](../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md); [BR-DK-022] | Bỏ câu "Cập nhật hồ sơ Bị từ chối" trong [BR-DK-022] nếu không còn nghiệp vụ này. |
| 7 | `Sai lệch thanh toán`: chưa quy định trạng thái hồ sơ sau khi Cán bộ thu phí xử lý tra soát (về trạng thái trước, `Chờ duyệt` hay `Bị từ chối`). | [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md); [Job đối soát thanh toán tự động - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Job_doi_soat_thanh_toan_tu_dong.md) | Bổ sung quy tắc chuyển trạng thái. |
| 8 | Hồ sơ giấy Yêu cầu cung cấp thông tin không có nút `Từ chối` cho Cán bộ (Phiếu đăng ký, bản sao giấy có). | [Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md) | Xác nhận có cần `Từ chối` tại `Chờ giải quyết`. |
| 9 | Cán bộ từ chối hồ sơ giấy ở `Bị trả lại`: [BR-BS-007] cho phép với bản sao; hồ sơ `Bị trả lại` tại Tab `Hồ sơ chờ nhập liệu` chỉ hiển thị icon `Từ chối` ở menu `Phiếu đăng ký`. | [BR-BS-007]; [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) | Thống nhất. |
| 10 | Mã số sử dụng CSDL: chưa đặc tả tác vụ chuyển `Hoạt động` → `Hết hạn`, thao tác chuyển `Ngưng sử dụng`; `Đã sử dụng` chưa có trong bộ lọc Trạng thái của Website Quản trị. | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md); [Tra cứu theo mã số CSDL - Website Khách hàng](../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md) | Bổ sung. |
| 11 | Khoản phải hoàn `Cần bổ sung chứng từ`: chưa có điều kiện chuyển vào. | [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md) | Bổ sung hoặc bỏ trạng thái. |
| 12 | Văn thư ban hành: Các SRS xử lý, ký duyệt và Kiểm tra và xử lý hồ sơ còn ghi hồ sơ kết thúc ngay khi người ký ở cấp cuối ký số, chưa có trạng thái `Chờ ban hành` và Tab `Hồ sơ chờ ban hành`. | [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md); [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) | Đã lập [Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md). Sửa các SRS còn lại theo mục 5 đến mục 8 của tài liệu này. |
| 13 | Hồ sơ trực tuyến, Dịch vụ công `Bị trả lại`: SRS Kiểm tra và xử lý hồ sơ chỉ đưa hồ sơ giấy `Bị trả lại` vào Tab `Hồ sơ chờ nhập liệu`, chưa đặc tả thao tác `Cập nhật` mở màn hình xử lý hồ sơ để trình ký lại hoặc từ chối. | [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) | Bổ sung. |
