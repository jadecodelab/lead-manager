import express from 'express';
import cors from 'cors';
import './db.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`Lead Manager API running at http://localhost:${PORT}`);
});
