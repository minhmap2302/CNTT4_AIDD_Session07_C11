# Quy ước dự án Đặt phòng họp

- Nội dung hiển thị trên giao diện và thông báo lỗi sử dụng tiếng Việt; tên biến, hàm và file sử dụng tiếng Anh.
- Nút chính dùng màu #b3121b, với bo góc 8px.
- Ngày hiển thị theo định dạng `Thứ Hai, 14/12`; dữ liệu API và cơ sở dữ liệu vẫn sử dụng định dạng `YYYY-MM-DD`.
- Phòng và lịch đặt được hiển thị dưới dạng thẻ, không sử dụng bảng.
- Không xóa bản ghi lịch đặt khỏi cơ sở dữ liệu: khi hủy, cập nhật `cancelled_at`; khi đổi lịch, hủy bản ghi cũ và tạo bản ghi mới.
- Các lịch đã hủy không được hiển thị hoặc tính là thời gian đã giữ phòng.
- Luôn yêu cầu xác nhận trước khi thực hiện thao tác hủy lịch.
- Không tự ý commit nếu chưa có yêu cầu.