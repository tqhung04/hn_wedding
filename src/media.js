// ẢNH VÀ NHẠC CƯỚI — bạn chỉ cần điền vào giữa hai dấu nháy ''.
//
// Bước 1: chép ảnh vào thư mục public/images/.
// Bước 2: điền đường dẫn tương ứng ở dưới.
// Ví dụ: ảnh public/images/anh-bia.jpg → cover: '/images/anh-bia.jpg'
// Giữ '' nếu chưa có ảnh: website sẽ tiếp tục hiển thị khung trang trí.
// Không thêm public vào đường dẫn. Tên file phải khớp cả chữ hoa/thường.

export const media = {
  photos: {
    cover: '/images/anh-bia.JPG',     // Ảnh bìa đầu trang. Ví dụ: '/images/anh-bia.jpg'
    together: '/images/our-story.JPG',  // Ảnh mục Chuyện chúng mình. Ví dụ: '/images/hai-dua.jpg'
    groom: '/images/chu-re.JPG',     // Ảnh chú rể. Ví dụ: '/images/chu-re.jpg'
    bride: '/images/co-dau.JPG',     // Ảnh cô dâu. Ví dụ: '/images/co-dau.jpg'

    // Album: điền từng ảnh; có thể thêm hoặc bớt dòng.
    album: [
      '', // Ảnh 1. Ví dụ: '/images/album-01.jpg'
      '', // Ảnh 2. Ví dụ: '/images/album-02.jpg'
      '', // Ảnh 3. Ví dụ: '/images/album-03.jpg'
      '', // Ảnh 4. Ví dụ: '/images/album-04.jpg'
      '', // Ảnh 5. Ví dụ: '/images/album-05.jpg'
      '', // Ảnh 6. Ví dụ: '/images/album-06.jpg'
    ],
  },

  // Dán link video YouTube vào đây. Ví dụ:
  // youtubeUrl: 'https://www.youtube.com/watch?v=ABCDEFGHIJK',
  // Cũng hỗ trợ link https://youtu.be/ABCDEFGHIJK.
  // Tự phát từ thời điểm ghi trong link (t=55 là giây 55).
  // Nếu trình duyệt chặn tự phát, nhạc được thử lại khi khách chạm vào trang.
  // Nút nhạc góc dưới bên trái dùng để bật/tắt tiếng.
  // Video này hiện trả lỗi 150: chủ video không cho phép nhúng.
  youtubeUrl: 'https://youtu.be/JuPHXpEsF-Y?si=iMKGr0gWC8c5C-HQ&t=55',

  // File MP3 trực tiếp được ưu tiên hơn YouTube khi đã điền.
  // Chép nhạc vào public/music/nhac-cuoi.mp3 rồi điền:
  // audioUrl: '/music/nhac-cuoi.mp3',
  audioUrl: '/music/lothuongnhau.mp3',
  audioStart: 55, // Đặt 0 nếu file MP3 đã được cắt sẵn.
};
