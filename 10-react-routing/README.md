# 10. React Router Multi-page Application

## Aim
Create a React application with Home, About and Contact pages using react-router-dom.

## Run
```bash
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## Expected output / verification
Click Home, About and Contact. The URL and displayed content change without refreshing the full page. An unknown route shows Page not found.

## Understand the code
BrowserRouter manages browser history. NavLink navigates between pages and marks the current link active. Routes selects a matching Route based on path. element defines the component to render.

## Viva
**What is React Router?** A library for client-side navigation in React.

**SPA?** A single-page application changes views without full-page reloads.

**NavLink vs anchor?** NavLink routes client-side and indicates active links.
