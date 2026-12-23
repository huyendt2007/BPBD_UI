# Tiếp nhận, thu phí hồ sơ giấy - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Cán bộ tiếp nhận ghi nhận hồ sơ giấy tại quầy (mọi Loại đăng ký: Phiếu đăng ký, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao), Cán bộ thu phí thu phí hoặc xác nhận miễn phí; hồ sơ sang `Chờ giải quyết` để nhập liệu.
- Hồ sơ giấy đã thu phí bị từ chối: Cán bộ thu phí xác nhận hoàn phí.
- Menu: `Biện pháp bảo đảm` > `Tiếp nhận hồ sơ giấy`; `Quản lý phí` > `Quản lý thu phí/hoàn phí`.
- Mockup: [tiep_nhan_ho_so.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/tiep_nhan_ho_so.html), [quan_ly_thu_phi.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/quan_ly_thu_phi.html).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT2.1 | Tiếp nhận, thu phí hồ sơ giấy | 1 - 4 |
| QT2.2 | Hoàn phí hồ sơ giấy bị từ chối | 5 - 6 |

## 2. Sơ đồ luồng các bước

### 2.1. Tiếp nhận, thu phí

![QT2.1. Tiếp nhận, thu phí hồ sơ giấy](images/02_1_tiep_nhan_thu_phi.png)

- Bản SVG để phóng to: [02_1_tiep_nhan_thu_phi.svg](images/02_1_tiep_nhan_thu_phi.svg)
- Tiếp nhận không có lưu nháp; thông tin chỉ lưu khi `Hoàn tất tiếp nhận`.
- Khoản phải thu tạo theo biểu phí đang hiệu lực của Loại đăng ký; xác nhận chỉ khi hồ sơ `Chờ thu phí`, khoản thu chưa xác nhận, chưa hủy ([BR-UCPS-006]).
- Căn cứ: [MH02 - Màn hình Tiếp nhận hồ sơ giấy - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh02), [MH03 - Popup Xác nhận thu phí & Phát hành biên lai - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh03).

### 2.2. Hoàn phí

![QT2.2. Hoàn phí hồ sơ giấy bị từ chối](images/02_2_hoan_phi.png)

- Bản SVG để phóng to: [02_2_hoan_phi.svg](images/02_2_hoan_phi.svg)
- Số tiền hoàn thực tế không lớn hơn số phải hoàn; hồ sơ giữ `Bị từ chối`.
- Căn cứ: [MH05 - Popup Xác nhận hoàn phí - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh05).

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `TN` | MH02 - Tiếp nhận hồ sơ giấy | `Tiếp nhận mới`, nhập thông tin tiếp nhận, người yêu cầu, Loại đăng ký, tài liệu | - | [MH02 - Màn hình Tiếp nhận hồ sơ giấy - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh02) |
| 2 | `TN` | MH02 | `Hoàn tất tiếp nhận` / `Hoàn tất & In phiếu`; in Phiếu tiếp nhận, Tem hồ sơ | Mã hồ sơ, mã QR; khoản phải thu `Chờ thu phí`; hồ sơ `Chờ thu phí` | [Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md) |
| 3 | `KT` | MH03 - Popup Xác nhận thu phí | `Xác nhận thu phí` (tiền mặt / chuyển khoản) > `Chỉ xác nhận thu` / `Xác nhận & In biên lai` | Khoản phải thu `Đã thu`; hồ sơ `Chờ giải quyết` | [MH03 - Popup Xác nhận thu phí & Phát hành biên lai - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh03) |
| 4 | `KT` | MH03 | Xác nhận miễn phí, nhập lý do | Khoản phải thu `Miễn phí`; hồ sơ `Chờ giải quyết` | [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md) |
| 5 | `KT` | MH05 - Popup Xác nhận hoàn phí | Mở khoản phải hoàn, nhập thông tin; `Lưu nháp` | Khoản phải hoàn giữ `Chờ hoàn phí` | [MH05 - Popup Xác nhận hoàn phí - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh05) |
| 6 | `KT` | MH05, MH06 | `Xác nhận hoàn phí`, in chứng từ hoàn phí | Khoản phải hoàn `Đã hoàn`; hồ sơ giữ `Bị từ chối` | [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md) |

## 4. Trạng thái

| Đối tượng | Trạng thái | Vào khi | Ra khi |
| :--- | :--- | :--- | :--- |
| Hồ sơ | `Chờ thu phí` | Bước 2 | Bước 3, 4 |
| Hồ sơ | `Chờ giải quyết` | Bước 3, 4 | Nhập liệu (QT3.1, QT4.2) |
| Khoản phải hoàn | `Chờ hoàn phí` / `Đã hoàn` | Hồ sơ giấy đã thu phí bị từ chối / bước 6 | - |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Ra | [QT3.1 - Xử lý, ký duyệt Phiếu đăng ký](03_Xu_ly_Phieu_dang_ky.md) | Phiếu đăng ký `Chờ giải quyết` |
| Ra | [QT4.2 - Cung cấp thông tin, bản sao](04_Cung_cap_thong_tin_ban_sao.md) | Yêu cầu cung cấp thông tin, bản sao `Chờ giải quyết` |
| Vào | QT3.1, QT3.2, QT3.3, QT4.2, QT4.3 | Hồ sơ giấy đã thu phí bị từ chối: khoản phải hoàn |

## 6. Điểm cần lưu ý khi kiểm thử

- Loại đăng ký chưa có biểu phí đang hiệu lực: không hoàn tất tiếp nhận được.
- Hồ sơ giấy không đi qua `Chờ thanh toán`, `Chờ duyệt` (trừ Phiếu đăng ký sau khi Cán bộ gửi duyệt).
- Khoản phải hoàn `Cần bổ sung chứng từ`: SRS chưa nêu điều kiện vào trạng thái này.
