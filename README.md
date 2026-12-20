# Full Stack Application Development Lab

10 independently runnable, exam-friendly lab programs based on the MCA FSAD lab question list. Each folder includes source code, execution steps, expected output and short viva notes.

| No. | Program | Technology |
| --- | --- | --- |
| 01 | [Online Book Cart](01-book-cart/) | Node.js, Express CRUD |
| 02 | [Student Information](02-student-information/) | Express GET/POST |
| 03 | [Resume](03-react-resume/) | React class/function components, CSS |
| 04 | [Student Registration](04-student-registration/) | React components, state, props |
| 05 | [Form Validation](05-form-validation/) | React, regular expressions |
| 06 | [Inventory Management](06-inventory-management/) | React, Node.js, Express, Axios |
| 07 | [Company Queries](07-mongodb-company/) | MongoDB selectors |
| 08 | [Catalog Aggregation](08-mongodb-catalog/) | MongoDB aggregation, text index |
| 09 | [Employee Management](09-employee-management/) | React, JSON Server, Axios |
| 10 | [Multiple Pages](10-react-routing/) | React Router |

## Setup

- Install Node.js (20 LTS or newer) and npm. For 07–08, install MongoDB Community Server and mongosh.
- Clone this repository and enter the folder for the question. Follow its README.
- For Node/React projects, run `npm install` before running the specified command.
- Stop running servers with Ctrl+C before switching programs.
- The Book Cart and Inventory Express applications use in-memory demo data; restarting resets their data. Program 09 uses JSON Server and persists changes in db.json. MongoDB examples use dedicated demo databases.
- These are original, minimal implementations of the question list, not copies of faculty-provided solutions.

## Quick memory map

CRUD = POST (create), GET (read), PUT (update), DELETE (delete).

React: state is data held by a component; props are values passed from a parent to a child. Programs 06 and 09 use Axios to connect a React frontend to a separately running API. MongoDB: comparison/logical operators select documents, while aggregation stages transform them.

Practice typing the source independently and explain each line before the lab exam.
