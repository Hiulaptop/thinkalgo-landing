# Tasks

## 1. Nền, màu và khung

- [x] 1.1 Đổi nền `body` sang gradient kem → vàng nhạt, thêm component `Clouds` (CSS, 4–6 mây SVG trôi chậm, `prefers-reduced-motion` đứng yên); xác nhận bằng ảnh chụp và đo tương phản chữ ngoài khung
- [x] 1.2 Thay `Section`/`Beat` bằng `Beat` nền trong suốt + `Frame` (khung thông tin chính); bỏ biến thể màu nền theo chương; xác nhận không còn mảng nền lớn khác kem/vàng nhạt
- [x] 1.3 Làm dịu nút: hover nâng nhẹ, bỏ nghiêng và wiggle; xác nhận hover/focus/active trên desktop và cảm ứng

## 2. Nội dung và gỡ chuyển động

- [ ] 2.1 Đổi `01-hook.json` thành `01-hero.json` (headline, subline, 3 highlights, 2 nhãn nút), gỡ `02-problem.json` và `03-turning-point.json`, cập nhật `types.ts`, `index.ts`, `validate-content.mjs`, nav và id `hero`; xác nhận `npm run validate:content` và `typecheck` đạt
- [ ] 2.2 Xoá `Problem`, `TurningPoint`, scene nặng, `useChapterAnimation`/`useReveal` khỏi trang; xác nhận bundle không còn import GSAP/Pixi/Vanta/Matter/tsParticles (`npm run build`)

## 3. Chương theo bản vẽ

- [ ] 3.1 Hero (khung, 3 điểm bán hàng, 2 nút, gợi ý cuộn); đối chiếu wireframe ở desktop 1280×720 và mobile 360×640
- [ ] 3.2 Chương trình (2 cột desktop, tab mobile); đối chiếu wireframe
- [ ] 3.3 Một buổi học (4 bước + 2 lợi ích, không pin); đối chiếu wireframe
- [ ] 3.4 Lộ trình & giáo án mẫu; đối chiếu wireframe
- [ ] 3.5 Giảng viên; đối chiếu wireframe
- [ ] 3.6 Vào lớp & đăng ký (giữ form, Zalo, lỗi); đối chiếu wireframe và thử lại form
- [ ] 3.7 Phụ huynh (giữ cấu trúc, đổi khung nền); đối chiếu wireframe

## 4. Điều hướng và Zalo

- [ ] 4.1 Cập nhật thanh điều hướng, neo cuộn, `#enroll-form`; bỏ gợi ý Zalo cuối chương, giữ thanh Zalo dưới và nút nổi; xác nhận neo cuộn đưa đầu beat sát dưới nav

## 5. Tích hợp

- [ ] 5.1 Sửa các delta spec chưa archive của `landing-structure` (`landing-story`, `playful-ui`) và `fit-viewport-layout` cho khớp spec mới; xác nhận `openspec validate --all --strict`
- [ ] 5.2 Chạy checklist `design.md` §5.7 ở 12 kích thước (6 chuẩn + 6 cửa sổ thấp) và `prefers-reduced-motion`; báo số đo và ảnh
- [ ] 5.3 Cập nhật `design.md` gốc (phong cách Info-first, bảng màu dịu, nền mây) và `AGENTS.md`; chạy `validate:content`, `typecheck`, `lint`, `build`

## Workflow follow-up

- Archive các change theo thứ tự `landing-structure`, `fit-viewport-layout`, `info-first-redesign` sau khi được duyệt.
