import { parse } from 'csv-parse/sync';
import { RSVP_COLUMNS, RSVP_FIELDS } from '../src/rsvp-schema.js';

function cell(value, safe) {
  let text = String(value ?? '');
  // Prevent spreadsheet formulas from executing when opening an exported CSV.
  if (safe && (/^\s*[=+@-]/.test(text) || /^[\t\r\n]/.test(text))) text = "'" + text;
  return '"' + text.replaceAll('"', '""') + '"';
}
export function toCsv(records, { safe = true } = {}) {
  return '\uFEFF' + [RSVP_COLUMNS, ...records.map(r => RSVP_FIELDS.map(key => r[key]))]
    .map(row => row.map(value => cell(value, safe)).join(',')).join('\r\n') + '\r\n';
}
export function fromCsv(text) {
  const rows = parse(text, { bom: true, skip_empty_lines: true });
  if (JSON.stringify(rows.shift()) !== JSON.stringify(RSVP_COLUMNS)) throw new Error('Invalid RSVP CSV header');
  return rows.map(row => {
    if (row.length !== RSVP_FIELDS.length) throw new Error('Invalid RSVP CSV row');
    return Object.fromEntries(RSVP_FIELDS.map((key, i) => [key, row[i]]));
  });
}
