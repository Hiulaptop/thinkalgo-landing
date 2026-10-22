# Design

## Context

Bản `landing-structure` đã chạy nhưng vi phạm luật `design.md` gốc §5 (một chương/beat = một màn hình; khoảng cách tối thiểu). Số đo hiện tại nằm ở §5.8 của `design.md` gốc. Change này chỉ đổi **bố cục và cách chia màn**, không đổi nội dung JSON, schema hay chức năng form/Zalo. Lý do xem `proposal.md`; yêu cầu xem `specs/viewport-fit-layout/spec.md`.

## Goals / Non-Goals

**Goals:** mọi chương/beat vừa `safe-h` ở 6 kích thước chuẩn; chữ không dính; giữ phong cách Playful Friendly và các hiệu ứng đã có.

**Non-Goals:** đổi copy/nội dung, thêm chương, thêm thư viện, tối ưu mobile ngang, đổi bảng màu.

## Decisions

### D1. Biến vùng an toàn
```css
:root { --nav-h: 56px; --bar-h: calc(64px + env(safe-area-inset-bottom)); }
@media (min-width: 768px) { :root { --nav-h: 64px; --bar-h: 0px; } }
:root { --safe-h: calc(100svh - var(--nav-h) - var(--bar-h)); }
```
`100svh` (small viewport height) để thanh địa chỉ của trình duyệt mobile không làm tràn. Số đo theo kích thước chuẩn:

| Viewport | safe-h |
| --- | --- |
| 1920×1080 | 1016 |
| 1366×768 | 704 |
| 1280×720 | 656 |
| 390×844 | ≈ 724 |
| 375×667 | ≈ 547 |
| 360×640 | ≈ 520 |

Ca thiết kế khó nhất: **desktop 656px** và **mobile 520px**. Mọi wireframe dưới đây vẽ theo hai ca này; màn lớn hơn dùng `clamp()` để nới khoảng cách, không thêm nội dung.

### D2. Component `Beat`
`Beat` thay `Section`: `height: var(--safe-h)`, `scroll-margin-top: var(--nav-h)`, nội dung căn giữa theo chiều dọc, `padding-inline: 16px/24px`, `padding-bottom` tối thiểu 16px/24px. Chương nhiều beat là nhiều `Beat` liên tiếp (hoặc một `Beat` pin có stepper). Cỡ chữ/khoảng cách dùng `clamp(min, Xsvh, max)` với `min` ≥ mức tối thiểu của mobile (design gốc §5.5). Bỏ margin âm `-mt-10`; mép bo giữa chương làm bằng `::before` tuyệt đối (không chiếm layout).

### D3. Mẫu chia màn (không thêm dependency)
- **Carousel**: CSS `scroll-snap-type: x mandatory`, mỗi thẻ rộng 100% vùng nhìn, chấm chỉ báo + nút trái/phải ≥ 48px (có bàn phím và `aria-label`).
- **Stepper (pin)**: một thẻ hiện tại một thời điểm, GSAP scrub đổi bước theo cuộn, chấm tiến độ; `prefers-reduced-motion` chuyển thành danh sách tĩnh trong carousel.
- **Tabs**: `role="tablist"` như đang có.
- **Dialog**: phần tử `<dialog>` gốc, cao tối đa `safe-h`, cuộn bên trong, Esc để đóng.
- Khi thiết bị cho cuộn ngang, `overscroll-behavior-x: contain` để không kích hoạt điều hướng trình duyệt; cuộn bên trong dialog dùng `data-lenis-prevent`.

### D4. Gợi ý Zalo cuối chương
Chỉ hiện trên desktop (`hidden md:flex`), nằm trong ngân sách chiều cao của beat. Mobile dựa vào thanh Zalo dưới. Thanh nav và thanh dưới thu nhỏ (56/64px).

### D5. Trang trí tránh vùng chữ
- **Hook (Matter.js)**: bóng chỉ sinh và rơi ở hai dải bên (mỗi dải 20% bề rộng) trên desktop; trên mobile chỉ ở dải đáy 25% chiều cao. Bóng không bao giờ nằm dưới tiêu đề.
- **Problem (nét nguệch ngoạc)**: giới hạn ở hai dải bên desktop; trên mobile chỉ ở đáy/đầu trong vùng trống, tối đa 4 mảnh.
- **PixiJS**: lưới đích nằm ở dải dưới và hai bên, không nằm dưới thẻ.
- **Mascot**: có ô riêng trong lưới bố cục, không `absolute` đè lên thẻ.
- **Nút nổi Zalo (desktop)**: container nội dung chừa lề phải ≥ 96px ở góc dưới phải.

### D6. Thang khoảng cách
Token `--space-1…8` = 4,8,12,16,24,32,48,64px; component chỉ dùng token. Tối thiểu theo bảng design gốc §5.5.

## Wireframe: khung `safe-h`

Mỗi khung dưới đây là **vùng an toàn**; nội dung phải nằm trọn bên trong. `▒` = trang trí (nền động), `[ ]` nút. Đơn vị ước lượng px chiều cao để chứng minh vừa khung.

### Ch.1 Hook (1 beat)

Desktop 1280×720 (safe-h 656):
```
┌─────────────────────────────────────────────── safe-h 656 ─┐
│▒▒                                                        ▒▒│
│▒▒  [Thử trước, hiểu sau]  32                             ▒▒│
│▒▒  "Bạn có bẻ khoá được con số bí mật này không?" ~150   ▒▒│  h1 ≤ 3 dòng
│▒▒  ┌ 2 · 4 · 8 · 16 · ? ┐ 80    gap 24                   ▒▒│
│▒▒  [ 24 ] [ 32 ] [ 20 ]  56                              ▒▒│
│▒▒  dòng phản hồi 28            ◖mascot 140◗              ▒▒│
│▒▒  ↓ Cuộn để biết thêm 48   [💬 Hỏi Zalo]  (desktop)     ▒▒│
│                                  đáy đệm ≥ 24            │
└────────────────────────────────────────────────────────────┘
tổng ≈ 32+150+80+56+28+48 + 5×24 gap = 514 < 656 ✔
```
Mobile 360×640 (safe-h 520):
```
┌──────────── safe-h 520 ────────────┐
│ "Bạn có bẻ khoá được con số bí mật │  h1 3 dòng ≈ 100 (28px)
│  này không?"                        │
│ ┌ 2 · 4 · 8 · 16 · ? ┐ 64  (nhỏ,1 hàng) │
│ [24] [32] [20]  52                  │
│ dòng phản hồi 24                    │
│ ◖mascot 96◗   ↓ Cuộn để biết thêm   │  1 hàng, 96
│ ▒▒▒▒ bóng rơi chỉ ở dải đáy 25% ▒▒▒ │
│            đệm đáy ≥ 16             │
└─────────────────────────────────────┘
≈ 100+64+52+24+96 + 4×16 gap = 400 < 520 ✔ (bỏ chip "Thử trước", bỏ gợi ý Zalo; dùng thanh dưới)
```
Đầu/giữa/cuối animation: chữ bật từng từ → câu đố hiện → chọn đáp án (mascot reo/động viên, bóng rơi ở dải bên) → cuộn: mascot trôi lên.

### Ch.2 Vấn đề (1 beat, pin + scrub)

Desktop 656:
```
┌──────────────────── safe-h 656 ─┐
│▒▒ ~~ 7x? ~~ ┌─ h2 (≤2 dòng) ~120 ─┐ ▒▒ ~~ ∑??? ~~│  nét nguệch ngoạc ở dải bên
│▒▒           │ 3 dòng chữ ≈ 3×40   │ ▒▒           │
│▒▒           │ ◖mascot 160◗        │ ▒▒           │
│▒▒ ~~ if(…)  └─────────────────────┘ ▒▒ x²−4 ~~   │
│                [💬 Hỏi Zalo] (desktop)               │
└──────────────────────────────────────────────────┘
≈ 120+120+160+56 + 3×24 = 528 ✔
```
Mobile 520: h2 2 dòng ≈ 70, 3 dòng chữ (wrap tới 5 dòng) ≈ 130, mascot 112, scribbles chỉ 4 mảnh ở dải trên và dưới (không chồng chữ). ≈ 70+130+112+3×16 = 360 ✔
Beat scrub: dòng 1 → dòng 2 → dòng 3 hiện dần; mascot đổi từ "nghĩ" sang "bối rối"; cuối beat toàn bộ chữ nằm trong khung trước khi nhả pin.

### Ch.3 Bước ngoặt (1 màn, 3 bước)

Desktop 656:
```
┌──────────── safe-h 656 ─┐
│  h2 ≤ 2 dòng ~110                    │
│  ┌ ① Chia nhỏ ┐ ┌ ② Tìm quy luật ┐ ┌ ③ Giải gọn ┐  ~190 (3 thẻ hàng ngang) │
│  Punchline "Đó là tư duy thuật toán" 64 (hiện cuối)        │
│  ▒ Pixi: khối rối→gọn ở dải đáy và hai bên ▒               │
│  [💬 Hỏi Zalo] 56                                           │
└──────────────────────────────────────┘ ≈ 110+190+64+56+4×24 = 516 ✔
```
Mobile 520 (stepper: mỗi lần 1 thẻ):
```
┌───────── safe-h 520 ─────────┐
│ h2 2 dòng ≈ 70               │
│ ┌ ② Tìm quy luật ┐ ≈ 150    │  chỉ thẻ hiện tại; ① ③ mờ ở hai mép
│ ●  ○  ○   chấm tiến độ 16    │
│ ▒ Pixi dải đáy 120 ▒          │
│ punchline (hiện ở bước cuối) 48│
└──────────────────────────────┘ ≈ 70+150+16+120+48+4×16 = 468 ✔
```
Scrub: bước 1 → 2 → 3, khối Pixi dần gọn; cuối: punchline. `reduced-motion`: ba thẻ xếp carousel tĩnh.

### Ch.4 Hai hành trình (1 beat)

Desktop 656: hai thẻ ngang bằng nhau.
```
┌──────────── safe-h 656 ─┐
│ h2 1 dòng 70                                 │
│ ┌ </> Lập trình thi đấu ┐ ┌ ∑ Toán tư duy ┐  ≈ 300 (icon 64, tiêu đề, tóm tắt 2 dòng, độ tuổi) │
│ │ [Xem chi tiết]          │ │ [Xem chi tiết]│  │
│ [💬 Hỏi Zalo] 56                              │
└──────────────────────────┘ ≈ 70+300+56+3×24 = 498 ✔
```
Mobile 520: carousel một thẻ ≈ 300 + chấm chỉ báo 16 + h2 2 dòng 70 → ≈ 430 ✔. "Xem chi tiết" mở **dialog** (cao ≤ safe-h, cuộn bên trong): danh sách học gì, mục tiêu, nút "Xem lộ trình".

### Ch.5 Một buổi học (1 màn pin, 4 bước + lợi ích)

Desktop 656:
```
┌──────────── safe-h 656 ─┐
│ h2 ≤ 2 dòng 100                                      │
│ thanh tiến độ 16                                     │
│ ┌①Thử thách┐┌②Gợi mở┐┌③Tự giải┐┌④Chữa bài┐ ≈ 190 (icon 40, tiêu đề, 1–2 dòng) │
│ 📝 Nhận xét mỗi buổi   🎥 Ghi hình mỗi buổi  ≈ 56 (2 pill cạnh nhau)  │
│ [💬 Hỏi Zalo] 56                                     │
└──────────────────────────┘ ≈ 100+16+190+56+56+4×24 = 514 ✔
```
Mobile 520 (stepper): thanh tiến độ 12, một thẻ bước ≈ 170, chấm 16, h2 70; **sau bước 4** thẻ đổi thành hai pill lợi ích xếp dọc (2×56). ≈ 70+12+170+16+4×16 = 332; lợi ích: 70+112+3×16 = 230 ✔.

### Ch.6 Lộ trình & giáo án mẫu (1 màn, 2 tab môn × 2 tab nội dung)

Desktop 656: hai cột.
```
┌──────────── safe-h 656 ─┐
│ h2 1 dòng 64 · intro 1 dòng 28                      │
│ [Lập trình][Toán tư duy]   tab môn 52                │
│ ┌ Lộ trình (3 cấp dọc, ≈ 3×76) ┐ ┌ Giáo án mẫu ≈ 260 ┐ │
│ │ ①…②…③ (mascot đi dọc đường)   │ │ Mục tiêu/Nội dung/Bài tập │
│ [💬 Hỏi Zalo] 56                                      │
└──────────────────────────┘ ≈ 64+28+52+260+56+4×24 = 556 ✔
```
Mobile 520: tab môn (52) + **tab nội dung** [Lộ trình | Giáo án mẫu] (48) + khung hiển thị một trong hai (≈ 260, nếu giáo án dài thì cắt 4 dòng + "Xem đầy đủ" mở dialog) + h2 56 → ≈ 56+52+48+260+4×16 = 480 ✔.
Mascot đi theo đường chỉ khi tab Lộ trình hiển thị.

### Ch.7 Giảng viên (1 beat, carousel)

Desktop 656:
```
┌──────────── safe-h 656 ─┐
│ h2 ≤ 2 dòng 110 · intro 28                           │
│ [Lớp lập trình][Lớp toán]  tab nhóm 52                │
│ ← ┌ ảnh 96 ┐ ┌ ảnh ┐ ┌ ảnh ┐ → carousel, 3 thẻ/lượt ≈ 240 │
│ [💬 Hỏi Zalo] 56                                       │
└──────────────────────────┘ ≈ 110+28+52+240+56+4×24 = 582 ✔
```
Mobile 520: tab nhóm 48 + một thẻ ≈ 230 (ảnh 72, tên, vai trò, 2 thành tích đầu; còn lại trong dialog "Xem thành tích") + chấm 16 + h2 70 → ≈ 70+48+230+16+3×16 = 412 ✔.

### Ch.8 Phụ huynh (3 beat trên mobile, 1 beat desktop)

Desktop 656:
```
┌──────────── safe-h 656 ─┐
│ h2 64 · intro 28                                      │
│ ┌4 thẻ lợi ích hàng ngang ≈ 160┐                      │
│ ┌ Nhóm Zalo phụ huynh ≈ 96 ───────── [Vào nhóm] ┐     │
│ FAQ: tối đa 4 câu/trang, accordion đóng ≈ 4×56 + pager 40 = 264 │
└──────────────────────────┘ ≈ 64+28+160+96+264+4×24 = 708 ✘ → tách:
```
→ desktop cũng chia **2 beat**: (8a) h2 + 4 thẻ lợi ích + nhóm Zalo (≈ 64+28+160+96+3×24 = 420 ✔); (8b) FAQ (h3 + ≤ 4 câu/trang + pager ≈ 40+224+40+3×24 = 376 ✔).

Mobile 520, 3 beat:
```
8a Lợi ích:  h2 70 + 4 thẻ lưới 2×2 (mỗi ô icon 36 + tiêu đề 2 dòng ≈ 110) = 230 → ≈ 70+230+2×16 = 332 ✔ (bỏ đoạn mô tả dài, mô tả ngắn 1 dòng hoặc ẩn)
8b Nhóm Zalo: icon 56 + tiêu đề + 2 dòng + [Vào nhóm] 56 ≈ 220 ✔ (card đứng một mình, giữa màn)
8c FAQ: h3 40 + ≤ 4 câu/trang ×56 + pager 48 ≈ 312 ✔ (nếu FAQ mở ra, phần trả lời cuộn trong khung ≤ safe-h)
```

### Ch.9 Vào lớp & đăng ký (1 beat desktop, 2 beat mobile)

Desktop 656: hai cột.
```
┌──────────── safe-h 656 ─┐
│ h2 64                                                  │
│ ┌ 3 bước dọc (3×92=276) ┐ ┌ Form: Tên 76 · SĐT 76 · [Đăng ký] 56 · riêng tư 28 · "hoặc" · [💬 Nhắn Zalo] 56 + QR ┐ │
│                           │ ≈ 330 (QR bên cạnh, không chồng)            │
└──────────────────────────┘ ≈ 64+330+2×24 = 442 ✔ (mascot ở cột trái dưới 3 bước, không đè form)
```
Mobile 520, 2 beat:
```
9a 3 bước: h2 70 + 3 thẻ ngang gọn (icon + tiêu đề + 1 dòng, ≈ 80 mỗi) = 240 → ≈ 70+240+3×16 = 358 ✔
9b Form: tiêu đề 32 + Tên 76 + SĐT 76 + [Đăng ký] 56 + riêng tư 28 + "hoặc" 20 + [💬 Nhắn Zalo] 56 + 6×12 gap = 416 ✔ (mascot cheer chỉ hiện khi gửi thành công, thay thế tiêu đề, không thêm chiều cao)
```
Lỗi hiện dưới từng trường (≈ 24 mỗi dòng): trong ngân sách còn dư ≈ 100px ✔. Thông báo gửi lỗi (≈ 64) vừa khung vì dòng "hoặc" ẩn khi có lỗi.

### Footer
Không phải chương; một khối ≤ safe-h (tên, slogan, nút Zalo, 2 dòng ghi chú), đệm đáy cho thanh Zalo.

## Tổng số màn trên mobile
Hook 1 · Vấn đề 1 · Bước ngoặt 1 · Hành trình 1 · Một buổi học 1 · Lộ trình 1 · Giảng viên 1 · Phụ huynh 3 · Vào lớp 2 = **12 màn**; desktop **11 màn** (Phụ huynh 2, Vào lớp 1).

## Risks / Trade-offs

- [Nhiều tab/carousel làm ẩn nội dung] → nội dung vẫn nằm trong HTML (SEO không đổi); chỉ ẩn bằng CSS/thuộc tính `hidden` hợp lệ; carousel và tab dùng được bằng bàn phím.
- [Màn 360×640 quá chật cho một số chương] → ngân sách ở trên đã tính; nếu đo thực tế vượt thì giảm nội dung hiển thị (rút gọn mô tả), không giảm cỡ chữ.
- [Stepper pin phức tạp] → có phương án tĩnh khi `prefers-reduced-motion` và khi máy yếu.
- [Dialog trên iOS cuộn lồng] → `data-lenis-prevent` + `overscroll-behavior: contain`; kiểm tra thủ công.
- [FAQ do bạn soạn có thể dài] → phân trang 4 câu/trang, câu trả lời dài cuộn trong khung.

## Open Questions

- Có commit script kiểm tra bố cục (`scripts/audit-layout.mjs`, chạy Playwright đo 6 kích thước) để dùng lại cho các lần sau không? Đây là công cụ đo, không phải file test, nhưng `AGENTS.md` §5 cấm tự tạo; cần bạn cho phép. Mặc định: chỉ chạy script tạm ngoài repo.
