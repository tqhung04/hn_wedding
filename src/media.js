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

    // Album Những mùa yêu thương: hiển thị 4 ảnh.
    album: [
      '/images/anh-1.JPG',
      '/images/anh-2.JPG',
      '/images/anh-3.JPG',
      '/images/anh-4.JPG',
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
