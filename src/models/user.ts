/**
 * @module UserModel
 * @description 사용자 데이터 모델 (SQLite)
 */

import Database from 'better-sqlite3';
import path from 'path';

export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

const DB_PATH = path.join(__dirname, '..', '..', 'database.sqlite');

/**
 * 데이터베이스 연결을 반환한다
 * @returns SQLite 데이터베이스 인스턴스
 */
function getDb(): Database.Database {
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  return db;
}

/**
 * users 테이블을 초기화한다
 */
function initTable(): void {
  const db = getDb();
  try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        created_at TEXT DEFAULT (datetime('now'))
      )
    `);
  } finally {
    db.close();
  }
}

/**
 * 모든 사용자를 조회한다
 * @returns 사용자 목록
 */
function findAll(): User[] {
  const db = getDb();
  try {
    return db.prepare('SELECT id, name, email, created_at FROM users').all() as User[];
  } finally {
    db.close();
  }
}

/**
 * ID로 사용자를 조회한다
 * @param id - 사용자 ID
 * @returns 사용자 정보
 */
function findById(id: number): User | undefined {
  const db = getDb();
  try {
    return db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(id) as User | undefined;
  } finally {
    db.close();
  }
}

export { initTable, findAll, findById };
