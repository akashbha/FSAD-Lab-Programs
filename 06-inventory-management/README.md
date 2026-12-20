# 06. React and Node.js Inventory Management

## Aim
Connect a React frontend to an Express backend using Axios and CORS for **read and create** operations, following the RVCE lab manual (Program 6, pages 34–38).

## Run
In this program folder, install dependencies once:
```bash
npm install
```

Terminal 1 — backend:
```bash
node myinventory.js
# Equivalent: npm run server
```
API: http://localhost:8000

Terminal 2 — frontend (same program folder):
```bash
npm start
```
Open http://localhost:3000. The existing Vite scaffold supplies npm start as an alternative to the manual's Create React App setup.

## Expected output
The API and React table show four records from the manual:

| ID | Product Name | Quantity | Price |
| --- | --- | --- | --- |
| 1 | prod1 | 12 | 12 |
| 2 | prod2 | 1 | 13 |
| 3 | prod3 | 10 | 14 |
| 4 | prod4 | 19 | 16 |

Add ID 5, prod5, quantity 8, price 20. The new record appears in the table. Restarting the backend resets the sample array.

## Understand the code
- `myinventory.js`: Express uses cors() and express.json() middleware; GET / reads the array, POST /add appends a record and returns the updated array.
- `src/to_inventory.jsx`: Display_Inventory loads the data with axios.get() inside useEffect; AddInventory submits the form with axios.post() and then refreshes the list.
- `src/App.jsx`: both components share the parent inventory state, so the table updates immediately.
- The manual's frontend mixes name and prodname, and calls GET during rendering. This implementation consistently uses prodname and fetches in useEffect to prevent missing names and repeated requests. It also prevents a form reload and rejects invalid or duplicate IDs.
- The manual specifies GET and POST, so PUT/DELETE are not required in this program.

## Viva
**Axios?** A library for sending HTTP requests.

**CORS?** Cross-Origin Resource Sharing lets the frontend contact a backend on a different port.

**Why useEffect?** It loads data as a side effect instead of repeatedly calling the API during render.

**Where is data stored?** In an in-memory array in Express.
