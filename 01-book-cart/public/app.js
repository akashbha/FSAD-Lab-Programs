const form = document.getElementById('bookForm');
const title = document.getElementById('title');
const author = document.getElementById('author');
const price = document.getElementById('price');
const quantity = document.getElementById('quantity');
const rows = document.getElementById('rows');
const message = document.getElementById('message');
const save = document.getElementById('save');
const cancel = document.getElementById('cancel');
let editId = null;

async function request(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error);
  return data;
}
function reset() {
  editId = null;
  form.reset();
  save.textContent = 'Add Book';
  cancel.hidden = true;
}
async function load() {
  const books = await request('/books');
  rows.replaceChildren();
  books.forEach(book => {
    const row = rows.insertRow();
    [book.id, book.title, book.author, book.price.toFixed(2), book.quantity].forEach(value => {
      row.insertCell().textContent = value;
    });
    const actions = row.insertCell();
    const edit = document.createElement('button');
    edit.textContent = 'Edit';
    edit.onclick = () => {
      editId = book.id;
      title.value = book.title;
      author.value = book.author;
      price.value = book.price;
      quantity.value = book.quantity;
      save.textContent = 'Update Book';
      cancel.hidden = false;
    };
    const del = document.createElement('button');
    del.textContent = 'Delete';
    del.className = 'danger';
    del.onclick = async () => {
      try {
        await request('/books/' + book.id, { method: 'DELETE' });
        if (editId === book.id) reset();
        await load();
        message.textContent = 'Book deleted';
      } catch (error) { message.textContent = error.message; }
    };
    actions.append(edit, del);
  });
  document.getElementById('total').textContent =
    'Total: ' + books.reduce((sum, b) => sum + b.price * b.quantity, 0).toFixed(2);
}
cancel.onclick = reset;
form.onsubmit = async event => {
  event.preventDefault();
  const book = { title: title.value, author: author.value, price: Number(price.value), quantity: Number(quantity.value) };
  try {
    await request(editId === null ? '/books' : '/books/' + editId, {
      method: editId === null ? 'POST' : 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book)
    });
    message.textContent = editId === null ? 'Book added' : 'Book updated';
    reset();
    await load();
  } catch (error) { message.textContent = error.message; }
};
load().catch(error => { message.textContent = error.message; });
