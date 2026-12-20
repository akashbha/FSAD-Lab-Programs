const express = require('express');
const app = express();
app.use(express.json());
let employees = [{"id": 1, "name": "Ravi", "department": "IT"}];
let nextId = 2;
const path = '/api/employees';

function valid(data) {
  return typeof data.name === 'string' && data.name.trim() && typeof data.department === 'string' && data.department.trim();
}
app.get(path, (req, res) => res.json(employees));
app.post(path, (req, res) => {
  if (!valid(req.body)) return res.status(400).json({ error: 'Invalid input' });
  const item = { id: nextId++, name: req.body.name.trim(), department: req.body.department.trim() };
  employees.push(item);
  res.status(201).json(item);
});
app.put(path + '/:id', (req, res) => {
  const item = employees.find(x => x.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  if (!valid(req.body)) return res.status(400).json({ error: 'Invalid input' });
  Object.assign(item, { name: req.body.name.trim(), department: req.body.department.trim() });
  res.json(item);
});
app.delete(path + '/:id', (req, res) => {
  const index = employees.findIndex(x => x.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  employees.splice(index, 1);
  res.json({ message: 'Deleted' });
});
app.listen(5000, () => console.log('API: http://localhost:5000' + path));
