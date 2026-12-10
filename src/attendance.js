import './style.css';
import './attendance.css';
import { RSVP_CHOICES } from './rsvp-schema.js';

const login = document.querySelector('#attendance-login-form');
const loginPanel = document.querySelector('#login-panel');
const panel = document.querySelector('#attendance-panel');
const status = document.querySelector('#attendance-status');
let password = ''; // Deliberately memory-only: every new visit requires the password.
let loading = false;

function lock() {
  password = '';
  login.reset();
  panel.hidden = true;
  loginPanel.hidden = false;
  document.querySelector('#attendance-rows').replaceChildren();
  document.querySelector('#attendance-summary').textContent = '';
  status.textContent = '';
}
async function request(format) {
  const response = await fetch('/api/attendance', {
    method: 'POST', cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password, format }),
  });
  if (!response.ok) {
    const result = await response.json();
    if (response.status === 401) lock();
    throw new Error(result.error || 'Chưa tải được danh sách.');
  }
  return response;
}
function render(data) {
  const columns = document.querySelector('#attendance-columns');
  columns.replaceChildren(...data.columns.map(title => {
    const th = document.createElement('th'); th.scope = 'col'; th.textContent = title; return th;
  }));
  document.querySelector('#attendance-rows').replaceChildren(...data.rows.map(row => {
    const tr = document.createElement('tr');
    row.forEach(value => { const td = document.createElement('td'); td.textContent = value || '—'; tr.append(td); });
    return tr;
  }));
  const attending = data.rows.filter(row => row[2] === RSVP_CHOICES.attendance[0]);
  const guests = attending.reduce((sum, row) => sum + Number.parseInt(row[3], 10), 0);
  document.querySelector('#attendance-summary').textContent = `${data.rows.length} phản hồi · ${attending.length} xác nhận đến · Tổng ${guests} khách tham dự`;
  document.querySelector('#attendance-empty').hidden = data.rows.length !== 0;
  panel.hidden = false; loginPanel.hidden = true;
}
async function load() {
  if (loading) return;
  loading = true;
  status.textContent = 'Đang tải danh sách…';
  document.querySelectorAll('.attendance-page button').forEach(button => { button.disabled = true; });
  try { render(await (await request('json')).json()); status.textContent = ''; }
  catch (error) { status.textContent = error instanceof TypeError ? 'Không kết nối được. Vui lòng thử lại.' : error.message; }
  finally {
    loading = false;
    document.querySelectorAll('.attendance-page button').forEach(button => { button.disabled = false; });
  }
}
login.addEventListener('submit', event => {
  event.preventDefault();
  if (loading) return;
  password = new FormData(login).get('password');
  login.reset();
  load();
});
document.querySelector('#refresh-attendance').addEventListener('click', load);
document.querySelector('#lock-attendance').addEventListener('click', lock);
document.querySelector('#download-csv').addEventListener('click', async event => {
  const button = event.currentTarget;
  button.disabled = true; status.textContent = '';
  try {
    const response = await request('csv');
    const url = URL.createObjectURL(await response.blob());
    const link = document.createElement('a');
    link.href = url; link.download = 'danh-sach-tham-gia.csv'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) { status.textContent = 'Chưa tải được CSV. Vui lòng thử lại hoặc nhập lại mật khẩu.'; }
  finally { button.disabled = false; }
});
window.addEventListener('pagehide', lock);
window.addEventListener('pageshow', event => { if (event.persisted) lock(); });
