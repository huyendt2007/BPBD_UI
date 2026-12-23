# Mã số sử dụng CSDL - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Cán bộ nghiệp vụ lập yêu cầu, cấp mã số sử dụng CSDL (mã thường xuyên `TX-`, mã một lần `1L-`, mã cơ quan có thẩm quyền `CQ-`); Khách hàng yêu cầu cấp mã trên Website Khách hàng và thanh toán; Cán bộ kích hoạt, từ chối, khóa, mở khóa, gia hạn.
- Điểm vào: [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md); [Tra cứu theo mã số CSDL - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT6.1 | Cán bộ lập yêu cầu, cấp mã | 1 - 4 |
| QT6.2 | Sơ đồ trạng thái yêu cầu và mã số | 5 - 11 |

## 2. Sơ đồ luồng các bước

### 2.1. Cán bộ lập yêu cầu, cấp mã

![QT6.1. Mã số sử dụng CSDL - Cán bộ lập yêu cầu, cấp mã](images/06_1_lap_cap_ma.png)

- Bản SVG để phóng to: [06_1_lap_cap_ma.svg](images/06_1_lap_cap_ma.svg)
- Mã yêu cầu `RQ-YYYYMMDD-XXXX`; kiểm tra trùng đối tượng đã có mã ([BR-DK-027]): Cá nhân, Tổ chức bị chặn; Cơ quan có thẩm quyền chỉ cảnh báo.
- Căn cứ: [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md).

### 2.2. Vòng đời yêu cầu và mã số

![QT6.2. Sơ đồ trạng thái yêu cầu và mã số sử dụng CSDL](images/06_2_trang_thai_ma_so.png)

- Bản SVG để phóng to: [06_2_trang_thai_ma_so.svg](images/06_2_trang_thai_ma_so.svg)
- Kích hoạt khi đã đối soát chứng từ; Số biên lai / Mã giao dịch không trùng ([BR-DK-028]).
- `Đã sử dụng` chỉ ghi ở chức năng [Tra cứu theo mã số CSDL - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md); bộ lọc Trạng thái trên Website Quản trị chưa có giá trị này.
- [Unverified] Chuyển `Hoạt động` → `Hết hạn` tự động và chuyển `Ngưng sử dụng`: SRS chưa đặc tả thao tác.

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `CỤC-CB` | MH02 Tạo mới / Chỉnh sửa | Tạo mới yêu cầu: đối tượng, loại mã, phương thức | - | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 2 | `CỤC-CB` | MH02 | `Lưu nháp` | `Lưu nháp` | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 3 | `CỤC-CB` | MH02 | `Cấp mã` | `Hoạt động`; email thông báo | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 4 | `CỤC-CB` | MH07 Xem chi tiết | `Xóa` > xác nhận | Xóa bản ghi | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 5 | Khách hàng | Website Khách hàng | Cấp mã Thường xuyên / Một lần, thanh toán | `Chờ thanh toán`; thanh toán thành công: `Hoạt động` | [Tra cứu theo mã số CSDL - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md), [Thanh toán trực tuyến - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Thanh%20toan%20truc%20tuyen.md) |
| 6 | `CỤC-CB` | MH03 Popup Kích hoạt | `Kích hoạt` | `Hoạt động` | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 7 | `CỤC-CB` | MH04 Popup Từ chối | `Từ chối` > `Lý do từ chối` | `Bị từ chối`; `Tạo bản sao` lập yêu cầu mới | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 8 | `CỤC-CB` | MH06 Popup Khóa / Mở khóa | `Khóa` > `Lý do thay đổi` | `Khóa` | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 9 | `CỤC-CB` | MH06 | `Mở khóa` > `Lý do thay đổi` | `Hoạt động` | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 10 | `CỤC-CB` | MH05 Popup Gia hạn | `Gia hạn` | `Hoạt động`; hạn mới 31/12 năm gia hạn | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) |
| 11 | Hệ thống | Tra cứu theo mã số CSDL | Tra cứu thành công bằng mã một lần | `Đã sử dụng` | [Tra cứu theo mã số CSDL - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md) |

## 4. Trạng thái

| Trạng thái | Vào khi | Ra khi |
| :--- | :--- | :--- |
| `Lưu nháp` | Bước 2 | Bước 3, 4 |
| `Chờ thanh toán` | Bước 5 | Thanh toán thành công, bước 6, 7 |
| `Hoạt động` | Bước 3, 5, 6, 9, 10 | Bước 8, 11; qua ngày hết hạn |
| `Khóa` | Bước 8 | Bước 9 |
| `Hết hạn` | Mã thường xuyên qua 31/12 năm cấp | Bước 10 |
| `Bị từ chối`, `Đã sử dụng`, `Ngưng sử dụng` | Bước 7, 11; chưa đặc tả | - |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Ra, Vào | [QT8.1 - Thanh toán, đối soát](08_Thanh_toan_doi_soat_hoan_tien.md) | Yêu cầu `Chờ thanh toán`; thanh toán thành công: `Hoạt động` |

## 6. Điểm cần lưu ý khi kiểm thử

- `Sửa`, `Xóa` chỉ ở `Lưu nháp`; `Kích hoạt`, `Từ chối` chỉ ở `Chờ thanh toán`; `Gia hạn` chỉ ở `Hết hạn`; công tắc Khóa / Mở khóa chỉ ở `Hoạt động`, `Khóa`.
- Bản ghi `Ngưng sử dụng`: màn chi tiết chỉ có nút `Đóng`.
