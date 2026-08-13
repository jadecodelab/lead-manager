import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = 4000;

const VALID_STATUSES = ['New', 'Contacted', 'Qualified', 'Not Interested'];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

// partial=true skips a field's checks when it's absent from the body (PATCH semantics)
function validateLeadInput(body, { partial = false } = {}) {
  const errors = [];

  for (const field of ['name', 'company']) {
    if (partial && body[field] === undefined) continue;
    if (!isNonEmptyString(body[field])) {
      errors.push(`${field} is required and must be a non-empty string`);
    }
  }

  if (!partial || body.email !== undefined) {
    if (!isNonEmptyString(body.email)) {
      errors.push('email is required and must be a non-empty string');
    } else if (!EMAIL_REGEX.test(body.email)) {
      errors.push('email must be a valid email address');
    }
  }

  if (body.status !== undefined && !VALID_STATUSES.includes(body.status)) {
    errors.push(`status must be one of: ${VALID_STATUSES.join(', ')}`);
  }

  return errors;
}

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.get('/api/leads', (req, res) => {
  const { status } = req.query;

  if (status !== undefined && !VALID_STATUSES.includes(status)) {
    return res
      .status(400)
      .json({ error: `status must be one of: ${VALID_STATUSES.join(', ')}` });
  }

  const rows = status
    ? db
        .prepare('SELECT * FROM leads WHERE status = ? ORDER BY created_at DESC')
        .all(status)
    : db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all();

  res.json(rows);
});

app.post('/api/leads', (req, res) => {
  const { name, company, email, status } = req.body;

  const errors = validateLeadInput(req.body, { partial: false });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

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

  const errors = validateLeadInput(req.body, { partial: true });
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join('; ') });
  }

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
