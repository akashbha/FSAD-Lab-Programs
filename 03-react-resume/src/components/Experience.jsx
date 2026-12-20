import React from 'react';

// Functional component: displays experience using props.
export default function Experience({ role, description }) {
  return <section>
    <h2>Experience</h2>
    <p><b>{role}</b></p>
    <p>{description}</p>
  </section>;
}
