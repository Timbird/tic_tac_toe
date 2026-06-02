import initSqlJs, { Database } from 'sql.js'
import fs from 'fs'
import path from 'path'

const DB_PATH = path.join(__dirname, '../../tictactoe.db')
let _db: Database | null = null

export async function getDb(): Promise<Database> {
  if (_db) return _db
  const SQL = await initSqlJs()
  _db = fs.existsSync(DB_PATH)
    ? new SQL.Database(fs.readFileSync(DB_PATH))
    : new SQL.Database()
  _db.run(`
    CREATE TABLE IF NOT EXISTS games (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      board_size INTEGER NOT NULL,
      winner     TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS moves (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      game_id     INTEGER NOT NULL REFERENCES games(id),
      symbol      TEXT    NOT NULL,
      row         INTEGER NOT NULL,
      col         INTEGER NOT NULL,
      move_number INTEGER NOT NULL,
      created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)
  persist(_db)
  return _db
}

export function persist(db: Database): void {
  fs.writeFileSync(DB_PATH, Buffer.from(db.export()))
}
