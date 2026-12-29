import { loadRuntimeConfig } from '@/shared/lib/runtimeConfig';

const TIMEOUT_MS = 5000;

function isTypenameResult(value: unknown): value is { data: { __typename: string } } {
  if (typeof value !== 'object' || value === null || !('data' in value)) return false;
  const { data } = value;
  return typeof data === 'object' && data !== null && '__typename' in data;
}

/** Whether the GraphQL API answers the smallest possible query. It needs no sign-in. */
export async function checkApi(): Promise<boolean> {
  const signal = AbortSignal.timeout(TIMEOUT_MS);
  try {
    const { apiUrl } = await loadRuntimeConfig(signal);
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: '{ __typename }' }),
      signal,
    });
    return response.ok && isTypenameResult(await response.json());
  } catch {
    return false;
  }
}
