# Chức năng ghi nhận của Bộ Tư pháp - Sơ đồ luồng các bước

[Tổng quan - Sơ đồ luồng nghiệp vụ BTNN - Tài liệu tổng hợp](00_Tong_quan_luong_BTNN.md)

## 1. Mục đích và điểm vào

- Cán bộ Bộ Tư pháp (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước) ghi nhận, quản lý, tra cứu thông tin phục vụ quản lý nhà nước; nội dung chỉ nội bộ, không công khai Website khách hàng.
- 04 chức năng cùng mẫu Danh sách - Thêm mới - Sửa - Xóa - Xem chi tiết; không có trạng thái xử lý, không trình ký.
- Menu (sắp xếp theo góp ý khách hàng ngày 02/11/2026, nhóm theo nghiệp vụ):
  - `Bồi thường nhà nước` > `Nghiệp vụ quản lý nhà nước về công tác BTNN` > `Phối hợp thực hiện công tác BTNN`, `Thông tin đầu mối thực hiện công tác BTNN`, `Hợp tác quốc tế`, `Thông tin từ các CSDL có liên quan đến công tác BTNN`.

| Chức năng | SRS | Mockup | Kiểm tra trùng khi lưu |
| :--- | :--- | :--- | :--- |
| Hợp tác quốc tế | [Hợp tác quốc tế - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BTP_HopTac_QuocTe.md) | [module=hop_tac_quoc_te](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/quan_ly_nghiep_vu_btnn_muc6.html?module=hop_tac_quoc_te) | Tên hoạt động hợp tác quốc tế, Đối tác/Tổ chức quốc tế, Từ ngày thực hiện |
| Phối hợp thực hiện công tác BTNN | [Phối hợp TAND, VKSND - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BTP_PhoiHop_TAND_VKSND.md) | [module=phoi_hop_tand_vksnd](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/quan_ly_nghiep_vu_btnn_muc6.html?module=phoi_hop_tand_vksnd) | Tên hoạt động phối hợp, Cơ quan phối hợp, Ngày thực hiện |
| Thông tin đầu mối Lãnh đạo, công chức tại địa phương | [Đầu mối cán bộ - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BTP_DauMoi_CanBo.md) | [module=dau_moi_btnn](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/quan_ly_nghiep_vu_btnn_muc6.html?module=dau_moi_btnn) | - |
| Thông tin từ các CSDL có liên quan | [CSDL liên quan - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BTP_CSDL_LienQuan.md) | [module=csdl_lien_quan_btnn](https://huyendt2007.github.io/BPBD_UI/UI_Mockup/Website_Quan_tri/03_Boi_thuong_nha_nuoc/quan_ly_nghiep_vu_btnn_muc6.html?module=csdl_lien_quan_btnn) | Tên CSDL có liên quan, Tên/Mã bản ghi tham chiếu (khi đã nhập) |

## 2. Sơ đồ luồng các bước

![QT11.1. Chức năng ghi nhận của Bộ Tư pháp (04 chức năng ghi nhận)](images/11_1_nghiep_vu_btp.png)

- Bản SVG để phóng to: [11_1_nghiep_vu_btp.svg](images/11_1_nghiep_vu_btp.svg)

## 3. Bảng các bước

| STT | Người dùng giả lập gợi ý | Màn hình | Thao tác | Kết quả | Tham chiếu SRS |
| :-- | :--- | :--- | :--- | :--- | :--- |
| 1 | `canbonv` | Danh sách | Thêm mới, Lưu thông tin | Bản ghi hiển thị trên danh sách | SRS của chức năng tại mục 1 |
| 2 | `canbonv` | Form | Lưu bản ghi trùng thông tin tại cột `Kiểm tra trùng khi lưu` (mục 1) | Popup cảnh báo trùng; `Tiếp tục lưu` thì lưu | SRS của chức năng có kiểm tra trùng tại mục 1 |
| 3 | `canbonv` | Danh sách / Xem chi tiết | Sửa, Xóa | Lưu; Xóa sau xác nhận | SRS của chức năng |

## 4. Trạng thái

- Không có trạng thái xử lý.

## 5. Liên thông

- Không liên thông tự động. Thông tin CSDL liên quan ghi nhận thủ công, không kết nối CSDL nguồn ([CSDL liên quan - Công tác bồi thường nhà nước (Website Quản trị)](../../../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_BTP_CSDL_LienQuan.md)).

## 6. Điểm cần lưu ý khi kiểm thử

- Cảnh báo trùng không chặn lưu: người dùng được `Tiếp tục lưu` (sơ đồ luồng của 03 SRS có kiểm tra trùng).
- Phân quyền theo từng SRS: cán bộ Bộ Tư pháp tra cứu, xem, thêm, sửa, xóa; quyền của đơn vị khác theo mục Phân quyền của từng SRS.
