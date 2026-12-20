# 02. Express Student Information Form — GET and POST

## Aim
Accept name, branch and semester from a webpage using both GET and POST methods in Express. Display the name in bold and branch underlined, following the RVCE lab manual (Program 2, pages 16–20).

## Run
```bash
npm install
node server.js
# Equivalent: npm start
```
Open http://localhost:3000/index.html (or http://localhost:3000).

## Files and execution
- `public/index.html`: two separate HTML forms, matching the manual's GET and POST forms.
- GET form: action="/submit-get" method="get".
- POST form: action="/submit-post" method="post".
- `server.js`: GET handler reads req.query; POST handler reads req.body using express.urlencoded({ extended: true }).
- Both handlers reuse one display function that returns HTML with the name in a b tag and branch in a u tag.
- escapeHTML prevents user-supplied text from being interpreted as markup.

## Expected output
Enter Ravi, MCA, 3 in the GET form and submit. The result heading is Student Information (GET), name appears in bold, branch underlined and semester normal. The URL contains /submit-get?name=Ravi&branch=MCA&semester=3.

Click Go back and repeat with the POST form. The heading changes to Student Information (POST) and the URL is /submit-post without form values appended. POST by itself does not encrypt data; HTTPS is needed for confidentiality in real applications.

## Viva
**GET vs POST?** GET form data is in the URL query; POST form data is in the request body.

**What is express.urlencoded()?** Middleware that parses URL-encoded form data.

**Why b and u tags?** They show bold and underlined text respectively.
