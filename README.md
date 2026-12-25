# TH03 - Quản lý công việc bằng SQLite
Ứng dụng quản lý công việc, lưu dữ liệu trên điện thoại.

## Chức năng
- Thêm, xem, sửa, xóa (có xác nhận)
- Đánh dấu hoàn thành, tìm kiếm

## Công nghệ
React Native, Expo SDK 58, JavaScript, expo-sqlite

## Cách chạy
npm install

npx expo start

## Tự kiểm thử (điện thoại Android)
- Thêm, sửa, xóa: PASS
- Tìm kiếm: PASS
- Để trống rồi bấm Thêm: PASS
- Đóng app mở lại, dữ liệu còn: PASS

## Ghi chú quá trình học với PLAI
- Vấn đề em đã hỏi: cách xác định lỗi khi thêm công việc mà danh sách không cập nhật.
- Gợi ý em nhận được: kiểm tra lần lượt INSERT, SELECT và phần cập nhật giao diện.
- Cách em tự xử lý (nếu không lỗi): em thêm thử một công việc, danh sách hiện ngay; thoát app mở lại dữ liệu vẫn còn nên không sửa.
- Cách em tự xử lý (nếu có sửa): em sửa [chỗ đã sửa], sau đó thêm lại và danh sách đã cập nhật.
