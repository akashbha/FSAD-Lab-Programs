# 09. Employee Management System using REST APIs

## Aim
Create a single-page React application that performs all four CRUD operations through a **JSON Server mock REST API** using Axios, as described in the RVCE lab manual (Program 9, pages 47–48).

## Run
In this program folder, install dependencies:
```bash
npm install
```

Terminal 1 — mock backend:
```bash
npm run server
# Alternatively: npx json-server --watch db.json --port 5000
```
Open http://localhost:5000/employees to see the data.

Terminal 2 — React frontend (same folder):
```bash
npm start
```
Open http://localhost:3000. The repository keeps its Vite-based React scaffold and provides the manual's npm start command. The package pins JSON Server 0.17.4 for the lab's --watch command and numeric IDs. This is a local educational mock server, not a production API.

## Expected output
Initially the employee list contains John Doe (john.doe@example.com) and Jane Smith (jane.smith@example.com), as in the manual. Add a third employee, edit their email, delete them, and refresh the page. JSON Server writes changes into db.json, so data persists across refreshes and server restarts.

## Understand the code
- `db.json`: the mock database.
- `src/App.jsx`: a React functional component; useState stores form/list data and useEffect loads the initial list.
- Axios methods call the REST endpoints:

| Operation | Method | Route |
| --- | --- | --- |
| Read | GET | /employees |
| Create | POST | /employees |
| Update | PUT | /employees/:id |
| Delete | DELETE | /employees/:id |

JSON Server generates these endpoints from the employees array; no custom Express API is needed. The supplied pages describe the setup and CRUD flow but do not show the full React component, so this is a concise working implementation of those requirements.

## Viva
**JSON Server?** A mock API tool that exposes JSON resources as REST endpoints.

**Axios?** An HTTP client supporting get, post, put and delete methods.

**useState vs useEffect?** State holds data; effects perform side effects such as fetching data.

**Why db.json?** JSON Server uses this file as its data source and persists CRUD changes to it.
