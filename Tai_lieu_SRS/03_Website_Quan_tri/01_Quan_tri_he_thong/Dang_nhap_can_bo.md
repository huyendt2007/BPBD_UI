#### 4.3.1.8. Đăng nhập tài khoản cán bộ

##### 4.3.1.8.1. Mục đích
\- Cho phép cán bộ thuộc các đơn vị của Bộ Tư pháp, các Trung tâm đăng ký và các cơ quan có thẩm quyền liên quan thực hiện đăng nhập vào Website Quản trị để thực hiện công tác chuyên môn.
\- Đảm bảo quy định bảo mật mật khẩu, yêu cầu bắt buộc đổi mật khẩu khởi tạo đối với cán bộ đăng nhập lần đầu tiên vào hệ thống hoặc mật khẩu đã hết hạn định kỳ.
\- Cho phép cán bộ tự khôi phục mật khẩu khi quên bằng Email đã đăng ký, nhận mật khẩu tạm thời tự động.

*a. Phân quyền*
\- Mọi tài khoản cán bộ ở trạng thái `Đang hoạt động`; chức năng không cần phân quyền chức năng riêng, theo [Chức năng không cần phân quyền chức năng - Phân quyền hệ thống Quản trị hệ thống - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/07_Phan_quyen_he_thong_QTHT.md#pqqt-khong-phan-quyen).

*b. Điều kiện thực hiện*
\- Hệ thống hoạt động bình thường.
\- Tài khoản cán bộ đã được khởi tạo tại [MH02 - Popup Thêm mới / Sửa tài khoản cán bộ - Quản lý tài khoản cán bộ - Quản trị hệ thống (Website Quản trị)](Quan_ly_tai_khoan_can_bo.md#tkcb-mh02) hoặc nhận từ Excel, có Tên đăng nhập và mật khẩu khởi tạo.
\- Đối với chức năng Quên mật khẩu: Tài khoản cán bộ đã được liên kết với một địa chỉ Email hợp lệ trong CSDL.

---

##### 4.3.1.8.2. MH01 - Màn hình Đăng nhập cán bộ

###### 4.3.1.8.2.1. Màn hình
![Màn hình Đăng nhập cán bộ](images/UCPS001_Login_Captcha.png)

###### 4.3.1.8.2.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Tên đăng nhập | String(255) | Có | Trống | Control UI: Ô nhập văn bản (Input text).<br>- Nhập Tên đăng nhập (Username) hoặc Email của cán bộ được cấp. |
| Mật khẩu | String(20) | Có | Trống | Control UI: Ô nhập mật khẩu (Password).<br>- Có biểu tượng con mắt để ẩn/hiện ký tự đã nhập. |
| Ảnh mã xác nhận | - | - | Hệ thống sinh mã mới | Control UI: Image.<br>- Nằm dưới nhãn `Mã xác nhận`, phía trên ô nhập Mã xác nhận.<br>- Hiển thị chuỗi ký tự do Hệ thống sinh, các ký tự bị làm méo và có đường kẻ, chấm nhiễu.<br>- Mỗi lần mở màn hình Đăng nhập, Hệ thống hiển thị một ảnh mã mới.<br>- Bên phải ảnh có Icon button làm mới (biểu tượng hai mũi tên xoay vòng), tooltip `Đổi mã khác`. |
| Mã xác nhận | String(10) | Có | Trống | Control UI: Input text.<br>- Placeholder: `Nhập mã trong ảnh...`.<br>- Nằm ngay dưới ảnh mã xác nhận.<br>- Nhập chuỗi ký tự hiển thị trong ảnh mã xác nhận, tối đa 10 ký tự.<br>- Khi người dùng gõ chữ thường, Hệ thống tự chuyển sang chữ hoa.<br>- Hệ thống tự bỏ dấu cách ở đầu và cuối chuỗi trước khi gửi kiểm tra. |
| Ghi nhớ đăng nhập | Boolean | Không | Uncheck | Control UI: Hộp kiểm (Checkbox).<br>- Cho phép lựa chọn ghi nhớ phiên đăng nhập (30 ngày) trên trình duyệt hiện tại. |

###### 4.3.1.8.2.3. Chức năng trên màn hình
<table>
  <thead>
    <tr>
      <th style="text-align: center; width: 60px;">STT</th>
      <th style="text-align: left; width: 240px;">Tên chức năng</th>
      <th style="text-align: center; width: 110px;">Định dạng</th>
      <th style="text-align: left;">Mô tả</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="text-align: center; vertical-align: middle;">1</td>
      <td style="vertical-align: middle;">Tích/Bỏ tích "Ghi nhớ đăng nhập"</td>
      <td style="text-align: center; vertical-align: middle;">Checkbox</td>
      <td>Người dùng click chọn hoặc bỏ chọn hộp kiểm để thiết lập thời hạn phiên làm việc:<br>- <b>Tích chọn (Check)</b>: Kích hoạt cơ chế ghi nhớ phiên. Khi cán bộ đăng nhập thành công, hệ thống tạo mã Token an toàn (RememberMe Token) và ghi vào cookie bảo mật trên trình duyệt với thời hạn hiệu lực là 30 ngày.<br>- <b>Bỏ tích (Uncheck)</b>: Hủy cơ chế ghi nhớ phiên. Phiên đăng nhập chỉ có hiệu lực theo thời gian chờ phiên thông thường (Session Timeout mặc định 15 phút cấu hình tại <a href="Cau_hinh.md#cauhinh-mh09">UC553</a>).</td>
    </tr>
    <tr>
      <td rowspan="9" style="text-align: center; vertical-align: middle; font-weight: bold;">2</td>
      <td rowspan="9" style="vertical-align: middle; font-weight: bold;">Đăng nhập</td>
      <td rowspan="9" style="text-align: center; vertical-align: middle;">Button</td>
      <td><b>TH1 (Bỏ trống trường bắt buộc)</b>: Khi bỏ trống một hoặc nhiều trường Tên đăng nhập, Mật khẩu, Mã xác nhận, vi phạm quy tắc <b>[BR-VAL-001]</b>. Hệ thống highlight viền đỏ từng ô trống, hiển thị cảnh báo lỗi <b>[MSG-ERR-VAL-001]</b> dưới từng ô trống và tự động focus con trỏ vào ô trống đầu tiên theo thứ tự trên màn hình. Không thực hiện đăng nhập.</td>
    </tr>
    <tr>
      <td><b>TH2 (Dữ liệu không hợp lệ)</b>: Dữ liệu vượt quá độ dài quy định (Tên đăng nhập > 255 ký tự, Mật khẩu > 20 ký tự): Hiển thị cảnh báo lỗi <b>[MSG-ERR-UC001-008]</b> tại trường tương ứng. Không thực hiện đăng nhập.</td>
    </tr>
    <tr>
      <td><b>TH3 (Sai thông tin đăng nhập)</b>: Nếu Tên đăng nhập hoặc Mật khẩu không chính xác, tăng số lần nhập sai liên tiếp thêm 1 và hiển thị thông báo lỗi <b>[MSG-ERR-UC001-007]</b>. Nếu số lần nhập sai liên tiếp vượt quá giới hạn tối đa cấu hình tại <b>[Cấu hình các tham số khác của hệ thống - BR-SEC-050 / UC561]</b> (mặc định là 5 lần), hệ thống tạm khóa quyền đăng nhập của tài khoản trong thời gian cấu hình (mặc định là 15 phút) và hiển thị thông báo lỗi <b>[MSG-ERR-SEC-001]</b>. Việc tạm khóa này không làm thay đổi trạng thái hoạt động chính của hồ sơ tài khoản.</td>
    </tr>
    <tr>
      <td><b>TH4 (Tài khoản Bị khóa hoặc Đóng)</b>: Nếu tài khoản cán bộ đang ở trạng thái <code>Bị khóa</code> hoặc <code>Đóng</code>, hệ thống từ chối đăng nhập và hiển thị thông báo lỗi <b>[MSG-ERR-UC001-006]</b>.</td>
    </tr>
    <tr>
      <td><b>TH5 (Đổi mật khẩu lần đầu)</b>: Nếu tài khoản hợp lệ nhưng cờ bắt buộc đổi mật khẩu lần đầu đang bật (<code>ForcePasswordChange</code> = true), hệ thống chuyển hướng cán bộ sang màn hình <a href="#43183-mh02---màn-hình-đổi-mật-khẩu-lần-đầu--mật-khẩu-hết-hạn">MH02 - Màn hình Đổi mật khẩu lần đầu / Mật khẩu hết hạn</a>.</td>
    </tr>
    <tr>
      <td><b>TH6 (Mật khẩu hết hạn)</b>: Nếu khoảng thời gian từ lần đổi mật khẩu gần nhất vượt quá thời hạn hiệu lực cấu hình tại <b>[Cấu hình thời hạn mật khẩu của hệ thống - BR-SEC-052 / UC561]</b> (mặc định là 90 ngày), hệ thống chuyển hướng sang <a href="#43183-mh02---màn-hình-đổi-mật-khẩu-lần-đầu--mật-khẩu-hết-hạn">MH02</a> kèm thông báo yêu cầu cập nhật mật khẩu đã hết hạn.</td>
    </tr>
    <tr>
      <td><b>TH7 (Xác thực MFA)</b>: Nếu nhóm tài khoản cán bộ được kích hoạt cơ chế xác thực đa nhân tố tại <b>[Cấu hình bảo mật đa nhân tố - MFA / UC562]</b>, hệ thống sinh mã OTP ngẫu nhiên gửi qua Email đăng ký và chuyển hướng sang màn hình nhập mã xác thực OTP.</td>
    </tr>
    <tr>
      <td><b>TH8 (Sai mã xác nhận)</b>: Nếu Mã xác nhận nhập vào không khớp với chuỗi ký tự trong ảnh mã xác nhận, Hệ thống hiển thị thông báo lỗi "Mã xác nhận không đúng. Vui lòng nhập mã mới." Không thực hiện đăng nhập.</td>
    </tr>
    <tr>
      <td><b>TH Hợp lệ (Đăng nhập thành công)</b>: Reset số lần nhập sai về 0, khởi tạo phiên làm việc (Session) với thời gian timeout cấu hình tại <a href="Cau_hinh.md#cauhinh-mh09">UC553</a> (mặc định 15 phút), ghi nhận nhật ký đăng nhập (Audit Log) gồm Tên tài khoản, Địa chỉ IP, Thời gian đăng nhập, và chuyển hướng cán bộ đến <a href="Trang_chu_Website_Quan_tri.md#tcqt-mh01">MH01 - Màn hình Trang chủ - Trang chủ Website Quản trị - Quản trị hệ thống (Website Quản trị)</a>.</td>
    </tr>
    <tr>
      <td rowspan="4" style="text-align: center; vertical-align: middle; font-weight: bold;">3</td>
      <td rowspan="4" style="vertical-align: middle; font-weight: bold;">Quên mật khẩu?</td>
      <td rowspan="4" style="text-align: center; vertical-align: middle;">Link</td>
      <td><b>TH1 (Chưa nhập Tên đăng nhập)</b>: Nếu ô "Tên đăng nhập" đang để trống, vi phạm <b>[BR-VAL-001]</b>. Hệ thống focus, highlight viền đỏ ô "Tên đăng nhập" và hiển thị thông báo lỗi <b>[MSG-ERR-VAL-001]</b> yêu cầu nhập Tên đăng nhập trước khi yêu cầu cấp lại mật khẩu. Không thực hiện gửi yêu cầu.</td>
    </tr>
    <tr>
      <td><b>TH2 (Tên đăng nhập không tồn tại)</b>: Nếu giá trị nhập không khớp với bất kỳ tài khoản cán bộ nào trên hệ thống, hệ thống hiển thị thông báo lỗi <b>[MSG-ERR-UC001-003]</b>.</td>
    </tr>
    <tr>
      <td><b>TH3 (Tài khoản Bị khóa hoặc Đóng)</b>: Nếu tài khoản cán bộ đang ở trạng thái <code>Bị khóa</code> hoặc <code>Đóng</code>, hệ thống từ chối cấp lại mật khẩu và hiển thị <b>[MSG-ERR-UC001-006]</b>.</td>
    </tr>
    <tr>
      <td><b>TH Hợp lệ</b>: Hệ thống tự động tạo mật khẩu tạm thời ngẫu nhiên mới đáp ứng quy chuẩn độ phức tạp <b>[BR-VAL-006]</b>; mã hóa băm một chiều (Hash + Salt) mật khẩu tạm thời trước khi cập nhật vào CSDL; kích hoạt cờ bắt buộc đổi mật khẩu ở lần đăng nhập tiếp theo (<code>ForcePasswordChange</code> = <code>True</code>); gửi email thông báo tài khoản kèm mật khẩu tạm thời mới đến địa chỉ Email đã liên kết với tài khoản cán bộ; ghi nhận nhật ký hệ thống (Audit Log); hiển thị thông báo thành công <b>[MSG-SUC-UC001-001]</b>; giữ nguyên tại màn hình MH01 (không chuyển trang) để cán bộ nhập mật khẩu tạm thời vừa nhận được và đăng nhập lại.</td>
    </tr>
    <tr>
      <td style="text-align: center; vertical-align: middle;">4</td>
      <td style="vertical-align: middle;">Đổi mã khác</td>
      <td style="text-align: center; vertical-align: middle;">Icon button</td>
      <td>Người dùng click icon làm mới bên phải ảnh mã xác nhận (tooltip <code>Đổi mã khác</code>):<br>- Hệ thống tải lại màn hình Đăng nhập và hiển thị ảnh mã xác nhận mới.<br>- Hệ thống đưa các trường Tên đăng nhập, Mật khẩu, Mã xác nhận và Ghi nhớ đăng nhập về giá trị mặc định. Người dùng nhập lại thông tin đăng nhập.</td>
    </tr>
  </tbody>
</table>

---

##### 4.3.1.8.3. MH02 - Màn hình Đổi mật khẩu lần đầu / Mật khẩu hết hạn

###### 4.3.1.8.3.1. Màn hình
![Màn hình Đổi mật khẩu lần đầu](images/UCPS001_ChangePassword.png)

###### 4.3.1.8.3.2. Mô tả thông tin trên màn hình
| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| Mật khẩu hiện tại | String(20) | Có | Trống | Control UI: Ô nhập mật khẩu hiện tại (mật khẩu khởi tạo hoặc mật khẩu tạm thời).<br>- Có biểu tượng con mắt để ẩn/hiện ký tự đã nhập. |
| Mật khẩu mới | String(20) | Có | Trống | Control UI: Ô nhập mật khẩu mới.<br>- Áp dụng quy tắc phức tạp mật khẩu <b>[BR-VAL-006]</b> theo cấu hình tại <a href="Cau_hinh.md#cauhinh-mh27">UC561</a> (mặc định: 8-20 ký tự, ít nhất một chữ hoa, một chữ thường, một số và một ký tự đặc biệt).<br>- Có biểu tượng con mắt để ẩn/hiện ký tự đã nhập. |
| Xác nhận mật khẩu mới | String(20) | Có | Trống | Control UI: Ô nhập lại mật khẩu mới để so khớp.<br>- Có biểu tượng con mắt để ẩn/hiện ký tự đã nhập. |

###### 4.3.1.8.3.3. Chức năng trên màn hình
<table>
  <thead>
    <tr>
      <th style="text-align: center; width: 60px;">STT</th>
      <th style="text-align: left; width: 240px;">Tên chức năng</th>
      <th style="text-align: center; width: 110px;">Định dạng</th>
      <th style="text-align: left;">Mô tả</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td rowspan="7" style="text-align: center; vertical-align: middle; font-weight: bold;">1</td>
      <td rowspan="7" style="vertical-align: middle; font-weight: bold;">Lưu mật khẩu</td>
      <td rowspan="7" style="text-align: center; vertical-align: middle;">Button</td>
      <td><b>TH1 (Bỏ trống trường bắt buộc)</b>: Vi phạm quy tắc <b>[BR-VAL-001]</b>, focus và highlight viền đỏ ô trống đầu tiên, hiển thị cảnh báo lỗi <b>[MSG-ERR-VAL-001]</b>.</td>
    </tr>
    <tr>
      <td><b>TH2 (Dữ liệu vượt quá độ dài hoặc ký tự không hợp lệ)</b>: Hiển thị cảnh báo lỗi <b>[MSG-ERR-UC001-008]</b> tại trường tương ứng.</td>
    </tr>
    <tr>
      <td><b>TH3 (Mật khẩu mới không đạt độ phức tạp)</b>: Vi phạm quy tắc độ phức tạp mật khẩu <b>[BR-VAL-006]</b> theo cấu hình tại <a href="Cau_hinh.md#cauhinh-mh27">UC561</a>, hiển thị thông báo lỗi <b>[MSG-ERR-VAL-006]</b>.</td>
    </tr>
    <tr>
      <td><b>TH4 (Xác nhận mật khẩu mới không khớp)</b>: Hiển thị thông báo lỗi <b>[MSG-ERR-VAL-011]</b> tại ô Xác nhận mật khẩu mới.</td>
    </tr>
    <tr>
      <td><b>TH5 (Mật khẩu mới trùng mật khẩu cũ)</b>: Mật khẩu mới trùng mật khẩu hiện tại, hiển thị thông báo lỗi <b>[MSG-ERR-VAL-010]</b>.</td>
    </tr>
    <tr>
      <td><b>TH6 (Mật khẩu hiện tại không chính xác)</b>: Nếu Mật khẩu hiện tại nhập vào không khớp với mật khẩu đang lưu trong hệ thống, hiển thị thông báo lỗi <b>[MSG-ERR-UC001-012]</b>.</td>
    </tr>
    <tr>
      <td><b>TH Hợp lệ (Lưu mật khẩu thành công)</b>: Hệ thống mã hóa băm mật khẩu mới (Hash + Salt) lưu CSDL, tắt cờ bắt buộc đổi mật khẩu (<code>ForcePasswordChange</code> = false), cập nhật ngày đổi mật khẩu gần nhất, ghi nhận nhật ký hệ thống (Audit Log), hiển thị thông báo thành công <b>[MSG-SUC-SYS-004]</b> và chuyển hướng cán bộ về <a href="Trang_chu_Website_Quan_tri.md#tcqt-mh01">MH01 - Màn hình Trang chủ - Trang chủ Website Quản trị - Quản trị hệ thống (Website Quản trị)</a>.</td>
    </tr>
    <tr>
      <td style="text-align: center; vertical-align: middle;">2</td>
      <td style="vertical-align: middle;">Hủy</td>
      <td style="text-align: center; vertical-align: middle;">Button</td>
      <td>Hủy phiên đăng nhập tạm thời và quay về <a href="#43182-mh01---màn-hình-đăng-nhập-cán-bộ">MH01 - Màn hình Đăng nhập cán bộ</a>.</td>
    </tr>
    <tr>
      <td style="text-align: center; vertical-align: middle;">3</td>
      <td style="vertical-align: middle;">Ẩn/hiện mật khẩu</td>
      <td style="text-align: center; vertical-align: middle;">Icon</td>
      <td>Khi click icon con mắt tại từng trường mật khẩu, hệ thống chuyển đổi hiển thị giữa che ký tự và hiện ký tự đã nhập. Thao tác này không làm thay đổi giá trị mật khẩu và không kích hoạt validate/lưu dữ liệu.</td>
    </tr>
  </tbody>
</table>
