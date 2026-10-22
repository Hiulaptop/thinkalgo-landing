# Spec Delta

## Purpose

Trình bày landing page theo thứ tự thông tin quan trọng nhất trước, mỗi màn một khung thông tin chính, với nền và chuyển động tối giản để người xem tập trung vào nội dung.

## ADDED Requirements

### Requirement: Hero nêu thông tin chính ngay màn đầu
Màn đầu SHALL nêu trung tâm dạy gì cho ai, ba điểm bán hàng (thi đầu vào, học thử một buổi miễn phí, nhận xét và ghi hình mỗi buổi), cùng nút Chat Zalo và nút Đăng ký học thử, mà không cần cuộn hay tương tác.

#### Scenario: Vào trang lần đầu
- **WHEN** người dùng mở trang
- **THEN** thấy ngay tên trung tâm, dòng mô tả, ba điểm bán hàng và hai nút hành động trong một màn hình

### Requirement: Thứ tự chương theo mức quan trọng của thông tin
Trang SHALL gồm các chương theo thứ tự: Hero, Chương trình, Một buổi học, Lộ trình và giáo án mẫu, Giảng viên, Vào lớp và đăng ký, Phụ huynh; và SHALL không có chương nào chỉ chứa cảm xúc mà không có thông tin về trung tâm.

#### Scenario: Cuộn từ đầu đến cuối
- **WHEN** người dùng cuộn từ đầu đến cuối trang
- **THEN** mọi màn đều chứa thông tin cụ thể về trung tâm, chương trình, cách học, giảng viên, cách vào lớp hoặc phụ huynh

### Requirement: Mỗi màn có một khung thông tin chính
Mỗi màn SHALL có một khung thông tin chính gồm một tiêu đề, tối đa bốn ý cốt lõi và tối đa một nút hành động chính; thông tin cốt lõi SHALL hiển thị mà không cần mở tab, hộp thoại hay carousel trên desktop.

#### Scenario: Chương Chương trình trên desktop
- **WHEN** người dùng xem chương Chương trình trên desktop
- **THEN** cả hai chương trình, mỗi chương trình nêu học gì, độ tuổi và mục tiêu, hiển thị cạnh nhau cùng lúc

### Requirement: Một nền duy nhất với mây trôi
Toàn trang SHALL dùng một nền liên tục (không đổi màu theo chương), và chuyển động nền duy nhất SHALL là mây trôi chậm, lặp liên tục, nằm phía sau nội dung.

#### Scenario: Cuộn qua nhiều chương
- **WHEN** người dùng cuộn qua các chương
- **THEN** màu nền không đổi giữa các chương và chỉ có mây trôi ở phía sau

### Requirement: Giới hạn màu
Giao diện SHALL dùng kem và vàng nhạt làm nền, vàng đậm cho nút chính, xanh ngọc chỉ cho nút Zalo, màu nâu đậm cho chữ; màu đỏ và cam SHALL chỉ dùng cho chi tiết nhỏ (huy hiệu, thông báo lỗi).

#### Scenario: Xem một màn bất kỳ
- **WHEN** người dùng xem một màn
- **THEN** không có mảng nền lớn nào ngoài kem hoặc vàng nhạt

### Requirement: Chuyển động tối giản
Trang SHALL không dùng pin, scrub gắn cuộn, stepper, hiệu ứng từng chữ, hạt, cảnh WebGL hay vật lý; chuyển động cho phép SHALL gồm mây trôi, hiện mờ nhẹ khi vào khung (không dịch chuyển) và phản hồi hover/nhấn của nút.

#### Scenario: Cuộn trang
- **WHEN** người dùng cuộn
- **THEN** nội dung cuộn tự nhiên, không bị giữ lại hay thay đổi theo tiến độ cuộn

### Requirement: Giảm chuyển động
Khi `prefers-reduced-motion` được bật, hệ thống SHALL tắt mây trôi và hiệu ứng hiện mờ, và vẫn hiển thị đầy đủ nội dung.

#### Scenario: Bật giảm chuyển động
- **WHEN** hệ điều hành bật giảm chuyển động
- **THEN** nền là tĩnh và mọi nội dung hiển thị ngay

### Requirement: Mây không làm giảm khả năng đọc
Mây SHALL nằm phía sau khung thông tin, có độ tương phản thấp với nền, và SHALL không làm chữ ngoài khung đạt tương phản dưới WCAG AA.

#### Scenario: Mây trôi qua sau tiêu đề
- **WHEN** một đám mây đi qua phía sau chữ
- **THEN** chữ vẫn đạt tương phản AA

### Requirement: Giữ luật bố cục một màn hình
Mọi màn SHALL tiếp tục tuân thủ luật bố cục một màn hình, khoảng cách nhìn thấy tối thiểu và chế độ cửa sổ thấp của `design.md` §5.

#### Scenario: Cửa sổ 869×532
- **WHEN** trang mở trong cửa sổ 869×532
- **THEN** mọi màn nằm trọn trong vùng an toàn và chữ không dính
