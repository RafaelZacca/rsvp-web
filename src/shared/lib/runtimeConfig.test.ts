import { beforeEach, expect, it, vi } from 'vitest';
import { loadRuntimeConfig } from './runtimeConfig';

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

it('reads the API URL, bypassing the HTTP cache', async () => {
  fetchMock.mockResolvedValue(Response.json({ apiUrl: 'http://api.test/graphql' }));
  await expect(loadRuntimeConfig()).resolves.toEqual({ apiUrl: 'http://api.test/graphql' });
  expect(fetchMock).toHaveBeenCalledWith(
    '/config.json',
    expect.objectContaining({ cache: 'no-store' })
  );
});

it('rejects an error status', async () => {
  fetchMock.mockResolvedValue(new Response(null, { status: 404 }));
  await expect(loadRuntimeConfig()).rejects.toThrow('/config.json answered 404');
});

it.each([[null], [{}], [{ apiUrl: 4000 }], [{ apiUrl: '' }]])('rejects %j', async (body) => {
  fetchMock.mockResolvedValue(Response.json(body));
  await expect(loadRuntimeConfig()).rejects.toThrow('/config.json has no apiUrl');
});
