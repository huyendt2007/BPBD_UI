# Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Đưa vào hệ thống dữ liệu biện pháp bảo đảm do cơ quan đăng ký khác đã đăng ký (quyền sử dụng đất, tài sản gắn liền với đất; tàu bay; tàu biển): nhận từ Excel hoặc thêm mới thủ công; sửa, hủy bản ghi; hệ thống tính lại tình trạng hồ sơ, tài sản.
- Điểm vào: [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md), [Nhận dữ liệu BPBĐ bằng tàu bay - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bay.md), [Nhận dữ liệu BPBĐ bằng tàu biển - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bien.md).
- Mockup: [nhan_du_lieu_bpbd.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/nhan_du_lieu_bpbd.html).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT7.1 | Nhận từ Excel, thêm mới | 1 - 4 |
| QT7.2 | Sửa, hủy bản ghi | 5 - 6 |

## 2. Sơ đồ luồng các bước

### 2.1. Nhận từ Excel, thêm mới

![QT7.1. Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - nhận từ Excel, thêm mới](images/07_1_nhan_du_lieu.png)

- Bản SVG để phóng to: [07_1_nhan_du_lieu.svg](images/07_1_nhan_du_lieu.svg)
- Chỉ ghi hồ sơ hợp lệ; cảnh báo không chặn ghi nhận; số hồ sơ hợp lệ bằng 0 thì báo lỗi, không ghi.
- Căn cứ: [MH02 - Popup Nhận dữ liệu từ Excel - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh02), [MH04 - Màn hình Thêm mới/Sửa hồ sơ - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh04).

### 2.2. Sửa, hủy bản ghi

![QT7.2. Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - sửa, hủy bản ghi](images/07_2_sua_huy_ban_ghi.png)

- Bản SVG để phóng to: [07_2_sua_huy_ban_ghi.svg](images/07_2_sua_huy_ban_ghi.svg)
- Không sửa Loại tài sản, Loại đăng ký; bản ghi `Đã hủy` không xóa vật lý, không khôi phục.
- Căn cứ: [MH01 - Màn hình Danh sách dữ liệu đã nhận - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh01).

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `QTHT` | MH02 Nhận từ Excel | `Nhận từ Excel` > `Tải file mẫu`, chọn tệp > `Kiểm tra dữ liệu` | Số liệu hợp lệ, lỗi; File kết quả | [MH02 - Popup Nhận dữ liệu từ Excel - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh02) |
| 2 | `QTHT` | MH04 Thêm mới | `Thêm mới` > nhập > `Lưu` (cảnh báo: `Đồng ý`) | Bản ghi `Hiệu lực` | [MH04 - Màn hình Thêm mới/Sửa hồ sơ - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh04) |
| 3 | `QTHT` | MH02 | `Quay lại` chọn tệp khác hoặc `Hủy` | Không ghi dữ liệu | [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md) |
| 4 | `QTHT` | MH02 | `Ghi nhận [N] hồ sơ` > `Đồng ý` | Bản ghi `Hiệu lực`; Mã lô | [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md) |
| 5 | `QTHT` | MH04 Sửa | `Sửa` > `Lý do sửa` > `Lưu` | Bản ghi `Hiệu lực` | [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md) |
| 6 | `QTHT` | MH05 Hủy | `Hủy bản ghi` / `Hủy bản ghi đã chọn ([N])` > `Lý do hủy` | Bản ghi `Đã hủy` | [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md) |

## 4. Trạng thái

| Đối tượng | Trạng thái | Vào khi |
| :--- | :--- | :--- |
| Bản ghi | `Hiệu lực` / `Đã hủy` | Bước 2, 4 / bước 6 |
| Hồ sơ | `Đang bảo đảm` / `Đã xóa đăng ký` | Hệ thống tính lại theo bản ghi `Hiệu lực` |
| Tài sản | `Đang bảo đảm` / `Đã giải chấp` | Hệ thống tính lại theo nội dung hiện hành |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Ra | Tra cứu nội bộ, báo cáo, cảnh báo trùng | Bản ghi `Hiệu lực` |

## 6. Điểm cần lưu ý khi kiểm thử

- Bản ghi Đăng ký lần đầu còn bản ghi `Hiệu lực` khác cùng hồ sơ: không cho hủy.
- Hủy bản ghi Xóa đăng ký: hồ sơ về `Đang bảo đảm`.
- Tab Tàu bay, Tàu biển dùng cùng luồng, khác bộ trường và quy tắc kiểm tra.
