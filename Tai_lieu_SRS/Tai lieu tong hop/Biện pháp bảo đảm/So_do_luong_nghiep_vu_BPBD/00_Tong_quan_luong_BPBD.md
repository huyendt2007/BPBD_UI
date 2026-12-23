# Tổng quan - Sơ đồ luồng nghiệp vụ Biện pháp bảo đảm

## 1. Mục đích, cách đọc

- Bộ sơ đồ luồng các bước của phân hệ Biện pháp bảo đảm (Website Khách hàng, Website Quản trị), giúp Tester, Dev nắm nhanh ai làm bước nào, hồ sơ sang trạng thái nào.
- Bảng trạng thái và thao tác theo trạng thái đầy đủ: [Bảng chuyển trạng thái BPBĐ và thao tác theo trạng thái - Biện pháp bảo đảm - Tài liệu tổng hợp](../06_Bang_chuyen_trang_thai_BPBD.md).
- Vai trò mẫu và quyền: [Phân quyền hệ thống - Biện pháp bảo đảm - Tài liệu tổng hợp](../05_Phan_quyen_he_thong_BPBD.md).
- Ký hiệu trên sơ đồ:
  - Hộp trắng có số: bước người dùng thao tác; số bước khớp cột `STT` trong mục `Bảng các bước` của từng tài liệu.
  - Hộp xanh: kết quả hệ thống ghi nhận; viên vàng: trạng thái sau bước.
  - Hộp tím: nối sang sơ đồ khác (`QTx.y`); mũi tên nét đứt: quay lại, luồng phụ.
- Nguồn sơ đồ và cách dựng lại ảnh: [src/README.md](src/README.md).

## 2. Danh sách tài liệu, sơ đồ

| Tài liệu | Sơ đồ | Nội dung |
| :--- | :--- | :--- |
| [Tổng quan](00_Tong_quan_luong_BPBD.md) | QT0.1, QT0.2 | Bản đồ luồng; sơ đồ trạng thái Phiếu đăng ký |
| [Nộp Phiếu đăng ký trực tuyến](01_Nop_ho_so_truc_tuyen.md) | QT1.1 | Lưu nháp, gửi Phiếu đăng ký trên Website Khách hàng |
| [Tiếp nhận, thu phí hồ sơ giấy](02_Tiep_nhan_thu_phi_ho_so_giay.md) | QT2.1, QT2.2 | Tiếp nhận, thu phí; hoàn phí hồ sơ giấy bị từ chối |
| [Xử lý, ký duyệt Phiếu đăng ký](03_Xu_ly_Phieu_dang_ky.md) | QT3.1 - QT3.3 | Nhập liệu hồ sơ giấy, duyệt, trình ký, từ chối; Lãnh đạo ký; hồ sơ Bị trả lại |
| [Cung cấp thông tin, bản sao](04_Cung_cap_thong_tin_ban_sao.md) | QT4.1 - QT4.3 | Yêu cầu trực tuyến; hồ sơ giấy; ký, trả kết quả |
| [Chỉnh lý, Hủy, Khôi phục đăng ký](05_Chinh_ly_Huy_Khoi_phuc.md) | QT5.1, QT5.2 | Lập, duyệt đề nghị; thực hiện, ký số |
| [Mã số sử dụng CSDL](06_Ma_so_su_dung_CSDL.md) | QT6.1, QT6.2 | Cán bộ cấp mã; vòng đời mã số |
| [Nhận dữ liệu cơ quan đăng ký khác](07_Nhan_du_lieu_co_quan_khac.md) | QT7.1, QT7.2 | Nhận từ Excel, thêm mới; sửa, hủy bản ghi |
| [Thanh toán, đối soát, hoàn tiền](08_Thanh_toan_doi_soat_hoan_tien.md) | QT8.1, QT8.2 | Thanh toán trực tuyến, đối soát; hoàn tiền |
| [Lọc phiếu trùng lặp](09_Loc_phieu_trung_lap.md) | QT9.1 | Rà soát nhóm phiếu trùng lặp |

## 3. Sơ đồ tổng quan

### 3.1. Bản đồ luồng nghiệp vụ

![QT0.1. Bản đồ luồng nghiệp vụ Biện pháp bảo đảm](images/00_1_ban_do_luong.png)

- Bản SVG để phóng to: [00_1_ban_do_luong.svg](images/00_1_ban_do_luong.svg)
- Hồ sơ trực tuyến đi qua thanh toán (hoặc miễn phí) rồi vào `Chờ duyệt`; hồ sơ giấy đi qua tiếp nhận, thu phí rồi vào `Chờ giải quyết`.
- Phiếu đăng ký và Yêu cầu cung cấp thông tin, bản sao dùng chung màn [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) (Cán bộ) và [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md) (Lãnh đạo), khác nhau ở bước xử lý, ký.

### 3.2. Sơ đồ trạng thái Phiếu đăng ký

![QT0.2. Sơ đồ trạng thái Phiếu đăng ký](images/00_2_trang_thai_phieu_dang_ky.png)

- Bản SVG để phóng to: [00_2_trang_thai_phieu_dang_ky.svg](images/00_2_trang_thai_phieu_dang_ky.svg)
- Áp dụng 06 Loại đăng ký: Đăng ký lần đầu, thay đổi, xóa; thông báo xử lý tài sản bảo đảm lần đầu, thay đổi, xóa.
- `Chờ ký` có 02 loại file: `Văn bản chứng nhận` (ký thì `Hoàn thành`), `Thông báo từ chối` (ký thì `Bị từ chối`).
- Tác vụ đối soát chuyển hồ sơ sang `Sai lệch thanh toán` khi lệch số tiền hoặc không thấy giao dịch (cả từ `Chờ duyệt`, `Duyệt chờ ký`, `Chờ ký`, `Bị từ chối`), xem QT8.1.
