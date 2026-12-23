# Tra cứu vụ việc - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BTNN - Tài liệu tổng hợp](00_Tong_quan_luong_BTNN.md)

## 1. Mục đích và điểm vào

- [Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md) bồi thường nhà nước toàn hệ thống trên 01 danh sách; xem chi tiết toàn trình và chi tiết bản ghi kinh phí ở chế độ chỉ xem; kết xuất Excel.
- Không có thêm mới, cập nhật, trình duyệt, ký duyệt.
- Menu: `Bồi thường nhà nước` > `Tra cứu vụ việc`.
- Mockup: [tra_cuu_ho_so_boi_thuong.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/tra_cuu_ho_so_boi_thuong.html).
- SRS: [Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md).

## 2. Sơ đồ luồng các bước

![QT8.1. Tra cứu vụ việc](images/08_1_tra_cuu.png)

- Bản SVG để phóng to: [08_1_tra_cuu.svg](images/08_1_tra_cuu.svg)

## 3. Bảng các bước

| STT | Người dùng giả lập gợi ý | Màn hình | Thao tác | Kết quả | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `cv_hm1` (UBND phường Bạch Mai) | [MH01 - Màn hình Tra cứu vụ việc - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-mh01) | Tìm kiếm | Thấy vụ việc của mọi cơ quan | [Phạm vi danh sách - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-pham-vi-trang-thai) |
| 2 | `cv_hm1` | [MH01 - Màn hình Tra cứu vụ việc - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-mh01) | Click Mã hồ sơ GQBT của cơ quan khác | Không mở; tooltip giới hạn quyền | [Phân quyền và phạm vi dữ liệu - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-pham-vi-du-lieu) |
| 3 | `cv_hn1` (Sở Tư pháp Hà Nội) | [MH01 - Màn hình Tra cứu vụ việc - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-mh01) | Click hồ sơ của cơ quan cùng Tỉnh/Thành phố (mọi `Cấp đơn vị`, kể cả cơ quan Trung ương đặt trụ sở trên địa bàn) | Mở chi tiết chỉ xem | [Quyền xem chi tiết - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-quyen-xem-chi-tiet) |
| 4 | `canbonv` (Bộ Tư pháp) | [MH01 - Màn hình Tra cứu vụ việc - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-mh01) | Click mọi hồ sơ | Mở chi tiết | Cùng mục trên |
| 5 | Bất kỳ | [MH01 - Màn hình Tra cứu vụ việc - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-mh01) | `Kết xuất Excel` | Tải danh sách theo bộ lọc | [Phân quyền và phạm vi dữ liệu - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-pham-vi-du-lieu) |
| 6 | `cv_hn1` | [MH04 - Màn hình Xem chi tiết hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-mh04-xem-chi-tiet) (tab mới mở ở bước 3) | Tab `Chi tiết giải quyết bồi thường`, click `Xem chi tiết` tại bảng `Danh sách kinh phí` | Mở chi tiết bản ghi kinh phí trên tab mới, chế độ chỉ xem; vụ việc không có bản ghi kinh phí: không có thao tác | [Xem chi tiết kinh phí - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-xem-kinh-phi) |
| 7 | `pgdso_hn` (Sở Tư pháp Hà Nội) | [MH03 - Màn hình Xem chi tiết vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh03) (tab mới mở khi click dòng vụ việc `Thụ lý tại Tòa án` tại MH01, Cơ quan giải quyết bồi thường cùng Tỉnh/Thành phố với Sở Tư pháp) | Click `Mã đề xuất` tại dòng `Chi trả tiền bồi thường` | Mở chi tiết bản ghi chi trả tiền bồi thường trên tab mới, chế độ chỉ xem; vụ việc chưa có bản ghi: không hiển thị dòng, không có thao tác | [Xem chi tiết - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-xem-chi-tiet) |

## 4. Trạng thái

- Không có trạng thái riêng; hiển thị Trạng thái vụ việc của [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md).
- Phạm vi: 23 trạng thái từ `Chờ phân công` trở đi (`Chờ phân công`, `Đang phân công` chỉ gồm hồ sơ `Loại hồ sơ` = `Giải quyết yêu cầu bồi thường`), gồm `Chờ thụ lý` và `Dừng giải quyết` ([Phạm vi danh sách - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-pham-vi-trang-thai)).

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu |
| :--- | :--- | :--- |
| Vào | [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md), [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md), Kinh phí | Dữ liệu vụ việc và tiến trình |
| Ra | [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md) | Mở chi tiết bản ghi kinh phí của vụ việc ở chế độ chỉ xem (tab mới) |

## 6. Điểm cần lưu ý khi kiểm thử

- `Cơ quan giải quyết` là Cơ quan giải quyết bồi thường gán với hồ sơ; vụ việc `Đã chuyển CQGQBT` tính theo cơ quan nhận chuyển ([Quyền xem chi tiết - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-quyen-xem-chi-tiet)).
- Mở bằng đường dẫn chứa `Mã hồ sơ GQBT` khi không có quyền: không mở chi tiết, hiển thị nội dung tooltip (cùng mục trên).
- Sở Tư pháp xem chi tiết hồ sơ có `Tỉnh/Thành phố` của `Cơ quan giải quyết` trùng `Tỉnh/Thành phố` của Sở Tư pháp, không phân biệt `Cấp đơn vị` (kể cả cơ quan Trung ương đặt trụ sở trên địa bàn), và hồ sơ của `Cơ quan giải quyết` do Sở Tư pháp quản lý (cùng mục trên).
- Xem chi tiết kinh phí: người xem được chi tiết hồ sơ thì xem được chi tiết bản ghi kinh phí, kể cả khi không có quyền chức năng `Quản lý kinh phí bồi thường`; mở bằng đường dẫn khi không đủ quyền: không mở ([Xem chi tiết kinh phí - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-xem-kinh-phi)).
- Vụ việc tại Tòa án trên Tra cứu vụ việc: dòng danh sách hiển thị với mọi người dùng; MH03 và bản ghi chi trả tiền bồi thường: quyền theo phạm vi xem vụ việc tại Tòa án của Tra cứu vụ việc (Cơ quan giải quyết bồi thường là đơn vị của người dùng hoặc một đơn vị cấp dưới của đơn vị đó; đơn vị tạo vụ việc; Sở Tư pháp: Cơ quan giải quyết bồi thường cùng Tỉnh/Thành phố, mọi `Cấp đơn vị`, hoặc do Sở Tư pháp quản lý; Bộ Tư pháp, Cục: mọi vụ việc), không theo quy tắc hồ sơ GQBT; mở bằng đường dẫn khi không đủ quyền: không mở chi tiết, hiển thị thông báo giới hạn quyền. Menu `Theo dõi vụ việc tại Tòa án` giữ phạm vi riêng (Sở Tư pháp không thấy vụ việc của cơ quan khác cùng tỉnh); mở MH03 từ menu này thì `Mã đề xuất` vẫn mở menu Kinh phí như cũ ([Xem chi tiết - Tra cứu vụ việc - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_TraCuu_VuViec.md#tcvv-xem-chi-tiet)).
- Điểm cần BA xác nhận: danh sách phạm vi không có trạng thái `Dừng giải quyết` dù [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) có 20 trạng thái.
