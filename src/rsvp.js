import { RSVP_CHOICES } from './rsvp-schema.js';

const headings = {
  attendance: 'Bạn sẽ đến chứ?',
  partySize: 'Bạn tham dự cùng ai?',
  guestOf: 'Bạn là khách mời của ai?',
};
export function rsvpSection() {
  return `<section class="rsvp-section section-pad" id="xac-nhan">
    <div class="section-heading"><p class="eyebrow">WE WOULD LOVE TO SEE YOU</p><h2>Gửi lời nhắn và xác nhận</h2>
    <p>Hãy xác nhận sự có mặt của bạn để chúng mình chuẩn bị đón tiếp một cách chu đáo nhất.<br>Trân trọng!</p></div>
    <form id="rsvp-form" class="rsvp-form">
      <input name="name" type="text" placeholder="Tên của bạn" aria-label="Tên của bạn" autocomplete="name" maxlength="100" required>
      <textarea name="message" placeholder="Gửi lời nhắn đến cô dâu chú rể" aria-label="Gửi lời nhắn đến cô dâu chú rể" rows="4" maxlength="2000"></textarea>
      ${Object.entries(RSVP_CHOICES).map(([key, choices]) => `<fieldset><legend>${headings[key]}</legend><div class="rsvp-options ${key === 'partySize' ? 'rsvp-options-count' : ''}">${choices.map((value, index) => `<label><input type="radio" name="${key}" value="${value}" ${index === 0 ? 'required' : ''}><span>${value}</span></label>`).join('')}</div></fieldset>`).join('')}
      <button class="button button-solid" type="submit">Gửi lời nhắn và xác nhận</button>
      <p class="rsvp-status" id="rsvp-status" role="status" aria-live="polite"></p>
    </form>
  </section>`;
}
export function setupRsvp() {
  const form = document.querySelector('#rsvp-form');
  const button = form.querySelector('[type="submit"]');
  const status = document.querySelector('#rsvp-status');
  let sending = false;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending || !form.reportValidity()) return;
    sending = true;
    button.disabled = true;
    button.textContent = 'Đang gửi…';
    status.textContent = '';
    status.classList.remove('is-error');
    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Chưa gửi được thông tin. Bạn vui lòng thử lại.');
      form.reset();
      status.textContent = 'Cảm ơn bạn! Chúng mình đã nhận được lời nhắn và xác nhận của bạn.';
    } catch (error) {
      status.classList.add('is-error');
      status.textContent = error instanceof TypeError ? 'Chưa kết nối được. Bạn vui lòng kiểm tra mạng và gửi lại.' : error.message;
    } finally {
      sending = false;
      button.disabled = false;
      button.textContent = 'Gửi lời nhắn và xác nhận';
    }
  });
}
