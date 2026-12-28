---
trigger: always_on
description: Quy ước kiểm thử và làm TDD cho dự án Đặt phòng họp
---

# Quy ước kiểm thử (TDD) cho agent

1. **Đỏ trước, Xanh sau:** Khi thêm quy tắc nghiệp vụ hoặc sửa lỗi logic/API, luôn viết test thất bại (đỏ) trước, chạy `npm test` để xác nhận test đỏ đúng lý do, rồi mới sửa mã nguồn để test xanh.
2. **Cấm tự ý sửa hoặc xóa test cũ để làm xanh:** Không được sửa assertion, bỏ qua (`skip`), hay xóa test đang có chỉ để `npm test` xanh. Nếu hai test mâu thuẫn nhau hoặc mâu thuẫn với đặc tả, phải báo rõ và hỏi người phụ trách trước khi đổi.
3. **Không giả lập kết quả test:** Mọi lần báo "đỏ" hay "xanh" phải kèm đầu ra thật từ lệnh `npm test` vừa chạy.
4. **Test đọc được bằng hành vi nghiệp vụ:** Mỗi test kiểm một quy tắc cụ thể (đầu vào, mã trạng thái HTTP, dữ liệu lưu), không phụ thuộc vào dữ liệu thật trong `server/data.db` (dùng `startTestServer`).
5. **Khi nào KHÔNG cần TDD:** Không bắt buộc viết test trước với thay đổi thuần giao diện/CSS (màu sắc, căn chỉnh, câu chữ hiển thị), sửa tài liệu/README, cập nhật cấu hình tĩnh, hoặc code thử nghiệm (spike/prototype) sẽ bỏ đi sau đó. Tuy nhiên vẫn phải chạy `npm test` trước khi xong để bảo đảm không làm hỏng test cũ.
