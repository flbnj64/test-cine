import init from './vendor/sqlite3.mjs';

const ready = (async () => {
  const sqlite3 = await init();
  const pool = await sqlite3.installOpfsSAHPoolVfs({ name: 'test-cinema' });
  const db = new pool.OpfsSAHPoolDb('/test.db');
  db.exec('CREATE TABLE IF NOT EXISTS visit (id INTEGER PRIMARY KEY, at TEXT)');
  return db;
})();

onmessage = async ({ data }) => {
  try {
    const db = await ready;
    if (data === 'add') db.exec("INSERT INTO visit (at) VALUES (datetime('now','localtime'))");
    postMessage({ rows: db.exec('SELECT id, at FROM visit', { returnValue: 'resultRows' }) });
  } catch (error) {
    postMessage({ error: String(error.message || error) });
  }
};
