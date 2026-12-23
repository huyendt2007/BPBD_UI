# Hỗ trợ tư liệu và Cấu hình luồng báo cáo - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BTNN - Tài liệu tổng hợp](00_Tong_quan_luong_BTNN.md)

## 1. Mục đích và điểm vào

| Chức năng | Mục đích | SRS | Mockup |
| :--- | :--- | :--- | :--- |
| Câu hỏi và trả lời thường gặp | Cán bộ nghiệp vụ quản lý [Hỗ trợ tư liệu FAQ - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_FAQ.md), lưu là công khai ngay, nhận Excel | [Hỗ trợ tư liệu FAQ - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_FAQ.md) | [quan_ly_cau_hoi_faq.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/01_Quan_tri_he_thong/quan_ly_cau_hoi_faq.html?system=btnn) |
| Văn bản quy phạm pháp luật | Kho văn bản, quản lý Tình trạng hiệu lực | [Hỗ trợ tư liệu VBQPPL - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_VBQPPL.md) | [quan_ly_tu_lieu_vbqppl.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/01_Quan_tri_he_thong/quan_ly_tu_lieu_vbqppl.html?system=btnn) |
| [Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md) | Khai báo đơn vị lập / đơn vị nhận báo cáo theo biểu mẫu, hiệu lực | [Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md) | Chưa thấy trang trên mockup |

## 2. Sơ đồ luồng các bước

### 2.1. FAQ và VBQPPL

![QT14.1. Hỗ trợ tư liệu - FAQ và VBQPPL](images/14_1_faq_vbqppl.png)

- Bản SVG để phóng to: [14_1_faq_vbqppl.svg](images/14_1_faq_vbqppl.svg)

### 2.2. Cấu hình luồng báo cáo

![QT14.2. Cấu hình luồng báo cáo](images/14_2_cau_hinh_bao_cao.png)

- Bản SVG để phóng to: [14_2_cau_hinh_bao_cao.svg](images/14_2_cau_hinh_bao_cao.svg)

## 3. Bảng các bước

| STT | Người dùng giả lập gợi ý | Màn hình | Thao tác | Kết quả | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | Cán bộ nghiệp vụ | [Hỗ trợ tư liệu FAQ - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_FAQ.md) | Thêm mới, Lưu thông tin | Công khai ngay | [Hỗ trợ tư liệu FAQ - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_FAQ.md) |
| 2 | Cán bộ nghiệp vụ | [Hỗ trợ tư liệu FAQ - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_FAQ.md) | Nhận Excel theo file mẫu | Bản ghi nhận vào danh sách | Cùng SRS |
| 3 | Cán bộ nghiệp vụ | [Hỗ trợ tư liệu VBQPPL - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_VBQPPL.md) | Thêm mới / Sửa / Xóa | Hiển thị ngay trên danh sách | [Hỗ trợ tư liệu VBQPPL - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_VBQPPL.md) |
| 4 | Cán bộ quản trị nghiệp vụ | Cấu hình luồng báo cáo [MH02 - Màn hình Khai báo/Cập nhật cấu hình luồng báo cáo - Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md#chlbc-mh02) | Tạo cấu hình trùng | Cảnh báo, không lưu | [Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md) |
| 5 | Cán bộ quản trị nghiệp vụ | [MH01 - Màn hình Danh sách cấu hình luồng báo cáo - Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md#chlbc-mh01) | Đổi trạng thái | `Hoạt động` ↔ `Tạm ngưng` | Cùng SRS |

## 4. Trạng thái

| Chức năng | Trạng thái |
| :--- | :--- |
| [Hỗ trợ tư liệu FAQ - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_FAQ.md), [Hỗ trợ tư liệu VBQPPL - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_VBQPPL.md) | Không có trạng thái xử lý; [Hỗ trợ tư liệu VBQPPL - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_VBQPPL.md) có `Tình trạng hiệu lực` theo SRS |
| [Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md) | `Hoạt động`, `Tạm ngưng` |

## 5. Liên thông

- [Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md): cung cấp đơn vị lập / nhận cho tổng hợp số liệu kỳ báo cáo; không có cấu hình phù hợp thì tổng hợp theo cây cấp đơn vị.

## 6. Điểm cần lưu ý khi kiểm thử

- [Hỗ trợ tư liệu FAQ - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_FAQ.md), [Hỗ trợ tư liệu VBQPPL - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_HoTroTuLieu_VBQPPL.md) không có luồng phê duyệt Lãnh đạo (Mục đích của từng SRS).
- Cấu hình luồng báo cáo: thay đổi đầu mối giữa các kỳ không làm sai số liệu các kỳ đã chốt ([Cấu hình luồng báo cáo - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_CauHinh_LuongBaoCao.md)).
