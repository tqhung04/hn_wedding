import { createHash, timingSafeEqual } from 'node:crypto';
import { adminPassword } from './settings.js';

export function json(res, status, body) {
  res.statusCode = status;
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}
export async function readRequest(req) {
  if (req.method !== 'POST') throw Object.assign(new Error('Phương thức không hợp lệ.'), { status: 405 });
  if (!String(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
    throw Object.assign(new Error('Yêu cầu không hợp lệ.'), { status: 415 });
  }
  if (req.headers.origin) {
    const host = req.headers['x-forwarded-host'] || req.headers.host;
    if (new URL(req.headers.origin).host !== host) throw Object.assign(new Error('Yêu cầu không hợp lệ.'), { status: 403 });
  }
  if (Number(req.headers['content-length']) > 16384) throw Object.assign(new Error('Nội dung quá dài.'), { status: 413 });
  if (req.body !== undefined) {
    const size = Buffer.byteLength(typeof req.body === 'string' ? req.body : JSON.stringify(req.body));
    if (size > 16384) throw Object.assign(new Error('Nội dung quá dài.'), { status: 413 });
    return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  }
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += Buffer.byteLength(chunk);
    if (length > 16384) throw Object.assign(new Error('Nội dung quá dài.'), { status: 413 });
    chunks.push(Buffer.from(chunk));
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
export function authorized(password) {
  if (typeof password !== 'string') return false;
  const hash = value => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(password), hash(adminPassword()));
}
export function fail(res, error) {
  const status = error.status || (error instanceof SyntaxError ? 400 : 500);
  json(res, status, { error: status === 500 ? 'Chưa gửi được thông tin. Bạn vui lòng thử lại sau.' : error.message });
}
