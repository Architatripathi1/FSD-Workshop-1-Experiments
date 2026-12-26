 studentDB;

// 1. Insert five student documents
db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 19, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 20, branch: "ECE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
]);

// 2. Display all records
db.students.find();

// 3. Find students older than 20
db.students.find({ age: { $gt: 20 } });

// 4. Update a student's age using $set
db.students.updateOne(
  { rollNo: "CSE102" },
  { $set: { age: 22 } }
);

// Verify updated document
db.students.findOne({ rollNo: "CSE102" });

// 5. Delete one student
db.students.deleteOne({ rollNo: "CSE104" });

// Verify remaining records
db.students.find();
