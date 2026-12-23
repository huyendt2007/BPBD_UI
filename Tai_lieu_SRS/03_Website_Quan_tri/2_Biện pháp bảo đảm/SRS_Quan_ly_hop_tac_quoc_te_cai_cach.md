### 4.3.2.35. UC249_UC250 - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp

#### 4.3.2.35.1. Mục đích

\- Cho phép cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước ghi nhận và theo dõi các công việc phối hợp về hợp tác quốc tế, cải cách hành chính và cải cách tư pháp trong lĩnh vực đăng ký biện pháp bảo đảm. Mỗi công việc là một hồ sơ, ví dụ một hội thảo quốc tế, một đoàn ra, một đợt rà soát thủ tục hành chính hoặc một nhiệm vụ cải cách tư pháp.

\- Chức năng gồm 02 Use case, là menu `Biện pháp bảo đảm > Quản lý nghiệp vụ chuyên ngành > Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp` trên Website Quản trị (FeatureMap WebAdmin-087):

| Use case | Nội dung theo Thiết kế cơ sở | Màn hình |
| :--- | :--- | :--- |
| UC249 - Nhập thông tin phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ | Nhập mới thông tin, đính kèm tệp, cập nhật thông tin | MH02, MH03, chức năng `Xóa` của MH01 |
| UC250 - Tra cứu thông tin phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký BPBĐ | Hiển thị theo giá trị mặc định, tra cứu theo tham số, kết xuất kết quả ra tệp | MH01, MH03 |

\- Dữ liệu của chức năng là nguồn của [MH07 - Báo cáo kết quả công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-mh07). Tên nhóm công việc, loại hoạt động, trạng thái và các trường ngày của chức năng này giống bảng trạng thái của báo cáo đó.

\- Các màn hình:

+ [MH01 - Màn hình Danh sách tra cứu công việc - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-mh01).
+ [MH02 - Màn hình Thêm mới, cập nhật công việc - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-mh02).
+ [MH03 - Màn hình Xem chi tiết công việc - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-mh03).

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu).

\- Tác nhân chính: Cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm. Cán bộ được xem, tra cứu, kết xuất, thêm mới, cập nhật và xóa công việc.

\- Lãnh đạo Cục, Lãnh đạo đơn vị chỉ được xem, tra cứu và kết xuất. Với các tác nhân này, màn hình không hiển thị nút `Thêm mới`, cột `Thao tác` và nút `Cập nhật`.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền truy cập menu `Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp`.

*c. Quy tắc chung*

<a id="htqt-qt01"></a>
1. **Phạm vi dữ liệu:** Người dùng thuộc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước xem được mọi công việc của Cục và các Trung tâm Đăng ký giao dịch, tài sản trực thuộc Cục.

<a id="htqt-qt02"></a>
2. **Nhóm công việc và loại hoạt động:** Mỗi công việc thuộc đúng một nhóm công việc và một loại hoạt động của nhóm đó:

| Nhóm công việc | Loại hoạt động | Tiền tố mã hồ sơ |
| :--- | :--- | :--- |
| `Hợp tác quốc tế` | `Hội nghị, hội thảo quốc tế`, `Đoàn ra`, `Đón đoàn vào`, `Dự án hợp tác, tài trợ` | `HTQT` |
| `Cải cách hành chính` | `Rà soát, đơn giản hóa thủ tục hành chính`, `Ứng dụng công nghệ thông tin, chuyển đổi số`, `Kiểm soát thủ tục hành chính` | `CCHC` |
| `Cải cách tư pháp` | `Nhiệm vụ cải cách tư pháp` | `CCTP` |

<a id="htqt-qt03"></a>
3. **Mã hồ sơ:** Hệ thống tự sinh mã khi lưu công việc lần đầu, theo mẫu `<Tiền tố>-<yyyy>-<nnnn>`. Trong đó `<Tiền tố>` theo nhóm công việc ở bảng trên, `<yyyy>` là năm của `Ngày bắt đầu`, `<nnnn>` là số thứ tự tăng dần trong cùng tiền tố và năm, đủ 04 chữ số, ví dụ `HTQT-2026-0029`. Mã không đổi khi người dùng cập nhật công việc, kể cả khi đổi nhóm công việc hoặc `Ngày bắt đầu`.

<a id="htqt-qt04"></a>
4. **Trạng thái:** Công việc có 04 trạng thái, người dùng tự chọn tại trường `Trạng thái` của MH02:
   - `Chưa thực hiện`: công việc đã có kế hoạch nhưng chưa bắt đầu.
   - `Đang thực hiện`: công việc đã bắt đầu, chưa xong.
   - `Đã hoàn thành`: công việc đã xong. Người dùng phải nhập `Ngày hoàn thành` và `Kết quả thực hiện`.
   - `Hủy`: công việc không tiếp tục thực hiện. Người dùng phải nhập `Lý do hủy`. Công việc ở trạng thái này không được cập nhật hoặc xóa, và không được tính vào báo cáo kết quả công tác.
   - Khi thêm mới, người dùng chỉ chọn được `Chưa thực hiện`, `Đang thực hiện` hoặc `Đã hoàn thành`. Trạng thái `Đã hoàn thành` dùng khi cán bộ nhập bù một công việc đã xong.
   - Người dùng được chuyển trạng thái theo mọi hướng giữa 03 trạng thái đầu, ví dụ mở lại công việc `Đã hoàn thành` về `Đang thực hiện` khi phát sinh việc phải làm tiếp. Khi chuyển khỏi `Đã hoàn thành`, Hệ thống xóa `Ngày hoàn thành` đã lưu.

<a id="htqt-qt05"></a>
5. **Tình hình thời hạn:** Hệ thống tự tính tình hình thời hạn của công việc tại ngày hiện tại, không lưu:
   - `Quá hạn`: công việc chưa hoàn thành (trạng thái `Chưa thực hiện` hoặc `Đang thực hiện`) có `Hạn hoàn thành` trước ngày hiện tại; hoặc công việc `Đã hoàn thành` có `Ngày hoàn thành` sau `Hạn hoàn thành`.
   - `Trong hạn`: các công việc còn lại, trừ công việc `Hủy`.
   - Công việc `Hủy` không có tình hình thời hạn.
   - Ví dụ: ngày hiện tại là 18/12/2026. Công việc `Đang thực hiện` có hạn 11/12/2026 là `Quá hạn`, cột `Hạn hoàn thành` của MH01 ghi thêm dòng đỏ `Quá hạn 7 ngày`.

<a id="htqt-qt06"></a>
6. **Định dạng hiển thị:** Ngày hiển thị `dd/mm/yyyy`, thời điểm hiển thị `dd/mm/yyyy hh:mm`. Kinh phí là số nguyên, đơn vị triệu đồng, phân cách hàng nghìn bằng dấu chấm, ví dụ `1.250`. Trường không có giá trị hiển thị `--`.

<a id="htqt-qt07"></a>
7. **Tài liệu đính kèm:** Mỗi công việc có nhiều tệp đính kèm. Tệp có định dạng `pdf`, `doc`, `docx`, `xls`, `xlsx`, `jpg` hoặc `png`, dung lượng tối đa 50 MB mỗi tệp. Tệp sai định dạng hoặc quá dung lượng thì Hệ thống báo lỗi dạng Toast `"Tệp "<tên tệp>" không đúng định dạng cho phép (pdf, doc, docx, xls, xlsx, jpg, png)."` hoặc `"Tệp "<tên tệp>" vượt quá dung lượng 50 MB."` và không thêm tệp đó.

<a id="htqt-qt08"></a>
8. **Lưu vết:** Hệ thống lưu người tạo, thời điểm tạo, người cập nhật gần nhất và thời điểm cập nhật gần nhất của mỗi công việc, hiển thị tại khối `Thông tin hệ thống` của MH03.

---

<a id="htqt-mh01"></a>
#### 4.3.2.35.2. MH01 - Màn hình Danh sách tra cứu công việc

##### 4.3.2.35.2.1. Màn hình

![MH01 - Màn hình Danh sách tra cứu công việc](images/HTQT_MH01_Danh_sach_tra_cuu.png)

<a id="htqt-mh01-mo-ta"></a>
##### 4.3.2.35.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp` | Control UI: Page Header.<br>- Vị trí: dải nền xanh đậm chuyển xanh nhạt ở đầu trang, tên màn hình chữ trắng in đậm.<br>- Dòng dưới tiêu đề, chữ nhỏ hơn: `Nhập và tra cứu thông tin phối hợp công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp trong lĩnh vực đăng ký biện pháp bảo đảm.` |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Các trường xếp trên một lưới 04 cột rộng bằng nhau. Hàng 1: `Từ khóa`, `Nhóm công việc`, `Loại hoạt động`, `Trạng thái`. Hàng 2: `Đơn vị chủ trì`, `Tình hình thời hạn`, `Ngày bắt đầu từ ngày`, `Ngày bắt đầu đến ngày`.<br>- Hàng nút ở dưới cùng, bên phải: `Xóa bộ lọc`, `Tìm kiếm`. |
| Từ khóa | String(255) | Không | Để trống | Control UI: Input text.<br>- Placeholder: `Nhập mã hồ sơ hoặc tên công việc...`.<br>- Tìm gần đúng, không phân biệt chữ hoa, chữ thường, trong `Mã hồ sơ` và `Tên công việc`. |
| Nhóm công việc | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và 03 nhóm công việc tại [Quy tắc chung số 2 - Nhóm công việc và loại hoạt động - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt02). |
| Loại hoạt động | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- `Nhóm công việc` là `Tất cả` thì gồm `Tất cả` và mọi loại hoạt động của 03 nhóm. Đã chọn một nhóm thì chỉ gồm `Tất cả` và các loại hoạt động của nhóm đó.<br>- Khi người dùng đổi `Nhóm công việc`, trường này về `Tất cả`. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Chưa thực hiện`<br>+ `Đang thực hiện`<br>+ `Đã hoàn thành`<br>+ `Hủy` |
| Đơn vị chủ trì | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các đơn vị đang hoạt động của Cục lấy từ chức năng Quản lý cơ cấu tổ chức, ví dụ `Văn phòng Cục`, `Trung tâm Đăng ký giao dịch, tài sản tại Hà Nội`. |
| Tình hình thời hạn | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trong hạn`<br>+ `Quá hạn`<br>- Theo [Quy tắc chung số 5 - Tình hình thời hạn - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt05). Chọn `Trong hạn` hoặc `Quá hạn` thì kết quả không có công việc `Hủy`. |
| Ngày bắt đầu từ ngày | Date | Không | Ngày 01/01 của năm hiện tại | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`, có biểu tượng lịch, cho phép gõ tay.<br>- Lọc công việc có `Ngày bắt đầu` từ ngày này trở đi. |
| Ngày bắt đầu đến ngày | Date | Không | Ngày 31/12 của năm hiện tại | Control UI: Datepicker.<br>- Giống trường `Ngày bắt đầu từ ngày`. Lọc công việc có `Ngày bắt đầu` tới hết ngày này. Được chọn ngày sau ngày hiện tại, vì công việc có thể đã lên kế hoạch cho thời gian tới. |
| **II. Khối Danh sách** | - | - | - | Control UI: Section.<br>- Thanh trên lưới: bên trái là dòng `Tìm thấy <n> công việc`; bên phải là nút `Kết xuất Excel` và nút `Thêm mới`. |
| Lưới danh sách | Data grid | - | - | Control UI: Data grid.<br>- Mỗi dòng là một công việc. Mặc định sắp xếp theo `Ngày bắt đầu` giảm dần, cùng ngày thì theo `Mã hồ sơ` giảm dần.<br>- Người dùng click tiêu đề cột có biểu tượng sắp xếp (`Mã hồ sơ`, `Ngày bắt đầu`, `Hạn hoàn thành`) để sắp xếp tăng dần, click lần nữa để sắp xếp giảm dần.<br>- Rê chuột lên dòng thì con trỏ thành bàn tay; click dòng (trừ cột `Thao tác`) để mở MH03. |
| STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label. Số thứ tự liên tục qua các trang. |
| Mã hồ sơ | String(50) | - | Hệ thống tự sinh | Control UI: Label. In đậm, không xuống dòng. |
| Tên công việc | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng trên là `Tên công việc`, in đậm.<br>- Dòng dưới chữ xám nhỏ ghi `Phối hợp: <Cơ quan, tổ chức phối hợp>`; không có giá trị thì không hiển thị dòng dưới. |
| Nhóm công việc | String(100) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng trên là `Nhóm công việc`, dòng dưới chữ xám nhỏ là `Loại hoạt động`. |
| Đơn vị chủ trì | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng trên là `Đơn vị chủ trì`, dòng dưới chữ xám nhỏ là `Cán bộ phụ trách`. |
| Ngày bắt đầu | Date | - | Hệ thống tự sinh | Control UI: Label. |
| Hạn hoàn thành | Date | - | Hệ thống tự sinh | Control UI: Label.<br>- Công việc `Chưa thực hiện` hoặc `Đang thực hiện` đã quá hạn thì có thêm dòng chữ đỏ đậm `Quá hạn <n> ngày`, với `<n>` là số ngày từ `Hạn hoàn thành` tới ngày hiện tại. |
| Trạng thái | String(50) | - | Hệ thống tự sinh | Control UI: Badge.<br>- Màu: `Chưa thực hiện` xám, `Đang thực hiện` xanh dương, `Đã hoàn thành` xanh lá, `Hủy` đỏ.<br>- Công việc `Đã hoàn thành` có thêm dòng chữ xám nhỏ `Ngày hoàn thành <dd/mm/yyyy>`, kèm `(quá hạn)` khi hoàn thành sau hạn. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>- Các nút: `Cập nhật` (biểu tượng bút), `Xóa` (biểu tượng thùng rác).<br>- Nút không dùng được thì mờ đi, rê chuột hiện lý do, theo bảng «Chức năng trên màn hình».<br>- Chỉ hiển thị với cán bộ nghiệp vụ, theo mục *a. Phân quyền*. |
| Thanh phân trang | - | - | 10 dòng mỗi trang | Control UI: Pagination.<br>- Vị trí: dưới lưới.<br>- Bên trái: dòng `Hiển thị từ <a> đến <b> trong tổng số <n> bản ghi`.<br>- Bên phải: ô chọn số bản ghi mỗi trang gồm `10`, `20`, `50`, `100`, kèm chữ `bản ghi/trang`, rồi các nút `«` (trang đầu), `‹` (trang trước), các nút số trang, `›` (trang sau), `»` (trang cuối). Nút trang đang xem nền xanh đậm, chữ trắng.<br>- Nút `«`, `‹` ở trạng thái Disabled khi đang ở trang 1. Nút `›`, `»` ở trạng thái Disabled khi đang ở trang cuối.<br>- Không có bản ghi thỏa bộ lọc thì không hiển thị thanh phân trang. |

<a id="htqt-mh01-chuc-nang"></a>
##### 4.3.2.35.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Khi người dùng click menu, Hệ thống đặt bộ lọc theo giá trị mặc định và hiển thị các công việc có `Ngày bắt đầu` trong năm hiện tại, sắp xếp theo mặc định của lưới. |
| 2 | Tìm kiếm | Button | Nút chính, có biểu tượng kính lúp. Người dùng cũng có thể gõ phím `Enter` khi con trỏ đang ở một ô nhập của khối bộ lọc.<br>**TH1 - Ngày sai định dạng:** ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật. Hệ thống hiển thị `"Ngày không hợp lệ (dd/mm/yyyy)"` dạng Inline dưới ô đó. Không cập nhật lưới.<br>**TH2 - Khoảng ngày không hợp lệ:** cả hai ô ngày có giá trị và `Ngày bắt đầu từ ngày` sau `Ngày bắt đầu đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Ngày bắt đầu từ ngày`. Không cập nhật lưới.<br>**TH3 - Không có dữ liệu trả về:** lưới hiển thị một dòng căn giữa [MSG-INF-SYS-001]; Hệ thống hiển thị thêm [MSG-INF-SYS-001] dạng Toast cảnh báo. Dòng trên lưới ghi `Tìm thấy 0 công việc`.<br>**TH Hợp lệ:** Hệ thống bỏ lỗi Inline của các ô ngày, lọc công việc thỏa đồng thời mọi trường lọc có giá trị, sắp xếp theo mặc định, lưới về trang 1 và cập nhật dòng `Tìm thấy <n> công việc`. |
| 3 | Xóa bộ lọc | Button | Nút phụ, có biểu tượng phễu gạch chéo. Hệ thống đặt mọi trường lọc về giá trị mặc định, bỏ lỗi Inline và hiển thị lại danh sách như khi mở màn hình. |
| 4 | Sắp xếp và phân trang | Link, Combobox | Người dùng click tiêu đề cột có biểu tượng sắp xếp, đổi số bản ghi mỗi trang hoặc click nút trang. Hệ thống vẽ lại lưới; khi đổi số bản ghi mỗi trang, lưới về trang 1. |
| 5 | Xem chi tiết | Click dòng | Người dùng click một dòng của lưới, trừ vùng cột `Thao tác`. Hệ thống mở [MH03 - Màn hình Xem chi tiết công việc - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-mh03) của công việc đó. |
| 6 | Kết xuất Excel | Button | Nút viền xanh lá, có biểu tượng tệp Excel, theo [BR-EXP-040].<br>**TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast, không tạo tệp.<br>**TH Hợp lệ:** Hệ thống tạo tệp Excel gồm dòng tiêu đề `DANH SÁCH QUẢN LÝ HỢP TÁC QUỐC TẾ VÀ CẢI CÁCH HÀNH CHÍNH, TƯ PHÁP` và mọi công việc của kết quả tìm kiếm hiện tại (không phân trang, đúng thứ tự đang sắp xếp). Các cột gồm `STT`, `Mã hồ sơ`, `Tên công việc`, `Nhóm công việc`, `Loại hoạt động`, `Cơ quan, tổ chức phối hợp`, `Đơn vị chủ trì`, `Cán bộ phụ trách`, `Ngày bắt đầu`, `Hạn hoàn thành`, `Trạng thái`, `Ngày hoàn thành`, `Kinh phí thực hiện (triệu đồng)`, `Nguồn kinh phí`, `Kết quả thực hiện`. Tên tệp `DS_Hop_tac_quoc_te_cai_cach_<ddmmyyyy của ngày hiện tại>.xlsx`. Kết xuất xong, Hệ thống hiển thị [MSG-SUC-SYS-005] dạng Toast. |
| 7 | Thêm mới | Button | Nút chính, có biểu tượng dấu cộng, chỉ hiển thị với cán bộ nghiệp vụ. Hệ thống mở [MH02 - Màn hình Thêm mới, cập nhật công việc - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-mh02) ở chế độ thêm mới. |
| 8 | Cập nhật | Icon button | Nút trong cột `Thao tác`.<br>**TH1 - Công việc đã hủy:** công việc có trạng thái `Hủy`. Nút mờ đi, rê chuột hiện `Cập nhật - Hồ sơ đã hủy, không cập nhật được`, click không có tác dụng.<br>**TH Hợp lệ:** Hệ thống mở MH02 ở chế độ cập nhật, điền sẵn thông tin của công việc. |
| 9 | Xóa | Icon button | Nút trong cột `Thao tác`, theo [MSG-CFM-SYS-001].<br>**TH1 - Công việc đã bắt đầu:** công việc có trạng thái khác `Chưa thực hiện`. Nút mờ đi, rê chuột hiện `Xóa - Chỉ xóa được hồ sơ ở trạng thái Chưa thực hiện`, click không có tác dụng.<br>**TH2 - Người dùng hủy thao tác:** Hệ thống hiển thị popup `Xác nhận xóa` với nội dung `"Bạn có chắc chắn muốn xóa bản ghi <Mã hồ sơ> không?"`, hai nút `Hủy bỏ` và `Đồng ý`. Người dùng click `Hủy bỏ`, nút `X` hoặc gõ phím `Esc`. Hệ thống đóng popup, không xóa.<br>**TH Hợp lệ:** người dùng click `Đồng ý`. Hệ thống xóa công việc cùng các tệp đính kèm, đóng popup, tải lại lưới giữ bộ lọc hiện tại và hiển thị [MSG-SUC-SYS-006] dạng Toast. |

---

<a id="htqt-mh02"></a>
#### 4.3.2.35.3. MH02 - Màn hình Thêm mới, cập nhật công việc

##### 4.3.2.35.3.1. Màn hình

![MH02 - Màn hình Thêm mới công việc](images/HTQT_MH02_Them_moi.png)

*Ảnh minh họa chế độ thêm mới.*

![MH02 - Màn hình Cập nhật công việc](images/HTQT_MH02_Cap_nhat.png)

*Ảnh minh họa chế độ cập nhật một công việc `Đã hoàn thành`.*

<a id="htqt-mh02-mo-ta"></a>
##### 4.3.2.35.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Theo chế độ | Control UI: Label.<br>- Chế độ thêm mới: `THÊM MỚI CÔNG VIỆC`, biểu tượng tệp có dấu cộng.<br>- Chế độ cập nhật: `CẬP NHẬT CÔNG VIỆC <Mã hồ sơ>`, biểu tượng bút. |
| **Khối thông tin hệ thống** | - | - | - | Control UI: Section.<br>- Nằm đầu màn hình, nền xám nhạt, viền đứt, Read-only, gồm 04 ô trên một hàng. |
| Mã hồ sơ | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chế độ thêm mới ghi `Tự sinh sau khi lưu`. Cách sinh mã theo [Quy tắc chung số 3 - Mã hồ sơ - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt03). |
| Người tạo | String(255) | - | Hệ thống tự sinh | Control UI: Label. Chế độ thêm mới là họ tên người dùng đang đăng nhập. |
| Thời điểm tạo | Datetime | - | Hệ thống tự sinh | Control UI: Label. Chế độ thêm mới ghi `Tự sinh sau khi lưu`. |
| Trạng thái hiện tại | String(50) | - | Hệ thống tự sinh | Control UI: Badge. Trạng thái đã lưu của công việc; chế độ thêm mới là `Chưa thực hiện`. Màu giống cột `Trạng thái` của MH01. |
| **I. Khối Thông tin công việc** | - | - | - | Control UI: Section. Lưới 03 cột. |
| Tên công việc | String(500) | Có | Để trống | Control UI: Input text.<br>- Chiếm hết hàng. Placeholder: `Nhập tên công việc`.<br>- Kiểm tra bắt buộc theo [BR-VAL-001]. |
| Nhóm công việc | Enum(String(100)) | Có | Để trống | Control UI: Combobox.<br>- Lựa chọn đầu là `-- Chọn nhóm công việc --`, sau đó là 03 nhóm công việc tại [Quy tắc chung số 2 - Nhóm công việc và loại hoạt động - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt02). |
| Loại hoạt động | Enum(String(255)) | Có | Để trống | Control UI: Combobox.<br>- Lựa chọn đầu là `-- Chọn loại hoạt động --`, sau đó là các loại hoạt động của nhóm đang chọn. Chưa chọn nhóm thì chỉ có lựa chọn đầu.<br>- Khi người dùng đổi `Nhóm công việc`, trường này về lựa chọn đầu. |
| Cơ quan, tổ chức phối hợp | String(500) | Không | Để trống | Control UI: Input text.<br>- Placeholder: `Nhập cơ quan, tổ chức phối hợp`.<br>- Cơ quan, tổ chức trong nước hoặc nước ngoài cùng thực hiện công việc, ví dụ `Vụ Hợp tác quốc tế, Bộ Tư pháp`. |
| Nội dung công việc | Text(2000) | Không | Để trống | Control UI: Textarea.<br>- Chiếm hết hàng, cao 03 dòng, có bộ đếm ký tự. Placeholder: `Nhập nội dung công việc`. |
| **II. Khối Phân công và thời hạn** | - | - | - | Control UI: Section. Lưới 03 cột. |
| Đơn vị chủ trì | Enum(String(255)) | Có | Để trống | Control UI: Combobox.<br>- Lựa chọn đầu là `-- Chọn đơn vị --`, sau đó là các đơn vị đang hoạt động của Cục, giống trường cùng tên của MH01. |
| Cán bộ phụ trách | Enum(String(255)) | Có | Để trống | Control UI: Combobox.<br>- Lựa chọn đầu là `-- Chọn cán bộ --`, sau đó là các tài khoản cán bộ đang hoạt động thuộc `Đơn vị chủ trì` đang chọn.<br>- Khi người dùng đổi `Đơn vị chủ trì`, trường này về lựa chọn đầu. |
| Ngày bắt đầu | Date | Có | Để trống | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`, có biểu tượng lịch, cho phép gõ tay. Được chọn ngày sau ngày hiện tại. |
| Hạn hoàn thành | Date | Có | Để trống | Control UI: Datepicker.<br>- Giống trường `Ngày bắt đầu`. Không được trước `Ngày bắt đầu`. |
| **III. Khối Kinh phí** | - | - | - | Control UI: Section. Lưới 03 cột. |
| Kinh phí thực hiện (triệu đồng) | Integer(10) | Không | Để trống | Control UI: Input number.<br>- Placeholder: `Nhập số tiền, đơn vị triệu đồng`.<br>- Chỉ nhận số nguyên không âm. Báo cáo kết quả công tác cộng giá trị này của các công việc đã hoàn thành. |
| Nguồn kinh phí | Enum(String(100)) | Không | Để trống | Control UI: Combobox.<br>Gồm:<br>+ `-- Chọn nguồn kinh phí --`<br>+ `Ngân sách nhà nước`<br>+ `Tài trợ của tổ chức quốc tế`<br>+ `Nguồn khác` |
| **IV. Khối Tiến độ và kết quả** | - | - | - | Control UI: Section. Lưới 03 cột. |
| Trạng thái | Enum(String(50)) | Có | `Chưa thực hiện` | Control UI: Combobox.<br>- Chế độ thêm mới gồm `Chưa thực hiện`, `Đang thực hiện`, `Đã hoàn thành`. Chế độ cập nhật gồm thêm `Hủy`, mặc định là trạng thái đã lưu.<br>- Theo [Quy tắc chung số 4 - Trạng thái - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt04). |
| Ngày hoàn thành | Date | Tùy điều kiện | Ngày hiện tại | Control UI: Datepicker.<br>- Chỉ hiển thị và bắt buộc khi `Trạng thái` là `Đã hoàn thành`. Khi người dùng chọn `Đã hoàn thành` mà ô đang trống, Hệ thống điền sẵn ngày hiện tại.<br>- Không được sau ngày hiện tại và không được trước `Ngày bắt đầu`. |
| Kết quả thực hiện | Text(4000) | Tùy điều kiện | Để trống | Control UI: Textarea.<br>- Chiếm hết hàng, cao 03 dòng, có bộ đếm ký tự. Placeholder: `Nhập kết quả thực hiện`.<br>- Luôn hiển thị. Bắt buộc và có dấu `*` khi `Trạng thái` là `Đã hoàn thành`. |
| Lý do hủy | Text(1000) | Tùy điều kiện | Để trống | Control UI: Textarea.<br>- Chỉ hiển thị và bắt buộc khi `Trạng thái` là `Hủy`. Placeholder: `Nhập lý do hủy`. |
| Ghi chú | Text(1000) | Không | Để trống | Control UI: Textarea. Placeholder: `Nhập ghi chú`. |
| **V. Khối Tài liệu đính kèm** | - | - | - | Control UI: Section. |
| Tài liệu đính kèm | List(File) | Không | Để trống | Control UI: Upload file.<br>- Vùng kéo thả có dòng `Kéo thả tệp vào đây hoặc bấm để chọn tệp` và dòng hướng dẫn `Định dạng: pdf, doc, docx, xls, xlsx, jpg, png. Dung lượng tối đa 50 MB mỗi tệp.`<br>- Mỗi tệp đã chọn hoặc đã lưu hiển thị một dòng gồm biểu tượng loại tệp, tên tệp, dung lượng, liên kết `Xem file` và `Xóa`.<br>- Theo [Quy tắc chung số 7 - Tài liệu đính kèm - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt07). |
| **Thanh nút** | - | - | - | Control UI: Section.<br>- Cố định ở đáy màn hình khi cuộn, nút căn phải: `Hủy bỏ`, `Lưu`. |

<a id="htqt-mh02-chuc-nang"></a>
##### 4.3.2.35.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn nhóm công việc, đơn vị chủ trì | Combobox | Khi người dùng đổi `Nhóm công việc`, Hệ thống nạp lại danh sách `Loại hoạt động` của nhóm mới. Khi người dùng đổi `Đơn vị chủ trì`, Hệ thống nạp lại danh sách `Cán bộ phụ trách` của đơn vị mới. |
| 2 | Chọn trạng thái | Combobox | Khi người dùng đổi `Trạng thái`, Hệ thống hiện hoặc ẩn các trường theo điều kiện ghi ở bảng trên: `Ngày hoàn thành` và dấu `*` của `Kết quả thực hiện` khi chọn `Đã hoàn thành`; `Lý do hủy` khi chọn `Hủy`. Trường bị ẩn không còn thông báo lỗi cũ. |
| 3 | Thêm, xem, xóa tệp | Upload file, Link | Người dùng kéo thả tệp hoặc click vùng kéo thả để chọn tệp. Hệ thống kiểm tra theo [Quy tắc chung số 7 - Tài liệu đính kèm - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt07). Click `Xem file` để mở tệp ở cửa sổ xem trước, click `Xóa` để bỏ tệp khỏi danh sách. Tệp chỉ thực sự được lưu hoặc xóa khi người dùng click `Lưu`. |
| 4 | Lưu | Button | Nút chính, có biểu tượng đĩa mềm.<br>**TH1 - Thiếu trường bắt buộc:** một trường bắt buộc đang hiển thị còn trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới mọi trường trống, viền đỏ và đưa con trỏ tới trường lỗi đầu tiên, theo [BR-VAL-001]. Không lưu.<br>**TH2 - Ngày sai định dạng:** ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật. Hệ thống hiển thị `"Ngày không hợp lệ (dd/mm/yyyy)"` dạng Inline dưới ô đó. Không lưu.<br>**TH3 - Kinh phí không hợp lệ:** `Kinh phí thực hiện (triệu đồng)` không phải số nguyên. Hệ thống hiển thị `"Chỉ được nhập số nguyên."` dạng Inline. Giá trị nhỏ hơn 0 thì hiển thị `"Kinh phí thực hiện không được nhỏ hơn 0."`. Không lưu.<br>**TH4 - Hạn trước ngày bắt đầu:** `Hạn hoàn thành` trước `Ngày bắt đầu`. Hệ thống hiển thị `"Hạn hoàn thành không được nhỏ hơn Ngày bắt đầu."` dạng Inline dưới `Hạn hoàn thành`. Không lưu.<br>**TH5 - Ngày hoàn thành sau ngày hiện tại:** Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới `Ngày hoàn thành`. Không lưu.<br>**TH6 - Ngày hoàn thành trước ngày bắt đầu:** Hệ thống hiển thị `"Ngày hoàn thành không được nhỏ hơn Ngày bắt đầu."` dạng Inline dưới `Ngày hoàn thành`. Không lưu.<br>**TH7 - Đang thực hiện khi chưa tới ngày bắt đầu:** `Trạng thái` là `Đang thực hiện` và `Ngày bắt đầu` sau ngày hiện tại. Hệ thống hiển thị `"Chưa đến Ngày bắt đầu, không chọn được trạng thái Đang thực hiện."` dạng Inline dưới `Trạng thái`. Không lưu.<br>**TH Hợp lệ - Thêm mới:** Hệ thống sinh `Mã hồ sơ`, lưu công việc cùng tệp đính kèm, ghi người tạo và thời điểm tạo, hiển thị `"Thêm mới thành công."` dạng Toast, rồi mở MH03 của công việc vừa lưu.<br>**TH Hợp lệ - Cập nhật:** Hệ thống lưu thay đổi, giữ nguyên `Mã hồ sơ`, ghi người cập nhật và thời điểm cập nhật, hiển thị [MSG-SUC-SYS-002] dạng Toast, rồi mở MH03 của công việc. |
| 5 | Hủy bỏ | Button | Nút phụ, có biểu tượng dấu nhân.<br>**TH1 - Chưa thay đổi gì:** Hệ thống quay lại màn hình trước đó (MH01 hoặc MH03), không hỏi lại.<br>**TH2 - Đã thay đổi dữ liệu:** Hệ thống hiển thị popup `Xác nhận hủy bỏ` với nội dung `"Dữ liệu vừa nhập chưa được lưu. Bạn có chắc chắn muốn hủy bỏ không?"`, hai nút `Hủy bỏ` và `Đồng ý`. Người dùng click `Đồng ý` thì Hệ thống bỏ thay đổi và quay lại màn hình trước đó; click `Hủy bỏ` thì ở lại MH02. |

---

<a id="htqt-mh03"></a>
#### 4.3.2.35.4. MH03 - Màn hình Xem chi tiết công việc

##### 4.3.2.35.4.1. Màn hình

![MH03 - Màn hình Xem chi tiết công việc](images/HTQT_MH03_Xem_chi_tiet.png)

<a id="htqt-mh03-mo-ta"></a>
##### 4.3.2.35.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Mẫu: `Chi tiết công việc <Mã hồ sơ>`. Dòng dưới tiêu đề là `Tên công việc`. |
| Nội dung | - | - | - | Control UI: Section.<br>- Chỉ xem, không sửa. Mỗi ô gồm nhãn chữ xám nhỏ phía trên và giá trị đậm phía dưới, lưới 04 cột. Giá trị trống hiển thị `--`. |
| **I. Khối Thông tin công việc** | - | - | - | Gồm `Mã hồ sơ`, `Nhóm công việc`, `Loại hoạt động`, `Cơ quan, tổ chức phối hợp`; `Tên công việc` và `Nội dung công việc` chiếm hết hàng, giữ xuống dòng như khi nhập. |
| **II. Khối Phân công và thời hạn, kinh phí** | - | - | - | Gồm `Đơn vị chủ trì`, `Cán bộ phụ trách`, `Ngày bắt đầu`, `Hạn hoàn thành`, `Kinh phí thực hiện (triệu đồng)`, `Nguồn kinh phí`. |
| **III. Khối Tiến độ và kết quả** | - | - | - | Gồm `Trạng thái` (Badge, màu giống MH01), `Ngày hoàn thành`, `Tình hình thời hạn`, `Kết quả thực hiện`, `Ghi chú`; công việc `Hủy` có thêm `Lý do hủy`. |
| Tình hình thời hạn | String(50) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Trong hạn` xanh lá, `Quá hạn` đỏ; công việc `Hủy` hiển thị `--`. Theo [Quy tắc chung số 5 - Tình hình thời hạn - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt05). |
| **IV. Khối Tài liệu đính kèm** | - | - | - | Mỗi tệp một dòng gồm biểu tượng loại tệp, tên tệp, dung lượng, liên kết `Xem file` và `Tải file`. Không có tệp thì hiển thị `--`. |
| **V. Khối Thông tin hệ thống** | - | - | - | Gồm `Người tạo`, `Thời điểm tạo`, `Người cập nhật gần nhất`, `Thời điểm cập nhật gần nhất`, theo [Quy tắc chung số 8 - Lưu vết - Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](#htqt-qt08). |
| **Thanh nút** | - | - | - | Control UI: Section.<br>- Cố định ở đáy màn hình khi cuộn, nút căn phải: `Đóng`, `Cập nhật`. Nút `Cập nhật` chỉ hiển thị với cán bộ nghiệp vụ. |

<a id="htqt-mh03-chuc-nang"></a>
##### 4.3.2.35.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem, tải tệp | Link | Người dùng click `Xem file` thì Hệ thống mở tệp ở cửa sổ xem trước; click `Tải file` thì Hệ thống tải tệp về máy. |
| 2 | Đóng | Button | Nút phụ, có biểu tượng dấu nhân. Hệ thống quay lại MH01, giữ bộ lọc và trang đang xem. |
| 3 | Cập nhật | Button | Nút chính, có biểu tượng bút.<br>**TH1 - Công việc đã hủy:** nút bị khóa, rê chuột hiện `Hồ sơ đã hủy, không cập nhật được`.<br>**TH Hợp lệ:** Hệ thống mở MH02 ở chế độ cập nhật. Sau khi lưu hoặc hủy bỏ tại MH02, Hệ thống quay lại MH03. |
