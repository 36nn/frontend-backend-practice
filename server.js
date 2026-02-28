const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const swaggerUi = require("swagger-ui-express");
const swaggerJsdoc = require("swagger-jsdoc");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

/* =========================
   SQLITE DATABASE
========================= */

// путь к базе
const dbPath = path.join(__dirname, "database.db");

// подключение (создаст файл автоматически)
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(err.message);
  } else {
    console.log("Connected to SQLite database.");

    db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL
      )
    `);
  }
});

/* =========================
   API
========================= */

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Получить всех пользователей
 */
app.get("/users", (req, res) => {
  db.all("SELECT * FROM users", [], (err, rows) => {
    if (err) {
      return res.status(500).json(err.message);
    }
    res.json(rows);
  });
});

/**
 * @swagger
 * /users:
 *   post:
 *     summary: Добавить пользователя
 */
app.post("/users", (req, res) => {
  const { name } = req.body;

  db.run(
    "INSERT INTO users(name) VALUES(?)",
    [name],
    function (err) {
      if (err) {
        return res.status(500).json(err.message);
      }

      res.json({
        id: this.lastID,
        name
      });
    }
  );
});

/* =========================
   SWAGGER
========================= */

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Users API",
      version: "1.0.0",
    },
  },
  apis: ["./server.js"],
};

const specs = swaggerJsdoc(options);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));

/* =========================
   START SERVER
========================= */

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});