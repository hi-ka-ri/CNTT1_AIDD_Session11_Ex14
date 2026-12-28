# Lời giao mẫu cho agent (Prompt Template - v1)

Dùng mẫu này khi giao cho agent thêm một quy tắc nghiệp vụ mới bằng TDD:

```text
Thêm quy tắc nghiệp vụ mới bằng TDD theo `.agents/rules/testing.md`:
- Quy tắc: <Mô tả quy tắc, đầu vào và mã HTTP/kết quả mong muốn>
- Trường hợp cần kiểm thử:
  1. <Biên hợp lệ -> kết quả>
  2. <Trường hợp vi phạm -> mã lỗi & không thay đổi dữ liệu>
  3. <Tương tác với tính năng hiện có (nếu có)>
- Phạm vi: Viết test mới trong `tests/<tên-tệp>.test.js`, không sửa test cũ.
```

## Ví dụ áp dụng cho thử nghiệm trên `starter-booking-app`

```text
Thêm quy tắc nghiệp vụ mới bằng TDD theo `.agents/rules/testing.md`:
- Quy tắc: Mỗi buổi đặt phòng có thời lượng tối đa 180 phút (3 giờ). Nếu thời lượng lớn hơn 180 phút thì POST /api/bookings phải từ chối với mã 400 và thông báo lỗi rõ ràng (áp dụng cho cả đặt đơn lẫn đặt lặp hằng tuần).
- Trường hợp cần kiểm thử:
  1. Đặt buổi đúng 180 phút (09:00–12:00) -> 201.
  2. Đặt buổi quá 180 phút (09:00–12:01) -> 400 và không lưu vào CSDL.
  3. Đặt lặp hằng tuần quá 180 phút (08:00–11:30, 2 tuần) -> 400 và không lưu buổi nào.
- Phạm vi: Viết test mới trong `tests/max-duration.test.js`, không sửa `tests/booking-basics.test.js`.
```
