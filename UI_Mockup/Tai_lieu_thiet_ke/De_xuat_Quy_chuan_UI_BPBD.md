# Đề xuất Quy chuẩn giao diện chung cho phân hệ Biện pháp bảo đảm

- Trạng thái: **Bản đề xuất ngày 21/12/2026, chờ BA duyệt.** Chưa sửa mockup, skill `/tao-ui`, SRS.
- Phạm vi: Website Quản trị phân hệ Biện pháp bảo đảm (`UI_Mockup/Website_Quan_tri/02_Bien_phap_bao_dam/`), Website khách hàng (`UI_Mockup/Website_Khach_hang/`) và Mobile app. Mobile app chưa có mockup chính thức; bản dựng thử đủ 2 ứng dụng (278 màn) ở thư mục [Mobile_App](../Mobile_App/index.html), mỗi phần một tệp, bấm thử như ứng dụng để trình bày với khách hàng (mục 7.2). Bản tổng quan cũ 28 màn: [Mobile_App_tong_quan.html](Mobile_App_tong_quan.html).
- Mục đích: gom các quy tắc giao diện BA đã chốt thành một bộ dùng chung trước khi thiết kế tiếp phân hệ Biện pháp bảo đảm, và bổ sung kiến thức từ hệ thiết kế của Apple (Human Interface Guidelines, gọi tắt là HIG).

## 0. Kết luận ngắn

Quy chuẩn gồm ba lớp. Khi hai lớp mâu thuẫn, lớp trên thắng:

| Lớp | Nguồn | Dùng cho | Trạng thái |
|---|---|---|---|
| 1 | Quy tắc dự án đã chốt: skill `/tao-ui` quy tắc 1 đến 26, `kg/ui-mau/QUY_TAC_FONT_CHU.md`, `kg/ui-mau/BO_ICON_THAO_TAC.md`, `UI_Mockup/Common/UI_Standards.md` và các góp ý của BA | Mọi màn hình | Giữ nguyên |
| 2 | Ant Design v6, thư viện Dev đang dùng (`kg/ui-mau/NEN_ANT_DESIGN.md`) | Số đo trên web: chữ, ô nhập, nút, khoảng cách | Đã chốt 21/12/2026 |
| 3 | Apple HIG, đọc ngày 21/12/2026 | Nguyên tắc trải nghiệm, khả năng tiếp cận, cách viết chữ trên giao diện, hành vi của popup và nhập liệu; số đo của Mobile app bản iOS | **Mới, chờ duyệt** |

- Nội dung màn hình (trường, nhãn, giá trị danh mục, thông báo) theo SRS. Quy chuẩn này chỉ quy định cách trình bày và hành vi.
- HIG viết cho ứng dụng của Apple, không viết cho web. Vì vậy HIG không thay số đo của Ant Design trên Website Quản trị và Website khách hàng.
- Mục 5 có 15 đề xuất mới lấy từ HIG. Mục 6 có 9 điểm HIG khác quy tắc đã chốt; đề xuất giữ quy tắc dự án ở cả 9 điểm.
- Phát hiện cần xử lý sớm: nhiều màu chữ trong mockup Biện pháp bảo đảm có độ tương phản dưới mức 4,5:1 mà HIG yêu cầu (mục 5, đề xuất 1).

## 1. Vì sao bổ sung Apple HIG

- Bộ quy tắc chữ ngày 18/12/2026 đã đối chiếu Ant Design, IBM Carbon, Microsoft Fluent 2, Google Material 3 và WCAG. Bộ đó chưa đối chiếu Apple HIG.
- HIG mạnh ở phần hành vi: khi nào hỏi xác nhận, cách đặt nút trong popup, khi nào kiểm dữ liệu nhập, cách báo đang xử lý, cách viết câu thông báo. Ant Design chủ yếu cho số đo và thành phần.
- Dự án có kênh Mobile app (CLAUDE.md mục 1). [Inference] Nếu Mobile app có bản iOS thì HIG là chuẩn bắt buộc của bản đó.

## 2. Tám nguyên tắc thiết kế

Trang «Design principles» của HIG (Apple đưa lại ngày 08/6/2026) nêu 8 nguyên tắc. Bảng dưới diễn giải từng nguyên tắc và cách áp cho Biện pháp bảo đảm.

| Nguyên tắc HIG | Ý nghĩa | Áp cho Biện pháp bảo đảm |
|---|---|---|
| Purpose (Mục đích) | Mỗi phần giao diện phục vụ một việc có ý nghĩa | Màn danh sách dùng để tìm và chọn hồ sơ; màn chi tiết dùng để xem và xử lý. Không lặp cùng thông tin ở hai tab. |
| Agency (Quyền chủ động) | Người dùng làm việc theo cách của mình | Website khách hàng có bước xem lại trước khi thanh toán, có «Quay lại» ở mọi bước, sửa được trước khi nộp. |
| Responsibility (Trách nhiệm) | Hành động vì lợi ích của người dùng | Hỏi xác nhận trước thao tác không hoàn tác được (Ký số, Nộp hồ sơ, Thanh toán, Xóa đăng ký). Không điền sẵn mật khẩu. Chỉ hiện dữ liệu cá nhân cần cho việc đang làm. |
| Familiarity (Quen thuộc) | Dựa trên điều người dùng đã biết | Dùng lại thành phần đã có của Bồi thường nhà nước (quy tắc 23 của `/tao-ui`): popup Phân công, Trình ký, Ký duyệt, Tài liệu đính kèm. Cùng icon cho cùng thao tác. |
| Flexibility (Linh hoạt) | Thích ứng với nhiều bối cảnh | Phóng to trình duyệt 200% không mất nội dung. Website khách hàng dùng được trên điện thoại. Dùng được bằng bàn phím (Tab, Enter, Esc). |
| Simplicity (Đơn giản) | Rõ ràng và trực tiếp | Ít chữ. Mỗi vùng một nút chính. Mỗi ô lọc một tiêu chí. |
| Craft (Tỉ mỉ) | Chăm chút từng chi tiết | Ô cùng hàng thẳng hàng. Chỉ dùng 5 cỡ chữ. Đúng icon chuẩn. |
| Delight (Gần gũi) | Giao diện mang tính con người | Câu thông báo thân thiện, không đổ lỗi cho người dùng, nói rõ cách sửa. |

## 3. Nền số đo trên web (đã chốt, tóm tắt)

Chi tiết ở `kg/ui-mau/NEN_ANT_DESIGN.md` và `kg/ui-mau/QUY_TAC_FONT_CHU.md`.

| Nhóm | Giá trị |
|---|---|
| Font | Inter, dự phòng `"Segoe UI", Roboto, Arial, sans-serif` |
| Cỡ chữ | 12 (nhãn trạng thái, số đếm) · 14 (mọi nội dung, nhãn, nút, ghi chú, lỗi dưới ô) · 16 (tiêu đề khối, tiêu đề popup) · 20 (tiêu đề trang) · 24 (số liệu thống kê) |
| Độ đậm | 400 và 600 |
| Ô nhập, ô chọn, nút | Cao 32px; nút nhỏ 24px; nút chỉ có icon vuông 32px; bo góc 6px |
| Khoảng cách | 8, 12, 16, 24px cho trang mới |
| Màu chủ đạo | `#1E3A8A` |
| Nền trang Biện pháp bảo đảm | `#F3F4F6`, khối trắng cách mép 16 đến 20px |

## 4. Quy tắc đã chốt áp cho Biện pháp bảo đảm (giữ nguyên)

Số trong ngoặc là số quy tắc trong skill `/tao-ui`.

### 4.1. Khung trang và bố cục

- Nạp đúng bộ tệp của phân hệ Biện pháp bảo đảm. Không nạp `style_iframe.css`. Trang mẫu là `02_Bien_phap_bao_dam/kiem_tra_ho_so.html` (19).
- Thanh tiêu đề màn hình nền trắng, kiểu `.page-heading` (8).
- Thanh nút chức năng của trang chi tiết và trang nhập liệu cố định ở đáy màn hình (13).
- Tiêu đề khối không đánh số «01.», «02.». BA đã yêu cầu bỏ số ở màn Tiếp nhận hồ sơ ngày 21/12/2026.

### 4.2. Bộ lọc tìm kiếm

- Một lưới 4 cột rộng bằng nhau, mỗi hàng tối đa 4 trường. Nút `Xóa bộ lọc`, `Tìm kiếm` ở hàng riêng, căn phải (17).
- Mỗi ô một tiêu chí, không gộp nhiều tiêu chí vào một ô «Từ khóa». Placeholder dạng «Nhập [tên trường]...».
- Các ô tìm theo mã (Mã hồ sơ, Mã phiếu, Số đăng ký…) đặt liền nhau ở đầu bộ lọc.
- Ô chọn Tỉnh/Thành phố mặc định «Vui lòng lựa chọn Tỉnh/Thành phố». Ô Loại chủ thể mặc định «Công dân Việt Nam» (`UI_Standards.md` mục 1).

### 4.3. Lưới dữ liệu

- Cột «Thao tác» cố định bên phải, rộng tối thiểu 104px, các nút trên một dòng (11).
- Tiêu đề cột trên một dòng. Bảng rộng thì cuộn ngang; bảng vừa dài vừa rộng có thanh cuộn ngang nổi ở đáy (11, 16).
- Phân trang chuẩn: số dòng 10, 20, 50, 100; dòng «Hiển thị a-b trong tổng số n bản ghi».
- Cột số căn phải. Số tiền có dấu chấm phân cách hàng nghìn.
- Dòng bấm được có con trỏ bàn tay và chú thích khi rê chuột.

### 4.4. Nút và icon

- Icon theo bộ icon thao tác chuẩn: mỗi thao tác một icon, mỗi icon một nghĩa (10).
- Hai nút cạnh nhau không dùng icon cùng hình gốc. Nút kết luận tích cực ở thanh chức năng dùng nền xanh lá đặc (22).
- Nút `Nhận Excel` viền xanh dương, nút `Kết xuất Excel` viền xanh lá (18).

### 4.5. Nhập liệu

- Nhãn trường giữ nguyên chữ của SRS. Trường bắt buộc có dấu `*`.
- Thiếu trường bắt buộc: tô viền đỏ ô lỗi và hiện `[MSG-ERR-VAL-001]` «Đây là trường bắt buộc» ngay dưới ô. Không dùng thông báo nổi cho lỗi này.
- Các ô cùng hàng thẳng hàng, kể cả khi nhãn xuống dòng hoặc ô có ghi chú.
- Ô ngày dùng lịch chuẩn, định dạng dd/mm/yyyy, cho gõ tay; ô nhập liệu còn trống thì mặc định ngày hiện tại (14).
- Ô có nội dung gợi ý thì điền sẵn gợi ý vào ô, không làm khung «Gợi ý:» riêng (21).
- Trường lấy từ dữ liệu sẵn có thì hiển thị bị khóa.
- Bảng con thêm đối tượng bắt buộc (Bên bảo đảm, Bên nhận bảo đảm): khi bảng còn trống thì ẩn nút `Hủy`; từ dòng thứ hai hoặc khi sửa thì hiện nút `Hủy` (`UI_Standards.md` mục 3).

### 4.6. Popup

- Popup xác nhận: icon dấu hỏi xanh, nút `Hủy bỏ` viền xanh bên trái, `Đồng ý` nền xanh bên phải, không có dấu ×. Kiểu xóa dùng icon chấm than, tiêu đề và nút `Đồng ý` màu đỏ. Không dùng `confirm()` của trình duyệt (25).
- Popup trình ký cùng kích thước và thiết kế với popup Trình ký chuẩn của Bồi thường nhà nước (20).
- Thành phần lặp lại giữa các chức năng: tìm bản đã có, dùng lại hoặc nâng cấp bản đó (23).

### 4.7. Thông báo và chờ xử lý

- Thông báo cố định dùng khối Alert màu theo nghĩa: cam cho sắp đến hạn, đỏ cho quá hạn hoặc bị trả lại. Khối có nút Thu gọn, Mở rộng chỉ có icon (9).
- Kết quả thao tác hiện bằng thông báo nổi với đúng chữ của mã MSG trong SRS.
- Thao tác xử lý lâu hiện màn chờ, có dòng đếm tiến độ và thanh tiến độ, khóa thao tác tới khi xong (15).

### 4.8. Tài liệu đính kèm

- Tên khối là «Tài liệu đính kèm», tiêu đề có icon kẹp giấy, đồng nhất với Bồi thường nhà nước.
- Bảng gồm STT, Tên tài liệu, File đính kèm, Thao tác; nút «+ Thêm tài liệu».
- Dòng tài liệu cố định và bắt buộc ghi nhãn chữ «Bắt buộc», không dùng dấu `*`.

## 5. Đề xuất mới lấy từ Apple HIG (chờ duyệt)

| STT | Đề xuất | Căn cứ HIG | Hiện trạng mockup Biện pháp bảo đảm |
|---|---|---|---|
| 1 | Chữ thường (tới 17pt) có độ tương phản tối thiểu 4,5:1 với nền; chữ lớn hoặc chữ đậm tối thiểu 3:1. Đổi màu chữ dưới ngưỡng sang màu đạt: chữ phụ `#64748B` (4,76:1 trên nền trắng), lỗi `#DC2626` (4,83:1), xanh lá `#047857` (5,48:1), cam `#B45309` (5,02:1). Chữ phụ đặt trên nền xám `#F3F4F6` dùng `#475569` (6,89:1). | Accessibility | Đếm khai báo màu chữ trong mockup Biện pháp bảo đảm và Website khách hàng: `#94A3B8` (2,56:1) 137 lần ở 58 tệp, `#EF4444` (3,76:1) 92 lần, `#10B981` (2,54:1) 61 lần, `#F59E0B` (2,15:1) 33 lần. [Inference] Một phần trong số này là icon hoặc chữ trên nền màu, cần đo lại trên trình duyệt. |
| 2 | Không truyền nghĩa chỉ bằng màu. Nhãn trạng thái luôn có chữ; ô lỗi có câu lỗi, không chỉ viền đỏ; biểu đồ có nhãn số hoặc ký hiệu kèm màu. | Accessibility, Color, Charts | Nhãn trạng thái và ô lỗi đã đạt. Biểu đồ báo cáo chưa kiểm. |
| 3 | Mỗi vùng (thanh nút, popup) tối đa 1 đến 2 nút nền đặc. Các nút khác dùng kiểu viền. | Buttons | [Unverified] Chưa đếm. |
| 4 | Nút của thao tác xóa hoặc hủy không được là nút mặc định khi bấm Enter. Popup xác nhận xóa đặt tiêu điểm ở nút `Hủy bỏ`. | Buttons, Alerts | [Unverified] Chưa kiểm. |
| 5 | Nhãn nút là động từ chỉ hành động. Một khái niệm dùng một từ: bước tiếp theo luôn là «Tiếp tục», quay về bước trước luôn là «Quay lại». | Writing | «Tiếp tục» 36 lần, không có «Tiếp theo». «Quay lại» 66 lần, còn 1 chỗ «Trở lại». |
| 6 | Câu lỗi đặt gần chỗ lỗi, không đổ lỗi cho người dùng, nói rõ cách sửa. Không dùng câu chung chung như «Có lỗi xảy ra». Áp cho mã MSG mới; `[MSG-ERR-VAL-001]` giữ nguyên. | Writing, Alerts | Còn 1 chỗ «Có lỗi xảy ra». |
| 7 | Kiểm định dạng ngay khi người dùng rời ô (thư điện tử, số điện thoại, số giấy tờ, số tiền). Kiểm trường bắt buộc khi bấm nút lưu hoặc «Tiếp tục». | Text fields, Entering data | [Unverified] Chưa kiểm từng màn. |
| 8 | Ưu tiên cho chọn thay vì gõ. Nhóm Radio từ 2 đến 5 lựa chọn; nhiều hơn 5 lựa chọn thì dùng Combobox. Segmented control tối đa 5 lựa chọn. | Toggles, Pickers, Segmented controls | [Unverified] Chưa kiểm. |
| 9 | Một lựa chọn bật hoặc tắt trong biểu mẫu dùng Checkbox. Toggle chỉ dùng cho thiết lập có hiệu lực ngay (ví dụ bật, tắt một cấu hình trong danh sách). | Toggles | Chưa thấy Toggle trong mockup Biện pháp bảo đảm. |
| 10 | Popup nhập liệu đã có dữ liệu chưa lưu: khi bấm `Hủy bỏ` hoặc đóng popup, hỏi trước khi bỏ dữ liệu. Mỗi lúc chỉ mở một popup. Tiêu đề popup nêu rõ việc đang làm. | Modality, Sheets | Chưa có quy tắc. |
| 11 | Biết khối lượng việc thì dùng thanh tiến độ có số; không biết thì dùng vòng quay. Câu chờ nêu việc cụ thể («Đang kiểm tra hồ sơ…»), hạn chế câu chung «Đang tải…». Cho «Hủy» khi dừng giữa chừng không mất dữ liệu. | Progress indicators, Loading | Quy tắc 15 đã có thanh tiến độ. «Đang tải» xuất hiện 40 lần ở 20 tệp. |
| 12 | Khi tải danh sách, hiện khung nội dung tạm (Skeleton của Ant Design) thay cho màn trắng, nhất là ở Website khách hàng. | Loading | Chưa có. |
| 13 | Tiêu đề cột là danh từ, không có dấu câu ở cuối. Cột cho sắp xếp thì bấm tiêu đề để sắp xếp, bấm lại để đảo chiều. | Lists and tables | Phần lớn đã đạt. |
| 14 | Biểu đồ của các màn báo cáo: cột cho so sánh giữa các nhóm, đường cho xu hướng theo thời gian. Trục của biểu đồ cột bắt đầu từ 0. Tiêu đề biểu đồ nêu ý chính. Mốc trục dùng dãy số tròn (0, 5, 10…). | Charts | [Unverified] Chưa kiểm các trang `bao_cao_*`. |
| 15 | Website khách hàng trên điện thoại (bề rộng dưới 768px): biểu mẫu một cột; ô nhập và nút cao 40px (`controlHeightLG` của Ant Design); vùng bấm của nút chỉ có icon tối thiểu 44×44px. | Buttons, Accessibility (iOS mặc định 44×44pt) | [Unverified] Chưa kiểm ở bề rộng điện thoại. |

## 6. Điểm HIG khác quy tắc đã chốt (đề xuất giữ quy tắc dự án)

| STT | Nội dung | HIG | Quy tắc dự án | Đề xuất |
|---|---|---|---|---|
| 1 | Nhãn nút popup xác nhận | Dùng động từ cụ thể («Xóa»); nút hủy luôn ghi «Cancel» | `Hủy bỏ` / `Đồng ý` (chốt 17/12/2026) | Giữ. Tiêu đề popup nêu rõ thao tác, ví dụ «Xác nhận xóa». |
| 2 | Khi nào hỏi xác nhận | Không hỏi với thao tác thường gặp và hoàn tác được | Hỏi trước nhiều thao tác | Giữ với thao tác ghi dữ liệu chính thức. BA quyết có bỏ hỏi ở thao tác hoàn tác được (lọc, xóa bộ lọc, thu gọn) hay không. |
| 3 | Cỡ chữ | iOS: chữ thân 17pt, tối thiểu 11pt | Web: 14px, tối thiểu 12px | Giữ trên web theo Ant Design. 17pt chỉ dùng cho Mobile app bản iOS. |
| 4 | Font | SF Pro, font hệ thống | Inter | Giữ Inter trên web. Mobile app: câu hỏi mở ở mục 9. |
| 5 | Tìm kiếm | Tìm ngay khi gõ | Bộ lọc nhiều tiêu chí và nút «Tìm kiếm» | Giữ. Ô tra cứu nhanh một tiêu chí có thể tìm ngay khi gõ. |
| 6 | Popup nhiều bước | Tránh hiện cùng lúc ba nút Hủy, Quay lại, Xong | Bước 2 popup trình ký có `Hủy bỏ`, `Quay lại`, `Trình Lãnh đạo` (chốt 15/12/2026) | Giữ. |
| 7 | Tab không có nội dung | Không ẩn, không khóa tab; giải thích khi tab trống | Ẩn tab theo phân quyền | Giữ ẩn theo phân quyền. Tab có quyền mà không có bản ghi thì hiện «Không có dữ liệu». |
| 8 | Mục menu không dùng được | Hiện mờ | Ẩn theo phân quyền | Giữ. |
| 9 | Nút lưu khi thiếu dữ liệu | Chỉ cho bấm khi đã nhập đủ trường bắt buộc | Cho bấm, rồi báo `[MSG-ERR-VAL-001]` dưới từng ô thiếu | Giữ, vì người dùng thấy rõ ô nào thiếu. |

## 7. Website khách hàng và Mobile app

### 7.1. Website khách hàng

- Cùng nền số đo Ant Design như Website Quản trị.
- Luồng nhiều bước (nhập, xem lại, thanh toán) dùng thanh bước kiểu `Steps`. Mỗi bước có «Quay lại» và «Tiếp tục».
- Màn hình hẹp theo đề xuất 15 ở mục 5.

### 7.2. Mobile app: hai ứng dụng (đã chốt ngày 21/12/2026)

- Mobile app tách thành 2 ứng dụng cài riêng, theo mục «II. Ứng dụng Mobile» của danh sách UC điều chỉnh v4 (17/12/2026):
  - «Ứng dụng Khách hàng» cho cá nhân, tổ chức: 67 UC.
  - «Ứng dụng Cán bộ» cho cán bộ Trung tâm đăng ký, cơ quan quản lý và quản trị hệ thống: 47 UC.
- Hai ứng dụng dùng chung một bộ mã nguồn và bộ quy chuẩn giao diện này.
- Phạm vi Mobile không có kiểm tra, duyệt, ký hồ sơ đăng ký và quản trị hệ thống. Hai phần danh sách UC ghi «Bỏ» (II.12 Chỉnh lý, Hủy, Khôi phục đăng ký; II.25 Báo cáo quản lý BTNN) vẫn được dựng trong bản dựng thử theo yêu cầu của BA ngày 22/12/2026.
- Các điểm dưới đây theo bản dựng thử, **chờ duyệt**:
  - Thanh tab của Ứng dụng Khách hàng: Trang chủ, Đăng ký, Hồ sơ, Tra cứu, Cá nhân.
  - Thanh tab của Ứng dụng Cán bộ: Trang chủ, Hỗ trợ KH, Nghiệp vụ, Báo cáo, Cá nhân.
  - Vẽ một bộ màn hình chung cho iOS và Android. Điểm khác nhau giữa hai nền tảng (quay lại, tiêu đề, thanh tab, hộp xác nhận, bảng trượt, chọn ngày, vùng chạm) ghi trong bảng ở đầu bản dựng thử.
- Quy tắc người dùng đã chốt ngày 22/12/2026 cho bản dựng thử (chi tiết ở `Mobile_App/README.md` mục 3):
  - Không hiện mã quy tắc, mã thông điệp, mã danh mục trên màn; câu chữ theo văn phong chuẩn mực.
  - Form nhiều phần đi tuần tự «Quay lại», «Tiếp tục», phần cuối «Xem lại»; không có màn danh sách các phần.
  - Màn thanh toán chỉ có khối lệ phí, bấm «Thanh toán» thì chuyển sang Cổng thanh toán; không có khối chọn phương thức thanh toán.
  - Ô mật khẩu mặc định ẩn ký tự (biểu tượng mắt gạch chéo); màn Đăng nhập luôn có nút đăng nhập bằng Face ID hoặc vân tay, không có Mã xác nhận (ảnh mã).
  - Tiêu đề khối trên màn không đánh số La Mã (I, II, III…), dù Website và SRS đánh số khối.
- Còn mở: số lượng ứng dụng trong hợp đồng (PM xác nhận); cách phát hành Ứng dụng Cán bộ, công khai hay giới hạn trong cơ quan.

### 7.3. Mobile app bản iOS (số đo của HIG)

| Nhóm | Giá trị HIG | Ghi chú |
|---|---|---|
| Font | SF Pro (font hệ thống iOS) | Hỗ trợ Dynamic Type, tức người dùng tự chỉnh cỡ chữ trong máy |
| Cỡ chữ mặc định và tối thiểu | 17pt và 11pt | |
| Bảng cỡ chữ (mức Large mặc định) | Large Title 34/41 · Title 1 28/34 · Title 2 22/28 · Title 3 20/25 · Headline 17/22 đậm · Body 17/22 · Callout 16/21 · Subheadline 15/20 · Footnote 13/18 · Caption 1 12/16 · Caption 2 11/13 (cỡ/chiều cao dòng, pt) | Không dùng độ đậm Ultralight, Thin, Light |
| Vùng bấm | Mặc định 44×44pt, tối thiểu 28×28pt | |
| Tương phản | 4,5:1 cho chữ tới 17pt; 3:1 cho chữ từ 18pt hoặc chữ đậm | |
| Phóng to chữ | Cho phóng to tối thiểu 200% | |
| Popup cảnh báo (Alert) | Có tiêu đề, câu giải thích và tối đa 3 nút | Lựa chọn gắn với một thao tác chủ động thì dùng Action sheet |
| Thanh tab dưới | Dùng để điều hướng, không dùng làm nút thao tác; tối đa 5 tab | |
| Màu | Dùng màu hệ thống có ngữ nghĩa, kiểm cả giao diện sáng, tối, tăng tương phản | |

## 8. Bảng kiểm trước khi bàn giao một màn hình Biện pháp bảo đảm

- [ ] Nội dung trường, nhãn, giá trị, thông báo khớp SRS.
- [ ] Nạp đúng bộ tệp Biện pháp bảo đảm; nền và độ rộng khối giống trang mẫu.
- [ ] Chỉ cỡ chữ 12, 14, 16, 20, 24px và độ đậm 400, 600.
- [ ] Ô nhập, ô chọn, nút cao 32px; ô cùng hàng thẳng hàng.
- [ ] Màu chữ đạt tương phản 4,5:1; không truyền nghĩa chỉ bằng màu.
- [ ] Bộ lọc: lưới 4 cột, mỗi ô một tiêu chí, ô mã liền nhau ở đầu.
- [ ] Lưới: cột «Thao tác» cố định bên phải, tiêu đề cột một dòng, phân trang chuẩn.
- [ ] Icon theo bộ icon chuẩn; mỗi vùng tối đa 1 đến 2 nút nền đặc.
- [ ] Thiếu trường bắt buộc hiện `[MSG-ERR-VAL-001]` dưới ô.
- [ ] Popup xác nhận theo giao diện chung; popup nhập liệu hỏi trước khi bỏ dữ liệu chưa lưu.
- [ ] Khối tài liệu tên «Tài liệu đính kèm», có icon kẹp giấy.
- [ ] Thao tác lâu có màn chờ và tiến độ.
- [ ] Phóng to 200% không mất nội dung.
- [ ] Thanh nút trang chi tiết cố định ở đáy.

## 9. Điểm chưa chắc chắn

- Trang «Navigation bars» của HIG trả lỗi 404 khi đọc, nên chưa có quy tắc thanh điều hướng trên cùng của iOS.
- Phần cuối trang «Typography» (bảng chữ macOS, bảng giãn chữ) và trang «Color» (bảng màu xám) chưa đọc nguyên văn.
- [Unverified] Ant Design mặc định dùng chữ mô tả `rgba(0,0,0,0.45)` (khoảng 3,36:1) và màu lỗi `#FF4D4F` (3,27:1). Hai giá trị này nhớ theo Ant Design v5, chưa đọc lại mã nguồn v6. Nếu Dev giữ mặc định thì chữ ghi chú và chữ lỗi trên Dev cũng dưới ngưỡng 4,5:1.
- Số đếm màu ở mục 5 dựa trên khai báo CSS, chưa xét màu nền thật. Cần đo trên trình duyệt trước khi sửa.
- Chưa biết Mobile app dựng bằng công nghệ gì (TKCS nêu Flutter là một phương án, chưa thấy câu chốt), và dùng font Inter hay font hệ thống (SF Pro, Roboto).
- Màn nhập liệu hồ sơ giấy đang đánh số La Mã cho tiêu đề khối theo SRS. Chưa chốt có bỏ số như màn Tiếp nhận hồ sơ hay không.

## 10. Việc làm sau khi BA duyệt

1. Đưa các đề xuất được duyệt vào skill `/tao-ui` (thêm quy tắc mới sau quy tắc 26) và bảng kiểm mục 2b của skill.
2. Đổi màu chữ dưới ngưỡng tương phản trong bộ mẫu `kg/ui-mau/ui-chuan.css` và các trang Biện pháp bảo đảm, sau khi đo trên trình duyệt.
3. Thêm nhắc tương phản màu vào hook `kg/tools/nhac_quy_tac_ui.py`.
4. Cập nhật `UI_Mockup/Common/UI_Standards.md`.

## 11. Nguồn

- Apple HIG, đọc ngày 21/12/2026 qua dữ liệu trang của Apple: [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Color](https://developer.apple.com/design/human-interface-guidelines/color), [Writing](https://developer.apple.com/design/human-interface-guidelines/writing), [Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback), [Loading](https://developer.apple.com/design/human-interface-guidelines/loading), [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts), [Action sheets](https://developer.apple.com/design/human-interface-guidelines/action-sheets), [Modality](https://developer.apple.com/design/human-interface-guidelines/modality), [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets), [Text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields), [Pickers](https://developer.apple.com/design/human-interface-guidelines/pickers), [Toggles](https://developer.apple.com/design/human-interface-guidelines/toggles), [Segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls), [Lists and tables](https://developer.apple.com/design/human-interface-guidelines/lists-and-tables), [Search fields](https://developer.apple.com/design/human-interface-guidelines/search-fields), [Entering data](https://developer.apple.com/design/human-interface-guidelines/entering-data), [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars), [Menus](https://developer.apple.com/design/human-interface-guidelines/menus), [Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators), [Charts](https://developer.apple.com/design/human-interface-guidelines/charts).
- Quy tắc dự án: `.claude/skills/tao-ui/SKILL.md`, `kg/ui-mau/NEN_ANT_DESIGN.md`, `kg/ui-mau/QUY_TAC_FONT_CHU.md`, `kg/ui-mau/BO_ICON_THAO_TAC.md`, `UI_Mockup/Common/UI_Standards.md`, `Tai_lieu_thiet_ke/De_xuat_Quy_tac_Font_chu.md`.
- Tỷ lệ tương phản tính theo công thức độ chói tương đối của WCAG 2.2.
