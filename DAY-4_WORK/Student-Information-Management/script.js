
console.log("===== STUDENT INFORMATION MANAGEMENT =====");

// ==========================================
// 1. JAVASCRIPT INTRODUCTION AND TOKENS
// ==========================================

// Identifiers: studentName, studentAge
// Keywords: let, const, var
// Literals: "Sreeja", 21, true
// Operators: +, -, *, /, =
// Separators: ; , ( ) { }

// This is a single-line comment

/*
This is a
multi-line comment
*/

let studentName = "Sreeja";
let studentAge = 21;
let marks = 85;

console.log("Name:", studentName);
console.log("Age:", studentAge);
console.log("Marks:", marks);
console.log("Total:", marks + 10);


// ==========================================
// 2. VARIABLES: VAR, LET AND CONST
// ==========================================

// VAR: Can be redeclared and reassigned

var college = "GEC";
var college = "Engineering College";
college = "Gudlavalleru Engineering College";

console.log("VAR:", college);

// LET: Can be reassigned but cannot be redeclared
// in the same scope

let course = "CSE";
course = "Computer Science";

console.log("LET:", course);

// CONST: Cannot be reassigned or redeclared

const country = "India";

console.log("CONST:", country);


// ==========================================
// 3. HOISTING
// ==========================================

// VAR Hoisting

console.log("VAR Hoisting:", student);

var student = "Sreeja";

// LET Hoisting
// Uncommenting the next two lines causes an error:
// console.log(semester);
// let semester = 8;

// CONST Hoisting
// Uncommenting the next two lines causes an error:
// console.log(branch);
// const branch = "CSE";

// let and const are hoisted but cannot be
// accessed before initialization.


// ==========================================
// 4. DATA TYPES
// ==========================================

let numberValue = 100;
let stringValue = "JavaScript";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("studentID");
let objectValue = {
    name: "Sreeja",
    branch: "CSE",
    age: 21
};

console.log("Number:", typeof numberValue);
console.log("String:", typeof stringValue);
console.log("Boolean:", typeof booleanValue);
console.log("Undefined:", typeof undefinedValue);
console.log("Null:", typeof nullValue);
console.log("BigInt:", typeof bigIntValue);
console.log("Symbol:", typeof symbolValue);
console.log("Object:", typeof objectValue);


// ==========================================
// 5. ARRAYS AND BUILT-IN FUNCTIONS
// ==========================================

// Initial array with 10 student names

let students = [
    "Sreeja",
    "Anjali",
    "Priya",
    "Rahul",
    "Kiran",
    "Sneha",
    "Arjun",
    "Divya",
    "Ravi",
    "Pooja"
];

console.log("Original Array:", students);


// 1. push() - Adds an element at the end

students.push("Kavya");
console.log("After push():", students);


// 2. pop() - Removes the last element

students.pop();
console.log("After pop():", students);


// 3. shift() - Removes the first element

students.shift();
console.log("After shift():", students);


// 4. unshift() - Adds an element at the beginning

students.unshift("Sreeja");
console.log("After unshift():", students);


// 5. slice() - Returns selected elements

let slicedStudents = students.slice(1, 4);
console.log("After slice():", slicedStudents);


// 6. splice() - Adds or removes elements

students.splice(2, 1, "Meena");
console.log("After splice():", students);


// 7. indexOf() - Returns the index of an element

console.log("indexOf Priya:", students.indexOf("Priya"));
console.log("indexOf Meena:", students.indexOf("Meena"));


// 8. includes() - Checks whether an element exists

console.log("Includes Anjali:", students.includes("Anjali"));


// 9. join() - Converts array into a string

let studentNames = students.join(", ");
console.log("After join():", studentNames);


// 10. concat() - Combines two arrays

let newStudents = ["Manoj", "Ramesh"];
let allStudents = students.concat(newStudents);

console.log("After concat():", allStudents);


// 11. reverse() - Reverses the array

let reversedStudents = [...students].reverse();
console.log("After reverse():", reversedStudents);


// 12. sort() - Sorts elements alphabetically

let sortedStudents = [...students].sort();
console.log("After sort():", sortedStudents);


// 13. forEach() - Executes function for each element

console.log("Using forEach():");

students.forEach(function(name) {
    console.log(name);
});


// 14. map() - Creates a new transformed array

let studentUppercase = students.map(function(name) {
    return name.toUpperCase();
});

console.log("After map():", studentUppercase);


// 15. filter() - Filters elements based on condition

let filteredStudents = students.filter(function(name) {
    return name.length > 5;
});

console.log("After filter():", filteredStudents);


// 16. find() - Returns first matching element

let foundStudent = students.find(function(name) {
    return name.startsWith("S");
});

console.log("After find():", foundStudent);


// ==========================================
// DISPLAY STUDENTS ON HTML PAGE
// ==========================================

let studentList = document.getElementById("studentList");

students.forEach(function(name) {
    let li = document.createElement("li");
    li.textContent = name;
    studentList.appendChild(li);
});

console.log("===== PROGRAM COMPLETED SUCCESSFULLY =====");
