import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:8000';

export function Display_Inventory({ inventory, setInventory }) {
  const [error, setError] = useState('');
  // Fetch once when this component is mounted, not on every render.
  useEffect(() => {
    axios.get(API).then(response => setInventory(response.data))
      .catch(() => setError('Cannot connect to the inventory server.'));
  }, [setInventory]);

  return <>
    <h1>Inventory Management</h1>
    {error && <p className="error">{error}</p>}
    <table>
      <thead><tr><th>ID</th><th>Product Name</th><th>Quantity</th><th>Price</th></tr></thead>
      <tbody>{inventory.map(item => <tr key={item.id}>
        <td>{item.id}</td><td>{item.prodname}</td><td>{item.qty}</td><td>{item.price}</td>
      </tr>)}</tbody>
    </table>
  </>;
}

export function AddInventory({ setInventory }) {
  const [form, setForm] = useState({ id: '', prodname: '', qty: '', price: '' });
  const [message, setMessage] = useState('');

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submitEvent(event) {
    event.preventDefault();
    try {
      await axios.post(API + '/add', form);
      const response = await axios.get(API);
      setInventory(response.data);
      setForm({ id: '', prodname: '', qty: '', price: '' });
      setMessage('Product added');
    } catch (error) {
      setMessage(error.response?.data?.error || 'Cannot add product.');
    }
  }

  return <>
    <h2>Add Inventory</h2>
    <form onSubmit={submitEvent}>
      <label>ID<input type="number" name="id" min="1" step="1" required value={form.id} onChange={handleChange} /></label>
      <label>Product Name<input name="prodname" required value={form.prodname} onChange={handleChange} /></label>
      <label>Quantity<input type="number" name="qty" min="0" step="1" required value={form.qty} onChange={handleChange} /></label>
      <label>Price<input type="number" name="price" min="0" step="0.01" required value={form.price} onChange={handleChange} /></label>
      <button>Submit</button>
    </form>
    <p role="status">{message}</p>
  </>;
}
