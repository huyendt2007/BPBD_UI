### 4.3.3.24. UCPS022 - Báo cáo quản lý BTNN

#### 4.3.3.24.1. Mục đích

\- Cho phép cán bộ nghiệp vụ BTNN tổng hợp, tra cứu và kết xuất các báo cáo quản lý phục vụ theo dõi tình hình yêu cầu bồi thường, giải quyết bồi thường, chi trả tiền bồi thường theo nhiều chiều quản lý.

\- Các báo cáo trong SRS này sử dụng chung bộ chỉ tiêu cốt lõi đã có từ dữ liệu vụ việc YCBT, trạng thái vụ việc tại [Bộ lọc Trạng thái - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-trang-thai-vu-viec), lĩnh vực phát sinh thiệt hại [Danh mục Lĩnh vực phát sinh thiệt hại - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-22) [DM_22], loại cơ quan báo cáo [DM_43], kỳ báo cáo [DM_44] và dữ liệu Mẫu 01/03/04 Thông tư 08 đã đặc tả tại các SRS biểu mẫu báo cáo liên quan ([Danh mục vụ việc giải quyết yêu cầu bồi thường (Mẫu số 01-TT08) - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BaoCao_Mau01_DanhMucVuViec.md), [Tổng hợp tình hình yêu cầu bồi thường, giải quyết bồi thường và chi trả tiền bồi thường (Mẫu số 03-TT08) - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BaoCao_Mau03_TongHopTinhHinh.md), [Mẫu số 04 (TT 08/2019) - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04-tt08)).

\- Phần `Báo cáo tổng hợp kết quả đánh giá xếp loại` không thuộc phạm vi SRS này; chức năng đó được đặc tả riêng tại [Báo cáo tổng hợp kết quả đánh giá và xếp loại kết quả công tác bồi thường nhà nước - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_BaoCao_DanhGia_XepLoai.md).

*a. Phân quyền*

\- Cán bộ nghiệp vụ BTNN: Được chọn kỳ báo cáo, tổng hợp số liệu, tra cứu bảng kết quả và kết xuất báo cáo.

\- Lãnh đạo: Được tra cứu, xem số liệu tổng hợp và kết xuất báo cáo; không sửa số liệu.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website quản trị.

\- Người dùng được phân quyền truy cập nhóm menu `Báo cáo quản lý BTNN`.

\- Dữ liệu vụ việc YCBT đã phát sinh tại các module [Tiếp nhận YCBT - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md), [Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md), [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md), [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md), [Xem xét trách nhiệm hoàn trả - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_Xem%20xét%20Hoàn%20trả.md), [Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md).

*c. Quy tắc chung*

- [MH01 - Thống kê số lượng vụ việc YCBT theo thời gian - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01) - [MH04 - Thống kê chi tiết vụ việc YCBT theo cơ quan - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh04) dùng chung bộ chỉ tiêu cốt lõi phục vụ quản trị, từng màn chỉ thay đổi chiều nhóm dữ liệu; không thay thế file biểu mẫu pháp lý Mẫu 01/03/04 TT08 ([Danh mục vụ việc giải quyết yêu cầu bồi thường (Mẫu số 01-TT08) - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BaoCao_Mau01_DanhMucVuViec.md), [Tổng hợp tình hình yêu cầu bồi thường, giải quyết bồi thường và chi trả tiền bồi thường (Mẫu số 03-TT08) - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BaoCao_Mau03_TongHopTinhHinh.md), [Mẫu số 04 (TT 08/2019) - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-04-tt08)).
- Mỗi báo cáo là một menu riêng; không hiển thị thêm tab nội bộ trong từng màn.
- Số tiền trên màn hình báo cáo hiển thị theo đơn vị `nghìn đồng`, hệ thống tự động quy đổi từ dữ liệu nghiệp vụ lưu theo đơn vị đồng.
- Vụ việc tại Tòa án ở trạng thái `Trả lại đơn khởi kiện` (theo dõi tại [Theo dõi vụ việc tại Tòa án - Theo dõi vụ việc tại Tòa án - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TheoDoiVuViecToaAn.md)) không được tính vào số liệu thống kê, áp dụng cho mọi chỉ tiêu và mọi chiều nhóm dữ liệu.
- Vụ việc tại Tòa án ở các trạng thái còn lại được tổng hợp theo `Ngày thụ lý` và trạng thái của vụ việc.
- Một `Mã vụ việc` chỉ được tính một lần trong cùng kỳ báo cáo, cùng chiều nhóm dữ liệu và cùng chỉ tiêu.
- Hệ thống không thống kê vụ việc chỉ có yêu cầu phục hồi danh dự (vụ việc chỉ có hồ sơ `Chỉ yêu cầu phục hồi danh dự` hoặc hồ sơ cán bộ chủ động phục hồi danh dự, không có yêu cầu bồi thường thiệt hại bằng tiền) theo [Phạm vi thống kê vụ việc - Báo cáo công tác BTNN - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_BaoCao_CongTacBTNN.md#bctt-pham-vi-thong-ke).

---

<a id="bcql-mh01"></a>
#### 4.3.3.24.4. MH01 - Thống kê số lượng vụ việc YCBT theo thời gian

##### 4.3.3.24.4.1. Màn hình

![MH01 - Thống kê số lượng vụ việc YCBT theo thời gian](images/UCPS022_MH01_Thong_ke_YCBT_theo_thoi_gian.png)

<a id="bcql-mh01-mo-ta"></a>
##### 4.3.3.24.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Khối chọn kỳ báo cáo** | | | | Control UI: Section. |
| Năm báo cáo | Enum(Integer(4)) | Có | Năm hiện tại | Hiển thị 05 năm gần nhất. |
| Loại kỳ báo cáo | Enum(String(100)) | Có | `Báo cáo năm số liệu thực tế (01/01 - 31/10)` | Tham chiếu Danh mục Loại kỳ báo cáo [DM_44]. |
| Đơn vị báo cáo | Enum(String(255)) | Có | Theo đơn vị đăng nhập | Tham chiếu Danh mục Cơ quan, Đơn vị giải quyết [DM_DON_VI]. |
| Loại cơ quan báo cáo | Enum(String(100)) | Có | `UBND cấp tỉnh` | Tham chiếu Danh mục Loại cơ quan báo cáo [DM_43]. |
| Lĩnh vực phát sinh thiệt hại | Enum(String(100)) | Không | `Tất cả` | Tham chiếu [Danh mục Lĩnh vực phát sinh thiệt hại - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-22) [DM_22]. |
| Tỉnh/Thành phố | Enum(String(100)) / String(100) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm / Input text.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố). Cho phép gõ tìm kiếm theo Mã hoặc Tên.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản để người dùng tự do nhập. |
| Phường/Xã | Enum(String(100)) / String(100) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm / Input text.<br>- Phụ thuộc vào `Tỉnh/Thành phố` đã chọn.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Phường/Xã) (lọc động theo Tỉnh/Thành phố đã chọn). Cho phép gõ tìm kiếm theo Mã hoặc Tên. Nếu chưa chọn Tỉnh/Thành phố thì khóa mờ (Disabled) kèm placeholder *"Vui lòng chọn Tỉnh/Thành phố trước"*.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản (Input text) để người dùng tự do nhập. |
| **Biểu đồ xu hướng** | Chart | - | Theo dữ liệu | Hiển thị xu hướng số vụ thụ lý mới, đang giải quyết và đã giải quyết xong theo tháng/quý/năm trong kỳ báo cáo. |
| Tháng/Quý/Năm | String(50) | - | Theo kỳ báo cáo | Nhóm dữ liệu theo kỳ thời gian. |
| Số vụ thụ lý mới | Integer(10) | - | Hệ thống tính | Đếm vụ việc có ngày thụ lý nằm trong kỳ báo cáo. |
| Số vụ kỳ trước chuyển sang | Integer(10) | - | Hệ thống tính | Đếm vụ việc thụ lý trước kỳ báo cáo nhưng chưa thuộc nhóm trạng thái kết thúc tại thời điểm đầu kỳ. |
| Số vụ đang giải quyết | Integer(10) | - | Hệ thống tính | Đếm vụ việc có trạng thái thuộc nhóm đang xử lý theo trạng thái vụ việc tại [Bộ lọc Trạng thái - MH01 - Giải quyết yêu cầu bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_GiaiQuyet_YCBT.md#gq-trang-thai-vu-viec). |
| Số vụ đã giải quyết xong | Integer(10) | - | Hệ thống tính | Đếm vụ việc đã có kết quả giải quyết cuối cùng, bao gồm `Hoàn thành` và các vụ đã có văn bản giải quyết bồi thường có hiệu lực pháp luật. |
| Số vụ đình chỉ/tạm đình chỉ | Integer(10) | - | Hệ thống tính | Đếm vụ việc có trạng thái `Tạm đình chỉ giải quyết` hoặc `Đình chỉ giải quyết` trong kỳ báo cáo. |
| Số vụ đã chi trả | Integer(10) | - | Hệ thống tính | Đếm vụ việc có phát sinh chi trả tiền bồi thường hoàn thành theo module [Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md); gồm vụ việc trả lại ngân sách nhà nước một phần và vụ việc `Hoàn thành` theo [Quyết định không phát sinh chi trả - MH01 - Màn hình Danh sách Cấp kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md#kp-qd-khong-chi). |
| Tổng tiền đã chi trả | Decimal(18,0) | - | Hệ thống tính | Tổng số tiền thực tế đã chi trả trong kỳ báo cáo, đơn vị nghìn đồng; theo Số tiền đã chi thực tế, không gồm Số tiền trả lại ngân sách nhà nước. |
| Tổng tiền còn phải chi trả | Decimal(18,0) | - | Hệ thống tính | Tổng số tiền còn phải chi trả theo quyết định/bản án có hiệu lực, đơn vị nghìn đồng. |
| Tỷ lệ giải quyết | Decimal(5,2) | - | Hệ thống tính | Công thức: `Số vụ đã giải quyết xong / (Số vụ thụ lý mới + Số vụ kỳ trước chuyển sang) * 100`. Nếu mẫu số bằng 0 thì hiển thị `0%`. |

<a id="bcql-mh01-chuc-nang"></a>
##### 4.3.3.24.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tổng hợp số liệu | Button | Hệ thống tổng hợp dữ liệu theo kỳ báo cáo và chiều nhóm của màn hình hiện hành; thông báo tổng hợp thành công phía trên bảng kết quả hiển thị kèm nội dung *"Không tính các vụ việc tại Tòa án ở trạng thái "Trả lại đơn khởi kiện"."* Nếu không có dữ liệu phù hợp, bảng kết quả hiển thị các chỉ tiêu bằng 0. |
| 2 | Kết xuất | Button/Menu | Khi chọn `Kết xuất`, hệ thống mở menu chọn định dạng gồm `Excel`, `DOC`, `PDF`. File kết xuất lấy đúng dữ liệu đang hiển thị trên màn hình, thể hiện đúng tên báo cáo theo menu đang chọn. |
| 3 | Chọn Excel | Menu item | Hệ thống kết xuất file Excel và hiển thị thông báo thành công. |
| 4 | Chọn DOC | Menu item | Hệ thống kết xuất file Word và hiển thị thông báo thành công. |
| 5 | Chọn PDF | Menu item | Hệ thống kết xuất file PDF và hiển thị thông báo thành công. |

---

<a id="bcql-mh02"></a>
#### 4.3.3.24.5. MH02 - Thống kê chi tiết vụ việc YCBT theo các cấp

##### 4.3.3.24.5.1. Màn hình

![MH02 - Thống kê chi tiết vụ việc YCBT theo các cấp](images/UCPS022_MH02_Thong_ke_YCBT_theo_cac_cap.png)

##### 4.3.3.24.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Khối chọn kỳ báo cáo** | | | | Control UI: Section.<br>- Gồm các trường giống khối chọn kỳ báo cáo tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Loại cơ quan báo cáo | Enum(String(100)) | - | Theo dữ liệu | Tham chiếu Danh mục Loại cơ quan báo cáo [DM_43]. |
| Số vụ thụ lý mới | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ kỳ trước chuyển sang | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đang giải quyết | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đã giải quyết xong | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đình chỉ/tạm đình chỉ | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đã chi trả | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tổng tiền đã chi trả | Decimal(18,0) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tổng tiền còn phải chi trả | Decimal(18,0) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tỷ lệ giải quyết | Decimal(5,2) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |


##### 4.3.3.24.5.3. Chức năng trên màn hình

- Giống [Chức năng trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-chuc-nang).

---

<a id="bcql-mh03"></a>
#### 4.3.3.24.6. MH03 - Thống kê chi tiết vụ việc YCBT theo phạm vi

##### 4.3.3.24.6.1. Màn hình

![MH03 - Thống kê chi tiết vụ việc YCBT theo phạm vi](images/UCPS022_MH03_Thong_ke_YCBT_theo_pham_vi.png)

##### 4.3.3.24.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Khối chọn kỳ báo cáo** | | | | Control UI: Section.<br>- Gồm các trường giống khối chọn kỳ báo cáo tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Lĩnh vực phát sinh thiệt hại | Enum(String(100)) | - | Theo dữ liệu | Nhóm theo 06 giá trị [Danh mục Lĩnh vực phát sinh thiệt hại - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-22) [DM_22]. |
| Số vụ thụ lý mới | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ kỳ trước chuyển sang | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đang giải quyết | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đã giải quyết xong | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đình chỉ/tạm đình chỉ | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đã chi trả | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tổng tiền đã chi trả | Decimal(18,0) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tổng tiền còn phải chi trả | Decimal(18,0) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tỷ lệ giải quyết | Decimal(5,2) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |


##### 4.3.3.24.6.3. Chức năng trên màn hình

- Giống [Chức năng trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-chuc-nang).

---

<a id="bcql-mh04"></a>
#### 4.3.3.24.7. MH04 - Thống kê chi tiết vụ việc YCBT theo cơ quan

##### 4.3.3.24.7.1. Màn hình

![MH04 - Thống kê chi tiết vụ việc YCBT theo cơ quan](images/UCPS022_MH04_Thong_ke_YCBT_theo_co_quan.png)

##### 4.3.3.24.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Khối chọn kỳ báo cáo** | | | | Control UI: Section.<br>- Gồm các trường giống khối chọn kỳ báo cáo tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Đơn vị/Cơ quan | Enum(String(255)) | - | Theo dữ liệu | Nhóm theo từng đơn vị báo cáo/cơ quan giải quyết cụ thể trong [DM_DON_VI]. |
| Loại cơ quan | Enum(String(100)) | - | Theo dữ liệu | Hiển thị loại cơ quan theo Danh mục Loại cơ quan báo cáo [DM_43] để so sánh trong cùng bảng. |
| Tỉnh/Thành phố | Enum(String(100)) / String(100) | - | Theo dữ liệu | Control UI: Combobox có tìm kiếm / Input text.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố). Cho phép gõ tìm kiếm theo Mã hoặc Tên.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản để người dùng tự do nhập. |
| Phường/Xã | Enum(String(100)) / String(100) | - | Theo dữ liệu | Control UI: Combobox có tìm kiếm / Input text.<br>- Phụ thuộc vào `Tỉnh/Thành phố` đã chọn.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Phường/Xã) (lọc động theo Tỉnh/Thành phố đã chọn). Cho phép gõ tìm kiếm theo Mã hoặc Tên. Nếu chưa chọn Tỉnh/Thành phố thì khóa mờ (Disabled) kèm placeholder *"Vui lòng chọn Tỉnh/Thành phố trước"*.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản (Input text) để người dùng tự do nhập. |
| Số vụ thụ lý mới | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ kỳ trước chuyển sang | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đang giải quyết | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đã giải quyết xong | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đình chỉ/tạm đình chỉ | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Số vụ đã chi trả | Integer(10) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tổng tiền đã chi trả | Decimal(18,0) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tổng tiền còn phải chi trả | Decimal(18,0) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tỷ lệ giải quyết | Decimal(5,2) | - | Hệ thống tính | Cách tính giống chỉ tiêu cùng tên tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |


##### 4.3.3.24.7.3. Chức năng trên màn hình

- Giống [Chức năng trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-chuc-nang).

---

<a id="bcql-mh05"></a>
#### 4.3.3.24.8. MH05 - Thống kê kết quả giải quyết YCBT tại địa phương

##### 4.3.3.24.8.1. Màn hình

![MH05 - Thống kê kết quả giải quyết YCBT tại địa phương](images/UCPS022_MH05_Thong_ke_ket_qua_YCBT_tai_dia_phuong.png)

##### 4.3.3.24.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Khối chọn kỳ báo cáo** | | | | Control UI: Section.<br>- Gồm các trường giống khối chọn kỳ báo cáo tại [Mô tả thông tin trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-mo-ta). |
| Tỉnh/Thành phố | Enum(String(100)) / String(100) | - | Theo dữ liệu | Control UI: Combobox có tìm kiếm / Input text.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Tỉnh/Thành phố). Cho phép gõ tìm kiếm theo Mã hoặc Tên.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản để người dùng tự do nhập. |
| Phường/Xã | Enum(String(100)) / String(100) | - | Theo dữ liệu | Control UI: Combobox có tìm kiếm / Input text.<br>- Phụ thuộc vào `Tỉnh/Thành phố` đã chọn.<br>- Nếu `Quốc gia` = `Việt Nam`: Tham chiếu [Danh mục địa bàn - Quản lý danh mục Địa bàn (Đơn vị hành chính) - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_danh_muc_dia_ban.md) (cấp Phường/Xã) (lọc động theo Tỉnh/Thành phố đã chọn). Cho phép gõ tìm kiếm theo Mã hoặc Tên. Nếu chưa chọn Tỉnh/Thành phố thì khóa mờ (Disabled) kèm placeholder *"Vui lòng chọn Tỉnh/Thành phố trước"*.<br>- Nếu `Quốc gia` khác `Việt Nam`: Hiển thị ô nhập văn bản (Input text) để người dùng tự do nhập. |
| **Bảng kết quả theo cấu trúc [Mẫu số 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43)** | - | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Khi người dùng truy cập màn hình, hệ thống tự động tải trang đầu tiên (Trang 1) với số lượng mặc định 20 bản ghi.<br>- Sắp xếp mặc định: Sắp xếp theo "Ngày tạo" giảm dần (mới nhất hiển thị lên đầu).<br>- Bảng kết quả phải trình bày theo đúng cấu trúc gom cột của [Mẫu số 03/BTNN ban hành kèm Thông tư 08/2019/TT-BTP - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). Không hiển thị 25 chỉ tiêu thành một hàng tiêu đề ngang phẳng.<br>- Tái sử dụng chỉ tiêu của Mẫu 03/BTNN, chiều nhóm dữ liệu theo từng tỉnh/thành.<br>- Trạng thái có dữ liệu: Hiển thị danh sách các bản ghi kết quả theo cấu trúc các cột quy định.<br>- Trạng thái không có dữ liệu (Empty State): Khi không tìm thấy kết quả phù hợp với điều kiện tìm kiếm, bảng hiển thị duy nhất 01 dòng căn giữa trên toàn bộ chiều rộng bảng (`colspan`), in nghiêng với nội dung theo MessageList dùng chung [MSG-INF-SYS-001]. |
| **Thụ lý vụ việc (vụ việc)** | - | - | Theo dữ liệu | Nhóm cột lớn gồm `Tổng số vụ việc thụ lý`, nhóm `Số vụ việc thụ lý mới` và nhóm `Số vụ việc kỳ trước chuyển sang`. |
| Số vụ việc thụ lý mới | - | - | Hệ thống tính | Nhóm cột con gồm: `Tại cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại`, `Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm a khoản 1 Điều 52`, `Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm b khoản 1 và khoản 2 Điều 52`, `Trong quá trình tố tụng hình sự, tố tụng hành chính`. |
| Số vụ việc kỳ trước chuyển sang | - | - | Hệ thống tính | Nhóm cột con gồm: `Tại cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại`, `Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm a khoản 1 Điều 52`, `Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm b khoản 1 và khoản 2 Điều 52`, `Trong quá trình tố tụng hình sự, tố tụng hành chính`. |
| **Tình hình giải quyết vụ việc** | - | - | Theo dữ liệu | Nhóm cột lớn gồm `Đã có văn bản giải quyết bồi thường có hiệu lực pháp luật`, `Đang giải quyết (vụ việc)` và `Đình chỉ (vụ việc)`. |
| Đã có văn bản giải quyết bồi thường có hiệu lực pháp luật | - | - | Hệ thống tính | Nhóm cột con gồm: `Tổng số vụ việc`, `Tại cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại`, `Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm a khoản 1 Điều 52`, `Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm b khoản 1 và khoản 2 Điều 52`, `Trong quá trình tố tụng hình sự, tố tụng hành chính`, `Số tiền bồi thường (nghìn đồng)`. |
| Đang giải quyết (vụ việc) | - | - | Hệ thống tính | Nhóm cột con gồm: `Tổng số vụ việc`, `Tại cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại`, `Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm a khoản 1 Điều 52`, `Tại Tòa án - Khởi kiện vụ án dân sự - Theo điểm b khoản 1 và khoản 2 Điều 52`, `Trong quá trình tố tụng hình sự, tố tụng hành chính`. |
| Đình chỉ (vụ việc) | - | - | Hệ thống tính | Nhóm cột con gồm: `Tại cơ quan trực tiếp quản lý người thi hành công vụ gây thiệt hại`, `Tại Tòa án theo thủ tục tố tụng`. |
| **Chi trả tiền bồi thường** | - | - | Theo dữ liệu | Nhóm cột lớn gồm `Số vụ việc đã chi trả (vụ việc)`, `Số tiền đã chi trả theo quyết định có hiệu lực của cơ quan trực tiếp quản lý người thi hành công vụ (nghìn đồng)`, `Số tiền đã chi trả theo bản án, quyết định có hiệu lực của Tòa án (nghìn đồng)`. |
| Tổng số vụ việc thụ lý | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 1 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Thụ lý mới tại cơ quan trực tiếp quản lý | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 2 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Thụ lý mới tại Tòa án theo điểm a khoản 1 Điều 52 | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 3 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Thụ lý mới tại Tòa án theo điểm b khoản 1 và khoản 2 Điều 52 | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 4 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Thụ lý mới trong tố tụng hình sự/hành chính | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 5 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Kỳ trước chuyển sang tại cơ quan trực tiếp quản lý | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 6 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Kỳ trước chuyển sang tại Tòa án theo điểm a | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 7 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Kỳ trước chuyển sang tại Tòa án theo điểm b | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 8 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Kỳ trước chuyển sang trong tố tụng hình sự/hành chính | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 9 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đã có văn bản GQBT có hiệu lực - tổng số | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 10 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đã giải quyết tại cơ quan trực tiếp quản lý | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 11 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đã giải quyết tại Tòa án theo điểm a | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 12 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đã giải quyết tại Tòa án theo điểm b | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 13 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đã giải quyết trong tố tụng hình sự/hành chính | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 14 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Số tiền bồi thường theo văn bản có hiệu lực | Decimal(18,0) | - | Hệ thống tính | Tương ứng chỉ tiêu 15 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43), đơn vị nghìn đồng. |
| Đang giải quyết - tổng số | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 16 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đang giải quyết tại cơ quan trực tiếp quản lý | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 17 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đang giải quyết tại Tòa án theo điểm a | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 18 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đang giải quyết tại Tòa án theo điểm b | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 19 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đang giải quyết trong tố tụng hình sự/hành chính | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 20 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đình chỉ tại cơ quan trực tiếp quản lý | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 21 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Đình chỉ theo thủ tục tố tụng tại Tòa án | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 22 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Số vụ việc đã chi trả | Integer(10) | - | Hệ thống tính | Tương ứng chỉ tiêu 23 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43). |
| Số tiền đã chi trả theo QĐ cơ quan trực tiếp quản lý | Decimal(18,0) | - | Hệ thống tính | Tương ứng chỉ tiêu 24 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43), đơn vị nghìn đồng. |
| Số tiền đã chi trả theo bản án/QĐ Tòa án | Decimal(18,0) | - | Hệ thống tính | Tương ứng chỉ tiêu 25 của [Mẫu 03/BTNN - Mẫu số 43/BTNN - Bảng mapping trường dữ liệu biểu mẫu BTNN - Công tác bồi thường nhà nước](../../../Bieu_mau/Boi_thuong_nha_nuoc/Bang_mapping_truong_du_lieu_bieu_mau_BTNN.md#mau-43), đơn vị nghìn đồng. |

##### 4.3.3.24.8.3. Chức năng trên màn hình

- Giống [Chức năng trên màn hình - MH01 - Báo cáo quản lý BTNN - Công tác bồi thường nhà nước (Website Quản trị)](#bcql-mh01-chuc-nang).

