### 4.3.2.28. UC270_UC291 - Báo cáo quản lý Biện pháp bảo đảm

#### 4.3.2.28.1. Mục đích

\- Cho phép người dùng được phân quyền lập, xem, kết xuất và in 16 báo cáo quản lý về đăng ký và cung cấp thông tin biện pháp bảo đảm theo kỳ báo cáo và các tham số lọc.

\- Mỗi báo cáo là một menu con của nhóm menu `Biện pháp bảo đảm > Báo cáo quản lý` trên Website Quản trị và được đặc tả là một màn hình trong tài liệu này:

+ MH01 (UC270, WebAdmin-111): [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01).
+ MH02 (UC271, WebAdmin-112): [MH02 - Báo cáo thống kê yêu cầu cung cấp thông tin về biện pháp bảo đảm - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh02).
+ MH03 (UC272, WebAdmin-113): [MH03 - Báo cáo quy mô bên bảo đảm - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh03).
+ MH04 (UC273, WebAdmin-114): [MH04 - Báo cáo đăng ký yêu cầu tạm dừng, dừng, không thực hiện đăng ký - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh04).
+ MH05 (UC274, WebAdmin-115): [MH05 - Báo cáo giá trị nghĩa vụ được bảo đảm - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh05).
+ MH06 (UC275, WebAdmin-116): [MH06 - Báo cáo về tổ chức, cá nhân không thường xuyên - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh06).
+ MH07 (UC276, WebAdmin-117): [MH07 - Báo cáo thu phí tổ chức, cá nhân không thường xuyên - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh07).
+ MH08 (UC280, WebAdmin-121): [MH08 - Báo cáo cung cấp thông tin về biện pháp bảo đảm cho tổ chức - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh08).
+ MH09 (UC281, WebAdmin-122): [MH09 - Báo cáo cung cấp thông tin về biện pháp bảo đảm cho cá nhân - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh09).
+ MH10 (UC282, WebAdmin-123): [MH10 - Báo cáo thống kê kết quả đăng ký biện pháp bảo đảm, hợp đồng - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh10).
+ MH11 (UC283, WebAdmin-124): [MH11 - Báo cáo thống kê kết quả đăng ký theo loại hình biện pháp bảo đảm - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh11).
+ MH12 (UC284, WebAdmin-125): [MH12 - Báo cáo đăng ký số lượng văn bản thông báo kê biên tài sản thi hành án - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh12).
+ MH13 (UC285, WebAdmin-126): [MH13 - Báo cáo số lượng văn bản chứng nhận đăng ký đã cấp - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh13).
+ MH14 (UC286, WebAdmin-127): [MH14 - Báo cáo thống kê kết quả đăng ký theo loại tài sản - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh14).
+ MH15 (UC290, WebAdmin-131): [MH15 - Báo cáo thống kê danh sách hồ sơ chưa xóa - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh15).
+ MH16 (UC291, WebAdmin-132): [MH16 - Báo cáo thống kê danh sách hồ sơ đã xóa - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh16).

\- Các báo cáo có hai kiểu:

+ Báo cáo thống kê (MH01, MH02, MH03, MH04, MH05, MH07, MH10, MH11, MH12, MH13, MH14): bảng số liệu đếm hoặc cộng theo nhóm. Mỗi dòng là một giá trị của chiều người dùng chọn tại trường `Thống kê theo`, dòng cuối là `Tổng cộng`.
+ Báo cáo danh sách (MH06, MH08, MH09, MH15, MH16): bảng liệt kê từng hồ sơ hoặc yêu cầu, có phân trang.

\- Báo cáo quản lý phục vụ theo dõi, điều hành; không thay thế biểu mẫu báo cáo theo quy định pháp luật.

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền truy cập menu của báo cáo tương ứng trong nhóm menu `Biện pháp bảo đảm > Báo cáo quản lý`.

*c. Quy tắc chung*

<a id="bcql-bpbd-qt01"></a>
1. **Phạm vi dữ liệu:** Hệ thống chỉ tính và chỉ hiển thị dữ liệu thuộc phạm vi dữ liệu của người dùng theo [Phạm vi dữ liệu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-pham-vi). Đơn vị của hồ sơ, yêu cầu, văn bản xác định theo [Đơn vị của bản ghi - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-don-vi-ban-ghi).
   - Khi người dùng thuộc một Trung tâm đăng ký giao dịch, tài sản, Hệ thống chỉ tính dữ liệu của Trung tâm đó. Trường `Đơn vị giải quyết` ở khối tham số mở rộng được đặt sẵn tên Trung tâm của người dùng và ở trạng thái Disabled.
   - Khi người dùng thuộc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, Hệ thống tính dữ liệu của cả 03 Trung tâm theo [Trung tâm giao dịch bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-08) [DM_08]. Người dùng chọn được `Tất cả` hoặc một Trung tâm tại trường `Đơn vị giải quyết`.

<a id="bcql-bpbd-qt02"></a>
2. **Kỳ báo cáo và mốc ngày:** Kỳ báo cáo gồm cả ngày `Từ ngày` và ngày `Đến ngày`.
   - Mỗi báo cáo dùng một mốc ngày riêng, ghi tại dòng `Từ ngày` trong bảng "Mô tả thông tin trên màn hình" của màn hình đó.
   - Hồ sơ, yêu cầu, văn bản có mốc ngày nằm trong kỳ báo cáo và thỏa mọi tham số lọc thì được tính vào báo cáo.
   - Trạng thái, kết quả, tình trạng của hồ sơ lấy theo dữ liệu tại thời điểm người dùng xem báo cáo.

<a id="bcql-bpbd-qt03"></a>
3. **Đếm một lần:** Mỗi hồ sơ, yêu cầu hoặc văn bản chỉ được đếm một lần trong một ô của bảng số liệu.
   - Ngoại lệ là chiều `Loại tài sản`, vì một hồ sơ có thể có nhiều loại tài sản. Hồ sơ có nhiều loại tài sản được đếm ở mọi cột hoặc dòng loại tài sản mà hồ sơ có. Vì vậy tổng các cột hoặc các dòng loại tài sản có thể lớn hơn cột tổng hoặc dòng `Tổng cộng`.
   - Khi `Thống kê theo` là `Loại tài sản`, dòng `Tổng cộng` vẫn đếm mỗi hồ sơ một lần.

<a id="bcql-bpbd-qt04"></a>
4. **Thống kê theo:** Áp dụng cho báo cáo thống kê. Trường `Thống kê theo` quyết định các dòng của bảng số liệu:
   - `Đơn vị giải quyết`: mỗi Trung tâm thuộc phạm vi dữ liệu của người dùng là một dòng, theo thứ tự của [DM_08].
   - `Tháng`: mỗi tháng là một dòng, hiển thị `Tháng MM/yyyy`, từ tháng của `Từ ngày` tới tháng của `Đến ngày`.
   - Chiều khác: mỗi giá trị của tham số lọc cùng tên là một dòng, theo đúng thứ tự giá trị của tham số đó.
   - Dòng có số liệu bằng 0 vẫn hiển thị.
   - Khi người dùng lọc một giá trị của chính chiều đang chọn tại `Thống kê theo`, bảng chỉ còn dòng của giá trị đó.
   - Tiêu đề cột (2) của bảng là tên chiều đang chọn.
   - Dòng cuối là `Tổng cộng`, in đậm, ô STT để trống. Mỗi ô của dòng `Tổng cộng` tính trên toàn bộ dữ liệu của báo cáo theo quy tắc số 3.

<a id="bcql-bpbd-qt05"></a>
5. **Nhóm kết quả giải quyết:** Hệ thống xếp hồ sơ, yêu cầu, văn bản vào một trong ba nhóm kết quả theo trạng thái tại thời điểm lập báo cáo:
   - `Đã đăng ký`: trạng thái `Hoàn thành`. Với yêu cầu cung cấp thông tin, nhóm này hiển thị là `Đã cung cấp`. Với văn bản thông báo kê biên, nhóm này nghĩa là thông tin kê biên đã được cập nhật vào Cơ sở dữ liệu về biện pháp bảo đảm.
   - `Bị từ chối`: trạng thái `Bị từ chối`.
   - `Đang giải quyết`: đã được tiếp nhận nhưng chưa thuộc hai nhóm trên, gồm các trạng thái `Chờ giải quyết`, `Chờ duyệt`, `Duyệt chờ ký`, `Chờ ký`, `Bị trả lại`.
   - Hồ sơ ở trạng thái `Lưu nháp` hoặc `Chờ thanh toán` chưa được tiếp nhận nên không được tính vào báo cáo.

<a id="bcql-bpbd-qt06"></a>
6. **Định dạng hiển thị:** Số lượng và số tiền là số nguyên, phân cách hàng nghìn bằng dấu chấm, căn phải, ví dụ `1.250`.
   - Số tiền hiển thị theo đơn vị ghi tại dòng `Đơn vị tính` của biểu: `đồng`, riêng cột tổng giá trị tại MH05 là `triệu đồng`.
   - Ngày hiển thị theo định dạng `dd/mm/yyyy`.

<a id="bcql-bpbd-qt07"></a>
7. **Báo cáo danh sách:** Áp dụng cho MH06, MH08, MH09, MH15, MH16.
   - Bảng sắp xếp theo mốc ngày giảm dần (mới nhất lên đầu). Người dùng không sắp xếp lại bằng cách click tiêu đề cột.
   - Thanh phân trang ở dưới bảng gồm: dòng chữ `Hiển thị a–b / n bản ghi`; ô chọn số bản ghi mỗi trang `15`, `30`, `50` (mặc định `15`) kèm chữ `bản ghi/trang`; các nút `«`, `‹`, tối đa 05 nút số trang, `›`, `»`.
   - Khi người dùng đổi số bản ghi mỗi trang hoặc click `Xem báo cáo`, bảng về trang 1.
   - Dòng `Tổng số: n <đơn vị đếm>` hiển thị ở bên trái, ngang hàng với dòng `Đơn vị tính`.
   - Kết xuất Excel, kết xuất PDF và In lấy toàn bộ bản ghi thỏa điều kiện, không chỉ trang đang xem.

<a id="bcql-bpbd-qt08"></a>
8. **Không có dữ liệu:** Khi không có hồ sơ, yêu cầu, văn bản nào thỏa điều kiện (cột tổng của dòng `Tổng cộng` bằng 0, hoặc `Tổng số` của báo cáo danh sách bằng 0), Hệ thống thực hiện:
   - Bảng chỉ hiển thị 01 dòng căn giữa trên toàn bộ chiều rộng bảng với nội dung theo [MSG-INF-SYS-001], không có dòng `Tổng cộng`.
   - Với báo cáo danh sách, thanh phân trang hiển thị `Hiển thị 0–0 / 0 bản ghi` và các nút chuyển trang ở trạng thái Disabled.
   - Khi người dùng click `Kết xuất Excel`, `Kết xuất PDF` hoặc `In báo cáo`, Hệ thống hiển thị [MSG-WRN-SYS-002] dạng Toast, không tạo tệp và không mở bản in.

<a id="bcql-bpbd-qt09"></a>
9. **Kết xuất và In:** Kết xuất theo [BR-EXP-041]. Ngoại lệ: báo cáo quản lý Biện pháp bảo đảm chỉ có hai định dạng Excel và PDF, không có DOC.
   - Tệp kết xuất và bản in có cùng nội dung với biểu báo cáo đang hiển thị: phần đầu biểu, tiêu đề, dòng kỳ, dòng phạm vi, `Đơn vị tính`, dòng `Tổng số` (báo cáo danh sách), bảng số liệu, `Ghi chú` và khối ký.
   - Tên tệp là `<Tiền tố>_<ddmmyyyy của Từ ngày>_<ddmmyyyy của Đến ngày>.xlsx` hoặc `.pdf`. Tiền tố của từng báo cáo ghi tại chức năng `Kết xuất Excel` của màn hình đó. Khi `Từ ngày` hoặc `Đến ngày` để trống (MH15), phần ngày tương ứng thay bằng ngày hiện tại.
   - Tệp Excel dùng phông Times New Roman cỡ 12.
   - Tệp PDF và bản in dùng khổ A4 nằm ngang, lề 12 mm. Bản in không có đường dẫn trang, thanh tiêu đề, khối bộ lọc, thanh phân trang và Toast.
   - Khi kết xuất thành công, Hệ thống tải tệp về máy người dùng và hiển thị [MSG-SUC-SYS-005] dạng Toast.

<a id="bcql-bpbd-qt10"></a>
10. **Tham số không hợp lệ:** Khi `Từ ngày` hoặc `Đến ngày` rơi vào một trong các trường hợp lỗi của chức năng `Xem báo cáo` tại MH01, Hệ thống không cập nhật biểu, không kết xuất và không mở bản in. Ô ngày bị lỗi có viền đỏ, thông điệp lỗi hiển thị dạng Inline dưới ô.

---

<a id="bcql-bpbd-mh01"></a>
#### 4.3.2.28.2. MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa)

##### 4.3.2.28.2.1. Màn hình

![MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa)](images/BCQL_BPBD_MH01_Thong_ke_so_luong_ho_so_dang_ky.png)

<a id="bcql-bpbd-mh01-mo-ta"></a>
##### 4.3.2.28.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Tiêu đề khối `BỘ LỌC TÌM KIẾM`; ở góc phải tiêu đề có chữ `Thu gọn` hoặc `Mở rộng`.<br>- Mặc định hiển thị dạng mở rộng.<br>- Khi thu gọn, các giá trị lọc đã nhập được giữ nguyên. |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control, gồm 05 nút liền nhau, chọn một.<br>- Nhãn đứng trước nhóm nút: `Chọn nhanh kỳ:`.<br>Gồm:<br>+ `Hôm nay`: Từ ngày và Đến ngày là ngày hiện tại.<br>+ `Tháng này`: Từ ngày là ngày đầu tháng hiện tại, Đến ngày là ngày hiện tại.<br>+ `Tháng trước`: Từ ngày là ngày đầu tháng trước, Đến ngày là ngày cuối tháng trước.<br>+ `Quý này`: Từ ngày là ngày đầu của tháng đầu quý hiện tại, Đến ngày là ngày hiện tại.<br>+ `Năm nay`: Từ ngày là ngày 01/01 của năm hiện tại, Đến ngày là ngày hiện tại.<br>- Nút đang chọn được tô nền.<br>- Khi người dùng sửa tay `Từ ngày` hoặc `Đến ngày`, không nút nào còn ở trạng thái đang chọn. |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Lịch chọn không cho chọn ngày sau ngày hiện tại.<br>- Mốc ngày của báo cáo này là `Thời điểm tiếp nhận hồ sơ`: thời điểm Hệ thống tiếp nhận hồ sơ (hồ sơ trực tuyến và dịch vụ công: thời điểm khách hàng nộp thành công; hồ sơ trực tiếp: thời điểm người dùng hoàn tất tiếp nhận hồ sơ giấy). |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Lịch chọn không cho chọn ngày sau ngày hiện tại. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại đăng ký`<br>+ `Nguồn tiếp nhận`<br>+ `Kết quả giải quyết`<br>+ `Loại người yêu cầu`<br>+ `Loại tài sản`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Gồm `Tất cả` và 03 Trung tâm theo [Trung tâm giao dịch bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-08) [DM_08].<br>- Lọc theo đơn vị của hồ sơ, yêu cầu, văn bản.<br>- Giá trị mặc định và trạng thái Disabled theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt01). |
| Loại đăng ký | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đăng ký lần đầu`<br>+ `Đăng ký thay đổi`<br>+ `Xóa đăng ký`<br>- Giá trị lấy từ [Loại hình đăng ký - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-04) [DM_04].<br>- Lọc theo loại đăng ký của hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| Kết quả giải quyết | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã đăng ký`<br>+ `Bị từ chối`<br>+ `Đang giải quyết`<br>- Lọc theo nhóm kết quả của hồ sơ tại thời điểm lập báo cáo, cách xếp nhóm theo [Quy tắc chung số 5 - Nhóm kết quả giải quyết - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt05). |
| Loại người yêu cầu | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tổ chức`<br>+ `Cá nhân`<br>- Lọc theo loại chủ thể của người yêu cầu đứng tên trên hồ sơ. |
| Loại tài sản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`<br>+ `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`<br>+ `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`<br>+ `Cây hằng năm, công trình tạm`<br>+ `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`<br>+ `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`<br>+ `Các động sản khác (tiền và giấy tờ có giá, hàng tiêu dùng, kim khí quý, đá quý, nguyên nhiên vật liệu, nông sản, máy móc thiết bị, chứng khoán không đăng ký tập trung...)`<br>- Giá trị lấy từ [Loại tài sản bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-07) [DM_07].<br>- Hồ sơ có nhiều tài sản được lọc ra khi có ít nhất 01 tài sản thuộc loại đã chọn. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Biểu hiển thị dưới khối bộ lọc, theo bố cục của bản in. |
| Phần đầu biểu | String(255) | - | Theo tài khoản đăng nhập | Control UI: Label.<br>- Bên trái, căn giữa trong phần của mình: dòng 1 `BỘ TƯ PHÁP`; dòng 2 là tên đơn vị của người dùng (Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước hoặc tên Trung tâm), in hoa, in đậm.<br>- Bên phải: dòng 1 `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM`; dòng 2 `Độc lập - Tự do - Hạnh phúc`, in đậm. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ SỐ LƯỢNG HỒ SƠ ĐĂNG KÝ VỀ BIỆN PHÁP BẢO ĐẢM (ĐĂNG KÝ LẦN ĐẦU, THAY ĐỔI, XÓA)` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Dòng kỳ báo cáo | String(100) | - | Theo bộ lọc | Control UI: Label.<br>- Hiển thị `Từ ngày dd/mm/yyyy đến ngày dd/mm/yyyy` theo kỳ đã áp dụng, căn giữa, in nghiêng, dưới tiêu đề biểu.<br>- Với báo cáo không bắt buộc kỳ (MH15), khi `Từ ngày` hoặc `Đến ngày` để trống thì phần ngày tương ứng hiển thị `…`. |
| Dòng phạm vi | String(500) | - | Theo bộ lọc | Control UI: Label.<br>- Vị trí: dưới dòng kỳ báo cáo.<br>- Bắt đầu bằng `Đơn vị: ` kèm tên Trung tâm đã chọn, hoặc `Đơn vị: Tất cả các Trung tâm` khi chọn `Tất cả`.<br>- Mỗi tham số mở rộng khác `Tất cả` được nối thêm dạng `<Nhãn tham số>: <giá trị>`.<br>- Khi `Từ khóa` có giá trị, nối thêm `Từ khóa: "<từ khóa>"`.<br>- Các phần ngăn cách nhau bằng dấu gạch đứng `\|` có một dấu cách ở mỗi bên. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo loại đăng ký`; `Theo nguồn tiếp nhận`; `Kết quả giải quyết`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số hồ sơ tiếp nhận | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Lần đầu (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Đăng ký lần đầu`. |
| (5) Thay đổi (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Đăng ký thay đổi`. |
| (6) Xóa (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Xóa đăng ký`. |
| (7) Trực tuyến (nhóm `Theo nguồn tiếp nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nguồn tiếp nhận `Trực tuyến`. |
| (8) Dịch vụ công (nhóm `Theo nguồn tiếp nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nguồn tiếp nhận `Dịch vụ công`. |
| (9) Trực tiếp (nhóm `Theo nguồn tiếp nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nguồn tiếp nhận `Trực tiếp`. |
| (10) Đã đăng ký (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Đã đăng ký`. |
| (11) Bị từ chối (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Bị từ chối`. |
| (12) Đang giải quyết (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Đang giải quyết`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) = (7) + (8) + (9) = (10) + (11) + (12).`<br>- `Đăng ký văn bản thông báo xử lý tài sản không thuộc phạm vi báo cáo này.` |
| Khối ký | String(255) | - | Theo tài khoản đăng nhập | Control UI: Label.<br>- Vị trí: dưới `Ghi chú`.<br>- Bên trái: `NGƯỜI LẬP BIỂU`; dòng dưới `(Ký, ghi rõ họ tên)`; dưới cùng là họ tên của người dùng đang đăng nhập.<br>- Bên phải: `<Địa danh>, ngày dd tháng mm năm yyyy` theo ngày hiện tại; dòng dưới `THỦ TRƯỞNG ĐƠN VỊ`; dòng dưới `(Ký, ghi rõ họ tên, đóng dấu)`.<br>- Địa danh là tỉnh, thành phố nơi đặt Trung tâm đang chọn tại `Đơn vị giải quyết`. Khi chọn `Tất cả`, địa danh là `Hà Nội`. |

<a id="bcql-bpbd-mh01-chuc-nang"></a>
##### 4.3.2.28.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn/Mở rộng bộ lọc | Link | Khi người dùng click tiêu đề khối `BỘ LỌC TÌM KIẾM`, Hệ thống thu gọn khối nếu đang mở rộng và mở rộng khối nếu đang thu gọn. Giá trị lọc được giữ nguyên. |
| 2 | Chọn nhanh kỳ | Button | Khi người dùng click một nút chọn nhanh kỳ, Hệ thống điền `Từ ngày`, `Đến ngày` theo cách tính tại trường `Chọn nhanh kỳ`, tô nền nút đang chọn và cập nhật biểu ngay như TH Hợp lệ của chức năng `Xem báo cáo`. Người dùng không cần click `Xem báo cáo`. |
| 3 | Tham số mở rộng | Button | Khi khối tham số mở rộng đang ẩn, nút có nhãn `Tham số mở rộng`. Người dùng click thì Hệ thống hiển thị khối và đổi nhãn nút thành `Ẩn tham số mở rộng`. Người dùng click lần nữa thì Hệ thống ẩn khối và đổi lại nhãn. Giá trị đã chọn trong khối được giữ nguyên khi ẩn. |
| 4 | Xem báo cáo | Button | Nút đặt ở cuối khối bộ lọc, có biểu tượng biểu đồ cột.<br>**TH1 - Bỏ trống trường bắt buộc:** `Từ ngày` hoặc `Đến ngày` để trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô bị trống. Không cập nhật biểu.<br>**TH2 - Dữ liệu sai định dạng:** ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật, ví dụ `31/02/2026`. Hệ thống hiển thị `"Ngày không đúng định dạng dd/mm/yyyy."` dạng Inline dưới ô đó. Không cập nhật biểu.<br>**TH3 - Ngày lớn hơn ngày hiện tại:** `Đến ngày` sau ngày hiện tại. Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô `Đến ngày`. Không cập nhật biểu.<br>**TH4 - Khoảng ngày không hợp lệ:** `Từ ngày` sau `Đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày`. Không cập nhật biểu.<br>**TH5 - Không có dữ liệu trả về:** Hệ thống hiển thị biểu theo [Quy tắc chung số 8 - Không có dữ liệu - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt08).<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Bỏ viền đỏ và thông điệp lỗi của các ô ngày.<br>- Tính lại số liệu theo kỳ báo cáo, `Thống kê theo` hoặc `Từ khóa`, và các tham số mở rộng đang chọn.<br>- Cập nhật dòng kỳ báo cáo, dòng phạm vi, bảng và `Ghi chú` của biểu.<br>- Hiển thị `"Đã cập nhật báo cáo theo tham số."` dạng Toast. |
| 5 | Xóa bộ lọc | Button | Hệ thống đặt lại mọi trường của khối bộ lọc về giá trị mặc định: kỳ về `Tháng này`; `Thống kê theo` về `Đơn vị giải quyết` (báo cáo thống kê); `Từ khóa` để trống (báo cáo danh sách); mọi tham số mở rộng về `Tất cả`, riêng `Đơn vị giải quyết` theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt01). Sau đó Hệ thống cập nhật biểu như TH Hợp lệ của `Xem báo cáo` nhưng không hiển thị Toast. Số bản ghi mỗi trang của báo cáo danh sách được giữ nguyên. |
| 6 | Kết xuất | Button/Menu | Nút `Kết xuất` có mũi tên xuống, đặt ở bên phải thanh tiêu đề màn hình. Khi người dùng click, Hệ thống mở menu gồm `Kết xuất Excel` và `Kết xuất PDF`. Khi người dùng click ra ngoài menu, menu đóng lại. |
| 7 | Kết xuất Excel | Menu item | **TH1 - Tham số không hợp lệ:** theo [Quy tắc chung số 10 - Tham số không hợp lệ - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt10).<br>**TH2 - Không có dữ liệu trả về:** theo [Quy tắc chung số 8 - Không có dữ liệu - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt08).<br>**TH Hợp lệ:** Hệ thống tạo tệp Excel theo [Quy tắc chung số 9 - Kết xuất và In - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt09), tiền tố tên tệp `BC_Thong_ke_HS_dang_ky`, theo tham số đang áp dụng trên biểu. |
| 8 | Kết xuất PDF | Menu item | Giống chức năng `Kết xuất Excel`. Khác: Hệ thống tạo tệp `.pdf` theo [Quy tắc chung số 9 - Kết xuất và In - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt09). |
| 9 | In báo cáo | Button | Nút đặt ở bên phải nút `Kết xuất`.<br>**TH1 - Tham số không hợp lệ:** theo [Quy tắc chung số 10 - Tham số không hợp lệ - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt10).<br>**TH2 - Không có dữ liệu trả về:** theo [Quy tắc chung số 8 - Không có dữ liệu - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt08).<br>**TH Hợp lệ:** Hệ thống mở hộp thoại in của trình duyệt với nội dung biểu theo [Quy tắc chung số 9 - Kết xuất và In - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt09). |

---

<a id="bcql-bpbd-mh02"></a>
#### 4.3.2.28.3. MH02 - Báo cáo thống kê yêu cầu cung cấp thông tin về biện pháp bảo đảm

##### 4.3.2.28.3.1. Màn hình

![MH02 - Báo cáo thống kê yêu cầu cung cấp thông tin về biện pháp bảo đảm](images/BCQL_BPBD_MH02_Thong_ke_yeu_cau_cung_cap_thong_tin.png)

<a id="bcql-bpbd-mh02-mo-ta"></a>
##### 4.3.2.28.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm tiếp nhận yêu cầu`: thời điểm Hệ thống tiếp nhận yêu cầu cung cấp thông tin, xác định như mốc ngày của MH01. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Tiêu chí tìm kiếm`<br>+ `Nguồn tiếp nhận`<br>+ `Loại người yêu cầu`<br>+ `Mã số sử dụng CSDL`<br>+ `Kết quả giải quyết`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Tiêu chí tìm kiếm | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Số đăng ký`<br>+ `Bên bảo đảm`<br>+ `Số khung`<br>- Lọc theo tiêu chí khách hàng chọn khi lập yêu cầu cung cấp thông tin. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| Loại người yêu cầu | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tổ chức`<br>+ `Cá nhân`<br>- Lọc theo loại chủ thể của người yêu cầu đứng tên trên hồ sơ. |
| Mã số sử dụng CSDL | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Sử dụng thường xuyên`<br>+ `Sử dụng một lần`<br>+ `Cơ quan`<br>+ `Không có mã số`<br>- `Sử dụng thường xuyên`, `Sử dụng một lần` là giá trị cố định của Loại mã số sử dụng CSDL, không lấy từ danh mục. `Cơ quan` là mã số cấp cho cơ quan nhà nước. `Không có mã số` là yêu cầu nộp không dùng mã số sử dụng CSDL.<br>- Lọc theo loại mã số người yêu cầu dùng khi nộp yêu cầu. |
| Kết quả giải quyết | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã cung cấp`<br>+ `Bị từ chối`<br>+ `Đang giải quyết`<br>- `Đã cung cấp` tương ứng nhóm `Đã đăng ký` của hồ sơ đăng ký, cách xếp nhóm theo [Quy tắc chung số 5 - Nhóm kết quả giải quyết - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt05). |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ YÊU CẦU CUNG CẤP THÔNG TIN VỀ BIỆN PHÁP BẢO ĐẢM` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Yêu cầu` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo tiêu chí tìm kiếm`; `Theo nguồn tiếp nhận`; `Kết quả giải quyết`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số yêu cầu tiếp nhận | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Số đăng ký (nhóm `Theo tiêu chí tìm kiếm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có tiêu chí tìm kiếm `Số đăng ký`. |
| (5) Bên bảo đảm (nhóm `Theo tiêu chí tìm kiếm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có tiêu chí tìm kiếm `Bên bảo đảm`. |
| (6) Số khung (nhóm `Theo tiêu chí tìm kiếm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có tiêu chí tìm kiếm `Số khung`. |
| (7) Trực tuyến (nhóm `Theo nguồn tiếp nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có nguồn tiếp nhận `Trực tuyến`. |
| (8) Dịch vụ công (nhóm `Theo nguồn tiếp nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có nguồn tiếp nhận `Dịch vụ công`. |
| (9) Trực tiếp (nhóm `Theo nguồn tiếp nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có nguồn tiếp nhận `Trực tiếp`. |
| (10) Đã cung cấp (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có nhóm kết quả `Đã cung cấp`. |
| (11) Bị từ chối (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có nhóm kết quả `Bị từ chối`. |
| (12) Đang giải quyết (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số yêu cầu có nhóm kết quả `Đang giải quyết`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) = (7) + (8) + (9) = (10) + (11) + (12).` |

<a id="bcql-bpbd-mh02-chuc-nang"></a>
##### 4.3.2.28.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_Thong_ke_YC_CCTT`. |

---

<a id="bcql-bpbd-mh03"></a>
#### 4.3.2.28.4. MH03 - Báo cáo quy mô bên bảo đảm

##### 4.3.2.28.4.1. Màn hình

![MH03 - Báo cáo quy mô bên bảo đảm](images/BCQL_BPBD_MH03_Quy_mo_ben_bao_dam.png)

<a id="bcql-bpbd-mh03-mo-ta"></a>
##### 4.3.2.28.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm đăng ký`: thời điểm đăng ký ghi trên văn bản chứng nhận của hồ sơ đăng ký lần đầu. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Quy mô bên bảo đảm`<br>+ `Loại hình biện pháp bảo đảm, hợp đồng`<br>+ `Nguồn tiếp nhận`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Quy mô bên bảo đảm | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân`<br>+ `Bên bảo đảm là công ty có ít hơn 10 nhân viên`<br>+ `Bên bảo đảm là công ty có từ 10 đến 299 nhân viên`<br>+ `Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn`<br>- Giá trị lấy từ [Quy mô bên bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-12) [DM_12].<br>- Lọc theo quy mô bên bảo đảm kê khai trên phiếu yêu cầu đăng ký lần đầu. Hồ sơ có nhiều bên bảo đảm thì lấy quy mô của bên bảo đảm thứ nhất. |
| Loại hình biện pháp bảo đảm, hợp đồng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thế chấp tài sản`<br>+ `Cầm cố tài sản`<br>+ `Bảo lưu quyền sở hữu`<br>+ `Hợp đồng thuê tài sản`<br>+ `Hợp đồng cho thuê tài chính`<br>+ `Hợp đồng chuyển giao quyền đòi nợ`<br>- Tên giá trị theo [Loại biện pháp bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-02) [DM_02] và [Loại hợp đồng - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-03) [DM_03].<br>- Lọc theo loại hình của hồ sơ đăng ký lần đầu (hồ sơ gốc). |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO QUY MÔ BÊN BẢO ĐẢM` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo quy mô bên bảo đảm`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số hồ sơ đăng ký lần đầu | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ đăng ký lần đầu thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Vay tiêu dùng cá nhân (nhóm `Theo quy mô bên bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có quy mô bên bảo đảm thứ nhất là `Bên bảo đảm sử dụng khoản vay cho tiêu dùng cá nhân`. |
| (5) Công ty dưới 10 nhân viên (nhóm `Theo quy mô bên bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có quy mô bên bảo đảm thứ nhất là `Bên bảo đảm là công ty có ít hơn 10 nhân viên`. |
| (6) Công ty từ 10 đến 299 nhân viên (nhóm `Theo quy mô bên bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có quy mô bên bảo đảm thứ nhất là `Bên bảo đảm là công ty có từ 10 đến 299 nhân viên`. |
| (7) Công ty từ 300 nhân viên (nhóm `Theo quy mô bên bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có quy mô bên bảo đảm thứ nhất là `Bên bảo đảm là công ty có từ 300 nhân viên hoặc nhiều hơn`. |
| (8) Không kê khai (nhóm `Theo quy mô bên bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ không kê khai quy mô bên bảo đảm. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) + (7) + (8).`<br>- `Quy mô bên bảo đảm lấy theo thông tin kê khai trên phiếu yêu cầu đăng ký lần đầu.`<br>- `Hồ sơ có nhiều bên bảo đảm thì tính theo bên bảo đảm thứ nhất.` |

<a id="bcql-bpbd-mh03-chuc-nang"></a>
##### 4.3.2.28.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_Quy_mo_ben_bao_dam`. |

---

<a id="bcql-bpbd-mh04"></a>
#### 4.3.2.28.5. MH04 - Báo cáo đăng ký yêu cầu tạm dừng, dừng, không thực hiện đăng ký

##### 4.3.2.28.5.1. Màn hình

![MH04 - Báo cáo đăng ký yêu cầu tạm dừng, dừng, không thực hiện đăng ký](images/BCQL_BPBD_MH04_Yeu_cau_tam_dung_dung_dang_ky.png)

<a id="bcql-bpbd-mh04-mo-ta"></a>
##### 4.3.2.28.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Ngày tiếp nhận văn bản yêu cầu`: ngày Trung tâm tiếp nhận văn bản yêu cầu tạm dừng, dừng hoặc không thực hiện đăng ký của cơ quan có thẩm quyền. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại yêu cầu`<br>+ `Cơ quan yêu cầu`<br>+ `Tình trạng`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại yêu cầu | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tạm dừng đăng ký`<br>+ `Dừng đăng ký`<br>+ `Không thực hiện đăng ký`<br>- Lọc theo loại yêu cầu ghi trên văn bản. |
| Cơ quan yêu cầu | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tòa án`<br>+ `Cơ quan thi hành án dân sự`<br>+ `Cơ quan điều tra`<br>+ `Cơ quan có thẩm quyền khác`<br>- Lọc theo loại cơ quan ban hành văn bản yêu cầu. |
| Tình trạng | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đang có hiệu lực`<br>+ `Đã chấm dứt`<br>- Tình trạng xác định tại thời điểm lập báo cáo. `Đã chấm dứt` là văn bản yêu cầu đã có văn bản hủy bỏ yêu cầu của cơ quan có thẩm quyền. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO ĐĂNG KÝ YÊU CẦU TẠM DỪNG, DỪNG, KHÔNG THỰC HIỆN ĐĂNG KÝ` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Văn bản yêu cầu` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo loại yêu cầu`; `Theo cơ quan yêu cầu`; `Tình trạng tại thời điểm lập báo cáo`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số văn bản yêu cầu tiếp nhận | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản yêu cầu thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Tạm dừng (nhóm `Theo loại yêu cầu`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại yêu cầu `Tạm dừng đăng ký`. |
| (5) Dừng (nhóm `Theo loại yêu cầu`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại yêu cầu `Dừng đăng ký`. |
| (6) Không thực hiện (nhóm `Theo loại yêu cầu`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại yêu cầu `Không thực hiện đăng ký`. |
| (7) Tòa án (nhóm `Theo cơ quan yêu cầu`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có cơ quan yêu cầu `Tòa án`. |
| (8) Cơ quan thi hành án dân sự (nhóm `Theo cơ quan yêu cầu`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có cơ quan yêu cầu `Cơ quan thi hành án dân sự`. |
| (9) Cơ quan điều tra (nhóm `Theo cơ quan yêu cầu`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có cơ quan yêu cầu `Cơ quan điều tra`. |
| (10) Cơ quan khác (nhóm `Theo cơ quan yêu cầu`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có cơ quan yêu cầu `Cơ quan có thẩm quyền khác`. |
| (11) Đang có hiệu lực (nhóm `Tình trạng tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có tình trạng `Đang có hiệu lực`. |
| (12) Đã chấm dứt (nhóm `Tình trạng tại thời điểm lập báo cáo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có tình trạng `Đã chấm dứt`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) = (7) + (8) + (9) + (10) = (11) + (12).`<br>- `Đã chấm dứt: văn bản yêu cầu đã có văn bản hủy bỏ yêu cầu của cơ quan có thẩm quyền tại thời điểm lập báo cáo.` |

<a id="bcql-bpbd-mh04-chuc-nang"></a>
##### 4.3.2.28.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_Tam_dung_dung_DK`. |

---

<a id="bcql-bpbd-mh05"></a>
#### 4.3.2.28.6. MH05 - Báo cáo giá trị nghĩa vụ được bảo đảm

##### 4.3.2.28.6.1. Màn hình

![MH05 - Báo cáo giá trị nghĩa vụ được bảo đảm](images/BCQL_BPBD_MH05_Gia_tri_nghia_vu_duoc_bao_dam.png)

<a id="bcql-bpbd-mh05-mo-ta"></a>
##### 4.3.2.28.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm đăng ký`: thời điểm đăng ký ghi trên văn bản chứng nhận của hồ sơ đăng ký lần đầu. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại bên nhận bảo đảm`<br>+ `Loại hình biện pháp bảo đảm, hợp đồng`<br>+ `Khoảng giá trị`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại bên nhận bảo đảm | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Ngân hàng thương mại`<br>+ `Tổ chức tín dụng phi ngân hàng`<br>+ `Tổ chức khác`<br>+ `Cá nhân`<br>- Lọc theo loại của bên nhận bảo đảm thứ nhất trên hồ sơ. |
| Loại hình biện pháp bảo đảm, hợp đồng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thế chấp tài sản`<br>+ `Cầm cố tài sản`<br>+ `Bảo lưu quyền sở hữu`<br>+ `Hợp đồng thuê tài sản`<br>+ `Hợp đồng cho thuê tài chính`<br>+ `Hợp đồng chuyển giao quyền đòi nợ`<br>- Tên giá trị theo [Loại biện pháp bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-02) [DM_02] và [Loại hợp đồng - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-03) [DM_03].<br>- Lọc theo loại hình của hồ sơ đăng ký lần đầu (hồ sơ gốc). |
| Khoảng giá trị | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Không kê khai giá trị`<br>+ `Dưới 1 tỷ đồng`<br>+ `Từ 1 tỷ đến dưới 10 tỷ đồng`<br>+ `Từ 10 tỷ đến dưới 100 tỷ đồng`<br>+ `Từ 100 tỷ đồng trở lên`<br>- Lọc theo giá trị nghĩa vụ được bảo đảm kê khai trên phiếu yêu cầu đăng ký lần đầu, đã quy đổi về đồng Việt Nam. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO GIÁ TRỊ NGHĨA VỤ ĐƯỢC BẢO ĐẢM` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ; giá trị: triệu đồng` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Số hồ sơ theo khoảng giá trị nghĩa vụ được bảo đảm`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số hồ sơ | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ đăng ký lần đầu thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Không kê khai (nhóm `Số hồ sơ theo khoảng giá trị nghĩa vụ được bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ không kê khai giá trị nghĩa vụ được bảo đảm. |
| (5) Dưới 1 tỷ (nhóm `Số hồ sơ theo khoảng giá trị nghĩa vụ được bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có giá trị nhỏ hơn 1.000.000.000 VNĐ. |
| (6) Từ 1 đến dưới 10 tỷ (nhóm `Số hồ sơ theo khoảng giá trị nghĩa vụ được bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có giá trị từ 1.000.000.000 VNĐ đến nhỏ hơn 10.000.000.000 VNĐ. |
| (7) Từ 10 đến dưới 100 tỷ (nhóm `Số hồ sơ theo khoảng giá trị nghĩa vụ được bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có giá trị từ 10.000.000.000 VNĐ đến nhỏ hơn 100.000.000.000 VNĐ. |
| (8) Từ 100 tỷ trở lên (nhóm `Số hồ sơ theo khoảng giá trị nghĩa vụ được bảo đảm`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có giá trị từ 100.000.000.000 VNĐ trở lên. |
| (9) Tổng giá trị nghĩa vụ được bảo đảm (triệu đồng) | Decimal(18,0) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng giá trị nghĩa vụ được bảo đảm của các hồ sơ có kê khai giá trị, đã quy đổi về đồng Việt Nam, rồi chia cho 1.000.000 và làm tròn đến số nguyên gần nhất. Hồ sơ không kê khai giá trị không được cộng vào cột này. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) + (7) + (8).`<br>- `Giá trị lấy theo số tiền kê khai trên phiếu yêu cầu đăng ký lần đầu, quy đổi về đồng Việt Nam.`<br>- `Hồ sơ không kê khai giá trị không cộng vào cột tổng giá trị.` |

<a id="bcql-bpbd-mh05-chuc-nang"></a>
##### 4.3.2.28.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_Gia_tri_nghia_vu`. |

---

<a id="bcql-bpbd-mh06"></a>
#### 4.3.2.28.7. MH06 - Báo cáo về tổ chức, cá nhân không thường xuyên

##### 4.3.2.28.7.1. Màn hình

![MH06 - Báo cáo về tổ chức, cá nhân không thường xuyên](images/BCQL_BPBD_MH06_To_chuc_ca_nhan_khong_thuong_xuyen.png)

<a id="bcql-bpbd-mh06-mo-ta"></a>
##### 4.3.2.28.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Ngày tiếp nhận`: ngày Hệ thống tiếp nhận hồ sơ đăng ký hoặc yêu cầu cung cấp thông tin. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Từ khóa | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên, số giấy tờ, mã số, số hồ sơ...`.<br>- Tìm gần đúng, không phân biệt hoa thường, tự bỏ khoảng trắng thừa ở đầu và cuối, theo các trường: Tên tổ chức, cá nhân; Số giấy tờ; Mã số sử dụng một lần; Số hồ sơ / yêu cầu.<br>- Khi con trỏ đang ở ô này và người dùng dùng phím Enter, Hệ thống thực hiện chức năng `Xem báo cáo`. |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại người yêu cầu | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tổ chức`<br>+ `Cá nhân`<br>- Lọc theo loại chủ thể của người yêu cầu đứng tên trên hồ sơ. |
| Dịch vụ sử dụng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đăng ký lần đầu`<br>+ `Đăng ký thay đổi`<br>+ `Xóa đăng ký`<br>+ `Yêu cầu cung cấp thông tin`<br>- Lọc theo loại hồ sơ hoặc yêu cầu mà tổ chức, cá nhân đã sử dụng. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO VỀ TỔ CHỨC, CÁ NHÂN KHÔNG THƯỜNG XUYÊN` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Tổng số | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: bên trái, ngang hàng với `Đơn vị tính`.<br>- Hiển thị `Tổng số: n hồ sơ, yêu cầu`, n là số bản ghi thỏa điều kiện. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ, yêu cầu` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng danh sách | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT` và các cột ở các dòng dưới; dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`….<br>- Sắp xếp mặc định: Ngày tiếp nhận giảm dần (mới nhất lên đầu).<br>- Phân trang theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| (2) Tên tổ chức, cá nhân | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên người yêu cầu đứng tên trên hồ sơ hoặc yêu cầu, in đậm. |
| (3) Loại | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `Tổ chức` hoặc `Cá nhân`. |
| (4) Số giấy tờ | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tổ chức hiển thị `MST <mã số thuế>`. Cá nhân hiển thị `CCCD <số định danh cá nhân>`. |
| (5) Địa chỉ | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Địa chỉ người yêu cầu kê khai trên hồ sơ. |
| (6) Mã số sử dụng một lần | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Mã số sử dụng một lần người yêu cầu dùng khi nộp, ví dụ `1L-00125`. |
| (7) Dịch vụ sử dụng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị của trường `Dịch vụ sử dụng` ở khối bộ lọc. |
| (8) Số hồ sơ / yêu cầu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số hồ sơ đăng ký hoặc số yêu cầu cung cấp thông tin. |
| (9) Ngày tiếp nhận | Date | - | Theo bản ghi | Control UI: Label.<br>- Ngày tiếp nhận, định dạng `dd/mm/yyyy`. |
| (10) Nguồn tiếp nhận | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị `Trực tuyến`, `Dịch vụ công`, `Trực tiếp`. |
| (11) Đơn vị giải quyết | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên Trung tâm giải quyết hồ sơ hoặc yêu cầu theo [DM_08]. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- `Tổ chức, cá nhân không thường xuyên là người yêu cầu sử dụng mã số sử dụng một lần, không có mã số sử dụng thường xuyên.` |

<a id="bcql-bpbd-mh06-chuc-nang"></a>
##### 4.3.2.28.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_TC_CN_khong_thuong_xuyen`. |
| 3 | Phân trang | Pagination | Khi người dùng click nút số trang, `«` (trang đầu), `‹` (trang trước), `›` (trang sau) hoặc `»` (trang cuối), Hệ thống hiển thị trang tương ứng. Nút không dùng được tại trang hiện tại ở trạng thái Disabled. Khi người dùng đổi số bản ghi mỗi trang, Hệ thống hiển thị trang 1. Chi tiết theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |

---

<a id="bcql-bpbd-mh07"></a>
#### 4.3.2.28.8. MH07 - Báo cáo thu phí tổ chức, cá nhân không thường xuyên

##### 4.3.2.28.8.1. Màn hình

![MH07 - Báo cáo thu phí tổ chức, cá nhân không thường xuyên](images/BCQL_BPBD_MH07_Thu_phi_khong_thuong_xuyen.png)

<a id="bcql-bpbd-mh07-mo-ta"></a>
##### 4.3.2.28.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Ngày thu phí`: ngày Hệ thống ghi nhận thanh toán phí thành công. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại phí`<br>+ `Hình thức thu`<br>+ `Người nộp phí`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại phí | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Phí đăng ký lần đầu`<br>+ `Phí đăng ký thay đổi`<br>+ `Phí đăng ký văn bản thông báo xử lý tài sản`<br>+ `Phí cung cấp thông tin`<br>+ `Phí cấp bản sao văn bản chứng nhận`<br>- Lọc theo loại phí của khoản thu. |
| Hình thức thu | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thanh toán trực tuyến`<br>+ `Chuyển khoản`<br>+ `Tiền mặt`<br>- Lọc theo hình thức người nộp đã thanh toán. |
| Người nộp phí | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tổ chức`<br>+ `Cá nhân`<br>- Lọc theo loại chủ thể của người nộp phí. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THU PHÍ TỔ CHỨC, CÁ NHÂN KHÔNG THƯỜNG XUYÊN` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ; số tiền: đồng` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Số hồ sơ theo loại phí`; `Số tiền theo hình thức thu (đồng)`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số hồ sơ thu phí | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ, yêu cầu có khoản phí thu thành công trong kỳ, thỏa điều kiện lọc. |
| (4) Đăng ký lần đầu (nhóm `Số hồ sơ theo loại phí`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ, yêu cầu có loại phí `Phí đăng ký lần đầu`. |
| (5) Đăng ký thay đổi (nhóm `Số hồ sơ theo loại phí`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ, yêu cầu có loại phí `Phí đăng ký thay đổi`. |
| (6) Văn bản thông báo xử lý tài sản (nhóm `Số hồ sơ theo loại phí`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ, yêu cầu có loại phí `Phí đăng ký văn bản thông báo xử lý tài sản`. |
| (7) Cung cấp thông tin (nhóm `Số hồ sơ theo loại phí`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ, yêu cầu có loại phí `Phí cung cấp thông tin`. |
| (8) Cấp bản sao (nhóm `Số hồ sơ theo loại phí`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ, yêu cầu có loại phí `Phí cấp bản sao văn bản chứng nhận`. |
| (9) Tổng số tiền phí đã thu (đồng) | Decimal(18,0) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng số tiền phí đã thu thành công của các hồ sơ, yêu cầu được đếm ở cột (3). |
| (10) Thanh toán trực tuyến (nhóm `Số tiền theo hình thức thu (đồng)`) | Decimal(18,0) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng số tiền phí thu bằng hình thức `Thanh toán trực tuyến`. |
| (11) Chuyển khoản (nhóm `Số tiền theo hình thức thu (đồng)`) | Decimal(18,0) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng số tiền phí thu bằng hình thức `Chuyển khoản`. |
| (12) Tiền mặt (nhóm `Số tiền theo hình thức thu (đồng)`) | Decimal(18,0) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng số tiền phí thu bằng hình thức `Tiền mặt`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) + (7) + (8); (9) = (10) + (11) + (12).`<br>- `Chỉ tính hồ sơ, yêu cầu của tổ chức, cá nhân sử dụng mã số sử dụng một lần.` |

<a id="bcql-bpbd-mh07-chuc-nang"></a>
##### 4.3.2.28.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_Thu_phi_khong_thuong_xuyen`. |

---

<a id="bcql-bpbd-mh08"></a>
#### 4.3.2.28.9. MH08 - Báo cáo cung cấp thông tin về biện pháp bảo đảm cho tổ chức

##### 4.3.2.28.9.1. Màn hình

![MH08 - Báo cáo cung cấp thông tin về biện pháp bảo đảm cho tổ chức](images/BCQL_BPBD_MH08_Cung_cap_thong_tin_cho_to_chuc.png)

<a id="bcql-bpbd-mh08-mo-ta"></a>
##### 4.3.2.28.9.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm tiếp nhận yêu cầu`: thời điểm Hệ thống tiếp nhận yêu cầu cung cấp thông tin. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Từ khóa | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Số yêu cầu, tên, số giấy tờ, nội dung tìm kiếm...`.<br>- Tìm gần đúng, không phân biệt hoa thường, tự bỏ khoảng trắng thừa ở đầu và cuối, theo các trường: Số yêu cầu; Tên người yêu cầu; Số giấy tờ; Nội dung tìm kiếm.<br>- Khi con trỏ đang ở ô này và người dùng dùng phím Enter, Hệ thống thực hiện chức năng `Xem báo cáo`. |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Mã số sử dụng CSDL | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Sử dụng thường xuyên`<br>+ `Sử dụng một lần`<br>+ `Cơ quan`<br>+ `Không có mã số`<br>- `Sử dụng thường xuyên`, `Sử dụng một lần` là giá trị cố định của Loại mã số sử dụng CSDL, không lấy từ danh mục. `Cơ quan` là mã số cấp cho cơ quan nhà nước. `Không có mã số` là yêu cầu nộp không dùng mã số sử dụng CSDL. |
| Tiêu chí tìm kiếm | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Số đăng ký`<br>+ `Bên bảo đảm`<br>+ `Số khung`<br>- Lọc theo tiêu chí khách hàng chọn khi lập yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| Kết quả giải quyết | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã cung cấp`<br>+ `Bị từ chối`<br>+ `Đang giải quyết`<br>- Cách xếp nhóm theo [Quy tắc chung số 5 - Nhóm kết quả giải quyết - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt05). |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO CUNG CẤP THÔNG TIN VỀ BIỆN PHÁP BẢO ĐẢM CHO TỔ CHỨC` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Tổng số | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: bên trái, ngang hàng với `Đơn vị tính`.<br>- Hiển thị `Tổng số: n yêu cầu`, n là số bản ghi thỏa điều kiện. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Yêu cầu` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng danh sách | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT` và các cột ở các dòng dưới; dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`….<br>- Sắp xếp mặc định: Ngày tiếp nhận giảm dần (mới nhất lên đầu).<br>- Phân trang theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| (2) Số yêu cầu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số của yêu cầu cung cấp thông tin. |
| (3) Ngày tiếp nhận | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. |
| (4) Tổ chức yêu cầu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên người yêu cầu, in đậm. Dòng dưới là `MST <mã số thuế>`. |
| (5) Mã số sử dụng CSDL | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Mã số người yêu cầu dùng khi nộp. Yêu cầu không dùng mã số thì hiển thị `—`. |
| (6) Tiêu chí tìm kiếm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị `Số đăng ký`, `Bên bảo đảm`, `Số khung`. |
| (7) Nội dung tìm kiếm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị khách hàng nhập theo tiêu chí tìm kiếm. |
| (8) Nguồn tiếp nhận | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị `Trực tuyến`, `Dịch vụ công`, `Trực tiếp`. |
| (9) Kết quả | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị `Đã cung cấp`, `Bị từ chối`, `Đang giải quyết`. |
| (10) Ngày trả kết quả | Date | - | Theo bản ghi | Control UI: Label.<br>- Ngày Hệ thống trả kết quả cho người yêu cầu, định dạng `dd/mm/yyyy`. Yêu cầu `Đang giải quyết` thì để trống. |
| (11) Phí (đồng) | Decimal(18,0) | - | Theo bản ghi | Control UI: Label.<br>- Số tiền phí của yêu cầu. Yêu cầu `Bị từ chối` hoặc người yêu cầu dùng mã số `Cơ quan` thì hiển thị `0`. |
| (12) Đơn vị giải quyết | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên Trung tâm giải quyết yêu cầu theo [DM_08]. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- `Phí: yêu cầu bị từ chối hoặc người yêu cầu dùng mã số Cơ quan ghi 0 đồng.` |

<a id="bcql-bpbd-mh08-chuc-nang"></a>
##### 4.3.2.28.9.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_CCTT_To_chuc`. |
| 3 | Phân trang | Pagination | Khi người dùng click nút số trang, `«` (trang đầu), `‹` (trang trước), `›` (trang sau) hoặc `»` (trang cuối), Hệ thống hiển thị trang tương ứng. Nút không dùng được tại trang hiện tại ở trạng thái Disabled. Khi người dùng đổi số bản ghi mỗi trang, Hệ thống hiển thị trang 1. Chi tiết theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |

---

<a id="bcql-bpbd-mh09"></a>
#### 4.3.2.28.10. MH09 - Báo cáo cung cấp thông tin về biện pháp bảo đảm cho cá nhân

##### 4.3.2.28.10.1. Màn hình

![MH09 - Báo cáo cung cấp thông tin về biện pháp bảo đảm cho cá nhân](images/BCQL_BPBD_MH09_Cung_cap_thong_tin_cho_ca_nhan.png)

<a id="bcql-bpbd-mh09-mo-ta"></a>
##### 4.3.2.28.10.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm tiếp nhận yêu cầu`: thời điểm Hệ thống tiếp nhận yêu cầu cung cấp thông tin. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Từ khóa | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Số yêu cầu, tên, số giấy tờ, nội dung tìm kiếm...`.<br>- Tìm gần đúng, không phân biệt hoa thường, tự bỏ khoảng trắng thừa ở đầu và cuối, theo các trường: Số yêu cầu; Tên người yêu cầu; Số giấy tờ; Nội dung tìm kiếm.<br>- Khi con trỏ đang ở ô này và người dùng dùng phím Enter, Hệ thống thực hiện chức năng `Xem báo cáo`. |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Mã số sử dụng CSDL | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Sử dụng thường xuyên`<br>+ `Sử dụng một lần`<br>+ `Không có mã số`<br>- `Sử dụng thường xuyên`, `Sử dụng một lần` là giá trị cố định của Loại mã số sử dụng CSDL, không lấy từ danh mục. `Cơ quan` là mã số cấp cho cơ quan nhà nước. `Không có mã số` là yêu cầu nộp không dùng mã số sử dụng CSDL. |
| Tiêu chí tìm kiếm | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Số đăng ký`<br>+ `Bên bảo đảm`<br>+ `Số khung`<br>- Lọc theo tiêu chí khách hàng chọn khi lập yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| Kết quả giải quyết | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã cung cấp`<br>+ `Bị từ chối`<br>+ `Đang giải quyết`<br>- Cách xếp nhóm theo [Quy tắc chung số 5 - Nhóm kết quả giải quyết - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt05). |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO CUNG CẤP THÔNG TIN VỀ BIỆN PHÁP BẢO ĐẢM CHO CÁ NHÂN` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Tổng số | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: bên trái, ngang hàng với `Đơn vị tính`.<br>- Hiển thị `Tổng số: n yêu cầu`, n là số bản ghi thỏa điều kiện. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Yêu cầu` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng danh sách | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT` và các cột ở các dòng dưới; dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`….<br>- Sắp xếp mặc định: Ngày tiếp nhận giảm dần (mới nhất lên đầu).<br>- Phân trang theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| (2) Số yêu cầu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số của yêu cầu cung cấp thông tin. |
| (3) Ngày tiếp nhận | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. |
| (4) Cá nhân yêu cầu | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên người yêu cầu, in đậm. Dòng dưới là `CCCD <số định danh cá nhân>`. |
| (5) Mã số sử dụng CSDL | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Mã số người yêu cầu dùng khi nộp. Yêu cầu không dùng mã số thì hiển thị `—`. |
| (6) Tiêu chí tìm kiếm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị `Số đăng ký`, `Bên bảo đảm`, `Số khung`. |
| (7) Nội dung tìm kiếm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị khách hàng nhập theo tiêu chí tìm kiếm. |
| (8) Nguồn tiếp nhận | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị `Trực tuyến`, `Dịch vụ công`, `Trực tiếp`. |
| (9) Kết quả | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Một trong các giá trị `Đã cung cấp`, `Bị từ chối`, `Đang giải quyết`. |
| (10) Ngày trả kết quả | Date | - | Theo bản ghi | Control UI: Label.<br>- Ngày Hệ thống trả kết quả cho người yêu cầu, định dạng `dd/mm/yyyy`. Yêu cầu `Đang giải quyết` thì để trống. |
| (11) Phí (đồng) | Decimal(18,0) | - | Theo bản ghi | Control UI: Label.<br>- Số tiền phí của yêu cầu. Yêu cầu `Bị từ chối` hoặc người yêu cầu dùng mã số `Cơ quan` thì hiển thị `0`. |
| (12) Đơn vị giải quyết | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên Trung tâm giải quyết yêu cầu theo [DM_08]. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- `Phí: yêu cầu bị từ chối hoặc người yêu cầu dùng mã số Cơ quan ghi 0 đồng.` |

<a id="bcql-bpbd-mh09-chuc-nang"></a>
##### 4.3.2.28.10.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_CCTT_Ca_nhan`. |
| 3 | Phân trang | Pagination | Khi người dùng click nút số trang, `«` (trang đầu), `‹` (trang trước), `›` (trang sau) hoặc `»` (trang cuối), Hệ thống hiển thị trang tương ứng. Nút không dùng được tại trang hiện tại ở trạng thái Disabled. Khi người dùng đổi số bản ghi mỗi trang, Hệ thống hiển thị trang 1. Chi tiết theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |

---

<a id="bcql-bpbd-mh10"></a>
#### 4.3.2.28.11. MH10 - Báo cáo thống kê kết quả đăng ký biện pháp bảo đảm, hợp đồng

##### 4.3.2.28.11.1. Màn hình

![MH10 - Báo cáo thống kê kết quả đăng ký biện pháp bảo đảm, hợp đồng](images/BCQL_BPBD_MH10_Ket_qua_dang_ky_BPBD_hop_dong.png)

<a id="bcql-bpbd-mh10-mo-ta"></a>
##### 4.3.2.28.11.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm tiếp nhận hồ sơ`: thời điểm Hệ thống tiếp nhận hồ sơ, xác định như mốc ngày của MH01. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Đối tượng đăng ký`<br>+ `Loại đăng ký`<br>+ `Nguồn tiếp nhận`<br>+ `Kết quả giải quyết`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Đối tượng đăng ký | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Biện pháp bảo đảm`<br>+ `Hợp đồng`<br>- `Hợp đồng` gồm hợp đồng thuê tài sản, hợp đồng cho thuê tài chính, hợp đồng chuyển giao quyền đòi nợ. |
| Loại đăng ký | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đăng ký lần đầu`<br>+ `Đăng ký thay đổi`<br>+ `Xóa đăng ký`<br>+ `Văn bản thông báo xử lý tài sản`<br>- Giá trị lấy từ [Loại hình đăng ký - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-04) [DM_04]. Giá trị `Văn bản thông báo xử lý tài sản` gộp ba loại đăng ký `Thông báo xử lý tài sản đảm bảo lần đầu`, `Thay đổi thông báo xử lý tài sản bảo đảm`, `Xóa đăng ký thông báo xử lý tài sản bảo đảm`.<br>- Lọc theo loại đăng ký của hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| Kết quả giải quyết | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã đăng ký`<br>+ `Bị từ chối`<br>+ `Đang giải quyết`<br>- Lọc theo nhóm kết quả của hồ sơ tại thời điểm lập báo cáo, cách xếp nhóm theo [Quy tắc chung số 5 - Nhóm kết quả giải quyết - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt05). |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ KẾT QUẢ ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM, HỢP ĐỒNG` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo đối tượng đăng ký`; `Theo loại đăng ký`; `Kết quả giải quyết`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số hồ sơ tiếp nhận | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Biện pháp bảo đảm (nhóm `Theo đối tượng đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có đối tượng đăng ký `Biện pháp bảo đảm`. |
| (5) Hợp đồng (nhóm `Theo đối tượng đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có đối tượng đăng ký `Hợp đồng`. |
| (6) Lần đầu (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Đăng ký lần đầu`. |
| (7) Thay đổi (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Đăng ký thay đổi`. |
| (8) Xóa (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Xóa đăng ký`. |
| (9) Văn bản thông báo xử lý tài sản (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Văn bản thông báo xử lý tài sản`. |
| (10) Đã đăng ký (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Đã đăng ký`. |
| (11) Bị từ chối (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Bị từ chối`. |
| (12) Đang giải quyết (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có nhóm kết quả `Đang giải quyết`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) = (6) + (7) + (8) + (9) = (10) + (11) + (12).` |

<a id="bcql-bpbd-mh10-chuc-nang"></a>
##### 4.3.2.28.11.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_Ket_qua_DK_BPBD_HD`. |

---

<a id="bcql-bpbd-mh11"></a>
#### 4.3.2.28.12. MH11 - Báo cáo thống kê kết quả đăng ký theo loại hình biện pháp bảo đảm

##### 4.3.2.28.12.1. Màn hình

![MH11 - Báo cáo thống kê kết quả đăng ký theo loại hình biện pháp bảo đảm](images/BCQL_BPBD_MH11_Ket_qua_dang_ky_theo_loai_hinh.png)

<a id="bcql-bpbd-mh11-mo-ta"></a>
##### 4.3.2.28.12.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm đăng ký`: thời điểm đăng ký ghi trên văn bản chứng nhận của hồ sơ. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại hình biện pháp bảo đảm, hợp đồng`<br>+ `Loại đăng ký`<br>+ `Nguồn tiếp nhận`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại hình biện pháp bảo đảm, hợp đồng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thế chấp tài sản`<br>+ `Cầm cố tài sản`<br>+ `Bảo lưu quyền sở hữu`<br>+ `Hợp đồng thuê tài sản`<br>+ `Hợp đồng cho thuê tài chính`<br>+ `Hợp đồng chuyển giao quyền đòi nợ`<br>- Tên giá trị theo [Loại biện pháp bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-02) [DM_02] và [Loại hợp đồng - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-03) [DM_03].<br>- Lọc theo loại hình của hồ sơ đăng ký lần đầu (hồ sơ gốc). |
| Loại đăng ký | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đăng ký lần đầu`<br>+ `Đăng ký thay đổi`<br>+ `Xóa đăng ký`<br>+ `Văn bản thông báo xử lý tài sản`<br>- Giá trị lấy từ [Loại hình đăng ký - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-04) [DM_04]. Giá trị `Văn bản thông báo xử lý tài sản` gộp ba loại đăng ký `Thông báo xử lý tài sản đảm bảo lần đầu`, `Thay đổi thông báo xử lý tài sản bảo đảm`, `Xóa đăng ký thông báo xử lý tài sản bảo đảm`.<br>- Lọc theo loại đăng ký của hồ sơ. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ KẾT QUẢ ĐĂNG KÝ THEO LOẠI HÌNH BIỆN PHÁP BẢO ĐẢM` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo loại hình biện pháp bảo đảm, hợp đồng`; `Theo loại đăng ký`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số hồ sơ đã đăng ký | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Thế chấp (nhóm `Theo loại hình biện pháp bảo đảm, hợp đồng`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại hình `Thế chấp tài sản`. |
| (5) Cầm cố (nhóm `Theo loại hình biện pháp bảo đảm, hợp đồng`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại hình `Cầm cố tài sản`. |
| (6) Bảo lưu quyền sở hữu (nhóm `Theo loại hình biện pháp bảo đảm, hợp đồng`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại hình `Bảo lưu quyền sở hữu`. |
| (7) Hợp đồng thuê tài sản (nhóm `Theo loại hình biện pháp bảo đảm, hợp đồng`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại hình `Hợp đồng thuê tài sản`. |
| (8) Hợp đồng cho thuê tài chính (nhóm `Theo loại hình biện pháp bảo đảm, hợp đồng`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại hình `Hợp đồng cho thuê tài chính`. |
| (9) Hợp đồng chuyển giao quyền đòi nợ (nhóm `Theo loại hình biện pháp bảo đảm, hợp đồng`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại hình `Hợp đồng chuyển giao quyền đòi nợ`. |
| (10) Lần đầu (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Đăng ký lần đầu`. |
| (11) Thay đổi (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Đăng ký thay đổi`. |
| (12) Xóa (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Xóa đăng ký`. |
| (13) Văn bản thông báo xử lý tài sản (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Văn bản thông báo xử lý tài sản`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) + (7) + (8) + (9) = (10) + (11) + (12) + (13).`<br>- `Chỉ tính hồ sơ có kết quả Đã đăng ký; không tính hồ sơ bị từ chối, đang giải quyết.` |

<a id="bcql-bpbd-mh11-chuc-nang"></a>
##### 4.3.2.28.12.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_Ket_qua_DK_theo_loai_hinh`. |

---

<a id="bcql-bpbd-mh12"></a>
#### 4.3.2.28.13. MH12 - Báo cáo đăng ký số lượng văn bản thông báo kê biên tài sản thi hành án

##### 4.3.2.28.13.1. Màn hình

![MH12 - Báo cáo đăng ký số lượng văn bản thông báo kê biên tài sản thi hành án](images/BCQL_BPBD_MH12_Van_ban_thong_bao_ke_bien.png)

<a id="bcql-bpbd-mh12-mo-ta"></a>
##### 4.3.2.28.13.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm tiếp nhận văn bản thông báo`: thời điểm Hệ thống tiếp nhận văn bản thông báo kê biên tài sản thi hành án. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại văn bản`<br>+ `Cơ quan gửi thông báo`<br>+ `Nguồn tiếp nhận`<br>+ `Kết quả giải quyết`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại văn bản | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thông báo kê biên tài sản`<br>+ `Thay đổi nội dung đã thông báo`<br>+ `Xóa thông báo kê biên`<br>- `Xóa thông báo kê biên` là văn bản giải tỏa kê biên. |
| Cơ quan gửi thông báo | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Cơ quan thi hành án dân sự cấp tỉnh`<br>+ `Cơ quan thi hành án dân sự cấp huyện, khu vực`<br>+ `Cơ quan thi hành án khác`<br>- Lọc theo cơ quan gửi văn bản thông báo. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| Kết quả giải quyết | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đã đăng ký`<br>+ `Bị từ chối`<br>+ `Đang giải quyết`<br>- Lọc theo nhóm kết quả của hồ sơ tại thời điểm lập báo cáo, cách xếp nhóm theo [Quy tắc chung số 5 - Nhóm kết quả giải quyết - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt05). |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO ĐĂNG KÝ SỐ LƯỢNG VĂN BẢN THÔNG BÁO KÊ BIÊN TÀI SẢN THI HÀNH ÁN` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Văn bản` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo loại văn bản`; `Theo cơ quan gửi thông báo`; `Kết quả giải quyết`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số văn bản tiếp nhận | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Thông báo kê biên (nhóm `Theo loại văn bản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại văn bản `Thông báo kê biên tài sản`. |
| (5) Thay đổi (nhóm `Theo loại văn bản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại văn bản `Thay đổi nội dung đã thông báo`. |
| (6) Xóa thông báo kê biên (nhóm `Theo loại văn bản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại văn bản `Xóa thông báo kê biên`. |
| (7) Thi hành án dân sự cấp tỉnh (nhóm `Theo cơ quan gửi thông báo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có cơ quan gửi `Cơ quan thi hành án dân sự cấp tỉnh`. |
| (8) Thi hành án dân sự cấp huyện, khu vực (nhóm `Theo cơ quan gửi thông báo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có cơ quan gửi `Cơ quan thi hành án dân sự cấp huyện, khu vực`. |
| (9) Cơ quan khác (nhóm `Theo cơ quan gửi thông báo`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có cơ quan gửi `Cơ quan thi hành án khác`. |
| (10) Đã đăng ký (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có nhóm kết quả `Đã đăng ký`. |
| (11) Bị từ chối (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có nhóm kết quả `Bị từ chối`. |
| (12) Đang giải quyết (nhóm `Kết quả giải quyết`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có nhóm kết quả `Đang giải quyết`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) = (7) + (8) + (9) = (10) + (11) + (12).`<br>- `Đã đăng ký: thông tin kê biên đã được cập nhật vào Cơ sở dữ liệu về biện pháp bảo đảm.` |

<a id="bcql-bpbd-mh12-chuc-nang"></a>
##### 4.3.2.28.13.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_VB_thong_bao_ke_bien`. |

---

<a id="bcql-bpbd-mh13"></a>
#### 4.3.2.28.14. MH13 - Báo cáo số lượng văn bản chứng nhận đăng ký đã cấp

##### 4.3.2.28.14.1. Màn hình

![MH13 - Báo cáo số lượng văn bản chứng nhận đăng ký đã cấp](images/BCQL_BPBD_MH13_Van_ban_chung_nhan_da_cap.png)

<a id="bcql-bpbd-mh13-mo-ta"></a>
##### 4.3.2.28.14.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Ngày cấp văn bản chứng nhận`: ngày người ký ký số văn bản chứng nhận. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại văn bản chứng nhận`<br>+ `Hình thức văn bản`<br>+ `Nguồn tiếp nhận`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại văn bản chứng nhận | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Văn bản chứng nhận đăng ký lần đầu`<br>+ `Văn bản chứng nhận đăng ký thay đổi`<br>+ `Văn bản chứng nhận xóa đăng ký`<br>+ `Văn bản chứng nhận đăng ký văn bản thông báo xử lý tài sản`<br>- Lọc theo loại văn bản chứng nhận. |
| Hình thức văn bản | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Bản điện tử`<br>+ `Bản giấy`<br>- `Bản điện tử` là văn bản ký số trả cho người yêu cầu trên hệ thống. `Bản giấy` là văn bản in trả cho người yêu cầu. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO SỐ LƯỢNG VĂN BẢN CHỨNG NHẬN ĐĂNG KÝ ĐÃ CẤP` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Văn bản` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Theo loại văn bản chứng nhận`; `Theo hình thức`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số văn bản đã cấp | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản chứng nhận thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) Đăng ký lần đầu (nhóm `Theo loại văn bản chứng nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại `Văn bản chứng nhận đăng ký lần đầu`. |
| (5) Đăng ký thay đổi (nhóm `Theo loại văn bản chứng nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại `Văn bản chứng nhận đăng ký thay đổi`. |
| (6) Xóa đăng ký (nhóm `Theo loại văn bản chứng nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại `Văn bản chứng nhận xóa đăng ký`. |
| (7) Văn bản thông báo xử lý tài sản (nhóm `Theo loại văn bản chứng nhận`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có loại `Văn bản chứng nhận đăng ký văn bản thông báo xử lý tài sản`. |
| (8) Bản điện tử (nhóm `Theo hình thức`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có hình thức `Bản điện tử`. |
| (9) Bản giấy (nhóm `Theo hình thức`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số văn bản có hình thức `Bản giấy`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `(3) = (4) + (5) + (6) + (7) = (8) + (9).`<br>- `Không tính bản sao văn bản chứng nhận cấp theo yêu cầu cung cấp bản sao.` |

<a id="bcql-bpbd-mh13-chuc-nang"></a>
##### 4.3.2.28.14.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_VB_chung_nhan_da_cap`. |

---

<a id="bcql-bpbd-mh14"></a>
#### 4.3.2.28.15. MH14 - Báo cáo thống kê kết quả đăng ký theo loại tài sản

##### 4.3.2.28.15.1. Màn hình

![MH14 - Báo cáo thống kê kết quả đăng ký theo loại tài sản](images/BCQL_BPBD_MH14_Ket_qua_dang_ky_theo_loai_tai_san.png)

<a id="bcql-bpbd-mh14-mo-ta"></a>
##### 4.3.2.28.15.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm đăng ký`: thời điểm đăng ký ghi trên văn bản chứng nhận của hồ sơ. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Thống kê theo | Enum(String(100)) | Có | `Đơn vị giải quyết` | Control UI: Combobox.<br>Gồm:<br>+ `Đơn vị giải quyết`<br>+ `Tháng`<br>+ `Loại tài sản`<br>+ `Loại đăng ký`<br>+ `Loại hình biện pháp bảo đảm, hợp đồng`<br>- Quyết định các dòng của bảng số liệu theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại tài sản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`<br>+ `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`<br>+ `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`<br>+ `Cây hằng năm, công trình tạm`<br>+ `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`<br>+ `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`<br>+ `Các động sản khác (tiền và giấy tờ có giá, hàng tiêu dùng, kim khí quý, đá quý, nguyên nhiên vật liệu, nông sản, máy móc thiết bị, chứng khoán không đăng ký tập trung...)`<br>- Giá trị lấy từ [Loại tài sản bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-07) [DM_07].<br>- Hồ sơ có nhiều tài sản được lọc ra khi có ít nhất 01 tài sản thuộc loại đã chọn. |
| Loại đăng ký | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Đăng ký lần đầu`<br>+ `Đăng ký thay đổi`<br>+ `Xóa đăng ký`<br>+ `Văn bản thông báo xử lý tài sản`<br>- Giá trị lấy từ [Loại hình đăng ký - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-04) [DM_04]. Giá trị `Văn bản thông báo xử lý tài sản` gộp ba loại đăng ký `Thông báo xử lý tài sản đảm bảo lần đầu`, `Thay đổi thông báo xử lý tài sản bảo đảm`, `Xóa đăng ký thông báo xử lý tài sản bảo đảm`.<br>- Lọc theo loại đăng ký của hồ sơ. |
| Loại hình biện pháp bảo đảm, hợp đồng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thế chấp tài sản`<br>+ `Cầm cố tài sản`<br>+ `Bảo lưu quyền sở hữu`<br>+ `Hợp đồng thuê tài sản`<br>+ `Hợp đồng cho thuê tài chính`<br>+ `Hợp đồng chuyển giao quyền đòi nợ`<br>- Tên giá trị theo [Loại biện pháp bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-02) [DM_02] và [Loại hợp đồng - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-03) [DM_03].<br>- Lọc theo loại hình của hồ sơ đăng ký lần đầu (hồ sơ gốc). |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ KẾT QUẢ ĐĂNG KÝ THEO LOẠI TÀI SẢN` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng số liệu | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT`, cột (2) là tên chiều đang chọn tại `Thống kê theo`, rồi các cột số liệu ở các dòng dưới.<br>- Các cột cùng nhóm có tiêu đề gộp ở hàng trên: `Số hồ sơ có loại tài sản`; `Theo loại đăng ký`.<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…. |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự dòng, bắt đầu từ 1. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên giá trị của chiều đang chọn tại `Thống kê theo`, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04). |
| (3) Tổng số hồ sơ đã đăng ký | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ thỏa điều kiện lọc có mốc ngày trong kỳ. |
| (4) PTGT cơ giới có số khung (nhóm `Số hồ sơ có loại tài sản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có ít nhất 01 tài sản thuộc loại `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`. |
| (5) Tàu cá, phương tiện thủy, đường sắt (nhóm `Số hồ sơ có loại tài sản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có ít nhất 01 tài sản thuộc loại `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`. |
| (6) Quyền tài sản (nhóm `Số hồ sơ có loại tài sản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có ít nhất 01 tài sản thuộc loại `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`. |
| (7) Cây hằng năm, công trình tạm (nhóm `Số hồ sơ có loại tài sản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có ít nhất 01 tài sản thuộc loại `Cây hằng năm, công trình tạm`. |
| (8) Hàng hóa luân chuyển, kho hàng (nhóm `Số hồ sơ có loại tài sản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có ít nhất 01 tài sản thuộc loại `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`. |
| (9) Chứng khoán chuyển thành không đăng ký tập trung (nhóm `Số hồ sơ có loại tài sản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có ít nhất 01 tài sản thuộc loại `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`. |
| (10) Động sản khác (nhóm `Số hồ sơ có loại tài sản`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có ít nhất 01 tài sản thuộc loại `Các động sản khác (tiền và giấy tờ có giá, hàng tiêu dùng, kim khí quý, đá quý, nguyên nhiên vật liệu, nông sản, máy móc thiết bị, chứng khoán không đăng ký tập trung...)`. |
| (11) Lần đầu (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Đăng ký lần đầu`. |
| (12) Thay đổi (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Đăng ký thay đổi`. |
| (13) Xóa (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Xóa đăng ký`. |
| (14) Văn bản thông báo xử lý tài sản (nhóm `Theo loại đăng ký`) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số hồ sơ có loại đăng ký `Văn bản thông báo xử lý tài sản`. |
| Dòng `Tổng cộng` | - | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng cuối của bảng, in đậm, theo [Quy tắc chung số 4 - Thống kê theo - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt04) và [Quy tắc chung số 3 - Đếm một lần - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt03). |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- Câu công thức: `Một hồ sơ có thể có nhiều loại tài sản nên (3) ≤ (4) + (5) + (6) + (7) + (8) + (9) + (10). (3) = (11) + (12) + (13) + (14).`<br>- `Chỉ tính hồ sơ có kết quả Đã đăng ký.` |

<a id="bcql-bpbd-mh14-chuc-nang"></a>
##### 4.3.2.28.15.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_Ket_qua_DK_theo_loai_TS`. |

---

<a id="bcql-bpbd-mh15"></a>
#### 4.3.2.28.16. MH15 - Báo cáo thống kê danh sách hồ sơ chưa xóa

##### 4.3.2.28.16.1. Màn hình

![MH15 - Báo cáo thống kê danh sách hồ sơ chưa xóa](images/BCQL_BPBD_MH15_Danh_sach_ho_so_chua_xoa.png)

<a id="bcql-bpbd-mh15-mo-ta"></a>
##### 4.3.2.28.16.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | Trống | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). Khác MH01: mặc định không nút nào được chọn. |
| Từ ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. Khác MH01:<br>- Không bắt buộc. Khi để trống, Hệ thống không giới hạn ngày bắt đầu.<br>- Mốc ngày của báo cáo này là `Thời điểm đăng ký lần đầu`: thời điểm đăng ký của hồ sơ đăng ký lần đầu (hồ sơ gốc). |
| Đến ngày | Date | Không | Trống | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. Khác MH01: không bắt buộc. Khi để trống, Hệ thống không giới hạn ngày kết thúc. |
| Từ khóa | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Số đăng ký, bên bảo đảm, bên nhận bảo đảm, số khung...`.<br>- Tìm gần đúng, không phân biệt hoa thường, tự bỏ khoảng trắng thừa ở đầu và cuối, theo các trường: Số đăng ký; Tên, số giấy tờ của bên bảo đảm; Tên bên nhận bảo đảm; Số khung.<br>- Khi con trỏ đang ở ô này và người dùng dùng phím Enter, Hệ thống thực hiện chức năng `Xem báo cáo`. |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại hình biện pháp bảo đảm, hợp đồng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thế chấp tài sản`<br>+ `Cầm cố tài sản`<br>+ `Bảo lưu quyền sở hữu`<br>+ `Hợp đồng thuê tài sản`<br>+ `Hợp đồng cho thuê tài chính`<br>+ `Hợp đồng chuyển giao quyền đòi nợ`<br>- Tên giá trị theo [Loại biện pháp bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-02) [DM_02] và [Loại hợp đồng - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-03) [DM_03].<br>- Lọc theo loại hình của hồ sơ đăng ký lần đầu (hồ sơ gốc). |
| Loại tài sản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`<br>+ `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`<br>+ `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`<br>+ `Cây hằng năm, công trình tạm`<br>+ `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`<br>+ `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`<br>+ `Các động sản khác (tiền và giấy tờ có giá, hàng tiêu dùng, kim khí quý, đá quý, nguyên nhiên vật liệu, nông sản, máy móc thiết bị, chứng khoán không đăng ký tập trung...)`<br>- Giá trị lấy từ [Loại tài sản bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-07) [DM_07].<br>- Hồ sơ có nhiều tài sản được lọc ra khi có ít nhất 01 tài sản thuộc loại đã chọn. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ DANH SÁCH HỒ SƠ CHƯA XÓA` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Tổng số | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: bên trái, ngang hàng với `Đơn vị tính`.<br>- Hiển thị `Tổng số: n hồ sơ`, n là số bản ghi thỏa điều kiện. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng danh sách | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT` và các cột ở các dòng dưới; dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`….<br>- Sắp xếp mặc định: Ngày đăng ký giảm dần (mới nhất lên đầu).<br>- Phân trang theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| (2) Số đăng ký | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số đăng ký của hồ sơ đăng ký lần đầu, in đậm. |
| (3) Ngày đăng ký | Date | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm đăng ký của hồ sơ đăng ký lần đầu, định dạng `dd/mm/yyyy`. |
| (4) Bên bảo đảm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên bên bảo đảm thứ nhất. Dòng dưới là `MST <mã số thuế>` với tổ chức hoặc `CCCD <số định danh cá nhân>` với cá nhân. |
| (5) Bên nhận bảo đảm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên bên nhận bảo đảm thứ nhất. |
| (6) Loại hình | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên rút gọn của loại hình biện pháp bảo đảm, hợp đồng, ví dụ `Thế chấp`. |
| (7) Loại tài sản | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Các loại tài sản của hồ sơ theo [DM_07], ngăn cách bằng `; `. |
| (8) Số khung | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số khung của phương tiện. Hồ sơ không có số khung thì hiển thị `—`. |
| (9) Số lần thay đổi | Integer(5) | - | Theo bản ghi | Control UI: Label.<br>- Đếm số hồ sơ Đăng ký thay đổi có kết quả `Đã đăng ký` của hồ sơ gốc tới thời điểm lập báo cáo. |
| (10) Tình trạng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Luôn hiển thị `Đang có hiệu lực`. |
| (11) Đơn vị giải quyết | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên Trung tâm đã giải quyết hồ sơ đăng ký lần đầu theo [DM_08]. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- `Hồ sơ chưa xóa là hồ sơ chưa được xóa đăng ký tại thời điểm lập báo cáo. Thông tin hiển thị là thông tin hiện hành sau các lần đăng ký thay đổi.` |

<a id="bcql-bpbd-mh15-chuc-nang"></a>
##### 4.3.2.28.16.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang).<br>- Khác MH01: `Từ ngày`, `Đến ngày` không bắt buộc nên chức năng `Xem báo cáo` không có TH1. TH2, TH3, TH4 chỉ kiểm tra khi ô ngày tương ứng có giá trị.<br>- Khác MH01: chức năng `Xóa bộ lọc` đặt `Từ ngày`, `Đến ngày` về trống và không nút chọn nhanh kỳ nào được chọn. |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_DS_ho_so_chua_xoa`. |
| 3 | Phân trang | Pagination | Khi người dùng click nút số trang, `«` (trang đầu), `‹` (trang trước), `›` (trang sau) hoặc `»` (trang cuối), Hệ thống hiển thị trang tương ứng. Nút không dùng được tại trang hiện tại ở trạng thái Disabled. Khi người dùng đổi số bản ghi mỗi trang, Hệ thống hiển thị trang 1. Chi tiết theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |

---

<a id="bcql-bpbd-mh16"></a>
#### 4.3.2.28.17. MH16 - Báo cáo thống kê danh sách hồ sơ đã xóa

##### 4.3.2.28.17.1. Màn hình

![MH16 - Báo cáo thống kê danh sách hồ sơ đã xóa](images/BCQL_BPBD_MH16_Danh_sach_ho_so_da_xoa.png)

<a id="bcql-bpbd-mh16-mo-ta"></a>
##### 4.3.2.28.17.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Chọn nhanh kỳ | Enum(String(20)) | Không | `Tháng này` | Control UI: Segmented control.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Từ ngày | Date | Có | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01.<br>- Mốc ngày của báo cáo này là `Thời điểm xóa đăng ký`: thời điểm đăng ký của hồ sơ xóa đăng ký. |
| Đến ngày | Date | Có | Ngày hiện tại | Control UI: Datepicker.<br>- Giống trường cùng tên tại MH01. |
| Từ khóa | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Số đăng ký, bên bảo đảm, bên nhận bảo đảm, số khung...`.<br>- Tìm gần đúng, không phân biệt hoa thường, tự bỏ khoảng trắng thừa ở đầu và cuối, theo các trường: Số đăng ký; Tên, số giấy tờ của bên bảo đảm; Tên bên nhận bảo đảm; Số khung.<br>- Khi con trỏ đang ở ô này và người dùng dùng phím Enter, Hệ thống thực hiện chức năng `Xem báo cáo`. |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: nằm trong khối bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`.<br>- Các ô chọn trong khối có mặc định `Tất cả`, trừ trường hợp nêu tại trường `Đơn vị giải quyết`. |
| Đơn vị giải quyết | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Giống trường cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta). |
| Loại hình biện pháp bảo đảm, hợp đồng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Thế chấp tài sản`<br>+ `Cầm cố tài sản`<br>+ `Bảo lưu quyền sở hữu`<br>+ `Hợp đồng thuê tài sản`<br>+ `Hợp đồng cho thuê tài chính`<br>+ `Hợp đồng chuyển giao quyền đòi nợ`<br>- Tên giá trị theo [Loại biện pháp bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-02) [DM_02] và [Loại hợp đồng - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-03) [DM_03].<br>- Lọc theo loại hình của hồ sơ đăng ký lần đầu (hồ sơ gốc). |
| Loại tài sản | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng CÓ số khung (ô tô, mô tô, xe gắn máy...)`<br>+ `Tài sản bảo đảm là tàu cá; phương tiện giao thông đường thủy nội địa; phương tiện giao thông đường sắt, đường thủy, đường sắt`<br>+ `Tài sản bảo đảm là quyền tài sản hoặc một phần quyền tài sản`<br>+ `Cây hằng năm, công trình tạm`<br>+ `Tài sản bảo đảm là hàng hóa luân chuyển trong quá trình sản xuất, kinh doanh, kho hàng không phải là phương tiện giao thông cơ giới đường bộ`<br>+ `Chứng khoán đã đăng ký tập trung trở thành chứng khoán không đăng ký tập trung`<br>+ `Các động sản khác (tiền và giấy tờ có giá, hàng tiêu dùng, kim khí quý, đá quý, nguyên nhiên vật liệu, nông sản, máy móc thiết bị, chứng khoán không đăng ký tập trung...)`<br>- Giá trị lấy từ [Loại tài sản bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-07) [DM_07].<br>- Hồ sơ có nhiều tài sản được lọc ra khi có ít nhất 01 tài sản thuộc loại đã chọn. |
| Căn cứ xóa đăng ký | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm `Tất cả` và các giá trị của [Danh mục Căn cứ xóa đăng ký - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-19) [DM_19], theo thứ tự của danh mục.<br>- Lọc theo căn cứ xóa đăng ký ghi trên hồ sơ xóa đăng ký. |
| Nguồn tiếp nhận | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tuyến`<br>+ `Dịch vụ công`<br>+ `Trực tiếp`<br>- Lọc theo kênh khách hàng nộp hồ sơ: `Trực tuyến` là hồ sơ nộp trên Website Khách hàng, `Dịch vụ công` là hồ sơ nộp qua Cổng Dịch vụ công quốc gia, `Trực tiếp` là hồ sơ giấy do người dùng tiếp nhận tại Trung tâm. |
| **II. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Giống khối cùng tên tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-mo-ta): phần đầu biểu, dòng kỳ báo cáo, dòng phạm vi, cách sinh `Ghi chú` và khối ký giống MH01. Nội dung riêng của màn hình này ở các dòng dưới. |
| Tiêu đề biểu | String(255) | - | `BÁO CÁO THỐNG KÊ DANH SÁCH HỒ SƠ ĐÃ XÓA` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Tổng số | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: bên trái, ngang hàng với `Đơn vị tính`.<br>- Hiển thị `Tổng số: n hồ sơ`, n là số bản ghi thỏa điều kiện. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng. |
| Bảng danh sách | Data grid | - | - | Control UI: Data grid.<br>- Hàng tiêu đề gồm cột (1) `STT` và các cột ở các dòng dưới; dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`….<br>- Sắp xếp mặc định: Ngày xóa giảm dần (mới nhất lên đầu).<br>- Phân trang theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |
| (1) STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| (2) Số đăng ký | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số đăng ký của hồ sơ đăng ký lần đầu, in đậm. |
| (3) Ngày đăng ký | Date | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm đăng ký của hồ sơ đăng ký lần đầu, định dạng `dd/mm/yyyy`. |
| (4) Ngày xóa | Date | - | Theo bản ghi | Control UI: Label.<br>- Thời điểm đăng ký của hồ sơ xóa đăng ký, định dạng `dd/mm/yyyy`. |
| (5) Bên bảo đảm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên bên bảo đảm thứ nhất. Dòng dưới là `MST <mã số thuế>` với tổ chức hoặc `CCCD <số định danh cá nhân>` với cá nhân. |
| (6) Bên nhận bảo đảm | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên bên nhận bảo đảm thứ nhất. |
| (7) Loại hình | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên rút gọn của loại hình biện pháp bảo đảm, hợp đồng, ví dụ `Thế chấp`. |
| (8) Loại tài sản | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Các loại tài sản của hồ sơ theo [DM_07], ngăn cách bằng `; `. |
| (9) Số khung | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Số khung của phương tiện. Hồ sơ không có số khung thì hiển thị `—`. |
| (10) Căn cứ xóa | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Căn cứ xóa đăng ký theo [DM_19]. |
| (11) Đơn vị giải quyết | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên Trung tâm đã giải quyết hồ sơ đăng ký lần đầu theo [DM_08]. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng.<br>- Dòng đầu là `Ghi chú:`.<br>- Câu thứ nhất do Hệ thống sinh: `Số liệu tính theo <mốc ngày> trong kỳ báo cáo và các tham số đã chọn.`, trong đó `<mốc ngày>` là mốc ngày ghi tại dòng `Từ ngày`.<br>- `Ngày đăng ký là ngày đăng ký lần đầu.` |

<a id="bcql-bpbd-mh16-chuc-nang"></a>
##### 4.3.2.28.17.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng `Thu gọn/Mở rộng bộ lọc`, `Chọn nhanh kỳ`, `Tham số mở rộng`, `Xem báo cáo`, `Xóa bộ lọc`, `Kết xuất`, `Kết xuất PDF`, `In báo cáo` tại [MH01 - Báo cáo thống kê số lượng hồ sơ đăng ký về biện pháp bảo đảm (Đăng ký lần đầu, thay đổi, xóa) - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-mh01-chuc-nang). |
| 2 | Kết xuất Excel | Menu item | Giống chức năng cùng tên tại MH01. Tiền tố tên tệp là `BC_DS_ho_so_da_xoa`. |
| 3 | Phân trang | Pagination | Khi người dùng click nút số trang, `«` (trang đầu), `‹` (trang trước), `›` (trang sau) hoặc `»` (trang cuối), Hệ thống hiển thị trang tương ứng. Nút không dùng được tại trang hiện tại ở trạng thái Disabled. Khi người dùng đổi số bản ghi mỗi trang, Hệ thống hiển thị trang 1. Chi tiết theo [Quy tắc chung số 7 - Báo cáo danh sách - Báo cáo quản lý - Module Biện pháp bảo đảm (Website Quản trị)](#bcql-bpbd-qt07). |
