# Đối chiếu spec và sản phẩm

| STT | Thao tác | Spec nói | Bản ban đầu theo mã nguồn | Loại | Mức | Xử lý |
|---|---|---|---|---|---|---|
| 1 | Đặt 13 tuần | Tối đa 12 | API và form cho tới 52 | Code sai | Cao | Giới hạn 12 cả hai phía. |
| 2 | Trùng tuần hai | Liệt kê, chọn đặt tuần trống hoặc thôi | Báo 409 nhưng không có hai lựa chọn | Code thiếu | Cao | Trả ngày trùng, thêm lựa chọn và kiểm lại trước khi lưu. |
| 3 | Hủy các buổi còn lại từ tuần hai | Giữ tuần một | API hủy toàn bộ series, giao diện cũng ẩn cả chuỗi | Code sai | Cao | Lọc từ ngày được chọn và giao diện giữ buổi trước. |
| 4 | Đổi giờ một buổi | Không nói rõ quan hệ với chuỗi | Bản mới mất seriesId | Spec không nói | Cao | Chốt giữ seriesId; giữ các buổi khác. |
| 5 | Ngày đã qua | Không nêu | API chưa chặn | Spec không nói | Thấp | Ghi nhận, chưa tự thêm quy định cấm; cần nghiệp vụ xác nhận. |
| 6 | Nhãn lặp | Thẻ có nhãn | Thẻ có nhãn khi có seriesId | Đúng spec | Thấp | Giữ. |

Các nhận định bản ban đầu ở bảng lấy từ việc đọc mã nguồn, không trình bày như thao tác web đã chạy. Kiểm chứng bản sửa bằng API được ghi trong `ai-log.md`.
