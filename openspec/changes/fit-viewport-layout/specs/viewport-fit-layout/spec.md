# Spec Delta

## Purpose

Bảo đảm mọi chương và beat của landing page hiển thị trọn vẹn trong một màn hình nhìn thấy được, trên desktop và mobile dọc, và chữ luôn có khoảng cách rõ ràng với các thành phần khác.

## ADDED Requirements

### Requirement: Vùng an toàn của màn hình
Hệ thống SHALL định nghĩa vùng an toàn bằng chiều cao viewport nhỏ nhất trừ chiều cao thanh điều hướng trên và thanh Zalo dưới (chỉ mobile, gồm safe-area), dùng chung cho mọi chương.

#### Scenario: Mobile 360×640
- **WHEN** trang mở trên màn hình 360×640
- **THEN** vùng an toàn cao khoảng 520px (640 − 56 − 64) và mọi chương dùng đúng giá trị này

#### Scenario: Desktop 1280×720
- **WHEN** trang mở trên màn hình 1280×720
- **THEN** vùng an toàn cao khoảng 656px (720 − 64) và không có thanh dưới

### Requirement: Mỗi chương hoặc beat vừa một màn hình
Mỗi chương, và mỗi beat của chương nhiều beat, SHALL hiển thị đầy đủ trong vùng an toàn mà không cần cuộn thêm bên trong nó, ở các kích thước 1920×1080, 1366×768, 1280×720, 390×844, 375×667 và 360×640.

#### Scenario: Màn hình thấp nhất
- **WHEN** người dùng cuộn tới bất kỳ chương nào trên 360×640
- **THEN** mọi chữ, nút và dòng gợi ý của beat đang hiển thị đều nằm trọn trong vùng an toàn, không bị cắt

#### Scenario: Chương đầu trang
- **WHEN** trang vừa tải trên 1280×720
- **THEN** câu hook, câu đố, đáp án và gợi ý cuộn đều thấy được mà không cuộn

### Requirement: Thanh cố định không che nội dung
Nội dung chữ và nút tương tác SHALL không nằm phía sau thanh điều hướng trên, thanh Zalo dưới hoặc nút nổi Zalo; điểm neo chương SHALL căn đầu chương ngay dưới thanh điều hướng.

#### Scenario: Bấm liên kết điều hướng
- **WHEN** người dùng bấm "Giảng viên" trên thanh điều hướng
- **THEN** đầu chương Giảng viên hiện ngay dưới thanh điều hướng, không bị che

#### Scenario: Dòng cuối của beat trên mobile
- **WHEN** một beat đang hiển thị trên mobile
- **THEN** dòng chữ thấp nhất cách thanh Zalo dưới tối thiểu 16px

### Requirement: Nội dung dày được chia thành nhiều màn
Nội dung không đủ chỗ trong một màn SHALL được chia thành beat, tab, carousel vuốt ngang, bước (stepper) hoặc hộp thoại; hệ thống SHALL không thu nhỏ chữ xuống dưới mức đọc được để nhồi nội dung.

#### Scenario: Hai hành trình trên mobile
- **WHEN** người dùng xem chương Hai hành trình trên mobile
- **THEN** một thẻ hành trình hiển thị tại một thời điểm, vuốt ngang để xem thẻ còn lại, và chỉ báo vị trí hiển thị

#### Scenario: Chi tiết hành trình
- **WHEN** người dùng bấm "Xem chi tiết" của một hành trình
- **THEN** chi tiết mở trong hộp thoại có thể cuộn bên trong và đóng được bằng nút và phím Esc

#### Scenario: FAQ nhiều câu
- **WHEN** có nhiều hơn 4 câu hỏi thường gặp
- **THEN** FAQ hiển thị tối đa 4 câu mỗi trang và có điều khiển chuyển trang

### Requirement: Chương nhiều beat
Các chương SHALL được chia beat như sau trên mobile: Bước ngoặt 1 màn với 3 bước lần lượt; Một buổi học 1 màn với 4 bước lần lượt rồi lợi ích; Lộ trình 1 màn với hai tab; Phụ huynh 3 màn (lợi ích, nhóm Zalo, FAQ); Vào lớp 2 màn (3 bước, form).

#### Scenario: Chương Phụ huynh trên mobile
- **WHEN** người dùng cuộn qua chương Phụ huynh trên mobile
- **THEN** gặp lần lượt ba màn, mỗi màn nằm trọn trong vùng an toàn

### Requirement: Khoảng cách tối thiểu
Hệ thống SHALL giữ khoảng cách tối thiểu theo thang 4/8px: tiêu đề tới nội dung 16px mobile và 24px desktop; giữa hai khối 16px và 24px; padding chữ trong thẻ 16px và 20px; giữa hai nút 12px và 16px; chữ tới mép màn hình 16px và 24px.

#### Scenario: Chữ trong thẻ
- **WHEN** một thẻ có chữ được hiển thị trên mobile
- **THEN** chữ cách mép trong của viền thẻ ít nhất 16px

### Requirement: Chữ không chạm hay chồng lên thành phần khác
Khung bao của chữ SHALL không giao với khung bao của thẻ khác, nút, icon, mascot, thanh cố định hoặc nút nổi Zalo; hệ thống SHALL không dùng margin âm để chồng chữ.

#### Scenario: Mascot gần tiêu đề
- **WHEN** mascot và tiêu đề cùng hiển thị
- **THEN** giữa chúng có khoảng trống tối thiểu 16px mobile hoặc 24px desktop

### Requirement: Trang trí không làm mất độ tương phản chữ
Nền động và trang trí (bóng, nét nguệch ngoạc, hạt, mascot) SHALL nằm ngoài vùng chữ hoặc nằm dưới chữ mà không làm giảm tương phản dưới WCAG AA; chữ đặt trên vùng trang trí rối SHALL nằm trên nền đặc.

#### Scenario: Bóng Matter.js rơi qua tiêu đề
- **WHEN** bóng rơi ngang qua vùng tiêu đề Hook
- **THEN** tiêu đề vẫn đọc rõ hoặc bóng được giới hạn ở vùng không có chữ

### Requirement: Chương pin đọc trọn trước khi nhả
Với chương pin, beat cuối SHALL hiển thị đầy đủ trong vùng an toàn trước khi chương nhả pin, và nội dung SHALL không cao hơn khung pin.

#### Scenario: Cuộn hết chương Một buổi học
- **WHEN** người dùng cuộn tới cuối chương Một buổi học
- **THEN** bước cuối và phần lợi ích hiện đủ trong vùng an toàn trước khi cuộn tiếp sang chương sau

### Requirement: Gợi ý Zalo cuối chương theo thiết bị
Gợi ý Zalo cuối chương SHALL hiển thị trên desktop có chiều cao viewport trên 700px; trên mobile và trên cửa sổ thấp (chiều cao ≤ 700px) SHALL không hiển thị, và nút Zalo cố định (thanh dưới hoặc nút nổi) SHALL luôn có mặt.

#### Scenario: Mobile
- **WHEN** người dùng xem một chương trên mobile
- **THEN** không có dòng gợi ý Zalo riêng của chương nhưng thanh "Chat Zalo" cố định vẫn hiện

### Requirement: Cửa sổ thấp
Khi chiều cao viewport không quá 700px, hệ thống SHALL vẫn đặt mọi beat vừa vùng an toàn bằng cách ẩn nội dung phụ và thu gọn thẻ, giữ khoảng cách nhìn thấy tối thiểu 16px, và SHALL không ẩn nội dung bắt buộc hay thu nhỏ chữ.

#### Scenario: Cửa sổ 869×532
- **WHEN** trang mở trong cửa sổ 869×532
- **THEN** mọi beat nằm trọn trong vùng an toàn và câu hook, câu đố, lộ trình, form và dòng quyền riêng tư vẫn hiển thị

### Requirement: Nội dung hiện ngay khi vào khung
Mọi phần tử của một beat SHALL hiển thị đầy đủ ngay khi beat vào khung nhìn, không phụ thuộc cuộn thêm, và hiệu ứng vào SHALL không làm phần tử bị cắt trong vùng cuộn.

#### Scenario: Phần tử nằm thấp trong beat
- **WHEN** một beat hiển thị đủ trong vùng an toàn
- **THEN** các phần tử ở nửa dưới của beat cũng đã hiển thị đầy đủ sau khi hiệu ứng vào kết thúc

### Requirement: Neo cuộn đúng vị trí
Việc bấm liên kết neo SHALL đưa đầu beat đích sát dưới thanh điều hướng mà không hiện phần của beat trước, và liên kết "Học thử" SHALL đưa tới beat chứa form.

#### Scenario: Bấm Cuộn để biết thêm
- **WHEN** người dùng bấm "Cuộn để biết thêm"
- **THEN** đầu chương Vấn đề nằm sát dưới thanh điều hướng
