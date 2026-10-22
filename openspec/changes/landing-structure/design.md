# Design

## Context

Repo mới khởi tạo: Next.js 15.5 (App Router), React 19, Tailwind 4, GSAP, Lenis, PixiJS 8, Vanta, Three, Matter.js, tsParticles 4. Bảng màu, giọng văn và luật chuyển động nằm ở `design.md` gốc của repo. Lý do thay đổi xem `proposal.md`.

Ràng buộc: người dùng cuối 10–16 tuổi (chủ yếu điện thoại) và phụ huynh; Zalo là kênh liên hệ chính; SEO quan trọng; không viết test (AGENTS.md §5).

## Goals / Non-Goals

**Goals:**
- Nội dung trong JSON, render sẵn vào HTML, sửa nội dung không đụng component.
- Mạch câu chuyện 10 chương, nền động + animation + icon + hover nút sinh động.
- Zalo ở mọi nơi, form 2 trường.

**Non-Goals:**
- CMS giao diện, đa ngôn ngữ, tài khoản phụ huynh, thanh toán, trang phụ ngoài trang chủ.
- Viết nội dung thật thay chủ trung tâm.

## Decisions

### D1. Nội dung: JSON tĩnh, import trong Server Component
`src/content/*.json` được import trực tiếp trong Server Component nên chữ nằm trong HTML lúc build (SSG), không `fetch` ở client. Tách theo chủ đề để dễ sửa:

```
src/content/
  site.json          # tên, slogan, SEO, OG, JSON-LD (Organization/FAQPage)
  contact.json       # zaloChatUrl, zaloGroupUrl, zaloQrImage, phone
  nav.json
  chapters/
    01-hook.json  02-problem.json  03-turning-point.json
    04-journeys.json  05-lesson.json  06-roadmap.json
    07-teachers.json  08-parents.json  09-enroll.json
  media.json         # id → { src, alt, width, height, priority }
```
Quy ước: mọi trường có `status: "ready" | "placeholder"`. Chương/mục `placeholder` không render ở bản production (spec `landing-content`). Hình tham chiếu bằng id trong `media.json`, file thật ở `public/`.

*Phương án bỏ:* CMS/headless (quá nặng cho giai đoạn đầu); `fetch` JSON ở client (xấu SEO, chậm).

### D2. Kiểm tra nội dung: kiểu TypeScript + script kiểm tra, không thêm dependency
Kiểu TS cho từng file JSON + `scripts/validate-content.mjs` (kiểm tra trường bắt buộc, alt hình, id media tồn tại, file ảnh tồn tại, URL Zalo hợp lệ), chạy trong `npm run validate:content` và trước `build`.
*Phương án bỏ:* thêm Zod/Ajv — hữu ích nhưng cần xác nhận tài liệu theo AGENTS.md §1 và chưa cần ở quy mô này; có thể đề xuất sau.

### D3. Cuộn và animation: một nguồn cuộn duy nhất
`SmoothScrollProvider` (client) khởi tạo Lenis, nối vào ticker của GSAP và `ScrollTrigger.update`; mỗi chương là một component với timeline riêng, dọn dẹp khi unmount. Chương đăng ký với một "chapter registry" để thanh điều hướng và nền biết chương hiện tại. Cách nối Lenis–GSAP–ScrollTrigger phải tra tài liệu chính thức của đúng version trước khi code (task 3.1).

### D4. Nền động: SceneManager, một cảnh nặng tại một thời điểm
Nền gồm hai lớp: (a) lớp màu/blob bằng CSS, luôn có, đổi theo màu chủ chương; (b) một cảnh nặng do `SceneManager` gắn/gỡ theo chương:

| Chương | Màu chủ | Nền | Hiệu ứng thêm |
| --- | --- | --- | --- |
| 1 Hook | `sun-500` | Vanta (kiểu chọn sau khi xác nhận docs) hoặc blob CSS nếu thiết bị yếu | Matter.js: bóng/số rơi; tsParticles: sao lấp lánh `pop-orange` |
| 2 Vấn đề | `pop-red` | CSS: nét nguệch ngoạc, số lộn xộn | Pin + scrub: đề bài rối dần |
| 3 Bước ngoặt | `aqua` | PixiJS: rối → gọn | GSAP chuyển cảnh |
| 4 Hai hành trình | `sun-500` / `aqua` | CSS blob | Thẻ hover nghiêng, icon cử động |
| 5 Một buổi học | `sun-100` | CSS | 4 bước pin + scrub |
| 6 Lộ trình | `pop-orange` | CSS + đường đi SVG | Nhân vật đi theo tiến độ cuộn |
| 7 Giảng viên | cream | CSS nhẹ | Thẻ lật |
| 8 Phụ huynh | cream | tĩnh | Gần như không chuyển động |
| 9 Vào lớp | `sun-500` | tsParticles nhẹ (pháo hoa/sao) | Nút Zalo "vẫy" |

Thư viện nặng chỉ nạp bằng `dynamic import` phía client, khi chương gần khung nhìn; chữ vẫn SSR. Thiết bị yếu/màn nhỏ/`prefers-reduced-motion` dùng lớp CSS thay cảnh nặng. Tên effect Vanta, API tsParticles v4 và PixiJS v8 phải tra docs đúng version (task 3.3–3.5).

### D5. Icon: bộ SVG inline tự có, bo tròn, nét đầy
Component `Icon` đọc từ một bộ SVG nội bộ (code, trophy, brain, star, rocket, chat, heart, video, check, book, ...). Mascot và minh hoạ lớn là SVG, nhờ vậy animate được bằng GSAP và không tăng request.
*Phương án bỏ:* thư viện icon có sẵn (phong cách không đủ "dễ thương"); emoji (khác nhau giữa thiết bị).

### D6. Nút: một component `Button`, biến thể + hover riêng
Biến thể: `primary` (sun-500), `zalo` (aqua), `ghost`. Viền cocoa dày + bóng đổ cứng; hover: nảy lên, nghiêng nhẹ, icon cử động; active: ấn xuống; focus-visible: viền sáng rõ. Cảm ứng dùng trạng thái `:active`. Chỉ biến đổi `transform/opacity`.

### D7. Zalo: dữ liệu từ `contact.json`, component dùng chung
`ZaloButton` (biến thể: `bar`, `fab`, `inline`, `hero`) và `ZaloBottomBar` (mobile) / `ZaloFab` (desktop). Mọi lời gợi ý theo chương lấy từ JSON của chương. Định dạng liên kết `zalo.me/...` cho chat và nhóm, mã QR, và việc có dùng widget Zalo OA hay không phải xác nhận với tài liệu chính thức của Zalo trước khi code (task 4.1). Chừa vùng đệm dưới trang để thanh dưới không che nội dung cuối và form.

### D8. Form: Server Action + adapter đích đến
Form (client, 2 trường) gọi một Server Action; action kiểm tra lại dữ liệu ở server rồi gửi tới một `RegistrationSink` (interface). Bản đầu: sink gọi webhook cấu hình bằng biến môi trường `REGISTRATION_WEBHOOK_URL` (có thể trỏ tới Google Sheets/Apps Script hoặc dịch vụ khác); khi chưa cấu hình, ở môi trường dev ghi log, ở production trả lỗi có đường lui Zalo. Chống spam: trường bẫy ẩn (honeypot) + giới hạn tần suất theo IP + chặn bấm đúp. Không CAPTCHA kiểu câu đố (khó với trẻ).
*Phương án bỏ:* lưu DB riêng (chưa cần); mailto (trải nghiệm kém).

### D9. Font tiếng Việt
Dùng `next/font` với font bo tròn có subset `vietnamese`. Ứng viên Nunito (thân bài) và Baloo 2 (tiêu đề) — phải xác nhận có subset tiếng Việt và giấy phép trước khi chốt (task 3.2).

### D10. SEO
Metadata API của Next sinh title/description/OG từ `site.json`; `FAQPage` JSON-LD sinh từ FAQ của chương 8; ảnh OG dựng sẵn; `sitemap`/`robots`; HTML ngữ nghĩa (`h1` duy nhất ở Hook, mỗi chương một `section` có `h2`).

## Wireframe và storyboard

Chú thích: `[ ]` nút, `( )` thành phần tương tác, `★✦` hạt lấp lánh, `◖◗` mascot. Mascot cụ thể do bạn duyệt khi vẽ ở bước sau (xem Open Questions).

### Thành phần dùng chung

**Desktop**
```
┌─────────────────────────────────────────────────────────────┐
│ ◖LOGO◗   Chương trình  Giảng viên  Phụ huynh  [💬Chat Zalo] [Học thử] │ ← nav cố định
├─────────────────────────────────────────────────────────────┤
│                         (nội dung chương)                    │
│                                                    ┌────┐   │
│                                                    │ 💬 │   │ ← FAB Zalo (góc phải dưới, vẫy nhẹ)
│                                                    └────┘   │
└─────────────────────────────────────────────────────────────┘
```
**Mobile**
```
┌──────────────────────┐
│ ◖LOGO◗        [☰]    │ ← nav thu gọn, menu có "Phụ huynh" + Zalo
│     (nội dung)       │
├──────────────────────┤
│ [💬 Chat Zalo][Học thử]│ ← thanh dưới cố định, nút ≥ 48px
└──────────────────────┘
```

### Ch.1 Hook — màu chủ sun-500
```
Desktop                                   Mobile
┌─────────────────────────────┐          ┌───────────────┐
│ ★  ·  ✦          ·   ★      │          │  ★   ✦    ★   │
│  "Bạn có bẻ khoá được       │          │ "Bạn có bẻ    │
│   con số bí mật này không?" │          │  khoá được    │
│        3 · ? · 9 · ? · 27   │          │  con số bí    │
│   (81) (30) (12)  ◖mascot◗  │          │  mật này?"    │
│        ↓ cuộn để biết thêm  │          │ 3·?·9·?·27    │
└─────────────────────────────┘          │ (81)(30)(12)  │
                                         │  ◖mascot◗ ↓   │
                                         └───────────────┘
```
- Đầu: chữ bật từng từ, bóng/số rơi (Matter.js), sao lấp lánh, mascot nhảy ra.
- Giữa: chọn đáp án → đúng: mascot reo + pháo sao; sai: mascot động viên, đáp án rung nhẹ.
- Cuối (cuộn): mascot kéo màn nền chuyển sang chương 2.
- Câu hook và câu đố cụ thể nằm trong `01-hook.json`, cần bạn chốt.

### Ch.2 Vấn đề — màu chủ pop-red
```
┌─────────────────────────────┐
│ "Có những bài toán          │
│  không có công thức sẵn"    │
│   ~~ 7x? ~~  ??  ~~~  3?4   │ ← nét nguệch ngoạc, số lộn xộn
│          ◖mascot gãi đầu◗   │
└─────────────────────────────┘
```
- Pin: cuộn đến đâu thì đề bài càng rối, mascot càng bối rối (đầu → giữa → cuối).
- Cuối: màn đỏ rung nhẹ rồi tối lại, chuẩn bị bước ngoặt.

### Ch.3 Bước ngoặt — màu chủ aqua
```
┌─────────────────────────────┐
│  ✦ "Nghĩ có phương pháp"    │
│  ① Chia nhỏ → ② Tìm quy luật │
│        → ③ Giải             │
│   (rối ~~~ ──► gọn ▢▢▢)     │ ← Pixi: nét rối thành khối gọn
└─────────────────────────────┘
```
- Đầu: nền đỏ chuyển aqua bằng một cú "bật đèn".
- Giữa: 3 bước hiện lần lượt, nét rối được sắp xếp lại.
- Cuối: chữ "Đó là tư duy thuật toán" bật lên.

### Ch.4 Hai hành trình
```
Desktop                                  Mobile
┌────────────┐  ┌────────────┐          ┌────────────┐
│ </> Lập trình│ │ ∑ Toán tư duy│         │ </> Lập trình│
│ thi đấu    │  │            │          │ thi đấu    │
│ Học gì/Tuổi│  │ Học gì/Tuổi│          │ [Xem thêm] │
│ Mục tiêu   │  │ Mục tiêu   │          ├────────────┤
│[Xem lộ trình]│ │[Xem lộ trình]│         │ ∑ Toán tư duy│
└────────────┘  └────────────┘          │ [Xem thêm] │
                                         └────────────┘
```
- Thẻ nghiêng ±3°, hover: nảy lên + icon cử động; bấm: thẻ mở chi tiết, có nút xuống chương 6.

### Ch.5 Một buổi học
```
  ① Thử thách ──► ② Gợi mở ──► ③ Tự giải ──► ④ Chữa bài
        (bước đang cuộn tới được phóng to + icon nhảy)
  📝 Mỗi buổi có nhận xét     🎥 Mỗi buổi được ghi hình
```
- Pin 4 bước: mỗi bước một cảnh minh hoạ, thanh tiến độ chạy theo cuộn. Dòng cuối: nhận xét và video ghi hình mỗi buổi.
- Mobile: các bước xếp dọc, thanh tiến độ ở cạnh trái.

### Ch.6 Lộ trình & giáo án mẫu
```
  Lập trình:  ●─Cấp 1─●─Cấp 2─●─Cấp 3─●─Cấp 4─🏆
  Toán:       ●─Cấp 1─●─Cấp 2─●─Cấp 3─●─Cấp 4─🏆
  (nhân vật đi dọc đường theo cuộn)
  ┌ Giáo án mẫu ──────────────┐
  │ (Lập trình) (Toán)         │ ← tab
  │ Buổi mẫu: mục tiêu · nội dung · bài tập │
  │ [Xem giáo án đầy đủ]       │
  └───────────────────────────┘
  Muốn xem thêm giáo án? [💬 Hỏi Zalo]
```
- Số cấp, tên cấp, nội dung giáo án lấy từ `06-roadmap.json` (bạn cung cấp).
- Mobile: lộ trình dọc, giáo án là danh sách mở/đóng.

### Ch.7 Giảng viên
```
 ┌──────┐ ┌──────┐ ┌──────┐   Nhóm Tin │ Nhóm Toán
 │ ảnh  │ │ ảnh  │ │ ảnh  │   Cựu học sinh chuyên Tin/Toán
 │ Tên  │ │ Tên  │ │ Tên  │   Kinh nghiệm thi đấu
 │ 🏅 …  │ │ 🏅 …  │ │ 🏅 …  │   (thẻ lật xem thành tích)
 └──────┘ └──────┘ └──────┘
```
- Mobile: vuốt ngang. Thành tích chỉ hiển thị khi dữ liệu thật đã có (`status: ready`).

### Ch.8 Dành cho phụ huynh (nền cream, ít chuyển động)
```
 ┌ Con sẽ đạt được gì ┐ ┌ Theo dõi tiến độ ┐
 │ …                  │ │ 📝 Nhận xét mỗi buổi │
 │                    │ │ 🎥 Video ghi hình    │
 └────────────────────┘ └──────────────────┘
 ┌ Nhóm Zalo phụ huynh ──────────────────┐
 │ Xem phụ huynh khác trao đổi · [Vào nhóm] │
 └──────────────────────────────────────┘
 Câu hỏi thường gặp  (mở/đóng)  ▸ …  ▸ …
 Chưa thấy câu trả lời? [💬 Hỏi Zalo]
```
- FAQ do bạn soạn trong `08-parents.json`; sinh JSON-LD FAQPage.

### Ch.9 Vào lớp & đăng ký
```
 ① Bài thi đầu vào ─► ② Học thử 1 buổi MIỄN PHÍ ─► ③ Học chính thức
 ┌──────────────────────────────┐
 │ Tên            [____________]│
 │ SĐT Zalo       [____________]│
 │     [ Đăng ký học thử ]       │
 │   hoặc [ 💬 Nhắn Zalo ngay ]  │  + mã QR (desktop)
 └──────────────────────────────┘
 Dữ liệu chỉ dùng để liên hệ tư vấn học thử.
```
- Đầu: ba bước hiện lần lượt, nút "Đăng ký" nảy nhẹ.
- Thành công: pháo sao tsParticles + mascot reo + lời nhắn "sẽ nhắn Zalo cho bạn".
- Lỗi: dữ liệu giữ nguyên, hiện nút Zalo.

### Footer
Logo, tên trung tâm, Zalo, địa chỉ/hình thức học, dòng giải thích dữ liệu.

## Risks / Trade-offs

- [Quá nhiều hiệu ứng khiến máy yếu giật] → SceneManager giữ một cảnh nặng, đo hiệu năng, có phiên bản nhẹ, tôn trọng reduced-motion.
- [Chủ nội dung sửa JSON sai] → script kiểm tra chặn build kèm thông báo rõ.
- [Dữ liệu thành tích giả] → `status: placeholder` không render ở production.
- [Vanta/Three chưa rõ tương thích] → xác nhận version trước khi dùng; nếu không ổn, thay bằng Pixi/CSS.
- [Form gửi đi nơi chưa chọn] → adapter `RegistrationSink` + đường lui Zalo; điểm đến cuối cùng chốt sau.
- [Dữ liệu trẻ vị thành niên] → chỉ thu tên + SĐT, nêu mục đích; xác nhận yêu cầu pháp lý với nguồn chính thống trước khi ra mắt.

## Open Questions

- Mascot/nhân vật: dùng nhân vật của trung tâm hay thiết kế mới? (ảnh hưởng bước vẽ chi tiết, không đổi cấu trúc.)
- Điểm đến cuối cùng của form (Google Sheets, email, Zalo OA…).
- Số cấp và tên cấp của lộ trình, định dạng giáo án mẫu (cố định trong JSON hay PDF).
- Học trực tiếp hay online hay cả hai (hiển thị ở chương 9 và footer).
