const LOOPBACK_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]'])
const HOST_OVERRIDE_PARAMETERS = new Set(['host', 'hostaddr', 'service'])

/** Demo account data must never be written to a remotely hosted database. */
export function assertLocalSeedTarget(databaseUrl: string, nodeEnv?: string): void {
  if (nodeEnv === 'production') {
    throw new Error('Refusing to seed in production. Use a LOCAL development database.')
  }

  let parsed: URL
  try {
    parsed = new URL(databaseUrl)
  } catch {
    throw new Error('Refusing to seed: DATABASE_URL must be a valid local PostgreSQL URL.')
  }

  if (
    !['postgres:', 'postgresql:'].includes(parsed.protocol) ||
    !LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase()) ||
    [...parsed.searchParams.keys()].some((key) => HOST_OVERRIDE_PARAMETERS.has(key.toLowerCase()))
  ) {
    throw new Error(
      'Refusing to seed: DATABASE_URL must address a LOCAL loopback PostgreSQL host without host overrides.'
    )
  }
}
