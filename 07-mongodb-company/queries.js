// Program 7 — RVCE lab manual, pages 40–42.
// Run with: mongosh --file queries.js
db = db.getSiblingDB("fsad_lab_company_manual");

// 1. Insert the manual's five employees (only on the first run).
if (db.employees.countDocuments() === 0) {
  db.employees.insertMany([
    {
      employee_id: 101, name: "Sonia Rao", department: "Engineering",
      salary: 95000, hire_date: new Date("2023-01-15"),
      performance_score: 4.5, status: "Active"
    },
    {
      employee_id: 102, name: "Rajesh Kumar", department: "HR",
      salary: 68000, hire_date: new Date("2024-03-22"),
      performance_score: 4.1, status: "Active"
    },
    {
      employee_id: 103, name: "Arjun Singh", department: "Engineering",
      salary: 120000, hire_date: new Date("2022-06-01"),
      performance_score: 4.8, status: "Active"
    },
    {
      employee_id: 104, name: "Priya Mehta", department: "Sales",
      salary: 85000, hire_date: new Date("2023-11-10"),
      performance_score: 4.2, status: "Active"
    },
    {
      employee_id: 105, name: "Vikram Reddy", department: "Sales",
      salary: 85000, hire_date: new Date("2024-08-01"),
      status: "On Leave"
    }
  ]);
}

// 2. Comparison selectors
print("1. Salary greater than 90000 and at most 120000");
printjson(db.employees.find({ salary: { $gt: 90000, $lte: 120000 } }).toArray());

print("2. Employees in HR or Sales");
printjson(db.employees.find({ department: { $in: ["HR", "Sales"] } }).toArray());

print("3. Employees not on leave");
printjson(db.employees.find({ status: { $ne: "On Leave" } }).toArray());

// 3. Logical selectors
print("4. Engineering employees with performance score >= 4.5 (implicit AND)");
printjson(db.employees.find({
  department: "Engineering", performance_score: { $gte: 4.5 }
}).toArray());

print("5. HR employees OR salary greater than 100000");
printjson(db.employees.find({
  $or: [{ department: "HR" }, { salary: { $gt: 100000 } }]
}).toArray());

// 4. Combining selectors
print("6. Active Engineering or Sales employees hired before 2024");
printjson(db.employees.find({
  status: "Active",
  department: { $in: ["Engineering", "Sales"] },
  hire_date: { $lt: new Date("2024-01-01") }
}).toArray());
