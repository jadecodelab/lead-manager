import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/api/leads', (req, res) => {
  const { status } = req.query;

  const rows = status
    ? db
        .prepare('SELECT * FROM leads WHERE status = ? ORDER BY created_at DESC')
        .all(status)
    : db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();

  res.json(rows);
});

app.post('/api/leads', (req, res) => {
  const { name, company, email, status } = req.body;

  const result = db
    .prepare(
      'INSERT INTO leads (name, company, email, status) VALUES (?, ?, ?, ?)'
    )
    .run(name, company, email, status || 'New');

  const lead = db
    .prepare('SELECT * FROM leads WHERE id = ?')
    .get(result.lastInsertRowid);

  res.status(201).json(lead);
});

app.patch('/api/leads/:id', (req, res) => {
  const { id } = req.params;

  const existing = db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).end();
  }

  const fields = ['name', 'company', 'email', 'status'].filter(
    (field) => req.body[field] !== undefined
  );

  if (fields.length > 0) {
    const setClause = fields.map((field) => `${field} = ?`).join(', ');
    const values = fields.map((field) => req.body[field]);
    db.prepare(`UPDATE leads SET ${setClause} WHERE id = ?`).run(
      ...values,
      id
    );
  }

  const lead = db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  res.json(lead);
});

app.delete('/api/leads/:id', (req, res) => {
  const { id } = req.params;

  const existing = db.prepare('SELECT * FROM leads WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).end();
  }

  db.prepare('DELETE FROM leads WHERE id = ?').run(id);
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Lead Manager API running at http://localhost:${PORT}`);
});
