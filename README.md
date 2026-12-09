# Hưng & Ngân — Wedding invitation

Thiệp cưới nền trắng và đỏ mận, thiết kế responsive, chạy tĩnh bằng Vite. Không có form RSVP, lời chúc, cơ sở dữ liệu hay footer Jmii Wedding.

## Chạy trên máy

```sh
npm install
npm run dev
```

## Sửa nội dung

**Ảnh và nhạc:** điền vào các ô trống trong **`src/media.js`**. Mỗi ô đã có chú thích và ví dụ. Chép ảnh vào `public/images/`, rồi điền đường dẫn dạng `/images/anh-bia.jpg`. Để trống sẽ giữ khung ảnh trang trí. Link YouTube điền tại `youtubeUrl` trong cùng file.

**Nội dung và ngân hàng:** sửa trong **`src/config.js`**:

- `groom`, `bride`: tên cô dâu/chú rể và bố mẹ.
- `date`: ngày cưới theo ISO 8601. Giữ `+07:00` cho giờ Việt Nam. Ngày hiển thị, lịch tháng, bộ đếm và file lịch tự động cập nhật.
- `venue`, `mapUrl`: địa điểm và link Google Maps.
- `timeline`: các mốc giờ phụ hiện là bản nháp (17:00, 17:15, 17:45). Cần chốt lại trước khi gửi thiệp.
- `story`, `albumDescription`: nội dung mẫu viết theo phong cách trang tham khảo, chưa phải câu chuyện thực tế của hai bạn.
- `gifts.groom`, `gifts.bride`: ngân hàng, số tài khoản, tên chủ tài khoản và ảnh QR. Hiện để `xxx`. Thông tin và QR hiển thị trực tiếp thành hai cột: cô dâu bên trái, chú rể bên phải; trên điện thoại cô dâu ở trên.

Nhạc tự phát từ thời điểm trong link YouTube, không hiển thị video hoặc thông báo. Nút góc dưới bên trái bật/tắt tiếng mà không phát lại từ đầu. Nếu trình duyệt chặn âm thanh tự phát, trang thử lại khi khách chạm vào trang hoặc bấm nút nhạc. Video cần cho phép nhúng.

Ví dụ phần `photos` trong `src/media.js`:

```js
photos: {
  cover: '/images/cover.jpg',
  together: '/images/together.jpg',
  groom: '/images/groom.jpg',
  bride: '/images/bride.jpg',
  album: ['/images/01.jpg', '/images/02.jpg', '/images/03.jpg'],
},
```

Ví dụ phần `gifts` trong `src/config.js`:

```js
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
