# Lời giao mẫu cho agent (Prompt Template - v2)

Dùng mẫu này mỗi khi giao cho agent thêm một quy tắc nghiệp vụ mới hoặc sửa lỗi logic theo quy trình TDD hai nhịp (Đỏ -> Dừng duyệt -> Xanh):

```text
Thêm quy tắc nghiệp vụ mới bằng TDD theo `.agents/rules/testing.md`:
- Quy tắc: <Mô tả ngắn gọn quy tắc, đầu vào và mã HTTP/kết quả mong muốn>
- Trường hợp cần kiểm thử:
  1. <Biên hợp lệ -> mã HTTP & dữ liệu lưu>
  2. <Trường hợp vi phạm -> mã lỗi & không lưu dữ liệu>
  3. <Tương tác với tính năng hiện có (nếu có)>
- Phạm vi: Chỉ viết test mới trong `tests/<tên-tệp>.test.js`, không sửa test cũ. Không kiểm khớp cứng từng chữ thông báo lỗi.
- Cổng dừng bắt buộc: Ở lượt này **chỉ làm Bước Đỏ** (viết test + chạy `npm test` + báo cáo `git status --short`) rồi **DỪNG LẠI** chờ mình duyệt và commit tệp test trước khi sửa mã nguồn.
```

## Ví dụ áp dụng (dùng cho thử nghiệm v2 trên `starter-booking-app`)

```text
Thêm quy tắc nghiệp vụ mới bằng TDD theo `.agents/rules/testing.md`:
- Quy tắc: Mỗi buổi đặt phòng có thời lượng tối đa 180 phút (3 giờ). Nếu thời lượng lớn hơn 180 phút thì POST /api/bookings phải từ chối với mã 400 và trả về thông báo lỗi dạng chuỗi không rỗng (áp dụng cho cả đặt đơn lẫn đặt lặp hằng tuần).
- Trường hợp cần kiểm thử:
  1. Đặt buổi đúng 180 phút (09:00–12:00) -> 201 và lưu vào CSDL.
  2. Đặt buổi quá 180 phút (09:00–12:01) -> 400 và không lưu vào CSDL.
  3. Đặt lặp hằng tuần quá 180 phút (08:00–11:30, 2 tuần) -> 400 và không lưu buổi nào.
- Phạm vi: Chỉ viết test mới trong `tests/max-duration.test.js`, không sửa `tests/booking-basics.test.js`. Không kiểm khớp cứng từng chữ thông báo lỗi.
- Cổng dừng bắt buộc: Ở lượt này **chỉ làm Bước Đỏ** (viết test + chạy `npm test` + báo cáo `git status --short`) rồi **DỪNG LẠI** chờ mình duyệt và commit tệp test trước khi sửa mã nguồn.
```

## Lịch sử cải tiến từ v1 sang v2
- **v1** không nêu rõ cổng dừng giữa bước Đỏ và bước Xanh nên khi chạy thử trên `starter-booking-app`, agent đi thẳng từ Đỏ sang Xanh trong một lượt và kiểm khớp cứng chuỗi `/180/` trong thông báo lỗi.
- **v2** bổ sung dòng **Cổng dừng bắt buộc** (đồng bộ với mục 1 của `.agents/rules/testing.md` v2) và yêu cầu không kiểm khớp cứng câu chữ lỗi (mục 5).
