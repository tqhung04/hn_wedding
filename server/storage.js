import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fromCsv, toCsv } from './csv.js';

const prefix = 'wedding-rsvp/';
const localDirectory = () => process.env.RSVP_DATA_DIR || path.join(process.cwd(), '.data', 'rsvp');
function useBlob() {
  if (process.env.BLOB_READ_WRITE_TOKEN) return true;
  // Never acknowledge a production submission that would disappear after deployment.
  if (process.env.VERCEL) throw new Error('RSVP_STORAGE_NOT_CONFIGURED');
  return false;
}
export async function saveRsvp(record) {
  const filename = `${new Date().toISOString().replaceAll(':', '-')}-${randomUUID()}.csv`;
  const csv = toCsv([record], { safe: false });
  if (useBlob()) {
    const { put } = await import('@vercel/blob');
    await put(prefix + filename, csv, {
      access: 'private', contentType: 'text/csv; charset=utf-8',
      addRandomSuffix: false,
    });
  } else {
    await mkdir(localDirectory(), { recursive: true });
    await writeFile(path.join(localDirectory(), filename), csv, { flag: 'wx', mode: 0o600 });
  }
}
export async function loadRsvps() {
  if (!useBlob()) {
    let files;
    try { files = await readdir(localDirectory()); }
    catch (error) { if (error.code === 'ENOENT') return []; throw error; }
    const result = [];
    for (const file of files.filter(f => f.endsWith('.csv')).sort()) {
      result.push(...fromCsv(await readFile(path.join(localDirectory(), file), 'utf8')));
    }
    return result;
  }
  const { list, get } = await import('@vercel/blob');
  const files = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    files.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  files.sort((a, b) => a.pathname.localeCompare(b.pathname));
  const records = [];
  // Bounded batches avoid opening one connection per guest at the same time.
  for (let i = 0; i < files.length; i += 10) {
    const batch = await Promise.all(files.slice(i, i + 10).map(async file => {
      const response = await get(file.pathname, { access: 'private', useCache: false });
      if (!response || response.statusCode !== 200) throw new Error('RSVP_READ_FAILED');
      return fromCsv(await new Response(response.stream).text());
    }));
    records.push(...batch.flat());
  }
  return records;
}
