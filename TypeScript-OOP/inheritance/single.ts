
// Single Inheritance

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

// Child Class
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

// Creating Object
let s1 = new Student("Sreeja", 21, 101, "Computer Science");

// Calling Methods
s1.displayPerson();
s1.attendClass();
