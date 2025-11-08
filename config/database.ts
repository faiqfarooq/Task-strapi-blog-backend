import path from 'path';
import type { StrapiEnv } from './types';

type SupportedClient = 'mysql' | 'postgres' | 'sqlite';

export default ({ env }: { env: StrapiEnv }) => {
  // Default to postgres when PG* envs are provided, otherwise sqlite for local dev
  const detectedClient = env('DATABASE_CLIENT', env('PGHOST') ? 'postgres' : 'sqlite') ?? 'sqlite';
  const client = (['mysql', 'postgres', 'sqlite'].includes(detectedClient)
    ? detectedClient
    : 'sqlite') as SupportedClient;

  const sslMode = env('PGSSLMODE');

  const connections = {
    mysql: {
      connection: {
        host: env('DATABASE_HOST', 'localhost') ?? 'localhost',
        port: env.int('DATABASE_PORT', 3306),
        database: env('DATABASE_NAME', 'strapi') ?? 'strapi',
        user: env('DATABASE_USERNAME', 'strapi') ?? 'strapi',
        password: env('DATABASE_PASSWORD', 'strapi') ?? 'strapi',
        ssl: env.bool('DATABASE_SSL', false) && {
          key: env('DATABASE_SSL_KEY', undefined),
          cert: env('DATABASE_SSL_CERT', undefined),
          ca: env('DATABASE_SSL_CA', undefined),
          capath: env('DATABASE_SSL_CAPATH', undefined),
          cipher: env('DATABASE_SSL_CIPHER', undefined),
          rejectUnauthorized: env.bool('DATABASE_SSL_REJECT_UNAUTHORIZED', true),
        },
      },
      pool: { min: env.int('DATABASE_POOL_MIN', 2), max: env.int('DATABASE_POOL_MAX', 10) },
    },
    postgres: {
      connection: {
        // Prefer Supabase-style PG* envs; fall back to DATABASE_* or DATABASE_URL
        connectionString: env('DATABASE_URL', undefined),
        host: env('PGHOST', env('DATABASE_HOST', 'localhost')) ?? 'localhost',
        port: env.int('PGPORT', env.int('DATABASE_PORT', 5432)),
        database: env('PGDATABASE', env('DATABASE_NAME', 'strapi')) ?? 'strapi',
        user: env('PGUSER', env('DATABASE_USERNAME', 'strapi')) ?? 'strapi',
        password: env('PGPASSWORD', env('DATABASE_PASSWORD', 'strapi')),
        ssl:
          sslMode && sslMode.toLowerCase() === 'require'
            ? { rejectUnauthorized: false }
            : (env.bool('DATABASE_SSL', false) && {
                key: env('DATABASE_SSL_KEY', undefined),
                cert: env('DATABASE_SSL_CERT', undefined),
                ca: env('DATABASE_SSL_CA', undefined),
                capath: env('DATABASE_SSL_CAPATH', undefined),
                cipher: env('DATABASE_SSL_CIPHER', undefined),
                rejectUnauthorized: env.bool('DATABASE_SSL_REJECT_UNAUTHORIZED', true),
              }),
        schema: env('DATABASE_SCHEMA', 'public') ?? 'public',
      },
      pool: { min: env.int('DATABASE_POOL_MIN', 2), max: env.int('DATABASE_POOL_MAX', 10) },
    },
    sqlite: {
      connection: {
        filename: path.join(
          __dirname,
          '..',
          '..',
          env('DATABASE_FILENAME', '.tmp/data.db') ?? '.tmp/data.db',
        ),
      },
      useNullAsDefault: true,
    },
  } as const;

  return {
    connection: {
      client,
      ...connections[client],
      acquireConnectionTimeout: env.int('DATABASE_CONNECTION_TIMEOUT', 60000),
    },
  };
};
