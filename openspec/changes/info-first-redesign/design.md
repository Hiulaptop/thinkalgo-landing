# Design

## Context

Hiện có 10 chương (9 file JSON chương) với nền đổi màu theo chương, pin/scrub, stepper, Vanta, Matter.js, PixiJS, tsParticles. Phản hồi: màu rối mắt, quá nhiều animation, chưa thấy thông tin chính. Lý do xem `proposal.md`; yêu cầu xem `specs/info-first-layout/spec.md`. Luật bố cục một màn hình (`design.md` gốc §5) giữ nguyên.

## Goals / Non-Goals

**Goals:** thông tin chính đến trước; mỗi màn một khung thông tin dễ quét; nền dịu một màu với mây trôi; chuyển động tối thiểu.

**Non-Goals:** đổi nội dung chữ thật, đổi form/Zalo, đổi bảng màu gốc, bỏ Lenis (giữ để cuộn mượt).

## Decisions

### D1. Khung thông tin chính (`Frame`) là đơn vị của mọi màn
Mỗi màn = một `Beat` (cao `--safe-h`) chứa **một** `Frame` căn giữa: thẻ kem `#fff8e6`, viền nâu 3px, bo 28px, bóng cứng như hiện tại. Cấu trúc trong khung giống nhau ở mọi màn để dễ quét:

```
┌ Frame ─────────────────────────────────┐
│ [nhãn nhỏ: ví dụ "Chương trình"]        │  ← 1 dòng
│ Tiêu đề h2 (≤ 2 dòng)                    │
│ ─ ý cốt lõi (tối đa 4, mỗi ý 1–2 dòng) ─ │
│ [Nút hành động chính]  (≤ 1)             │
└─────────────────────────────────────────┘
```
Khung rộng tối đa 64rem trên desktop, full-width trừ lề trên mobile. Nút Zalo cố định (thanh dưới/nút nổi) vẫn là kênh liên hệ; gợi ý Zalo cuối chương bỏ hẳn.

### D2. Nền: một gradient + mây trôi (`Clouds`)
- `body`: gradient dọc rất nhẹ từ `#fff1d1` (kem) xuống `#f9e6a8` (vàng nhạt), **không đổi theo chương**.
- `Clouds`: lớp `position: fixed; inset: 0; z-index: 0; pointer-events: none` (nằm sau mọi nội dung), 5–6 đám mây SVG trắng, độ mờ 55–70%, kích thước 120–300px, trôi ngang từ trái sang phải chậm (60–120s/lượt, `animation-delay` âm để có sẵn ở nhiều vị trí khi vào trang) và nhấp nhô dọc ±8px (6–9s). Chỉ animate `transform` (GPU), không canvas/WebGL, không JS.
- Mây nhạt, thấp tương phản với nền kem; nằm sau khung có nền đặc nên không ảnh hưởng chữ trong khung; chữ ngoài khung (nếu có) luôn có tương phản AA trên gradient.
- `prefers-reduced-motion`: mây đứng yên (hoặc ẩn); không animation nào.

### D3. Bảng màu dịu
| Vai trò | Màu |
| --- | --- |
| Nền | `--cream` → `--sun-100` (gradient nhẹ) |
| Khung thông tin | `#fff8e6` + viền `--cocoa-900` |
| Chữ | `--cocoa-900` |
| Nút chính | `--sun-500` |
| Nút Zalo, liên kết | `--aqua` (chữ nâu) |
| Nhấn nhỏ | `--pop-orange` (huy hiệu, số bước), `--pop-red` (lỗi) |
Bỏ các mảng nền đỏ, xanh ngọc, cam, vàng đậm toàn màn.

### D4. Gỡ chuyển động nặng
- **Gỡ khỏi trang** (xoá file code, vẫn lấy lại được từ git): `Problem`, `TurningPoint`, `Hook` (bản câu đố), `scenes/` (Vanta, Matter, Pixi, Particles, Blobs), `Mascot` chuyển động, hook `useChapterAnimation/useReveal`, `Stepper`/pin.
- **Giữ**: Lenis (cuộn mượt, neo cuộn), hover/nhấn của nút (nhẹ: nâng 2px, không nghiêng, không wiggle), icon SVG, `Carousel`/`Dialog` chỉ dùng cho mobile và nội dung phụ.
- **Thư viện** GSAP, PixiJS, Vanta, Three, Matter.js, tsParticles vẫn có trong `package.json` (bạn đã yêu cầu cài để dùng về sau) nhưng không còn import → không vào bundle. Có thể gỡ khỏi `package.json` nếu bạn muốn (xem Open Questions).
- Không còn hiệu ứng hiện dần: tránh lặp lỗi nội dung bị ẩn/cắt đã gặp.

### D5. Nội dung JSON
- `01-hook.json` → `01-hero.json`: `headline`, `subline`, `highlights[3]` (icon + chữ), `ctaPrimary`, `ctaZalo`; bỏ `puzzle`.
- Gỡ `02-problem.json`, `03-turning-point.json`; gộp một dòng mô tả "dạy cách nghĩ" vào `subline`.
- Đổi tên id chương: `hook` → `hero` (nav, logo, neo).
- Cập nhật `types.ts`, `index.ts`, `validate-content.mjs`.

## Wireframe (khung `safe-h`: desktop 656px, mobile 520px; nền = gradient + mây `☁`)

Thứ tự màn: **Hero → Chương trình → Một buổi học → Lộ trình & giáo án → Giảng viên → Vào lớp & đăng ký → Phụ huynh**.

### 1. Hero
Desktop 1280×720:
```
┌──────────────────────────────── safe-h 656 ─┐
│ ☁                                    ☁       │
│   ┌─ Frame ────────────────────────────┐    │
│   │ ThinkAlgo                           │ 32 │
│   │ Lập trình thi đấu & Toán tư duy     │ 96 │  ← h1 ≤ 2 dòng
│   │ Cho học sinh 10–16 tuổi. Dạy cách   │ 56 │  ← subline 2 dòng
│   │ nghĩ, không chỉ học thuộc công thức │    │
│   │ ┌─────────┐┌─────────┐┌─────────┐   │    │
│   │ │📝 Thi   ││🎁 Học   ││🎥 Nhận  │ 96 │  ← 3 điểm bán hàng
│   │ │đầu vào  ││thử 1    ││xét + ghi│    │
│   │ │         ││buổi MP  ││hình mỗi │    │
│   │ └─────────┘└─────────┘└─buổi────┘   │    │
│   │ [💬 Chat Zalo]  [Đăng ký học thử]   │ 56 │
│   └─────────────────────────────────────┘    │
│ ☁                            ↓ Cuộn xuống    │
└─────────────────────────────────────────────┘ ≈ 32+96+56+96+56 + 4×24 = 432 ✔
```
Mobile 360×640 (520): khung full-width: tên 28 · h1 3 dòng 100 · subline 3 dòng 72 · 3 điểm bán hàng xếp dọc 3×44 = 132 · 2 nút xếp dọc 2×52 → ≈ 28+100+72+132+104 + 4×16 = 500 ✔ (nếu vượt: subline ẩn trong chế độ cửa sổ thấp).

### 2. Chương trình
Desktop: khung có 2 cột Lập trình thi đấu | Toán tư duy (icon, tóm tắt, độ tuổi, 3 ý học gì, mục tiêu) ≈ 300 + tiêu đề 56 + nút "Xem lộ trình" 56. Mobile: 2 tab (Lập trình | Toán), một chương trình tại một lúc ≈ 300.
```
┌ Frame ───────────────────────────────────┐
│ Chương trình                              │
│ Hai hành trình, một cách nghĩ             │
│ ┌ </> Lập trình thi đấu ┐┌ ∑ Toán tư duy ┐│
│ │ 10–16 tuổi            ││ 10–16 tuổi    ││
│ │ ✓ Cách nghĩ thuật toán││ ✓ Suy luận…   ││
│ │ ✓ …  ✓ …              ││ ✓ … ✓ …       ││
│ │ 🎯 Mục tiêu           ││ 🎯 Mục tiêu   ││
│ └────────────────────────┘└───────────────┘│
│ [Xem lộ trình]                             │
└───────────────────────────────────────────┘
```

### 3. Một buổi học
Khung: tiêu đề, 4 bước (Thử thách · Gợi mở · Tự giải · Chữa bài) thành một hàng trên desktop / lưới 2×2 trên mobile, dưới là 2 dòng nổi bật "📝 Nhận xét riêng mỗi buổi" và "🎥 Ghi hình mỗi buổi". Không pin, không stepper. ≈ 56+160+88+gaps = 400 (desktop), ≈ 56+200+88+gaps = 460 (mobile) ✔.

### 4. Lộ trình & giáo án mẫu
Khung: tab môn; trái 3 cấp (tên + 1 dòng), phải giáo án mẫu (mục tiêu, nội dung, bài tập rút gọn + "Xem đầy đủ"). Mobile: tab phụ [Lộ trình | Giáo án mẫu]. Bỏ mascot đi bộ.

### 5. Giảng viên
Khung: câu giới thiệu "cựu học sinh chuyên Tin, chuyên Toán, nhiều kinh nghiệm thi đấu"; hai nhóm (Lập trình | Toán), mỗi nhóm hiện thẻ giảng viên (ảnh, tên, vai trò, 1–2 thành tích) cạnh nhau trên desktop; mobile tab nhóm + 1 thẻ/lượt, thành tích đầy đủ mở bằng dialog.

### 6. Vào lớp & đăng ký
Desktop: khung 2 cột, trái 3 bước (Thi đầu vào → Học thử miễn phí → Học chính thức), phải form 2 trường + nút Zalo. Mobile: màn 1 là 3 bước, màn 2 là form (như hiện tại).

### 7. Phụ huynh
Giữ nguyên cấu trúc: màn 1 (lợi ích 4 ô + nhóm Zalo phụ huynh), màn 2 (FAQ phân trang). Chỉ đổi kiểu nền/khung cho đồng nhất.

### Số màn
Desktop 8 (Hero, Chương trình, Một buổi học, Lộ trình, Giảng viên, Vào lớp, Phụ huynh ×2); mobile 10 (+ Vào lớp 2 màn, Phụ huynh 3 màn). Giảm từ 10 và 12.

## Risks / Trade-offs

- [Bớt cảm xúc/"hook bắt mắt" như yêu cầu ban đầu] → Hero có 3 điểm bán hàng rõ ràng thay cho câu đố; nếu muốn giữ một chút vui thì thêm mascot tĩnh, không animation (hỏi ở Open Questions).
- [Mây trôi tốn pin] → chỉ `transform` trên 5–6 phần tử; tắt khi `prefers-reduced-motion`; có thể tắt trên máy yếu.
- [Xoá nhiều code] → vẫn khôi phục được từ git; không thêm dependency.
- [Spec cũ mâu thuẫn] → task 5.1 sửa lại delta spec của `landing-structure`/`fit-viewport-layout` trước khi archive.

## Open Questions

- Có muốn giữ câu đố nhỏ ở Hero không (mặc định: bỏ).
- Có gỡ GSAP/PixiJS/Vanta/Three/Matter.js/tsParticles khỏi `package.json` không (mặc định: giữ, không import).
- Mây: màu trắng thuần hay trắng ngả kem? Số lượng mây (mặc định 6 desktop, 4 mobile).
