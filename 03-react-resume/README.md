# 03. React Resume

## Aim
Design a styled resume using class and functional React components, props and CSS.

## Run
```bash
npm install
npm start
```
Open http://localhost:3000 (or use npm run dev for Vite's default port).

## Files and concepts
- src/App.jsx: parent component; holds the sample education and personal details and passes data as props.
- src/components/Header.jsx: class component using render() and this.props.
- src/components/Education.jsx: functional component; maps education data to table rows.
- src/components/Experience.jsx: functional component receiving job details as props.
- src/style.css: styling through className and CSS selectors.

## Expected output
Resume Details with name, address, phone, email, an education table containing two rows, experience and skills.

This follows the component structure in the supplied lab manual. The personal details and experience are fictional demo data. Vite and .jsx files are used instead of Create React App and .js files; the React component syntax is the same.

## Viva
**Class vs function component?** A class extends React.Component and defines render(); a function returns JSX.

**Props?** Read-only values supplied by a parent.

**Component composition?** Combining smaller reusable components inside a parent component.
