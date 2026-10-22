# Proposal

## Why

Bản hiện tại đặt 3 màn đầu (Hook, Vấn đề, Bước ngoặt) cho cảm xúc và hiệu ứng mà không nói gì về trung tâm; thông tin thật chỉ bắt đầu từ màn thứ 4 và các điểm bán hàng (thi đầu vào, học thử miễn phí, nhận xét + video mỗi buổi, giảng viên cựu chuyên) nằm rải rác phía sau. Mỗi chương còn đổi một màu nền khác nhau (vàng, đỏ, xanh ngọc, kem, cam…) cộng bóng, hạt, ô vuông, pin/scrub nên rối mắt. Người xem (học sinh và phụ huynh) cần thấy thông tin chính ngay khi cuộn, với giao diện dịu mắt.

## What Changes

- **Thông tin lên trước**: mỗi màn là một **khung thông tin chính** (một thẻ có tiêu đề + vài ý cốt lõi + một nút hành động), cuộn xuống là gặp thông tin kế tiếp. Bỏ 2 chương chỉ có cảm xúc (Vấn đề, Bước ngoặt); thông điệp của chúng gộp thành một dòng ở đầu trang.
- **Hero mới** nêu ngay: trung tâm dạy gì cho ai, 3 điểm bán hàng (thi đầu vào, học thử 1 buổi miễn phí, nhận xét + ghi hình mỗi buổi) và 2 nút (Chat Zalo, Đăng ký học thử).
- **Một nền duy nhất**: nền kem–vàng nhạt liên tục, chỉ có **mây trôi bồng bềnh chậm** làm chuyển động; bỏ đổi màu nền theo chương, bỏ Vanta, Matter.js, PixiJS, tsParticles, nét nguệch ngoạc và blob.
- **Bảng màu dịu**: kem/vàng nhạt làm nền, một màu nhấn chính (vàng đậm) cho nút chính, xanh ngọc chỉ cho nút Zalo; đỏ và cam chỉ dùng chấm nhỏ (huy hiệu, lỗi).
- **Bớt animation**: bỏ pin/scrub, stepper và hiệu ứng từng chữ; chỉ còn mây trôi, hiện mờ nhẹ khi vào khung (không dịch chuyển) và hover nút nhẹ nhàng. `prefers-reduced-motion` tắt cả mây.
- Giữ nguyên các luật bố cục một màn hình (`design.md` §5), nút Zalo ở mọi nơi, form 2 trường, nội dung JSON.

Ngoài phạm vi: nội dung thật (giảng viên, FAQ, giáo án), đổi bảng màu gốc, đổi schema JSON ngoài việc thêm trường cho hero.

## Capabilities

### New Capabilities
- `info-first-layout`: thứ tự chương, khung thông tin chính cho mỗi màn, nền mây trôi duy nhất, giới hạn màu và chuyển động.

### Modified Capabilities

(không có — các spec của `landing-structure` và `fit-viewport-layout` chưa archive; xem Impact)

## Impact

- **Thay thế một phần** yêu cầu trong spec chưa archive: `landing-story` (danh sách 10 chương, Hook có câu đố, chương Vấn đề/Bước ngoặt), `playful-ui` (nền động theo chương, animation gắn cuộn, hạt). Trước khi archive phải sửa các delta đó cho khớp (task 5.1).
- Code: viết lại `Section`/`Beat`, các chương, `globals.css`; xoá chương Problem/TurningPoint và các scene nặng khỏi trang; thêm `Clouds` (CSS). Thư viện GSAP/Pixi/Vanta/Matter/tsParticles vẫn nằm trong `package.json` nhưng không còn được import (xem design D4).
- Nội dung: `site.json`/`01-hook.json` thêm trường cho hero; `02-problem.json`, `03-turning-point.json` được gỡ khỏi trang.
