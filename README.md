# Hưng & Ngân — Wedding invitation

Thiệp cưới nền trắng và đỏ mận, thiết kế responsive, chạy tĩnh bằng Vite. Có form gửi lời nhắn và xác nhận khách mời, trang quản lý có mật khẩu và xuất CSV. Không có section quà mừng cưới hoặc footer Jmii Wedding.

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
- `timeline`: lịch tiệc theo giờ Việt Nam: 17:30 đón khách, 18:00 cử hành hôn lễ, 18:30 khai tiệc.
- `story`, `albumDescription`: nội dung mẫu viết theo phong cách trang tham khảo, chưa phải câu chuyện thực tế của hai bạn.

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

Chép ảnh vào `public/images/`. Nên dùng JPEG hoặc WebP, dưới khoảng 500 KB/ảnh. Không dùng ảnh cưới của trang mẫu. Font tải từ Google Fonts; nếu không có mạng, trang dùng font dự phòng.

Giao diện: `src/style.css`. Bố cục và tương tác: `src/main.js`.

## Đưa lên Vercel miễn phí

Đã có `vercel.json`. Form RSVP dùng Vercel Functions và kho Vercel Blob **private**. Phải kết nối kho với dự án để Vercel tự tạo biến `BLOB_READ_WRITE_TOKEN`.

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

## Form xác nhận và danh sách khách

- Trang chính có mục **Gửi lời nhắn và xác nhận**, thay cho toàn bộ phần quà mừng cưới.
- Tên và cả ba nhóm radio bắt buộc. Lời nhắn có thể để trống.
- Truy cập **`/thamgia`**, nhập mật khẩu **`hn202612`** để xem bảng và tải một CSV tổng hợp.
- Mỗi lần mở lại hoặc tải lại trang phải nhập lại mật khẩu; không lưu mật khẩu vào localStorage, sessionStorage hoặc cookie.
- CSV có đúng 5 cột: Tên, Lời nhắn, Bạn sẽ đến chứ?, Bạn tham dự cùng ai?, Bạn là khách mời của ai?. File UTF-8 có BOM để mở tiếng Việt trong Excel.
- Mỗi phản hồi ghi thành một CSV riêng trong kho private, tránh ghi đè khi nhiều khách gửi đồng thời. Trang quản lý tổng hợp các phản hồi thành một file `danh-sach-tham-gia.csv` để tải.
- Mật khẩu kiểm tra ở server trong `server/settings.js`, không nằm trong JavaScript gửi cho khách. Có thể thay bằng biến môi trường `RSVP_ADMIN_PASSWORD`.

### Chạy local

`npm run dev` chạy cả website lẫn API. Dữ liệu local nằm trong `.data/rsvp/`, không được commit hoặc đưa vào bản build. `npm run preview` cũng hỗ trợ API local. Không cần tạo kho cloud để thử local.

### Lưu trên Vercel

Kho private **hn-wedding-rsvp** đã được kết nối với dự án **hn_wedding** cho Production và Preview. Khi redeploy, API tự dùng `BLOB_READ_WRITE_TOKEN`. Không chép token vào `src/` hoặc `public/`.

Nếu chuyển dự án/tài khoản: tạo Blob store với **Access: Private**, kết nối với dự án, rồi deploy lại. Nếu thiếu token trên Vercel, form báo lỗi thay vì báo thành công và làm mất dữ liệu. Phản hồi local và phản hồi cloud là hai bộ riêng.

### Kiểm tra

```sh
npm test
npm run build
```
