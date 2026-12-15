# Nhật ký dùng AI

| Lần | Lời giao | Kết quả | Cách kiểm |
|---|---|---|---|
| 1 | Rà soát spec và ứng dụng, tìm các điểm chưa khớp, phân loại mức độ ưu tiên và lập kế hoạch trước khi chỉnh sửa. | Tạo `docs/review.md` và plan `docs/plans/weekly-booking.md`. | Kiểm tra spec, mã API và giao diện; xác định hủy toàn bộ chuỗi là vấn đề cần ưu tiên xử lý. |
| 2 | Thực hiện các thay đổi theo plan, đảm bảo giữ lại những buổi trước đó, xử lý lịch trùng và duy trì liên kết khi thay đổi giờ. | Cập nhật API và giao diện. | Chạy API với DB tạm: tạo lịch 13 tuần trả về 400, trùng lịch ở tuần 2 trả về 409, bỏ qua tuần trùng và tạo 2 buổi, đổi giờ vẫn giữ seriesId, hủy từ tuần 2 chỉ giữ lại tuần 1. |heo plan, giữ buổi trước, xử lý trùng và giữ liên kết khi đổi giờ. | Sửa API và giao diện. | Chạy API trên DB tạm: 13 tuần 400, trùng tuần 2 409, bỏ tuần trùng tạo 2 buổi, đổi giờ giữ seriesId, hủy từ tuần 2 còn tuần 1. |

## Quyết định
Thay đổi giờ của một buổi vẫn giữ nguyên liên kết chuỗi; do spec chưa đề cập đến việc đặt lịch trong quá khứ nên không tự ý bổ sung giới hạn này. Các đánh giá trước khi sửa chỉ dựa trên việc đọc mã nguồn, không khẳng định đã kiểm tra trực tiếp giao diện trước khi sửa.

Build Vite chạy thành công; đã mở và kiểm tra ba màn hình, lưu ảnh vào `evidence/`. Có thể chạy lại kiểm tra API bằng lệnh `node evidence/verify.cjs ex11 .` khi cổng 5191 không bị sử dụng. Ảnh chỉ thể hiện giao diện sau khi chỉnh sửa, không phải bằng chứng cho trạng thái trước khi sửa.
