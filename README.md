# iTeX — Hệ Thống Trộn Đề Trắc Nghiệm Word (.docx) Online (v6)

Phiên bản **v6** nâng cấp từ **v5** (giữ nguyên **không liên kết Google** và đăng nhập mặc định **`admin` / `admin`**, băm mật khẩu **SHA-256 + salt**, đổi mật khẩu trực tiếp bên trong) và bổ sung quy trình **nạp lượt & đối chiếu mã chuyển khoản chặt chẽ**:

## 1. Tính năng mới trong bản v6

1. **Mã nạp tiền 6 chữ số duy nhất cho mỗi lần nạp (`orderCode`):**
   - Mỗi lần mở nạp tiền sẽ sinh một mã 6 số riêng không trùng với đơn đã có (ví dụ `482915`), tự gắn vào nội dung chuyển khoản dạng `ITEX 482915 10L` (và tự nhúng vào mã VietQR động).
   - Có nút **Copy mã** và **↻ Đổi mã khác** (trước khi gửi đơn).
2. **Bắt buộc nhập lại mã nạp tiền & tích xác nhận khi gửi đơn:**
   - Người nạp phải nhập đúng mã 6 số vừa hiện (kiểm tra khớp trực tiếp ngay trên giao diện) và tích ô xác nhận đã chuyển khoản thực tế kèm cảnh báo khóa tài khoản nếu gửi xác nhận giả nhiều lần.
3. **Giới hạn 1 đơn `Chờ duyệt` / tài khoản:**
   - Khi đã có 1 đơn chưa xử lý, hệ thống khóa form tạo đơn mới (kiểm tra cả trên Firestore để tránh mở nhiều tab spam đơn).
   - Khách vẫn thấy lại **mã QR + mã nạp + nội dung CK** của đơn đang chờ và có nút **Hủy đơn chờ** nếu chưa chuyển tiền hoặc muốn chọn lại số lượt.
4. **Cửa sổ Đối chiếu 3 chiều khi Admin duyệt:**
   - Khi bấm **✓ Đối chiếu & Duyệt**, hệ thống mở hộp thoại hiển thị:
     1. **Mã nạp của đơn** (`orderCode` & nội dung CK chuẩn)
     2. **Mã khách đã nhập** (tự báo ✓ khớp / ✕ không khớp)
     3. **Ô nhập/dán nội dung chuyển khoản từ app ngân hàng** (bắt buộc)
   - Nút **Khớp mã — Duyệt & Cộng lượt** chỉ mở khi mã khớp (kể cả khi dán nguyên dòng sao kê như `MBVCB.123456.ITEX 482915 10L.CT tu ...` hay `ITEX48291510L`) **và** Admin đã tích xác nhận tiền thật đã vào tài khoản.
   - Hệ thống còn cảnh báo nếu nội dung ngân hàng dán vào trùng hệt với một đơn khác đã duyệt trước đó.
5. **Từ chối kèm lý do & trạng thái `Đã hủy`:**
   - Admin có thể chọn nhanh lý do từ chối (khách xem lại được trong *Lịch sử giao dịch*), lọc riêng tab **Đã hủy**, và xuất Excel đầy đủ 13 cột (`Mã nạp tiền`, `Mã khách nhập`, `Đối chiếu Bank`, `Lý do từ chối`,...).

## 2. Cấu trúc bộ file v6

- `index.html`: Toàn bộ giao diện, engine trộn đề Word `.docx` (OMML, cân bằng A/B/C/D, Excel 2 sheet), đồng bộ Firestore trực tiếp và luồng đối chiếu mã v6.
- `firebase-config.js`: Cấu hình sẵn dự án `itex-tronde`.
- `firestore.rules`: Quy tắc Firestore bản v6 (tương thích hoàn toàn dữ liệu v5, thêm kiểm tra trạng thái `cancelled` và kiểu dữ liệu đơn nạp tiền).
- `De_Mau_Chuan_iTeX.docx`: File đề mẫu Word chuẩn (đã nhúng sẵn trong `index.html`).
- `README.md`: Hướng dẫn triển khai & vận hành.

## 3. Đưa bản v6 lên GitHub Pages

1. Giải nén **`iTeX_TronDe_GitHub-v6.zip`**.
2. Tải đè cả 5 file (`index.html`, `firebase-config.js`, `firestore.rules`, `De_Mau_Chuan_iTeX.docx`, `README.md`) lên thư mục gốc nhánh **`main`** của repository `itexteam/mix` → bấm **Commit changes**.
3. (Khuyến nghị) Mở **Firebase Console → Firestore Database → Rules**, dán đè nội dung **`firestore.rules`** bản v6 rồi bấm **Publish**.
4. Chờ ~1 phút để GitHub Pages cập nhật → mở `https://itexteam.github.io/mix/` và nhấn **`Ctrl + F5`**.
5. Dữ liệu tài khoản, mật khẩu Admin đã đổi (nếu có) và lịch sử từ v5 đều **giữ nguyên tương thích** (đơn cũ chưa có mã 6 số vẫn hiển thị nhãn *Đơn cũ* và duyệt bằng cách nhập đúng nội dung CK cũ).

## 4. Lưu ý vận hành & bảo mật

- **Nguyên tắc quan trọng nhất khi duyệt tay:** Luôn mở app ngân hàng kiểm tra biến động số dư thật trước khi tích ô xác nhận tiền vào tài khoản.
- **Giới hạn kỹ thuật của web tĩnh không máy chủ:** Vì v6 giữ nguyên đăng nhập trực tiếp `admin / admin` qua Firestore (không dùng Firebase Authentication / Cloud Functions), việc kiểm tra trùng mã và đối chiếu khi duyệt giúp ngăn bấm nhầm, spam đơn trên giao diện và duyệt nhầm, nhưng chưa thể thay thế xác thực máy chủ hoặc webhook ngân hàng tự động nếu sau này mở thu phí thương mại quy mô lớn.
