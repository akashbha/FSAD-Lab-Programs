const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));

let books = [{ id: 1, title: 'JavaScript Basics', price: 350, quantity: 1 }];
let nextId = 2;

function valid(book) {
  return typeof book.title === 'string' && book.title.trim() &&
    Number.isFinite(book.price) && book.price >= 0 &&
    Number.isInteger(book.quantity) && book.quantity > 0;
}

app.get('/books', (req, res) => res.json(books));
app.post('/books', (req, res) => {
  if (!valid(req.body)) return res.status(400).json({ error: 'Enter valid book details' });
  const book = { id: nextId++, title: req.body.title.trim(), price: req.body.price, quantity: req.body.quantity };
  books.push(book);
  res.status(201).json(book);
});
app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (!valid(req.body)) return res.status(400).json({ error: 'Enter valid book details' });
  Object.assign(book, { title: req.body.title.trim(), price: req.body.price, quantity: req.body.quantity });
  res.json(book);
});
app.delete('/books/:id', (req, res) => {
  const index = books.findIndex(b => b.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Book not found' });
  books.splice(index, 1);
  res.json({ message: 'Deleted' });
});
app.listen(process.env.PORT || 3000, () => console.log('Book Cart: http://localhost:' + (process.env.PORT || 3000)));
