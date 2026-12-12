# ThinkAlgo landing (static)

Trang landing tĩnh, host thẳng trên GitHub Pages — không cần build.

- `index.html` — nội dung trang (tiếng Anh, mặc định)
- `vi/index.html` — bản tiếng Việt; sửa nội dung thì sửa cả hai bản. Chữ do `script.js` đổi (menu, nút gửi) lấy từ thuộc tính `data-label-*` trong HTML
- `styles.css` — toàn bộ style
- `script.js` — menu, tab, form đăng ký + **`CONFIG`** ở đầu file (link Zalo, webhook nhận đăng ký)
- `brand-guideline/` (EN) và `vi/brand-guideline/` (VI) — bản chụp tĩnh trang brand guideline, đã lọc ghi chú nội bộ, không có `<script>`. CSS và font ở `assets/brand-guideline/`; license font (SIL OFL 1.1) ở `assets/brand-guideline/fonts/OFL-*.txt`. Không sửa tay. Muốn chụp lại: build rồi chụp trang nguồn, rồi **chạy một lệnh duy nhất `build.py`** (giữ `<main>`, bỏ `<script>`/`<template>`, gộp CSS; sau đó tự gọi `publicize.py` lọc ghi chú nội bộ, đường dẫn/tên miền nội bộ, tên mẫu, placeholder "chờ chủ dự án", làm id duy nhất, gộp mục chỉ có ở Admin, thêm dòng Fonts ở footer; rồi `fonts_license.py` sinh lại `OFL-*.txt` từ bảng name của từng WOFF2, cần `pip install fonttools brotli`, đừng cài vào repo). **Không gọi `publicize.py` hay `fonts_license.py` riêng sau đó**: `publicize.py` không idempotent, chạy lần hai sẽ dừng ở luật không còn khớp. Mỗi luật lọc phải khớp ít nhất một lần, nếu không script dừng thay vì để lọt. Sau khi chạy, grep lại `Approval`, `T-0`, `src/`, `docs/`, `thinkcode.vn`, `chờ`, `priced`, `Spec §` và kiểm tra không câu nào bị cắt cụt. Các script nằm ngoài repo này, trong thư mục `brandguide-capture/` của văn phòng IT.
- `assets/` — logo gốc (bản đứng, bản ngang ghép từ file gốc, biểu tượng riêng); `favicon.png`, `og.png` — icon và ảnh chia sẻ

Giao diện theo ThinkAlgo Brand Guideline v3.0 (tone sáng): Draft Paper, Think Ink, Algo Gold; Quicksand / Plus Jakarta Sans / JetBrains Mono.

## Bật GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main`, thư mục `/ (root)`.

## Trước khi chạy thật

1. Sửa `CONFIG.zaloChatUrl` / `CONFIG.zaloGroupUrl` trong `script.js` thành link Zalo thật.
2. Đặt `CONFIG.registrationWebhookUrl` (Google Apps Script, Make, Zapier, n8n...). Form gửi `POST` body JSON `{name, phone, submittedAt, source}` với `content-type: text/plain` ở chế độ `no-cors`, nên trang không đọc được phản hồi: mọi lần gửi không lỗi mạng đều được báo thành công. Để trống thì form báo lỗi và gợi ý nhắn Zalo.
3. Lộ trình, giảng viên và FAQ đang hiện thông báo "sẽ sớm cập nhật" — sửa trực tiếp trong `index.html` khi có nội dung.

Bản Next.js gốc nằm ở branch `claude/vibrant-carson-zb4v9y`.
