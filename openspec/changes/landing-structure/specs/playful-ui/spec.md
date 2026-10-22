# Spec Delta

## Purpose

Quy định cảm giác dễ thương, sống động của giao diện (nền động, animation, icon, hover nút) mà vẫn nhanh, dễ truy cập và an toàn cho trẻ 10–16 tuổi.

## ADDED Requirements

### Requirement: Bảng màu theo design.md
Giao diện SHALL dùng đúng bảng màu trong `design.md` gốc thông qua các biến màu dùng chung, không rải mã màu rời rạc.

#### Scenario: Đổi một màu thương hiệu
- **WHEN** một biến màu được đổi ở một chỗ
- **THEN** mọi thành phần dùng màu đó cập nhật theo

### Requirement: Icon dễ thương nhất quán
Giao diện SHALL dùng một bộ icon bo tròn, nét đầy, nhất quán về phong cách ở tiêu đề, thẻ, nút và danh sách.

#### Scenario: Xem một thẻ tính năng
- **WHEN** người dùng nhìn vào một thẻ
- **THEN** thẻ có icon cùng phong cách với các thẻ khác

### Requirement: Nút có hover sinh động
Mọi nút SHALL có trạng thái hover, focus và nhấn riêng biệt, nhẹ nhàng (ví dụ nâng nhẹ, đổi màu), và SHALL hiển thị rõ khi dùng bàn phím.

#### Scenario: Rê chuột vào nút
- **WHEN** người dùng rê chuột vào nút
- **THEN** nút phản hồi bằng hiệu ứng riêng của nó trong thời gian ngắn

#### Scenario: Thiết bị cảm ứng
- **WHEN** người dùng chạm vào nút trên điện thoại
- **THEN** nút có phản hồi nhấn tương đương mà không cần hover

### Requirement: Giảm chuyển động
Khi người dùng bật `prefers-reduced-motion`, hệ thống SHALL tắt nền động, chuyển động gắn cuộn và hạt, nhưng vẫn hiển thị đầy đủ nội dung và giữ phản hồi trạng thái của nút.

#### Scenario: Bật giảm chuyển động
- **WHEN** hệ điều hành bật giảm chuyển động
- **THEN** trang hiển thị bản tĩnh đầy đủ nội dung và không có hiệu ứng cuộn nặng

### Requirement: An toàn cho thị giác
Hiệu ứng SHALL không chớp quá ba lần mỗi giây và văn bản SHALL đạt tương phản WCAG AA theo bảng trong `design.md`.

#### Scenario: Hạt lấp lánh
- **WHEN** hiệu ứng hạt đang chạy
- **THEN** không có vùng nào nhấp nháy quá ba lần mỗi giây

### Requirement: Hiệu năng trên điện thoại
Hệ thống SHALL giữ chuyển động ở mức nhẹ (chỉ mây trôi và phản hồi nút) để trang cuộn mượt trên điện thoại cấu hình thấp.

#### Scenario: Điện thoại cấu hình thấp
- **WHEN** trang mở trên thiết bị yếu
- **THEN** trang cuộn mượt và không chạy cảnh WebGL, vật lý hay hạt
