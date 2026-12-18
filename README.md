# iTeX — Hệ Thống Trộn Đề Trắc Nghiệm Word (.docx) Online (v4 Bảo Mật)

Phiên bản **v4** nâng cấp toàn diện lên **Firebase Authentication thật** (Google OAuth + Email/Password) kết hợp **Firestore Security Rules chặt chẽ** — loại bỏ cảnh báo mở công khai, không lưu mật khẩu dạng chữ thường trong database và đồng bộ Online thời gian thực đa thiết bị trên **GitHub Pages**.

## 1. Cấu trúc bộ file v4

- `index.html`: Toàn bộ ứng dụng web (đã nhúng logo iTeX nền trong suốt, favicon, engine trộn đề Word `.docx` bảo toàn công thức Toán OMML, xuất Excel, Firebase Auth & Firestore).
- `firebase-config.js`: Cấu hình dự án `itex-tronde` + `ITEX_ADMIN_EMAIL` + `ITEX_ADMIN_UIDS`.
- `firestore.rules`: Bộ quy tắc bảo mật chuẩn v2 (khóa quyền Admin theo UID, chặn tự nâng quyền, chặn tự tăng lượt, chặn sửa mã QR/đơn giá, chặn gửi đơn nạp sai giá).
- `De_Mau_Chuan_iTeX.docx`: File đề mẫu Word chuẩn (đã nhúng sẵn trong `index.html`).
- `README.md`: Tài liệu hướng dẫn triển khai.

## 2. Thiết lập Firebase Authentication & Security Rules (chỉ làm 1 lần)

1. **Bật đăng nhập trên Firebase Console** (`console.firebase.google.com` → dự án `itex-tronde`):
   - Vào **Build → Authentication → Get started → Sign-in method**.
   - Bật **Email/Password** → Save.
   - Bật **Google** → chọn email hỗ trợ → Save.
2. **Cấp phép tên miền GitHub Pages**:
   - Vào **Authentication → Settings → Authorized domains → Add domain**.
   - Thêm **`itexteam.github.io`** (nếu chưa có trong danh sách).
3. **Tạo tài khoản Admin & lấy User UID**:
   - Cách A (Email/Mật khẩu): vào **Authentication → Users → Add user**, tạo `admin@itex.edu.vn` với mật khẩu **≥ 6 ký tự** (vì Firebase Auth bắt buộc tối thiểu 6 ký tự).
   - Cách B (Gmail cá nhân): đổi `window.ITEX_ADMIN_EMAIL` trong `firebase-config.js` thành Gmail của bạn, rồi đăng nhập bằng nút **Tiếp tục với Google** trên web.
   - Copy **User UID** của tài khoản Admin đó (trong Firebase Console → *Authentication → Users*, hoặc đăng nhập trên web rồi copy ngay tại mục **Tài khoản cá nhân**).
4. **Dán `firestore.rules` và Publish**:
   - Mở **Firestore Database → Rules** (bạn có thể bấm nút **"Tạo nhanh firestore.rules"** trên web để tự điền sẵn UID).
   - Dán đè toàn bộ nội dung `firestore.rules` (nhớ thay `DAN_UID_ADMIN_CUA_BAN` bằng UID thật của Admin) → bấm **Publish**.
   - Cảnh báo đỏ công khai sẽ biến mất.
5. **Dọn dữ liệu test cũ (nếu có từ v3)**:
   - Nếu trước đó bạn có tạo `itex_users` bằng v3 (có trường `password` dạng chữ thường), hãy vào **Firestore Database → Data**, xóa các document cũ trong `itex_users` để sạch hoàn toàn.

## 3. Đưa bản v4 lên GitHub Pages

1. Giải nén `iTeX_TronDe_GitHub-v4.zip`.
2. (Tùy chọn) Mở `firebase-config.js`, điền UID Admin vào mảng `window.ITEX_ADMIN_UIDS`.
3. Tải đè các file (`index.html`, `firebase-config.js`, `firestore.rules`, `De_Mau_Chuan_iTeX.docx`, `README.md`) lên thư mục gốc nhánh **`main`** trên GitHub → **Commit changes**.
4. Chờ ~1 phút để GitHub Pages cập nhật → mở `https://itexteam.github.io/mix/` và nhấn **`Ctrl + F5`**.
5. Nhãn xanh góc trên khung đăng nhập sẽ hiện **`Auth + Online • itex-tronde`**.

## 4. Lưu ý vận hành & bảo mật

- **Chống sửa lượt / duyệt nạp tiền ở mức chặt hơn:** Bộ `firestore.rules` đã chặn người dùng tự tăng lượt, tự nâng quyền `admin`, tự sửa mã QR/đơn giá, tự duyệt giao dịch và gửi đơn sai giá. Để kiểm chứng tuyệt đối phía máy chủ khi mở rộng quy mô thương mại lớn, bước nâng cao tiếp theo là chuyển thao tác trừ lượt và duyệt giao dịch sang Cloud Functions (Admin SDK).
- **Xóa vĩnh viễn tài khoản đăng nhập:** Khi Admin bấm **Xóa** trong web, hồ sơ trên Firestore bị xóa (người dùng bị đăng xuất & không truy cập được dữ liệu nữa). Để xóa hẳn email khỏi Firebase Auth, bạn xóa thêm tại **Authentication → Users** trên Firebase Console.
- **Đặt lại mật khẩu:** Cả màn hình *Quên mật khẩu* và nút *Gửi email đặt lại MK* trong Admin đều gửi email reset thật qua Firebase Authentication.
