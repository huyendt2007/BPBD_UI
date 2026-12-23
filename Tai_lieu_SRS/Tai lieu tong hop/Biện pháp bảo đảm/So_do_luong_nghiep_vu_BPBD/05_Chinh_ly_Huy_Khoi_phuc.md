# Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Cơ quan đăng ký chủ động lập đề nghị (04 Loại: `Chỉnh lý thông tin sai sót`, `Hủy đăng ký (Toàn phần)`, `Hủy đăng ký (Một phần)`, `Khôi phục hủy đăng ký`) cho hồ sơ gốc `Hoàn thành`; Lãnh đạo duyệt, phân công Người thực hiện; Người thực hiện trình ký; Lãnh đạo ký số.
- Điểm vào: [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md); từ nhóm phiếu trùng lặp ([Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md)).
- Mockup: [lap_de_nghi_chinh_ly.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/lap_de_nghi_chinh_ly.html), [ky_so_chinh_ly.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/ky_so_chinh_ly.html).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT5.1 | Lập và duyệt đề nghị | 1 - 5 |
| QT5.2 | Thực hiện, trình ký, ký số | 6 - 10 |

## 2. Sơ đồ luồng các bước

### 2.1. Lập và duyệt đề nghị

![QT5.1. Chỉnh lý, Hủy, Khôi phục đăng ký - lập và duyệt đề nghị](images/05_1_lap_duyet_de_nghi.png)

- Bản SVG để phóng to: [05_1_lap_duyet_de_nghi.svg](images/05_1_lap_duyet_de_nghi.svg)
- Mã đề nghị `ĐN-YYYY/STT`; đề nghị `Bị từ chối đề nghị` vẫn tính là chưa kết thúc, chặn đề nghị mới trên cùng hồ sơ.
- Lãnh đạo duyệt không dùng chứng thư số.
- Căn cứ: [MH02 - Màn hình Lập đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh02), [MH04 - Popup Duyệt đề nghị và Phân công người thực hiện - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh04), [MH05 - Popup Từ chối đề nghị - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh05).

### 2.2. Thực hiện, trình ký, ký số

![QT5.2. Chỉnh lý, Hủy, Khôi phục đăng ký - thực hiện, trình ký, ký số](images/05_2_thuc_hien_ky_so.png)

- Bản SVG để phóng to: [05_2_thuc_hien_ky_so.svg](images/05_2_thuc_hien_ky_so.svg)
- Chỉ Người thực hiện được phân công thao tác; Chỉnh lý được sửa dữ liệu, Hủy và Khôi phục chỉ đọc.
- Ký số: hệ thống kiểm tra lại hồ sơ (chưa xóa đăng ký, chưa hủy toàn phần, số hủy chưa khôi phục); không đạt thì Lãnh đạo `Trả lại hồ sơ`.
- Căn cứ: [MH06 - Popup Trình ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh06), [MH06 - Popup Trả lại hồ sơ - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh06), [MH07 - Popup Ký số hồ sơ - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh07).

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `TTĐK-CB` | MH02 Lập đề nghị | `Lập đề nghị mới` > Loại đề nghị, `Tra cứu` Số đăng ký, căn cứ, lý do, tài sản (Hủy một phần) | - | [MH02 - Màn hình Lập đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh02) |
| 2 | `TTĐK-CB` | MH02 | `Gửi đề nghị` | `Chờ duyệt đề nghị` | [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md) |
| 3 | `TTĐK-LĐ` | MH04 Popup Duyệt đề nghị | `Duyệt đề nghị` > Người thực hiện, Hạn hoàn thành, Ý kiến chỉ đạo > `Xác nhận duyệt` | `Chờ thực hiện` | [MH04 - Popup Duyệt đề nghị và Phân công người thực hiện - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh04) |
| 4 | `TTĐK-LĐ` | MH05 Popup Từ chối đề nghị | `Từ chối đề nghị` > `Lý do` > `Xác nhận từ chối` | `Bị từ chối đề nghị` | [MH05 - Popup Từ chối đề nghị - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh05) |
| 5 | `TTĐK-CB` | MH02 | `Cập nhật đề nghị` > `Tra cứu` lại > `Gửi đề nghị` | `Chờ duyệt đề nghị` (giữ Mã đề nghị) | [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md) |
| 6 | `TTĐK-CB` (Người thực hiện) | MH04 Thực hiện | `Thực hiện đề nghị` > cập nhật dữ liệu (Chỉnh lý) | - | [MH04 - Màn hình Thực hiện chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh04) |
| 7 | `TTĐK-CB` (Người thực hiện) | MH06 Popup Trình ký | `Trình ký` > chọn Lãnh đạo ký > `Xác nhận trình ký` | `Chờ ký số` | [MH06 - Popup Trình ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh06) |
| 8 | `TTĐK-LĐ` | MH07 Popup Ký số | `Ký số` > `Kiểm tra chứng thư số` > `Ký số` | `Hoàn thành`; ký lỗi giữ `Chờ ký số` | [MH07 - Popup Ký số hồ sơ - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh07) |
| 9 | `TTĐK-LĐ` | MH06 Popup Trả lại hồ sơ | `Trả lại hồ sơ` > `Lý do` > `Xác nhận trả lại` | `Bị trả lại` | [MH06 - Popup Trả lại hồ sơ - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh06) |
| 10 | `TTĐK-CB` (Người thực hiện) | MH04, MH06 | `Sửa hồ sơ trình ký` > `Trình ký` > `Xác nhận trình ký` | `Chờ ký số` | [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md) |

## 4. Trạng thái

| Trạng thái | Vào khi | Ra khi |
| :--- | :--- | :--- |
| `Chờ duyệt đề nghị` | Bước 2, 5 | Bước 3, 4 |
| `Bị từ chối đề nghị` | Bước 4 | Bước 5 |
| `Chờ thực hiện` | Bước 3 | Bước 7 |
| `Chờ ký số` | Bước 7, 10 | Bước 8, 9 |
| `Bị trả lại` | Bước 9 | Bước 10 |
| `Hoàn thành` | Bước 8 | - |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Vào | [QT9.1 - Lọc phiếu trùng lặp](09_Loc_phieu_trung_lap.md) | `Lập đề nghị Hủy đăng ký` (Số đăng ký lần đầu điền sẵn) |
| Ra | Hồ sơ gốc, tài sản | Hủy: Số đăng ký hủy, tài sản `Đã hủy`; Khôi phục: tài sản về trạng thái trước khi hủy; đồng bộ Website Khách hàng |
| Ra | Phiếu đăng ký (QT1.1, QT3.1) | Hủy toàn phần chưa khôi phục: chặn Đăng ký thay đổi, Xóa đăng ký, Thông báo lần đầu |

## 6. Điểm cần lưu ý khi kiểm thử

- Đề nghị đang xử lý không chặn Phiếu đăng ký ([BR-DK-022]).
- Hủy một phần: tích toàn bộ tài sản thì tự chuyển `Hủy đăng ký (Toàn phần)`.
