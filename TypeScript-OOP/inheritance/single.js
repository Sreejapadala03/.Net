"use strict";
// Single Inheritance
// Parent Class
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayPerson() {
        console.log("Person Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}
// Child Class
class Student extends Person {
    rollNo;
    course;
    constructor(name, age, rollNo, course) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }
    attendClass() {
        console.log("Student Details");
        console.log("Roll Number:", this.rollNo);
        console.log("Course:", this.course);
    }
}
// Creating Object
let s1 = new Student("Sreeja", 21, 101, "Computer Science");
// Calling Methods
s1.displayPerson();
s1.attendClass();
