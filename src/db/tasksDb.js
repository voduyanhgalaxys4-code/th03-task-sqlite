import * as SQLite from 'expo-sqlite';

let db;

export async function initDb() {
  db = await SQLite.openDatabaseAsync('tasks.db');
  await db.execAsync(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    completed INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`);
}

export const loadTasks = () => db.getAllAsync('SELECT * FROM tasks ORDER BY id DESC');
export const insertTask = (title) => db.runAsync('INSERT INTO tasks (title) VALUES (?)', [title]);
export const updateTask = (id, title, completed) =>
  db.runAsync('UPDATE tasks SET title = ?, completed = ? WHERE id = ?', [title, completed, id]);
export const deleteTask = (id) => db.runAsync('DELETE FROM tasks WHERE id = ?', [id]);