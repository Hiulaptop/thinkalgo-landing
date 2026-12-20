# ThinkAlgo landing (static)

Trang landing tĩnh, host thẳng trên GitHub Pages — không cần build.

- `index.html` — nội dung trang (tiếng Anh, mặc định)
- `vi/index.html` — bản tiếng Việt; sửa nội dung thì sửa cả hai bản. Chữ do `script.js` đổi (menu, nút gửi) lấy từ thuộc tính `data-label-*` trong HTML
- `styles.css` — toàn bộ style
- `script.js` — menu, tab, form đăng ký + **`CONFIG`** ở đầu file (link Zalo, webhook nhận đăng ký)
- `brand-guideline/` (EN) và `vi/brand-guideline/` (VI) — hướng dẫn thương hiệu tĩnh, 66 mục và 30 mẫu mỗi ngôn ngữ. Hai trang dùng chung `assets/brand-guideline/brand.css`, chín tệp WOFF2 và ba giấy phép SIL OFL 1.1 tại `assets/brand-guideline/fonts/`. Mở trực tiếp từng `index.html` để xem ngoại tuyến. Các mẫu không chạy JavaScript hoặc gửi dữ liệu.
- `assets/` — logo gốc (bản đứng, bản ngang ghép từ file gốc, biểu tượng riêng); `favicon.png`, `og.png` — icon và ảnh chia sẻ

Trang chủ dùng bảng sáng. Guideline theo chế độ sáng/tối của hệ thống, dùng UI kit 1.0.0 và kiểu LMS. Đối chiếu PDF gốc `thinkalgo-brand-guideline-1.pdf` (40 trang, SHA-256 `BE0E36CDC38248407B18434F032B75C3F2A0089FEBCEBCC24E7DB20494F00C5F`) theo số trang vì số phiên bản trên bìa, chân trang và metadata khác nhau. Dùng logo gốc trên trắng và nền phẳng khi thiếu ảnh gradient gốc.

## Tái tạo guideline ngày 20/12/2026

Mục [Navbar EN](brand-guideline/index.html#component-kit-navbar) và [Navbar VI](vi/brand-guideline/index.html#component-kit-navbar) mới được duyệt về thiết kế. Chưa có bản dùng thử hoặc export trong UI kit 1.0.0.

Không sửa tay hai HTML hoặc CSS sinh ra. Dùng `office/tools/brandguide-soft.py` từ kho văn phòng IT với mã nội dung Git `dcc6aa493db2a7f8a71a3e9b277f5ca5ebe424e2`, Python 3.12, thư viện chuẩn. Công cụ chuyển một lần từ bản chụp công khai đã lọc; giữ các ID lịch sử, kể cả ID bắt đầu bằng `neo-`.

1. Chuẩn bị **bản nguồn Landing riêng tại `5b6cc2f`**, UI `748bc57` có `dist/` và `specimen/` đã dựng cho kit 1.0.0, LMS `6470ff4` và Nexus `4c970e4`. Giữ nguyên logo, font và giấy phép trong Landing nguồn.
2. Chạy `python office/tools/brandguide-soft.py LANDING UI LMS NEXUS OUTPUT` từ kho văn phòng, thay bốn tên đầu bằng đường dẫn tới các bản nguồn và `OUTPUT` bằng thư mục trống bên ngoài chúng. Công cụ kiểm đầu vào, lớp CSS, tài nguyên, liên kết, nhãn, ID, nội dung công khai và sự tương ứng EN/VI trước khi ghi.
3. Chạy lại với thư mục trống khác, so SHA-256. Chỉ chép `brand-guideline/index.html`, `vi/brand-guideline/index.html` và `assets/brand-guideline/brand.css` vào bản Landing cần cập nhật. Kiểm cả hai ngôn ngữ, điều hướng, focus, các trạng thái và bảng ở màn rộng/hẹp. Giữ nguyên phông và giấy phép.

Không dùng đầu ra làm đầu vào lần nữa. Quy trình chụp đầy đủ cũ trong `brandguide-capture/` chỉ chạy `build.py` với HTML mới **chưa lọc**. `publicize.py --final` chỉ dành cho `c1fe016`; không chạy `--final` hoặc `--renderers-only` trên bản này. Hai mục ContentRenderer và QuestionRenderer đã có trong nguồn chuyển đổi.

## Bật GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main`, thư mục `/ (root)`.

## Trước khi chạy thật

1. Sửa `CONFIG.zaloChatUrl` / `CONFIG.zaloGroupUrl` trong `script.js` thành link Zalo thật.
2. Đặt `CONFIG.registrationWebhookUrl` (Google Apps Script, Make, Zapier, n8n...). Form gửi `POST` body JSON `{name, phone, submittedAt, source}` với `content-type: text/plain` ở chế độ `no-cors`, nên trang không đọc được phản hồi: mọi lần gửi không lỗi mạng đều được báo thành công. Để trống thì form báo lỗi và gợi ý nhắn Zalo.
3. Lộ trình, giảng viên và FAQ đang hiện thông báo "sẽ sớm cập nhật" — sửa trực tiếp trong `index.html` khi có nội dung.

Bản Next.js gốc nằm ở branch `claude/vibrant-carson-zb4v9y`.
