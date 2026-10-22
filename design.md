# design.md — Playful Friendly × Scroll-Storytelling

**Đối tượng: học sinh 10–16 tuổi.** Phong cách **Playful Friendly**: dễ thương, ấm áp, vui nhộn, không trẻ con hoá và không "doanh nghiệp".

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

## 4. Ngôn ngữ thiết kế

### 4.1 Tính cách

Thân thiện như một người bạn lớn hơn một chút: vui, khích lệ, không lên lớp. Cảm giác "ấm như nắng" (vàng–cam) với điểm nhấn xanh ngọc để bật lên.

### 4.2 Bảng màu (Palette)

Nguồn sự thật cho màu. Khi dùng trong code, khai báo thành CSS variable trong `src/app/globals.css`, không hard-code mã hex rải rác.

**Họ ấm (chủ đạo): Sunshine → Cocoa**

| Token | Hex | Vai trò |
| --- | --- | --- |
| `--sun-100` | `#F9E6A8` | Nền phụ, thẻ, bong bóng nhẹ |
| `--sun-500` | `#F2A900` | Màu thương hiệu chính, nút chính, điểm nhấn lớn |
| `--sun-700` | `#CC6F00` | Hover/pressed, viền, icon trên nền sáng |
| `--cocoa-900` | `#4D2A00` | **Màu chữ chính**, viền đậm, bóng đổ |

**Họ điểm nhấn**

| Token | Hex | Vai trò |
| --- | --- | --- |
| `--pop-red` | `#DF301C` | Cảnh báo/"vấn đề", cảm xúc mạnh, huy hiệu |
| `--pop-orange` | `#FF9100` | Năng lượng, tia sáng, highlight, hiệu ứng hạt |
| `--cream` | `#FFF1D1` | **Nền trang chính**, nền section "thở" |
| `--aqua` | `#00B7CD` | Màu tương phản (bước ngoặt, giải pháp, link, tương tác) |

**Quy tắc dùng màu**

- Nền mặc định là `--cream`; chữ mặc định là `--cocoa-900`. (Thay cho hướng "nền tối" ở bản khởi tạo.)
- Tỉ lệ gợi ý: ~60% `--cream`/`--sun-100`, ~30% họ vàng–cam, ~10% `--aqua` + `--pop-red` làm điểm nhấn.
- `--aqua` là màu bù với họ ấm: dùng cho khoảnh khắc "à ha" và các thành phần tương tác để người dùng nhận ra ngay chỗ bấm.
- Mỗi chapter có một "màu chủ" (ví dụ Hook: `--sun-500`, Vấn đề: `--pop-red`, Bước ngoặt/Giải pháp: `--aqua`) để người đọc cảm nhận được nhịp câu chuyện qua màu.

**Độ tương phản (WCAG, đã tính từ hex)**

| Chữ trên nền | Tỉ lệ | Dùng cho |
| --- | --- | --- |
| `--cocoa-900` / `--cream` | 11.4 : 1 | Mọi đoạn văn bản ✅ |
| `--cocoa-900` / `--sun-100` | 10.3 : 1 | ✅ |
| `--cocoa-900` / `--sun-500` | 6.4 : 1 | Chữ trên nút chính ✅ |
| `--cocoa-900` / `--pop-orange` | 5.7 : 1 | ✅ |
| `--cocoa-900` / `--aqua` | 5.3 : 1 | Chữ trên nền aqua ✅ |
| `#FFFFFF` / `--pop-red` | 4.6 : 1 | Chữ trắng trên nền đỏ ✅ |
| `--pop-red` / `--cream` | 4.1 : 1 | Chỉ chữ lớn (≥ 24px hoặc ≥ 19px đậm) |
| `--sun-700` / `--cream` | 3.2 : 1 | **Không** dùng cho chữ thường; chỉ viền/icon/chữ rất lớn |
| `#FFFFFF` / `--sun-500`, `--aqua`, `--pop-orange` | < 2.5 : 1 | ❌ Không dùng chữ trắng trên các nền này |

### 4.3 Hình khối & nhân vật

- Bo góc lớn (card ≥ 24px, nút bo tròn tối đa), hình tròn/blob mềm, không góc nhọn.
- Viền dày `--cocoa-900` (2–3px) + bóng đổ cứng lệch (kiểu sticker/nút bấm) tạo cảm giác "chạm được".
- Hình minh hoạ đơn giản, mặt cười/nhân vật mascot dễ thương; icon nét đầy, bo tròn.
- Cho phép nghiêng nhẹ (±2–4°) các sticker/thẻ để vui mắt, nhưng chữ đọc chính phải thẳng.

### 4.4 Chữ & giọng văn

- Font bo tròn, thân thiện, hỗ trợ tiếng Việt đầy đủ dấu (chọn và xác nhận nguồn khi vẽ; ví dụ họ Nunito/Baloo — **phải xác nhận có subset `vietnamese`** trước khi chốt).
- Tiêu đề rất lớn, đậm; thân bài ≥ 18px trên mobile; dòng ngắn.
- Xưng hô gần gũi ("bạn", "mình"), câu ngắn, có thể kèm emoji/biểu tượng rất tiết chế. Không thuật ngữ nặng, không giảng đạo.
- **Thông tin phải tinh**: mỗi màn ≤ 1 thông điệp chính + ≤ 2 dòng hỗ trợ. Cắt mọi thứ không giúp câu chuyện đi tiếp. Số liệu/lợi ích nói bằng ví dụ cụ thể, không liệt kê tính năng.

### 4.5 Hook (màn đầu tiên)

Mục tiêu: trong **3 giây đầu** người xem muốn cuộn tiếp.

- Một câu hỏi/tuyên bố gây tò mò, đánh vào trải nghiệm của học sinh, đặt cực lớn giữa màn hình.
- Có **chuyển động ngay khi vào trang** (nhân vật nhảy ra, chữ bật lên từng từ, hạt lấp lánh `--pop-orange`) và một gợi ý cuộn dễ thương (mũi tên/nhân vật vẫy tay).
- Cuộn là phần thưởng: mỗi cú cuộn đầu tiên phải "mở khoá" thay đổi rõ rệt (nhân vật biến hình, màu nền đổi, vật thể rơi theo vật lý bằng Matter.js).
- Không popup, không form, không chặn nội dung ở màn đầu.
- Nội dung hook cụ thể chốt qua bản vẽ + OpenSpec change đầu tiên, không tự nghĩ ra khi code.

### 4.6 Chuyển động

- Easing nảy nhẹ (back/elastic nhỏ), vui nhưng ngắn; thời lượng gắn với scroll, không gây chóng mặt.
- Hiệu ứng hạt (tsParticles) dạng sao/chấm tròn/lấp lánh theo palette; không chớp quá 3 lần/giây.
- Tôn trọng `prefers-reduced-motion` (bản tĩnh vẫn đủ ý nghĩa).
- Mobile-first: học sinh chủ yếu dùng điện thoại; có phương án riêng cho màn nhỏ, tắt/giảm cảnh nặng trên thiết bị yếu.

### 4.7 An toàn cho độ tuổi 10–16

- Không dark pattern, không đếm ngược gây áp lực, không thu thập dữ liệu cá nhân ngoài mức cần thiết.
- Nếu có form/CTA thu thập thông tin: cần cân nhắc quy định về dữ liệu trẻ vị thành niên (xác nhận với nguồn pháp lý chính thống) và có thể cần phụ huynh đồng ý — chốt trong OpenSpec change tương ứng.

## 5. Quy trình cho mỗi section

`/opsx:propose` → vẽ wireframe + storyboard các beat trong `design.md` của change → **user approve** → `/opsx:apply` → đối chiếu với bản vẽ.
