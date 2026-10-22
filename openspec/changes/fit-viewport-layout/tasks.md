# Tasks

## 1. Nền tảng bố cục

- [ ] 1.1 Thêm biến `--nav-h`, `--bar-h`, `--safe-h` và token khoảng cách `--space-*` vào `globals.css`; thu nhỏ `Nav` (64/56px) và thanh Zalo dưới (64px + safe-area); xác nhận bằng số đo trên 360×640 và 1280×720 (safe-h ≈ 520 và ≈ 656)
- [ ] 1.2 Tạo component `Beat` (thay `Section`: chiều cao `--safe-h`, `scroll-margin-top`, đệm đáy, mép bo bằng `::before`, bỏ margin âm); xác nhận anchor chương căn ngay dưới nav
- [ ] 1.3 Tạo component dùng chung `Carousel` (scroll-snap + chấm + nút ≥ 48px), `Stepper`, `Dialog` (`<dialog>`), cập nhật `Tabs`; xác nhận thao tác bằng bàn phím và cảm ứng
- [ ] 1.4 Ẩn gợi ý Zalo cuối chương trên mobile (`ZaloHint` chỉ desktop); xác nhận thanh Zalo dưới vẫn hiện

## 2. Chương đầu (Hook, Vấn đề, Bước ngoặt)

- [ ] 2.1 Bố cục lại Hook theo wireframe Ch.1; giới hạn bóng Matter.js vào dải bên/đáy; xác nhận chạy checklist `design.md` §5.7 ở 6 kích thước
- [ ] 2.2 Bố cục lại Vấn đề (pin) theo Ch.2; nét nguệch ngoạc ra dải bên/đáy; xác nhận chạy checklist §5.7
- [ ] 2.3 Bố cục lại Bước ngoặt: 3 thẻ ngang (desktop), stepper (mobile), Pixi ở dải đáy/bên; xác nhận chạy checklist §5.7

## 3. Chương giữa (Hành trình, Một buổi học, Lộ trình, Giảng viên)

- [ ] 3.1 Hành trình: 2 thẻ (desktop) / carousel (mobile) + dialog chi tiết; xác nhận chạy checklist §5.7
- [ ] 3.2 Một buổi học: 4 bước ngang (desktop) / stepper rồi lợi ích (mobile), pin đọc trọn trước khi nhả; xác nhận chạy checklist §5.7
- [ ] 3.3 Lộ trình: hai cột (desktop) / tab nội dung (mobile), giáo án dài mở dialog; xác nhận chạy checklist §5.7
- [ ] 3.4 Giảng viên: tab nhóm + carousel, thành tích trong dialog; xác nhận chạy checklist §5.7

## 4. Chương cuối (Phụ huynh, Vào lớp, Footer)

- [ ] 4.1 Phụ huynh: 2 beat desktop / 3 beat mobile, FAQ phân trang 4 câu (kể cả khi trống); xác nhận chạy checklist §5.7
- [ ] 4.2 Vào lớp: hai cột desktop / 2 beat mobile, nút nổi Zalo không đè nội dung; xác nhận chạy checklist §5.7 và thử lại form (lỗi từng trường, lỗi gửi, thành công)
- [ ] 4.3 Footer vừa một màn, đệm đáy cho thanh Zalo; xác nhận chạy checklist §5.7

## 5. Tích hợp

- [ ] 5.1 Chạy checklist `design.md` §5.7 toàn trang ở 6 kích thước, kèm `prefers-reduced-motion`; lập bảng số đo và ảnh gửi người dùng
- [ ] 5.2 Chạy `npm run validate:content`, `npm run typecheck`, `npm run lint`, `npm run build`; xác nhận tất cả pass và cập nhật `design.md` gốc §5.8 (đổi "chưa đạt" thành kết quả đo mới)

## Workflow follow-up

- Archive `landing-structure` rồi `fit-viewport-layout` sau khi được duyệt và triển khai xong.
