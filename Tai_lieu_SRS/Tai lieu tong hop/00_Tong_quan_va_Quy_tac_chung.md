**TÀI LIỆU PHÂN TÍCH YÊU CẦU CHI TIẾT**
**PHẦN MỀM Hệ thống Đăng ký trực tuyến BPBĐ bằng động sản**

Mã hiệu dự án: BTP_GDBD_S7_2026
Mã hiệu tài liệu: BPBD&BTNN_SRS
Phiên bản: 1.0

DỰ ÁN: Xây dựng Hệ thống đăng ký trực tuyến biện pháp bảo đảm bằng động sản
Hợp đồng số: [Số hợp đồng]
Gói thầu: [Tên gói thầu]

## LỊCH SỬ THAY ĐỔI

| Ngày | Phiên bản | Người thực hiện | Mục, bảng sơ đồ được thay đổi | Lý do | Mô tả |
| :---- | :---------- | :------------------ | :-------------------------------------- | :----- | :------ |
|       |             |                     |                                         |        |         |

# 1. TÓM TẮT

## 1.1. Mục đích tài liệu:

\- Cung cấp đặc tả phân tích yêu cầu chi tiết cho các Use Case thuộc nhóm tính năng Quản lý hồ sơ đăng ký biện pháp bảo đảm (từ UC119 đến UC150).  

## 1.2. Tài liệu tham khảo:

\- [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md)

\- [Phân quyền hệ thống - Biện pháp bảo đảm - Tài liệu tổng hợp](Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md)

\- [Bảng chuyển trạng thái BTNN và thao tác theo trạng thái - Công tác bồi thường nhà nước - Tài liệu tổng hợp](Bồi%20thường%20nhà%20nước/06_Bang_chuyen_trang_thai_BTNN.md)

\- [Bảng chuyển trạng thái BPBĐ và thao tác theo trạng thái - Biện pháp bảo đảm - Tài liệu tổng hợp](Biện%20pháp%20bảo%20đảm/06_Bang_chuyen_trang_thai_BPBD.md)

## 1.3. Thuật ngữ và từ viết tắt:

\- GDBĐ: Giao dịch bảo đảm.
\- BPBĐ: Biện pháp bảo đảm.
\- TTĐK: Trung tâm đăng ký giao dịch, tài sản.
\- NSD: Người sử dụng.

## 1.4. Các ký hiệu sử dụng trong tài liệu:

\- N/A

# 2. MÔ HÌNH KIẾN TRÚC TỔNG THỂ PHẦN MỀM

## 2.1. Mô hình kiến trúc tổng thể phần mềm

\- (Cập nhật sau)

## 2.2. Mô tả tổng quan phần mềm

\- (Cập nhật sau)

# 3. MÔ HÌNH QUY TRÌNH NGHIỆP VỤ

## 3.1. Quản lý đăng ký, cung cấp thông tin về biện pháp bảo đảm

- (Cập nhật quy trình nghiệp vụ L1, L2 tại đây)

<a id="danh-muc-dung-chung"></a>
## 3.2. Danh mục dữ liệu dùng chung (Master Data Dictionary)

Bảng dưới đây là danh sách mã và tên các danh mục dữ liệu dùng chung (Master Data) áp dụng xuyên suốt hệ thống, để các tài liệu đặc tả tham chiếu theo mã danh mục [DM_xx]. Giá trị cụ thể của từng danh mục, loại danh mục hệ thống, phụ thuộc, nguồn giá trị và màn hình sử dụng tại tệp [Danh sách loại danh mục và giá trị danh mục](Danh_sach_loai_danh_muc_va_gia_tri_danh_muc.xlsx), sheet `Loại danh mục` và `Giá trị danh mục`. Cột `Số giá trị` là số giá trị của danh mục tại sheet `Giá trị danh mục`; danh mục đồng bộ từ TTDLQG không liệt kê giá trị cố định.

| Mã DM            | Tên Danh mục                                    | Số giá trị | Ghi chú |
| :---------------- | :------------------------------------------------ | :--- | :--- |
| <a id="dm-01"></a>**[DM_01]** | Loại hình giao dịch                            | 2 | - |
| <a id="dm-02"></a>**[DM_02]** | Loại biện pháp bảo đảm                      | 6 | - |
| <a id="dm-03"></a>**[DM_03]** | Loại hợp đồng                                 | 4 | - |
| <a id="dm-04"></a>**[DM_04]** | Loại hình đăng ký                            | 12 | - |
| <a id="dm-06"></a>**[DM_06]** | Loại bên bảo đảm (Chủ thể)                 | 6 | - |
| <a id="dm-07"></a>**[DM_07]** | Loại tài sản bảo đảm                        | 7 | - |
| <a id="dm-08"></a>**[DM_08]** | Trung tâm giao dịch bảo đảm                  | 3 | - |
| <a id="dm-09"></a>**[DM_09]** | Quốc tịch / Quốc gia                           | Đồng bộ từ TTDLQG | Đồng bộ từ TTDLQG theo link tại cột `API chia sẻ qua LGSP`, sheet `API chia sẻ & Đối soát`, dòng `Danh mục Quốc Gia` - [Danh sách API chia sẻ - Tài liệu tích hợp C12 Trung tâm dữ liệu quốc gia](../../Tai_lieu_tich_hop/2.%20C12_Trung%20tam%20DL%20quoc%20gia/20261030_Danh%20s%C3%A1ch%20API%20chia%20s%E1%BA%BB.xlsx). |
| <a id="dm-10"></a>**[DM_10]** | Loại giấy tờ pháp lý                         | Đồng bộ từ TTDLQG, thêm 1 giá trị bổ sung | Đồng bộ từ TTDLQG theo link tại cột `API chia sẻ qua LGSP`, sheet `API chia sẻ & Đối soát`, dòng `Danh mục Loại giấy tờ tùy thân` - [Danh sách API chia sẻ - Tài liệu tích hợp C12 Trung tâm dữ liệu quốc gia](../../Tai_lieu_tich_hop/2.%20C12_Trung%20tam%20DL%20quoc%20gia/20261030_Danh%20s%C3%A1ch%20API%20chia%20s%E1%BA%BB.xlsx). |
| <a id="dm-11"></a>**[DM_11]** | Loại hình tổ chức                             | 3 | - |
| <a id="dm-12"></a>**[DM_12]** | Quy mô bên bảo đảm                           | 4 | - |
| - | Danh mục địa bàn | Đồng bộ từ TTDLQG | Đồng bộ từ TTDLQG theo link tại cột `API chia sẻ qua LGSP`, sheet `API chia sẻ & Đối soát`, dòng `Danh mục Địa bàn hành chính` - [Danh sách API chia sẻ - Tài liệu tích hợp C12 Trung tâm dữ liệu quốc gia](../../Tai_lieu_tich_hop/2.%20C12_Trung%20tam%20DL%20quoc%20gia/20261030_Danh%20s%C3%A1ch%20API%20chia%20s%E1%BA%BB.xlsx). |
| <a id="dm-16"></a>**[DM_16]** | Danh mục Hint Tooltip                            | 6 | - |
| <a id="dm-17"></a>**[DM_17]** | Danh mục Người yêu cầu đăng ký | 10 | - |
| <a id="dm-19"></a>**[DM_19]** | Danh mục Căn cứ xóa đăng ký | 11 | - |
| <a id="dm-20"></a>**[DM_20]** | Danh mục Căn cứ hủy đăng ký | 2 | - |
| <a id="dm-21"></a>**[DM_21]** | Loại văn bản quy phạm pháp luật | 8 | - |
| <a id="dm-22"></a>**[DM_22]** | Lĩnh vực phát sinh thiệt hại | 6 | - |
| <a id="dm-23"></a>**[DM_23]** | Giới tính | Đồng bộ từ TTDLQG | Đồng bộ từ TTDLQG theo link tại cột `API chia sẻ qua LGSP`, sheet `API chia sẻ & Đối soát`, dòng `Danh mục Giới tính` - [Danh sách API chia sẻ - Tài liệu tích hợp C12 Trung tâm dữ liệu quốc gia](../../Tai_lieu_tich_hop/2.%20C12_Trung%20tam%20DL%20quoc%20gia/20261030_Danh%20s%C3%A1ch%20API%20chia%20s%E1%BA%BB.xlsx). |
| <a id="dm-25"></a>**[DM_25]** | Hình thức tiếp nhận hồ sơ bồi thường | 4 | Người dùng chọn trên form: `Trực tiếp`, `Qua dịch vụ bưu chính`; `Dịch vụ công`, `Cán bộ chủ động phục hồi danh dự` do hệ thống gán. |
| <a id="dm-26"></a>**[DM_26]** | Tư cách người yêu cầu bồi thường | 6 | - |
| <a id="dm-27"></a>**[DM_27]** | Loại thiệt hại yêu cầu bồi thường | 36 | Danh mục 02 cấp: nhóm (mã TH_TS, TH_TN, TH_CHET, TH_SK, TH_TT, TH_CPK) và mục chi tiết (mã = mã nhóm + số thứ tự 02 chữ số, VD TH_TS_01).<br>Nhóm VII. Các thiệt hại khác: không có giá trị danh mục; người dùng nhập tên và số tiền thiệt hại. |
| <a id="dm-28"></a>**[DM_28]** | Phương thức nhận tiền bồi thường/tạm ứng | 2 | - |
| <a id="dm-31"></a>**[DM_31]** | Hình thức phục hồi danh dự | 3 | - |
| <a id="dm-33"></a>**[DM_33]** | Xếp loại chấm điểm công tác BTNN | 6 | - |
| <a id="dm-34"></a>**[DM_34]** | Nhóm tiêu chí chấm điểm công tác BTNN | 5 | - |
| <a id="dm-37"></a>**[DM_37]** | Loại đối tượng đề nghị cấp mã số sử dụng CSDL | 3 | - |
| <a id="dm-40"></a>**[DM_40]** | Phương thức thanh toán cấp mã số sử dụng CSDL | 4 | - |
| <a id="dm-41"></a>**[DM_41]** | Danh mục Tên phương tiện | 3 | - |
| <a id="dm-48"></a>**[DM_48]** | Mức độ lỗi của người thi hành công vụ gây thiệt hại | 5 | - |
| <a id="dm-54"></a>**[DM_54]** | Loại hồ sơ | 2 | Mỗi giá trị có `Đơn vị áp dụng` theo [Phân quyền theo đơn vị và Đơn vị áp dụng - Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md#dm-don-vi-ap-dung). |
| <a id="dm-55"></a>**[DM_55]** | Lý do không thụ lý hồ sơ yêu cầu bồi thường | 8 | - |
| <a id="dm-57"></a>**[DM_57]** | Loại cơ quan | 41 | Gồm 41 Loại cơ quan thuộc 05 khối: Khối Bộ và Cơ quan ngang Bộ; Hệ thống Tòa án nhân dân; Hệ thống Viện kiểm sát nhân dân; Khối cơ quan chuyên môn thuộc UBND cấp Tỉnh/Thành phố; Ủy ban nhân dân các cấp. Chi tiết tại [Danh sách giá trị Danh mục Loại cơ quan - Danh mục Loại cơ quan và Danh mục Chức vụ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Danh%20m%E1%BB%A5c%20Lo%E1%BA%A1i%20c%C6%A1%20quan%20v%C3%A0%20Danh%20m%E1%BB%A5c%20Ch%E1%BB%A9c%20v%E1%BB%A5.md#ldv-danh-sach-loai-don-vi). |
| <a id="dm-58"></a>**[DM_58]** | Chức vụ | 383 | Danh sách Chức vụ theo từng Loại cơ quan [DM_57 - Loại cơ quan](#dm-57); mỗi giá trị thuộc đúng 01 Loại cơ quan và có thuộc tính `Nhóm Lãnh đạo` (`Có` / `Không`), dùng xác định Nhóm Lãnh đạo của cơ quan, đơn vị theo [Nhóm Lãnh đạo của đơn vị - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_tai_khoan_can_bo.md#tkcb-nhom-lanh-dao). Chi tiết tại [Danh sách giá trị Danh mục Chức vụ - Danh mục Loại cơ quan và Danh mục Chức vụ - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Danh%20m%E1%BB%A5c%20Lo%E1%BA%A1i%20c%C6%A1%20quan%20v%C3%A0%20Danh%20m%E1%BB%A5c%20Ch%E1%BB%A9c%20v%E1%BB%A5.md#ldv-danh-sach-chuc-vu). |
| <a id="dm-59"></a>**[DM_59]** | Trạng thái của công dân | Đồng bộ từ TTDLQG | Đồng bộ từ TTDLQG theo link tại cột `API chia sẻ qua LGSP`, sheet `API chia sẻ & Đối soát`, dòng `Trạng thái của công dân` - [Danh sách API chia sẻ - Tài liệu tích hợp C12 Trung tâm dữ liệu quốc gia](../../Tai_lieu_tich_hop/2.%20C12_Trung%20tam%20DL%20quoc%20gia/20261030_Danh%20s%C3%A1ch%20API%20chia%20s%E1%BA%BB.xlsx). |
| <a id="dm-61"></a>**[DM_61]** | Tình trạng hiệu lực | 4 | - |
| <a id="dm-62"></a>**[DM_62]** | Nội dung theo dõi | 6 | Giá trị ban đầu theo khoản 2 Điều 8 Thông tư 08/2019/TT-BTP.<br>Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên.<br>Dùng tại [Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_DungChung_BTP_STP_TheoDoi_DonDoc.md). |
| <a id="dm-63"></a>**[DM_63]** | Căn cứ theo dõi | 9 | Giá trị ban đầu theo khoản 1 Điều 9 Thông tư 08/2019/TT-BTP.<br>Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên.<br>Dùng tại [Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_DungChung_BTP_STP_TheoDoi_DonDoc.md). |
| <a id="dm-64"></a>**[DM_64]** | Nội dung yêu cầu báo cáo | 3 | Giá trị ban đầu theo Điều 11 Thông tư 08/2019/TT-BTP.<br>Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên.<br>Dùng tại [Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_DungChung_BTP_STP_TheoDoi_DonDoc.md). |
| <a id="dm-65"></a>**[DM_65]** | Nội dung đôn đốc | 5 | Giá trị ban đầu theo khoản 2 Điều 13 Thông tư 08/2019/TT-BTP.<br>Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên.<br>Dùng tại [Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_DungChung_BTP_STP_TheoDoi_DonDoc.md). |
| <a id="dm-66"></a>**[DM_66]** | Căn cứ đôn đốc | 7 | Giá trị ban đầu theo Điều 14 Thông tư 08/2019/TT-BTP.<br>Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên.<br>Dùng tại [Theo dõi, đôn đốc công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_DungChung_BTP_STP_TheoDoi_DonDoc.md). |
| <a id="dm-67"></a>**[DM_67]** | Lĩnh vực nội dung | 7 | Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên. Giá trị `Khác` luôn hiển thị cuối danh sách; chọn `Khác` thì người dùng nhập nội dung tại trường `Lĩnh vực khác`.<br>Dùng tại [Hướng dẫn, bồi dưỡng kỹ năng, nghiệp vụ công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_DungChung_BTP_STP_HuongDan_NghiepVu.md). |
| <a id="dm-68"></a>**[DM_68]** | Căn cứ phát sinh kiến nghị xử lý vi phạm | 3 | Giá trị ban đầu theo khoản 1 Điều 47 Dự thảo Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước.<br>Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới và ở bộ lọc, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên.<br>Dùng tại [Kiến nghị cơ quan có thẩm quyền xử lý vi phạm - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_STP_KienNghi_XuLyViPham_GQBT.md). |
| <a id="dm-69"></a>**[DM_69]** | Loại quyết định hoàn trả bị kiến nghị | 3 | Giá trị ban đầu theo khoản 2 Điều 67 Luật Trách nhiệm bồi thường của Nhà nước (sửa đổi).<br>Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới và ở bộ lọc, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên.<br>Dùng tại [Kiến nghị Thủ trưởng cơ quan xem xét lại quyết định hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_STP_KienNghi_XemXet_QDHoanTra.md). |
| <a id="dm-70" name="dm-70"></a>**[DM_70]** | Cách thức xác minh | 9 | Giá trị ban đầu theo khoản 1 Điều 18 Dự thảo Nghị định quy định chi tiết một số điều và biện pháp thi hành Luật Trách nhiệm bồi thường của Nhà nước, kèm giá trị `Khác`.<br>Người dùng được phân quyền thêm, sửa, ngừng hoạt động giá trị tại [Quản lý danh mục dùng chung - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_danh_muc.md); giá trị Ngừng hoạt động không hiển thị khi chọn mới, bản ghi đã chọn giá trị đó vẫn hiển thị đúng tên.<br>Giá trị `Khác` luôn hiển thị cuối danh sách; chọn `Khác` thì người dùng nhập `Nội dung cách thức khác`.<br>Dùng tại [Cập nhật kết quả xử lý hồ sơ yêu cầu bồi thường - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md) và [Nhập hồ sơ tồn - Công tác bồi thường nhà nước (Website Quản trị)](../03_Website_Quan_tri/03_Cong_tac_boi_thuong/SRS_BTNN_GiaiQuyetBT_NhapHoSoTon.md). |


## 3.3. Các Quy tắc Xử lý Dùng chung (Common Processing Rules)

Toàn bộ các quy tắc xử lý kỹ thuật và nghiệp vụ dùng chung trên toàn hệ thống Xem tại [Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md) bao gồm: 
\- [Danh mục Business Rules (Quy tắc Nghiệp vụ) - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#danh-muc-business-rules) `[BR]`,
\- [Danh mục MessageList (Thông báo Hệ thống) - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#danh-muc-message-list) `[MSG]`
\- [Danh mục Tooltip & Hướng dẫn Dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#danh-muc-tooltip)
\- [Danh mục Popup Dùng chung Toàn hệ thống - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#danh-muc-popup-dung-chung) `[POPUP]`, 
\- [Quy chuẩn Kỹ thuật & Nghiệp vụ Kết xuất Excel Dùng chung - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#quy-chuan-ket-xuat-excel)
\- [Quy chuẩn Xử lý Tính năng Nhận file - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#quy-chuan-nhan-file),
\- [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang),
\- [Quy chuẩn hiển thị lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach),
\- [Quy tắc Tài liệu ban hành kèm theo / Tài liệu không ban hành kèm theo - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#quy-tac-tai-lieu-ban-hanh-kem-theo),
\- [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp)
\- và [Quy tắc Thanh trên cùng: Tìm nhanh, Trợ giúp, Ngôn ngữ - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#quy-tac-tai-hdsd)

<a id="qt-o-nhap-goi-y"></a>
### 3.3.1. Ô nhập có gợi ý (Autocomplete)

\- Người dùng gõ nội dung vào trường; danh sách gợi ý gồm các giá trị ở trạng thái `Hoạt động` của nguồn dữ liệu của trường có tên chứa nội dung đã gõ (tìm gần đúng, không phân biệt hoa thường, nhập có dấu hoặc không dấu).

\- Không có giá trị phù hợp: danh sách gợi ý hiển thị *"Không tìm thấy [tên trường] phù hợp"*.

\- Người dùng phải chọn 01 giá trị trong danh sách gợi ý.

\- Người dùng sửa nội dung đã chọn thì hệ thống bỏ giá trị đã chọn.

\- Trường bắt buộc mà bỏ trống: hệ thống hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dưới trường.

<a id="nguyen-tac-phan-quyen" name="nguyen-tac-phan-quyen"></a>
## 3.4. Nguyên tắc phân quyền

\- Ma trận phân quyền của từng phân hệ là nơi duy nhất định nghĩa người dùng được thực hiện chức năng, thao tác nào:

\+ [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-nguyen-tac).

\+ [Phân quyền hệ thống - Biện pháp bảo đảm - Tài liệu tổng hợp](Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md).

\+ [Phân quyền hệ thống - Quản trị hệ thống - Tài liệu tổng hợp](07_Phan_quyen_he_thong_QTHT.md).

\- Mọi quyền chức năng do Quản trị hệ thống cấu hình tại [Quản lý vai trò - Quản trị hệ thống (Website Quản trị)](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_vai_tro.md). Hệ thống cho phép thao tác theo quyền chức năng được gán cho tài khoản, không theo tên vai trò, Chức vụ, Nhóm Lãnh đạo hay cấp đơn vị, và không phân biệt chuyên viên hay lãnh đạo.

\- Các cột vai trò trong ma trận là vai trò mẫu. Dấu tick là cấu hình gợi ý khi khai báo vai trò, không phải điều kiện cứng. Thay đổi quyền thì sửa ma trận và cấu hình vai trò, không sửa SRS chức năng.

\- SRS của từng chức năng ghi «Người dùng được phân quyền thực hiện tính năng» và dẫn link tới mục tương ứng của ma trận. SRS không ghi vai trò trong luồng và không ghi điều kiện thực hiện theo vai trò.

\- Đơn vị công tác của người dùng chỉ quyết định phạm vi dữ liệu, theo cột Phạm vi dữ liệu / Ghi chú của ma trận và [Quy tắc phạm vi dữ liệu Bộ Tư pháp - Sở Tư pháp - Danh mục và Phụ lục - Tài liệu tổng hợp](04_Danh_muc_va_Phu_luc.md#quy-tac-pham-vi-du-lieu-btp-stp).

\- Điều kiện theo dữ liệu và luồng xử lý (trạng thái hồ sơ, người tạo, người được giao, người ký ở cấp hiện hành) không phải phân quyền. SRS từng chức năng ghi các điều kiện này bằng từ trung tính.

\- Thuộc tính `Nhóm Lãnh đạo` của Chức vụ [DM_58 - Chức vụ](#dm-58) chỉ dùng làm quy tắc lập danh sách người ký (danh sách chọn người ký các cấp khi trình, `Người ký` khi Ký ngoài), không phải điều kiện cho phép hay ẩn chức năng. Phân công, Thu hồi theo quyền và đơn vị, theo [Phân công, Thu hồi - Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-phan-cong-thu-hoi).

\- Tên trạng thái, tên nút, tên menu trên giao diện giữ nguyên, kể cả khi có chữ vai trò.

# 4. ĐẶC TẢ CHI TIẾT YÊU CẦU CHỨC NĂNG

