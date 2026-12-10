import { loadRsvps } from '../server/storage.js';
import { toCsv } from '../server/csv.js';
import { RSVP_COLUMNS, RSVP_FIELDS } from '../src/rsvp-schema.js';
import { readRequest, authorized, json, fail } from '../server/http.js';

export default async function handler(req, res) {
  try {
    const body = await readRequest(req);
    if (!authorized(body?.password)) return json(res, 401, { error: 'Mật khẩu chưa đúng.' });
    const records = await loadRsvps();
    if (body.format === 'csv') {
      res.statusCode = 200;
      res.setHeader('Cache-Control', 'no-store');
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="danh-sach-tham-gia.csv"');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      return res.end(toCsv(records));
    }
    return json(res, 200, { columns: RSVP_COLUMNS, rows: records.map(r => RSVP_FIELDS.map(key => r[key])) });
  } catch (error) { fail(res, error); }
}
