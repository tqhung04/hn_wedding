# Nhạc nền

Chép file `nhac-cuoi.mp3` vào đây, sau đó sửa `src/media.js`:

```js
audioUrl: '/music/nhac-cuoi.mp3',
audioStart: 55,
```

Đặt `audioStart: 0` nếu file đã cắt sẵn. Khi có `audioUrl`, trang dùng MP3 thay cho YouTube.

Không có popup hoặc video. Trình duyệt vẫn có thể yêu cầu khách chạm vào trang trước khi phát âm thanh.
