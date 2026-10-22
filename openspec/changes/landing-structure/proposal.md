# Proposal

## Why

Trung tâm dạy lập trình thi đấu và toán tư duy (học sinh 10–16 tuổi) chưa có landing page. Trang cần thu hút học sinh bằng câu chuyện vui, đồng thời cho phụ huynh đủ thông tin tin cậy để liên hệ qua Zalo hoặc đăng ký học thử. Nội dung phải do người quản trị sửa được mà không đụng code và phải nằm sẵn trong HTML để tốt cho SEO.

## What Changes

- Dựng khung landing page một trang, 10 chương Scroll-Storytelling (học sinh trước, phụ huynh sau), phong cách Playful Friendly theo `design.md` gốc.
- Toàn bộ nội dung cứng (chữ, link, tham chiếu hình, FAQ, giảng viên, giáo án mẫu) lưu trong file JSON có schema; trang render phía server từ JSON nên chữ nằm sẵn trong HTML.
- Hệ thống nút Zalo 4 tầng, hiện ở mọi chương, rất dễ bấm; kèm nút vào nhóm phụ huynh Zalo.
- Form đăng ký học thử 2 trường (Tên, SĐT Zalo).
- Lộ trình + xem trước giáo án mẫu; luồng vào lớp: bài thi đầu vào → học thử 1 buổi miễn phí → học chính thức; mỗi buổi có nhận xét và video ghi hình.
- UI sống động: nền động, nhiều animation, nhiều icon dễ thương, nút có hover sinh động, vẫn có đường lui cho `prefers-reduced-motion`.

Ngoài phạm vi: viết nội dung thật (giảng viên, FAQ do chủ trung tâm cung cấp), tài khoản phụ huynh/xem video ghi hình, thanh toán, CMS giao diện, test tự động.

## Capabilities

### New Capabilities
- `landing-content`: nội dung trang nằm trong JSON có schema, được kiểm tra và render sẵn vào HTML phục vụ SEO.
- `landing-story`: thứ tự và thông điệp 10 chương, điều hướng, trải nghiệm cuộn kể chuyện.
- `zalo-contact`: các điểm chạm Zalo (nút cố định, theo ngữ cảnh, nhóm phụ huynh).
- `trial-registration`: form đăng ký học thử 2 trường và cách xử lý dữ liệu gửi đi.
- `playful-ui`: nền động, animation, icon, hover nút, giảm chuyển động, hiệu năng.

### Modified Capabilities

(không có — repo chưa có spec nào)

## Impact

- Code mới: `src/app`, `src/components`, `src/content` (JSON + kiểu + kiểm tra), `public/` (hình), script kiểm tra nội dung.
- Dùng sẵn các thư viện đã cài: GSAP, Lenis, PixiJS, Vanta (+Three), Matter.js, tsParticles.
- Không thêm dependency mới ở giai đoạn này (xem design.md, Decision 2).
- Dữ liệu cá nhân: chỉ họ tên và SĐT Zalo của người đăng ký (xem spec `trial-registration`).
