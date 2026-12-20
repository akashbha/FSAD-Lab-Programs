# 07. MongoDB Comparison and Logical Selectors

## Aim
Use comparison, logical and combined query selectors on a company database, following the five employee records and six queries in the RVCE lab manual (pages 40–42).

## Run
Start MongoDB Community Server, then open a terminal in this folder:
```bash
mongosh --file queries.js
```

For an interactive lab session, open `mongosh` and enter:
```javascript
use fsad_lab_company_manual
```
Run the `insertMany` and `find` statements from `queries.js` individually (omit the surrounding `printjson(...toArray())` when typing queries interactively). The script uses an isolated demo database to avoid mixing data with the earlier example. Its seed guard avoids duplicate records on normal repeat runs against the unchanged demo database.

## Six required queries and expected results

| Query | Operator | Matching employees |
| --- | --- | --- |
| Salary > 90000 and <= 120000 | $gt, $lte | Sonia Rao, Arjun Singh |
| HR or Sales department | $in | Rajesh Kumar, Priya Mehta, Vikram Reddy |
| Status not On Leave | $ne | Sonia Rao, Rajesh Kumar, Arjun Singh, Priya Mehta |
| Engineering and score >= 4.5 | implicit AND, $gte | Sonia Rao, Arjun Singh |
| HR or salary > 100000 | $or, $gt | Rajesh Kumar, Arjun Singh |
| Active Engineering/Sales hired before 2024 | implicit AND, $in, $lt | Sonia Rao, Arjun Singh, Priya Mehta |

Vikram Reddy does not have a performance_score in the supplied manual; the script intentionally leaves the field absent.

## Remember
- `find({ field: { $operator: value } })` filters documents.
- Multiple conditions in one query document mean AND.
- `$or: [condition1, condition2]` means either condition.
- Dates must be stored and compared using `new Date(...)`, not plain strings.
- `printjson(...toArray())` displays all matched documents when running a script.

## Viva
- **$gt vs $gte?** Greater than vs greater than or equal to.
- **$lt vs $lte?** Less than vs less than or equal to.
- **$in?** Matches any listed value.
- **$ne?** Matches values not equal to the given value (including missing fields).
- **AND vs OR?** All conditions vs at least one condition.
