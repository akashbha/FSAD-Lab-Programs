# 01. Online Book Cart

## Aim
Demonstrate CRUD operations in a Node.js application.

## Run
```bash
npm install
npm start
```
Open http://localhost:3000.

## Expected output / verification
Initial book: JavaScript Basics, ₹350, quantity 1. Add a book, edit its quantity, then delete it. Total updates after every operation. Restart resets the demo data.

## Understand the code
- `server.js`: Express server with an in-memory array.
- GET /books: read; POST /books: create; PUT /books/:id: update; DELETE /books/:id: delete.
- `public/`: HTML form and fetch-based client.
- `express.json()` reads JSON request bodies.

## Viva
**What is CRUD?** Create, Read, Update, Delete.

**What is REST?** An HTTP resource-based API design.

**Where are books stored?** In a JavaScript array for this lab demo.
