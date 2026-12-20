# 06. Inventory Management

## Aim
Connect a React frontend with a Node.js/Express REST API for inventory management.

## Run
Install dependencies:
```bash
npm install
```
Terminal 1 — backend:
```bash
npm run server
```
Terminal 2 — frontend (same folder):
```bash
npm run dev
```
Open the URL shown by Vite (usually http://localhost:5173). Stop the backend before running another program that uses port 5000.

## Expected output / verification
Initial item: Keyboard, 10. Add, edit and delete records from the React table. Data is stored in an in-memory array and resets on backend restart. GET http://localhost:5000/api/products shows JSON.

## Understand the code
- `server.cjs` defines GET/POST/PUT/DELETE endpoints under /api/products.
- `src/App.jsx`: useState holds form/table values, useEffect fetches initial data, fetch makes REST requests.
- `vite.config.js` forwards /api requests to port 5000, so requests use the same browser origin.
- POST creates; PUT updates; DELETE removes; GET refreshes the table.

## Viva
**What is an API?** Interface for exchanging data.

**useEffect?** Runs side effects such as loading data.

**What does fetch return?** A Promise resolving to an HTTP Response.
