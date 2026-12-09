# Hưng & Ngân — Wedding invitation

Thiệp cưới nền trắng và đỏ mận, thiết kế responsive, chạy tĩnh bằng Vite. Không có form RSVP, lời chúc, cơ sở dữ liệu hay footer Jmii Wedding.

## Chạy trên máy

```sh
npm install
npm run dev
```

## Sửa nội dung

Tất cả thông tin nằm trong **`src/config.js`**:

- `groom`, `bride`: tên cô dâu/chú rể và bố mẹ.
- `date`: ngày cưới theo ISO 8601. Giữ `+07:00` cho giờ Việt Nam. Ngày hiển thị, lịch tháng, bộ đếm và file lịch tự động cập nhật.
- `venue`, `mapUrl`: địa điểm và link Google Maps.
- `timeline`: các mốc giờ phụ hiện là bản nháp (17:00, 17:15, 17:45). Cần chốt lại trước khi gửi thiệp.
- `story`, `albumDescription`: nội dung mẫu viết theo phong cách trang tham khảo, chưa phải câu chuyện thực tế của hai bạn.
- `photos`: đường dẫn ảnh. Để trống sẽ hiển thị khung ảnh trang trí.
- `gifts.groom`, `gifts.bride`: ngân hàng, số tài khoản, tên chủ tài khoản và ảnh QR. Hiện để `xxx`. Nút sao chép bị vô hiệu hoá khi chưa có số tài khoản thật.
- `youtubeUrl`: link YouTube (đang trống). Khách chủ động bật nhạc bằng nút góc dưới bên trái. Video phải cho phép nhúng và trình duyệt có thể chặn tự phát; trình phát YouTube vẫn hiển thị để khách bấm phát.

Ví dụ thay ảnh và ngân hàng:

```js
photos: {
  cover: '/images/cover.jpg',
  together: '/images/together.jpg',
  groom: '/images/groom.jpg',
  bride: '/images/bride.jpg',
  album: ['/images/01.jpg', '/images/02.jpg', '/images/03.jpg'],
},
gifts: {
  groom: {
    bank: 'Tên ngân hàng',
    accountNumber: '0123456789',
    accountName: 'TRAN QUANG HUNG',
    qrImage: '/images/qr-groom.png',
  },
  bride: {
    bank: 'Tên ngân hàng',
    accountNumber: '0123456789',
    accountName: 'NGUYEN HOANG NGAN',
    qrImage: '/images/qr-bride.png',
  },
},
```

Chép ảnh vào `public/images/`. Nên dùng JPEG hoặc WebP, dưới khoảng 500 KB/ảnh. Không dùng ảnh cưới của trang mẫu. Font tải từ Google Fonts; nếu không có mạng, trang dùng font dự phòng.

Giao diện: `src/style.css`. Bố cục và tương tác: `src/main.js`.

## Đưa lên Vercel miễn phí

Đã có `vercel.json`, không cần biến môi trường hoặc backend.

Cách 1: đẩy dự án lên GitHub, vào Vercel → Add New → Project → Import repository. Framework: **Vite**, Build Command: **npm run build**, Output Directory: **dist**. Bấm Deploy. Vercel cấp địa chỉ `ten-du-an.vercel.app` (tuỳ tên còn trống).

Cách 2: tại thư mục dự án, chạy:

```sh
npx vercel
npx vercel --prod
```

CLI sẽ yêu cầu đăng nhập tài khoản Vercel của bạn nếu chưa có phiên đăng nhập. Source này không tự tạo tài khoản hay đăng ký tên miền.

## Kiểm tra bản production

```sh
npm run build
npm run preview
```

Bản build nằm trong `dist/`. Tất cả ảnh và các thông tin trong cấu hình sẽ công khai khi deploy.
# hn_wedding
