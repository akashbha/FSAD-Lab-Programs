# 05. React Form Validation with RegEx

## Aim
Collect name, email and password; validate them using regular expressions.

## Run
```bash
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## Expected output / verification
Invalid input displays field errors. Try Ravi Kumar, ravi@example.com, and a sample password Abcdef12: success is shown. No password is persisted or sent.

## Understand the code
Controlled inputs use state. Regex .test() returns true or false. Name accepts basic Latin names, email checks basic structure, password requires at least eight non-space characters, uppercase, lowercase and a digit. noValidate lets our own regex validation display errors. This is an educational client-only form, not authentication.

## Viva
**What is RegEx?** A pattern for matching strings.

**What is controlled input?** Its value is driven by React state.

**Why validate server-side in real apps?** Client-side checks can be bypassed.
