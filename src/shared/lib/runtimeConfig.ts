export interface RuntimeConfig {
  apiUrl: string;
}

function isRuntimeConfig(value: unknown): value is RuntimeConfig {
  return (
    typeof value === 'object' &&
    value !== null &&
    'apiUrl' in value &&
    typeof value.apiUrl === 'string' &&
    value.apiUrl !== ''
  );
}

/**
 * Reads /config.json, which the web container writes from API_URL when it starts. It is fetched
 * every time and never cached, so a new API URL needs no new build.
 */
export async function loadRuntimeConfig(signal?: AbortSignal): Promise<RuntimeConfig> {
  const response = await fetch('/config.json', { cache: 'no-store', signal });
  if (!response.ok) throw new Error(`/config.json answered ${response.status}`);
  const config: unknown = await response.json();
  if (!isRuntimeConfig(config)) throw new Error('/config.json has no apiUrl');
  return config;
}
