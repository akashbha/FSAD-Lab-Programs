import React from 'react';
import { BrowserRouter, NavLink, Routes, Route } from 'react-router-dom';

function Home() { return <section><h2>Home</h2><p>Welcome to our React application.</p></section>; }
function About() { return <section><h2>About</h2><p>This application demonstrates client-side routing.</p></section>; }
function Contact() { return <section><h2>Contact</h2><p>Email: student@example.com</p></section>; }
function NotFound() { return <section><h2>Page not found</h2><NavLink to="/">Return home</NavLink></section>; }

export default function App() {
  return <BrowserRouter><main><h1>Multi-page React Application</h1>
    <nav>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </main></BrowserRouter>;
}
