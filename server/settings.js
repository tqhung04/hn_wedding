// Chỉ dùng ở server. Không import file này từ src/ hoặc trang web.
// Có thể đặt RSVP_ADMIN_PASSWORD trên Vercel để thay mật khẩu mặc định.
export const adminPassword = () => process.env.RSVP_ADMIN_PASSWORD || 'hn202612';
