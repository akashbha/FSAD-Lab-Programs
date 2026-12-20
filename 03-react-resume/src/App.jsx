import React, { Component } from 'react';

// Class component
class Header extends Component {
  render() {
    return <header><h1>{this.props.name}</h1><p>{this.props.role}</p><p>student@example.com | Bengaluru</p></header>;
  }
}
// Function component
function Section({ title, children }) {
  return <section><h2>{title}</h2>{children}</section>;
}
export default function App() {
  return <main className="resume">
    <Header name="Alex Student" role="Full Stack Developer" />
    <Section title="Objective"><p>To build reliable web applications and grow as a software developer.</p></Section>
    <Section title="Education"><p>MCA — Master of Computer Applications</p><p>BCA — Bachelor of Computer Applications</p></Section>
    <Section title="Skills"><ul><li>HTML, CSS, JavaScript</li><li>React, Node.js, Express</li><li>MongoDB, Git</li></ul></Section>
    <Section title="Projects"><p><strong>Book Cart</strong> — CRUD application using Node.js.</p><p><strong>Student Portal</strong> — Registration application using React.</p></Section>
  </main>;
}
