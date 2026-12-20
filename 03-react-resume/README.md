# 03. React Resume

## Aim
Design a styled resume using class and function components.

## Run
```bash
npm install
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## Expected output / verification
A resume showing name, role, education, skills and projects.

## Understand the code
Header is a class component with render() and this.props. Section is a function component receiving props and children. App combines them. CSS styles headings, spacing and borders.

## Viva
**Class vs function component?** A class extends Component and defines render(); a function returns JSX.

**Props?** Read-only values supplied by a parent.
