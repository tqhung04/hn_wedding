import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { mkdtemp, rm, readdir } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import submit from '../api/rsvp.js';
import attendance from '../api/attendance.js';
import { fromCsv } from '../server/csv.js';
import { RSVP_COLUMNS, RSVP_CHOICES, validateRsvp } from '../src/rsvp-schema.js';

const valid = {
  name: 'Nguyễn Ánh, "Hà"',
  message: 'Chúc hai bạn hạnh phúc!\nYêu thương ❤️',
  attendance: RSVP_CHOICES.attendance[0],
  partySize: '2 người', guestOf: 'Khách mời cô dâu',
};
test('RSVP validation enforces every field except message', () => {
  const { message, ...withoutMessage } = valid;
  assert.equal(validateRsvp(withoutMessage).message, '');
  for (const field of ['name', 'attendance', 'partySize', 'guestOf']) {
    assert.throws(() => validateRsvp({ ...valid, [field]: '' }));
  }
  assert.throws(() => validateRsvp({ ...valid, attendance: ['Mình chắc chắn sẽ đến', 'Xin lỗi mình bận rồi'] }));
  assert.throws(() => validateRsvp({ ...valid, message: 'a'.repeat(2001) }));
});
test('HTTP: durable CSV writes, concurrent guests, password protection and safe export', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'wedding-rsvp-test-'));
  const saved = { ...process.env };
  delete process.env.BLOB_READ_WRITE_TOKEN; delete process.env.VERCEL;
  process.env.RSVP_DATA_DIR = directory;
  process.env.RSVP_ADMIN_PASSWORD = 'hn202612';
  const server = createServer((req, res) => {
    (req.url === '/api/rsvp' ? submit : attendance)(req, res);
  });
  server.listen(0, '127.0.0.1'); await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = (route, data, extra = {}) => fetch(base + route, {
    method: 'POST', headers: { 'Content-Type': 'application/json', ...extra }, body: JSON.stringify(data),
  });
  try {
    assert.equal((await post('/api/attendance', {})).status, 401);
    assert.equal((await post('/api/attendance', { password: 'wrong' })).status, 401);
    assert.equal((await fetch(base + '/api/attendance')).status, 405);
    assert.equal((await post('/api/rsvp', valid, { Origin: 'https://another-site.example' })).status, 403);
    assert.equal((await post('/api/rsvp', { ...valid, partySize: '' })).status, 400);
    assert.equal((await readdir(directory)).length, 0);
    const results = await Promise.all(Array.from({ length: 15 }, (_, i) => post('/api/rsvp', {
      ...valid, name: i === 0 ? valid.name : `Khách ${i}`, message: i === 1 ? '' : valid.message,
    })));
    assert.ok(results.every(r => r.status === 201));
    assert.equal((await readdir(directory)).length, 15);
    const response = await post('/api/attendance', { password: 'hn202612' });
    assert.equal(response.headers.get('cache-control'), 'no-store');
    const data = await response.json();
    assert.deepEqual(data.columns, RSVP_COLUMNS);
    assert.equal(data.rows.length, 15);
    assert.ok(data.rows.some(row => row[0] === valid.name && row[1] === valid.message));
    assert.ok(data.rows.some(row => row[1] === ''));
    await post('/api/rsvp', { ...valid, name: '=1+1' });
    const csvResponse = await post('/api/attendance', { password: 'hn202612', format: 'csv' });
    assert.match(csvResponse.headers.get('content-type'), /text\/csv/);
    assert.match(csvResponse.headers.get('content-disposition'), /attachment/);
    const rows = fromCsv(await csvResponse.text());
    assert.equal(rows.length, 16);
    assert.ok(rows.some(row => row.name === "'=1+1"));
    assert.ok(rows.some(row => row.name === valid.name && row.message === valid.message));
    // A new request must provide the password again; no implicit session.
    assert.equal((await post('/api/attendance', {})).status, 401);
    process.env.VERCEL = '1';
    assert.equal((await post('/api/rsvp', valid)).status, 500, 'missing production storage must not report success');
  } finally {
    await new Promise(resolve => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
    for (const key of ['BLOB_READ_WRITE_TOKEN', 'VERCEL', 'RSVP_DATA_DIR', 'RSVP_ADMIN_PASSWORD']) {
      if (saved[key] === undefined) delete process.env[key]; else process.env[key] = saved[key];
    }
  }
});
