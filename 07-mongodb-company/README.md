# 07. MongoDB Company Selectors

## Aim
Demonstrate comparison and logical selectors on a company database.

## Run
Ensure MongoDB is running locally. Open a terminal in this folder:
```bash
mongosh --file queries.js
```
You can also run the queries interactively with mongosh and use fsad_lab_company.

## Expected output / verification
$eq IT → Ravi, Kiran. $gt 50000 → Anita, Kiran, Arjun. $and IT and salary > 50000 → Kiran. $or HR or age >35 → Anita, Arjun. $nor example → Meera.

## Understand the code
Comparison operators compare a field value: $eq, $ne, $gt, $gte, $lt, $lte, $in, $nin. Logical operators combine or negate conditions: $and, $or, $not, $nor. find() retrieves matching documents. replaceOne with upsert makes repeat runs safe in a dedicated database.

## Viva
**$gt vs $gte?** Greater than vs greater than or equal.

**$and vs $or?** All conditions vs at least one.

**What is $nor?** Matches documents for which every supplied condition fails.
