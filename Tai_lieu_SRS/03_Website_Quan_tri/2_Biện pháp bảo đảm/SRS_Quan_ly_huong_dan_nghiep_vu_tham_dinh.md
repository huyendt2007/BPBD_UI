### 4.3.2.33. Quản lý hướng dẫn nghiệp vụ và thẩm định

#### 4.3.2.33.1. Mục đích

\- Cho phép người dùng của Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước và của các Trung tâm đăng ký giao dịch, tài sản ghi nhận, theo dõi và tra cứu hai nhóm công việc chuyên ngành về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm:

+ Hướng dẫn chuyên môn, nghiệp vụ: tiếp nhận công văn của cơ quan, tổ chức đề nghị hướng dẫn vướng mắc, theo dõi việc xử lý và ghi nhận văn bản hướng dẫn, trả lời đã ban hành. Đây là nhiệm vụ hướng dẫn áp dụng pháp luật về đăng ký biện pháp bảo đảm theo điểm c khoản 2 Điều 55 Nghị định số 99/2022/NĐ-CP.
+ Thẩm định, góp ý dự thảo đề án, dự án, văn bản: tiếp nhận hồ sơ dự thảo do cơ quan chủ trì soạn thảo gửi xin ý kiến, theo dõi việc thẩm định, ghi nhận kết luận thẩm định và văn bản góp ý đã ban hành.

\- Chức năng nằm tại menu `Biện pháp bảo đảm > Quản lý nghiệp vụ chuyên ngành > Quản lý hướng dẫn nghiệp vụ và thẩm định` của Website Quản trị. Trang có 02 tab, mỗi tab gồm một màn hình danh sách và một màn hình nhập liệu.

\- Tài liệu đặc tả 06 Use case:

+ UC232 - Nhập thông tin yêu cầu hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ: đặc tả tại khối I của [MH02 - Màn hình Tiếp nhận, cập nhật yêu cầu hướng dẫn chuyên môn, nghiệp vụ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh02).
+ UC233 - Tra cứu thông tin yêu cầu hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ: đặc tả tại [MH01 - Màn hình Danh sách yêu cầu hướng dẫn chuyên môn, nghiệp vụ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh01).
+ UC234 - Nhập thông tin văn bản hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ: đặc tả tại khối II của MH02. Văn bản hướng dẫn được ghi nhận là văn bản trả lời của từng yêu cầu hướng dẫn.
+ UC235 - Tra cứu thông tin văn bản hướng dẫn chuyên môn, nghiệp vụ về bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ: đặc tả tại MH01, gồm tham số `Số/Ký hiệu trả lời`, hai cột `Số văn bản trả lời`, `Ngày ban hành` và tệp Excel của chức năng `Kết xuất Excel`.
+ UC236 - Nhập thông tin thẩm định, góp ý dự thảo đề án, dự án, văn bản: đặc tả tại [MH04 - Màn hình Tiếp nhận, cập nhật hồ sơ thẩm định, góp ý dự thảo - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh04).
+ UC237 - Tra cứu thông tin thẩm định, góp ý dự thảo đề án, dự án, văn bản: đặc tả tại [MH03 - Màn hình Danh sách hồ sơ thẩm định, góp ý dự thảo - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh03).

\- Popup dùng chung của các màn hình: [MH05 - Popup Xem trước tệp - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh05).

\- Dữ liệu của chức năng là nguồn số liệu của [MH04 - Báo cáo kết quả công tác hướng dẫn chuyên môn, nghiệp vụ và thẩm định, góp ý dự thảo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-mh04). Cách lấy số liệu theo [Quy tắc chung số 8 - Dữ liệu dùng cho báo cáo - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt08).

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền truy cập menu `Quản lý hướng dẫn nghiệp vụ và thẩm định` trong nhóm menu `Biện pháp bảo đảm > Quản lý nghiệp vụ chuyên ngành`.

*c. Quy tắc chung*

<a id="hdtd-qt01"></a>
1. **Bố cục trang:** Trang có tiêu đề chung và thanh 02 tab nằm ngay dưới tiêu đề.
   - Tab `Hướng dẫn chuyên môn, nghiệp vụ` là tab mặc định khi người dùng mở menu. Tab này hiển thị MH01. Khi người dùng mở một hồ sơ, Hệ thống ẩn khối bộ lọc và khối danh sách, rồi hiển thị MH02 ngay dưới thanh tab.
   - Tab `Thẩm định & Góp ý dự thảo` hiển thị MH03. Khi người dùng mở một hồ sơ, Hệ thống ẩn khối bộ lọc và khối danh sách, rồi hiển thị MH04 ngay dưới thanh tab.
   - Khi người dùng đóng MH02 hoặc MH04, Hệ thống hiển thị lại khối bộ lọc và khối danh sách của tab, giữ nguyên các giá trị lọc đang chọn.

<a id="hdtd-qt02"></a>
2. **Phạm vi dữ liệu:** Hệ thống áp dụng [Phạm vi dữ liệu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-pham-vi).
   - Đơn vị của một hồ sơ là đơn vị của người tạo hồ sơ.
   - MH01 và MH03 chỉ hiển thị hồ sơ thuộc đơn vị của người dùng. Tệp Excel của chức năng `Kết xuất Excel` cũng chỉ gồm các hồ sơ này.
   - Người dùng được phân quyền thêm mới thì tạo được hồ sơ. Người dùng chỉ sửa, xóa được hồ sơ thuộc đơn vị của mình.

<a id="hdtd-qt03"></a>
3. **Trạng thái hồ sơ yêu cầu hướng dẫn:** Hệ thống lưu cho mỗi hồ sơ yêu cầu hướng dẫn một trong 03 trạng thái xử lý:
   - `Mới tiếp nhận`: hồ sơ vừa được tiếp nhận, chưa phân tích, xử lý. Đây là trạng thái mặc định khi thêm mới. Ở trạng thái này, mọi trường của khối II tại MH02 ở trạng thái Read-only hoặc Disabled.
   - `Đang xử lý`: người dùng đang nghiên cứu, soạn văn bản trả lời. Các trường của khối II tại MH02 được nhập.
   - `Đã ban hành văn bản trả lời`: văn bản trả lời đã được ban hành và đã ghi nhận đủ khối II. Hồ sơ bị khóa theo [Quy tắc chung số 5 - Khóa hồ sơ đã hoàn thành - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt05).
   - Người dùng tự chọn trạng thái `Mới tiếp nhận` hoặc `Đang xử lý` tại trường `Trạng thái xử lý hồ sơ` của MH02. Hồ sơ chỉ chuyển sang `Đã ban hành văn bản trả lời` khi khối II đã đủ thông tin bắt buộc, theo chức năng `Lưu & Hoàn thành` hoặc `Lưu nháp` của MH02.
   - `Quá hạn` là trạng thái hiển thị, Hệ thống không lưu giá trị này. Khi hồ sơ chưa ở trạng thái `Đã ban hành văn bản trả lời` và ngày hiện tại sau `Hạn xử lý / Trả lời`, cột `Trạng thái` của MH01 hiển thị `Quá hạn` thay cho trạng thái đang lưu. Ví dụ: hồ sơ có hạn xử lý ngày 16/01/2026, trạng thái đang lưu là `Mới tiếp nhận`, ngày hiện tại là 18/12/2026, thì MH01 hiển thị `Quá hạn`.
   - Khi người dùng lọc theo `Quá hạn`, Hệ thống trả về các hồ sơ đang quá hạn theo cách tính trên. Khi người dùng lọc theo `Mới tiếp nhận` hoặc `Đang xử lý`, Hệ thống chỉ trả về hồ sơ có trạng thái đang lưu đó và chưa quá hạn.
   - Trường `Trạng thái xử lý hồ sơ` của MH02 luôn hiển thị trạng thái đang lưu, không hiển thị `Quá hạn`.

<a id="hdtd-qt04"></a>
4. **Trạng thái hồ sơ thẩm định, góp ý:** Hệ thống lưu cho mỗi hồ sơ thẩm định, góp ý một trong 03 trạng thái:
   - `Chờ xử lý`: hồ sơ dự thảo vừa được tiếp nhận, chưa thẩm định. Đây là trạng thái mặc định khi thêm mới.
   - `Đang thẩm định`: người dùng đang nghiên cứu, thẩm định dự thảo.
   - `Đã hoàn thành ban hành văn bản góp ý`: đã có kết luận thẩm định và văn bản góp ý, báo cáo thẩm định chính thức đã được ban hành. Hồ sơ bị khóa theo [Quy tắc chung số 5 - Khóa hồ sơ đã hoàn thành - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt05).
   - Người dùng tự chọn trạng thái `Chờ xử lý` hoặc `Đang thẩm định` tại trường `Trạng thái hồ sơ` của MH04. Hồ sơ chỉ chuyển sang `Đã hoàn thành ban hành văn bản góp ý` khi đã có `Kết luận thẩm định` và ít nhất 01 tệp văn bản góp ý, báo cáo thẩm định chính thức, theo chức năng `Lưu & Hoàn thành` hoặc `Lưu nháp` của MH04.
   - Hồ sơ thẩm định, góp ý không có trạng thái hiển thị `Quá hạn`.

<a id="hdtd-qt05"></a>
5. **Khóa hồ sơ đã hoàn thành:** Khi hồ sơ yêu cầu hướng dẫn ở trạng thái `Đã ban hành văn bản trả lời`, hoặc hồ sơ thẩm định, góp ý ở trạng thái `Đã hoàn thành ban hành văn bản góp ý`, Hệ thống thực hiện:
   - Mở MH02 hoặc MH04 ở chế độ xem: mọi trường ở trạng thái Read-only hoặc Disabled, vùng tải tệp mờ đi và không nhận tệp, liên kết `Xóa file` bị ẩn, liên kết `Xem file` vẫn dùng được.
   - Ẩn nút `Lưu nháp` và `Lưu & Hoàn thành`. Thanh nút chỉ còn `Hủy bỏ` (và `Xuất Sổ theo dõi hồ sơ` tại MH04).
   - Nút `Xóa hồ sơ` tại cột `Thao tác` của MH01 hoặc MH03 ở trạng thái Disabled.
   - Hồ sơ không chuyển về trạng thái trước được.

<a id="hdtd-qt06"></a>
6. **Tệp đính kèm:** Các vùng tải tệp của MH02 và MH04 dùng chung quy tắc sau:
   - Người dùng click vào vùng tải tệp để chọn tệp từ máy, hoặc kéo thả tệp vào vùng. Mỗi lần chọn được nhiều tệp.
   - Hệ thống nhận tệp có phần mở rộng `.pdf`, `.doc`, `.docx`, `.xls`, `.xlsx`, dung lượng mỗi tệp không quá 25MB. Hệ thống kiểm tra từng tệp. Tệp không đạt bị bỏ qua, các tệp đạt vẫn được nhận.
   - Mỗi tệp đã nhận hiển thị thành một dòng dưới vùng tải tệp, gồm biểu tượng loại tệp (PDF màu đỏ, các loại khác biểu tượng tệp Word), tên tệp, dung lượng tính bằng MB làm tròn 01 chữ số thập phân, ví dụ `(1.4 MB)`, và hai liên kết `Xem file`, `Xóa file` ở bên phải.
   - Click `Xem file` thì Hệ thống mở MH05. Click `Xóa file` thì Hệ thống mở [POPUP-CFM-001] với nội dung `"Bạn có chắc chắn muốn gỡ bỏ file đính kèm này?"`.
   - Tệp chỉ được lưu vào hồ sơ khi người dùng click `Lưu nháp` hoặc `Lưu & Hoàn thành`. Khi người dùng click `Hủy bỏ` hoặc `Đóng`, Hệ thống bỏ các tệp vừa tải và các tệp vừa gỡ được giữ lại.

<a id="hdtd-qt07"></a>
7. **Mã hồ sơ:** Hệ thống tự sinh mã khi người dùng mở màn hình thêm mới, và chỉ cấp chính thức khi lưu thành công lần đầu.
   - Hồ sơ yêu cầu hướng dẫn: `YCHD-<yyyy>-<nnnn>`. Hồ sơ thẩm định, góp ý: `TDGY-<yyyy>-<nnnn>`.
   - `<yyyy>` là năm hiện tại tại thời điểm lưu. `<nnnn>` là số thứ tự gồm 04 chữ số, tăng dần trong năm theo từng loại hồ sơ, bắt đầu từ `0001`. Ví dụ: hồ sơ yêu cầu hướng dẫn thứ 12 của năm 2026 có mã `YCHD-2026-0012`.
   - Mã không trùng trong toàn hệ thống và không đổi sau khi lưu. Mã của hồ sơ đã xóa không được cấp lại.

<a id="hdtd-qt08"></a>
8. **Dữ liệu dùng cho báo cáo:** Hệ thống ghi thêm cho mỗi hồ sơ các thông tin sau. Các thông tin này không hiển thị trên MH01 đến MH04.
   - `Đơn vị thực hiện`: đơn vị của người tạo hồ sơ, theo Quy tắc chung số 2.
   - `Cán bộ phụ trách`: người tạo hồ sơ.
   - `Ngày tạo`, `Người cập nhật gần nhất`, `Ngày cập nhật gần nhất`: kiểu `Datetime`, hiển thị `dd/mm/yyyy HH:mm` khi được dùng ở chức năng khác.
   - Ngày hoàn thành của hồ sơ thẩm định, góp ý: ngày Hệ thống chuyển hồ sơ sang `Đã hoàn thành ban hành văn bản góp ý`.
   - [MH04 - Báo cáo kết quả công tác hướng dẫn chuyên môn, nghiệp vụ và thẩm định, góp ý dự thảo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-mh04) lấy số liệu như sau:
     + Nhóm công việc: hồ sơ của MH01, MH02 thuộc nhóm `Hướng dẫn chuyên môn, nghiệp vụ`. Hồ sơ của MH03, MH04 thuộc nhóm `Thẩm định, góp ý dự thảo đề án, dự án, văn bản`.
     + Tên công việc: `Tóm tắt nội dung vướng mắc cần hướng dẫn` (hồ sơ hướng dẫn) hoặc `Tên dự thảo văn bản / đề án / dự án` (hồ sơ thẩm định).
     + Ngày bắt đầu: `Ngày tiếp nhận yêu cầu` hoặc `Ngày tiếp nhận hồ sơ`.
     + Hạn hoàn thành: `Hạn xử lý / Trả lời` hoặc `Hạn hoàn thành thẩm định`.
     + Ngày hoàn thành: `Ngày ban hành văn bản` của khối II tại MH02 (hồ sơ hướng dẫn) hoặc ngày hoàn thành nêu trên (hồ sơ thẩm định).
     + Trạng thái hiện tại: trạng thái đang lưu theo Quy tắc chung số 3 và số 4. Hồ sơ quá hạn được báo cáo xếp theo [Quy tắc chung số 5 - Tình hình thực hiện - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-qt05).
     + Loại hồ sơ của nhóm thẩm định, góp ý: `Loại hình hồ sơ` của MH04.
   - Hồ sơ đã bị xóa không được tính vào báo cáo.

<a id="hdtd-qt09"></a>
9. **Kiểm tra ngày:** Mọi ô ngày nhận định dạng `dd/mm/yyyy`. Người dùng chọn trên lịch hoặc gõ tay. Khi người dùng gõ tay, Hệ thống chỉ nhận chữ số và tự chèn dấu `/` sau ký tự thứ 2 và thứ 4, ví dụ gõ `10052026` thì ô hiển thị `10/05/2026`.
   - Ngày không có thật, ví dụ `31/02/2026`, hoặc chưa đủ 08 chữ số được coi là sai định dạng. Hệ thống hiển thị `"Ngày không đúng định dạng dd/mm/yyyy."` dạng Inline dưới ô đó.
   - `Ngày tiếp nhận yêu cầu`, `Ngày tiếp nhận hồ sơ` và `Ngày ban hành văn bản` không được sau ngày hiện tại. Khi vi phạm, Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô đó.
   - `Hạn xử lý / Trả lời` không được trước `Ngày tiếp nhận yêu cầu`. `Hạn hoàn thành thẩm định` không được trước `Ngày tiếp nhận hồ sơ`. Khi vi phạm, Hệ thống hiển thị `"Hạn xử lý không được trước ngày tiếp nhận."` dạng Inline dưới ô hạn.
   - `Ngày ban hành văn bản` không được trước `Ngày tiếp nhận yêu cầu`. Khi vi phạm, Hệ thống hiển thị `"Ngày ban hành văn bản không được trước ngày tiếp nhận yêu cầu."` dạng Inline dưới ô `Ngày ban hành văn bản`.
   - Ô ngày bị lỗi có viền đỏ. Hệ thống bỏ viền đỏ và thông điệp khi người dùng sửa ô đó.

<a id="hdtd-qt10"></a>
10. **Kết xuất Excel:** Hệ thống kết xuất theo [BR-EXP-040].
    - Tệp gồm toàn bộ hồ sơ thỏa bộ lọc đang áp dụng tại lần `Tìm kiếm` gần nhất, ở mọi trang, theo thứ tự sắp xếp của lưới. Tệp không phụ thuộc trang đang xem và số dòng mỗi trang.
    - Dòng đầu là tiêu đề cột. Ngày ghi `dd/mm/yyyy`. Ô không có dữ liệu để trống. Các trường nhiều dòng ghi đủ nội dung, không cắt bớt.
    - Khi lưới không có dòng nào, Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast và không tạo tệp.
    - Khi kết xuất thành công, Hệ thống tải tệp về máy người dùng và hiển thị [MSG-SUC-SYS-005] dạng Toast.
    - Cột và tên tệp của từng màn hình ghi tại chức năng `Kết xuất Excel` của MH01, MH03 và chức năng `Xuất Sổ theo dõi hồ sơ` của MH04.

<a id="hdtd-mh01"></a>
#### 4.3.2.33.2. MH01 - Màn hình Danh sách yêu cầu hướng dẫn chuyên môn, nghiệp vụ

##### 4.3.2.33.2.1. Màn hình

![MH01 - Màn hình Danh sách yêu cầu hướng dẫn chuyên môn, nghiệp vụ](images/HDTD_MH01_Danh_sach_yeu_cau_huong_dan.png)

*Ảnh minh họa tab Hướng dẫn chuyên môn, nghiệp vụ với 12 hồ sơ mẫu, đang xem trang 1.*

<a id="hdtd-mh01-mo-ta"></a>
##### 4.3.2.33.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý hướng dẫn nghiệp vụ và thẩm định` | Control UI: Page Header.<br>- Vị trí: dải nền xanh đậm chuyển xanh nhạt ở đầu trang, chữ trắng in đậm.<br>- Dòng dưới tiêu đề, chữ nhỏ hơn: `Hệ thống quản lý, theo dõi yêu cầu hướng dẫn chuyên môn và thẩm định dự thảo văn bản quy phạm pháp luật`.<br>- Bên phải dải có biểu tượng mũ tốt nghiệp, chỉ để minh họa.<br>- Tiêu đề dùng chung cho cả MH01 đến MH04. |
| Thanh tab | - | - | `Hướng dẫn chuyên môn, nghiệp vụ` | Control UI: Tab.<br>Gồm:<br>+ `Hướng dẫn chuyên môn, nghiệp vụ`, có biểu tượng quyển sách mở, hiển thị MH01.<br>+ `Thẩm định & Góp ý dự thảo`, có biểu tượng búa, hiển thị [MH03 - Màn hình Danh sách hồ sơ thẩm định, góp ý dự thảo - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh03).<br>- Tab đang chọn có nền trắng, chữ xanh đậm và gạch chân. Tab không có số đếm.<br>- Cách hiển thị theo [Quy tắc chung số 1 - Bố cục trang - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt01). |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Tiêu đề `Bộ lọc tìm kiếm`, chữ xanh đậm, có biểu tượng phễu.<br>- Các trường xếp trên một lưới 04 cột rộng bằng nhau. Hàng 1: `Mã quản lý hồ sơ`, `Đơn vị gửi yêu cầu`, `Số/Ký hiệu trả lời`, `Từ ngày`. Hàng 2: `Đến ngày`, `Trạng thái hồ sơ`.<br>- Hàng nút ở dưới cùng, bên phải: `Xóa bộ lọc`, `Tìm kiếm`. |
| Mã quản lý hồ sơ | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Ví dụ: YCHD-2026-0001`.<br>- Tìm gần đúng theo mã hồ sơ, không phân biệt chữ hoa, chữ thường. Hệ thống bỏ dấu cách ở đầu và cuối chuỗi trước khi tìm. |
| Đơn vị gửi yêu cầu | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên đơn vị...`.<br>- Tìm gần đúng theo `Đơn vị/Tổ chức gửi yêu cầu` của hồ sơ, không phân biệt chữ hoa, chữ thường, bỏ dấu cách ở đầu và cuối chuỗi. Ví dụ gõ `hà nam` thì tìm được hồ sơ của `Sở Tư pháp Tỉnh Hà Nam`. |
| Số/Ký hiệu trả lời | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Ví dụ: 12/BTP-ĐKGDBĐ`.<br>- Tìm gần đúng theo `Số / Ký hiệu văn bản trả lời` của hồ sơ, không phân biệt chữ hoa, chữ thường, bỏ dấu cách ở đầu và cuối chuỗi.<br>- Đây là tham số tra cứu văn bản hướng dẫn (UC235). Khi trường có giá trị, hồ sơ chưa có văn bản trả lời không có trong kết quả. |
| Từ ngày | Date | Không | Ngày hiện tại lùi 02 tháng | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Ô có nhãn riêng `Từ ngày`, dùng để lọc theo `Ngày tiếp nhận yêu cầu` của hồ sơ. Lịch hiển thị tiếng Việt.<br>- Giá trị mặc định là cùng ngày của tháng thứ hai trước tháng hiện tại. Ví dụ ngày hiện tại là 18/12/2026 thì giá trị mặc định là `18/10/2026`.<br>- Hồ sơ khớp khi `Ngày tiếp nhận yêu cầu` không trước ngày này.<br>- Quy tắc nhập theo [Quy tắc chung số 9 - Kiểm tra ngày - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt09). |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Ô có nhãn riêng `Đến ngày`, đặt ngay sau ô `Từ ngày`.<br>- Hồ sơ khớp khi `Ngày tiếp nhận yêu cầu` không sau ngày này. |
| Trạng thái hồ sơ | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Mới tiếp nhận`<br>+ `Đang xử lý`<br>+ `Đã ban hành văn bản trả lời`<br>+ `Quá hạn`<br>- Cách khớp theo [Quy tắc chung số 3 - Trạng thái hồ sơ yêu cầu hướng dẫn - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt03). |
| **II. Khối Danh sách yêu cầu hướng dẫn** | - | - | - | Control UI: Section.<br>- Tiêu đề `Danh sách yêu cầu hướng dẫn chuyên môn, nghiệp vụ`, có biểu tượng danh sách, gạch chân mảnh bên dưới.<br>- Thanh nút nằm bên phải, ngay trên lưới: `Tiếp nhận yêu cầu` (nút chính nền xanh đậm, biểu tượng dấu cộng) và `Kết xuất Excel` (nút viền, biểu tượng tệp Excel màu xanh lá). |
| Lưới danh sách | - | - | - | Control UI: Data grid.<br>- Mỗi dòng là một hồ sơ yêu cầu hướng dẫn thuộc phạm vi dữ liệu theo [Quy tắc chung số 2 - Phạm vi dữ liệu - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt02).<br>- Sắp xếp mặc định theo mã hồ sơ giảm dần, hồ sơ tiếp nhận sau ở trên.<br>- Tiêu đề cột nền xám nhạt. Bảng rộng hơn khung thì cuộn ngang.<br>- Khi không có hồ sơ khớp, lưới hiển thị 01 dòng căn giữa trên toàn bộ chiều rộng bảng với nội dung theo [MSG-INF-SYS-001] và ẩn thanh phân trang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang, ví dụ dòng đầu của trang 2 khi xem 10 dòng mỗi trang là `11`. |
| Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Chữ xanh, in đậm. Click để mở MH02 của hồ sơ, xem chức năng `Xem chi tiết hồ sơ`. |
| Đơn vị gửi yêu cầu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- In đậm. Giá trị của trường `Đơn vị/Tổ chức gửi yêu cầu` tại [MH02 - Màn hình Tiếp nhận, cập nhật yêu cầu hướng dẫn chuyên môn, nghiệp vụ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh02-mo-ta). |
| Tóm tắt nội dung vướng mắc | Text(4000) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của trường `Tóm tắt nội dung vướng mắc cần hướng dẫn`, hiển thị dạng chữ thường, không định dạng.<br>- Khi nội dung dài hơn 100 ký tự, ô hiển thị 97 ký tự đầu kèm `...`.<br>- Tooltip: toàn văn nội dung, hiện khi rê chuột lên ô. |
| Ngày tiếp nhận | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. |
| Hạn xử lý | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. Giá trị của trường `Hạn xử lý / Trả lời`. |
| Số văn bản trả lời | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Giá trị của trường `Số / Ký hiệu văn bản trả lời` tại MH02, chữ xanh đậm, in đậm, đứng sau biểu tượng tệp PDF màu đỏ.<br>- Click để xem văn bản trả lời tại MH05, xem chức năng `Xem văn bản trả lời`.<br>- Hồ sơ chưa có số văn bản trả lời thì ô hiển thị `-`, không có liên kết. |
| Ngày ban hành | Date | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của trường `Ngày ban hành văn bản`, định dạng `dd/mm/yyyy`. Chưa có thì hiển thị `-`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Chữ thường, viết hoa chữ cái đầu, nền bo tròn. Màu theo giá trị:<br>+ `Mới tiếp nhận`: nền xám.<br>+ `Đang xử lý`: nền xanh dương nhạt, chữ xanh dương.<br>+ `Đã ban hành văn bản trả lời`: nền xanh lá nhạt, chữ xanh lá.<br>+ `Quá hạn`: nền đỏ nhạt, chữ đỏ.<br>- Giá trị hiển thị theo Quy tắc chung số 3. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>Gồm:<br>+ `Chỉnh sửa`: biểu tượng bút trên ô vuông, viền và chữ xanh lá. Luôn hiển thị.<br>+ `Xóa hồ sơ`: biểu tượng thùng rác, viền và chữ đỏ. Disabled (mờ, con trỏ hiện dấu cấm) khi hồ sơ ở trạng thái `Đã ban hành văn bản trả lời`.<br>- Tooltip của mỗi nút là tên nút. |
| Thanh phân trang | - | - | 10 dòng mỗi trang | Control UI: Pagination.<br>- Vị trí: dưới lưới.<br>- Bên trái: dòng `Hiển thị từ <a> đến <b> trong tổng số <n> bản ghi`.<br>- Bên phải: ô chọn số bản ghi mỗi trang gồm `10`, `20`, `50`, `100`, kèm chữ `bản ghi/trang`, rồi các nút `«` (trang đầu), `‹` (trang trước), các nút số trang, `›` (trang sau), `»` (trang cuối). Nút trang đang xem nền xanh đậm, chữ trắng.<br>- Nút `«`, `‹` ở trạng thái Disabled khi đang ở trang 1. Nút `›`, `»` ở trạng thái Disabled khi đang ở trang cuối.<br>- Không có bản ghi thỏa bộ lọc thì không hiển thị thanh phân trang. |

<a id="hdtd-mh01-chuc-nang"></a>
##### 4.3.2.33.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Khi người dùng click menu `Quản lý hướng dẫn nghiệp vụ và thẩm định`, Hệ thống mở tab `Hướng dẫn chuyên môn, nghiệp vụ`, đặt bộ lọc theo giá trị mặc định và hiển thị lưới như TH Hợp lệ của chức năng `Tìm kiếm`. |
| 2 | Chuyển tab | Tab | Khi người dùng click tab `Thẩm định & Góp ý dự thảo`, Hệ thống hiển thị MH03. Khi người dùng click lại tab `Hướng dẫn chuyên môn, nghiệp vụ`, Hệ thống hiển thị MH01 với bộ lọc và trang đang xem trước khi chuyển tab. |
| 3 | Tìm kiếm | Button | Nút chính nền xanh đậm, có biểu tượng kính lúp.<br>**TH1 - Dữ liệu sai định dạng:** ô `Từ ngày` hoặc `Đến ngày` sai định dạng theo [Quy tắc chung số 9 - Kiểm tra ngày - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt09). Hệ thống hiển thị `"Ngày không đúng định dạng dd/mm/yyyy."` dạng Inline dưới ô đó. Không cập nhật lưới.<br>**TH2 - Khoảng ngày không hợp lệ:** `Từ ngày` sau `Đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày`, theo [BR-VAL-007]. Không cập nhật lưới.<br>**TH3 - Không có dữ liệu trả về:** không có hồ sơ khớp mọi tham số. Hệ thống hiển thị lưới theo dòng `Lưới danh sách` của bảng trên.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Lọc hồ sơ thuộc phạm vi dữ liệu của người dùng theo mọi tham số có giá trị, kết hợp các tham số theo điều kiện «và». Tham số để trống hoặc chọn `Tất cả` thì không lọc theo tham số đó.<br>- Về trang 1, giữ số dòng mỗi trang đang chọn.<br>- Hiển thị `"Tìm thấy <số hồ sơ> hồ sơ hướng dẫn."` dạng Toast, ví dụ `Tìm thấy 3 hồ sơ hướng dẫn.`. |
| 4 | Chọn ngày trên lịch | Datepicker | Khi người dùng chọn một ngày trên lịch của ô `Từ ngày` hoặc `Đến ngày`, Hệ thống điền ngày vào ô rồi thực hiện ngay chức năng `Tìm kiếm`. Khi người dùng gõ tay, Hệ thống chỉ tìm khi người dùng click `Tìm kiếm`. |
| 5 | Xóa bộ lọc | Button | Nút phụ nền xám. Hệ thống thực hiện:<br>- Để trống `Mã quản lý hồ sơ`, `Đơn vị gửi yêu cầu`, `Số/Ký hiệu trả lời`.<br>- Đặt `Từ ngày`, `Đến ngày` về giá trị mặc định và đặt `Trạng thái hồ sơ` về `Tất cả`.<br>- Bỏ viền đỏ và thông điệp lỗi Inline của các ô ngày.<br>- Hiển thị lưới như TH Hợp lệ của `Tìm kiếm`, về trang 1.<br>- Hiển thị `"Đã reset bộ lọc."` dạng Toast. |
| 6 | Tiếp nhận yêu cầu | Button | Hệ thống mở [MH02 - Màn hình Tiếp nhận, cập nhật yêu cầu hướng dẫn chuyên môn, nghiệp vụ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh02) ở chế độ thêm mới, theo chức năng `Mở màn hình` của MH02. |
| 7 | Xem chi tiết hồ sơ | Link | Khi người dùng click `Mã hồ sơ` của một dòng, Hệ thống mở MH02 của hồ sơ đó theo chức năng `Mở màn hình` của MH02. Hồ sơ ở trạng thái `Đã ban hành văn bản trả lời` được mở ở chế độ xem. |
| 8 | Chỉnh sửa | Icon button | Giống chức năng `Xem chi tiết hồ sơ`. |
| 9 | Xem văn bản trả lời | Link | Khi người dùng click `Số văn bản trả lời` của một dòng, Hệ thống mở [MH05 - Popup Xem trước tệp - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh05) với tiêu đề `Xem trước tệp tin: <Số / Ký hiệu văn bản trả lời>`. Popup hiển thị tệp đầu tiên có phần mở rộng `.pdf` trong `Tài liệu đính kèm văn bản trả lời chính thức` của hồ sơ, tức bản văn bản đã đóng dấu. |
| 10 | Xóa hồ sơ | Icon button | Nút chỉ dùng được khi hồ sơ chưa ở trạng thái `Đã ban hành văn bản trả lời`, theo [Quy tắc chung số 5 - Khóa hồ sơ đã hoàn thành - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt05).<br>Hệ thống mở [POPUP-CFM-001] với nội dung theo [MSG-CFM-SYS-001], trong đó `[Tên bản ghi]` là mã hồ sơ, ví dụ `Bạn có chắc chắn muốn xóa bản ghi YCHD-2026-0003 không?`.<br>- Khi người dùng click `Hủy bỏ`, Hệ thống đóng popup, không xóa.<br>- Khi người dùng click `Đồng ý`, Hệ thống xóa mềm hồ sơ (hồ sơ không còn hiển thị trên MH01, không tính vào báo cáo, dữ liệu vẫn được giữ trong cơ sở dữ liệu), đóng popup, tải lại lưới theo bộ lọc đang chọn và hiển thị [MSG-SUC-SYS-006] dạng Toast. |
| 11 | Kết xuất Excel | Button | **TH1 - Không có dữ liệu trả về:** lưới không có dòng nào. Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast. Không tạo tệp.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Hiển thị `"Đang tạo và tải tệp Excel báo cáo hướng dẫn chuyên môn..."` dạng Toast.<br>- Tạo tệp Excel theo [Quy tắc chung số 10 - Kết xuất Excel - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt10), tên tệp `DS_Yeu_cau_huong_dan_<ddmmyyyy của ngày kết xuất>.xlsx`, ví dụ `DS_Yeu_cau_huong_dan_18122026.xlsx`.<br>- Tệp gồm các cột `STT`, `Mã hồ sơ`, `Đơn vị gửi yêu cầu`, `Tóm tắt nội dung vướng mắc` (toàn văn), `Ngày tiếp nhận`, `Hạn xử lý`, `Số văn bản trả lời`, `Ngày ban hành`, `Người ký ban hành`, `Trích yếu nội dung văn bản trả lời`, `Từ khóa / Chủ đề nghiệp vụ` (các giá trị cách nhau bằng dấu phẩy), `Trạng thái` (theo giá trị hiển thị, kể cả `Quá hạn`). |
| 12 | Phân trang | Pagination | Khi người dùng click một nút trang, Hệ thống hiển thị trang đó. Khi người dùng đổi số bản ghi mỗi trang, Hệ thống hiển thị lại lưới từ trang 1 với số dòng mới. Bộ lọc đang áp dụng được giữ nguyên. |

---

<a id="hdtd-mh02"></a>
#### 4.3.2.33.3. MH02 - Màn hình Tiếp nhận, cập nhật yêu cầu hướng dẫn chuyên môn, nghiệp vụ

##### 4.3.2.33.3.1. Màn hình

![MH02 - Màn hình Tiếp nhận, cập nhật yêu cầu hướng dẫn chuyên môn, nghiệp vụ](images/HDTD_MH02_Tiep_nhan_yeu_cau_huong_dan.png)

*Ảnh minh họa màn hình ở chế độ thêm mới, trạng thái `Mới tiếp nhận`, khối II đang bị khóa.*

<a id="hdtd-mh02-mo-ta"></a>
##### 4.3.2.33.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề khối nhập liệu | String(255) | - | Theo chế độ | Control UI: Heading text.<br>- Vị trí: đầu khối nhập liệu, ngay dưới thanh tab, chữ xanh đậm, có gạch chân mảnh.<br>- Chế độ thêm mới: `Tiếp nhận yêu cầu hướng dẫn chuyên môn`, có biểu tượng dấu cộng trong vòng tròn.<br>- Khi mở hồ sơ đã có: `Chi tiết hồ sơ hướng dẫn chuyên môn`, có biểu tượng bút.<br>- Bên phải tiêu đề có nút `Đóng` (nút nhỏ nền xám, biểu tượng dấu ×). |
| **I. Khối Thông tin tiếp nhận yêu cầu (Công văn đến)** | - | - | - | Control UI: Section.<br>- Tiêu đề `Thông tin tiếp nhận yêu cầu (Công văn đến)`, chữ xanh đậm, gạch chân nét đứt.<br>- Hàng 1, 03 cột: `Mã quản lý hồ sơ`, `Đơn vị/Tổ chức gửi yêu cầu`, `Trạng thái xử lý hồ sơ`.<br>- Hàng 2, 02 cột: `Ngày tiếp nhận yêu cầu`, `Hạn xử lý / Trả lời`.<br>- Các hàng sau, mỗi trường một hàng: `Tóm tắt nội dung vướng mắc cần hướng dẫn`, `File đính kèm công văn yêu cầu`.<br>- Khối này đặc tả UC232. |
| Mã quản lý hồ sơ | String(50) | Có | Hệ thống tự sinh | Control UI: Input text.<br>- Read-only, nền xám.<br>- Cách sinh mã theo [Quy tắc chung số 7 - Mã hồ sơ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt07), ví dụ `YCHD-2026-0013`. |
| Đơn vị/Tổ chức gửi yêu cầu | Enum(String(255)) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Placeholder: `-- Chọn đơn vị --`.<br>- Gồm các cơ quan, tổ chức gửi công văn đề nghị hướng dẫn, ví dụ `Sở Tư pháp TP. Hà Nội`, `Sở Tư pháp Tỉnh Hà Nam`, `Sở Tư pháp Tỉnh Quảng Ninh`, `Sở Tư pháp TP. Hồ Chí Minh`, `Sở Tư pháp TP. Đà Nẵng`, `Sở Tư pháp Tỉnh Đồng Nai`. |
| Trạng thái xử lý hồ sơ | Enum(String(50)) | Có | `Mới tiếp nhận` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>Gồm:<br>+ `Mới tiếp nhận`<br>+ `Đang xử lý`<br>+ `Đã ban hành văn bản trả lời`<br>- Ý nghĩa và cách chuyển theo [Quy tắc chung số 3 - Trạng thái hồ sơ yêu cầu hướng dẫn - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt03).<br>- Khi giá trị là `Mới tiếp nhận`, các trường của khối II ở trạng thái Read-only hoặc Disabled. Khi giá trị khác, các trường của khối II được nhập. |
| Ngày tiếp nhận yêu cầu | Date | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Ngày cơ quan nhận công văn đề nghị hướng dẫn. Không được sau ngày hiện tại.<br>- Quy tắc nhập theo [Quy tắc chung số 9 - Kiểm tra ngày - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt09). |
| Hạn xử lý / Trả lời | Date | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Hạn phải ban hành văn bản trả lời. Không được trước `Ngày tiếp nhận yêu cầu`.<br>- Hệ thống dùng hạn này để xác định hồ sơ `Quá hạn` theo Quy tắc chung số 3. |
| Tóm tắt nội dung vướng mắc cần hướng dẫn | Text(4000) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nhập tóm tắt nội dung chi tiết...`.<br>- Phía trên ô có thanh định dạng gồm các nút `B` (in đậm), `I` (in nghiêng), `U` (gạch chân) và nút danh sách gạch đầu dòng.<br>- Ô cao tối thiểu 100 điểm ảnh, người dùng kéo góc dưới bên phải để đổi chiều cao. |
| File đính kèm công văn yêu cầu | List(File) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Vùng khung nét đứt có biểu tượng đám mây và dòng chữ `Kéo thả hoặc click vào đây để tải các file công văn đến (.pdf, tối đa 25MB)`.<br>- Bản quét công văn đề nghị hướng dẫn.<br>- Quy tắc tải, xem, gỡ tệp theo [Quy tắc chung số 6 - Tệp đính kèm - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt06). |
| **II. Khối Thông tin văn bản trả lời chuyên môn, nghiệp vụ (Công văn đi)** | - | - | - | Control UI: Section.<br>- Tiêu đề `Thông tin văn bản trả lời chuyên môn, nghiệp vụ (Công văn đi)`.<br>- Hàng 1, 03 cột: `Số / Ký hiệu văn bản trả lời`, `Ngày ban hành văn bản`, `Người ký ban hành`.<br>- Các hàng sau, mỗi trường một hàng: `Trích yếu nội dung văn bản trả lời`, `Từ khóa / Chủ đề nghiệp vụ vướng mắc`, `Tài liệu đính kèm văn bản trả lời chính thức`.<br>- Khối này đặc tả UC234. Văn bản trả lời là văn bản hướng dẫn chuyên môn, nghiệp vụ.<br>- Khi `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`, mọi trường của khối ở trạng thái Read-only hoặc Disabled và vùng tải tệp mờ đi. |
| Số / Ký hiệu văn bản trả lời | String(50) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Ví dụ: 12/BTP-ĐKGDBĐ`.<br>- Bắt buộc khi: người dùng click `Lưu & Hoàn thành`, hoặc click `Lưu nháp` khi `Trạng thái xử lý hồ sơ` là `Đã ban hành văn bản trả lời`. Dấu `*` đỏ luôn hiển thị cạnh nhãn.<br>- Read-only khi `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`. |
| Ngày ban hành văn bản | Date | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Bắt buộc khi: giống trường `Số / Ký hiệu văn bản trả lời`.<br>- Không được sau ngày hiện tại, không được trước `Ngày tiếp nhận yêu cầu`, theo Quy tắc chung số 9.<br>- Read-only khi `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`. |
| Người ký ban hành | String(255) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Họ và tên lãnh đạo ký...`.<br>- Bắt buộc khi: giống trường `Số / Ký hiệu văn bản trả lời`.<br>- Người dùng nhập họ tên và chức vụ của người ký, ví dụ `Nguyễn Văn A - Cục trưởng`.<br>- Read-only khi `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`. |
| Trích yếu nội dung văn bản trả lời | Text(2000) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nhập trích yếu chi tiết văn bản hướng dẫn...`.<br>- Bắt buộc khi: giống trường `Số / Ký hiệu văn bản trả lời`.<br>- Read-only khi `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`. |
| Từ khóa / Chủ đề nghiệp vụ vướng mắc | List(Enum(String(100))) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox group.<br>- Các ô đánh dấu xếp dọc trong một khung, khung có thanh cuộn khi nhiều hơn số dòng hiển thị.<br>Gồm:<br>+ `Quyền sử dụng đất`<br>+ `Tài sản gắn liền với đất`<br>+ `Phương tiện giao thông`<br>+ `Thẩm quyền đăng ký`<br>+ `Hồ sơ, thủ tục`<br>- Người dùng chọn được nhiều giá trị. Từ khóa giúp phân loại văn bản hướng dẫn theo chủ đề.<br>- Disabled khi `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`. |
| Tài liệu đính kèm văn bản trả lời chính thức | List(File) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Vùng khung nét đứt có biểu tượng đám mây và dòng chữ `Tải lên các file văn bản đóng dấu (.pdf) và bản thảo (.doc/.docx)`.<br>- Bắt buộc khi: giống trường `Số / Ký hiệu văn bản trả lời`. Khi đó hồ sơ phải có ít nhất 01 tệp.<br>- Bản văn bản trả lời đã đóng dấu dùng định dạng `.pdf`. Bản thảo dùng `.doc` hoặc `.docx`.<br>- Disabled khi `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`: vùng tải tệp mờ đi, con trỏ hiện dấu cấm, click không mở hộp chọn tệp.<br>- Quy tắc tải, xem, gỡ tệp theo Quy tắc chung số 6. |
| **III. Thanh nút** | - | - | - | Control UI: Thanh nút.<br>- Vị trí: cuối khối nhập liệu, bên phải, có đường kẻ mảnh phía trên.<br>Gồm, theo thứ tự từ trái sang phải:<br>+ `Hủy bỏ`: nút phụ nền xám.<br>+ `Lưu nháp`: nút viền xanh đậm.<br>+ `Lưu & Hoàn thành`: nút nền xanh lá, có biểu tượng dấu tích trong vòng tròn.<br>- `Lưu nháp` và `Lưu & Hoàn thành` bị ẩn khi hồ sơ đã ở trạng thái `Đã ban hành văn bản trả lời`, theo [Quy tắc chung số 5 - Khóa hồ sơ đã hoàn thành - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt05). |

<a id="hdtd-mh02-chuc-nang"></a>
##### 4.3.2.33.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | **Chế độ thêm mới** (người dùng click `Tiếp nhận yêu cầu` tại MH01): Hệ thống sinh mã hồ sơ, đặt `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`, để trống mọi trường còn lại, khóa khối II theo trạng thái và hiển thị đủ ba nút ở thanh nút.<br>**Chế độ cập nhật** (người dùng mở hồ sơ ở trạng thái `Mới tiếp nhận` hoặc `Đang xử lý`, kể cả hồ sơ đang hiển thị `Quá hạn`): Hệ thống hiển thị giá trị đang lưu của mọi trường và mọi tệp đã đính kèm, khóa hoặc mở khối II theo trạng thái, hiển thị đủ ba nút.<br>**Chế độ xem** (người dùng mở hồ sơ ở trạng thái `Đã ban hành văn bản trả lời`): Hệ thống hiển thị giá trị đang lưu và khóa hồ sơ theo [Quy tắc chung số 5 - Khóa hồ sơ đã hoàn thành - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt05). |
| 2 | Đổi trạng thái xử lý | Combobox | Khi người dùng chọn `Mới tiếp nhận`, Hệ thống chuyển mọi trường của khối II sang Read-only hoặc Disabled. Giá trị đã nhập ở khối II được giữ nguyên.<br>Khi người dùng chọn `Đang xử lý` hoặc `Đã ban hành văn bản trả lời`, Hệ thống cho nhập mọi trường của khối II.<br>Hệ thống chưa lưu trạng thái mới cho tới khi người dùng click `Lưu nháp` hoặc `Lưu & Hoàn thành`. |
| 3 | Tải tệp | Upload file | Áp dụng cho hai vùng `File đính kèm công văn yêu cầu` và `Tài liệu đính kèm văn bản trả lời chính thức`. Hệ thống kiểm tra từng tệp người dùng chọn.<br>**TH1 - Vượt dung lượng:** tệp lớn hơn 25MB. Hệ thống hiển thị `"Tệp tin "<tên tệp>" vượt quá dung lượng tối đa 25MB!"` dạng Toast màu đỏ. Không nhận tệp đó.<br>**TH2 - Sai định dạng tệp:** tệp không có phần mở rộng `.pdf`, `.doc`, `.docx`, `.xls`, `.xlsx`. Hệ thống hiển thị `"Định dạng file "<tên tệp>" không hợp lệ! Vui lòng tải lên file Văn bản/Bảng tính."` dạng Toast màu đỏ. Không nhận tệp đó.<br>**TH Hợp lệ:** Hệ thống thêm tệp vào danh sách tệp dưới vùng tải tệp theo [Quy tắc chung số 6 - Tệp đính kèm - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt06) và hiển thị `"Đã tải lên tệp "<tên tệp>" thành công."` dạng Toast. |
| 4 | Xem file | Link | Hệ thống mở [MH05 - Popup Xem trước tệp - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh05) với tệp của dòng đã click, tiêu đề `Xem trước tệp tin: <tên tệp>`. |
| 5 | Xóa file | Link | Liên kết chữ đỏ, bị ẩn ở chế độ xem. Hệ thống mở [POPUP-CFM-001] với nội dung `"Bạn có chắc chắn muốn gỡ bỏ file đính kèm này?"`.<br>- Khi người dùng click `Hủy bỏ`, Hệ thống đóng popup, giữ tệp.<br>- Khi người dùng click `Đồng ý`, Hệ thống bỏ dòng tệp khỏi danh sách và hiển thị `"Đã gỡ file đính kèm."` dạng Toast. Tệp chỉ bị gỡ khỏi hồ sơ khi người dùng lưu. |
| 6 | Lưu nháp | Button | **TH1 - Bỏ trống trường bắt buộc:** một trong các trường `Đơn vị/Tổ chức gửi yêu cầu`, `Ngày tiếp nhận yêu cầu`, `Hạn xử lý / Trả lời`, `Tóm tắt nội dung vướng mắc cần hướng dẫn` để trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô bị trống, theo [BR-VAL-001], và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>**TH2 - Dữ liệu ngày không hợp lệ:** một ô ngày vi phạm [Quy tắc chung số 9 - Kiểm tra ngày - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt09). Hệ thống hiển thị thông điệp theo quy tắc đó dạng Inline dưới ô lỗi. Không lưu.<br>**TH3 - Chọn trạng thái hoàn thành nhưng thiếu khối II:** `Trạng thái xử lý hồ sơ` là `Đã ban hành văn bản trả lời` và khối II chưa đủ thông tin bắt buộc. Hệ thống kiểm tra như TH4 của chức năng `Lưu & Hoàn thành`. Không lưu.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Chế độ thêm mới: cấp chính thức mã hồ sơ, tạo hồ sơ thuộc đơn vị của người dùng với trạng thái đang chọn.<br>- Chế độ cập nhật: lưu mọi giá trị và trạng thái đang chọn.<br>- Lưu các tệp đang có trong hai danh sách tệp, bỏ các tệp đã gỡ.<br>- Khi trạng thái đã lưu là `Đã ban hành văn bản trả lời`, khóa hồ sơ theo [Quy tắc chung số 5 - Khóa hồ sơ đã hoàn thành - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt05).<br>- Đóng MH02, hiển thị lại MH01 với bộ lọc đang chọn và hiển thị [MSG-SUC-SYS-001] dạng Toast. |
| 7 | Lưu & Hoàn thành | Button | **TH1 - Bỏ trống trường bắt buộc của khối I:** giống TH1 của `Lưu nháp`. Không lưu.<br>**TH2 - Dữ liệu ngày không hợp lệ:** giống TH2 của `Lưu nháp`. Không lưu.<br>**TH3 - Khối II đang bị khóa:** `Trạng thái xử lý hồ sơ` là `Mới tiếp nhận`. Hệ thống tự mở khối II như khi người dùng chọn `Đang xử lý`, rồi kiểm tra theo TH4. Không lưu khi khối II còn trống.<br>**TH4 - Bỏ trống trường bắt buộc của khối II:** một trong các trường `Số / Ký hiệu văn bản trả lời`, `Ngày ban hành văn bản`, `Người ký ban hành`, `Trích yếu nội dung văn bản trả lời` để trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô bị trống. Khi `Tài liệu đính kèm văn bản trả lời chính thức` chưa có tệp nào, Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới vùng tải tệp. Không lưu.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Lưu hồ sơ như TH Hợp lệ của `Lưu nháp`.<br>- Chuyển trạng thái hồ sơ sang `Đã ban hành văn bản trả lời` và khóa hồ sơ theo Quy tắc chung số 5.<br>- Đóng MH02, hiển thị lại MH01 và hiển thị `"Lưu và ban hành văn bản thành công. Hồ sơ đã được khóa cứng."` dạng Toast. |
| 8 | Hủy bỏ | Button | Hệ thống đóng MH02 mà không lưu, bỏ mọi thay đổi chưa lưu, kể cả tệp vừa tải và tệp vừa gỡ. Hệ thống hiển thị lại MH01 với bộ lọc và trang đang xem trước khi mở MH02. |
| 9 | Đóng | Button | Giống chức năng `Hủy bỏ`. |

---

<a id="hdtd-mh03"></a>
#### 4.3.2.33.4. MH03 - Màn hình Danh sách hồ sơ thẩm định, góp ý dự thảo

##### 4.3.2.33.4.1. Màn hình

![MH03 - Màn hình Danh sách hồ sơ thẩm định, góp ý dự thảo](images/HDTD_MH03_Danh_sach_tham_dinh_gop_y.png)

*Ảnh minh họa tab Thẩm định & Góp ý dự thảo với 12 hồ sơ mẫu, đang xem trang 1.*

<a id="hdtd-mh03-mo-ta"></a>
##### 4.3.2.33.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình, Thanh tab | - | - | - | Control UI: Page Header, Tab.<br>- Như dòng `Tiêu đề màn hình` và `Thanh tab` của [MH01 - Màn hình Danh sách yêu cầu hướng dẫn chuyên môn, nghiệp vụ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh01-mo-ta).<br>- Tab thứ hai của thanh tab đang được chọn. |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Tiêu đề `Bộ lọc tìm kiếm`, có biểu tượng phễu.<br>- Các trường xếp trên một lưới 04 cột rộng bằng nhau. Hàng 1: `Mã hồ sơ thẩm định/góp ý`, `Tên dự thảo văn bản/đề án/dự án`, `Cơ quan/Đơn vị chủ trì soạn thảo`, `Loại hình hồ sơ`. Hàng 2: `Trạng thái hồ sơ`.<br>- Hàng nút ở dưới cùng, bên phải: `Xóa bộ lọc`, `Tìm kiếm`.<br>- Khối không có tham số ngày. |
| Mã hồ sơ thẩm định/góp ý | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Ví dụ: TDGY-2026-0001`.<br>- Nhận chữ và số, không tự chèn dấu `/`.<br>- Tìm gần đúng theo mã hồ sơ, không phân biệt chữ hoa, chữ thường, bỏ dấu cách ở đầu và cuối chuỗi. |
| Tên dự thảo văn bản/đề án/dự án | String(500) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập từ khóa tên dự thảo...`.<br>- Tìm gần đúng theo `Tên dự thảo văn bản / đề án / dự án` của hồ sơ, không phân biệt chữ hoa, chữ thường. |
| Cơ quan/Đơn vị chủ trì soạn thảo | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập cơ quan chủ trì...`.<br>- Tìm gần đúng theo `Cơ quan/Đơn vị chủ trì soạn thảo` của hồ sơ, không phân biệt chữ hoa, chữ thường. |
| Loại hình hồ sơ | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Văn bản QPPL`<br>+ `Đề án`<br>+ `Dự án`<br>+ `Khác`<br>- Hồ sơ khớp khi `Loại hình hồ sơ` bằng giá trị đã chọn. |
| Trạng thái hồ sơ | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Chờ xử lý`<br>+ `Đang thẩm định`<br>+ `Đã hoàn thành ban hành văn bản góp ý`<br>- Ý nghĩa theo [Quy tắc chung số 4 - Trạng thái hồ sơ thẩm định, góp ý - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt04). |
| **II. Khối Danh sách hồ sơ thẩm định** | - | - | - | Control UI: Section.<br>- Tiêu đề `Danh sách hồ sơ thẩm định & góp ý dự thảo`, có biểu tượng cán cân.<br>- Thanh nút bên phải, ngay trên lưới: `Tiếp nhận dự thảo` (nút chính nền xanh đậm, biểu tượng dấu cộng) và `Kết xuất Excel` (nút viền, biểu tượng tệp Excel). |
| Lưới danh sách | - | - | - | Control UI: Data grid.<br>- Mỗi dòng là một hồ sơ thẩm định, góp ý thuộc phạm vi dữ liệu theo [Quy tắc chung số 2 - Phạm vi dữ liệu - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt02).<br>- Sắp xếp mặc định theo mã hồ sơ giảm dần.<br>- Khi không có hồ sơ khớp, lưới hiển thị 01 dòng căn giữa trên toàn bộ chiều rộng bảng với nội dung theo [MSG-INF-SYS-001] và ẩn thanh phân trang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| Mã hồ sơ | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Chữ xanh, in đậm. Click để mở MH04 của hồ sơ. |
| Tên dự thảo văn bản / đề án / dự án | String(500) | - | Theo bản ghi | Control UI: Label.<br>- In đậm. Khi tên dài hơn 80 ký tự, ô hiển thị 77 ký tự đầu kèm `...`.<br>- Tooltip: toàn văn tên, hiện khi rê chuột lên ô. |
| Cơ quan chủ trì soạn thảo | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của trường `Cơ quan/Đơn vị chủ trì soạn thảo`. |
| Loại hình hồ sơ | Enum(String(50)) | - | Theo bản ghi | Control UI: Label. |
| Ngày tiếp nhận | Date | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của trường `Ngày tiếp nhận hồ sơ`, định dạng `dd/mm/yyyy`. |
| Hạn hoàn thành | Date | - | Theo bản ghi | Control UI: Label.<br>- Giá trị của trường `Hạn hoàn thành thẩm định`, định dạng `dd/mm/yyyy`. |
| Kết luận thẩm định | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Chữ thường, viết hoa chữ cái đầu. `Không đạt` nền đỏ nhạt, chữ đỏ. `Đạt chất lượng` và `Đạt nhưng cần chỉnh sửa` nền xanh lá nhạt, chữ xanh lá.<br>- Hồ sơ chưa có kết luận thì ô hiển thị `-`. |
| Trạng thái hồ sơ | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Chữ thường, viết hoa chữ cái đầu. Màu theo giá trị:<br>+ `Chờ xử lý`: nền xám.<br>+ `Đang thẩm định`: nền xanh dương nhạt, chữ xanh dương.<br>+ `Đã hoàn thành ban hành văn bản góp ý`: nền xanh lá nhạt, chữ xanh lá. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>Gồm:<br>+ `Chỉnh sửa`: biểu tượng bút, viền xanh lá. Luôn hiển thị.<br>+ `Xóa`: biểu tượng thùng rác, viền đỏ. Disabled khi hồ sơ ở trạng thái `Đã hoàn thành ban hành văn bản góp ý`. |
| Thanh phân trang | - | - | 10 dòng mỗi trang | Control UI: Như Thanh phân trang (MH01). |

<a id="hdtd-mh03-chuc-nang"></a>
##### 4.3.2.33.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | Tab | Khi người dùng click tab `Thẩm định & Góp ý dự thảo`, Hệ thống hiển thị MH03 với bộ lọc theo giá trị mặc định, như TH Hợp lệ của `Tìm kiếm`. Lần mở tab sau trong cùng phiên làm việc, Hệ thống giữ bộ lọc và trang đang xem. |
| 2 | Tìm kiếm | Button | **TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị lưới theo dòng `Lưới danh sách` của bảng trên.<br>**TH Hợp lệ:** Hệ thống lọc hồ sơ thuộc phạm vi dữ liệu của người dùng theo mọi tham số có giá trị, kết hợp theo điều kiện «và», về trang 1 và hiển thị `"Tìm thấy <số hồ sơ> hồ sơ thẩm định."` dạng Toast. |
| 3 | Xóa bộ lọc | Button | Hệ thống để trống ba ô nhập, đặt `Loại hình hồ sơ` và `Trạng thái hồ sơ` về `Tất cả`, hiển thị lưới như TH Hợp lệ của `Tìm kiếm` và hiển thị `"Đã reset bộ lọc."` dạng Toast. |
| 4 | Tiếp nhận dự thảo | Button | Hệ thống mở [MH04 - Màn hình Tiếp nhận, cập nhật hồ sơ thẩm định, góp ý dự thảo - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh04) ở chế độ thêm mới. |
| 5 | Xem chi tiết hồ sơ | Link | Khi người dùng click `Mã hồ sơ` của một dòng, Hệ thống mở MH04 của hồ sơ đó. Hồ sơ ở trạng thái `Đã hoàn thành ban hành văn bản góp ý` được mở ở chế độ xem. |
| 6 | Chỉnh sửa | Icon button | Giống chức năng `Xem chi tiết hồ sơ`. |
| 7 | Xóa | Icon button | Nút chỉ dùng được khi hồ sơ chưa ở trạng thái `Đã hoàn thành ban hành văn bản góp ý`. Các bước giống chức năng `Xóa hồ sơ` của [MH01 - Màn hình Danh sách yêu cầu hướng dẫn chuyên môn, nghiệp vụ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh01-chuc-nang), ví dụ nội dung popup `Bạn có chắc chắn muốn xóa bản ghi TDGY-2026-0004 không?`. |
| 8 | Kết xuất Excel | Button | **TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast. Không tạo tệp.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Hiển thị `"Đang kết xuất và tải về Sổ theo dõi công tác thẩm định, góp ý dự thảo..."` dạng Toast.<br>- Tạo tệp Sổ theo dõi công tác thẩm định, góp ý dự thảo theo [Quy tắc chung số 10 - Kết xuất Excel - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt10), tên tệp `So_theo_doi_tham_dinh_gop_y_<ddmmyyyy của ngày kết xuất>.xlsx`.<br>- Tệp gồm các cột `STT`, `Mã hồ sơ`, `Tên dự thảo văn bản / đề án / dự án` (toàn văn), `Cơ quan chủ trì soạn thảo`, `Loại hình hồ sơ`, `Ngày tiếp nhận`, `Hạn hoàn thành`, `Kết luận thẩm định`, `Trạng thái hồ sơ`. |
| 9 | Phân trang | Pagination | Giống chức năng `Phân trang` của MH01. |

---

<a id="hdtd-mh04"></a>
#### 4.3.2.33.5. MH04 - Màn hình Tiếp nhận, cập nhật hồ sơ thẩm định, góp ý dự thảo

##### 4.3.2.33.5.1. Màn hình

![MH04 - Màn hình Tiếp nhận, cập nhật hồ sơ thẩm định, góp ý dự thảo](images/HDTD_MH04_Tiep_nhan_ho_so_tham_dinh.png)

*Ảnh minh họa màn hình ở chế độ thêm mới, trạng thái `Chờ xử lý`.*

<a id="hdtd-mh04-mo-ta"></a>
##### 4.3.2.33.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề khối nhập liệu | String(255) | - | Theo chế độ | Control UI: Heading text.<br>- Chế độ thêm mới: `Tiếp nhận dự thảo văn bản/đề án xin ý kiến`, có biểu tượng dấu cộng trong vòng tròn.<br>- Khi mở hồ sơ đã có: `Chi tiết hồ sơ thẩm định/góp ý`, có biểu tượng bút.<br>- Bên phải tiêu đề có nút `Đóng`. |
| **I. Khối Thông tin hồ sơ thẩm định** | - | - | - | Control UI: Section.<br>- Khối không có tiêu đề riêng.<br>- Hàng 1, 03 cột: `Mã hồ sơ thẩm định/góp ý`, `Loại hình hồ sơ`, `Trạng thái hồ sơ`.<br>- Hàng 2: `Tên dự thảo văn bản / đề án / dự án`.<br>- Hàng 3, 03 cột: `Cơ quan/Đơn vị chủ trì soạn thảo`, `Ngày tiếp nhận hồ sơ`, `Hạn hoàn thành thẩm định`.<br>- Các hàng sau: `Nội dung / Ý kiến thẩm định sơ bộ`, `Kết luận thẩm định`.<br>- Khác MH02, các trường của MH04 không bị khóa theo trạng thái `Chờ xử lý` hay `Đang thẩm định`. |
| Mã hồ sơ thẩm định/góp ý | String(50) | Có | Hệ thống tự sinh | Control UI: Input text.<br>- Read-only, nền xám.<br>- Cách sinh mã theo [Quy tắc chung số 7 - Mã hồ sơ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt07), ví dụ `TDGY-2026-0013`. |
| Loại hình hồ sơ | Enum(String(50)) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Placeholder: `-- Chọn loại hình --`.<br>Gồm:<br>+ `Văn bản QPPL`<br>+ `Đề án`<br>+ `Dự án`<br>+ `Khác` |
| Trạng thái hồ sơ | Enum(String(50)) | Có | `Chờ xử lý` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>Gồm:<br>+ `Chờ xử lý`<br>+ `Đang thẩm định`<br>+ `Đã hoàn thành ban hành văn bản góp ý`<br>- Ý nghĩa và cách chuyển theo [Quy tắc chung số 4 - Trạng thái hồ sơ thẩm định, góp ý - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt04). |
| Tên dự thảo văn bản / đề án / dự án | String(500) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Nhập tên đầy đủ của dự thảo văn bản...`.<br>- Ô rộng hết khối. |
| Cơ quan/Đơn vị chủ trì soạn thảo | Enum(String(255)) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Placeholder: `-- Chọn cơ quan --`.<br>- Gồm các cơ quan chủ trì soạn thảo gửi dự thảo xin ý kiến, ví dụ `Bộ Tài chính`, `Bộ Công an`, `Ngân hàng Nhà nước Việt Nam`, `Sở Tư pháp Tỉnh Hà Nam`. |
| Ngày tiếp nhận hồ sơ | Date | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Ngày nhận hồ sơ dự thảo. Không được sau ngày hiện tại, theo [Quy tắc chung số 9 - Kiểm tra ngày - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt09). |
| Hạn hoàn thành thẩm định | Date | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`.<br>- Hạn phải gửi văn bản góp ý, báo cáo thẩm định. Không được trước `Ngày tiếp nhận hồ sơ`. |
| Nội dung / Ý kiến thẩm định sơ bộ | Text(4000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nhập ghi chú ý kiến sơ bộ...`.<br>- Phía trên ô có thanh định dạng gồm các nút `B`, `I`, `U` và nút danh sách gạch đầu dòng, giống ô tóm tắt nội dung vướng mắc tại [MH02 - Màn hình Tiếp nhận, cập nhật yêu cầu hướng dẫn chuyên môn, nghiệp vụ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh02-mo-ta). |
| Kết luận thẩm định | Enum(String(50)) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Placeholder: `-- Chưa kết luận --`.<br>Gồm:<br>+ `Đạt chất lượng`<br>+ `Đạt nhưng cần chỉnh sửa`<br>+ `Không đạt`<br>- Bắt buộc khi: người dùng click `Lưu & Hoàn thành`, hoặc click `Lưu nháp` khi `Trạng thái hồ sơ` là `Đã hoàn thành ban hành văn bản góp ý`. |
| **II. Khối Hồ sơ dự thảo gốc gửi đến (Công văn đến)** | - | - | - | Control UI: Section.<br>- Tiêu đề `Hồ sơ dự thảo gốc gửi đến (Công văn đến)`, chữ xanh đậm, gạch chân nét đứt. |
| Tài liệu dự thảo gốc | List(File) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Dòng chữ trong vùng tải tệp: `Tải lên các file văn bản gốc đính kèm (.pdf, .doc, .docx)`.<br>- Quy tắc tải, xem, gỡ tệp theo [Quy tắc chung số 6 - Tệp đính kèm - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt06). |
| **III. Khối Văn bản báo cáo chính thức được ban hành (Công văn đi)** | - | - | - | Control UI: Section.<br>- Tiêu đề `Văn bản báo cáo chính thức được ban hành (Công văn đi)`. |
| Văn bản đóng góp ý kiến / báo cáo thẩm định chính thức | List(File) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Dòng chữ trong vùng tải tệp: `Tải lên các file báo cáo chính thức đã đóng dấu (.pdf)`.<br>- Bắt buộc khi: giống trường `Kết luận thẩm định`. Khi đó hồ sơ phải có ít nhất 01 tệp.<br>- Quy tắc tải, xem, gỡ tệp theo Quy tắc chung số 6. |
| **IV. Thanh nút** | - | - | - | Control UI: Thanh nút.<br>- Vị trí: cuối khối nhập liệu, bên phải.<br>Gồm, theo thứ tự từ trái sang phải:<br>+ `Xuất Sổ theo dõi hồ sơ`: nút viền xanh đậm, biểu tượng tệp Excel. Luôn hiển thị.<br>+ `Hủy bỏ`: nút phụ nền xám.<br>+ `Lưu nháp`: nút viền xanh đậm.<br>+ `Lưu & Hoàn thành`: nút nền xanh lá, có biểu tượng dấu tích.<br>- `Lưu nháp` và `Lưu & Hoàn thành` bị ẩn khi hồ sơ đã ở trạng thái `Đã hoàn thành ban hành văn bản góp ý`, theo [Quy tắc chung số 5 - Khóa hồ sơ đã hoàn thành - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt05). |

<a id="hdtd-mh04-chuc-nang"></a>
##### 4.3.2.33.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | **Chế độ thêm mới** (người dùng click `Tiếp nhận dự thảo` tại MH03): Hệ thống sinh mã hồ sơ, đặt `Trạng thái hồ sơ` là `Chờ xử lý`, để trống mọi trường còn lại và hiển thị đủ bốn nút.<br>**Chế độ cập nhật** (hồ sơ ở trạng thái `Chờ xử lý` hoặc `Đang thẩm định`): Hệ thống hiển thị giá trị đang lưu của mọi trường và mọi tệp đã đính kèm, cho sửa mọi trường trừ mã hồ sơ.<br>**Chế độ xem** (hồ sơ ở trạng thái `Đã hoàn thành ban hành văn bản góp ý`): Hệ thống hiển thị giá trị đang lưu và khóa hồ sơ theo [Quy tắc chung số 5 - Khóa hồ sơ đã hoàn thành - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt05). |
| 2 | Tải tệp, Xem file, Xóa file | Upload file | Giống chức năng `Tải tệp`, `Xem file`, `Xóa file` của [MH02 - Màn hình Tiếp nhận, cập nhật yêu cầu hướng dẫn chuyên môn, nghiệp vụ - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-mh02-chuc-nang), áp dụng cho hai vùng `Tài liệu dự thảo gốc` và `Văn bản đóng góp ý kiến / báo cáo thẩm định chính thức`. |
| 3 | Lưu nháp | Button | **TH1 - Bỏ trống trường bắt buộc:** một trong các trường `Loại hình hồ sơ`, `Tên dự thảo văn bản / đề án / dự án`, `Cơ quan/Đơn vị chủ trì soạn thảo`, `Ngày tiếp nhận hồ sơ`, `Hạn hoàn thành thẩm định` để trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô bị trống, theo [BR-VAL-001]. Không lưu.<br>**TH2 - Dữ liệu ngày không hợp lệ:** một ô ngày vi phạm [Quy tắc chung số 9 - Kiểm tra ngày - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt09). Hệ thống hiển thị thông điệp theo quy tắc đó dạng Inline dưới ô lỗi. Không lưu.<br>**TH3 - Chọn trạng thái hoàn thành nhưng thiếu kết luận hoặc văn bản:** `Trạng thái hồ sơ` là `Đã hoàn thành ban hành văn bản góp ý` và hồ sơ chưa đủ điều kiện hoàn thành. Hệ thống kiểm tra như TH3 của chức năng `Lưu & Hoàn thành`. Không lưu.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Chế độ thêm mới: cấp chính thức mã hồ sơ, tạo hồ sơ thuộc đơn vị của người dùng với trạng thái đang chọn.<br>- Chế độ cập nhật: lưu mọi giá trị và trạng thái đang chọn.<br>- Lưu các tệp đang có trong hai danh sách tệp, bỏ các tệp đã gỡ.<br>- Khi trạng thái đã lưu là `Đã hoàn thành ban hành văn bản góp ý`, ghi ngày hoàn thành theo [Quy tắc chung số 8 - Dữ liệu dùng cho báo cáo - Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](#hdtd-qt08) và khóa hồ sơ theo Quy tắc chung số 5.<br>- Đóng MH04, hiển thị lại MH03 và hiển thị [MSG-SUC-SYS-001] dạng Toast. |
| 4 | Lưu & Hoàn thành | Button | **TH1 - Bỏ trống trường bắt buộc:** giống TH1 của `Lưu nháp`. Không lưu.<br>**TH2 - Dữ liệu ngày không hợp lệ:** giống TH2 của `Lưu nháp`. Không lưu.<br>**TH3 - Chưa có kết luận hoặc văn bản chính thức:** `Kết luận thẩm định` để trống, hoặc `Văn bản đóng góp ý kiến / báo cáo thẩm định chính thức` chưa có tệp nào. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô `Kết luận thẩm định` hoặc dưới vùng tải tệp còn thiếu. Không lưu.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Lưu hồ sơ như TH Hợp lệ của `Lưu nháp`.<br>- Chuyển trạng thái hồ sơ sang `Đã hoàn thành ban hành văn bản góp ý`, ghi ngày hoàn thành và khóa hồ sơ theo Quy tắc chung số 5.<br>- Đóng MH04, hiển thị lại MH03 và hiển thị `"Hoàn thành thẩm định và ban hành văn bản thành công. Hồ sơ đã được khóa cứng."` dạng Toast. |
| 5 | Xuất Sổ theo dõi hồ sơ | Button | **TH1 - Hồ sơ chưa được lưu:** người dùng đang ở chế độ thêm mới và chưa lưu hồ sơ lần nào. Hệ thống hiển thị `"Vui lòng lưu hồ sơ trước khi xuất Sổ theo dõi hồ sơ."` dạng Toast. Không tạo tệp.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Hiển thị `"Đang xuất file Excel thông tin chi tiết hồ sơ thẩm định..."` dạng Toast.<br>- Tạo tệp Excel thông tin chi tiết của hồ sơ theo giá trị đang lưu, không lấy các thay đổi chưa lưu trên màn hình. Tên tệp `So_theo_doi_ho_so_<Mã hồ sơ>.xlsx`, ví dụ `So_theo_doi_ho_so_TDGY-2026-0003.xlsx`.<br>- Tệp gồm 02 cột `Thông tin` và `Giá trị`, mỗi trường của khối I tại MH04 một dòng, rồi một dòng `Tài liệu dự thảo gốc` và một dòng `Văn bản góp ý, báo cáo thẩm định chính thức` ghi tên các tệp, cách nhau bằng dấu phẩy.<br>- Tải tệp về máy người dùng và hiển thị [MSG-SUC-SYS-005] dạng Toast. |
| 6 | Hủy bỏ, Đóng | Button | Hệ thống đóng MH04 mà không lưu, bỏ mọi thay đổi chưa lưu, và hiển thị lại MH03 với bộ lọc và trang đang xem trước khi mở MH04. |

---

<a id="hdtd-mh05"></a>
#### 4.3.2.33.6. MH05 - Popup Xem trước tệp

##### 4.3.2.33.6.1. Màn hình

![MH05 - Popup Xem trước tệp](images/HDTD_MH05_Xem_truoc_tep.png)

*Ảnh minh họa popup mở khi người dùng click số văn bản trả lời `12/BTP-ĐKGDBĐ` tại MH01.*

<a id="hdtd-mh05-mo-ta"></a>
##### 4.3.2.33.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup Xem trước tệp** | - | - | - | Control UI: Popup.<br>- Popup mở khi người dùng click `Số văn bản trả lời` tại MH01, hoặc click `Xem file` tại MH02, MH04.<br>- Popup nằm giữa màn hình trên nền tối mờ, rộng khoảng 900 điểm ảnh, cao tối đa 80% chiều cao cửa sổ. |
| Tiêu đề popup | String(255) | - | Theo nơi mở | Control UI: Heading text.<br>- Thanh tiêu đề nền xanh đậm, chữ trắng in đậm.<br>- Nội dung `Xem trước tệp tin: <tên>`, trong đó `<tên>` là tên tệp khi mở từ `Xem file`, hoặc số, ký hiệu văn bản khi mở từ `Số văn bản trả lời`.<br>- Bên phải thanh tiêu đề có nút đóng biểu tượng dấu ×. |
| Vùng xem tệp | - | - | - | Control UI: Document viewer.<br>- Nền xám nhạt, nội dung tệp hiển thị trên trang giấy trắng khổ A4 ở giữa.<br>- Hệ thống hiển thị nội dung của tệp đã đính kèm. Khi nội dung dài hơn vùng xem, người dùng cuộn dọc trong popup. Thanh tiêu đề giữ cố định khi cuộn.<br>- Popup chỉ để xem, không có nút tải tệp. |

<a id="hdtd-mh05-chuc-nang"></a>
##### 4.3.2.33.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng popup | Icon button | Khi người dùng click nút dấu × trên thanh tiêu đề, Hệ thống đóng popup và giữ nguyên màn hình bên dưới cùng các giá trị đang nhập. |
