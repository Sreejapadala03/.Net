
// Multilevel Inheritance

// Parent Class
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayPerson(): void {
        console.log("Person Details");
        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}

// Child Class 1
class Student extends Person {
    rollNo: number;
    course: string;

    constructor(name: string, age: number, rollNo: number, course: string) {
        super(name, age);
        this.rollNo = rollNo;
        this.course = course;
    }

    attendClass(): void {
        console.log("Student Details");
        console.log("Roll Number:", this.rollNo);
        console.log("Course:", this.course);
    }
}

// Child Class 2
class GraduateStudent extends Student {
    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        course: string,
        researchTopic: string
    ) {
        super(name, age, rollNo, course);
        this.researchTopic = researchTopic;
    }

    submitThesis(): void {
        console.log("Research Topic:", this.researchTopic);
        console.log("Thesis Submitted Successfully");
    }

    publishPaper(): void {
        console.log("Research Paper Published Successfully");
    }
}

// Creating Object
let gs = new GraduateStudent(
    "Sreeja",
    21,
    101,
    "Computer Science",
    "Artificial Intelligence"
);

// Calling All Methods
gs.displayPerson();
gs.attendClass();
gs.submitThesis();
gs.publishPaper();
export{}