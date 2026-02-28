const sqlite3 = require("sqlite3").verbose();
const path = require("path");

// путь к базе
const dbPath = path.join(__dirname, "database.db");

// подключение (если файла нет — он создастся)
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error("Ошибка подключения к БД:", err.message);
    } else {
        console.log("Connected to SQLite database.");

        // создаём таблицу пользователей
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL
            )
        `);
    }
});

module.exports = db;