import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/employees';
const emptyForm = { firstName: '', lastName: '', email: '' };

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  // READ
  async function loadEmployees() {
    try {
      const response = await axios.get(API);
      setEmployees(response.data);
    } catch {
      setMessage('Cannot connect to the employee API.');
    }
  }
  useEffect(() => { loadEmployees(); }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }
  function resetForm() {
    setForm(emptyForm);
    setEditId(null);
  }

  // CREATE or UPDATE
  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim()) {
      setMessage('Enter a first and last name.');
      return;
    }
    try {
      if (editId === null) {
        await axios.post(API, form);
        setMessage('Employee added');
      } else {
        await axios.put(API + '/' + editId, form);
        setMessage('Employee updated');
      }
      resetForm();
      await loadEmployees();
    } catch {
      setMessage('Could not save employee.');
    }
  }

  function editEmployee(employee) {
    setEditId(employee.id);
    setForm({ firstName: employee.firstName, lastName: employee.lastName, email: employee.email });
  }

  // DELETE
  async function deleteEmployee(id) {
    try {
      await axios.delete(API + '/' + id);
      if (editId === id) resetForm();
      setMessage('Employee deleted');
      await loadEmployees();
    } catch {
      setMessage('Could not delete employee.');
    }
  }

  return <main><h1>Employee Management System</h1>
    <form onSubmit={handleSubmit}>
      <label>First Name<input name="firstName" value={form.firstName} onChange={handleChange} required /></label>
      <label>Last Name<input name="lastName" value={form.lastName} onChange={handleChange} required /></label>
      <label>Email<input type="email" name="email" value={form.email} onChange={handleChange} required /></label>
      <button>{editId === null ? 'Add Employee' : 'Update Employee'}</button>
      {editId !== null && <button type="button" className="secondary" onClick={resetForm}>Cancel</button>}
    </form>
    <p role="status">{message}</p>
    <table>
      <thead><tr><th>ID</th><th>First Name</th><th>Last Name</th><th>Email</th><th>Actions</th></tr></thead>
      <tbody>{employees.map(employee => <tr key={employee.id}>
        <td>{employee.id}</td><td>{employee.firstName}</td><td>{employee.lastName}</td><td>{employee.email}</td>
        <td><button onClick={() => editEmployee(employee)}>Edit</button><button className="danger" onClick={() => deleteEmployee(employee.id)}>Delete</button></td>
      </tr>)}</tbody>
    </table>
  </main>;
}
