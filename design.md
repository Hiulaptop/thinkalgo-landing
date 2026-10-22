# design.md — Scroll-Storytelling

Landing page **kể một câu chuyện qua cuộn trang**: người dùng cuộn = người dùng "đi" qua câu chuyện. Cuộn là trục thời gian; mỗi đoạn cuộn là một *beat*.

> Luật quy trình (spec-driven, vẽ trước khi làm UI, xác nhận tài liệu) nằm ở [`AGENTS.md`](./AGENTS.md). Chi tiết từng section được định nghĩa trong OpenSpec change tương ứng, không ở đây.

## 1. Nguyên tắc

1. **Một ý một màn.** Mỗi chapter chỉ truyền tải một thông điệp.
2. **Cuộn điều khiển câu chuyện.** Animation gắn với tiến độ cuộn (scrub/pin), không chỉ chạy tự động khi vào viewport.
3. **Nhịp điệu.** Xen kẽ cảnh "đắm chìm" (pin, hiệu ứng nền) và cảnh "thở" (nội dung tĩnh, nhiều khoảng trắng).
4. **Cấu trúc kể chuyện:** Mở đầu (hook) → Vấn đề → Bước ngoặt → Giải pháp → Bằng chứng → Lời kêu gọi (CTA).
5. **Hiệu ứng phục vụ nội dung.** Không hiệu ứng trang trí vô nghĩa.
6. **Luôn có đường lui:** `prefers-reduced-motion` hiển thị nội dung tĩnh, đầy đủ ý nghĩa.

## 2. Vai trò công nghệ

| Thư viện | Vai trò |
| --- | --- |
| Lenis | Smooth scroll, nguồn tiến độ cuộn duy nhất; đồng bộ với GSAP ticker |
| GSAP + ScrollTrigger | Timeline, pin, scrub, chuyển cảnh giữa các chapter |
| PixiJS | Cảnh 2D/WebGL tuỳ biến, sprite, shader gắn với tiến độ cuộn |
| Vanta.js | Nền động (WebGL) cho chapter mở đầu/kết |
| Matter.js | Vật lý 2D cho chapter tương tác (vật rơi, va chạm) |
| tsParticles | Hạt nhẹ làm không khí/chuyển cảnh |

Quy tắc: một cảnh nặng (WebGL) hiển thị tại một thời điểm; khởi tạo lười khi gần viewport, huỷ khi rời xa.

## 3. Chương (chapter) — khung mặc định

Chi tiết nội dung chốt qua OpenSpec change đầu tiên. Khung gợi ý:

| # | Chapter | Beat | Gợi ý hiệu ứng |
| --- | --- | --- | --- |
| 1 | Hook | Câu mở, tạo tò mò | Vanta nền + chữ reveal |
| 2 | Vấn đề | Nỗi đau của người dùng | Pin + chữ/hình thay đổi theo scrub |
| 3 | Bước ngoặt | Khoảnh khắc "à ha" | Chuyển cảnh lớn (Pixi/GSAP) |
| 4 | Giải pháp | Sản phẩm xuất hiện | Parallax, Matter.js tương tác |
| 5 | Bằng chứng | Số liệu, phản hồi | Counter, tsParticles nhẹ |
| 6 | CTA | Hành động | Cảnh tĩnh, một nút rõ ràng |

## 4. Ngôn ngữ thiết kế (khởi điểm, sẽ chốt khi vẽ)

- Nền tối mặc định (`--background` / `--foreground` trong `src/app/globals.css`), tương phản đạt WCAG AA.
- Typography lớn, ít chữ mỗi màn; chữ là nhân vật chính.
- Chuyển động: easing mượt, thời lượng gắn scroll; tránh bật nảy quá đà.
- Mobile-first: bố cục và animation phải có phương án riêng cho màn nhỏ; cân nhắc tắt cảnh nặng trên thiết bị yếu.

## 5. Quy trình cho mỗi section

`/opsx:propose` → vẽ wireframe + storyboard các beat trong `design.md` của change → **user approve** → `/opsx:apply` → đối chiếu với bản vẽ.
