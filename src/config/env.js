'use strict';

/**
 * Fail fast if required env vars are missing.
 * This file must be imported BEFORE app starts.
 */

const requiredEnvVars = [
  'PORT',
  'WEBHOOK_SECRET',
  'SQLITE_DB_PATH'
];

for (const key of requiredEnvVars) {
  if (!process.env[key]) {
    throw new Error(`ENV ERROR: ${key} is not set`);
  }
}

const config = {
  env: process.env.NODE_ENV || 'development',

  server: {
    port: Number(process.env.PORT),
  },

  webhook: {
    secret: process.env.WEBHOOK_SECRET,
  },

  db: {
    path: process.env.SQLITE_DB_PATH,
  },
};

module.exports = config;
