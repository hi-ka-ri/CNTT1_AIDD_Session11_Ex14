# Danh sách kiểm trước khi commit (Pre-commit Checklist)

Mọi thành viên (kể cả khi giao cho agent làm) phải tự kiểm tra đủ 8 mục sau trước khi chạy `git commit` / `git push`:

| STT | Hạng mục kiểm tra | Cách kiểm tra nhanh | Đạt? |
|---|---|---|---|
| 1 | **Đúng thứ tự Đỏ -> Xanh** | Xem lịch sử git: có commit riêng tệp test ở bước Đỏ trước commit sửa mã nguồn (`git log --stat`). | [ ] |
| 2 | **Không tự ý sửa/xóa test cũ** | Chạy `git diff -- tests/` sau bước Xanh: không có sửa đổi lén làm yếu assertion, không có `.skip` hay xóa test cũ. | [ ] |
| 3 | **Test đỏ đúng lý do nghiệp vụ** | Ở bước Đỏ, lỗi là `AssertionError` đúng mã HTTP/giá trị mong đợi, không phải lỗi cú pháp (`SyntaxError`) hay thiếu `import`. | [ ] |
| 4 | **Toàn bộ bộ test đều xanh** | Chạy lại `npm test` trên máy mình: `fail 0`, `cancelled 0`, `skipped 0`. | [ ] |
| 5 | **Test cô lập, không đụng dữ liệu thật** | Tệp test mới dùng `startTestServer()` (SQLite tạm), không đọc/ghi `server/data.db` và không phụ thuộc thứ tự chạy. | [ ] |
| 6 | **Thử làm hỏng (Mutation check)** | Thử đảo ngược/xóa điều kiện vừa viết trong mã nguồn rồi chạy `npm test` -> test mới phải đỏ lại ngay (rồi hoàn tác). | [ ] |
| 7 | **Phạm vi diff gọn, không lẫn file thừa** | Chạy `git status` và `git diff --stat`: không lẫn file tạm, `server/data.db`, khóa bí mật, hay sửa ngoài phạm vi yêu cầu. | [ ] |
| 8 | **Tuân thủ `AGENTS.md` và đặc tả** | Nếu có sửa giao diện/hành vi người dùng, kiểm tra trực tiếp trên web (định dạng `DD/MM/YYYY`, màu `#b3121b`, dùng thẻ card, không `<table>`). | [ ] |
