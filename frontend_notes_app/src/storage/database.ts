import * as SQLite from 'expo-sqlite';
import { DBFolderRow, DBNoteRow, Folder, Note, mapFolderFromRow, mapNoteFromRow } from '../types';

let db: SQLite.SQLiteDatabase | null = null;

const getDB = () => {
  if (!db) {
    db = SQLite.openDatabaseSync('notes.db');
  }
  return db!;
};

// PUBLIC_INTERFACE
export async function initDatabase() {
  const database = getDB();
  // Create tables if not exist
  database.execSync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS folders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      folder_id INTEGER,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL,
      FOREIGN KEY(folder_id) REFERENCES folders(id) ON DELETE SET NULL
    );
    CREATE INDEX IF NOT EXISTS idx_notes_folder_id ON notes(folder_id);
    CREATE INDEX IF NOT EXISTS idx_notes_title ON notes(title);
  `);
}

// PUBLIC_INTERFACE
export async function getFolders(): Promise<Folder[]> {
  const rows = getDB().getAllSync<DBFolderRow>('SELECT * FROM folders ORDER BY name ASC');
  return rows.map(mapFolderFromRow);
}

// PUBLIC_INTERFACE
export async function createFolder(name: string): Promise<Folder> {
  const ts = Date.now();
  const res = getDB().runSync(
    'INSERT INTO folders (name, created_at, updated_at) VALUES (?, ?, ?)',
    name,
    ts,
    ts
  );
  const row = getDB().getFirstSync<DBFolderRow>('SELECT * FROM folders WHERE id = ?', res.lastInsertRowId);
  if (!row) throw new Error('Failed to create folder');
  return mapFolderFromRow(row);
}

// PUBLIC_INTERFACE
export async function renameFolder(id: number, name: string): Promise<void> {
  const ts = Date.now();
  getDB().runSync('UPDATE folders SET name = ?, updated_at = ? WHERE id = ?', name, ts, id);
}

// PUBLIC_INTERFACE
export async function deleteFolder(id: number): Promise<void> {
  // Set notes in this folder to null folder
  getDB().runSync('UPDATE notes SET folder_id = NULL WHERE folder_id = ?', id);
  getDB().runSync('DELETE FROM folders WHERE id = ?', id);
}

// PUBLIC_INTERFACE
export async function getNotes(folderId?: number | null, search?: string): Promise<Note[]> {
  const params: (number | string | null)[] = [];
  let query = 'SELECT * FROM notes';
  const clauses: string[] = [];

  if (folderId !== undefined && folderId !== null) {
    clauses.push('folder_id = ?');
    params.push(folderId);
  } else if (folderId === null) {
    clauses.push('folder_id IS NULL');
  }

  if (search && search.trim().length > 0) {
    clauses.push('(title LIKE ? OR content LIKE ?)');
    const q = `%${search.trim()}%`;
    params.push(q, q);
  }

  if (clauses.length > 0) {
    query += ' WHERE ' + clauses.join(' AND ');
  }
  query += ' ORDER BY updated_at DESC';

  const rows = getDB().getAllSync<DBNoteRow>(query, ...params);
  return rows.map(mapNoteFromRow);
}

// PUBLIC_INTERFACE
export async function createNote(data: { title: string; content: string; folderId?: number | null }): Promise<Note> {
  const ts = Date.now();
  const res = getDB().runSync(
    'INSERT INTO notes (title, content, folder_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
    data.title,
    data.content,
    data.folderId ?? null,
    ts,
    ts
  );
  const row = getDB().getFirstSync<DBNoteRow>('SELECT * FROM notes WHERE id = ?', res.lastInsertRowId);
  if (!row) throw new Error('Failed to create note');
  return mapNoteFromRow(row);
}

// PUBLIC_INTERFACE
export async function updateNote(id: number, data: Partial<{ title: string; content: string; folderId: number | null }>): Promise<void> {
  const existing = getDB().getFirstSync<DBNoteRow>('SELECT * FROM notes WHERE id = ?', id);
  if (!existing) throw new Error('Note not found');
  const title = data.title ?? existing.title;
  const content = data.content ?? existing.content;
  const folderId = data.folderId !== undefined ? data.folderId : existing.folder_id;
  const ts = Date.now();
  getDB().runSync(
    'UPDATE notes SET title = ?, content = ?, folder_id = ?, updated_at = ? WHERE id = ?',
    title,
    content,
    folderId,
    ts,
    id
  );
}

// PUBLIC_INTERFACE
export async function deleteNote(id: number): Promise<void> {
  getDB().runSync('DELETE FROM notes WHERE id = ?', id);
}
