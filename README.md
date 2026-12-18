# iTeX — Hệ Thống Trộn Đề Trắc Nghiệm Word (.docx) Online

Ứng dụng web tĩnh (Single-File HTML/CSS/JS) tối ưu cho **GitHub Pages**, phát triển từ mã nguồn Python PyQt5 với đầy đủ tính năng trộn đề XML, bảo toàn công thức Toán OMML, giao diện đăng nhập hiện đại, bảng điều khiển Admin, hạn mức lượt miễn phí và thanh toán mã QR.

## 1. Cấu trúc bộ mã nguồn

- `index.html`: Toàn bộ ứng dụng web (giao diện đăng nhập, trang người dùng, trang Admin, engine trộn đề `.docx` & xuất Excel, tích hợp sẵn đề mẫu dạng base64).
- `De_Mau_Chuan_iTeX.docx`: File đề thi Word mẫu chuẩn (có Header/Footer mã đề, công thức phân số/mũ OMML, 4 phần: Trắc nghiệm, Đúng/Sai, Trả lời ngắn, Tự luận).
- `README.md`: Tài liệu hướng dẫn triển khai lên GitHub Pages.

## 2. Hướng dẫn đưa lên GitHub Pages (chạy trong 2 phút)

1. Tạo một repository mới trên GitHub (ví dụ: `itex-tron-de`), chọn **Public**.
2. Tải lên (`Upload files`) toàn bộ 3 file: `index.html`, `De_Mau_Chuan_iTeX.docx`, `README.md` rồi nhấn **Commit changes**.
3. Vào **Settings** → **Pages**.
4. Ở mục **Build and deployment** → **Branch**, chọn `main` và thư mục `/ (root)` → nhấn **Save**.
5. Chờ khoảng 1 phút, GitHub sẽ cấp đường dẫn: `https://<ten-github>.github.io/itex-tron-de/`.

## 3. Tài khoản mặc định

- **Admin**: Tên đăng nhập `admin` | Mật khẩu `admin`
  - *(Khuyến nghị đổi mật khẩu ngay trong mục Cài đặt & Mã QR sau khi triển khai).*
- **Người dùng**: Có thể bấm **Tiếp tục với Google** (Gmail) hoặc **Đăng ký ngay** để nhận mặc định **10 lượt trộn đề miễn phí** (Admin tùy chỉnh được).

## 4. Tính năng nổi bật

### Trình trộn đề Word (.docx) chạy trực tiếp trên trình duyệt
- Phân tích XML gốc (`word/document.xml`, `word/header*.xml`, `word/footer*.xml`) bằng `JSZip` — **không gửi file đề lên server bên thứ 3**.
- Bảo toàn nguyên vẹn công thức Toán OMML (`m:oMath`), hình ảnh, bảng biểu và định dạng chữ.
- Tự nhận diện đáp án đúng bằng cả 3 cách: **gạch chân**, **màu chữ đỏ** (`R≥150, G≤100, B≤100`), và **highlight đỏ/đỏ đậm**.
- Quét cảnh báo thông minh: câu hỏi nằm trong bảng, ngoài PHẦN, nhảy số thứ tự, thiếu/thừa phương án, thiếu đáp án đúng, thiếu cụm `Mã đề: ...`.
- Đầy đủ tùy chọn: Đảo câu hỏi, đảo đáp án A/B/C/D, cân bằng đều phân bố A/B/C/D, Đúng/Sai chỉ đảo câu không đảo ý, xóa gạch chân/màu đỏ, đổi Mã đề cả Header & Footer.
- Xuất trọn bộ `.ZIP` gồm các file `De_XXX.docx` và file Excel `Dap_An_XXX.xlsx` (2 sheet: `Bang_Dap_An` và `Thong_Ke_ABCD`) + xem trước trực quan ngay trên web.

### Quản trị Admin & Thanh toán QR
- Xem thống kê KPI, người dùng đang **Online / Offline**, số lượt đã trộn, doanh thu, đơn nạp chờ duyệt.
- Quản lý tài khoản: thêm, sửa, cộng lượt nhanh, khóa/mở khóa, xóa, tìm kiếm và lọc.
- Tùy chỉnh **số lượt miễn phí mặc định**, **đơn giá mỗi lượt** (VD: `5.000đ`, `10.000đ`), quy tắc trừ lượt, nội dung cảnh báo hết lượt, thông tin liên hệ.
- Hỗ trợ 2 chế độ QR: **Tự động tạo VietQR động theo đúng số tiền** hoặc **Tải ảnh mã QR tĩnh**.
- Upload file đề mẫu `.docx` riêng cho người dùng tải về tham khảo.
- Xuất/Nhập bản sao lưu dữ liệu `.JSON`.

## 5. Lưu ý kỹ thuật quan trọng (GitHub Pages vs. Backend thực tế)

Vì GitHub Pages chỉ lưu trữ file tĩnh (không có máy chủ cơ sở dữ liệu riêng):
- **Ở chế độ mặc định hiện tại**: Tất cả dữ liệu (tài khoản, lượt trộn, QR, đề mẫu, trạng thái Online/Offline) được lưu trong `localStorage` của trình duyệt và đồng bộ tức thời giữa các tab cùng trình duyệt qua `BroadcastChannel`. Phù hợp để **demo, chạy thử, dùng cá nhân hoặc trên cùng máy**.
- **Khi triển khai thương mại nhiều thiết bị / thu phí thực tế**: Bạn nên kết nối thêm backend miễn phí như **Firebase** (Authentication Google thật + Cloud Firestore + Security Rules) hoặc **Supabase** để bảo mật mật khẩu Admin (không để `admin`/`admin` phía client), đồng bộ trạng thái Online/Offline xuyên thiết bị và chống người dùng tự sửa `localStorage` tăng lượt.
- Để bật **cửa sổ xác thực Google thật**: Tạo OAuth Client ID tại Google Cloud Console (thêm URL GitHub Pages vào *Authorized JavaScript origins*), sau đó dán vào ô **Google OAuth Client ID** trong mục **Cài đặt & Mã QR** của Admin. 
