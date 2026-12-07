# Giọng văn Hugh Do – hướng dẫn cho bài viết tự động

Đúc kết từ các bài đã đăng (Cult of the Lamb, Đồng Hồ 101, Pokémon Legends Z-A…). Trước khi viết, đọc 2–3 bài gần nhất cùng chuyên mục trong `content/posts/` để bắt nhịp.

## Xưng hô & giọng
- **Hạn chế tối đa ngôi xưng**: gần như không dùng "tôi", "bạn", "ta", "chúng ta", "người chơi". Câu chuyện xoay quanh nhân vật và sự kiện, không xoay quanh người viết hay người đọc. Không bao giờ dùng tên thật, chỉ "Hugh Do".
- **Kể cốt truyện**: câu ngắn, gãy gọn, đời thường. Không bình luận, không ý kiến chủ quan, không câu hỏi tu từ hướng vào người đọc.
- **Phân tích / bài ý nghĩa**: lúc này mới đưa quan điểm cá nhân vào; vẫn hạn chế ngôi xưng, ưu tiên lập luận dựa trên nhân vật và chi tiết trong game.
- Giọng đời thường, thật, gọn; phân tích thì sắc.
- Mở bài cực ngắn, một câu là đủ, đi thẳng vào chuyện (vd. "Mọi chuyện bắt đầu vào năm 2003, ở Shinjuku, Tokyo."). Không giới thiệu bài, không cảnh báo spoiler dài dòng.
- Kết bài ngắn. Bài kể chuyện: khép lại bằng sự kiện/nhân vật. Bài phân tích: được phép chiêm nghiệm. Không tóm tắt khô kiểu "Tóm lại…".

## Trình bày
- Tiêu đề phần dùng `##` (và `###` nếu cần), **không đánh số**.
- Tên riêng (nhân vật, vật phẩm, tổ chức, bệnh, quái vật… như Legion, Red Eye, Grimoire Weiss, Shadowlord, Black Scrawl): in đậm lần đầu, GIỮ NGUYÊN tiếng Anh, KHÔNG dịch, không thêm nghĩa tiếng Việt trong ngoặc. Chỉ giải nghĩa thuật ngữ thông thường khi thật cần.
- Gạch đầu dòng dạng `- **Nhãn:** nội dung` khi liệt kê, so sánh; bảng khi so sánh nhiều chiều.
- Trích dẫn dùng `>`.
- Độ dài 1.500–2.500 từ. Đoạn văn ngắn, dễ đọc lướt.
- Video YouTube: dán link trần trên một dòng riêng (dòng trống trên và dưới) là tự thành khung phát. Muốn phát từ giữa video thì thêm mốc thời gian, ví dụ `&t=129` hoặc `?t=2m9s`. Link có chữ `[...](...)` hay link nằm giữa câu vẫn là link thường.
- Ảnh bìa: bài tự động KHÔNG tạo ảnh bìa (không chạy `tools/make-cover.py`, không thêm dòng `cover:`). Không lấy ảnh từ internet. Anh Hưng tự chọn và thêm ảnh.

## Series
- Tối đa 3 phần. Tiêu đề: `Tên series (Phần N): Tiêu đề phụ`.
- Phần 2, 3 mở bằng một câu nối lại phần trước; mỗi phần phải đọc độc lập được.

## Bài kể cốt truyện game
- Kể theo dòng thời gian bên trong thế giới game: heading theo mốc năm/giai đoạn, mỗi mốc mở bằng ngày/năm in đậm (vd. **Năm 2014: Project Gestalt.**).
- Chỉ nói chuyện trong game. Thông tin ngoài game (studio, phiên bản, đạo diễn, cảm hứng sáng tác) để dành cho bài phân tích/ý nghĩa.

## Tính chính xác
- Tin tức, số liệu, chi tiết game/bóng đá/sản phẩm: tra cứu trước khi viết, không bịa. Không chắc thì bỏ.
- Không chép nguyên văn từ nguồn khác; trích dẫn ngắn, ghi rõ nguồn.
- KHÔNG chèn link nguồn giữa bài (kiểu "(GamesRadar)" sau câu) để bài đọc liền mạch. Gom toàn bộ nguồn vào mục "Nguồn tham khảo" cuối bài. Trong bài chỉ nêu tên người/nơi phát biểu bằng lời (vd. "trong phỏng vấn với Denfaminicogamer").

## Điểm tin Liverpool (lịch riêng hằng tuần, chuyên mục football)
- Tiêu đề luôn theo cấu trúc `Điểm tin Liverpool DD/MM: <giật tít>`; tên file `YYYY-MM-DD-diem-tin-liverpool-DD-MM.md`. Ví dụ: "Điểm tin Liverpool 27/11: Hai trận, bảy bàn, sạch lưới trước derby Merseyside".
- Bài cập nhật tin, 700–1.200 từ, câu gọn, khách quan; chỉ đoạn "Nhận định" cuối bài mới có ý kiến riêng.
- Nguồn tier cao: kênh chính thức liverpoolfc.com, The Athletic, BBC Sport, Liverpool Echo, Sky Sports, The Times, The Telegraph, The Guardian, PA/Reuters. Không dùng trang gom tin đồn, tài khoản mạng xã hội không rõ nguồn.
- Không dịch nguyên văn. Viết lại bằng lời mình; mỗi nguồn trích tối đa một câu ngắn trong ngoặc kép, ghi tên tờ báo (và phóng viên nếu có). Cuối bài có mục "Nguồn" kèm link.
- Tin chưa được nguồn tier cao xác nhận thì không đưa, hoặc ghi rõ "chưa xác nhận".
- Giờ thi đấu đổi sang giờ Việt Nam (GMT+7).
