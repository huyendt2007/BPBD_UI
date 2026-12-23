### 4.3.2.30. UC292_UC299 - Báo cáo kết quả công tác nghiệp vụ chuyên ngành Biện pháp bảo đảm

#### 4.3.2.30.1. Mục đích

\- Cho phép cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm tra cứu, xem, kết xuất và in 08 báo cáo kết quả công tác nghiệp vụ chuyên ngành theo kỳ báo cáo và các tham số lọc.

\- Số liệu của báo cáo được Hệ thống tổng hợp tự động từ các việc cán bộ đã nhập tại các chức năng quản lý nghiệp vụ chuyên ngành (tham mưu xây dựng văn bản, kiểm tra và theo dõi thi hành pháp luật, hướng dẫn nghiệp vụ và thẩm định, tập huấn và nghiên cứu khoa học, tiếp công dân và giải quyết khiếu nại, tố cáo, hợp tác quốc tế và cải cách, công tác khác theo phân công). Người dùng không nhập số liệu trên màn hình báo cáo.

\- Mỗi báo cáo là một menu con của nhóm menu `Biện pháp bảo đảm > Báo cáo quản lý` trên Website Quản trị và được đặc tả là một màn hình trong tài liệu này:

+ MH01 (UC292, WebAdmin-133): [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01).
+ MH02 (UC293, WebAdmin-134): [MH02 - Báo cáo kết quả công tác tham mưu xây dựng văn bản quy phạm pháp luật, chương trình, kế hoạch công tác, rà soát và pháp điển - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh02).
+ MH03 (UC294, WebAdmin-135): [MH03 - Báo cáo kết quả công tác kiểm tra chuyên ngành và theo dõi thi hành pháp luật - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh03).
+ MH04 (UC295, WebAdmin-136): [MH04 - Báo cáo kết quả công tác hướng dẫn chuyên môn, nghiệp vụ và thẩm định, góp ý dự thảo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh04).
+ MH05 (UC296, WebAdmin-137): [MH05 - Báo cáo kết quả công tác tập huấn, hội nghị, hội thảo, tọa đàm và nghiên cứu khoa học - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh05).
+ MH06 (UC297, WebAdmin-138): [MH06 - Báo cáo kết quả công tác tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh06).
+ MH07 (UC298, WebAdmin-139): [MH07 - Báo cáo kết quả công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh07).
+ MH08 (UC299, WebAdmin-140): [MH08 - Báo cáo kết quả công tác khác theo phân công của lãnh đạo đơn vị - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh08).
+ MH09 (dùng chung cho MH01 đến MH08): [MH09 - Popup Thông tin chi tiết công việc - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh09).

\- 08 báo cáo có cùng bố cục, gồm khối bộ lọc, thanh nút kết xuất và biểu báo cáo hai phần:

+ Phần I - Tổng hợp kết quả thực hiện: bảng số liệu đếm số việc theo tình hình thực hiện (đã hoàn thành, đang thực hiện, chưa thực hiện, đúng hạn, quá hạn).
+ Phần II - Danh sách chi tiết: bảng liệt kê từng việc tạo nên số liệu ở Phần I, có phân trang.

\- MH01 là báo cáo chung của 07 lĩnh vực: mỗi lĩnh vực là một dòng lớn, số liệu của mỗi lĩnh vực bằng số liệu của báo cáo lĩnh vực tương ứng (MH02 đến MH08) với cùng tham số lọc.

\- Báo cáo kết quả công tác phục vụ theo dõi, điều hành nội bộ của Cục; không thay thế biểu mẫu báo cáo theo quy định pháp luật.

\- Cách đặc tả MH02 đến MH08: Mỗi màn hình giống MH01 về bố cục, trường, chức năng và quy tắc. Bảng «Mô tả thông tin trên màn hình» của mỗi màn hình chỉ ghi các điểm riêng:

+ Tiêu đề màn hình, tiêu đề biểu, đơn vị đếm, tiền tố tên tệp.
+ Chiều thứ nhất: thay cho trường `Lĩnh vực công tác` của MH01 (cùng vị trí trong bộ lọc, cùng là giá trị mặc định của `Thống kê theo`).
+ Chiều thứ hai: thay cho trường `Nhóm công việc` trong khối Tham số mở rộng của MH01, đồng thời là các dòng con ở Phần I.
+ Bảng trạng thái: trạng thái của chức năng nguồn thuộc nhóm «Chưa thực hiện», «Đang thực hiện», «Hoàn thành» hay «Không tính».
+ Các cột chỉ số riêng (nếu có), đánh số từ (13), và cột `Tỷ lệ hoàn thành (%)` là cột liền sau.

*a. Phân quyền*

\- Người dùng được phân quyền thực hiện tính năng theo [Ma trận phân quyền Menu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-menu).

\- Tác nhân chính: Cán bộ nghiệp vụ về đăng ký biện pháp bảo đảm.

*b. Điều kiện thực hiện*

\- Người dùng đã đăng nhập thành công vào Website Quản trị.

\- Người dùng được phân quyền truy cập menu của báo cáo tương ứng trong nhóm menu `Biện pháp bảo đảm > Báo cáo quản lý`.

*c. Quy tắc chung*

<a id="bckq-bpbd-qt01"></a>
1. **Phạm vi dữ liệu:** Hệ thống chỉ tính và chỉ hiển thị các việc thuộc phạm vi dữ liệu của người dùng theo [Phạm vi dữ liệu - Phân quyền hệ thống Biện pháp bảo đảm - Tài liệu tổng hợp](../../Tai%20lieu%20tong%20hop/Biện%20pháp%20bảo%20đảm/05_Phan_quyen_he_thong_BPBD.md#pqbp-pham-vi). Đơn vị của một việc là `Đơn vị thực hiện` ghi tại chức năng nguồn của việc đó.
   - Khi người dùng thuộc một Trung tâm đăng ký giao dịch, tài sản, Hệ thống chỉ tính các việc của Trung tâm đó. Trường `Đơn vị thực hiện` được đặt sẵn tên Trung tâm của người dùng và ở trạng thái Disabled.
   - Khi người dùng thuộc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, Hệ thống tính các việc của mọi đơn vị. Người dùng chọn được `Tất cả` hoặc một đơn vị tại trường `Đơn vị thực hiện`.

<a id="bckq-bpbd-qt02"></a>
2. **Nguồn dữ liệu:** Mỗi báo cáo lấy dữ liệu từ chức năng quản lý nghiệp vụ chuyên ngành tương ứng. «Việc» là một bản ghi của chức năng nguồn, ví dụ một hồ sơ tham mưu xây dựng văn bản, một kế hoạch kiểm tra, một vụ việc tiếp công dân.

| Báo cáo | Chức năng nguồn | Đơn vị đếm |
| :--- | :--- | :--- |
| MH01 | Tổng hợp từ các chức năng nguồn của MH02 đến MH08 | Việc |
| MH02 | Quản lý tham mưu xây dựng VBQPPL, chương trình, kế hoạch công tác (UC218 đến UC223), đặc tả tại [Quản lý tham mưu VBQPPL và Chương trình, kế hoạch công tác - Module Biện pháp bảo đảm (Website Quản trị)](Quan_ly_tham_muu_VBQPPL_va_ke_hoach_cong_tac.md) | Việc |
| MH03 | Quản lý kiểm tra và theo dõi thi hành pháp luật (UC224 đến UC231), đặc tả tại [Quản lý kiểm tra và theo dõi thi hành pháp luật - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_kiem_tra_theo_doi_thi_hanh_PL.md) | Kế hoạch |
| MH04 | Quản lý hướng dẫn nghiệp vụ và thẩm định (UC232 đến UC237), đặc tả tại [Quản lý hướng dẫn nghiệp vụ và thẩm định - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_huong_dan_nghiep_vu_tham_dinh.md) | Hồ sơ |
| MH05 | Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học (UC238 đến UC246), đặc tả tại [Quản lý tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_tap_huan_NCKH.md) | Việc |
| MH06 | Quản lý tiếp công dân và giải quyết khiếu nại, tố cáo (UC247, UC248), đặc tả tại [Quản lý tiếp dân và giải quyết khiếu nại, tố cáo - Module Biện pháp bảo đảm (Website Quản trị)](Quan_ly_tiep_dan_va_giai_quyet_khieu_nai_to_cao.md) | Vụ việc |
| MH07 | Quản lý hợp tác quốc tế, cải cách hành chính, cải cách tư pháp (UC249, UC250), đặc tả tại [Quản lý hợp tác quốc tế và cải cách hành chính, tư pháp - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_hop_tac_quoc_te_cai_cach.md) | Việc |
| MH08 | Quản lý công tác khác theo phân công (UC251, UC252), đặc tả tại [Quản lý thực hiện theo phân công của lãnh đạo đơn vị - Module Biện pháp bảo đảm (Website Quản trị)](SRS_Quan_ly_cong_tac_khac_phan_cong.md) | Nhiệm vụ |

<a id="bckq-bpbd-qt03"></a>
3. **Kỳ báo cáo:** Người dùng chọn kỳ tại trường `Kỳ báo cáo`. Hệ thống tự điền `Từ ngày` và `Đến ngày` theo kỳ đã chọn, hai ô ngày ở trạng thái Disabled:
   - `Tháng`: từ ngày đầu tới ngày cuối của tháng chọn tại trường `Tháng` của năm chọn tại trường `Năm`.
   - `Quý`: Quý I từ 01/01 đến 31/03, Quý II từ 01/04 đến 30/06, Quý III từ 01/07 đến 30/09, Quý IV từ 01/10 đến 31/12.
   - `6 tháng`: `6 tháng đầu năm` từ 01/01 đến 30/06, `6 tháng cuối năm` từ 01/07 đến 31/12.
   - `9 tháng`: từ 01/01 đến 30/09.
   - `Năm`: từ 01/01 đến 31/12.
   - `Tùy chọn khoảng thời gian`: hai ô `Từ ngày`, `Đến ngày` chuyển sang trạng thái Enabled để người dùng tự nhập; trường `Năm` và trường thứ ba ở trạng thái Disabled.
   - Kỳ báo cáo gồm cả ngày `Từ ngày` và ngày `Đến ngày`.

<a id="bckq-bpbd-qt04"></a>
4. **Việc được tính vào kỳ báo cáo:** Một việc được tính khi thỏa đồng thời các điều kiện sau:
   - `Ngày bắt đầu` của việc không sau `Đến ngày`.
   - Việc chưa hoàn thành, hoặc `Ngày hoàn thành` không trước `Từ ngày`.
   - Trạng thái hiện tại của việc không thuộc nhóm «Không tính» ghi tại bảng trạng thái của từng màn hình (ví dụ `Hủy`, `Dừng thực hiện`).
   - Việc thỏa mọi tham số lọc đang chọn.
   - Việc có `Ngày bắt đầu` trước `Từ ngày` thuộc cột `Kỳ trước chuyển sang`; việc có `Ngày bắt đầu` trong kỳ thuộc cột `Phát sinh trong kỳ`.
   - Ví dụ: kỳ báo cáo là Quý II năm 2026. Một kế hoạch bắt đầu ngày 15/03/2026, hoàn thành ngày 10/04/2026 được tính vào Quý II ở cột `Kỳ trước chuyển sang`. Một kế hoạch bắt đầu ngày 15/03/2026, hoàn thành ngày 25/03/2026 không được tính vào Quý II.

<a id="bckq-bpbd-qt05"></a>
5. **Tình hình thực hiện:** Hệ thống xếp mỗi việc vào đúng một trong năm nhóm tình hình, tính tại «ngày chốt số liệu». Ngày chốt số liệu là `Đến ngày`; khi `Đến ngày` sau ngày hiện tại (kỳ báo cáo chưa kết thúc) thì ngày chốt số liệu là ngày hiện tại.
   - `Hoàn thành đúng hạn`: việc có `Ngày hoàn thành` không sau ngày chốt số liệu và không sau `Hạn hoàn thành`.
   - `Hoàn thành quá hạn`: việc có `Ngày hoàn thành` không sau ngày chốt số liệu nhưng sau `Hạn hoàn thành`.
   - `Chưa thực hiện`: việc chưa hoàn thành tại ngày chốt số liệu và trạng thái hiện tại thuộc nhóm «Chưa thực hiện» ghi tại bảng trạng thái của từng màn hình.
   - `Đang thực hiện, trong hạn`: việc còn lại có `Hạn hoàn thành` không trước ngày chốt số liệu.
   - `Đang thực hiện, quá hạn`: việc còn lại có `Hạn hoàn thành` trước ngày chốt số liệu.
   - `Ngày hoàn thành` của một việc là ngày việc chuyển sang trạng thái thuộc nhóm «Hoàn thành» ghi tại bảng trạng thái của từng màn hình, ví dụ ngày ban hành văn bản, ngày nghiệm thu, ngày trả lời.
   - Ví dụ: kỳ báo cáo là Quý III năm 2026, ngày hiện tại là 18/12/2026. Một văn bản có hạn 15/09/2026, ban hành ngày 05/10/2026 được xếp vào `Đang thực hiện, quá hạn` của Quý III, vì tại ngày chốt 30/09/2026 văn bản chưa được ban hành và đã quá hạn.

<a id="bckq-bpbd-qt06"></a>
6. **Thống kê theo:** Trường `Thống kê theo` quyết định các dòng của bảng ở Phần I:
   - Chiều thứ nhất (`Lĩnh vực công tác` tại MH01, chiều ghi tại bảng trạng thái của MH02 đến MH08): mỗi giá trị là một dòng lớn, đánh số La Mã `I`, `II`, `III`…, in đậm, theo đúng thứ tự giá trị của chiều đó. Dòng lớn có số liệu bằng 0 vẫn hiển thị. Khi giá trị có từ 02 nhóm con trở lên (trường thứ hai của Tham số mở rộng), dưới dòng lớn có các dòng con đánh số `1.1`, `1.2`…, thụt vào, theo thứ tự nhóm con.
   - `Đơn vị thực hiện`, `Cán bộ phụ trách`: mỗi đơn vị hoặc cán bộ có ít nhất một việc là một dòng, đánh số `1`, `2`, `3`….
   - `Tháng`: mỗi tháng có ít nhất một việc bắt đầu là một dòng, hiển thị `Tháng M/yyyy`, theo thứ tự thời gian. Việc được xếp vào tháng của `Ngày bắt đầu`.
   - Tiêu đề cột (2) của bảng là tên chiều đang chọn.
   - Dòng `Tổng cộng` đặt ngay dưới hàng đánh số cột, in đậm, nền xám nhạt, ô STT để trống. Mỗi ô của dòng `Tổng cộng` tính trên toàn bộ các việc của báo cáo.

<a id="bckq-bpbd-qt07"></a>
7. **Xem chi tiết số liệu:** Mỗi ô số lượng lớn hơn 0 ở các cột (3) đến (12) của Phần I là một liên kết màu xanh.
   - Khi người dùng click một ô, Hệ thống tô nền vàng nhạt cho ô đó, lọc bảng ở Phần II chỉ còn các việc tạo nên số liệu của ô và cuộn màn hình tới Phần II.
   - Phía trên bảng ở Phần II hiển thị dải thông tin `Đang xem chi tiết: <tên dòng> - <tên cột> (<số việc> <đơn vị đếm>)` và nút `Xem tất cả`.
   - Ô có số liệu bằng 0, các cột chỉ số riêng và cột `Tỷ lệ hoàn thành (%)` không click được.

<a id="bckq-bpbd-qt08"></a>
8. **Định dạng hiển thị:** Số lượng và kinh phí là số nguyên, phân cách hàng nghìn bằng dấu chấm, căn phải, ví dụ `1.250`. Tỷ lệ phần trăm có tối đa 01 chữ số thập phân, dùng dấu phẩy, ví dụ `77,3`; dòng không có việc nào hiển thị `-`. Ngày hiển thị theo định dạng `dd/mm/yyyy`.

<a id="bckq-bpbd-qt09"></a>
9. **Không có dữ liệu:** Khi không có việc nào thỏa điều kiện, Hệ thống thực hiện:
   - Phần I vẫn hiển thị dòng `Tổng cộng` và các dòng lớn của chiều thứ nhất với số liệu bằng 0.
   - Bảng ở Phần II chỉ hiển thị 01 dòng căn giữa trên toàn bộ chiều rộng bảng với nội dung theo [MSG-INF-SYS-001], không có thanh phân trang.
   - Khi người dùng click `Kết xuất Excel`, `Xuất PDF` hoặc `In báo cáo`, Hệ thống hiển thị [MSG-WRN-SYS-002] dạng Toast, không tạo tệp và không mở bản in.

<a id="bckq-bpbd-qt10"></a>
10. **Kết xuất và In:** Kết xuất theo [BR-EXP-041]. Ngoại lệ: báo cáo kết quả công tác chỉ có hai định dạng Excel và PDF, không có DOC.
    - Tệp kết xuất và bản in lấy theo kết quả của lần `Tìm kiếm` gần nhất đang hiển thị trên biểu, gồm phần đầu biểu, tiêu đề, dòng kỳ báo cáo, dòng phạm vi, Phần I, `Ghi chú`, toàn bộ các việc ở Phần II (không phân trang, không theo bộ lọc chi tiết của quy tắc số 7) và khối ký.
    - Trong lúc tạo tệp, Hệ thống hiển thị màn chờ phủ toàn trang, gồm biểu tượng vòng tròn quay, tiêu đề `Đang kết xuất tệp Excel` hoặc `Đang xuất PDF`, thanh tiến độ, dòng bước đang làm và dòng `Vui lòng chờ, không thao tác trong lúc hệ thống kết xuất.`. Người dùng không thao tác được trên trang cho tới khi màn chờ đóng.
    - Tên tệp là `<Tiền tố>_<ddmmyyyy của Từ ngày>_<ddmmyyyy của Đến ngày>.xlsx` hoặc `.pdf`. Tiền tố của từng báo cáo ghi tại bảng trạng thái của màn hình đó.
    - Tệp Excel dùng phông Times New Roman cỡ 12.
    - Tệp PDF và bản in dùng khổ A4 nằm ngang, lề 12 mm. Bản in không có đường dẫn trang, thanh tiêu đề, khối bộ lọc, thanh nút, dải `Đang xem chi tiết`, thanh phân trang và Toast.
    - Khi kết xuất thành công, Hệ thống tải tệp về máy người dùng và hiển thị [MSG-SUC-SYS-005] dạng Toast.

<a id="bckq-bpbd-qt11"></a>
11. **Tham số không hợp lệ:** Khi `Từ ngày` hoặc `Đến ngày` rơi vào một trong các trường hợp lỗi của chức năng `Tìm kiếm` tại MH01, Hệ thống không cập nhật biểu. Ô ngày bị lỗi có viền đỏ, thông điệp lỗi hiển thị dạng Inline dưới ô. Biểu đang hiển thị giữ nguyên kết quả của lần tìm kiếm hợp lệ gần nhất.

---

<a id="bckq-bpbd-mh01"></a>
#### 4.3.2.30.2. MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian

##### 4.3.2.30.2.1. Màn hình

![MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật](images/BCKQ_BPBD_MH01_Xay_dung_thi_hanh_phap_luat.png)

<a id="bckq-bpbd-mh01-mo-ta"></a>
##### 4.3.2.30.2.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề màn hình | String(255) | - | `Báo cáo xây dựng & thi hành pháp luật ĐKBPBĐ` | Control UI: Label.<br>- Vị trí: thanh tiêu đề đầu trang, chữ xanh đậm.<br>- Dòng dưới tiêu đề ghi tên đầy đủ của Use case kèm mã, ví dụ `Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian (UC292).` |
| **I. Khối Bộ lọc tìm kiếm** | - | - | - | Control UI: Section.<br>- Các trường xếp trên một lưới 04 cột rộng bằng nhau.<br>- Hàng 1: `Kỳ báo cáo`, `Năm`, `Tháng, quý`, `Thống kê theo`.<br>- Hàng 2: `Từ ngày`, `Đến ngày`, `Lĩnh vực công tác`, `Đơn vị thực hiện`.<br>- Hàng 3 (khối Tham số mở rộng): `Nhóm công việc`, `Cán bộ phụ trách`, `Tình hình thực hiện`, `Từ khóa`.<br>- Hàng nút ở dưới cùng: nút `Tham số mở rộng` bên trái; nút `Xóa bộ lọc` và `Tìm kiếm` bên phải. |
| Kỳ báo cáo | Enum(String(50)) | Có | `Năm` | Control UI: Combobox.<br>Gồm:<br>+ `Tháng`<br>+ `Quý`<br>+ `6 tháng`<br>+ `9 tháng`<br>+ `Năm`<br>+ `Tùy chọn khoảng thời gian`<br>- Cách tính `Từ ngày`, `Đến ngày` theo [Quy tắc chung số 3 - Kỳ báo cáo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt03). |
| Năm | Integer(4) | Có | Năm hiện tại | Control UI: Combobox.<br>- Gồm các năm từ năm hiện tại trở về trước tới năm có việc sớm nhất trên Hệ thống, năm mới nhất lên đầu.<br>- Disabled khi `Kỳ báo cáo` là `Tùy chọn khoảng thời gian`. |
| Tháng, quý | Enum(String(50)) | Tùy điều kiện | Theo ngày hiện tại | Control UI: Combobox.<br>- Nhãn và giá trị đổi theo `Kỳ báo cáo`:<br>+ `Tháng`: nhãn `Tháng`, gồm `Tháng 1` đến `Tháng 12`, mặc định tháng hiện tại.<br>+ `Quý`: nhãn `Quý`, gồm `Quý I`, `Quý II`, `Quý III`, `Quý IV`, mặc định quý hiện tại.<br>+ `6 tháng`: nhãn `Kỳ 6 tháng`, gồm `6 tháng đầu năm`, `6 tháng cuối năm`, mặc định kỳ chứa ngày hiện tại.<br>- Với `9 tháng`, `Năm`, `Tùy chọn khoảng thời gian`: nhãn `Tháng, quý`, ô để trống và Disabled. |
| Thống kê theo | Enum(String(100)) | Có | `Lĩnh vực công tác` | Control UI: Combobox.<br>Gồm:<br>+ `Lĩnh vực công tác`<br>+ `Đơn vị thực hiện`<br>+ `Cán bộ phụ trách`<br>+ `Tháng`<br>- Quyết định các dòng của bảng ở Phần I theo [Quy tắc chung số 6 - Thống kê theo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt06). |
| Từ ngày | Date | Có | `01/01/<năm hiện tại>` | Control UI: Datepicker.<br>- Định dạng `dd/mm/yyyy`, có biểu tượng lịch.<br>- Hệ thống tự điền theo `Kỳ báo cáo`; Disabled trừ khi `Kỳ báo cáo` là `Tùy chọn khoảng thời gian`. |
| Đến ngày | Date | Có | `31/12/<năm hiện tại>` | Control UI: Datepicker.<br>- Giống trường `Từ ngày`.<br>- Được phép sau ngày hiện tại. Khi đó số liệu đúng hạn, quá hạn tính tới ngày hiện tại theo [Quy tắc chung số 5 - Tình hình thực hiện - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt05). |
| Lĩnh vực công tác | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tham mưu xây dựng VBQPPL; chương trình, kế hoạch công tác; rà soát, hệ thống hóa, hợp nhất VBQPPL và pháp điển`<br>+ `Kiểm tra chuyên ngành về đăng ký BPBĐ; theo dõi thi hành pháp luật`<br>+ `Hướng dẫn chuyên môn, nghiệp vụ; thẩm định, góp ý dự thảo`<br>+ `Tập huấn, hội nghị, hội thảo, tọa đàm; nghiên cứu khoa học`<br>+ `Tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh`<br>+ `Hợp tác quốc tế, cải cách hành chính, cải cách tư pháp`<br>+ `Công tác khác theo phân công của lãnh đạo đơn vị`<br>- Mỗi lĩnh vực tương ứng một báo cáo từ MH02 đến MH08, theo đúng thứ tự trên. |
| Đơn vị thực hiện | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Gồm `Tất cả` và các đơn vị thuộc Cục Đăng ký giao dịch bảo đảm và Bồi thường nhà nước, ví dụ `Văn phòng Cục` và các Trung tâm theo [Trung tâm giao dịch bảo đảm - Danh mục dữ liệu dùng chung - Tổng quan và quy tắc chung](../../Tai%20lieu%20tong%20hop/00_Tong_quan_va_Quy_tac_chung.md#dm-08) [DM_08].<br>- Giá trị mặc định và trạng thái theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt01). |
| **I.1. Khối Tham số mở rộng** | - | - | - | Control UI: Section.<br>- Vị trí: hàng thứ ba của lưới bộ lọc.<br>- Mặc định ẩn. Khối hiển thị khi người dùng click nút `Tham số mở rộng`. |
| Nhóm công việc | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và các nhóm công việc của mọi lĩnh vực, theo thứ tự lĩnh vực rồi theo thứ tự nhóm ghi tại trường thứ nhất của bảng trạng thái từ MH02 đến MH08, ví dụ `Xây dựng văn bản quy phạm pháp luật`, `Chương trình, kế hoạch công tác`. |
| Cán bộ phụ trách | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>- Gồm `Tất cả` và họ tên các cán bộ thuộc phạm vi dữ liệu của người dùng, sắp xếp theo thứ tự chữ cái.<br>- Lọc theo cán bộ phụ trách ghi tại chức năng nguồn của việc. |
| Tình hình thực hiện | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Hoàn thành đúng hạn`<br>+ `Hoàn thành quá hạn`<br>+ `Đang thực hiện, trong hạn`<br>+ `Đang thực hiện, quá hạn`<br>+ `Chưa thực hiện`<br>- Cách xếp nhóm theo [Quy tắc chung số 5 - Tình hình thực hiện - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt05). |
| Từ khóa | String(255) | Không | Để trống | Control UI: Input text.<br>- Placeholder: `Nhập mã hồ sơ hoặc tên công việc...`.<br>- Tìm gần đúng, không phân biệt chữ hoa, chữ thường, trong `Mã hồ sơ` và tên công việc. |
| **II. Thanh nút kết xuất** | - | - | - | Control UI: Section.<br>- Vị trí: ngay trên biểu báo cáo.<br>- Bên trái là dòng `Có <số việc> việc trong kỳ báo cáo`, số việc in đậm, bằng cột (3) của dòng `Tổng cộng`.<br>- Bên phải là ba nút `Kết xuất Excel`, `Xuất PDF`, `In báo cáo`. |
| **III. Khối Biểu báo cáo** | - | - | - | Control UI: Section.<br>- Nền trắng, trình bày theo thể thức văn bản hành chính. |
| Phần đầu biểu | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bên trái: `BỘ TƯ PHÁP`, dưới là `CỤC ĐĂNG KÝ GIAO DỊCH BẢO ĐẢM VÀ BỒI THƯỜNG NHÀ NƯỚC` in đậm, có gạch ngang ngắn bên dưới.<br>- Bên phải: `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM` in đậm, dưới là `Độc lập - Tự do - Hạnh phúc` in đậm, có gạch ngang ngắn bên dưới. |
| Tiêu đề biểu | String(500) | - | `BÁO CÁO CÁC CÔNG TÁC XÂY DỰNG VÀ TỔ CHỨC THI HÀNH PHÁP LUẬT VỀ BẢO ĐẢM THỰC HIỆN NGHĨA VỤ, ĐĂNG KÝ BIỆN PHÁP BẢO ĐẢM THEO THỜI GIAN` | Control UI: Label.<br>- In hoa, in đậm, căn giữa, dưới phần đầu biểu. |
| Dòng kỳ báo cáo | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- In nghiêng, căn giữa.<br>- Mẫu: `Kỳ báo cáo: <tên kỳ> (từ ngày <Từ ngày> đến ngày <Đến ngày>)`, ví dụ `Kỳ báo cáo: Quý II năm 2026 (từ ngày 01/04/2026 đến ngày 30/06/2026)`.<br>- Với `Tùy chọn khoảng thời gian`: `Kỳ báo cáo: Từ ngày <Từ ngày> đến ngày <Đến ngày>`. |
| Dòng phạm vi | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- In nghiêng, căn giữa, dưới dòng kỳ báo cáo.<br>- Liệt kê các tham số lọc khác `Tất cả`, cách nhau bằng dấu `;`, ví dụ `Lĩnh vực công tác: Tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh; Đơn vị thực hiện: Tất cả đơn vị`.<br>- `Đơn vị thực hiện` luôn có mặt; khi chọn `Tất cả` thì ghi `Tất cả đơn vị`. |
| Tiêu đề Phần I | String(100) | - | `Phần I. Tổng hợp kết quả thực hiện` | Control UI: Label.<br>- In đậm. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Việc` | Control UI: Label.<br>- Vị trí: bên phải, in nghiêng, ngay trên bảng Phần I.<br>- Đơn vị đếm của từng báo cáo theo [Quy tắc chung số 2 - Nguồn dữ liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt02). |
| Bảng tổng hợp | Data grid | - | - | Control UI: Data grid.<br>- Kẻ ô đủ các cạnh, tiêu đề cột nền xám nhạt, mỗi tiêu đề trên một dòng.<br>- Hàng tiêu đề trên có các nhóm gộp: `Trong đó` (cột 4, 5), `Đã hoàn thành` (cột 6 đến 8), `Đang thực hiện` (cột 9 đến 11).<br>- Dưới hàng tiêu đề là hàng đánh số cột `(1)`, `(2)`, `(3)`…, chữ nghiêng.<br>- Ngay dưới hàng đánh số cột là dòng `Tổng cộng`, rồi tới các dòng theo [Quy tắc chung số 6 - Thống kê theo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt06).<br>- Bảng rộng hơn khung thì cuộn ngang. |
| (1) STT | String(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Căn giữa. Dòng lớn đánh số La Mã, dòng con đánh số `<số dòng lớn>.<số dòng con>`. |
| (2) Chiều thống kê | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tiêu đề cột là tên chiều đang chọn tại `Thống kê theo`.<br>- Với `Lĩnh vực công tác`: dòng lớn là tên lĩnh vực, dòng con là tên nhóm công việc của lĩnh vực đó. |
| (3) Tổng số | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số việc được tính vào kỳ báo cáo theo [Quy tắc chung số 4 - Việc được tính vào kỳ báo cáo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt04). |
| (4) Kỳ trước chuyển sang | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số việc có `Ngày bắt đầu` trước `Từ ngày`. |
| (5) Phát sinh trong kỳ | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số việc có `Ngày bắt đầu` trong kỳ báo cáo. |
| (6) Đã hoàn thành - Tổng | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Bằng (7) + (8). |
| (7) Đã hoàn thành - Đúng hạn | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số việc thuộc nhóm `Hoàn thành đúng hạn`. |
| (8) Đã hoàn thành - Quá hạn | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số việc thuộc nhóm `Hoàn thành quá hạn`. |
| (9) Đang thực hiện - Tổng | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Bằng (10) + (11). |
| (10) Đang thực hiện - Trong hạn | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số việc thuộc nhóm `Đang thực hiện, trong hạn`. |
| (11) Đang thực hiện - Quá hạn | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số việc thuộc nhóm `Đang thực hiện, quá hạn`. |
| (12) Chưa thực hiện | Integer(10) | - | Hệ thống tự sinh | Control UI: Link.<br>- Số việc thuộc nhóm `Chưa thực hiện`. |
| Các cột chỉ số riêng | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chỉ có ở MH02, MH03, MH05, MH06, MH07; MH01 không có.<br>- Đánh số tiếp từ (13), tên và cách tính ghi tại màn hình tương ứng.<br>- Cộng giá trị của các việc trên dòng. |
| Tỷ lệ hoàn thành (%) | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cột cuối của bảng. Tại MH01 là cột (13).<br>- Bằng (6) / (3) × 100. Dòng có (3) bằng 0 hiển thị `-`. |
| Ghi chú | String(1000) | - | Hệ thống tự sinh | Control UI: Label.<br>- Vị trí: dưới bảng Phần I. Dòng đầu là `Ghi chú:` in đậm, mỗi câu sau là một dòng bắt đầu bằng `- `:<br>+ `Số liệu gồm các <đơn vị đếm> còn thực hiện trong kỳ: bắt đầu trước hoặc trong kỳ, chưa hoàn thành trước ngày đầu kỳ. <Đơn vị đếm> đã hủy hoặc dừng thực hiện không tính.`<br>+ `(3) = (4) + (5) = (6) + (9) + (12); (6) = (7) + (8); (9) = (10) + (11).`<br>+ `Đúng hạn, quá hạn tính theo <tên cột hạn>, đến ngày <ngày chốt số liệu>.`; khi kỳ chưa kết thúc, thêm `(kỳ báo cáo chưa kết thúc)` trước dấu chấm.<br>+ `Tỷ lệ hoàn thành (<số cột>) = (6) / (3) × 100.`<br>+ `Nguồn số liệu: <chức năng nguồn>. Click vào một số liệu để xem danh sách chi tiết ở Phần II.` |
| Tiêu đề Phần II | String(100) | - | `Phần II. Danh sách chi tiết` | Control UI: Label.<br>- In đậm. |
| Dải đang xem chi tiết | String(500) | - | Ẩn | Control UI: Alert.<br>- Nền xanh nhạt, có biểu tượng phễu lọc.<br>- Chỉ hiển thị khi người dùng đã click một ô số liệu ở Phần I, theo [Quy tắc chung số 7 - Xem chi tiết số liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt07).<br>- Bên phải có nút `Xem tất cả`. |
| Bảng danh sách chi tiết | Data grid | - | - | Control UI: Data grid.<br>- Mỗi dòng là một việc, mặc định sắp xếp theo `Ngày bắt đầu` tăng dần.<br>- Người dùng click tiêu đề cột `Mã hồ sơ`, `Ngày bắt đầu`, `Hạn hoàn thành` để sắp xếp tăng dần, click lần nữa để sắp xếp giảm dần.<br>- Rê chuột lên dòng thì con trỏ thành bàn tay; click dòng để mở MH09.<br>- Bảng rộng hơn khung thì cuộn ngang. |
| STT | Integer(5) | - | Hệ thống tự sinh | Control UI: Label.<br>- Số thứ tự liên tục qua các trang. |
| Mã hồ sơ | String(50) | - | Hệ thống tự sinh | Control UI: Label.<br>- Mã của việc tại chức năng nguồn, in đậm. |
| Tên công việc | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Dòng trên là tên việc, in đậm. Dòng dưới, chữ xám nhỏ, là nhóm công việc của việc. |
| Lĩnh vực công tác | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tên lĩnh vực của việc. Tại MH02 đến MH08, tiêu đề cột là tên chiều thứ nhất của màn hình. |
| Đơn vị thực hiện | String(255) | - | Hệ thống tự sinh | Control UI: Label. |
| Cán bộ phụ trách | String(255) | - | Hệ thống tự sinh | Control UI: Label. |
| Ngày bắt đầu | Date | - | Hệ thống tự sinh | Control UI: Label.<br>- Ngày bắt đầu của việc tại chức năng nguồn. Tiêu đề cột đổi theo màn hình, ví dụ `Ngày tiếp nhận` tại MH06. |
| Hạn hoàn thành | Date | - | Hệ thống tự sinh | Control UI: Label.<br>- Hạn của việc tại chức năng nguồn. Tiêu đề cột đổi theo màn hình, ví dụ `Hạn giải quyết` tại MH06. |
| Ngày hoàn thành | Date | - | Hệ thống tự sinh | Control UI: Label.<br>- Để trống khi việc chưa hoàn thành tại ngày chốt số liệu. Tiêu đề cột đổi theo màn hình, ví dụ `Ngày trả lời` tại MH06. |
| Trạng thái hiện tại | String(100) | - | Hệ thống tự sinh | Control UI: Badge.<br>- Trạng thái của việc tại chức năng nguồn ở thời điểm xem báo cáo.<br>- Màu theo nhóm trạng thái: xám cho nhóm «Chưa thực hiện», xanh dương cho nhóm «Đang thực hiện», xanh lá cho nhóm «Hoàn thành». |
| Tình hình thực hiện | String(50) | - | Hệ thống tự sinh | Control UI: Badge.<br>- Nhóm tình hình tại ngày chốt số liệu theo [Quy tắc chung số 5 - Tình hình thực hiện - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt05).<br>- Màu: `Hoàn thành đúng hạn` xanh lá, `Hoàn thành quá hạn` cam, `Đang thực hiện, trong hạn` xanh dương, `Đang thực hiện, quá hạn` đỏ, `Chưa thực hiện` xám. |
| Thanh phân trang | - | - | 10 dòng mỗi trang | Control UI: Pagination.<br>- Bên trái: `Số dòng hiển thị` với các giá trị `10`, `20`, `50`, `100`, rồi dòng `Hiển thị <a>-<b> trong tổng số <n> bản ghi`.<br>- Bên phải: nút về trang đầu, trang trước, tối đa 05 nút số trang, trang sau, trang cuối. Nút trang đang chọn nền xanh đậm. |
| Khối ký | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bên trái: `NGƯỜI LẬP BIỂU`, `(Ký, ghi rõ họ tên)`, họ tên người dùng đang đăng nhập.<br>- Bên phải: `Ngày <dd> tháng <mm> năm <yyyy>` là ngày hiện tại, `THỦ TRƯỞNG ĐƠN VỊ`, `(Ký, ghi rõ họ tên, đóng dấu)`. |

<a id="bckq-bpbd-mh01-chuc-nang"></a>
##### 4.3.2.30.2.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Mở màn hình | - | Khi người dùng click menu của báo cáo, Hệ thống đặt bộ lọc theo giá trị mặc định và hiển thị biểu như TH Hợp lệ của chức năng `Tìm kiếm`. |
| 2 | Chọn kỳ báo cáo | Combobox | Khi người dùng đổi `Kỳ báo cáo`, Hệ thống đổi nhãn và giá trị của trường `Tháng, quý`, đặt giá trị mặc định cho trường này và tự điền `Từ ngày`, `Đến ngày` theo [Quy tắc chung số 3 - Kỳ báo cáo - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt03). Khi người dùng đổi `Năm` hoặc `Tháng, quý`, Hệ thống tính lại `Từ ngày`, `Đến ngày`. Biểu chỉ cập nhật khi người dùng click `Tìm kiếm`. |
| 3 | Tham số mở rộng | Link | Nút dạng chữ xanh, có biểu tượng thanh trượt và mũi tên. Khi khối Tham số mở rộng đang ẩn, người dùng click thì Hệ thống hiển thị khối và đổi mũi tên thành hướng lên. Người dùng click lần nữa thì Hệ thống ẩn khối và đổi mũi tên thành hướng xuống. Giá trị đã chọn trong khối được giữ nguyên khi ẩn. |
| 4 | Tìm kiếm | Button | Nút chính, có biểu tượng kính lúp.<br>**TH1 - Bỏ trống trường bắt buộc:** `Từ ngày` hoặc `Đến ngày` để trống (chỉ xảy ra khi `Kỳ báo cáo` là `Tùy chọn khoảng thời gian`). Hệ thống hiển thị [MSG-ERR-VAL-001] dạng Inline dưới ô bị trống. Không cập nhật biểu.<br>**TH2 - Dữ liệu sai định dạng:** ô ngày không đúng định dạng `dd/mm/yyyy` hoặc là ngày không có thật, ví dụ `31/02/2026`. Hệ thống hiển thị `"Ngày không đúng định dạng dd/mm/yyyy."` dạng Inline dưới ô đó. Không cập nhật biểu.<br>**TH3 - Khoảng ngày không hợp lệ:** `Từ ngày` sau `Đến ngày`. Hệ thống hiển thị [MSG-ERR-VAL-007] dạng Inline dưới ô `Từ ngày`. Không cập nhật biểu.<br>**TH4 - Không có dữ liệu trả về:** Hệ thống hiển thị biểu theo [Quy tắc chung số 9 - Không có dữ liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt09) và hiển thị [MSG-INF-SYS-001] dạng Toast.<br>**TH Hợp lệ:** Hệ thống thực hiện:<br>- Bỏ viền đỏ và thông điệp lỗi của các ô ngày.<br>- Tính lại Phần I và Phần II theo kỳ báo cáo, `Thống kê theo` và mọi tham số lọc đang chọn.<br>- Cập nhật dòng kỳ báo cáo, dòng phạm vi, `Ghi chú`, dòng `Có <số việc> việc trong kỳ báo cáo`.<br>- Bỏ lọc chi tiết của [Quy tắc chung số 7 - Xem chi tiết số liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt07) nếu đang có, bảng Phần II về trang 1. |
| 5 | Xóa bộ lọc | Button | Nút phụ, có biểu tượng phễu gạch chéo. Hệ thống đặt lại mọi trường của khối bộ lọc về giá trị mặc định: `Kỳ báo cáo` về `Năm`, `Năm` về năm hiện tại, `Thống kê theo` về chiều thứ nhất, `Từ khóa` để trống, mọi trường lọc khác về `Tất cả`, riêng `Đơn vị thực hiện` theo [Quy tắc chung số 1 - Phạm vi dữ liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt01). Hệ thống bỏ lỗi Inline của các ô ngày, rồi cập nhật biểu như TH Hợp lệ của `Tìm kiếm`. |
| 6 | Xem chi tiết số liệu | Link | Người dùng click một ô số liệu lớn hơn 0 ở các cột (3) đến (12) của Phần I. Hệ thống thực hiện theo [Quy tắc chung số 7 - Xem chi tiết số liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt07). Ô số liệu cũng mở được bằng phím `Enter` hoặc phím cách khi ô đang được chọn bằng phím `Tab`. |
| 7 | Xem tất cả | Button | Nút trong dải `Đang xem chi tiết`. Hệ thống bỏ lọc chi tiết, ẩn dải, bỏ tô nền ô đã chọn ở Phần I và hiển thị lại mọi việc của báo cáo ở Phần II, về trang 1. |
| 8 | Xem thông tin chi tiết công việc | Click dòng | Người dùng click một dòng của bảng ở Phần II. Hệ thống mở [MH09 - Popup Thông tin chi tiết công việc - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh09) của việc đó. |
| 9 | Sắp xếp và phân trang | Link, Combobox | Người dùng click tiêu đề cột có biểu tượng sắp xếp để đổi thứ tự, đổi `Số dòng hiển thị` hoặc click nút trang. Hệ thống vẽ lại bảng Phần II; khi đổi `Số dòng hiển thị`, bảng về trang 1. |
| 10 | Kết xuất Excel | Button | Nút viền xanh lá, có biểu tượng tệp Excel.<br>**TH1 - Không có dữ liệu trả về:** theo [Quy tắc chung số 9 - Không có dữ liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt09).<br>**TH Hợp lệ:** Hệ thống hiển thị màn chờ `Đang kết xuất tệp Excel`, tạo tệp Excel theo [Quy tắc chung số 10 - Kết xuất và In - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt10), tiền tố tên tệp `BC_Xay_dung_thi_hanh_phap_luat`. Tệp có hai phần: bảng Phần I và bảng Phần II. |
| 11 | Xuất PDF | Button | Nút viền đỏ, có biểu tượng tệp PDF. Giống chức năng `Kết xuất Excel`. Khác: màn chờ có tiêu đề `Đang xuất PDF` và Hệ thống tạo tệp `.pdf` theo [Quy tắc chung số 10 - Kết xuất và In - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt10). |
| 12 | In báo cáo | Button | Nút viền xanh dương, có biểu tượng máy in.<br>**TH1 - Không có dữ liệu trả về:** theo [Quy tắc chung số 9 - Không có dữ liệu - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt09).<br>**TH Hợp lệ:** Hệ thống mở hộp thoại in của trình duyệt với nội dung biểu theo [Quy tắc chung số 10 - Kết xuất và In - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt10). |

---


<a id="bckq-bpbd-mh02"></a>
#### 4.3.2.30.3. MH02 - Báo cáo kết quả công tác tham mưu xây dựng văn bản quy phạm pháp luật, chương trình, kế hoạch công tác, rà soát và pháp điển

##### 4.3.2.30.3.1. Màn hình

![MH02 - Báo cáo kết quả công tác tham mưu xây dựng văn bản](images/BCKQ_BPBD_MH02_Tham_muu_xay_dung_van_ban.png)

<a id="bckq-bpbd-mh02-mo-ta"></a>
##### 4.3.2.30.3.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường dùng chung | - | - | - | Giống [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-mo-ta), trừ các dòng dưới. |
| Tiêu đề màn hình | String(255) | - | `Báo cáo công tác tham mưu xây dựng văn bản & KH` | Control UI: Label.<br>- Dòng dưới tiêu đề: tên đầy đủ của UC293 kèm mã. |
| Tiêu đề biểu | String(500) | - | `BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC THAM MƯU XÂY DỰNG VĂN BẢN QUY PHẠM PHÁP LUẬT; CHƯƠNG TRÌNH, KẾ HOẠCH CÔNG TÁC; RÀ SOÁT, HỆ THỐNG HÓA, HỢP NHẤT VĂN BẢN QUY PHẠM PHÁP LUẬT VÀ PHÁP ĐIỂN HỆ THỐNG QUY PHẠM PHÁP LUẬT` | Control UI: Label. |
| Nhóm công việc (chiều thứ nhất) | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Xây dựng văn bản quy phạm pháp luật`<br>+ `Chương trình, kế hoạch công tác`<br>+ `Rà soát, hệ thống hóa, hợp nhất VBQPPL và pháp điển`<br>- Tương ứng ba tab của chức năng nguồn. |
| Loại văn bản, loại công việc (chiều thứ hai) | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm `Tất cả` và:<br>+ Của nhóm `Xây dựng văn bản quy phạm pháp luật`: `Nghị định`, `Thông tư`, `Quyết định của Thủ tướng Chính phủ`.<br>+ Của nhóm `Chương trình, kế hoạch công tác`: `Kế hoạch năm`, `Kế hoạch chuyên đề`, `Chương trình công tác`.<br>+ Của nhóm `Rà soát, hệ thống hóa, hợp nhất VBQPPL và pháp điển`: `Rà soát`, `Hệ thống hóa`, `Hợp nhất`, `Pháp điển`. |
| Bảng trạng thái | - | - | - | Control UI: Hidden.<br>- Nhóm `Xây dựng văn bản quy phạm pháp luật`: «Chưa thực hiện» là `Chưa thực hiện`; «Đang thực hiện» là `Đang soạn thảo`, `Đang lấy ý kiến`, `Đang thẩm định`; «Hoàn thành» là `Đã ban hành`; «Không tính» là `Dừng thực hiện`.<br>- Nhóm `Chương trình, kế hoạch công tác`: «Chưa thực hiện» là `Chưa thực hiện`; «Đang thực hiện» là `Đang triển khai`; «Hoàn thành» là `Đã hoàn thành`; «Không tính» là `Hủy`.<br>- Nhóm `Rà soát, hệ thống hóa, hợp nhất VBQPPL và pháp điển`: «Chưa thực hiện» là `Chưa thực hiện`; «Đang thực hiện» là `Đang thực hiện`; «Hoàn thành» là `Đã hoàn thành`. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Việc` | Control UI: Label. |
| (13) Số văn bản kiến nghị sửa đổi, bổ sung, bãi bỏ | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng số văn bản có kết quả rà soát là cần sửa đổi, bổ sung, bãi bỏ hoặc thay thế, ghi tại các hồ sơ rà soát đã hoàn thành trên dòng. |
| (14) Tỷ lệ hoàn thành (%) | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bằng (6) / (3) × 100. |
| Tiền tố tên tệp | String(100) | - | `BC_Tham_muu_xay_dung_van_ban` | Control UI: Hidden. Dùng tại chức năng `Kết xuất Excel`, `Xuất PDF`. |

<a id="bckq-bpbd-mh02-chuc-nang"></a>
##### 4.3.2.30.3.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng tại [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-chuc-nang). Tiền tố tên tệp theo dòng `Tiền tố tên tệp` ở bảng trên. |

---

<a id="bckq-bpbd-mh03"></a>
#### 4.3.2.30.4. MH03 - Báo cáo kết quả công tác kiểm tra chuyên ngành và theo dõi thi hành pháp luật

##### 4.3.2.30.4.1. Màn hình

![MH03 - Báo cáo kết quả công tác kiểm tra chuyên ngành và theo dõi thi hành pháp luật](images/BCKQ_BPBD_MH03_Kiem_tra_theo_doi_thi_hanh.png)

<a id="bckq-bpbd-mh03-mo-ta"></a>
##### 4.3.2.30.4.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường dùng chung | - | - | - | Giống [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-mo-ta), trừ các dòng dưới. |
| Tiêu đề màn hình | String(255) | - | `Báo cáo kiểm tra chuyên ngành & theo dõi thi hành` | Control UI: Label.<br>- Dòng dưới tiêu đề: tên đầy đủ của UC294 kèm mã. |
| Tiêu đề biểu | String(500) | - | `BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC KIỂM TRA CHUYÊN NGÀNH VỀ ĐĂNG KÝ BPBĐ; THEO DÕI VIỆC THI HÀNH PHÁP LUẬT VỀ BẢO ĐẢM THỰC HIỆN NGHĨA VỤ, ĐĂNG KÝ BPBĐ` | Control UI: Label. |
| Loại hoạt động (chiều thứ nhất) | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Kiểm tra chuyên ngành về đăng ký biện pháp bảo đảm`<br>+ `Theo dõi việc thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm` |
| Hình thức (chiều thứ hai) | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm `Tất cả` và:<br>+ Của loại kiểm tra: `Kiểm tra theo kế hoạch`, `Kiểm tra đột xuất`.<br>+ Của loại theo dõi: `Theo dõi chung`, `Theo dõi chuyên đề`. |
| Bảng trạng thái | - | - | - | Control UI: Hidden.<br>- Trạng thái của kế hoạch tại chức năng nguồn: «Chưa thực hiện» là `Dự thảo`, `Đã ban hành`; «Đang thực hiện» là `Đang thực hiện`; «Hoàn thành» là `Hoàn thành`; «Không tính» là `Hủy`.<br>- `Ngày bắt đầu` là ngày bắt đầu của thời gian thực hiện kế hoạch; `Hạn hoàn thành` là ngày kết thúc của thời gian thực hiện kế hoạch. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Kế hoạch` | Control UI: Label. |
| (13) Số đơn vị được kiểm tra, theo dõi | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng số đơn vị được kiểm tra, theo dõi trong danh sách đợt của các kế hoạch trên dòng. |
| (14) Số sai phạm, tồn tại phát hiện | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng `Số sai phạm` tại kết quả kiểm tra, theo dõi của các kế hoạch đã hoàn thành trên dòng. |
| (15) Số kiến nghị xử lý | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng số kiến nghị xử lý ghi tại kết luận, báo cáo kiểm tra của các kế hoạch đã hoàn thành trên dòng. |
| (16) Tỷ lệ hoàn thành (%) | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bằng (6) / (3) × 100. |
| Tiền tố tên tệp | String(100) | - | `BC_Kiem_tra_theo_doi_thi_hanh` | Control UI: Hidden. |

<a id="bckq-bpbd-mh03-chuc-nang"></a>
##### 4.3.2.30.4.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng tại [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-chuc-nang). Tiền tố tên tệp theo dòng `Tiền tố tên tệp` ở bảng trên. |

---

<a id="bckq-bpbd-mh04"></a>
#### 4.3.2.30.5. MH04 - Báo cáo kết quả công tác hướng dẫn chuyên môn, nghiệp vụ và thẩm định, góp ý dự thảo

##### 4.3.2.30.5.1. Màn hình

![MH04 - Báo cáo kết quả công tác hướng dẫn chuyên môn, nghiệp vụ và thẩm định](images/BCKQ_BPBD_MH04_Huong_dan_tham_dinh.png)

<a id="bckq-bpbd-mh04-mo-ta"></a>
##### 4.3.2.30.5.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường dùng chung | - | - | - | Giống [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-mo-ta), trừ các dòng dưới. |
| Tiêu đề màn hình | String(255) | - | `Báo cáo hướng dẫn nghiệp vụ & thẩm định` | Control UI: Label.<br>- Dòng dưới tiêu đề: tên đầy đủ của UC295 kèm mã. |
| Tiêu đề biểu | String(500) | - | `BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC HƯỚNG DẪN CHUYÊN MÔN, NGHIỆP VỤ VỀ BẢO ĐẢM THỰC HIỆN NGHĨA VỤ, ĐĂNG KÝ BPBĐ; THẨM ĐỊNH, GÓP Ý DỰ THẢO ĐỀ ÁN, DỰ ÁN, VĂN BẢN` | Control UI: Label. |
| Nhóm công việc (chiều thứ nhất) | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Hướng dẫn chuyên môn, nghiệp vụ`<br>+ `Thẩm định, góp ý dự thảo đề án, dự án, văn bản` |
| Loại hồ sơ (chiều thứ hai) | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm `Tất cả` và:<br>+ Của nhóm hướng dẫn: `Trả lời vướng mắc`, `Văn bản hướng dẫn nghiệp vụ`.<br>+ Của nhóm thẩm định, góp ý: `Thẩm định đề án`, `Góp ý dự thảo văn bản`, `Thẩm định dự án`. |
| Bảng trạng thái | - | - | - | Control UI: Hidden.<br>- Nhóm `Hướng dẫn chuyên môn, nghiệp vụ`: «Chưa thực hiện» là `Mới tiếp nhận`, `Chờ xử lý`; «Đang thực hiện» là `Đang xử lý`; «Hoàn thành» là `Đã ban hành văn bản trả lời`.<br>- Nhóm `Thẩm định, góp ý dự thảo đề án, dự án, văn bản`: «Chưa thực hiện» là `Mới tiếp nhận`; «Đang thực hiện» là `Đang thẩm định`; «Hoàn thành» là `Đã hoàn thành ban hành văn bản góp ý`.<br>- Trạng thái `Quá hạn` của chức năng nguồn không là nhóm riêng: hồ sơ quá hạn được xếp theo [Quy tắc chung số 5 - Tình hình thực hiện - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-qt05).<br>- `Ngày bắt đầu` là ngày tiếp nhận hồ sơ; `Hạn hoàn thành` là hạn xử lý hoặc hạn hoàn thành của hồ sơ; `Ngày hoàn thành` là ngày ban hành văn bản trả lời, văn bản thẩm định, góp ý. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Hồ sơ` | Control UI: Label. |
| (13) Tỷ lệ hoàn thành (%) | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Màn hình không có cột chỉ số riêng. Bằng (6) / (3) × 100. |
| Tiền tố tên tệp | String(100) | - | `BC_Huong_dan_tham_dinh` | Control UI: Hidden. |

<a id="bckq-bpbd-mh04-chuc-nang"></a>
##### 4.3.2.30.5.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng tại [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-chuc-nang). Tiền tố tên tệp theo dòng `Tiền tố tên tệp` ở bảng trên. |

---

<a id="bckq-bpbd-mh05"></a>
#### 4.3.2.30.6. MH05 - Báo cáo kết quả công tác tập huấn, hội nghị, hội thảo, tọa đàm và nghiên cứu khoa học

##### 4.3.2.30.6.1. Màn hình

![MH05 - Báo cáo kết quả công tác tập huấn, hội nghị, hội thảo, tọa đàm và nghiên cứu khoa học](images/BCKQ_BPBD_MH05_Tap_huan_nghien_cuu_khoa_hoc.png)

<a id="bckq-bpbd-mh05-mo-ta"></a>
##### 4.3.2.30.6.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường dùng chung | - | - | - | Giống [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-mo-ta), trừ các dòng dưới. |
| Tiêu đề màn hình | String(255) | - | `Báo cáo tập huấn, hội nghị, hội thảo & nghiên cứu khoa học` | Control UI: Label.<br>- Dòng dưới tiêu đề: tên đầy đủ của UC296 kèm mã. |
| Tiêu đề biểu | String(500) | - | `BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC TẬP HUẤN, HỘI NGHỊ, HỘI THẢO, TỌA ĐÀM; NGHIÊN CỨU KHOA HỌC TRONG LĨNH VỰC BẢO ĐẢM THỰC HIỆN NGHĨA VỤ, ĐĂNG KÝ BPBĐ` | Control UI: Label. |
| Nhóm công việc (chiều thứ nhất) | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Tập huấn, hội nghị, hội thảo, tọa đàm`<br>+ `Nghiên cứu khoa học` |
| Phân loại (chiều thứ hai) | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm `Tất cả` và:<br>+ Của nhóm tập huấn: `Tập huấn`, `Hội nghị`, `Hội thảo`, `Tọa đàm`.<br>+ Của nhóm nghiên cứu khoa học: `Đề tài cấp Bộ`, `Đề tài cấp cơ sở`. |
| Bảng trạng thái | - | - | - | Control UI: Hidden.<br>- Nhóm `Tập huấn, hội nghị, hội thảo, tọa đàm`: «Chưa thực hiện» là `Chưa tổ chức`; «Đang thực hiện» là `Đang chuẩn bị`; «Hoàn thành» là `Đã tổ chức`; «Không tính» là `Hủy`.<br>- Nhóm `Nghiên cứu khoa học`: «Chưa thực hiện» là `Chưa triển khai`; «Đang thực hiện» là `Đang nghiên cứu`; «Hoàn thành» là `Đã nghiệm thu`.<br>- `Ngày bắt đầu`, `Hạn hoàn thành` là ngày bắt đầu, ngày kết thúc của thời gian dự kiến tại kế hoạch hoặc đề tài. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Việc` | Control UI: Label. |
| (13) Số lượt người tham dự | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng số người tham dự thực tế của các hoạt động tập huấn, hội nghị, hội thảo, tọa đàm đã tổ chức trên dòng. Đề tài nghiên cứu khoa học không có giá trị này. |
| (14) Kinh phí thực hiện (triệu đồng) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng kinh phí thực hiện của các việc đã hoàn thành trên dòng, đơn vị triệu đồng. |
| (15) Tỷ lệ hoàn thành (%) | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bằng (6) / (3) × 100. |
| Tiền tố tên tệp | String(100) | - | `BC_Tap_huan_nghien_cuu_khoa_hoc` | Control UI: Hidden. |

<a id="bckq-bpbd-mh05-chuc-nang"></a>
##### 4.3.2.30.6.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng tại [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-chuc-nang). Tiền tố tên tệp theo dòng `Tiền tố tên tệp` ở bảng trên. |

---

<a id="bckq-bpbd-mh06"></a>
#### 4.3.2.30.7. MH06 - Báo cáo kết quả công tác tiếp công dân, giải quyết khiếu nại, tố cáo, kiến nghị, phản ánh

##### 4.3.2.30.7.1. Màn hình

![MH06 - Báo cáo kết quả công tác tiếp công dân, giải quyết khiếu nại, tố cáo](images/BCKQ_BPBD_MH06_Tiep_cong_dan_khieu_nai_to_cao.png)

<a id="bckq-bpbd-mh06-mo-ta"></a>
##### 4.3.2.30.7.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường dùng chung | - | - | - | Giống [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-mo-ta), trừ các dòng dưới. |
| Tiêu đề màn hình | String(255) | - | `Báo cáo tiếp dân & giải quyết khiếu nại, tố cáo` | Control UI: Label.<br>- Dòng dưới tiêu đề: tên đầy đủ của UC297 kèm mã. |
| Tiêu đề biểu | String(500) | - | `BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC TIẾP CÔNG DÂN, GIẢI QUYẾT KHIẾU NẠI, TỐ CÁO, KIẾN NGHỊ, PHẢN ÁNH TRONG ĐĂNG KÝ, CUNG CẤP THÔNG TIN VỀ BPBĐ` | Control UI: Label. |
| Loại vụ việc (chiều thứ nhất) | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Khiếu nại`<br>+ `Tố cáo`<br>+ `Kiến nghị`<br>+ `Phản ánh`<br>+ `Yêu cầu cung cấp thông tin`<br>- Theo trường `Loại vụ việc` của [Quản lý tiếp dân và giải quyết khiếu nại, tố cáo - Module Biện pháp bảo đảm (Website Quản trị)](Quan_ly_tiep_dan_va_giai_quyet_khieu_nai_to_cao.md). |
| Hình thức tiếp nhận (chiều thứ hai) | Enum(String(50)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Trực tiếp tại trụ sở`<br>+ `Qua bưu điện`<br>+ `Qua email`<br>+ `Qua điện thoại`<br>- Theo trường `Hình thức tiếp nhận` của chức năng nguồn. Mỗi loại vụ việc có các dòng con theo hình thức tiếp nhận. |
| Đơn vị thực hiện | Enum(String(255)) | Không | `Tất cả` hoặc Theo tài khoản đăng nhập | Control UI: Combobox.<br>- Gồm `Tất cả` và các Trung tâm theo [DM_08], vì vụ việc tiếp công dân được tiếp nhận tại Trung tâm. |
| Bảng trạng thái | - | - | - | Control UI: Hidden.<br>- «Chưa thực hiện» là `Mới tiếp nhận`; «Đang thực hiện» là `Đang xử lý`, `Chờ bổ sung hồ sơ`; «Hoàn thành» là `Đã trả lời`, `Đã chuyển đơn`, `Không thụ lý`.<br>- `Ngày bắt đầu` là `Ngày tiếp nhận`; `Hạn hoàn thành` là `Thời hạn giải quyết theo luật định` của chức năng nguồn (khiếu nại, tố cáo: ngày tiếp nhận cộng 30 ngày; kiến nghị, phản ánh: cộng 20 ngày; yêu cầu cung cấp thông tin: cộng 10 ngày); `Ngày hoàn thành` là ngày chuyển sang một trạng thái thuộc nhóm «Hoàn thành». |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Vụ việc` | Control UI: Label. |
| (13) Số lượt tiếp công dân trực tiếp | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Đếm số vụ việc trên dòng có `Hình thức tiếp nhận` là `Trực tiếp tại trụ sở`. |
| (14) Tỷ lệ hoàn thành (%) | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bằng (6) / (3) × 100. |
| Cột tên của bảng Phần II | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tiêu đề cột là `Người yêu cầu, nội dung`.<br>- Dòng trên: `<Họ tên hoặc tên tổ chức>: <tóm tắt nội dung yêu cầu, phản ánh>`. Dòng dưới: hình thức tiếp nhận.<br>- Với vụ việc tố cáo có bảo vệ thông tin người tố cáo, Hệ thống thay họ tên bằng `Người tố cáo (đã bảo mật)`. |
| Tiêu đề các cột ngày của bảng Phần II | - | - | - | Control UI: Label.<br>- `Ngày tiếp nhận`, `Hạn giải quyết`, `Ngày trả lời`. |
| Tiền tố tên tệp | String(100) | - | `BC_Tiep_cong_dan_KNTC` | Control UI: Hidden. |

<a id="bckq-bpbd-mh06-chuc-nang"></a>
##### 4.3.2.30.7.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng tại [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-chuc-nang). Tiền tố tên tệp theo dòng `Tiền tố tên tệp` ở bảng trên. |

---

<a id="bckq-bpbd-mh07"></a>
#### 4.3.2.30.8. MH07 - Báo cáo kết quả công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp

##### 4.3.2.30.8.1. Màn hình

![MH07 - Báo cáo kết quả công tác hợp tác quốc tế, cải cách hành chính, cải cách tư pháp](images/BCKQ_BPBD_MH07_Hop_tac_quoc_te_cai_cach.png)

<a id="bckq-bpbd-mh07-mo-ta"></a>
##### 4.3.2.30.8.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường dùng chung | - | - | - | Giống [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-mo-ta), trừ các dòng dưới. |
| Tiêu đề màn hình | String(255) | - | `Báo cáo hợp tác quốc tế & cải cách hành chính, tư pháp` | Control UI: Label.<br>- Dòng dưới tiêu đề: tên đầy đủ của UC298 kèm mã. |
| Tiêu đề biểu | String(500) | - | `BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC PHỐI HỢP CÔNG TÁC HỢP TÁC QUỐC TẾ, CẢI CÁCH HÀNH CHÍNH, CẢI CÁCH TƯ PHÁP TRONG LĨNH VỰC ĐĂNG KÝ BPBĐ` | Control UI: Label. |
| Nhóm công việc (chiều thứ nhất) | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Hợp tác quốc tế`<br>+ `Cải cách hành chính`<br>+ `Cải cách tư pháp` |
| Loại hoạt động (chiều thứ hai) | Enum(String(255)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm `Tất cả` và:<br>+ Của nhóm hợp tác quốc tế: `Hội nghị, hội thảo quốc tế`, `Đoàn ra`, `Đón đoàn vào`, `Dự án hợp tác, tài trợ`.<br>+ Của nhóm cải cách hành chính: `Rà soát, đơn giản hóa thủ tục hành chính`, `Ứng dụng công nghệ thông tin, chuyển đổi số`, `Kiểm soát thủ tục hành chính`.<br>+ Của nhóm cải cách tư pháp: `Nhiệm vụ cải cách tư pháp`. |
| Bảng trạng thái | - | - | - | Control UI: Hidden.<br>- Cả ba nhóm: «Chưa thực hiện» là `Chưa thực hiện`; «Đang thực hiện» là `Đang thực hiện`; «Hoàn thành» là `Đã hoàn thành`; «Không tính» là `Hủy`. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Việc` | Control UI: Label. |
| (13) Kinh phí thực hiện (triệu đồng) | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Cộng kinh phí thực hiện của các việc đã hoàn thành trên dòng, đơn vị triệu đồng. |
| (14) Tỷ lệ hoàn thành (%) | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Bằng (6) / (3) × 100. |
| Tiền tố tên tệp | String(100) | - | `BC_Hop_tac_quoc_te_cai_cach` | Control UI: Hidden. |

<a id="bckq-bpbd-mh07-chuc-nang"></a>
##### 4.3.2.30.8.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng tại [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-chuc-nang). Tiền tố tên tệp theo dòng `Tiền tố tên tệp` ở bảng trên. |

---

<a id="bckq-bpbd-mh08"></a>
#### 4.3.2.30.9. MH08 - Báo cáo kết quả công tác khác theo phân công của lãnh đạo đơn vị

##### 4.3.2.30.9.1. Màn hình

![MH08 - Báo cáo kết quả công tác khác theo phân công của lãnh đạo đơn vị](images/BCKQ_BPBD_MH08_Cong_tac_khac_phan_cong.png)

<a id="bckq-bpbd-mh08-mo-ta"></a>
##### 4.3.2.30.9.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Các trường dùng chung | - | - | - | Giống [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-mo-ta), trừ các dòng dưới. |
| Tiêu đề màn hình | String(255) | - | `Báo cáo công tác khác theo phân công` | Control UI: Label.<br>- Dòng dưới tiêu đề: tên đầy đủ của UC299 kèm mã. |
| Tiêu đề biểu | String(500) | - | `BÁO CÁO KẾT QUẢ CÔNG TÁC THEO LĨNH VỰC KHÁC THEO PHÂN CÔNG CỦA LÃNH ĐẠO ĐƠN VỊ` | Control UI: Label. |
| Nguồn giao việc (chiều thứ nhất) | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Giao theo văn bản chỉ đạo`<br>+ `Giao tại cuộc họp`<br>+ `Giao trực tiếp` |
| Lãnh đạo giao việc (chiều thứ hai) | Enum(String(100)) | Không | `Tất cả` | Control UI: Combobox.<br>Gồm:<br>+ `Tất cả`<br>+ `Cục trưởng`<br>+ `Phó Cục trưởng phụ trách`<br>- Mỗi nguồn giao việc có các dòng con theo lãnh đạo giao việc. |
| Bảng trạng thái | - | - | - | Control UI: Hidden.<br>- «Chưa thực hiện» là `Chưa thực hiện`; «Đang thực hiện» là `Đang thực hiện`; «Hoàn thành» là `Đã hoàn thành`; «Không tính» là `Hủy`.<br>- `Ngày bắt đầu` là ngày giao nhiệm vụ; `Hạn hoàn thành` là hạn hoàn thành nhiệm vụ. |
| Đơn vị tính | String(50) | - | `Đơn vị tính: Nhiệm vụ` | Control UI: Label. |
| (13) Tỷ lệ hoàn thành (%) | Decimal(5,1) | - | Hệ thống tự sinh | Control UI: Label.<br>- Màn hình không có cột chỉ số riêng. Bằng (6) / (3) × 100. |
| Tiền tố tên tệp | String(100) | - | `BC_Cong_tac_khac_phan_cong` | Control UI: Hidden. |

<a id="bckq-bpbd-mh08-chuc-nang"></a>
##### 4.3.2.30.9.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Các chức năng dùng chung | - | Giống các chức năng tại [MH01 - Báo cáo các công tác xây dựng và tổ chức thi hành pháp luật về bảo đảm thực hiện nghĩa vụ, đăng ký biện pháp bảo đảm theo thời gian - Báo cáo kết quả công tác - Module Biện pháp bảo đảm (Website Quản trị)](#bckq-bpbd-mh01-chuc-nang). Tiền tố tên tệp theo dòng `Tiền tố tên tệp` ở bảng trên. |

---

<a id="bckq-bpbd-mh09"></a>
#### 4.3.2.30.10. MH09 - Popup Thông tin chi tiết công việc

##### 4.3.2.30.10.1. Màn hình

![MH09 - Popup Thông tin chi tiết công việc](images/BCKQ_BPBD_MH09_Popup_thong_tin_chi_tiet.png)

<a id="bckq-bpbd-mh09-mo-ta"></a>
##### 4.3.2.30.10.2. Mô tả thông tin trên màn hình

| Trường thông tin | Kiểu dữ liệu | Bắt buộc | Mặc định | Mô tả |
| :--- | :--- | :--- | :--- | :--- |
| Tiêu đề popup | String(100) | - | `Thông tin chi tiết <Mã hồ sơ>` | Control UI: Label.<br>- Dòng phụ dưới tiêu đề là tên lĩnh vực công tác của việc. |
| Nội dung | - | - | - | Control UI: Section.<br>- Chỉ xem, không sửa. Mỗi dòng gồm nhãn bên trái, giá trị bên phải. |
| Mã hồ sơ | String(50) | - | Hệ thống tự sinh | Control UI: Label. |
| Tên công việc | String(500) | - | Hệ thống tự sinh | Control UI: Label.<br>- Tại MH06, nhãn là `Người yêu cầu, nội dung`. |
| Chiều thứ nhất | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Nhãn là tên chiều thứ nhất của báo cáo đang xem, ví dụ `Lĩnh vực công tác`, `Loại vụ việc`. |
| Chiều thứ hai | String(255) | - | Hệ thống tự sinh | Control UI: Label.<br>- Nhãn là tên chiều thứ hai của báo cáo đang xem, ví dụ `Nhóm công việc`, `Hình thức tiếp nhận`. |
| Đơn vị thực hiện | String(255) | - | Hệ thống tự sinh | Control UI: Label. |
| Cán bộ phụ trách | String(255) | - | Hệ thống tự sinh | Control UI: Label. |
| Ngày bắt đầu, Hạn hoàn thành | Date | - | Hệ thống tự sinh | Control UI: Label.<br>- Nhãn theo tiêu đề cột ngày của báo cáo đang xem. |
| Ngày hoàn thành | Date | - | Hệ thống tự sinh | Control UI: Label.<br>- Việc chưa hoàn thành thì ghi `Chưa hoàn thành`. |
| Trạng thái hiện tại | String(100) | - | Hệ thống tự sinh | Control UI: Label. |
| Tình hình thực hiện | String(100) | - | Hệ thống tự sinh | Control UI: Label.<br>- Mẫu: `<nhóm tình hình> (tính đến <ngày chốt số liệu>)`, ví dụ `Đang thực hiện, quá hạn (tính đến 18/12/2026)`. |
| Các chỉ số riêng | Integer(10) | - | Hệ thống tự sinh | Control UI: Label.<br>- Chỉ có khi báo cáo của việc có cột chỉ số riêng, ví dụ `Số sai phạm, tồn tại phát hiện` của MH03. Tại MH01, lấy theo báo cáo lĩnh vực của việc. |

<a id="bckq-bpbd-mh09-chuc-nang"></a>
##### 4.3.2.30.10.3. Chức năng trên màn hình

| STT | Tên chức năng | Định dạng | Mô tả |
| :--- | :--- | :--- | :--- |
| 1 | Đóng | Button | Nút `Đóng` ở chân popup, nút `X` ở góc phải đầu popup hoặc phím `Esc`. Hệ thống đóng popup, màn hình báo cáo giữ nguyên trang và bộ lọc đang xem. |
