### 4.3.2.36. UC251_UC252 - Quản lý thực hiện theo phân công của lãnh đạo đơn vị

#### 4.3.2.36.1. Mục đích

\- Cho phép cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước ghi nhận và theo dõi các nhiệm vụ khác do lãnh đạo đơn vị giao, ngoài các lĩnh vực đã có chức năng quản lý riêng. Mỗi nhiệm vụ là một hồ sơ, ví dụ chuẩn bị báo cáo phục vụ đoàn giám sát theo văn bản chỉ đạo, hoặc chuẩn bị nội dung làm việc với một cơ quan theo giao việc tại cuộc họp.

\- Chức năng gồm 02 Use case, là menu `Biện pháp bảo đảm > Quản lý nghiệp vụ chuyên ngành > Quản lý thực hiện theo phân công của lãnh đạo đơn vị` trên Website Quản trị (FeatureMap WebAdmin-092):

| Use case | Nội dung theo Thiết kế cơ sở | Màn hình |
| :--- | :--- | :--- |
| UC251 - Nhập thông tin công tác khác theo phân công của lãnh đạo đơn vị | Nhập mới thông tin, đính kèm tệp, cập nhật thông tin | MH02, MH03, chức năng `Xóa` của MH01 |
| UC252 - Tra cứu thông tin công tác khác theo phân công của lãnh đạo đơn vị | Hiển thị theo giá trị mặc định, tra cứu theo tham số, kết xuất kết quả ra tệp | MH01, MH03 |

\- Dữ liệu của chức năng là nguồn của [MH08 - Báo cáo kết quả công tác khác theo phân công của lãnh đạo đơn vị - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-mh08). Tên nguồn giao việc, lãnh đạo giao việc, trạng thái và các trường ngày của chức năng này giống bảng trạng thái của báo cáo đó. `Ngày giao nhiệm vụ` của chức năng này là `Ngày bắt đầu` của báo cáo.

\- Các màn hình:

+ [MH01 - Màn hình Danh sách tra cứu nhiệm vụ - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-mh01).
+ [MH02 - Màn hình Thêm mới, cập nhật nhiệm vụ - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-mh02).
+ [MH03 - Màn hình Xem chi tiết nhiệm vụ - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-mh03).

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu).

\- Tác nhân chính: Cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm. Cán bộ được xem, tra cứu, kết xuất, thêm mới, cập nhật và xóa nhiệm vụ.

\- Lãnh đạo Cục, Lãnh đạo đơn vị chỉ được xem, tra cứu và kết xuất. Với các tác nhân này, màn hình không hiển thị nút `Thêm mới`, cột `Thao tác` và nút `Cập nhật`.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền truy cập menu `Quản lý thực hiện theo phân công của lãnh đạo đơn vị`.

*c. Quy tắc chung*

<a id="ctpc-qt01"></a>
1. **Phạm vi dữ liệu:** Người dùng thuộc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước xem được mọi nhiệm vụ của Cục và các Trung tâm Đăng ký giao dịch, tài sản trực thuộc Cục.

<a id="ctpc-qt02"></a>
2. **Nguồn giao việc và lãnh đạo giao việc:** Mỗi nhiệm vụ có đúng một nguồn giao việc và một lãnh đạo giao việc:

| Nguồn giao việc | Ý nghĩa | Tiền tố mã hồ sơ |
| :--- | :--- | :--- |
| `Giao theo văn bản chỉ đạo` | Lãnh đạo giao việc bằng văn bản, ví dụ phiếu giao việc, công văn chỉ đạo. Người dùng phải nhập số, ký hiệu và ngày của văn bản. | `PC-VB` |
| `Giao tại cuộc họp` | Lãnh đạo giao việc trong cuộc họp, giao ban. | `PC-CH` |
| `Giao trực tiếp` | Lãnh đạo giao việc trực tiếp cho cán bộ, không qua văn bản hoặc cuộc họp. | `PC-TT` |

   - Lãnh đạo giao việc gồm `Cục trưởng` và `Phó Cục trưởng phụ trách`.

<a id="ctpc-qt03"></a>
3. **Mã hồ sơ:** Hệ thống tự sinh mã khi lưu nhiệm vụ lần đầu, theo mẫu `<Tiền tố>-<yyyy>-<nnnn>`. Trong đó `<Tiền tố>` theo nguồn giao việc ở bảng trên, `<yyyy>` là năm của `Ngày giao nhiệm vụ`, `<nnnn>` là số thứ tự tăng dần trong cùng tiền tố và năm, đủ 04 chữ số, ví dụ `PC-VB-2026-0032`. Mã không đổi khi người dùng cập nhật nhiệm vụ, kể cả khi đổi nguồn giao việc hoặc `Ngày giao nhiệm vụ`.

<a id="ctpc-qt04"></a>
4. **Trạng thái:** Nhiệm vụ có 04 trạng thái, người dùng tự chọn tại trường `Trạng thái` của MH02:
   - `Chưa thực hiện`: nhiệm vụ đã được giao nhưng cán bộ chưa bắt đầu làm.
   - `Đang thực hiện`: nhiệm vụ đã bắt đầu, chưa xong.
   - `Đã hoàn thành`: nhiệm vụ đã xong. Người dùng phải nhập `Ngày hoàn thành` và `Kết quả thực hiện`.
   - `Hủy`: lãnh đạo không yêu cầu thực hiện tiếp. Người dùng phải nhập `Lý do hủy`. Nhiệm vụ ở trạng thái này không được cập nhật hoặc xóa, và không được tính vào báo cáo kết quả công tác.
   - Khi thêm mới, người dùng chỉ chọn được `Chưa thực hiện`, `Đang thực hiện` hoặc `Đã hoàn thành`. Trạng thái `Đã hoàn thành` dùng khi cán bộ nhập bù một nhiệm vụ đã xong.
   - Người dùng được chuyển trạng thái theo mọi hướng giữa 03 trạng thái đầu. Khi chuyển khỏi `Đã hoàn thành`, Hệ thống xóa `Ngày hoàn thành` đã lưu.

<a id="ctpc-qt05"></a>
5. **Tình hình thời hạn:** Hệ thống tự tính tình hình thời hạn của nhiệm vụ tại ngày hiện tại, không lưu:
   - `Quá hạn`: nhiệm vụ chưa hoàn thành (trạng thái `Chưa thực hiện` hoặc `Đang thực hiện`) có `Hạn hoàn thành` trước ngày hiện tại; hoặc nhiệm vụ `Đã hoàn thành` có `Ngày hoàn thành` sau `Hạn hoàn thành`.
   - `Trong hạn`: các nhiệm vụ còn lại, trừ nhiệm vụ `Hủy`.
   - Nhiệm vụ `Hủy` không có tình hình thời hạn.
   - Ví dụ: ngày hiện tại là 18/12/2026. Nhiệm vụ `Đang thực hiện` có hạn 11/12/2026 là `Quá hạn`, cột `Hạn hoàn thành` của MH01 ghi thêm dòng đỏ `Quá hạn 7 ngày`.

<a id="ctpc-qt06"></a>
6. **Định dạng hiển thị:** Ngày hiển thị `dd/mm/yyyy`, thời điểm hiển thị `dd/mm/yyyy hh:mm`. Trường không có giá trị hiển thị `--`.

<a id="ctpc-qt07"></a>
7. **Tài liệu đính kèm:** Mỗi nhiệm vụ có nhiều tệp đính kèm, ví dụ văn bản chỉ đạo, sản phẩm của nhiệm vụ. Tệp có định dạng `pdf`, `doc`, `docx`, `xls`, `xlsx`, `jpg` hoặc `png`, dung lượng tối đa 50 MB mỗi tệp. Tệp sai định dạng hoặc quá dung lượng thì Hệ thống báo lỗi dạng Toast `"Tệp "<tên tệp>" không đúng định dạng cho phép (pdf, doc, docx, xls, xlsx, jpg, png)."` hoặc `"Tệp "<tên tệp>" vượt quá dung lượng 50 MB."` và không thêm tệp đó.

<a id="ctpc-qt08"></a>
8. **Lưu vết:** Hệ thống lưu người tạo, thời điểm tạo, người cập nhật gần nhất và thời điểm cập nhật gần nhất của mỗi nhiệm vụ, hiển thị tại khối `Thông tin hệ thống` của MH03.

---

<a id="ctpc-mh01"></a>
#### 4.3.2.36.2. MH01 - Màn hình Danh sách tra cứu nhiệm vụ

##### 4.3.2.36.2.1. Màn hình

![MH01 - Màn hình Danh sách tra cứu nhiệm vụ](images/CTPC_MH01_Danh_sach_tra_cuu.png)

<a id="ctpc-mh01-mo-ta"></a>
##### 4.3.2.36.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý thực hiện theo phân công của lãnh đạo đơn vị` | Control UI: Page Header.<br>- Vị trí: dải nền xanh đậm chuyển xanh nhạt ở đầu trang, tên màn hình chữ trắng in đậm.<br>- Dòng dưới tiêu đề, chữ nhỏ hơn: `Nhập và tra cứu thông tin công tác khác theo phân công của lãnh đạo đơn vị.` |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Các trường xếp trên một lưới 04 cột rộng bằng nhau. Hàng 1: `Từ khóa`, `Nguồn giao việc`, `Lãnh đạo giao việc`, `Trạng thái`. Hàng 2: `Đơn vị thực hiện`, `Tình hình thời hạn`, `Ngày giao nhiệm vụ từ ngày`, `Ngày giao nhiệm vụ đến ngày`.<br>- Hàng nút ở dưới cùng, bên phải: `Xóa bộ lọc`, `Tìm kiếm`. |
| Từ khóa | String(255) | Không | Để trống | Control UI: Input text.<br>- Placeholder: `Nhập mã hồ sơ hoặc tên nhiệm vụ...`.<br>- Tìm gần đúng, không phân biệt chữ hoa, chữ thường, trong `Mã hồ sơ` và `Tên nhiệm vụ`. |
| Nguồn giao việc | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và 03 nguồn giao việc tại [Quy tắc chung số 2 - Nguồn giao việc và lãnh đạo giao việc - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt02). |
| Lãnh đạo giao việc | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Cục trưởng`<br>+ `Phó Cục trưởng phụ trách` |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Chưa thực hiện`<br>+ `Đang thực hiện`<br>+ `Đã hoàn thành`<br>+ `Hủy` |
| Đơn vị thực hiện | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các đơn vị đang hoạt động của Cục lấy từ chức năng Quản lý cơ cấu tổ chức, ví dụ `Văn phòng Cục`, `Trung tâm Đăng ký giao dịch, tài sản tại Hà Nội`. |
| Tình hình thời hạn | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trong hạn`<br>+ `Quá hạn`<br>- Theo [Quy tắc chung số 5 - Tình hình thời hạn - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt05). Chọn `Trong hạn` hoặc `Quá hạn` thì kết quả không có nhiệm vụ `Hủy`. |
| Ngày giao nhiệm vụ từ ngày | Date | Không | Ngày 01/01 của năm hiện tại | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`, có biểu tượng lịch, cho phép gõ tay.<br>- Lọc nhiệm vụ có `Ngày giao nhiệm vụ` từ ngày này trở đi. |
| Ngày giao nhiệm vụ đến ngày | Date | Không | Ngày 31/12 của năm hiện tại | Control UI: Datepicker.<br>- Giống trường `Ngày giao nhiệm vụ từ ngày`. Lọc nhiệm vụ có `Ngày giao nhiệm vụ` tới hết ngày này. |
| **II. Khối Danh sách** | - | - | - | Control UI: Section.<br>- Thanh trên lưới: bên trái là dòng `Tìm thấy <n> nhiệm vụ`; bên phải là nút `Kết xuất Excel` và nút `Thêm mới`. |
| Lưới danh sách | Data grid | - | - | Control UI: Data grid.<br>- Mỗi dòng là một nhiệm vụ. Mặc định sắp xếp theo `Ngày giao nhiệm vụ` giảm dần, cùng ngày thì theo `Mã hồ sơ` giảm dần.<br>- Người dùng click tiêu đề cột có biểu tượng sắp xếp (`Mã hồ sơ`, `Ngày giao nhiệm vụ`, `Hạn hoàn thành`) để sắp xếp tăng dần, click lần nữa để sắp xếp giảm dần.<br>- Rê chuột lên dòng thì con trỏ thành bàn tay; click dòng (trừ cột `Thao tác`) để mở MH03. |
| STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label. Số thứ tự liên tục qua các trang. |
| Mã hồ sơ | String(50) | - | Hệ thống tự sinh | Control UI: Label. In đậm, không xuống dòng. |
| Tên nhiệm vụ | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng trên là `Tên nhiệm vụ`, in đậm.<br>- Nhiệm vụ `Giao theo văn bản chỉ đạo` có thêm dòng chữ xám nhỏ `Văn bản số <Số, ký hiệu> ngày <Ngày văn bản chỉ đạo>`. |
| Nguồn giao việc | String(100) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng trên là `Nguồn giao việc`, dòng dưới chữ xám nhỏ là `Lãnh đạo giao việc`. |
| Đơn vị thực hiện | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng trên là `Đơn vị thực hiện`, dòng dưới chữ xám nhỏ là `Cán bộ phụ trách`. |
| Ngày giao nhiệm vụ | Date | - | Hệ thống tự sinh | Control UI: Label. |
| Hạn hoàn thành | Date | - | Hệ thống tự sinh | Control UI: Label.<br>- Nhiệm vụ `Chưa thực hiện` hoặc `Đang thực hiện` đã quá hạn thì có thêm dòng chữ đỏ đậm `Quá hạn <n> ngày`, với `<n>` là số ngày từ `Hạn hoàn thành` tới ngày hiện tại. |
| Trạng thái | String(50) | - | Hệ thống tự sinh | Control UI: Badge.<br>- Màu: `Chưa thực hiện` xám, `Đang thực hiện` xanh dương, `Đã hoàn thành` xanh lá, `Hủy` đỏ.<br>- Nhiệm vụ `Đã hoàn thành` có thêm dòng chữ xám nhỏ `Ngày hoàn thành <dd/mm/yyyy>`, kèm `(quá hạn)` khi hoàn thành sau hạn. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>- Các nút: `Cập nhật` (biểu tượng bút), `Xóa` (biểu tượng thùng rác).<br>- Nút không dùng được thì mờ đi, rê chuột hiện lý do, theo bảng «Chức năng trên màn hình».<br>- Chỉ hiển thị với cán bộ nghiệp vụ, theo mục *a. Phân quyền*. |
| Thanh phân trang | - | - | 10 dòng mỗi trang | Control UI: Pagination.<br>- Vị trí: dưới lưới.<br>- Bên trái: dòng `Hiển thị từ <a> đến <b> trong tổng số <n> bản ghi`.<br>- Bên phải: ô chọn số bản ghi mỗi trang gồm `10`, `20`, `50`, `100`, kèm chữ `bản ghi/trang`, rồi các nút `«` (trang đầu), `‹` (trang trước), các nút số trang, `›` (trang sau), `»` (trang cuối). Nút trang đang xem nền xanh đậm, chữ trắng.<br>- Nút `«`, `‹` ở trạng thái Disabled khi đang ở trang 1. Nút `›`, `»` ở trạng thái Disabled khi đang ở trang cuối.<br>- Không có bản ghi thỏa bộ lọc thì không hiển thị thanh phân trang. |

<a id="ctpc-mh01-chuc-nang"></a>
##### 4.3.2.36.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Khi người dùng click menu, Hệ thống đặt bộ lọc theo giá trị mặc định và hiển thị các nhiệm vụ có `Ngày giao nhiệm vụ` trong năm hiện tại, sắp xếp theo mặc định của lưới. |
| 2 | Tìm kiếm | Button | Nút chính, có biểu tượng kính lúp. Người dùng cũng có thể gõ phím `Enter` khi con trỏ đang ở một ô nhập của khối bộ lọc.<br>**TH1 - Ngày sai định dạng:** ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật. Hệ thống hiển thị `"Ngày không hợp lệ (dd/mm/yyyy)"` dạng Inline dưới ô đó. Không cập nhật lưới.<br>**TH2 - Khoảng ngày không hợp lệ:** cả hai ô ngày có giá trị và `Ngày giao nhiệm vụ từ ngày` sau `Ngày giao nhiệm vụ đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Ngày giao nhiệm vụ từ ngày`. Không cập nhật lưới.<br>**TH3 - Không có dữ liệu trả về:** lưới hiển thị một dòng căn giữa [MSG-INF-SYS-001]; Hệ thống hiển thị thêm [MSG-INF-SYS-001] dạng Toast cảnh báo. Dòng trên lưới ghi `Tìm thấy 0 nhiệm vụ`.<br>**TH Hợp lệ:** Hệ thống bỏ lỗi Inline của các ô ngày, lọc nhiệm vụ thỏa đồng thời mọi trường lọc có giá trị, sắp xếp theo mặc định, lưới về trang 1 và cập nhật dòng `Tìm thấy <n> nhiệm vụ`. |
| 3 | Xóa bộ lọc | Button | Nút phụ, có biểu tượng phễu gạch chéo. Hệ thống đặt mọi trường lọc về giá trị mặc định, bỏ lỗi Inline và hiển thị lại danh sách như khi mở màn hình. |
| 4 | Sắp xếp và phân trang | Link, Combobox | Người dùng click tiêu đề cột có biểu tượng sắp xếp, đổi số bản ghi mỗi trang hoặc click nút trang. Hệ thống vẽ lại lưới; khi đổi số bản ghi mỗi trang, lưới về trang 1. |
| 5 | Xem chi tiết | Click dòng | Người dùng click một dòng của lưới, trừ vùng cột `Thao tác`. Hệ thống mở [MH03 - Màn hình Xem chi tiết nhiệm vụ - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-mh03) của nhiệm vụ đó. |
| 6 | Kết xuất Excel | Button | Nút viền xanh lá, có biểu tượng tệp Excel, theo [BR-EXP-040].<br>**TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast, không tạo tệp.<br>**TH Hợp lệ:** Hệ thống tạo tệp Excel gồm dòng tiêu đề `DANH SÁCH QUẢN LÝ THỰC HIỆN THEO PHÂN CÔNG CỦA LÃNH ĐẠO ĐƠN VỊ` và mọi nhiệm vụ của kết quả tìm kiếm hiện tại (không phân trang, đúng thứ tự đang sắp xếp). Các cột gồm `STT`, `Mã hồ sơ`, `Tên nhiệm vụ`, `Nguồn giao việc`, `Lãnh đạo giao việc`, `Số, ký hiệu văn bản chỉ đạo`, `Ngày văn bản chỉ đạo`, `Đơn vị thực hiện`, `Cán bộ phụ trách`, `Ngày giao nhiệm vụ`, `Hạn hoàn thành`, `Trạng thái`, `Ngày hoàn thành`, `Kết quả thực hiện`. Tên tệp `DS_Cong_tac_khac_phan_cong_<ddmmyyyy của ngày hiện tại>.xlsx`. Kết xuất xong, Hệ thống hiển thị [MSG-SUC-SYS-005] dạng Toast. |
| 7 | Thêm mới | Button | Nút chính, có biểu tượng dấu cộng, chỉ hiển thị với cán bộ nghiệp vụ. Hệ thống mở [MH02 - Màn hình Thêm mới, cập nhật nhiệm vụ - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-mh02) ở chế độ thêm mới. |
| 8 | Cập nhật | Icon button | Nút trong cột `Thao tác`.<br>**TH1 - Nhiệm vụ đã hủy:** nhiệm vụ có trạng thái `Hủy`. Nút mờ đi, rê chuột hiện `Cập nhật - Hồ sơ đã hủy, không cập nhật được`, click không có tác dụng.<br>**TH Hợp lệ:** Hệ thống mở MH02 ở chế độ cập nhật, điền sẵn thông tin của nhiệm vụ. |
| 9 | Xóa | Icon button | Nút trong cột `Thao tác`, theo [MSG-CFM-SYS-001].<br>**TH1 - Nhiệm vụ đã bắt đầu:** nhiệm vụ có trạng thái khác `Chưa thực hiện`. Nút mờ đi, rê chuột hiện `Xóa - Chỉ xóa được hồ sơ ở trạng thái Chưa thực hiện`, click không có tác dụng.<br>**TH2 - Người dùng hủy thao tác:** Hệ thống hiển thị popup `Xác nhận xóa` với nội dung `"Bạn có chắc chắn muốn xóa bản ghi <Mã hồ sơ> không?"`, hai nút `Hủy bỏ` và `Đồng ý`. Người dùng click `Hủy bỏ`, nút `X` hoặc gõ phím `Esc`. Hệ thống đóng popup, không xóa.<br>**TH Hợp lệ:** người dùng click `Đồng ý`. Hệ thống xóa nhiệm vụ cùng các tệp đính kèm, đóng popup, tải lại lưới giữ bộ lọc hiện tại và hiển thị [MSG-SUC-SYS-006] dạng Toast. |

---

<a id="ctpc-mh02"></a>
#### 4.3.2.36.3. MH02 - Màn hình Thêm mới, cập nhật nhiệm vụ

##### 4.3.2.36.3.1. Màn hình

![MH02 - Màn hình Thêm mới nhiệm vụ](images/CTPC_MH02_Them_moi.png)

*Ảnh minh họa chế độ thêm mới.*

![MH02 - Màn hình Cập nhật nhiệm vụ](images/CTPC_MH02_Cap_nhat.png)

*Ảnh minh họa chế độ cập nhật một nhiệm vụ `Đã hoàn thành`.*

<a id="ctpc-mh02-mo-ta"></a>
##### 4.3.2.36.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Theo chế độ | Control UI: Label.<br>- Chế độ thêm mới: `THÊM MỚI NHIỆM VỤ`, biểu tượng tệp có dấu cộng.<br>- Chế độ cập nhật: `CẬP NHẬT NHIỆM VỤ <Mã hồ sơ>`, biểu tượng bút. |
| **Khối thông tin hệ thống** | - | - | - | Control UI: Section.<br>- Nằm đầu màn hình, nền xám nhạt, viền đứt, Read-only, gồm 04 ô trên một hàng. |
| Mã hồ sơ | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chế độ thêm mới ghi `Tự sinh sau khi lưu`. Cách sinh mã theo [Quy tắc chung số 3 - Mã hồ sơ - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt03). |
| Người tạo | String(255) | - | Hệ thống tự sinh | Control UI: Label. Chế độ thêm mới là họ tên người dùng đang đăng nhập. |
| Thời điểm tạo | Datetime | - | Hệ thống tự sinh | Control UI: Label. Chế độ thêm mới ghi `Tự sinh sau khi lưu`. |
| Trạng thái hiện tại | String(50) | - | Hệ thống tự sinh | Control UI: Badge. Trạng thái đã lưu của nhiệm vụ; chế độ thêm mới là `Chưa thực hiện`. Màu giống cột `Trạng thái` của MH01. |
| **I. Khối Thông tin nhiệm vụ** | - | - | - | Control UI: Section. Lưới 03 cột. |
| Tên nhiệm vụ | String(500) | Có | Để trống | Control UI: Input text.<br>- Chiếm hết hàng. Placeholder: `Nhập tên nhiệm vụ`.<br>- Kiểm tra bắt buộc theo [BR-VAL-001]. |
| Nguồn giao việc | Enum(String(100)) | Có | Để trống | Control UI: Combobox.<br>- Lựa chọn đầu là `-- Chọn nguồn giao việc --`, sau đó là 03 nguồn giao việc tại [Quy tắc chung số 2 - Nguồn giao việc và lãnh đạo giao việc - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt02). |
| Lãnh đạo giao việc | Enum(String(100)) | Có | Để trống | Control UI: Combobox.<br>- Lựa chọn đầu là `-- Chọn lãnh đạo giao việc --`, sau đó là `Cục trưởng`, `Phó Cục trưởng phụ trách`. |
| Số, ký hiệu văn bản chỉ đạo | String(50) | Tùy điều kiện | Để trống | Control UI: Input text.<br>- Chỉ hiển thị và bắt buộc khi `Nguồn giao việc` là `Giao theo văn bản chỉ đạo`. Placeholder: `Nhập số, ký hiệu văn bản`. |
| Ngày văn bản chỉ đạo | Date | Tùy điều kiện | Để trống | Control UI: Datepicker.<br>- Chỉ hiển thị và bắt buộc khi `Nguồn giao việc` là `Giao theo văn bản chỉ đạo`. Định dạng `dd/mm/yyyy`.<br>- Không được sau `Ngày giao nhiệm vụ`. |
| Nội dung nhiệm vụ | Text(2000) | Có | Để trống | Control UI: Textarea.<br>- Chiếm hết hàng, cao 03 dòng, có bộ đếm ký tự. Placeholder: `Nhập nội dung nhiệm vụ`.<br>- Ghi rõ yêu cầu của lãnh đạo, ví dụ sản phẩm phải nộp. |
| **II. Khối Phân công và thời hạn** | - | - | - | Control UI: Section. Lưới 03 cột. |
| Đơn vị thực hiện | Enum(String(255)) | Có | Để trống | Control UI: Combobox.<br>- Lựa chọn đầu là `-- Chọn đơn vị --`, sau đó là các đơn vị đang hoạt động của Cục, giống trường cùng tên của MH01. |
| Cán bộ phụ trách | Enum(String(255)) | Có | Để trống | Control UI: Combobox.<br>- Lựa chọn đầu là `-- Chọn cán bộ --`, sau đó là các tài khoản cán bộ đang hoạt động thuộc `Đơn vị thực hiện` đang chọn.<br>- Khi người dùng đổi `Đơn vị thực hiện`, trường này về lựa chọn đầu. |
| Ngày giao nhiệm vụ | Date | Có | Để trống | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`, có biểu tượng lịch, cho phép gõ tay. Không được sau ngày hiện tại. |
| Hạn hoàn thành | Date | Có | Để trống | Control UI: Datepicker.<br>- Giống trường `Ngày giao nhiệm vụ` nhưng được chọn ngày sau ngày hiện tại. Không được trước `Ngày giao nhiệm vụ`. |
| **III. Khối Tiến độ và kết quả** | - | - | - | Control UI: Section. Lưới 03 cột. |
| Trạng thái | Enum(String(50)) | Có | `Chưa thực hiện` | Control UI: Combobox.<br>- Chế độ thêm mới gồm `Chưa thực hiện`, `Đang thực hiện`, `Đã hoàn thành`. Chế độ cập nhật gồm thêm `Hủy`, mặc định là trạng thái đã lưu.<br>- Theo [Quy tắc chung số 4 - Trạng thái - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt04). |
| Ngày hoàn thành | Date | Tùy điều kiện | Ngày hiện tại | Control UI: Datepicker.<br>- Chỉ hiển thị và bắt buộc khi `Trạng thái` là `Đã hoàn thành`. Khi người dùng chọn `Đã hoàn thành` mà ô đang trống, Hệ thống điền sẵn ngày hiện tại.<br>- Không được sau ngày hiện tại và không được trước `Ngày giao nhiệm vụ`. |
| Kết quả thực hiện | Text(4000) | Tùy điều kiện | Để trống | Control UI: Textarea.<br>- Chiếm hết hàng, cao 03 dòng, có bộ đếm ký tự. Placeholder: `Nhập kết quả thực hiện`.<br>- Luôn hiển thị. Bắt buộc và có dấu `*` khi `Trạng thái` là `Đã hoàn thành`. |
| Lý do hủy | Text(1000) | Tùy điều kiện | Để trống | Control UI: Textarea.<br>- Chỉ hiển thị và bắt buộc khi `Trạng thái` là `Hủy`. Placeholder: `Nhập lý do hủy`. |
| Ghi chú | Text(1000) | Không | Để trống | Control UI: Textarea. Placeholder: `Nhập ghi chú`. |
| **IV. Khối Tài liệu đính kèm** | - | - | - | Control UI: Section. |
| Tài liệu đính kèm | List(File) | Không | Để trống | Control UI: Upload file.<br>- Vùng kéo thả có dòng `Kéo thả tệp vào đây hoặc bấm để chọn tệp` và dòng hướng dẫn `Định dạng: pdf, doc, docx, xls, xlsx, jpg, png. Dung lượng tối đa 50 MB mỗi tệp.`<br>- Mỗi tệp đã chọn hoặc đã lưu hiển thị một dòng gồm biểu tượng loại tệp, tên tệp, dung lượng, liên kết `Xem file` và `Xóa`.<br>- Theo [Quy tắc chung số 7 - Tài liệu đính kèm - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt07). |
| **Thanh nút** | - | - | - | Control UI: Section.<br>- Cố định ở đáy màn hình khi cuộn, nút căn phải: `Hủy bỏ`, `Lưu`. |

<a id="ctpc-mh02-chuc-nang"></a>
##### 4.3.2.36.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn nguồn giao việc, đơn vị thực hiện | Combobox | Khi người dùng chọn `Nguồn giao việc` là `Giao theo văn bản chỉ đạo`, Hệ thống hiển thị hai trường `Số, ký hiệu văn bản chỉ đạo` và `Ngày văn bản chỉ đạo`; chọn nguồn khác thì ẩn hai trường này và không lưu giá trị của chúng. Khi người dùng đổi `Đơn vị thực hiện`, Hệ thống nạp lại danh sách `Cán bộ phụ trách` của đơn vị mới. |
| 2 | Chọn trạng thái | Combobox | Khi người dùng đổi `Trạng thái`, Hệ thống hiện hoặc ẩn các trường theo điều kiện ghi ở bảng trên: `Ngày hoàn thành` và dấu `*` của `Kết quả thực hiện` khi chọn `Đã hoàn thành`; `Lý do hủy` khi chọn `Hủy`. Trường bị ẩn không còn thông báo lỗi cũ. |
| 3 | Thêm, xem, xóa tệp | Upload file, Link | Người dùng kéo thả tệp hoặc click vùng kéo thả để chọn tệp. Hệ thống kiểm tra theo [Quy tắc chung số 7 - Tài liệu đính kèm - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt07). Click `Xem file` để mở tệp ở cửa sổ xem trước, click `Xóa` để bỏ tệp khỏi danh sách. Tệp chỉ thực sự được lưu hoặc xóa khi người dùng click `Lưu`. |
| 4 | Lưu | Button | Nút chính, có biểu tượng đĩa mềm.<br>**TH1 - Thiếu trường bắt buộc:** một trường bắt buộc đang hiển thị còn trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới mọi trường trống, viền đỏ và đưa con trỏ tới trường lỗi đầu tiên, theo [BR-VAL-001]. Không lưu.<br>**TH2 - Ngày sai định dạng:** ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật. Hệ thống hiển thị `"Ngày không hợp lệ (dd/mm/yyyy)"` dạng Inline dưới ô đó. Không lưu.<br>**TH3 - Hạn trước ngày giao:** `Hạn hoàn thành` trước `Ngày giao nhiệm vụ`. Hệ thống hiển thị `"Hạn hoàn thành không được nhỏ hơn Ngày giao nhiệm vụ."` dạng Inline dưới `Hạn hoàn thành`. Không lưu.<br>**TH4 - Ngày giao sau ngày hiện tại:** Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới `Ngày giao nhiệm vụ`. Không lưu.<br>**TH5 - Văn bản chỉ đạo sau ngày giao:** `Ngày văn bản chỉ đạo` sau `Ngày giao nhiệm vụ`. Hệ thống hiển thị `"Ngày văn bản chỉ đạo không được lớn hơn Ngày giao nhiệm vụ."` dạng Inline dưới `Ngày văn bản chỉ đạo`. Không lưu.<br>**TH6 - Ngày hoàn thành sau ngày hiện tại:** Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới `Ngày hoàn thành`. Không lưu.<br>**TH7 - Ngày hoàn thành trước ngày giao:** Hệ thống hiển thị `"Ngày hoàn thành không được nhỏ hơn Ngày giao nhiệm vụ."` dạng Inline dưới `Ngày hoàn thành`. Không lưu.<br>**TH Hợp lệ - Thêm mới:** Hệ thống sinh `Mã hồ sơ`, lưu nhiệm vụ cùng tệp đính kèm, ghi người tạo và thời điểm tạo, hiển thị `"Thêm mới thành công."` dạng Toast, rồi mở MH03 của nhiệm vụ vừa lưu.<br>**TH Hợp lệ - Cập nhật:** Hệ thống lưu thay đổi, giữ nguyên `Mã hồ sơ`, ghi người cập nhật và thời điểm cập nhật, hiển thị [MSG-SUC-SYS-002] dạng Toast, rồi mở MH03 của nhiệm vụ. |
| 5 | Hủy bỏ | Button | Nút phụ, có biểu tượng dấu nhân.<br>**TH1 - Chưa thay đổi gì:** Hệ thống quay lại màn hình trước đó (MH01 hoặc MH03), không hỏi lại.<br>**TH2 - Đã thay đổi dữ liệu:** Hệ thống hiển thị popup `Xác nhận hủy bỏ` với nội dung `"Dữ liệu vừa nhập chưa được lưu. Bạn có chắc chắn muốn hủy bỏ không?"`, hai nút `Hủy bỏ` và `Đồng ý`. Người dùng click `Đồng ý` thì Hệ thống bỏ thay đổi và quay lại màn hình trước đó; click `Hủy bỏ` thì ở lại MH02. |

---

<a id="ctpc-mh03"></a>
#### 4.3.2.36.4. MH03 - Màn hình Xem chi tiết nhiệm vụ

##### 4.3.2.36.4.1. Màn hình

![MH03 - Màn hình Xem chi tiết nhiệm vụ](images/CTPC_MH03_Xem_chi_tiet.png)

<a id="ctpc-mh03-mo-ta"></a>
##### 4.3.2.36.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Mẫu: `Chi tiết nhiệm vụ <Mã hồ sơ>`. Dòng dưới tiêu đề là `Tên nhiệm vụ`. |
| Nội dung | - | - | - | Control UI: Section.<br>- Chỉ xem, không sửa. Mỗi ô gồm nhãn chữ xám nhỏ phía trên và giá trị đậm phía dưới, lưới 04 cột. Giá trị trống hiển thị `--`. |
| **I. Khối Thông tin nhiệm vụ** | - | - | - | Gồm `Mã hồ sơ`, `Nguồn giao việc`, `Lãnh đạo giao việc`; nhiệm vụ `Giao theo văn bản chỉ đạo` có thêm `Số, ký hiệu văn bản chỉ đạo` và `Ngày văn bản chỉ đạo`. `Tên nhiệm vụ` và `Nội dung nhiệm vụ` chiếm hết hàng, giữ xuống dòng như khi nhập. |
| **II. Khối Phân công và thời hạn** | - | - | - | Gồm `Đơn vị thực hiện`, `Cán bộ phụ trách`, `Ngày giao nhiệm vụ`, `Hạn hoàn thành`. |
| **III. Khối Tiến độ và kết quả** | - | - | - | Gồm `Trạng thái` (Badge, màu giống MH01), `Ngày hoàn thành`, `Tình hình thời hạn`, `Kết quả thực hiện`, `Ghi chú`; nhiệm vụ `Hủy` có thêm `Lý do hủy`. |
| Tình hình thời hạn | String(50) | - | Hệ thống tự sinh | Control UI: Badge.<br>- `Trong hạn` xanh lá, `Quá hạn` đỏ; nhiệm vụ `Hủy` hiển thị `--`. Theo [Quy tắc chung số 5 - Tình hình thời hạn - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt05). |
| **IV. Khối Tài liệu đính kèm** | - | - | - | Mỗi tệp một dòng gồm biểu tượng loại tệp, tên tệp, dung lượng, liên kết `Xem file` và `Tải file`. Không có tệp thì hiển thị `--`. |
| **V. Khối Thông tin hệ thống** | - | - | - | Gồm `Người tạo`, `Thời điểm tạo`, `Người cập nhật gần nhất`, `Thời điểm cập nhật gần nhất`, theo [Quy tắc chung số 8 - Lưu vết - Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](#ctpc-qt08). |
| **Thanh nút** | - | - | - | Control UI: Section.<br>- Cố định ở đáy màn hình khi cuộn, nút căn phải: `Đóng`, `Cập nhật`. Nút `Cập nhật` chỉ hiển thị với cán bộ nghiệp vụ. |

<a id="ctpc-mh03-chuc-nang"></a>
##### 4.3.2.36.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xem, tải tệp | Link | Người dùng click `Xem file` thì Hệ thống mở tệp ở cửa sổ xem trước; click `Tải file` thì Hệ thống tải tệp về máy. |
| 2 | Đóng | Button | Nút phụ, có biểu tượng dấu nhân. Hệ thống quay lại MH01, giữ bộ lọc và trang đang xem. |
| 3 | Cập nhật | Button | Nút chính, có biểu tượng bút.<br>**TH1 - Nhiệm vụ đã hủy:** nút bị khóa, rê chuột hiện `Hồ sơ đã hủy, không cập nhật được`.<br>**TH Hợp lệ:** Hệ thống mở MH02 ở chế độ cập nhật. Sau khi lưu hoặc hủy bỏ tại MH02, Hệ thống quay lại MH03. |
