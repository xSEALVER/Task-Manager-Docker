const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise'); // version avec async/await

const app = express();
app.use(cors());
app.use(express.json());

// Pool = plusieurs connexions réutilisables vers MySQL
const db = mysql.createPool({
  host: process.env.DB_HOST,       // "db" (venu du docker-compose)
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

app.get('/tasks', async (req, res) => {
  const [rows] = await db.query('SELECT * FROM tasks ORDER BY id DESC');
  res.json(rows);
});

app.post('/tasks', async (req, res) => {
  let priority = 'normale';                 // valeur par défaut si le service IA ne répond pas
  try {
    const r = await fetch('http://ml:8000/predict', {  // "ml" = nom du service
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: req.body.title }),
    });
    priority = (await r.json()).priority;
  } catch (e) {
    console.error('Service IA indisponible', e.message);
  }
  const [result] = await db.query(
    'INSERT INTO tasks (title, priority) VALUES (?, ?)', [req.body.title, priority]
  );
  res.status(201).json({ id: result.insertId, title: req.body.title, done: false, priority });
});

app.put('/tasks/:id', async (req, res) => {
  const { title, done } = req.body;
  await db.query(
    'UPDATE tasks SET title = COALESCE(?, title), done = COALESCE(?, done) WHERE id = ?',
    [title ?? null, done ?? null, req.params.id] // COALESCE garde l'ancienne valeur si null
  );
  const [rows] = await db.query('SELECT * FROM tasks WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Tâche introuvable' });
  res.json(rows[0]);
});

app.delete('/tasks/:id', async (req, res) => {
  await db.query('DELETE FROM tasks WHERE id = ?', [req.params.id]);
  res.status(204).end();
});

app.listen(3000, () => console.log('API sur le port 3000'));