import React, { useState } from 'react';

// Child component receives student data through props.
function StudentList({ students }) {
  return <table><thead><tr><th>Name</th><th>Branch</th><th>Semester</th></tr></thead>
    <tbody>{students.map(student => <tr key={student.id}><td>{student.name}</td><td>{student.branch}</td><td>{student.semester}</td></tr>)}</tbody></table>;
}
export default function App() {
  const [name, setName] = useState('');
  const [branch, setBranch] = useState('MCA');
  const [semester, setSemester] = useState('1');
  const [students, setStudents] = useState([]);

  function register(event) {
    event.preventDefault();
    if (!name.trim()) return;
    setStudents(previous => [...previous, { id: crypto.randomUUID(), name: name.trim(), branch, semester }]);
    setName(''); setBranch('MCA'); setSemester('1');
  }
  return <main><h1>Student Registration Portal</h1>
    <form onSubmit={register}>
      <label>Name<input value={name} onChange={e => setName(e.target.value)} required /></label>
      <label>Branch<select value={branch} onChange={e => setBranch(e.target.value)}><option>MCA</option><option>CSE</option><option>ISE</option></select></label>
      <label>Semester<select value={semester} onChange={e => setSemester(e.target.value)}>{[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}</option>)}</select></label>
      <button>Register</button>
    </form>
    <h2>Registered Students ({students.length})</h2>
    <StudentList students={students} />
  </main>;
}
