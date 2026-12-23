# Theo dõi vụ việc tại Tòa án - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BTNN - Tài liệu tổng hợp](00_Tong_quan_luong_BTNN.md)

## 1. Mục đích và điểm vào

- Cơ quan giải quyết bồi thường khai báo, cập nhật vụ việc yêu cầu bồi thường do Tòa án tiếp nhận; chỉ yêu cầu bồi thường thiệt hại bằng tiền.
- Có vụ việc liên kết thì `Cơ quan giải quyết bồi thường` lấy theo vụ việc liên kết, không sửa được; không có thì cán bộ chọn theo quy tắc của trường cùng tên tại Tiếp nhận hồ sơ ([Cơ quan giải quyết bồi thường - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-cqgqbt)).
- Lưu ở trạng thái `Đã có bản án/QĐ`: hệ thống tự tạo bản ghi `Chi trả tiền bồi thường` `Chờ thông báo chi trả`.
- Menu: `Bồi thường nhà nước` > `Theo dõi vụ việc tại Tòa án` (sau `Tra cứu vụ việc`).
- Mockup: [theo_doi_vu_viec_toa_an.html](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/theo_doi_vu_viec_toa_an.html).
- SRS: [Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md).

## 2. Sơ đồ luồng các bước

![QT7.1. Theo dõi vụ việc tại Tòa án](images/07_1_theo_doi_toa_an.png)

- Bản SVG để phóng to: [07_1_theo_doi_toa_an.svg](images/07_1_theo_doi_toa_an.svg)

## 3. Bảng các bước

| STT | Người dùng giả lập gợi ý | Màn hình | Thao tác | Kết quả / Trạng thái sau | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | Cán bộ của cơ quan giải quyết bồi thường, ví dụ `cv_cg1` (UBND phường Cầu Giấy, Thành phố Hà Nội; vụ việc mẫu `TA-BT-2026-301`) | [MH01 - Màn hình Danh sách vụ việc tại Tòa án - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh01) | `Thêm mới` | Mở [MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh02); Trạng thái mặc định `Đã thụ lý` | [Trạng thái - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-trang-thai) |
| 2 | Như trên | [MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh02) | Chọn vụ việc liên kết (khi áp dụng) | `Mã vụ việc` theo vụ việc liên kết; điền thông tin người yêu cầu | [Thông tin vụ việc liên kết - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-khoi-lien-ket) |
| 3 | Như trên | [MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh02) | `Lưu thông tin` với trạng thái `Đã thụ lý` / `Đang giải quyết` | Lưu; thông báo "Đã lưu vụ việc [Mã vụ việc]." | [Chọn vụ việc liên kết - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-chon-lien-ket) |
| 4 | Như trên | [MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh02) | Cập nhật sang `Đã có bản án/QĐ`, nhập Số và Ngày Bản án/Quyết định có hiệu lực, xác nhận lưu | Trạng thái kết thúc; tạo bản ghi Chi trả `Chờ thông báo chi trả` | [Chức năng Lưu thông tin - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-luu) |
| 5 | Như trên | [MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh02) | Cập nhật sang `Trả lại đơn khởi kiện`, nhập `Ngày trả lại đơn` (bắt buộc) và `Lý do trả lại đơn` (không bắt buộc) | Trạng thái kết thúc; không có `Ngày thụ lý`; không đếm trong báo cáo thống kê | [Trạng thái - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-trang-thai) |
| 6 | Như trên | [MH01 - Màn hình Danh sách vụ việc tại Tòa án - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh01) | `Xóa` | Theo trạng thái bản ghi kinh phí | [Chức năng Xóa - MH01 - Màn hình Danh sách vụ việc tại Tòa án - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-xoa) |
| 7 | `canbonv` (Bộ Tư pháp) | [MH01 - Màn hình Danh sách vụ việc tại Tòa án - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh01) | Tra cứu | Xem vụ việc của mọi cơ quan | Cùng mục trên |

## 4. Trạng thái

| Trạng thái | Kết thúc | Thao tác được phép |
| :--- | :--- | :--- |
| `Đã thụ lý` (mặc định khi thêm mới) | Không | Xem; Cập nhật; Xóa |
| `Đang giải quyết` | Không | Xem; Cập nhật; Xóa |
| `Đã có bản án/QĐ` | Có | Xem; không Cập nhật, không Xóa |
| `Trả lại đơn khởi kiện` | Có | Xem; Cập nhật (trừ Trạng thái); Xóa |

- Vụ việc chưa kết thúc được chuyển sang bất kỳ trạng thái nào trong danh sách.

## 5. Liên thông

| Chiều | Phân hệ | Dữ liệu / trạng thái |
| :--- | :--- | :--- |
| Vào | [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) / Tra cứu | Vụ việc liên kết (vụ việc có `Cơ quan giải quyết` là đơn vị của người dùng hoặc một đơn vị cấp trên tới cấp cao nhất, mọi trạng thái): `Mã vụ việc`, `Mã hồ sơ`, `Cơ quan giải quyết` (thành `Cơ quan giải quyết bồi thường`, không sửa được), trạng thái, thông tin người yêu cầu |
| Ra | Kinh phí | 01 bản ghi Chi trả / vụ việc tại Tòa án; số tiền = tổng số tiền yêu cầu; khoản theo nhóm I - VI và `Các thiệt hại khác` |
| Ra | Báo cáo, [Dashboard BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_Dashboard.md) | Vụ việc `Trả lại đơn khởi kiện` không được đếm |

## 6. Điểm cần lưu ý khi kiểm thử

- Một `Mã vụ việc` có thể có nhiều vụ việc tại Tòa án; mỗi vụ việc có bản ghi chi trả riêng, chống trùng theo vụ việc tại Tòa án ([Chức năng Lưu thông tin - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-luu)).
- Bỏ vụ việc liên kết khi cập nhật: sinh `Mã vụ việc` mới, trừ vụ việc đã có bản ghi kinh phí (cùng mục trên).
- `Ngày thụ lý` bắt buộc khi Trạng thái là `Đã thụ lý`, `Đang giải quyết` hoặc `Đã có bản án/QĐ`; Trạng thái `Trả lại đơn khởi kiện` thì ẩn và không lưu `Ngày thụ lý`, bắt buộc `Ngày trả lại đơn`, `Lý do trả lại đơn` không bắt buộc ([Ngày thụ lý - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-ngay-thu-ly)).
- Bảng `Văn bản làm căn cứ yêu cầu bồi thường` chỉ hiển thị và bắt buộc ít nhất 01 dòng có tệp khi `Trường hợp khởi kiện` là "Đã yêu cầu cơ quan giải quyết trước khi khởi kiện" hoặc "Khởi kiện thẳng ra Tòa án"; trường hợp "Kết hợp giải quyết YCBT trong quá trình tố tụng hình sự, tố tụng hành chính tại toà" thì ẩn bảng ([Văn bản làm căn cứ yêu cầu bồi thường - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-van-ban-can-cu)).
- Ngày Bản án/QĐ có hiệu lực không nhỏ hơn Ngày thụ lý; Ngày thụ lý và Ngày trả lại đơn không lớn hơn ngày hiện tại; bắt buộc ít nhất 01 tài liệu có tệp ([MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh02)).
- Vụ việc `Đã có bản án/QĐ` không được Cập nhật, Xóa; đồng bộ lại bản ghi kinh phí `Chờ thông báo chi trả` chỉ áp dụng dữ liệu cũ ([Chức năng Lưu thông tin - MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-luu)).
- Kiểm tra đồng thời khi Lưu, Xóa: vụ việc đã xóa / mất quyền / đã chuyển trạng thái kết thúc thì không lưu, tải lại danh sách (cùng mục trên).
- Đơn vị không được áp dụng Loại hồ sơ `Giải quyết yêu cầu bồi thường`: nút `Thêm mới` khóa, vẫn Cập nhật, Xóa được (cùng mục trên).
- Hủy bỏ khi có thay đổi chưa lưu: popup "Cảnh báo thay đổi chưa lưu" ([MH02 - Màn hình Thêm mới / Cập nhật vụ việc - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_TheoDoiVuViecToaAn.md#tdta-mh02)).
