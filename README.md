# iTeX — Hệ Thống Trộn Đề Trắc Nghiệm Word (.docx) Online (v5)

Phiên bản **v5** được tinh gọn theo đúng yêu cầu triển khai nhanh trên **GitHub Pages + Firebase Firestore**:

1. **Bỏ toàn bộ liên kết Google / Google Sign-In:** Không còn nút *Tiếp tục với Google*, không nạp SDK Google Identity Services và không cần cấu hình OAuth hay bật Firebase Authentication.
2. **Đăng nhập mặc định `admin` / `admin`:** Vào thẳng trang quản trị, sau đó có thể đổi mật khẩu trực tiếp bên trong **Cài đặt & Mã QR → Bảo mật, Đổi mật khẩu Admin & Sao lưu** (nút **Đổi mật khẩu Admin ngay**).
3. **Lưu trữ mật khẩu dạng băm SHA-256 + salt:** Mật khẩu mới hoặc mật khẩu đăng ký không lưu dạng chữ thường trong Firestore (nếu dữ liệu cũ từ v3 còn trường `password` chữ thường, hệ thống tự chuyển sang `passHash` + `passSalt` khi người dùng đăng nhập).

## 1. Cấu trúc bộ file v5

- `index.html`: Toàn bộ giao diện & engine trộn đề Word `.docx` (bảo toàn công thức Toán OMML, cân bằng đáp án A/B/C/D, xuất `.ZIP` + Excel 2 sheet, đồng bộ Firestore trực tiếp).
- `firebase-config.js`: Cấu hình sẵn dự án `itex-tronde` (không cần `firebase-auth-compat.js`).
- `firestore.rules`: Quy tắc Firestore bản v5 (giới hạn trong đúng 5 collection của ứng dụng, chặn xóa tài khoản `admin`, chặn mọi đường dẫn khác, không tự hết hạn sau 30 ngày).
- `De_Mau_Chuan_iTeX.docx`: File đề mẫu Word chuẩn (cũng đã nhúng sẵn bên trong `index.html`).
- `README.md`: Hướng dẫn triển khai & sử dụng.

## 2. Cách đưa bản v5 lên GitHub Pages

1. Giải nén `iTeX_TronDe_GitHub-v5.zip`.
2. Tải đè các file (`index.html`, `firebase-config.js`, `firestore.rules`, `De_Mau_Chuan_iTeX.docx`, `README.md`) lên thư mục gốc nhánh **`main`** của repository `itexteam/mix` → bấm **Commit changes**.
3. Chờ khoảng 1 phút để GitHub Pages cập nhật lại, sau đó mở `https://itexteam.github.io/mix/` và nhấn **`Ctrl + F5`**.
4. Góc phải phía trên form đăng nhập sẽ hiện nhãn xanh **`Online • itex-tronde`**.

## 3. Kiểm tra Firestore Rules (quan trọng nếu từng dán Rules v4)

- Nếu trên **Firebase Console → Firestore Database → Rules** bạn đang để bộ Rules của bản v4 (có `request.auth != null`), web v5 sẽ báo `permission-denied`.
- Hãy dán đè nội dung file **`firestore.rules`** trong gói v5 (hoặc bấm nút **Xem firestore.rules (v5)** ngay trong mục Cài đặt Admin) rồi bấm **Publish**.
- **Lưu ý:** Không cần bật **Authentication** hay thêm domain vào *Authorized domains* nữa.

## 4. Đăng nhập & Đổi mật khẩu Admin

- Tài khoản mặc định: Tên đăng nhập **`admin`**, mật khẩu **`admin`**.
- Sau khi đăng nhập lần đầu, trang Tổng quan sẽ hiện thanh nhắc màu vàng. Bấm **Đổi mật khẩu ngay** (hoặc vào **Cài đặt & Mã QR**), nhập mật khẩu mới (tối thiểu 4 ký tự) vào cả 2 ô rồi bấm **Đổi mật khẩu Admin ngay**. Mật khẩu mới được đồng bộ tức thời sang mọi thiết bị.
- Nếu lỡ quên mật khẩu hoặc chuyển từ bản cũ chưa có hash, bạn có thể xóa document `u_admin` trong **Firestore Database → Data → `itex_users`** rồi tải lại trang (`Ctrl + F5`) — web sẽ tự tạo lại `admin / admin`.

## 5. Lưu ý bảo mật thực tế

Vì bản v5 chạy tĩnh trên GitHub Pages và không dùng Firebase Authentication để hỗ trợ đăng nhập trực tiếp `admin / admin`, Firestore Console vẫn hiển thị cảnh báo đỏ về quy tắc công khai (vì không có điều kiện `request.auth`). Băm SHA-256 + salt giúp tránh lộ mật khẩu dạng chữ thường khi ai đó xem document trong database, phù hợp cho sử dụng nội bộ hoặc thử nghiệm nhanh. Khi mở thu phí công khai quy mô lớn, nên cân nhắc chuyển phần xác thực, trừ lượt và duyệt nạp tiền sang máy chủ hoặc Cloud Functions.
