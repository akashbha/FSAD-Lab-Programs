// Run: mongosh --file queries.js
const company = db.getSiblingDB('fsad_lab_company');
const employees = company.employees;
const sample = [
  { _id: 1, name: 'Ravi', dept: 'IT', age: 25, salary: 45000 },
  { _id: 2, name: 'Anita', dept: 'HR', age: 30, salary: 55000 },
  { _id: 3, name: 'Kiran', dept: 'IT', age: 35, salary: 75000 },
  { _id: 4, name: 'Meera', dept: 'Sales', age: 28, salary: 40000 },
  { _id: 5, name: 'Arjun', dept: 'Finance', age: 40, salary: 90000 }
];
// Idempotent seed: safe to rerun in the dedicated lab database.
sample.forEach(employee => employees.replaceOne({ _id: employee._id }, employee, { upsert: true }));
function show(label, query) {
  print('\n' + label);
  printjson(employees.find(query).sort({ _id: 1 }).toArray());
}
// Comparison selectors
show('$eq: IT employees', { dept: { $eq: 'IT' } });
show('$ne: not IT', { dept: { $ne: 'IT' } });
show('$gt: salary > 50000', { salary: { $gt: 50000 } });
show('$gte: age >= 30', { age: { $gte: 30 } });
show('$lt: age < 30', { age: { $lt: 30 } });
show('$lte: salary <= 45000', { salary: { $lte: 45000 } });
show('$in: IT or HR', { dept: { $in: ['IT', 'HR'] } });
show('$nin: neither IT nor HR', { dept: { $nin: ['IT', 'HR'] } });
// Logical selectors
show('$and: IT and salary > 50000', { $and: [{ dept: 'IT' }, { salary: { $gt: 50000 } }] });
show('$or: HR or age > 35', { $or: [{ dept: 'HR' }, { age: { $gt: 35 } }] });
show('$not: salary not > 50000', { salary: { $not: { $gt: 50000 } } });
show('$nor: neither IT nor salary > 50000', { $nor: [{ dept: 'IT' }, { salary: { $gt: 50000 } }] });
