# Quy tắc chung về Font chữ và Cỡ chữ — Website Quản trị

- Ngày lập: 18/12/2026. Cập nhật 18/12/2026: bỏ cỡ 18px, tiêu đề popup dùng 20px đậm 600; thêm mục Căn cứ tham chiếu.
- **Cập nhật 21/12/2026 — chuyển nền Ant Design v6:** theo góp ý dựng giao diện từ một hệ thiết kế có sẵn, bộ quy tắc lấy biến thiết kế mặc định của Ant Design, thư viện Dev dùng (`kg/ui-mau/NEN_ANT_DESIGN.md`). Thay đổi so với bản 18/12: số liệu thống kê 28px đậm 700 thành 24px đậm 400 (chỉ dùng cho số liệu); tiêu đề popup 20px thành 16px; chỉ còn 2 độ đậm 400 và 600 (nhãn trường, nút, tab, menu về 400; tiêu đề trang 700 về 600); ghi chú, lỗi dưới ô, tooltip, thời gian 12px thành 14px; 12px chỉ còn cho nhãn trạng thái, số đếm; bỏ cỡ 11px. Font vẫn là Inter. Các số liệu ở mục 2 đến mục 6 dưới đây là bản 18/12, giữ để đối chiếu; bản đang áp dụng là `kg/ui-mau/QUY_TAC_FONT_CHU.md`.
- **Cập nhật 25/12/2026 — đổi font Inter sang Arial** (`Arial, Helvetica, sans-serif`), bước hiện tại của thanh bước dùng chữ thường và phân biệt bằng màu. Các mục dưới còn ghi Inter là nội dung của bản 18/12 và 21/12.
- Trạng thái: **Đã duyệt ngày 18/12/2026**. Bản quy tắc chính thức để BA và skill dùng chung: [kg/ui-mau/QUY_TAC_FONT_CHU.md](../kg/ui-mau/QUY_TAC_FONT_CHU.md). Tệp này giữ hiện trạng, căn cứ tham chiếu và quy định kỹ thuật cho Dev.
- Đã áp dụng vào mockup 18/12/2026: 120 trang Website Quản trị nạp `UI_Mockup/Common/quy_tac_font_chu.css` và `quy_tac_font_chu.js`; skill `/tao-ui` (quy tắc 24), `/viet-srs` và hook `kg/tools/nhac_quy_tac_ui.py` đã có quy tắc. Cùng ngày mở rộng sang Website khách hàng: 28 trang nạp 2 tệp này (trừ 2 trang xem trước bản sao văn bản có chữ ký). Bước tiếp theo: log Jira cho Dev.
- Phạm vi: Website Quản trị, cả 3 phân hệ Bồi thường nhà nước, Biện pháp bảo đảm và Quản trị hệ thống; Website khách hàng (Biện pháp bảo đảm). Số liệu hiện trạng ở các mục dưới đo trên Website Quản trị; Website khách hàng trước khi áp dụng có 1.905 phần tử chữ, khoảng 2/3 dùng cỡ lẻ (13, 13.5, 12.5, 11.5px) và 365 phần tử còn font Arial.
- Trang xem mẫu trực quan: [De_xuat_Quy_tac_Font_chu_mau.html](De_xuat_Quy_tac_Font_chu_mau.html)

## 1. Hiện trạng

### 1.1. Mockup

- Mockup có 151 trang. 89 trang tự khai báo kiểu chữ riêng trong trang, không dùng tệp kiểu chung.
- Mã mockup đang dùng 38 giá trị cỡ chữ khác nhau, gồm cả số lẻ 12.5px, 13.5px, 11.5px, 10.5px.
- Đo trực tiếp trên 11 trang tiêu biểu, cùng một thành phần nhưng mỗi trang một cỡ:

| Thành phần | Cỡ chữ đang gặp (px) | Độ đậm đang gặp |
|---|---|---|
| Ô dữ liệu bảng | 12.5 · 13 · 13.5 | 400 |
| Tiêu đề cột bảng | 12 · 13 · 13.5 | 600 · 700 · 800 |
| Nhãn trường | 12 · 13 | 600 |
| Badge trạng thái | 10.5 · 11 · 11.5 · 12 · 13 | 500 · 600 · 800 |
| Nút | 12 · 13 · 13.33 · 13.5 · 14 | 500 · 600 · 700 |
| Phân trang | 12 · 12.5 · 13 · 13.33 | 400 · 500 · 600 |
| Tiêu đề khối | 14 · 15 · 16 | 600 · 700 |
| Tiêu đề popup | 15 · 16 | 600 · 700 |
| Tab | 13.5 | 600 · 800 |

- Cỡ 13.33px là cỡ mặc định của trình duyệt cho nút và ô chọn khi trang không khai báo kế thừa font.

### 1.2. Dev

- [Inference] Số đo dưới đây suy ra từ chiều cao chữ hoa trên 2 ảnh chụp Dev (màn Chi tiết Văn bản chỉ đạo, điều hành và Chi tiết Phối hợp thực hiện công tác BTNN). Ngày 18/12/2026 không truy cập được Dev để đo trực tiếp.
  - Nhãn trường, giá trị ô nhập, breadcrumb, nút, tiêu đề khối: khoảng 14px.
  - Tiêu đề trang: khoảng 20px.
  - Tên hệ thống trên header: khoảng 15 đến 16px.
  - Badge: khoảng 12px.
- Tester báo trên Dev đang lẫn 12.5px, 13px và 14px.
- Font chữ Dev đang dùng: chưa xác định.

## 2. Nguyên tắc

1. Toàn bộ giao diện dùng **một font: Inter**, có đủ dấu tiếng Việt. Chuỗi dự phòng: `"Inter", "Segoe UI", Roboto, Arial, sans-serif`.
2. Chỉ dùng **5 cỡ chữ, số nguyên**: 12 · 14 · 16 · 20 · 28 (px). Cỡ 28px chỉ dùng cho số liệu trên thẻ thống kê. Không dùng 13, 15, 18 và mọi số lẻ.
3. **Cỡ cơ sở 14px** cho mọi nội dung đọc và nhập liệu. Nhãn trường, tiêu đề cột phân biệt với nội dung bằng **độ đậm**, không bằng cỡ chữ.
4. Chỉ dùng **4 độ đậm**: 400 Thường, 500 Vừa, 600 Đậm vừa, 700 Đậm. Không dùng 300, 800, 900.
5. Không có chữ nhỏ hơn 12px. Ngoại lệ duy nhất: số đếm trong chấm tròn trên menu và chuông thông báo dùng 11px.
6. Không thu nhỏ chữ để vừa bảng hoặc khung. Nội dung dài thì xuống dòng, hoặc cắt "…" kèm tooltip, hoặc cuộn ngang bảng.

## 3. Bộ cỡ chữ

| Cấp | Cỡ | Chiều cao dòng | Dùng cho |
|---|---|---|---|
| Hiển thị số liệu | 28px | 1.3 | Số liệu lớn trên thẻ thống kê Trang chủ, Dashboard |
| Tiêu đề 1 | 20px | 1.4 | Tiêu đề trang (đậm 700), tiêu đề popup (đậm 600) |
| Tiêu đề 2 | 16px | 1.5 | Tiêu đề khối, tiêu đề thẻ, tên hệ thống trên header |
| Nội dung | 14px | 1.5 | Nội dung, nhãn, ô nhập, bảng, nút, tab, menu, breadcrumb |
| Chú thích | 12px | 1.5 | Ghi chú dưới ô, lỗi dưới ô, badge, tooltip, thời gian, dòng mô tả phụ |

## 4. Áp dụng theo thành phần

### 4.1. Khung chung

| Thành phần | Cỡ | Độ đậm |
|---|---|---|
| Tên hệ thống trên header | 16 | 700 |
| Dòng mô tả dưới tên hệ thống | 12 | 400 |
| Tên người dùng trên header | 14 | 600 |
| Chức vụ dưới tên người dùng | 12 | 400 |
| Menu trái, mọi cấp | 14 | 400 |
| Menu nhóm phân hệ, mục menu đang chọn | 14 | 600 |
| Số đếm trên menu, chuông thông báo | 11 | 700 |
| Breadcrumb | 14 | 400 |
| Mục cuối của breadcrumb | 14 | 500 |
| Chân trang | 12 | 400 |

### 4.2. Trang và khối

| Thành phần | Cỡ | Độ đậm |
|---|---|---|
| Tiêu đề trang (Danh sách, Chi tiết, Thêm mới, Sửa) | 20 | 700 |
| Dòng mô tả dưới tiêu đề trang | 14 | 400 |
| Tiêu đề khối (Thông tin văn bản, Tài liệu đính kèm, Lịch sử xử lý, khối tìm kiếm…) | 16 | 600 |
| Tiêu đề nhóm con trong khối | 14 | 600 |

### 4.3. Form nhập liệu và xem chi tiết

| Thành phần | Cỡ | Độ đậm |
|---|---|---|
| Nhãn trường, kể cả dấu `*` | 14 | 600 |
| Giá trị ô nhập, ô chọn, ô ngày, vùng văn bản | 14 | 400 |
| Giá trị chỉ đọc khi Xem chi tiết | 14 | 400 |
| Placeholder | 14 | 400 |
| Lựa chọn trong danh sách thả xuống, cây chọn đơn vị | 14 | 400 |
| Chữ đi kèm ô tích, nút chọn | 14 | 400 |
| Ghi chú dưới ô, đếm ký tự, gợi ý định dạng | 12 | 400 |
| Thông báo lỗi dưới ô | 12 | 400 |

### 4.4. Bảng

| Thành phần | Cỡ | Độ đậm |
|---|---|---|
| Tiêu đề cột | 14 | 600 |
| Ô dữ liệu, cột STT, mã hồ sơ dạng liên kết | 14 | 400 |
| Dòng "Không có dữ liệu" | 14 | 400, nghiêng |
| Phân trang: dòng "Hiển thị…", ô số bản ghi, nút trang | 14 | 400 |
| Phân trang: trang đang chọn | 14 | 600 |
| Tên tệp trong bảng Tài liệu đính kèm | 14 | 400 |
| Dung lượng tệp | 12 | 400 |

### 4.5. Nút, tab, badge, tooltip

| Thành phần | Cỡ | Độ đậm |
|---|---|---|
| Nút có chữ (Tìm kiếm, Lưu thông tin, Đóng…), kể cả nút nhỏ | 14 | 600 |
| Tab | 14 | 500 |
| Tab đang chọn | 14 | 600 |
| Badge trạng thái, số đếm trên tab | 12 | 600 |
| Tooltip | 12 | 400 |

- Nút nhỏ chỉ giảm khoảng đệm, không giảm cỡ chữ.
- Icon đứng cạnh chữ lấy cùng cỡ với chữ đó.

### 4.6. Popup và thông báo

| Thành phần | Cỡ | Độ đậm |
|---|---|---|
| Tiêu đề popup | 20 | 600 |
| Nội dung popup, câu hỏi xác nhận | 14 | 400 |
| Thông báo nổi (toast) | 14 | 500 |

### 4.7. Lịch sử xử lý

| Thành phần | Cỡ | Độ đậm |
|---|---|---|
| Tên thao tác | 14 | 600 |
| Nội dung, ý kiến | 14 | 400 |
| Người thực hiện, thời gian | 12 | 400 |

### 4.8. Trang chủ, Dashboard

| Thành phần | Cỡ | Độ đậm |
|---|---|---|
| Số liệu lớn trên thẻ thống kê | 28 | 700 |
| Tên thẻ, chú thích biểu đồ | 14 | 400 |
| Nhãn trục biểu đồ | 12 | 400 |

## 5. Ngoại lệ

- Xem trước văn bản, biểu mẫu do hệ thống sinh: giữ font Times New Roman và cỡ chữ của biểu mẫu, không áp dụng bộ cỡ giao diện.
- Nội dung kỹ thuật (JSON, nhật ký tích hợp, chuỗi khóa): font Consolas, cỡ 14px.

## 6. Quy định kỹ thuật cho Dev

Khai báo bộ cỡ chữ một lần trong tệp kiểu toàn cục. Thành phần chỉ dùng biến, không tự ghi số cỡ chữ.

```css
:root {
  --font-family-base: "Inter", "Segoe UI", Roboto, Arial, sans-serif;
  --font-family-mono: Consolas, "Courier New", monospace;

  --fs-caption: 12px;
  --fs-body: 14px;
  --fs-h2: 16px;
  --fs-h1: 20px;
  --fs-display: 28px;
  --fs-counter: 11px;      /* chỉ số đếm trong chấm tròn */

  --lh-body: 1.5;
  --lh-heading: 1.4;

  --fw-regular: 400;
  --fw-medium: 500;
  --fw-semibold: 600;
  --fw-bold: 700;
}

html { font-size: 14px; }
body {
  font-family: var(--font-family-base);
  font-size: var(--fs-body);
  line-height: var(--lh-body);
}
input, select, textarea, button { font: inherit; }   /* bỏ cỡ 13.33px mặc định của trình duyệt */

.page-title   { font-size: var(--fs-h1); font-weight: var(--fw-bold);     line-height: var(--lh-heading); }
.modal-title  { font-size: var(--fs-h1); font-weight: var(--fw-semibold); line-height: var(--lh-heading); }
.section-title{ font-size: var(--fs-h2); font-weight: var(--fw-semibold); }
.form-label, th, .btn { font-size: var(--fs-body); font-weight: var(--fw-semibold); }
.form-control, td     { font-size: var(--fs-body); font-weight: var(--fw-regular); }
.badge        { font-size: var(--fs-caption); font-weight: var(--fw-semibold); }
.form-hint, .invalid-feedback, .tooltip { font-size: var(--fs-caption); }
```

- Nếu dùng thư viện giao diện, cấu hình theme của thư viện theo cùng các giá trị trên.
- Không dùng `em` lồng nhau sinh ra số lẻ.
- Tiêu chí nghiệm thu:
  - Kiểm tra bằng công cụ của trình duyệt, mọi chữ trên giao diện chỉ có cỡ 11, 12, 14, 16, 20, 28px và độ đậm 400, 500, 600, 700.
  - Không tính biểu tượng dùng font icon (ví dụ Font Awesome dùng độ đậm 900 để chọn kiểu icon đặc).
  - Phóng to trình duyệt lên 200%, giao diện không mất nội dung và không mất chức năng.

## 7. Tác động khi áp dụng vào mockup

- Nội dung, nhãn, ô bảng tăng từ 13px lên 14px. Chữ to hơn khoảng 8%, bảng nhiều cột có thể xuống dòng nhiều hơn.
- Badge tăng từ 11px lên 12px. Phân trang từ 12–13px lên 14px.
- Tiêu đề khối thống nhất 16px. Tiêu đề popup tăng từ 15–16px lên 20px, đậm 600.
- Cách sửa: thêm một tệp kiểu chung chứa bộ quy tắc, nạp vào cả 151 trang để ghi đè cỡ chữ cũ. Sau đó kiểm lại các trang bảng nhiều cột.

## 8. Căn cứ tham chiếu

Bộ quy tắc tổng hợp từ 4 hệ thiết kế giao diện dùng rộng rãi cho phần mềm quản trị, nghiệp vụ, và tiêu chí tiếp cận WCAG 2.2 của W3C. Số liệu kiểm ngày 18/12/2026 trên trang và mã nguồn chính thức của từng hệ.

### 8.1. Đối chiếu từng quy tắc

| Quy tắc đề xuất | Ant Design | IBM Carbon | Microsoft Fluent 2 | Google Material 3 | Kết luận |
|---|---|---|---|---|---|
| Cỡ cơ sở 14px | 14 | 14 | 14 | 14 | Khớp cả 4 |
| Chú thích, badge 12px | 12 | 12 | 12 | 12 | Khớp cả 4 |
| Nhãn, tiêu đề cột 14px đậm 600 | không nêu | 14 · 600 | 14 · Semibold | 14 · Medium | Khớp |
| Tiêu đề khối 16px đậm 600 | 16 | 16 · 600 | 16 · Semibold | 16 · Medium | Khớp cả 4 |
| Tiêu đề trang, tiêu đề popup 20px | 20 | 20 | 20 · Semibold | không có (22) | Khớp 3/4 |
| Số liệu lớn 28px | không có (24, 30) | 28 | 28 | 28 | Khớp 3/4 |
| Số đếm 11px | không có | không có | không có (10) | 11 | Khớp 1/4 |
| Chiều cao dòng 1.5 | 1.57 | 1.43 | 1.43 | 1.43 | Gần |
| Số cỡ chữ trong một hệ thống | khuyên 3 đến 5 cỡ, không tính trang trình diễn | | | | Khớp: 4 cỡ thường dùng và 28px cho thẻ thống kê |
| Khai báo bằng biến, chỉ dùng cỡ số nguyên | Có | Có | Có | Có | Khớp cách làm chung |

- Ant Design khuyên dùng chủ yếu độ đậm 400 và 500, dùng 600 khi cần nhấn mạnh. Carbon dùng 400 và 600. Fluent dùng Regular, Semibold, Bold. Material dùng Regular, Medium và Bold cho bản nhấn mạnh. Bộ đề xuất dùng 400, 500, 600, 700, gộp từ các chuẩn trên.
- WCAG 2.2 không quy định cỡ chữ tối thiểu.
  - Tiêu chí 1.4.4 Resize Text (mức AA) yêu cầu chữ phóng to được tới 200% mà không mất nội dung, chức năng.
  - Tiêu chí 1.4.8 Visual Presentation (mức AAA, mức cao nhất) nêu khoảng cách dòng trong đoạn văn ít nhất gấp rưỡi.

### 8.2. Điểm tự chọn, không theo chuẩn nào

- Độ đậm 700 cho tiêu đề trang: các chuẩn dùng 400 hoặc 600. Bộ đề xuất giữ 700 vì mockup đang dùng 700. [Inference] Ảnh chụp Dev cho thấy tiêu đề trang cũng in đậm.
- Chiều cao dòng 1.5, cao hơn mức 1.43 của Carbon, Fluent và Material. [Inference] Chữ tiếng Việt có dấu chồng, cần dòng thoáng hơn.
- Font Inter: Ant Design dùng font sẵn có của hệ điều hành, Carbon dùng IBM Plex Sans, Fluent dùng Segoe UI, Material dùng Roboto. Bộ đề xuất chọn Inter vì toàn bộ trang mockup đã đo đều dùng Inter.

### 8.3. Nguồn

- Ant Design: [Font](https://ant.design/docs/spec/font); mã nguồn [seed.ts](https://raw.githubusercontent.com/ant-design/ant-design/master/components/theme/themes/seed.ts), [genFontSizes.ts](https://raw.githubusercontent.com/ant-design/ant-design/master/components/theme/themes/shared/genFontSizes.ts), [genFontMapToken.ts](https://raw.githubusercontent.com/ant-design/ant-design/master/components/theme/themes/shared/genFontMapToken.ts). Dãy cỡ 12, 14, 16, 20, 24, 30, 38 tính lại từ mã nguồn với cỡ cơ sở 14.
- IBM Carbon: [Type sets](https://carbondesignsystem.com/elements/typography/type-sets/).
- Microsoft Fluent 2: [Typography](https://fluent2.microsoft.design/typography).
- Google Material 3: mã nguồn [TypeScaleTokens.kt](https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/TypeScaleTokens.kt).
- W3C WCAG 2.2: [Understanding SC 1.4.4 Resize Text](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html), [Understanding SC 1.4.8 Visual Presentation](https://www.w3.org/WAI/WCAG22/Understanding/visual-presentation).

## 9. Điểm chưa chắc chắn

- Số đo Dev là suy ra từ ảnh chụp, chưa đo trực tiếp trên Dev. Font chữ Dev đang dùng chưa xác định.
- Website Khách hàng và Mobile app chưa khảo sát, chưa đưa vào phạm vi.
- Kho tri thức dự án không có chuẩn Việt Nam về cỡ chữ giao diện phần mềm.
