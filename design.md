# design.md — Info-first, Playful Friendly (cuộn để xem thông tin)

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
7. **Một chương (một beat) = một màn hình, và chữ không bao giờ dính nhau.** Xem §5, đây là luật bắt buộc.

## 2. Công nghệ đang dùng trên trang

| Thư viện | Vai trò |
| --- | --- |
| Lenis | Cuộn mượt và neo cuộn (không thêm offset, đã có `scroll-margin-top`) |
| CSS thuần | Nền gradient và mây trôi (`Clouds`), hover nút |

GSAP, PixiJS, Vanta.js (+ Three), Matter.js, tsParticles vẫn có trong `package.json` nhưng **không được import trên trang** (theo change `info-first-redesign`). Chỉ đưa lại khi người dùng yêu cầu rõ và qua OpenSpec.

## 3. Cấu trúc trang (thông tin quan trọng nhất trước)

Mỗi màn là một **khung thông tin chính** (`Frame`): nhãn nhỏ, tiêu đề, tối đa 4 ý cốt lõi, tối đa 1 nút chính. Thứ tự:

| # | Chương | Thông tin chính |
| --- | --- | --- |
| 1 | Hero | Dạy gì cho ai; thi đầu vào, học thử 1 buổi miễn phí, nhận xét + ghi hình mỗi buổi; nút Zalo và Đăng ký học thử |
| 2 | Chương trình | Lập trình thi đấu và Toán tư duy (học gì, độ tuổi, mục tiêu) |
| 3 | Một buổi học | 4 bước, nhận xét, ghi hình |
| 4 | Lộ trình & giáo án mẫu | Cấp độ và giáo án mẫu |
| 5 | Giảng viên | Cựu học sinh chuyên Tin, chuyên Toán, kinh nghiệm thi đấu |
| 6 | Vào lớp & đăng ký | Thi đầu vào → học thử miễn phí → học chính thức; form 2 trường; Zalo |
| 7 | Phụ huynh | Lợi ích, nhóm Zalo phụ huynh, FAQ |

Không có chương chỉ chứa cảm xúc. Không pin/scrub, không stepper, không hiệu ứng từng chữ, không cảnh WebGL/vật lý/hạt.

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

- Nền là **một gradient liên tục** kem `--cream` → vàng nhạt `--sun-100`, không đổi theo chương; chuyển động nền duy nhất là mây trôi chậm. Khung thông tin nền `#fff8e6`, viền `--cocoa-900`; chữ mặc định `--cocoa-900`.
- Vàng đậm `--sun-500` chỉ cho nút chính; xanh ngọc `--aqua` chỉ cho nút Zalo và nhấn nhỏ; đỏ và cam chỉ cho chi tiết nhỏ (lỗi, huy hiệu). Không dùng mảng nền lớn đỏ/xanh/cam.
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

## 5. Bố cục một màn hình & khoảng cách (BẮT BUỘC)

Luật này ưu tiên cao hơn mọi chi tiết thẩm mỹ khác. Mọi UI mới hoặc sửa đều phải qua checklist §5.7 trước khi báo xong.

### 5.1 Vùng an toàn (safe viewport)

Người dùng chỉ thấy phần màn hình **không bị thanh cố định che**. Định nghĩa:

```
safe-h = 100svh − chiều cao thanh điều hướng trên − chiều cao thanh Zalo dưới (chỉ mobile, gồm safe-area)
```

- Khai báo thành biến CSS dùng chung (`--nav-h`, `--bar-h`, `--safe-h`), không gõ số cứng rải rác.
- Thanh Zalo dưới (mobile) và nút nổi Zalo (desktop) là phần tử cố định: **nội dung chữ/nút không được nằm sau chúng**.
- Mỗi anchor chương phải căn đầu chương ngay dưới thanh điều hướng (`scroll-margin-top: var(--nav-h)`).

### 5.2 Một chương (hoặc một beat) nằm gọn trong một màn hình

- Mỗi chương, và **mỗi beat của chương pin**, phải hiển thị **đầy đủ** trong `safe-h`: không phải cuộn thêm để đọc hết, không có dòng nào bị cắt/che ở đáy, kể cả dòng "Cuộn để biết thêm" và gợi ý Zalo cuối chương.
- Chiều cao chương: `height: var(--safe-h)` (hoặc `min-height` kèm kiểm soát nội dung để không tràn). Nội dung được căn trong vùng đó, đáy có đệm tối thiểu **16px** (mobile) / **24px** (desktop).
- Cỡ chữ, icon, khoảng cách co theo chiều cao màn hình (`clamp()` theo `svh`), không dùng cỡ cố định làm tràn màn thấp.
- **Nội dung quá nhiều thì chia thêm beat, không nhồi.** Cách chia: nhiều beat pin + scrub, tab, accordion, carousel vuốt ngang, "xem thêm". Cấm giải quyết bằng cách thu nhỏ chữ dưới mức đọc được.
- Ngoại lệ duy nhất: danh sách tự nhiên dài do người dùng chủ động mở (FAQ mở rộng, giáo án đầy đủ) — phần *đóng* mặc định vẫn phải vừa một màn hình.

**Ngân sách nội dung mỗi màn:**

| Thành phần | Tối đa |
| --- | --- |
| Tiêu đề | 1 (≤ 2 dòng trên mobile, ≤ 3 dòng trên desktop) |
| Khối nội dung (thẻ/bước/ô) | 3–4 (mobile: tối đa 3 hoặc xếp thành carousel/tab) |
| Dòng chữ hỗ trợ | ≤ 2 dòng |
| Hàng CTA/Zalo | 1 |
| Tương tác chính (câu đố, form) | 1 |

### 5.3 Thiết bị chuẩn để kiểm tra

| Loại | Kích thước | Ghi chú |
| --- | --- | --- |
| Desktop | 1920×1080, 1366×768, 1280×720 | 1280×720 là ca khó nhất |
| Mobile dọc | 390×844, 375×667, 360×640 | 360×640 / 375×667 là ca khó nhất |

Một chương đạt khi vừa `safe-h` ở **cả 6 kích thước**. Mobile ngang không phải mục tiêu thiết kế nhưng trang không được vỡ.

**Cửa sổ thấp (bắt buộc kiểm tra thêm).** Màn hình đầy đủ không phải là vùng nhìn thấy thật: thanh địa chỉ/tab của trình duyệt chiếm khoảng 100–120px, nên laptop 1366×768 chỉ còn ≈ 1366×650 và cửa sổ không phóng to có thể thấp hơn. Phải kiểm tra thêm: 1366×657, 1280×600, 1024×600, 1440×600, 869×532, 500×532 (và 768×1024, 600×800 để chắc không vỡ ở giữa). Thanh điều hướng không được xuống dòng chữ ở bất kỳ kích thước nào (dưới 1024px dùng nút menu).

**Chế độ cửa sổ thấp (compact tier):** khi chiều cao viewport ≤ 700px (mọi chiều rộng), mức khoảng cách tối thiểu nhìn thấy là mức của mobile (16px) và được phép ẩn nội dung phụ (gợi ý Zalo cuối chương vì nút Zalo cố định vẫn còn, đoạn giới thiệu, icon trang trí, mô tả thứ cấp). **Không** được ẩn nội dung bắt buộc (câu hook, câu đố, lộ trình, form, dòng quyền riêng tư) và **không** được thu nhỏ chữ.

### 5.3b Điều hướng neo

Lenis đã tự tính `scroll-margin-top` của CSS; **không thêm offset thứ hai** vào Lenis (từng gây cuộn hụt đúng bằng chiều cao nav). Đích của nút "Học thử" là beat chứa form (`#enroll-form`), không phải đầu chương.

### 5.4 Chương pin

- Beat cuối của chương pin phải đọc được đầy đủ trong `safe-h` **trước khi** chương nhả pin; chiều dài pin đủ để đọc (không cắt ngang một beat).
- Nội dung pin không được cao hơn khung pin. Nếu cao hơn → thêm beat, không tăng chiều cao khung.

### 5.5 Khoảng cách (spacing): chữ không dính vào thành phần khác

Dùng thang 4/8 px (4, 8, 12, 16, 24, 32, 48, 64). **Khoảng cách là khoảng cách nhìn thấy bằng mắt: tính từ mép ngoài của bóng đổ, viền và vòng focus**, không phải từ khung phần tử. Thẻ và nút có bóng đổ cứng 5–6px (9px khi hover), nên khoảng cách giữa các khối trong layout phải cộng thêm phần bóng đổ (ví dụ gap 24px chỉ còn ≈ 18px nhìn thấy). Tối thiểu (nhìn thấy):

| Quan hệ | Mobile | Desktop |
| --- | --- | --- |
| Tiêu đề → nội dung | 16px | 24px |
| Giữa hai khối/thẻ | 16px | 24px |
| Chữ → mép thẻ/viền/pill (padding trong) | 16px | 20px |
| Giữa hai nút | 12px | 16px |
| Icon → chữ cạnh nó | 8px | 12px |
| Chữ → nút bấm gần nhất | 16px | 24px |
| Chữ → mép màn hình | 16px | 24px |
| Chữ → mascot/hình minh hoạ | 16px | 24px |

Quy tắc:
- **Cấm** chữ chạm hoặc chồng lên thẻ, nút, icon, mascot, nút nổi Zalo, thanh cố định. Các bounding box của chữ và của thành phần khác không được giao nhau.
- Nền động và trang trí (bóng Matter.js, nét nguệch ngoạc, hạt, mascot) chỉ nằm **vùng không có chữ**, hoặc nằm **dưới** chữ và không làm chữ mất độ tương phản (§4.2). Nếu cần đặt chữ trên nền rối, chữ phải nằm trên pill/thẻ có nền đặc.
- **Cấm** margin âm để chồng chữ. Chồng mép giữa hai chương (bo góc) chỉ là đệm nền: `padding-top` của chương dưới ≥ độ chồng + 24px.
- Mọi `.beat-inner` dùng một gap chung `clamp(24px, 4.5svh, 36px)` (đã trừ bóng đổ vẫn ≥ 16px mobile / ≥ 24px desktop); không tự chỉnh gap riêng từng chương trừ khi đo lại.
- Chữ cách mép trái/phải màn hình tối thiểu 16px (mobile) / 24px (desktop), cách mép dưới của vùng an toàn tối thiểu 16px, cách thanh điều hướng trên tối thiểu 12px.
- Khoảng cách giữa các khối trong cùng một màn phải đều theo thang trên, không "chừa tuỳ hứng". Khi màn thấp, co khoảng cách theo `clamp()` nhưng không xuống dưới mức tối thiểu của mobile.
- Nút nổi Zalo (desktop) cách nội dung/nút bấm khác tối thiểu 24px; nội dung tương tác không đặt ở góc phải dưới.

### 5.6 Hệ quả cho bản vẽ

Mọi wireframe trong OpenSpec change phải **vẽ khung `safe-h`** và cho thấy nội dung nằm trọn trong đó ở ít nhất: desktop 1280×720 và mobile 360×640. Trạng thái đầu/giữa/cuối của mỗi beat đều phải vừa khung. Wireframe không thể hiện điều này thì chưa đủ để duyệt.

### 5.7 Checklist trước khi báo xong (kiểm tra thủ công bằng Playwright/Chromium, không tạo file test)

Với từng chương × 6 kích thước ở §5.3:
1. Chụp ảnh màn hình đầu chương và từng beat; xem bằng mắt.
2. Đo: chiều cao nội dung ≤ `safe-h` (không có `scrollHeight` > khung); không phần tử chữ nào nằm sau thanh cố định.
3. Đo: không có hai bounding box chữ/thành phần giao nhau ngoài ý đồ (trừ nền trang trí cho phép ở §5.5); khoảng cách nhìn thấy (đã trừ bóng đổ) giữa các khối liền kề ≥ mức tối thiểu §5.5; chữ cách mép màn hình, mép dưới và thanh nav đúng mức tối thiểu.
3b. Kiểm tra bằng thao tác thật: bấm các nút/liên kết neo ("Cuộn để biết thêm", mục trên thanh điều hướng, "Học thử") và xác nhận đầu beat đích nằm đúng sát dưới thanh điều hướng, không còn thấy phần của beat trước.
4. Dòng "Cuộn để biết thêm" và gợi ý Zalo cuối chương nhìn thấy đầy đủ.
5. Báo cáo số đo và ảnh cho người dùng; chương nào không đạt thì nói rõ, không báo "xong".

### 5.8 Kết quả đo hiện tại (sau change `fit-viewport-layout`)

Đo bằng Playwright/Chromium ở **12 kích thước**: 6 kích thước chuẩn §5.3 và 6 cửa sổ thấp/trung gian (1366×657, 1280×600, 1024×600, 869×532, 500×532, 768×1024), ở cả chế độ có animation và `prefers-reduced-motion`; chương pin đo thêm ở trạng thái cuối. Các tiêu chí đã đo:

- chiều cao nội dung ≤ `safe-h` trừ đệm; chữ nằm trong vùng an toàn, không dưới nút nổi Zalo;
- chữ không giao với thẻ/nút/ô nhập/linh vật khác;
- khoảng cách nhìn thấy (đã trừ bóng đổ) giữa các khối ≥ 16px (mobile và cửa sổ thấp) / 24px (desktop cao); chữ cách mép ngang, mép dưới và thanh nav đúng mức tối thiểu;
- không còn phần tử nào bị ẩn/mờ sau khi hiệu ứng vào kết thúc (nội dung cuối màn hình phải hiện ngay khi beat vào khung);
- bấm "Cuộn để biết thêm" và các liên kết trên thanh điều hướng đưa đầu beat đích sát dưới nav (lệch 0px).

| Kết quả | Desktop | Mobile |
| --- | --- | --- |
| Beat vượt `safe-h` hoặc có chữ dính | 0 / 10 | 0 / 12 |

Bài học đã ghi vào luật: (1) kích thước màn hình đầy đủ không phải vùng nhìn thật, luôn đo cả cửa sổ thấp; (2) khoảng cách phải tính từ mép nhìn thấy (gồm bóng đổ); (3) hiệu ứng hiện dần không được kích hoạt theo vị trí tương đối với màn hình mà làm lộ chậm nội dung cuối beat, và không được dịch chuyển trong vùng cuộn có `overflow`.

Cách tự đo lại: script đo là công cụ tạm (không nằm trong repo, `AGENTS.md` §5); khi cần, viết lại theo checklist §5.7.

## 6. Quy trình cho mỗi section

`/opsx:propose` → vẽ wireframe + storyboard các beat trong `design.md` của change (có khung `safe-h`, §5.6) → **user approve** → `/opsx:apply` → đối chiếu với bản vẽ **và chạy checklist §5.7**.
