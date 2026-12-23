# Thanh toán, đối soát, hoàn tiền - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Khách hàng thanh toán hồ sơ / yêu cầu `Chờ thanh toán` qua Cổng thanh toán; tác vụ đối soát tự động khớp giao dịch, phát hiện sai lệch; hệ thống hoàn tiền hồ sơ trực tuyến đã thanh toán bị từ chối.
- Điểm vào: [Thanh toán trực tuyến - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Thanh%20toan%20truc%20tuyen.md), [Job đối soát thanh toán tự động - Quản trị hệ thống (Website Quản trị)](../../../03_Website_Quan_tri/01_Quan_tri_he_thong/Job_doi_soat_thanh_toan_tu_dong.md), [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT8.1 | Thanh toán trực tuyến, đối soát tự động | 1 - 2 |
| QT8.2 | Hoàn tiền hồ sơ trực tuyến bị từ chối | 3 - 4 |

## 2. Sơ đồ luồng các bước

### 2.1. Thanh toán, đối soát

![QT8.1. Thanh toán trực tuyến, đối soát tự động](images/08_1_thanh_toan_doi_soat.png)

- Bản SVG để phóng to: [08_1_thanh_toan_doi_soat.svg](images/08_1_thanh_toan_doi_soat.svg)
- Thanh toán thành công: hồ sơ `Chờ duyệt` (Phiếu đăng ký, yêu cầu cung cấp thông tin, bản sao) hoặc mã số `Hoạt động` (mã số CSDL).
- Đối soát không thấy giao dịch áp dụng hồ sơ đã ghi nhận thanh toán (`Chờ duyệt`, `Duyệt chờ ký`, `Chờ ký`, `Bị từ chối`).
- SRS chưa quy định trạng thái hồ sơ sau khi Cán bộ thu phí xử lý bản ghi tra soát.
- Căn cứ: [Thanh toán trực tuyến - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Thanh%20toan%20truc%20tuyen.md), [Job đối soát thanh toán tự động - Quản trị hệ thống (Website Quản trị)](../../../03_Website_Quan_tri/01_Quan_tri_he_thong/Job_doi_soat_thanh_toan_tu_dong.md).

### 2.2. Hoàn tiền

![QT8.2. Hoàn tiền hồ sơ trực tuyến bị từ chối](images/08_2_hoan_tien.png)

- Bản SVG để phóng to: [08_2_hoan_tien.svg](images/08_2_hoan_tien.svg)
- Yêu cầu hoàn tiền tạo khi Cán bộ xử lý / Lãnh đạo từ chối hồ sơ trực tuyến đã thanh toán.
- Căn cứ: [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md).

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | Khách hàng | Cổng thanh toán | `Thanh toán` / `Thanh toán lại` | Thành công: `Chờ duyệt` (mã số: `Hoạt động`); thất bại, hủy, hết hạn: giữ `Chờ thanh toán` | [Thanh toán trực tuyến - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Thanh%20toan%20truc%20tuyen.md) |
| 2 | `KT` | Quản lý đối soát thanh toán | Xử lý bản ghi tra soát | Bản ghi tra soát `Đang xử lý` / `Đã xử lý` | [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md) |
| 3 | `KT` | Quản lý đối soát thanh toán | Gửi lại yêu cầu hoàn tiền | `Đã gửi yêu cầu hoàn tiền` | [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md) |
| 4 | `KT` | Quản lý đối soát thanh toán | Cập nhật xử lý thủ công, chứng từ, Đóng xử lý | Đóng bản ghi | [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md) |

## 4. Trạng thái

| Đối tượng | Trạng thái |
| :--- | :--- |
| Hồ sơ | `Chờ thanh toán`, `Sai lệch thanh toán` |
| Giao dịch | `Đang xử lý`, `Thành công`, `Thất bại`, `Bị hủy`, `Hết hạn` |
| Bản ghi tra soát | `Chờ xử lý`, `Đang xử lý`, `Đã xử lý`, `Chưa gán` |
| Yêu cầu hoàn tiền | `Chờ gửi yêu cầu hoàn tiền`, `Đã gửi yêu cầu hoàn tiền`, `Hoàn tiền thành công`, `Hoàn tiền thất bại`, `Cần xử lý thủ công` |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Vào | QT1.1, QT4.1, QT6.2 | `Chờ thanh toán` |
| Ra | QT3.1, QT4.1 | `Chờ duyệt` |
| Vào | QT3.2, QT4.1 | Từ chối hồ sơ trực tuyến đã thanh toán: yêu cầu hoàn tiền |

## 6. Điểm cần lưu ý khi kiểm thử

- Kết quả trả về không xác thực được: không cập nhật hồ sơ, ghi log cảnh báo.
- Lệch số tiền (thực thu khác phải thu): hồ sơ chuyển `Sai lệch thanh toán`, tạo bản ghi tra soát Lệch số tiền. Không có trường hợp nộp thiếu, nộp thừa, nộp trùng vì số tiền cố định theo mã QR và mã đã quét không quét lại được.
