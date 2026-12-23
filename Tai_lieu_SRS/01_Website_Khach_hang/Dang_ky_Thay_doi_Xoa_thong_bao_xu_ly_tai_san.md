### 4.1.5. Đăng ký thông báo xử lý tài sản bảo đảm, đăng ký thay đổi, xóa đăng ký thông báo xử lý tài sản bảo đảm

#### 4.1.5.1. Mục đích
- Cho phép Bên nhận bảo đảm (Khách hàng) hoặc người đại diện hợp pháp thực hiện đăng ký thông báo xử lý tài sản bảo đảm (lần đầu), đăng ký thay đổi nội dung thông báo, hoặc xóa đăng ký thông báo xử lý trên Website dành cho khách hàng khi Bên bảo đảm vi phạm nghĩa vụ hoặc theo thỏa thuận xử lý tài sản để thu hồi nợ.
- Riêng nghiệp vụ **Đăng ký thông báo xử lý tài sản bảo đảm lần đầu** cho phép thực hiện theo 02 nguồn tài sản:
  + **Từ hồ sơ BPBĐ đã đăng ký**: Hệ thống tra cứu hồ sơ gốc, kế thừa thông tin và không sinh mã PIN mới cho hồ sơ thông báo xử lý.
  + **Tài sản chưa đăng ký BPBĐ**: NSD nhập mới các khối thông tin nghiệp vụ tương tự luồng Đăng ký mới BPBĐ ([Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md)) gồm Thông tin chung, Bên bảo đảm, Bên nhận bảo đảm, Tài sản bảo đảm; riêng khối **Thông tin người yêu cầu đăng ký** vẫn theo nghiệp vụ Thông báo xử lý tài sản, chỉ gồm **Bên nhận bảo đảm** và **Chi nhánh của pháp nhân, người đại diện**. Sau khi thanh toán thành công và hồ sơ được ghi nhận chuyển sang trạng thái **Chờ duyệt**, hệ thống sinh Số thông báo xử lý và mã PIN mới để phục vụ tra cứu, thay đổi, xóa thông báo về sau.

*a. Phân quyền*

- Cá nhân, Tổ chức thực hiện giao dịch (Bên nhận bảo đảm, Chi nhánh của pháp nhân, Người đại diện hợp pháp).

*b. Điều kiện thực hiện (Pre-conditions)*

- Người dùng đã đăng nhập thành công vào hệ thống và được phân quyền thực hiện tính năng.
- Đối với luồng **Từ hồ sơ BPBĐ đã đăng ký**, hồ sơ Đăng ký biện pháp bảo đảm gốc phải thỏa mãn:
  + Trạng thái pháp lý hiện tại của hồ sơ gốc phải là "Hoàn thành" (đã ký duyệt và đang có hiệu lực).
  + Hồ sơ gốc không nằm trong danh sách đang bị "Ngăn chặn / Tạm dừng" bởi quyết định của cơ quan thi hành án hoặc Tòa án.
  + Không tồn tại một yêu cầu "Xóa đăng ký biện pháp bảo đảm" đang trong quá trình Chờ duyệt (trạng thái Chờ thanh toán, Chờ duyệt, Duyệt chờ ký, Chờ ký).
- Đối với luồng **Tài sản chưa đăng ký BPBĐ**, không yêu cầu tra cứu hồ sơ BPBĐ gốc, không yêu cầu nhập Số đăng ký lần đầu/Số PIN ở bước khởi tạo hồ sơ. Hệ thống kiểm tra các điều kiện chung của tài khoản, trạng thái hồ sơ đang xử lý và các ràng buộc dữ liệu giống luồng Đăng ký mới BPBĐ tương ứng.

#### 4.1.5.2. MH01 - Màn hình Chọn loại thông báo và nguồn tài sản

##### 4.1.5.2.1. Màn hình

![Màn hình Chọn loại thông báo và nguồn tài sản](images/TBXL_MH01_Chon_loai_thong_bao_va_nguon_tai_san.png)

##### 4.1.5.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Loại thông báo | Enum(String(50)) | Có | Thông báo lần đầu | Control UI: Hộp chọn.<br>- Mặc định chọn sẵn "Thông báo lần đầu"; dòng "-- Lựa chọn loại thông báo --" chỉ là dòng gợi ý, không chọn được.<br>Gồm:<br>+ **Thông báo lần đầu**<br>+ **Thông báo thay đổi**<br>+ **Xóa Thông báo** |
| Nguồn tài sản thông báo xử lý | Enum(String(50)) | Có | Từ hồ sơ BPBĐ đã đăng ký | Control UI: Radio group/segmented control.<br>Gồm:<br>+ **Từ hồ sơ BPBĐ đã đăng ký**: NSD thực hiện tra cứu hồ sơ BPBĐ gốc để chọn tài sản đã đăng ký đưa vào thông báo xử lý. Dưới tên lựa chọn hiển thị dòng mô tả "Tra cứu hồ sơ gốc, chọn tài sản đã đăng ký để đưa vào thông báo xử lý."<br>+ **Tài sản chưa đăng ký BPBĐ**: NSD nhập mới thông tin theo cấu trúc Đăng ký mới BPBĐ, không yêu cầu tra cứu hồ sơ BPBĐ gốc.<br>- Chỉ hiển thị khi Loại thông báo = **Thông báo lần đầu**. |
| Số đăng ký lần đầu | String(50) | Tùy điều kiện | Trống | Control UI: Ô nhập văn bản (Textbox), placeholder "Nhập số đăng ký lần đầu...".<br>- Khi Loại thông báo = **Thông báo thay đổi** hoặc **Xóa Thông báo**, NSD nhập vào chính ô này Số đăng ký lần đầu của hồ sơ BPBĐ gốc hoặc Số thông báo xử lý (VD: "1505156438-TBXL"); nhãn trường vẫn là "Số đăng ký lần đầu".<br>- **Hiển thị khi nào**:<br>+ Loại thông báo = **Thông báo lần đầu** VÀ Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký** (bắt buộc nhập để tra cứu hồ sơ BPBĐ gốc).<br>+ Hoặc khi Loại thông báo = **Thông báo thay đổi** / **Xóa Thông báo** đối với thông báo xử lý gắn với biện pháp bảo đảm đã đăng ký (bắt buộc nhập để tra cứu thông báo xử lý tương ứng đang có hiệu lực). |
| Số thông báo xử lý | String(50) | Tùy điều kiện | Trống | Control UI: Ô nhập văn bản (Textbox).<br>- **Hiển thị khi nào**: Hiển thị và bắt buộc nhập khi Loại thông báo = **Thông báo thay đổi** hoặc **Xóa Thông báo** đối với hồ sơ thông báo xử lý có nguồn gốc từ **Tài sản chưa đăng ký BPBĐ** (bắt buộc nhập Số thông báo xử lý đã được cấp trước đó để tra cứu thông báo xử lý độc lập đang có hiệu lực). |
| Mã số PIN bảo mật | String(50) | Tùy điều kiện | Trống | Control UI: Ô nhập văn bản mật mã (mặc định ẩn dạng dấu chấm `••••`), placeholder "Nhập mã PIN bảo mật...". Tích hợp nút icon con mắt ở góc phải ô nhập cho phép người dùng click để hiển thị rõ mã PIN (chuyển sang dạng text) hoặc bấm lại để ẩn đi.<br>- **Hiển thị khi nào**: Hiển thị và bắt buộc nhập đồng thời khi màn hình có hiển thị ô nhập **Số đăng ký lần đầu** hoặc **Số thông báo xử lý** để xác thực tra cứu hồ sơ:<br>+ Khi tra cứu theo **Số đăng ký lần đầu**: Nhập mã PIN của hồ sơ BPBĐ gốc.<br>+ Khi tra cứu theo **Số thông báo xử lý**: Nhập mã PIN độc lập đã được cấp cho thông báo xử lý tài sản. |

##### 4.1.5.2.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Tiếp tục | Nút | - Thao tác: NSD click nút Tiếp tục để hệ thống kiểm tra điều kiện theo Loại thông báo và Nguồn tài sản đã chọn.<br>- Kiểm tra theo thứ tự ưu tiên:<br>- TH1: viền ô bị bỏ trống chuyển đỏ và hiển thị "Đây là trường bắt buộc" ngay dưới ô đó, không hiển thị thông báo nổi.<br>- Các thông báo lỗi TH2 đến TH10 hiển thị trong khung thông báo lỗi màu đỏ phía trên form, dưới tiêu đề "Chọn loại thông báo và nguồn tài sản" (đồng nhất với Đăng ký thay đổi và Xóa đăng ký). Mỗi lần click lại nút, hệ thống ẩn khung lỗi của lần kiểm tra trước rồi mới kiểm tra lại.<br>- **TH1 (Bỏ trống trường bắt buộc):** Áp dụng quy tắc **[BR-VAL-001]**, hệ thống hiển thị cảnh báo lỗi **[MSG-ERR-VAL-001]** dưới các trường bắt buộc bị bỏ trống. Riêng Số đăng ký lần đầu, Số thông báo xử lý và Số PIN không hiển thị/không bắt buộc khi Loại thông báo = **Thông báo lần đầu** và Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**.<br>- **TH2 (Sai thông tin đăng ký / Không tìm thấy thông tin):** Áp dụng khi có nhập Số đăng ký lần đầu hoặc Số thông báo xử lý và Số PIN để tra cứu. Nếu thông tin không tồn tại trong CSDL hoặc sai mã PIN, hệ thống áp dụng quy tắc **[BR-DK-036]**, hiển thị lỗi **[MSG-ERR-DK-001]**.<br>- **TH3 (Hồ sơ tham chiếu chưa hoàn thành):** Áp dụng cho luồng tra cứu hồ sơ BPBĐ gốc hoặc thông báo xử lý đã có. Nếu trạng thái của hồ sơ tham chiếu tương ứng chưa phải là "Hoàn thành" (đang ở trạng thái Lưu nháp, Chờ duyệt, Chờ thanh toán, Bị từ chối...), hệ thống áp dụng quy tắc **[BR-DK-020]**, hiển thị lỗi **[MSG-ERR-DK-002]**.<br>- **TH4 (Hồ sơ BPBĐ gốc đã được xóa đăng ký):** Áp dụng cho luồng tra cứu theo Số đăng ký lần đầu. Nếu hồ sơ BPBĐ gốc đã có giao dịch Xóa đăng ký BPBĐ ở trạng thái "Hoàn thành", hệ thống áp dụng quy tắc **[BR-DK-023]**, hiển thị lỗi **[MSG-ERR-DK-018]**.<br>- **TH5 (Hồ sơ BPBĐ gốc đã bị hủy đăng ký toàn phần):** Áp dụng cho luồng tra cứu theo Số đăng ký lần đầu. Nếu hồ sơ BPBĐ gốc đã bị Hủy đăng ký toàn phần và chưa được khôi phục, hệ thống áp dụng quy tắc **[BR-DK-023]**, hiển thị lỗi **[MSG-ERR-DK-019]**.<br>- **TH6 (Hồ sơ tham chiếu bị ngăn chặn):** Áp dụng cho luồng có tra cứu hồ sơ BPBĐ hoặc thông báo xử lý. Hệ thống áp dụng quy tắc **[BR-DK-021]**, hiển thị lỗi **[MSG-ERR-DK-003]**.<br>- **TH7 (Có hồ sơ liên quan đang xử lý):** Áp dụng cho luồng có tra cứu hồ sơ BPBĐ hoặc thông báo xử lý. Hệ thống áp dụng quy tắc **[BR-DK-022]**, nếu hồ sơ gốc/thông báo đang có hồ sơ liên quan chưa hoàn tất xử lý thì hệ thống chặn thực hiện và hiển thị lỗi **[MSG-ERR-DK-004]**.<br>- **TH8 (Thông báo lần đầu nhưng hồ sơ gốc đã có thông báo đang hiệu lực):** Áp dụng khi Loại thông báo = **Thông báo lần đầu** và Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**. Hệ thống kiểm tra trong CSDL, nếu đã tồn tại Thông báo xử lý tài sản bảo đảm lần đầu ở trạng thái "Hoàn thành" gắn với hồ sơ gốc thì áp dụng quy tắc **[BR-DK-023]**, hiển thị lỗi **[MSG-ERR-DK-006]**.<br>- **TH9 (Thông báo thay đổi hoặc Xóa thông báo nhưng hồ sơ BPBĐ gốc chưa từng có thông báo lần đầu):** Áp dụng khi Loại thông báo = **Thông báo thay đổi** hoặc **Xóa Thông báo** và tra cứu theo **Số đăng ký lần đầu**. Nếu hồ sơ BPBĐ gốc chưa từng phát sinh Thông báo xử lý tài sản bảo đảm lần đầu ở trạng thái "Hoàn thành", hệ thống áp dụng quy tắc **[BR-DK-023]**, hiển thị lỗi **[MSG-ERR-DK-007]**.<br>- **TH10 (Thông báo thay đổi hoặc Xóa thông báo nhưng thông báo xử lý đã được xóa đăng ký):** Áp dụng khi Loại thông báo = **Thông báo thay đổi** hoặc **Xóa Thông báo** (cho cả luồng tra cứu theo Số đăng ký lần đầu hoặc Số thông báo xử lý). Nếu thông báo xử lý tham chiếu đã có giao dịch Xóa đăng ký thông báo xử lý ở trạng thái "Hoàn thành" (đã hết hiệu lực), hệ thống áp dụng quy tắc **[BR-DK-023]**, hiển thị lỗi **[MSG-ERR-DK-028]**.<br>- **TH Hợp lệ - Thông báo lần đầu (Tài sản chưa đăng ký BPBĐ):** Không yêu cầu tra cứu hồ sơ gốc. Hệ thống chuyển sang MH02 để người dùng nhập mới thông tin; các khối thông tin chung, chủ thể, tài sản áp dụng cấu trúc nhập liệu và validation tương tự màn hình Đăng ký mới BPBĐ ([Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md)), chỉ khác: không hiển thị trường **Loại biện pháp**; trường hợp đăng ký ghi nhận cố định là **Thông báo xử lý tài sản bảo đảm lần đầu**; bổ sung khối **Thông tin xử lý tài sản** ngay sau khối Tài sản bảo đảm.<br>- **TH Hợp lệ - Thông báo lần đầu (Từ hồ sơ BPBĐ đã đăng ký):** Vượt qua các bước kiểm tra TH1 đến TH8. Chuyển hướng sang MH02 kèm theo thông tin hồ sơ BPBĐ gốc được điền sẵn.<br>- **TH Hợp lệ - Thông báo thay đổi:** Vượt qua các bước kiểm tra TH1 đến TH7, TH9, TH10. Chuyển hướng sang MH02 - Màn hình Nhập thông tin thay đổi thông báo xử lý.<br>- **TH Hợp lệ - Xóa Thông báo:** Vượt qua các bước kiểm tra TH1 đến TH7, TH9, TH10. Chuyển hướng sang MH02 - Màn hình Nhập thông tin xóa thông báo xử lý. |
| 2 | Hủy | Nút | - Vị trí: Bên trái nút Tiếp tục, cuối khung nhập liệu.<br>- Thao tác: NSD click nút Hủy.<br>- Xử lý: Hệ thống không thực hiện tra cứu, đóng màn hình và quay về Trang chủ Website Khách hàng. |

---

#### 4.1.5.3. Đăng ký thông báo xử lý tài sản bảo đảm lần đầu

<a id="41531-mh02---man-hinh-nhap-thong-tin-dang-ky-thong-bao-xu-ly-lan-dau"></a>
##### 4.1.5.3.1. MH02 - Màn hình Nhập thông tin đăng ký thông báo xử lý lần đầu

###### 4.1.5.3.1.1. Màn hình

![Màn hình Nhập thông tin đăng ký thông báo xử lý lần đầu](images/TBXL_LanDau_MH02_Nhap_thong_tin.png)

###### 4.1.5.3.1.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin người yêu cầu đăng ký** | | | | |
| Người yêu cầu đăng ký | Enum(String(50)) | Có | "-- Vui lòng lựa chọn người yêu cầu đăng ký --" | Control UI: Combobox.<br>Gồm:<br>+ Bên nhận bảo đảm<br>+ Chi nhánh của pháp nhân, người đại diện<br>- Áp dụng cho cả 02 nguồn tài sản: **Từ hồ sơ BPBĐ đã đăng ký** và **Tài sản chưa đăng ký BPBĐ**.<br>- Tham chiếu Danh mục Tư cách người yêu cầu đăng ký [DM_03]. |
| Tải lên tài liệu chứng minh (pdf) | File | Tùy điều kiện | Trống | Control UI: Bảng tài liệu đính kèm 01 dòng (cùng kiểu bảng "Tài liệu đính kèm" của hệ thống), gồm các cột: **STT**; **Tên tài liệu, văn bản** (tên loại tài liệu của trường, kèm nhãn "Bắt buộc" khi trường bắt buộc); **File đính kèm** (nút "Tải file"; đã có tệp thì hiển thị biểu tượng loại tệp và tên tệp); **Thao tác** (biểu tượng **Xem file** mở tệp ở tab mới và **Xóa tệp** gỡ tệp để tải lại; hai biểu tượng mờ khi chưa có tệp). Bảng nằm trên một dòng riêng, chiếm trọn chiều ngang của khối thông tin (không đặt cạnh trường khác). Tên tệp dài hiển thị rút gọn bằng dấu "…", rê chuột để xem tên đầy đủ. Khi bảng hiển thị trong cột hẹp, nhãn "Bắt buộc" hiển thị xuống dòng dưới tên tài liệu; cột hẹp hơn nữa thì ẩn cột STT. Dòng hướng dẫn dưới bảng: "Dung lượng tệp tin tối đa 20MB.".<br>- Chỉ hiển thị và bắt buộc đính kèm khi Người yêu cầu đăng ký chọn đối tượng là "Chi nhánh của pháp nhân, người đại diện".<br>- Chỉ nhận tệp .pdf, dung lượng tối đa 20MB.<br>**- Xem file** (biểu tượng mắt): Mờ khi chưa có file được tải lên. Cho phép mở file sang tab mới trên trình duyệt.<br>**- Xóa tệp** (biểu tượng thùng rác): Mờ khi chưa có file được tải lên. Cho phép xóa file đã tải lên. |
| **II. Thông tin tham chiếu hồ sơ gốc / thông tin khởi tạo** | | | | |
| Nguồn tài sản thông báo xử lý | String(50) | Có | Theo lựa chọn tại MH01 | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị Nguồn tài sản thông báo xử lý đã chọn tại MH01, đặt trước trường Trường hợp đăng ký trong khối II. |
| Trường hợp đăng ký | String(100) | Có | "Thông báo xử lý tài sản bảo đảm lần đầu" | - Hiển thị cố định dạng chỉ đọc. |
| Số đăng ký lần đầu | String(50) | Tùy điều kiện | Theo hồ sơ gốc | - Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**.<br>- Hiển thị Số đăng ký lần đầu đã nhập ở bước tra cứu. |
| Thời điểm đăng ký lần đầu | String(255) | Tùy điều kiện | Theo hồ sơ gốc | - Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Thời điểm có hiệu lực | Datetime | Tùy điều kiện | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký** và hồ sơ gốc đã có hiệu lực.<br>- Ngày giờ hồ sơ gốc được ký duyệt/có hiệu lực trên hệ thống.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Xem hồ sơ gốc | - | Tùy điều kiện | - | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**.<br>- Đường dẫn mở tệp PDF văn bản chứng nhận đăng ký biện pháp bảo đảm gốc. |
| Tham chiếu cấu trúc nhập liệu Đăng ký mới BPBĐ | - | - | - | - Chỉ áp dụng khi Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**.<br>- Sau khi NSD bấm **Tiếp tục** từ MH01, hệ thống hiển thị màn nhập liệu theo layout, thứ tự khối, lưới nhập liệu và bộ action giống màn **Đăng ký mới BPBĐ**; toàn bộ dữ liệu nghiệp vụ ở trạng thái trống để NSD nhập mới.<br>- Chỉ tham chiếu tài liệu Đăng ký mới BPBĐ cho các khối nghiệp vụ Thông tin chung & Nghĩa vụ được bảo đảm, Bên bảo đảm, Bên nhận bảo đảm, Tài sản bảo đảm: các khối này sử dụng cấu trúc nhập liệu và validation tương ứng tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Không tham chiếu tài liệu Đăng ký mới BPBĐ cho khối **I. Thông tin người yêu cầu đăng ký**; khối này thực hiện theo Mục 4.1.5.3.2 - khối I của tài liệu này.<br>- Tài liệu này chỉ mô tả các điểm khác biệt: Trường hợp đăng ký cố định là **Thông báo xử lý tài sản bảo đảm lần đầu**, có khối **Thông tin xử lý tài sản**, và quy tắc sinh mã PIN theo [Mục 4.1.5.3.8](#41534-quy-tac-sinh-so-thong-bao-va-ma-pin). |
| **III. Bên bảo đảm (Tiêu đề động)** | | | | - Với Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh); dữ liệu kế thừa từ hồ sơ gốc/đăng ký thay đổi gần nhất và hiển thị chỉ đọc.<br>- Với Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: tiêu đề hiển thị là **Bên bảo đảm**; NSD thêm mới/chỉnh sửa/xóa chủ thể theo cấu trúc và validation tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh), giao diện hiển thị dạng gọn để giảm diện tích nhập liệu. |
| Bảng danh sách Bên bảo đảm | - | - | Theo nguồn tài sản | Control UI: Bảng/Lưới.<br>- Hiển thị danh sách các chủ thể Bên bảo đảm theo tiêu đề động tương ứng.<br>- Với nguồn từ hồ sơ BPBĐ đã đăng ký: chỉ đọc, không cho phép Thêm, Sửa, Xóa.<br>- Với nguồn tài sản chưa đăng ký BPBĐ: thao tác Thêm, Sửa, Xóa và validation tham chiếu [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| **IV. Bên nhận bảo đảm (Tiêu đề động)** | | | | - Với Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh); dữ liệu kế thừa từ hồ sơ gốc/đăng ký thay đổi gần nhất và hiển thị chỉ đọc.<br>- Với Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: tiêu đề hiển thị là **Bên nhận bảo đảm**; NSD thêm mới/chỉnh sửa/xóa chủ thể theo cấu trúc và validation tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh), giao diện hiển thị dạng gọn để giảm diện tích nhập liệu. |
| Bảng danh sách Bên nhận bảo đảm | - | - | Theo nguồn tài sản | Control UI: Bảng/Lưới.<br>- Hiển thị danh sách các chủ thể Bên nhận bảo đảm theo tiêu đề động tương ứng.<br>- Với nguồn từ hồ sơ BPBĐ đã đăng ký: chỉ đọc, không cho phép Thêm, Sửa, Xóa.<br>- Với nguồn tài sản chưa đăng ký BPBĐ: thao tác Thêm, Sửa, Xóa và validation tham chiếu [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| **V. Thông tin chung & Nghĩa vụ được bảo đảm** | | | | - Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: dữ liệu kế thừa từ hồ sơ gốc/đăng ký thay đổi gần nhất, phần lớn ở trạng thái chỉ đọc, ngoại trừ Cơ quan tiếp nhận.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: NSD nhập mới theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| Thời điểm đăng ký | String(255) | Có | Thời điểm hiện tại | - Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss` khi gửi thành công. |
| Loại hình giao dịch | Enum(String(50)) | Tùy điều kiện | Theo nguồn tài sản | Control UI: Hộp chọn/Label tùy nguồn tài sản.<br>- Với Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: hiển thị cố định dạng chỉ đọc.<br>- Với Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: không hiển thị trên màn nhập liệu; hồ sơ được ghi nhận dưới nghiệp vụ **Thông báo xử lý tài sản bảo đảm lần đầu** theo trường Trường hợp đăng ký. |
| Cơ quan tiếp nhận | Enum(String(100)) | Có | Theo nguồn tài sản | Control UI: Hộp chọn.<br>- Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: mặc định theo Cơ quan tiếp nhận của hồ sơ gốc và cho phép NSD thay đổi tại màn nhập liệu.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: cách nhập và validation tham chiếu [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| Loại biện pháp | Enum(String(50)) | Tùy điều kiện | Theo nguồn tài sản | Control UI: Hộp chọn/Label tùy nguồn tài sản.<br>- Chỉ hiển thị khi Loại hình giao dịch là "Biện pháp bảo đảm".<br>- Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: lấy theo hồ sơ gốc/đăng ký thay đổi gần nhất.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: không hiển thị trên màn nhập liệu. |
| Loại hợp đồng | Enum(String(50)) | Tùy điều kiện | Theo nguồn tài sản | Control UI: Hộp chọn/Label tùy nguồn tài sản.<br>- Chỉ hiển thị khi Loại hình giao dịch là "Hợp đồng".<br>- Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: lấy theo hồ sơ gốc/đăng ký thay đổi gần nhất.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: không hiển thị trên màn nhập liệu. |
| Số hợp đồng | String(100) | Có | Theo nguồn tài sản | - Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: lấy theo hồ sơ gốc/đăng ký thay đổi gần nhất.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: nhập theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| Ngày có hiệu lực của hợp đồng | Date | Có | Theo nguồn tài sản | - Định dạng: `dd/mm/yyyy`.<br>- Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: lấy theo hồ sơ gốc/đăng ký thay đổi gần nhất.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: nhập theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| Giá trị khoản vay hoặc nghĩa vụ (VND) | Decimal(18,0) | Không | Theo nguồn tài sản | - Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: lấy theo hồ sơ gốc/đăng ký thay đổi gần nhất.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: nhập theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| Quy mô | Enum(String(50)) | Không | Theo nguồn tài sản | Control UI: Hộp chọn.<br>- Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: lấy theo hồ sơ gốc.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: nhập theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| Chủ doanh nghiệp là nữ giới? | Boolean | Không | Theo nguồn tài sản | Control UI: Checkbox.<br>- Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: lấy theo trạng thái của hồ sơ gốc.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: nhập theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). |
| **VI. Danh sách tài sản xử lý** | | | | - Với Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: tiêu đề khối hiển thị là **Danh sách tài sản xử lý**; khối này hiển thị toàn bộ tài sản bảo đảm từ hồ sơ gốc/đăng ký thay đổi gần nhất để người dùng chọn tài sản xử lý, chi tiết tài sản chỉ đọc. Tài sản hiển thị theo từng nhóm Loại tài sản, mỗi nhóm có bảng tài sản riêng.<br>- Với Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: tiêu đề hiển thị là **Tài sản bảo đảm**; NSD nhập mới tài sản theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh); toàn bộ tài sản nhập mới mặc định thuộc phạm vi thông báo xử lý, không cần cột tích chọn thông báo. |
| Cột: Tích chọn thông báo | Boolean | Tùy điều kiện | Trống | Control UI: Checkbox.<br>- Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**.<br>- NSD tích chọn để đưa tài sản vào danh sách thông báo xử lý tài sản bảo đảm. Cho phép tích chọn một hoặc nhiều tài sản.<br>- Trạng thái tích chọn không làm thay đổi nội dung chi tiết của tài sản.<br>- Không hiển thị khi Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ** vì toàn bộ tài sản nhập mới mặc định thuộc phạm vi xử lý. |
| Bộ lọc nhanh tài sản | - | Không | Trống | Control UI: Vùng lọc nằm trong nhóm tài sản, phía trên bảng tài sản của nhóm.<br>- Nhóm **Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng có số khung**: Tên phương tiện; Số khung; Số máy; Biển số.<br>- Nhóm **Tàu cá, phương tiện giao thông đường thủy nội địa, phương tiện giao thông đường sắt**: Tên phương tiện/Nhãn hiệu; Tên/Họ tên chủ phương tiện; Số đăng ký; Cơ quan cấp giấy chứng nhận.<br>- Nút **Tìm kiếm**: lọc bảng tài sản của nhóm theo các tiêu chí đã nhập; so khớp gần đúng, không phân biệt chữ hoa/thường và dấu tiếng Việt. Lọc không làm thay đổi trạng thái tích chọn tài sản.<br>- Nút **Xóa lọc**: xóa các tiêu chí và hiển thị lại toàn bộ tài sản của nhóm. |
| Cách nhập thông tin xử lý tài sản | Enum(String(50)) | Có | Áp dụng chung cho tất cả tài sản được chọn | Control UI: Radio group/segmented control.<br>Gồm:<br>+ **Áp dụng chung cho tất cả tài sản được chọn**<br>+ **Nhập riêng theo từng Loại tài sản xử lý**<br>- Vị trí hiển thị: nằm ở đầu khối Danh sách tài sản xử lý, ngay dưới tiêu đề khối và trước danh sách nhóm Loại tài sản.<br>- Dữ liệu của chế độ không hiển thị được giữ tạm trong phiên làm việc để tránh mất thông tin khi NSD đổi qua lại giữa hai cách nhập trước khi lưu/gửi. |
| Thông tin xử lý tài sản | - | Có | Trống | Control UI: Khối nhập liệu.<br>- Chỉ hiển thị khi có ít nhất một tài sản được tích chọn xử lý.<br>- Nếu **Cách nhập thông tin xử lý tài sản** = "Áp dụng chung cho tất cả tài sản được chọn": hiển thị 01 khối thông tin xử lý tài sản chung ngay dưới lựa chọn Cách nhập thông tin xử lý tài sản.<br>- Nếu **Cách nhập thông tin xử lý tài sản** = "Nhập riêng theo từng Loại tài sản xử lý": không hiển thị khối chung; hệ thống hiển thị khối **Thông tin xử lý tài sản** nằm trong từng nhóm/loại tài sản được NSD tích chọn, ví dụ trong khối Số khung, khối Phương tiện, khối Quyền tài sản, khối Hàng hóa/kho hàng, v.v.<br>- Mỗi khối gồm các trường: Lý do xử lý; Thời gian xử lý; Địa điểm xử lý. |
| Lý do xử lý | String(500) | Có | Trống | - Nhập trực tiếp lý do xử lý tài sản bảo đảm.<br>- Nếu nhập chung, giá trị áp dụng cho toàn bộ tài sản được chọn.<br>- Nếu nhập riêng, giá trị chỉ áp dụng cho các tài sản được chọn trong Loại tài sản tương ứng. |
| Thời gian xử lý | Date | Có | Trống | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Dự kiến thời điểm bắt đầu thu giữ hoặc xử lý tài sản. Phải lớn hơn hoặc bằng ngày hiện tại.<br>- Nếu nhập chung, giá trị áp dụng cho toàn bộ tài sản được chọn.<br>- Nếu nhập riêng, giá trị chỉ áp dụng cho các tài sản được chọn trong Loại tài sản tương ứng. |
| Địa điểm xử lý | String(500) | Có | Trống | - Địa điểm dự kiến tiến hành xử lý tài sản.<br>- Nếu nhập chung, giá trị áp dụng cho toàn bộ tài sản được chọn.<br>- Nếu nhập riêng, giá trị chỉ áp dụng cho các tài sản được chọn trong Loại tài sản tương ứng. |

###### 4.1.5.3.1.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Quay lại | Nút | - Quay lại màn hình MH01, giữ nguyên Loại thông báo, Nguồn tài sản thông báo xử lý và thông tin tra cứu đã nhập (nếu có). |
| 2 | Lưu nháp | Nút | - Lưu tạm hồ sơ dưới trạng thái "Lưu nháp" mà không kiểm tra tính đầy đủ thông tin, ngoại trừ trường Người yêu cầu đăng ký.<br>- Chưa chọn Người yêu cầu đăng ký: hệ thống hiển thị thông báo "Vui lòng chọn Người yêu cầu đăng ký trước khi lưu nháp!", đánh dấu lỗi tại trường, không lưu.<br>- Lưu thành công: hiển thị thông báo "Lưu nháp hồ sơ thành công!". |
| 3 | Tiếp tục | Nút | - Thao tác: NSD click nút Tiếp tục.<br>- Kiểm tra:<br>+ **TH1 (Bỏ trống trường bắt buộc):** Áp dụng quy tắc **[BR-VAL-001]**, hệ thống hiển thị cảnh báo lỗi **[MSG-ERR-VAL-001]** dưới các trường bắt buộc bị bỏ trống.<br>+ **TH2 (Thiếu tài sản xử lý):** Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**, NSD phải tích chọn ít nhất 01 tài sản trong danh sách tài sản. Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**, NSD phải nhập ít nhất 01 tài sản hợp lệ theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh). Hệ thống hiển thị lỗi **[MSG-ERR-DK-025]**.<br>+ **TH3 (Thiếu thông tin xử lý tài sản theo cách nhập đã chọn):** Áp dụng quy tắc **[BR-VAL-001]**, nếu chọn "Áp dụng chung cho tất cả tài sản được chọn", bắt buộc nhập đủ Lý do xử lý, Thời gian xử lý, Địa điểm xử lý tại khối chung; nếu chọn "Nhập riêng theo từng Loại tài sản xử lý", bắt buộc nhập đủ 03 trường này tại từng nhóm tài sản có tài sản thuộc phạm vi xử lý. Bỏ trống trường nào thì hệ thống hiển thị lỗi **[MSG-ERR-VAL-001]** tại trường đó.<br>+ **TH4 (Thời gian xử lý không hợp lệ):** Ngày xử lý nhỏ hơn ngày hiện tại. Nếu nhập riêng, kiểm tra trên từng khối thông tin xử lý tài sản riêng. Hệ thống hiển thị lỗi **[MSG-ERR-DK-026]**.<br>+ **TH5 (Tài sản bị khóa bởi giao dịch khác):** Áp dụng với Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**. Nếu có tài sản được chọn đang ở trạng thái `Đang xử lý tài sản` hoặc đang bị khóa bởi hồ sơ thay đổi/xóa khác đang chờ duyệt, hệ thống hiển thị lỗi **[MSG-ERR-DK-027]**.<br>+ **TH6 (Validation nhập mới theo Đăng ký mới BPBĐ):** Áp dụng với Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**. Hệ thống kiểm tra các ràng buộc nhập liệu của Thông tin chung, Bên bảo đảm, Bên nhận bảo đảm, Tài sản bảo đảm theo quy định tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>+ **TH Hợp lệ:** Chuyển hướng người dùng sang Màn hình Xem trước (MH03) kèm theo dữ liệu tạm của hồ sơ thông báo xử lý. |
| 4 | Cập nhật | Nút | - **Điều kiện hiển thị**: Chỉ hiển thị đối với trường hợp Cập nhật Thông báo xử lý tài sản bảo đảm lần đầu (Người dùng chọn Cập nhật tại màn hình Quản lý yêu cầu đã đăng ký) và hồ sơ ở trạng thái Lưu nháp.<br>- **Thao tác**: NSD click nút "Cập nhật" ở cuối màn hình.<br>- **Kiểm tra**: Thực hiện các bước kiểm tra (validation) dữ liệu tương tự như khi thực hiện lần đầu (các bước validate khi bấm nút Tiếp tục tại STT 3).<br>- **Xử lý**:<br>+ Hệ thống lưu lại thông tin cập nhật, hồ sơ giữ nguyên trạng thái Lưu nháp.<br>+ Hệ thống hiển thị thông báo thành công: "Cập nhật thông tin hồ sơ thành công."<br>+ Chuyển hướng người dùng quay trở lại Màn hình Danh sách yêu cầu đã đăng ký ([SRS_Qly_yeu_cau_da_dky_Phieu dang ky.md](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md)). Đóng form cập nhật thông tin. |
| 5 | Hủy | Nút | - **Điều kiện hiển thị**: Chỉ hiển thị đối với trường hợp Cập nhật Thông báo xử lý tài sản bảo đảm lần đầu (Người dùng chọn Cập nhật tại màn hình Quản lý yêu cầu đã đăng ký) và hồ sơ ở trạng thái Lưu nháp.<br>- **Thao tác**: NSD click nút "Hủy" ở cuối màn hình.<br>- **Xử lý**: Hệ thống đóng màn hình Cập nhật và trở về màn Danh sách yêu cầu đã đăng ký ([SRS_Qly_yeu_cau_da_dky_Phieu dang ky.md](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md)). |

---

<a id="41532-mh03---man-hinh-xem-truoc-review-dang-ky-lan-dau"></a>
##### 4.1.5.3.2. MH03 - Màn hình Xem trước (Review) đăng ký lần đầu

###### 4.1.5.3.2.1. Màn hình

![Màn hình Xem trước đăng ký lần đầu](images/TBXL_LanDau_MH03_Xem_truoc.png)

###### 4.1.5.3.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin người yêu cầu đăng ký** | | | | |
| Người yêu cầu đăng ký | String(100) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Đối tượng thực hiện đăng ký đã chọn ở MH02. |
| Tài liệu chứng minh (pdf) | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Link xem/tải tệp đính kèm tài liệu chứng minh tư cách pháp lý (nếu có). |
| Họ và tên/Tên tổ chức | String(255) | - | Theo tài khoản đăng nhập | Control UI: Label/Chỉ đọc - Read-only.<br>- Họ và tên cá nhân hoặc Tên tổ chức của tài khoản đang thực hiện đăng ký. |
| **II. Thông tin tham chiếu hồ sơ gốc / thông tin khởi tạo** | | | | |
| Nguồn tài sản thông báo xử lý | String(50) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị nguồn tài sản đã chọn tại MH01, đặt trước trường Trường hợp đăng ký. |
| Trường hợp đăng ký | String(255) | - | "Thông báo xử lý tài sản bảo đảm lần đầu" | Control UI: Label/Chỉ đọc - Read-only.<br>- Trạng thái chỉ đọc. |
| Số đăng ký lần đầu | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**.<br>- Số đăng ký lần đầu của hồ sơ gốc. |
| Thời điểm đăng ký lần đầu | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Thời điểm có hiệu lực | Datetime | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký** và hồ sơ gốc đã có hiệu lực.<br>- Ngày giờ hồ sơ gốc được ký duyệt/có hiệu lực trên hệ thống. Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Xem hồ sơ gốc | - | - | - | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**.<br>- Đường dẫn mở tệp PDF văn bản chứng nhận đăng ký biện pháp bảo đảm gốc. |
| **III. Bên bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu lấy từ MH02 và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên bảo đảm | - | - | Lấy từ MH02 | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên bảo đảm theo tiêu đề động tương ứng.<br>- Cột: STT; LOẠI CHỦ THỂ; SỐ GIẤY TỜ CHỨNG MINH TƯ CÁCH PHÁP LÝ; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **IV. Bên nhận bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu lấy từ MH02 và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên nhận bảo đảm | - | - | Lấy từ MH02 | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên nhận bảo đảm theo tiêu đề động tương ứng.<br>- Cột: STT; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **V. Thông tin chung & Nghĩa vụ được bảo đảm** | | | | |
| Thời điểm đăng ký | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Loại hình giao dịch | Enum(String(50)) | - | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**.<br>- Hiển thị Loại hình giao dịch của hồ sơ BPBĐ gốc: "Biện pháp bảo đảm" hoặc "Hợp đồng" [DM_01].<br>- Trạng thái chỉ đọc. |
| Cơ quan tiếp nhận | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Cơ quan tiếp nhận hồ sơ. |
| Loại biện pháp | Enum(String(50)) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Loại hình giao dịch là "Biện pháp bảo đảm". |
| Loại hợp đồng | Enum(String(50)) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Loại hình giao dịch là "Hợp đồng". |
| Số hợp đồng | Decimal(18,0) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Số hợp đồng. |
| Ngày có hiệu lực của hợp đồng | Date | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Định dạng: `dd/mm/yyyy`. |
| Giá trị khoản vay hoặc nghĩa vụ (VND) | Decimal(18,0) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Giá trị khoản vay/nghĩa vụ của hồ sơ gốc. |
| Quy mô | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Quy mô bên bảo đảm. |
| Chủ doanh nghiệp là nữ giới? | Boolean | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị "Có" hoặc "Không" tương ứng trạng thái tích chọn. |
| **VI. Danh sách tài sản xử lý** | | | | - Tiêu đề khối hiển thị là **Danh sách tài sản xử lý**.<br>- Màn Review chỉ hiển thị bản thông tin cuối cùng của các tài sản thuộc phạm vi xử lý tại MH02, ở trạng thái chỉ đọc.<br>- Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**: chỉ hiển thị các tài sản đã được chọn xử lý từ hồ sơ gốc.<br>- Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**: hiển thị toàn bộ tài sản đã nhập mới tại MH02; cấu trúc review tham chiếu [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41132-mo-ta-thong-tin-tren-man-hinh).<br>- Không hiển thị thông tin cấu hình cách nhập, trường phân nhóm tài sản hoặc bất kỳ thông tin đánh dấu thay đổi nào. |
| Thông tin xử lý tài sản | - | - | Lấy từ MH02 | Control UI: Khối chỉ đọc.<br>- Hiển thị thông tin xử lý tài sản final đã nhập/xác nhận tại MH02.<br>- Trường hợp nhập chung: hiển thị 01 khối với tiêu đề **Thông tin xử lý tài sản chung**, nằm ngay dưới lựa chọn/tiêu đề khối, phía trên danh sách nhóm tài sản được chọn.<br>- Trường hợp nhập riêng: hiển thị các khối với tiêu đề **Thông tin xử lý tài sản của [Tên nhóm tài sản]**, nằm trong từng nhóm tài sản có tài sản được chọn xử lý.<br>- Mỗi khối gồm các trường: Lý do xử lý; Thời gian xử lý; Địa điểm xử lý. |
| Lý do xử lý | Text(2000) | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng. |
| Thời gian xử lý | Datetime | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng.<br>- Định dạng: `dd/mm/yyyy`. |
| Địa điểm xử lý | String(255) | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng. |

###### 4.1.5.3.2.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Quay lại | Nút | - Thao tác: NSD click nút Quay lại.<br>- Xử lý: Đóng màn hình xem trước và quay trở về màn hình Nhập thông tin (MH02), giữ nguyên toàn bộ dữ liệu đã nhập trên form và trạng thái tích chọn trong danh sách tài sản. |
| 2 | Gửi đăng ký | Nút | - Thao tác: NSD click nút Gửi đăng ký.<br>- Kiểm tra lại điều kiện (Two-pass validation):<br>+ Đối với luồng **Từ hồ sơ BPBĐ đã đăng ký**: Hệ thống kiểm tra lại điều kiện hồ sơ gốc và tài sản tại thời điểm bấm Gửi đăng ký:<br>  * Hồ sơ gốc không còn ở trạng thái "Hoàn thành": hiển thị **[MSG-ERR-DK-002]**.<br>  * Hồ sơ gốc bị ngăn chặn/tạm dừng giao dịch: hiển thị **[MSG-ERR-DK-003]**.<br>  * Hồ sơ gốc phát sinh hồ sơ liên quan khác đang xử lý: hiển thị **[MSG-ERR-DK-004]**.<br>  * Hồ sơ gốc đã có thông báo xử lý khác hoàn thành có hiệu lực: hiển thị **[MSG-ERR-DK-006]**.<br>  * Hồ sơ gốc đã được xóa đăng ký: hiển thị **[MSG-ERR-DK-018]**.<br>  * Hồ sơ gốc đã bị hủy đăng ký toàn phần: hiển thị **[MSG-ERR-DK-019]**.<br>  * Tài sản được chọn bị khóa hoặc đưa vào tiến trình xử lý khác: hiển thị **[MSG-ERR-DK-027]**.<br>Nếu vi phạm bất kỳ điều kiện nào, hệ thống chặn chuyển tiếp sang thanh toán, hiển thị thông báo lỗi tương ứng và giữ nguyên màn hình Xem trước.<br>- Xử lý khi thỏa mãn điều kiện:<br>+ Ghi nhận hồ sơ dưới trạng thái **"Chờ thanh toán"**; chưa chuyển hồ sơ sang **Chờ duyệt** tại bước này.<br>+ Ghi nhận Nguồn tiếp nhận là "Trực tuyến".<br>+ Đóng gói thông tin thanh toán (Mã hồ sơ tạm, lệ phí xử lý lấy từ biểu phí, nội dung thanh toán) và chuyển hướng người dùng sang Cổng thanh toán [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md).<br>+ Chỉ sau khi hệ thống nhận kết quả **thanh toán thành công** từ Cổng thanh toán/Webhook, hồ sơ mới được chuyển sang trạng thái **"Chờ duyệt"**.<br>+ Nếu Nguồn tài sản = **Tài sản chưa đăng ký BPBĐ**, hệ thống chỉ sinh Số thông báo xử lý và mã PIN mới sau khi thanh toán thành công và hồ sơ được ghi nhận chuyển sang **Chờ duyệt**.<br>+ Nếu Nguồn tài sản = **Từ hồ sơ BPBĐ đã đăng ký**, không sinh mã PIN mới cho hồ sơ thông báo xử lý. |
| 3 | Lắng nghe trạng thái thanh toán & Hiển thị kết quả (Auto) | Background Task / Redirect | Hệ thống thực hiện lắng nghe trạng thái thanh toán từ Cổng thanh toán (Webhook callback).<br>- Khi thanh toán thành công: chuyển hồ sơ sang trạng thái **Chờ duyệt** và hiển thị kết quả giao dịch tại Màn hình Kết quả Giao dịch chung của hệ thống.<br>- Khi thanh toán không thành công/hủy/quá hạn: giữ hồ sơ ở trạng thái thanh toán tương ứng theo tính năng Quản lý thanh toán phí, không chuyển sang **Chờ duyệt**.<br>- Chi tiết quy trình xử lý Webhook cho các trường hợp TH1 đến TH7: Tham chiếu tại [Xử lý kết quả trả về từ Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#414-xu-ly-ket-qua-tra-ve-tu-cong-thanh-toan).<br>- Chi tiết giao diện và cấu hình hiển thị kết quả giao dịch: Tham chiếu tại [MH02 - Màn hình Kết quả thanh toán thành công - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#415-mh02---man-hinh-ket-qua-thanh-toan-thanh-cong). |

---

##### 4.1.5.3.3. Màn hình Thanh toán lệ phí và Kết quả thanh toán
- Sau khi người dùng gửi hồ sơ có phát sinh lệ phí, hệ thống chuyển sang Màn hình Thanh toán lệ phí. Màn hình chỉ hiển thị khối lệ phí của hồ sơ và nhóm nút thao tác.
- Người dùng click `THANH TOÁN` thì hệ thống tạo giao dịch thanh toán và chuyển người dùng sang Cổng thanh toán theo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#413-mh01---khoi-tao-giao-dich-va-chuyen-cong-thanh-toan). Người dùng chọn phương thức thanh toán trên Cổng thanh toán.
- Sau khi thanh toán, hệ thống tự động chuyển hướng người dùng quay trở lại hệ thống và hiển thị màn hình kết quả theo từng trường hợp dưới đây.

###### 4.1.5.3.3.1. Màn hình Thanh toán lệ phí

**4.1.5.3.3.1.1. Màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Màn hình (mục 4.1.3.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4131-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Thanh toán lệ phí](images/TBXL_Thanh_toan_le_phi.png)

**4.1.5.3.3.1.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Mô tả thông tin trên màn hình (mục 4.1.3.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4132-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.3.3.1.3. Chức năng trên màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Chức năng trên màn hình (mục 4.1.3.4)](SRS_Thanh%20toan%20truc%20tuyen.md#4134-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.3.3.2. Màn hình Kết quả thanh toán thành công

**4.1.5.3.3.2.1. Màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Màn hình (mục 4.1.5.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4151-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán thành công](images/TBXL_Ket_qua_thanh_toan.png)

**4.1.5.3.3.2.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Mô tả thông tin trên màn hình (mục 4.1.5.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4152-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.3.3.2.3. Chức năng trên màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Chức năng trên màn hình (mục 4.1.5.3)](SRS_Thanh%20toan%20truc%20tuyen.md#4153-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.3.3.3. Màn hình Kết quả thanh toán - Giao dịch thất bại

**4.1.5.3.3.3.1. Màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Màn hình (mục 4.1.6.1.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41611-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Giao dịch thất bại](images/TTTT_MH02_Ket_qua_That_bai.png)

**4.1.5.3.3.3.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Mô tả thông tin trên màn hình (mục 4.1.6.1.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41612-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.3.3.3.3. Chức năng trên màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Chức năng trên màn hình (mục 4.1.6.1.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41613-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.3.3.4. Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn

**4.1.5.3.3.4.1. Màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Màn hình (mục 4.1.6.2.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41621-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn](images/TTTT_MH02_Ket_qua_Het_han_phien.png)

**4.1.5.3.3.4.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Mô tả thông tin trên màn hình (mục 4.1.6.2.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41622-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.3.3.4.3. Chức năng trên màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Chức năng trên màn hình (mục 4.1.6.2.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41623-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

---

<a id="41534-quy-tac-sinh-so-thong-bao-va-ma-pin"></a>
##### 4.1.5.3.4. Quy tắc sinh Số thông báo và mã PIN

| Trường hợp | Thời điểm sinh thông tin | Quy tắc |
| :-- | :-- | :-- |
| Đăng ký thông báo xử lý lần đầu từ hồ sơ BPBĐ đã đăng ký | Sau khi thanh toán thành công và hồ sơ được chuyển sang trạng thái **Chờ duyệt** | Hệ thống sinh Số thông báo xử lý để quản lý hồ sơ thông báo. **Không sinh mã PIN mới**; hồ sơ thông báo gắn với hồ sơ BPBĐ gốc và không tạo thêm mã PIN độc lập cho thông báo xử lý. |
| Đăng ký thông báo xử lý lần đầu cho tài sản chưa đăng ký BPBĐ | Sau khi thanh toán thành công và hồ sơ được chuyển sang trạng thái **Chờ duyệt** | Hệ thống sinh Số thông báo xử lý và **mã PIN mới** cho hồ sơ thông báo xử lý tài sản. Mã PIN này dùng để tra cứu, đăng ký thay đổi, xóa thông báo xử lý tài sản về sau. |

- Trước khi thanh toán thành công, hồ sơ chỉ có Mã hồ sơ tạm/phục vụ thanh toán và chưa được chuyển sang trạng thái **Chờ duyệt**.
- Nếu thanh toán không thành công, bị hủy hoặc quá hạn, hệ thống không sinh Số thông báo chính thức/mã PIN mới cho hồ sơ tài sản chưa đăng ký BPBĐ.

---

#### 4.1.5.4. Đăng ký thay đổi thông báo xử lý tài sản bảo đảm

<a id="41541-mh02---man-hinh-nhap-thong-tin-thay-doi-thong-bao-xu-ly"></a>
##### 4.1.5.4.1. MH02 - Màn hình Nhập thông tin thay đổi thông báo xử lý

###### 4.1.5.4.1.1. Màn hình

![Màn hình Nhập thông tin thay đổi thông báo xử lý](images/TBXL_ThayDoi_MH02_Nhap_thong_tin.png)

###### 4.1.5.4.1.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin người yêu cầu đăng ký** | | | | |
| Người yêu cầu đăng ký | Enum(String(50)) | Có | "-- Vui lòng lựa chọn người yêu cầu đăng ký --" | Control UI: Combobox.<br>Gồm:<br>+ Bên nhận bảo đảm<br>+ Chi nhánh của pháp nhân, người đại diện<br>- Tham chiếu Danh mục Tư cách người yêu cầu đăng ký [DM_03].<br>- Lấy từ thông báo gốc. |
| Tải lên tài liệu chứng minh (pdf) | File | Tùy điều kiện | Trống | Control UI: Bảng tài liệu đính kèm 01 dòng (cùng kiểu bảng "Tài liệu đính kèm" của hệ thống), gồm các cột: **STT**; **Tên tài liệu, văn bản** (tên loại tài liệu của trường, kèm nhãn "Bắt buộc" khi trường bắt buộc); **File đính kèm** (nút "Tải file"; đã có tệp thì hiển thị biểu tượng loại tệp và tên tệp); **Thao tác** (biểu tượng **Xem file** mở tệp ở tab mới và **Xóa tệp** gỡ tệp để tải lại; hai biểu tượng mờ khi chưa có tệp). Bảng nằm trên một dòng riêng, chiếm trọn chiều ngang của khối thông tin (không đặt cạnh trường khác). Tên tệp dài hiển thị rút gọn bằng dấu "…", rê chuột để xem tên đầy đủ. Khi bảng hiển thị trong cột hẹp, nhãn "Bắt buộc" hiển thị xuống dòng dưới tên tài liệu; cột hẹp hơn nữa thì ẩn cột STT. Dòng hướng dẫn dưới bảng: "Dung lượng tệp tin tối đa 20MB.".<br>- Chỉ hiển thị và bắt buộc đính kèm khi Người yêu cầu đăng ký chọn đối tượng là "Chi nhánh của pháp nhân, người đại diện".<br>- Chỉ nhận tệp .pdf, dung lượng tối đa 20MB.<br>**- Xem file** (biểu tượng mắt): Mờ khi chưa có file được tải lên. Cho phép mở file sang tab mới trên trình duyệt.<br>**- Xóa tệp** (biểu tượng thùng rác): Mờ khi chưa có file được tải lên. Cho phép xóa file đã tải lên. |
| **II. Thông tin tham chiếu hồ sơ gốc (Read-only)** | | | | |
| Nguồn tài sản thông báo xử lý | String(50) | - | "Từ thông báo xử lý tài sản đã đăng ký" | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị cố định "Từ thông báo xử lý tài sản đã đăng ký", đặt trước trường Trường hợp đăng ký. |
| Trường hợp đăng ký | String(100) | Có | "Thay đổi thông báo xử lý tài sản bảo đảm" | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị cố định dạng chỉ đọc. |
| Số thông báo xử lý lần đầu | String(50) | Có | Theo thông báo gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Số thông báo xử lý tài sản gốc đã chọn ở bước tra cứu. |
| Số đăng ký lần đầu | String(50) | Có | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Số đăng ký lần đầu của biện pháp bảo đảm gốc. |
| Thời điểm đăng ký lần đầu | String(255) | Có | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Ngày giờ đăng ký lần đầu của biện pháp bảo đảm gốc.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Thời điểm có hiệu lực | Datetime | Không | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Ngày giờ hồ sơ gốc được ký duyệt/có hiệu lực trên hệ thống.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`.<br>- Chỉ hiển thị khi hồ sơ gốc đã có hiệu lực. |
| Xem hồ sơ gốc | - | Có | - | Control UI: Label/Chỉ đọc - Read-only.<br>- Đường dẫn mở tệp PDF văn bản chứng nhận đăng ký biện pháp bảo đảm gốc. |
| **III. Bên bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu kế thừa từ hồ sơ gốc/đăng ký thay đổi gần nhất và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên bảo đảm | - | - | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên bảo đảm theo tiêu đề động tương ứng.<br>- Không cho phép Thêm, Sửa, Xóa.<br>- Cột: STT; LOẠI CHỦ THỂ; SỐ GIẤY TỜ CHỨNG MINH TƯ CÁCH PHÁP LÝ; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **IV. Bên nhận bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu kế thừa từ hồ sơ gốc/đăng ký thay đổi gần nhất và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên nhận bảo đảm | - | - | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên nhận bảo đảm theo tiêu đề động tương ứng.<br>- Không cho phép Thêm, Sửa, Xóa.<br>- Cột: STT; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **V. Thông tin chung & Nghĩa vụ được bảo đảm (Tự động điền)** | | | | Toàn bộ trường trong khối này ở trạng thái chỉ đọc (Read-only), không cho phép chỉnh sửa, ngoại trừ Cơ quan tiếp nhận. |
| Thời điểm đăng ký | String(255) | Có | Thời điểm hiện tại | Control UI: Label/Chỉ đọc - Read-only.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss` khi gửi thành công. |
| Loại hình giao dịch | Enum(String(50)) | Có | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị Loại hình giao dịch của hồ sơ BPBĐ gốc: "Biện pháp bảo đảm" hoặc "Hợp đồng" [DM_01].<br>- Hiển thị cố định dạng chỉ đọc. |
| Cơ quan tiếp nhận | Enum(String(100)) | Có | Theo hồ sơ gốc | Control UI: Hộp chọn.<br>- Mặc định hiển thị theo Cơ quan tiếp nhận của hồ sơ gốc/thông báo gốc hoặc thay đổi gần nhất.<br>- Cho phép NSD thay đổi Cơ quan tiếp nhận tại màn nhập liệu. |
| Loại biện pháp | Enum(String(50)) | Có | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Loại hình giao dịch là "Biện pháp bảo đảm". |
| Loại hợp đồng | Enum(String(50)) | Có | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Loại hình giao dịch là "Hợp đồng". |
| Số hợp đồng | String(100) | Có | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Label/Chỉ đọc - Read-only.<br>- Số hợp đồng đã đăng ký. |
| Ngày có hiệu lực của hợp đồng | Date | Có | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Label/Chỉ đọc - Read-only.<br>- Định dạng: `dd/mm/yyyy`. |
| Giá trị khoản vay hoặc nghĩa vụ (VND) | Decimal(18,0) | Không | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Label/Chỉ đọc - Read-only.<br>- Giá trị khoản vay/nghĩa vụ của hồ sơ gốc. |
| Quy mô | Enum(String(50)) | Không | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Label/Chỉ đọc - Read-only.<br>- Quy mô bên bảo đảm. |
| Chủ doanh nghiệp là nữ giới? | Boolean | Không | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Label/Chỉ đọc - Read-only (Checkbox vô hiệu hóa).<br>- Trạng thái tích chọn từ hồ sơ gốc, không cho phép chỉnh sửa. |
| **VI. Danh sách tài sản xử lý** | | | | - Tiêu đề khối hiển thị là **Danh sách tài sản xử lý**; tài sản hiển thị theo từng nhóm Loại tài sản, mỗi nhóm có bảng tài sản riêng.<br>- Trong luồng thay đổi thông báo xử lý, khối này hiển thị danh sách tài sản xử lý theo thông báo gần nhất đang có hiệu lực để người dùng tích chọn/bỏ tích chọn.<br>- Với tài sản đã có trong thông báo gần nhất đang có hiệu lực: toàn bộ thông tin chi tiết của tài sản hiển thị ở trạng thái chỉ đọc (Read-only); NSD chỉ được tích/bỏ tích chọn để giữ trong hoặc rút khỏi phạm vi xử lý.<br>- Cho phép NSD bổ sung tài sản mới chưa thuộc thông báo xử lý hiện hành, bao gồm tài sản chưa từng đăng ký BPBĐ. Cấu trúc nhập tài sản bổ sung mới tham chiếu [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Tài sản bổ sung mới mặc định thuộc phạm vi thông báo xử lý và được gắn nhãn **Bổ sung xử lý** tại màn nhập liệu theo [Mục 4.1.5.4.8 - Quy định hiển thị nhãn biến động trên màn nhập liệu](#41544-quy-dinh-hien-thi-nhan-bien-dong-tren-man-nhap-lieu). |
| Cột: Tích chọn thông báo | Boolean | Có | Theo thông báo gốc/Thay đổi gần nhất | Control UI: Checkbox.<br>- Hiển thị cho các tài sản đã có trong thông báo gần nhất đang có hiệu lực.<br>- NSD tích chọn hoặc bỏ tích chọn để thay đổi danh sách tài sản xử lý.<br>- Với tài sản bổ sung mới, hệ thống mặc định đưa vào phạm vi xử lý; nếu UI vẫn hiển thị checkbox thì mặc định tích chọn và cho phép bỏ chọn trước khi gửi hồ sơ. |
| Bộ lọc nhanh tài sản | - | Không | Trống | Control UI: Vùng lọc nằm trong nhóm tài sản, phía trên bảng tài sản của nhóm.<br>- Nhóm **Phương tiện giao thông cơ giới đường bộ, xe máy chuyên dùng có số khung**: Tên phương tiện; Số khung; Số máy; Biển số.<br>- Nhóm **Tàu cá, phương tiện giao thông đường thủy nội địa, phương tiện giao thông đường sắt**: Tên phương tiện/Nhãn hiệu; Tên/Họ tên chủ phương tiện; Số đăng ký; Cơ quan cấp giấy chứng nhận.<br>- Nút **Tìm kiếm**: lọc bảng tài sản của nhóm theo các tiêu chí đã nhập; so khớp gần đúng, không phân biệt chữ hoa/thường và dấu tiếng Việt. Lọc không làm thay đổi trạng thái tích chọn tài sản.<br>- Nút **Xóa lọc**: xóa các tiêu chí và hiển thị lại toàn bộ tài sản của nhóm. |
| Thêm tài sản bổ sung mới | - | Không | - | Control UI: Nút bấm.<br>- Cho phép NSD thêm tài sản mới vào thông báo xử lý trong luồng thay đổi.<br>- Khi bấm, hệ thống hiển thị khối nhập tài sản theo cấu trúc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Các thao tác Thêm dòng, Xóa dòng, Import, validation dữ liệu tài sản bổ sung mới tham chiếu [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh); tài liệu này không mô tả lặp lại chi tiết từng loại tài sản. |
| Nhãn biến động | - | - | Tự động | Control UI: Tag trạng thái.<br>- Chỉ áp dụng tại MH02 để đánh dấu các thông tin có thay đổi so với thông báo xử lý tài sản gần nhất đang có hiệu lực.<br>- Các nhãn gồm: **Bổ sung xử lý**, **Rút khỏi thông báo**, **Sửa thông tin**.<br>- Vị trí và điều kiện hiển thị chi tiết tham chiếu [Mục 4.1.5.4.8 - Quy định hiển thị nhãn biến động trên màn nhập liệu](#41544-quy-dinh-hien-thi-nhan-bien-dong-tren-man-nhap-lieu). |
| Cách nhập thông tin xử lý tài sản | Enum(String(50)) | Có | Theo thông báo gốc/Thay đổi gần nhất | Control UI: Radio group/segmented control.<br>Gồm:<br>+ **Áp dụng chung cho tất cả tài sản được chọn**<br>+ **Nhập riêng theo từng Loại tài sản xử lý**<br>- Nếu thông báo gốc/thay đổi gần nhất chưa lưu chế độ này, mặc định là **Áp dụng chung cho tất cả tài sản được chọn**.<br>- Khi chuyển từ **Áp dụng chung** sang **Nhập riêng**, hệ thống tự động sao chép dữ liệu đang có ở khối chung sang từng khối riêng của các Loại tài sản đã có tài sản được chọn, cho phép NSD chỉnh sửa từng khối riêng sau đó.<br>- Khi chuyển từ **Nhập riêng** sang **Áp dụng chung**, hệ thống hiển thị 01 khối chung; nếu các khối riêng đang có dữ liệu khác nhau, hệ thống giữ dữ liệu của khối riêng đầu tiên làm gợi ý cho khối chung và cho phép NSD chỉnh sửa trước khi tiếp tục.<br>- Dữ liệu của chế độ không hiển thị được giữ tạm trong phiên làm việc để tránh mất thông tin khi NSD đổi qua lại giữa hai cách nhập trước khi lưu/gửi. |
| Thông tin xử lý tài sản | - | Có | Theo thông báo gốc/Thay đổi gần nhất | Control UI: Khối nhập liệu.<br>- Chỉ hiển thị khi có ít nhất một tài sản được tích chọn xử lý.<br>- Nếu **Cách nhập thông tin xử lý tài sản** = "Áp dụng chung cho tất cả tài sản được chọn": hiển thị 01 khối với tiêu đề **Thông tin xử lý tài sản chung**, nằm ngay dưới lựa chọn/tiêu đề khối, phía trên danh sách nhóm tài sản được chọn.<br>- Nếu **Cách nhập thông tin xử lý tài sản** = "Nhập riêng theo từng Loại tài sản xử lý": hiển thị nhiều khối với tiêu đề **Thông tin xử lý tài sản của [Tên loại tài sản]**, nằm trong từng Loại tài sản có ít nhất một tài sản được tích chọn xử lý.<br>- Mỗi khối gồm các trường: Lý do xử lý; Thời gian xử lý; Địa điểm xử lý. |
| Lý do xử lý | String(500) | Có | Theo thông báo gốc/Thay đổi gần nhất | - Cho phép chỉnh sửa, nhập trực tiếp lý do xử lý tài sản bảo đảm.<br>- Nếu nhập chung, giá trị áp dụng cho toàn bộ tài sản được chọn.<br>- Nếu nhập riêng, giá trị chỉ áp dụng cho các tài sản được chọn trong Loại tài sản tương ứng. |
| Thời gian xử lý | Date | Có | Theo thông báo gốc/Thay đổi gần nhất | Control UI: Datepicker.<br>- Văn bản gợi ý hiển thị mờ "dd/mm/yyyy", có biểu tượng Lịch ở bên phải ô.<br>- Cho phép nhập trực tiếp theo định dạng dd/mm/yyyy hoặc chọn từ lịch (ô chọn Tháng, ô chọn Năm, nút "Hôm nay" điền ngày hiện tại, nút "Xóa" xóa ngày đã chọn).<br>- Dự kiến thời điểm bắt đầu xử lý tài sản. Phải lớn hơn hoặc bằng ngày hiện tại.<br>- Nếu nhập chung, giá trị áp dụng cho toàn bộ tài sản được chọn.<br>- Nếu nhập riêng, giá trị chỉ áp dụng cho các tài sản được chọn trong Loại tài sản tương ứng. |
| Địa điểm xử lý | String(500) | Có | Theo thông báo gốc/Thay đổi gần nhất | - Địa điểm dự kiến tiến hành xử lý tài sản.<br>- Nếu nhập chung, giá trị áp dụng cho toàn bộ tài sản được chọn.<br>- Nếu nhập riêng, giá trị chỉ áp dụng cho các tài sản được chọn trong Loại tài sản tương ứng. |
| **VII. Lịch sử thay đổi thông báo xử lý tài sản** | | | | - Hiển thị sau khối Danh sách tài sản xử lý, ở trạng thái chỉ đọc. |
| Bảng lịch sử thay đổi | - | - | Theo thông báo gốc | Control UI: Bảng/Lưới chỉ đọc.<br>- Liệt kê các lần đăng ký của thông báo xử lý (lần đầu và các lần thay đổi đã có).<br>- Cột: STT; Số đăng ký thay đổi; Thời điểm đăng ký (định dạng `dd/mm/yyyy hh:mm`); Người thực hiện; Nội dung thay đổi. |

###### 4.1.5.4.1.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Quay lại | Nút | - Quay lại màn hình MH01, giữ nguyên Số đăng ký và PIN. |
| 2 | Lưu nháp | Nút | - Lưu tạm hồ sơ thay đổi dưới dạng "Lưu nháp".<br>- Chưa chọn Người yêu cầu đăng ký: hệ thống hiển thị thông báo "Vui lòng chọn Người yêu cầu đăng ký trước khi lưu nháp!", không lưu.<br>- Lưu thành công: hiển thị thông báo "Lưu nháp hồ sơ thành công!". |
| 3 | Tiếp tục | Nút | - Thao tác: NSD click nút Tiếp tục.<br>- Kiểm tra:<br>+ **TH1 (Bỏ trống trường bắt buộc):** Áp dụng quy tắc **[BR-VAL-001]**, hệ thống hiển thị cảnh báo lỗi **[MSG-ERR-VAL-001]** dưới các trường bắt buộc bị bỏ trống.<br>+ **TH2 (Thiếu tài sản xử lý sau thay đổi):** Cho phép NSD tích chọn thêm, bỏ chọn tài sản hiện có hoặc bổ sung tài sản mới. Nếu sau thay đổi không còn tài sản nào thuộc phạm vi xử lý, hệ thống hiển thị lỗi **[MSG-ERR-DK-025]**.<br>+ **TH3 (Thiếu thông tin xử lý tài sản theo cách nhập đã chọn):** Áp dụng quy tắc **[BR-VAL-001]**, nếu chọn "Áp dụng chung cho tất cả tài sản được chọn", bắt buộc nhập đủ Lý do xử lý, Thời gian xử lý, Địa điểm xử lý tại khối chung; nếu chọn "Nhập riêng theo từng Loại tài sản xử lý", bắt buộc nhập đủ 03 trường này tại từng nhóm tài sản có ít nhất một tài sản thuộc phạm vi xử lý. Bỏ trống trường nào thì hệ thống hiển thị lỗi **[MSG-ERR-VAL-001]** tại trường đó.<br>+ **TH4 (Thời gian xử lý không hợp lệ):** Ngày xử lý nhỏ hơn ngày hiện tại. Hệ thống hiển thị lỗi **[MSG-ERR-DK-026]**.<br>+ **TH5 (Tài sản bổ sung bị trùng hoặc bị khóa):** Tài sản bổ sung mới nếu đang trong tiến trình xử lý khác hoặc thuộc thông báo xử lý khác thì hệ thống hiển thị lỗi **[MSG-ERR-DK-027]**.<br>+ **TH6 (Validation tài sản bổ sung mới):** Với tài sản bổ sung mới, kiểm tra cấu trúc nhập liệu và validation theo quy định tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- **TH Hợp lệ:** Chuyển sang Màn hình Xem trước thay đổi (MH03). |
| 4 | Cập nhật | Nút | - **Điều kiện hiển thị**: Chỉ hiển thị đối với trường hợp Cập nhật Thay đổi thông báo xử lý tài sản bảo đảm (Người dùng chọn Cập nhật tại màn hình Quản lý yêu cầu đã đăng ký) và hồ sơ ở trạng thái Lưu nháp.<br>- **Thao tác**: NSD click nút "Cập nhật" ở cuối màn hình.<br>- **Kiểm tra**: Thực hiện các bước kiểm tra (validation) dữ liệu tương tự như khi thực hiện lần đầu (các bước validate khi bấm nút Tiếp tục tại STT 3).<br>- **Xử lý**:<br>+ Hệ thống lưu lại thông tin cập nhật, hồ sơ giữ nguyên trạng thái Lưu nháp.<br>+ Hệ thống hiển thị thông báo thành công: "Cập nhật thông tin hồ sơ thành công."<br>+ Chuyển hướng người dùng quay trở lại Màn hình Danh sách yêu cầu đã đăng ký ([SRS_Qly_yeu_cau_da_dky_Phieu dang ky.md](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md)). Đóng form cập nhật thông tin. |
| 5 | Hủy | Nút | - **Điều kiện hiển thị**: Chỉ hiển thị đối với trường hợp Cập nhật Thay đổi thông báo xử lý tài sản bảo đảm (Người dùng chọn Cập nhật tại màn hình Quản lý yêu cầu đã đăng ký) và hồ sơ ở trạng thái Lưu nháp.<br>- **Thao tác**: NSD click nút "Hủy" ở cuối màn hình.<br>- **Xử lý**: Hệ thống đóng màn hình Cập nhật và trở về màn Danh sách yêu cầu đã đăng ký ([SRS_Qly_yeu_cau_da_dky_Phieu dang ky.md](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md)). |

---

<a id="41542-mh03---man-hinh-xem-truoc-review-thay-doi-thong-bao-xu-ly"></a>
##### 4.1.5.4.2. MH03 - Màn hình Xem trước (Review) thay đổi thông báo xử lý

###### 4.1.5.4.2.1. Màn hình

![Màn hình Xem trước thay đổi thông báo xử lý](images/TBXL_ThayDoi_MH03_Xem_truoc.png)

###### 4.1.5.4.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin người yêu cầu đăng ký** | | | | |
| Người yêu cầu đăng ký | String(100) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Đối tượng thực hiện đăng ký đã chọn ở MH02. |
| Tài liệu chứng minh (pdf) | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Link xem/tải tệp đính kèm tài liệu chứng minh tư cách pháp lý (nếu có). |
| Họ và tên/Tên tổ chức | String(255) | - | Theo tài khoản đăng nhập | Control UI: Label/Chỉ đọc - Read-only.<br>- Họ và tên cá nhân hoặc Tên tổ chức của tài khoản đang thực hiện đăng ký. |
| **II. Thông tin tham chiếu hồ sơ gốc** | | | | |
| Nguồn tài sản thông báo xử lý | String(50) | - | "Từ thông báo xử lý tài sản đã đăng ký" | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị cố định "Từ thông báo xử lý tài sản đã đăng ký", đặt trước trường Trường hợp đăng ký. |
| Trường hợp đăng ký | String(255) | - | "Thay đổi thông báo xử lý tài sản bảo đảm" | Control UI: Label/Chỉ đọc - Read-only.<br>- Trạng thái chỉ đọc. |
| Số thông báo xử lý lần đầu | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Số thông báo xử lý tài sản gốc. |
| Số đăng ký lần đầu | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Số đăng ký lần đầu của hồ sơ gốc. |
| Thời điểm đăng ký lần đầu | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Ngày giờ đăng ký lần đầu của biện pháp bảo đảm gốc. Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Thời điểm có hiệu lực | Datetime | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Ngày giờ hồ sơ gốc được ký duyệt/có hiệu lực trên hệ thống. Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. Chỉ hiển thị khi hồ sơ gốc đã có hiệu lực. |
| Xem hồ sơ gốc | - | - | - | Control UI: Label/Chỉ đọc - Read-only.<br>- Đường dẫn mở tệp PDF văn bản chứng nhận đăng ký biện pháp bảo đảm gốc. |
| **III. Bên bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu lấy từ MH02 và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên bảo đảm | - | - | Lấy từ MH02 | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên bảo đảm theo tiêu đề động tương ứng.<br>- Cột: STT; LOẠI CHỦ THỂ; SỐ GIẤY TỜ CHỨNG MINH TƯ CÁCH PHÁP LÝ; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **IV. Bên nhận bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu lấy từ MH02 và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên nhận bảo đảm | - | - | Lấy từ MH02 | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên nhận bảo đảm theo tiêu đề động tương ứng.<br>- Cột: STT; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **V. Thông tin chung & Nghĩa vụ được bảo đảm** | | | | |
| Thời điểm đăng ký | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Loại hình giao dịch | Enum(String(50)) | - | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị Loại hình giao dịch của hồ sơ BPBĐ gốc: "Biện pháp bảo đảm" hoặc "Hợp đồng" [DM_01].<br>- Trạng thái chỉ đọc. |
| Cơ quan tiếp nhận | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Cơ quan tiếp nhận hồ sơ. |
| Loại biện pháp | Enum(String(50)) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Loại hình giao dịch là "Biện pháp bảo đảm". |
| Loại hợp đồng | Enum(String(50)) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Chỉ hiển thị khi Loại hình giao dịch là "Hợp đồng". |
| Số hợp đồng | Decimal(18,0) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Số hợp đồng. |
| Ngày có hiệu lực của hợp đồng | Date | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Định dạng: `dd/mm/yyyy`. |
| Giá trị khoản vay hoặc nghĩa vụ (VND) | Decimal(18,0) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Giá trị khoản vay/nghĩa vụ của hồ sơ gốc. |
| Quy mô | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Quy mô bên bảo đảm. |
| Chủ doanh nghiệp là nữ giới? | Boolean | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị "Có" hoặc "Không". |
| **VI. Danh sách tài sản xử lý** | | | | - Tiêu đề khối hiển thị là **Danh sách tài sản xử lý**.<br>- Màn Review chỉ hiển thị bản thông tin cuối cùng của danh sách tài sản xử lý sau thay đổi đã nhập/xác nhận tại MH02, ở trạng thái chỉ đọc.<br>- Cấu trúc hiển thị tài sản tham chiếu [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41132-mo-ta-thong-tin-tren-man-hinh), nhưng chỉ hiển thị các tài sản thuộc danh sách xử lý sau thay đổi.<br>- Không hiển thị thông tin cấu hình cách nhập, trường phân nhóm tài sản hoặc bất kỳ thông tin đánh dấu thay đổi nào. |
| Thông tin xử lý tài sản | - | - | Lấy từ MH02 | Control UI: Khối chỉ đọc.<br>- Hiển thị thông tin xử lý tài sản final đã nhập/xác nhận tại MH02.<br>- Trường hợp nhập chung: hiển thị 01 khối với tiêu đề **Thông tin xử lý tài sản chung**, nằm ngay dưới lựa chọn/tiêu đề khối, phía trên danh sách nhóm tài sản được chọn.<br>- Trường hợp nhập riêng: hiển thị các khối với tiêu đề **Thông tin xử lý tài sản của [Tên nhóm tài sản]**, nằm trong từng nhóm tài sản có tài sản được chọn xử lý.<br>- Mỗi khối gồm các trường: Lý do xử lý; Thời gian xử lý; Địa điểm xử lý. |
| Lý do xử lý | Text(2000) | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng. |
| Thời gian xử lý | Datetime | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng.<br>- Định dạng: `dd/mm/yyyy`. |
| Địa điểm xử lý | String(255) | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng. |

###### 4.1.5.4.2.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Quay lại | Nút | - Đóng màn hình xem trước và quay trở về màn hình Nhập thông tin thay đổi (MH02), giữ nguyên dữ liệu đã cập nhật. |
| 2 | Gửi đăng ký | Nút | - Thao tác: NSD click nút Gửi đăng ký.<br>- Kiểm tra lại điều kiện (Two-pass validation):<br>+ Hệ thống kiểm tra lại điều kiện thông báo xử lý gốc và hồ sơ BPBĐ liên quan tại thời điểm bấm Gửi đăng ký:<br>  * Hồ sơ gốc không còn ở trạng thái "Hoàn thành": hiển thị **[MSG-ERR-DK-002]**.<br>  * Hồ sơ gốc bị ngăn chặn/tạm dừng giao dịch: hiển thị **[MSG-ERR-DK-003]**.<br>  * Hồ sơ gốc/thông báo phát sinh hồ sơ liên quan khác đang xử lý: hiển thị **[MSG-ERR-DK-004]**.<br>  * Thông báo xử lý gốc đã bị xóa đăng ký (đã hết hiệu lực): hiển thị **[MSG-ERR-DK-028]**.<br>  * Tài sản bổ sung mới bị khóa bởi giao dịch khác: hiển thị **[MSG-ERR-DK-027]**.<br>Nếu vi phạm bất kỳ điều kiện nào, hệ thống chặn chuyển tiếp sang thanh toán, hiển thị thông báo lỗi tương ứng và giữ nguyên màn hình Xem trước.<br>- Xử lý khi thỏa mãn điều kiện:<br>+ Lưu hồ sơ ở trạng thái **"Chờ thanh toán"**, ghi nhận Nguồn tiếp nhận là "Trực tuyến", thực hiện đóng gói thông tin thanh toán (Mã hồ sơ, lệ phí xử lý, nội dung thanh toán). Chuyển tiếp sang Cổng thanh toán [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md) để thanh toán.<br>+ Chỉ sau khi hệ thống nhận kết quả **thanh toán thành công** từ Cổng thanh toán/Webhook, hồ sơ mới được chuyển sang trạng thái **"Chờ duyệt"** và đi tiếp sang Màn hình kết quả giao dịch. |
| 3 | Lắng nghe trạng thái thanh toán & Hiển thị kết quả (Auto) | Background Task / Redirect | Hệ thống thực hiện lắng nghe trạng thái thanh toán từ Cổng thanh toán (Webhook callback).<br>- Khi thanh toán thành công: chuyển hồ sơ sang trạng thái **Chờ duyệt** và hiển thị kết quả giao dịch tại Màn hình Kết quả Giao dịch chung của hệ thống.<br>- Khi thanh toán không thành công/hủy/quá hạn: giữ hồ sơ ở trạng thái thanh toán tương ứng theo tính năng Quản lý thanh toán phí, không chuyển sang **Chờ duyệt**.<br>- Chi tiết quy trình xử lý Webhook cho các trường hợp TH1 đến TH7: Tham chiếu tại [Xử lý kết quả trả về từ Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#414-xu-ly-ket-qua-tra-ve-tu-cong-thanh-toan).<br>- Chi tiết giao diện và cấu hình hiển thị kết quả giao dịch: Tham chiếu tại [MH02 - Màn hình Kết quả thanh toán thành công - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#415-mh02---man-hinh-ket-qua-thanh-toan-thanh-cong). |

---

##### 4.1.5.4.3. Màn hình Thanh toán lệ phí và Kết quả thanh toán
- Sau khi người dùng gửi hồ sơ có phát sinh lệ phí, hệ thống chuyển sang Màn hình Thanh toán lệ phí. Màn hình chỉ hiển thị khối lệ phí của hồ sơ và nhóm nút thao tác.
- Người dùng click `THANH TOÁN` thì hệ thống tạo giao dịch thanh toán và chuyển người dùng sang Cổng thanh toán theo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#413-mh01---khoi-tao-giao-dich-va-chuyen-cong-thanh-toan). Người dùng chọn phương thức thanh toán trên Cổng thanh toán.
- Sau khi thanh toán, hệ thống tự động chuyển hướng người dùng quay trở lại hệ thống và hiển thị màn hình kết quả theo từng trường hợp dưới đây.

###### 4.1.5.4.3.1. Màn hình Thanh toán lệ phí

**4.1.5.4.3.1.1. Màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Màn hình (mục 4.1.3.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4131-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Thanh toán lệ phí](images/TBXL_Thanh_toan_le_phi.png)

**4.1.5.4.3.1.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Mô tả thông tin trên màn hình (mục 4.1.3.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4132-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.4.3.1.3. Chức năng trên màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Chức năng trên màn hình (mục 4.1.3.4)](SRS_Thanh%20toan%20truc%20tuyen.md#4134-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.4.3.2. Màn hình Kết quả thanh toán thành công

**4.1.5.4.3.2.1. Màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Màn hình (mục 4.1.5.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4151-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán thành công](images/TBXL_Ket_qua_thanh_toan.png)

**4.1.5.4.3.2.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Mô tả thông tin trên màn hình (mục 4.1.5.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4152-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.4.3.2.3. Chức năng trên màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Chức năng trên màn hình (mục 4.1.5.3)](SRS_Thanh%20toan%20truc%20tuyen.md#4153-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.4.3.3. Màn hình Kết quả thanh toán - Giao dịch thất bại

**4.1.5.4.3.3.1. Màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Màn hình (mục 4.1.6.1.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41611-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Giao dịch thất bại](images/TTTT_MH02_Ket_qua_That_bai.png)

**4.1.5.4.3.3.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Mô tả thông tin trên màn hình (mục 4.1.6.1.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41612-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.4.3.3.3. Chức năng trên màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Chức năng trên màn hình (mục 4.1.6.1.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41613-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.4.3.4. Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn

**4.1.5.4.3.4.1. Màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Màn hình (mục 4.1.6.2.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41621-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn](images/TTTT_MH02_Ket_qua_Het_han_phien.png)

**4.1.5.4.3.4.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Mô tả thông tin trên màn hình (mục 4.1.6.2.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41622-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.4.3.4.3. Chức năng trên màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Chức năng trên màn hình (mục 4.1.6.2.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41623-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

---

<a id="41544-quy-dinh-hien-thi-nhan-bien-dong-tren-man-nhap-lieu"></a>
##### 4.1.5.4.4. Quy định hiển thị nhãn biến động trên màn nhập liệu

Quy định này chỉ áp dụng tại **MH02 - Màn hình Nhập thông tin thay đổi thông báo xử lý** để hỗ trợ NSD nhận biết các thay đổi so với thông báo xử lý tài sản gần nhất đang có hiệu lực. **MH03 - Màn hình Xem trước (Review)** không hiển thị nhãn biến động, chỉ hiển thị bản thông tin hoàn thiện cuối cùng đã nhập/xác nhận tại MH02 ở trạng thái chỉ đọc.

| Nhãn hiển thị | Áp dụng tại MH02 | Điều kiện hiển thị | Cách hiển thị |
| :-- | :-- | :-- | :-- |
| Bổ sung xử lý | Khối VI. Danh sách tài sản xử lý | Tài sản chưa thuộc danh sách tài sản xử lý ở thông báo gần nhất đang có hiệu lực, bao gồm tài sản được chọn thêm từ hồ sơ gốc hoặc tài sản mới nhập theo cấu trúc [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh), và thuộc phạm vi xử lý trong hồ sơ thay đổi đang nhập. | Tag màu xanh đặt ngay sau tên tài sản/dòng tài sản tương ứng. Không hiển thị icon hover giá trị cũ vì thông báo trước chưa có tài sản này. |
| Rút khỏi thông báo | Khối VI. Danh sách tài sản xử lý | Tài sản đang thuộc danh sách tài sản xử lý ở thông báo gần nhất đang có hiệu lực, nhưng bị bỏ tích chọn trong hồ sơ thay đổi đang nhập. | Tag màu đỏ đặt ngay sau tên tài sản/dòng tài sản tương ứng. Dòng tài sản vẫn hiển thị trên MH02 để NSD đối chiếu trước khi gửi thay đổi. |
| Sửa thông tin | Mục III (trường Cơ quan tiếp nhận), trường Cách nhập thông tin xử lý tài sản và khối Thông tin xử lý tài sản (Lý do xử lý, Thời gian xử lý, Địa điểm xử lý) | Trường đã có giá trị ở thông báo gần nhất đang có hiệu lực nhưng giá trị trong hồ sơ thay đổi đang nhập khác với giá trị đó; hoặc cách nhập chuyển từ chung sang riêng/ngược lại; hoặc nội dung xử lý tài sản trong khối chung/khối riêng theo nhóm tài sản thay đổi so với thông báo gần nhất. | Tag màu vàng/cam đặt ngay sau tên trường/khối tương ứng. Trường có icon lịch sử; NSD hover vào icon để xem lại giá trị cũ của trường tương ứng. |

- Không gắn nhãn biến động cho các trường thuộc Mục I, II (thông tin người yêu cầu, thông tin tham chiếu hồ sơ gốc) vì các trường này luôn ở trạng thái Read-only, không thể thay đổi.
- Nếu một tài sản vừa được **Bổ sung xử lý** vừa có thay đổi thông tin xử lý riêng, chỉ hiển thị nhãn **Bổ sung xử lý** tại dòng tài sản; nhãn **Sửa thông tin** hiển thị tại khối/trường thông tin xử lý tương ứng nếu cần đối chiếu.

---

#### 4.1.5.5. Xóa đăng ký thông báo xử lý tài sản bảo đảm

<a id="41551-mh02---man-hinh-nhap-thong-tin-xoa-thong-bao-xu-ly"></a>
##### 4.1.5.5.1. MH02 - Màn hình Nhập thông tin xóa thông báo xử lý

###### 4.1.5.5.1.1. Màn hình

![Màn hình Nhập thông tin xóa thông báo xử lý](images/TBXL_Xoa_MH02_Nhap_thong_tin.png)

###### 4.1.5.5.1.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin người yêu cầu đăng ký** | | | | |
| Người yêu cầu đăng ký | Enum(String(50)) | Có | "-- Vui lòng lựa chọn người yêu cầu đăng ký --" | Control UI: Combobox.<br>Gồm:<br>+ Bên nhận bảo đảm<br>+ Chi nhánh của pháp nhân, người đại diện<br>- Tham chiếu Danh mục Tư cách người yêu cầu đăng ký [DM_03]. |
| Tải lên tài liệu chứng minh (pdf) | File | Tùy điều kiện | Trống | Control UI: Bảng tài liệu đính kèm 01 dòng (cùng kiểu bảng "Tài liệu đính kèm" của hệ thống), gồm các cột: **STT**; **Tên tài liệu, văn bản** (tên loại tài liệu của trường, kèm nhãn "Bắt buộc" khi trường bắt buộc); **File đính kèm** (nút "Tải file"; đã có tệp thì hiển thị biểu tượng loại tệp và tên tệp); **Thao tác** (biểu tượng **Xem file** mở tệp ở tab mới và **Xóa tệp** gỡ tệp để tải lại; hai biểu tượng mờ khi chưa có tệp). Bảng nằm trên một dòng riêng, chiếm trọn chiều ngang của khối thông tin (không đặt cạnh trường khác). Tên tệp dài hiển thị rút gọn bằng dấu "…", rê chuột để xem tên đầy đủ. Khi bảng hiển thị trong cột hẹp, nhãn "Bắt buộc" hiển thị xuống dòng dưới tên tài liệu; cột hẹp hơn nữa thì ẩn cột STT. Dòng hướng dẫn dưới bảng: "Dung lượng tệp tin tối đa 20MB.".<br>- Chỉ hiển thị và bắt buộc đính kèm khi Người yêu cầu đăng ký chọn đối tượng là "Chi nhánh của pháp nhân, người đại diện".<br>- Chỉ nhận tệp .pdf, dung lượng tối đa 20MB.<br>**- Xem file** (biểu tượng mắt): Mờ khi chưa có file được tải lên. Cho phép mở file sang tab mới trên trình duyệt.<br>**- Xóa tệp** (biểu tượng thùng rác): Mờ khi chưa có file được tải lên. Cho phép xóa file đã tải lên. |
| **II. Thông tin tham chiếu hồ sơ gốc (Read-only)** | | | | |
| Nguồn tài sản thông báo xử lý | String(50) | - | "Từ thông báo xử lý tài sản đã đăng ký" | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị cố định "Từ thông báo xử lý tài sản đã đăng ký", đặt trước trường Trường hợp đăng ký. |
| Trường hợp đăng ký | String(100) | Có | "Xóa đăng ký thông báo xử lý tài sản bảo đảm" | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị cố định dạng chỉ đọc. |
| Số thông báo xử lý lần đầu | String(50) | Có | Theo thông báo gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Số thông báo xử lý tài sản bảo đảm lần đầu đang có hiệu lực. |
| Số đăng ký lần đầu | String(50) | - | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Số đăng ký lần đầu của biện pháp bảo đảm gốc gắn với thông báo xử lý. |
| Thời điểm đăng ký lần đầu | String(255) | Có | Theo thông báo gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Ngày giờ đăng ký thông báo xử lý lần đầu.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Thời điểm có hiệu lực | Datetime | Không | Theo thông báo gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Ngày giờ thông báo xử lý gốc được ký duyệt/có hiệu lực trên hệ thống.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`.<br>- Chỉ hiển thị khi thông báo gốc đã có hiệu lực. |
| **III. Bên bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu kế thừa từ hồ sơ gốc/đăng ký thay đổi gần nhất và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên bảo đảm | - | - | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên bảo đảm theo tiêu đề động tương ứng.<br>- Không cho phép Thêm, Sửa, Xóa.<br>- Cột: STT; LOẠI CHỦ THỂ; SỐ GIẤY TỜ CHỨNG MINH TƯ CÁCH PHÁP LÝ; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **IV. Bên nhận bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu kế thừa từ hồ sơ gốc/đăng ký thay đổi gần nhất và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên nhận bảo đảm | - | - | Theo hồ sơ gốc/Thay đổi gần nhất | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên nhận bảo đảm theo tiêu đề động tương ứng.<br>- Không cho phép Thêm, Sửa, Xóa.<br>- Cột: STT; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **V. Danh sách tài sản đang xử lý** | | | | - Tiêu đề khối hiển thị là **Danh sách tài sản đang xử lý**.<br>- Trong luồng xóa thông báo, khối này chỉ hiển thị danh sách tài sản đang xử lý theo thông báo gần nhất đang có hiệu lực để người dùng đối chiếu trước khi xóa thông báo.<br>- Cấu trúc hiển thị tài sản read-only tham chiếu [Xoa_dang_ky_BPBD.md](Xoa_dang_ky_BPBD.md#41332-mo-ta-thong-tin-tren-man-hinh), đồng thời kế thừa chi tiết cấu trúc tài sản từ [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Không hiển thị vùng tìm kiếm nhanh, không cho chọn/sửa tài sản, không hiển thị thông tin cấu hình cách nhập hoặc trường phân nhóm tài sản. |
| Thông tin xử lý tài sản | - | - | Theo thông báo gốc/Thay đổi gần nhất | Control UI: Khối chỉ đọc.<br>- Hiển thị thông tin xử lý tài sản đang có hiệu lực để NSD đối chiếu, không cho phép sửa.<br>- Trường hợp dữ liệu đang có hiệu lực áp dụng chung: hiển thị 01 khối với tiêu đề **Thông tin xử lý tài sản chung**, nằm ngay dưới lựa chọn/tiêu đề khối, phía trên danh sách nhóm tài sản đang xử lý.<br>- Trường hợp dữ liệu đang có hiệu lực nhập riêng: hiển thị các khối với tiêu đề **Thông tin xử lý tài sản của [Tên nhóm tài sản]**, nằm trong từng nhóm tài sản đang có tài sản xử lý.<br>- Mỗi khối gồm các trường: Lý do xử lý; Thời gian xử lý; Địa điểm xử lý. |
| Lý do xử lý | Text(2000) | - | Theo thông báo gốc/Thay đổi gần nhất | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng. |
| Thời gian xử lý | Datetime | - | Theo thông báo gốc/Thay đổi gần nhất | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng.<br>- Định dạng: `dd/mm/yyyy`. |
| Địa điểm xử lý | String(255) | - | Theo thông báo gốc/Thay đổi gần nhất | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng. |
| **VI. Lý do xóa thông báo** | | | | - Khối nhập liệu nằm dưới phần hiển thị tài sản bảo đảm để NSD đối chiếu tài sản đang xử lý trước khi khai báo lý do xóa. |
| Lý do xóa thông báo | Text(2000) | Không | Trống | Control UI: Textarea.<br>- NSD nhập tự do lý do xóa thông báo xử lý tài sản bảo đảm (nếu có).<br>- Cho phép bỏ trống. |
| Văn bản chứng minh đính kèm (pdf) | File | Không | Trống | Control UI: Bảng tài liệu đính kèm 01 dòng (cùng kiểu bảng "Tài liệu đính kèm" của hệ thống), gồm các cột: **STT**; **Tên tài liệu, văn bản** (tên loại tài liệu của trường, kèm nhãn "Bắt buộc" khi trường bắt buộc); **File đính kèm** (nút "Tải file"; đã có tệp thì hiển thị biểu tượng loại tệp và tên tệp); **Thao tác** (biểu tượng **Xem file** mở tệp ở tab mới và **Xóa tệp** gỡ tệp để tải lại; hai biểu tượng mờ khi chưa có tệp). Bảng nằm trên một dòng riêng, chiếm trọn chiều ngang của khối thông tin (không đặt cạnh trường khác). Tên tệp dài hiển thị rút gọn bằng dấu "…", rê chuột để xem tên đầy đủ. Khi bảng hiển thị trong cột hẹp, nhãn "Bắt buộc" hiển thị xuống dòng dưới tên tài liệu; cột hẹp hơn nữa thì ẩn cột STT. Dòng hướng dẫn dưới bảng: "Dung lượng tệp tin tối đa 20MB.".<br>- Cho phép người dùng tải lên văn bản thỏa thuận/chứng minh việc không xử lý tài sản bảo đảm hoặc đã hoàn thành nghĩa vụ (nếu có).<br>- Cho phép bỏ trống.<br>- Chỉ nhận tệp .pdf, dung lượng tối đa 20MB.<br>**- Xem file** (biểu tượng mắt): Mờ khi chưa có file được tải lên. Cho phép mở file sang tab mới trên trình duyệt.<br>**- Xóa tệp** (biểu tượng thùng rác): Mờ khi chưa có file được tải lên. Cho phép xóa file đã tải lên. |

###### 4.1.5.5.1.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Quay lại | Nút | - Quay lại màn hình MH01, giữ nguyên Số đăng ký/Số thông báo và PIN. |
| 2 | Tiếp tục | Nút | - Thao tác: NSD click nút Tiếp tục.<br>- Kiểm tra:<br>+ **TH1 (Bỏ trống trường bắt buộc):** Áp dụng quy tắc **[BR-VAL-001]**, hệ thống hiển thị cảnh báo lỗi **[MSG-ERR-VAL-001]** dưới các trường bắt buộc bị bỏ trống (Người yêu cầu đăng ký, tài liệu chứng minh nếu thuộc đối tượng bắt buộc). Không bắt buộc nhập Lý do xóa thông báo và không bắt buộc tải Văn bản chứng minh đính kèm.<br>+ **TH2 (Tệp đính kèm không hợp lệ):** Áp dụng quy tắc **[BR-FILE-010]**, nếu tệp đính kèm không đúng định dạng `.pdf` hoặc dung lượng vượt quá 20MB, hệ thống hiển thị cảnh báo lỗi **[MSG-ERR-FILE-001]** hoặc **[MSG-ERR-FILE-002]** dưới trường tương ứng.<br>- **TH Hợp lệ:** Chuyển hướng người dùng sang Màn hình Xem trước xóa thông báo (MH03). |
| 3 | Cập nhật | Nút | - **Điều kiện hiển thị**: Chỉ hiển thị đối với trường hợp Cập nhật Xóa đăng ký thông báo xử lý tài sản bảo đảm (Người dùng chọn Cập nhật tại màn hình Quản lý yêu cầu đã đăng ký) và hồ sơ ở trạng thái Lưu nháp.<br>- **Thao tác**: NSD click nút "Cập nhật" ở cuối màn hình.<br>- **Kiểm tra**: Thực hiện các bước kiểm tra (validation) dữ liệu tương tự như khi thực hiện lần đầu (các bước validate khi bấm nút Tiếp tục tại STT 2).<br>- **Xử lý**:<br>+ Hệ thống lưu lại thông tin cập nhật, hồ sơ giữ nguyên trạng thái Lưu nháp.<br>+ Hệ thống hiển thị thông báo thành công: "Cập nhật thông tin hồ sơ thành công."<br>+ Chuyển hướng người dùng quay trở lại Màn hình Danh sách yêu cầu đã đăng ký ([SRS_Qly_yeu_cau_da_dky_Phieu dang ky.md](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md)). Đóng form cập nhật thông tin. |
| 4 | Hủy | Nút | - **Điều kiện hiển thị**: Chỉ hiển thị đối với trường hợp Cập nhật Xóa đăng ký thông báo xử lý tài sản bảo đảm (Người dùng chọn Cập nhật tại màn hình Quản lý yêu cầu đã đăng ký) và hồ sơ ở trạng thái Lưu nháp.<br>- **Thao tác**: NSD click nút "Hủy" ở cuối màn hình.<br>- **Xử lý**: Hệ thống đóng màn hình Cập nhật và trở về màn Danh sách yêu cầu đã đăng ký ([SRS_Qly_yeu_cau_da_dky_Phieu dang ky.md](SRS_Qly_yeu_cau_da_dky_Phieu%20dang%20ky.md)). |

---

<a id="41552-mh03---man-hinh-xem-truoc-review-xoa-thong-bao-xu-ly"></a>
##### 4.1.5.5.2. MH03 - Màn hình Xem trước (Review) xóa thông báo xử lý

###### 4.1.5.5.2.1. Màn hình

![Màn hình Xem trước xóa thông báo xử lý](images/TBXL_Xoa_MH03_Xem_truoc.png)

###### 4.1.5.5.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Thông tin người yêu cầu đăng ký** | | | | |
| Người yêu cầu đăng ký | String(100) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Đối tượng thực hiện xóa đã chọn ở MH02. |
| Tài liệu chứng minh (pdf) | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Link xem/tải tệp đính kèm tài liệu chứng minh tư cách pháp lý (nếu có). |
| Họ và tên/Tên tổ chức | String(255) | - | Theo tài khoản đăng nhập | Control UI: Label/Chỉ đọc - Read-only.<br>- Họ và tên cá nhân hoặc Tên tổ chức của tài khoản đang thực hiện đăng ký. |
| **II. Thông tin tham chiếu hồ sơ gốc** | | | | |
| Nguồn tài sản thông báo xử lý | String(50) | - | "Từ thông báo xử lý tài sản đã đăng ký" | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị cố định "Từ thông báo xử lý tài sản đã đăng ký", đặt trước trường Trường hợp đăng ký. |
| Trường hợp đăng ký | String(255) | - | "Xóa đăng ký thông báo xử lý tài sản bảo đảm" | Control UI: Label/Chỉ đọc - Read-only.<br>- Trạng thái chỉ đọc. |
| Số thông báo xử lý lần đầu | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Số thông báo xử lý gốc. |
| Số đăng ký lần đầu | String(50) | - | Theo hồ sơ gốc | Control UI: Label/Chỉ đọc - Read-only.<br>- Số đăng ký lần đầu của biện pháp bảo đảm gốc gắn với thông báo xử lý. |
| Thời điểm đăng ký lần đầu | String(255) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Ngày giờ đăng ký thông báo xử lý lần đầu.<br>- Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. |
| Thời điểm có hiệu lực | Datetime | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Ngày giờ thông báo xử lý gốc được ký duyệt/có hiệu lực trên hệ thống. Định dạng hiển thị: `dd/mm/yyyy hh:mm:ss`. Chỉ hiển thị khi thông báo gốc đã có hiệu lực. |
| **III. Bên bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu lấy từ MH02 và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên bảo đảm | - | - | Lấy từ MH02 | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên bảo đảm theo tiêu đề động tương ứng.<br>- Cột: STT; LOẠI CHỦ THỂ; SỐ GIẤY TỜ CHỨNG MINH TƯ CÁCH PHÁP LÝ; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **IV. Bên nhận bảo đảm (Tiêu đề động)** | | | | - Tên tiêu đề mục thay đổi động theo Loại biện pháp / Loại hợp đồng được chọn, tham chiếu quy tắc tại [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41122-mo-ta-thong-tin-tren-man-hinh).<br>- Dữ liệu lấy từ MH02 và hiển thị ở trạng thái chỉ đọc (Read-only). |
| Bảng danh sách Bên nhận bảo đảm | - | - | Lấy từ MH02 | Control UI: Bảng/Lưới chỉ đọc.<br>- Hiển thị danh sách các chủ thể Bên nhận bảo đảm theo tiêu đề động tương ứng.<br>- Cột: STT; TÊN; ĐỊA CHỈ (định dạng "Địa chỉ chi tiết, Phường/Xã, Tỉnh/Thành phố, Quốc gia" theo [BR-VAL-015]). |
| **V. Danh sách tài sản xử lý** | | | | - Tiêu đề khối hiển thị là **Danh sách tài sản xử lý**.<br>- Màn Review chỉ hiển thị bản thông tin cuối cùng lấy từ MH02 ở trạng thái chỉ đọc; danh sách tài sản dùng để đối chiếu trước khi xóa thông báo.<br>- Cấu trúc hiển thị tài sản read-only tham chiếu [Xoa_dang_ky_BPBD.md](Xoa_dang_ky_BPBD.md#41342-mo-ta-thong-tin-tren-man-hinh), đồng thời kế thừa chi tiết cấu trúc tài sản từ [Dang_ky_moi_BPBD.md](Dang_ky_moi_BPBD.md#41132-mo-ta-thong-tin-tren-man-hinh).<br>- Không hiển thị vùng tìm kiếm nhanh, thông tin cấu hình cách nhập, trường phân nhóm tài sản hoặc bất kỳ thông tin đánh dấu thay đổi nào. |
| Thông tin xử lý tài sản | - | - | Lấy từ MH02 | Control UI: Khối chỉ đọc.<br>- Hiển thị thông tin xử lý tài sản đang có hiệu lực để NSD đối chiếu, không cho phép sửa.<br>- Trường hợp dữ liệu đang có hiệu lực áp dụng chung: hiển thị 01 khối với tiêu đề **Thông tin xử lý tài sản chung**, nằm ngay dưới lựa chọn/tiêu đề khối, phía trên danh sách nhóm tài sản đang xử lý.<br>- Trường hợp dữ liệu đang có hiệu lực nhập riêng: hiển thị các khối với tiêu đề **Thông tin xử lý tài sản của [Tên nhóm tài sản]**, nằm trong từng nhóm tài sản đang có tài sản xử lý.<br>- Mỗi khối gồm các trường: Lý do xử lý; Thời gian xử lý; Địa điểm xử lý. |
| Lý do xử lý | Text(2000) | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng. |
| Thời gian xử lý | Datetime | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng.<br>- Định dạng: `dd/mm/yyyy`. |
| Địa điểm xử lý | String(255) | - | Lấy từ MH02 | Control UI: Label Chỉ đọc.<br>- Hiển thị thành một dòng riêng trong khối **Thông tin xử lý tài sản chung** hoặc khối **Thông tin xử lý tài sản của [Tên nhóm tài sản]** tương ứng. |
| **VI. Lý do xóa thông báo** | | | | - Khối này hiển thị sau phần tài sản bảo đảm ở trạng thái chỉ đọc để xác nhận thông tin lý do xóa đã nhập tại MH02 (nếu có). |
| Lý do xóa thông báo | Text(2000) | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Hiển thị nội dung lý do xóa thông báo đã nhập. Nếu MH02 để trống, không hiển thị dòng này hoặc hiển thị giá trị trống theo quy chuẩn UI chung. |
| Văn bản chứng minh đính kèm (pdf) | File | - | Lấy từ MH02 | Control UI: Label/Chỉ đọc - Read-only.<br>- Link xem/tải văn bản chứng minh đính kèm nếu có tệp được tải lên. Nếu MH02 không tải tệp, không hiển thị dòng này hoặc hiển thị giá trị trống theo quy chuẩn UI chung. |

###### 4.1.5.5.2.3. Chức năng trên màn hình
| STT | Tên chức năng | Định dạng | Mô tả |
| :-- | :--- | :--- | :--- |
| 1 | Quay lại | Nút | - Đóng màn hình xem trước và quay trở về màn hình Nhập thông tin xóa thông báo (MH02), giữ nguyên dữ liệu đã nhập. |
| 2 | Gửi đăng ký | Nút | - Thao tác: NSD click nút Gửi đăng ký.<br>- Kiểm tra lại điều kiện (Two-pass validation):<br>+ Hệ thống kiểm tra lại điều kiện thông báo xử lý gốc và hồ sơ BPBĐ liên quan tại thời điểm bấm Gửi đăng ký:<br>  * Hồ sơ gốc không còn ở trạng thái "Hoàn thành": hiển thị **[MSG-ERR-DK-002]**.<br>  * Hồ sơ gốc bị ngăn chặn/tạm dừng giao dịch: hiển thị **[MSG-ERR-DK-003]**.<br>  * Hồ sơ gốc/thông báo phát sinh hồ sơ liên quan khác đang xử lý: hiển thị **[MSG-ERR-DK-004]**.<br>  * Thông báo xử lý gốc đã được xóa đăng ký trước đó (đã hết hiệu lực): hiển thị **[MSG-ERR-DK-028]**.<br>Nếu vi phạm bất kỳ điều kiện nào, hệ thống chặn chuyển tiếp sang thanh toán, hiển thị thông báo lỗi tương ứng và giữ nguyên màn hình Xem trước.<br>- Xử lý khi thỏa mãn điều kiện:<br>+ Lưu hồ sơ dưới trạng thái **"Chờ thanh toán"**, ghi nhận Nguồn tiếp nhận là "Trực tuyến", thực hiện đóng gói thông tin thanh toán (Mã hồ sơ, lệ phí xóa thông báo, nội dung thanh toán). Chuyển tiếp sang Cổng thanh toán [Thanh toán trực tuyến](SRS_Thanh%20toan%20truc%20tuyen.md) để thanh toán lệ phí xóa thông báo.<br>+ Chỉ sau khi hệ thống nhận kết quả **thanh toán thành công** từ Cổng thanh toán/Webhook, hồ sơ mới được chuyển sang trạng thái **"Chờ duyệt"** và đi tiếp sang Màn hình kết quả giao dịch. |
| 3 | Lắng nghe trạng thái thanh toán & Hiển thị kết quả (Auto) | Background Task / Redirect | Hệ thống thực hiện lắng nghe trạng thái thanh toán từ Cổng thanh toán (Webhook callback).<br>- Khi thanh toán thành công: chuyển hồ sơ sang trạng thái **Chờ duyệt** và hiển thị kết quả giao dịch tại Màn hình Kết quả Giao dịch chung của hệ thống.<br>- Khi thanh toán không thành công/hủy/quá hạn: giữ hồ sơ ở trạng thái thanh toán tương ứng theo tính năng Quản lý thanh toán phí, không chuyển sang **Chờ duyệt**.<br>- Chi tiết quy trình xử lý Webhook cho các trường hợp TH1 đến TH7: Tham chiếu tại [Xử lý kết quả trả về từ Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#414-xu-ly-ket-qua-tra-ve-tu-cong-thanh-toan).<br>- Chi tiết giao diện và cấu hình hiển thị kết quả giao dịch: Tham chiếu tại [MH02 - Màn hình Kết quả thanh toán thành công - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#415-mh02---man-hinh-ket-qua-thanh-toan-thanh-cong). |

---

##### 4.1.5.5.3. Màn hình Thanh toán lệ phí và Kết quả thanh toán
- Sau khi người dùng gửi hồ sơ có phát sinh lệ phí, hệ thống chuyển sang Màn hình Thanh toán lệ phí. Màn hình chỉ hiển thị khối lệ phí của hồ sơ và nhóm nút thao tác.
- Người dùng click `THANH TOÁN` thì hệ thống tạo giao dịch thanh toán và chuyển người dùng sang Cổng thanh toán theo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Thanh toán trực tuyến (Website Khách hàng)](SRS_Thanh%20toan%20truc%20tuyen.md#413-mh01---khoi-tao-giao-dich-va-chuyen-cong-thanh-toan). Người dùng chọn phương thức thanh toán trên Cổng thanh toán.
- Sau khi thanh toán, hệ thống tự động chuyển hướng người dùng quay trở lại hệ thống và hiển thị màn hình kết quả theo từng trường hợp dưới đây.

###### 4.1.5.5.3.1. Màn hình Thanh toán lệ phí

**4.1.5.5.3.1.1. Màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Màn hình (mục 4.1.3.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4131-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Thanh toán lệ phí](images/TBXL_Thanh_toan_le_phi.png)

**4.1.5.5.3.1.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Mô tả thông tin trên màn hình (mục 4.1.3.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4132-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.5.3.1.3. Chức năng trên màn hình**

- Tham khảo [MH01 - Khởi tạo giao dịch và chuyển Cổng thanh toán - Chức năng trên màn hình (mục 4.1.3.4)](SRS_Thanh%20toan%20truc%20tuyen.md#4134-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.5.3.2. Màn hình Kết quả thanh toán thành công

**4.1.5.5.3.2.1. Màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Màn hình (mục 4.1.5.1)](SRS_Thanh%20toan%20truc%20tuyen.md#4151-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán thành công](images/TBXL_Ket_qua_thanh_toan.png)

**4.1.5.5.3.2.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Mô tả thông tin trên màn hình (mục 4.1.5.2)](SRS_Thanh%20toan%20truc%20tuyen.md#4152-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.5.3.2.3. Chức năng trên màn hình**

- Tham khảo [MH02 - Màn hình Kết quả thanh toán thành công - Chức năng trên màn hình (mục 4.1.5.3)](SRS_Thanh%20toan%20truc%20tuyen.md#4153-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.5.3.3. Màn hình Kết quả thanh toán - Giao dịch thất bại

**4.1.5.5.3.3.1. Màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Màn hình (mục 4.1.6.1.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41611-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Giao dịch thất bại](images/TTTT_MH02_Ket_qua_That_bai.png)

**4.1.5.5.3.3.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Mô tả thông tin trên màn hình (mục 4.1.6.1.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41612-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.5.3.3.3. Chức năng trên màn hình**

- Tham khảo [MH03a - Màn hình Giao dịch thất bại - Chức năng trên màn hình (mục 4.1.6.1.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41613-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

###### 4.1.5.5.3.4. Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn

**4.1.5.5.3.4.1. Màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Màn hình (mục 4.1.6.2.1)](SRS_Thanh%20toan%20truc%20tuyen.md#41621-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

![Màn hình Kết quả thanh toán - Phiên giao dịch hết hạn](images/TTTT_MH02_Ket_qua_Het_han_phien.png)

**4.1.5.5.3.4.2. Mô tả thông tin trên màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Mô tả thông tin trên màn hình (mục 4.1.6.2.2)](SRS_Thanh%20toan%20truc%20tuyen.md#41622-mo-ta-thong-tin-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).

**4.1.5.5.3.4.3. Chức năng trên màn hình**

- Tham khảo [MH03b - Màn hình Phiên giao dịch hết hạn - Chức năng trên màn hình (mục 4.1.6.2.3)](SRS_Thanh%20toan%20truc%20tuyen.md#41623-chuc-nang-tren-man-hinh) tại SRS Thanh toán trực tuyến (Website Khách hàng).
