# Proposal

## Why

Bản `landing-structure` đang chạy có chương cao hơn nhiều so với một màn hình (đo: Hook ≈ 1196px, Giảng viên ≈ 1168px, Phụ huynh ≈ 1583px trên mobile, trong khi vùng nhìn thấy chỉ ≈ 700px trên 1366×768 và ≈ 500px trên 360×640). Hậu quả: chữ cuối màn như "Cuộn để biết thêm" và gợi ý Zalo bị cắt hoặc bị thanh cố định che, chữ dính vào mascot, bóng nền và nút Zalo. Luật mới ở `design.md` §5 yêu cầu mỗi chương/beat nằm gọn trong một màn hình và có khoảng cách tối thiểu; cần bố cục lại để đạt luật đó.

## What Changes

- Thêm biến vùng an toàn (`--nav-h`, `--bar-h`, `--safe-h`) và đặt chiều cao mọi chương/beat theo `--safe-h`.
- Chia lại nội dung dày thành nhiều beat/tab/carousel/dialog để mỗi màn vừa khung ở 6 kích thước chuẩn.
- Bố cục lại từng chương (xem wireframe có khung `safe-h` trong `design.md`): desktop dùng 2 cột khi cần, mobile dùng carousel/stepper/tab.
- Áp thang khoảng cách tối thiểu, bỏ margin âm chồng chữ, đưa nền động/mascot ra khỏi vùng chữ.
- Gợi ý Zalo cuối chương chỉ hiện trên desktop; trên mobile thanh Zalo dưới cố định đảm nhiệm vai trò đó (tránh tốn chiều cao).
- Thu nhỏ thanh điều hướng (64px desktop, 56px mobile) và thanh Zalo dưới (64px + safe-area).
- **Không đổi** nội dung JSON, schema nội dung, form, hay danh sách chương; chỉ đổi cách trình bày.

## Capabilities

### New Capabilities
- `viewport-fit-layout`: mỗi chương/beat vừa trong vùng an toàn của màn hình, khoảng cách tối thiểu, và cách chia nội dung dày thành nhiều màn.

### Modified Capabilities

(không có — `landing-structure` chưa được archive nên chưa có spec chính; các yêu cầu bố cục mới được gom vào capability mới để không phụ thuộc thứ tự archive)

## Impact

- Code: `src/app/globals.css`, `src/components/Nav.tsx`, `ui/Zalo.tsx`, `ui/Section.tsx`, toàn bộ `src/components/chapters/*`, thêm một vài component dùng chung (Carousel, Stepper, Dialog, Tabs).
- Không thêm dependency (carousel bằng CSS scroll-snap, dialog bằng phần tử `<dialog>`).
- `design.md` gốc đã có luật §5; change này là phần triển khai.
