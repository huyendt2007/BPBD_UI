# Điểm cần trao đổi với khách hàng về hai ứng dụng Mobile

Lập ngày 22/12/2026 từ bản dựng thử [Mobile_App](index.html), tệp danh sách UC `TKCS va TKCT/20261217_BTP_GDBD_S7_2026_PM_DieuChinh_UC_v4.xlsx` (sheet «Nội dung điều chỉnh» và «Tổng hợp sau điều chỉnh», mục II Ứng dụng Mobile) và tệp [Can_BA_xac_nhan.md](Can_BA_xac_nhan.md) (79 điểm). Tệp này chỉ giữ các điểm cần khách hàng quyết định hoặc cung cấp thông tin. Điểm câu chữ, mã thông điệp và chỗ SRS tự mâu thuẫn để BA tự xử lý, gom ở mục 5.

Mức độ:

- **Nghiêm trọng**: đổi phạm vi, số UC, luồng nghiệp vụ, tích hợp hoặc chính sách bảo mật; chưa chốt thì chưa thiết kế chi tiết được.
- **Trung bình**: thiếu danh mục, biểu phí hoặc quy tắc; thiết kế đã có chỗ, chỉ chờ giá trị.

## 1. Kết quả đối chiếu với danh sách UC v4

Kết luận: bản dựng thử đã có đủ 114 UC của mục II (67 UC ứng dụng Khách hàng, 47 UC ứng dụng Cán bộ). UC nào cũng có ít nhất một màn và có trong [danh sách tính năng](../Tai_lieu_thiet_ke/Mobile_App_Danh_sach_tinh_nang.md). Mọi mã màn ghi trong danh sách tính năng đều có trong bản dựng.

| Nhóm | Số UC | Tình trạng |
|---|---|---|
| UC «Giữ nguyên» của mục II, Giai đoạn 2 | 114 | Đủ màn |
| UC ghi «Bỏ» nhưng bản dựng vẫn có màn: Chỉnh lý, Hủy, Khôi phục (UC357 đến UC362) | 6 | 14 màn, xem mục 2 |
| UC ghi «Bỏ» nhưng bản dựng vẫn có màn: Báo cáo quản lý BTNN (UC511 đến UC516) | 6 | 12 màn, xem điểm A2 |
| UC của Website mà ứng dụng Cán bộ có màn: tạo kế hoạch kiểm tra, theo dõi (UC224, UC228), tạo kế hoạch tập huấn, nghiên cứu khoa học (UC238, UC242) | 4 | Xem điểm A3 |

Đối chiếu giao dịch con (các dòng «- …» dưới mỗi UC): 391 giao dịch, máy dò theo từ khóa được 282 giao dịch. 19 giao dịch chưa có trên Mobile. 1 giao dịch Website đã có nên đã bổ sung. 18 giao dịch Website và SRS chưa có, đã dựng thử trên ứng dụng Khách hàng để mang đi hỏi khách hàng (điểm A4). Lần đối chiếu đầu ghi 15 giao dịch, vì máy dò nhầm hai giao dịch «sao chép» và «chấm điểm» câu trả lời của UC402, UC519 là đã có.

| UC | Giao dịch | Website khách hàng | Xử lý |
|---|---|---|---|
| UC304 | Sắp xếp danh sách tài khoản trực thuộc | Có (sắp xếp theo cột Họ và tên, Ngày tạo) | Đã bổ sung ô «Sắp xếp» vào bảng Bộ lọc màn II.02-08 |
| UC348, UC349, UC350 | Đính kèm tài liệu khi gửi yêu cầu cung cấp bản sao, cung cấp thông tin (3 giao dịch) | Không có | Đã dựng thử khối «Tài liệu kèm theo» (không bắt buộc) ở form II.07-01, II.08-02, II.08-04 và màn Xem lại II.07-02, II.08-05; chờ khách hàng xác nhận, điểm A4 |
| UC315, UC319, UC323, UC327, UC331, UC335, UC339, UC343 | Kết xuất kết quả tra cứu hồ sơ đăng ký ra tệp (8 giao dịch) | Không có | Đã dựng thử nút ba chấm «Kết xuất Excel», «Kết xuất PDF» ở màn Hồ sơ của tôi (II.10-01); chờ khách hàng xác nhận, điểm A4 |
| UC395 | In danh sách yêu cầu hỗ trợ (1 giao dịch) | Chỉ có Kết xuất Excel | Đã dựng thử «In danh sách» trong nút ba chấm và bảng «Xem trước bản in» ở II.20-01; chờ khách hàng xác nhận, điểm A4 |
| UC402, UC519 | Sao chép, chấm điểm và đánh giá câu trả lời của Trợ lý hỏi đáp (6 giao dịch) | Không có (đánh giá chỉ có ở Yêu cầu hỗ trợ) | Đã dựng thử dải «Sao chép», 5 sao chấm điểm, «Đánh giá» dưới mỗi câu trả lời ở II.22-03; chờ khách hàng xác nhận, điểm A4 |

[Unverified] Còn 109 giao dịch chỉ ghi chung như «Hiển thị…», «Xem chi tiết…». Máy chưa dò được các giao dịch này, mình mới đối chiếu theo tên màn.

## 2. Chỉnh lý thông tin, Hủy và Khôi phục đăng ký (phần II.12, ứng dụng Cán bộ)

### C1. Phạm vi: danh sách UC ghi «Bỏ», bản dựng đang có bước 1 (Nghiêm trọng)

- Danh sách UC v4 ghi «Bỏ» cả 6 UC: Lập đề nghị và Phê duyệt đề nghị cho ba loại Chỉnh lý thông tin có sai sót, Hủy đăng ký, Khôi phục việc đăng ký đã bị hủy (UC357 đến UC362).
- Lý do ghi trong tệp: «Nghiệp vụ chỉnh lý thông tin có sai sót, hủy đăng ký, khôi phục việc đăng ký đã bị hủy được thực hiện trên Website; không triển khai trên ứng dụng di động».
- Bản dựng thử đang có bước 1 gồm Lập đề nghị, Duyệt hoặc Từ chối đề nghị (14 màn, không ký số). Bước 2 gồm Thực hiện, Trình ký và Ký số làm trên Website.
- Cần khách hàng chọn một trong hai hướng:
  - Bỏ hẳn phần này khỏi ứng dụng, đúng với danh sách UC v4. Ứng dụng Cán bộ bớt 14 màn.
  - Giữ bước 1 trên ứng dụng. Khi đó phải đưa 6 UC trở lại danh sách UC (đổi trạng thái «Bỏ»), làm thay đổi số UC của hợp đồng và khối lượng. Các điểm C2 đến C6 chỉ cần chốt khi chọn hướng này.

### C2. Chuyển việc từ ứng dụng sang Website (Nghiêm trọng)

- Lãnh đạo duyệt đề nghị trên điện thoại rồi chọn Người thực hiện. Việc thực hiện, trình ký và ký số làm tiếp trên Website.
- Cần chốt cách báo cho Người thực hiện: thông báo đẩy trên ứng dụng, thông báo trên Website hay cả hai.
- Cần chốt đề nghị ở trạng thái «Chờ thực hiện», «Bị trả lại», «Chờ ký số» có hiện trên ứng dụng để theo dõi không. Bản dựng đang cho xem, kèm dòng ghi việc tiếp theo làm trên Website.

### C3. Xác thực lại khi duyệt đề nghị trên điện thoại (Nghiêm trọng)

- [Inference] Duyệt đề nghị hủy đăng ký hoặc khôi phục đăng ký làm thay đổi hiệu lực của đăng ký. Điện thoại dễ bị người khác cầm dùng hơn máy tính.
- Cần chốt có bắt xác thực lại (Face ID, vân tay hoặc mã OTP) ngay trước khi bấm «Xác nhận duyệt» không. Bản dựng chưa có bước này.

### C4. Tài liệu đính kèm của đề nghị (Trung bình)

- Website có ô «Tên tài liệu, văn bản» cho từng tệp. Trên ứng dụng, bản dựng lấy tên tệp làm tên tài liệu, chưa có ô sửa tên.
- Ứng dụng cho chụp ảnh tài liệu bằng máy ảnh. Cần chốt ảnh chụp (.jpg, .png) có được nhận làm tài liệu căn cứ cho đề nghị không. SRS cho phép .pdf, .doc, .docx, .png, .jpg, tối đa 20MB.

### C5. Xem hồ sơ gốc và chọn tài sản trên màn nhỏ (Trung bình)

- Hủy một phần phải chọn từng tài sản bảo đảm; hồ sơ gốc có thể có rất nhiều tài sản.
- Cần chốt giới hạn hiển thị hoặc cách tìm tài sản trong danh sách dài. Bản dựng đang hiện mỗi tài sản một thẻ.

### C6. Lịch sử xử lý đề nghị (Trung bình)

- Bản dựng có màn Lịch sử xử lý đề nghị (II.12-10). SRS chưa có màn này.
- Cần chốt các mốc hiện trong lịch sử, gồm cả các bước làm trên Website.

## 3. Điểm nghiêm trọng của các phần khác

| Mã | Phần | Nội dung cần khách hàng quyết định | Ảnh hưởng thiết kế |
|---|---|---|---|
| A1 | Cả hai ứng dụng | Chính sách đăng nhập: (1) đăng nhập nhanh bằng Face ID hoặc vân tay có thay cho bước OTP khi tài khoản cán bộ bật xác thực nhiều lớp không; (2) ứng dụng không có Mã xác nhận (ảnh mã) như Website, cần khách hàng đồng ý về mặt an toàn thông tin. | Luồng đăng nhập, máy chủ xác thực |
| A2 | Báo cáo quản lý BTNN (II.25, ứng dụng Cán bộ) | Danh sách UC v4 ghi «Bỏ» cả 6 UC (UC511 đến UC516). UC516 bỏ vì Nghị định mới không còn chấm điểm công tác BTNN, nhưng bản dựng vẫn có khối «Điểm Bộ Tư pháp đánh giá theo nhóm tiêu chí». Đề xuất bỏ cả phần khỏi ứng dụng cho đúng danh sách UC. | Bớt 12 màn |
| A3 | Tham mưu, kiểm tra, tập huấn (II.14, II.16) | Ứng dụng có màn tạo kế hoạch, nhưng UC tạo kế hoạch (UC224, UC228, UC238, UC242) chỉ có ở Website. Cần chốt bỏ các màn tạo kế hoạch trên ứng dụng hay thêm UC Mobile mới. | Số UC, số màn |
| A4 | Khách hàng: II.07, II.08, II.10, II.20, II.22 | 18 giao dịch có trong danh sách UC v4 nhưng Website và SRS chưa có: đính kèm tài liệu khi yêu cầu bản sao, cung cấp thông tin; kết xuất kết quả tra cứu hồ sơ ra tệp; in danh sách yêu cầu hỗ trợ; sao chép, chấm điểm và đánh giá câu trả lời của Trợ lý hỏi đáp. Bản dựng thử đã có đủ 18 giao dịch (xem bảng ở mục 1) để khách hàng xem trực tiếp. Cần chốt: giữ các giao dịch này và bổ sung cho cả Website, SRS, hoặc bỏ khỏi danh sách UC. Nếu giữ, cần khách hàng cho biết thêm: loại, định dạng, dung lượng, số tệp đính kèm; định dạng và các cột của tệp kết xuất; nội dung bản in; thang chấm điểm (bản dựng dùng 1 đến 5 sao), chấm điểm và đánh giá tách riêng hay gộp, các mức đánh giá. | Giao dịch của UC trong hợp đồng |
| A5 | Thông báo đẩy (II.02-17, II.03-03, TC-07) | Chưa có SRS: danh mục sự kiện gửi thông báo, thời gian lưu thông báo trên ứng dụng, loại thông báo người dùng được tắt. | Dịch vụ gửi thông báo, máy chủ |
| A6 | Thanh toán trực tuyến (TT) | SRS chưa nêu tên, địa chỉ và giao diện cổng thanh toán, cách quay lại ứng dụng sau khi thanh toán. | Tích hợp cổng thanh toán |
| A7 | Tra cứu bằng mã QR (II.11-16) | Mã QR trên văn bản chứng nhận chứa mã hồ sơ thủ tục hành chính hay số đăng ký; văn bản chứng nhận có in mã QR không. | Mẫu văn bản, chức năng tra cứu |
| A8 | Đăng ký tài khoản (II.03-06) | Trên ứng dụng chỉ tạo tài khoản qua đăng nhập VNeID lần đầu. Cần chốt có thêm màn đăng ký tài khoản không qua VNeID không. | Thêm luồng đăng ký |
| A9 | Đối tượng dùng ứng dụng Cán bộ (II.18, II.19) | Danh sách tính năng chỉ ghi Cán bộ nghiệp vụ. Cần chốt Lãnh đạo Cục, Lãnh đạo đơn vị có dùng ứng dụng không. Nếu có, Lãnh đạo chỉ được xem, tra cứu, kết xuất. | Phân quyền trên ứng dụng |
| A10 | Đăng ký biện pháp bảo đảm (II.04, II.05, II.06) | Ứng dụng thêm ô cam đoan theo Mẫu số 01 kèm Nghị định số 99/2022/NĐ-CP khi gửi hồ sơ đăng ký mới. SRS và Website không có ô này; Đăng ký thay đổi và Xóa đăng ký cũng không có. Cần thống nhất cả ba kênh. | Nội dung pháp lý của hồ sơ |
| A11 | Xóa kết quả nghiệm thu (II.16-15) | Ứng dụng dùng Face ID hoặc vân tay thay cho nhập mật khẩu quản trị như SRS. | Chính sách bảo mật |
| A12 | Tố cáo có bảo mật danh tính (II.17-02) | Cán bộ không phải người nhập hồ sơ thì có được sửa, xóa hồ sơ không. Bản dựng đang ẩn hai thao tác này. | Phân quyền, quy định về bảo vệ người tố cáo |

## 4. Điểm mức trung bình (khách hàng cung cấp thông tin)

| Phần | Nội dung cần khách hàng cung cấp hoặc xác nhận |
|---|---|
| II.04 đến II.09 | Biểu phí: bản dựng dùng mức phí của trang Website (đăng ký mới 80.000 đồng, đăng ký thay đổi 60.000 đồng, xóa 20.000 đồng, cung cấp thông tin 15.000 đồng, bản sao 30.000 đồng mỗi bản, thông báo xử lý 80.000 đồng); SRS chỉ ghi «theo biểu phí». Cần biểu phí chính thức và điều kiện miễn phí. |
| II.06 | Danh sách căn cứ xóa đăng ký khách hàng được chọn (SRS không liệt kê). |
| II.07 | Có giữ bước Xem lại trước khi gửi yêu cầu cung cấp thông tin không (Website gửi ngay). |
| II.10 | Khách hàng có cần thao tác «Bổ sung hồ sơ», «Rút yêu cầu», «Sao chép hồ sơ» trên ứng dụng không (SRS không có). |
| II.13 | Nguồn danh mục cơ quan ban hành, cơ quan giải quyết kiến nghị, 45 chủ đề và 265 đề mục pháp điển. |
| II.19 | Giá trị «Lãnh đạo giao việc» chỉ có Cục trưởng, Phó Cục trưởng; thiếu lãnh đạo Trung tâm. |
| II.20 | Cách xác định Loại yêu cầu hỗ trợ (Biện pháp bảo đảm hay Bồi thường nhà nước) khi khách hàng tạo trên ứng dụng. |
| II.21 | Mặc định ô «Cán bộ xử lý» của Chuyên viên; yêu cầu do khách hàng làm rõ quay về «Chờ tiếp nhận» thì giữ hay bỏ Cán bộ xử lý. |
| II.22 | Tên hiển thị «Trợ lý hỏi đáp» trên ứng dụng hay «Trợ lý AI» như Website. |
| II.23 | Danh sách UC chỉ ghi văn bản quy phạm lĩnh vực Bồi thường nhà nước (UC517, UC518); ứng dụng có thêm tab Biện pháp bảo đảm theo SRS Website. |
| II.24 | Căn cứ 8 báo cáo UC404 đến UC411 là 8 báo cáo của SRS Báo cáo kết quả công tác BPBĐ. |
| II.02-13 | Tài khoản trực thuộc chỉ xác thực qua VNeID, không có email: hệ thống gửi thông báo Mẫu 4 qua kênh nào. |

## 5. Điểm BA tự xử lý, không cần hỏi khách hàng

- Câu chữ thông điệp và mã thông điệp khác nhau giữa SRS và danh mục (II.02, II.08, II.15, II.16, II.17).
- Tên Trung tâm Đăng ký ghi khác nhau giữa SRS, Website và danh mục dùng chung (II.02, II.04, II.20, II.24).
- Mã danh mục SRS dẫn sai: Người yêu cầu đăng ký dẫn [DM_03], Loại trường hợp đăng ký dẫn [DM_01] (II.09, II.10).
- Mã UC trong SRS Tham mưu VBQPPL (UC231 đến UC236) khác danh sách UC v4 (UC363 đến UC368).
- SRS chưa có màn Đổi mật khẩu chủ động của cán bộ (UC582) và màn Lịch sử xử lý đề nghị chỉnh lý (II.12-10).
- Chỗ viết hoa, chỗ SRS tự mâu thuẫn về dung lượng tệp (II.05, II.17).
