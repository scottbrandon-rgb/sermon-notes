// The small part of the old Netlify Blobs interface the app uses, kept in one D1 table.
import { env } from 'cloudflare:workers';

export const getStore = ({ name }) => {
  const row = (key) => env.DB.prepare('SELECT value, metadata FROM blobs WHERE store = ? AND key = ?').bind(name, key).first();
  const put = (key, value, metadata) => env.DB.prepare('INSERT OR REPLACE INTO blobs (store, key, value, metadata) VALUES (?, ?, ?, ?)')
    .bind(name, key, value, metadata ? JSON.stringify(metadata) : null).run();
  const read = (value, type) => (type === 'json' ? JSON.parse(value) : type === 'arrayBuffer' ? new Uint8Array(value).buffer : value);
  return {
    async get(key, { type = 'text' } = {}) { const r = await row(key); return r ? read(r.value, type) : null; },
    async getWithMetadata(key, { type = 'text' } = {}) {
      const r = await row(key);
      return r ? { data: read(r.value, type), metadata: JSON.parse(r.metadata || '{}') } : null;
    },
    async set(key, value, { metadata } = {}) { await put(key, value, metadata); },
    async setJSON(key, value) { await put(key, JSON.stringify(value)); },
    async delete(key) { await env.DB.prepare('DELETE FROM blobs WHERE store = ? AND key = ?').bind(name, key).run(); },
  };
};
