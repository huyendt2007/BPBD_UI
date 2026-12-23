# Chấm điểm và báo cáo thống kê - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BTNN - Tài liệu tổng hợp](00_Tong_quan_luong_BTNN.md)

## 1. Mục đích và điểm vào

| Chức năng | Mục đích | SRS | Mockup |
| :--- | :--- | :--- | :--- |
| Quản lý chấm điểm công tác BTNN | Sở Tư pháp tự chấm; Bộ Tư pháp khởi tạo kỳ, đánh giá, xếp loại | [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md) | [quan_ly_cham_diem_btnn.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/quan_ly_cham_diem_btnn.html) (menu đang ẩn) |
| Báo cáo tổng hợp kết quả đánh giá, xếp loại | Tổng hợp, kết xuất kết quả chấm điểm | [Báo cáo đánh giá xếp loại - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_DanhGia_XepLoai.md) | [module=xep_loai](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/bao_cao_thong_ke_btnn_tt08.html?module=xep_loai) (menu đang ẩn) |
| [Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_QuanLy_BTNN.md) (05 thống kê) | Thống kê vụ việc YCBT theo thời gian, cấp, phạm vi, cơ quan, địa phương | [Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_QuanLy_BTNN.md) | [module=thong_ke_thoi_gian](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/bao_cao_thong_ke_btnn_tt08.html?module=thong_ke_thoi_gian) (menu đang ẩn) |
| [Mẫu 01 Danh mục vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau01_DanhMucVuViec.md)-TT08 - Danh mục vụ việc | Danh mục vụ việc, hợp nhất đa nguồn | [Mẫu 01 Danh mục vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau01_DanhMucVuViec.md) | Chưa thấy trang trên menu mockup |
| [Mẫu 03 Tổng hợp tình hình - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau03_TongHopTinhHinh.md)-TT08 - Tổng hợp tình hình | Số liệu tự tổng hợp theo 06 lĩnh vực | [Mẫu 03 Tổng hợp tình hình - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau03_TongHopTinhHinh.md) | Chưa thấy trang trên menu mockup |
| Dashboard BTNN, [Bàn làm việc Lãnh đạo - Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md#dbtt-mh04) | Trực quan tổng quan, phân tích kết quả đánh giá và giải quyết vụ việc | [Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md) | [dashboard_btnn.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/dashboard_btnn.html?module=tong_quan), [dashboard_lanh_dao_btnn.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/dashboard_lanh_dao_btnn.html) |

## 2. Sơ đồ luồng các bước

### 2.1. Chấm điểm công tác BTNN

![QT13.1. Quản lý chấm điểm công tác BTNN](images/13_1_cham_diem.png)

- Bản SVG để phóng to: [13_1_cham_diem.svg](images/13_1_cham_diem.svg)

### 2.2. Báo cáo thống kê và Dashboard

![QT13.2. Báo cáo thống kê, Mẫu 01, Mẫu 03 và Dashboard](images/13_2_bao_cao_thong_ke.png)

- Bản SVG để phóng to: [13_2_bao_cao_thong_ke.svg](images/13_2_bao_cao_thong_ke.svg)

## 3. Bảng các bước

| STT | Người dùng giả lập gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `canbonv` (Bộ Tư pháp) | Chấm điểm [MH01 - Màn hình Danh sách kỳ chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md#cdbt-mh01) | Khởi tạo kỳ chấm điểm mới | Kỳ `Chưa bắt đầu` | [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md) |
| 2 | `cv_hn1` (Sở Tư pháp) | [MH01 - Màn hình Danh sách kỳ chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md#cdbt-mh01) → [MH02 - Màn hình Tự chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md#cdbt-mh02) | Mở bảng tự chấm | `Đang tự chấm` | Cùng SRS |
| 3 | `cv_hn1` | [MH02 - Màn hình Tự chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md#cdbt-mh02) | Gửi Bộ Tư pháp duyệt | `Đã gửi BTP` | Cùng SRS |
| 4 | `canbonv` | [MH03 - Màn hình Xem chi tiết/Đánh giá kỳ chấm điểm công tác BTNN - Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md#cdbt-mh03) | Đánh giá, Hoàn thành đánh giá và xếp loại | `BTP đang đánh giá` → `Hoàn thành` | Cùng SRS |
| 5 | `canbonv` | [Báo cáo đánh giá xếp loại - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_DanhGia_XepLoai.md) | Lọc, Row click, Kết xuất | Xem chi tiết kỳ chỉ xem | [Báo cáo đánh giá xếp loại - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_DanhGia_XepLoai.md) |
| 6 | Cán bộ nghiệp vụ / Lãnh đạo | [Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_QuanLy_BTNN.md) | Chọn kỳ, tra cứu, kết xuất | Lãnh đạo không sửa số liệu | [Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_QuanLy_BTNN.md) |
| 7 | Cán bộ nghiệp vụ | [Mẫu 01 Danh mục vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau01_DanhMucVuViec.md), [Mẫu 03 Tổng hợp tình hình - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau03_TongHopTinhHinh.md) | Tổng hợp, hiệu chỉnh, kết xuất | [Mẫu 01 Danh mục vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau01_DanhMucVuViec.md) lưu bản ghi đè / khôi phục; [Mẫu 03 Tổng hợp tình hình - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau03_TongHopTinhHinh.md) cảnh báo lệch | [Mẫu 01 Danh mục vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau01_DanhMucVuViec.md), [Mẫu 03 Tổng hợp tình hình - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau03_TongHopTinhHinh.md) |
| 8 | Quản trị hệ thống / cán bộ quản lý | [Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md) | Cấu hình hình thức hiển thị, xem phân tích, Kết xuất Excel | Theo cấu hình đang `Áp dụng` | [Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md) |

## 4. Trạng thái

| Chức năng | Trạng thái |
| :--- | :--- |
| Kỳ chấm điểm | `Chưa bắt đầu`, `Đang tự chấm`, `Đã gửi BTP`, `BTP đang đánh giá`, `Hoàn thành`, `Không đánh giá` |
| Báo cáo thống kê, [Mẫu 01 Danh mục vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau01_DanhMucVuViec.md), [Mẫu 03 Tổng hợp tình hình - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau03_TongHopTinhHinh.md), [Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md) | Không có trạng thái xử lý |

## 5. Liên thông

| Chiều | Nguồn | Dữ liệu |
| :--- | :--- | :--- |
| Vào | [Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md) | [Báo cáo đánh giá xếp loại - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_DanhGia_XepLoai.md), [Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md) (điểm tự chấm, điểm Bộ Tư pháp, xếp loại [DM_33 - Xếp loại chấm điểm công tác BTNN - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../00_Tong_quan_va_Quy_tac_chung.md#dm-33)) |
| Vào | Tiếp nhận, [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md), [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md), Kinh phí, [Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md), Tòa án | Báo cáo quản lý, [Mẫu 01 Danh mục vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau01_DanhMucVuViec.md), [Mẫu 03 Tổng hợp tình hình - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BaoCao_Mau03_TongHopTinhHinh.md), [Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md) |
| Vào | [Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md) | Đơn vị lập / đơn vị nhận khi tổng hợp số liệu kỳ |

## 6. Điểm cần lưu ý khi kiểm thử

- Bảng tự chấm chỉ lưu khi gửi Bộ Tư pháp duyệt; không lưu tạm ([Quản lý chấm điểm công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Cham_Diem.md)).
- Click dòng kỳ `Chưa bắt đầu` / `Đang tự chấm` theo vai trò Bộ Tư pháp: hiển thị [MSG-ERR-BTNN-CD-018], không mở chi tiết (cùng SRS).
- Số tiền báo cáo quản lý hiển thị đơn vị `nghìn đồng`, quy đổi từ đồng ([Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BaoCao_QuanLy_BTNN.md)).
- Vụ việc tại Tòa án `Trả lại đơn khởi kiện` không đếm trong Thống kê vụ việc và [Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md) ([Trạng thái - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-trang-thai)).
- Dashboard không có dữ liệu: biểu đồ ẩn, bảng hiển thị [MSG-INF-SYS-001] ([Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md)).
