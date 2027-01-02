import { assertLocalSeedTarget } from './local-seed-target'

describe('local demo database seed guard', () => {
  it.each([
    'postgresql://demo@localhost:5433/pettography',
    'postgres://demo@127.0.0.1:5432/pettography',
    'postgresql://demo@[::1]:5432/pettography?sslmode=disable',
  ])('permits a documented loopback database: %s', (url) => {
    expect(() => assertLocalSeedTarget(url, 'development')).not.toThrow()
  })

  it.each([
    'postgresql://demo@db.example.test:5432/pettography',
    'postgresql://demo@production.neon.tech/pettography',
    'postgresql://demo@localhost.example.test/pettography',
    'postgresql://localhost@db.example.test/pettography',
    'postgresql://demo@localhost/pettography?host=db.example.test',
    'postgresql://demo@localhost/pettography?%68ost=db.example.test',
    'postgresql://demo@localhost/pettography?hostaddr=203.0.113.2',
    'postgresql://demo@localhost/pettography?service=remote',
    'postgresql:///pettography',
    'https://localhost/pettography',
    'not-a-url',
  ])('rejects a remote, overridden, or invalid target: %s', (url) => {
    expect(() => assertLocalSeedTarget(url, 'development')).toThrow('Refusing to seed')
  })

  it('also rejects production mode when the URL is loopback', () => {
    expect(() =>
      assertLocalSeedTarget('postgresql://demo@127.0.0.1/pettography', 'production')
    ).toThrow('Refusing to seed')
  })
})
