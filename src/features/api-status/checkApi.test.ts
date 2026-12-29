import { beforeEach, describe, expect, it, vi } from 'vitest';
import { checkApi } from './checkApi';

const API_URL = 'http://api.test/graphql';
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

describe('checkApi', () => {
  it('posts a token-free GraphQL query to the configured URL', async () => {
    fetchMock
      .mockResolvedValueOnce(Response.json({ apiUrl: API_URL }))
      .mockResolvedValueOnce(Response.json({ data: { __typename: 'Query' } }));

    await expect(checkApi()).resolves.toBe(true);

    const [url, init] = fetchMock.mock.calls[1] ?? [];
    expect(url).toBe(API_URL);
    expect(init).toMatchObject({ method: 'POST', body: '{"query":"{ __typename }"}' });
    const headers = new Headers(init?.headers);
    expect(headers.get('content-type')).toBe('application/json');
    expect(headers.has('authorization')).toBe(false);
  });

  it.each([
    ['an error status', () => Response.json({ data: { __typename: 'Query' } }, { status: 500 })],
    ['a non-GraphQL answer', () => Response.json({ hello: 'world' })],
    ['an empty data field', () => Response.json({ data: null })],
    ['a null body', () => Response.json(null)],
    ['HTML', () => new Response('<!doctype html>')],
  ])('is false when the API answers with %s', async (_name, answer) => {
    fetchMock
      .mockResolvedValueOnce(Response.json({ apiUrl: API_URL }))
      .mockResolvedValueOnce(answer());
    await expect(checkApi()).resolves.toBe(false);
  });

  it('is false when the API cannot be reached', async () => {
    fetchMock
      .mockResolvedValueOnce(Response.json({ apiUrl: API_URL }))
      .mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await expect(checkApi()).resolves.toBe(false);
  });

  it.each([
    ['the runtime config', []],
    ['the API', [Response.json({ apiUrl: API_URL })]],
  ])('gives up after 5 seconds when %s never answers', async (_name, answers) => {
    const timeout = new AbortController();
    const timeoutSpy = vi.spyOn(AbortSignal, 'timeout').mockReturnValue(timeout.signal);
    for (const answer of answers) fetchMock.mockResolvedValueOnce(answer);
    // Like a real request that gets no answer: it only ends when its own signal aborts.
    fetchMock.mockImplementationOnce(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener('abort', () => reject(new Error('Timed out')));
        })
    );

    const result = checkApi();
    await vi.waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(answers.length + 1));
    timeout.abort();

    await expect(result).resolves.toBe(false);
    expect(timeoutSpy).toHaveBeenCalledWith(5000);
  });

  it('is false when the runtime config cannot be read, as when offline', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await expect(checkApi()).resolves.toBe(false);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
