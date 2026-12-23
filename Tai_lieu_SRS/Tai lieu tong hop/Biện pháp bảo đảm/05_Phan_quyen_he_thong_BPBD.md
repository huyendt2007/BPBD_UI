# Phân quyền hệ thống - Biện pháp bảo đảm (Website Quản trị)

## 1. Mục đích, phạm vi

### 1.1. Mục đích
- Liệt kê quyền truy cập menu và quyền chức năng của phân hệ Biện pháp bảo đảm trên Website Quản trị, kèm cấu hình gợi ý theo 07 vai trò mẫu.
- Tài liệu này là nơi duy nhất định nghĩa người dùng được làm gì trên phân hệ Biện pháp bảo đảm. SRS của từng tính năng chỉ ghi «Người dùng được phân quyền thực hiện tính năng.» và dẫn link về nhóm quyền tương ứng tại mục 7.
- Làm căn cứ khai báo cây chức năng tại [Quản lý chức năng - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_chuc_nang.md), gán quyền tại [Quản lý vai trò - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_vai_tro.md), [Quản lý nhóm người dùng - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_nhom_nguoi_dung.md) và kiểm thử phân quyền.

### 1.2. Phạm vi
- Menu nhóm `Biện pháp bảo đảm` trên Website Quản trị theo menu hiện tại của mockup (`HomePageAdmin.html`), gồm cả các mục mở trang nằm ở thư mục khác (`Chỉnh lý thông tin/Hủy/Khôi phục đăng ký`, `Quản lý cấp mã số sử dụng CSDL`, `Quản lý đối soát thanh toán`, nhóm `Quản lý nghiệp vụ chuyên ngành`, nhóm `Quản lý yêu cầu và hỗ trợ người dùng`) và các mục chưa có SRS (mục 8).
- Không gồm Website khách hàng và Mobile app.
- Không gồm phân hệ Bồi thường nhà nước, quyền của phân hệ này tại [Phân quyền hệ thống - Công tác bồi thường nhà nước - Tài liệu tổng hợp](../Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md).
- Không gồm các menu nhóm `Quản trị hệ thống`; nhóm menu này có ma trận phân quyền riêng (chưa lập).
- Điều kiện theo dữ liệu (trạng thái hồ sơ, người ký đã chọn, người được giao, người tạo) mô tả chi tiết tại SRS của từng chức năng; tài liệu này chỉ ghi tóm tắt tại cột Phạm vi dữ liệu / Ghi chú.
- Căn cứ: nguyên tắc phân quyền người dùng chốt ngày 13/11/2026 và quyết định bổ sung của người dùng tối ngày 13/11/2026 (mục 2, mục 4.2).

<a id="pqbp-nguyen-tac" name="pqbp-nguyen-tac"></a>
## 2. Nguyên tắc phân quyền

- Quyền chức năng do Quản trị hệ thống cấu hình: khai báo cây chức năng tại Quản lý chức năng, gán quyền cho Vai trò tại Quản lý vai trò, gán Vai trò cho tài khoản trực tiếp hoặc qua Nhóm người dùng (quyền của các vai trò được cộng dồn).
- Hệ thống cho phép thao tác theo quyền chức năng được gán cho tài khoản. Các cột vai trò ở mục 3 chỉ là vai trò mẫu, gợi ý cấu hình mặc định, không phải điều kiện kiểm tra cứng.
- Hệ thống không phân biệt chuyên viên hay lãnh đạo khi cho phép chức năng. Chức vụ, Nhóm Lãnh đạo và tên vai trò không dùng để cho phép hoặc ẩn chức năng.
- Đơn vị của tài khoản chỉ quyết định phạm vi dữ liệu, theo [Phạm vi dữ liệu](#pqbp-pham-vi).
- Điều kiện theo dữ liệu và luồng xử lý (trạng thái, người ký đã chọn khi trình ký, người được giao, người tạo) không phải phân quyền. Các điều kiện này vẫn áp dụng sau khi người dùng đã có quyền chức năng.
- Danh sách chọn người được giao, người duyệt ở bước giao nhóm lọc theo quyền chức năng và đơn vị. Danh sách người ký lấy từ [MH15 - Màn hình Danh sách cấu hình thông tin về người ký - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh15). Không danh sách nào lọc theo Chức vụ hay Nhóm Lãnh đạo.
- Tên trạng thái, tên nút, tên menu, nhãn trường trên giao diện giữ nguyên, kể cả khi có chữ vai trò (ví dụ trường `Lãnh đạo ký`, `Cán bộ xử lý`, `Cán bộ lập đề nghị`, Nguồn tiếp nhận `Cán bộ nhập liệu`).

<a id="pqbp-vai-tro" name="pqbp-vai-tro"></a>
## 3. Vai trò mẫu

| Mã cột | Vai trò mẫu | Mô tả gợi ý |
| :--- | :--- | :--- |
| `TN` | Tiếp nhận hồ sơ giấy | Tiếp nhận hồ sơ giấy tại quầy, in Phiếu tiếp nhận, Tem hồ sơ. Gợi ý gán cho cán bộ tiếp nhận của Trung tâm đăng ký giao dịch, tài sản. |
| `KT` | Thu phí, kế toán | Xác nhận thu phí, hoàn phí hồ sơ giấy, in biên lai, chứng từ và xử lý đối soát thanh toán trực tuyến. Gợi ý gán cho cán bộ thu phí của Trung tâm đăng ký và kế toán của Cục (tác nhân Cán bộ thu phí, Kế toán Cục trong Thiết kế cơ sở). |
| `TTĐK-CB` | Trung tâm đăng ký - Cán bộ xử lý hồ sơ | Nhập liệu hồ sơ giấy, kiểm tra, duyệt, trình ký, từ chối hồ sơ; lập và thực hiện đề nghị chỉnh lý, hủy, khôi phục đăng ký; tra cứu hồ sơ; rà soát phiếu trùng lặp; xử lý yêu cầu hỗ trợ gửi Trung tâm (tác nhân Đăng ký viên trong Thiết kế cơ sở). |
| `TTĐK-LĐ` | Trung tâm đăng ký - Người ký duyệt | Ký số, ký duyệt, từ chối, trả lại hồ sơ được trình tới mình; duyệt hoặc từ chối đề nghị chỉnh lý, hủy, khôi phục đăng ký; phân công yêu cầu hỗ trợ (tác nhân Cán bộ có thẩm quyền ký trong Thiết kế cơ sở). |
| `CỤC-CB` | Cục - Cán bộ nghiệp vụ | Nghiệp vụ chuyên ngành (tham mưu, tiếp công dân), cấp mã số sử dụng CSDL, tư liệu VBQPPL, câu hỏi thường gặp, yêu cầu hỗ trợ gửi Cục (tác nhân Cán bộ nghiệp vụ về BPBĐ trong Thiết kế cơ sở). |
| `CỤC-LĐ` | Cục - Theo dõi, điều phối | Tra cứu, theo dõi nghiệp vụ chuyên ngành của Cục, phân công yêu cầu hỗ trợ gửi Cục. |
| `QTHT` | Quản trị hệ thống | Nhận dữ liệu từ cơ quan đăng ký khác, cấu hình cơ quan đăng ký, quản lý biểu phí, đối soát thanh toán. |
| `VT` | Văn thư | Đóng dấu, ban hành hoặc trả lại văn bản đã được người ký ở cấp cuối ký số. Gợi ý gán cho cán bộ làm công tác văn thư của Trung tâm đăng ký giao dịch, tài sản và của Cục, được chọn làm Văn thư của con dấu tại [MH18 - Popup Thêm mới / Sửa cấu hình thông tin về con dấu - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh18). Cột `VT` chỉ có ở bảng menu (mục 6) và bảng Ban hành văn bản (mục 7.12) vì vai trò mẫu này không có quyền ở các chức năng khác. |

- Bảng trên là gợi ý cấu hình khởi tạo. Quản trị hệ thống được thêm, bớt quyền của vai trò mẫu, tạo vai trò khác và gán nhiều vai trò cho một tài khoản.
- Tên vai trò mẫu không phải điều kiện của hệ thống. Ví dụ tài khoản có Chức vụ chuyên viên vẫn thao tác `Ký số` được khi được gán quyền Ký số và được chọn làm người ký.
- Tài khoản chỉ xuất hiện trong danh sách chọn người ký khi đã có bản ghi tại Cấu hình thông tin về người ký. Đây là nguồn danh sách người ký, không phải quyền chức năng. Quản trị hệ thống nên gán quyền Ký số của nhóm nghiệp vụ tương ứng cho các tài khoản đã khai báo người ký, để hồ sơ trình tới người ký luôn có người xử lý được.

<a id="pqbp-pham-vi" name="pqbp-pham-vi"></a>
## 4. Phạm vi dữ liệu

<a id="pqbp-don-vi-nguoi-dung" name="pqbp-don-vi-nguoi-dung"></a>
### 4.1. Đơn vị của người dùng (đề xuất, chờ duyệt)
- Đơn vị của người dùng là cơ quan chứa đơn vị công tác của tài khoản trên cây cơ cấu tổ chức, gồm Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước hoặc một Trung tâm đăng ký giao dịch, tài sản theo [DM_08 - Trung tâm giao dịch bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../00_Tong_quan_va_Quy_tac_chung.md#dm-08).
- Tài khoản thuộc phòng của cơ quan dùng chung phạm vi dữ liệu của cơ quan đó.
- Đơn vị công tác lấy theo tài khoản tại [Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_tai_khoan_can_bo.md). Hệ thống không dùng danh sách đơn vị gán riêng cho tài khoản.

<a id="pqbp-quy-tac-chung" name="pqbp-quy-tac-chung"></a>
### 4.2. Quy tắc dùng chung (người dùng chốt ngày 13/11/2026)

| STT | Thao tác | Quy tắc |
| :-- | :--- | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xem chi tiết, Kết xuất | Người dùng xem dữ liệu của đơn vị mình. Ngoại lệ tại mục 4.5, mục 4.6. |
| 2 | Thêm mới | Người dùng được phân quyền Thêm mới thì thực hiện được, không chặn theo đơn vị. Bản ghi tạo mới thuộc đơn vị của người tạo. |
| 3 | Sửa, Xóa, cập nhật, chuyển trạng thái | Người dùng được phân quyền thao tác tương ứng thực hiện được trên bản ghi thuộc đơn vị mình, kèm điều kiện dữ liệu tại cột Phạm vi dữ liệu / Ghi chú. |
| 4 | Phân công, Thu hồi, chọn người được giao hoặc người duyệt ở bước giao nhóm | Danh sách chọn gồm các tài khoản đang hoạt động, thuộc đơn vị của bản ghi và được phân quyền thao tác của bước kế tiếp. Không lọc theo Nhóm Lãnh đạo, không lọc theo chữ trong Chức vụ. |
| 5 | Bước giao nhóm | Bước mà bản ghi chưa giao cho một người cụ thể (ví dụ hồ sơ trực tuyến `Chờ duyệt`, đề nghị `Chờ duyệt đề nghị`, yêu cầu hỗ trợ `Chờ tiếp nhận`). Mọi tài khoản được phân quyền thao tác của bước và thuộc đơn vị của bản ghi đều thấy, xử lý được; người thao tác trước được ghi nhận, người thao tác sau nhận thông báo bản ghi không còn ở trạng thái cũ theo SRS. |
| 6 | Chọn người ký | Danh sách người ký lấy từ các bản ghi `Hoạt động` tại [MH15 - Màn hình Danh sách cấu hình thông tin về người ký - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh15) của đơn vị xử lý hồ sơ, theo điều kiện chứng thư tại SRS từng chức năng. Đây là quy tắc lập danh sách người ký, không phải điều kiện cho phép chức năng. |
| 7 | Bước đã giao đích danh | Hồ sơ `Chờ ký`, `Chờ ký số` chỉ hiển thị và chỉ thao tác được với người ký đã chọn khi trình ký; đề nghị `Chờ thực hiện` chỉ hiện nút `Thực hiện đề nghị` với `Người thực hiện` đã được chọn. Đây là điều kiện dữ liệu. |

<a id="pqbp-don-vi-ban-ghi" name="pqbp-don-vi-ban-ghi"></a>
### 4.3. Đơn vị của bản ghi

| STT | Loại bản ghi | Đơn vị của bản ghi | Căn cứ |
| :-- | :--- | :--- | :--- |
| 1 | Hồ sơ giấy (Tiếp nhận hồ sơ, Nhập liệu hồ sơ giấy) | `Đơn vị tiếp nhận`, lấy theo đơn vị của tài khoản tiếp nhận. | [MH02 - Màn hình Tiếp nhận hồ sơ giấy - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh02) |
| 2 | Hồ sơ trực tuyến Phiếu đăng ký, Yêu cầu cung cấp thông tin, Yêu cầu cung cấp bản sao | `Cơ quan tiếp nhận` do khách hàng chọn khi nộp hồ sơ, theo DM_08. | [Đăng ký mới biện pháp bảo đảm - Website Khách hàng](../../01_Website_Khach_hang/Dang_ky_moi_BPBD.md) |
| 3 | Khoản phải thu, khoản phải hoàn phí | Đơn vị tiếp nhận của hồ sơ giấy phát sinh khoản (đề xuất, chờ duyệt). | [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md) |
| 4 | Đề nghị chỉnh lý, hủy, khôi phục đăng ký | `Đơn vị công tác` của người lập đề nghị. | [MH02 - Màn hình Lập đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh02) |
| 5 | Yêu cầu hỗ trợ | `Cơ quan tiếp nhận` do khách hàng chọn (Cục hoặc 01 trong 03 Trung tâm). | [Quản lý yêu cầu hỗ trợ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tiep_nhan_ho_tro.md) |
| 6 | Hồ sơ tham mưu, hồ sơ tiếp công dân, yêu cầu cấp mã số sử dụng CSDL, tư liệu VBQPPL, câu hỏi thường gặp | Đơn vị của người tạo, theo quy tắc mục 4.2 STT 2. | Quyết định của người dùng ngày 13/11/2026. |
| 7 | Dữ liệu nhận từ cơ quan đăng ký khác | Không gắn đơn vị; phạm vi theo Loại tài sản được phân quyền. | [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md) |
| 8 | Biểu phí | SRS không giới hạn biểu phí theo đơn vị. | [MH21 - Màn hình Quản lý Biểu phí - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh21) |
| 9 | Bản ghi đối soát thanh toán, yêu cầu hoàn tiền | SRS chưa ghi; chờ chốt (mục 10). | [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md) |

<a id="pqbp-thong-nhat-cach-goi" name="pqbp-thong-nhat-cach-goi"></a>
### 4.4. Thống nhất cách gọi
- SRS Biện pháp bảo đảm đang dùng 04 cách gọi cho cùng một ý: «đơn vị được phân công», «đơn vị được phân quyền», «đơn vị quản lý», «thẩm quyền quản lý». Một số chỗ ghi thêm «phạm vi thẩm quyền» hoặc «phạm vi thẩm quyền ký».
- Các cách gọi trên thống nhất thành: «thuộc phạm vi dữ liệu của người dùng», dẫn link tới [Phạm vi dữ liệu](#pqbp-pham-vi).
- Danh sách SRS cần đổi cách gọi tại mục 9.2.

<a id="pqbp-pham-vi-cuc" name="pqbp-pham-vi-cuc"></a>
### 4.5. Phạm vi xem của Cục với dữ liệu các Trung tâm (đề xuất, chờ duyệt)
- SRS Biện pháp bảo đảm hiện chưa có căn cứ cho Cục xem dữ liệu của các Trung tâm đăng ký giao dịch, tài sản.
- Đề xuất: người dùng thuộc Cục xem được hồ sơ của mọi Trung tâm tại `Tra cứu hồ sơ` và `Lọc phiếu trùng lặp`, chỉ xem, không thao tác.
- Đề xuất: người dùng thuộc Cục không thấy hồ sơ của Trung tâm tại các danh sách xử lý `Tiếp nhận hồ sơ`, `Kiểm tra và xử lý hồ sơ`, `Chỉnh lý thông tin/Hủy/Khôi phục đăng ký`, `Ký duyệt hồ sơ`, `Quản lý thu phí/hoàn phí`.
- `Quản lý yêu cầu hỗ trợ` giữ quy tắc của SRS: mỗi đơn vị chỉ xem yêu cầu có `Cơ quan tiếp nhận` là đơn vị mình, Cục không xem yêu cầu gửi Trung tâm.
- Phạm vi của nhóm `Báo cáo quản lý` xác định khi có SRS.

<a id="pqbp-ngoai-le" name="pqbp-ngoai-le"></a>
### 4.6. Ngoại lệ nghiệp vụ giữ tại SRS tính năng
- `Lọc phiếu trùng lặp`: hệ thống đối chiếu trùng lặp trên toàn hệ thống; danh sách hiển thị nhóm có ít nhất 01 phiếu thuộc phạm vi dữ liệu của người dùng, phiếu của đơn vị khác trong nhóm vẫn hiển thị để đối chiếu.
- Yêu cầu cung cấp thông tin: hệ thống tra cứu dữ liệu nguồn trên toàn quốc, không giới hạn theo đơn vị tiếp nhận hồ sơ gốc. Đây là phạm vi tra cứu dữ liệu nguồn, không phải phạm vi hồ sơ người dùng được xem.
- Yêu cầu cung cấp bản sao loại `Bản sao giấy`: đơn vị của người dùng phải trùng Cơ quan tiếp nhận hoặc giải quyết của hồ sơ gốc.
- `Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác`: phạm vi theo Loại tài sản được phân quyền, không theo đơn vị.

<a id="pqbp-ky-hieu" name="pqbp-ky-hieu"></a>
## 5. Ký hiệu

| Ký hiệu | Ý nghĩa |
| :--- | :--- |
| `✓` | Vai trò mẫu được gợi ý gán quyền; điều kiện trạng thái, người được giao, phạm vi dữ liệu theo cột Phạm vi dữ liệu / Ghi chú. |
| `○` | Chỉ xem (bảng menu): truy cập danh sách, xem chi tiết; vai trò mẫu không có thao tác nghiệp vụ trên menu đó. |
| `—` | Chưa xác định vì chức năng chưa có SRS hoặc SRS chưa thống nhất; xem mục 8, mục 10. |
| (trống) | Vai trò mẫu không gợi ý gán quyền này; Quản trị hệ thống vẫn gán được khi cần. |

<a id="pqbp-menu" name="pqbp-menu"></a>
## 6. Ma trận phân quyền Menu

| STT | Menu | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | VT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Tiếp nhận hồ sơ | ✓ | ○ | ○ | | | | | | Hồ sơ giấy thuộc phạm vi dữ liệu. Thao tác tại [Tiếp nhận hồ sơ](#pqbp-tiep-nhan). |
| 2 | Nhận chuyển tiếp hồ sơ | — | — | — | — | — | — | — | — | Chưa có SRS; menu mở trang tạm (mục 8). |
| 3 | Kiểm tra và xử lý hồ sơ | | | ✓ | | | | | | Nhóm menu, gồm 3.1 - 3.3. Thao tác tại [Kiểm tra và xử lý hồ sơ](#pqbp-kiem-tra-xu-ly). |
| 3.1 | Phiếu đăng ký | | | ✓ | | | | | | Có badge. 06 Tab trạng thái; Tab `Hồ sơ đang chờ ký`, `Hồ sơ chờ ban hành`, `Hồ sơ đã xử lý` chỉ đọc. |
| 3.2 | Yêu cầu cung cấp thông tin | | | ✓ | | | | | | Có badge. 06 Tab trạng thái; Tab `Hồ sơ đang chờ ký`, `Hồ sơ chờ ban hành`, `Hồ sơ đã xử lý` chỉ đọc. |
| 3.3 | Yêu cầu cung cấp bản sao | | | ✓ | | | | | | Có badge. 06 Tab trạng thái; Tab `Hồ sơ đang chờ ký`, `Hồ sơ chờ ban hành`, `Hồ sơ đã xử lý` chỉ đọc. |
| 4 | Chỉnh lý thông tin/Hủy/Khôi phục đăng ký | | | ✓ | ○ | | | | | Có badge. Duyệt đề nghị, Ký số thực hiện tại menu `Ký duyệt hồ sơ`. Thao tác tại [Chỉnh lý thông tin/Hủy/Khôi phục đăng ký](#pqbp-chinh-ly). |
| 5 | Ký duyệt hồ sơ | | | | ✓ | | | | | Có badge. Thao tác tại [Ký duyệt hồ sơ](#pqbp-ky-duyet). |
| 6 | Ban hành văn bản | | | | | | | | ✓ | Có badge (số văn bản của tab `Chờ xử lý`). Thao tác tại [Ban hành văn bản](#pqbp-ban-hanh). |
| 7 | Lọc phiếu trùng lặp | | | ✓ | ✓ | | | | | Thao tác tại [Lọc phiếu trùng lặp](#pqbp-loc-phieu). |
| 8 | Tra cứu hồ sơ | | | ✓ | ✓ | ✓ | ✓ | | | Chỉ đọc. Phạm vi của Cục theo mục 4.5. Thao tác tại [Tra cứu hồ sơ](#pqbp-tra-cuu). |
| 9 | Quản lý cấp mã số sử dụng CSDL | | | | | ✓ | | | | Thao tác tại [Quản lý cấp mã số sử dụng CSDL](#pqbp-cap-ma-csdl). |
| 10 | Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác | | | | | | | ✓ | | Thấy menu khi có ít nhất 01 trong 04 quyền Loại tài sản. Thao tác tại [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác](#pqbp-nhan-du-lieu). |
| 11 | Quản lý phí | ○ | ✓ | ○ | | | | ✓ | | Nhóm menu, gồm 11.1 - 11.3. Thao tác tại [Quản lý phí](#pqbp-quan-ly-phi). |
| 11.1 | Quản lý Biểu phí | | | | | | | ✓ | | Chức năng phân quyền riêng `Quản lý Biểu phí`, mở cùng màn hình với hạng mục biểu phí của Quản lý cấu hình. |
| 11.2 | Quản lý thu phí/hoàn phí | ○ | ✓ | ○ | | | | | | Có badge. |
| 11.3 | Quản lý đối soát thanh toán | | ✓ | | | | | ✓ | | Có badge. SRS nằm tại thư mục Quản trị hệ thống. |
| 12 | Quản lý nghiệp vụ chuyên ngành | | | | | ✓ | ○ | | | Nhóm menu, gồm 12.1 - 12.7. Thao tác tại [Quản lý nghiệp vụ chuyên ngành](#pqbp-nghiep-vu-chuyen-nganh). |
| 12.1 | Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác | | | | | ✓ | ○ | | | |
| 12.2 | Quản lý kiểm tra và theo dõi thi hành pháp luật | — | — | — | — | — | — | — | — | Chưa có SRS; mockup có trang (mục 8). |
| 12.3 | Quản lý hướng dẫn nghiệp vụ và thẩm định | — | — | — | — | — | — | — | — | Chưa có SRS; mockup có trang (mục 8). |
| 12.4 | Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học | — | — | — | — | — | — | — | — | Chưa có SRS; mockup có trang (mục 8). |
| 12.5 | Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo | | | | | ✓ | ○ | | | |
| 12.6 | Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp | — | — | — | — | — | — | — | — | Chưa có SRS; menu mở trang tạm (mục 8). |
| 12.7 | Quản lý thực hiện theo phân công của lãnh đạo đơn vị | — | — | — | — | — | — | — | — | Chưa có SRS; menu mở trang tạm (mục 8). |
| 13 | Quản lý yêu cầu và hỗ trợ người dùng | | | ✓ | ✓ | ✓ | ✓ | | | Nhóm menu, gồm 13.1 - 13.3. Thao tác tại [Quản lý yêu cầu và hỗ trợ người dùng](#pqbp-ho-tro-nguoi-dung). |
| 13.1 | Quản lý yêu cầu hỗ trợ | | | ✓ | ✓ | ✓ | ✓ | | | Yêu cầu có `Cơ quan tiếp nhận` là đơn vị của người dùng. |
| 13.2 | Quản lý thông tin tư liệu VBQPPL | | | | | ✓ | | | | |
| 13.3 | Quản lý câu hỏi và trả lời thường gặp | | | | | ✓ | | | | |
| 14 | Báo cáo quản lý | — | — | — | — | — | — | — | — | Nhóm menu, gồm 14.1 - 14.30. Chưa có SRS (mục 8). |
| 14.1 | Thống kê số lượng hồ sơ đăng ký | — | — | — | — | — | — | — | — | Chưa có SRS; mockup có trang. |
| 14.2 | Thống kê yêu cầu cung cấp thông tin | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.3 | Báo cáo quy mô bên bảo đảm | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.4 | Báo cáo yêu cầu tạm dừng, dừng đăng ký | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.5 | Báo cáo giá trị nghĩa vụ được bảo đảm | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.6 | Báo cáo tổ chức, cá nhân không thường xuyên | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.7 | Báo cáo thu phí tổ chức, cá nhân không thường xuyên | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.8 | Báo cáo tình hình chỉnh lý thông tin | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.9 | Báo cáo tình hình hủy thông tin | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.10 | Báo cáo tình hình khôi phục đăng ký đã hủy | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.11 | Báo cáo cung cấp thông tin cho tổ chức | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.12 | Báo cáo cung cấp thông tin cho cá nhân | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.13 | Thống kê kết quả đăng ký BPBĐ, hợp đồng | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.14 | Thống kê kết quả đăng ký theo loại hình | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.15 | Báo cáo số lượng văn bản thông báo kê biên | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.16 | Báo cáo số lượng văn bản chứng nhận đã cấp | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.17 | Thống kê kết quả đăng ký theo loại tài sản | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.18 | Báo cáo thống kê hồ sơ bị ngăn chặn | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.19 | Báo cáo thống kê hồ sơ nhận chuyển tiếp | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.20 | Báo cáo thống kê hồ sơ chuyển tiếp | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.21 | Báo cáo thống kê danh sách hồ sơ chưa xóa | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.22 | Báo cáo thống kê danh sách hồ sơ đã xóa | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.23 | Báo cáo xây dựng & thi hành pháp luật ĐKBPBĐ | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.24 | Báo cáo công tác tham mưu xây dựng văn bản & KH | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.25 | Báo cáo kiểm tra chuyên ngành & theo dõi thi hành | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.26 | Báo cáo hướng dẫn nghiệp vụ & thẩm định | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.27 | Báo cáo tập huấn, hội nghị, hội thảo & nghiên cứu khoa học | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.28 | Báo cáo tiếp dân & giải quyết khiếu nại, tố cáo | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.29 | Báo cáo hợp tác quốc tế & cải cách hành chính, tư pháp | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 14.30 | Báo cáo công tác khác theo phân công | — | — | — | — | — | — | — | — | Chưa có SRS. |
| 15 | Quản lý cảnh báo đăng ký | | | | | | | ✓ | | Nhóm menu, gồm 15.1 - 15.2, đặt ngay sau menu `Tra cứu hồ sơ`. Thao tác tại [Quản lý cảnh báo đăng ký](#pqbp-canh-bao). |
| 15.1 | Văn bản yêu cầu tạm dừng, dừng, không thực hiện đăng ký | | | | | | | ✓ | | Dùng chung toàn hệ thống, không giới hạn theo đơn vị. |
| 15.2 | Chỉ tiêu cảnh báo | | | | | | | ✓ | | Dùng chung toàn hệ thống. |

## 7. Ma trận phân quyền chức năng

- Mỗi nhóm có một neo `pqbp-*` để SRS dẫn link tại mục a. Danh sách SRS và neo tương ứng tại mục 9.1.
- Mỗi quyền ứng với nút hoặc thao tác có trong SRS; cột Phạm vi dữ liệu / Ghi chú ghi điều kiện dữ liệu, nút trên giao diện và nguồn.
- Các nút đóng, hủy popup (`Đóng`, `Hủy`, `Hủy bỏ`, `Quay lại`) và thu gọn, mở rộng khối đi kèm quyền của màn hình, không là quyền riêng.

<a id="pqbp-tiep-nhan" name="pqbp-tiep-nhan"></a>
### 7.1. Tiếp nhận hồ sơ

- SRS: [Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md).

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Sắp xếp, Xem chi tiết, Xem file, Tải tệp | ✓ | ✓ | ✓ | | | | | Hồ sơ giấy có `Đơn vị tiếp nhận` thuộc phạm vi dữ liệu. Nút `Tìm kiếm`, `Xóa bộ lọc`, click dòng tại [MH01 - Màn hình Danh sách tiếp nhận hồ sơ - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh01); `Xem file`, `Tải tệp` tại [MH03 - Màn hình Xem chi tiết hồ sơ tiếp nhận - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh03). |
| 2 | Tiếp nhận mới | ✓ | | | | | | | Nút `Tiếp nhận mới` tại MH01. Tại [MH02 - Màn hình Tiếp nhận hồ sơ giấy - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh02): `Tìm kiếm`, `Tìm kiếm nâng cao` tài khoản trực tuyến, `Tải lên`, `Xem file`, `Xóa` tệp, `Thêm thành phần hồ sơ mới`, `Hoàn tất tiếp nhận`, `Hoàn tất & In phiếu`. Không chặn theo đơn vị; `Đơn vị tiếp nhận` là đơn vị của người tạo. |
| 3 | In Phiếu tiếp nhận, In Tem hồ sơ | ✓ | | | | | | | Hồ sơ đã có Mã hồ sơ, thuộc phạm vi dữ liệu. Icon `In Phiếu tiếp nhận`, `In Tem hồ sơ` tại MH01, nút cùng tên tại MH03; nút `In`, `Tải PDF` tại [MH04 - Màn hình Phiếu tiếp nhận - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh04) và [MH05 - Màn hình Tem hồ sơ - Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md#mh05). |

- SRS không có thao tác Sửa, Xóa hồ sơ đã hoàn tất tiếp nhận.

<a id="pqbp-kiem-tra-xu-ly" name="pqbp-kiem-tra-xu-ly"></a>
### 7.2. Kiểm tra và xử lý hồ sơ

- SRS: [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md). 03 menu con theo loại hồ sơ (`Phiếu đăng ký`, `Yêu cầu cung cấp thông tin`, `Yêu cầu cung cấp bản sao`), mỗi menu con 06 Tab trạng thái; nội dung từng Tab theo các SRS tại mục 7.2.1 - 7.2.7.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách theo menu con `Phiếu đăng ký`, `Yêu cầu cung cấp thông tin`, `Yêu cầu cung cấp bản sao`: Chọn Tab trạng thái, Tìm kiếm, Xem chi tiết | | | ✓ | | | | | Hồ sơ thuộc phạm vi dữ liệu; badge đếm theo phạm vi dữ liệu. 06 Tab trạng thái `Hồ sơ chờ nhập liệu` (`Chờ giải quyết`, `Bị trả lại` của mọi Nguồn tiếp nhận), `Hồ sơ chờ duyệt`, `Hồ sơ duyệt chờ ký`, `Hồ sơ đang chờ ký`, `Hồ sơ chờ ban hành`, `Hồ sơ đã xử lý` tại [MH01 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ nhập liệu - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh01), [MH06 - Màn hình Danh sách yêu cầu cung cấp thông tin - Tab Hồ sơ chờ nhập liệu - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh06), [MH11 - Màn hình Danh sách yêu cầu cung cấp bản sao - Tab Hồ sơ chờ nhập liệu - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh11). |
| 2 | Xem Tab `Hồ sơ đang chờ ký`, `Hồ sơ chờ ban hành` | | | ✓ | | | | | Hồ sơ `Chờ ký`, hồ sơ `Chờ ban hành` thuộc phạm vi dữ liệu. Tab chỉ đọc tại MH01, MH02, MH03; Xem chi tiết chỉ có nút `Đóng`. |
| 3 | Xem Tab `Hồ sơ đã xử lý` | | | ✓ | | | | | Hồ sơ `Hoàn thành`, `Bị từ chối`; menu `Yêu cầu cung cấp bản sao` thêm hồ sơ `Đã duyệt - chờ trả kết quả`. Nút `Xác nhận trả kết quả` tại Tab `Hồ sơ đã xử lý` của MH03 dùng quyền tại mục 7.2.6 STT 6. |
| 4 | Hủy duyệt | | | ✓ | | | | | Hồ sơ `Duyệt chờ ký` thuộc phạm vi dữ liệu, cả 03 menu con; hồ sơ chuyển về `Chờ duyệt`. Icon `Hủy duyệt` tại Tab `Hồ sơ duyệt chờ ký` của MH01, MH02, MH03; nút `Hủy duyệt` tại [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh16) và [MH17 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh17). |

- `Trình ký`, `Từ chối` tại Tab `Hồ sơ duyệt chờ ký` và `Cập nhật`, `Từ chối` với hồ sơ `Bị trả lại` tại Tab `Hồ sơ chờ nhập liệu` dùng quyền của chức năng gốc tại mục 7.2.1 - 7.2.6; ma trận không tạo quyền riêng cho các nút này.

<a id="pqbp-nhap-lieu-pdk" name="pqbp-nhap-lieu-pdk"></a>
#### 7.2.1. Nhập liệu hồ sơ giấy Phiếu đăng ký

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách hồ sơ chờ nhập liệu, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Xem file, Tải tệp | | | ✓ | | | | | Hồ sơ giấy Nguồn tiếp nhận `Cán bộ nhập liệu`, Loại đăng ký thuộc nhóm Phiếu đăng ký, thuộc phạm vi dữ liệu. [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432172-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu), [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432173-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu). |
| 2 | Nhập liệu, Gửi duyệt | | | ✓ | | | | | Hồ sơ `Chờ giải quyết` có Trạng thái lệ phí `Đã thu` hoặc `Miễn phí`, hoặc hồ sơ `Bị trả lại` khi bấm `Cập nhật` tại Tab `Hồ sơ chờ nhập liệu`. Nút `Tạo hồ sơ` tại MH01, MH02; `Tra cứu`, `Thêm Người đăng ký làm Bên bảo đảm`, `Thêm Người đăng ký làm Bên nhận bảo đảm`, `Tiếp tục` tại [MH03 - Màn hình Nhập liệu hồ sơ giấy Phiếu đăng ký - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432174-mh03---man-hinh-nhap-lieu-ho-so-giay-phieu-dang-ky); `Gửi duyệt` tại [MH04 - Màn hình Xem trước hồ sơ giấy Phiếu đăng ký - Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md#432175-mh04---man-hinh-xem-truoc-ho-so-giay-phieu-dang-ky). |
| 3 | Từ chối | | | ✓ | | | | | Hồ sơ `Chờ giải quyết`, hoặc hồ sơ `Bị trả lại`. Nút `Từ chối` tại MH01, MH02; icon `Từ chối` tại Tab `Hồ sơ chờ nhập liệu` của [MH01 - Màn hình Danh sách Phiếu đăng ký - Tab Hồ sơ chờ nhập liệu - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh01). |

<a id="pqbp-nhap-lieu-tt" name="pqbp-nhap-lieu-tt"></a>
#### 7.2.2. Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách hồ sơ chờ nhập liệu, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Xem file, Tải tệp | | | ✓ | | | | | Hồ sơ giấy Nguồn tiếp nhận `Cán bộ nhập liệu`, Loại đăng ký `Yêu cầu cung cấp thông tin`, thuộc phạm vi dữ liệu. [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432192-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu), [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432193-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu). |
| 2 | Nhập liệu, Tra cứu | | | ✓ | | | | | Hồ sơ `Chờ giải quyết` có Trạng thái lệ phí `Đã thu` hoặc `Miễn phí`. Nút `Tạo hồ sơ` tại MH01, MH02; `Tra cứu`, chọn Tiêu chí tra cứu, Loại chủ thể tại [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md#432194-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-thong-tin). Phạm vi tra cứu dữ liệu nguồn theo mục 4.6. |
| 3 | Duyệt chờ ký | | | ✓ | | | | | Như STT 2; đã có kết quả tra cứu. Nút `Duyệt chờ ký` tại MH03. |
| 4 | Trình ký | | | ✓ | | | | | Như STT 3. Nút `Trình ký` tại MH03; chọn người ký theo mục 4.2 STT 6. |
| 5 | Từ chối | | | ✓ | | | | | Hồ sơ `Chờ giải quyết`. Mục a của SRS có Từ chối hồ sơ giấy tại Danh sách và Xem chi tiết, bảng chức năng MH01, MH02 chưa có nút `Từ chối` (mục 9.2 STT 9). |

<a id="pqbp-nhap-lieu-bs" name="pqbp-nhap-lieu-bs"></a>
#### 7.2.3. Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách hồ sơ chờ nhập liệu, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Xem file, Tải tệp | | | ✓ | | | | | Hồ sơ giấy Nguồn tiếp nhận `Cán bộ nhập liệu`, Loại đăng ký thuộc nhóm Yêu cầu cung cấp bản sao, thuộc phạm vi dữ liệu. [MH01 - Màn hình Danh sách hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432182-mh01---man-hinh-danh-sach-ho-so-cho-nhap-lieu), [MH02 - Màn hình Xem chi tiết hồ sơ chờ nhập liệu - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432183-mh02---man-hinh-xem-chi-tiet-ho-so-cho-nhap-lieu). |
| 2 | Nhập liệu, Tra cứu hồ sơ gốc | | | ✓ | | | | | Hồ sơ `Chờ giải quyết` có Trạng thái lệ phí `Đã thu` hoặc `Miễn phí`. Nút `Tạo hồ sơ` tại MH01, MH02; `Tra cứu` tại [MH03 - Màn hình Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432184-mh03---man-hinh-nhap-lieu-ho-so-giay-yeu-cau-cung-cap-ban-sao). Thẩm quyền cấp `Bản sao giấy` theo mục 4.6. |
| 3 | Duyệt chờ ký | | | ✓ | | | | | Như STT 2; tra cứu hồ sơ gốc hợp lệ. Nút `Duyệt chờ ký` tại MH03. |
| 4 | Trình ký | | | ✓ | | | | | Như STT 3. Nút `Trình ký` tại MH03; nút `Xem file`, `Tải tệp`, `Xác nhận trình ký` tại [MH03a - Popup Trình ký bản sao điện tử - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#4321851-mh03a---popup-trinh-ky-ban-sao-dien-tu); nút `Xác nhận trình ký` tại [MH03b - Popup Trình ký bản sao giấy - Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md#4321852-mh03b---popup-trinh-ky-ban-sao-giay). SRS chưa nêu nguồn danh sách `Lãnh đạo ký`, `Lãnh đạo ký duyệt`; dùng Cấu hình thông tin về người ký theo mục 4.2 STT 6 như các SRS Biện pháp bảo đảm khác (đề xuất, chờ duyệt). |
| 5 | Từ chối | | | ✓ | | | | | Hồ sơ `Chờ giải quyết`, hoặc hồ sơ `Bị trả lại`. Nút `Từ chối` tại MH01, MH02 và tại [MH16 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao - Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md#ktxl-mh16) khi mở hồ sơ `Bị trả lại` từ Tab `Hồ sơ chờ nhập liệu`. |

<a id="pqbp-xu-ly-pdk" name="pqbp-xu-ly-pdk"></a>
#### 7.2.4. Xử lý Phiếu đăng ký

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách Phiếu đăng ký chờ duyệt, Tìm kiếm, Xóa bộ lọc, Chọn Loại tài sản, Sắp xếp, Xem chi tiết, Xem file, Chọn phiên bản trên Timeline, Lọc vùng biến động | | | ✓ | | | | | Phiếu đăng ký `Chờ duyệt` thuộc phạm vi dữ liệu (bước giao nhóm, mục 4.2 STT 5). [MH01 - Màn hình Danh sách Phiếu đăng ký chờ duyệt - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh01), [MH02 - Màn hình Xem chi tiết Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh02). |
| 2 | Duyệt (từng hồ sơ, nhiều hồ sơ) | | | ✓ | | | | | Hồ sơ `Chờ duyệt` chuyển sang `Duyệt chờ ký`. Nút `Duyệt` trên thanh công cụ, icon `Duyệt` trên dòng tại MH01, nút `Duyệt` tại MH02. |
| 3 | Trình ký (từng hồ sơ, nhiều hồ sơ) | | | ✓ | | | | | Hồ sơ `Chờ duyệt`, hoặc `Duyệt chờ ký` tại Tab `Hồ sơ duyệt chờ ký`. Nút `Trình ký` trên thanh công cụ, icon trên dòng, nút tại MH02; nút `Xem dự thảo Văn bản chứng nhận`, `Xác nhận trình ký` tại [MH04 - Popup Trình ký Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh04). Danh sách `Lãnh đạo ký` theo mục 4.2 STT 6. |
| 4 | Từ chối (từng hồ sơ, nhiều hồ sơ) | | | ✓ | | | | | Hồ sơ `Chờ duyệt`, hoặc `Duyệt chờ ký` tại Tab `Hồ sơ duyệt chờ ký`. Nút `Từ chối` trên thanh công cụ, icon trên dòng, nút tại MH02; nút `Xem dự thảo từ chối`, `Xác nhận` tại [MH03 - Popup Từ chối Phiếu đăng ký - Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md#mh03). Danh sách `Lãnh đạo ký văn bản từ chối` theo mục 4.2 STT 6. |

- `Xem so sánh`, `Đánh dấu đã rà soát` tại Khối VIII. Hồ sơ trùng lặp của MH02 dùng quyền tại mục 7.5.

<a id="pqbp-xu-ly-tt" name="pqbp-xu-ly-tt"></a>
#### 7.2.5. Xử lý yêu cầu cung cấp thông tin

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách hồ sơ chờ duyệt, Tìm kiếm, Xóa bộ lọc, Xem chi tiết | | | ✓ | | | | | Hồ sơ Yêu cầu cung cấp thông tin trực tuyến `Chờ duyệt` thuộc phạm vi dữ liệu (bước giao nhóm). [MH01 - Màn hình Danh sách hồ sơ chờ duyệt - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43222-mh01---man-hinh-danh-sach-ho-so-cho-duyet), [MH03 - Màn hình Xem chi tiết hồ sơ yêu cầu cung cấp thông tin chờ xử lý - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43224-mh03---man-hinh-xem-chi-tiet-ho-so-yeu-cau-cung-cap-thong-tin-cho-xu-ly). |
| 2 | Xử lý hồ sơ | | | ✓ | | | | | Hồ sơ `Chờ duyệt`. Nút `Xử lý hồ sơ` tại MH01, MH03 mở [MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43223-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-thong-tin); hệ thống tự động tra cứu và ghi nhận người xử lý khi hồ sơ chưa có người xử lý. |
| 3 | Duyệt chờ ký | | | ✓ | | | | | Hồ sơ `Chờ duyệt`, đã có kết quả tra cứu. Nút `Duyệt chờ ký` tại MH02. |
| 4 | Trình ký | | | ✓ | | | | | Như STT 3, hoặc hồ sơ `Duyệt chờ ký` tại Tab `Hồ sơ duyệt chờ ký`. Nút `Trình ký` tại MH02; nút `Xác nhận` tại [MH04 - Popup Trình ký kết quả cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43225-mh04---popup-trinh-ky-ket-qua-cung-cap-thong-tin). Danh sách `Lãnh đạo ký` theo mục 4.2 STT 6. |
| 5 | Từ chối | | | ✓ | | | | | Hồ sơ `Chờ duyệt`, hoặc hồ sơ `Duyệt chờ ký` tại Tab `Hồ sơ duyệt chờ ký`. Nút `Từ chối` tại MH01, MH03; nút `Xác nhận từ chối` tại [MH05 - Popup Từ chối yêu cầu cung cấp thông tin - Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md#43226-mh05---popup-tu-choi-yeu-cau-cung-cap-thong-tin). |

<a id="pqbp-xu-ly-bs" name="pqbp-xu-ly-bs"></a>
#### 7.2.6. Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách yêu cầu cung cấp bản sao chờ duyệt, Tìm kiếm, Xóa bộ lọc, Xem chi tiết | | | ✓ | | | | | Hồ sơ Yêu cầu cung cấp bản sao trực tuyến `Chờ duyệt` thuộc phạm vi dữ liệu (bước giao nhóm). [MH01 - Màn hình Danh sách yêu cầu cung cấp bản sao chờ duyệt - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43252-mh01---man-hinh-danh-sach-yeu-cau-cung-cap-ban-sao-cho-duyet), [MH06 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43257-mh06---man-hinh-xem-chi-tiet-yeu-cau-cung-cap-ban-sao). |
| 2 | Xử lý hồ sơ | | | ✓ | | | | | Hồ sơ `Chờ duyệt`. Nút `Xử lý hồ sơ` tại MH01, MH06 mở [MH02 - Màn hình Xử lý hồ sơ yêu cầu cung cấp bản sao - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43253-mh02---man-hinh-xu-ly-ho-so-yeu-cau-cung-cap-ban-sao), hệ thống tra cứu hồ sơ gốc theo Số đăng ký. |
| 3 | Duyệt chờ ký | | | ✓ | | | | | Hồ sơ `Chờ duyệt`, đã tra cứu được hồ sơ gốc. Nút `Duyệt chờ ký` tại MH02. |
| 4 | Trình ký | | | ✓ | | | | | Như STT 3, hoặc hồ sơ `Duyệt chờ ký` tại Tab `Hồ sơ duyệt chờ ký`. Nút `Trình ký` tại MH02; nút `Xem file`, `Tải tệp`, `Xác nhận trình ký` tại [MH03a - Popup Trình ký bản sao điện tử - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432541-mh03a---popup-trinh-ky-ban-sao-dien-tu); nút `Xác nhận trình ký` tại [MH03b - Popup Trình ký bản sao giấy - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#432542-mh03b---popup-trinh-ky-ban-sao-giay). Danh sách `Lãnh đạo ký`, `Lãnh đạo ký duyệt` theo mục 4.2 STT 6. |
| 5 | Từ chối | | | ✓ | | | | | Hồ sơ `Chờ duyệt`, hoặc hồ sơ `Duyệt chờ ký` tại Tab `Hồ sơ duyệt chờ ký`. Nút `Từ chối` tại MH01, MH06; nút `Xác nhận từ chối` tại [MH04 - Popup Từ chối yêu cầu cung cấp bản sao - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43255-mh04---popup-tu-choi-yeu-cau-cung-cap-ban-sao). |
| 6 | Xác nhận trả kết quả bản sao giấy | | | ✓ | | | | | Hồ sơ Loại `Bản sao giấy` ở trạng thái `Đã duyệt - chờ trả kết quả`, thuộc phạm vi dữ liệu, mọi Nguồn tiếp nhận (gồm hồ sơ giấy). Nút `Xác nhận trả kết quả` tại [MH05 - Popup Xác nhận trả kết quả bản sao giấy - Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md#43256-mh05---man-hinh-danh-sach-va-xac-nhan-tra-ket-qua-ban-sao-giay) và tại Tab Yêu cầu cung cấp bản sao của màn hình `Hồ sơ đã xử lý`. |

<a id="pqbp-xem-lich-su" name="pqbp-xem-lich-su"></a>
#### 7.2.7. Xem chi tiết hồ sơ dành cho Cán bộ

- SRS: [Xem chi tiết hồ sơ dành cho Cán bộ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Xem_lich_su_thay_doi_can_bo.md).

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem chi tiết hồ sơ (dòng thời gian, bảng tóm tắt thay đổi và lựa chọn phạm vi, các khối thông tin, khối `Kết quả kiểm tra cảnh báo`, `Kiểm tra lại`, `Kết quả PDF`, `Sao chép`, `Ẩn`, `Hiện`) | | | ✓ | ✓ | | | | Phiếu đăng ký thuộc phạm vi dữ liệu, mở từ Kiểm tra và xử lý hồ sơ, Ký duyệt hồ sơ, Tra cứu hồ sơ hoặc Lọc phiếu trùng lặp; dùng quyền xem của chức năng nơi mở. |
| 2 | Thao tác trên thanh nút | | | ✓ | ✓ | | | | Thanh nút theo nơi mở màn hình: mở từ Kiểm tra và xử lý hồ sơ dùng quyền tại mục 7.2.4; mở từ Ký duyệt hồ sơ dùng quyền tại mục 7.4.1; mở từ Tra cứu hồ sơ, Lọc phiếu trùng lặp hoặc từ chính màn hình này chỉ có `Đóng`.<br>- `Xem dự thảo` tại Vùng tiêu đề chỉ có khi mở từ Kiểm tra và xử lý hồ sơ hoặc Ký duyệt hồ sơ; dùng quyền xem dự thảo của chức năng nơi mở.<br>- `Xem so sánh` (khối Hồ sơ trùng lặp, chỉ tiêu `CT04`) và `Đánh dấu đã rà soát` chỉ có với người dùng có quyền tại mục [Lọc phiếu trùng lặp](#pqbp-loc-phieu); `Đánh dấu đã rà soát` không có ở chế độ chỉ xem.<br>- Hồ sơ ngoài phạm vi dữ liệu (phiếu trùng, hồ sơ trùng của chỉ tiêu `CT05` thuộc Trung tâm khác): chỉ người dùng có quyền tại mục [Lọc phiếu trùng lặp](#pqbp-loc-phieu) mới mở được, ở chế độ chỉ xem; người dùng khác thấy Số đăng ký dạng chữ. |

<a id="pqbp-chinh-ly" name="pqbp-chinh-ly"></a>
### 7.3. Chỉnh lý thông tin/Hủy/Khôi phục đăng ký

- SRS: [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md). Duyệt đề nghị, Từ chối đề nghị, Ký số, Trả lại hồ sơ tại mục 7.4.4.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách đề nghị, Chọn Tab, Tìm kiếm, Xóa bộ lọc, Xem chi tiết đề nghị, Xem chi tiết hồ sơ trình ký, Xem file, Tải xuống | | | ✓ | ✓ | | | | Đề nghị thuộc phạm vi dữ liệu; đơn vị của đề nghị theo mục 4.3 STT 4. 04 Tab `Tất cả`, `Chờ xử lý`, `Chờ duyệt đề nghị`, `Chờ ký số` tại [MH01 - Màn hình Danh sách đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh01); [MH03 - Màn hình Xem chi tiết đề nghị - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh03), [MH05 - Màn hình Xem chi tiết hồ sơ trình ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh05). |
| 2 | Kết xuất Excel | | | ✓ | ✓ | | | | Như STT 1; theo Tab và bộ lọc hiện tại. Nút `Kết xuất Excel` trên thanh công cụ tại MH01. |
| 3 | Lập đề nghị mới, Gửi đề nghị | | | ✓ | | | | | Hồ sơ gốc `Hoàn thành`. Nút `Lập đề nghị mới` tại MH01 (Tab `Tất cả`, `Chờ xử lý`); nút `Tra cứu`, `Gửi đề nghị` tại [MH02 - Màn hình Lập đề nghị chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh02). Không chặn theo đơn vị; đề nghị thuộc đơn vị của người lập. Icon `Lập đề nghị Hủy đăng ký` tại Lọc phiếu trùng lặp mở MH02 nên dùng quyền này. |
| 4 | Cập nhật đề nghị | | | ✓ | | | | | Đề nghị `Bị từ chối đề nghị` thuộc đơn vị của người dùng. Nút `Cập nhật đề nghị` tại MH01, `Cập nhật lại đề nghị` tại MH03, mở MH02 ở chế độ chỉnh sửa. |
| 5 | Thực hiện đề nghị, Trình ký | | | ✓ | | | | | Đề nghị `Chờ thực hiện`; người dùng là `Người thực hiện` được chọn khi duyệt đề nghị (điều kiện dữ liệu). Nút `Thực hiện đề nghị` tại MH01, MH03; tại [MH04 - Màn hình Thực hiện chỉnh lý, hủy và khôi phục đăng ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh04): `Thêm dòng dữ liệu`, `Sửa dòng dữ liệu`, `Xóa dòng dữ liệu`, `Hoàn tác xóa`, `Trình ký`; tại [MH06 - Popup Trình ký - Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md#mh06): `Xem dự thảo`, `Xác nhận trình ký`. SRS chưa nêu nguồn danh sách `Lãnh đạo ký duyệt`; dùng Cấu hình thông tin về người ký theo mục 4.2 STT 6 (đề xuất, chờ duyệt). |
| 6 | Sửa hồ sơ trình ký | | | ✓ | | | | | Hồ sơ `Bị trả lại` thuộc đơn vị của người dùng. Nút `Sửa hồ sơ trình ký` tại MH01, MH03, mở MH04 để chỉnh sửa và trình ký lại. |

<a id="pqbp-ky-duyet" name="pqbp-ky-duyet"></a>
### 7.4. Ký duyệt hồ sơ

- SRS: [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md).
- Trình ký nhiều cấp: người ký từng cấp do người trình chọn đích danh tại Bước 2 `Thiết lập các cấp trình ký` của popup trình; chỉ người ký ở cấp hiện hành thấy hồ sơ và được `Ký duyệt`, `Từ chối`, theo [Quy tắc chung - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#kd-quy-tac).

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem màn hình Ký duyệt hồ sơ, Chọn Tab nghiệp vụ | | | | ✓ | | | | Mỗi Tab `Phiếu đăng ký`, `Yêu cầu cung cấp thông tin`, `Yêu cầu cung cấp bản sao`, `Chỉnh lý/Hủy/Khôi phục đăng ký` hiển thị khi người dùng có quyền của Tab tương ứng tại mục 7.4.1 - 7.4.4. Badge đếm hồ sơ chờ chính người dùng xử lý. [MH01 - Màn hình Ký duyệt hồ sơ - Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md#mh01). |

<a id="pqbp-ky-duyet-pdk" name="pqbp-ky-duyet-pdk"></a>
#### 7.4.1. Ký duyệt Phiếu đăng ký

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách Phiếu đăng ký chờ ký, Tìm kiếm, Xóa bộ lọc, Chọn Loại tài sản, Sắp xếp, Xem chi tiết, Xem file, Chọn phiên bản trên Timeline, Lọc vùng biến động | | | | ✓ | | | | Phiếu đăng ký `Chờ ký` mà người dùng là người ký ở cấp hiện hành. [MH01 - Màn hình Danh sách Phiếu đăng ký chờ ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh01), [MH02 - Màn hình Xem chi tiết Phiếu đăng ký chờ ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh02). |
| 2 | Ký duyệt (từng hồ sơ, nhiều hồ sơ) | | | | ✓ | | | | Như STT 1; người dùng là người ký ở cấp hiện hành; cấp bật `Ký số` thì người dùng có chứng thư số hợp lệ. Nút `Ký duyệt` trên thanh công cụ, icon trên dòng, nút tại MH02; nút `Kiểm tra chứng thư số`, `Ký duyệt` tại [MH03 - Màn hình Ký duyệt / Từ chối Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh03) và [MH04 - Popup Ký duyệt đồng thời nhiều Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh04). |
| 3 | Từ chối | | | | ✓ | | | | Như STT 2. Icon `Từ chối` trên dòng, nút tại MH02; nút `Từ chối` tại [MH03 - Màn hình Ký duyệt / Từ chối Phiếu đăng ký - Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md#mh03). Trả hồ sơ về Cán bộ trình (`Bị trả lại`), mọi Nguồn tiếp nhận; thay cho thao tác `Trả lại` và `Từ chối` (ký Thông báo từ chối) trước đây. |

- `Xem so sánh`, `Đánh dấu đã rà soát` tại Khối VIII. Hồ sơ trùng lặp của MH02 dùng quyền tại mục 7.5.

<a id="pqbp-ky-duyet-tt" name="pqbp-ky-duyet-tt"></a>
#### 7.4.2. Ký duyệt yêu cầu cung cấp thông tin

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách yêu cầu cung cấp thông tin chờ ký, Tìm kiếm, Xóa bộ lọc, Sắp xếp, Xem chi tiết, Xem file | | | | ✓ | | | | Hồ sơ `Chờ ký` mà người dùng là người ký ở cấp hiện hành. [MH01 - Màn hình Danh sách yêu cầu cung cấp thông tin chờ ký - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh01), [MH02 - Màn hình Xem chi tiết yêu cầu cung cấp thông tin chờ ký - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh02). |
| 2 | Ký duyệt (từng hồ sơ, nhiều hồ sơ) | | | | ✓ | | | | Như STT 1; người dùng là người ký ở cấp hiện hành; cấp bật `Ký số` thì người dùng có chứng thư số hợp lệ. Nút `Ký duyệt` trên thanh công cụ, icon trên dòng, nút tại MH02; nút `Kiểm tra chứng thư số`, `Ký duyệt` tại [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh03) và [MH04 - Popup Ký duyệt đồng thời nhiều yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh04). |
| 3 | Từ chối | | | | ✓ | | | | Như STT 2. Icon `Từ chối` trên dòng, nút tại MH02; nút `Từ chối` tại [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp thông tin - Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md#mh03). Trả hồ sơ về Cán bộ trình (`Bị trả lại`), mọi Nguồn tiếp nhận; thay cho thao tác `Trả lại` và `Từ chối` trước đây. |

<a id="pqbp-ky-duyet-bs" name="pqbp-ky-duyet-bs"></a>
#### 7.4.3. Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách yêu cầu cung cấp bản sao chờ ký, Tìm kiếm, Xóa bộ lọc, Sắp xếp, Xem chi tiết, Xem file | | | | ✓ | | | | Hồ sơ `Chờ ký` mà người dùng là người ký ở cấp hiện hành. [MH01 - Màn hình Danh sách yêu cầu cung cấp bản sao chờ ký - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh01), [MH02 - Màn hình Xem chi tiết yêu cầu cung cấp bản sao chờ ký - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh02). |
| 2 | Ký duyệt (từng hồ sơ; nhiều hồ sơ với bản sao điện tử) | | | | ✓ | | | | Như STT 1; người dùng là người ký ở cấp hiện hành. Bản sao điện tử: cấp bật `Ký số` thì người dùng có chứng thư số hợp lệ. Bản sao giấy: không dùng chứng thư số; cấp cuối Ký duyệt thì hồ sơ chuyển `Đã duyệt - chờ trả kết quả`. Nút `Ký duyệt` trên thanh công cụ, icon trên dòng, nút tại MH02; nút `Kiểm tra chứng thư số`, `Ký duyệt` tại [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp bản sao - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh03) và [MH04 - Popup Ký duyệt đồng thời nhiều yêu cầu cung cấp bản sao - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh04). |
| 3 | Từ chối | | | | ✓ | | | | Như STT 2. Icon `Từ chối` trên dòng, nút tại MH02; nút `Từ chối` tại [MH03 - Màn hình Ký duyệt / Từ chối yêu cầu cung cấp bản sao - Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md#mh03). Trả hồ sơ về Cán bộ trình (`Bị trả lại`), mọi Nguồn tiếp nhận; thay cho thao tác `Trả lại` và `Từ chối` trước đây. |

<a id="pqbp-ky-duyet-cl" name="pqbp-ky-duyet-cl"></a>
#### 7.4.4. Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách đề nghị chờ ký duyệt, Tìm kiếm, Xóa bộ lọc, Sắp xếp, Xem chi tiết, Xem file, Tải xuống | | | | ✓ | | | | Đề nghị `Chờ duyệt đề nghị` thuộc đơn vị của người dùng (bước giao nhóm, mục 4.2 STT 5); hồ sơ `Chờ ký số` mà người dùng là người ký ở cấp hiện hành. [MH01 - Màn hình Danh sách đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký chờ ký duyệt - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh01), [MH02 - Màn hình Xem chi tiết đề nghị chờ duyệt - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh02), [MH03 - Màn hình Xem chi tiết và Ký số hồ sơ - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh03). |
| 2 | Duyệt đề nghị, Phân công người thực hiện | | | | ✓ | | | | Đề nghị `Chờ duyệt đề nghị` thuộc đơn vị của người dùng; không dùng chứng thư số. Icon `Duyệt đề nghị` trên dòng, nút tại MH02; nút `Xác nhận duyệt` tại [MH04 - Popup Duyệt đề nghị và Phân công người thực hiện - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh04). Danh sách `Người thực hiện` gồm tài khoản thuộc đơn vị của đề nghị, được phân quyền Thực hiện đề nghị tại mục 7.3 STT 5 (mục 4.2 STT 4). |
| 3 | Từ chối đề nghị | | | | ✓ | | | | Như STT 2. Icon `Từ chối đề nghị` trên dòng, nút tại MH02; nút `Xác nhận từ chối` tại [MH05 - Popup Từ chối đề nghị - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh05). |
| 4 | Ký duyệt hồ sơ trình ký | | | | ✓ | | | | Hồ sơ `Chờ ký số` mà người dùng là người ký ở cấp hiện hành; cấp bật `Ký số` thì người dùng có chứng thư số hợp lệ. Icon `Ký duyệt` trên dòng, nút tại MH03; nút `Kiểm tra chứng thư số`, `Ký duyệt` tại [MH06 - Màn hình Ký duyệt / Từ chối hồ sơ trình ký - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh06). |
| 5 | Từ chối hồ sơ trình ký | | | | ✓ | | | | Như STT 4. Icon `Từ chối` trên dòng, nút tại MH03; nút `Từ chối` tại [MH06 - Màn hình Ký duyệt / Từ chối hồ sơ trình ký - Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md#mh06). Trả hồ sơ về Người thực hiện (`Bị trả lại`); thay cho thao tác `Trả lại hồ sơ` trước đây. |

<a id="pqbp-loc-phieu" name="pqbp-loc-phieu"></a>
### 7.5. Lọc phiếu trùng lặp

- SRS: [Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md).

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Lọc các phiếu trùng lặp đăng ký mới | | | ✓ | ✓ | | | | Tab `Đăng ký mới`: Tìm kiếm, Xóa bộ lọc, Chọn Loại tài sản, Mở rộng / Thu gọn nhóm, Xem chi tiết nhóm, Xem chi tiết Phiếu đăng ký. Phạm vi theo mục 4.6. [MH01 - Màn hình Danh sách nhóm phiếu trùng lặp - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh01), [MH02 - Màn hình Xem chi tiết nhóm phiếu trùng lặp - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh02). `Xem so sánh` tại màn hình Xem chi tiết Phiếu đăng ký mở MH02. |
| 2 | Lọc các phiếu trùng lặp đăng ký thay đổi | | | ✓ | ✓ | | | | Tab `Đăng ký thay đổi`; thao tác như STT 1. |
| 3 | Đánh dấu đã rà soát | | | ✓ | ✓ | | | | Nhóm `Chưa rà soát` thuộc phạm vi theo mục 4.6. Icon `Đánh dấu đã rà soát` trên dòng nhóm tại MH01, nút tại MH02, nút tại Khối VIII. Hồ sơ trùng lặp của màn hình Xem chi tiết Phiếu đăng ký (Xử lý và Ký duyệt); nút `Xác nhận` tại [MH03 - Popup Đánh dấu đã rà soát - Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md#mh03). |

- Icon `Lập đề nghị Hủy đăng ký` trên dòng phiếu tại MH01 dùng quyền Lập đề nghị mới tại mục 7.3 STT 3.

<a id="pqbp-tra-cuu" name="pqbp-tra-cuu"></a>
### 7.6. Tra cứu hồ sơ

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Tìm kiếm, Xóa bộ lọc, Chọn Tab nhóm nghiệp vụ, Chọn Loại tài sản, Mở rộng/Thu gọn hồ sơ liên quan, Sắp xếp, Xem chi tiết hồ sơ | | | ✓ | ✓ | ✓ | ✓ | | Hồ sơ 03 nhóm nghiệp vụ, mọi trạng thái, thuộc phạm vi dữ liệu; người dùng thuộc Cục theo mục 4.5. Xem chi tiết ở chế độ chỉ đọc. [MH01 - Màn hình Tra cứu hồ sơ - Tra cứu hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Tra_cuu_ho_so_Can_bo.md#mh01). |
| 2 | Kết xuất Excel | | | ✓ | ✓ | ✓ | ✓ | | Như STT 1; theo Tab và bộ lọc hiện tại. Nút `Kết xuất Excel` tại MH01. |

<a id="pqbp-cap-ma-csdl" name="pqbp-cap-ma-csdl"></a>
### 7.7. Quản lý cấp mã số sử dụng CSDL

- SRS: [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md). Các màn hình trong SRS chưa có neo; cột Ghi chú ghi tên màn hình.
- Danh sách quyền tại mục a của SRS: Xem danh sách, Tạo mới yêu cầu, Sửa, Xóa, Gia hạn, Kích hoạt, Ngưng sử dụng, Khóa/Mở khóa.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Xem chi tiết | | | | | ✓ | | | Bản ghi thuộc phạm vi dữ liệu. Màn hình MH01 - Danh sách yêu cầu và mã số sử dụng CSDL; MH07 - Popup Xem chi tiết yêu cầu và mã số sử dụng CSDL. |
| 2 | Kết xuất Excel | | | | | ✓ | | | Như STT 1. Nút `Kết xuất Excel` tại MH01. SRS gộp vào quyền Xem danh sách. |
| 3 | Tạo mới yêu cầu | | | | | ✓ | | | Nút `Tạo mới yêu cầu` tại MH01; nút `Lưu nháp`, `Cấp mã` tại MH02 - Popup Tạo mới/Chỉnh sửa yêu cầu cấp mã số sử dụng CSDL; nút `Tạo bản sao` tại MH07 với bản ghi `Bị từ chối`. Không chặn theo đơn vị. `Cấp mã`, `Tạo bản sao` chưa có trong danh sách quyền mục a; gộp vào quyền này (đề xuất, chờ duyệt). |
| 4 | Sửa | | | | | ✓ | | | Bản ghi `Lưu nháp` thuộc đơn vị của người dùng. Icon `Sửa` tại MH01, nút `Sửa` tại MH07, mở MH02. |
| 5 | Xóa | | | | | ✓ | | | Bản ghi `Lưu nháp` thuộc đơn vị của người dùng. Nút `Xóa` tại MH07, xác nhận bằng popup xác nhận dùng chung. |
| 6 | Kích hoạt | | | | | ✓ | | | Bản ghi `Chờ thanh toán` thuộc đơn vị của người dùng. Icon `Kích hoạt` tại MH01, nút tại MH07; nút `Kích hoạt` tại MH03 - Popup Kích hoạt yêu cầu cấp mã số sử dụng CSDL. |
| 7 | Từ chối | | | | | ✓ | | | Như STT 6. Icon `Từ chối` tại MH01, nút tại MH07; nút `Xác nhận từ chối` tại MH04 - Popup Từ chối yêu cầu cấp mã số sử dụng CSDL. Chưa có trong danh sách quyền mục a; quyền riêng (đề xuất, chờ duyệt). |
| 8 | Gia hạn | | | | | ✓ | | | Bản ghi `Hết hạn` thuộc đơn vị của người dùng. Icon `Gia hạn` tại MH01, nút tại MH07; nút `Xác nhận gia hạn` tại MH05 - Popup Gia hạn mã số sử dụng CSDL. |
| 9 | Khóa/Mở khóa | | | | | ✓ | | | Bản ghi `Hoạt động` hoặc `Khóa` thuộc đơn vị của người dùng. Công tắc tại MH01, nút `Khóa`, `Mở khóa` tại MH07; nút `Xác nhận` tại MH06 - Popup Khóa / Mở khóa mã số sử dụng CSDL. |

- Quyền `Ngưng sử dụng` có trong danh sách quyền mục a nhưng SRS không có nút tương ứng (mục 8).

<a id="pqbp-nhan-du-lieu" name="pqbp-nhan-du-lieu"></a>
### 7.8. Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác

- SRS: [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md), [Nhận dữ liệu BPBĐ bằng tàu bay - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bay.md), [Nhận dữ liệu BPBĐ bằng tàu biển - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bien.md).
- SRS chốt mỗi Tab Loại tài sản là 01 chức năng phân quyền, gồm toàn bộ thao tác Tìm kiếm, Xem chi tiết, Kết xuất Excel, Nhận từ Excel, Thêm mới, Sửa, Hủy của Loại tài sản đó. Ma trận giữ cấu trúc này.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Nhận dữ liệu Quyền sử dụng đất, tài sản gắn liền với đất | | | | | | | ✓ | Tab `Quyền sử dụng đất, tài sản gắn liền với đất`. Nút `Tìm kiếm`, `Xóa bộ lọc`, `Kết xuất Excel`, `Nhận từ Excel`, `Thêm mới`, icon `Sửa`, `Hủy bản ghi`, nút `Hủy bản ghi đã chọn` tại [MH01 - Màn hình Danh sách dữ liệu đã nhận - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh01); [MH02 - Popup Nhận dữ liệu từ Excel - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh02), MH03, [MH04 - Màn hình Thêm mới/Sửa hồ sơ - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh04), [MH05 - Popup Hủy bản ghi - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh05). Phạm vi theo mục 4.6. |
| 2 | Nhận dữ liệu tàu bay | | | | | | | ✓ | Tab `Tàu bay`; thao tác như STT 1 tại [MH01 - Màn hình Danh sách dữ liệu tàu bay đã nhận - Nhận dữ liệu BPBĐ bằng tàu bay - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bay.md#tb-mh01). |
| 3 | Nhận dữ liệu tàu biển | | | | | | | ✓ | Tab `Tàu biển`; thao tác như STT 1 tại [MH01 - Màn hình Danh sách dữ liệu tàu biển đã nhận - Nhận dữ liệu BPBĐ bằng tàu biển - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bien.md#tbi-mh01). |
| 4 | Nhận dữ liệu chứng khoán đã lưu ký tập trung | | | | | | | ✓ | Tab `Chứng khoán đã lưu ký tập trung`; thao tác như STT 1. |
| 5 | Cấu hình cơ quan đăng ký | | | | | | | ✓ | Áp dụng cho cả 04 Loại tài sản. Nút `Cấu hình cơ quan đăng ký` ở góc phải tiêu đề MH01; nút `Lưu` tại [MH06 - Popup Cấu hình cơ quan đăng ký - Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md#mh06). |

<a id="pqbp-quan-ly-phi" name="pqbp-quan-ly-phi"></a>
### 7.9. Quản lý phí

<a id="pqbp-bieu-phi" name="pqbp-bieu-phi"></a>
#### 7.9.1. Quản lý Biểu phí

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Kết xuất Excel | | | | | | | ✓ | Chức năng phân quyền riêng `Quản lý Biểu phí`; phạm vi theo mục 4.3 STT 8. Nút `Tìm kiếm`, `Xóa bộ lọc`, `Kết xuất Excel`, icon `Xem` tại [MH21 - Màn hình Quản lý Biểu phí - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh21). |
| 2 | Thêm mới | | | | | | | ✓ | Nút `Thêm mới` tại MH21, mở MH22 - Popup Thêm mới / Chỉnh sửa cấu hình biểu phí. |
| 3 | Sửa | | | | | | | ✓ | Biểu phí chưa `Hết hiệu lực`. Icon `Sửa` tại MH21, nút `Chỉnh sửa` tại MH23 - Popup Chi tiết cấu hình biểu phí. |
| 4 | Ngưng dùng, Xóa | | | | | | | ✓ | `Ngưng dùng` với biểu phí `Hoạt động`, `Xóa` với biểu phí `Lưu nháp`. Icon tại MH21, xác nhận tại MH24 - Popup Xác nhận ngừng hoạt động / xóa biểu phí. |

<a id="pqbp-thu-phi" name="pqbp-thu-phi"></a>
#### 7.9.2. Quản lý thu phí/hoàn phí

- SRS: [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md).

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Chuyển Tab, Tìm kiếm, Xóa bộ lọc, Quét mã, Xem chi tiết, Xem file, Tải tệp | ✓ | ✓ | ✓ | | | | | Khoản phải thu, khoản phải hoàn thuộc phạm vi dữ liệu (mục 4.3 STT 3). Tab `Khoản phải thu`, `Khoản phải hoàn phí`; nút `Tìm kiếm`, `Xóa bộ lọc`, `Quét mã`, `Xem chi tiết` tại [MH01 - Màn hình Danh sách thu phí/hoàn phí - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh01); [MH02 - Màn hình Chi tiết khoản phải thu/khoản phải hoàn - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh02). |
| 2 | Xác nhận thu phí | | ✓ | | | | | | Khoản `Chờ thu phí`; hình thức Tiền mặt, Chuyển khoản hoặc Miễn phí. Icon `Xác nhận thu phí` tại MH01, nút tại MH02; nút `Đính kèm`, `Chỉ xác nhận thu`, `Xác nhận & In biên lai` tại [MH03 - Popup Xác nhận thu phí & Phát hành biên lai - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh03). Thao tác không sửa dữ liệu nghiệp vụ của hồ sơ. |
| 3 | In biên lai | | ✓ | | | | | | Khoản `Đã thu` hoặc `Miễn phí`. Icon `In biên lai` tại MH01, nút tại MH02; nút `In biên lai` tại [MH04 - Popup Biên lai thu phí, lệ phí - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh04). |
| 4 | Xác nhận hoàn phí | | ✓ | | | | | | Khoản `Chờ hoàn phí` hoặc `Cần bổ sung chứng từ`. Icon `Xác nhận hoàn phí` tại MH01, nút tại MH02; nút `Lưu nháp`, `Xác nhận hoàn phí` tại [MH05 - Popup Xác nhận hoàn phí - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh05). |
| 5 | In chứng từ hoàn phí | | ✓ | | | | | | Icon `In chứng từ hoàn phí` tại MH01, nút tại MH02; nút `In chứng từ`, `Xuất PDF` tại [MH06 - Popup Chứng từ hoàn phí - Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md#mh06). |

<a id="pqbp-doi-soat" name="pqbp-doi-soat"></a>
#### 7.9.3. Quản lý đối soát thanh toán

- SRS: [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md). Phạm vi dữ liệu theo mục 4.3 STT 9.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Xem chi tiết | | ✓ | | | | | ✓ | Nút `Tìm kiếm`, `Xóa bộ lọc`, `Xem chi tiết` tại [Danh sách đối soát thanh toán - Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md#4-ucps008mh01---danh-sach-doi-soat-thanh-toan). |
| 2 | Xử lý sai lệch | | ✓ | | | | | ✓ | Bản ghi sai lệch hoặc giao dịch chưa xác định. Nút `Xử lý` tại màn hình Danh sách đối soát thanh toán. |
| 3 | Gửi yêu cầu hoàn tiền, Gửi lại yêu cầu hoàn tiền | | ✓ | | | | | ✓ | `Gửi lại yêu cầu hoàn tiền` với yêu cầu `Hoàn tiền thất bại` hoặc `Cần xử lý thủ công` tại màn hình Danh sách; `Gửi yêu cầu hoàn tiền` tại [Xử lý hoàn tiền - Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md#5-ucps008mh03---xu-ly-hoan-tien). |
| 4 | Cập nhật xử lý thủ công, Đóng xử lý | | ✓ | | | | | ✓ | Nút `Cập nhật xử lý thủ công`, `Đóng xử lý` tại màn hình Xử lý hoàn tiền; `Đóng xử lý` khi đã có kết quả cuối cùng. |

<a id="pqbp-nghiep-vu-chuyen-nganh" name="pqbp-nghiep-vu-chuyen-nganh"></a>
### 7.10. Quản lý nghiệp vụ chuyên ngành

- 03 mục `Quản lý kiểm tra và theo dõi thi hành pháp luật`, `Quản lý hướng dẫn nghiệp vụ và thẩm định`, `Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học` có trang mockup nhưng chưa có SRS; 02 mục còn lại mở trang tạm (mục 8).

<a id="pqbp-tham-muu" name="pqbp-tham-muu"></a>
#### 7.10.1. Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác

- SRS: [Quản lý tham mưu VBQPPL và Chương trình, kế hoạch công tác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tham_muu_VBQPPL_va_ke_hoach_cong_tac.md). Các màn hình trong SRS chưa có neo; cột Ghi chú ghi tên màn hình.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | **Tab `Xây dựng văn bản QPPL`** | | | | | | | | |
| 1.1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Kết xuất Excel | | | | | ✓ | ✓ | | Hồ sơ thuộc phạm vi dữ liệu. Màn hình Tra cứu danh sách văn bản QPPL đang xây dựng; Màn hình Xem chi tiết hồ sơ tham mưu xây dựng VBQPPL. |
| 1.2 | Thêm mới | | | | | ✓ | | | Nút `Thêm mới tham mưu`; nút `Lưu`, `Tải tệp lên` tại Màn hình Nhập mới hồ sơ tham mưu xây dựng VBQPPL. Không chặn theo đơn vị. Danh sách `Cán bộ tham mưu phụ trách` gồm tài khoản thuộc đơn vị của người dùng, được phân quyền Thêm mới của Tab (mục 4.2 STT 4). |
| 1.3 | Cập nhật | | | | | ✓ | | | Hồ sơ thuộc đơn vị của người dùng. Icon `Cập nhật` trên dòng, nút `Cập nhật` tại Xem chi tiết; nút `Lưu`, `Tải tệp lên` tại Màn hình Cập nhật hồ sơ tham mưu xây dựng VBQPPL. SRS hiện ghi thêm điều kiện người được phân công phụ trách hoặc đơn vị chủ trì (mục 10). |
| 1.4 | Xóa | | | | | ✓ | | | Như STT 1.3. Icon `Xóa`, nút `Xóa` tại Xem chi tiết; nút `Xác nhận xóa` tại Màn hình Xóa hồ sơ tham mưu xây dựng VBQPPL, bắt buộc nhập Lý do xóa, xóa mềm. |
| 2 | **Tab `Chương trình, kế hoạch công tác`** | | | | | | | | |
| 2.1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Kết xuất Excel | | | | | ✓ | ✓ | | Như STT 1.1. Màn hình Tra cứu chương trình, kế hoạch công tác; Màn hình Xem chi tiết chương trình, kế hoạch công tác. |
| 2.2 | Thêm mới | | | | | ✓ | | | Nút `Lập kế hoạch mới`; nút `Lưu`, `Tải tệp lên` tại Màn hình Nhập mới chương trình, kế hoạch công tác. Không chặn theo đơn vị. |
| 2.3 | Cập nhật | | | | | ✓ | | | Như STT 1.3. Màn hình Cập nhật chương trình, kế hoạch công tác. |
| 2.4 | Xóa | | | | | ✓ | | | Như STT 1.4. Màn hình Xóa chương trình, kế hoạch công tác. |
| 3 | **Tab `Rà soát, hệ thống hóa, hợp nhất, pháp điển`** | | | | | | | | |
| 3.1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Tải file, Xuất Excel, Xuất Word, Xuất PDF, In hồ sơ | | | | | ✓ | ✓ | | Như STT 1.1. Màn hình Tra cứu hồ sơ tham mưu rà soát, hệ thống hóa, hợp nhất và pháp điển; Panel xem chi tiết hồ sơ tham mưu (nút `In hồ sơ`). |
| 3.2 | Thêm mới | | | | | ✓ | | | Nút `Thêm mới hồ sơ`; nút `Tiếp tục`, `Quay lại`, `Lưu nháp`, `Lưu` tại Màn hình Thêm mới hồ sơ tham mưu rà soát, hệ thống hóa, hợp nhất và pháp điển. Không chặn theo đơn vị. |
| 3.3 | Cập nhật | | | | | ✓ | | | Như STT 1.3. Icon `Cập nhật`, nút `Chỉnh sửa` tại Panel xem chi tiết; Màn hình Cập nhật hồ sơ tham mưu rà soát, hệ thống hóa, hợp nhất và pháp điển. |
| 3.4 | Xóa | | | | | ✓ | | | Như STT 1.4. Nút `Xóa` tại Panel xem chi tiết; nút `Xác nhận xóa` tại Popup xác nhận xóa hồ sơ tham mưu. |

<a id="pqbp-tiep-dan-kntc" name="pqbp-tiep-dan-kntc"></a>
#### 7.10.2. Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo

- SRS: [Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tiep_dan_va_giai_quyet_khieu_nai_to_cao.md). Các màn hình trong SRS chưa có neo.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Xem tài liệu đính kèm | | | | | ✓ | ✓ | | Hồ sơ chưa xóa thuộc phạm vi dữ liệu. Màn hình Tra cứu danh sách tiếp công dân và giải quyết khiếu nại, tố cáo; Màn hình Xem chi tiết hồ sơ tiếp công dân (nút `Xem`); Màn hình Xem trước tài liệu đính kèm (nút `In tài liệu`, `Tải xuống`). |
| 2 | Kết xuất Excel | | | | | ✓ | ✓ | | Như STT 1. Nút `Xuất Excel` tại màn hình Tra cứu. |
| 3 | Thêm mới hồ sơ tiếp công dân | | | | | ✓ | | | Nút `Thêm mới hồ sơ`; tại Màn hình Thêm mới / Cập nhật hồ sơ tiếp công dân: `Liên thông`, `Tải tệp lên`, `Xóa tệp`, `Lưu nháp`, `Hoàn thành giải quyết`, `In Phiếu yêu cầu bổ sung`. Không chặn theo đơn vị. Danh sách `Cán bộ được phân công xử lý` gồm tài khoản thuộc đơn vị của hồ sơ, được phân quyền Cập nhật hồ sơ tiếp công dân (mục 4.2 STT 4). |
| 4 | Cập nhật hồ sơ tiếp công dân | | | | | ✓ | | | Hồ sơ thuộc đơn vị của người dùng, chưa `Hoàn thành giải quyết` (hồ sơ đã hoàn thành bị khóa). Biểu tượng `Chỉnh sửa` tại màn hình Tra cứu; thao tác như STT 3. |
| 5 | Xóa hồ sơ tiếp công dân | | | | | ✓ | | | Hồ sơ thuộc đơn vị của người dùng. Biểu tượng `Xóa` tại màn hình Tra cứu; nút `Xác nhận` tại Modal Xác nhận xóa hồ sơ, bắt buộc nhập Lý do xóa, xóa mềm. |
| 6 | Xem thông tin người tố cáo được bảo mật | | | | | | ✓ | | (đề xuất, chờ duyệt) Quyền riêng thay cho điều kiện «Lãnh đạo đơn vị» của SRS. Áp dụng hồ sơ Loại vụ việc `Tố cáo` có bật bảo mật danh tính người tố cáo. Người trực tiếp nhập hồ sơ luôn xem được (điều kiện dữ liệu). |

- `Phê duyệt khôi phục hồ sơ đã xóa` và `Xóa vĩnh viễn hồ sơ đã xóa mềm quá hạn` chỉ có tại phần tổng quan của SRS, chưa có màn hình (mục 8).

<a id="pqbp-ho-tro-nguoi-dung" name="pqbp-ho-tro-nguoi-dung"></a>
### 7.11. Quản lý yêu cầu và hỗ trợ người dùng

<a id="pqbp-yeu-cau-ho-tro" name="pqbp-yeu-cau-ho-tro"></a>
#### 7.11.1. Quản lý yêu cầu hỗ trợ

- SRS: [Quản lý yêu cầu hỗ trợ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tiep_nhan_ho_tro.md). Các màn hình trong SRS chưa có neo.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Xem chi tiết, Xem file | | | ✓ | ✓ | ✓ | ✓ | | Yêu cầu có `Cơ quan tiếp nhận` là đơn vị của người dùng (SRS hiện có). Mọi người dùng có quyền này thấy toàn bộ yêu cầu của đơn vị; bộ lọc `Cán bộ xử lý` mặc định `Tất cả` (đề xuất, chờ duyệt). Màn hình Tra cứu yêu cầu hỗ trợ; Màn hình Xem chi tiết yêu cầu hỗ trợ. |
| 2 | Kết xuất Excel | | | ✓ | ✓ | ✓ | ✓ | | Như STT 1. Nút `Kết xuất Excel` tại màn hình Tra cứu. |
| 3 | Phân công, Hủy phân công | | | | ✓ | | ✓ | | `Phân công` với yêu cầu `Chờ tiếp nhận`; `Hủy phân công` với yêu cầu `Đang xử lý`. Nút `Xác nhận phân công` tại Màn hình Phân công xử lý yêu cầu hỗ trợ; nút `Xác nhận hủy` tại Màn hình Hủy phân công xử lý yêu cầu hỗ trợ. Danh sách `Cán bộ xử lý` gồm tài khoản thuộc đơn vị là `Cơ quan tiếp nhận`, được phân quyền Trả lời, Yêu cầu làm rõ (mục 4.2 STT 4). |
| 4 | Tiếp nhận | | | ✓ | | ✓ | | | Yêu cầu `Chờ tiếp nhận` (bước giao nhóm); hệ thống gán người dùng làm người xử lý. Nút `Tiếp nhận` trên dòng tại màn hình Tra cứu. |
| 5 | Trả lời, Yêu cầu làm rõ | | | ✓ | | ✓ | | | Yêu cầu `Đang xử lý`; người dùng là người xử lý của yêu cầu (điều kiện dữ liệu). Nút `Trả lời`, `Yêu cầu làm rõ` trên dòng; nút `Gửi câu trả lời` tại Màn hình Trả lời yêu cầu hỗ trợ, `Gửi yêu cầu làm rõ` tại Màn hình Đề nghị làm rõ yêu cầu hỗ trợ. |

<a id="pqbp-tu-lieu-vbqppl" name="pqbp-tu-lieu-vbqppl"></a>
#### 7.11.2. Quản lý thông tin tư liệu VBQPPL

- SRS: [Quản lý tư liệu VBQPPL - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tu_lieu_vbqppl.md). Các màn hình trong SRS chưa có neo.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Lọc theo KPI, Xem chi tiết, Xem file | | | | | ✓ | | | Theo quy tắc mục 4.2 STT 1; phạm vi dùng chung toàn hệ thống hay theo đơn vị chờ chốt (mục 10). Màn hình Tra cứu tư liệu VBQPPL; Màn hình Chi tiết tư liệu VBQPPL. |
| 2 | Kết xuất Excel | | | | | ✓ | | | Như STT 1. Nút `Kết xuất Excel` tại màn hình Tra cứu. |
| 3 | Thêm mới | | | | | ✓ | | | Nút `Thêm mới`; nút `Lưu thông tin`, `Xóa file` tại Màn hình Thêm mới/Chỉnh sửa tư liệu VBQPPL. Không có luồng phê duyệt. |
| 4 | Sửa | | | | | ✓ | | | Bản ghi thuộc đơn vị của người dùng. Icon `Chỉnh sửa` trên dòng. |
| 5 | Xóa | | | | | ✓ | | | Bản ghi thuộc đơn vị của người dùng. Icon `Xóa` trên dòng. |

<a id="pqbp-faq" name="pqbp-faq"></a>
#### 7.11.3. Quản lý câu hỏi và trả lời thường gặp

- SRS: [Quản lý câu hỏi và trả lời thường gặp (FAQ) - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cau_hoi_faq.md). Các màn hình trong SRS chưa có neo.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xóa bộ lọc, Lọc theo KPI, Xem chi tiết, Xem file | | | | | ✓ | | | Như mục 7.11.2 STT 1. Màn hình Tra cứu câu hỏi thường gặp (FAQ); Màn hình Chi tiết câu hỏi thường gặp (FAQ). |
| 2 | Kết xuất Excel | | | | | ✓ | | | Như STT 1. Nút `Kết xuất Excel` tại màn hình Tra cứu. |
| 3 | Thêm mới | | | | | ✓ | | | Nút `Thêm mới`; nút `Lưu thông tin`, `Xóa file` tại Màn hình Thêm mới/Chỉnh sửa câu hỏi thường gặp (FAQ). Không có luồng phê duyệt. |
| 4 | Sửa | | | | | ✓ | | | Bản ghi thuộc đơn vị của người dùng. Icon `Chỉnh sửa` trên dòng. |
| 5 | Xóa | | | | | ✓ | | | Bản ghi thuộc đơn vị của người dùng. Icon `Xóa` trên dòng. |

<a id="pqbp-ban-hanh" name="pqbp-ban-hanh"></a>
### 7.12. Ban hành văn bản

- SRS: [Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md).
- Văn bản điện tử đã được người ký ở cấp cuối ký số chuyển về Văn thư của các con dấu `Hoạt động` thuộc Đơn vị ban hành, theo `Đơn vị văn thư`, `Tài khoản văn thư` đã chọn trên con dấu tại [MH18 - Popup Thêm mới / Sửa cấu hình thông tin về con dấu - Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md#cauhinh-mh18): con dấu có `Tài khoản văn thư` thì Văn thư là các tài khoản đã chọn; con dấu chỉ có `Đơn vị văn thư` thì Văn thư là các tài khoản thuộc Đơn vị văn thư.
- Cấu hình gợi ý gán quyền chức năng `Ban hành văn bản` cho vai trò mẫu Văn thư (`VT`). Tài khoản cán bộ kiêm văn thư: Quản trị hệ thống gán thêm vai trò mẫu Văn thư cho tài khoản.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | VT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xem văn bản đã xử lý, Tải văn bản | | | | | | | | ✓ | Văn bản có Đơn vị ban hành mà người dùng là Văn thư của ít nhất 01 con dấu `Hoạt động` của đơn vị đó, theo [Phạm vi dữ liệu - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-pham-vi). |
| 2 | Đóng dấu, ban hành (từng văn bản và nhiều văn bản) | | | | | | | | ✓ | Như STT 1; văn bản của hồ sơ `Chờ ban hành`. Không giao đích danh: mọi Văn thư của các con dấu `Hoạt động` thuộc Đơn vị ban hành đều thực hiện được; người xử lý trước được ghi nhận. |
| 3 | Trả lại | | | | | | | | ✓ | Như STT 2. Hồ sơ chuyển `Bị trả lại` về người trình. |

<a id="pqbp-canh-bao" name="pqbp-canh-bao"></a>
### 7.13. Quản lý cảnh báo đăng ký

- SRS: [Quản lý cảnh báo đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_canh_bao_dang_ky.md).
- Văn bản yêu cầu và bộ chỉ tiêu dùng chung toàn hệ thống, không giới hạn theo đơn vị. Bộ chỉ tiêu được dùng khi kiểm hồ sơ theo [BR-DK-042] tại Xử lý Phiếu đăng ký, Ký duyệt hồ sơ và Ban hành văn bản; việc kiểm không cần quyền của chức năng này.
- Cấu hình gợi ý gán quyền cho vai trò mẫu Quản trị hệ thống (`QTHT`); Quản trị hệ thống gán thêm cho cán bộ được giao nhập văn bản yêu cầu khi cần.

| STT | Quyền chức năng | TN | KT | TTĐK-CB | TTĐK-LĐ | CỤC-CB | CỤC-LĐ | QTHT | VT | Phạm vi dữ liệu / Ghi chú |
| :-- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | Xem danh sách, Tìm kiếm, Xem văn bản yêu cầu | | | | | | | ✓ | | Mọi văn bản yêu cầu. |
| 2 | Thêm mới, Sửa văn bản yêu cầu | | | | | | | ✓ | | Sửa chỉ văn bản `Đang có hiệu lực`. |
| 3 | Chấm dứt hiệu lực văn bản yêu cầu | | | | | | | ✓ | | Chỉ văn bản `Đang có hiệu lực`. |
| 4 | Xem danh sách chỉ tiêu, Xem lịch sử thay đổi chỉ tiêu | | | | | | | ✓ | | 05 chỉ tiêu cố định. |
| 5 | Sửa chỉ tiêu cảnh báo | | | | | | | ✓ | | Đổi mức xử lý, loại hồ sơ áp dụng, trạng thái; bắt buộc nhập lý do. |

<a id="pqbp-chuc-nang-chua-co-srs" name="pqbp-chuc-nang-chua-co-srs"></a>
## 8. Chức năng chưa có SRS hoặc đang ẩn

- Menu `Biện pháp bảo đảm` hiện không có mục ẩn.
- Các chức năng dưới đây chưa có SRS hoặc chưa có màn hình; ma trận ghi `—` và bổ sung quyền khi có SRS.

| STT | Chức năng | Hiện trạng | Ghi chú |
| :-- | :--- | :--- | :--- |
| 1 | `Nhận chuyển tiếp hồ sơ` | Menu mở trang tạm; danh sách tính năng có dòng Nhận chuyển tiếp hồ sơ nhưng không có đường dẫn SRS. | Bổ sung nhóm quyền khi có SRS. |
| 2 | `Quản lý kiểm tra và theo dõi thi hành pháp luật` | Mockup có trang `quan_ly_kiem_tra_theo_doi.html`; chưa có SRS. | |
| 3 | `Quản lý hướng dẫn nghiệp vụ và thẩm định` | Mockup có trang `quan_ly_huong_dan_tham_dinh.html`; chưa có SRS. | |
| 4 | `Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học` | Mockup có trang `quan_ly_tap_huan_nckh.html`; chưa có SRS. | |
| 5 | `Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp` | Menu mở trang tạm. | |
| 6 | `Quản lý thực hiện theo phân công của lãnh đạo đơn vị` | Menu mở trang tạm. | |
| 7 | Nhóm `Báo cáo quản lý` (30 mục) | `Thống kê số lượng hồ sơ đăng ký` có trang mockup `bao_cao_thong_ke_ho_so_dang_ky.html`; 29 mục còn lại mở trang tạm; chưa mục nào có SRS. | Phạm vi xem của Cục với số liệu các Trung tâm xác định khi có SRS (mục 4.5). |
| 8 | Phê duyệt khôi phục hồ sơ tiếp công dân đã xóa; Xóa vĩnh viễn hồ sơ đã xóa mềm quá hạn | Chỉ có tại phần tổng quan của SRS Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo; chưa có màn hình. | Chờ chốt có làm hay không (mục 10). |
| 9 | Ngưng sử dụng mã số sử dụng CSDL | Có trong danh sách quyền tại mục a của SRS Quản lý yêu cầu và cấp mã số sử dụng CSDL; không có nút. | Chờ chốt (mục 10). |

<a id="pqbp-dong-bo" name="pqbp-dong-bo"></a>
## 9. Lưu ý đồng bộ SRS, mockup

- Mục này chỉ liệt kê chỗ cần sửa; SRS và mockup chưa được sửa theo ma trận.

<a id="pqbp-dong-bo-muc-a" name="pqbp-dong-bo-muc-a"></a>
### 9.1. SRS cần sửa mục a để dẫn link về ma trận

- Mục a của từng SRS chỉ ghi: «Người dùng được phân quyền thực hiện tính năng.», kèm link tới neo tại cột Neo. Điều kiện dữ liệu đang nằm trong mục a chuyển xuống mục b hoặc quy tắc chung, viết trung tính.
- Thư mục SRS: `Tai_lieu_SRS/03_Website_Quan_tri/2_Biện pháp bảo đảm/`. Giữ nguyên tên tệp có hậu tố `_Can_bo`, `_Lanh_dao` (người dùng chốt 13/11/2026).

| STT | SRS | Neo | Hiện trạng mục a |
| :-- | :--- | :--- | :--- |
| 1 | [Tiếp nhận hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Tiep_nhan_ho_so_giay_Can_bo_tiep_nhan.md) | `#pqbp-tiep-nhan` | Chia quyền theo Cán bộ tiếp nhận, Cán bộ kế toán, Cán bộ giải quyết; phạm vi «Đơn vị tiếp nhận được phân quyền». |
| 2 | [Kiểm tra và xử lý hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Kiem_tra_va_xu_ly_ho_so_Can_bo.md) | `#pqbp-kiem-tra-xu-ly` | «Cán bộ TTĐK được phân quyền menu …», phạm vi «đơn vị được phân công». |
| 3 | [Nhập liệu hồ sơ giấy Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Phieu_dang_ky_Can_bo.md) | `#pqbp-nhap-lieu-pdk` | «NSD có vai trò Cán bộ giải quyết hồ sơ / Cán bộ tiếp nhận / Cán bộ kế toán». |
| 4 | [Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_thong_tin_Can_bo.md) | `#pqbp-nhap-lieu-tt` | Như STT 3. |
| 5 | [Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhap_lieu_ho_so_giay_Yeu_cau_cung_cap_ban_sao_Can_bo.md) | `#pqbp-nhap-lieu-bs` | Như STT 3. |
| 6 | [Xử lý Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Phieu_dang_ky_Can_bo.md) | `#pqbp-xu-ly-pdk` | «Cán bộ TTĐK được phân quyền …», phạm vi «đơn vị được phân công». |
| 7 | [Xử lý yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_thong_tin_Can_bo.md) | `#pqbp-xu-ly-tt` | Như STT 6. |
| 8 | [Xử lý yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Xu_ly_Yeu_cau_cung_cap_ban_sao_Can_bo.md) | `#pqbp-xu-ly-bs` | Như STT 6. |
| 9 | [Xem chi tiết hồ sơ dành cho Cán bộ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Xem_lich_su_thay_doi_can_bo.md) | `#pqbp-xem-lich-su` | Đã sửa: mục a dùng «Người dùng được phân quyền thực hiện tính năng» kèm link tới neo; phạm vi dữ liệu theo chức năng mở màn hình. |
| 10 | [Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Quan_ly_chinh_ly_huy_khoi_phuc_dang_ky.md) | `#pqbp-chinh-ly` | Đã dùng «Người dùng được phân quyền»; còn phạm vi «đơn vị được phân công». |
| 11 | [Ký duyệt hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_ho_so_Lanh_dao.md) | `#pqbp-ky-duyet` | «Lãnh đạo được phân quyền menu …», «Tab chỉ hiển thị với Lãnh đạo được phân quyền …». |
| 12 | [Ký duyệt Phiếu đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Phieu_dang_ky_Lanh_dao.md) | `#pqbp-ky-duyet-pdk` | «Lãnh đạo được phân quyền ký duyệt …», «đơn vị quản lý», «phạm vi thẩm quyền». |
| 13 | [Ký duyệt yêu cầu cung cấp thông tin - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_thong_tin_Lanh_dao.md) | `#pqbp-ky-duyet-tt` | Như STT 12. |
| 14 | [Ký duyệt yêu cầu cung cấp bản sao văn bản chứng nhận - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Yeu_cau_cung_cap_ban_sao_Lanh_dao.md) | `#pqbp-ky-duyet-bs` | Như STT 12. |
| 15 | [Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Ky_duyet_Chinh_ly_huy_khoi_phuc_dang_ky_Lanh_dao.md) | `#pqbp-ky-duyet-cl` | «Lãnh đạo được phân quyền …», đề nghị `Chờ duyệt đề nghị` «thuộc đơn vị quản lý của Lãnh đạo». |
| 16 | [Lọc phiếu trùng lặp - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Loc_phieu_trung_lap.md) | `#pqbp-loc-phieu` | Đã dùng quyền theo Tab; Đánh dấu đã rà soát đã sửa theo quyền mục 7.5 (chỉ người được phân quyền Lọc phiếu trùng lặp); còn «đơn vị quản lý». |
| 17 | [Tra cứu hồ sơ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Tra_cuu_ho_so_Can_bo.md) | `#pqbp-tra-cuu` | «Cán bộ được phân quyền …», phạm vi «đơn vị được phân công». |
| 18 | [Quản lý yêu cầu và cấp mã số sử dụng CSDL - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cap_ma_so_CSDL.md) | `#pqbp-cap-ma-csdl` | Trung tính nhưng lệch câu chuẩn; danh sách quyền nên chuyển về ma trận. |
| 19 | [Nhận dữ liệu BPBĐ từ cơ quan đăng ký khác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_tu_co_quan_dang_ky_khac.md) | `#pqbp-nhan-du-lieu` | Gần đạt; còn dòng «Vai trò thực hiện dự kiến: Quản trị hệ thống (QTHT)». |
| 20 | [Nhận dữ liệu BPBĐ bằng tàu bay - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bay.md) | `#pqbp-nhan-du-lieu` | Như STT 19. |
| 21 | [Nhận dữ liệu BPBĐ bằng tàu biển - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/SRS_Nhan_du_lieu_BPBD_Tau_bien.md) | `#pqbp-nhan-du-lieu` | Như STT 19. |
| 22 | [Quản lý thu phí/hoàn phí hồ sơ giấy - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_thu_phi_ho_so_giay_Can_bo_ke_toan.md) | `#pqbp-thu-phi` | «Cán bộ kế toán/Cán bộ thu phí», «Cán bộ tiếp nhận, Cán bộ giải quyết»; phạm vi «đơn vị được phân công». |
| 23 | [Quản lý tham mưu VBQPPL và Chương trình, kế hoạch công tác - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tham_muu_VBQPPL_va_ke_hoach_cong_tac.md) | `#pqbp-tham-muu` | 06 mục a theo «Cán bộ nghiệp vụ», «Lãnh đạo Cục»; khối «Đối tượng sử dụng»; mục a phần rà soát ghi tên 02 Cục cũ. |
| 24 | [Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tiep_dan_va_giai_quyet_khieu_nai_to_cao.md) | `#pqbp-tiep-dan-kntc` | 03 mục a theo «Cán bộ nghiệp vụ ĐKBPBĐ», «Cán bộ tiếp công dân tại quầy», «Lãnh đạo đơn vị»; khối «Tác nhân». |
| 25 | [Quản lý yêu cầu hỗ trợ - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tiep_nhan_ho_tro.md) | `#pqbp-yeu-cau-ho-tro` | Mục a, b theo «Lãnh đạo đơn vị», «Chuyên viên nghiệp vụ». |
| 26 | [Quản lý tư liệu VBQPPL - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_tu_lieu_vbqppl.md) | `#pqbp-tu-lieu-vbqppl` | «Cán bộ nghiệp vụ: Thực hiện …». |
| 27 | [Quản lý câu hỏi và trả lời thường gặp (FAQ) - Module Biện pháp bảo đảm (Website Quản trị)](../../03_Website_Quan_tri/2_Biện%20pháp%20bảo%20đảm/Quan_ly_cau_hoi_faq.md) | `#pqbp-faq` | Như STT 26. |

- Ngoài thư mục Biện pháp bảo đảm: [Quản lý đối soát thanh toán - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_doi_soat_thanh_toan.md) chưa có mục a, cần thêm và dẫn `#pqbp-doi-soat`; [Quản lý cấu hình - Quản trị hệ thống (Website Quản trị)](../../03_Website_Quan_tri/01_Quan_tri_he_thong/Cau_hinh.md) nên dẫn `#pqbp-bieu-phi` tại câu về chức năng `Quản lý Biểu phí`.

<a id="pqbp-dong-bo-lech" name="pqbp-dong-bo-lech"></a>
### 9.2. Chỗ SRS, mockup đang lệch ma trận

| STT | Nội dung | Hiện trạng | Cần cập nhật |
| :-- | :--- | :--- | :--- |
| 1 | Cách gọi phạm vi đơn vị | Kiểm tra và xử lý hồ sơ, Xử lý Phiếu đăng ký, Xử lý yêu cầu cung cấp thông tin, bản sao, Chỉnh lý, Tra cứu, Thu phí dùng «đơn vị được phân công», «đơn vị được phân quyền»; Ký duyệt (04 tệp), Lọc phiếu trùng lặp dùng «đơn vị quản lý», «phạm vi thẩm quyền»; Chỉnh lý dùng «thẩm quyền quản lý». | Thay bằng «thuộc phạm vi dữ liệu của người dùng» kèm link `#pqbp-pham-vi`. |
| 2 | Danh sách người ký | Xử lý Phiếu đăng ký (Popup Trình ký, Popup Từ chối), Xử lý yêu cầu cung cấp thông tin (Popup Trình ký), Xử lý yêu cầu cung cấp bản sao (MH03a, MH03b), Xem lịch sử ghi «Lãnh đạo được phép ký … thuộc đơn vị/phạm vi thẩm quyền ký». Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao (MH03a, MH03b) và Chỉnh lý (MH06 - Popup Trình ký) chưa nêu nguồn. | Viết thành quy tắc lập danh sách người ký theo mục 4.2 STT 6; giữ nhãn trường `Lãnh đạo ký`, `Lãnh đạo ký duyệt`. Bổ sung nguồn Cấu hình thông tin về người ký cho 02 SRS chưa nêu (đề xuất, chờ duyệt). |
| 3 | Bước `Chờ duyệt đề nghị` | Ký duyệt đề nghị Chỉnh lý (mục a, badge), Ký duyệt hồ sơ (badge), Chỉnh lý (badge) xác định người xử lý theo «đơn vị quản lý của Lãnh đạo đăng nhập». | Người xử lý là tài khoản được phân quyền Duyệt đề nghị, thuộc đơn vị của đề nghị (mục 4.2 STT 4, STT 5). |
| 4 | Danh sách `Người thực hiện` | MH04 - Popup Duyệt đề nghị và Phân công người thực hiện ghi «Danh sách người dùng nghiệp vụ trong cùng đơn vị». | Tài khoản thuộc đơn vị của đề nghị, được phân quyền Thực hiện đề nghị. |
| 5 | Quản lý yêu cầu hỗ trợ | Mục a, b chia theo Lãnh đạo đơn vị và Chuyên viên nghiệp vụ; bộ lọc `Cán bộ xử lý` mặc định theo vai trò; nút trên dòng gắn vai trò; danh sách phân công «Chuyên viên nghiệp vụ trực thuộc». Mockup `quan_ly_yeu_cau_ho_tro.html` giả lập vai trò quyết định danh sách và nút. | Theo mục 7.11.1. Mockup giữ giả lập vai trò được, nhưng danh sách và nút hiển thị theo quyền giả lập. |
| 6 | Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo | Mục a phần Nhập thông tin cho Lãnh đạo đơn vị nhập liệu; phần tổng quan ghi Lãnh đạo đơn vị chỉ xem. Phần Xóa ghi Cán bộ nghiệp vụ; phần tổng quan ghi Cán bộ Quản trị nghiệp vụ xóa mềm. Bảo mật danh tính người tố cáo theo «Cán bộ trực tiếp nhập và Lãnh đạo đơn vị». `Cán bộ được phân công xử lý` chọn từ «cán bộ nghiệp vụ NRAST». Tên Cục ghi «Cục Đăng ký quốc gia giao dịch bảo đảm (NRAST)». | Ai được nhập, xóa theo quyền tại mục 7.10.2. Bảo mật danh tính theo quyền riêng (đề xuất, chờ duyệt). Danh sách phân công theo mục 4.2 STT 4. |
| 7 | Quản lý tham mưu VBQPPL và Chương trình, kế hoạch công tác | Khối «Đối tượng sử dụng», «Giả lập vai trò Cán bộ/Lãnh đạo», «Cán bộ chỉ chỉnh sửa hồ sơ do mình phụ trách hoặc chủ trì; Lãnh đạo Cục xem toàn bộ» nằm trong SRS. `Cán bộ tham mưu phụ trách` chọn từ «Cán bộ nghiệp vụ được phân công». SRS chưa ghi đường dẫn menu. | Bỏ nội dung giả lập vai trò khỏi SRS (chỉ giữ ở mockup). Phạm vi, danh sách chọn người theo mục 7.10.1. Ghi menu `Quản lý nghiệp vụ chuyên ngành` > `Quản lý tham mưu xây dựng VBQPPL, chương trình, KH công tác`. |
| 8 | Quản lý yêu cầu và cấp mã số sử dụng CSDL | Danh sách quyền mục a có `Ngưng sử dụng` nhưng không có nút; nút `Từ chối`, `Tạo bản sao`, `Cấp mã` chưa có trong danh sách quyền. | Thống nhất theo mục 7.7 sau khi chốt (mục 10). |
| 9 | Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin | Mục a có Từ chối hồ sơ giấy tại Danh sách và Xem chi tiết; bảng chức năng MH01, MH02 không có nút `Từ chối` (02 SRS Nhập liệu còn lại có). | Bổ sung nút hoặc bỏ câu tại mục a (mục 10). |
| 10 | Xem chi tiết hồ sơ dành cho Cán bộ | Đã đồng bộ: tệp viết lại theo prototype, bỏ nút `Trả lại`, có neo; thanh nút theo nơi mở màn hình. | Không còn. |
| 11 | Tên menu Chỉnh lý | SRS Chỉnh lý ghi menu «Biện pháp bảo đảm > Quản lý Chỉnh lý thông tin, Hủy và Khôi phục đăng ký»; menu mockup là `Chỉnh lý thông tin/Hủy/Khôi phục đăng ký`. | Thống nhất theo tên menu trên mockup. |
| 12 | Quản lý đối soát thanh toán | Chức năng `Xử lý` ghi «Cho phép Cán bộ kế toán/Admin cập nhật …». | Viết «Người dùng được phân quyền»; quyền tại mục 7.9.3. |
| 13 | Quy tắc dùng chung tại [Danh mục và Phụ lục - Tài liệu tổng hợp](../04_Danh_muc_va_Phu_luc.md) | Quy tắc Đánh dấu nhóm phiếu trùng lặp đã rà soát ghi «Cán bộ xử lý hồ sơ và Lãnh đạo có thẩm quyền ký»; quy tắc Tham chiếu hồ sơ gốc ghi «Cán bộ và Lãnh đạo được xem chi tiết hồ sơ gốc»; quy tắc Luồng trạng thái hồ sơ giấy ghi «cán bộ tiếp nhận -> kế toán thu phí -> cán bộ giải quyết hồ sơ». | Viết theo «người dùng được phân quyền …» hoặc tên bước; giữ nguyên nội dung nghiệp vụ. |
| 14 | Neo trong SRS Biện pháp bảo đảm | Các tệp dùng `<a id="…"></a>` không có `name`, GitLab bỏ thuộc tính `id` nên link `#neo` hỏng trên web. Một số màn hình chưa có neo: Kiểm tra và xử lý hồ sơ (MH02, MH03), Xem lịch sử, Quản lý yêu cầu và cấp mã số sử dụng CSDL, Tham mưu, Tiếp công dân, Yêu cầu hỗ trợ, Tư liệu VBQPPL, Câu hỏi thường gặp. | Khi sửa mục a, thêm `name` cho neo cũ và thêm neo `<a id="x" name="x"></a>` cho các màn hình chưa có neo. |
| 15 | Mockup giả lập vai trò | `quan_ly_tu_lieu_vbqppl.html`, `quan_ly_cau_hoi_faq.html` có khối chọn vai trò; `quan_ly_yeu_cau_ho_tro.html` đổi nút theo vai trò Lãnh đạo hoặc Chuyên viên. | Giữ giả lập được; nút hiển thị theo quyền của vai trò giả lập, khớp ma trận. |
| 16 | Ký duyệt đề nghị Chỉnh lý thông tin, Hủy và Khôi phục đăng ký: bảng chức năng MH01 | Dòng STT 6 (icon `Ký số` trên dòng) bị hỏng: dòng bắt đầu bằng `${1}popup.` và mất cột STT, tên chức năng, phần đầu mô tả; lỗi có cả trong bản đã commit. | Viết lại dòng STT 6 theo mẫu dòng `Trả lại hồ sơ`, mở MH07 - Popup Ký số hồ sơ với hồ sơ `Chờ ký số`. |

<a id="pqbp-cho-duyet" name="pqbp-cho-duyet"></a>
## 10. Điểm đề xuất chờ duyệt

1. Đơn vị của người dùng là cơ quan (Cục hoặc Trung tâm đăng ký) chứa đơn vị công tác của tài khoản; tài khoản thuộc phòng dùng chung phạm vi của cơ quan (mục 4.1).
2. Người dùng thuộc Cục chỉ xem hồ sơ của các Trung tâm tại `Tra cứu hồ sơ` và `Lọc phiếu trùng lặp`, không thấy tại danh sách xử lý (mục 4.5).
3. Đơn vị của khoản phải thu, khoản phải hoàn là Đơn vị tiếp nhận của hồ sơ giấy (mục 4.3 STT 3).
4. Phạm vi dữ liệu của `Quản lý đối soát thanh toán` (mục 4.3 STT 9).
5. Tư liệu VBQPPL và câu hỏi thường gặp là dữ liệu dùng chung toàn hệ thống hay theo đơn vị người tạo (mục 7.11.2, 7.11.3).
6. Bổ sung nguồn Cấu hình thông tin về người ký cho danh sách người ký của Nhập liệu hồ sơ giấy Yêu cầu cung cấp bản sao và Popup Trình ký của Chỉnh lý (mục 7.2.3 STT 4, mục 7.3 STT 5).
7. Đã chốt: Xem chi tiết hồ sơ dành cho Cán bộ có thanh nút theo nơi mở màn hình, dùng quyền của chức năng nơi mở; bỏ nút `Trả lại` (mục 7.2.7).
8. Quản lý yêu cầu hỗ trợ: mọi người dùng có quyền xem thấy toàn bộ yêu cầu của đơn vị, bộ lọc `Cán bộ xử lý` mặc định `Tất cả` (mục 7.11.1 STT 1).
9. Tiếp công dân: tạo quyền riêng `Xem thông tin người tố cáo được bảo mật`; có làm Phê duyệt khôi phục, Xóa vĩnh viễn không (mục 7.10.2, mục 8).
10. Tham mưu: giữ hay bỏ điều kiện «người được phân công phụ trách hoặc đơn vị chủ trì» khi Cập nhật, Xóa (mục 7.10.1 STT 1.3).
11. Quản lý yêu cầu và cấp mã số sử dụng CSDL: gộp `Cấp mã`, `Tạo bản sao` vào Tạo mới yêu cầu; `Từ chối` là quyền riêng; `Ngưng sử dụng` bỏ khỏi danh sách quyền hay bổ sung nút (mục 7.7).
12. Nhập liệu hồ sơ giấy Yêu cầu cung cấp thông tin có thao tác `Từ chối` hay không (mục 7.2.2 STT 5).
13. Bộ 07 vai trò mẫu tại mục 3, trong đó `KT` dùng chung cho cán bộ thu phí của Trung tâm và kế toán của Cục.
