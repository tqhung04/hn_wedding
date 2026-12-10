import { validateRsvp } from '../src/rsvp-schema.js';
import { saveRsvp } from '../server/storage.js';
import { readRequest, json, fail } from '../server/http.js';

export default async function handler(req, res) {
  try {
    const body = await readRequest(req);
    let record;
    try { record = validateRsvp(body); }
    catch (error) { error.status = 400; throw error; }
    await saveRsvp(record);
    json(res, 201, { ok: true });
  } catch (error) { fail(res, error); }
}
