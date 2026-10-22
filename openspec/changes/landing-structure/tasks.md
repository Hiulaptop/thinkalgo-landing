# Tasks

## 1. Cấu trúc nội dung JSON (spec `landing-content`)

- [x] 1.1 Tạo `src/content/` với các file JSON ở design D1 (giá trị `placeholder` cho mục chưa có) và kiểu TypeScript tương ứng; xác nhận bằng `npm run typecheck`
- [x] 1.2 Viết `scripts/validate-content.mjs` + script `validate:content`, gắn trước `build`; xác nhận bằng cách chạy lệnh trên dữ liệu hợp lệ (pass) và với một trường bị xoá tạm thời (fail, nêu đúng file/trường), rồi khôi phục
- [x] 1.3 Tạo `public/` cho hình và `media.json` (id, đường dẫn, alt, kích thước); xác nhận script kiểm tra bắt lỗi thiếu file ảnh

## 2. Khung trang, SEO và điều hướng (spec `landing-story`, `landing-content`)

- [x] 2.1 Cấu hình font tiếng Việt qua `next/font` sau khi xác nhận subset `vietnamese` và giấy phép (ghi nguồn vào commit); xác nhận dấu tiếng Việt hiển thị đúng trên trang
- [x] 2.2 Chuyển bảng màu `design.md` thành biến CSS trong `src/app/globals.css`, đổi nền sang cream; xác nhận bằng `npm run build` và xem trang
- [x] 2.3 Dựng `layout.tsx`/`page.tsx` render 10 chương rỗng từ JSON (SSR), thanh điều hướng và neo chương; xác nhận bằng `curl` HTML thấy chữ các chương không cần JS
- [x] 2.4 Metadata, Open Graph, JSON-LD (Organization, FAQPage), `sitemap`/`robots` sinh từ JSON; xác nhận HTML có đủ thẻ

## 3. Cuộn, nền động, animation, icon, nút (spec `playful-ui`)

- [x] 3.1 Tra tài liệu chính thức rồi dựng `SmoothScrollProvider` (Lenis + GSAP ticker + ScrollTrigger) có dọn dẹp; xác nhận cuộn mượt, không rò listener khi unmount
- [x] 3.2 Bộ `Icon` SVG bo tròn và mascot SVG theo bản vẽ đã duyệt; xác nhận hiển thị đồng nhất trên trang mẫu
- [x] 3.3 `Button` với biến thể `primary/zalo/ghost` và hover/focus/active sinh động; xác nhận bằng thao tác thủ công desktop + mobile và bàn phím
- [x] 3.4 `SceneManager` + lớp nền CSS theo màu chủ chương + giảm chuyển động (`prefers-reduced-motion`) và nhận biết thiết bị yếu; xác nhận chuyển màu khi cuộn và chỉ một cảnh nặng chạy
- [x] 3.5 Tra docs đúng version rồi tích hợp Vanta, Matter.js, PixiJS, tsParticles bằng dynamic import phía client; xác nhận nạp lười, giải phóng khi rời chương, `npm run build` sạch

## 4. Chương theo bản vẽ (spec `landing-story`)

- [x] 4.1 Chương 1 Hook + câu đố tự chơi; xác nhận đối chiếu ảnh chụp màn hình desktop/mobile với wireframe Ch.1
- [x] 4.2 Chương 2 Vấn đề và Chương 3 Bước ngoặt (pin + scrub); đối chiếu wireframe Ch.2–3
- [x] 4.3 Chương 4 Hai hành trình và Chương 5 Một buổi học; đối chiếu wireframe Ch.4–5
- [x] 4.4 Chương 6 Lộ trình + xem trước giáo án mẫu; đối chiếu wireframe Ch.6
- [x] 4.5 Chương 7 Giảng viên (chỉ render mục `ready`); đối chiếu wireframe Ch.7
- [x] 4.6 Chương 8 Phụ huynh: nhận xét/video, nhóm Zalo, FAQ mở/đóng; đối chiếu wireframe Ch.8
- [x] 4.7 Chương 9 Vào lớp (3 bước) + footer; đối chiếu wireframe Ch.9

## 5. Zalo và đăng ký (spec `zalo-contact`, `trial-registration`)

- [x] 5.1 Tra tài liệu chính thức của Zalo (liên kết chat, nhóm, QR, widget OA) và ghi nguồn; chốt định dạng `contact.json` — KẾT QUẢ: không tìm thấy tài liệu chính thức về định dạng; `contact.json` coi link là giá trị do chủ trung tâm dán vào, chỉ kiểm tra https + zalo.me (đã ghi trong AGENTS.md)
- [x] 5.2 `ZaloButton`, thanh dưới mobile, FAB desktop, điểm chạm cuối chương/FAQ/footer; xác nhận nút luôn hiện, vùng bấm ≥ 48px, không che form
- [x] 5.3 Nút vào nhóm Zalo phụ huynh (chương 8); xác nhận mở đúng liên kết trong JSON
- [x] 5.4 Form 2 trường với kiểm tra SĐT, Server Action, honeypot, giới hạn tần suất, chống bấm đúp, đường lui Zalo khi lỗi; xác nhận thủ công các tình huống thành công/sai số/lỗi mạng
- [x] 5.5 `RegistrationSink` webhook qua `REGISTRATION_WEBHOOK_URL` và `.env.example`; xác nhận chạy với endpoint thử và khi chưa cấu hình

## 6. Tích hợp

- [x] 6.1 Rà soát accessibility (bàn phím, tương phản theo bảng trong `design.md`, `prefers-reduced-motion`) và hiệu năng mobile; xác nhận bằng Chromium/Playwright thủ công, không tạo file test
- [x] 6.2 Chạy `npm run validate:content`, `npm run typecheck`, `npm run lint`, `npm run build`; xác nhận tất cả pass
- [x] 6.3 Cập nhật `AGENTS.md` (cấu trúc thư mục, biến môi trường, lệnh mới) và xác nhận khớp với repo

## Workflow follow-up

- Chủ trung tâm cung cấp nội dung thật (giảng viên, FAQ, lộ trình, giáo án mẫu, link Zalo) và đổi `placeholder` thành `ready`.
- Archive change sau khi được duyệt và triển khai xong.
