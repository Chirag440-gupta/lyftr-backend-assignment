'use strict';

const db = require('./index.js');

function runSchema() {
  const query = `
    CREATE TABLE IF NOT EXISTS messages (
      message_id TEXT PRIMARY KEY,
      sender TEXT NOT NULL,
      receiver TEXT NOT NULL,
      ts TEXT NOT NULL,
      text TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `;

  db.run(query, (err) => {
    if (err) {
      console.error(' Failed to run Schema', err);
      process.exit(1);
    }
    console.log(' Database Schema completed');
  });
}

module.exports = runSchema;
