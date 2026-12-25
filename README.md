# ThinkAlgo landing (static)

Trang landing tĩnh, host thẳng trên GitHub Pages — không cần build.

- `index.html` — nội dung trang (tiếng Anh, mặc định)
- `vi/index.html` — bản tiếng Việt; sửa nội dung thì sửa cả hai bản. Chữ do `script.js` đổi (menu, nút gửi) lấy từ thuộc tính `data-label-*` trong HTML
- `styles.css` — toàn bộ style
- `script.js` — menu, tab, form đăng ký + **`CONFIG`** ở đầu file (link Zalo, webhook nhận đăng ký)
- `brand-guideline/` (EN) và `vi/brand-guideline/` (VI) — hướng dẫn thương hiệu tĩnh, 78 mục và 43 mẫu mỗi ngôn ngữ. Hai trang dùng chung `assets/brand-guideline/brand.css`, chín tệp WOFF2 và ba giấy phép SIL OFL 1.1 tại `assets/brand-guideline/fonts/`. Mở trực tiếp từng `index.html` để xem ngoại tuyến. Các mẫu không chạy JavaScript hoặc gửi dữ liệu.
- `assets/` — logo gốc (bản đứng, bản ngang ghép từ file gốc, biểu tượng riêng); `favicon.png`, `og.png` — icon và ảnh chia sẻ

Trang chủ dùng bảng sáng. Guideline theo chế độ sáng/tối của hệ thống, dùng UI kit 1.1.0 và kiểu LMS. Đối chiếu PDF gốc `ThinkAlgo-Brand-Guideline-v5.pdf` (40 trang, SHA-256 `8EE771F6E794B62F241B62F4AF0CE0542D840A936CB60E372488A15F441D92C3`) theo số trang vì số phiên bản trên bìa, chân trang và metadata khác nhau. Dùng logo gốc trên trắng và nền phẳng khi thiếu ảnh gradient gốc.

## Tái tạo guideline ngày 20/12/2026

Mục [Navbar EN](brand-guideline/index.html#component-kit-navbar) và [Navbar VI](vi/brand-guideline/index.html#component-kit-navbar) dùng hai khung do UI kit kết xuất. Mỗi khung cho thử giao diện độc lập. Chọn ngôn ngữ để sang cùng mục ở bản dịch. Cần trình duyệt hỗ trợ popover và CSS `:has()`. Tên và chữ đầu là dữ liệu minh họa. Trong ví dụ import, `@your-org/ui` đại diện cho gói của ứng dụng.

Ba mục [PaperSheet](brand-guideline/index.html#component-kit-paper-sheet), [Notebook](brand-guideline/index.html#component-kit-notebook) và [NotebookSpread](brand-guideline/index.html#component-kit-notebook-spread) (bản VI cùng ID) **sẵn dùng** từ UI kit 1.2.0, mỗi mục có mẫu thật do kit kết xuất: tờ đề và vở ô ly cho vùng nội dung học, kèm ngoại lệ kiểu chữ chỉ áp trong vùng này. Vở dùng Patrick Hand 5.3.1 (Fontsource, OFL-1.1) tự lưu ở `assets/brand-guideline/fonts/patrickhand-*` kèm giấy phép.

Không sửa tay hai HTML hoặc CSS sinh ra. Dùng `office/tools/brandguide-soft.py` từ kho văn phòng IT, Python 3.12, thư viện chuẩn. Công cụ chuyển bản chụp công khai đã lọc và giữ các ID lịch sử, kể cả ID bắt đầu bằng `neo-`.

Bốn mục GamePath, CargoBoard, MultiPick và OrderPieces (T-137) được sinh riêng trên bản Landing hiện có: `python office/tools/brandguide-soft.py --update-games LANDING EMPTY_OUTPUT`. Lệnh chỉ sinh lại hai trang EN/VI và CSS vào thư mục trống bên ngoài các repo, giữ nguyên ID và thứ tự cũ. Chép ba artifact sinh ra vào Landing, không sửa tay. Mẫu và lớp CSS `gm_` chép theo `src/components/lms/game/` của LMS: sửa giao diện game thì sửa `game_entries` và `GAME_CSS` rồi chạy lại. Phát hành Landing cùng đợt với phần game của LMS, vì bốn mục ghi trạng thái sẵn dùng.

1. Chuẩn bị **bản nguồn Landing riêng tại `5b6cc2f`**, UI `d2df249`, LMS `6470ff4` và Nexus `4c970e4`. Giữ nguyên logo, font và giấy phép trong Landing nguồn. Trong UI, chép `assets/logo-horizontal.png`, `assets/symbol-192.png` của Landing và `src/styles/brand-fonts.css`, thư mục `src/styles/fonts/` của LMS vào `specimen/`. Thêm ba tệp Patrick Hand 5.3.1 (`patrick-hand-{latin,latin-ext,vietnamese}-400-normal.woff2` của gói `@fontsource/patrick-hand`, đổi tên thành `patrickhand-*.woff2`) và `LICENSE` (thành `patrickhand-OFL.txt`) vào `specimen/fonts/`, khai báo `@font-face` trong `specimen/brand-fonts.css`. Công cụ kiểm mã băm từng tệp font. Dùng Node 24 và lockfile UI, chạy `npm ci`, `npm run build` rồi `npm run specimen -- admin`, `npm run specimen -- lms`, `npm run specimen -- base`. Công cụ kiểm mã băm cả hai mẫu Navbar LMS theo chế độ hệ thống.
2. Chạy `python office/tools/brandguide-soft.py LANDING UI LMS NEXUS OUTPUT` từ kho văn phòng, thay bốn tên đầu bằng đường dẫn tới các bản nguồn và `OUTPUT` bằng thư mục trống bên ngoài chúng. Công cụ kiểm đầu vào, lớp CSS, tài nguyên, liên kết, nhãn, ID, nội dung công khai và sự tương ứng EN/VI trước khi ghi.
3. Chạy lại với thư mục trống khác, so SHA-256. Chỉ chép `brand-guideline/index.html`, `vi/brand-guideline/index.html` và `assets/brand-guideline/brand.css` vào bản Landing cần cập nhật. Kiểm cả hai ngôn ngữ, điều hướng, focus, các trạng thái và bảng ở màn rộng/hẹp. Giữ nguyên phông và giấy phép.

Sáu mục SubmitButton, ServerForm, NarrowFold, ClassVersionTransfer, TransferDetails và AssignmentDraftSync cùng phần sửa của chín mục cũ do `office/tools/brandguide-t138.py` thêm (mã nội dung Git `9ae27b6cb829076b79948d0cd4e1cae7f2a3fa5f`): `python office/tools/brandguide-t138.py LANDING OUTPUT`, với `LANDING` là bản Landing hiện tại chưa có sáu mục này. Mã QR trong mẫu chỉ chứa chữ, không phải mã thanh toán.

Ngoài lệnh trên, không dùng đầu ra làm đầu vào lần nữa. Quy trình chụp đầy đủ cũ trong `brandguide-capture/` chỉ chạy `build.py` với HTML mới **chưa lọc**. `publicize.py --final` chỉ dành cho `c1fe016`; không chạy `--final` hoặc `--renderers-only` trên bản này. Hai mục ContentRenderer và QuestionRenderer đã có trong nguồn chuyển đổi.

## Bật GitHub Pages

Settings → Pages → Source: *Deploy from a branch* → Branch `main`, thư mục `/ (root)`.

## Trước khi chạy thật

1. Sửa `CONFIG.zaloChatUrl` / `CONFIG.zaloGroupUrl` trong `script.js` thành link Zalo thật.
2. Đặt `CONFIG.registrationWebhookUrl` (Google Apps Script, Make, Zapier, n8n...). Form gửi `POST` body JSON `{name, phone, submittedAt, source}` với `content-type: text/plain` ở chế độ `no-cors`, nên trang không đọc được phản hồi: mọi lần gửi không lỗi mạng đều được báo thành công. Để trống thì form báo lỗi và gợi ý nhắn Zalo.
3. Lộ trình, giảng viên và FAQ đang hiện thông báo "sẽ sớm cập nhật" — sửa trực tiếp trong `index.html` khi có nội dung.

Bản Next.js gốc nằm ở branch `claude/vibrant-carson-zb4v9y`.
