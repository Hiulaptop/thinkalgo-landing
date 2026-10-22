# Spec Delta

## Purpose

Làm cho việc liên hệ trung tâm qua Zalo luôn nằm trong tầm tay người xem ở mọi vị trí trên trang, cho cả học sinh lẫn phụ huynh.

## ADDED Requirements

### Requirement: Nút Zalo luôn hiện
Trang SHALL luôn hiển thị một nút Zalo cố định: thanh dưới cùng có "Chat Zalo" và "Học thử" trên mobile, nút nổi ở góc dưới bên phải trên desktop.

#### Scenario: Cuộn bất kỳ đâu
- **WHEN** người dùng ở bất kỳ vị trí nào trên trang
- **THEN** nút Zalo cố định vẫn hiển thị và bấm được

### Requirement: Vùng bấm đủ lớn
Mọi nút Zalo SHALL có vùng bấm tối thiểu 48×48 px và có độ tương phản chữ đạt WCAG AA.

#### Scenario: Bấm bằng ngón tay trên điện thoại
- **WHEN** người dùng bấm nút Zalo trên màn hình nhỏ
- **THEN** nút nhận thao tác và không che nội dung chính hoặc form đang nhập

### Requirement: Điểm chạm Zalo theo ngữ cảnh
Thanh điều hướng, cuối mỗi chương, chương FAQ, chương đăng ký và chân trang SHALL đều có lối tới Zalo, với lời nhắn gợi ý phù hợp nội dung chương.

#### Scenario: Cuối chương giáo án
- **WHEN** người dùng xem hết chương 6
- **THEN** hiện lối tới Zalo kèm lời gợi ý liên quan đến giáo án

### Requirement: Mở đúng cuộc trò chuyện Zalo
Nút Zalo SHALL mở cuộc trò chuyện với tài khoản Zalo của trung tâm bằng liên kết lấy từ JSON; trên máy tính SHALL có thêm mã QR.

#### Scenario: Bấm trên điện thoại
- **WHEN** người dùng bấm "Chat Zalo" trên điện thoại
- **THEN** mở ứng dụng Zalo hoặc trang Zalo ở cuộc trò chuyện của trung tâm

### Requirement: Lối vào nhóm Zalo phụ huynh
Chương 8 SHALL có nút vào nhóm Zalo phụ huynh dùng liên kết nhóm từ JSON.

#### Scenario: Phụ huynh bấm vào nhóm
- **WHEN** phụ huynh bấm "Vào nhóm phụ huynh"
- **THEN** được chuyển tới trang tham gia nhóm Zalo
