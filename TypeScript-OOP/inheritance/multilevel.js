// Multilevel Inheritance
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
// Child Class 1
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
// Child Class 2
class GraduateStudent extends Student {
    researchTopic;
    constructor(name, age, rollNo, course, researchTopic) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }
    submitThesis() {
        console.log("Research Topic:", this.researchTopic);
        console.log("Thesis Submitted Successfully");
    }
    publishPaper() {
        console.log("Research Paper Published Successfully");
    }
}
// Creating Object
let gs = new GraduateStudent("Sreeja", 21, 101, "Computer Science", "Artificial Intelligence");
// Calling All Methods
gs.displayPerson();
gs.attendClass();
gs.submitThesis();
gs.publishPaper();
export {};
