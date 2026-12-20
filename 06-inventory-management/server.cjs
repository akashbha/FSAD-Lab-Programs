const express = require('express');
const app = express();
app.use(express.json());
let products = [{"id": 1, "name": "Keyboard", "quantity": 10}];
let nextId = 2;
const path = '/api/products';

function valid(data) {
  return typeof data.name === 'string' && data.name.trim() && Number.isInteger(data.quantity) && data.quantity >= 0;
}
app.get(path, (req, res) => res.json(products));
app.post(path, (req, res) => {
  if (!valid(req.body)) return res.status(400).json({ error: 'Invalid input' });
  const item = { id: nextId++, name: req.body.name.trim(), quantity: req.body.quantity };
  products.push(item);
  res.status(201).json(item);
});
app.put(path + '/:id', (req, res) => {
  const item = products.find(x => x.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  if (!valid(req.body)) return res.status(400).json({ error: 'Invalid input' });
  Object.assign(item, { name: req.body.name.trim(), quantity: req.body.quantity });
  res.json(item);
});
app.delete(path + '/:id', (req, res) => {
  const index = products.findIndex(x => x.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Not found' });
  products.splice(index, 1);
  res.json({ message: 'Deleted' });
});
app.listen(5000, () => console.log('API: http://localhost:5000' + path));
