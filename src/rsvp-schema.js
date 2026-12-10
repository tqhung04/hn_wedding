export const RSVP_COLUMNS = ['Tên', 'Lời nhắn', 'Bạn sẽ đến chứ?', 'Bạn tham dự cùng ai?', 'Bạn là khách mời của ai?'];
export const RSVP_FIELDS = ['name', 'message', 'attendance', 'partySize', 'guestOf'];
export const RSVP_CHOICES = {
  attendance: ['Mình chắc chắn sẽ đến', 'Xin lỗi mình bận rồi'],
  partySize: ['1 người', '2 người', '3 người', '4 người'],
  guestOf: ['Khách mời cô dâu', 'Khách mời chú rể'],
};
export function validateRsvp(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Thông tin xác nhận không hợp lệ.');
  const record = {};
  for (const key of RSVP_FIELDS) {
    if (key === 'message' && input[key] === undefined) record[key] = '';
    else if (typeof input[key] !== 'string') throw new Error('Bạn vui lòng điền đầy đủ các mục bắt buộc.');
    else record[key] = input[key].trim();
  }
  if (!record.name || record.name.length > 100) throw new Error('Vui lòng nhập tên của bạn, tối đa 100 ký tự.');
  if (record.message.length > 2000) throw new Error('Lời nhắn tối đa 2.000 ký tự.');
  for (const [key, choices] of Object.entries(RSVP_CHOICES)) {
    if (!choices.includes(record[key])) throw new Error('Bạn vui lòng chọn đầy đủ các mục xác nhận.');
  }
  return record;
}
