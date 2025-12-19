Rạp phim PMQ — Demo site (client-side)

Mô tả:
- Giao diện đẹp, responsive, có khả năng hiển thị 1000 mục phim (mock) đa thể loại.
- Ứng dụng hoàn toàn client-side: dữ liệu phim được tạo động trong trình duyệt (không cần backend).
- Mỗi phim sử dụng video mẫu công khai (Big Buck Bunny / Elephants Dream / Sintel).

Tính năng chính:
- Tạo 1000 phim giả lập với tiêu đề, thể loại, ảnh poster placeholder và nguồn video mẫu.
 - Tạo 1000 phim giả lập với tiêu đề, thể loại, ảnh poster (lấy từ Unsplash để trông thực tế hơn) và nguồn video mẫu.
- Tìm kiếm theo tiêu đề, lọc theo thể loại, sắp xếp, phân trang (24 phim/trang).
- Xem phim trong modal player (HTML5 video). Nội dung mẫu, không phải hệ thống streaming thực.

Chạy cục bộ:
1. Mở `pmq.html` trong trình duyệt bằng kéo thả (hoạt động). Nếu gặp vấn đề với tham chiếu file, chạy HTTP server như sau:

```powershell
python -m http.server 8000
# rồi mở http://localhost:8000/pmq.html
```

Lưu ý pháp lý / sản xuất:
- Đây là bản demo. Để phục vụ 1000 phim thật, bạn cần:
 - Poster: demo hiện sử dụng liên kết tới Source Unsplash (https://source.unsplash.com) để lấy ảnh poster ngẫu nhiên theo thể loại. Nếu Unsplash bị chặn hoặc rate-limited, trang sẽ tự chuyển sang ảnh placeholder.
 - Đây là bản demo. Để phục vụ 1000 phim thật, bạn cần:
  - Có bản quyền/giấy phép hoặc dùng nội dung public-domain.
  - Dùng CDN / server streaming hoặc dịch vụ host video (S3, Cloudfront, Mux, etc.).
  - Hỗ trợ adaptive streaming (HLS/DASH) cho chất lượng và băng thông lớn.
  - Hệ thống backend để quản lý metadata, người dùng, thanh toán, DRM nếu cần.

Muốn mở rộng?
- Tôi có thể: (A) Thêm import CSV/JSON để nạp metadata thực; (B) Thêm hỗ trợ HLS (hls.js) và player nâng cao; (C) Kết nối backend mẫu (Node/Express + SQLite) để lưu metadata và lượt xem; (D) Thiết kế UI nâng cao và tối ưu performance (virtualized grid).
 - Tôi có thể: (A) Thêm import CSV/JSON để nạp metadata thực; (B) Thêm hỗ trợ HLS (hls.js) và player nâng cao; (C) Kết nối backend mẫu (Node/Express + SQLite) để lưu metadata và lượt xem; (D) Thiết kế UI nâng cao và tối ưu performance (virtualized grid).

Chọn A/B/C/D hoặc mô tả yêu cầu bạn muốn tiếp theo.