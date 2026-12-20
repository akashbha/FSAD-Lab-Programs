# 04. Student Registration

## Aim
Build a student registration portal using React class components, component composition, state, props and lifecycle methods.

## Run
```bash
npm install
npm start
```
Open http://localhost:3000. Wait five seconds for the sample students to load.

## Expected output
| Sl No | Student Name | USN | Total Marks |
| --- | --- | --- | --- |
| 1 | stud1 | rvce1 | 150 |
| 2 | stud2 | rvce2 | 145 |

Enter a name, USN and total marks, then click Add. The student appears as the next row and the form clears.

## Understand src/Student.jsx
- StudentRow: class component displaying one student received in props.
- StudentsTable: class component mapping the studlist prop to StudentRow components.
- StudentAddSubmit: class component handling form submission and calling the CreateStudentAdd callback from props.
- StudentListTable: main class component with state (newStudList), componentDidMount(), loadData() and CreateStudentAdd().
- App.jsx renders StudentListTable.

The parent sends its student list down to the table through props. The child form calls the parent's callback to add a student. setState updates the list and React re-renders the table.

The manual's component names, fields, sample data and five-second simulated load are retained. The Add button is disabled during loading so the initial data cannot overwrite a new entry; functional setState avoids changing the old state array. Vite with .jsx files replaces Create React App.

## Viva
**State vs props?** State is component-managed data; props are read-only inputs from a parent.

**componentDidMount()?** Called after a class component mounts; useful for loading data.

**How does a child change parent state?** The parent passes a callback as a prop, and the child invokes it.

**Why preventDefault()?** Prevents the browser's default form submission and page reload.
