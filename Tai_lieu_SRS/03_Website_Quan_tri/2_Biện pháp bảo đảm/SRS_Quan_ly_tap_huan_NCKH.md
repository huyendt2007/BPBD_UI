### 4.3.2.34. Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học

#### 4.3.2.34.1. Mục đích

\- Cho phép cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm lập, theo dõi tiến độ và ghi nhận kết quả của hai nhóm công việc chuyên môn:

+ Kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm: lập kế hoạch, cập nhật tiến độ tổ chức, ghi nhận kết quả sau khi tổ chức.
+ Đề tài nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm: đăng ký đề tài, cập nhật tiến độ theo mốc, ghi nhận kết quả nghiệm thu.

\- Ngoài hai nhóm trên, người dùng ghi nhận được các nội dung khác liên quan, ví dụ văn bản hướng dẫn đột xuất, kết quả khảo sát thực địa, tài liệu tham khảo nước ngoài.

\- Chức năng là menu con `Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học` của nhóm menu `Biện pháp bảo đảm > Quản lý nghiệp vụ chuyên ngành` trên Website Quản trị. Màn hình chức năng có 03 tab: `Tập huấn, hội nghị, hội thảo, tọa đàm`, `Nghiên cứu khoa học` và `Nội dung khác liên quan`.

\- Dữ liệu của chức năng là nguồn số liệu của [MH05 - Báo cáo kết quả công tác tập huấn, hội nghị, hội thảo, tọa đàm và nghiên cứu khoa học - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-mh05).

\- Các Use case được đặc tả trong tài liệu này:

| Use case | Tên Use case | Màn hình | Mã chức năng |
| :--- | :--- | :--- | :--- |
| UC238 | Tạo kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm | MH01, MH02, MH08 | WebAdmin-057, WebAdmin-058 |
| UC239 | Cập nhật tiến độ tập huấn, hội nghị, hội thảo, tọa đàm | MH01, MH02 | WebAdmin-059 |
| UC240 | Quản lý kết quả tập huấn, hội nghị, hội thảo, tọa đàm | MH01, MH02, MH08 | WebAdmin-061, WebAdmin-063, WebAdmin-064, WebAdmin-065 |
| UC241 | Tra cứu thông tin tập huấn, hội nghị, hội thảo, tọa đàm | MH01 | WebAdmin-058 |
| UC242 | Tạo kế hoạch nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | MH03, MH04, MH08 | WebAdmin-067, WebAdmin-068 |
| UC243 | Cập nhật tiến độ nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | MH03, MH04 | WebAdmin-069 |
| UC244 | Quản lý kết quả nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | MH03, MH04, MH05, MH08 | WebAdmin-071, WebAdmin-073, WebAdmin-074, WebAdmin-075 |
| UC245 | Tra cứu thông tin nghiên cứu khoa học trong lĩnh vực bảo đảm thực hiện nghĩa vụ, đăng ký BPBĐ | MH03 | WebAdmin-067 |
| UC246 | Nhập thông tin các nội dung khác liên quan | MH06, MH07, MH08 | WebAdmin-077, WebAdmin-079, WebAdmin-080 |

\- Thao tác xóa kế hoạch tập huấn (WebAdmin-060) và xóa đề tài nghiên cứu khoa học (WebAdmin-070) được đặc tả tại MH01 và MH03.

\- Danh sách màn hình:

+ [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01).
+ [MH02 - Màn hình Thêm mới, cập nhật kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh02).
+ [MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh03).
+ [MH04 - Màn hình Đăng ký, cập nhật đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh04).
+ [MH05 - Popup Xác nhận xóa kết quả nghiệm thu - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh05).
+ [MH06 - Màn hình Danh sách nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh06).
+ [MH07 - Màn hình Thêm mới, cập nhật nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh07).
+ [MH08 - Popup Xem trước tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh08).

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu).

\- Tác nhân chính: Cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm.

\- Mỗi thao tác Thêm mới, Cập nhật, Xóa, Kết xuất và `Xóa kết quả nghiệm thu` là một quyền riêng. Nút của thao tác người dùng không có quyền không hiển thị.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền truy cập menu `Biện pháp bảo đảm > Quản lý nghiệp vụ chuyên ngành > Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học`.

*c. Quy tắc chung*

<a id="thnc-qt01"></a>
1. **Phạm vi dữ liệu:** Hệ thống chỉ hiển thị và chỉ cho thao tác trên các bản ghi thuộc phạm vi dữ liệu của người dùng theo [Phạm vi dữ liệu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-pham-vi).
   - Đơn vị của một bản ghi (kế hoạch, đề tài hoặc nội dung khác) là đơn vị của người tạo bản ghi, theo [Quy tắc dùng chung - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-quy-tac-chung) dòng STT 2. Đơn vị này là `Đơn vị thực hiện` của việc khi lên báo cáo.
   - Trường `Đơn vị chủ trì` (kế hoạch) và `Đơn vị / Phòng ban chủ trì` (đề tài) chỉ ghi phòng, đơn vị trực tiếp tổ chức. Hai trường này không quyết định phạm vi dữ liệu.

<a id="thnc-qt02"></a>
2. **Mã bản ghi:** Hệ thống tự sinh mã khi người dùng mở màn hình thêm mới. Mã gồm năm hiện tại và số thứ tự 04 chữ số, tăng dần trong năm theo từng loại bản ghi:
   - Kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm: `KH-TH-<yyyy>-<nnnn>`, ví dụ `KH-TH-2026-0013`.
   - Đề tài nghiên cứu khoa học: `ĐT-<yyyy>-<nnnn>`, ví dụ `ĐT-2026-0013`. Người dùng được sửa mã đề tài khi đăng ký, ví dụ để ghi mã số trên quyết định giao đề tài. Mã đề tài không được trùng mã đã có.
   - Nội dung khác liên quan: `LQ-<yyyy>-<nnnn>`, ví dụ `LQ-2026-0013`.
   - Sau khi lưu, mã không sửa được.

<a id="thnc-qt03"></a>
3. **Tình trạng thực hiện của kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm:**

| Tình trạng | Ý nghĩa | Chuyển sang khi |
| :--- | :--- | :--- |
| `Chưa thực hiện` | Kế hoạch đã lập, chưa bắt đầu chuẩn bị. | Người dùng lưu kế hoạch mới. Hệ thống tự đặt tình trạng này. |
| `Đang triển khai` | Đơn vị đang chuẩn bị hoặc đang tổ chức hoạt động. | Người dùng chọn tình trạng này tại MH02 và click `Cập nhật`. |
| `Đã hoàn thành` | Hoạt động đã tổ chức xong. Người dùng phải nhập khối `Kết quả thực hiện hoạt động`. | Người dùng chọn tình trạng này tại MH02, nhập kết quả và click `Cập nhật`. |
| `Hoãn/Hủy` | Hoạt động bị hoãn hoặc hủy. Người dùng phải nhập lý do. | Người dùng chọn tình trạng này tại MH02, nhập `Nội dung tiến độ / Lý do điều chỉnh` và click `Cập nhật`. |

   - Người dùng chọn được mọi tình trạng tại trường `Tình trạng thực hiện` của MH02, không bắt buộc theo thứ tự trong bảng.
   - Khi kế hoạch chuyển khỏi `Đã hoàn thành` và người dùng click `Cập nhật`, Hệ thống xóa thông tin của khối `Kết quả thực hiện hoạt động` và các tệp kết quả. Đây là cách xóa kết quả tập huấn, hội nghị, hội thảo, tọa đàm của UC240.

<a id="thnc-qt04"></a>
4. **Tình trạng thực hiện của đề tài nghiên cứu khoa học:**

| Tình trạng | Ý nghĩa | Chuyển sang khi |
| :--- | :--- | :--- |
| `Đang thực hiện` | Đề tài đang được nghiên cứu. | Người dùng lưu đề tài mới, Hệ thống tự đặt tỷ lệ hoàn thành 0%. Hoặc người dùng chọn tình trạng này tại MH04. |
| `Chậm tiến độ` | Đề tài chậm so với kế hoạch mốc. | Người dùng chọn tình trạng này tại MH04. Mốc đang ở `Đang triển khai` phải có ghi chú lý do. |
| `Tạm dừng` | Đề tài tạm dừng thực hiện. | Người dùng chọn tình trạng này tại MH04. Mốc đang ở `Đang triển khai` phải có ghi chú lý do. |
| `Đã hoàn thành tiến độ - Chờ nghiệm thu` | Đề tài đã xong nội dung nghiên cứu, chờ Hội đồng nghiệm thu. | Người dùng chọn tình trạng này, hoặc kéo `Tỷ lệ hoàn thành tổng thể đề tài (%)` tới 100. Hệ thống cũng trả đề tài về tình trạng này khi người dùng xóa kết quả nghiệm thu tại MH05. |
| `Đã nghiệm thu/Kết thúc` | Đề tài đã có kết quả nghiệm thu. | Đề tài đang `Đã hoàn thành tiến độ - Chờ nghiệm thu`, người dùng nhập `Kết quả xếp loại/Đánh giá` và các trường bắt buộc của khối nghiệm thu rồi click `Cập nhật`. Hệ thống tự chuyển tình trạng. |

   - Người dùng không chọn trực tiếp `Đã nghiệm thu/Kết thúc`. Khi đề tài ở tình trạng này, muốn đổi tình trạng thì người dùng phải xóa kết quả nghiệm thu tại MH05.

<a id="thnc-qt05"></a>
5. **Dữ liệu cho Báo cáo kết quả công tác:** Mỗi kế hoạch và mỗi đề tài là một «việc» của [MH05 - Báo cáo kết quả công tác tập huấn, hội nghị, hội thảo, tọa đàm và nghiên cứu khoa học - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-mh05). Nội dung khác liên quan không lên báo cáo. Các trường ngày của việc lấy như sau:
   - Kế hoạch: `Ngày bắt đầu` là `Từ ngày` của `Thời gian dự kiến tổ chức`; `Hạn hoàn thành` là `Đến ngày` của `Thời gian dự kiến tổ chức`; `Ngày hoàn thành` là ngày Hệ thống ghi nhận kế hoạch chuyển sang `Đã hoàn thành`.
   - Đề tài: `Ngày bắt đầu` là `Từ ngày` của `Thời điểm bắt đầu & kết thúc cụ thể`; `Hạn hoàn thành` là `Đến ngày` của trường này; `Ngày hoàn thành` là `Ngày nghiệm thu chính thức`.
   - Cách tính việc vào kỳ và tình hình thực hiện theo [Quy tắc chung số 4 - Việc được tính vào kỳ báo cáo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-qt04) và [Quy tắc chung số 5 - Tình hình thực hiện - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Bao_cao_ket_qua_cong_tac_BPBD.md#bckq-bpbd-qt05).
   - Nhóm tình trạng dùng cho báo cáo: kế hoạch `Chưa thực hiện` thuộc nhóm «Chưa thực hiện»; `Đang triển khai` thuộc nhóm «Đang thực hiện»; `Đã hoàn thành` thuộc nhóm «Hoàn thành»; `Hoãn/Hủy` thuộc nhóm «Không tính». Đề tài `Đang thực hiện`, `Chậm tiến độ`, `Tạm dừng`, `Đã hoàn thành tiến độ - Chờ nghiệm thu` thuộc nhóm «Đang thực hiện»; `Đã nghiệm thu/Kết thúc` thuộc nhóm «Hoàn thành».
   - Số lượt người tham dự của báo cáo lấy từ `Số lượng đại biểu tham dự thực tế`. Kinh phí thực hiện lấy từ `Kinh phí quyết toán thực tế (VNĐ)` của đề tài; kế hoạch tập huấn chưa có trường kinh phí thực tế nên Hệ thống dùng `Kinh phí dự kiến (VNĐ)`.

<a id="thnc-qt06"></a>
6. **Tìm kiếm và danh sách:** Áp dụng cho MH01, MH03 và MH06.
   - Ô nhập chữ tìm gần đúng, không phân biệt chữ hoa và chữ thường. Ô chọn tìm đúng giá trị đã chọn; giá trị `Tất cả` không lọc. Bản ghi phải thỏa đồng thời mọi điều kiện đã nhập.
   - Khi mở màn hình hoặc chuyển tab, Hệ thống hiển thị danh sách theo giá trị mặc định của bộ lọc, sắp xếp theo mã tăng dần.
   - Click vào một dòng (trừ các nút ở cột `Thao tác`) hoặc click mã của dòng thì Hệ thống mở màn hình cập nhật của bản ghi đó.
   - Thanh phân trang ở dưới lưới. Bên trái là dòng `Hiển thị từ <a> đến <b> trong tổng số <n> bản ghi`. Bên phải là ô chọn số bản ghi mỗi trang gồm 10, 20, 50, 100 (mặc định 10) kèm chữ `bản ghi/trang`, rồi các nút `«` (trang đầu), `‹` (trang trước), các nút số trang, `›` (trang sau), `»` (trang cuối). Nút trang đang xem nền xanh đậm, chữ trắng. Nút không dùng được ở trang hiện tại có trạng thái Disabled.
   - Khi không có bản ghi thỏa bộ lọc, lưới hiển thị 01 dòng căn giữa trên toàn bộ chiều rộng lưới với nội dung riêng của từng màn hình, không có thanh phân trang.

<a id="thnc-qt07"></a>
7. **Lưu thông tin:** Áp dụng cho MH02, MH04, MH07.
   - Khi người dùng click nút lưu, Hệ thống kiểm tra mọi trường đang hiển thị. Trường lỗi có viền đỏ và thông điệp lỗi dạng Inline ngay dưới trường. Hệ thống báo đồng thời mọi trường lỗi, cuộn tới trường lỗi đầu tiên và không lưu.
   - Trường ẩn do điều kiện hiển thị không được kiểm tra và không được lưu.
   - Ô ngày dùng định dạng `dd/mm/yyyy`, có biểu tượng lịch, người dùng chọn trên lịch hoặc gõ tay. Ngày không đúng định dạng hoặc không có thật, ví dụ `31/02/2026`, thì Hệ thống hiển thị `"Ngày không hợp lệ (dd/mm/yyyy)."` dạng Inline.
   - Ô tiền chỉ nhận số nguyên không âm, hiển thị phân cách hàng nghìn bằng dấu chấm khi rời ô, ví dụ `50.000.000`.
   - Lưu thành công thì Hệ thống đóng màn hình, trở về danh sách của tab đang mở, giữ bộ lọc và trang đang xem, và hiển thị thông điệp thành công dạng Toast.
   - Click `Hủy bỏ` hoặc `Đóng` thì Hệ thống đóng màn hình mà không lưu, trở về danh sách.

<a id="thnc-qt08"></a>
8. **Tệp đính kèm:** Áp dụng cho mọi trường Upload file của MH02, MH04, MH07.
   - Người dùng click vùng tải tệp để chọn một hoặc nhiều tệp. Mỗi tệp được kiểm tra riêng.
   - Định dạng và dung lượng cho phép ghi tại từng trường. Tệp sai định dạng thì Hệ thống hiển thị [MSG-ERR-FILE-001] dạng Inline dưới vùng tải tệp và không nhận tệp. Tệp vượt 20MB ở trường giới hạn 20MB thì Hệ thống hiển thị [MSG-ERR-FILE-004] dạng Inline. Tệp vượt 25MB ở trường giới hạn 25MB thì Hệ thống hiển thị `"Tệp tin "<tên tệp>" vượt quá dung lượng cho phép (25MB)!"` dạng Inline.
   - Tệp hợp lệ được thêm vào danh sách tệp dưới vùng tải, kèm biểu tượng theo định dạng, tên tệp và hai liên kết `Xem file`, `Xóa file`. Hệ thống hiển thị `"Đã tải lên tệp "<tên tệp>" thành công."` dạng Toast.
   - Click `Xem file` thì Hệ thống mở [MH08 - Popup Xem trước tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh08).
   - Click `Xóa file` thì Hệ thống hiển thị Popup xác nhận `"Bạn có chắc chắn muốn gỡ bỏ file đính kèm này?"` với hai nút `Đồng ý` và `Hủy bỏ`. Click `Đồng ý` thì Hệ thống bỏ tệp khỏi danh sách và hiển thị `"Đã gỡ file đính kèm."` dạng Toast. Tệp chỉ bị xóa khỏi bản ghi khi người dùng lưu màn hình.

<a id="thnc-qt09"></a>
9. **Kết xuất Excel:** Áp dụng cho nút `Kết xuất Excel` của MH01, MH03 và nút kết xuất tiến độ của MH02, MH04, theo [BR-EXP-040].
   - Kết xuất danh sách lấy mọi bản ghi thỏa bộ lọc đang áp dụng, gồm cả các trang chưa hiển thị. Tệp có các cột của lưới, trừ cột `Thao tác`; tên đầy đủ không bị cắt.
   - Kết xuất tiến độ lấy dữ liệu đã lưu của bản ghi đang mở, gồm thông tin kế hoạch hoặc đề tài, tình trạng, thời gian thực tế, kết quả (nếu có), và với đề tài thì thêm bảng các mốc.
   - Khi danh sách không có bản ghi, Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast và không tạo tệp.
   - Khi kết xuất thành công, Hệ thống tải tệp `.xlsx` về máy người dùng và hiển thị [MSG-SUC-SYS-005] dạng Toast.
   - Tên tệp: `So_theo_doi_tap_huan_<ddmmyyyy>.xlsx`, `So_theo_doi_de_tai_NCKH_<ddmmyyyy>.xlsx`, `Tien_do_<mã bản ghi>_<ddmmyyyy>.xlsx`, với `<ddmmyyyy>` là ngày kết xuất.

<a id="thnc-qt10"></a>
10. **Xóa bản ghi:** Áp dụng cho nút xóa ở cột `Thao tác` của MH01, MH03, MH06.
   - Hệ thống hiển thị Popup xác nhận [MSG-CFM-SYS-001] với `[Tên bản ghi]` là mã bản ghi, kèm hai nút `Đồng ý` và `Hủy bỏ`.
   - Click `Đồng ý` thì Hệ thống xóa logic bản ghi: bản ghi không còn hiển thị ở danh sách, không còn được tính vào báo cáo, nhưng vẫn lưu trong cơ sở dữ liệu. Hệ thống tải lại danh sách và hiển thị [MSG-SUC-SYS-006] dạng Toast.
   - Click `Hủy bỏ` thì Hệ thống đóng Popup, không xóa.
   - Mã của bản ghi đã xóa không được cấp lại.

<a id="thnc-mh01"></a>
#### 4.3.2.34.2. MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm

##### 4.3.2.34.2.1. Màn hình

![MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm](images/THNC_MH01_Danh_sach_ke_hoach_tap_huan.png)

*Ảnh minh họa tab `Tập huấn, hội nghị, hội thảo, tọa đàm` khi mở chức năng, danh sách có 12 kế hoạch.*

<a id="thnc-mh01-mo-ta"></a>
##### 4.3.2.34.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học` | Control UI: Page Header.<br>- Vị trí: dải nền xanh đậm chuyển xanh nhạt ở đầu trang, tên màn hình chữ trắng in đậm. Tiêu đề dùng chung cho 03 tab.<br>- Dòng dưới tiêu đề: `Phân hệ theo dõi và quản lý kế hoạch đào tạo, tổ chức sự kiện chuyên môn và các đề tài nghiên cứu khoa học`. |
| Thanh tab | Enum(String(100)) | - | `Tập huấn, hội nghị, hội thảo, tọa đàm` | Control UI: Tab.<br>Gồm:<br>+ `Tập huấn, hội nghị, hội thảo, tọa đàm`: mở MH01.<br>+ `Nghiên cứu khoa học`: mở [MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh03).<br>+ `Nội dung khác liên quan`: mở [MH06 - Màn hình Danh sách nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh06).<br>- Tab đang chọn có nền trắng, chữ xanh đậm. |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Tiêu đề khối: `Bộ lọc tìm kiếm`, có biểu tượng phễu.<br>- Các trường xếp trên một hàng, lưới 04 cột rộng bằng nhau. Hàng nút `Xóa bộ lọc`, `Tìm kiếm` ở dưới cùng bên phải. |
| Mã kế hoạch | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Ví dụ: KH-TH-2026-0001`.<br>- Tìm gần đúng theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| Tên kế hoạch | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập từ khóa tên kế hoạch...`.<br>- Tìm gần đúng theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| Phân loại hoạt động | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tập huấn`<br>+ `Hội nghị`<br>+ `Hội thảo`<br>+ `Tọa đàm` |
| Tình trạng thực hiện | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm `Tất cả` và các tình trạng theo [Quy tắc chung số 3 - Tình trạng thực hiện của kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt03):<br>+ `Chưa thực hiện`<br>+ `Đang triển khai`<br>+ `Đã hoàn thành`<br>+ `Hoãn/Hủy`<br>- Người dùng chọn `Chưa thực hiện` hoặc `Đang triển khai` để tìm các kế hoạch cần cập nhật tiến độ (UC239). |
| **II. Khối Danh sách kế hoạch** | - | - | - | Control UI: Section.<br>- Tiêu đề khối: `Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm`, có biểu tượng danh sách.<br>- Hàng nút trên lưới, bên phải: `Tạo kế hoạch mới`, `Kết xuất Excel`. |
| Lưới danh sách kế hoạch | Data grid | - | - | Control UI: Data grid.<br>- Mỗi dòng là một kế hoạch thuộc phạm vi dữ liệu theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt01).<br>- Sắp xếp theo `Mã kế hoạch` tăng dần theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06).<br>- Cột `Thao tác` cố định bên phải khi lưới cuộn ngang.<br>- Không có dữ liệu: lưới hiển thị `Không tìm thấy kế hoạch phù hợp.` theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn giữa. Đánh số liên tục qua các trang. |
| Mã kế hoạch | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Chữ xanh đậm. Click thì mở [MH02 - Màn hình Thêm mới, cập nhật kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh02) ở chế độ cập nhật. |
| Tên kế hoạch | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm. Tên dài hơn 80 ký tự thì hiển thị 80 ký tự đầu kèm `...`; rê chuột hiện Tooltip tên đầy đủ. |
| Phân loại | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị `Phân loại hoạt động` của kế hoạch. |
| Thời gian dự kiến | String(30) | - | Theo bản ghi | Control UI: Label.<br>- Căn giữa. Mẫu: `<Từ ngày> - <Đến ngày>`, ví dụ `15/03/2026 - 16/03/2026`. |
| Hình thức | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- `Trực tiếp` hoặc `Trực tuyến`. |
| Kinh phí dự kiến | Decimal(18,0) | - | Theo bản ghi | Control UI: Label.<br>- Căn phải, phân cách hàng nghìn bằng dấu chấm, kèm ký hiệu ` đ`, ví dụ `45.000.000 đ`. Kế hoạch không có kinh phí thì hiển thị `-`. |
| Tình trạng | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Căn giữa, chữ thường, viết hoa chữ cái đầu. Màu: `Chưa thực hiện` xám, `Đang triển khai` xanh dương, `Đã hoàn thành` xanh lá, `Hoãn/Hủy` đỏ. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>Gồm:<br>+ Nút cập nhật, biểu tượng bút và ô vuông, Tooltip `Cập nhật tiến độ/kết quả`.<br>+ Nút xóa, biểu tượng thùng rác, Tooltip `Xóa`. |
| Thanh phân trang | - | - | 10 | Control UI: Pagination.<br>- Gồm dòng tổng số bản ghi, ô chọn số bản ghi mỗi trang và các nút chuyển trang, theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |

<a id="thnc-mh01-chuc-nang"></a>
##### 4.3.2.34.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | Hệ thống | Khi người dùng click menu `Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học`, Hệ thống mở tab `Tập huấn, hội nghị, hội thảo, tọa đàm`, đặt bộ lọc theo giá trị mặc định và hiển thị danh sách như TH Hợp lệ của chức năng `Tìm kiếm`. |
| 2 | Chuyển tab | Tab | Khi người dùng click một tab, Hệ thống đóng màn hình thêm mới hoặc cập nhật đang mở (không lưu), rồi hiển thị bộ lọc và danh sách của tab được chọn theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| 3 | Tìm kiếm | Button | Nút chính, có biểu tượng kính lúp.<br>**TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị lưới rỗng với dòng `Không tìm thấy kế hoạch phù hợp.` và ẩn thanh phân trang.<br>**TH Hợp lệ:** Hệ thống lọc danh sách theo các trường của khối bộ lọc theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06), hiển thị trang 1. |
| 4 | Xóa bộ lọc | Button | Nút phụ. Hệ thống đặt lại mọi trường của khối bộ lọc về giá trị mặc định, hiển thị danh sách như TH Hợp lệ của `Tìm kiếm` và hiển thị `"Đã thiết lập lại bộ lọc."` dạng Toast. |
| 5 | Tạo kế hoạch mới | Button | Nút chính, có biểu tượng dấu cộng. Hệ thống ẩn khối bộ lọc và khối danh sách, mở [MH02 - Màn hình Thêm mới, cập nhật kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh02) ở chế độ thêm mới. |
| 6 | Kết xuất Excel | Button | Nút viền, có biểu tượng tệp Excel.<br>**TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast theo [BR-EXP-040], không tạo tệp.<br>**TH Hợp lệ:** Hệ thống tạo tệp Excel danh sách kế hoạch theo [Quy tắc chung số 9 - Kết xuất Excel - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt09). |
| 7 | Xem, cập nhật kế hoạch | Row click | Người dùng click một dòng, click mã kế hoạch hoặc click nút cập nhật ở cột `Thao tác`. Hệ thống ẩn khối bộ lọc và khối danh sách, mở [MH02 - Màn hình Thêm mới, cập nhật kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh02) ở chế độ cập nhật với thông tin của kế hoạch. |
| 8 | Xóa kế hoạch | Icon button | Người dùng click nút xóa ở cột `Thao tác`. Hệ thống xử lý theo [Quy tắc chung số 10 - Xóa bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt10). |
| 9 | Phân trang | Pagination | Người dùng click nút trang hoặc đổi số bản ghi mỗi trang. Hệ thống hiển thị trang tương ứng theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06); đổi `Số bản ghi/trang` thì về trang 1. |

---

<a id="thnc-mh02"></a>
#### 4.3.2.34.3. MH02 - Màn hình Thêm mới, cập nhật kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm

##### 4.3.2.34.3.1. Màn hình

![MH02 - Màn hình Thêm mới kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm](images/THNC_MH02_Tao_ke_hoach_tap_huan.png)

*Ảnh minh họa chế độ thêm mới, chỉ có khối `Thông tin lập kế hoạch hoạt động`.*

![MH02 - Màn hình Cập nhật tiến độ, kết quả kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm](images/THNC_MH02_Cap_nhat_tien_do_ket_qua_tap_huan.png)

*Ảnh minh họa chế độ cập nhật một kế hoạch ở tình trạng `Đã hoàn thành`, có đủ khối tiến độ và khối kết quả.*

<a id="thnc-mh02-mo-ta"></a>
##### 4.3.2.34.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề khung | String(255) | - | Theo chế độ | Control UI: Heading text.<br>- Vị trí: đầu khung, thay chỗ khối bộ lọc và khối danh sách của MH01. Bên phải có nút `Đóng`.<br>- Thêm mới: `Tạo kế hoạch hoạt động mới`. Cập nhật: `Cập nhật hoạt động: <Mã kế hoạch>`. |
| **I. Khối Thông tin lập kế hoạch hoạt động** | - | - | - | Control UI: Section.<br>- Hiển thị ở cả hai chế độ. Các trường xếp trên lưới 03 cột. |
| Mã kế hoạch | String(50) | Có | Hệ thống tự sinh | Control UI: Input text.<br>- Read-only. Sinh theo [Quy tắc chung số 2 - Mã bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt02). |
| Tên kế hoạch | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Nhập tên kế hoạch...`. |
| Phân loại hoạt động | Enum(String(50)) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>- Placeholder: `-- Chọn phân loại --`.<br>Gồm:<br>+ `Tập huấn`<br>+ `Hội nghị`<br>+ `Hội thảo`<br>+ `Tọa đàm` |
| Đơn vị chủ trì | Enum(String(255)) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>- Placeholder: `-- Chọn đơn vị --`.<br>- Gồm các phòng, đơn vị thuộc đơn vị của người dùng, lấy theo cơ cấu tổ chức, ví dụ `Phòng Nghiệp vụ 1`, `Phòng Nghiệp vụ 2`, `Văn phòng Cục`, `Phòng Hành chính - Tổng hợp`. |
| Đơn vị phối hợp | String(500) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Ngăn cách bằng dấu phẩy...`.<br>- Nhập tự do tên các đơn vị phối hợp. |
| Kinh phí dự kiến (VNĐ) | Decimal(18,0) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input currency.<br>- Placeholder: `Ví dụ: 50000000`.<br>- Theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). |
| Hình thức tổ chức | Enum(String(50)) | Có | `Trực tiếp` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>Gồm:<br>+ `Trực tiếp`<br>+ `Trực tuyến`<br>- Chọn `Trực tuyến` thì Hệ thống ẩn trường `Địa điểm dự kiến` và xóa giá trị đã nhập. Chọn `Trực tiếp` thì hiển thị lại trường. |
| Địa điểm dự kiến | String(255) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Nhập địa điểm dự kiến...`.<br>- Bắt buộc khi: `Hình thức tổ chức` là `Trực tiếp`. |
| Thời gian dự kiến tổ chức - Từ ngày | Date | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Datepicker.<br>- Nhãn chung `Thời gian dự kiến tổ chức` cho hai ô Từ ngày, Đến ngày đặt cạnh nhau. Placeholder: `Từ ngày`.<br>- Theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). Là `Ngày bắt đầu` của việc theo [Quy tắc chung số 5 - Dữ liệu cho Báo cáo kết quả công tác - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt05). |
| Thời gian dự kiến tổ chức - Đến ngày | Date | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Datepicker.<br>- Placeholder: `Đến ngày`.<br>- Không được trước `Từ ngày`. Là `Hạn hoàn thành` của việc theo [Quy tắc chung số 5 - Dữ liệu cho Báo cáo kết quả công tác - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt05). |
| Nội dung kế hoạch chi tiết | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Placeholder: `Nhập tóm tắt nội dung kế hoạch...`. |
| Tài liệu đính kèm kế hoạch | List(File) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Upload file.<br>- Vùng tải có biểu tượng đám mây và dòng `Tải lên các tệp kế hoạch đính kèm (.pdf, .docx, .xlsx, tối đa 20MB/file)`.<br>- Định dạng `.pdf`, `.docx`, `.xlsx`; tối đa 20MB mỗi tệp; nhiều tệp. Theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08). |
| **II. Khối Tiến độ thực hiện thực tế** | - | - | - | Control UI: Section.<br>- Chỉ hiển thị ở chế độ cập nhật. |
| Tình trạng thực hiện | Enum(String(50)) | Có | Theo bản ghi | Control UI: Combobox.<br>Gồm:<br>+ `Chưa thực hiện`<br>+ `Đang triển khai`<br>+ `Đã hoàn thành`<br>+ `Hoãn/Hủy`<br>- Ý nghĩa theo [Quy tắc chung số 3 - Tình trạng thực hiện của kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt03). Chọn `Đã hoàn thành` thì Hệ thống hiển thị khối III; chọn giá trị khác thì ẩn khối III. |
| Thời gian thực tế tổ chức - Từ ngày | Date | Không | Theo bản ghi | Control UI: Datepicker.<br>- Nhãn chung `Thời gian thực tế tổ chức` cho hai ô. Placeholder: `Từ ngày`. |
| Thời gian thực tế tổ chức - Đến ngày | Date | Không | Theo bản ghi | Control UI: Datepicker.<br>- Placeholder: `Đến ngày`.<br>- Không được trước `Từ ngày` của thời gian thực tế. |
| Nội dung tiến độ / Lý do điều chỉnh | Text(2000) | Tùy điều kiện | Theo bản ghi | Control UI: Textarea.<br>- Ghi các việc đã làm hoặc lý do điều chỉnh kế hoạch.<br>- Bắt buộc khi: `Tình trạng thực hiện` là `Hoãn/Hủy`. |
| **III. Khối Kết quả thực hiện hoạt động** | - | - | - | Control UI: Section.<br>- Chỉ hiển thị ở chế độ cập nhật và khi `Tình trạng thực hiện` là `Đã hoàn thành`. Các trường của khối là kết quả của UC240. |
| Số lượng đại biểu tham dự thực tế | Integer(10) | Tùy điều kiện | Theo bản ghi | Control UI: Input number.<br>- Placeholder: `Ví dụ: 80`.<br>- Bắt buộc khi: khối III hiển thị. Phải lớn hơn 0. |
| Đánh giá kết quả | Enum(String(50)) | Tùy điều kiện | Theo bản ghi | Control UI: Combobox.<br>- Placeholder: `-- Chọn đánh giá --`.<br>Gồm:<br>+ `Xuất sắc`<br>+ `Đạt yêu cầu`<br>+ `Cần rút kinh nghiệm`<br>- Bắt buộc khi: khối III hiển thị. |
| Thành phần tham dự chính | String(500) | Tùy điều kiện | Theo bản ghi | Control UI: Input text.<br>- Placeholder: `Các cơ quan, tổ chức tham gia...`.<br>- Bắt buộc khi: khối III hiển thị. |
| Báo cáo tổng kết kết quả | Text(4000) | Tùy điều kiện | Theo bản ghi | Control UI: Textarea.<br>- Bắt buộc khi: khối III hiển thị. |
| Tài liệu kết quả / Kỷ yếu / Nghị quyết | List(File) | Tùy điều kiện | Theo bản ghi | Control UI: Upload file.<br>- Vùng tải có dòng `Tải lên tài liệu phê duyệt kết quả, kỷ yếu, slide trình bày (.pdf, .docx, .xlsx)`.<br>- Định dạng `.pdf`, `.docx`, `.xlsx`; tối đa 25MB mỗi tệp; nhiều tệp. Theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08).<br>- Bắt buộc khi: khối III hiển thị. Phải có ít nhất 01 tệp. |
| **IV. Thanh nút chức năng** | - | - | - | Control UI: Thanh nút.<br>- Vị trí: cuối khung, cố định ở cạnh dưới màn hình khi cuộn, các nút căn phải.<br>- Thêm mới: `Hủy bỏ`, `Cập nhật`. Cập nhật: `Kết xuất tiến độ`, `Hủy bỏ`, `Cập nhật`. |

<a id="thnc-mh02-chuc-nang"></a>
##### 4.3.2.34.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình thêm mới | Hệ thống | Mở từ nút `Tạo kế hoạch mới` của [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01). Hệ thống sinh `Mã kế hoạch` theo [Quy tắc chung số 2 - Mã bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt02), đặt `Hình thức tổ chức` là `Trực tiếp`, các trường khác để trống, ẩn khối II, khối III và nút `Kết xuất tiến độ`. |
| 2 | Mở màn hình cập nhật | Hệ thống | Mở từ dòng của [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01). Hệ thống hiển thị thông tin đã lưu của kế hoạch, kèm các tệp đã đính kèm, khối II và nút `Kết xuất tiến độ`. Khối III hiển thị khi kế hoạch đang ở `Đã hoàn thành`. Đây là cách người dùng xem lại kế hoạch đã tạo (UC238). |
| 3 | Đổi hình thức tổ chức | Combobox | Khi người dùng đổi `Hình thức tổ chức`, Hệ thống ẩn hoặc hiển thị trường `Địa điểm dự kiến` như mô tả của trường. |
| 4 | Đổi tình trạng thực hiện | Combobox | Khi người dùng đổi `Tình trạng thực hiện`, Hệ thống hiển thị khối III nếu giá trị mới là `Đã hoàn thành`, ẩn khối III nếu là giá trị khác. Dữ liệu đã nhập ở khối III chưa bị xóa cho tới khi người dùng click `Cập nhật`. |
| 5 | Tải tệp, xem tệp, xóa tệp | Upload file | Người dùng thao tác trên các trường `Tài liệu đính kèm kế hoạch` và `Tài liệu kết quả / Kỷ yếu / Nghị quyết`. Hệ thống xử lý theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08). |
| 6 | Cập nhật | Button | Nút chính, có biểu tượng dấu tích. Hệ thống kiểm tra theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07).<br>**TH1 - Bỏ trống trường bắt buộc:** một trong các trường `Tên kế hoạch`, `Phân loại hoạt động`, `Đơn vị chủ trì`, `Hình thức tổ chức`, hai ô `Thời gian dự kiến tổ chức` để trống. Hoặc `Địa điểm dự kiến` trống khi `Hình thức tổ chức` là `Trực tiếp`. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng trường trống.<br>**TH2 - Dữ liệu sai định dạng:** ô ngày sai định dạng theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). Hoặc `Kinh phí dự kiến (VNĐ)` không phải số nguyên không âm. Hệ thống hiển thị thông điệp lỗi dạng Inline dưới trường đó.<br>**TH3 - Khoảng ngày không hợp lệ:** `Từ ngày` sau `Đến ngày` của thời gian dự kiến hoặc thời gian thực tế. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày` tương ứng, theo [BR-VAL-007].<br>**TH4 - Thiếu lý do khi hoãn, hủy:** `Tình trạng thực hiện` là `Hoãn/Hủy` mà `Nội dung tiến độ / Lý do điều chỉnh` trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới trường lý do.<br>**TH5 - Thiếu kết quả khi đã hoàn thành:** `Tình trạng thực hiện` là `Đã hoàn thành` mà một trường của khối III trống, hoặc `Tài liệu kết quả / Kỷ yếu / Nghị quyết` chưa có tệp. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng trường thiếu.<br>**TH6 - Số đại biểu không hợp lệ:** `Số lượng đại biểu tham dự thực tế` bằng 0. Hệ thống hiển thị [MSG-ERR-VAL-012] dạng Inline dưới trường.<br>**TH Hợp lệ - Thêm mới:** Hệ thống lưu kế hoạch với tình trạng `Chưa thực hiện`, đơn vị của bản ghi theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt01), rồi hiển thị `"Tạo mới kế hoạch tập huấn thành công."` dạng Toast và trở về [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01) theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07).<br>**TH Hợp lệ - Cập nhật:** Hệ thống lưu thông tin kế hoạch, tiến độ và kết quả. Khi kế hoạch chuyển khỏi `Đã hoàn thành`, Hệ thống xóa kết quả theo [Quy tắc chung số 3 - Tình trạng thực hiện của kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt03). Khi kế hoạch chuyển sang `Đã hoàn thành`, Hệ thống ghi nhận ngày hoàn thành theo [Quy tắc chung số 5 - Dữ liệu cho Báo cáo kết quả công tác - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt05). Hệ thống hiển thị `"Cập nhật thông tin và tiến độ kế hoạch thành công."` dạng Toast và trở về [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01). |
| 7 | Kết xuất tiến độ | Button | Nút viền, có biểu tượng tệp Excel. Chỉ có ở chế độ cập nhật. Hệ thống tạo tệp Excel tiến độ của kế hoạch theo [Quy tắc chung số 9 - Kết xuất Excel - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt09), lấy dữ liệu đã lưu, không lấy thay đổi chưa lưu trên màn hình. Đây là chức năng kết xuất tiến độ ra tệp của UC239. |
| 8 | Hủy bỏ | Button | Nút phụ. Hệ thống đóng màn hình mà không lưu theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). |
| 9 | Đóng | Button | Nút ở góc phải tiêu đề khung, có biểu tượng dấu nhân. Giống chức năng `Hủy bỏ`. |

---

<a id="thnc-mh03"></a>
#### 4.3.2.34.4. MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học

##### 4.3.2.34.4.1. Màn hình

![MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học](images/THNC_MH03_Danh_sach_de_tai_NCKH.png)

*Ảnh minh họa tab `Nghiên cứu khoa học`, danh sách có 12 đề tài.*

<a id="thnc-mh03-mo-ta"></a>
##### 4.3.2.34.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình và thanh tab | - | - | - | Control UI: Page Header.<br>- Giống tiêu đề màn hình và thanh tab của [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01). Tab `Nghiên cứu khoa học` đang được chọn. |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Tiêu đề khối: `Bộ lọc tìm kiếm`. Bố cục giống khối bộ lọc của [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01). |
| Mã số đề tài | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Ví dụ: ĐT-2026-0001`.<br>- Tìm gần đúng theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| Tên đề tài NCKH | String(500) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập từ khóa tên đề tài...`.<br>- Tìm gần đúng theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| Chủ nhiệm đề tài | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Tên chủ nhiệm...`.<br>- Tìm gần đúng theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| Trạng thái thực hiện | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm `Tất cả` và các tình trạng theo [Quy tắc chung số 4 - Tình trạng thực hiện của đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt04):<br>+ `Đang thực hiện`<br>+ `Đã hoàn thành tiến độ - Chờ nghiệm thu`<br>+ `Đã nghiệm thu/Kết thúc`<br>+ `Chậm tiến độ`<br>+ `Tạm dừng`<br>- Người dùng chọn `Đang thực hiện`, `Chậm tiến độ` hoặc `Tạm dừng` để tìm các đề tài cần cập nhật tiến độ (UC243), chọn `Đã hoàn thành tiến độ - Chờ nghiệm thu` để tìm các đề tài cần nhập kết quả nghiệm thu (UC244). |
| **II. Khối Danh sách đề tài** | - | - | - | Control UI: Section.<br>- Tiêu đề khối: `Danh sách đề tài nghiên cứu khoa học`.<br>- Hàng nút trên lưới, bên phải: `Đăng ký đề tài mới`, `Kết xuất Excel`. |
| Lưới danh sách đề tài | Data grid | - | - | Control UI: Data grid.<br>- Mỗi dòng là một đề tài thuộc phạm vi dữ liệu theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt01).<br>- Sắp xếp theo `Mã số đề tài` tăng dần theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06).<br>- Không có dữ liệu: lưới hiển thị `Không tìm thấy đề tài nghiên cứu khoa học.` theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn giữa. |
| Mã số đề tài | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Chữ xanh đậm. Click thì mở [MH04 - Màn hình Đăng ký, cập nhật đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh04) ở chế độ cập nhật. |
| Tên đề tài NCKH | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm. Tên dài hơn 80 ký tự thì hiển thị 80 ký tự đầu kèm `...`; rê chuột hiện Tooltip tên đầy đủ. |
| Cấp quản lý | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị `Cấp quản lý đề tài`. |
| Chủ nhiệm đề tài | String(255) | - | Theo bản ghi | Control UI: Label. |
| Thời gian dự kiến | String(20) | - | Theo bản ghi | Control UI: Label.<br>- Mẫu: `<mm/yyyy bắt đầu> - <mm/yyyy kết thúc>`, ví dụ `01/2026 - 12/2026`, lấy từ `Thời gian nghiên cứu dự kiến`. |
| Tiến độ (%) | Integer(3) | - | Theo bản ghi | Control UI: Label.<br>- Số phần trăm in đậm kèm thanh tiến độ nhỏ bên dưới, lấy từ `Tỷ lệ hoàn thành tổng thể đề tài (%)`. |
| Trạng thái | Enum(String(100)) | - | Theo bản ghi | Control UI: Badge.<br>- Căn giữa, chữ thường, viết hoa chữ cái đầu. Màu: `Đang thực hiện` xanh dương, `Đã hoàn thành tiến độ - Chờ nghiệm thu` vàng, `Đã nghiệm thu/Kết thúc` xanh lá, `Chậm tiến độ` đỏ, `Tạm dừng` vàng. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>Gồm:<br>+ Nút cập nhật, biểu tượng bút và ô vuông, Tooltip `Cập nhật tiến độ/nghiệm thu`.<br>+ Nút xóa, biểu tượng thùng rác, Tooltip `Xóa`. |
| Thanh phân trang | - | - | 10 | Control UI: Pagination.<br>- Theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |

<a id="thnc-mh03-chuc-nang"></a>
##### 4.3.2.34.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở tab | Tab | Khi người dùng click tab `Nghiên cứu khoa học`, Hệ thống đặt bộ lọc theo giá trị mặc định và hiển thị danh sách như TH Hợp lệ của chức năng `Tìm kiếm`. |
| 2 | Tìm kiếm | Button | Nút chính, có biểu tượng kính lúp.<br>**TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị lưới rỗng với dòng `Không tìm thấy đề tài nghiên cứu khoa học.` và ẩn thanh phân trang.<br>**TH Hợp lệ:** Hệ thống lọc danh sách theo các trường của khối bộ lọc theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06), hiển thị trang 1. |
| 3 | Xóa bộ lọc | Button | Nút phụ. Hệ thống đặt lại mọi trường của khối bộ lọc về giá trị mặc định, hiển thị danh sách như TH Hợp lệ của `Tìm kiếm` và hiển thị `"Đã thiết lập lại bộ lọc đề tài."` dạng Toast. |
| 4 | Đăng ký đề tài mới | Button | Nút chính, có biểu tượng dấu cộng. Hệ thống ẩn khối bộ lọc và khối danh sách, mở [MH04 - Màn hình Đăng ký, cập nhật đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh04) ở chế độ thêm mới. |
| 5 | Kết xuất Excel | Button | Nút viền, có biểu tượng tệp Excel.<br>**TH1 - Không có dữ liệu trả về:** Hệ thống hiển thị [MSG-WRN-SYS-001] dạng Toast theo [BR-EXP-040], không tạo tệp.<br>**TH Hợp lệ:** Hệ thống tạo tệp Excel danh sách đề tài theo [Quy tắc chung số 9 - Kết xuất Excel - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt09). |
| 6 | Xem, cập nhật đề tài | Row click | Người dùng click một dòng, click mã số đề tài hoặc click nút cập nhật ở cột `Thao tác`. Hệ thống ẩn khối bộ lọc và khối danh sách, mở [MH04 - Màn hình Đăng ký, cập nhật đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh04) ở chế độ cập nhật với thông tin của đề tài. |
| 7 | Xóa đề tài | Icon button | Người dùng click nút xóa ở cột `Thao tác`. Hệ thống xử lý theo [Quy tắc chung số 10 - Xóa bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt10). |
| 8 | Phân trang | Pagination | Giống chức năng `Phân trang` của [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01). |

---

<a id="thnc-mh04"></a>
#### 4.3.2.34.5. MH04 - Màn hình Đăng ký, cập nhật đề tài nghiên cứu khoa học

##### 4.3.2.34.5.1. Màn hình

![MH04 - Màn hình Đăng ký đề tài nghiên cứu khoa học](images/THNC_MH04_Dang_ky_de_tai_NCKH.png)

*Ảnh minh họa chế độ đăng ký đề tài mới, bảng mốc có sẵn 02 dòng.*

![MH04 - Màn hình Cập nhật tiến độ, kết quả nghiệm thu đề tài nghiên cứu khoa học](images/THNC_MH04_Cap_nhat_tien_do_ket_qua_NCKH.png)

*Ảnh minh họa chế độ cập nhật một đề tài đã nghiệm thu, có khối tiến độ và khối kết quả nghiệm thu.*

<a id="thnc-mh04-mo-ta"></a>
##### 4.3.2.34.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề khung | String(255) | - | Theo chế độ | Control UI: Heading text.<br>- Vị trí: đầu khung, thay chỗ khối bộ lọc và khối danh sách của [MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh03). Bên phải có nút `Đóng`.<br>- Thêm mới: `Đăng ký đề tài nghiên cứu khoa học`. Cập nhật: `Quản lý đề tài: <Mã số đề tài>`. |
| **I. Khối Thông tin đề tài nghiên cứu** | - | - | - | Control UI: Section.<br>- Hiển thị ở cả hai chế độ. Các trường xếp trên lưới 03 cột. |
| Mã số đề tài | String(50) | Có | Hệ thống tự sinh | Control UI: Input text.<br>- Thêm mới: Hệ thống điền sẵn mã theo [Quy tắc chung số 2 - Mã bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt02), người dùng được sửa. Placeholder: `Nhập hoặc để tự sinh...`.<br>- Cập nhật: Read-only. |
| Tên đề tài NCKH | String(500) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Nhập tên đề tài nghiên cứu khoa học...`. |
| Cấp quản lý đề tài | Enum(String(50)) | Có | `Cấp Bộ` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>Gồm:<br>+ `Cấp Bộ`<br>+ `Cấp Cục`<br>+ `Cấp Cơ sở` |
| Chủ nhiệm đề tài | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Nhập tên cán bộ phụ trách...`.<br>- Là `Cán bộ phụ trách` của việc khi lên báo cáo. |
| Đơn vị / Phòng ban chủ trì | Enum(String(255)) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>- Placeholder: `-- Chọn đơn vị --`.<br>- Gồm các phòng, đơn vị thuộc đơn vị của người dùng, lấy theo cơ cấu tổ chức, ví dụ `Phòng Nghiệp vụ 1`, `Phòng Nghiệp vụ 2`, `Văn phòng Cục`. |
| Thành viên ban nghiên cứu | String(500) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Họ tên các thành viên phối hợp...`. |
| Thời gian nghiên cứu dự kiến - Bắt đầu | Date | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Datepicker.<br>- Định dạng `mm/yyyy`. Nhãn chung `Thời gian nghiên cứu dự kiến` cho hai ô. Placeholder: `Tháng/Năm bắt đầu`. |
| Thời gian nghiên cứu dự kiến - Kết thúc | Date | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Datepicker.<br>- Định dạng `mm/yyyy`. Placeholder: `Tháng/Năm kết thúc`.<br>- Không được trước tháng bắt đầu. |
| Tổng thời gian thực hiện (Số tháng) | Integer(3) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input number.<br>- Placeholder: `Ví dụ: 12`. Phải lớn hơn 0. |
| Thời điểm bắt đầu & kết thúc cụ thể - Từ ngày | Date | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Datepicker.<br>- Nhãn chung `Thời điểm bắt đầu & kết thúc cụ thể` cho hai ô. Placeholder: `Từ ngày`.<br>- Là `Ngày bắt đầu` của việc theo [Quy tắc chung số 5 - Dữ liệu cho Báo cáo kết quả công tác - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt05). |
| Thời điểm bắt đầu & kết thúc cụ thể - Đến ngày | Date | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Datepicker.<br>- Placeholder: `Đến ngày`. Không được trước `Từ ngày`.<br>- Là `Hạn hoàn thành` của việc theo [Quy tắc chung số 5 - Dữ liệu cho Báo cáo kết quả công tác - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt05). |
| Mục tiêu nghiên cứu | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Placeholder: `Mô tả mục tiêu nghiên cứu đề tài...`. |
| Phạm vi & Đối tượng nghiên cứu | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea. |
| Nội dung nghiên cứu chi tiết | Text(4000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea. |
| Phương pháp nghiên cứu | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea. |
| Kết quả nghiên cứu dự kiến | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea.<br>- Placeholder: `Sản phẩm nghiên cứu khoa học dự kiến...`. |
| **I.1. Bảng Kế hoạch triển khai theo mốc (Milestones)** | List(Object) | Có | 02 dòng (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Data grid.<br>- Tiêu đề bảng `Kế hoạch triển khai theo mốc (Milestones)`, bên phải có nút `Thêm mốc`.<br>- Phải có ít nhất 01 mốc.<br>- Thêm mới: có sẵn 02 dòng với nội dung `Nghiên cứu cơ sở lý luận` và `Thu thập số liệu thực tiễn`, ngày để trống. |
| Mốc | String(20) | - | Hệ thống tự sinh | Control UI: Label.<br>- `Mốc <n>`, đánh số lại theo thứ tự dòng khi thêm hoặc xóa dòng. |
| Nội dung công việc dự kiến | String(500) | Có | Trống | Control UI: Input text. |
| Từ ngày (mốc) | Date | Có | Trống | Control UI: Datepicker. |
| Đến ngày (mốc) | Date | Có | Trống | Control UI: Datepicker.<br>- Không được trước `Từ ngày` của cùng mốc. |
| Thao tác (mốc) | - | - | - | Control UI: Icon button.<br>- Nút xóa dòng mốc, biểu tượng thùng rác. |
| Tổng kinh phí dự kiến (VNĐ) | Decimal(18,0) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input currency.<br>- Placeholder: `Ví dụ: 100000000`. Theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). |
| Nguồn kinh phí | Enum(String(100)) | Không | `Ngân sách nhà nước` (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>Gồm:<br>+ `Ngân sách nhà nước`<br>+ `Quỹ phát triển KHCN`<br>+ `Nguồn tài trợ/Vốn tự có` |
| Chi tiết các khoản chi sơ bộ | Text(2000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea. |
| Tài liệu đính kèm kế hoạch (Thuyết minh đề tài, quyết định giao đề tài) | List(File) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Upload file.<br>- Vùng tải có dòng `Tải lên thuyết minh đề tài đã ký duyệt, quyết định giao đề tài (.pdf, .docx)`.<br>- Định dạng `.pdf`, `.docx`, `.xlsx`; tối đa 20MB mỗi tệp; nhiều tệp. Theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08). |
| **II. Khối Tiến độ & Mốc thực hiện thực tế** | - | - | - | Control UI: Section.<br>- Chỉ hiển thị ở chế độ cập nhật. |
| Bảng tiến độ theo mốc | List(Object) | - | Theo bản ghi | Control UI: Data grid.<br>- Mỗi mốc của bảng I.1 là một dòng, cùng thứ tự. Mốc mới thêm ở bảng I.1 xuất hiện ở bảng này với tình trạng `Chưa thực hiện`. |
| Mốc, Nội dung công việc dự kiến | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Lấy từ bảng I.1. |
| Bắt đầu thực tế | Date | Không | Theo bản ghi | Control UI: Datepicker. |
| Kết thúc thực tế | Date | Không | Theo bản ghi | Control UI: Datepicker.<br>- Không được trước `Bắt đầu thực tế` của cùng mốc. |
| Tình trạng mốc | Enum(String(50)) | Có | `Chưa thực hiện` | Control UI: Combobox.<br>Gồm:<br>+ `Chưa thực hiện`<br>+ `Đang triển khai`<br>+ `Đã hoàn thành`<br>+ `Trễ hạn` |
| Ghi chú công việc đã làm | Text(1000) | Tùy điều kiện | Theo bản ghi | Control UI: Textarea.<br>- Bắt buộc khi: `Tình trạng thực hiện tổng thể` là `Chậm tiến độ` hoặc `Tạm dừng` và `Tình trạng mốc` của dòng là `Đang triển khai`. |
| Tỷ lệ hoàn thành tổng thể đề tài (%) | Integer(3) | Có | Theo bản ghi | Control UI: Input number.<br>- Hiển thị dạng thanh trượt từ 0 đến 100, bên phải là số phần trăm in đậm.<br>- Khi người dùng kéo tới 100 và tình trạng tổng thể đang là `Đang thực hiện`, `Chậm tiến độ` hoặc `Tạm dừng`, Hệ thống tự chọn `Đã hoàn thành tiến độ - Chờ nghiệm thu`. |
| Tình trạng thực hiện tổng thể | Enum(String(100)) | Có | Theo bản ghi | Control UI: Combobox.<br>Gồm:<br>+ `Đang thực hiện`<br>+ `Đã hoàn thành tiến độ - Chờ nghiệm thu`<br>+ `Chậm tiến độ`<br>+ `Tạm dừng`<br>- Ý nghĩa theo [Quy tắc chung số 4 - Tình trạng thực hiện của đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt04). Chọn `Đã hoàn thành tiến độ - Chờ nghiệm thu` thì Hệ thống đặt tỷ lệ hoàn thành là 100 và hiển thị khối III.<br>- Khi đề tài ở `Đã nghiệm thu/Kết thúc`, trường hiển thị giá trị này ở trạng thái Disabled. |
| Báo cáo tiến độ định kỳ | List(File) | Không | Theo bản ghi | Control UI: Upload file.<br>- Vùng tải có dòng `Tải lên các báo cáo tiến độ định kỳ (Max 25MB/file)`.<br>- Định dạng `.pdf`, `.docx`, `.xlsx`; tối đa 25MB mỗi tệp; nhiều tệp. Theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08). |
| **III. Khối Kết quả nghiệm thu đề tài nghiên cứu** | - | - | - | Control UI: Section.<br>- Chỉ hiển thị ở chế độ cập nhật và khi tình trạng tổng thể là `Đã hoàn thành tiến độ - Chờ nghiệm thu` hoặc `Đã nghiệm thu/Kết thúc`. Các trường của khối là kết quả của UC244. |
| Ngày nghiệm thu chính thức | Date | Tùy điều kiện | Theo bản ghi | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`. Không được sau ngày hiện tại.<br>- Bắt buộc khi: `Kết quả xếp loại/Đánh giá` có giá trị.<br>- Là `Ngày hoàn thành` của việc theo [Quy tắc chung số 5 - Dữ liệu cho Báo cáo kết quả công tác - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt05). |
| Kết quả xếp loại/Đánh giá | Enum(String(50)) | Tùy điều kiện | Theo bản ghi | Control UI: Combobox.<br>- Placeholder: `-- Chọn xếp loại --`.<br>Gồm:<br>+ `Xuất sắc`<br>+ `Khá`<br>+ `Trung bình`<br>+ `Không đạt`<br>- Bắt buộc khi: đã nhập một trong các trường khác của khối III, hoặc đề tài đang ở `Đã nghiệm thu/Kết thúc`. |
| Kinh phí quyết toán thực tế (VNĐ) | Decimal(18,0) | Không | Theo bản ghi | Control UI: Input currency.<br>- Placeholder: `Ví dụ: 95000000`. Theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). |
| Thành viên Hội đồng nghiệm thu | Text(2000) | Tùy điều kiện | Theo bản ghi | Control UI: Textarea.<br>- Bắt buộc khi: `Kết quả xếp loại/Đánh giá` có giá trị. |
| Số quyết định công nhận | String(50) | Tùy điều kiện | Theo bản ghi | Control UI: Input text.<br>- Placeholder: `Ví dụ: QĐ-124/BTP`.<br>- Bắt buộc khi: `Kết quả xếp loại/Đánh giá` là `Xuất sắc`, `Khá` hoặc `Trung bình`. |
| Ngày ký quyết định | Date | Tùy điều kiện | Theo bản ghi | Control UI: Datepicker.<br>- Không được sau ngày hiện tại.<br>- Bắt buộc khi: `Kết quả xếp loại/Đánh giá` là `Xuất sắc`, `Khá` hoặc `Trung bình`. |
| Cơ quan ban hành | String(255) | Không | `Bộ Tư pháp` | Control UI: Input text.<br>- Cơ quan ban hành quyết định công nhận kết quả. |
| Báo cáo tổng hợp toàn văn đề tài | List(File) | Tùy điều kiện | Theo bản ghi | Control UI: Upload file.<br>- Vùng tải có dòng `Tải lên file báo cáo toàn văn (.pdf)`.<br>- Định dạng `.pdf`; tối đa 25MB mỗi tệp. Theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08).<br>- Bắt buộc khi: `Kết quả xếp loại/Đánh giá` là `Xuất sắc`, `Khá` hoặc `Trung bình`. Phải có ít nhất 01 tệp. |
| Kỷ yếu / Biên bản họp nghiệm thu | List(File) | Tùy điều kiện | Theo bản ghi | Control UI: Upload file.<br>- Vùng tải có dòng `Tải lên file kỷ yếu/biên bản họp hội đồng`.<br>- Định dạng `.pdf`, `.docx`, `.xlsx`; tối đa 25MB mỗi tệp. Theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08).<br>- Bắt buộc khi: `Kết quả xếp loại/Đánh giá` là `Không đạt`. Phải có ít nhất 01 tệp. |
| **IV. Thanh nút chức năng** | - | - | - | Control UI: Thanh nút.<br>- Vị trí: cuối khung, cố định ở cạnh dưới màn hình khi cuộn, các nút căn phải.<br>- Thêm mới: `Hủy bỏ`, `Cập nhật`. Cập nhật: `Kết xuất tiến độ nghiên cứu`, `Hủy bỏ`, `Xóa kết quả nghiệm thu` (chỉ khi đề tài ở `Đã nghiệm thu/Kết thúc`), `Cập nhật`. |

<a id="thnc-mh04-chuc-nang"></a>
##### 4.3.2.34.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình thêm mới | Hệ thống | Mở từ nút `Đăng ký đề tài mới` của [MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh03). Hệ thống điền sẵn `Mã số đề tài` theo [Quy tắc chung số 2 - Mã bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt02), đặt `Cấp quản lý đề tài` là `Cấp Bộ`, `Nguồn kinh phí` là `Ngân sách nhà nước`, tạo sẵn 02 dòng mốc, ẩn khối II, khối III và các nút chỉ có ở chế độ cập nhật. |
| 2 | Mở màn hình cập nhật | Hệ thống | Mở từ dòng của [MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh03). Hệ thống hiển thị thông tin đã lưu của đề tài, kèm các tệp đã đính kèm, bảng mốc, khối II và nút `Kết xuất tiến độ nghiên cứu`. Khối III hiển thị theo điều kiện của khối. Đây là cách người dùng xem lại đề tài đã tạo (UC242). |
| 3 | Thêm mốc | Button | Nút viền nhỏ, có biểu tượng dấu cộng. Hệ thống thêm 01 dòng trống vào cuối bảng mốc và đánh số `Mốc <n>`. Ở chế độ cập nhật, bảng tiến độ của khối II có thêm dòng tương ứng. |
| 4 | Xóa mốc | Icon button | Người dùng click nút xóa ở cột `Thao tác` của một dòng mốc. Hệ thống bỏ dòng đó khỏi bảng mốc và bảng tiến độ, rồi đánh số lại các mốc. Thay đổi chỉ được lưu khi người dùng click `Cập nhật`. |
| 5 | Kéo tỷ lệ hoàn thành | Input number | Khi người dùng kéo thanh `Tỷ lệ hoàn thành tổng thể đề tài (%)`, Hệ thống cập nhật số phần trăm bên phải. Kéo tới 100 thì Hệ thống đổi tình trạng tổng thể như mô tả của trường. |
| 6 | Đổi tình trạng tổng thể | Combobox | Khi người dùng đổi `Tình trạng thực hiện tổng thể`, Hệ thống hiển thị khối III nếu giá trị mới là `Đã hoàn thành tiến độ - Chờ nghiệm thu`, ẩn khối III nếu là giá trị khác. |
| 7 | Tải tệp, xem tệp, xóa tệp | Upload file | Người dùng thao tác trên các trường Upload file của màn hình. Hệ thống xử lý theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08). |
| 8 | Cập nhật | Button | Nút chính, có biểu tượng dấu tích. Hệ thống kiểm tra theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07).<br>**TH1 - Bỏ trống trường bắt buộc:** một trong các trường bắt buộc của khối I để trống, gồm `Mã số đề tài`, `Tên đề tài NCKH`, `Cấp quản lý đề tài`, `Chủ nhiệm đề tài`, `Đơn vị / Phòng ban chủ trì`, hai ô `Thời gian nghiên cứu dự kiến`, `Tổng thời gian thực hiện (Số tháng)`, hai ô `Thời điểm bắt đầu & kết thúc cụ thể`. Hoặc một ô của dòng mốc để trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô trống.<br>**TH2 - Dữ liệu sai định dạng:** ô ngày, ô tháng hoặc ô tiền sai định dạng theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). Hệ thống hiển thị thông điệp lỗi dạng Inline dưới ô đó.<br>**TH3 - Khoảng ngày không hợp lệ:** ngày hoặc tháng bắt đầu sau ngày hoặc tháng kết thúc của cùng cặp (thời gian nghiên cứu dự kiến, thời điểm cụ thể, mốc kế hoạch, mốc thực tế). Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô bắt đầu, theo [BR-VAL-007].<br>**TH4 - Không có mốc:** bảng mốc không còn dòng nào. Hệ thống hiển thị `"Đề tài nghiên cứu phải có ít nhất 1 mốc tiến độ thực hiện!"` dạng Toast.<br>**TH5 - Mã trùng:** `Mã số đề tài` trùng mã đề tài đã có. Hệ thống hiển thị [MSG-ERR-VAL-009] dạng Inline dưới trường, theo [BR-VAL-009].<br>**TH6 - Số tháng không hợp lệ:** `Tổng thời gian thực hiện (Số tháng)` bằng 0. Hệ thống hiển thị [MSG-ERR-VAL-012] dạng Inline dưới trường.<br>**TH7 - Thiếu ghi chú mốc khi chậm, tạm dừng:** tình trạng tổng thể là `Chậm tiến độ` hoặc `Tạm dừng`, có mốc ở `Đang triển khai` mà `Ghi chú công việc đã làm` trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô ghi chú của mốc đó.<br>**TH8 - Thiếu thông tin nghiệm thu:** khối III đang hiển thị, `Kết quả xếp loại/Đánh giá` có giá trị mà một trường bắt buộc theo điều kiện của khối III còn trống hoặc thiếu tệp. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng trường thiếu.<br>**TH9 - Ngày sau ngày hiện tại:** `Ngày nghiệm thu chính thức` hoặc `Ngày ký quyết định` sau ngày hiện tại. Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới ô đó.<br>**TH Hợp lệ - Thêm mới:** Hệ thống lưu đề tài với tình trạng `Đang thực hiện`, tỷ lệ hoàn thành 0%, đơn vị của bản ghi theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt01), rồi hiển thị `"Đăng ký đề tài khoa học mới thành công."` dạng Toast và trở về [MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh03) theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07).<br>**TH Hợp lệ - Cập nhật:** Hệ thống lưu thông tin đề tài, bảng mốc, tiến độ thực tế và kết quả nghiệm thu. Khi đề tài đang ở `Đã hoàn thành tiến độ - Chờ nghiệm thu` và `Kết quả xếp loại/Đánh giá` có giá trị, Hệ thống chuyển đề tài sang `Đã nghiệm thu/Kết thúc` theo [Quy tắc chung số 4 - Tình trạng thực hiện của đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt04). Hệ thống hiển thị `"Cập nhật thông tin tiến độ và nghiệm thu đề tài NCKH thành công."` dạng Toast và trở về [MH03 - Màn hình Danh sách đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh03). |
| 9 | Kết xuất tiến độ nghiên cứu | Button | Nút viền, có biểu tượng tệp Excel. Chỉ có ở chế độ cập nhật. Hệ thống tạo tệp Excel tiến độ của đề tài theo [Quy tắc chung số 9 - Kết xuất Excel - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt09), gồm bảng mốc kế hoạch và mốc thực tế. Đây là chức năng kết xuất tiến độ ra tệp của UC243. |
| 10 | Xóa kết quả nghiệm thu | Button | Nút phụ, có biểu tượng thùng rác. Chỉ hiển thị khi đề tài đang ở `Đã nghiệm thu/Kết thúc` và người dùng có quyền `Xóa kết quả nghiệm thu`. Hệ thống mở [MH05 - Popup Xác nhận xóa kết quả nghiệm thu - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh05). |
| 11 | Hủy bỏ | Button | Nút phụ. Hệ thống đóng màn hình mà không lưu theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). |
| 12 | Đóng | Button | Nút ở góc phải tiêu đề khung, có biểu tượng dấu nhân. Giống chức năng `Hủy bỏ`. |

---

<a id="thnc-mh05"></a>
#### 4.3.2.34.6. MH05 - Popup Xác nhận xóa kết quả nghiệm thu

##### 4.3.2.34.6.1. Màn hình

![MH05 - Popup Xác nhận xóa kết quả nghiệm thu](images/THNC_MH05_Xoa_ket_qua_nghiem_thu.png)

*Ảnh minh họa Popup mở trên màn hình cập nhật đề tài đã nghiệm thu.*

<a id="thnc-mh05-mo-ta"></a>
##### 4.3.2.34.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Popup | String(100) | - | `Xác nhận xóa kết quả nghiệm thu` | Control UI: Popup.<br>- Chữ đỏ, có biểu tượng cảnh báo. Popup căn giữa màn hình, nền trang phía sau tối đi. |
| Lời dẫn | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Nội dung: `Hành động này sẽ thực hiện Xóa logic (Soft Delete) kết quả nghiệm thu đề tài khoa học và trả trạng thái đề tài về "Đã hoàn thành tiến độ - Chờ nghiệm thu". Hành động này yêu cầu quyền quản trị cấp cao.` |
| Lý do xóa kết quả | Text(500) | Có | Trống | Control UI: Textarea.<br>- Placeholder: `Vui lòng nhập lý do xóa kết quả (tối thiểu 10 ký tự)...`.<br>- Tối thiểu 10 ký tự, không tính khoảng trắng ở đầu và cuối. |
| Mật khẩu xác nhận quản trị | String(100) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mật khẩu tài khoản...`.<br>- Ký tự nhập vào được che. Là mật khẩu của tài khoản đang đăng nhập. |
| Thanh nút | - | - | - | Control UI: Thanh nút.<br>- Căn phải: `Hủy bỏ`, `Xác nhận xóa` (nút nền đỏ, có biểu tượng thùng rác). |

<a id="thnc-mh05-chuc-nang"></a>
##### 4.3.2.34.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Xác nhận xóa | Button | **TH1 - Bỏ trống trường bắt buộc:** `Lý do xóa kết quả` hoặc `Mật khẩu xác nhận quản trị` để trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới trường trống.<br>**TH2 - Lý do quá ngắn:** `Lý do xóa kết quả` có dưới 10 ký tự. Hệ thống hiển thị `"Lý do xóa bắt buộc phải nhập và dài từ 10 ký tự trở lên!"` dạng Inline dưới trường.<br>**TH3 - Mật khẩu không đúng:** mật khẩu không khớp mật khẩu của tài khoản đang đăng nhập. Hệ thống hiển thị `"Mật khẩu xác nhận không đúng."` dạng Inline dưới trường, xóa ô mật khẩu.<br>**TH Hợp lệ:** Hệ thống xóa logic kết quả nghiệm thu của đề tài, gồm mọi trường và tệp của khối III tại [MH04 - Màn hình Đăng ký, cập nhật đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh04), ghi nhận lý do, người xóa và thời điểm xóa. Hệ thống chuyển đề tài về `Đã hoàn thành tiến độ - Chờ nghiệm thu`, đặt tỷ lệ hoàn thành 100, đóng Popup, cập nhật [MH04 - Màn hình Đăng ký, cập nhật đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh04) và hiển thị `"Đã xóa logic (Soft Delete) kết quả nghiệm thu thành công. Đề tài quay về Chờ nghiệm thu."` dạng Toast. Khi lên báo cáo, đề tài không còn `Ngày hoàn thành`. |
| 2 | Hủy bỏ | Button | Hệ thống đóng Popup, xóa các giá trị đã nhập trong Popup và không thay đổi đề tài. |

---

<a id="thnc-mh06"></a>
#### 4.3.2.34.7. MH06 - Màn hình Danh sách nội dung khác liên quan

##### 4.3.2.34.7.1. Màn hình

![MH06 - Màn hình Danh sách nội dung khác liên quan](images/THNC_MH06_Danh_sach_noi_dung_khac.png)

*Ảnh minh họa tab `Nội dung khác liên quan`, danh sách có 12 nội dung.*

<a id="thnc-mh06-mo-ta"></a>
##### 4.3.2.34.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình và thanh tab | - | - | - | Control UI: Page Header.<br>- Giống tiêu đề màn hình và thanh tab của [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01). Tab `Nội dung khác liên quan` đang được chọn. |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Tiêu đề khối: `Bộ lọc tìm kiếm`. Các trường xếp trên một hàng của lưới 04 cột rộng bằng nhau: `Từ khóa (Tiêu đề/Mô tả)`, `Phân loại nội dung`, `Từ ngày`, `Đến ngày`. Hàng nút `Xóa bộ lọc`, `Tìm kiếm` ở dưới cùng bên phải. |
| Từ khóa (Tiêu đề/Mô tả) | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập từ khóa tìm kiếm...`.<br>- Tìm gần đúng trong `Tiêu đề nội dung/Sự kiện` và `Nội dung mô tả chi tiết` theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| Phân loại nội dung | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Văn bản hướng dẫn đột xuất`<br>+ `Khảo sát thực địa`<br>+ `Tài liệu tham khảo nước ngoài`<br>+ `Khác` |
| Từ ngày | Date | Không | Ngày hiện tại lùi 02 tháng | Control UI: Datepicker.<br>- Ô có nhãn riêng `Từ ngày`, dùng để lọc theo `Ngày phát sinh/Cập nhật` của nội dung. Theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07).<br>- So với `Ngày phát sinh/Cập nhật` của nội dung: lấy nội dung có ngày không trước `Từ ngày`. |
| Đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Lấy nội dung có `Ngày phát sinh/Cập nhật` không sau `Đến ngày`. |
| **II. Khối Danh sách nội dung** | - | - | - | Control UI: Section.<br>- Tiêu đề khối: `Danh sách nội dung khác liên quan`.<br>- Hàng nút trên lưới, bên phải: `Thêm mới nội dung khác`. |
| Lưới danh sách nội dung | Data grid | - | - | Control UI: Data grid.<br>- Mỗi dòng là một nội dung thuộc phạm vi dữ liệu theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt01).<br>- Sắp xếp theo `Mã nội dung` tăng dần theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06).<br>- Không có dữ liệu: lưới hiển thị `Không tìm thấy nội dung liên quan nào.` theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |
| STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn giữa. |
| Mã nội dung | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Chữ xanh đậm. Click thì mở [MH07 - Màn hình Thêm mới, cập nhật nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh07) ở chế độ cập nhật. |
| Tiêu đề nội dung/sự kiện | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên dài hơn 70 ký tự thì hiển thị 70 ký tự đầu kèm `...`; rê chuột hiện Tooltip tiêu đề đầy đủ. |
| Phân loại | Enum(String(100)) | - | Theo bản ghi | Control UI: Badge.<br>- Giá trị `Phân loại nội dung`, nền xám nhạt. |
| Ngày phát sinh | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`, căn giữa. |
| Tài liệu | List(File) | - | Theo bản ghi | Control UI: Icon button.<br>- Mỗi tệp đính kèm là một biểu tượng kẹp giấy, Tooltip `Xem <tên tệp>`. Nội dung không có tệp thì hiển thị `-`. |
| Người nhập | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ tên tài khoản đã tạo nội dung. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Cột cố định ở cuối bảng, bên phải, rộng vừa đủ để hiện mọi nút trên một dòng; không gom nút vào nút xem thêm. Bảng nhiều cột thì có thanh cuộn ngang ở dưới; khi người dùng kéo sang các cột khác, cột `Thao tác` vẫn đứng yên.<br>Gồm:<br>+ Nút cập nhật, biểu tượng bút và ô vuông, Tooltip `Sửa thông tin`.<br>+ Nút xóa, biểu tượng thùng rác, Tooltip `Xóa`. |
| Thanh phân trang | - | - | 10 | Control UI: Pagination.<br>- Theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06). |

<a id="thnc-mh06-chuc-nang"></a>
##### 4.3.2.34.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở tab | Tab | Khi người dùng click tab `Nội dung khác liên quan`, Hệ thống đặt bộ lọc theo giá trị mặc định và hiển thị danh sách như TH Hợp lệ của chức năng `Tìm kiếm`. |
| 2 | Tìm kiếm | Button | Nút chính, có biểu tượng kính lúp.<br>**TH1 - Dữ liệu sai định dạng:** ô ngày sai định dạng theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). Hệ thống hiển thị thông điệp lỗi dạng Inline dưới ô đó, không cập nhật danh sách.<br>**TH2 - Khoảng ngày không hợp lệ:** `Từ ngày` sau `Đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày`, theo [BR-VAL-007], không cập nhật danh sách.<br>**TH3 - Không có dữ liệu trả về:** Hệ thống hiển thị lưới rỗng với dòng `Không tìm thấy nội dung liên quan nào.` và ẩn thanh phân trang.<br>**TH Hợp lệ:** Hệ thống lọc danh sách theo các trường của khối bộ lọc theo [Quy tắc chung số 6 - Tìm kiếm và danh sách - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt06), hiển thị trang 1. |
| 3 | Đổi ngày lọc | Datepicker | Khi người dùng chọn ngày trên lịch hoặc gõ xong một ngày hợp lệ ở ô `Từ ngày` hoặc `Đến ngày`, Hệ thống tự cập nhật danh sách như chức năng `Tìm kiếm`, không cần click nút. |
| 4 | Xóa bộ lọc | Button | Nút phụ. Hệ thống đặt lại mọi trường của khối bộ lọc về giá trị mặc định, bỏ lỗi Inline của các ô ngày, hiển thị danh sách như TH Hợp lệ của `Tìm kiếm` và hiển thị `"Đã thiết lập lại bộ lọc nội dung khác."` dạng Toast. |
| 5 | Thêm mới nội dung khác | Button | Nút chính, có biểu tượng dấu cộng. Hệ thống ẩn khối bộ lọc và khối danh sách, mở [MH07 - Màn hình Thêm mới, cập nhật nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh07) ở chế độ thêm mới. |
| 6 | Xem tài liệu | Icon button | Người dùng click biểu tượng kẹp giấy ở cột `Tài liệu`. Hệ thống mở [MH08 - Popup Xem trước tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh08) với tệp tương ứng. |
| 7 | Xem, cập nhật nội dung | Row click | Người dùng click một dòng, click mã nội dung hoặc click nút cập nhật ở cột `Thao tác`. Hệ thống ẩn khối bộ lọc và khối danh sách, mở [MH07 - Màn hình Thêm mới, cập nhật nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh07) ở chế độ cập nhật. |
| 8 | Xóa nội dung | Icon button | Người dùng click nút xóa ở cột `Thao tác`. Hệ thống xử lý theo [Quy tắc chung số 10 - Xóa bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt10). |
| 9 | Phân trang | Pagination | Giống chức năng `Phân trang` của [MH01 - Màn hình Danh sách kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh01). |

---

<a id="thnc-mh07"></a>
#### 4.3.2.34.8. MH07 - Màn hình Thêm mới, cập nhật nội dung khác liên quan

##### 4.3.2.34.8.1. Màn hình

![MH07 - Màn hình Thêm mới, cập nhật nội dung khác liên quan](images/THNC_MH07_Cap_nhat_noi_dung_khac.png)

*Ảnh minh họa chế độ cập nhật một nội dung có 01 tệp đính kèm.*

<a id="thnc-mh07-mo-ta"></a>
##### 4.3.2.34.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề khung | String(255) | - | Theo chế độ | Control UI: Heading text.<br>- Vị trí: đầu khung, thay chỗ khối bộ lọc và khối danh sách của [MH06 - Màn hình Danh sách nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh06). Bên phải có nút `Đóng`.<br>- Thêm mới: `Thêm mới nội dung khác liên quan`. Cập nhật: `Cập nhật nội dung liên quan: <Mã nội dung>`. |
| **I. Khối Thông tin nội dung khác liên quan** | - | - | - | Control UI: Section. |
| Mã nội dung | String(50) | Có | Hệ thống tự sinh | Control UI: Input text.<br>- Read-only. Sinh theo [Quy tắc chung số 2 - Mã bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt02). |
| Tiêu đề nội dung/Sự kiện | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Input text.<br>- Placeholder: `Nhập tiêu đề nội dung hoặc sự kiện...`. |
| Phân loại nội dung | Enum(String(100)) | Có | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Combobox.<br>- Placeholder: `-- Chọn phân loại --`.<br>Gồm:<br>+ `Văn bản hướng dẫn đột xuất`<br>+ `Khảo sát thực địa`<br>+ `Tài liệu tham khảo nước ngoài`<br>+ `Khác` |
| Ngày phát sinh/Cập nhật | Date | Có | Ngày hiện tại (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Datepicker.<br>- Placeholder: `dd/mm/yyyy`. Không được sau ngày hiện tại. |
| Nội dung mô tả chi tiết | Text(4000) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Textarea. |
| Tài liệu liên quan đính kèm | List(File) | Không | Trống (Thêm mới), Theo bản ghi (Cập nhật) | Control UI: Upload file.<br>- Vùng tải có dòng `Tải lên tài liệu liên quan (.pdf, .docx, .xlsx, .jpg, .png; tối đa 25MB/file)`.<br>- Định dạng `.pdf`, `.docx`, `.xlsx`, `.jpg`, `.png`; tối đa 25MB mỗi tệp; nhiều tệp. Theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08). |
| Người nhập | String(255) | - | Theo tài khoản đăng nhập | Control UI: Hidden.<br>- Hệ thống ghi họ tên tài khoản tạo nội dung khi thêm mới; không đổi khi cập nhật. |
| **II. Thanh nút chức năng** | - | - | - | Control UI: Thanh nút.<br>- Vị trí: cuối khung, các nút căn phải: `Hủy bỏ`, `Lưu`. |

<a id="thnc-mh07-chuc-nang"></a>
##### 4.3.2.34.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình thêm mới | Hệ thống | Mở từ nút `Thêm mới nội dung khác` của [MH06 - Màn hình Danh sách nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh06). Hệ thống sinh `Mã nội dung` theo [Quy tắc chung số 2 - Mã bản ghi - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt02), đặt `Ngày phát sinh/Cập nhật` là ngày hiện tại, các trường khác để trống. |
| 2 | Mở màn hình cập nhật | Hệ thống | Mở từ dòng của [MH06 - Màn hình Danh sách nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh06). Hệ thống hiển thị thông tin đã lưu của nội dung, kèm các tệp đã đính kèm. |
| 3 | Tải tệp, xem tệp, xóa tệp | Upload file | Người dùng thao tác trên trường `Tài liệu liên quan đính kèm`. Hệ thống xử lý theo [Quy tắc chung số 8 - Tệp đính kèm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt08). |
| 4 | Lưu | Button | Nút chính, có biểu tượng dấu tích. Hệ thống kiểm tra theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07).<br>**TH1 - Bỏ trống trường bắt buộc:** `Tiêu đề nội dung/Sự kiện`, `Phân loại nội dung` hoặc `Ngày phát sinh/Cập nhật` để trống. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng trường trống.<br>**TH2 - Dữ liệu sai định dạng:** `Ngày phát sinh/Cập nhật` sai định dạng theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). Hệ thống hiển thị thông điệp lỗi dạng Inline dưới trường.<br>**TH3 - Ngày sau ngày hiện tại:** `Ngày phát sinh/Cập nhật` sau ngày hiện tại. Hệ thống hiển thị [MSG-ERR-VAL-008] dạng Inline dưới trường.<br>**TH Hợp lệ - Thêm mới:** Hệ thống lưu nội dung, ghi `Người nhập` theo tài khoản đăng nhập và đơn vị của bản ghi theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt01), rồi hiển thị `"Tạo mới nội dung liên quan thành công."` dạng Toast và trở về [MH06 - Màn hình Danh sách nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh06) theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07).<br>**TH Hợp lệ - Cập nhật:** Hệ thống lưu thay đổi, hiển thị `"Cập nhật nội dung liên quan thành công."` dạng Toast và trở về [MH06 - Màn hình Danh sách nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh06). |
| 5 | Hủy bỏ | Button | Nút phụ. Hệ thống đóng màn hình mà không lưu theo [Quy tắc chung số 7 - Lưu thông tin - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-qt07). |
| 6 | Đóng | Button | Nút ở góc phải tiêu đề khung, có biểu tượng dấu nhân. Giống chức năng `Hủy bỏ`. |

---

<a id="thnc-mh08"></a>
#### 4.3.2.34.9. MH08 - Popup Xem trước tệp đính kèm

##### 4.3.2.34.9.1. Màn hình

![MH08 - Popup Xem trước tệp đính kèm](images/THNC_MH08_Xem_truoc_tep.png)

*Ảnh minh họa Popup xem trước một tệp PDF mở từ màn hình cập nhật nội dung khác liên quan.*

<a id="thnc-mh08-mo-ta"></a>
##### 4.3.2.34.9.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Popup | String(255) | - | Hệ thống tự sinh | Control UI: Popup.<br>- Mẫu: `Xem trước tệp tin: <tên tệp>`. Bên phải có nút đóng biểu tượng dấu nhân. |
| Vùng xem tệp | File | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị nội dung tệp `.pdf`, `.jpg`, `.png` ngay trong Popup, có thanh cuộn.<br>- Tệp `.docx`, `.xlsx` không xem trước được: vùng xem hiển thị tên tệp và dòng `Định dạng này không hỗ trợ xem trước. Vui lòng tải tệp về để xem.`, kèm nút `Tải về`. |

<a id="thnc-mh08-chuc-nang"></a>
##### 4.3.2.34.9.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở Popup | Link | Người dùng click `Xem file` dưới một trường Upload file của [MH02 - Màn hình Thêm mới, cập nhật kế hoạch tập huấn, hội nghị, hội thảo, tọa đàm - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh02), [MH04 - Màn hình Đăng ký, cập nhật đề tài nghiên cứu khoa học - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh04), [MH07 - Màn hình Thêm mới, cập nhật nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh07), hoặc click biểu tượng kẹp giấy ở cột `Tài liệu` của [MH06 - Màn hình Danh sách nội dung khác liên quan - Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](#thnc-mh06). Hệ thống mở Popup với tệp tương ứng. |
| 2 | Tải về | Button | Chỉ hiển thị với tệp không xem trước được. Hệ thống tải tệp về máy người dùng. |
| 3 | Đóng Popup | Icon button | Người dùng click nút dấu nhân hoặc dùng phím `Esc`. Hệ thống đóng Popup, màn hình phía sau giữ nguyên dữ liệu đang nhập. |
