# Spec Delta

## Purpose

Cho phụ huynh hoặc học sinh để lại thông tin tối thiểu để trung tâm nhắn Zalo hẹn bài thi đầu vào và buổi học thử miễn phí.

## ADDED Requirements

### Requirement: Form hai trường
Form đăng ký SHALL chỉ gồm hai trường bắt buộc: Tên và Số điện thoại Zalo, cùng một nút gửi.

#### Scenario: Điền nhanh
- **WHEN** người dùng điền tên và số điện thoại hợp lệ rồi gửi
- **THEN** đăng ký được ghi nhận và hiện lời xác nhận rằng trung tâm sẽ nhắn Zalo

### Requirement: Kiểm tra số điện thoại
Hệ thống SHALL kiểm tra số điện thoại ở định dạng số Việt Nam và báo lỗi dễ hiểu ngay cạnh trường nhập khi sai.

#### Scenario: Số sai định dạng
- **WHEN** người dùng nhập số không hợp lệ và gửi
- **THEN** form không gửi và hiện thông báo lỗi bằng lời thân thiện tại trường đó

### Requirement: Dữ liệu tối thiểu
Hệ thống SHALL chỉ thu thập tên và số điện thoại, nêu rõ mục đích sử dụng ngay dưới form, và SHALL không thu thập thông tin nào khác của học sinh.

#### Scenario: Xem thông báo dữ liệu
- **WHEN** người dùng nhìn vào form
- **THEN** thấy dòng giải thích dữ liệu chỉ dùng để liên hệ tư vấn học thử

### Requirement: Chống gửi lặp và lạm dụng
Hệ thống SHALL chặn bấm gửi nhiều lần liên tiếp và chặn tự động gửi hàng loạt mà không dùng câu hỏi hay thao tác gây khó cho trẻ em.

#### Scenario: Bấm gửi hai lần
- **WHEN** người dùng bấm gửi liên tiếp
- **THEN** chỉ một đăng ký được ghi nhận

### Requirement: Lỗi gửi có đường lui Zalo
Khi gửi thất bại, hệ thống SHALL giữ nguyên dữ liệu đã nhập và đề nghị liên hệ bằng nút Zalo.

#### Scenario: Mất mạng khi gửi
- **WHEN** gửi form thất bại
- **THEN** dữ liệu nhập còn nguyên và hiện nút Zalo để liên hệ trực tiếp

### Requirement: Form dùng được bằng bàn phím và trên mobile
Form SHALL có nhãn rõ ràng, thao tác được bằng bàn phím và bàn phím số hiện ra ở trường số điện thoại trên điện thoại.

#### Scenario: Điền trên điện thoại
- **WHEN** người dùng chạm vào trường số điện thoại
- **THEN** bàn phím số được hiển thị
