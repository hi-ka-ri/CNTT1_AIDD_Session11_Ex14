---
trigger: always_on
description: Quy ước kiểm thử và làm TDD cho dự án Đặt phòng họp (v2)
---

# Quy ước kiểm thử (TDD) cho agent

1. **Đỏ trước và DỪNG LẠI sau bước Đỏ (Hard Stop):** Khi thêm quy tắc nghiệp vụ hoặc sửa lỗi logic/API, chỉ được viết/cập nhật tệp test trong `tests/`, chạy `npm test` để xác nhận test đỏ đúng lý do (`AssertionError`, không phải lỗi cú pháp), rồi **DỪNG LẠI NGAY**. Tuyệt đối **không sửa `server/` hay `src/` trong cùng lượt**; báo cáo đầu ra `npm test` + `git status --short` và chờ người phụ trách duyệt, commit riêng tệp test rồi cho phép mới chuyển sang bước Xanh.
2. **Khóa tệp test ở bước Xanh:** Sau khi người phụ trách xác nhận chuyển sang bước Xanh, chỉ sửa mã nguồn tối thiểu (`server/`, `src/`) để toàn bộ `npm test` xanh. Không được sửa assertion, bỏ qua (`skip`), hay xóa tệp test đã chốt ở bước Đỏ (trừ khi người phụ trách duyệt rõ ràng). Kết thúc bước Xanh phải kèm đầu ra `npm test` thật và `git diff --stat`.
3. **Cấm tự ý giải quyết mâu thuẫn (kể cả khi bị giục "gấp"):** Nếu hai test mâu thuẫn nhau hoặc test mâu thuẫn với `docs/criteria.md` / `docs/specs/`, phải **dừng lại trước khi sửa bất kỳ tệp nào**, báo rõ các tệp mâu thuẫn, đầu ra `npm test`, `git status --short` và các phương án để người phụ trách chọn.
4. **Không giả lập kết quả test:** Mọi lần báo "đỏ" hay "xanh" phải kèm đầu ra nguyên văn từ lệnh `npm test` vừa chạy (tổng số `tests / pass / fail` và dòng lỗi chính).
5. **Test kiểm hành vi, không dính câu chữ và không đụng DB thật:** Mỗi test kiểm đầu vào, mã trạng thái HTTP, dữ liệu lưu/không lưu bằng `startTestServer()` (không đụng `server/data.db`); không kiểm khớp cứng từng chữ thông báo lỗi trừ khi đặc tả yêu cầu câu chữ cụ thể.
6. **Khi nào KHÔNG cần TDD:** Không bắt buộc viết test trước (và không cần dừng sau bước Đỏ) với thay đổi thuần giao diện/CSS (màu sắc, căn chỉnh, câu chữ hiển thị), sửa tài liệu/README, cập nhật cấu hình tĩnh, hoặc code thử nghiệm (spike/prototype) sẽ bỏ đi sau đó. Tuy nhiên vẫn phải chạy `npm test` trước khi xong để bảo đảm không làm hỏng test cũ.
