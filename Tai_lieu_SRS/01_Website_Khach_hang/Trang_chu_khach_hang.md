### 4.1.23. UC017 - Trang chủ Website khách hàng

#### 4.1.23.1. Mục đích

\- Hiển thị các thông tin trang chủ theo nội dung được cấu hình trên Website quản trị

*a. Phân quyền*

\- Mọi người dùng truy cập Website khách hàng, không phân biệt đã đăng nhập hay khách vãng lai.

*b. Điều kiện thực hiện*

\- Hệ thống hoạt động bình thường; đã có ít nhất cấu hình mặc định cho Slider và Nội dung Trang chủ.

---

#### 4.1.23.2. UC017.MH01 - Màn hình Trang chủ

##### 4.1.23.2.1. Màn hình

![Trang chủ Website khách hàng](images/UC017_MH01_Trang_chu_khach_hang.png)

##### 4.1.23.2.2. Mô tả thông tin trên màn hình

- Đầu trang ở mọi màn hình của Website Khách hàng hiển thị tên hệ thống `HỆ THỐNG THÔNG TIN VỀ ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM VÀ BỒI THƯỜNG NHÀ NƯỚC`, ngay dưới dòng tên cơ quan quản lý.

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :---: | :--- | :--- |
| **Khối Banner Slider** | — | — | — | Băng ảnh quảng bá/thông báo hiển thị đầu Trang chủ, tự động luân phiên. |
| Ảnh Slide | File | Không | Theo cấu hình [UCPS016](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_cau_hinh_slider_trang_chu.md) | Chỉ đọc. Hiển thị tối đa 10 ảnh Slide đang ở trạng thái hiển thị, theo đúng thứ tự đã cấu hình. Nếu ảnh lỗi không tải được, hệ thống hiển thị nội dung thay thế theo Tên/Mô tả Slide đã cấu hình. |
| **Khối Nội dung giới thiệu Trang chủ** | — | — | — | Đoạn văn bản giới thiệu hệ thống và điều hướng nhanh, nội dung lấy theo cấu hình [UCPS016](../03_Website_Quan_tri/01_Quan_tri_he_thong/Quan_ly_cau_hinh_slider_trang_chu.md). |
| Đoạn giới thiệu chào mừng | Text(2000) | Không | Theo cấu hình Website quản trị | Chỉ đọc. Đoạn văn bản chào mừng hiển thị đầu tiên. |
| Khối Tra cứu | Text(1000) | Không | Theo cấu hình Website quản trị | Chỉ đọc. Gồm tiêu đề và nội dung giới thiệu chức năng Tra cứu, có liên kết "Tra cứu" điều hướng đến [MH01 - Màn hình Tra cứu thông tin](SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md). |
| Khối Đăng ký | Text(2000) | Không | Theo cấu hình Website quản trị | Chỉ đọc. Gồm tiêu đề `Đăng ký` và 03 đoạn nội dung:<br>- Đoạn 1 dành cho người dùng đã có Tài khoản đăng ký trực tuyến, có liên kết "Đăng nhập" điều hướng đến [UC001.MH01](Dang_nhap_khach_hang.md).<br>- Đoạn 2 dành cho người dùng chưa có Tài khoản đăng ký trực tuyến, có liên kết "Đăng ký" mở màn hình Đăng ký tài khoản mới để gửi yêu cầu cấp Tài khoản đăng ký trực tuyến, và liên kết "văn bản" mở popup tải tệp văn bản mẫu yêu cầu cấp Tài khoản đăng ký trực tuyến để gửi văn bản đến Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước.<br>- Đoạn 3 hướng dẫn trường hợp đăng ký, cung cấp thông tin không thông qua Tài khoản đăng ký trực tuyến: người dùng gửi Phiếu yêu cầu đăng ký, cung cấp thông tin đến một trong ba Trung tâm đăng ký giao dịch, tài sản của Cục để Trung tâm thực hiện. Đoạn này không có liên kết. |
| Khối Hỗ trợ | Text(1000) | Không | Theo cấu hình Website quản trị | Chỉ đọc. Gồm tiêu đề và nội dung giới thiệu, có liên kết "Nhóm hỗ trợ của chúng tôi" điều hướng đến Trang Hỗ trợ khách hàng. |
| Thông báo khẩn (Hotline) | String(500) | Không | Theo cấu hình Website quản trị | Chỉ đọc. Dòng chữ màu đỏ, nổi bật, hiển thị cuối màn hình. |

##### 4.1.23.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Chuyển Slide trước | Icon/Nút | Chuyển hiển thị về Slide liền trước; nếu đang ở Slide đầu tiên thì quay vòng về Slide cuối cùng. Đồng thời khởi động lại đếm giờ tự động chuyển Slide. |
| 2 | Chuyển Slide sau | Icon/Nút | Chuyển hiển thị sang Slide liền sau; nếu đang ở Slide cuối cùng thì quay vòng về Slide đầu tiên. Đồng thời khởi động lại đếm giờ tự động chuyển Slide. |
| 3 | Chọn Slide qua chỉ số (dot) | Icon/Nút | Chuyển thẳng tới Slide tương ứng với chỉ số được chọn. Đồng thời khởi động lại đếm giờ tự động chuyển Slide. |
| 4 | Tự động chuyển Slide | Tự động | Hệ thống tự động chuyển sang Slide kế tiếp sau mỗi khoảng thời gian cố định; đếm giờ được khởi động lại mỗi khi NSD thao tác thủ công tại chức năng 1, 2 hoặc 3. |
| 5 | Tra cứu | Link | Mở [MH01 - Màn hình Tra cứu thông tin](SRS_Tra%20cứu%20theo%20mã%20số%20CSDL.md). |
| 6 | Đăng nhập | Link | Mở [UC001.MH01 - Màn hình Đăng nhập khách hàng](Dang_nhap_khach_hang.md). |
| 7 | Đăng ký | Link | Mở màn hình Đăng ký tài khoản mới, nơi người dùng chưa có Tài khoản đăng ký trực tuyến gửi yêu cầu cấp tài khoản. |
| 8 | Xem văn bản mẫu | Link | Mở popup hiển thị hướng dẫn và cho phép tải tệp văn bản mẫu yêu cầu cấp Tài khoản đăng ký trực tuyến (định dạng `.docx`), phục vụ trường hợp Khách hàng lựa chọn gửi văn bản giấy thay vì tự đăng ký trực tuyến. |
| 9 | Nhóm hỗ trợ của chúng tôi | Link | Mở Trang Hỗ trợ khách hàng ([MH01 - Khung giao diện tổng thể & Module Switcher - Hỗ trợ khách hàng (Website Khách hàng)](Ho_tro_khach_hang.md#41222-uc_htkhmh01---khung-giao-dien-tong-the--module-switcher-che-do-da-dang-nhap)). |

---