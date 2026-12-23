# Xử lý, ký duyệt Phiếu đăng ký - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Cán bộ xử lý nhập liệu hồ sơ giấy Phiếu đăng ký, duyệt, trình ký hoặc từ chối Phiếu đăng ký `Chờ duyệt`; Lãnh đạo ký số Văn bản chứng nhận / Thông báo từ chối, từ chối hoặc trả lại; Cán bộ cập nhật hồ sơ `Bị trả lại`.
- Điểm vào: hồ sơ giấy `Chờ giải quyết` (QT2.1); hồ sơ trực tuyến `Chờ duyệt` (QT1.1, QT8.1).
- Menu: `Biện pháp bảo đảm` > `Kiểm tra và xử lý hồ sơ` ([Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md)), `Ký duyệt hồ sơ` ([Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md)).
- Mockup: [kiem_tra_ho_so.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/kiem_tra_ho_so.html), [nhap_lieu_ho_so_giay.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/nhap_lieu_ho_so_giay.html), [ky_duyet_ho_so.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/ky_duyet_ho_so.html).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT3.1 | Nhập liệu hồ sơ giấy, duyệt, trình ký, từ chối | 1 - 6 |
| QT3.2 | Lãnh đạo ký số, từ chối, trả lại | 7 - 9 |
| QT3.3 | Cập nhật hồ sơ `Bị trả lại` | 10 - 11 |

## 2. Sơ đồ luồng các bước

### 2.1. Nhập liệu hồ sơ giấy, duyệt, trình ký, từ chối

![QT3.1. Phiếu đăng ký - nhập liệu hồ sơ giấy, duyệt, trình ký, từ chối](images/03_1_nhap_lieu_xu_ly.png)

- Bản SVG để phóng to: [03_1_nhap_lieu_xu_ly.svg](images/03_1_nhap_lieu_xu_ly.svg)
- Gửi duyệt hồ sơ giấy: cấp Số đăng ký (Mã PIN với Đăng ký lần đầu, thông báo tài sản chưa đăng ký BPBĐ), ghi Thời điểm đăng ký; Nguồn tiếp nhận `Trực tiếp`.
- Từ chối ở bước nhập liệu (bước 2): `Bị từ chối` ngay, không qua Lãnh đạo; từ chối ở `Chờ duyệt` / `Duyệt chờ ký` (bước 6): sang `Chờ ký` với file `Thông báo từ chối`.
- Trình ký tối đa 20 hồ sơ mỗi lần, bắt buộc xem dự thảo, chọn Lãnh đạo ký; hồ sơ chỉ hiện trong danh sách của đúng Lãnh đạo đã chọn.
- Căn cứ: [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432172-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu), [MH01 - Màn hình Danh sách Phiếu đăng ký chờ duyệt - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh01), [MH03 - Popup Từ chối Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03), [MH01 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ nhập liệu - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh01).

### 2.2. Lãnh đạo ký số, từ chối, trả lại

![QT3.2. Phiếu đăng ký - Lãnh đạo ký số, từ chối, trả lại](images/03_2_ky_duyet.png)

- Bản SVG để phóng to: [03_2_ky_duyet.svg](images/03_2_ky_duyet.svg)
- Ký số file `Văn bản chứng nhận`: `Hoàn thành`, cập nhật hồ sơ gốc, tài sản theo Loại đăng ký ([BR-DK-039]); ký số file `Thông báo từ chối` hoặc Lãnh đạo `Từ chối`: `Bị từ chối`.
- `Trả lại` chỉ áp dụng hồ sơ giấy (Nguồn tiếp nhận `Trực tiếp`).
- Căn cứ: [MH03 - Popup Ký số Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh03), [MH04 - Popup Từ chối Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh04), [MH05 - Popup Trả lại Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh05).

### 2.3. Cập nhật hồ sơ Bị trả lại

![QT3.3. Phiếu đăng ký - cập nhật hồ sơ Bị trả lại](images/03_3_bi_tra_lai.png)

- Bản SVG để phóng to: [03_3_bi_tra_lai.svg](images/03_3_bi_tra_lai.svg)
- `Cập nhật` mở lại màn nhập liệu, điền sẵn dữ liệu; gửi duyệt lại giữ Số đăng ký, Mã PIN, Thời điểm đăng ký.
- Căn cứ: [MH01 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ nhập liệu - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh01).

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `TTĐK-CB` | MH03, MH04 Nhập liệu hồ sơ giấy | `Tạo hồ sơ` > nhập liệu, `Tra cứu` hồ sơ tham chiếu > `Tiếp tục` > `Gửi duyệt` | `Chờ duyệt` | [MH04 - Màn hình Xem trước hồ sơ giấy Phiếu đăng ký - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432175-mh04---man-hinh-xem-truoc-ho-so-giay-phieu-dang-ky) |
| 2 | `TTĐK-CB` | MH01, MH02 Nhập liệu hồ sơ giấy | `Từ chối` > `Lý do từ chối`, `File căn cứ` > `Xác nhận` | `Bị từ chối`; khoản phải hoàn | [Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md) |
| 3 | `TTĐK-CB` | MH01, MH02 Xử lý Phiếu đăng ký | `Duyệt` (01 / nhiều hồ sơ) | `Duyệt chờ ký` | [MH01 - Màn hình Danh sách Phiếu đăng ký chờ duyệt - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh01) |
| 4 | `TTĐK-CB` | Popup Trình ký Phiếu đăng ký | `Trình ký` > xem dự thảo > chọn Lãnh đạo ký > `Xác nhận` | `Chờ ký` (file `Văn bản chứng nhận`) | [Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md) |
| 5 | `TTĐK-CB` | Tab Hồ sơ duyệt chờ ký | `Hủy duyệt` | `Chờ duyệt` | [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) |
| 6 | `TTĐK-CB` | MH03 Popup Từ chối | `Từ chối` > `Lý do`, xem dự thảo > chọn Lãnh đạo ký > `Xác nhận` | `Chờ ký` (file `Thông báo từ chối`) | [MH03 - Popup Từ chối Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03) |
| 7 | `TTĐK-LĐ` | MH03 Popup Ký số | `Ký số` > `Kiểm tra chứng thư số` > `Ký số` | `Hoàn thành` / `Bị từ chối` theo loại file; ký lỗi giữ `Chờ ký` | [MH03 - Popup Ký số Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh03) |
| 8 | `TTĐK-LĐ` | MH04 Popup Từ chối | `Từ chối` > `Lý do`, ký số Thông báo từ chối | `Bị từ chối`; hoàn tiền / hoàn phí | [MH04 - Popup Từ chối Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh04) |
| 9 | `TTĐK-LĐ` | MH05 Popup Trả lại | `Trả lại` > `Lý do trả lại` > xác nhận | `Bị trả lại` | [MH05 - Popup Trả lại Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh05) |
| 10 | `TTĐK-CB` | Tab Hồ sơ Bị trả lại > Nhập liệu | `Cập nhật` > sửa > `Tiếp tục` > `Gửi duyệt` | `Chờ duyệt` | [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) |
| 11 | `TTĐK-CB` | Tab Hồ sơ Bị trả lại | `Từ chối` > `Xác nhận` | `Bị từ chối`; khoản phải hoàn | [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) |

## 4. Trạng thái

| Trạng thái | Tab Cán bộ xử lý | Vào khi | Ra khi |
| :--- | :--- | :--- | :--- |
| `Chờ giải quyết` | `Hồ sơ chờ nhập liệu` | Thu phí (QT2.1) | Bước 1, 2 |
| `Chờ duyệt` | `Hồ sơ chờ duyệt` | Bước 1, 5, 10; hồ sơ trực tuyến | Bước 3, 4, 6 |
| `Duyệt chờ ký` | `Hồ sơ duyệt chờ ký` | Bước 3 | Bước 4, 5, 6 |
| `Chờ ký` | `Hồ sơ đang chờ ký` (chỉ xem) | Bước 4, 6 | Bước 7, 8, 9 |
| `Bị trả lại` | `Hồ sơ Bị trả lại` | Bước 9 | Bước 10, 11 |
| `Hoàn thành`, `Bị từ chối` | `Hồ sơ đã xử lý` | Bước 2, 7, 8, 11 | - |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Vào | QT2.1, QT1.1, QT8.1 | `Chờ giải quyết`, `Chờ duyệt` |
| Ra | [QT8.2 - Hoàn tiền](08_Thanh_toan_doi_soat_hoan_tien.md), [QT2.2 - Hoàn phí](02_Tiep_nhan_thu_phi_ho_so_giay.md) | `Bị từ chối` hồ sơ đã thanh toán / thu phí |
| Ra | [QT9.1 - Lọc phiếu trùng lặp](09_Loc_phieu_trung_lap.md) | Phiếu sang `Chờ duyệt`, `Hoàn thành`, bị từ chối: cập nhật nhóm trùng lặp |
| Ra | [QT5.1 - Chỉnh lý, Hủy, Khôi phục](05_Chinh_ly_Huy_Khoi_phuc.md) | Hồ sơ gốc `Hoàn thành` |

## 6. Điểm cần lưu ý khi kiểm thử

- Phiếu thuộc nhóm trùng lặp chưa rà soát: cảnh báo khi `Duyệt`, `Trình ký`, `Tiếp tục` (nhập liệu giấy), không chặn ([BR-DK-029]).
- Ký theo lô: hồ sơ ký lỗi giữ `Chờ ký`, không dừng hồ sơ khác.
- Hồ sơ trực tuyến không có `Trả lại`; Lãnh đạo chỉ `Ký số` hoặc `Từ chối`.
