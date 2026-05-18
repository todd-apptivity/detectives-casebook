import type { Connect } from 'vite';

export const contactFormMiddleware: Connect.NextHandleFunction = (req, res, next) => {
  const r = req as { url?: string; method?: string };
  if (r.url === '/api/contact' && r.method === 'POST') {
    console.error('[contact-form] ERROR: SMTP_HOST environment variable is not defined');
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'SMTP_HOST environment variable is not defined' }));
    return;
  }
  next();
};
