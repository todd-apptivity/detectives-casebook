import { describe, it, expect } from 'vitest';
import { contactFormMiddleware } from '../server/contactFormMiddleware';

describe('Case 2: Contact Form', () => {
  it('POST /api/contact does not respond with a server error', () => {
    let endedBody: string | undefined;
    let statusCode = 200;
    let nextCalled = false;

    const req = { url: '/api/contact', method: 'POST' } as any;
    const res = {
      get statusCode() {
        return statusCode;
      },
      set statusCode(v: number) {
        statusCode = v;
      },
      setHeader() {},
      end(data?: string) {
        endedBody = data;
      },
    } as any;

    contactFormMiddleware(req, res, (() => {
      nextCalled = true;
    }) as any);

    if (endedBody !== undefined) {
      expect(statusCode).toBeLessThan(400);
      const parsed = JSON.parse(endedBody);
      expect(parsed.error).toBeUndefined();
    } else {
      expect(nextCalled).toBe(true);
    }
  });
});
