import { media } from './media.js';

// Sửa nội dung thiệp trong file này.
// Ảnh và nhạc: điền trong src/media.js.
export const wedding = {
  groom: { name: 'Quang Hưng', shortName: 'Quang Hưng', father: 'Trần Văn Diện', mother: 'Nguyễn Thị Huyền' },
  bride: { name: 'Hoàng Ngân', shortName: 'Hoàng Ngân', father: 'Nguyễn Anh Tuấn', mother: 'Hoàng Thuỷ Anh' },
  date: '2026-12-30T18:00:00+07:00', // Giờ Việt Nam; giữ múi giờ +07:00.
  venue: 'Star Palace Sen Tây Hồ',
  address: 'Số 614, Đường Lạc Long Quân, Tây Hồ, Hà Nội',
  mapUrl: 'https://maps.app.goo.gl/zPKRTbBewCSRes4P8',
  // Lịch tiệc theo giờ Việt Nam.
  timeline: [
    { time: '17:30', title: 'Đón khách', note: 'Cùng lưu lại những khoảnh khắc đầu tiên', icon: 'camera' },
    { time: '18:00', title: 'Cử hành hôn lễ', note: 'Lời hẹn ước cho một hành trình mới', icon: 'rings' },
    { time: '18:30', title: 'Khai tiệc', note: 'Nâng ly và chung vui cùng chúng mình', icon: 'glass' },
  ],
  story: [
    'Từ những ngày đầu gặp gỡ đến khi quyết định cùng nhau đi hết cuộc đời, mỗi khoảnh khắc đều trở thành một phần thật đẹp trong câu chuyện của chúng mình.',
    'Ngày cưới mở ra một chương mới. Ở đó, chúng mình sẽ cùng xây một mái nhà, sẻ chia những điều bình dị và luôn chọn nắm tay nhau qua mọi mùa thương nhớ.',
  ],
  albumDescription: 'Những khoảnh khắc nhỏ, những nụ cười quen, những cái nắm tay thật chặt. Chúng mình muốn giữ lại tất cả, để mai này nhìn lại vẫn thấy nguyên vẹn niềm vui của những ngày đầu.',
  photos: media.photos,
  youtubeUrl: media.youtubeUrl,
  audioUrl: media.audioUrl,
  audioStart: media.audioStart,

};
