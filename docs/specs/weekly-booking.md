# Spec: Đặt lịch lặp hằng tuần

## Vấn đề
Họp giao ban tuần nào cũng có mà phải đặt từng tuần.

## Phạm vi
- Làm: đặt chuỗi 2 đến 12 tuần cùng thứ, cùng giờ; hủy một buổi hoặc các buổi còn lại.
- Không làm: chọn nhiều thứ trong tuần; ngày kết thúc; sửa hàng loạt.

## Hành vi
1. Số tuần mặc định 1 (không lặp). Chuỗi lặp từ 2 đến 12 tuần.
2. Một vài tuần bị trùng: chưa đặt gì, liệt kê ngày trùng, cho chọn "Đặt các tuần còn trống" hoặc "Thôi".
3. Mỗi buổi là một thẻ có nhãn "Lặp hằng tuần".
4. "Hủy các buổi còn lại" hủy từ buổi đang chọn về sau; buổi trước đó giữ nguyên.
5. Đổi giờ một buổi chỉ thay đổi buổi đó; buổi mới vẫn thuộc cùng chuỗi và các buổi khác không đổi.
6. Quyết định tạm thời cho trường hợp chưa được spec cũ nói: ứng dụng tiếp tục cho nhập ngày đã qua như hiện trạng; cần nhóm xác nhận trước khi áp dụng quy tắc giới hạn ngày.

## Tiêu chí nghiệm thu
1. Đặt 13 tuần bị từ chối.
2. Có lịch ở tuần thứ hai, đặt 3 tuần: thấy ngày trùng và hai lựa chọn; chọn đặt tuần trống thì có 2 buổi.
3. Chuỗi 3 tuần, hủy các buổi còn lại từ tuần 2: tuần 1 còn, tuần 2 và 3 mất.
