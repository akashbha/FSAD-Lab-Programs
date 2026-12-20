# 02. Express Student Information

## Aim
Accept name, branch and semester from a webpage using both GET and POST. Display name in bold and branch underlined.

## Run
```bash
npm install
npm start
```
Open http://localhost:3000.

## Expected output / verification
Enter Ravi, MCA, 2. Each submit button displays the same details: **Ravi** in bold, MCA underlined, semester 2. The heading indicates GET or POST.

## Understand the code
- GET sends form values in the URL; Express reads `req.query`.
- POST sends form data in the body; `express.urlencoded()` enables `req.body`.
- `<b>` makes text bold; `<u>` underlines it.
- `escapeHTML` prevents user input from being interpreted as HTML.

## Viva
**GET vs POST?** GET parameters appear in the URL; POST data is sent in the request body.

**Middleware?** A function that runs during request handling.
