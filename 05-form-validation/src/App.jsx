import React, { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  function validate(event) {
    event.preventDefault();
    const next = {};
    const nameRegex = /^[A-Za-z]+(?:[ .'-][A-Za-z]+)*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)\S{8,}$/;

    if (!nameRegex.test(name.trim())) next.name = 'Enter a valid name.';
    if (!emailRegex.test(email)) next.email = 'Enter a valid email.';
    if (!passwordRegex.test(password)) next.password = 'Use 8+ characters, uppercase, lowercase and a digit.';
    setErrors(next);
    setSuccess(Object.keys(next).length === 0);
    if (Object.keys(next).length === 0) setPassword('');
  }

  return <main><h1>Form Validation</h1>
    <form noValidate onSubmit={validate}>
      <label>Name<input value={name} onChange={e => { setName(e.target.value); setSuccess(false); }} /><span className="error">{errors.name}</span></label>
      <label>Email<input type="email" value={email} onChange={e => { setEmail(e.target.value); setSuccess(false); }} /><span className="error">{errors.email}</span></label>
      <label>Password<input type="password" value={password} onChange={e => { setPassword(e.target.value); setSuccess(false); }} /><span className="error">{errors.password}</span></label>
      <button>Submit</button>
    </form>
    {success && <p className="success" role="status">Form submitted successfully!</p>}
  </main>;
}
