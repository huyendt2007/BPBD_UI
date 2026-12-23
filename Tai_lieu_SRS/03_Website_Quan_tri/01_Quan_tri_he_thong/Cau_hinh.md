#### 4.3.1.6. Quản lý cấu hình

##### 4.3.1.6.1. Mục đích

Chức năng Quản lý cấu hình cho phép người dùng được phân quyền khai báo các tham số vận hành, tích hợp, tài chính và chính sách bảo mật đa nhân tố của hệ thống tại một nơi. Tài liệu mô tả chức năng theo hiện trạng đã lập trình trên môi trường Dev, đọc ngày 10/11/2026. Riêng hạng mục Cấu hình thông tin về con dấu (UC557) có yêu cầu bổ sung ngày 12/11/2026: mã con dấu tự sinh và Văn thư của con dấu khai theo `Đơn vị văn thư`, `Tài khoản văn thư` hoặc cả hai.

- Xem danh mục 11 hạng mục cấu hình, tìm theo mã cấu hình, tên hoặc mô tả và lọc theo loại cấu hình.
- Mở hạng mục Cấu hình thông tin về người ký (UC556) và Cấu hình thông tin về con dấu (UC557) từ 02 menu riêng trong nhóm menu `Cấu hình`.
- Với 11 hạng mục dùng lưới bản ghi chung (UC551 đến UC558, UC560 đến UC562): tra cứu, thêm mới, sửa và xóa bản ghi cấu hình.
- Với hạng mục Cấu hình quản lý tiến trình tự động (UC552): chạy ngay một tiến trình và xem lịch sử các lượt chạy.
- Với hạng mục Cấu hình thông tin về biểu phí (UC559): quản lý biểu phí trên màn hình Quản lý Biểu phí riêng, gồm tra cứu, thêm mới, sửa, xem chi tiết, ngưng dùng, xóa bản nháp và kết xuất Excel.
- Với hạng mục Thông báo hệ thống (MessageList): tra cứu và sửa nội dung các thông báo hiển thị cho người dùng.

*a. Phân quyền*

- Người dùng được phân quyền thực hiện tính năng, theo [Quản lý cấu hình - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-cau-hinh).

*b. Điều kiện thực hiện*

- Người dùng đã đăng nhập Website Quản trị và có quyền theo mục a.

*c. Quy tắc chung*

1. **Hai lớp màn hình.** Màn đầu tiên là danh mục 11 hạng mục cấu hình ([MH01](#cauhinh-mh01)). Người dùng click `Quản lý` ở một hạng mục để vào màn danh sách bản ghi của hạng mục đó. Mỗi màn danh sách mở từ MH01 có liên kết `Quay lại danh mục cấu hình`.<br>- Hạng mục người ký và hạng mục con dấu không hiển thị ở MH01. [MH15](#cauhinh-mh15) mở từ menu `Quản trị hệ thống` > `Cấu hình` > `Cấu hình thông tin về người ký`. [MH17](#cauhinh-mh17) mở từ menu `Quản trị hệ thống` > `Cấu hình` > `Cấu hình thông tin về con dấu`. Hai màn này không có liên kết quay lại.<br>- Riêng hạng mục biểu phí mở sang màn hình Quản lý Biểu phí ([MH21](#cauhinh-mh21)), không có liên kết quay lại. Màn hình Quản lý Biểu phí còn mở được từ menu `Biện pháp bảo đảm` > `Quản lý phí` > `Quản lý Biểu phí`.
2. **Mã không đổi sau khi tạo.** Ô mã của bản ghi (ví dụ `Mã kết nối`, `Mã tiến trình`, `Mã biểu phí`) bị Disabled khi sửa, vì các nghiệp vụ khác tham chiếu tới bản ghi theo mã. Riêng `Mã con dấu` do Hệ thống tự sinh theo quy tắc 11.
3. **Bản ghi hệ thống không xóa được.** Bản ghi do hệ thống khởi tạo sẵn (ví dụ 10 kết nối API, 15 tiến trình và 20 tham số hệ thống đang có trên Dev) có icon `Xóa` bị Disabled kèm tooltip giải thích. Các trường không phải mã của bản ghi hệ thống vẫn sửa được. Máy chủ cũng từ chối yêu cầu xóa các bản ghi này.
4. **Xóa là xóa mềm.** Bản ghi bị xóa không còn hiển thị và không còn được hệ thống sử dụng, nhưng vẫn lưu trong cơ sở dữ liệu. Mọi thao tác xóa đều qua popup xác nhận theo mẫu dùng chung [POPUP-CFM-001]: [MH02](#cauhinh-mh02) cho 11 hạng mục dùng lưới chung, [MH24](#cauhinh-mh24) cho biểu phí.
5. **Ghi nhật ký.** Mọi thao tác thêm, sửa, xóa bản ghi cấu hình, sửa thông báo hệ thống và yêu cầu chạy ngay tiến trình đều được Hệ thống ghi vào nhật ký hệ thống, gồm người thực hiện, thời điểm, thao tác, mã và tên bản ghi.
6. <a id="cauhinh-qt6" name="cauhinh-qt6"></a>**Phạm vi dữ liệu của người ký (UC556) và con dấu (UC557).**<br>- Phạm vi đơn vị của người dùng gồm đơn vị mà người dùng trực thuộc và các đơn vị cấp dưới của đơn vị đó trên cây cơ cấu tổ chức, ở mọi cấp. Đơn vị không có đơn vị cấp dưới thì phạm vi chỉ gồm chính đơn vị đó.<br>- Người dùng chỉ xem và cấu hình người ký có `Đơn vị áp dụng` thuộc phạm vi đơn vị của mình.<br>- Người dùng chỉ xem và cấu hình con dấu có `Đơn vị sở hữu` thuộc phạm vi đơn vị của mình.<br>- Các ô chọn đơn vị tại [MH15](#cauhinh-mh15), [MH17](#cauhinh-mh17), [MH18](#cauhinh-mh18) và nguồn ô `Tài khoản cán bộ ký` tại [MH16](#cauhinh-mh16) chỉ gồm đơn vị, tài khoản thuộc phạm vi đơn vị của người dùng.<br>- Người dùng được phân quyền `Cấu hình con dấu mọi đơn vị` xem và cấu hình con dấu của mọi đơn vị, theo [Quản lý cấu hình - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-cau-hinh).<br>- Người dùng không thuộc đơn vị nào thì không xem được người ký nào. Người dùng không thuộc đơn vị nào và chưa được phân quyền `Cấu hình con dấu mọi đơn vị` thì không xem được con dấu nào.<br>- Bản ghi ngoài phạm vi được báo như không tồn tại.
7. **Dữ liệu cấu hình được nghiệp vụ khác sử dụng** (theo mã nguồn ngày 09/11/2026):<br>- Tiến trình nền chạy theo `Tần suất chạy (Cron)`, `Trạng thái hoạt động` và `Tham số đầu vào` của UC552. Tiến trình `Tạm dừng` không chạy theo lịch.<br>- Các chức năng ký số lấy danh sách người ký từ các bản ghi `Hoạt động` của UC556.<br>- Màn thu phí lấy ô `Tài khoản thụ hưởng` từ các bản ghi của UC558.<br>- Khi một nghiệp vụ gọi ra một kết nối của UC551 đang `Tắt`, chưa có `Endpoint URL`, dùng loại xác thực chưa hỗ trợ hoặc không đọc được khóa bảo mật, Hệ thống báo lần lượt [MSG-ERR-APP-2904], [MSG-ERR-APP-2905], [MSG-ERR-APP-2906], [MSG-ERR-APP-2907] dạng Toast.<br>- Hệ thống tính phí hồ sơ theo biểu phí đang `Hoạt động` của loại dịch vụ tương ứng (UC559).
8. <a id="cauhinh-qt8"></a>**Cơ chế MFA theo nhóm (UC562).** Chỉ các bản ghi `Kích hoạt` có hiệu lực. Phương thức MFA của một tài khoản được xác định như sau:<br>- Tài khoản có thiết lập MFA riêng thì dùng thiết lập riêng đó.<br>- Tài khoản không có thiết lập riêng thì lấy theo các nhóm người dùng tài khoản đang thuộc. Khi các nhóm có phương thức khác nhau, `Authenticator App (Google/Microsoft Authenticator)` được ưu tiên hơn `Email OTP`.<br>- Tài khoản không thuộc nhóm nào có cấu hình thì không dùng MFA.<br>Sau mỗi lần thêm, sửa hoặc xóa một bản ghi, Hệ thống đồng bộ phương thức MFA của các thành viên trong nhóm sang hệ thống xác thực tập trung (Keycloak). Khi lượt đồng bộ lỗi, Hệ thống chỉ ghi lỗi vào nhật ký kỹ thuật và không chặn thao tác của người dùng. Tiến trình `JOB_DONG_BO_MFA` chạy hằng ngày lúc 01:30 để đối soát lại.
9. **Thông báo hệ thống.** Nội dung các thông báo `[MSG-…]` hiển thị cho người dùng được sửa tại hạng mục Thông báo hệ thống ([MH31](#cauhinh-mh31)). Hạng mục chỉ cho sửa câu chữ của thông báo, không thêm và không xóa mã. Câu mới có hiệu lực ngay với người dùng đang làm việc.
10. <a id="cauhinh-qt10"></a>**Thời gian chờ phiên làm việc.** Thời gian chờ phiên làm việc mặc định là 15 phút. Giá trị được cấu hình theo từng đối tượng áp dụng tại hạng mục Cấu hình thời gian chờ (UC553, [MH11](#cauhinh-mh11)). Tham số `SESSION_IDLE_MINUTES` ở hạng mục UC561 không dùng làm căn cứ cho thời gian chờ phiên.
11. <a id="cauhinh-qt11" name="cauhinh-qt11"></a>**Mã con dấu tự sinh (UC557).** Hệ thống sinh `Mã con dấu` khi lưu một con dấu thêm mới. Người dùng không nhập mã.<br>- Mã có dạng `SEL_` liền sau là số thứ tự gồm 3 chữ số, thêm số 0 ở đầu khi thiếu, ví dụ `SEL_007`. Số thứ tự từ 1000 trở lên thì giữ nguyên số chữ số.<br>- Số thứ tự bằng số thứ tự lớn nhất trong các mã con dấu đã có, kể cả con dấu đã xóa, cộng 1.<br>- Hai lượt lưu cùng lúc không nhận cùng một mã. Mã đã sinh không dùng lại cho con dấu khác.
12. <a id="cauhinh-qt12" name="cauhinh-qt12"></a>**Văn thư của con dấu (UC557).** Văn thư của con dấu xử lý văn bản tại chức năng Ban hành văn bản của phân hệ Bồi thường nhà nước và phân hệ Biện pháp bảo đảm, theo [Chức năng Mở màn hình - MH01 - Màn hình Danh sách văn bản - Ban hành văn bản - Công tác bồi thường nhà nước (Website Quản trị)](../03_Cong_tac_boi_thuong/SRS_BTNN_BanHanh_VanBan.md#bh-pham-vi) và [Phạm vi dữ liệu - Ban hành văn bản - Module Biện pháp bảo đảm (Website Quản trị)](../2_Biện%20pháp%20bảo%20đảm/SRS_Ban_hanh_van_ban.md#bhbp-pham-vi). Văn bản dùng con dấu được chuyển về Văn thư của con dấu, xác định theo hai ô `Đơn vị văn thư` và `Tài khoản văn thư` khai tại [MH18](#cauhinh-mh18). Mỗi con dấu có ít nhất một trong hai ô có giá trị.<br>- Có `Tài khoản văn thư` (có hoặc không có `Đơn vị văn thư`): Văn thư của con dấu là các tài khoản đã chọn.<br>- Chỉ có `Đơn vị văn thư`: Văn thư của con dấu là các tài khoản cán bộ thuộc `Đơn vị văn thư`.

<a id="cauhinh-mh01"></a>

##### 4.3.1.6.2. MH01 - Màn hình Danh mục cấu hình

###### 4.3.1.6.2.1. Màn hình

![MH01 - Màn hình Danh mục cấu hình](images/CAUHINH_MH01_Danh_muc_cau_hinh.png)

###### 4.3.1.6.2.2. Mô tả thông tin trên màn hình

- Màn hình mở khi người dùng chọn menu `Quản trị hệ thống` > `Cấu hình` > `Quản lý cấu hình`.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Tiêu đề `Quản lý cấu hình`, dòng mô tả bên dưới `Hệ thống tham số vận hành, tích hợp, tài chính và chính sách bảo mật đa nhân tố.` |
| **II. Thanh tìm kiếm** | - | - | - | Control UI: Section.<br>- Một khung gồm ô tìm kiếm bên trái và ô `Loại cấu hình:` bên phải. Màn hình không có nút `Tìm kiếm`: danh sách lọc ngay khi người dùng gõ hoặc chọn. |
| Ô tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Tìm kiếm theo mã cấu hình, tên cấu hình hoặc mô tả...`.<br>- Đầu ô có biểu tượng kính lúp, cuối ô có nút xóa nhanh.<br>- Tìm gần đúng theo Mã cấu hình, Tên cấu hình hoặc Mô tả chức năng, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Loại cấu hình | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Placeholder: `-- Tất cả các loại --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Vận hành`<br>+ `Tổ chức`<br>+ `Tài chính`<br>+ `Khác` |
| **III. Danh sách hạng mục cấu hình** | - | - | - | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách hạng mục cấu hình`. Lưới gồm các cột STT, Mã cấu hình, Tên cấu hình, Mô tả chức năng (loại cấu hình và mô tả), Số bản ghi, Trạng thái, Thao tác. Lưới hiển thị cả 11 hạng mục trên một trang, không phân trang, theo thứ tự sau:<br>+ `UC551` - Cấu hình quản lý chung API, loại `Vận hành`, mô tả `Khai báo đường dẫn các API gọi sang hệ thống ngoài`. Click mở [MH03 - Màn hình Danh sách cấu hình quản lý chung API](#cauhinh-mh03).<br>+ `UC552` - Cấu hình quản lý tiến trình tự động, loại `Vận hành`, mô tả `Lịch chạy và tham số của các tiến trình nền`. Click mở [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động](#cauhinh-mh05).<br>+ `UC554` - Cấu hình giới hạn địa chỉ mạng quản trị, loại `Vận hành`, mô tả `Dải IP được phép hoặc bị chặn truy cập trang quản trị`. Click mở [MH11 - Màn hình Danh sách cấu hình giới hạn địa chỉ mạng quản trị](#cauhinh-mh11).<br>+ `UC555` - Cấu hình gửi email, loại `Vận hành`, mô tả `Bật/tắt gửi email toàn hệ thống hoặc theo từng nghiệp vụ, địa chỉ trang dùng trong đường dẫn của thư`. Click mở [MH13 - Màn hình Danh sách cấu hình thông tin email, địa chỉ, trang web](#cauhinh-mh13).<br>+ `UC558` - Cấu hình thông tin về tài khoản thanh toán, loại `Tài chính`, mô tả `Tài khoản nhận phí và lệ phí đăng ký`. Click mở [MH19 - Màn hình Danh sách cấu hình thông tin về tài khoản thanh toán](#cauhinh-mh19).<br>+ `UC561` - Cấu hình các tham số khác của hệ thống, loại `Khác`, mô tả `Tham số dùng chung không thuộc nhóm nào ở trên`. Click mở [MH27 - Màn hình Danh sách cấu hình các tham số khác của hệ thống](#cauhinh-mh27).<br>+ `LOGIN_SECURITY` - Cấu hình đăng nhập và bảo mật tài khoản, loại `Vận hành`, mô tả `Đăng nhập sai, thời gian khóa, chính sách mật khẩu, cách cấp mật khẩu khi tạo tài khoản, thời gian chờ phiên, mã xác nhận - riêng từng trang, lưu là áp dụng ngay`. Click mở màn hình danh sách tham số của hạng mục.<br>+ `LOG_POLICY` - Chính sách nhật ký, loại `Vận hành`, mô tả `Bật/tắt ghi và thời gian lưu nhật ký truy cập, đăng nhập, lỗi phát sinh, quản lý tài khoản, thay đổi cấu hình`. Click mở màn hình danh sách tham số của hạng mục, gồm bộ lọc `Từ khóa tìm kiếm`, `Loại nhật ký` và lưới các cột STT, Mã tham số, Tên tham số, Loại nhật ký, Giá trị tham số, Trạng thái, Thao tác.<br>+ `UC562` - Thiết lập cơ chế bảo mật đa nhân tố (MFA), loại `Khác`, mô tả `Phương thức xác thực hai lớp theo Nhóm người dùng`. Click mở [MH29 - Màn hình Danh sách thiết lập cơ chế bảo mật đa nhân tố (MFA)](#cauhinh-mh29).<br>+ `USER_GUIDE` - Tài liệu hướng dẫn sử dụng, loại `Khác`, mô tả `Tài liệu cán bộ tải về ở icon "?" đầu trang; chỉ bản ghi Hoạt động được hiển thị, chưa có tệp thì ghi Đang cập nhật`. Click mở màn hình danh sách tài liệu của hạng mục.<br>+ `MSG` - Thông báo hệ thống (MessageList), loại `Khác`, mô tả `Nội dung thông báo hiển thị cho người dùng: lỗi, cảnh báo, thành công, xác nhận, thông tin`. Cột Số bản ghi hiển thị `—`. Click mở [MH31 - Màn hình Danh sách thông báo hệ thống](#cauhinh-mh31).<br>- Hạng mục Cấu hình thời gian chờ (UC553), Cấu hình thông tin về biểu phí (UC559) và Cấu hình thông tin kiểm tra (UC560) không có trong lưới này.<br>- Không có hạng mục nào khớp điều kiện thì lưới hiển thị `Không tìm thấy hạng mục cấu hình phù hợp`.<br>- Click một dòng thì mở hạng mục như nút `Quản lý`. Con trỏ chuột đổi thành bàn tay khi rê lên dòng.<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã cấu hình | String(10) | - | Theo bản ghi | Control UI: Label.<br>- Chữ đậm, màu xanh. |
| Tên cấu hình | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên hạng mục in đậm, liền sau là nhãn loại cấu hình (`Vận hành`, `Tổ chức`, `Tài chính` hoặc `Khác`) dạng thẻ viền xám. |
| Mô tả chức năng | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Chữ nhỏ màu xám. |
| Số bản ghi | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn phải. Số bản ghi chưa bị xóa của hạng mục. Hạng mục UC561 đếm cả tham số kỹ thuật.<br>- Hạng mục biểu phí và Thông báo hệ thống hiển thị `—`, vì hai hạng mục này không đếm ở màn hình này. |
| Trạng thái | Enum(String(50)) | - | `Đang hiệu lực` | Control UI: Badge.<br>- Mọi hạng mục hiển thị `Đang hiệu lực`, nhãn màu xanh lá. |
| Thao tác | - | - | - | Control UI: Button.<br>- Nút `Quản lý` kèm biểu tượng bánh răng. |


###### 4.3.1.6.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Tìm kiếm | Input text | Người dùng gõ vào ô tìm kiếm. Hệ thống lọc ngay danh sách hạng mục theo nội dung đã gõ, kết hợp với ô `Loại cấu hình`. |
| 2 | Lọc theo loại cấu hình | Combobox | Người dùng chọn một loại. Hệ thống chỉ hiển thị các hạng mục thuộc loại đó, kết hợp với ô tìm kiếm. Xóa lựa chọn thì hiển thị mọi loại. |
| 3 | Quản lý | Button | Hệ thống mở màn hình của hạng mục theo danh sách hạng mục ở dòng `III. Danh sách hạng mục cấu hình` của bảng mô tả:<br>- Hạng mục biểu phí: Hệ thống chuyển sang [MH21 - Màn hình Quản lý Biểu phí](#cauhinh-mh21).<br>- Hạng mục Thông báo hệ thống: Hệ thống mở [MH31 - Màn hình Danh sách thông báo hệ thống](#cauhinh-mh31).<br>- Các hạng mục còn lại: Hệ thống mở màn hình danh sách bản ghi của hạng mục. |
| 4 | Click dòng | Row click | Hệ thống mở hạng mục như chức năng `Quản lý`. |

<a id="cauhinh-mh02"></a>

##### 4.3.1.6.3. MH02 - Popup Xác nhận xóa bản ghi cấu hình

###### 4.3.1.6.3.1. Màn hình

Popup mở khi người dùng click icon `Xóa` ở một bản ghi không phải bản ghi hệ thống, tại màn danh sách của 11 hạng mục dùng lưới chung: [MH03 - Màn hình Danh sách cấu hình quản lý chung API](#cauhinh-mh03), [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động](#cauhinh-mh05), [MH09 - Màn hình Danh sách cấu hình thời gian chờ](#cauhinh-mh09), [MH11 - Màn hình Danh sách cấu hình giới hạn địa chỉ mạng quản trị](#cauhinh-mh11), [MH13 - Màn hình Danh sách cấu hình thông tin email, địa chỉ, trang web](#cauhinh-mh13), [MH15 - Màn hình Danh sách cấu hình thông tin về người ký](#cauhinh-mh15), [MH17 - Màn hình Danh sách cấu hình thông tin về con dấu](#cauhinh-mh17), [MH19 - Màn hình Danh sách cấu hình thông tin về tài khoản thanh toán](#cauhinh-mh19), [MH25 - Màn hình Danh sách cấu hình thông tin kiểm tra](#cauhinh-mh25), [MH27 - Màn hình Danh sách cấu hình các tham số khác của hệ thống](#cauhinh-mh27), [MH29 - Màn hình Danh sách thiết lập cơ chế bảo mật đa nhân tố (MFA)](#cauhinh-mh29). Popup theo mẫu popup xác nhận dùng chung [POPUP-CFM-001]. Ảnh dưới là popup khi xóa một người ký.

![MH02 - Popup Xác nhận xóa bản ghi cấu hình](images/CAUHINH_MH02_Popup_Xac_nhan_xoa.png)

###### 4.3.1.6.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Popup nhỏ ở giữa màn hình, không có nút đóng `×`.<br>- Đầu popup có biểu tượng dấu chấm than màu đỏ, bên cạnh là tiêu đề chữ đỏ.<br>- Chân popup có nút `Hủy bỏ` và nút `Đồng ý` màu đỏ. |
| Tiêu đề popup | String(100) | - | `Xác nhận` | Control UI: Heading text. |
| Nội dung | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Nội dung là [MSG-CFM-SYS-001]. Hệ thống thay `[Tên bản ghi]` bằng tên của bản ghi đặt trong ngoặc kép, ví dụ `Bạn có chắc chắn muốn xóa bản ghi "Phó Giám đốc Sở tư pháp Thái nguyên" không?`.<br>- Tên bản ghi lấy theo hạng mục: ô tên của bản ghi (ví dụ `Tên kết nối`, `Tên người ký`). Riêng UC554 lấy `Dải IP (CIDR)`, UC562 lấy tên Nhóm người dùng. |
| Hủy bỏ | - | - | - | Control UI: Button. |
| Đồng ý | - | - | - | Control UI: Button.<br>- Nút chính màu đỏ, đặt bên phải nút `Hủy bỏ`. |

###### 4.3.1.6.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống xóa bản ghi đang chọn:<br>- **TH1 - Bản ghi hệ thống:** Máy chủ kiểm tra lại và thấy bản ghi do hệ thống khởi tạo sẵn. Hệ thống hiển thị [MSG-ERR-APP-2902] (hạng mục UC551) hoặc [MSG-ERR-APP-029] (các hạng mục khác) dạng Toast. Không xóa.<br>- **TH2 - Bản ghi không còn tồn tại:** Bản ghi đã bị xóa trước đó, hoặc là con dấu ngoài phạm vi theo quy tắc 6. Hệ thống hiển thị [MSG-ERR-APP-028] dạng Toast. Không xóa.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Xóa mềm bản ghi. Bản ghi không còn hiển thị trên lưới và không còn được hệ thống sử dụng.<br>+ Ghi nhật ký hệ thống gồm thao tác xóa, mã và tên bản ghi.<br>+ Riêng hạng mục UC562: đồng bộ lại cơ chế MFA của các thành viên trong nhóm theo quy tắc 8.<br>+ Đóng popup, hiển thị [MSG-SUC-SYS-006] dạng Toast và tải lại lưới của hạng mục. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không xóa. |

<a id="cauhinh-mh03"></a>

##### 4.3.1.6.4. MH03 - Màn hình Danh sách cấu hình quản lý chung API

###### 4.3.1.6.4.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC551` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH03 - Màn hình Danh sách cấu hình quản lý chung API](images/CAUHINH_MH03_DS_API.png)

###### 4.3.1.6.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Cấu hình quản lý chung API`, dòng mô tả bên dưới `Khai báo các kết nối API dùng chung của hệ thống`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã kết nối / Tên kết nối`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã kết nối hoặc Tên kết nối, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Trạng thái | Boolean | Không | `Tất cả` | Control UI: Combobox.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Hoạt động`<br>+ `Tắt` |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã kết nối | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên kết nối | String(255) | - | Theo bản ghi | Control UI: Label. |
| Endpoint URL | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị địa chỉ gọi API. Chưa khai báo thì hiển thị `—`. |
| Loại xác thực | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị tên loại xác thực: `None`, `Basic`, `Bearer Token` hoặc `OAuth2`. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Tắt`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH04 - Popup Thêm mới / Sửa cấu hình quản lý chung API](#cauhinh-mh04) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH04. |
| 6 | Sửa | Icon button | Hệ thống mở [MH04 - Popup Thêm mới / Sửa cấu hình quản lý chung API](#cauhinh-mh04) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Mã kết nối` bị Disabled. |
| 7 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Kết nối mặc định hệ thống không được phép xóa`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên kết nối` của dòng. |

<a id="cauhinh-mh04"></a>

##### 4.3.1.6.5. MH04 - Popup Thêm mới / Sửa cấu hình quản lý chung API

###### 4.3.1.6.5.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH03 - Màn hình Danh sách cấu hình quản lý chung API](#cauhinh-mh03). Ảnh dưới là popup ở chế độ thêm mới.

![MH04 - Popup Thêm mới / Sửa cấu hình quản lý chung API](images/CAUHINH_MH04_Popup_API.png)

###### 4.3.1.6.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình quản lý chung API` khi thêm mới, `Sửa: Cấu hình quản lý chung API` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Mã kết nối | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập mã duy nhất trong hạng mục, tối đa 50 ký tự. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu.<br>- Disabled khi Sửa. |
| Tên kết nối | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Tối đa 255 ký tự. |
| Endpoint URL | String(500) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập địa chỉ web của API, tối đa 500 ký tự.<br>- Địa chỉ phải bắt đầu bằng `http://` hoặc `https://`, có tên máy chủ và không chứa khoảng trắng. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu. |
| Loại xác thực | Enum(String(50)) | Có | `Bearer Token` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm:<br>+ `None`<br>+ `Basic`<br>+ `Bearer Token`<br>+ `OAuth2` |
| Khóa bảo mật / Token | String(1000) | Không | Trống | Control UI: Password.<br>- Ký tự nhập bị ẩn. Tối đa 1.000 ký tự.<br>- Hệ thống mã hóa khóa trước khi lưu và không bao giờ trả lại khóa đã lưu cho màn hình.<br>- Khi sửa một kết nối đã có khóa, dưới ô hiển thị dòng chữ `Đã lưu khóa [gợi ý]. Để trống nếu giữ nguyên.`. Gợi ý gồm 04 ký tự đầu, dấu `…` và 04 ký tự cuối của khóa. Khóa ngắn hơn 16 ký tự thì gợi ý là `••••`.<br>- Để trống khi sửa thì Hệ thống giữ khóa cũ. Khi `Loại xác thực` là `None`, Hệ thống bỏ khóa đã lưu. |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Tắt`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Mã kết nối` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Hệ thống hiển thị [MSG-ERR-APP-2900] dạng Inline dưới ô `Mã kết nối`. Không lưu.<br>- **TH3 - Endpoint URL sai định dạng:** Địa chỉ không bắt đầu bằng `http://` hoặc `https://`, không có tên máy chủ hoặc chứa khoảng trắng. Hệ thống hiển thị [MSG-ERR-APP-2901] dạng Inline dưới ô `Endpoint URL`. Không lưu.<br>- **TH4 - Chưa cấu hình khóa mã hóa:** Người dùng nhập `Khóa bảo mật / Token` khi máy chủ chưa được khai báo khóa mã hóa. Hệ thống hiển thị [MSG-ERR-APP-2903] dạng Inline dưới ô `Khóa bảo mật / Token`. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi, kèm giá trị trước và sau của tên, địa chỉ, loại xác thực, gợi ý khóa, trạng thái và mô tả.<br>+ Hiển thị [MSG-SUC-APP-760] dạng Toast, đóng popup và tải lại lưới tại MH03. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh05"></a>

##### 4.3.1.6.6. MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động

###### 4.3.1.6.6.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC552` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động](images/CAUHINH_MH05_DS_Tien_trinh.png)

###### 4.3.1.6.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Cấu hình quản lý tiến trình tự động`, dòng mô tả bên dưới `Lịch chạy và tham số của các tiến trình nền`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã tiến trình / Tên tiến trình`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã tiến trình hoặc Tên tiến trình, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Trạng thái hoạt động | Boolean | Không | `Tất cả` | Control UI: Combobox.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Hoạt động`<br>+ `Tạm dừng` |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã tiến trình | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên tiến trình | String(255) | - | Theo bản ghi | Control UI: Label. |
| Tần suất chạy (Cron) | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là câu đọc lịch chạy bằng lời, ví dụ `Mỗi phút một lần`, `Hằng ngày lúc 00:50`. Dòng dưới là biểu thức cron, chữ nhỏ màu xám, ví dụ `0 50 0 * * *`.<br>- Hệ thống không đọc được biểu thức thì chỉ hiển thị biểu thức. |
| Trạng thái hoạt động | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Tạm dừng`: nhãn màu xám. |
| Kết quả chạy gần nhất | - | - | Theo bản ghi | Control UI: Badge.<br>- Dòng trên là nhãn trạng thái của lượt chạy gần nhất: `Thành công` (xanh lá), `Hỏng` (đỏ) hoặc `Đang chạy` (vàng).<br>- Dòng dưới là thời điểm chạy, dạng `dd/mm/yyyy HH:mm`, chữ nhỏ màu xám.<br>- Tiến trình chưa chạy lần nào thì hiển thị `Chưa chạy lần nào`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Chạy ngay`, `Lịch sử chạy`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH06 - Popup Thêm mới / Sửa cấu hình tiến trình tự động](#cauhinh-mh06) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH06. |
| 6 | Sửa | Icon button | Hệ thống mở [MH06 - Popup Thêm mới / Sửa cấu hình tiến trình tự động](#cauhinh-mh06) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Mã tiến trình` bị Disabled. |
| 7 | Chạy ngay | Icon button | Người dùng click để yêu cầu tiến trình chạy ngay một lượt, không chờ lịch.<br>- **TH1 - Tiến trình đang tạm dừng:** Bản ghi có `Trạng thái hoạt động` là `Tạm dừng`. Icon bị Disabled, tooltip `Tiến trình đang Tạm dừng, bật lại trước khi chạy`.<br>- **TH Hợp lệ:** Hệ thống mở [MH08 - Popup Xác nhận chạy ngay tiến trình](#cauhinh-mh08). |
| 8 | Lịch sử chạy | Icon button | Hệ thống mở [MH07 - Popup Lịch sử chạy tiến trình](#cauhinh-mh07) của tiến trình trên dòng. |
| 9 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên tiến trình` của dòng. |

<a id="cauhinh-mh06"></a>

##### 4.3.1.6.7. MH06 - Popup Thêm mới / Sửa cấu hình tiến trình tự động

###### 4.3.1.6.7.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động](#cauhinh-mh05). Ảnh dưới là popup ở chế độ thêm mới.

![MH06 - Popup Thêm mới / Sửa cấu hình tiến trình tự động](images/CAUHINH_MH06_Popup_Tien_trinh.png)

###### 4.3.1.6.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình quản lý tiến trình tự động` khi thêm mới, `Sửa: Cấu hình quản lý tiến trình tự động` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Mã tiến trình | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập mã duy nhất trong hạng mục, tối đa 50 ký tự. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu.<br>- Disabled khi Sửa. |
| Tên tiến trình | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Tối đa 255 ký tự. |
| Tần suất chạy (Cron) | String(100) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `0 0 8 * * *`.<br>- Dưới ô có dòng hướng dẫn `Biểu thức Spring cron 6 trường, ví dụ 0 0/30 * * * *`.<br>- Khi Hệ thống đọc được biểu thức, dưới ô hiển thị khối Alert loại thông tin `Lịch chạy: [câu đọc lịch]`, đổi theo từng ký tự gõ vào. Không đọc được thì không hiển thị khối này.<br>- Hệ thống không kiểm tra cú pháp biểu thức khi lưu. |
| Tham số đầu vào | Text(1000) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Hiển thị 02 dòng. Nhập tham số dạng JSON, ví dụ `{"kichThuocLo": 20}`.<br>- Khi nội dung không phải JSON hợp lệ, tiến trình dùng giá trị mặc định của tham số. |
| Trạng thái hoạt động | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Tạm dừng`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Mã tiến trình` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Hệ thống hiển thị [MSG-ERR-APP-034] dạng Inline dưới ô `Mã tiến trình`, trong đó `{0}` là mã vừa nhập. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-761] dạng Toast, đóng popup và tải lại lưới tại MH05. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh07"></a>

##### 4.3.1.6.8. MH07 - Popup Lịch sử chạy tiến trình

###### 4.3.1.6.8.1. Màn hình

Popup mở khi người dùng click icon `Lịch sử chạy` tại [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động](#cauhinh-mh05).

![MH07 - Popup Lịch sử chạy tiến trình](images/CAUHINH_MH07_Popup_Lich_su_chay.png)

###### 4.3.1.6.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Lịch sử chạy tiến trình: [Tên tiến trình]`. Popup rộng gần hết màn hình, không có chân popup, đóng bằng nút `×` hoặc phím Esc. |
| Thông báo đang chờ | - | - | - | Control UI: Alert.<br>- Loại thông tin, đặt trên cùng của popup.<br>- Chỉ hiển thị khi tiến trình có yêu cầu chạy ngay chưa được tiến trình nền nhận. Nội dung `Đã đặt yêu cầu chạy, đang chờ tiến trình nền nhặt. Tải lại sau vài giây.`. |
| **Thông tin tiến trình** | - | - | - | Control UI: Section.<br>- Bảng nhãn và giá trị hai cột, đặt dưới Alert. |
| Tiến trình | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Mã tiến trình. |
| Tần suất chạy (Cron) | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Biểu thức cron dạng mã, bên cạnh là câu đọc lịch chạy chữ màu xám. |
| Tham số đầu vào | Text(1000) | - | Theo bản ghi | Control UI: Label.<br>- Chiếm cả hai cột. Không có tham số thì hiển thị `—`. |
| **Bảng lượt chạy** | - | - | 10 dòng/trang | Control UI: Data grid.<br>- Mỗi lượt chạy của tiến trình là một dòng, lượt chạy sau ở trên.<br>- Phân trang: mặc định 10 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân bảng hiển thị `Hiển thị a - b của n bản ghi`. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Bắt đầu | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. |
| Kết thúc | Datetime | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy HH:mm`. Lượt đang chạy thì hiển thị `Chưa xong`. Lượt không có thời điểm kết thúc vì tiến trình dừng giữa chừng thì hiển thị `—`. |
| Thời gian | Decimal(10,1) | - | Theo bản ghi | Control UI: Label.<br>- Căn phải, số giây có 01 chữ số thập phân kèm chữ `s`, ví dụ `0.0s`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- `Thành công` (xanh lá), `Hỏng` (đỏ), `Đang chạy` (vàng). |
| Người chạy / Pod | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên: lượt chạy thủ công hiển thị nhãn màu xanh là tên người yêu cầu (không có tên thì là `Chạy thủ công`). Lượt theo lịch hiển thị nhãn `Theo lịch`.<br>- Dòng dưới, chữ nhỏ màu xám: mã máy chủ đã chạy lượt này. |
| Tham số đầu vào | Text(1000) | - | Theo bản ghi | Control UI: Label.<br>- Tham số dùng ở lượt chạy, chữ nhỏ màu xám, quá dài thì cắt bớt và hiển thị đủ ở tooltip. Không có thì hiển thị `—`. |
| Mã truy vết | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chữ nhỏ màu xám, có icon sao chép. Dán mã này vào ô tìm kiếm của màn Nhật ký tích hợp hệ thống để xem các lời gọi của lượt chạy. |
| Kết quả | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Câu kết quả của lượt chạy, ví dụ `Chưa cấu hình kết nối Dịch vụ công và GQTTHC, bỏ qua lượt này`. Lượt `Hỏng` hiển thị chữ đỏ và đủ câu lỗi. |

###### 4.3.1.6.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển trang | Button | Người dùng click số trang hoặc đổi số dòng mỗi trang. Hệ thống tải trang tương ứng từ máy chủ. |
| 2 | Sao chép mã truy vết | Icon button | Hệ thống sao chép mã truy vết của dòng vào bộ nhớ tạm. |
| 3 | Đóng popup | Icon button | Người dùng click `×` hoặc dùng phím Esc. Hệ thống đóng popup và quay lại MH05. |

<a id="cauhinh-mh08"></a>

##### 4.3.1.6.9. MH08 - Popup Xác nhận chạy ngay tiến trình

###### 4.3.1.6.9.1. Màn hình

Popup mở khi người dùng click icon `Chạy ngay` ở một tiến trình đang `Hoạt động` tại [MH05 - Màn hình Danh sách cấu hình quản lý tiến trình tự động](#cauhinh-mh05). Popup theo mẫu popup xác nhận dùng chung [POPUP-CFM-001].

![MH08 - Popup Xác nhận chạy ngay tiến trình](images/CAUHINH_MH08_Popup_Xac_nhan_chay_ngay.png)

###### 4.3.1.6.9.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Popup nhỏ ở giữa màn hình, không có nút đóng `×`.<br>- Đầu popup có biểu tượng dấu hỏi màu tối, bên cạnh là tiêu đề.<br>- Chân popup có nút `Hủy bỏ` và nút `Đồng ý` màu xanh đậm. |
| Tiêu đề popup | String(100) | - | `Xác nhận` | Control UI: Heading text. |
| Nội dung | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Câu `Chạy ngay tiến trình "[Tên tiến trình]"?`, trong đó `[Tên tiến trình]` là tên của tiến trình trên dòng, ví dụ `Chạy ngay tiến trình "Gửi kết quả xử lý hồ sơ về Dịch vụ công quốc gia"?`.<br>- Câu này là câu riêng của màn hình, chưa có mã thông báo trong danh mục dùng chung. |
| Hủy bỏ | - | - | - | Control UI: Button. |
| Đồng ý | - | - | - | Control UI: Button.<br>- Nút chính, đặt bên phải nút `Hủy bỏ`. |

###### 4.3.1.6.9.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | Hệ thống đặt yêu cầu chạy ngay cho tiến trình. Trong lúc gửi, icon `Chạy ngay` trên dòng bị Disabled với tooltip `Đang đặt yêu cầu...`.<br>- **TH1 - Tiến trình đang tạm dừng:** Máy chủ kiểm tra lại và thấy tiến trình đã chuyển `Tạm dừng`. Hệ thống hiển thị [MSG-ERR-APP-114] dạng Toast. Không đặt yêu cầu.<br>- **TH2 - Đã có yêu cầu đang chờ:** Tiến trình đã có một yêu cầu chạy ngay chưa được tiến trình nền nhận. Hệ thống hiển thị [MSG-ERR-APP-115] dạng Toast. Không đặt thêm yêu cầu.<br>- **TH3 - Tiến trình đang chạy:** Một lượt chạy của tiến trình chưa kết thúc. Hệ thống hiển thị [MSG-ERR-APP-116] dạng Toast. Không đặt yêu cầu.<br>- **TH4 - Không tìm thấy tiến trình:** Mã tiến trình không có trong cấu hình. Hệ thống hiển thị [MSG-ERR-APP-113] dạng Toast.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Ghi yêu cầu chạy ngay kèm người yêu cầu và thời điểm yêu cầu.<br>+ Ghi nhật ký hệ thống.<br>+ Đóng popup, hiển thị [MSG-SUC-APP-022] dạng Toast và tải lại cột `Kết quả chạy gần nhất`. Hệ thống không tự mở popup lịch sử chạy.<br>+ Tiến trình nền nhận yêu cầu sau vài giây và chạy một lượt. Lượt này được ghi `Chạy thủ công` kèm tên người yêu cầu ở MH07. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không đặt yêu cầu. |

<a id="cauhinh-mh09"></a>

##### 4.3.1.6.10. MH09 - Màn hình Danh sách cấu hình thời gian chờ

###### 4.3.1.6.10.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC553` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH09 - Màn hình Danh sách cấu hình thời gian chờ](images/CAUHINH_MH09_DS_Thoi_gian_cho.png)

###### 4.3.1.6.10.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Cấu hình thời gian chờ (timeout)`, dòng mô tả bên dưới `Thời gian chờ tối đa theo từng đối tượng`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã cấu hình / Tên cấu hình`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã cấu hình hoặc Tên cấu hình, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Đối tượng áp dụng | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Khách hàng`<br>+ `Cán bộ nội bộ`<br>+ `Cơ quan ngoài ngành`<br>- Lọc các bản ghi có `Đối tượng áp dụng` bằng đúng giá trị đã chọn. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã cấu hình | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên cấu hình | String(255) | - | Theo bản ghi | Control UI: Label. |
| Đối tượng áp dụng | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `Khách hàng`, `Cán bộ nội bộ` hoặc `Cơ quan ngoài ngành`. |
| Thời gian chờ (phút) | Integer(10) | - | Theo bản ghi | Control UI: Label.<br>- Số phút không hoạt động tối đa. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Không hoạt động`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.10.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH10 - Popup Thêm mới / Sửa cấu hình thời gian chờ](#cauhinh-mh10) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH10. |
| 6 | Sửa | Icon button | Hệ thống mở [MH10 - Popup Thêm mới / Sửa cấu hình thời gian chờ](#cauhinh-mh10) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Mã cấu hình` bị Disabled. |
| 7 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên cấu hình` của dòng. |

<a id="cauhinh-mh10"></a>

##### 4.3.1.6.11. MH10 - Popup Thêm mới / Sửa cấu hình thời gian chờ

###### 4.3.1.6.11.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH09 - Màn hình Danh sách cấu hình thời gian chờ](#cauhinh-mh09). Ảnh dưới là popup ở chế độ thêm mới.

![MH10 - Popup Thêm mới / Sửa cấu hình thời gian chờ](images/CAUHINH_MH10_Popup_Thoi_gian_cho.png)

###### 4.3.1.6.11.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình thời gian chờ (timeout)` khi thêm mới, `Sửa: Cấu hình thời gian chờ (timeout)` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Mã cấu hình | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập mã duy nhất trong hạng mục, tối đa 50 ký tự. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu.<br>- Disabled khi Sửa. |
| Tên cấu hình | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Tối đa 255 ký tự. |
| Đối tượng áp dụng | Enum(String(50)) | Có | `Khách hàng` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm:<br>+ `Khách hàng`<br>+ `Cán bộ nội bộ`<br>+ `Cơ quan ngoài ngành` |
| Thời gian chờ (phút) | Integer(10) | Có | `15` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input number.<br>- Số nguyên nhỏ nhất là 1. |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Không hoạt động`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.11.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Mã cấu hình` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Hệ thống hiển thị [MSG-ERR-APP-034] dạng Inline dưới ô `Mã cấu hình`, trong đó `{0}` là mã vừa nhập. Không lưu.<br>- **TH3 - Thời gian chờ không hợp lệ:** `Thời gian chờ (phút)` nhỏ hơn 1. Hệ thống hiển thị [MSG-ERR-UC001-008] dạng Inline dưới ô, với tên trường là `Thời gian chờ (phút)`. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-762] dạng Toast, đóng popup và tải lại lưới tại MH09. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh11"></a>

##### 4.3.1.6.12. MH11 - Màn hình Danh sách cấu hình giới hạn địa chỉ mạng quản trị

###### 4.3.1.6.12.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC554` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH11 - Màn hình Danh sách cấu hình giới hạn địa chỉ mạng quản trị](images/CAUHINH_MH11_DS_Dia_chi_mang.png)

###### 4.3.1.6.12.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Cấu hình giới hạn địa chỉ mạng quản trị`, dòng mô tả bên dưới `Dải IP được phép hoặc bị chặn truy cập trang quản trị`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Địa chỉ IP tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Dải IP (CIDR)`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Dải IP (CIDR), không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Trạng thái | Boolean | Không | `Tất cả` | Control UI: Combobox.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Hoạt động`<br>+ `Tắt` |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Dải IP (CIDR) | String(50) | - | Theo bản ghi | Control UI: Label. |
| Loại giới hạn | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `Allow - Cho phép truy cập` hoặc `Deny - Chặn truy cập`. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Tắt`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.12.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH12 - Popup Thêm mới / Sửa cấu hình giới hạn địa chỉ mạng quản trị](#cauhinh-mh12) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH12. |
| 6 | Sửa | Icon button | Hệ thống mở [MH12 - Popup Thêm mới / Sửa cấu hình giới hạn địa chỉ mạng quản trị](#cauhinh-mh12) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Dải IP (CIDR)` bị Disabled. |
| 7 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Dải IP (CIDR)` của dòng. |

<a id="cauhinh-mh12"></a>

##### 4.3.1.6.13. MH12 - Popup Thêm mới / Sửa cấu hình giới hạn địa chỉ mạng quản trị

###### 4.3.1.6.13.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH11 - Màn hình Danh sách cấu hình giới hạn địa chỉ mạng quản trị](#cauhinh-mh11). Ảnh dưới là popup ở chế độ thêm mới.

![MH12 - Popup Thêm mới / Sửa cấu hình giới hạn địa chỉ mạng quản trị](images/CAUHINH_MH12_Popup_Dia_chi_mang.png)

###### 4.3.1.6.13.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình giới hạn địa chỉ mạng quản trị` khi thêm mới, `Sửa: Cấu hình giới hạn địa chỉ mạng quản trị` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Dải IP (CIDR) | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập một địa chỉ IP hoặc một dải mạng dạng CIDR, ví dụ `192.168.1.5` hoặc `10.0.0.0/24`. Tối đa 50 ký tự.<br>- Hệ thống không kiểm tra định dạng IP khi lưu.<br>- Disabled khi Sửa. |
| Loại giới hạn | Enum(String(50)) | Có | `Allow - Cho phép truy cập` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm:<br>+ `Allow - Cho phép truy cập`<br>+ `Deny - Chặn truy cập` |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Tắt`. |
| Ghi chú | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.13.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Dải IP (CIDR)` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Hệ thống hiển thị [MSG-ERR-APP-034] dạng Inline dưới ô `Dải IP (CIDR)`, trong đó `{0}` là mã vừa nhập. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-763] dạng Toast, đóng popup và tải lại lưới tại MH11. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh13"></a>

##### 4.3.1.6.14. MH13 - Màn hình Danh sách cấu hình thông tin email, địa chỉ, trang web

###### 4.3.1.6.14.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC555` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH13 - Màn hình Danh sách cấu hình thông tin email, địa chỉ, trang web](images/CAUHINH_MH13_DS_Thong_tin_lien_he.png)

###### 4.3.1.6.14.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Cấu hình thông tin email, địa chỉ, trang web`, dòng mô tả bên dưới `Thông tin liên hệ hiển thị trên cổng và trong thư gửi đi`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã cấu hình / Tên cấu hình`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã cấu hình hoặc Tên cấu hình, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Loại thông tin | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Email`<br>+ `Địa chỉ`<br>+ `Hotline`<br>+ `Website`<br>- Lọc các bản ghi có `Loại thông tin` bằng đúng giá trị đã chọn. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã cấu hình | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên cấu hình | String(255) | - | Theo bản ghi | Control UI: Label. |
| Loại thông tin | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `Email`, `Địa chỉ`, `Hotline` hoặc `Website`. |
| Giá trị cấu hình | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị dài bị cắt bớt kèm dấu `…` trên lưới. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Tắt`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.14.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH14 - Popup Thêm mới / Sửa cấu hình thông tin email, địa chỉ, trang web](#cauhinh-mh14) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH14. |
| 6 | Sửa | Icon button | Hệ thống mở [MH14 - Popup Thêm mới / Sửa cấu hình thông tin email, địa chỉ, trang web](#cauhinh-mh14) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Mã cấu hình` bị Disabled. |
| 7 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên cấu hình` của dòng. |

<a id="cauhinh-mh14"></a>

##### 4.3.1.6.15. MH14 - Popup Thêm mới / Sửa cấu hình thông tin email, địa chỉ, trang web

###### 4.3.1.6.15.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH13 - Màn hình Danh sách cấu hình thông tin email, địa chỉ, trang web](#cauhinh-mh13). Ảnh dưới là popup ở chế độ thêm mới.

![MH14 - Popup Thêm mới / Sửa cấu hình thông tin email, địa chỉ, trang web](images/CAUHINH_MH14_Popup_Thong_tin_lien_he.png)

###### 4.3.1.6.15.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình thông tin email, địa chỉ, trang web` khi thêm mới, `Sửa: Cấu hình thông tin email, địa chỉ, trang web` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Mã cấu hình | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập mã duy nhất trong hạng mục, tối đa 50 ký tự. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu.<br>- Disabled khi Sửa. |
| Tên cấu hình | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Tối đa 255 ký tự. |
| Loại thông tin | Enum(String(50)) | Có | `Email` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm:<br>+ `Email`<br>+ `Địa chỉ`<br>+ `Hotline`<br>+ `Website` |
| Giá trị cấu hình | String(500) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập nội dung của thông tin liên hệ, tối đa 500 ký tự.<br>- Hệ thống không kiểm tra định dạng email, địa chỉ web hay số điện thoại theo `Loại thông tin`. |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Tắt`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.15.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Mã cấu hình` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Hệ thống hiển thị [MSG-ERR-APP-034] dạng Inline dưới ô `Mã cấu hình`, trong đó `{0}` là mã vừa nhập. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-764] dạng Toast, đóng popup và tải lại lưới tại MH13. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh15"></a>

##### 4.3.1.6.16. MH15 - Màn hình Danh sách cấu hình thông tin về người ký

###### 4.3.1.6.16.1. Màn hình

![MH15 - Màn hình Danh sách cấu hình thông tin về người ký](images/CAUHINH_MH15_DS_Nguoi_ky.png)

###### 4.3.1.6.16.2. Mô tả thông tin trên màn hình

- Màn hình mở khi người dùng chọn menu `Quản trị hệ thống` > `Cấu hình` > `Cấu hình thông tin về người ký`.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Tiêu đề `Cấu hình thông tin về người ký`, dòng mô tả bên dưới `Cán bộ có thẩm quyền ký số trên kết quả đăng ký - chọn từ tài khoản cán bộ.`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã cán bộ ký / Tên người ký`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã cán bộ ký, Tên người ký hoặc Chức vụ, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Đơn vị trực thuộc | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Nguồn dữ liệu: các cơ quan, đơn vị trên cây cơ cấu tổ chức, không gồm phòng ban, thuộc phạm vi đơn vị của người dùng theo quy tắc 6.<br>- Lọc các bản ghi có `Đơn vị áp dụng` bằng đúng giá trị đã chọn. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Chỉ hiển thị bản ghi thuộc phạm vi đơn vị của người dùng theo quy tắc 6.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã cán bộ ký | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên người ký | String(255) | - | Theo bản ghi | Control UI: Label. |
| Chức vụ | String(100) | - | Theo bản ghi | Control UI: Label. |
| Đơn vị áp dụng | String(100) | - | Theo bản ghi | Control UI: Label.<br>- Tên đơn vị của tài khoản cán bộ ký. |
| Serial Chứng thư số | String(100) | - | Theo bản ghi | Control UI: Label. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Tắt`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.16.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 2 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 4 | Thêm mới | Button | Hệ thống mở [MH16 - Popup Thêm mới / Sửa cấu hình thông tin về người ký](#cauhinh-mh16) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH16. |
| 5 | Sửa | Icon button | Hệ thống mở [MH16 - Popup Thêm mới / Sửa cấu hình thông tin về người ký](#cauhinh-mh16) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Mã cán bộ ký` bị Disabled. |
| 6 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên người ký` của dòng. |

<a id="cauhinh-mh16"></a>

##### 4.3.1.6.17. MH16 - Popup Thêm mới / Sửa cấu hình thông tin về người ký

###### 4.3.1.6.17.1. Màn hình

![MH16 - Popup Thêm mới / Sửa cấu hình thông tin về người ký](images/CAUHINH_MH16_Popup_Nguoi_ky.png)

###### 4.3.1.6.17.2. Mô tả thông tin trên màn hình

- Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH15 - Màn hình Danh sách cấu hình thông tin về người ký](#cauhinh-mh15). Ảnh là popup ở chế độ thêm mới.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình thông tin về người ký` khi thêm mới, `Sửa: Cấu hình thông tin về người ký` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Tài khoản cán bộ ký | Enum(String(50)) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox có tìm kiếm.<br>- Chiếm cả hai cột, đứng đầu popup.<br>- Nguồn dữ liệu: tài khoản cán bộ đang hoạt động, đã có mã tài khoản và có đơn vị thuộc phạm vi đơn vị của người dùng theo quy tắc 6. Mỗi lựa chọn hiển thị dạng `[Họ tên] ([Tên đăng nhập hoặc email]) - [Mã tài khoản]`.<br>- Người dùng gõ chữ để tìm theo họ tên. Hệ thống tìm ở máy chủ, mỗi lượt gõ trả về tối đa 20 tài khoản.<br>- Chọn một tài khoản thì Hệ thống tự điền `Mã cán bộ ký`, `Tên người ký`, `Chức vụ` và `Đơn vị áp dụng`.<br>- Disabled khi Sửa. Muốn đổi người ký thì thêm bản ghi mới. |
| Mã cán bộ ký | String(50) | Có | Theo tài khoản cán bộ ký | Control UI: Input text.<br>- Luôn Disabled. Giá trị là mã tài khoản của cán bộ được chọn. |
| Tên người ký | String(255) | Có | Theo tài khoản cán bộ ký | Control UI: Input text.<br>- Luôn Disabled. Giá trị là họ tên của cán bộ được chọn. |
| Chức vụ | String(100) | Có | Theo tài khoản cán bộ ký | Control UI: Input text.<br>- Luôn Disabled. Giá trị là tên chức vụ của tài khoản theo [DM_58]. Tài khoản chưa có chức vụ trong danh mục thì Hệ thống hiển thị mã chức vụ đang lưu. |
| Đơn vị áp dụng | String(100) | Có | Theo tài khoản cán bộ ký | Control UI: Input text.<br>- Luôn Disabled. Giá trị là tên đơn vị của tài khoản được chọn. |
| Nhà cung cấp chứng thư số | String(255) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Dưới ô có dòng hướng dẫn `Ví dụ: Cục Chứng thực số và Bảo mật thông tin - Ban Cơ yếu Chính phủ`. |
| Serial Chứng thư số | String(100) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập số serial của chứng thư số, tối đa 100 ký tự. |
| Hiệu lực từ | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`. Ngày bắt đầu hiệu lực của chứng thư số. |
| Hiệu lực đến | Date | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`. Ngày hết hiệu lực của chứng thư số.<br>- Hệ thống không kiểm tra `Hiệu lực đến` sau `Hiệu lực từ`. |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Tắt`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.17.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Mã cán bộ ký` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Hệ thống hiển thị [MSG-ERR-APP-034] dạng Inline dưới ô `Mã cán bộ ký`, trong đó `{0}` là mã vừa nhập. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-765] dạng Toast, đóng popup và tải lại lưới tại MH15. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh17" name="cauhinh-mh17"></a>

##### 4.3.1.6.18. MH17 - Màn hình Danh sách cấu hình thông tin về con dấu

###### 4.3.1.6.18.1. Màn hình

![MH17 - Màn hình Danh sách cấu hình thông tin về con dấu](images/CAUHINH_MH17_DS_Con_dau.png)

###### 4.3.1.6.18.2. Mô tả thông tin trên màn hình

- Màn hình mở khi người dùng chọn menu `Quản trị hệ thống` > `Cấu hình` > `Cấu hình thông tin về con dấu`.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Tiêu đề `Cấu hình thông tin về con dấu`, dòng mô tả bên dưới `Mẫu dấu đóng lên văn bản kết quả`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Tên con dấu tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã con dấu / Tên con dấu`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã con dấu hoặc Tên con dấu, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Đơn vị áp dụng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Nguồn dữ liệu: các cơ quan, đơn vị trên cây cơ cấu tổ chức thuộc phạm vi đơn vị của người dùng theo quy tắc 6. Người dùng được phân quyền `Cấu hình con dấu mọi đơn vị` thấy mọi đơn vị.<br>- Lọc các bản ghi có `Đơn vị sở hữu` bằng đúng giá trị đã chọn. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Chỉ hiển thị bản ghi thuộc phạm vi đơn vị của người dùng theo quy tắc 6.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã con dấu | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên con dấu | String(255) | - | Theo bản ghi | Control UI: Label. |
| Đơn vị sở hữu | String(100) | - | Theo bản ghi | Control UI: Label. |
| Văn thư xử lý | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Chỉ có `Đơn vị văn thư`: hiển thị `[Tên Đơn vị văn thư]`.<br>- Chỉ có `Tài khoản văn thư`: hiển thị `[Họ tên], [Họ tên]`, là họ tên các tài khoản văn thư cách nhau bởi dấu phẩy.<br>- Có cả hai: hiển thị `[Họ tên], [Họ tên] ([Tên Đơn vị văn thư])`. |
| Kích thước (px) | String(50) | - | Theo bản ghi | Control UI: Label. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Tắt`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.18.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 2 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 4 | Thêm mới | Button | Hệ thống mở [MH18 - Popup Thêm mới / Sửa cấu hình thông tin về con dấu](#cauhinh-mh18) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH18. Popup không có ô `Mã con dấu`, mã được sinh khi lưu theo quy tắc 11. |
| 5 | Sửa | Icon button | Hệ thống mở [MH18 - Popup Thêm mới / Sửa cấu hình thông tin về con dấu](#cauhinh-mh18) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Mã con dấu` bị Disabled. |
| 6 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên con dấu` của dòng. |

<a id="cauhinh-mh18" name="cauhinh-mh18"></a>

##### 4.3.1.6.19. MH18 - Popup Thêm mới / Sửa cấu hình thông tin về con dấu

###### 4.3.1.6.19.1. Màn hình

![MH18 - Popup Thêm mới cấu hình thông tin về con dấu](images/CAUHINH_MH18_Popup_Con_dau.png)

![MH18 - Popup Sửa cấu hình thông tin về con dấu](images/CAUHINH_MH18_Popup_Con_dau_Sua.png)

###### 4.3.1.6.19.2. Mô tả thông tin trên màn hình

- Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH17 - Màn hình Danh sách cấu hình thông tin về con dấu](#cauhinh-mh17).
- Ảnh thứ nhất là popup ở chế độ thêm mới, đã chọn `Đơn vị văn thư`, đã chọn 01 tài khoản ở `Tài khoản văn thư` và đã tải ảnh con dấu. Danh sách `Tài khoản văn thư` đang mở chỉ gồm tài khoản của `Đơn vị văn thư`. Ảnh thứ hai là popup ở chế độ sửa một con dấu chỉ khai `Tài khoản văn thư`.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình thông tin về con dấu` khi thêm mới, `Sửa: Cấu hình thông tin về con dấu` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Mã con dấu | String(50) | - | Theo bản ghi | Control UI: Input text.<br>- Chỉ hiển thị khi Sửa, đứng đầu cột trái.<br>- Luôn Disabled. Mã do Hệ thống tự sinh khi thêm mới theo quy tắc 11. |
| Tên con dấu | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Thêm mới: chiếm cả hai cột ở dòng đầu popup. Sửa: đứng bên phải `Mã con dấu`.<br>- Tối đa 255 ký tự. |
| Đơn vị sở hữu | Enum(String(100)) | Có | Thêm mới: đơn vị của người đăng nhập khi phạm vi chỉ có 01 đơn vị, Trống khi phạm vi có nhiều đơn vị. Sửa: Theo bản ghi | Control UI: Combobox có tìm kiếm.<br>- Nguồn dữ liệu: các cơ quan, đơn vị trên cây cơ cấu tổ chức thuộc phạm vi đơn vị của người dùng theo quy tắc 6. Người dùng được phân quyền `Cấu hình con dấu mọi đơn vị` thấy mọi đơn vị. Hệ thống lưu tên đơn vị.<br>- Gõ chữ để lọc danh sách theo tên đơn vị.<br>- Đổi đơn vị thì Hệ thống xóa giá trị đã chọn ở cả hai ô `Đơn vị văn thư` và `Tài khoản văn thư`. |
| Đơn vị văn thư | Enum(String(100)) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Chọn đơn vị văn thư --`.<br>- Nguồn dữ liệu: đơn vị đã chọn ở `Đơn vị sở hữu` và các đơn vị trực thuộc đơn vị đó (cấp dưới trực tiếp) trên cây cơ cấu tổ chức. Chọn 01 đơn vị.<br>- Luôn hiển thị, đứng bên phải `Đơn vị sở hữu`.<br>- Disabled khi chưa chọn `Đơn vị sở hữu`.<br>- Bắt buộc khi: `Tài khoản văn thư` để trống.<br>- Dưới ô có dòng hướng dẫn `Chọn Đơn vị văn thư, Tài khoản văn thư hoặc cả hai.`<br>- Gõ chữ để lọc danh sách theo tên đơn vị.<br>- Chọn đơn vị khác thì Hệ thống bỏ khỏi ô `Tài khoản văn thư` các tài khoản đã chọn có `Đơn vị` khác đơn vị mới. Xóa giá trị ô thì Hệ thống giữ nguyên các tài khoản đã chọn.<br>- Ý nghĩa của trường theo quy tắc 12. |
| Tài khoản văn thư | List(Enum(String(50))) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox chọn nhiều có tìm kiếm.<br>- Placeholder: `-- Chọn tài khoản văn thư --`.<br>- Nguồn dữ liệu: tài khoản cán bộ đang hoạt động, gồm:<br>+ Đã chọn `Đơn vị văn thư`: tài khoản có `Đơn vị` là `Đơn vị văn thư`.<br>+ `Đơn vị văn thư` để trống: tài khoản có `Đơn vị` là `Đơn vị sở hữu` hoặc một đơn vị trực thuộc đơn vị đó (cấp dưới trực tiếp) trên cây cơ cấu tổ chức.<br>- Mỗi lựa chọn hiển thị `[Họ tên] ([Tên đăng nhập]) - [Tên đơn vị]`. Mỗi tài khoản đã chọn hiển thị thành một thẻ trong ô. Thẻ có nút `×` để bỏ chọn.<br>- Luôn hiển thị, đứng ở cột trái, ngay dưới `Đơn vị sở hữu`.<br>- Disabled khi chưa chọn `Đơn vị sở hữu`.<br>- Bắt buộc khi: `Đơn vị văn thư` để trống.<br>- Gõ chữ để lọc danh sách theo họ tên hoặc tên đăng nhập.<br>- Ý nghĩa của trường theo quy tắc 12. |
| Hình ảnh con dấu | File | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Upload file.<br>- Khối ảnh ở cột phải, ngang hàng ô `Tài khoản văn thư`.<br>- Đầu khối có dòng hướng dẫn `Ảnh PNG hoặc JPG nền trong suốt, tối đa 1 MB, mỗi cạnh từ 40 đến 2000 điểm ảnh. Ảnh được đóng lên văn bản ở bước Đóng dấu và Ban hành, theo kích thước (px) khai bên dưới.`<br>- Định dạng `.png`, `.jpg`, `.jpeg`. Dung lượng tối đa 1MB. Mỗi cạnh của ảnh (chiều rộng, chiều cao) từ 40 đến 2000 điểm ảnh.<br>- Mỗi con dấu có tối đa 01 ảnh. Tải ảnh mới thì ảnh mới thay ảnh đang có. |
| Ảnh xem trước | Image | - | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Image preview (Read-only).<br>- Chưa có ảnh: chỉ hiển thị dòng `Chưa có hình ảnh con dấu.`<br>- Đã có ảnh: ảnh hiển thị trên nền ca-rô thể hiện vùng trong suốt, co theo khung và giữ tỉ lệ. Dưới ảnh là tên tệp. |
| Tải ảnh lên | - | - | - | Control UI: Button viền, icon tải lên.<br>- Chỉ hiển thị khi chưa có ảnh. |
| Thay ảnh | - | - | - | Control UI: Button viền, icon tải lên.<br>- Chỉ hiển thị khi đã có ảnh. |
| Xóa ảnh | - | - | - | Control UI: Button viền đỏ, icon thùng rác.<br>- Chỉ hiển thị khi đã có ảnh. |
| Thông báo lỗi tệp | String(500) | - | Ẩn | Control UI: Text màu đỏ, dưới các nút của khối ảnh.<br>- Hiển thị khi tệp vừa chọn không hợp lệ. Ẩn khi chọn được tệp hợp lệ hoặc đóng popup. |
| Kích thước (px) | String(50) | Có | `150` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Kích thước hiển thị con dấu, tối đa 50 ký tự.<br>- Hệ thống không kiểm tra định dạng của giá trị. |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Tắt`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button viền.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh đậm. |

###### 4.3.1.6.19.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:**<br>+ Còn trống ít nhất một trong các ô `Tên con dấu`, `Đơn vị sở hữu`, `Kích thước (px)`: Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên.<br>+ Cả hai ô `Đơn vị văn thư` và `Tài khoản văn thư` đều trống: Hệ thống viền đỏ hai ô, hiển thị [MSG-ERR-APP-1253] dạng Inline dưới cả hai ô.<br>+ Không lưu.<br>- **TH2 - Đơn vị sở hữu ngoài phạm vi:** Máy chủ kiểm tra lại khi lưu, `Đơn vị sở hữu` không thuộc phạm vi đơn vị của người dùng theo quy tắc 6 và người dùng chưa được phân quyền `Cấu hình con dấu mọi đơn vị`. Hệ thống hiển thị [MSG-ERR-APP-1250] dạng Inline dưới ô `Đơn vị sở hữu`. Không lưu.<br>- **TH3 - Đơn vị văn thư không thuộc Đơn vị sở hữu:** `Đơn vị văn thư` có giá trị. Máy chủ kiểm tra lại khi lưu, `Đơn vị văn thư` không phải `Đơn vị sở hữu` hoặc đơn vị trực thuộc của `Đơn vị sở hữu` trên cây cơ cấu tổ chức. Hệ thống hiển thị [MSG-ERR-APP-1251] dạng Inline dưới ô `Đơn vị văn thư`. Không lưu.<br>- **TH4 - Tài khoản văn thư không còn hợp lệ:** `Tài khoản văn thư` có giá trị. Máy chủ kiểm tra lại khi lưu, có tài khoản đã chọn không còn hoạt động hoặc không còn thuộc nguồn dữ liệu của ô: `Đơn vị` khác `Đơn vị văn thư` khi ô này có giá trị, hoặc `Đơn vị` không phải `Đơn vị sở hữu` hay một đơn vị trực thuộc của `Đơn vị sở hữu` khi `Đơn vị văn thư` để trống. Hệ thống hiển thị [MSG-ERR-APP-1252] dạng Inline dưới ô `Tài khoản văn thư`, trong đó `{0}` là họ tên các tài khoản không hợp lệ, cách nhau bởi dấu phẩy. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Khi thêm mới: sinh `Mã con dấu` theo quy tắc 11.<br>+ Lưu bản ghi với các giá trị đã nhập, gồm ảnh đang hiển thị ở khối `Hình ảnh con dấu`. Khối không có ảnh thì con dấu không có ảnh.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-766] dạng Toast, đóng popup và tải lại lưới tại MH17. |
| 2 | Tải ảnh lên / Thay ảnh | Button | Hệ thống mở hộp chọn tệp của trình duyệt, chỉ cho chọn 01 tệp. Hệ thống kiểm tra tệp đã chọn lần lượt theo định dạng, dung lượng, kích thước:<br>- **TH1 - Sai định dạng:** Tệp không phải `.png`, `.jpg`, `.jpeg` hoặc không đọc được nội dung ảnh. Hệ thống hiển thị [MSG-ERR-FILE-007] dạng Inline dưới khối ảnh, trong đó `[Danh sách định dạng]` là `.png, .jpg, .jpeg`. Giữ nguyên ảnh đang có.<br>- **TH2 - Quá dung lượng:** Tệp lớn hơn 1MB. Hệ thống hiển thị [MSG-ERR-FILE-008] dạng Inline dưới khối ảnh. Giữ nguyên ảnh đang có.<br>- **TH3 - Sai kích thước ảnh:** Chiều rộng hoặc chiều cao của ảnh nhỏ hơn 40 hoặc lớn hơn 2000 điểm ảnh. Hệ thống hiển thị [MSG-ERR-FILE-009] dạng Inline dưới khối ảnh. Giữ nguyên ảnh đang có.<br>- **TH Hợp lệ:** Hệ thống ẩn thông báo lỗi tệp, hiển thị ảnh xem trước và tên tệp thay cho ảnh đang có, hiển thị nút `Thay ảnh` và `Xóa ảnh`. Ảnh chỉ được lưu cho con dấu khi người dùng click `Lưu`. |
| 3 | Xóa ảnh | Button | Hệ thống bỏ ảnh khỏi khối `Hình ảnh con dấu`, không hỏi xác nhận. Khối ảnh trở về trạng thái chưa có ảnh, chỉ còn nút `Tải ảnh lên`. Con dấu chỉ mất ảnh khi người dùng click `Lưu`. |
| 4 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi, kể cả ảnh vừa tải lên hoặc vừa xóa. |
| 5 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh19"></a>

##### 4.3.1.6.20. MH19 - Màn hình Danh sách cấu hình thông tin về tài khoản thanh toán

###### 4.3.1.6.20.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC558` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH19 - Màn hình Danh sách cấu hình thông tin về tài khoản thanh toán](images/CAUHINH_MH19_DS_Tai_khoan_thanh_toan.png)

###### 4.3.1.6.20.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Cấu hình thông tin về tài khoản thanh toán`, dòng mô tả bên dưới `Tài khoản nhận phí và lệ phí đăng ký`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Số tài khoản / Tên chủ tài khoản`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Số tài khoản hoặc Tên chủ tài khoản, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Ngân hàng | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Nguồn dữ liệu: các giá trị `Ngân hàng` đang có trong các bản ghi của hạng mục, xếp theo bảng chữ cái. Hạng mục chưa có danh mục ngân hàng riêng.<br>- Lọc các bản ghi có `Ngân hàng` bằng đúng giá trị đã chọn. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Số tài khoản | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên chủ tài khoản | String(255) | - | Theo bản ghi | Control UI: Label. |
| Ngân hàng | String(100) | - | Theo bản ghi | Control UI: Label. |
| Chi nhánh | String(255) | - | Theo bản ghi | Control UI: Label. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Tắt`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.20.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH20 - Popup Thêm mới / Sửa cấu hình thông tin về tài khoản thanh toán](#cauhinh-mh20) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH20. |
| 6 | Sửa | Icon button | Hệ thống mở [MH20 - Popup Thêm mới / Sửa cấu hình thông tin về tài khoản thanh toán](#cauhinh-mh20) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Số tài khoản` bị Disabled. |
| 7 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên chủ tài khoản` của dòng. |

<a id="cauhinh-mh20"></a>

##### 4.3.1.6.21. MH20 - Popup Thêm mới / Sửa cấu hình thông tin về tài khoản thanh toán

###### 4.3.1.6.21.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH19 - Màn hình Danh sách cấu hình thông tin về tài khoản thanh toán](#cauhinh-mh19). Ảnh dưới là popup ở chế độ thêm mới.

![MH20 - Popup Thêm mới / Sửa cấu hình thông tin về tài khoản thanh toán](images/CAUHINH_MH20_Popup_Tai_khoan_thanh_toan.png)

###### 4.3.1.6.21.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình thông tin về tài khoản thanh toán` khi thêm mới, `Sửa: Cấu hình thông tin về tài khoản thanh toán` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Số tài khoản | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập số tài khoản ngân hàng, tối đa 50 ký tự.<br>- Hệ thống không kiểm tra số tài khoản chỉ gồm chữ số.<br>- Disabled khi Sửa. |
| Tên chủ tài khoản | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Tối đa 255 ký tự. |
| Ngân hàng | String(100) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập tên ngân hàng hoặc Kho bạc Nhà nước, tối đa 100 ký tự. |
| Chi nhánh | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập chi nhánh mở tài khoản, tối đa 255 ký tự. |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Tắt`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.21.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Số tài khoản` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Hệ thống hiển thị [MSG-ERR-APP-034] dạng Inline dưới ô `Số tài khoản`, trong đó `{0}` là mã vừa nhập. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-767] dạng Toast, đóng popup và tải lại lưới tại MH19. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh21"></a>

##### 4.3.1.6.22. MH21 - Màn hình Quản lý Biểu phí

###### 4.3.1.6.22.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` ở hạng mục `UC559` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01), hoặc chọn menu `Biện pháp bảo đảm` > `Quản lý phí` > `Quản lý Biểu phí`.

![MH21 - Màn hình Quản lý Biểu phí](images/CAUHINH_MH21_DS_Bieu_phi.png)

###### 4.3.1.6.22.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Tiêu đề `Quản lý Biểu phí`, dòng mô tả bên dưới `Quản lý danh mục biểu phí, lệ phí quy định cho từng loại hồ sơ và dịch vụ công trực tuyến`.<br>- Màn hình không có liên kết `Quay lại danh mục cấu hình`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng. Nút `Thu gọn` và `Mở rộng` như MH03. |
| Mã biểu phí | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã biểu phí...`.<br>- Tìm gần đúng theo Mã biểu phí, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Tên biểu phí | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nhập tên biểu phí...`.<br>- Tìm gần đúng theo tên tiếng Việt hoặc tên tiếng Anh, không phân biệt chữ hoa và chữ thường. |
| Loại dịch vụ | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Placeholder: `-- Tất cả --`.<br>- Nguồn dữ liệu: các giá trị của [DM_04], thêm giá trị `Yêu cầu cung cấp bản sao (Bản sao điện tử)` ngay sau `Yêu cầu cung cấp bản sao` vì bản sao điện tử thu mức phí riêng. Trên Dev ngày 10/11/2026 gồm:<br>+ `Đăng ký lần đầu`<br>+ `Đăng ký thay đổi`<br>+ `Xóa đăng ký`<br>+ `Yêu cầu cung cấp bản sao`<br>+ `Yêu cầu cung cấp bản sao (Bản sao điện tử)`<br>+ `Yêu cầu cung cấp bản sao kèm thông báo`<br>+ `Thông báo xử lý tài sản bảo đảm`<br>+ `Yêu cầu cung cấp thông tin` |
| Trạng thái | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Placeholder: `-- Tất cả --`.<br>- Gồm:<br>+ `Lưu nháp`<br>+ `Hoạt động`<br>+ `Hết hiệu lực` |
| Thời điểm áp dụng từ ngày | Date | Không | Ngày đầu tháng hiện tại | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Tìm các biểu phí có Thời điểm áp dụng lớn hơn hoặc bằng ngày đã chọn. |
| Thời điểm áp dụng đến ngày | Date | Không | Ngày hiện tại | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Tìm các biểu phí có Thời điểm áp dụng nhỏ hơn hoặc bằng ngày đã chọn.<br>- Phải lớn hơn hoặc bằng `Thời điểm áp dụng từ ngày`. |
| Xóa bộ lọc | - | - | - | Control UI: Button. |
| Tìm kiếm | - | - | - | Control UI: Button. |
| **III. Danh sách biểu phí** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Lưới không có tiêu đề. Nút `Thêm mới` và `Kết xuất Excel` đặt ở góc phải phía trên lưới.<br>- Sắp xếp mặc định theo Thời điểm áp dụng, ngày sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Click một dòng thì mở MH23. Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã biểu phí | String(50) | - | Theo bản ghi | Control UI: Label. |
| Loại dịch vụ | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị tên loại dịch vụ, không hiển thị mã danh mục. |
| Tên biểu phí | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Dòng trên là tên tiếng Việt. Dòng dưới là tên tiếng Anh, chữ nghiêng màu xám. Biểu phí không có tên tiếng Anh thì không có dòng dưới. |
| Mức phí (VNĐ) | Decimal(18,0) | - | Theo bản ghi | Control UI: Label.<br>- Căn phải, dạng `80.000 VNĐ`. |
| Thời điểm áp dụng | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Gồm `Lưu nháp`, `Hoạt động`, `Hết hiệu lực`. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Xem`, `Sửa`, và `Ngưng dùng` (biểu phí `Hoạt động`) hoặc `Xóa` (biểu phí `Lưu nháp`).<br>- Biểu phí `Hết hiệu lực`: icon `Sửa` Disabled kèm tooltip `Biểu phí đã hết hiệu lực, không sửa được`, icon thứ ba Disabled kèm tooltip `Biểu phí đã hết hiệu lực`. |

###### 4.3.1.6.22.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 2 | Tìm kiếm | Button | Hệ thống kiểm tra điều kiện rồi tìm biểu phí:<br>- **TH1 - Khoảng ngày không hợp lệ:** `Thời điểm áp dụng từ ngày` lớn hơn `Thời điểm áp dụng đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Thời điểm áp dụng đến ngày`. Không tìm kiếm.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Nút `Kết xuất Excel` bị Disabled.<br>- **TH Hợp lệ**: Lưới hiển thị các biểu phí thỏa mãn đồng thời mọi điều kiện, bắt đầu từ trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện về giá trị mặc định (`Mã biểu phí` và `Tên biểu phí` trống, `Loại dịch vụ` và `Trạng thái` là `Tất cả`, `Thời điểm áp dụng từ ngày` là ngày đầu tháng hiện tại, `Thời điểm áp dụng đến ngày` là ngày hiện tại) và tải lại danh sách. |
| 4 | Thêm mới | Button | Hệ thống mở [MH22 - Popup Thêm mới / Chỉnh sửa cấu hình biểu phí](#cauhinh-mh22) ở chế độ thêm mới, `Trạng thái` mặc định `Hoạt động`. |
| 5 | Kết xuất Excel | Button | Xử lý theo quy chuẩn kết xuất Excel dùng chung (mục 5.5 của phụ lục dùng chung):<br>- **TH1 - Không có dữ liệu:** Lưới đang không có bản ghi. Nút bị Disabled kèm tooltip `Không có dữ liệu để kết xuất Excel`.<br>- **TH Hợp lệ:** Hệ thống kết xuất mọi biểu phí thỏa mãn bộ lọc đang nhập, xếp theo Thời điểm áp dụng giảm dần, ra tệp `yyyyMMdd_Danh_sach_bieu_phi.xlsx`. Tệp có các cột `STT`, `Mã biểu phí`, `Loại dịch vụ`, `Tên biểu phí` (dạng `[tên tiếng Việt] / [tên tiếng Anh]`), `Mức phí (VNĐ)`, `Thời điểm áp dụng` và `Trạng thái`. Hệ thống tải tệp về máy và hiển thị [MSG-SUC-SYS-005] dạng Toast. |
| 6 | Xem | Icon button | Hệ thống mở [MH23 - Popup Chi tiết cấu hình biểu phí](#cauhinh-mh23). |
| 7 | Sửa | Icon button | Hệ thống mở MH22 ở chế độ sửa, điền sẵn dữ liệu của biểu phí. Icon bị Disabled khi biểu phí `Hết hiệu lực`. |
| 8 | Ngưng dùng / Xóa | Icon button | - **TH1 - Biểu phí đã hết hiệu lực:** Icon bị Disabled, tooltip `Biểu phí đã hết hiệu lực`.<br>- **TH Hợp lệ:** Hệ thống mở [MH24 - Popup Xác nhận ngừng hoạt động / xóa biểu phí](#cauhinh-mh24). |
| 9 | Click dòng | Row click | Hệ thống mở MH23 như chức năng `Xem`. |

<a id="cauhinh-mh22"></a>

##### 4.3.1.6.23. MH22 - Popup Thêm mới / Chỉnh sửa cấu hình biểu phí

###### 4.3.1.6.23.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH21 - Màn hình Quản lý Biểu phí](#cauhinh-mh21), hoặc click `Chỉnh sửa` tại MH23. Ảnh dưới là popup ở chế độ thêm mới.

![MH22 - Popup Thêm mới / Chỉnh sửa cấu hình biểu phí](images/CAUHINH_MH22_Popup_Bieu_phi.png)

###### 4.3.1.6.23.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới cấu hình biểu phí` khi thêm mới, `Chỉnh sửa cấu hình biểu phí [Mã biểu phí]` khi sửa.<br>- Chân popup có nút `Hủy` và `Lưu`. |
| Mã biểu phí | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Ví dụ: FE-REG-01`.<br>- Chỉ nhận chữ in hoa không dấu, chữ số và dấu gạch ngang, tối đa 50 ký tự. Hệ thống đổi mã sang chữ in hoa trước khi lưu.<br>- Nhiều biểu phí được dùng chung một mã, mỗi biểu phí là một phiên bản mức phí theo thời điểm áp dụng. Mỗi mã chỉ có tối đa 01 biểu phí `Hoạt động`.<br>- Disabled khi Sửa. |
| Loại dịch vụ | Enum(String(50)) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox có tìm kiếm.<br>- Nguồn dữ liệu như ô `Loại dịch vụ` của MH21.<br>- Hệ thống lưu mã loại dịch vụ, khớp loại đăng ký của hồ sơ để tính phí. |
| Tên biểu phí | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Nhập tên mô tả của biểu phí...`.<br>- Tên tiếng Việt, tối đa 255 ký tự. |
| Tên biểu phí (EN) | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Placeholder: `Enter English description of the fee...`.<br>- Tên tiếng Anh, tối đa 255 ký tự. |
| Mức phí (VNĐ) | Decimal(18,0) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input currency.<br>- Placeholder: `0`. Cuối ô có chữ `VNĐ`. Hệ thống tự thêm dấu chấm phân cách hàng nghìn khi gõ.<br>- Giá trị nhỏ nhất là 0. |
| Ngày áp dụng | Date | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`.<br>- Khi thêm mới, ngày không được nhỏ hơn ngày hiện tại. Khi sửa, Hệ thống không kiểm tra điều kiện này. |
| Trạng thái | Enum(String(50)) | Có | `Hoạt động` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Radio button.<br>- Gồm:<br>+ `Hoạt động`<br>+ `Lưu nháp`<br>- Khi sửa biểu phí đang `Hoạt động`, chọn `Lưu nháp` không đổi trạng thái của biểu phí. |
| Mô tả / Ghi chú | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Placeholder: `Nhập văn bản thông tư hoặc ghi chú áp dụng...`.<br>- Hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button. |
| Lưu | - | - | - | Control UI: Button. |

###### 4.3.1.6.23.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống và hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô. Không lưu.<br>- **TH2 - Dữ liệu sai định dạng:** `Mã biểu phí` có ký tự ngoài chữ in hoa không dấu, chữ số và dấu gạch ngang. Hệ thống hiển thị câu `Chỉ gồm chữ in hoa, chữ số và dấu gạch ngang` dạng Inline dưới ô. Máy chủ kiểm tra lại và báo [MSG-ERR-APP-145] nếu mã vẫn sai. Không lưu.<br>- **TH3 - Mức phí âm:** `Mức phí (VNĐ)` nhỏ hơn 0. Hệ thống hiển thị [MSG-ERR-APP-147] dạng Inline dưới ô. Không lưu.<br>- **TH4 - Ngày áp dụng trong quá khứ:** Khi thêm mới, `Ngày áp dụng` nhỏ hơn ngày hiện tại. Hệ thống hiển thị [MSG-ERR-APP-451] dạng Inline dưới ô `Ngày áp dụng`. Không lưu.<br>- **TH5 - Biểu phí đã hết hiệu lực:** Khi sửa, biểu phí đã chuyển `Hết hiệu lực` trước khi lưu. Hệ thống hiển thị [MSG-ERR-APP-051] dạng Toast. Không lưu.<br>- **TH Hợp lệ - Thêm mới:** Hệ thống thực hiện:<br>+ Lưu biểu phí ở trạng thái `Lưu nháp` và ghi nhật ký thêm mới.<br>+ Khi `Trạng thái` đã chọn là `Hoạt động`, Hệ thống đưa biểu phí vào áp dụng: biểu phí `Hoạt động` cũ cùng mã (nếu có) chuyển `Hết hiệu lực`, biểu phí mới chuyển `Hoạt động`, trong cùng một lần lưu.<br>+ Hiển thị [MSG-SUC-APP-008] dạng Toast, đóng popup và tải lại lưới tại MH21.<br>- **TH Hợp lệ - Sửa:** Hệ thống lưu `Loại dịch vụ`, hai tên, `Mức phí (VNĐ)`, `Ngày áp dụng` và `Mô tả / Ghi chú`, ghi nhật ký sửa. Khi biểu phí đang `Lưu nháp` và `Trạng thái` đã chọn là `Hoạt động`, Hệ thống đưa biểu phí vào áp dụng như khi thêm mới. Hệ thống hiển thị [MSG-SUC-APP-008] dạng Toast, đóng popup và tải lại lưới tại MH21. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |

<a id="cauhinh-mh23"></a>

##### 4.3.1.6.24. MH23 - Popup Chi tiết cấu hình biểu phí

###### 4.3.1.6.24.1. Màn hình

Popup mở khi người dùng click icon `Xem` hoặc click một dòng tại [MH21 - Màn hình Quản lý Biểu phí](#cauhinh-mh21).

![MH23 - Popup Chi tiết cấu hình biểu phí](images/CAUHINH_MH23_Popup_Chi_tiet_bieu_phi.png)

###### 4.3.1.6.24.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Chi tiết cấu hình biểu phí`. Các thông tin xếp hai cột dạng bảng nhãn và giá trị, chỉ để xem. |
| Mã biểu phí | String(50) | - | Theo bản ghi | Control UI: Label. |
| Loại dịch vụ | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị tên loại dịch vụ. |
| Tên biểu phí | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Chiếm cả hai cột. |
| Tên biểu phí (EN) | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Chiếm cả hai cột. Không có giá trị thì hiển thị `—`. |
| Mức phí (VNĐ) | Decimal(18,0) | - | Theo bản ghi | Control UI: Label.<br>- Dạng `80.000 VNĐ`. |
| Thời điểm áp dụng | Date | - | Theo bản ghi | Control UI: Label.<br>- Định dạng `dd/mm/yyyy`. |
| Trạng thái | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge. |
| Mô tả / Ghi chú | Text(500) | - | Theo bản ghi | Control UI: Label. |
| Đóng | - | - | - | Control UI: Button. |
| Chỉnh sửa | - | - | - | Control UI: Button.<br>- Nút chính. Disabled kèm tooltip `Biểu phí đã hết hiệu lực, không sửa được` khi biểu phí `Hết hiệu lực`. |

###### 4.3.1.6.24.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Hệ thống đóng popup. |
| 2 | Chỉnh sửa | Button | Hệ thống đóng popup chi tiết và mở MH22 ở chế độ sửa của biểu phí này. |

<a id="cauhinh-mh24"></a>

##### 4.3.1.6.25. MH24 - Popup Xác nhận ngừng hoạt động / xóa biểu phí

###### 4.3.1.6.25.1. Màn hình

Popup mở khi người dùng click icon `Ngưng dùng` (biểu phí `Hoạt động`) hoặc `Xóa` (biểu phí `Lưu nháp`) tại [MH21 - Màn hình Quản lý Biểu phí](#cauhinh-mh21). Popup theo mẫu popup xác nhận dùng chung [POPUP-CFM-001]. Ảnh dưới là popup ngừng hoạt động chụp trên Dev ngày 10/11/2026, khi Dev còn dùng nội dung [MSG-CFM-SYS-001].

![MH24 - Popup Xác nhận ngừng hoạt động / xóa biểu phí](images/CAUHINH_MH24_Popup_Xac_nhan_ngung_xoa_bieu_phi.png)

###### 4.3.1.6.25.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Popup nhỏ ở giữa màn hình, không có nút đóng `×`. Chân popup có nút `Hủy bỏ` và `Đồng ý`.<br>- Biểu phí `Hoạt động`: đầu popup có biểu tượng dấu hỏi màu tối, nút `Đồng ý` màu xanh đậm.<br>- Biểu phí `Lưu nháp`: đầu popup có biểu tượng dấu chấm than màu đỏ, tiêu đề và nút `Đồng ý` màu đỏ. |
| Tiêu đề popup | String(100) | - | Theo trạng thái | Control UI: Heading text.<br>- `Xác nhận ngừng hoạt động` khi biểu phí `Hoạt động`.<br>- `Xác nhận xóa bản ghi` khi biểu phí `Lưu nháp`. |
| Nội dung | String(1000) | - | Theo bản ghi | Control UI: Label.<br>- Biểu phí `Hoạt động`: nội dung là [MSG-CFM-APP-052], trong đó `{0}` là tên tiếng Việt của biểu phí, ví dụ `Bạn có chắc chắn muốn ngừng áp dụng biểu phí "Lệ phí đăng ký biện pháp bảo đảm lần đầu" không?`.<br>- Biểu phí `Lưu nháp`: nội dung là [MSG-CFM-SYS-001], trong đó `[Tên bản ghi]` là tên tiếng Việt của biểu phí đặt trong ngoặc kép. |
| Hủy bỏ | - | - | - | Control UI: Button. |
| Đồng ý | - | - | - | Control UI: Button.<br>- Nút chính, đặt bên phải nút `Hủy bỏ`. |

###### 4.3.1.6.25.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đồng ý | Button | - **TH1 - Biểu phí đã hết hiệu lực:** Máy chủ kiểm tra lại và thấy biểu phí đã `Hết hiệu lực`. Hệ thống hiển thị [MSG-ERR-APP-051] dạng Toast. Không đổi dữ liệu.<br>- **TH2 - Biểu phí không còn tồn tại:** Hệ thống hiển thị [MSG-ERR-APP-050] dạng Toast. Không đổi dữ liệu.<br>- **TH Hợp lệ - Ngưng dùng:** Biểu phí đang `Hoạt động`. Hệ thống chuyển trạng thái sang `Hết hiệu lực` để giữ căn cứ của các khoản đã thu, ghi nhật ký sửa, đóng popup, hiển thị [MSG-SUC-SYS-002] dạng Toast và tải lại lưới tại MH21.<br>- **TH Hợp lệ - Xóa:** Biểu phí đang `Lưu nháp`. Hệ thống xóa mềm biểu phí, ghi nhật ký xóa, đóng popup, hiển thị [MSG-SUC-SYS-006] dạng Toast và tải lại lưới tại MH21. |
| 2 | Hủy bỏ | Button | Hệ thống đóng popup, không đổi dữ liệu. |

<a id="cauhinh-mh25"></a>

##### 4.3.1.6.26. MH25 - Màn hình Danh sách cấu hình thông tin kiểm tra

###### 4.3.1.6.26.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC560` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH25 - Màn hình Danh sách cấu hình thông tin kiểm tra](images/CAUHINH_MH25_DS_Quy_tac_kiem_tra.png)

###### 4.3.1.6.26.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Cấu hình thông tin kiểm tra`, dòng mô tả bên dưới `Quy tắc kiểm tra dữ liệu hồ sơ trước khi tiếp nhận`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã quy tắc / Tên quy tắc`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã quy tắc hoặc Tên quy tắc, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Loại kiểm tra | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Regex - Định dạng`<br>+ `Logic - Nghiệp vụ`<br>- Lọc các bản ghi có `Loại kiểm tra` bằng đúng giá trị đã chọn. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã quy tắc | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên quy tắc | String(255) | - | Theo bản ghi | Control UI: Label. |
| Loại kiểm tra | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `Regex - Định dạng` hoặc `Logic - Nghiệp vụ`. |
| Câu thông báo lỗi | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị dài bị cắt bớt kèm dấu `…` trên lưới. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Tắt`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.26.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH26 - Popup Thêm mới / Sửa cấu hình thông tin kiểm tra](#cauhinh-mh26) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH26. |
| 6 | Sửa | Icon button | Hệ thống mở [MH26 - Popup Thêm mới / Sửa cấu hình thông tin kiểm tra](#cauhinh-mh26) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Mã quy tắc` bị Disabled. |
| 7 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên quy tắc` của dòng. |

<a id="cauhinh-mh26"></a>

##### 4.3.1.6.27. MH26 - Popup Thêm mới / Sửa cấu hình thông tin kiểm tra

###### 4.3.1.6.27.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH25 - Màn hình Danh sách cấu hình thông tin kiểm tra](#cauhinh-mh25). Ảnh dưới là popup ở chế độ thêm mới.

![MH26 - Popup Thêm mới / Sửa cấu hình thông tin kiểm tra](images/CAUHINH_MH26_Popup_Quy_tac_kiem_tra.png)

###### 4.3.1.6.27.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình thông tin kiểm tra` khi thêm mới, `Sửa: Cấu hình thông tin kiểm tra` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Mã quy tắc | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập mã duy nhất trong hạng mục, tối đa 50 ký tự. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu.<br>- Disabled khi Sửa. |
| Tên quy tắc | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Tối đa 255 ký tự. |
| Loại kiểm tra | Enum(String(50)) | Có | `Regex - Định dạng` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm:<br>+ `Regex - Định dạng`<br>+ `Logic - Nghiệp vụ` |
| Biểu thức kiểm tra | String(500) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập biểu thức chính quy hoặc biểu thức kiểm tra nghiệp vụ, tối đa 500 ký tự, ví dụ `^[A-Z0-9]{9,17}$` để kiểm tra số khung xe.<br>- Hệ thống không kiểm tra cú pháp biểu thức khi lưu. |
| Câu thông báo lỗi | String(500) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập câu báo lỗi hiển thị cho người dùng khi dữ liệu không đạt quy tắc, tối đa 500 ký tự. |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Tắt`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.27.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Mã quy tắc` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Hệ thống hiển thị [MSG-ERR-APP-034] dạng Inline dưới ô `Mã quy tắc`, trong đó `{0}` là mã vừa nhập. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-768] dạng Toast, đóng popup và tải lại lưới tại MH25. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh27"></a>

##### 4.3.1.6.28. MH27 - Màn hình Danh sách cấu hình các tham số khác của hệ thống

###### 4.3.1.6.28.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC561` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH27 - Màn hình Danh sách cấu hình các tham số khác của hệ thống](images/CAUHINH_MH27_DS_Tham_so_he_thong.png)

###### 4.3.1.6.28.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Cấu hình các tham số khác của hệ thống`, dòng mô tả bên dưới `Tham số dùng chung không thuộc nhóm nào ở trên`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã tham số / Tên tham số`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã tham số hoặc Tên tham số, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Nhóm tham số | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox có tìm kiếm.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Đăng nhập & Khóa`<br>+ `Độ phức tạp mật khẩu`<br>+ `Giới hạn dung lượng`<br>+ `Vận hành hệ thống`<br>+ `Ký số`<br>- Lọc các bản ghi có `Nhóm tham số` bằng đúng giá trị đã chọn. |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã tham số | String(50) | - | Theo bản ghi | Control UI: Label. |
| Tên tham số | String(255) | - | Theo bản ghi | Control UI: Label. |
| Nhóm tham số | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị tên nhóm, ví dụ `Vận hành hệ thống`, `Ký số`. |
| Giá trị tham số | String(500) | - | Theo bản ghi | Control UI: Label.<br>- Giá trị trống thì hiển thị `—`. Giá trị dài bị cắt bớt kèm dấu `…`. |
| Trạng thái | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Hoạt động`: nhãn màu xanh lá.<br>- `Không hoạt động`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.28.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH28 - Popup Thêm mới / Sửa cấu hình các tham số khác của hệ thống](#cauhinh-mh28) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH28. |
| 6 | Sửa | Icon button | Hệ thống mở [MH28 - Popup Thêm mới / Sửa cấu hình các tham số khác của hệ thống](#cauhinh-mh28) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. Ô `Mã tham số` bị Disabled. |
| 7 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Tên tham số` của dòng. |

<a id="cauhinh-mh28"></a>

##### 4.3.1.6.29. MH28 - Popup Thêm mới / Sửa cấu hình các tham số khác của hệ thống

###### 4.3.1.6.29.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH27 - Màn hình Danh sách cấu hình các tham số khác của hệ thống](#cauhinh-mh27). Ảnh dưới là popup ở chế độ thêm mới.

![MH28 - Popup Thêm mới / Sửa cấu hình các tham số khác của hệ thống](images/CAUHINH_MH28_Popup_Tham_so_he_thong.png)

###### 4.3.1.6.29.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Cấu hình các tham số khác của hệ thống` khi thêm mới, `Sửa: Cấu hình các tham số khác của hệ thống` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Mã tham số | String(50) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập mã duy nhất trong hạng mục, tối đa 50 ký tự. Hệ thống bỏ khoảng trắng hai đầu trước khi lưu.<br>- Disabled khi Sửa. |
| Tên tham số | String(255) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Tối đa 255 ký tự.<br>- Với tham số hệ thống có sẵn, chỉ sửa được `Tên tham số`, `Giá trị tham số`, `Trạng thái` và `Mô tả`. |
| Nhóm tham số | Enum(String(50)) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm:<br>+ `Đăng nhập & Khóa`<br>+ `Độ phức tạp mật khẩu`<br>+ `Giới hạn dung lượng`<br>+ `Vận hành hệ thống`<br>+ `Ký số`<br>- Disabled khi Sửa tham số hệ thống có sẵn. |
| Giá trị tham số | String(500) | Tùy điều kiện | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Input text.<br>- Nhập giá trị của tham số, tối đa 500 ký tự.<br>- Bắt buộc khi: Thêm mới, hoặc Sửa tham số không phải tham số hệ thống có sẵn. Tham số hệ thống có sẵn được để trống giá trị.<br>- Hệ thống không kiểm tra kiểu giá trị theo từng tham số. |
| Trạng thái | Boolean | Không | Tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Hoạt động`.<br>- Tích thì bản ghi ở trạng thái `Hoạt động`, bỏ tích thì bản ghi ở trạng thái `Không hoạt động`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.29.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Trùng dữ liệu:** Khi thêm mới, `Mã tham số` đã có ở một bản ghi chưa bị xóa của cùng hạng mục. Riêng hạng mục này, mã cũng không được trùng mã của tham số kỹ thuật đang hiển thị trên lưới. Hệ thống hiển thị [MSG-ERR-APP-034] dạng Inline dưới ô `Mã tham số`, trong đó `{0}` là mã vừa nhập. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Hiển thị [MSG-SUC-APP-008] dạng Toast, đóng popup và tải lại lưới tại MH27. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

*Ghi chú cho UC561 - Tham số hệ thống có sẵn và dòng tham số Ký số*

Lưới MH27 gộp hai nguồn: bản ghi do người dùng thêm tại hạng mục này và các tham số kỹ thuật của hệ thống. Tham số kỹ thuật luôn thuộc nhóm `Vận hành hệ thống`. Khi lọc `Nhóm tham số` khác `Vận hành hệ thống`, lưới không hiển thị tham số kỹ thuật. Trên Dev ngày 10/11/2026, lưới có 21 tham số sau:

| STT | Mã tham số | Tên tham số | Nhóm tham số | Giá trị trên Dev |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `SIGN_USB_ACCOUNTS` | Ký số: tài khoản ký bằng USB Token thật | `Ký số` | — |
| 2 | `FEE_AGENCY_PARENT` | Cơ quan chủ quản in trên biên lai | `Vận hành hệ thống` | `Bộ Tư pháp` |
| 3 | `FEE_AGENCY_NAME` | Cơ quan thu phí | `Vận hành hệ thống` | `Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước` |
| 4 | `FEE_AGENCY_TAX_CODE` | Mã số thuế cơ quan thu phí | `Vận hành hệ thống` | — |
| 5 | `DOSSIER_DUE_WORKING_DAYS` | Số ngày làm việc cộng thêm cho ngày hẹn trả | `Vận hành hệ thống` | `0` |
| 6 | `DOSSIER_DUE_CUTOFF_HOUR` | Giờ chốt nhận hồ sơ trong ngày | `Vận hành hệ thống` | `15` |
| 7 | `SESSION_IDLE_MINUTES` | Thời gian chờ phiên làm việc (phút) | `Vận hành hệ thống` | `30` (không dùng làm căn cứ, xem quy tắc 10) |
| 8 | `API_READ_SECONDS` | Thời gian chờ gọi API ngoài (giây) | `Vận hành hệ thống` | `30` |
| 9 | `LOGIN_MAX_ATTEMPTS` | Số lần đăng nhập sai tối đa | `Vận hành hệ thống` | `5` |
| 10 | `LOGIN_LOCK_MINUTES` | Thời gian khóa sau khi sai (phút) | `Vận hành hệ thống` | `15` |
| 11 | `PASSWORD_MIN_LENGTH` | Độ dài mật khẩu tối thiểu | `Vận hành hệ thống` | `8` |
| 12 | `SEARCH_MIN_KEYWORD` | Số ký tự tối thiểu khi tra cứu | `Vận hành hệ thống` | `3` |
| 13 | `MFA_ENABLED` | Bật xác thực đa nhân tố | `Vận hành hệ thống` | `false` |
| 14 | `IP_WHITELIST_ENABLED` | Bật giới hạn dải IP truy cập quản trị | `Vận hành hệ thống` | `false` |
| 15 | `SUPPORT_EMAIL` | Email hỗ trợ | `Vận hành hệ thống` | — |
| 16 | `SUPPORT_HOTLINE` | Đường dây nóng | `Vận hành hệ thống` | — |
| 17 | `PORTAL_URL` | Địa chỉ Website khách hàng | `Vận hành hệ thống` | — |
| 18 | `ORG_ADDRESS` | Địa chỉ cơ quan | `Vận hành hệ thống` | — |
| 19 | `127.0.0.1/32` | Máy cục bộ | `Vận hành hệ thống` | `127.0.0.1/32` |
| 20 | `MFA_APPLY_TO` | Phạm vi áp dụng MFA | `Vận hành hệ thống` | `STAFF` |
| 21 | `UPLOAD_MAX_MB` | Dung lượng tệp tải lên tối đa (MB) | `Vận hành hệ thống` | `50` |

- Trừ dòng `127.0.0.1/32`, mọi tham số trong bảng là tham số hệ thống có sẵn. Các tham số này không xóa được, `Nhóm tham số` bị Disabled khi sửa và `Giá trị tham số` được để trống. Dòng `127.0.0.1/32` là tham số kỹ thuật thuộc nhóm IP của hệ thống, xóa được.
- Với tham số kỹ thuật, chỉ sửa được `Tên tham số`, `Giá trị tham số`, `Mô tả` và `Trạng thái`.
- Popup Sửa của dòng `SIGN_USB_ACCOUNTS` hiển thị thêm một đoạn hướng dẫn dưới hai ô đầu: `Giá trị là tên đăng nhập của cán bộ ký bằng USB Token thật, cách nhau bởi dấu phẩy (ví dụ: nguyenvana, tranthib). Mọi tài khoản ngoài danh sách ký giả lập: văn bản đóng khung MÔ PHỎNG, chữ ký không có giá trị pháp lý. Để trống thì mọi tài khoản ký giả lập.`. Khi máy chủ đã tắt chế độ ký giả lập, popup hiển thị thêm khối Alert loại cảnh báo `Đã khóa ở máy chủ (SIGNATURE_ALLOW_BYPASS tắt): mọi tài khoản ký bằng USB Token thật, danh sách này không có tác dụng.`. Khi lưu, Hệ thống tách giá trị theo dấu phẩy, bỏ khoảng trắng, bỏ tên trống và tên trùng, rồi lưu lại dạng `tên1, tên2`. Hệ thống ghi nhật ký kèm danh sách trước và sau khi sửa.

![MH28 - Popup Sửa tham số Ký số](images/CAUHINH_MH28_Popup_Sua_tham_so_Ky_so.png)

<a id="cauhinh-mh29"></a>

##### 4.3.1.6.30. MH29 - Màn hình Danh sách thiết lập cơ chế bảo mật đa nhân tố (MFA)

###### 4.3.1.6.30.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` hoặc click dòng `UC562` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH29 - Màn hình Danh sách thiết lập cơ chế bảo mật đa nhân tố (MFA)](images/CAUHINH_MH29_DS_MFA.png)

###### 4.3.1.6.30.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình` kèm biểu tượng mũi tên trái.<br>- Tiêu đề `Thiết lập cơ chế bảo mật đa nhân tố (MFA)`, dòng mô tả bên dưới `Phương thức xác thực hai lớp theo Nhóm người dùng`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Không hiển thị tiêu đề khối khi mở. Mặc định mở rộng.<br>- Góc phải khối có nút `Thu gọn`. Khi thu gọn, khối hiển thị nhãn `Bộ lọc tìm kiếm` bên trái và nút `Mở rộng` bên phải. Giá trị lọc đã nhập được giữ nguyên. |
| Từ khóa tìm kiếm | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã chính sách / Nhóm đối tượng áp dụng`.<br>- Có nút xóa nhanh nội dung ở cuối ô.<br>- Tìm gần đúng theo Mã nhóm, Tên nhóm đối tượng áp dụng hoặc Mô tả, không phân biệt chữ hoa và chữ thường, bỏ khoảng trắng hai đầu. |
| Trạng thái | Boolean | Không | `Tất cả` | Control UI: Combobox.<br>- Placeholder: `-- Tất cả --`. Có nút xóa nhanh lựa chọn.<br>- Gồm:<br>+ `Kích hoạt`<br>+ `Chưa kích hoạt` |
| Xóa bộ lọc | - | - | - | Control UI: Button.<br>- Đặt ở góc phải dưới khối điều kiện tìm kiếm. |
| Tìm kiếm | - | - | - | Control UI: Button.<br>- Đặt cạnh nút `Xóa bộ lọc`. |
| **III. Danh sách bản ghi cấu hình** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách bản ghi cấu hình`. Nút `Thêm mới` đặt ở góc phải, ngang với tiêu đề lưới.<br>- Sắp xếp mặc định theo thời điểm tạo, bản ghi tạo sau ở trên.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang. Chân lưới hiển thị `Hiển thị a - b của n bản ghi`.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- Cột `Thao tác` cố định cạnh phải khi cuộn ngang. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Nhóm đối tượng áp dụng | String(255) | - | Theo bản ghi | Control UI: Label.<br>- Tên Nhóm người dùng được chọn. |
| Phương thức xác thực MFA | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Hiển thị `Email OTP` hoặc `Authenticator App (Google/Microsoft Authenticator)`. |
| Trạng thái kích hoạt | Boolean | - | Theo bản ghi | Control UI: Badge.<br>- `Kích hoạt`: nhãn màu xanh lá.<br>- `Chưa kích hoạt`: nhãn màu xám. |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Gồm theo thứ tự: `Sửa`, `Xóa`. Rê chuột lên icon thì hiển thị tooltip là tên thao tác. |

###### 4.3.1.6.30.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống đóng màn hình hạng mục và hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Thu gọn / Mở rộng | Button | Hệ thống thu gọn hoặc mở rộng khối điều kiện tìm kiếm. Giá trị lọc đã nhập được giữ nguyên. |
| 3 | Tìm kiếm | Button | Hệ thống tìm các bản ghi của hạng mục thỏa mãn đồng thời mọi điều kiện đã nhập.<br>- **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. Chân lưới hiển thị `Hiển thị 0 - 0 của 0 bản ghi`.<br>- **TH Hợp lệ**: Lưới hiển thị các bản ghi tìm được, bắt đầu từ trang 1. |
| 4 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện tìm kiếm về giá trị mặc định (từ khóa trống, các ô chọn `Tất cả`) và tải lại danh sách. |
| 5 | Thêm mới | Button | Hệ thống mở [MH30 - Popup Thêm mới / Sửa thiết lập cơ chế bảo mật đa nhân tố (MFA)](#cauhinh-mh30) ở chế độ thêm mới, các trường nhận giá trị mặc định theo bảng mô tả của MH30. |
| 6 | Sửa | Icon button | Hệ thống mở [MH30 - Popup Thêm mới / Sửa thiết lập cơ chế bảo mật đa nhân tố (MFA)](#cauhinh-mh30) ở chế độ sửa, điền sẵn dữ liệu của bản ghi. |
| 7 | Xóa | Icon button | - **TH1 - Bản ghi hệ thống:** Bản ghi do hệ thống khởi tạo sẵn. Icon `Xóa` bị Disabled, tooltip `Tham số cốt lõi của hệ thống, không xóa được`.<br>- **TH Hợp lệ:** Hệ thống mở [MH02 - Popup Xác nhận xóa bản ghi cấu hình](#cauhinh-mh02), trong đó tên bản ghi là giá trị ô `Nhóm đối tượng áp dụng` của dòng. |

<a id="cauhinh-mh30"></a>

##### 4.3.1.6.31. MH30 - Popup Thêm mới / Sửa thiết lập cơ chế bảo mật đa nhân tố (MFA)

###### 4.3.1.6.31.1. Màn hình

Popup mở khi người dùng click `Thêm mới` hoặc icon `Sửa` tại [MH29 - Màn hình Danh sách thiết lập cơ chế bảo mật đa nhân tố (MFA)](#cauhinh-mh29). Ảnh dưới là popup ở chế độ thêm mới.

![MH30 - Popup Thêm mới / Sửa thiết lập cơ chế bảo mật đa nhân tố (MFA)](images/CAUHINH_MH30_Popup_MFA.png)

###### 4.3.1.6.31.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Thêm mới: Thiết lập cơ chế bảo mật đa nhân tố (MFA)` khi thêm mới, `Sửa: Thiết lập cơ chế bảo mật đa nhân tố (MFA)` khi sửa. Góc phải tiêu đề có nút đóng `×`.<br>- Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Nhóm đối tượng áp dụng | Enum(String(50)) | Có | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox có tìm kiếm.<br>- Nguồn dữ liệu: Nhóm người dùng đã có mã nhóm, tối đa 500 nhóm. Mỗi lựa chọn hiển thị tên nhóm.<br>- Gõ chữ để lọc theo tên nhóm.<br>- Hệ thống lưu mã nhóm làm mã của bản ghi và tên nhóm làm tên của bản ghi.<br>- Disabled khi Sửa. |
| Phương thức xác thực MFA | Enum(String(50)) | Có | `Email OTP` (Thêm mới), Theo bản ghi (Sửa) | Control UI: Combobox.<br>- Gồm:<br>+ `Email OTP`<br>+ `Authenticator App (Google/Microsoft Authenticator)` |
| Trạng thái kích hoạt | Boolean | Không | Không tích (Thêm mới), Theo bản ghi (Sửa) | Control UI: Checkbox.<br>- Nhãn cạnh ô là `Kích hoạt`.<br>- Tích thì bản ghi ở trạng thái `Kích hoạt`, bỏ tích thì bản ghi ở trạng thái `Chưa kích hoạt`. |
| Mô tả | Text(500) | Không | Trống (Thêm mới), Theo bản ghi (Sửa) | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 02 dòng, tối đa 500 ký tự. |
| Hủy | - | - | - | Control UI: Button.<br>- Chân popup, bên trái nút `Lưu`. |
| Lưu | - | - | - | Control UI: Button.<br>- Chân popup, nút chính màu xanh. |

###### 4.3.1.6.31.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** Hệ thống viền đỏ các ô bắt buộc còn trống, hiển thị [MSG-ERR-VAL-001] dạng Inline dưới từng ô, cuộn tới và đặt con trỏ vào ô lỗi đầu tiên. Không lưu.<br>- **TH2 - Nhóm người dùng không còn tồn tại:** Nhóm đã chọn bị xóa trước khi lưu. Hệ thống hiển thị [MSG-ERR-APP-021] dạng Toast. Không lưu.<br>- **TH3 - Trùng dữ liệu:** Khi thêm mới, nhóm đã chọn đã có cấu hình MFA chưa bị xóa. Hệ thống hiển thị [MSG-ERR-APP-770] dạng Inline dưới ô `Nhóm đối tượng áp dụng`. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Lưu bản ghi với các giá trị đã nhập.<br>+ Ghi nhật ký hệ thống gồm thao tác thêm hoặc sửa, mã và tên bản ghi.<br>+ Sau khi lưu, đồng bộ cơ chế MFA của các thành viên trong nhóm theo quy tắc 8.<br>+ Hiển thị [MSG-SUC-APP-769] dạng Toast, đóng popup và tải lại lưới tại MH29. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
| 3 | Đóng popup | Icon button | Người dùng click `×` ở góc phải tiêu đề. Hệ thống đóng popup như nút `Hủy`. |

<a id="cauhinh-mh31"></a>

##### 4.3.1.6.32. MH31 - Màn hình Danh sách thông báo hệ thống

###### 4.3.1.6.32.1. Màn hình

Màn hình mở khi người dùng click `Quản lý` ở hạng mục `MSG` tại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01).

![MH31 - Màn hình Danh sách thông báo hệ thống](images/CAUHINH_MH31_DS_Thong_bao_he_thong.png)

###### 4.3.1.6.32.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **I. Phần đầu màn hình** | - | - | - | Control UI: Page Header.<br>- Phía trên tiêu đề có liên kết `Quay lại danh mục cấu hình`.<br>- Tiêu đề `Thông báo hệ thống (MessageList)`, dòng mô tả `Nội dung thông báo hiển thị cho người dùng: lỗi, cảnh báo, thành công, xác nhận, thông tin`. |
| **II. Khối điều kiện tìm kiếm** | - | - | - | Control UI: Accordion.<br>- Như khối điều kiện tìm kiếm của MH03. |
| Mã thông báo | String(50) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Mã thông báo`.<br>- Tìm gần đúng theo mã, không phân biệt chữ hoa và chữ thường. |
| Loại thông báo | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>- Placeholder: `-- Tất cả --`.<br>- Gồm:<br>+ `Lỗi`<br>+ `Cảnh báo`<br>+ `Thành công`<br>+ `Xác nhận`<br>+ `Thông tin` |
| Nội dung | String(255) | Không | Trống | Control UI: Input text.<br>- Placeholder: `Nội dung`.<br>- Tìm gần đúng trong nội dung tiếng Việt hoặc tiếng Anh, không phân biệt chữ hoa và chữ thường. |
| Xóa bộ lọc | - | - | - | Control UI: Button. |
| Tìm kiếm | - | - | - | Control UI: Button. |
| **III. Danh sách thông báo** | - | - | 20 dòng/trang | Control UI: Data grid.<br>- Tiêu đề lưới `Danh sách thông báo`. Lưới không có nút `Thêm mới`.<br>- Sắp xếp mặc định theo Mã thông báo tăng dần.<br>- Phân trang theo quy chuẩn chung: mặc định 20 dòng/trang, cho chọn 10, 20, 50 hoặc 100 dòng/trang.<br>- Không có dữ liệu: lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001]. |
| STT | Integer(10) | - | Hệ thống tự sinh | Control UI: Label. |
| Mã thông báo | String(50) | - | Theo bản ghi | Control UI: Label.<br>- Ví dụ `MSG-SUC-APP-760`. |
| Loại thông báo | Enum(String(50)) | - | Theo bản ghi | Control UI: Badge.<br>- Gồm `Lỗi`, `Cảnh báo`, `Thành công`, `Xác nhận`, `Thông tin`. |
| Nội dung tiếng Việt | Text(2000) | - | Theo bản ghi | Control UI: Label. |
| Nội dung tiếng Anh | Text(2000) | - | Theo bản ghi | Control UI: Label.<br>- Không có thì hiển thị `—`. |
| Cách hiển thị | Enum(String(50)) | - | Theo bản ghi | Control UI: Label.<br>- Gồm `Thông báo nổi` (Toast), `Dưới ô nhập` (Inline), `Cửa sổ` (Popup). |
| Thao tác | - | - | - | Control UI: Icon button.<br>- Chỉ có icon `Sửa`. Thông báo không xóa được. |

###### 4.3.1.6.32.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Quay lại danh mục cấu hình | Link | Hệ thống hiển thị lại [MH01 - Màn hình Danh mục cấu hình](#cauhinh-mh01). |
| 2 | Tìm kiếm | Button | - **TH Không có dữ liệu trả về**: Lưới hiển thị duy nhất 01 dòng căn giữa, in nghiêng, nội dung [MSG-INF-SYS-001].<br>- **TH Hợp lệ**: Lưới hiển thị các thông báo thỏa mãn đồng thời mọi điều kiện, bắt đầu từ trang 1. |
| 3 | Xóa bộ lọc | Button | Hệ thống đưa các ô điều kiện về giá trị mặc định và tải lại danh sách. |
| 4 | Sửa | Icon button | Hệ thống mở [MH32 - Popup Sửa thông báo](#cauhinh-mh32) với dữ liệu của thông báo. |

<a id="cauhinh-mh32"></a>

##### 4.3.1.6.33. MH32 - Popup Sửa thông báo

###### 4.3.1.6.33.1. Màn hình

Popup mở khi người dùng click icon `Sửa` tại [MH31 - Màn hình Danh sách thông báo hệ thống](#cauhinh-mh31).

![MH32 - Popup Sửa thông báo](images/CAUHINH_MH32_Popup_Sua_thong_bao.png)

###### 4.3.1.6.33.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| **Popup** | - | - | - | Control UI: Popup.<br>- Tiêu đề `Sửa thông báo`. Các trường xếp hai cột. Chân popup có nút `Hủy` và `Lưu`. |
| Mã thông báo | String(50) | - | Theo bản ghi | Control UI: Input text.<br>- Luôn Disabled. |
| Loại thông báo | Enum(String(50)) | - | Theo bản ghi | Control UI: Input text.<br>- Luôn Disabled. Hiển thị tên loại. |
| Cách hiển thị | Enum(String(50)) | - | Theo bản ghi | Control UI: Input text.<br>- Luôn Disabled. Hiển thị `Thông báo nổi`, `Dưới ô nhập` hoặc `Cửa sổ`. |
| Nội dung tiếng Việt | Text(2000) | Có | Theo bản ghi | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 04 dòng, tối đa 2.000 ký tự. Nội dung chỉ có khoảng trắng được coi là bỏ trống.<br>- Dưới ô có dòng hướng dẫn: `Tham số cần giữ nguyên: [danh sách tham số]` khi câu có tham số dạng `{0}`, `{1}`. Câu không có tham số thì dòng hướng dẫn là `Câu này không có tham số.`. |
| Nội dung tiếng Anh | Text(2000) | Không | Theo bản ghi | Control UI: Textarea.<br>- Chiếm cả hai cột, hiển thị 04 dòng, tối đa 2.000 ký tự. |
| Hủy | - | - | - | Control UI: Button. |
| Lưu | - | - | - | Control UI: Button. |

###### 4.3.1.6.33.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Lưu | Button | Hệ thống kiểm tra dữ liệu trên popup:<br>- **TH1 - Bỏ trống trường bắt buộc:** `Nội dung tiếng Việt` trống hoặc chỉ có khoảng trắng. Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô và đặt con trỏ vào ô. Không lưu.<br>- **TH2 - Sai tham số:** Tập tham số `{0}`, `{1}`… của nội dung mới khác tập tham số của bản gốc. Bản tiếng Việt so với bản tiếng Việt cũ. Bản tiếng Anh so với bản tiếng Anh cũ, chưa có bản tiếng Anh cũ thì so với bản tiếng Việt cũ. Hệ thống hiển thị [MSG-ERR-APP-3711] dạng Inline dưới ô bị sai, trong đó `{0}` là danh sách tham số cần giữ hoặc `không có tham số nào`. Không lưu.<br>- **TH3 - Thông báo không còn tồn tại:** Hệ thống hiển thị [MSG-ERR-APP-3710] dạng Toast. Không lưu.<br>- **TH Hợp lệ:** Hệ thống thực hiện:<br>+ Bỏ khoảng trắng hai đầu và lưu hai nội dung. Nội dung tiếng Anh trống thì lưu là không có.<br>+ Ghi nhật ký hệ thống kèm mã thông báo.<br>+ Xóa bộ nhớ đệm thông báo và nạp lại danh sách thông báo cho trình duyệt, để câu mới hiển thị ngay.<br>+ Hiển thị [MSG-SUC-SYS-002] dạng Toast, đóng popup và tải lại lưới tại MH31. |
| 2 | Hủy | Button | Hệ thống đóng popup, không lưu thay đổi. |
