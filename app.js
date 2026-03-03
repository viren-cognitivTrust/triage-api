const express = require('express');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

const API_KEY = 'sk_test_super_secret_key_123';

app.use(express.json());

app.get('/search', (req, res) => {
  const q = req.query.q || '';
  const sql = `SELECT * FROM users WHERE name = '${q}'`;
  res.json({ query: sql, apiKey: API_KEY });
});

app.post('/run', (req, res) => {
  const cmd = req.body.cmd;
  exec(cmd, (error, stdout, stderr) => {
    if (error) {
      return res.status(500).json({ error: stderr || error.message });
    }
    res.json({ output: stdout });
  });
});

app.get('/file', (req, res) => {
  const filePath = path.join(__dirname, 'data', req.query.name || 'sample.txt');
  const content = fs.readFileSync(filePath, 'utf8');
  res.type('text/plain').send(content);
});

app.get('/redirect', (req, res) => {
  const next = req.query.next || '/';
  res.redirect(next);
});

app.listen(PORT, () => {
  console.log(`Vulnerable demo app listening on port ${PORT}`);
});