import React from 'react';

// Functional component: displays education data from props.
export default function Education({ education }) {
  return <section>
    <h2>Education</h2>
    <table>
      <thead><tr><th>ID</th><th>Name</th><th>Place</th><th>Education</th><th>Grade</th></tr></thead>
      <tbody>
        {education.map(item => <tr key={item.id}>
          <td>{item.id}</td><td>{item.name}</td><td>{item.place}</td>
          <td>{item.degree}</td><td>{item.grade}</td>
        </tr>)}
      </tbody>
    </table>
  </section>;
}
