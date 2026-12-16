import { afterEach, describe, expect, it, vi } from 'vitest';
import { api, ApiError } from '../api/client';

const mockFetch = (impl: () => Promise<unknown>) => vi.stubGlobal('fetch', vi.fn(impl));

afterEach(() => vi.unstubAllGlobals());

describe('api client', () => {
  it('muvaffaqiyatli javobni qaytaradi va lang yuboradi', async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => ({ ism: 'A' }) }));
    vi.stubGlobal('fetch', fetchMock);
    await expect(api.profile('uz')).resolves.toEqual({ ism: 'A' });
    expect(String((fetchMock.mock.calls[0] as unknown as [string])[0])).toContain('/api/profile?lang=uz');
  });

  it('backend xatosini ApiError qilib tashlaydi', async () => {
    mockFetch(async () => ({
      ok: false,
      status: 400,
      statusText: 'Bad Request',
      json: async () => ({ error: 'Majburiy maydonlar', fields: ['name'] }),
    }));
    const err = await api.sendMessage({ name: '', phone: '1', message: 'x' }).catch((e) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err.status).toBe(400);
    expect(err.message).toBe('Majburiy maydonlar');
    expect(err.fields).toEqual(['name']);
  });

  it('tarmoq xatosida status 0 va NETWORK', async () => {
    mockFetch(async () => {
      throw new TypeError('Failed to fetch');
    });
    const err = await api.skills().catch((e) => e);
    expect(err).toBeInstanceOf(ApiError);
    expect(err.status).toBe(0);
    expect(err.message).toBe('NETWORK');
  });

  it('xabar POST JSON sifatida yuboriladi', async () => {
    const fetchMock = vi.fn(async () => ({ ok: true, json: async () => ({ message: 'ok' }) }));
    vi.stubGlobal('fetch', fetchMock);
    await api.sendMessage({ name: 'A', phone: '+998901234567', message: 'Salom' });
    const [, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit];
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body as string)).toEqual({ name: 'A', phone: '+998901234567', message: 'Salom' });
  });
});
