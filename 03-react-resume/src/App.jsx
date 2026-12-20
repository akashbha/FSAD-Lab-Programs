import React from 'react';
import Header from './components/Header.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';

export default function App() {
  const education = [
    { id: 1, name: 'National Public School', place: 'Bengaluru', degree: '10th', grade: 'A+' },
    { id: 2, name: 'Indian Institute of Science', place: 'Bengaluru', degree: 'Undergraduate', grade: '9.8' }
  ];
  return <main className="resume">
    <h1>Resume Details</h1>
    <Header name="Alex Student" address="Bengaluru" phone="1234567890" email="student@example.com" />
    <Education education={education} />
    <Experience role="Web Development Intern" description="Built sample web applications using React and Node.js." />
    <section><h2>Skills</h2><p>HTML, CSS, JavaScript, React, Node.js</p></section>
  </main>;
}
