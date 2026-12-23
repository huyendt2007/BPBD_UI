# Lọc phiếu trùng lặp - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Hệ thống tự xác định nhóm Phiếu Đăng ký lần đầu, Đăng ký thay đổi có cùng tài sản ([BR-DK-037]); người dùng rà soát, đánh dấu đã rà soát hoặc lập đề nghị Hủy đăng ký.
- Điểm vào: [Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md); `Đánh dấu đã rà soát` còn có tại [Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md), [Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md).
- Mockup: [loc_phieu_trung_lap.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/loc_phieu_trung_lap.html).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT9.1 | Rà soát nhóm phiếu trùng lặp | 1 - 3 |

## 2. Sơ đồ luồng các bước

### 2.1. Rà soát nhóm phiếu

![QT9.1. Lọc phiếu trùng lặp - rà soát nhóm phiếu](images/09_1_loc_phieu_trung_lap.png)

- Bản SVG để phóng to: [09_1_loc_phieu_trung_lap.svg](images/09_1_loc_phieu_trung_lap.svg)
- Nhóm không làm thay đổi trạng thái Phiếu đăng ký; nhóm `Chưa rà soát` gây cảnh báo khi Duyệt, Trình ký ([BR-DK-029]).
- Kết quả rà soát: `Hợp lệ - bảo đảm nhiều nghĩa vụ`, `Nộp trùng - đã xử lý`, `Khác` ([BR-DK-038]).
- Căn cứ: [MH01 - Màn hình Danh sách nhóm phiếu trùng lặp - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh01), [MH03 - Popup Đánh dấu đã rà soát - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh03).

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `TTĐK-CB`, `TTĐK-LĐ` | MH01, MH02 | Xem nhóm trùng lặp, `Xem so sánh` | - | [MH02 - Màn hình Xem chi tiết nhóm phiếu trùng lặp - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh02) |
| 2 | `TTĐK-CB`, `TTĐK-LĐ` | MH03 Popup Đánh dấu đã rà soát | `Đánh dấu đã rà soát` > `Kết quả rà soát`, `Ghi chú rà soát` > `Xác nhận` | `Đã rà soát` | [MH03 - Popup Đánh dấu đã rà soát - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh03) |
| 3 | `TTĐK-CB` | MH02 | `Lập đề nghị Hủy đăng ký` (phiếu `Hoàn thành`) | Mở lập đề nghị (QT5.1) | [Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md) |

## 4. Trạng thái

| Trạng thái rà soát | Vào khi | Ra khi |
| :--- | :--- | :--- |
| `Chưa rà soát` | Hệ thống tạo nhóm; nhóm đã rà soát có thêm phiếu mới | Bước 2 |
| `Đã rà soát` | Bước 2 | Nhóm có thêm phiếu mới |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Vào | QT3.1, QT3.2 | Phiếu sang `Chờ duyệt`, `Hoàn thành`, bị từ chối |
| Ra | [QT5.1 - Chỉnh lý, Hủy, Khôi phục](05_Chinh_ly_Huy_Khoi_phuc.md) | Lập đề nghị Hủy đăng ký |

## 6. Điểm cần lưu ý khi kiểm thử

- Nhóm còn dưới 02 phiếu (Từ chối, Xóa đăng ký / Hủy đăng ký, rút bớt tài sản, chỉnh lý): tự đóng nhóm, không hiển thị, giữ lịch sử.
- Chuẩn hóa dữ liệu trước khi đối chiếu (in hoa, bỏ dấu, bỏ khoảng trắng và ký tự `-`, `.`, `/`); bỏ qua giá trị dưới 04 ký tự, chỉ gồm số 0, giá trị không có ý nghĩa.
