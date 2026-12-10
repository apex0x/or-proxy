export const config = { runtime: 'edge' };

export default async function handler(req) {
  const url = new URL(req.url);
  url.hostname = 'openrouter.ai';
  url.pathname = url.pathname.replace(/^\/api\/index/, '/api');
  const headers = new Headers();
  headers.set('Authorization', req.headers.get('Authorization') || '');
  headers.set('Content-Type', 'application/json');
  return fetch(url.toString(), { method: req.method, headers, body: req.body });
}
