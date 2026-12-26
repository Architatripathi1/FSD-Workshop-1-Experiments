use studentDB;

db.createCollection("students");

db.students.insertOne({
  rollNo: "CSE001",
  name: "Aarav Sharma",
  age: 20,
  branch: "CSE"
});

show dbs;
show collections;

db.students.find();
