### 4.3.3.31. Hỏi đáp nghiệp vụ

#### 4.3.3.31.1. Mục đích

\- Cho phép người dùng được phân quyền gửi câu hỏi về vướng mắc nghiệp vụ công tác bồi thường nhà nước của Sở Tư pháp lên Bộ Tư pháp. Câu hỏi được duyệt trước khi gửi, sau đó được phân công và trả lời tại Bộ Tư pháp 


\- Luồng xử lý: Soạn và trình câu hỏi → Duyệt tại đơn vị của người soạn (khi có) → Duyệt, gửi Bộ Tư pháp → Phân công → Phân công người trả lời → Trả lời. Người xử lý từng bước theo [Quy tắc 2 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung), đơn vị xử lý từng bước theo [Quy tắc 3 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung).

\- Gồm các chức năng:

\+ Tra cứu danh sách câu hỏi theo tab `Chờ xử lý`, `Đã xử lý`; kết xuất Excel.

\+ Thêm mới và trình, sửa, xóa câu hỏi.

\+ Duyệt, trả lại câu hỏi.

\+ Phân công xử lý.

\+ Trả lời câu hỏi, cập nhật câu trả lời đã gửi.

\+ Xem chi tiết câu hỏi, câu trả lời và lịch sử xử lý.

<a id="hdnv-phan-quyen"></a>
*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng, theo [Hỏi đáp - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-hoi-dap).

\- Chỉ xét tài khoản `Đang hoạt động`.

\- Quyền chức năng xác định người dùng được thao tác gì (Thêm mới, Duyệt / Trả lại, Phân công trả lời, Trả lời câu hỏi...).

\- Bước phân công theo quyền và đơn vị, không dùng Nhóm Lãnh đạo, theo [Phân công, Thu hồi theo quyền và đơn vị - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-phan-cong-thu-hoi) (sửa 17/11/2026): người nhận câu hỏi `Chờ Lãnh đạo Cục phân công`, `Chờ Lãnh đạo Phòng phân công` và danh sách `Đơn vị nhận`, `Lãnh đạo nhận`, `Chuyên viên xử lý` tại [Popup Phân công - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-popup-phan-cong) chỉ xét quyền chức năng, đơn vị và tài khoản `Đang hoạt động`. Danh sách `Chuyên viên xử lý` loại thêm tài khoản thuộc Nhóm Lãnh đạo, như `Cán bộ chủ trì` tại Tiếp nhận hồ sơ.

\- Bước duyệt (`Chờ Lãnh đạo Phòng duyệt`, `Chờ Lãnh đạo Sở duyệt`) cũng không xét Nhóm Lãnh đạo, chỉ xét quyền Duyệt / Trả lại câu hỏi và đơn vị đang xử lý (quy tắc 2, 3), cùng nguyên tắc với người ký tại [Trình ký - Phê duyệt - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_TrinhKy_PheDuyet.md).

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập Website Quản trị và có quyền truy cập menu `Bồi thường nhà nước` > `Hỏi đáp` > `Hỏi đáp nghiệp vụ`.

---

<a id="hdnv-quy-tac-chung"></a>
#### 4.3.3.31.2. Quy tắc chung

| STT | Nội dung | Quy tắc |
| :-- | :--- | :--- |
| 1 | Phạm vi xem | Theo [Hỏi đáp - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-hoi-dap). |
| 2 | Người xử lý hiện tại (việc chờ xử lý) | Câu hỏi thuộc tab `Chờ xử lý` của người dùng khi người dùng là người xử lý hiện tại của câu hỏi:<br>- `Bị trả lại`: người tạo câu hỏi.<br>- `Chờ Lãnh đạo Phòng duyệt`, `Chờ Lãnh đạo Sở duyệt`: người dùng được phân quyền Duyệt / Trả lại câu hỏi, thuộc đơn vị đang xử lý câu hỏi (quy tắc 3), trừ người tạo câu hỏi.<br>- `Chờ Lãnh đạo Cục phân công`: người dùng được phân quyền Phân công trả lời, thuộc đơn vị đang xử lý câu hỏi (quy tắc 3).<br>- `Chờ Lãnh đạo Phòng phân công`: `Lãnh đạo nhận` đã chọn tại lượt `Phân công Lãnh đạo Phòng`; không chọn `Lãnh đạo nhận`: các tài khoản được phân quyền Phân công trả lời thuộc `Đơn vị nhận` (đơn vị đang xử lý câu hỏi). `Lãnh đạo nhận` không còn `Đang hoạt động`, không còn thuộc `Đơn vị nhận` hoặc không còn quyền Phân công trả lời thì không còn được giao; không còn `Lãnh đạo nhận` nào thì giao các tài khoản được phân quyền Phân công trả lời thuộc `Đơn vị nhận`.<br>- `Đang trả lời`: người được giao trả lời.<br>- Trạng thái có nhiều người xử lý hiện tại: Hệ thống ghi nhận thao tác của người thao tác trước. Câu hỏi chuyển khỏi tab `Chờ xử lý` của những người còn lại.<br>- Badge số lượng tab `Chờ xử lý` tính trên toàn bộ câu hỏi thuộc tab, không phụ thuộc điều kiện của bộ lọc. |
| 3 | Trình câu hỏi, đơn vị đang xử lý | - Đơn vị đang xử lý câu hỏi là thuộc tính Hệ thống lưu cùng câu hỏi, dùng để xác định người xử lý hiện tại ở các trạng thái `Chờ Lãnh đạo Phòng duyệt`, `Chờ Lãnh đạo Sở duyệt`, `Chờ Lãnh đạo Cục phân công` (quy tắc 2).<br>- Người dùng thuộc đơn vị đang xử lý khi đơn vị công tác của người dùng đúng là đơn vị đó, không tính đơn vị trực thuộc.<br>- Sở Tư pháp của câu hỏi là `Đơn vị hỏi`.<br>- Khi trình câu hỏi, Hệ thống xét đơn vị công tác của người tạo câu hỏi. Khi đơn vị này là đơn vị trực thuộc Sở Tư pháp của câu hỏi và có tài khoản đang hoạt động, khác người tạo, được phân quyền Duyệt / Trả lại câu hỏi, đơn vị đang xử lý là đơn vị của người tạo và câu hỏi chuyển `Chờ Lãnh đạo Phòng duyệt`.<br>- Trường hợp còn lại (người tạo thuộc trực tiếp Sở Tư pháp, hoặc đơn vị của người tạo không có tài khoản nêu trên): đơn vị đang xử lý là Sở Tư pháp của câu hỏi và câu hỏi chuyển thẳng `Chờ Lãnh đạo Sở duyệt`.<br>- `Duyệt, trình Lãnh đạo Sở`: đơn vị đang xử lý chuyển thành Sở Tư pháp của câu hỏi.<br>- `Duyệt, gửi Bộ Tư pháp`: đơn vị đang xử lý chuyển thành đơn vị nhận câu hỏi là Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.<br>- Phân công `Hình thức` = `Phân công` (lịch sử `Phân công Lãnh đạo Phòng`): đơn vị đang xử lý chuyển thành `Đơn vị nhận` đã chọn. `Hình thức` = `Chuyển chuyên viên phụ trách trực tiếp` (lịch sử `Phân công Chuyên viên`): đơn vị đang xử lý chuyển thành phòng của chuyên viên được giao.<br>- Câu hỏi bị trả lại được trình lại theo cùng quy tắc. Khi trình lại, Hệ thống xóa lý do trả lại. |
| 4 | Trả lại | - Người dùng được phân quyền Duyệt / Trả lại câu hỏi, là người xử lý hiện tại của câu hỏi `Chờ Lãnh đạo Phòng duyệt` hoặc `Chờ Lãnh đạo Sở duyệt` (quy tắc 2), được trả lại câu hỏi. Người dùng bắt buộc nhập lý do trả lại.<br>- Câu hỏi chuyển `Bị trả lại`. Người xử lý hiện tại là người tạo câu hỏi. |
| 5 | Ngày gửi | Ghi nhận ngày câu hỏi được `Duyệt, gửi Bộ Tư pháp`. Câu hỏi chưa gửi: hiển thị "—". |
| 6 | Câu trả lời | - Người được giao trả lời gửi câu trả lời trực tiếp, câu hỏi chuyển `Đã trả lời`. Câu trả lời hiển thị với mọi người dùng xem được câu hỏi (quy tắc 1), không chuyển ngược qua từng cấp.<br>- Sau khi câu hỏi `Đã trả lời`: người dùng được phân quyền Cập nhật câu trả lời, là người đã gửi câu trả lời hoặc người được giao trả lời, được cập nhật nội dung trả lời và Văn bản trả lời đính kèm.<br>- Khi cập nhật câu trả lời, câu hỏi giữ trạng thái `Đã trả lời`. Câu trả lời hiển thị theo nội dung mới nhất kèm `Cập nhật lần cuối`. Nội dung cũ lưu tại Lịch sử xử lý (quy tắc 8). |
| 7 | Mã câu hỏi | Hệ thống tự sinh khi lưu lần đầu, dạng `HD-yyyy-xxx` (yyyy: năm tạo; xxx: số thứ tự trong năm, 03 chữ số). Chỉ đọc. |
| 8 | Lịch sử xử lý | Mỗi thao tác ghi 01 dòng gồm Thao tác, Người thực hiện, Thời điểm (HH:mm dd/mm/yyyy), Nội dung (nếu có).<br>- Thao tác gồm: `Trình Lãnh đạo Phòng`; `Trình Lãnh đạo Sở`; `Duyệt, trình Lãnh đạo Sở`; `Duyệt, gửi Bộ Tư pháp`; `Trả lại` (nội dung: lý do); `Phân công Lãnh đạo Phòng` (`Hình thức` = `Phân công`; nội dung: "Giao [Đơn vị nhận] - [Họ tên Lãnh đạo nhận, cách nhau bởi dấu phẩy]. [Ý kiến chỉ đạo]"; không chọn `Lãnh đạo nhận` thì thay họ tên bằng "Lãnh đạo đơn vị"); `Phân công Chuyên viên` (`Hình thức` = `Chuyển chuyên viên phụ trách trực tiếp`; nội dung: "Giao [Họ tên]. [Ý kiến chỉ đạo]"); `Gửi trả lời`; `Cập nhật trả lời` (chỉ ghi khi có thay đổi; nội dung mỗi thay đổi 01 dòng: `Nội dung trả lời: "[cũ]" → "[mới]"`, `Thêm tài liệu: [Tên tệp]`, `Xóa tài liệu: [Tên tệp]`). |
| 9 | Hiển thị nút | - Cột Thao tác tại [MH01 - Màn hình Danh sách hỏi đáp nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh01): bộ nút cố định trên mọi dòng; nút không áp dụng cho người dùng, trạng thái hiện hành hiển thị mờ, không click được, kèm tooltip giải thích; không ẩn nút.<br>- [MH02 - Màn hình Thêm mới / Sửa câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh02), [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03) hiển thị dạng trang dưới tiêu đề màn hình (ẩn danh sách); đóng trang quay về danh sách. Từ MH03 chọn `Sửa`: chỉ hiển thị trang MH02. [Popup Trả lại - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-popup-tra-lai), [Popup Phân công - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-popup-phan-cong), [Popup Trả lời - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-popup-tra-loi) và popup xác nhận giữ dạng popup. |
| 10 | Luồng xử lý | Theo luồng đã thống nhất với khách hàng (Soạn câu hỏi → Duyệt tại đơn vị của người soạn → Duyệt, gửi Bộ Tư pháp → Phân công → Phân công người trả lời → Trả lời → `Đã trả lời`): người được giao trả lời gửi câu trả lời trực tiếp. Câu trả lời không qua bước duyệt. |
| 11 | Bàn làm việc Lãnh đạo | Câu hỏi đang chờ người dùng duyệt hoặc phân công (quy tắc 2) được tổng hợp tại khối "Chờ duyệt Hỏi đáp nghiệp vụ" của [Bàn làm việc Lãnh đạo - Dashboard - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_Dashboard.md#dbtt-mh04). |
| 12 | Tab Đã xử lý | Câu hỏi thuộc tab `Đã xử lý` của người dùng khi:<br>- Người dùng đã thao tác trên câu hỏi (soạn và trình, duyệt, trả lại, phân công, trả lời) và câu hỏi hiện không chờ người dùng xử lý (quy tắc 2).<br>- Người dùng chỉ có quyền xem: mọi câu hỏi trong phạm vi xem (quy tắc 1).<br>- Trạng thái hiển thị theo câu hỏi tại thời điểm xem.<br>- Câu hỏi người dùng chưa thao tác và không chờ người dùng xử lý: không hiển thị ở 02 tab. |
| 13 | Bộ lọc Trạng thái theo tab | - Bộ lọc `Trạng thái` chỉ liệt kê trạng thái có thể có trong tab đang chọn theo quyền chức năng của người dùng, theo [Trạng thái theo tab - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-trang-thai-tab).<br>- Chuyển tab: nạp lại danh sách trạng thái của bộ lọc. Trạng thái đang chọn không thuộc tab mới thì đưa về `Tất cả`. |

<a id="hdnv-trang-thai-tab"></a>
**Trạng thái theo tab**

| Quyền chức năng | Tab Chờ xử lý | Tab Đã xử lý |
| :--- | :--- | :--- |
| Thêm mới, Trình câu hỏi; Sửa, Trình lại, Xóa câu hỏi | `Bị trả lại` | `Chờ Lãnh đạo Phòng duyệt`, `Chờ Lãnh đạo Sở duyệt`, `Chờ Lãnh đạo Cục phân công`, `Chờ Lãnh đạo Phòng phân công`, `Đang trả lời`, `Đã trả lời` |
| Duyệt / Trả lại câu hỏi | `Chờ Lãnh đạo Phòng duyệt`, `Chờ Lãnh đạo Sở duyệt` | `Chờ Lãnh đạo Phòng duyệt`, `Chờ Lãnh đạo Sở duyệt`, `Bị trả lại`, `Chờ Lãnh đạo Cục phân công`, `Chờ Lãnh đạo Phòng phân công`, `Đang trả lời`, `Đã trả lời` |
| Phân công trả lời | `Chờ Lãnh đạo Cục phân công`, `Chờ Lãnh đạo Phòng phân công` | `Chờ Lãnh đạo Phòng phân công`, `Đang trả lời`, `Đã trả lời` |
| Trả lời câu hỏi; Cập nhật câu trả lời | `Đang trả lời` | `Đã trả lời` |
| Chỉ có quyền Xem danh sách, Tìm kiếm, Xem chi tiết, Kết xuất Excel | Không có câu hỏi | Các trạng thái của câu hỏi trong phạm vi xem (quy tắc 1) |

\- Người dùng có nhiều quyền: bộ lọc gồm hợp các trạng thái của các quyền.

<a id="hdnv-trang-thai"></a>
**Trạng thái câu hỏi**

| Trạng thái | Ý nghĩa | Người xử lý hiện tại | Thao tác được phép | Trạng thái tiếp theo |
| :--- | :--- | :--- | :--- | :--- |
| Chờ Lãnh đạo Phòng duyệt | Câu hỏi chờ duyệt tại đơn vị của người tạo câu hỏi (quy tắc 3). | "[Tên đơn vị đang xử lý]" | Duyệt, trình Lãnh đạo Sở; Trả lại | `Chờ Lãnh đạo Sở duyệt` / `Bị trả lại` |
| Chờ Lãnh đạo Sở duyệt | Câu hỏi chờ duyệt tại Sở Tư pháp của câu hỏi, sau đó gửi Bộ Tư pháp. | "[Tên đơn vị đang xử lý]" | Duyệt, gửi Bộ Tư pháp; Trả lại | `Chờ Lãnh đạo Cục phân công` / `Bị trả lại` |
| Bị trả lại | Câu hỏi bị trả lại tại bước duyệt. | Họ tên người tạo | Sửa; Xóa; Trình | `Chờ Lãnh đạo Phòng duyệt` / `Chờ Lãnh đạo Sở duyệt` |
| Chờ Lãnh đạo Cục phân công | Câu hỏi đã gửi Bộ Tư pháp, chờ phân công tại đơn vị nhận câu hỏi. | "[Tên đơn vị đang xử lý]" | Phân công (`Phân công` / `Chuyển chuyên viên phụ trách trực tiếp`) | `Chờ Lãnh đạo Phòng phân công` / `Đang trả lời` |
| Chờ Lãnh đạo Phòng phân công | Câu hỏi chờ Lãnh đạo của `Đơn vị nhận` chọn người trả lời. | Họ tên `Lãnh đạo nhận` (cách nhau bởi dấu phẩy); không chọn `Lãnh đạo nhận`: "[Tên đơn vị đang xử lý]" | Phân công (`Phân công` / `Chuyển chuyên viên phụ trách trực tiếp`) | `Đang trả lời` / `Chờ Lãnh đạo Phòng phân công` (giao tiếp đơn vị trực thuộc) |
| Đang trả lời | Người được giao trả lời đang trả lời câu hỏi. | Họ tên người được giao trả lời | Trả lời | `Đã trả lời` |
| Đã trả lời | Bộ Tư pháp đã gửi câu trả lời. Trạng thái kết thúc. | "—" | Xem; Cập nhật trả lời (người đã gửi câu trả lời hoặc người được giao trả lời) | - |

---

<a id="hdnv-mh01"></a>
#### 4.3.3.31.3. MH01 - Màn hình Danh sách hỏi đáp nghiệp vụ

##### 4.3.3.31.3.1. Màn hình

![MH01 - Danh sách hỏi đáp nghiệp vụ](images/HDNV_MH01_Danh_sach.png)

##### 4.3.3.31.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Hỏi đáp nghiệp vụ` | Control UI: Text heading (Read-only).<br>- Hiển thị đúng tên mục Menu `Hỏi đáp nghiệp vụ`. |
| Tab Chờ xử lý | Tab | - | Được chọn | Control UI: Tab gạch chân có icon, đặt trên thanh nền trắng riêng ngay dưới tiêu đề màn hình, phía trên khối bộ lọc (cùng kiểu màn hình [Quyết định giải quyết bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_QuyetDinh_GQBT.md)); kèm badge số lượng (quy tắc 2).<br>- Câu hỏi trong phạm vi xem và đang chờ người dùng xử lý (quy tắc 2 tại [Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)), thỏa điều kiện lọc.<br>- Badge số lượng: số câu hỏi trong phạm vi xem đang chờ người dùng xử lý (quy tắc 2), không phụ thuộc điều kiện lọc; bằng 0 thì ẩn. Số này đồng thời là badge của menu `Hỏi đáp nghiệp vụ` và badge của nhóm menu `Hỏi đáp` tại Menu trái, theo người dùng đang đăng nhập (cùng cách các phân hệ [Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md), [Kinh phí - Tạm ứng kinh phí bồi thường/Chi trả tiền bồi thường - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_KinhPhi_BT.md), Quyết định giải quyết bồi thường). |
| Tab Đã xử lý | Tab | - | - | Control UI: Tab gạch chân có icon, cùng thanh với tab Chờ xử lý; không hiển thị badge số lượng.<br>- Câu hỏi người dùng đã xử lý (quy tắc 12 tại [Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)), thỏa điều kiện lọc.<br>- Kết xuất Excel tại tab này theo cùng điều kiện. |
| **Khối bộ lọc** | Section | - | - | Control UI: Khối thu gọn/mở rộng.<br>- Bố trí 03 cột.<br>- Các điều kiện kết hợp theo điều kiện AND. |
| Sở Tư pháp | List(String(50)) | Không | `Tất cả` | Control UI: Cây đơn vị chọn nhiều (Tree select), có ô tìm kiếm theo tên.<br>- Chỉ hiển thị khi phạm vi xem của người dùng gồm câu hỏi của mọi Sở Tư pháp; đặt đầu khối bộ lọc.<br>- Cây chỉ gồm các Sở Tư pháp, không gồm Bộ Tư pháp.<br>- Lọc câu hỏi có `Đơn vị hỏi` thuộc các Sở Tư pháp đã chọn. |
| Mã câu hỏi | String(50) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập mã câu hỏi...`.<br>- Tìm gần đúng, không phân biệt hoa thường. |
| Tiêu đề, nội dung câu hỏi | String(255) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Nhập tiêu đề, nội dung...`.<br>- Tìm gần đúng trong `Tiêu đề câu hỏi` và `Nội dung câu hỏi`, không phân biệt hoa thường. |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các trạng thái của tab đang chọn theo quyền chức năng của người dùng tại [Trạng thái theo tab - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-trang-thai-tab) ([Quy tắc 13 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)).<br>- Lọc chính xác. |
| Từ ngày gửi | Date | Không | Trống | Control UI: Datepicker.<br>- `Placeholder: dd/mm/yyyy`.<br>- Lọc câu hỏi có `Ngày gửi` lớn hơn hoặc bằng giá trị nhập; câu hỏi chưa gửi Bộ Tư pháp không thỏa điều kiện. |
| Đến ngày gửi | Date | Không | Trống | Control UI: Datepicker.<br>- `Placeholder: dd/mm/yyyy`.<br>- Lọc câu hỏi có `Ngày gửi` nhỏ hơn hoặc bằng giá trị nhập; câu hỏi chưa gửi Bộ Tư pháp không thỏa điều kiện. |
| Xóa bộ lọc | Button | - | - | Control UI: Button. |
| Tìm kiếm | Button | - | - | Control UI: Button. |
| Thêm mới câu hỏi | Button | - | - | Control UI: Button, trên thanh công cụ bên phải phía trên bảng danh sách.<br>- Chỉ hiển thị khi người dùng được phân quyền Thêm mới, Trình câu hỏi.<br>- Chỉ hiển thị ở tab Chờ xử lý. |
| Kết xuất Excel | Button | - | - | Control UI: Button, trên thanh công cụ bên phải phía trên bảng danh sách, sau nút Thêm mới câu hỏi. |
| Bảng danh sách | Table | - | 20 bản ghi/trang | Control UI: Data grid.<br>- Sắp xếp mặc định: câu hỏi tạo mới nhất lên đầu.<br>- Không có dữ liệu: 01 dòng căn giữa, in nghiêng "Không có câu hỏi nào.".<br>- Đơn vị của người dùng không thuộc phạm vi xem theo [Quy tắc 1 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung): 01 dòng căn giữa, in nghiêng "Đơn vị của người dùng không thuộc phạm vi dữ liệu của chức năng này."; ẩn phân trang. |
| STT | Integer(10) | - | Tự tăng | Control UI: Text (Read-only), căn giữa.<br>- Số thứ tự dòng. |
| Mã câu hỏi | String(50) | - | Theo dữ liệu | Control UI: Text (Read-only). |
| Tiêu đề câu hỏi | String(255) | - | Theo dữ liệu | Control UI: Text (Read-only). |
| Đơn vị hỏi | String(255) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Tên Sở Tư pháp gửi câu hỏi. |
| Ngày gửi | Date | - | Theo dữ liệu | Control UI: Text (Read-only), căn giữa.<br>- Theo [Quy tắc 5 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung). |
| Người xử lý hiện tại | String(255) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Theo cột Người xử lý hiện tại tại [Trạng thái câu hỏi - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-trang-thai). |
| Trạng thái | Enum(String(50)) | - | Theo dữ liệu | Control UI: Badge, căn giữa.<br>- Màu: `Chờ Lãnh đạo Phòng duyệt`, `Chờ Lãnh đạo Sở duyệt`, `Chờ Lãnh đạo Cục phân công`, `Chờ Lãnh đạo Phòng phân công` vàng; `Bị trả lại` đỏ; `Đang trả lời` xanh dương; `Đã trả lời` xanh lá. |
| Thao tác | - | - | Theo người xử lý hiện tại | Control UI: Icon button, căn giữa; bộ nút cố định trên mọi dòng: `Sửa`, `Xóa`, `Xử lý`.<br>- `Sửa`: chỉ cho phép thao tác khi người dùng được phân quyền Sửa, Trình lại, Xóa câu hỏi và câu hỏi `Bị trả lại` do người dùng soạn. Trường hợp khác hiển thị mờ, tooltip "Chỉ sửa câu hỏi Bị trả lại do mình soạn".<br>- `Xóa`: chỉ cho phép thao tác khi thỏa điều kiện `Sửa`. Trường hợp khác hiển thị mờ, tooltip "Chỉ xóa câu hỏi Bị trả lại do mình soạn".<br>- `Xử lý`: chỉ cho phép thao tác khi câu hỏi chờ người dùng xử lý (quy tắc 2), người dùng được phân quyền thao tác tương ứng với trạng thái câu hỏi (dòng Nút thao tác tại [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03)) và câu hỏi không thuộc trường hợp `Sửa`. Trường hợp khác hiển thị mờ, tooltip "Câu hỏi không chờ bạn xử lý".<br>- Nút hiển thị mờ không click được ([Quy tắc 9 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)). |
| Phân trang | Pagination | - | 20 bản ghi/trang | Control UI: Pagination.<br>- Số bản ghi/trang: 10, 20, 50, 100.<br>- Nút Đầu, Trước, các số trang, Sau, Cuối.<br>- Hiển thị "Hiển thị [từ] - [đến] của [tổng số] bản ghi". |

##### 4.3.3.31.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Button | Lọc danh sách theo các điều kiện, đưa về Trang 1. |
| 2 | Xóa bộ lọc | Button | Đưa các điều kiện lọc về mặc định, đưa về Trang 1 và tải lại danh sách. |
| 3 | Chuyển tab | Tab | Hiển thị danh sách của tab được chọn, đưa về Trang 1; nạp lại danh sách trạng thái của bộ lọc `Trạng thái` ([Quy tắc 13 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)). |
| 4 | Thêm mới câu hỏi | Button | Mở [MH02 - Màn hình Thêm mới / Sửa câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh02) ở chế độ thêm mới. |
| 5 | Kết xuất Excel | Button | Kết xuất câu hỏi của tab hiện hành thỏa điều kiện lọc, không giới hạn theo trang.<br>- Tiêu đề: "DANH SÁCH HỎI ĐÁP NGHIỆP VỤ".<br>- Cột: STT, Mã câu hỏi, Tiêu đề câu hỏi, Đơn vị hỏi, Ngày gửi, Người xử lý hiện tại, Trạng thái.<br>- Dòng cuối: "Xuất ngày [HH:mm dd/mm/yyyy] bởi [Họ tên người dùng]".<br>- Tên tệp: `yyyyMMdd_Hoi_dap_nghiep_vu.xlsx`.<br>- Không có dữ liệu: thông báo "Không có dữ liệu để kết xuất Excel.", không tải tệp.<br>- Có dữ liệu: tải tệp, thông báo "Đã kết xuất [n] câu hỏi ra tệp Excel.". |
| 6 | Click dòng dữ liệu | Row click | Mở [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03). |
| 7 | Xử lý | Icon | Mở [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03) với các nút thao tác theo trạng thái câu hỏi và quyền của người dùng (dòng Nút thao tác tại MH03). |
| 8 | Sửa | Icon | Mở [MH02 - Màn hình Thêm mới / Sửa câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh02) ở chế độ sửa. |
| 9 | Xóa | Icon | Hiển thị popup xác nhận "Bạn có chắc chắn muốn xóa câu hỏi "[Mã câu hỏi] - [Tiêu đề câu hỏi]" không?".<br>- Đồng ý: xóa câu hỏi, thông báo [MSG-SUC-BTNN-FAQ-008] "Xóa câu hỏi thành công".<br>- Hủy: đóng popup. |

---

<a id="hdnv-mh02"></a>
#### 4.3.3.31.4. MH02 - Màn hình Thêm mới / Sửa câu hỏi nghiệp vụ

##### 4.3.3.31.4.1. Màn hình

![MH02 - Thêm mới / Sửa câu hỏi nghiệp vụ](images/HDNV_MH02_Form.png)

##### 4.3.3.31.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | Theo chế độ | Control UI: Label.<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng trang thì tiêu đề trở lại tên mục Menu.<br>- Hiển thị dạng trang dưới tiêu đề màn hình ([Quy tắc 9 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)).<br>- Thêm mới: "Thêm mới Hỏi đáp nghiệp vụ".<br>- Sửa: "Sửa Hỏi đáp nghiệp vụ". |
| Lý do trả lại | Text(2000) | - | Ẩn | Control UI: Alert panel (Read-only), đặt đầu trang, trên mục I.<br>- Chỉ hiển thị khi Sửa câu hỏi ở trạng thái `Bị trả lại`.<br>- Tiêu đề `Lý do trả lại`; nội dung: "Bị trả lại bởi [Họ tên Lãnh đạo] ([hh:mm dd/mm/yyyy]): [Lý do trả lại]" theo dòng Lịch sử xử lý `Trả lại` gần nhất.<br>- Thêm mới: không hiển thị. |
| **I. Thông tin câu hỏi** | Section | - | - | Control UI: Section. |
| Đơn vị hỏi | String(255) | - | Sở Tư pháp của người dùng | Control UI: Input text (Disabled).<br>- Sửa: Sở Tư pháp của câu hỏi. |
| Tiêu đề câu hỏi | String(255) | Có | Trống | Control UI: Input text.<br>- Tối đa 255 ký tự. |
| Nội dung câu hỏi | Text(4000) | Có | Trống | Control UI: Textarea.<br>- Tối đa 4000 ký tự. |
| Căn cứ pháp lý liên quan | String(500) | Không | Trống | Control UI: Input text.<br>- `Placeholder: Ví dụ: Điều 41 Luật Trách nhiệm bồi thường của Nhà nước`.<br>- Tối đa 500 ký tự. |
| **II. Tài liệu đính kèm** | List(Object) | Không | 01 dòng trống (Sửa: các tài liệu đã lưu) | Control UI: Bảng tài liệu đính kèm, tiêu đề khối "Tài liệu đính kèm".<br>- Cột: `STT` \| `Tên tài liệu, văn bản` \| `File đính kèm` \| `Thao tác`.<br>- Cột `Tên tài liệu, văn bản`: Text input. Placeholder: "Nhập tên tài liệu, văn bản".<br>- Cột `File đính kèm`: khi dòng chưa có file hiển thị nút `Tải file`; khi đã có file hiển thị tên file.<br>- Cột `Thao tác` gồm:<br>+ Xem file (khóa mờ khi dòng chưa có file)<br>+ Xóa<br>- Nút `Thêm tài liệu` dưới bảng: thêm 01 dòng trống.<br>- `Tên tài liệu, văn bản` tối đa 500 ký tự; chọn tệp khi Tên đang trống thì tự điền tên tệp (bỏ phần mở rộng).<br>- Dòng đã có tệp: cột `File đính kèm` hiển thị icon loại tệp, tên tệp, dung lượng.<br>- Xem file mở tệp theo quy tắc xem file tại [BR-FILE-014]; Xóa xóa dòng, không hỏi xác nhận.<br>- Không bắt buộc; dòng đã nhập phải có đủ `Tên tài liệu, văn bản` và tệp.<br>- Chấp nhận tệp `.pdf`, `.doc`, `.docx`, tối đa 50MB/tệp; tối đa 10 tài liệu.<br>- Lỗi tệp (hiển thị dưới ô, tệp không được nhận): "Tệp không đúng định dạng. Chỉ chấp nhận .pdf, .doc, .docx."; "Dung lượng tệp tin [Tên tệp] vượt quá 50MB. Vui lòng kiểm tra lại.".<br>- Áp dụng [BR-FILE-014]: sai định dạng hiển thị [MSG-ERR-FILE-007], vượt dung lượng hiển thị [MSG-ERR-FILE-006]. |
| Hủy bỏ | Button | - | - | Control UI: Button. |
| Lưu và trình Lãnh đạo | Button | - | - | Control UI: Button. |

##### 4.3.3.31.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Hủy bỏ | Button | Đóng trang, không lưu; quay về [MH01 - Màn hình Danh sách hỏi đáp nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh01). |
| 2 | Lưu và trình Lãnh đạo | Button | **TH1 - Bỏ trống trường bắt buộc** (gồm dòng Tài liệu đính kèm đã nhập nhưng thiếu `Tên tài liệu, văn bản` hoặc tệp): tô viền đỏ, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dưới trường, focus trường lỗi đầu tiên; không lưu.<br>**TH2 - Quá 10 tài liệu**: thông báo "Hệ thống chỉ hỗ trợ tối đa 10 tài liệu."; không lưu.<br>**TH Hợp lệ**: lưu câu hỏi (gồm danh sách Tài liệu đính kèm), chuyển trạng thái và đơn vị đang xử lý theo quy tắc 3 tại [Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung); ghi lịch sử `Trình Lãnh đạo Phòng` hoặc `Trình Lãnh đạo Sở`; thông báo "Đã trình [Lãnh đạo Phòng/Lãnh đạo Sở] câu hỏi [Mã câu hỏi]". |

---

<a id="hdnv-mh03"></a>
#### 4.3.3.31.5. MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ

##### 4.3.3.31.5.1. Màn hình

![MH03 - Chi tiết câu hỏi nghiệp vụ](images/HDNV_MH03_Chi_tiet.png)

##### 4.3.3.31.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | "Chi tiết Hỏi đáp nghiệp vụ" | Control UI: Label.<br>- Tiêu đề hiển thị một dòng ở khối tiêu đề màn hình (thay cho tiêu đề MH01), dạng "[Thao tác] [Tên mục Menu]"; không có dòng tiêu đề form bên dưới; đóng trang thì tiêu đề trở lại tên mục Menu; Mã câu hỏi xem tại mục I.<br>- Hiển thị dạng trang dưới tiêu đề màn hình ([Quy tắc 9 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)). |
| Tiến trình xử lý | Steps | - | Theo trạng thái | Control UI: Thanh bước (Read-only).<br>- 07 bước: Soạn câu hỏi → Lãnh đạo Phòng (Sở) duyệt → Lãnh đạo Sở duyệt → Lãnh đạo Cục phân công → Lãnh đạo Phòng (Bộ) phân công → Chuyên viên trả lời → Đã trả lời.<br>- Ở lần trình gần nhất, câu hỏi được chuyển thẳng `Chờ Lãnh đạo Sở duyệt` (quy tắc 3): thanh không hiển thị bước Lãnh đạo Phòng (Sở) duyệt.<br>- Lãnh đạo Cục chọn `Chuyển chuyên viên phụ trách trực tiếp` (câu hỏi không qua `Chờ Lãnh đạo Phòng phân công`): thanh không hiển thị bước Lãnh đạo Phòng (Bộ) phân công.<br>- Bước đã qua: màu xanh lá; bước hiện hành: màu xanh dương, in đậm; `Bị trả lại` ở bước Soạn câu hỏi; `Đã trả lời`: mọi bước màu xanh lá. |
| **I. Câu hỏi** | Section | - | - | Control UI: Section (Read-only).<br>- Gồm: Mã câu hỏi; Trạng thái (badge); Đơn vị hỏi; Người soạn; Ngày gửi Bộ Tư pháp ("—" khi chưa gửi); Người xử lý hiện tại; Căn cứ pháp lý ("—" khi trống); Tiêu đề câu hỏi; Nội dung câu hỏi.<br>- Khối Tài liệu đính kèm: Data grid (Read-only), tiêu đề "Tài liệu đính kèm" có icon đính kèm; cột STT, Tên tài liệu, văn bản, File đính kèm (icon loại tệp, tên tệp; không có tệp: `--`), Thao tác (icon `Xem file`: mở tệp theo quy tắc xem file tại [BR-FILE-014]; icon `Tải file`: tải tệp về máy). Không có tài liệu: không hiển thị khối. |
| **II. Lý do trả lại** | Section | - | Ẩn | Control UI: Section (Read-only).<br>- Chỉ hiển thị khi trạng thái `Bị trả lại`. |
| **III. Câu trả lời của Bộ Tư pháp** | Section | - | Ẩn | Control UI: Section (Read-only).<br>- Chỉ hiển thị khi đã có câu trả lời.<br>- Gồm: Người trả lời; Thời điểm trả lời; Cập nhật lần cuối ("[Họ tên] - [hh:mm dd/mm/yyyy]", chỉ hiển thị khi câu trả lời đã được cập nhật); Nội dung trả lời (nội dung mới nhất).<br>- Khối Văn bản trả lời đính kèm: Data grid (Read-only), tiêu đề "Văn bản trả lời đính kèm"; cột và thao tác như khối Tài liệu đính kèm tại mục I. Không có tài liệu: không hiển thị khối. |
| **IV. Lịch sử xử lý** | Timeline | - | - | Control UI: Timeline (Read-only).<br>- Mỗi dòng: Thao tác - Người thực hiện; Nội dung (nếu có); Thời điểm.<br>- Sắp xếp mới nhất lên đầu. |
| Nút thao tác | Button | - | Theo người xử lý hiện tại | Control UI: Button, đặt cuối trang, căn phải.<br>- Luôn có `Đóng`, đứng đầu thanh nút; các nút còn lại xếp sau `Đóng` theo thứ tự liệt kê dưới đây (câu hỏi chờ duyệt: `Đóng`, `Trả lại`, `Duyệt, …`).<br>- Các nút còn lại chỉ hiển thị khi câu hỏi đang chờ người dùng xử lý ([Quy tắc 2 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)) và người dùng được phân quyền thao tác tương ứng tại [Hỏi đáp - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-hoi-dap):<br>+ `Bị trả lại`: `Xóa`, `Sửa`, `Trình [Lãnh đạo Phòng/Lãnh đạo Sở]` (theo quy tắc 3).<br>+ `Chờ Lãnh đạo Phòng duyệt`: `Trả lại`, `Duyệt, trình Lãnh đạo Sở`.<br>+ `Chờ Lãnh đạo Sở duyệt`: `Trả lại`, `Duyệt, gửi Bộ Tư pháp`.<br>+ `Chờ Lãnh đạo Cục phân công`, `Chờ Lãnh đạo Phòng phân công`: `Phân công`.<br>+ `Đang trả lời`: `Trả lời`.<br>- Câu hỏi `Đã trả lời`: người dùng được phân quyền Cập nhật câu trả lời, là người đã gửi câu trả lời hoặc người được giao trả lời, có thêm `Cập nhật trả lời`. |

##### 4.3.3.31.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Đóng | Button | Đóng trang, quay về [MH01 - Màn hình Danh sách hỏi đáp nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh01). |
| 2 | Sửa | Button | Đóng MH03, mở [MH02 - Màn hình Thêm mới / Sửa câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh02) ở chế độ sửa (chỉ hiển thị trang MH02). |
| 3 | Xóa | Button | Như chức năng Xóa tại [MH01 - Màn hình Danh sách hỏi đáp nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh01). |
| 4 | Trình Lãnh đạo Phòng / Trình Lãnh đạo Sở | Button | Chuyển trạng thái và đơn vị đang xử lý theo [Quy tắc 3 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung), xóa lý do trả lại; ghi lịch sử `Trình [Lãnh đạo Phòng/Lãnh đạo Sở]`; thông báo "Đã trình [Lãnh đạo Phòng/Lãnh đạo Sở] câu hỏi [Mã câu hỏi]". |
| 5 | Duyệt, trình Lãnh đạo Sở | Button | Hiển thị popup "Xác nhận trình", nội dung "Duyệt và trình Lãnh đạo Sở câu hỏi [Mã câu hỏi]?", nút `Hủy`, `Đồng ý`. Người dùng chọn `Đồng ý`:<br>**TH1 - Câu hỏi đã được người khác xử lý**: câu hỏi không còn ở trạng thái `Chờ Lãnh đạo Phòng duyệt` hoặc không còn chờ người dùng xử lý (quy tắc 2). Hệ thống hiển thị [MSG-ERR-BTNN-HDNV-001] dạng Toast, đóng MH03 và tải lại danh sách tại [MH01 - Màn hình Danh sách hỏi đáp nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh01). Không lưu.<br>**TH Hợp lệ**: câu hỏi chuyển `Chờ Lãnh đạo Sở duyệt`, đơn vị đang xử lý chuyển thành Sở Tư pháp của câu hỏi; ghi lịch sử `Duyệt, trình Lãnh đạo Sở`; thông báo "Đã trình Lãnh đạo Sở câu hỏi [Mã câu hỏi]". |
| 6 | Duyệt, gửi Bộ Tư pháp | Button | Hiển thị popup "Xác nhận gửi", nội dung "Duyệt và gửi câu hỏi [Mã câu hỏi] lên Bộ Tư pháp?", nút `Hủy`, `Đồng ý`. Người dùng chọn `Đồng ý`:<br>**TH1 - Câu hỏi đã được người khác xử lý**: câu hỏi không còn ở trạng thái `Chờ Lãnh đạo Sở duyệt` hoặc không còn chờ người dùng xử lý (quy tắc 2). Hệ thống hiển thị [MSG-ERR-BTNN-HDNV-001] dạng Toast, đóng MH03 và tải lại danh sách tại MH01. Không lưu.<br>**TH Hợp lệ**: câu hỏi chuyển `Chờ Lãnh đạo Cục phân công`, đơn vị đang xử lý chuyển thành Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, `Ngày gửi` = ngày hiện tại; ghi lịch sử `Duyệt, gửi Bộ Tư pháp`; thông báo "Đã gửi câu hỏi [Mã câu hỏi] lên Bộ Tư pháp". |
| 7 | Trả lại | Button | Mở [Popup Trả lại - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-popup-tra-lai). |
| 8 | Phân công | Button | Mở [Popup Phân công - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-popup-phan-cong). |
| 9 | Trả lời | Button | Mở [Popup Trả lời - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-popup-tra-loi). |
| 10 | Cập nhật trả lời | Button | Mở [Popup Trả lời - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-popup-tra-loi) ở chế độ cập nhật. |

---

<a id="hdnv-popup-tra-lai"></a>
#### 4.3.3.31.6. Popup Trả lại

##### 4.3.3.31.6.1. Màn hình

![Popup Trả lại](images/HDNV_POPUP_Tra_lai.png)

##### 4.3.3.31.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | - | Control UI: Label (Read-only).<br>- "Trả lại câu hỏi [Mã câu hỏi]". |
| Lý do trả lại | Text(2000) | Có | Trống | Control UI: Textarea.<br>- Tối đa 2000 ký tự. |

##### 4.3.3.31.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Button | Đóng popup, không lưu. |
| 2 | Trả lại | Button | **TH1 - Bỏ trống Lý do trả lại**: tô viền đỏ, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dạng Inline dưới ô, focus trường; không lưu.<br>**TH2 - Câu hỏi đã được người khác xử lý**: câu hỏi không còn ở trạng thái đã mở hoặc không còn chờ người dùng xử lý (quy tắc 2). Hệ thống hiển thị [MSG-ERR-BTNN-HDNV-001] dạng Toast, đóng popup và [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03), tải lại danh sách tại MH01. Không lưu.<br>**TH Hợp lệ**: câu hỏi chuyển `Bị trả lại`, lưu lý do; ghi lịch sử `Trả lại` kèm lý do; đóng popup và [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03); thông báo "Đã trả lại câu hỏi [Mã câu hỏi]". |

---

<a id="hdnv-popup-phan-cong"></a>
#### 4.3.3.31.7. Popup Phân công

##### 4.3.3.31.7.1. Màn hình

![Popup Phân công](images/HDNV_POPUP_Phan_cong.png)

##### 4.3.3.31.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | - | Control UI: Label (Read-only).<br>- "Phân công xử lý câu hỏi [Mã câu hỏi]". |
| Đơn vị đang phân công | String(255) | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Dòng dưới tiêu đề popup: "Đơn vị đang phân công: [Tên đơn vị đang xử lý câu hỏi]"; giống trường `Thông tin ngữ cảnh` tại [MH05 - Popup Phân công xử lý hồ sơ - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-mh05-phan-cong). |
| Hình thức | Enum(String(50)) | Có | `Phân công` | Control UI: Radio button, chọn 01; giống trường `Hình thức` tại [MH05 - Popup Phân công xử lý hồ sơ - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-mh05-phan-cong).<br>- Gồm 02 giá trị: `Phân công`, `Chuyển chuyên viên phụ trách trực tiếp`; áp dụng cho câu hỏi `Chờ Lãnh đạo Cục phân công` và `Chờ Lãnh đạo Phòng phân công`.<br>- Mặc định `Phân công`; giá trị `Phân công` hiển thị mờ thì mặc định `Chuyển chuyên viên phụ trách trực tiếp`.<br>- `Phân công`: chỉ cho phép chọn khi danh sách `Đơn vị nhận` có ít nhất 01 đơn vị; trường hợp khác hiển thị mờ. Dòng mô tả (giống Tiếp nhận hồ sơ, dùng chung cho câu hỏi `Chờ Lãnh đạo Cục phân công` và `Chờ Lãnh đạo Phòng phân công`): "Giao đơn vị trực thuộc cấp dưới trực tiếp"; hiển thị mờ: "Không có đơn vị trực thuộc có người được phân quyền Phân công".<br>- `Chuyển chuyên viên phụ trách trực tiếp`: dòng mô tả "Giao 01 chuyên viên của đơn vị đang phân công trả lời".<br>- Chọn `Phân công`: hiển thị `Đơn vị nhận`, `Lãnh đạo nhận`; ẩn `Chuyên viên xử lý`. Chọn `Chuyển chuyên viên phụ trách trực tiếp`: hiển thị `Chuyên viên xử lý`; ẩn `Đơn vị nhận`, `Lãnh đạo nhận`. |
| Đơn vị nhận | Enum(String(255)) | Có (khi hiển thị) | Trống | Control UI: Combobox có tìm kiếm, chọn 01; giống trường `Đơn vị nhận` tại [MH05 - Popup Phân công xử lý hồ sơ - Tiếp nhận hồ sơ - Công tác bồi thường nhà nước (Website Quản trị)](SRS_BTNN_GiaiQuyetBT_TiepNhan_YCBT.md#tn-mh05-phan-cong).<br>- Chỉ hiển thị khi `Hình thức` = `Phân công`.<br>- Placeholder: `Chọn đơn vị nhận...`.<br>- Danh sách:<br>&nbsp;&nbsp;+ Câu hỏi `Chờ Lãnh đạo Cục phân công`: các phòng thuộc Bộ Tư pháp (đơn vị có Loại cơ quan `Phòng`, `Ban` hoặc `Văn phòng` trên toàn bộ cây đơn vị của Bộ Tư pháp tại [Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md), gồm phòng thuộc Cục, Vụ), trừ đơn vị đang xử lý câu hỏi ([Quy tắc 3 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung)) (sửa 17/11/2026 theo yêu cầu người dùng).<br>&nbsp;&nbsp;+ Câu hỏi `Chờ Lãnh đạo Phòng phân công`: chỉ các đơn vị trực thuộc cấp dưới trực tiếp của đơn vị đang xử lý câu hỏi (phòng của Lãnh đạo Phòng) (sửa 17/11/2026 theo yêu cầu người dùng).<br>- Chỉ liệt kê đơn vị có ít nhất 01 tài khoản `Đang hoạt động` được phân quyền Phân công trả lời, theo [Phân công, Thu hồi theo quyền và đơn vị - Phân quyền hệ thống BTNN - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Bồi%20thường%20nhà%20nước/05_Phan_quyen_he_thong_BTNN.md#pq-phan-cong-thu-hoi) (sửa 17/11/2026).<br>- Tìm kiếm gần đúng, không phân biệt hoa thường theo Mã đơn vị hoặc Tên đơn vị; không có đơn vị phù hợp: hiển thị "Không tìm thấy đơn vị phù hợp".<br>- Đổi `Đơn vị nhận`: xóa các giá trị đã chọn tại `Lãnh đạo nhận`. |
| Lãnh đạo nhận | List(String(255)) | Không | Trống | Control UI: Combobox có tìm kiếm, chọn nhiều; giống trường `Lãnh đạo nhận` tại MH05 - Tiếp nhận hồ sơ.<br>- Chỉ hiển thị khi `Hình thức` = `Phân công`.<br>- Placeholder: `Chọn Lãnh đạo nhận (không bắt buộc)...`; hiển thị mờ khi chưa chọn `Đơn vị nhận`.<br>- Danh sách: các tài khoản `Đang hoạt động` thuộc `Đơn vị nhận`, được phân quyền Phân công trả lời.<br>- Hiển thị dạng "[Họ tên] - [Chức vụ]"; giá trị đã chọn hiển thị dạng thẻ, mỗi thẻ có nút xóa.<br>- Dòng hướng dẫn dưới trường: "Để trống: giao mọi người được phân quyền Phân công trả lời của đơn vị nhận." |
| Chuyên viên xử lý | Enum(String(255)) | Có (khi hiển thị) | Trống | Control UI: Combobox có tìm kiếm, chọn 01; giống trường `Cán bộ chủ trì` tại MH05 - Tiếp nhận hồ sơ.<br>- Chỉ hiển thị khi `Hình thức` = `Chuyển chuyên viên phụ trách trực tiếp`.<br>- Placeholder: `Chọn chuyên viên xử lý...`.<br>- Danh sách: các tài khoản `Đang hoạt động`, được phân quyền Trả lời câu hỏi, không thuộc Nhóm Lãnh đạo theo [Nhóm Lãnh đạo của đơn vị - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_tai_khoan_can_bo.md#tkcb-nhom-lanh-dao), thuộc:<br>&nbsp;&nbsp;+ Câu hỏi `Chờ Lãnh đạo Cục phân công`: các phòng thuộc Bộ Tư pháp (đơn vị có Loại cơ quan `Phòng`, `Ban` hoặc `Văn phòng` trên toàn bộ cây đơn vị của Bộ Tư pháp tại [Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](../01_Quan_tri_he_thong/Quan_ly_co_cau_to_chuc.md), gồm phòng thuộc Cục, Vụ) (sửa 17/11/2026 theo yêu cầu người dùng).<br>&nbsp;&nbsp;+ Câu hỏi `Chờ Lãnh đạo Phòng phân công`: chỉ đơn vị đang xử lý câu hỏi (phòng của Lãnh đạo Phòng) và các đơn vị trực thuộc của đơn vị đó; không gồm chuyên viên phòng khác (sửa 17/11/2026 theo yêu cầu người dùng).<br>- Hiển thị dạng "[Họ tên] - [Chức vụ] ([Tên phòng])"; tìm kiếm gần đúng, không phân biệt hoa thường theo Họ tên; không có cán bộ phù hợp: hiển thị "Không tìm thấy cán bộ phù hợp". |
| Ý kiến chỉ đạo | Text(2000) | Không | Trống | Control UI: Textarea.<br>- Tối đa 2000 ký tự. |

##### 4.3.3.31.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Button | Đóng popup, không lưu. |
| 2 | Phân công | Button | **TH1 - Bỏ trống trường bắt buộc**: chưa chọn `Đơn vị nhận` (`Hình thức` = `Phân công`) hoặc `Chuyên viên xử lý` (`Hình thức` = `Chuyển chuyên viên phụ trách trực tiếp`). Hệ thống tô viền đỏ, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dạng Inline dưới ô; không lưu.<br>**TH2 - Câu hỏi đã được người khác xử lý**: câu hỏi không còn ở trạng thái đã mở hoặc không còn chờ người dùng xử lý (quy tắc 2). Hệ thống hiển thị [MSG-ERR-BTNN-HDNV-001] dạng Toast, đóng popup và MH03, tải lại danh sách tại MH01. Không lưu.<br>**TH3 - `Đơn vị nhận`, `Lãnh đạo nhận` hoặc `Chuyên viên xử lý` không còn hợp lệ** (kiểm tra tại máy chủ khi xác nhận: không còn `Đang hoạt động`, không còn thuộc đơn vị, không còn quyền theo mô tả trường, hoặc `Chuyên viên xử lý` đã thuộc Nhóm Lãnh đạo): Hệ thống hiển thị [MSG-ERR-BTNN-LXL-020] (`Đơn vị nhận`, `Lãnh đạo nhận`) hoặc [MSG-ERR-BTNN-HDNV-002] (`Chuyên viên xử lý`), tải lại danh sách lựa chọn; không lưu.<br>**TH Hợp lệ**:<br>- `Hình thức` = `Phân công`: Hệ thống lưu `Đơn vị nhận`, `Lãnh đạo nhận` và chuyển đơn vị đang xử lý thành `Đơn vị nhận`. Câu hỏi chuyển (hoặc giữ) `Chờ Lãnh đạo Phòng phân công`, Hệ thống ghi lịch sử `Phân công Lãnh đạo Phòng`, nội dung "Giao [Đơn vị nhận] - [Họ tên Lãnh đạo nhận]. [Ý kiến chỉ đạo]" (không chọn `Lãnh đạo nhận`: "Giao [Đơn vị nhận] - Lãnh đạo đơn vị. [Ý kiến chỉ đạo]"); thông báo "Đã phân công [Đơn vị nhận] xử lý câu hỏi [Mã câu hỏi]".<br>- `Hình thức` = `Chuyển chuyên viên phụ trách trực tiếp`: Hệ thống lưu người được giao trả lời; đơn vị đang xử lý chuyển thành phòng của chuyên viên được giao. Câu hỏi chuyển `Đang trả lời`, Hệ thống ghi lịch sử `Phân công Chuyên viên`, nội dung "Giao [Họ tên]. [Ý kiến chỉ đạo]"; thông báo "Đã phân công [Họ tên] xử lý câu hỏi [Mã câu hỏi]".<br>- Không có ý kiến chỉ đạo: bỏ phần ". [Ý kiến chỉ đạo]".<br>- Đóng popup và [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03). |

---

<a id="hdnv-popup-tra-loi"></a>
#### 4.3.3.31.8. Popup Trả lời

##### 4.3.3.31.8.1. Màn hình

![Popup Trả lời](images/HDNV_POPUP_Tra_loi.png)

![Popup Trả lời - chế độ Cập nhật trả lời](images/HDNV_POPUP_Cap_nhat_tra_loi.png)

##### 4.3.3.31.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(255) | - | - | Control UI: Label (Read-only).<br>- "Trả lời câu hỏi [Mã câu hỏi]"; chế độ cập nhật: "Cập nhật trả lời câu hỏi [Mã câu hỏi]".<br>- Chế độ cập nhật: `Nội dung trả lời`, `Văn bản trả lời đính kèm` điền sẵn theo câu trả lời hiện tại; nút `Gửi trả lời` đổi thành `Lưu cập nhật`. |
| Câu hỏi | Text | - | Theo dữ liệu | Control UI: Text (Read-only).<br>- Tiêu đề (in đậm) và nội dung câu hỏi. |
| Nội dung trả lời | Text(4000) | Có | Trống | Control UI: Textarea.<br>- Tối đa 4000 ký tự. |
| Văn bản trả lời đính kèm | List(Object) | Không | 01 dòng trống | Control UI: Data grid nhập liệu (bảng chuẩn Tài liệu đính kèm BTNN), tiêu đề "Văn bản trả lời đính kèm" có icon đính kèm.<br>- Cột, nút `Thêm tài liệu`, thao tác và quy tắc tệp (`.pdf`, `.doc`, `.docx`, tối đa 50MB/tệp, tối đa 10 tài liệu) như mục II. Tài liệu đính kèm tại [MH02 - Màn hình Thêm mới / Sửa câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh02).<br>- Áp dụng [BR-FILE-014]: sai định dạng hiển thị [MSG-ERR-FILE-007], vượt dung lượng hiển thị [MSG-ERR-FILE-006]. |

##### 4.3.3.31.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Button | Đóng popup, không lưu. |
| 2 | Gửi trả lời | Button | **TH1 - Bỏ trống Nội dung trả lời**: tô viền đỏ, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc", focus trường; không lưu.<br>**TH2 - Dòng Văn bản trả lời đính kèm thiếu `Tên tài liệu, văn bản` hoặc tệp**: tô viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] "Đây là trường bắt buộc" dưới ô, focus ô lỗi đầu tiên; không lưu.<br>**TH3 - Quá 10 tài liệu**: thông báo "Hệ thống chỉ hỗ trợ tối đa 10 tài liệu."; không lưu.<br>**TH Hợp lệ**: lưu câu trả lời (nội dung, danh sách tài liệu, người trả lời, thời điểm), câu hỏi chuyển `Đã trả lời`; ghi lịch sử `Gửi trả lời`; đóng popup và [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03); thông báo "Đã gửi trả lời câu hỏi [Mã câu hỏi]". |
| 3 | Lưu cập nhật | Button | Chế độ cập nhật; kiểm tra như TH1 - TH3 của `Gửi trả lời`.<br>**TH4 - Không có thay đổi** (nội dung trả lời và tên tệp đính kèm như cũ): đóng popup, thông báo "Câu trả lời không có thay đổi."; không ghi lịch sử.<br>**TH Hợp lệ**: lưu nội dung, danh sách tài liệu mới, người cập nhật và thời điểm cập nhật; câu hỏi giữ `Đã trả lời`; ghi lịch sử `Cập nhật trả lời` theo [Quy tắc 8 - Quy tắc chung - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-quy-tac-chung); đóng popup và [MH03 - Màn hình Chi tiết câu hỏi nghiệp vụ - Hỏi đáp nghiệp vụ - Công tác bồi thường nhà nước (Website Quản trị)](#hdnv-mh03); thông báo "Đã cập nhật trả lời câu hỏi [Mã câu hỏi]". |
