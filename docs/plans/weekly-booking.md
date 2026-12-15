# Kế hoạch sửa đặt lịch tuần

1. Ưu tiên cao: hủy từ buổi đang chọn trở đi ở API và giao diện, giữ buổi trước.
2. Giới hạn 1–12 tuần; báo từng ngày trùng, chỉ đặt tuần trống khi xác nhận, tạo trong transaction.
3. Đổi giờ một buổi giữ seriesId và các buổi còn lại.
4. Chạy build, thử giới hạn, xung đột, hủy từ buổi giữa, đổi giờ; xem dữ liệu bookings.
