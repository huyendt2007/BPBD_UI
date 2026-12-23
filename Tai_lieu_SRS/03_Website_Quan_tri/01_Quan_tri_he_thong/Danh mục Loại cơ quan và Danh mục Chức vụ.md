#### Danh mục Loại cơ quan và Danh mục Chức vụ

##### 1. Mục đích

- Định nghĩa dữ liệu khởi tạo cho 02 danh mục dùng chung:
  + Danh mục Loại cơ quan [DM_57 - Loại cơ quan - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-57): danh sách các Loại cơ quan.
  + Danh mục Chức vụ [DM_58 - Chức vụ - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-58): danh sách Chức vụ theo từng Loại cơ quan.
- Mỗi Chức vụ thuộc đúng 01 Loại cơ quan. Cùng một tên chức vụ xuất hiện ở nhiều Loại cơ quan là các giá trị riêng của từng Loại cơ quan.
- Các đơn vị cùng Loại cơ quan dùng chung danh sách Chức vụ của Loại cơ quan đó (ví dụ: Ngân hàng Nhà nước Việt Nam thuộc Loại cơ quan `Cơ quan ngang Bộ` thấy cả `Tổng Thanh tra`); danh sách chỉ gồm các chức vụ hay dùng.
- Tên Chức vụ chỉ ghi chức danh, không kèm tên cơ quan, đơn vị; mỗi giá trị là 01 chức vụ. Biểu mẫu lấy nguyên Tên Chức vụ để điền.
- Biểu mẫu cần Chức vụ người đứng đầu của cơ quan thì lấy `Chức vụ người đứng đầu` khai báo tại cơ quan, đơn vị đó, theo [Chức vụ người đứng đầu - MH02 - Popup Thêm mới / Sửa cơ quan, đơn vị - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](Quan_ly_co_cau_to_chuc.md#cctc-chuc-vu-nguoi-dung-dau). Tên cơ quan ghép theo Tên cơ quan, đơn vị.
- <a id="cv-nguoi-dung-dau"></a>Chức vụ người đứng đầu mặc định của Loại cơ quan là Chức vụ đầu tiên (theo thứ tự tại Danh sách Chức vụ theo Loại cơ quan). Loại cơ quan có nhiều chức vụ người đứng đầu (ví dụ `Cơ quan ngang Bộ`, `Học viện / Trường`, `Đội / Trạm`) thì người dùng chọn đúng chức vụ khi khai báo cơ quan, đơn vị.
- Mỗi Chức vụ có thuộc tính `Nhóm Lãnh đạo` (`Có` / `Không`); dữ liệu khởi tạo theo cột `Chức vụ thuộc Nhóm Lãnh đạo` tại [Danh sách Chức vụ theo Loại cơ quan - Danh mục Loại cơ quan và Danh mục Chức vụ - Quản trị hệ thống (Website Quản trị)](#ldv-danh-sach-chuc-vu). Cách xác định Nhóm Lãnh đạo của cơ quan, đơn vị theo [Nhóm Lãnh đạo của đơn vị - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#tkcb-nhom-lanh-dao).
- Giá trị được thêm, sửa, ngừng hoạt động tại [Quản lý danh mục dùng chung - Quản lý danh mục dùng chung (Master Data) - Quản trị hệ thống (Website Quản trị)](Quan_ly_danh_muc.md); khi thêm Chức vụ, người dùng chọn Loại cơ quan mà chức vụ thuộc về và khai báo `Nhóm Lãnh đạo`.
- Căn cứ theo nguồn dữ liệu được cung cấp: Nghị định 303/2025/NĐ-CP, Luật sửa đổi Luật Tổ chức Tòa án nhân dân số 81/2025/QH15, Luật sửa đổi Luật Tổ chức Viện kiểm sát nhân dân số 82/2025/QH15, Luật Tổ chức Viện kiểm sát nhân dân năm 2014 (sửa đổi, bổ sung năm 2025), Nghị định số 150/2026/NĐ-CP (Thi hành án dân sự); Loại cơ quan STT 38 đến STT 43 bổ sung theo dữ liệu cơ cấu tổ chức khách hàng gửi ngày 16/11/2026.
- Danh sách Loại cơ quan và Chức vụ để tra cứu, kiểm soát giá trị: sheet `Giá trị danh mục` của tệp [Danh sách loại danh mục và giá trị danh mục](../../Tai%20lieu%20tong%20hop/Danh_sach_loai_danh_muc_va_gia_tri_danh_muc.xlsx).

<a id="ldv-danh-sach-loai-don-vi"></a>
##### 2. Danh sách Loại cơ quan

| STT | Loại cơ quan | Phạm vi áp dụng |
| :-- | :--- | :--- |
| | **Khối Bộ và Cơ quan ngang Bộ** | |
| 1 | Bộ | - |
| 2 | Cơ quan ngang Bộ | Văn phòng Chính phủ, Thanh tra Chính phủ, Ngân hàng Nhà nước |
| 3 | Vụ | Thuộc Bộ, Cơ quan ngang Bộ, TAND Tối cao, VKSND Tối cao |
| 4 | Văn phòng | Thuộc Bộ, Cơ quan ngang Bộ, Cục, TAND Tối cao, Tòa Phúc thẩm TAND Tối cao, TAND cấp tỉnh, TAND khu vực, VKSND Tối cao, VKSND cấp tỉnh, VKSND khu vực |
| 5 | Thanh tra | Thuộc Bộ, Cơ quan ngang Bộ, Cục, VKSND Tối cao |
| 6 | Cục | Thuộc Bộ, Cơ quan ngang Bộ, TAND Tối cao, VKSND Tối cao |
| 7 | Chi cục và tương đương | Thuộc Cục ở địa phương/khu vực |
| 8 | Phòng | Thuộc Vụ đặc thù, Văn phòng, Thanh tra, Cục, Chi cục, Đơn vị sự nghiệp, Sở, Tòa Phúc thẩm TAND Tối cao, TAND cấp tỉnh, TAND khu vực, Viện Công tố và Kiểm sát xét xử phúc thẩm, Cơ quan điều tra VKSND Tối cao, VKSND cấp tỉnh, VKSND khu vực |
| 44 | Ban | Thuộc Vụ đặc thù, Văn phòng, Thanh tra, Cục, Chi cục, Đơn vị sự nghiệp, Sở |
| 9 | Đội / Trạm | Thuộc Chi cục hoặc Cục |
| 10 | Viện nghiên cứu | Đơn vị sự nghiệp thuộc Bộ |
| 11 | Học viện / Trường | Đơn vị sự nghiệp thuộc Bộ |
| 12 | Trung tâm | Đơn vị sự nghiệp thuộc Bộ, Cục |
| 13 | Báo / Tạp chí | Đơn vị sự nghiệp thuộc Bộ |
| 38 | Cơ quan thi hành án dân sự cấp tỉnh | Thuộc Cục Quản lý thi hành án dân sự (Bộ Tư pháp) |
| 39 | Bộ phận | Thuộc Cục, Trung tâm, UBND cấp Phường/Xã; gồm bộ phận tiếp nhận và trả kết quả, bộ phận một cửa |
| 45 | Bộ Tư lệnh và tương đương | - |
| | **Hệ thống Tòa án nhân dân** | |
| 14 | TAND Tối cao | - |
| 15 | Tòa Phúc thẩm TAND Tối cao | - |
| 17 | TAND cấp tỉnh | Tỉnh, Thành phố trực thuộc TW |
| 18 | TAND khu vực | - |
| 19 | Tòa án chuyên biệt tại Trung tâm tài chính quốc tế | - |
| 20 | Tòa chuyên trách | Thuộc TAND cấp tỉnh, TAND khu vực, Tòa Phúc thẩm |
| 22 | Tòa án quân sự Trung ương | - |
| 23 | Tòa án quân sự Quân khu và tương đương | - |
| 24 | Tòa án quân sự Khu vực | - |
| | **Hệ thống Viện kiểm sát nhân dân** | |
| 25 | VKSND Tối cao | Cấp cao nhất của hệ thống Viện kiểm sát nhân dân; Viện trưởng VKSND Tối cao quản lý, chỉ đạo, điều hành toàn bộ hệ thống Viện kiểm sát nhân dân, Viện kiểm sát quân sự các cấp |
| 26 | Viện Công tố và Kiểm sát xét xử phúc thẩm | Trực thuộc VKSND Tối cao |
| 27 | Cơ quan điều tra VKSND Tối cao | Và CQĐT VKS Quân sự Trung ương |
| 29 | VKSND cấp tỉnh | Tỉnh, Thành phố trực thuộc TW (hiện có 34 VKSND cấp tỉnh) |
| 30 | VKSND khu vực | Hiện có 355 VKSND khu vực |
| 32 | Viện kiểm sát quân sự Trung ương | Thuộc hệ thống Viện kiểm sát nhân dân, đặt dưới sự quản lý, chỉ đạo, điều hành của Viện trưởng VKSND Tối cao |
| 33 | Viện kiểm sát quân sự Quân khu và tương đương | Thuộc hệ thống Viện kiểm sát nhân dân, đặt dưới sự quản lý, chỉ đạo, điều hành của Viện trưởng VKSND Tối cao |
| 34 | Viện kiểm sát quân sự Khu vực | Thuộc hệ thống Viện kiểm sát nhân dân, đặt dưới sự quản lý, chỉ đạo, điều hành của Viện trưởng VKSND Tối cao |
| | **Khối cơ quan chuyên môn thuộc UBND cấp Tỉnh/Thành phố** | |
| 35 | Sở | Thuộc UBND tỉnh, thành phố trực thuộc trung ương; gồm cơ quan chuyên môn trực thuộc Sở |
| 40 | Phòng Công chứng | Thuộc Sở Tư pháp |
| | **Ủy ban nhân dân các cấp** | |
| 36 | UBND cấp Tỉnh/Thành phố | Tỉnh, Thành phố trực thuộc trung ương |
| 37 | UBND cấp Phường/Xã | Phường, Xã |
| 41 | Chi nhánh | Thuộc Trung tâm phục vụ hành chính công cấp tỉnh |
| 42 | Điểm hỗ trợ dịch vụ công số | Thuộc Chi nhánh Trung tâm phục vụ hành chính công |
| 43 | Cơ sở trực thuộc | Thuộc Trung tâm phục vụ hành chính công cấp tỉnh |

<a id="ldv-danh-sach-chuc-vu"></a>
<a id="cv-nhom-lanh-dao" name="cv-nhom-lanh-dao"></a>
##### 3. Danh sách Chức vụ theo Loại cơ quan

| STT | Loại cơ quan | Chức vụ | Chức vụ thuộc Nhóm Lãnh đạo |
| :-- | :--- | :--- | :--- |
| | **Khối Bộ và Cơ quan ngang Bộ** | | |
| 1 | Bộ | - Bộ trưởng<br>- Thứ trưởng | - Bộ trưởng<br>- Thứ trưởng |
| 2 | Cơ quan ngang Bộ | - Bộ trưởng<br>- Chủ nhiệm<br>- Phó Chủ nhiệm<br>- Tổng Thanh tra<br>- Phó Tổng Thanh tra<br>- Thống đốc<br>- Phó Thống đốc | - Bộ trưởng<br>- Chủ nhiệm<br>- Phó Chủ nhiệm<br>- Tổng Thanh tra<br>- Phó Tổng Thanh tra<br>- Thống đốc<br>- Phó Thống đốc |
| 3 | Vụ | - Vụ trưởng<br>- Phó Vụ trưởng<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên cao cấp<br>- Thẩm tra viên chính<br>- Thẩm tra viên<br>- Thư ký viên cao cấp<br>- Thư ký viên chính<br>- Thư ký viên<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên cao cấp<br>- Kiểm tra viên chính<br>- Kiểm tra viên<br>- Chuyên viên cao cấp<br>- Chuyên viên chính<br>- Chuyên viên<br>- Kế toán viên<br>- Văn thư viên<br>- Lưu trữ viên | - Vụ trưởng<br>- Phó Vụ trưởng |
| 4 | Văn phòng | - Chánh Văn phòng<br>- Phó Chánh Văn phòng<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên cao cấp<br>- Thẩm tra viên chính<br>- Thẩm tra viên<br>- Thư ký viên cao cấp<br>- Thư ký viên chính<br>- Thư ký viên<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên cao cấp<br>- Kiểm tra viên chính<br>- Kiểm tra viên<br>- Thư ký<br>- Chuyên viên cao cấp<br>- Chuyên viên chính<br>- Chuyên viên<br>- Cán sự<br>- Kế toán trưởng<br>- Phụ trách kế toán<br>- Kế toán viên chính<br>- Kế toán viên<br>- Kế toán viên trung cấp<br>- Văn thư viên chính<br>- Văn thư viên<br>- Văn thư viên trung cấp<br>- Lưu trữ viên chính<br>- Lưu trữ viên<br>- Lưu trữ viên trung cấp<br>- Nhân viên | - Chánh Văn phòng<br>- Phó Chánh Văn phòng |
| 5 | Thanh tra | - Chánh Thanh tra<br>- Phó Chánh Thanh tra<br>- Thanh tra viên cao cấp<br>- Thanh tra viên chính<br>- Thanh tra viên<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên cao cấp<br>- Kiểm tra viên chính<br>- Kiểm tra viên<br>- Chuyên viên | - Chánh Thanh tra<br>- Phó Chánh Thanh tra |
| 6 | Cục | - Cục trưởng<br>- Phó Cục trưởng<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên cao cấp<br>- Thẩm tra viên chính<br>- Thẩm tra viên<br>- Thư ký viên cao cấp<br>- Thư ký viên chính<br>- Thư ký viên<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Chuyên viên cao cấp<br>- Chuyên viên chính<br>- Chuyên viên<br>- Cán sự<br>- Kiểm tra viên cao cấp<br>- Kiểm tra viên chính<br>- Kiểm tra viên<br>- Kiểm soát viên<br>- Kiểm dịch viên<br>- Chấp hành viên<br>- Kế toán viên<br>- Văn thư viên<br>- Lưu trữ viên | - Cục trưởng<br>- Phó Cục trưởng |
| 7 | Chi cục và tương đương | - Chi cục trưởng<br>- Phó Chi cục trưởng<br>- Chuyên viên chính<br>- Chuyên viên<br>- Cán sự<br>- Kiểm tra viên<br>- Kiểm soát viên<br>- Chấp hành viên | - Chi cục trưởng<br>- Phó Chi cục trưởng |
| 8 | Phòng | - Trưởng phòng<br>- Phó Trưởng phòng<br>- Thẩm tra viên<br>- Thư ký viên<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Điều tra viên cao cấp<br>- Điều tra viên trung cấp<br>- Điều tra viên sơ cấp<br>- Kiểm tra viên<br>- Cán bộ điều tra<br>- Chuyên viên cao cấp<br>- Chuyên viên chính<br>- Chuyên viên<br>- Cán sự<br>- Kế toán trưởng<br>- Kế toán viên<br>- Văn thư viên<br>- Lưu trữ viên<br>- Nhân viên | - Trưởng phòng<br>- Phó Trưởng phòng |
| 44 | Ban | - Trưởng ban<br>- Phó Trưởng ban<br>- Chuyên viên cao cấp<br>- Chuyên viên chính<br>- Chuyên viên<br>- Cán sự<br>- Kế toán viên<br>- Văn thư viên<br>- Lưu trữ viên<br>- Nhân viên | - Trưởng ban<br>- Phó Trưởng ban |
| 9 | Đội / Trạm | - Đội trưởng<br>- Trạm trưởng<br>- Phó Đội trưởng<br>- Phó Trạm trưởng<br>- Kiểm tra viên<br>- Kiểm soát viên<br>- Chuyên viên<br>- Cán sự<br>- Nhân viên | - Đội trưởng<br>- Trạm trưởng<br>- Phó Đội trưởng<br>- Phó Trạm trưởng |
| 10 | Viện nghiên cứu | - Viện trưởng<br>- Phó Viện trưởng<br>- Nghiên cứu viên cao cấp<br>- Nghiên cứu viên chính<br>- Nghiên cứu viên<br>- Trợ lý nghiên cứu<br>- Chuyên viên<br>- Kế toán viên | - Viện trưởng<br>- Phó Viện trưởng |
| 11 | Học viện / Trường | - Giám đốc<br>- Hiệu trưởng<br>- Phó Giám đốc<br>- Phó Hiệu trưởng<br>- Trưởng khoa<br>- Phó Trưởng khoa<br>- Giảng viên cao cấp<br>- Giảng viên chính<br>- Giảng viên<br>- Trợ giảng<br>- Chuyên viên<br>- Kế toán viên<br>- Nhân viên | - Giám đốc<br>- Hiệu trưởng<br>- Phó Giám đốc<br>- Phó Hiệu trưởng<br>- Trưởng khoa<br>- Phó Trưởng khoa |
| 12 | Trung tâm | - Giám đốc<br>- Phó Giám đốc<br>- Kỹ sư cao cấp<br>- Kỹ sư chính<br>- Kỹ sư<br>- Chuyên viên chính<br>- Chuyên viên<br>- Kỹ thuật viên<br>- Kế toán viên<br>- Nhân viên | - Giám đốc<br>- Phó Giám đốc |
| 13 | Báo / Tạp chí | - Tổng biên tập<br>- Phó Tổng biên tập<br>- Biên tập viên cao cấp<br>- Biên tập viên chính<br>- Biên tập viên<br>- Phóng viên cao cấp<br>- Phóng viên chính<br>- Phóng viên<br>- Chuyên viên<br>- Kế toán viên<br>- Nhân viên | - Tổng biên tập<br>- Phó Tổng biên tập |
| 38 | Cơ quan thi hành án dân sự cấp tỉnh | - Thủ trưởng<br>- Phó Thủ trưởng<br>- Chấp hành viên cao cấp<br>- Chấp hành viên trung cấp<br>- Chấp hành viên sơ cấp<br>- Thẩm tra viên chính<br>- Thẩm tra viên<br>- Thư ký thi hành án<br>- Chuyên viên<br>- Kế toán viên<br>- Văn thư viên | - Thủ trưởng<br>- Phó Thủ trưởng |
| 39 | Bộ phận | - Trưởng bộ phận<br>- Phó Trưởng bộ phận<br>- Chuyên viên<br>- Nhân viên | - Trưởng bộ phận<br>- Phó Trưởng bộ phận |
| 45 | Bộ Tư lệnh và tương đương | - | - |
| | **Hệ thống Tòa án nhân dân** | | |
| 14 | TAND Tối cao | - Chánh án<br>- Phó Chánh án<br>- Thành viên Hội đồng Thẩm phán<br>- Thẩm phán Tòa án nhân dân tối cao<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên cao cấp<br>- Thẩm tra viên chính<br>- Thẩm tra viên<br>- Thư ký viên cao cấp<br>- Thư ký viên chính<br>- Thư ký viên | - Chánh án<br>- Phó Chánh án |
| 15 | Tòa Phúc thẩm TAND Tối cao | - Chánh tòa<br>- Phó Chánh tòa<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên cao cấp<br>- Thẩm tra viên chính<br>- Thẩm tra viên<br>- Thư ký viên cao cấp<br>- Thư ký viên chính<br>- Thư ký viên<br>- Chuyên viên<br>- Kế toán viên<br>- Văn thư viên | - Chánh tòa<br>- Phó Chánh tòa |
| 17 | TAND cấp tỉnh | - Chánh án<br>- Phó Chánh án<br>- Ủy viên Ủy ban Thẩm phán<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên chính<br>- Thẩm tra viên<br>- Thư ký viên chính<br>- Thư ký viên<br>- Hội thẩm nhân dân | - Chánh án<br>- Phó Chánh án |
| 18 | TAND khu vực | - Chánh án<br>- Phó Chánh án<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên<br>- Thư ký viên<br>- Hội thẩm nhân dân<br>- Chuyên viên<br>- Kế toán viên<br>- Văn thư viên | - Chánh án<br>- Phó Chánh án |
| 19 | Tòa án chuyên biệt tại Trung tâm tài chính quốc tế | - Chánh án<br>- Phó Chánh án<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên<br>- Thư ký viên<br>- Chuyên viên<br>- Nhân viên | - Chánh án<br>- Phó Chánh án |
| 20 | Tòa chuyên trách | - Chánh tòa<br>- Phó Chánh tòa<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên<br>- Thư ký viên | - Chánh tòa<br>- Phó Chánh tòa |
| 22 | Tòa án quân sự Trung ương | - Chánh án<br>- Phó Chánh án<br>- Ủy viên Ủy ban Thẩm phán<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên<br>- Thư ký viên | - Chánh án<br>- Phó Chánh án |
| 23 | Tòa án quân sự Quân khu và tương đương | - Chánh án<br>- Phó Chánh án<br>- Ủy viên Ủy ban Thẩm phán<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên<br>- Thư ký viên<br>- Hội thẩm quân nhân | - Chánh án<br>- Phó Chánh án |
| 24 | Tòa án quân sự Khu vực | - Chánh án<br>- Phó Chánh án<br>- Thẩm phán Tòa án nhân dân<br>- Thẩm tra viên<br>- Thư ký viên<br>- Hội thẩm quân nhân | - Chánh án<br>- Phó Chánh án |
| | **Hệ thống Viện kiểm sát nhân dân** | | |
| 25 | VKSND Tối cao | - Viện trưởng<br>- Phó Viện trưởng<br>- Thành viên Ủy ban Kiểm sát<br>- Kiểm sát viên Viện kiểm sát nhân dân tối cao<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên cao cấp<br>- Kiểm tra viên chính<br>- Kiểm tra viên | - Viện trưởng<br>- Phó Viện trưởng |
| 26 | Viện Công tố và Kiểm sát xét xử phúc thẩm | - Viện trưởng<br>- Phó Viện trưởng<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên cao cấp<br>- Kiểm tra viên chính<br>- Kiểm tra viên<br>- Chuyên viên<br>- Kế toán viên<br>- Văn thư viên | - Viện trưởng<br>- Phó Viện trưởng |
| 27 | Cơ quan điều tra VKSND Tối cao | - Thủ trưởng<br>- Phó Thủ trưởng<br>- Điều tra viên cao cấp<br>- Điều tra viên trung cấp<br>- Điều tra viên sơ cấp<br>- Cán bộ điều tra<br>- Chuyên viên<br>- Nhân viên | - Thủ trưởng<br>- Phó Thủ trưởng |
| 29 | VKSND cấp tỉnh | - Viện trưởng<br>- Phó Viện trưởng<br>- Ủy viên Ủy ban Kiểm sát<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên chính<br>- Kiểm tra viên | - Viện trưởng<br>- Phó Viện trưởng |
| 30 | VKSND khu vực | - Viện trưởng<br>- Phó Viện trưởng<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên chính<br>- Kiểm tra viên<br>- Chuyên viên<br>- Kế toán viên<br>- Văn thư viên<br>- Nhân viên | - Viện trưởng<br>- Phó Viện trưởng |
| 32 | Viện kiểm sát quân sự Trung ương | - Viện trưởng<br>- Phó Viện trưởng<br>- Ủy viên Ủy ban Kiểm sát<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Điều tra viên cao cấp<br>- Điều tra viên trung cấp<br>- Điều tra viên sơ cấp<br>- Kiểm tra viên<br>- Cán bộ điều tra | - Viện trưởng<br>- Phó Viện trưởng |
| 33 | Viện kiểm sát quân sự Quân khu và tương đương | - Viện trưởng<br>- Phó Viện trưởng<br>- Ủy viên Ủy ban Kiểm sát<br>- Kiểm sát viên cao cấp<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên | - Viện trưởng<br>- Phó Viện trưởng |
| 34 | Viện kiểm sát quân sự Khu vực | - Viện trưởng<br>- Phó Viện trưởng<br>- Kiểm sát viên trung cấp<br>- Kiểm sát viên sơ cấp<br>- Kiểm tra viên | - Viện trưởng<br>- Phó Viện trưởng |
| | **Khối cơ quan chuyên môn thuộc UBND cấp Tỉnh/Thành phố** | | |
| 35 | Sở | - Giám đốc<br>- Phó Giám đốc<br>- Chi cục trưởng<br>- Phó Chi cục trưởng<br>- Trưởng phòng<br>- Phó Trưởng phòng<br>- Thanh tra viên<br>- Chuyên viên cao cấp<br>- Chuyên viên chính<br>- Chuyên viên<br>- Cán sự | - Giám đốc<br>- Phó Giám đốc<br>- Chi cục trưởng<br>- Phó Chi cục trưởng<br>- Trưởng phòng<br>- Phó Trưởng phòng |
| 40 | Phòng Công chứng | - Trưởng phòng<br>- Phó Trưởng phòng<br>- Công chứng viên<br>- Chuyên viên<br>- Kế toán viên<br>- Nhân viên | - Trưởng phòng<br>- Phó Trưởng phòng |
| | **Ủy ban nhân dân các cấp** | | |
| 36 | UBND cấp Tỉnh/Thành phố | - Chủ tịch<br>- Phó Chủ tịch<br>- Ủy viên<br>- Chuyên viên | - Chủ tịch<br>- Phó Chủ tịch |
| 37 | UBND cấp Phường/Xã | - Chủ tịch<br>- Phó Chủ tịch<br>- Ủy viên<br>- Chuyên viên | - Chủ tịch<br>- Phó Chủ tịch |
| 41 | Chi nhánh | - Giám đốc<br>- Phó Giám đốc<br>- Chuyên viên<br>- Nhân viên | - Giám đốc<br>- Phó Giám đốc |
| 42 | Điểm hỗ trợ dịch vụ công số | - Trưởng điểm<br>- Phó Trưởng điểm<br>- Chuyên viên<br>- Nhân viên hỗ trợ | - Trưởng điểm<br>- Phó Trưởng điểm |
| 43 | Cơ sở trực thuộc | - Trưởng cơ sở<br>- Phó Trưởng cơ sở<br>- Chuyên viên<br>- Nhân viên | - Trưởng cơ sở<br>- Phó Trưởng cơ sở |
