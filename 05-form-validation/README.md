# 05. React Registration Form Validation with Regular Expressions

## Aim
Build a controlled registration form using a React **class component**, as described in the RVCE lab manual (Program 5, pages 31–32). Capture name, email and password; validate input and display errors.

## Run
```bash
npm install
npm start
```
Open http://localhost:3000. This repository uses a ready-made Vite setup with the manual's npm start command; there is no need to recreate the app using Create React App.

## Files and logic
- `src/RegistrationForm.jsx`: class component extending Component. Its state contains name, email, password, errors and success.
- `handleChange()`: uses the input's name to update the corresponding state property with this.setState().
- `validate()`: checks the name, email and password against validation rules and returns an errors object.
- `handleSubmit()`: prevents page refresh, calls validate(), updates state, and displays errors or success.
- `render()`: controlled input values come from state; error messages are displayed alongside input fields.
- `src/App.jsx`: imports and renders RegistrationForm.

## Expected output
Try invalid values to see error messages; then use Ravi Kumar, ravi@example.com and Abcdef12 to see a success message. We chose a minimum name length of three, a basic Latin-name pattern, a basic email pattern and an 8-character mixed-case/digit password rule because the supplied pages describe validation concepts but do not show the full RegistrationForm code. This client-only exercise does not save or send passwords.

## Viva
**What is a class component?** A JavaScript class extending React.Component with a render method.

**What is a controlled component?** An input whose value is controlled by React state.

**Why preventDefault()?** It stops the form's default page reload.

**What is RegEx?** A pattern used to test whether a string follows a required format.
