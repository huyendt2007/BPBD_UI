#### 4.3.1.22. Cấu hình luồng phân công/ký duyệt

<a id="chl-muc-dich" name="chl-muc-dich"></a>
##### 4.3.1.22.1. Mục đích

Cho phép người dùng khai báo đường đi của hồ sơ phân hệ Bồi thường nhà nước dưới dạng các luồng có mã. Mỗi luồng gắn với 01 hoặc nhiều nghiệp vụ và gồm các bước (cấp) xử lý theo thứ tự.

- Luồng `Phân công`: hồ sơ được tiếp nhận tại nơi xử lý của bước 1 và được chuyển xuống nơi xử lý của các bước tiếp theo.
- Luồng `Ký duyệt`: hồ sơ được trình lên các cấp phê duyệt, từ cấp 1 là cấp sát cán bộ chủ trì tới cấp cuối là cấp cao nhất; mỗi cấp được thiết lập có ký số hay không.
- Mỗi bước (cấp) xác định nơi xử lý theo Loại tổ chức và/hoặc Đơn vị, người xử lý theo Nhóm NSD và/hoặc Chức vụ.
- Mỗi lần thay đổi các bước của luồng, Hệ thống tạo 01 phiên bản mới; hồ sơ đã vào luồng tiếp tục xử lý theo phiên bản cũ.
- Chức năng gồm: tra cứu danh sách luồng, xem chi tiết và lịch sử phiên bản, thêm mới, cập nhật, tạm ngưng hoặc kích hoạt lại, xóa luồng.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Cấu hình luồng phân công/ký duyệt - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-cau-hinh-luong).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị theo [MH01 - Màn hình Đăng nhập cán bộ - Đăng nhập cán bộ - Quản trị hệ thống (Website Quản trị)](Dang_nhap_can_bo.md).
- Cây đơn vị và nhóm người dùng đã được khai báo tại [Quản lý cơ cấu tổ chức - Quản lý cơ cấu tổ chức - Quản trị hệ thống (Website Quản trị)](Quan_ly_co_cau_to_chuc.md) và [Quản lý nhóm người dùng - Quản lý nhóm người dùng - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhom_nguoi_dung.md).
- Danh mục [DM_57] và [DM_58] đã được khai báo.

<a id="chl-quy-tac" name="chl-quy-tac"></a>
*c. Quy tắc chung*

| STT | Quy tắc | Mô tả |
| :-- | :--- | :--- |
| 1 | <a id="chl-qt-loai-luong" name="chl-qt-loai-luong"></a>Loại luồng | - Gồm 02 giá trị:<br>+ `Phân công`: tối thiểu 02 bước, tối đa 10 bước; bước 1 là bước tiếp nhận.<br>+ `Ký duyệt`: tối thiểu 01 cấp, tối đa 10 cấp; cấp 1 là cấp sát cán bộ chủ trì, cấp cuối là cấp cao nhất.<br>- Người dùng không chọn Loại luồng. Hệ thống xác định Loại luồng theo các nghiệp vụ đã chọn tại quy tắc 2:<br>+ Mọi nghiệp vụ đã chọn là nghiệp vụ Phân công: Loại luồng là `Phân công`.<br>+ Không có nghiệp vụ Phân công: Loại luồng là `Ký duyệt`.<br>- Một luồng không được chọn lẫn nghiệp vụ Phân công với nghiệp vụ khác. |
| 2 | <a id="chl-qt-nghiep-vu" name="chl-qt-nghiep-vu"></a>Nghiệp vụ | - Mỗi luồng chọn 01 hoặc nhiều nghiệp vụ trong danh sách cố định dưới đây, chia theo nhóm. Nghiệp vụ có ghi chú `(Phân công)` là nghiệp vụ Phân công.<br>- Nhóm `Tiếp nhận hồ sơ`:<br>+ `Phân công tiếp nhận hồ sơ xác định cơ quan` (Phân công)<br>+ `Phân công tiếp nhận hồ sơ yêu cầu bồi thường` (Phân công)<br>+ `Ký giấy tiếp nhận hồ sơ xác định cơ quan`<br>+ `Ký giấy tiếp nhận hồ sơ yêu cầu bồi thường`<br>- Nhóm `Xác định cơ quan giải quyết bồi thường`:<br>+ `Ký duyệt kết quả xác định cơ quan giải quyết bồi thường`<br>+ `Ký duyệt yêu cầu bổ sung hồ sơ xác định cơ quan`<br>+ `Ký duyệt không thụ lý hồ sơ xác định cơ quan`<br>- Nhóm `Giải quyết yêu cầu bồi thường`:<br>+ `Ký duyệt thông báo thụ lý`<br>+ `Ký duyệt yêu cầu bổ sung hồ sơ`<br>+ `Ký duyệt thông báo không thụ lý`<br>+ `Ký duyệt chuyển cơ quan giải quyết bồi thường`<br>+ `Ký duyệt quyết định cử người giải quyết`<br>+ `Ký duyệt thông báo dừng giải quyết`<br>+ `Ký duyệt hoãn giải quyết`<br>+ `Ký duyệt tạm đình chỉ giải quyết`<br>+ `Ký duyệt tiếp tục giải quyết`<br>+ `Ký duyệt đình chỉ giải quyết`<br>+ `Ký duyệt yêu cầu cung cấp tài liệu, chứng cứ`<br>- Nhóm `Phục hồi danh dự`:<br>+ `Phân công cử người phục hồi danh dự` (Phân công)<br>+ `Ký duyệt cán bộ chủ động phục hồi danh dự`<br>+ `Ký duyệt thông báo phục hồi danh dự`<br>- Nhóm `Quyết định giải quyết bồi thường`:<br>+ `Ký duyệt quyết định giải quyết bồi thường`<br>+ `Ký duyệt hủy quyết định giải quyết bồi thường`<br>+ `Ký duyệt sửa chữa, bổ sung quyết định`<br>- Nhóm `Kinh phí bồi thường`:<br>+ `Ký duyệt quyết định tạm ứng kinh phí`<br>+ `Ký duyệt thông báo chi trả, cấp kinh phí`<br>- Nhóm `Xem xét trách nhiệm hoàn trả`:<br>+ `Ký duyệt quyết định thành lập Hội đồng`<br>+ `Ký duyệt quyết định hoàn trả`<br>+ `Ký duyệt quyết định giảm mức hoàn trả`<br>+ `Ký duyệt quyết định miễn hoàn trả`<br>+ `Ký duyệt quyết định đình chỉ xem xét hoàn trả`<br>+ `Ký duyệt quyết định chấm dứt xem xét hoàn trả`<br>- Nhóm `Báo cáo công tác`:<br>+ `Ký duyệt báo cáo công tác BTNN`<br>- Nhóm `Hỏi đáp`:<br>+ `Ký duyệt câu hỏi nghiệp vụ`<br>- Nhóm `Khác`:<br>+ `Theo dõi vụ việc tại Tòa án` |
| 3 | Mã luồng | - Hệ thống tự sinh Mã luồng khi Thêm mới, duy nhất trên toàn hệ thống, dùng chung cho cả 02 loại luồng.<br>- Mã luồng không sửa được. |
| 4 | <a id="chl-qt-noi-xu-ly" name="chl-qt-noi-xu-ly"></a>Nơi xử lý của bước | - Mỗi bước (cấp) phải chọn Loại tổ chức theo [DM_57] và/hoặc Đơn vị trên cây Cơ cấu tổ chức.<br>- Khi đã chọn Loại tổ chức, Hệ thống chỉ cho chọn đơn vị thuộc Loại tổ chức đó. Người dùng đổi Loại tổ chức thì Hệ thống bỏ các đơn vị khác loại đã chọn.<br>- Khi người dùng chỉ chọn Đơn vị và mọi đơn vị đã chọn cùng 01 Loại tổ chức, Hệ thống tự điền Loại tổ chức đó.<br>- Đơn vị đã chọn phải đang hoạt động và thuộc Loại tổ chức đã chọn. |
| 5 | <a id="chl-qt-nguoi-xu-ly" name="chl-qt-nguoi-xu-ly"></a>Người xử lý của bước | - Mỗi bước (cấp) phải chọn ít nhất 01 Nhóm NSD hoặc 01 Chức vụ theo [DM_58].<br>- Chọn nhiều giá trị thì cán bộ thuộc bất kỳ nhóm nào hoặc có bất kỳ chức vụ nào đã chọn đều là người xử lý của bước.<br>- Danh sách Chức vụ lọc theo Loại tổ chức của bước, hoặc theo Loại tổ chức của các đơn vị đã chọn khi bước chưa chọn Loại tổ chức. Người dùng đổi nơi xử lý thì Hệ thống bỏ các chức vụ không còn thuộc Loại tổ chức của bước. |
| 6 | <a id="chl-qt-phan-cong" name="chl-qt-phan-cong"></a>Ràng buộc riêng của luồng `Phân công` | - 02 bước liền nhau không được trùng nơi xử lý. Hai bước trùng nhau khi cùng chọn đúng một tập đơn vị, hoặc cùng chỉ chọn một Loại tổ chức.<br>- Đơn vị của bước sau phải thuộc nhánh con, không gồm chính đơn vị đó, của một đơn vị đã chọn ở bước gần nhất phía trước có chọn đơn vị.<br>- Thuộc tính `Ký số` không áp dụng. |
| 7 | Ký số (luồng `Ký duyệt`) | - Mỗi cấp có thuộc tính `Ký số`, mặc định không bật.<br>- Cấp bật `Ký số`: Lãnh đạo cấp đó phê duyệt và ký số các văn bản đính kèm phiếu trình. |
| 8 | <a id="chl-qt-trung" name="chl-qt-trung"></a>Chống trùng luồng | - Mỗi nghiệp vụ chỉ có 01 luồng ở trạng thái `Hoạt động` cùng Loại luồng cho mỗi nơi bắt đầu. Nơi bắt đầu là nơi xử lý của bước 1 (luồng `Phân công`) hoặc cấp 1 (luồng `Ký duyệt`).<br>- Hai luồng bị coi là trùng khi đồng thời: cùng Loại luồng; có ít nhất 01 nghiệp vụ chung; cùng trạng thái `Hoạt động`; nơi bắt đầu trùng nhau.<br>- Nơi bắt đầu trùng nhau khi cả hai cùng chọn Đơn vị và có ít nhất 01 đơn vị chung, hoặc cả hai chỉ chọn Loại tổ chức và cùng Loại tổ chức.<br>- Hệ thống chỉ kiểm tra khi lưu luồng có Trạng thái `Hoạt động` và khi `Kích hoạt` luồng `Tạm ngưng`. |
| 9 | <a id="chl-qt-phien-ban" name="chl-qt-phien-ban"></a>Phiên bản | - Thêm mới luồng: Hệ thống tạo phiên bản 1, có hiệu lực từ thời điểm Lưu.<br>- Lưu cập nhật: Hệ thống so các bước với phiên bản đang áp dụng theo thứ tự bước. Trong mỗi bước, Hệ thống so Loại tổ chức, tập Đơn vị, tập Nhóm NSD, tập Chức vụ và `Ký số`, không xét thứ tự trong tập. Đổi thứ tự bước cũng là thay đổi.<br>- Các bước có thay đổi: phiên bản đang áp dụng hết hiệu lực tại thời điểm Lưu. Hệ thống tạo phiên bản mới, số bằng số phiên bản lớn nhất cộng 1, có hiệu lực từ thời điểm Lưu.<br>- Chỉ đổi Tên luồng, Nghiệp vụ, Trạng thái, Ghi chú: Hệ thống không tạo phiên bản mới.<br>- Hồ sơ đã vào luồng tiếp tục xử lý theo phiên bản đã gắn; phiên bản mới chỉ áp dụng cho hồ sơ phát sinh sau thời điểm Lưu. |
| 10 | Tạm ngưng, Kích hoạt, Xóa | - `Tạm ngưng` chuyển luồng sang trạng thái `Tạm ngưng`; `Kích hoạt` chuyển luồng sang trạng thái `Hoạt động` sau khi kiểm tra trùng theo quy tắc 8.<br>- Đổi trạng thái không tạo phiên bản mới.<br>- `Xóa` thực hiện được ở mọi trạng thái. Luồng đã xóa không hiển thị trên [MH01 - Màn hình Danh sách luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh01) và không được chọn tại [MH03 - Popup Lấy theo luồng tiếp nhận - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh03). |
| 11 | Hiệu lực | - Cấu hình có hiệu lực ngay sau khi Lưu. |

---

<a id="chl-mh01" name="chl-mh01"></a>
##### 4.3.1.22.2. MH01 - Màn hình Danh sách luồng

###### 4.3.1.22.2.1. Màn hình

![MH01 - Màn hình Danh sách luồng](images/CHL_MH01_Danh_sach.png)

###### 4.3.1.22.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | - | - | `CẤU HÌNH LUỒNG PHÂN CÔNG/KÝ DUYỆT BTNN` | Control UI: Page Header. |
| **I. Khối Lọc, tìm kiếm** | - | - | - | Control UI: Section.<br>- Các ô lọc xếp lưới 04 cột.<br>- Nút `Thu gọn` ở góc phải khối dùng để ẩn hoặc hiện khối; giá trị đã nhập được giữ nguyên.<br>- Các tiêu chí có dữ liệu kết hợp theo điều kiện AND. |
| Mã luồng | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã luồng`.<br>- Tìm gần đúng theo Mã luồng, không phân biệt chữ hoa, chữ thường, tự bỏ khoảng trắng đầu và cuối. |
| Tên luồng | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên luồng`.<br>- Tìm gần đúng theo Tên luồng, không phân biệt chữ hoa, chữ thường, không phân biệt dấu, tự bỏ khoảng trắng đầu và cuối. |
| Loại luồng | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `Phân công`<br>+ `Ký duyệt`<br>- Lọc chính xác. |
| Nghiệp vụ | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- Gồm `Tất cả` và các nghiệp vụ theo [Nghiệp vụ - Quy tắc chung - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-qt-nghiep-vu), hiển thị theo nhóm.<br>- Lọc luồng có chứa nghiệp vụ đã chọn. |
| Trạng thái | Enum(String(20)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm:<br>+ `Tất cả`<br>+ `Hoạt động`<br>+ `Tạm ngưng`<br>- Lọc chính xác. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Icon phễu lọc có dấu x. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Icon kính lúp. |
| **II. Bảng danh sách luồng** | - | - | 10 dòng/trang | Control UI: Data grid.<br>- Nút `Thêm mới` đặt trên lưới, căn phải.<br>- Không gồm luồng đã xóa.<br>- Sắp xếp mặc định theo Ngày cập nhật giảm dần.<br>- Rê chuột lên một dòng: con trỏ chuột đổi thành bàn tay.<br>- Căn lề theo [Quy chuẩn Hiển thị Lưới danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-hien-thi-luoi-danh-sach).<br>- Bảng rộng hơn màn hình thì cuộn ngang; cột `Thao tác` cố định bên phải.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng theo [MSG-INF-SYS-001]. |
| Thêm mới | - | - | - | Control UI: Button.<br>- Icon dấu cộng.<br>- Chỉ hiển thị khi người dùng được phân quyền thao tác tương ứng. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục giữa các trang. |
| Mã luồng | String(50) | - | Theo bản ghi | Control UI: Link.<br>- Chữ màu xanh, đậm. |
| Tên luồng | String(255) | - | Theo bản ghi | Control UI: Label. |
| Loại luồng | Enum(String(20)) | - | Theo bản ghi | Control UI: Label.<br>- `Phân công` hoặc `Ký duyệt`. |
| Nghiệp vụ | List(Enum(String(50))) | - | Theo bản ghi | Control UI: Badge.<br>- Mỗi nghiệp vụ của luồng hiển thị 01 nhãn nền xanh dương nhạt, xuống dòng theo độ rộng cột. |
| Phiên bản | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Số phiên bản đang áp dụng của luồng. |
| Các bước | String(2000) | - | Theo bản ghi | Control UI: Label.<br>- Các bước của phiên bản đang áp dụng, theo thứ tự, nối bằng ` → `.<br>- Mỗi bước hiển thị tên các đơn vị đã chọn; bước chưa chọn đơn vị thì hiển thị tên Loại tổ chức.<br>- Mỗi bước hiển thị tối đa 03 tên đơn vị, phần còn lại hiển thị `+[n] đơn vị`.<br>- Ô hiển thị tối đa 03 dòng, phần dài hơn bị cắt.<br>- Tooltip: hiển thị đầy đủ các bước, mỗi bước 01 dòng dạng `[Số bước]. [Nơi xử lý]`; bước có trên 03 đơn vị thì liệt kê thêm mỗi đơn vị 01 dòng.<br>- Không hiển thị người xử lý. |
| Trạng thái | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nền xanh lá.<br>- `Tạm ngưng`: nền đỏ nhạt. |
| Ngày cập nhật | Date | - | Theo bản ghi | Control UI: Label.<br>- Ngày cập nhật gần nhất của luồng, định dạng `dd/mm/yyyy`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm các nút theo thứ tự:<br>+ `Xem chi tiết`: icon con mắt, luôn hiển thị.<br>+ `Cập nhật`: icon bút.<br>+ `Tạm ngưng`: icon khóa, chỉ hiển thị khi luồng ở trạng thái `Hoạt động`.<br>+ `Kích hoạt`: icon mở khóa, chỉ hiển thị khi luồng ở trạng thái `Tạm ngưng`.<br>+ `Xóa`: icon thùng rác, hiển thị ở mọi trạng thái.<br>- Nút `Cập nhật`, `Tạm ngưng`, `Kích hoạt`, `Xóa` chỉ hiển thị khi người dùng được phân quyền thao tác tương ứng.<br>- Tooltip là tên nút. |
| Phân trang | - | - | Trang 1 | Control UI: Pagination.<br>- Dòng `Hiển thị [từ] - [đến] của [n] bản ghi` bên trái.<br>- Nút chuyển trang và ô số dòng mỗi trang bên phải: `10 / trang`, `20 / trang`, `50 / trang`, `100 / trang`.<br>- Theo [Quy chuẩn Phân trang Danh sách - Danh mục và Phụ lục - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/04_Danh_muc_va_Phu_luc.md#quy-chuan-phan-trang). |

###### 4.3.1.22.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | - Người dùng Click menu `Quản trị hệ thống` > `Cấu hình` > `Cấu hình luồng phân công/ký duyệt`.<br>- Hệ thống mở màn hình trong vùng nội dung, bộ lọc ở giá trị mặc định, tải trang 1. |
| 2 | Tìm kiếm | Button | - Người dùng Click `Tìm kiếm` hoặc nhấn phím Enter tại ô `Mã luồng`, `Tên luồng`.<br>- Hệ thống hiển thị các luồng chưa xóa thỏa mãn đồng thời các tiêu chí lọc; đưa về trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô lọc về giá trị mặc định, rồi tải lại danh sách từ trang 1. |
| 4 | Phân trang | Pagination | - Chuyển trang, đổi số dòng mỗi trang; đổi số dòng thì đưa về trang 1.<br>- Giữ tiêu chí lọc. |
| 5 | Thêm mới | Button | Hệ thống mở [MH02 - Popup Thêm mới / Cập nhật luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh02) ở chế độ Thêm mới. |
| 6 | Xem chi tiết | Icon button | - Người dùng Click nút `Xem chi tiết`, Click `Mã luồng` hoặc Click một dòng, trừ cột `Thao tác`.<br>- Hệ thống mở [MH04 - Popup Chi tiết luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh04) của luồng. |
| 7 | Cập nhật | Icon button | Hệ thống mở MH02 ở chế độ Cập nhật, điền sẵn thông tin của luồng và các bước của phiên bản đang áp dụng. |
| 8 | <a id="chl-doi-trang-thai" name="chl-doi-trang-thai"></a>Tạm ngưng / Kích hoạt | Icon button | Khi người dùng Click nút, Hệ thống hiển thị Popup xác nhận tiêu đề `Xác nhận`, nội dung `Bạn có chắc chắn muốn chuyển luồng tiếp nhận [Mã luồng] sang trạng thái [Trạng thái] không?`, trong đó `[Trạng thái]` là `Tạm ngưng` hoặc `Hoạt động`; nút `Đồng ý` và `Hủy bỏ`. Click `Hủy bỏ` thì đóng Popup, không đổi trạng thái. Click `Đồng ý` thì Hệ thống xử lý theo các trường hợp: |
|  |  |  | **TH1 - Luồng không còn tồn tại**: luồng đã bị xóa. Hệ thống hiển thị `Không tìm thấy bản ghi hoặc bản ghi đã bị xóa.` dạng Toast và tải lại danh sách. |
|  |  |  | **TH2 - Trùng luồng đang hoạt động**: chỉ xét khi `Kích hoạt`, theo [Chống trùng luồng - Quy tắc chung - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-qt-trung). Hệ thống hiển thị `Nghiệp vụ [Tên nghiệp vụ] đã có luồng đang hoạt động cùng loại bắt đầu tại nơi này (bước 1 / cấp 1): [Mã luồng trùng].` dạng Toast. Không đổi trạng thái. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Đổi trạng thái luồng, ghi Ngày cập nhật; không tạo phiên bản mới.<br>- Hiển thị [MSG-SUC-SYS-002] dạng Toast.<br>- Tải lại danh sách, giữ bộ lọc và trang. |
| 9 | Xóa | Icon button | Khi người dùng Click nút, Hệ thống hiển thị Popup xác nhận tiêu đề `Xác nhận xóa bản ghi`, nội dung [MSG-CFM-SYS-001] với `[Tên bản ghi]` là Mã luồng; nút `Đồng ý` màu đỏ và `Hủy bỏ`. Click `Hủy bỏ` thì đóng Popup. Click `Đồng ý` thì Hệ thống xử lý theo các trường hợp: |
|  |  |  | **TH1 - Luồng không còn tồn tại**: xử lý như TH1 của chức năng `Tạm ngưng / Kích hoạt`. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Xóa luồng ở mọi trạng thái; luồng đã xóa không hiển thị trên MH01.<br>- Hiển thị [MSG-SUC-SYS-006] dạng Toast.<br>- Tải lại danh sách, giữ bộ lọc và trang. |

---

<a id="chl-mh02" name="chl-mh02"></a>
##### 4.3.1.22.3. MH02 - Popup Thêm mới / Cập nhật luồng

###### 4.3.1.22.3.1. Màn hình

![MH02 - Popup Thêm mới luồng, luồng Phân công](images/CHL_MH02_Them_moi_luong_Phan_cong.png)

![MH02 - Popup Cập nhật luồng, luồng Ký duyệt](images/CHL_MH02_Cap_nhat_luong_Ky_duyet.png)

![MH02 - Ô chọn Nghiệp vụ, đã chọn nghiệp vụ Phân công](images/CHL_MH02_Chon_nghiep_vu.png)

![MH02 - Ô chọn Đơn vị trên cây Cơ cấu tổ chức](images/CHL_MH02_Chon_don_vi.png)

###### 4.3.1.22.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Popup | - | - | Theo chế độ | Control UI: Heading text.<br>- Popup mở từ nút `Thêm mới`, nút `Cập nhật` tại [MH01 - Màn hình Danh sách luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh01) hoặc nút `Cập nhật` tại [MH04 - Popup Chi tiết luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh04).<br>- Thêm mới: `THÊM MỚI LUỒNG`.<br>- Cập nhật: `CẬP NHẬT LUỒNG`.<br>- Bố cục 02 cột: bên trái là thông tin khai báo, bên phải là khối `Xem trước luồng`. Màn hình hẹp thì khối xem trước xếp dưới.<br>- Thanh tiêu đề và thanh nút cố định khi cuộn. |
| **I. Thông tin chung** | - | - | - | Control UI: Section. |
| Mã luồng | String(50) | - | Theo bản ghi | Control UI: Input text, Disabled.<br>- Chỉ hiển thị ở chế độ Cập nhật, đặt bên trái ô `Tên luồng`. |
| Tên luồng | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Bộ đếm ký tự `[n] / 255` ở góc phải dưới ô.<br>- Tự bỏ khoảng trắng đầu và cuối khi lưu. |
| Nghiệp vụ | List(Enum(String(50))) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox chọn nhiều.<br>- Placeholder: `Chọn một hoặc nhiều nghiệp vụ`.<br>- Danh sách thả xuống có ô tìm kiếm ở đầu, hiển thị nghiệp vụ theo nhóm tại [Nghiệp vụ - Quy tắc chung - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-qt-nghiep-vu); mỗi nghiệp vụ 01 dòng có ô tích.<br>- Nghiệp vụ Phân công có chữ xám ` · Phân công` sau tên.<br>- Khi đã chọn nghiệp vụ Phân công, các nghiệp vụ còn lại bị Disabled. Khi đã chọn nghiệp vụ khác, các nghiệp vụ Phân công bị Disabled.<br>- Giá trị đã chọn hiển thị thành nhãn trong ô, mỗi nhãn có dấu x để bỏ chọn.<br>- Dòng chữ hướng dẫn màu xám ngay dưới ô: `Mỗi nghiệp vụ chỉ có một luồng đang hoạt động cùng loại cho mỗi nơi bắt đầu (bước 1 / cấp 1).` |
| Loại luồng | Enum(String(20)) | - | `Phân công` | Control UI: Radio button, Disabled.<br>- Gồm: `Phân công`, `Ký duyệt`.<br>- Hệ thống tự chọn theo Nghiệp vụ, theo [Loại luồng - Quy tắc chung - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-qt-loai-luong); chưa chọn nghiệp vụ thì chọn `Phân công`.<br>- Dòng chữ hướng dẫn màu xám ngay dưới ô: `Loại luồng suy từ nghiệp vụ: nghiệp vụ Phân công chỉ vào luồng Phân công, nghiệp vụ khác chỉ vào luồng Ký duyệt.` |
| Trạng thái | Enum(String(20)) | Có | `Hoạt động` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Radio button.<br>- Gồm: `Hoạt động`, `Tạm ngưng`. |
| Ghi chú | Text(1000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea, 02 dòng.<br>- Bộ đếm ký tự `[n] / 1000` ở góc phải dưới ô. |
| **II. Các bước** (Loại luồng `Phân công`) hoặc **Luồng phê duyệt** (Loại luồng `Ký duyệt`) | List(Object) | Có | 02 bước trống (`Phân công`), 01 cấp trống (`Ký duyệt`) | Control UI: Danh sách thẻ.<br>- Mỗi bước (cấp) 01 thẻ, theo thứ tự.<br>- Dòng chữ hướng dẫn màu xám dưới tiêu đề khối:<br>+ Luồng `Phân công`: `Tối thiểu 2 bước, tối đa 10 bước; bước đầu là nơi tiếp nhận. Mỗi bước chọn Loại tổ chức và/hoặc Đơn vị, và Nhóm NSD và/hoặc Chức vụ (chọn nhiều giá trị thì cán bộ thuộc bất kỳ nhóm nào hoặc có bất kỳ chức vụ nào đã chọn).`<br>+ Luồng `Ký duyệt`: `Tối thiểu 1 cấp, tối đa 10 cấp; cấp 1 là cấp sát cán bộ chủ trì, cấp cuối là cấp cao nhất. Khi trình, số cấp và thứ tự theo cấu hình này, đơn vị của mỗi cấp suy từ đường đi của hồ sơ; người duyệt mỗi cấp được chọn đích danh trong Nhóm NSD / Chức vụ của cấp đó.`<br>- Khi Loại luồng đổi do người dùng đổi Nghiệp vụ, Hệ thống bỏ các bước đã khai báo và tạo lại 02 bước trống (`Phân công`) hoặc 01 cấp trống (`Ký duyệt`). |
| Lấy theo luồng tiếp nhận | - | - | - | Control UI: Button.<br>- Icon hai mũi tên vòng.<br>- Chỉ hiển thị khi Loại luồng là `Ký duyệt`, đặt dưới dòng chữ hướng dẫn. |
| Tiêu đề thẻ | - | - | Hệ thống tự sinh | Control UI: Label.<br>- `Bước [n]` (luồng `Phân công`) hoặc `Cấp [n]` (luồng `Ký duyệt`).<br>- Thẻ đầu tiên có nhãn xanh `Bước tiếp nhận (bước đầu)` hoặc `Cấp sát cán bộ chủ trì`.<br>- Cấp bật `Ký số` có nhãn vàng `Ký số`. |
| Chuyển bước lên | - | - | - | Control UI: Icon button.<br>- Icon mũi tên lên, đặt ở góc phải tiêu đề thẻ.<br>- Disabled ở thẻ đầu tiên. |
| Chuyển bước xuống | - | - | - | Control UI: Icon button.<br>- Icon mũi tên xuống.<br>- Disabled ở thẻ cuối cùng. |
| Xóa bước / Xóa cấp | - | - | - | Control UI: Icon button.<br>- Icon thùng rác màu đỏ.<br>- Không Disabled khi số thẻ ở mức tối thiểu; Hệ thống kiểm tra số bước (cấp) khi Lưu. |
| Loại tổ chức / Đơn vị | Object | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Section.<br>- Gồm 02 ô cùng hàng: `Loại tổ chức` bên trái, `Đơn vị` bên phải.<br>- Phải chọn ít nhất 01 trong 02 ô, theo [Nơi xử lý của bước - Quy tắc chung - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-qt-noi-xu-ly). |
| Loại tổ chức | Enum(String(50)) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Placeholder: `Loại tổ chức`.<br>- Nguồn dữ liệu: [DM_57], giá trị đang hoạt động.<br>- Bắt buộc khi: bước chưa chọn Đơn vị. |
| Đơn vị | List(Enum(String(255))) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Tree select, chọn nhiều.<br>- Placeholder: `Đơn vị`.<br>- Nguồn dữ liệu: cây Cơ cấu tổ chức, đơn vị đang hoạt động; mỗi đơn vị 01 dòng có ô tích, đơn vị con thụt lề dưới đơn vị cha.<br>- Đầu danh sách thả xuống có 03 ô lọc:<br>+ `Loại cơ quan`: chọn theo [DM_57], mặc định theo Loại tổ chức của bước; đơn vị khác Loại cơ quan đã chọn bị Disabled.<br>+ `Thuộc đơn vị`: chọn 01 đơn vị cấp cao nhất của cây; chỉ hiển thị nhánh của đơn vị đã chọn.<br>+ Ô tìm kiếm, placeholder `Nhập mã hoặc tên đơn vị`: tìm gần đúng theo mã hoặc tên đơn vị, không phân biệt dấu.<br>- Khi bước đã chọn Loại tổ chức, đơn vị khác loại bị Disabled.<br>- Giá trị đã chọn hiển thị thành nhãn trong ô, mỗi nhãn có dấu x để bỏ chọn.<br>- Bắt buộc khi: bước chưa chọn Loại tổ chức. |
| Nhóm người tiếp nhận xử lý (luồng `Phân công`) hoặc Nhóm lãnh đạo phê duyệt (luồng `Ký duyệt`) | Object | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Section.<br>- Gồm 02 ô cùng hàng: `Nhóm NSD` bên trái, `Chức vụ` bên phải.<br>- Phải chọn ít nhất 01 giá trị ở 01 trong 02 ô, theo [Người xử lý của bước - Quy tắc chung - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-qt-nguoi-xu-ly). |
| Nhóm NSD | List(Enum(String(255))) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox chọn nhiều.<br>- Placeholder: `Chọn một hoặc nhiều nhóm NSD`.<br>- Danh sách thả xuống có ô tìm kiếm ở đầu.<br>- Nguồn dữ liệu: nhóm người dùng đang hoạt động tại [Quản lý nhóm người dùng - Quản lý nhóm người dùng - Quản trị hệ thống (Website Quản trị)](Quan_ly_nhom_nguoi_dung.md).<br>- Bắt buộc khi: bước chưa chọn Chức vụ. |
| Chức vụ | List(Enum(String(50))) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox chọn nhiều.<br>- Placeholder: `Chọn một hoặc nhiều chức vụ`.<br>- Danh sách thả xuống có ô tìm kiếm ở đầu, chức vụ hiển thị theo nhóm Loại cơ quan.<br>- Nguồn dữ liệu: [DM_58], lọc theo Người xử lý của bước tại quy tắc 5.<br>- Bắt buộc khi: bước chưa chọn Nhóm NSD. |
| Ký số | Boolean | Không | Không bật | Control UI: Toggle.<br>- Chỉ hiển thị khi Loại luồng là `Ký duyệt`, đặt cuối thẻ cấp.<br>- Dòng chữ hướng dẫn màu xám ngay dưới công tắc: `Lãnh đạo cấp này Phê duyệt và ký số các văn bản đính kèm phiếu trình`. |
| Thêm bước / Thêm cấp | - | - | - | Control UI: Button.<br>- Icon dấu cộng, đặt dưới thẻ cuối.<br>- `Thêm bước` (luồng `Phân công`) hoặc `Thêm cấp` (luồng `Ký duyệt`).<br>- Disabled khi đã đủ 10 bước (cấp). |
| **III. Xem trước luồng** (luồng `Phân công`) hoặc **Xem trước luồng phê duyệt** (luồng `Ký duyệt`) | Component | - | Theo dữ liệu đang khai báo | Control UI: Section, cố định khi cuộn.<br>- Cập nhật ngay khi dữ liệu các bước thay đổi.<br>- Mỗi bước (cấp) 01 khối, các khối nối bằng mũi tên xuống.<br>- Tiêu đề khối: `Bước [n]` hoặc `Cấp [n]`; khối đầu có icon tòa nhà và nhãn `Tiếp nhận` (luồng `Phân công`) hoặc `Cấp sát cán bộ chủ trì` (luồng `Ký duyệt`); các khối sau có icon mũi tên; cấp bật Ký số có nhãn `Ký số`.<br>- Nội dung khối:<br>+ `Loại tổ chức: [Tên]` khi bước có chọn Loại tổ chức.<br>+ `Đơn vị: [Tên 1], [Tên 2], [Tên 3] +[n] đơn vị` khi bước có chọn Đơn vị; Tooltip hiển thị đủ danh sách đơn vị.<br>+ Bước chưa chọn cả hai: `(chưa chọn loại tổ chức / đơn vị)` chữ nghiêng màu xám.<br>+ Dòng `Nhóm người tiếp nhận xử lý:` hoặc `Nhóm lãnh đạo phê duyệt:`, dưới là nhãn `Nhóm NSD: [Tên nhóm, …]`, chữ `hoặc`, nhãn `Chức vụ: [Tên chức vụ, …]`; chưa chọn thì `—`. |
| Hủy | - | - | - | Control UI: Button.<br>- Icon dấu x. |
| Lưu | - | - | - | Control UI: Button.<br>- Icon đĩa mềm. |

###### 4.3.1.22.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chọn Nghiệp vụ | Combobox chọn nhiều | - Hệ thống cập nhật Loại luồng theo quy tắc 1.<br>- Loại luồng đổi thì Hệ thống đổi tên khối II, khối III, ẩn hoặc hiện nút `Lấy theo luồng tiếp nhận`, tạo lại danh sách bước trống theo mô tả khối II. |
| 2 | Chọn Loại tổ chức, Đơn vị, Nhóm NSD, Chức vụ | Combobox | - Hệ thống cập nhật dữ liệu đang khai báo và khối xem trước; chưa lưu vào hệ thống.<br>- Hệ thống lọc, tự điền và bỏ giá trị theo quy tắc 4, 5. |
| 3 | Bật, tắt Ký số | Toggle | Hệ thống hiện hoặc ẩn nhãn `Ký số` ở tiêu đề thẻ và khối xem trước. |
| 4 | Chuyển bước lên / Chuyển bước xuống | Icon button | Hệ thống đổi vị trí thẻ với thẻ liền trước (liền sau), đánh lại số thứ tự `Bước [n]` (`Cấp [n]`) và cập nhật khối xem trước. |
| 5 | Xóa bước / Xóa cấp | Icon button | Hệ thống bỏ thẻ khỏi danh sách, đánh lại số thứ tự và cập nhật khối xem trước; không hỏi xác nhận. |
| 6 | Thêm bước / Thêm cấp | Button | Hệ thống thêm 01 thẻ trống vào cuối danh sách. |
| 7 | Lấy theo luồng tiếp nhận | Button | Hệ thống mở [MH03 - Popup Lấy theo luồng tiếp nhận - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh03). |
| 8 | Hủy | Button | Hệ thống đóng Popup, không lưu thay đổi. Click dấu x ở góc phải tiêu đề hoặc nhấn phím Esc cũng đóng Popup. |
| 9 | <a id="chl-luu" name="chl-luu"></a>Lưu | Button | Khi người dùng Click nút, Hệ thống kiểm tra dữ liệu và xử lý theo các trường hợp bên dưới. Có lỗi thì Hệ thống hiển thị mọi lỗi phát hiện được, cuộn tới lỗi đầu tiên và không lưu. |
|  |  |  | **TH1 - Bỏ trống trường bắt buộc**: `Tên luồng`, `Nghiệp vụ` chưa có dữ liệu, hoặc bước chưa chọn cả `Loại tổ chức` và `Đơn vị`. Hệ thống tô viền đỏ ô lỗi, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô; lỗi của bước hiển thị dưới hàng `Loại tổ chức` / `Đơn vị`. |
|  |  |  | **TH2 - Bước chưa chọn người xử lý**: bước chưa chọn `Nhóm NSD` và `Chức vụ`. Hệ thống hiển thị `Bước [n]: phải chọn ít nhất một Nhóm NSD hoặc một Chức vụ.` dạng Inline dưới hàng `Nhóm NSD` / `Chức vụ` của bước. |
|  |  |  | **TH3 - Số bước không hợp lệ**: luồng `Phân công` không có từ 02 tới 10 bước, hoặc luồng `Ký duyệt` không có từ 01 tới 10 cấp. Hệ thống hiển thị `Luồng phân công phải có từ 2 đến 10 bước.` hoặc `Luồng ký duyệt phải có từ 1 đến 10 cấp.` dạng Inline dưới danh sách bước. |
|  |  |  | **TH4 - Chọn lẫn nhóm nghiệp vụ**: danh sách Nghiệp vụ có cả nghiệp vụ Phân công và nghiệp vụ khác, theo quy tắc 1. Hệ thống hiển thị `Nghiệp vụ tiếp nhận chỉ áp dụng cho luồng Phân công, các nghiệp vụ còn lại chỉ áp dụng cho luồng Ký duyệt. Không chọn lẫn hai nhóm nghiệp vụ trong một luồng.` dạng Inline dưới ô `Nghiệp vụ`. |
|  |  |  | **TH5 - Đơn vị không thuộc Loại tổ chức**: bước có đơn vị khác Loại tổ chức đã chọn, theo quy tắc 4. Hệ thống hiển thị `Đơn vị [Tên đơn vị] không thuộc loại tổ chức [Tên loại tổ chức].` dạng Inline dưới hàng `Loại tổ chức` / `Đơn vị` của bước. |
|  |  |  | **TH6 - Đơn vị không còn hoạt động**: Hệ thống hiển thị `Đơn vị [Tên đơn vị] không còn hoạt động.` dạng Inline dưới hàng `Loại tổ chức` / `Đơn vị` của bước. |
|  |  |  | **TH7 - Nhóm người dùng không còn hoạt động**: Hệ thống hiển thị `Nhóm người dùng không tồn tại hoặc đã ngừng hoạt động.` dạng Inline dưới hàng `Nhóm NSD` / `Chức vụ` của bước. |
|  |  |  | **TH8 - Hai bước liền nhau trùng nhau**: chỉ xét luồng `Phân công`, theo quy tắc 6. Hệ thống hiển thị `Bước [n] và bước [n+1] trùng nhau, hai bước liền nhau phải khác cấp đơn vị hoặc khác đơn vị.` dạng Inline dưới danh sách bước. |
|  |  |  | **TH9 - Đơn vị ngoài nhánh con của bước trước**: chỉ xét luồng `Phân công`, theo quy tắc 6. Hệ thống hiển thị `Đơn vị [Tên đơn vị] không thuộc nhánh con của đơn vị nào đã chọn ở bước trước ([Tên các đơn vị của bước trước]).` dạng Inline dưới hàng `Loại tổ chức` / `Đơn vị` của bước. |
|  |  |  | **TH10 - Trùng luồng đang hoạt động**: chỉ xét khi Trạng thái là `Hoạt động`, theo [Chống trùng luồng - Quy tắc chung - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-qt-trung). Hệ thống hiển thị `Nghiệp vụ [Tên nghiệp vụ] đã có luồng đang hoạt động cùng loại bắt đầu tại nơi này (bước 1 / cấp 1): [Mã luồng trùng].` dạng Inline dưới ô `Nghiệp vụ`. |
|  |  |  | **TH11 - Luồng không còn tồn tại**: chế độ Cập nhật, luồng đã bị xóa. Hệ thống hiển thị `Không tìm thấy bản ghi hoặc bản ghi đã bị xóa.` dạng Toast. |
|  |  |  | **TH Hợp lệ**: Hệ thống thực hiện:<br>- Thêm mới: sinh Mã luồng theo quy tắc 3, lưu luồng và phiên bản 1 theo quy tắc 9, hiển thị `Thêm mới luồng tiếp nhận thành công.` dạng Toast.<br>- Cập nhật, các bước có thay đổi theo quy tắc 9: lưu thông tin chung, tạo phiên bản mới, hiển thị `Đã lưu luồng. Đã tạo phiên bản [Số phiên bản mới], áp dụng cho hồ sơ phát sinh từ bây giờ; hồ sơ đã vào luồng vẫn xử lý theo phiên bản cũ.` dạng Toast.<br>- Cập nhật, các bước không thay đổi: lưu thông tin chung, hiển thị [MSG-SUC-SYS-002] dạng Toast.<br>- Ghi Ngày cập nhật, đóng Popup và tải lại [MH01 - Màn hình Danh sách luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh01). |

---

<a id="chl-mh03" name="chl-mh03"></a>
##### 4.3.1.22.4. MH03 - Popup Lấy theo luồng tiếp nhận

###### 4.3.1.22.4.1. Màn hình

![MH03 - Popup Lấy theo luồng tiếp nhận](images/CHL_MH03_Lay_theo_luong_tiep_nhan.png)

###### 4.3.1.22.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Popup | - | - | `Lấy theo luồng tiếp nhận` | Control UI: Heading text.<br>- Popup mở từ nút `Lấy theo luồng tiếp nhận` tại [MH02 - Popup Thêm mới / Cập nhật luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh02), hiển thị đè lên MH02. |
| Luồng Phân công | Enum(String(50)) | Có | Trống | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `Chọn một luồng Phân công để đảo các bước`.<br>- Nguồn dữ liệu: các luồng có Loại luồng `Phân công`, mọi trạng thái, chưa xóa; sắp xếp theo Mã luồng giảm dần; hiển thị tối đa 200 luồng.<br>- Mỗi dòng hiển thị `[Mã luồng] - [Tên luồng]`.<br>- Không có luồng thỏa điều kiện: danh sách thả xuống hiển thị `Trống`. |
| Hủy | - | - | - | Control UI: Button.<br>- Icon dấu x. |
| Xác nhận | - | - | - | Control UI: Button.<br>- Disabled khi chưa chọn Luồng Phân công. |

###### 4.3.1.22.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Hủy | Button | Hệ thống đóng Popup, giữ nguyên các cấp trên MH02. |
| 2 | Xác nhận | Button | - Khi ít nhất 01 cấp trên MH02 đã có dữ liệu, Hệ thống hiển thị Popup xác nhận tiêu đề `Xác nhận`, nội dung `Luồng ký duyệt đã có cấp. Lấy theo luồng phân công sẽ thay thế toàn bộ các cấp hiện có. Bạn có muốn tiếp tục không?`, nút `Đồng ý` và `Hủy bỏ`. Click `Hủy bỏ` thì giữ nguyên các cấp và giữ MH03.<br>- Khi các cấp chưa có dữ liệu, hoặc người dùng Click `Đồng ý`, Hệ thống thực hiện:<br>+ Thay toàn bộ các cấp trên MH02 bằng các bước của phiên bản đang áp dụng của luồng đã chọn, theo thứ tự đảo ngược: bước cuối thành cấp 1, bước 1 thành cấp cuối.<br>+ Chép Loại tổ chức, Đơn vị, Nhóm NSD, Chức vụ của từng bước; `Ký số` của mọi cấp đặt về không bật.<br>+ Đóng MH03, cập nhật khối xem trước của MH02; chưa lưu vào hệ thống. |

---

<a id="chl-mh04" name="chl-mh04"></a>
##### 4.3.1.22.5. MH04 - Popup Chi tiết luồng

###### 4.3.1.22.5.1. Màn hình

![MH04 - Popup Chi tiết luồng, tab Luồng hiện tại](images/CHL_MH04_Chi_tiet_luong.png)

![MH04 - Popup Chi tiết luồng, tab Lịch sử phiên bản](images/CHL_MH04_Lich_su_phien_ban.png)

###### 4.3.1.22.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề Popup | - | - | `CHI TIẾT LUỒNG` | Control UI: Heading text.<br>- Popup mở từ nút `Xem chi tiết`, `Mã luồng` hoặc Click dòng tại [MH01 - Màn hình Danh sách luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh01). |
| Tab | - | - | `Luồng hiện tại` | Control UI: Tab.<br>- Gồm: `Luồng hiện tại`, `Lịch sử phiên bản`. |
| **I. Tab Luồng hiện tại** | - | - | - | Control UI: Section.<br>- Bảng thông tin 02 cặp Nhãn - Giá trị mỗi dòng, có viền. |
| Mã luồng | String(50) | - | Theo bản ghi | Control UI: Label. |
| Trạng thái | Enum(String(20)) | - | Theo bản ghi | Control UI: Badge.<br>- Màu như cột Trạng thái tại MH01. |
| Loại luồng | Enum(String(20)) | - | Theo bản ghi | Control UI: Label. |
| Phiên bản đang áp dụng | Integer(10) | - | Theo bản ghi | Control UI: Label. |
| Tên luồng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Chiếm cả dòng. |
| Nghiệp vụ | List(Enum(String(50))) | - | Theo bản ghi | Control UI: Badge.<br>- Mỗi nghiệp vụ 01 nhãn, chiếm cả dòng. |
| Ghi chú | Text(1000) | - | Theo bản ghi | Control UI: Label.<br>- Chiếm cả dòng; không có thì hiển thị `—`. |
| Các bước (luồng `Phân công`) hoặc Luồng phê duyệt (luồng `Ký duyệt`) | Component | - | Theo bản ghi | Control UI: Như khối Xem trước luồng (MH02).<br>- Hiển thị các bước của phiên bản đang áp dụng. |
| Ngày cập nhật | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Dạng `Ngày cập nhật: dd/mm/yyyy HH:mm`, chữ nhỏ màu xám, cuối tab. |
| **II. Tab Lịch sử phiên bản** | - | - | - | Control UI: Section. |
| Dải thông tin | - | - | - | Control UI: Alert (thông tin), đầu tab.<br>- Nội dung: `Hồ sơ đã vào luồng trước khi sửa vẫn xử lý theo phiên bản cũ; phiên bản mới chỉ áp cho hồ sơ phát sinh sau thời điểm sửa.` |
| **Các phiên bản của luồng** | List(Object) | - | Theo bản ghi | Control UI: Data grid.<br>- Sắp xếp theo Phiên bản giảm dần.<br>- Dòng phiên bản đang chọn tô nền xanh nhạt; khi mở tab, phiên bản đang áp dụng được chọn sẵn. |
| Phiên bản | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Phiên bản đang áp dụng có nhãn xanh lá `Đang áp dụng` cạnh số. |
| Hiệu lực từ | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Hết hiệu lực | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`.<br>- Phiên bản đang áp dụng: để trống. |
| Người sửa | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Họ và tên tài khoản đã lưu tạo ra phiên bản. |
| Số hồ sơ đang chạy | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Số hồ sơ chưa kết thúc đang xử lý theo phiên bản. |
| Trạng thái phiên bản đang chọn | - | - | - | Control UI: Alert.<br>- Phiên bản đang áp dụng (nền xanh lá): `Phiên bản [n] - đang áp dụng cho hồ sơ phát sinh từ nay`.<br>- Phiên bản cũ (nền vàng): `Phiên bản [n] - đã hết hiệu lực (không áp cho hồ sơ mới)`. |
| Thay đổi so với phiên bản trước | List(String(500)) | - | Hệ thống tự sinh | Control UI: Section, danh sách gạch đầu dòng.<br>- Mỗi thay đổi về bước so với phiên bản liền trước là 01 dòng, theo thứ tự bước: thêm hoặc bỏ bước (cấp), đổi nơi xử lý, thêm hoặc bỏ Nhóm NSD, thêm hoặc bỏ Chức vụ, bật hoặc tắt Ký số.<br>- Phiên bản 1: `Phiên bản đầu tiên của luồng, chưa có phiên bản trước để so.`<br>- Không có thay đổi về bước: `Không có thay đổi về bước.` |
| Các bước của phiên bản này | Component | - | Theo bản ghi | Control UI: Như khối Xem trước luồng (MH02), theo phiên bản đang chọn. |
| Đóng | - | - | - | Control UI: Button.<br>- Icon dấu x. |
| Cập nhật | - | - | - | Control UI: Button.<br>- Icon bút.<br>- Chỉ hiển thị khi người dùng được phân quyền thao tác tương ứng. |

###### 4.3.1.22.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển tab | Tab | Hệ thống hiển thị nội dung tab đã chọn. |
| 2 | Chọn phiên bản | Row click | Hệ thống hiển thị trạng thái, thay đổi so với phiên bản trước và các bước của phiên bản đã chọn. |
| 3 | Cập nhật | Button | Hệ thống đóng MH04, mở [MH02 - Popup Thêm mới / Cập nhật luồng - Cấu hình luồng phân công/ký duyệt - Quản trị hệ thống (Website Quản trị)](#chl-mh02) ở chế độ Cập nhật. |
| 4 | Đóng | Button | Hệ thống đóng Popup. Click dấu x ở góc phải tiêu đề hoặc nhấn phím Esc cũng đóng Popup. |
