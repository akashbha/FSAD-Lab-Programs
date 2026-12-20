const express = require('express');
const path = require('path');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Escape input before inserting it into HTML.
function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}
function display(data, method, res) {
  const { name, branch, semester } = data || {};
  if (![name, branch, semester].every(value => typeof value === 'string' && value.trim())) return res.status(400).send('All fields are required.');
  res.send(`<!doctype html><html><head><meta charset="UTF-8"><title>Student Information</title><link rel="stylesheet" href="/style.css"></head><body><main>
    <h1>Student Information (${method})</h1>
    <p>Name: <b>${escapeHTML(name)}</b></p>
    <p>Branch: <u>${escapeHTML(branch)}</u></p>
    <p>Semester: ${escapeHTML(semester)}</p>
    <a href="/">Go back</a></main></body></html>`);
}
app.get('/submit-get', (req, res) => display(req.query, 'GET', res));
app.post('/submit-post', (req, res) => display(req.body, 'POST', res));
app.listen(process.env.PORT || 3000, () => console.log('Student Information: http://localhost:' + (process.env.PORT || 3000)));
