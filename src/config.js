// CHỈ CẦN SỬA FILE NÀY để thay nội dung, ảnh, ngân hàng và nhạc.
// Ảnh: chép vào public/images/, sau đó điền '/images/ten-anh.jpg'.
// Để chuỗi rỗng sẽ hiện khung ảnh có sẵn, không bị lỗi ảnh.
export const wedding = {
  groom: { name: 'Trần Quang Hưng', shortName: 'Quang Hưng', father: 'Trần Văn Diện', mother: 'Nguyễn Thị Huyền' },
  bride: { name: 'Nguyễn Hoàng Ngân', shortName: 'Hoàng Ngân', father: 'Nguyễn Anh Tuấn', mother: 'Hoàng Thuỷ Anh' },
  date: '2026-12-30T17:00:00+07:00', // Giờ Việt Nam; giữ múi giờ +07:00.
  venue: 'Star Palace Sen Tây Hồ',
  mapUrl: 'https://maps.app.goo.gl/zPKRTbBewCSRes4P8',
  // Các giờ phụ là nội dung tạm, hãy điều chỉnh theo lịch tiệc thực tế.
  timeline: [
    { time: '17:00', title: 'Đón khách', note: 'Cùng lưu lại những khoảnh khắc đầu tiên', icon: 'camera' },
    { time: '17:15', title: 'Cử hành hôn lễ', note: 'Lời hẹn ước cho một hành trình mới', icon: 'rings' },
    { time: '17:45', title: 'Khai tiệc', note: 'Nâng ly và chung vui cùng chúng mình', icon: 'glass' },
  ],
  story: [
    'Từ những ngày đầu gặp gỡ đến khi quyết định cùng nhau đi hết cuộc đời, mỗi khoảnh khắc đều trở thành một phần thật đẹp trong câu chuyện của chúng mình.',
    'Ngày cưới mở ra một chương mới. Ở đó, chúng mình sẽ cùng xây một mái nhà, sẻ chia những điều bình dị và luôn chọn nắm tay nhau qua mọi mùa thương nhớ.',
  ],
  albumDescription: 'Những khoảnh khắc nhỏ, những nụ cười quen, những cái nắm tay thật chặt. Chúng mình muốn giữ lại tất cả, để mai này nhìn lại vẫn thấy nguyên vẹn niềm vui của những ngày đầu.',
  photos: { cover: '', together: '', groom: '', bride: '', album: ['', '', '', '', '', ''] },
  // Có thể dùng link youtube.com/watch?v=..., youtu.be/... hoặc youtube.com/shorts/...
  youtubeUrl: '',
  gifts: {
    groom: { bank: 'xxx', accountNumber: 'xxx', accountName: 'xxx', qrImage: '' },
    bride: { bank: 'xxx', accountNumber: 'xxx', accountName: 'xxx', qrImage: '' },
  },
};
