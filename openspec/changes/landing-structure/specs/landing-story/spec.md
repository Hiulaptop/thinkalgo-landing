# Spec Delta

## Purpose

Quy định cấu trúc 10 chương của landing page theo mạch Scroll-Storytelling, phục vụ cả học sinh 10–16 tuổi lẫn phụ huynh, để người xem đi từ tò mò đến liên hệ.

## ADDED Requirements

### Requirement: Bảy chương theo thứ tự thông tin
Trang SHALL gồm các chương theo thứ tự: Hero, Chương trình, Một buổi học, Lộ trình và giáo án mẫu, Giảng viên, Vào lớp và đăng ký, Phụ huynh (xem capability `info-first-layout`).

#### Scenario: Cuộn từ đầu đến cuối
- **WHEN** người dùng cuộn từ đầu đến cuối trang
- **THEN** các chương xuất hiện đúng thứ tự trên và mỗi chương có một khung thông tin chính

### Requirement: Hai hành trình học
Chương Chương trình SHALL giới thiệu hai hành trình, Lập trình thi đấu và Toán tư duy, mỗi hành trình nêu học gì, độ tuổi phù hợp và mục tiêu; trên desktop cả hai hiển thị cùng lúc, trên mobile chuyển bằng tab.

#### Scenario: Xem chương Chương trình
- **WHEN** người dùng xem chương Chương trình trên desktop
- **THEN** cả hai hành trình hiển thị cạnh nhau cùng nội dung chi tiết

### Requirement: Chương Một buổi học
Chương 5 SHALL trình bày một buổi học qua các bước Thử thách, Gợi mở, Tự giải, Chữa bài, và nêu rằng mỗi buổi có nhận xét và video ghi hình.

#### Scenario: Cuộn qua các bước
- **WHEN** người dùng cuộn trong chương 5
- **THEN** thấy đủ bốn bước và hai lợi ích (nhận xét, ghi hình) mà không có hiệu ứng gắn với cuộn

### Requirement: Lộ trình và giáo án mẫu xem trước
Chương 6 SHALL hiển thị lộ trình học theo cấp độ và cho phép xem trước giáo án mẫu của từng môn mà không cần đăng ký.

#### Scenario: Xem giáo án mẫu
- **WHEN** người dùng bấm xem giáo án mẫu của một môn
- **THEN** nội dung giáo án mẫu hiển thị mà không yêu cầu điền thông tin

### Requirement: Giảng viên cựu học sinh chuyên
Chương 7 SHALL giới thiệu giảng viên lớp lập trình và lớp toán, nêu họ là cựu học sinh chuyên Tin hoặc chuyên Toán có kinh nghiệm thi đấu, với thành tích lấy từ dữ liệu JSON.

#### Scenario: Xem giảng viên
- **WHEN** người dùng đến chương 7
- **THEN** mỗi giảng viên hiển thị ảnh, tên, môn dạy và thành tích đã khai báo

### Requirement: Chương dành cho phụ huynh
Chương 8 SHALL có giọng điệu điềm tĩnh, ít chuyển động, gồm: con sẽ đạt được gì, cách theo dõi (nhận xét và video ghi hình mỗi buổi), nhóm Zalo phụ huynh và câu hỏi thường gặp.

#### Scenario: Phụ huynh vào thẳng
- **WHEN** người dùng bấm "Dành cho phụ huynh" trên thanh điều hướng
- **THEN** trang cuộn tới chương 8 và các mục FAQ mở/đóng được

### Requirement: Luồng vào lớp
Chương 9 SHALL trình bày ba bước: bài thi đầu vào, học thử một buổi miễn phí, học chính thức; và chứa form đăng ký cùng nút Zalo.

#### Scenario: Đến cuối trang
- **WHEN** người dùng đến chương 9
- **THEN** thấy ba bước, form đăng ký và nút Zalo cùng lúc

### Requirement: Điều hướng giữa chương
Thanh điều hướng SHALL có liên kết tới Chương trình, Giảng viên, Phụ huynh và cuộn mượt tới đúng chương; trạng thái chương hiện tại SHALL được thể hiện.

#### Scenario: Bấm liên kết điều hướng
- **WHEN** người dùng bấm "Giảng viên"
- **THEN** trang cuộn mượt tới chương 7
