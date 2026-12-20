import React, { useEffect, useState } from 'react';
const API = '/api/products';

export default function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [detail, setDetail] = useState('');
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  async function request(url, options) {
    const res = await fetch(url, options);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Request failed');
    return data;
  }
  async function load() {
    try { setItems(await request(API)); }
    catch (error) { setMessage('Cannot load data: ' + error.message); }
  }
  useEffect(() => { load(); }, []);

  function reset() { setName(''); setDetail(''); setEditId(null); }
  async function save(event) {
    event.preventDefault();
    const item = { name, quantity: Number(detail) };
    try {
      await request(editId === null ? API : API + '/' + editId, {
        method: editId === null ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
      setMessage(editId === null ? 'Product added' : 'Product updated');
      reset(); await load();
    } catch (error) { setMessage(error.message); }
  }
  function edit(item) {
    setEditId(item.id); setName(item.name); setDetail(String(item.quantity));
  }
  async function remove(id) {
    try {
      await request(API + '/' + id, { method: 'DELETE' });
      if (editId === id) reset();
      setMessage('Product deleted'); await load();
    } catch (error) { setMessage(error.message); }
  }
  return <main><h1>Inventory Management System</h1>
    <form onSubmit={save}>
      <label>Product name<input required value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Quantity<input type="number" min="0" step="1" required value={detail} onChange={e => setDetail(e.target.value)} /></label>
      <button>{editId === null ? 'Add Product' : 'Update Product'}</button>
      {editId !== null && <button type="button" className="secondary" onClick={reset}>Cancel</button>}
    </form>
    <p role="status">{message}</p>
    <table><thead><tr><th>Product name</th><th>Quantity</th><th>Actions</th></tr></thead>
    <tbody>{items.map(item => <tr key={item.id}><td>{item.name}</td><td>{item.quantity}</td>
      <td><button onClick={() => edit(item)}>Edit</button><button className="danger" onClick={() => remove(item.id)}>Delete</button></td>
    </tr>)}</tbody></table>
  </main>;
}
