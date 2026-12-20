const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const inventory = [
  { id: 1, prodname: 'prod1', qty: 12, price: 12 },
  { id: 2, prodname: 'prod2', qty: 1, price: 13 },
  { id: 3, prodname: 'prod3', qty: 10, price: 14 },
  { id: 4, prodname: 'prod4', qty: 19, price: 16 }
];

// GET: read the entire inventory.
app.get('/', (req, res) => {
  res.json(inventory);
});

// POST: add an inventory record, then return the updated list.
app.post('/add', (req, res) => {
  const { id, prodname, qty, price } = req.body;
  const product = { id: Number(id), prodname: String(prodname || '').trim(),
    qty: Number(qty), price: Number(price) };
  if (!Number.isInteger(product.id) || product.id <= 0 || !product.prodname ||
      !Number.isInteger(product.qty) || product.qty < 0 ||
      !Number.isFinite(product.price) || product.price < 0 ||
      [id, qty, price].some(value => value === '' || value == null)) {
    return res.status(400).json({ error: 'Enter a valid ID, product name, quantity and price.' });
  }
  if (inventory.some(item => item.id === product.id)) {
    return res.status(409).json({ error: 'Product ID already exists.' });
  }
  inventory.push(product);
  res.json(inventory);
});

app.listen(8000, () => {
  console.log('express is working at http://localhost:8000');
});
