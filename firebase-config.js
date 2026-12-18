// =====================================================================
// CẤU HÌNH FIREBASE AUTHENTICATION + FIRESTORE CHO iTeX (PHIÊN BẢN v4)
// =====================================================================
// Tải file này lên cùng thư mục với index.html trên nhánh main của GitHub.

window.ITEX_FIREBASE_CONFIG = {
  apiKey: "AIzaSyDgsfs4nB0tPNfhp3t4kcxgzCgKbyBuYNA",
  authDomain: "itex-tronde.firebaseapp.com",
  projectId: "itex-tronde",
  storageBucket: "itex-tronde.firebasestorage.app",
  messagingSenderId: "104893669857",
  appId: "1:104893669857:web:18be8fa40c09309e6572a0",
  measurementId: "G-EF1BP8WZD5"
};

// Email tài khoản Admin (khi gõ "admin" ở ô đăng nhập, web sẽ tự dùng email này).
// Bạn có thể đổi sang Gmail thật của bạn nếu muốn đăng nhập Admin bằng nút Google!
window.ITEX_ADMIN_EMAIL = "admin@itex.edu.vn";

// Danh sách UID tài khoản Admin (lấy trong Firebase Console -> Authentication -> Users
// hoặc copy ngay trong mục Hồ sơ sau khi đăng nhập). Nhớ dán ĐÚNG UID này vào firestore.rules!
window.ITEX_ADMIN_UIDS = [
  // "DAN_UID_ADMIN_CUA_BAN_VAO_DAY"
];
