# Nộp Phiếu đăng ký trực tuyến - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BPBĐ - Tài liệu tổng hợp](00_Tong_quan_luong_BPBD.md)

## 1. Mục đích và điểm vào

- Khách hàng lập Phiếu đăng ký (06 Loại đăng ký) trên Website Khách hàng, lưu nháp, gửi hồ sơ; hồ sơ phải nộp phí sang thanh toán, hồ sơ miễn phí vào `Chờ duyệt`.
- Điểm vào: [Đăng ký mới biện pháp bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md), [Đăng ký thay đổi biện pháp bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Dang_ky_thay_doi_BPBD.md), [Xóa đăng ký biện pháp bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Xoa_dang_ky_BPBD.md), [Đăng ký, thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md); Đăng ký thay đổi, xóa, thông báo còn lập từ `Thao tác khác` tại [Quản lý yêu cầu đã đăng ký - Phiếu đăng ký - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md).
- Mockup: [dang_ky_bpbd_main.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Khach_hang/dang_ky_bpbd_main.html), [dang_ky_thay_doi_main.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Khach_hang/dang_ky_thay_doi_main.html).

| Sơ đồ | Nội dung | Bước |
| :--- | :--- | :--- |
| QT1.1 | Lập, lưu nháp, gửi Phiếu đăng ký | 1 - 4 |

## 2. Sơ đồ luồng các bước

### 2.1. Lập, gửi Phiếu đăng ký

![QT1.1. Lập, gửi Phiếu đăng ký trên Website Khách hàng](images/01_1_lap_gui_phieu_dang_ky.png)

- Bản SVG để phóng to: [01_1_lap_gui_phieu_dang_ky.svg](images/01_1_lap_gui_phieu_dang_ky.svg)
- `Cập nhật`, `Xóa` trên danh sách chỉ có ở `Lưu nháp`; hồ sơ `Bị từ chối` không được xóa, không cập nhật để gửi lại.
- `Xóa đăng ký thông báo xử lý tài sản bảo đảm` không có `Lưu nháp`.
- Khi gửi, hệ thống kiểm tra lại điều kiện hồ sơ gốc ([BR-DK-022], [BR-DK-040], [BR-DK-041] tại [Danh mục và Phụ lục - Tài liệu tổng hợp](../../04_Danh_muc_va_Phu_luc.md)).
- Căn cứ: [Tab Phiếu đăng ký - Quản lý yêu cầu đã đăng ký - Phiếu đăng ký - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md#41122-tab-phieu-dang-ky).

## 3. Bảng các bước

| STT | Vai trò mẫu gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | Khách hàng | Nhập liệu | `Lưu nháp` | `Lưu nháp` | [Đăng ký mới biện pháp bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md) |
| 2 | Khách hàng | Quản lý yêu cầu đã đăng ký | `Cập nhật` > sửa > `Lưu nháp` | `Lưu nháp` | [Quản lý yêu cầu đã đăng ký - Phiếu đăng ký - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md) |
| 3 | Khách hàng | Quản lý yêu cầu đã đăng ký | `Xóa` > xác nhận | Xóa bản ghi | [Quản lý yêu cầu đã đăng ký - Phiếu đăng ký - Website Khách hàng](../../../01_Website_Khach_hang/SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md) |
| 4 | Khách hàng | Nhập liệu > Xem trước | `Tiếp tục` > `TIẾP TỤC` (Đăng ký lần đầu) / `LƯU ĐĂNG KÝ` (Đăng ký thay đổi) / `GỬI ĐĂNG KÝ` (Xóa đăng ký) / `Tiếp tục` (thông báo) | Phải nộp phí: `Chờ thanh toán` (Đăng ký thay đổi, xóa: sinh Số đăng ký); miễn phí: `Chờ duyệt` | [Đăng ký mới biện pháp bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md), [Đăng ký thay đổi biện pháp bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Dang_ky_thay_doi_BPBD.md), [Xóa đăng ký biện pháp bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Xoa_dang_ky_BPBD.md), [Đăng ký, thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm - Website Khách hàng](../../../01_Website_Khach_hang/Dang_ky_Thay_doi_Xoa_thong_bao_xu_ly_tai_san.md) |

## 4. Trạng thái

| Trạng thái | Vào khi | Ra khi |
| :--- | :--- | :--- |
| `Lưu nháp` | Bước 1, 2 | Bước 3 (xóa), bước 4 (gửi) |
| `Chờ thanh toán` | Bước 4, phải nộp phí | Thanh toán thành công, đối soát (QT8.1) |
| `Chờ duyệt` | Bước 4 miễn phí; thanh toán thành công | Cán bộ xử lý (QT3.1) |

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Ra | [QT8.1 - Thanh toán, đối soát, hoàn tiền](08_Thanh_toan_doi_soat_hoan_tien.md) | Hồ sơ `Chờ thanh toán` |
| Ra | [QT3.1 - Xử lý, ký duyệt Phiếu đăng ký](03_Xu_ly_Phieu_dang_ky.md) | Hồ sơ `Chờ duyệt`, Nguồn tiếp nhận `Trực tuyến` |

## 6. Điểm cần lưu ý khi kiểm thử

- Kiểm tra cả 02 nhánh nộp phí và miễn phí (tài khoản thuộc đối tượng miễn phí, hoặc tích `Đối tượng miễn nộp phí` ở Xóa đăng ký).
- Hồ sơ gốc đang có Phiếu đăng ký khác đang xử lý (`Chờ thanh toán`, `Sai lệch thanh toán`, `Chờ duyệt`, `Duyệt chờ ký`, `Chờ ký`, `Bị trả lại`): bị chặn khi gửi ([BR-DK-022]).
- [Inference] Quy tắc chung [BR-DK-022] còn nhắc "Cập nhật hồ sơ Bị từ chối để gửi lại", trong khi danh sách chỉ cho `Cập nhật` ở `Lưu nháp`; xem mục điểm lệch tại [Bảng chuyển trạng thái BPBĐ và thao tác theo trạng thái - Biện pháp bảo đảm - Tài liệu tổng hợp](../06_Bang_chuyen_trang_thai_BPBD.md).
