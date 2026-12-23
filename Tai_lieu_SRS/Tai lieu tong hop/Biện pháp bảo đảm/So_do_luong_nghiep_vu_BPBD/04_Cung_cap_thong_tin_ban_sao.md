# Cung cấp thông tin, bản sao - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Yêu cầu cung cấp thông tin (mã `CCTT-...`) và Yêu cầu cung cấp bản sao văn bản chứng nhận, bản sao kèm thông báo (mã `BS-...`) dùng chung khung xử lý: Khách hàng gửi trực tuyến hoặc nộp hồ sơ giấy; Cán bộ xử lý, trình ký; Lãnh đạo ký số (thông tin, bản sao điện tử) hoặc ký duyệt (bản sao giấy).
- Điểm vào: [Yêu cầu cung cấp thông tin - Website Khách hàng](../../../01_Website_Khach_hang/SRS%20yêu%20cầu%20cung%20cấp%20thông%20tin.md), [Yêu cầu cung cấp bản sao văn bản chứng nhận - Website Khách hàng](../../../01_Website_Khach_hang/SRS_YC_cung_cap_ban_sao_van_ban_chung_nhan.md), [Yêu cầu cung cấp bản sao kèm thông báo - Website Khách hàng](../../../01_Website_Khach_hang/SRS_YC_cung_cap_ban_sao_kem_thong_bao.md); hồ sơ giấy `Chờ giải quyết` (QT2.1).
- Mockup: [tao_yeu_cau_cctt_main.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Khach_hang/tao_yeu_cau_cctt_main.html), [lap_yeu_cau_sao_luc_main.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Khach_hang/lap_yeu_cau_sao_luc_main.html), [kiem_tra_ho_so.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/kiem_tra_ho_so.html), [ky_duyet_ho_so.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/ky_duyet_ho_so.html).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT4.1 | Yêu cầu trực tuyến: gửi, xử lý, trình ký, từ chối | 1 - 6 |
| QT4.2 | Nhập liệu hồ sơ giấy | 7 - 10 |
| QT4.3 | Ký số, ký duyệt, từ chối, trả lại, trả kết quả | 11 - 16 |

## 2. Sơ đồ luồng các bước

### 2.1. Yêu cầu trực tuyến

![QT4.1. Yêu cầu cung cấp thông tin, bản sao trực tuyến - gửi, xử lý, trình ký](images/04_1_yeu_cau_truc_tuyen.png)

- Bản SVG để phóng to: [04_1_yeu_cau_truc_tuyen.svg](images/04_1_yeu_cau_truc_tuyen.svg)
- Cung cấp thông tin: hệ thống tự tra cứu theo tiêu chí Khách hàng đã gửi, tiêu chí chỉ đọc; tra cứu không có dữ liệu vẫn trình ký, không chuyển `Bị từ chối` ([BR-CCTT-003]).
- File trình ký: thông tin là PDF lá mặt Mẫu số 10d và phần kết quả; bản sao điện tử là dự thảo bản sao (MH03a); bản sao giấy không có file (MH03b).
- Cán bộ `Từ chối` hồ sơ trực tuyến: `Bị từ chối` ngay, tạo yêu cầu hoàn tiền.
- Căn cứ: [MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin), [MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp bản sao - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao).

### 2.2. Nhập liệu hồ sơ giấy

![QT4.2. Yêu cầu cung cấp thông tin, bản sao - nhập liệu hồ sơ giấy](images/04_2_nhap_lieu_ho_so_giay.png)

- Bản SVG để phóng to: [04_2_nhap_lieu_ho_so_giay.svg](images/04_2_nhap_lieu_ho_so_giay.svg)
- Hồ sơ giấy không qua `Chờ duyệt`, `Chờ thanh toán`; `Trình ký` chuyển thẳng `Chờ ký`.
- SRS nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin không có nút `Từ chối`; bản sao giấy có.
- Căn cứ: [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin), [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432184-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-ban-sao).

### 2.3. Ký, trả kết quả

![QT4.3. Yêu cầu cung cấp thông tin, bản sao - ký số, ký duyệt, từ chối, trả lại, trả kết quả](images/04_3_ky_tra_ket_qua.png)

- Bản SVG để phóng to: [04_3_ky_tra_ket_qua.svg](images/04_3_ky_tra_ket_qua.svg)
- Bản sao giấy (cả hồ sơ trực tuyến): Lãnh đạo `Ký duyệt`, không ký số; hồ sơ `Đã duyệt - chờ trả kết quả`, Cán bộ `Xác nhận trả kết quả` thì `Hoàn thành` ([BR-BS-010], [BR-BS-013]).
- `Từ chối`, `Trả lại` của Lãnh đạo chỉ áp dụng hồ sơ giấy.
- Căn cứ: [MH03 - Popup Ký số yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh03), [MH03 - Popup Ký số yêu cầu cung cấp bản sao - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh03), [MH05 - Popup Xác nhận trả kết quả bản sao giấy - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43256-mh05---man-hinh-danh-sach-va-xac-nhan-tra-ket-qua-ban-sao-giay).

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | Khách hàng | Lập yêu cầu | Thông tin: chọn 01 tiêu chí, `Gửi yêu cầu`; bản sao: `Số đăng ký`, Loại, Số lượng, `Gửi yêu cầu`; bản sao kèm thông báo: `Tiếp tục` > `Gửi đăng ký` | Phải nộp phí: `Chờ thanh toán`; miễn phí: `Chờ duyệt` | [Yêu cầu cung cấp thông tin - Website Khách hàng](../../../01_Website_Khach_hang/SRS%20yêu%20cầu%20cung%20cấp%20thông%20tin.md), [Yêu cầu cung cấp bản sao văn bản chứng nhận - Website Khách hàng](../../../01_Website_Khach_hang/SRS_YC_cung_cap_ban_sao_van_ban_chung_nhan.md), [Yêu cầu cung cấp bản sao kèm thông báo - Website Khách hàng](../../../01_Website_Khach_hang/SRS_YC_cung_cap_ban_sao_kem_thong_bao.md) |
| 2 | `TTĐK-CB` | MH02 Xử lý hồ sơ | `Xử lý hồ sơ` (tự tra cứu / tra cứu hồ sơ gốc) | Kết quả tra cứu | [Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md), [Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md) |
| 3 | `TTĐK-CB` | MH02 | `Duyệt chờ ký` | `Duyệt chờ ký` | [Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md), [Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md) |
| 4 | `TTĐK-CB` | MH04 (thông tin), MH03a / MH03b (bản sao) | `Trình ký` > chọn Lãnh đạo ký > `Xác nhận` | `Chờ ký` | [MH04 - Popup Trình ký kết quả cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin) |
| 5 | `TTĐK-CB` | Tab Hồ sơ duyệt chờ ký | `Hủy duyệt` | `Chờ duyệt` | [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) |
| 6 | `TTĐK-CB` | MH05 (thông tin), MH04 (bản sao) | `Từ chối` > `Lý do` > `Xác nhận từ chối` | `Bị từ chối`; yêu cầu hoàn tiền | [MH05 - Popup Từ chối yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin) |
| 7 | `TTĐK-CB` | MH03 Nhập liệu hồ sơ giấy | `Tạo hồ sơ` > nhập dữ liệu > `Tra cứu` | - | [Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md), [Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md) |
| 8 | `TTĐK-CB` | MH01, MH02 Nhập liệu bản sao | `Từ chối` > `Xác nhận` (chỉ bản sao) | `Bị từ chối`; khoản phải hoàn | [Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md) |
| 9 | `TTĐK-CB` | MH03 | `Duyệt chờ ký` | `Duyệt chờ ký` | [Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md), [Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md) |
| 10 | `TTĐK-CB` | MH03, MH03a / MH03b | `Trình ký` > chọn Lãnh đạo ký > xác nhận | `Chờ ký` | [Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md), [Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md) |
| 11 | `TTĐK-LĐ` | MH03 Popup Ký số | `Ký số` > `Kiểm tra chứng thư số` > `Ký số` | `Hoàn thành`; ký lỗi giữ `Chờ ký` | [Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md), [Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md) |
| 12 | `TTĐK-LĐ` | MH01, MH02 Ký duyệt bản sao | `Ký duyệt` > xác nhận | `Đã duyệt - chờ trả kết quả` | [Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md) |
| 13 | `TTĐK-LĐ` | MH04 Popup Từ chối | `Từ chối` > `Lý do` > `Xác nhận` | `Bị từ chối`; khoản phải hoàn | [MH04 - Popup Từ chối yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh04) |
| 14 | `TTĐK-LĐ` | MH05 Popup Trả lại | `Trả lại` > `Lý do trả lại` > `Xác nhận` | `Bị trả lại` | [MH05 - Popup Trả lại yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh05) |
| 15 | `TTĐK-CB` | Tab Hồ sơ Bị trả lại | `Cập nhật` > sửa, `Tra cứu` lại > `Trình ký` | `Chờ ký` | [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) |
| 16 | `TTĐK-CB` | MH05 Xác nhận trả kết quả bản sao giấy | `Xác nhận trả kết quả` > `Có` | `Hoàn thành` | [MH05 - Popup Xác nhận trả kết quả bản sao giấy - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43256-mh05---man-hinh-danh-sach-va-xac-nhan-tra-ket-qua-ban-sao-giay) |

## 4. Trạng thái

| Trạng thái | Tab Cán bộ xử lý | Vào khi | Ra khi |
| :--- | :--- | :--- | :--- |
| `Chờ thanh toán` | - | Bước 1 phải nộp phí | Thanh toán (QT8.1) |
| `Chờ giải quyết` | `Hồ sơ chờ nhập liệu` | Thu phí (QT2.1) | Bước 7 - 10 |
| `Chờ duyệt` | `Hồ sơ chờ duyệt` | Bước 1 miễn phí; thanh toán thành công; bước 5 | Bước 3, 4, 6 |
| `Duyệt chờ ký` | `Hồ sơ duyệt chờ ký` | Bước 3, 9 | Bước 4, 5, 6 |
| `Chờ ký` | `Hồ sơ đang chờ ký` | Bước 4, 10, 15 | Bước 11 - 14 |
| `Bị trả lại` | `Hồ sơ Bị trả lại` | Bước 14 | Bước 15 |
| `Đã duyệt - chờ trả kết quả` | `Hồ sơ đã xử lý` (Tab bản sao) | Bước 12 | Bước 16 |
| `Hoàn thành`, `Bị từ chối` | `Hồ sơ đã xử lý` | Bước 6, 8, 11, 13, 16 | - |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Vào | QT2.1 | Hồ sơ giấy `Chờ giải quyết` |
| Ra, Vào | [QT8.1 - Thanh toán, đối soát](08_Thanh_toan_doi_soat_hoan_tien.md) | `Chờ thanh toán`, thanh toán thành công |
| Ra | QT8.2 Hoàn tiền, QT2.2 Hoàn phí | `Bị từ chối` hồ sơ đã thanh toán / thu phí |

## 6. Điểm cần lưu ý khi kiểm thử

- Hồ sơ gốc của yêu cầu bản sao phải `Hoàn thành` khi lập và khi Lãnh đạo ký duyệt bản sao giấy ([BR-BS-012], [BR-BS-013]).
- Khách hàng chỉ xem chi tiết hồ sơ gốc khi yêu cầu bản sao `Hoàn thành` ([BR-BS-011]).
- `Hủy duyệt` hồ sơ giấy ở `Duyệt chờ ký` về `Chờ duyệt` theo SRS hiện tại; cần xác nhận, xem mục điểm lệch tại [Bảng chuyển trạng thái BPBĐ và thao tác theo trạng thái - Biện pháp bảo đảm - Tài liệu tổng hợp](../06_Bang_chuyen_trang_thai_BPBD.md).
- Quy tắc chung [BR-CCTT-004], [BR-BS-007], [BR-CCTT-008] còn ghi luồng cũ ("Chờ tiếp nhận", Lãnh đạo duyệt ở "Chờ duyệt", hồ sơ giấy không dùng `Duyệt chờ ký`); sơ đồ vẽ theo SRS chức năng.
