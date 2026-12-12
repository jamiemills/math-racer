import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { weekStartUtc } from './time.js';

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS scores (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    tables INTEGER NOT NULL,
    score INTEGER NOT NULL,
    distance INTEGER NOT NULL,
    coins INTEGER NOT NULL,
    correct INTEGER NOT NULL,
    jumps INTEGER NOT NULL,
    drift INTEGER NOT NULL,
    best_combo INTEGER NOT NULL,
    client_id TEXT NOT NULL,
    ip_hash TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
  CREATE INDEX IF NOT EXISTS idx_scores_top
    ON scores(score DESC, created_at ASC, id ASC);
  CREATE INDEX IF NOT EXISTS idx_scores_recent
    ON scores(created_at DESC, score DESC);
  CREATE INDEX IF NOT EXISTS idx_scores_client
    ON scores(client_id, created_at DESC);
  PRAGMA user_version = 1;
`;

const COLUMNS = `id, name, tables, score, distance, coins, correct, jumps, drift, best_combo, client_id, created_at`;

function mapRow(row) {
  return {
    id: Number(row.id),
    name: row.name,
    tables: Number(row.tables),
    score: Number(row.score),
    distance: Number(row.distance),
    coins: Number(row.coins),
    correct: Number(row.correct),
    jumps: Number(row.jumps),
    drift: Number(row.drift),
    bestCombo: Number(row.best_combo),
    createdAt: row.created_at
  };
}

export class ScoreStore {
  constructor(dbPath = ':memory:') {
    if (dbPath !== ':memory:') fs.mkdirSync(path.dirname(path.resolve(dbPath)), { recursive: true });
    this.db = new DatabaseSync(dbPath);
    this.db.exec('PRAGMA journal_mode = WAL');
    this.db.exec('PRAGMA busy_timeout = 5000');
    this.db.exec(SCHEMA);

    this.insertStmt = this.db.prepare(`
      INSERT INTO scores (name, tables, score, distance, coins, correct, jumps, drift, best_combo, client_id, ip_hash)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    this.byIdStmt = this.db.prepare(`SELECT ${COLUMNS} FROM scores WHERE id = ?`);
    this.topStmt = this.db.prepare(`
      SELECT ${COLUMNS} FROM scores
      ORDER BY score DESC, created_at ASC, id ASC
      LIMIT ?
    `);
    this.topSinceStmt = this.db.prepare(`
      SELECT ${COLUMNS} FROM scores
      WHERE created_at >= ?
      ORDER BY score DESC, created_at ASC, id ASC
      LIMIT ?
    `);
    this.recentForClientStmt = this.db.prepare(`
      SELECT ${COLUMNS} FROM scores
      WHERE client_id = ? AND created_at >= ?
      ORDER BY created_at DESC, id DESC
      LIMIT 1
    `);
    this.betterCountStmt = this.db.prepare(`
      SELECT COUNT(*) AS better FROM scores
      WHERE score > ?
         OR (score = ? AND created_at < ?)
         OR (score = ? AND created_at = ? AND id < ?)
    `);
    this.healthStmt = this.db.prepare('SELECT 1 AS ok');
  }

  rankOf(row) {
    const result = this.betterCountStmt.get(row.score, row.score, row.created_at, row.score, row.created_at, row.id);
    return Number(result.better) + 1;
  }

  add(value, ipHash = '') {
    const duplicateSince = new Date(Date.now() - 5000).toISOString();
    const recent = this.recentForClientStmt.get(value.clientId, duplicateSince);
    if (recent) {
      return { duplicate: true, entry: mapRow(recent), rank: this.rankOf(recent) };
    }

    const result = this.insertStmt.run(
      value.name,
      value.tables,
      value.score,
      value.distance,
      value.coins,
      value.correct,
      value.jumps,
      value.drift,
      value.bestCombo,
      value.clientId,
      ipHash
    );
    const row = this.byIdStmt.get(Number(result.lastInsertRowid));
    return { duplicate: false, entry: mapRow(row), rank: this.rankOf(row) };
  }

  top(period = 'all', limit = 20) {
    const rows =
      period === 'weekly'
        ? this.topSinceStmt.all(weekStartUtc().toISOString(), limit)
        : this.topStmt.all(limit);
    return rows.map((row, index) => ({ ...mapRow(row), rank: index + 1 }));
  }

  health() {
    return this.healthStmt.get()?.ok === 1;
  }

  close() {
    try {
      this.db.exec('PRAGMA wal_checkpoint(TRUNCATE)');
    } catch {
      void 0;
    }
    this.db.close();
  }
}
