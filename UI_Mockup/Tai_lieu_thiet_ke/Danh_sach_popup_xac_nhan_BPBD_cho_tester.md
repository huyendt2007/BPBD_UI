# Danh sách popup xác nhận Biện pháp bảo đảm cần kiểm (18/12/2026)

Viết cho tester kiểm mockup sau khi đồng nhất popup xác nhận theo quy định chốt ngày 17/12/2026 (quy tắc 25 của skill `/tao-ui`, mục [POPUP-CFM-001] của `Tai_lieu_SRS/Tai lieu tong hop/04_Danh_muc_va_Phu_luc.md`).

## Kết quả mong đợi chung

- **Kiểu thường:** icon dấu hỏi màu xanh, tiêu đề chữ đen đậm 20px. Nút «Hủy bỏ» viền xanh bên trái, nút «Đồng ý» nền xanh bên phải. Không có dấu ×.
- **Kiểu xóa:** icon chấm than, tiêu đề và nút «Đồng ý» màu đỏ. Nhãn nút vẫn là «Hủy bỏ» và «Đồng ý».
- Không còn nút mang nhãn khác như «Xác nhận», «Tiếp tục», «Có», «Không», «Xóa», «Hủy», «OK».
- Bấm «Hủy bỏ» hoặc phím Esc: đóng popup, không thực hiện thao tác. Bấm «Đồng ý»: thực hiện thao tác.
- Trình duyệt còn giữ bản cũ thì tải lại hẳn trang (Ctrl + F5).

## 1. Website Quản trị, phân hệ Biện pháp bảo đảm (`UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/`)

**Quản lý biểu phí** (`quan_ly_bieu_phi.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | Icon Xóa ở dòng biểu phí «Hoạt động» | Xác nhận ngừng hoạt động | Thường |
| 2 | Icon Xóa ở dòng biểu phí «Lưu nháp» | Xác nhận xóa bản ghi | Xóa |

**Tiếp nhận hồ sơ** (`tiep_nhan_ho_so.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | «Tạo mới», nhập một ô, bấm «Hủy bỏ» ở thanh nút dưới (chưa nhập gì thì về danh sách ngay, không có popup) | Xác nhận hủy bỏ | Thường |

**Đăng ký BPBĐ của cán bộ** (`dang_ky_bpbd_can_bo.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | Icon «Xóa hồ sơ» ở dòng được phép xóa | Xác nhận xóa | Xóa |

**Kiểm tra và xử lý hồ sơ** (`kiem_tra_ho_so.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | «Duyệt» hoặc «Trình ký» hồ sơ có cảnh báo | Cảnh báo hồ sơ | Thường |
| 2 | «Duyệt» hoặc «Trình ký» hồ sơ trùng lặp | Cảnh báo hồ sơ trùng lặp | Thường |
| 3 | Hồ sơ có tài sản trùng lặp | Cảnh báo tài sản trùng lặp | Thường |
| 4 | «Từ chối», nhập lý do, bấm «Xác nhận» (popup mở đè lên popup Từ chối) | Xác nhận từ chối | Thường |
| 5 | Menu Cung cấp bản sao, tab «Hồ sơ đã xử lý», icon «Xác nhận trả kết quả» | Xác nhận trả kết quả | Thường |

**Nhập liệu hồ sơ giấy** (`nhap_lieu_ho_so_giay.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | Xóa chủ thể | Xác nhận xóa chủ thể | Xóa |
| 2 | Xóa tài sản | Xác nhận xóa tài sản | Xóa |
| 3 | Xóa dòng tài sản | Xác nhận xóa dòng tài sản | Xóa |
| 4 | Rút bớt hoặc xóa chủ thể (đăng ký thay đổi) | Xác nhận rút bớt / xóa chủ thể | Xóa |
| 5 | Rút bớt hoặc xóa bên nhận bảo đảm | Xác nhận rút bớt / xóa bên nhận bảo đảm | Xóa |
| 6 | Nút «Duyệt chờ ký» | Duyệt chờ ký hồ sơ | Thường |
| 7 | «Từ chối» (phiếu đăng ký hoặc bản sao), nhập lý do, bấm «Xác nhận» | Xác nhận từ chối | Thường |
| 8 | «Hủy bỏ» khi đã nhập dữ liệu | Xác nhận hủy bỏ | Thường |
| 9 | Hồ sơ có tài sản trùng lặp | Cảnh báo tài sản trùng lặp | Thường |

**Nhận dữ liệu BPBĐ** (`nhan_du_lieu_bpbd.html`, các tab Đất, Tàu bay, Tàu biển, Chứng khoán)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | Icon «Hủy bản ghi» (popup có ô «Lý do *») | Hủy bản ghi | Thường |
| 2 | Chọn nhiều dòng, bấm hủy hàng loạt | Hủy bản ghi đã chọn | Thường |
| 3 | «Nhận từ Excel», sang bước 2, bấm ghi nhận | Xác nhận ghi nhận dữ liệu | Thường |

**Thêm mới, sửa hồ sơ nhận dữ liệu** (`nhan_du_lieu_bpbd_form.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | Bỏ tích một loại tài sản đã có dữ liệu | Bỏ chọn loại tài sản | Xóa |
| 2 | «Hủy bỏ» khi dữ liệu chưa lưu | Xác nhận hủy bỏ | Thường |
| 3 | «Lưu» hồ sơ có cảnh báo | Hồ sơ có cảnh báo | Thường |

**Chi tiết hồ sơ nhận dữ liệu** (`nhan_du_lieu_bpbd_chi_tiet.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | «Hủy bản ghi» (có ô Lý do) | Hủy bản ghi | Thường |

**Ký duyệt hồ sơ của Lãnh đạo** (`ky_duyet_ho_so.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | «Ký duyệt» hồ sơ | Xác nhận | Thường |

**Thực hiện chỉnh lý** (`thuc_hien_chinh_ly_form.html`)

| STT | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|
| 1 | Xóa bản ghi | Xác nhận xóa | Xóa |

## 2. Website khách hàng (`UI_Mockup/Website_Khach_hang/`)

| STT | Trang | Thao tác mở popup | Tiêu đề | Kiểu |
|---|---|---|---|---|
| 1 | Quản lý yêu cầu đã đăng ký, tab Phiếu đăng ký | Icon «Xóa» ở dòng «Lưu nháp» | Xác nhận xóa hồ sơ | Xóa |
| 2 | Đăng ký thay đổi, bước 2 | Nút «QUAY LẠI» | Xác nhận | Thường |
| 3 | Xóa đăng ký, bước 2 | Nút «Quay lại» | Xác nhận | Thường |
| 4 | Quản lý yêu cầu hỗ trợ | Icon «Hủy yêu cầu» ở dòng «Chờ tiếp nhận» | Xác nhận | Thường |
| 5 | Quản lý tài khoản trực thuộc | Icon «Khóa tài khoản» hoặc nút «Khóa» | Xác nhận Khóa tài khoản | Thường |
| 6 | Quản lý tài khoản trực thuộc | Icon hoặc nút «Mở khóa» | Xác nhận Mở khóa tài khoản | Thường |
| 7 | Quản lý tài khoản trực thuộc | Icon hoặc nút «Đóng tài khoản» | Xác nhận Đóng tài khoản | Thường |
| 8 | Quản lý tài khoản trực thuộc | Icon hoặc nút «Xóa bản nháp» ở dòng «Nháp» | Xác nhận Xóa bản nháp | Xóa |

## 3. Bồi thường nhà nước (kiểm lại cỡ chữ)

Tiêu đề popup xác nhận của Bồi thường nhà nước (đồng nhất ngày 17/12/2026) nay lên 20px đậm 600, bằng Biện pháp bảo đảm. Màu, nhãn nút giữ nguyên.
