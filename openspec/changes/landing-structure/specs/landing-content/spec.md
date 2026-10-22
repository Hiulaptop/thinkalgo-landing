# Spec Delta

## Purpose

Đảm bảo mọi nội dung cứng của landing page nằm trong dữ liệu JSON có cấu trúc rõ ràng, sửa được không cần đụng code giao diện và có mặt sẵn trong HTML để công cụ tìm kiếm đọc được.

## ADDED Requirements

### Requirement: Nội dung cứng lưu trong JSON
Mọi văn bản, liên kết, thông tin giảng viên, FAQ, giáo án mẫu và tham chiếu hình ảnh hiển thị trên trang SHALL được lưu trong các file JSON dưới thư mục nội dung, không viết cứng trong component.

#### Scenario: Sửa chữ không đụng code giao diện
- **WHEN** người quản trị đổi một tiêu đề trong file JSON và build lại
- **THEN** trang hiển thị tiêu đề mới mà không phải sửa component

### Requirement: Schema nội dung được kiểm tra
Hệ thống SHALL có schema mô tả mọi file JSON nội dung và SHALL kiểm tra dữ liệu theo schema trước khi build thành công.

#### Scenario: Thiếu trường bắt buộc
- **WHEN** một chương thiếu tiêu đề hoặc một hình thiếu văn bản thay thế (alt)
- **THEN** bước kiểm tra nội dung báo lỗi chỉ rõ file và đường dẫn trường, và build thất bại

### Requirement: Nội dung có mặt sẵn trong HTML
Trang SHALL được render phía server từ JSON sao cho toàn bộ chữ nội dung có trong HTML trả về ban đầu, không phải tải thêm bằng yêu cầu phía client.

#### Scenario: Tải trang không chạy JavaScript
- **WHEN** trang được lấy bằng HTTP mà không thực thi JavaScript
- **THEN** HTML chứa tiêu đề, đoạn văn, FAQ và thông tin giảng viên của các chương

### Requirement: Dữ liệu SEO sinh từ JSON
Trang SHALL có title, meta description, thẻ Open Graph và dữ liệu có cấu trúc (JSON-LD) được sinh từ nội dung JSON, và FAQ SHALL được mô tả bằng dữ liệu có cấu trúc tương ứng.

#### Scenario: Chia sẻ liên kết
- **WHEN** liên kết trang được dán vào Zalo hoặc Facebook
- **THEN** bản xem trước hiển thị tiêu đề, mô tả và ảnh lấy từ nội dung JSON

### Requirement: Hình ảnh tham chiếu qua đường dẫn
Hình ảnh SHALL được tham chiếu trong JSON bằng đường dẫn tới file trong thư mục tĩnh kèm văn bản thay thế, kích thước và thứ tự ưu tiên tải, để trình duyệt không bị xô lệch bố cục.

#### Scenario: Hình dưới màn hình đầu
- **WHEN** một hình nằm ngoài màn hình đầu tiên
- **THEN** hình tải lười và giữ sẵn chỗ theo kích thước khai báo

### Requirement: Nội dung chưa có được đánh dấu rõ
Mục nội dung chưa được cung cấp (ví dụ giảng viên, số liệu) SHALL được đánh dấu là chưa có trong JSON; trang SHALL không hiển thị dữ liệu giả cho mục đó ở môi trường chạy thật.

#### Scenario: Chưa có thành tích thật
- **WHEN** mục thành tích có trạng thái chưa có
- **THEN** build sản phẩm không render mục đó và bước kiểm tra nội dung in cảnh báo
