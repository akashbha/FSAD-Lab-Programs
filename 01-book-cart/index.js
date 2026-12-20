const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory book collection from the RVCE lab manual.
let books = [
  { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', price: 25.00, quantity: 10 },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', price: 15.50, quantity: 5 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 10.00, quantity: 7 }
];
let nextId = 4;

function valid(book) {
  return typeof book.title === 'string' && book.title.trim() &&
    typeof book.author === 'string' && book.author.trim() &&
    Number.isFinite(book.price) && book.price >= 0 &&
    Number.isInteger(book.quantity) && book.quantity > 0;
}

function details(book) {
  return { title: book.title.trim(), author: book.author.trim(),
    price: book.price, quantity: book.quantity };
}

// READ all books
app.get('/books', (req, res) => {
  res.status(200).json(books);
});

// READ one book by ID
app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.status(200).json(book);
});

// CREATE a new book
app.post('/books', (req, res) => {
  const data = req.body || {};
  if (!valid(data)) return res.status(400).json({ error: 'Enter valid book details' });
  const newBook = { id: nextId++, ...details(data) };
  books.push(newBook);
  res.status(201).json(newBook);
});

// UPDATE an entire book's editable details
app.put('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  const data = req.body || {};
  if (!valid(data)) return res.status(400).json({ error: 'Enter valid book details' });
  Object.assign(book, details(data));
  res.status(200).json(book);
});

// PATCH selected fields (partial update)
app.patch('/books/:id', (req, res) => {
  const book = books.find(b => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: 'Book not found' });
  const data = { ...book, ...(req.body || {}) };
  if (!valid(data)) return res.status(400).json({ error: 'Enter valid book details' });
  Object.assign(book, details(data));
  res.status(200).json(book);
});

// DELETE a book
app.delete('/books/:id', (req, res) => {
  const initialLength = books.length;
  books = books.filter(book => book.id !== Number(req.params.id));
  if (books.length === initialLength) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.status(200).json({ message: 'Book deleted successfully' });
});

app.listen(process.env.PORT || port, () => {
  console.log('Server is running on http://localhost:' + (process.env.PORT || port));
});
