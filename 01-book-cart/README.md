# 01. Online Book Cart CRUD REST API

## Aim
Build a Node.js and Express REST API for an online book cart using an in-memory array, following the RVCE lab manual (Program 1, pages 11–14).

## Run
```bash
npm install
node index.js
# Equivalent: npm start
```

API: http://localhost:3000/books. Open it in a browser for GET requests, or use Postman / Thunder Client to test all methods. An optional HTML client at http://localhost:3000 also supports adding, reading, editing and deleting books; the manual's main exercise is the API in index.js.

## Manual sample data

| ID | Title | Author | Price | Quantity |
| --- | --- | --- | ---: | ---: |
| 1 | The Lord of the Rings | J.R.R. Tolkien | 25 | 10 |
| 2 | Pride and Prejudice | Jane Austen | 15.50 | 5 |
| 3 | To Kill a Mockingbird | Harper Lee | 10 | 7 |

## API endpoints

| Method | URL | Purpose |
| --- | --- | --- |
| GET | /books | Read all books |
| GET | /books/1 | Read a single book |
| POST | /books | Create |
| PUT | /books/1 | Replace all editable details |
| PATCH | /books/1 | Update selected details |
| DELETE | /books/1 | Delete |

For POST or PUT, set Content-Type: application/json and provide a JSON body:
```json
{
  "title": "Web Development",
  "author": "Demo Author",
  "price": 20,
  "quantity": 3
}
```
For a partial PATCH, send only the changed fields, e.g. {"quantity": 8}.

The manual's introductory text mentions /api/books, but its printed server code uses /books; this program follows the latter. The printed PUT/PATCH handlers only return placeholder messages; we implement real updates at /books/:id to satisfy the CRUD objective. Missing books return 404 (not 201), and new IDs do not collide when records are deleted.

## Expected result
GET returns three books initially; POST creates a new one with status 201; PUT and PATCH update a book; DELETE removes a book. Invalid input returns 400. Restarting the server resets the sample array.

## Viva
**CRUD?** Create, Read, Update and Delete.

**PUT vs PATCH?** PUT replaces all editable details; PATCH updates selected fields.

**What is express.json()?** Middleware that parses JSON request bodies into req.body.

**Where are books stored?** In a JavaScript array.
