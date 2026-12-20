import React, { useEffect, useState } from 'react';
const API = '/api/employees';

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
    const item = { name, department: detail };
    try {
      await request(editId === null ? API : API + '/' + editId, {
        method: editId === null ? 'POST' : 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item)
      });
      setMessage(editId === null ? 'Employee added' : 'Employee updated');
      reset(); await load();
    } catch (error) { setMessage(error.message); }
  }
  function edit(item) {
    setEditId(item.id); setName(item.name); setDetail(String(item.department));
  }
  async function remove(id) {
    try {
      await request(API + '/' + id, { method: 'DELETE' });
      if (editId === id) reset();
      setMessage('Employee deleted'); await load();
    } catch (error) { setMessage(error.message); }
  }
  return <main><h1>Employee Management System</h1>
    <form onSubmit={save}>
      <label>Employee name<input required value={name} onChange={e => setName(e.target.value)} /></label>
      <label>Department<input  required value={detail} onChange={e => setDetail(e.target.value)} /></label>
      <button>{editId === null ? 'Add Employee' : 'Update Employee'}</button>
      {editId !== null && <button type="button" className="secondary" onClick={reset}>Cancel</button>}
    </form>
    <p role="status">{message}</p>
    <table><thead><tr><th>Employee name</th><th>Department</th><th>Actions</th></tr></thead>
    <tbody>{items.map(item => <tr key={item.id}><td>{item.name}</td><td>{item.department}</td>
      <td><button onClick={() => edit(item)}>Edit</button><button className="danger" onClick={() => remove(item.id)}>Delete</button></td>
    </tr>)}</tbody></table>
  </main>;
}
