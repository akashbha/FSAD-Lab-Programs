# 04. Student Registration

## Aim
Build a registration portal using React components, state and props.

## Run
```bash
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## Expected output / verification
Enter Ravi, MCA, semester 2 and click Register. A new row appears in the registered students table. Add another to see the count increase.

## Understand the code
App maintains state with useState. Form controls update state with onChange. register prevents the default form action and adds a new record. StudentList receives students through props and uses map() to render rows.

## Viva
**State vs props?** State belongs to the component and changes through setters; props come from a parent.

**Why event.preventDefault()?** Prevents form submission from reloading the page.
