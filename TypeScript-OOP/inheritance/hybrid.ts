
// Hybrid Inheritance

// =====================================
// Example 1: University Management System
// =====================================

// Parent Class
class Person {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    displayDetails(): void {
        console.log("Person Name:", this.name);
        console.log("Age:", this.age);
    }
}

// Child Class 1
class Student extends Person {
    rollNo: number;

    constructor(name: string, age: number, rollNo: number) {
        super(name, age);
        this.rollNo = rollNo;
    }

    attendClass(): void {
        console.log("Roll Number:", this.rollNo);
        console.log("Student is attending class");
    }
}

// Child Class 2
class Teacher extends Person {
    subject: string;

    constructor(name: string, age: number, subject: string) {
        super(name, age);
        this.subject = subject;
    }

    teach(): void {
        console.log("Teaching Subject:", this.subject);
    }
}

// Interface
interface Researcher {
    conductResearch(): void;
}

// Hybrid Inheritance Class
class ResearchStudent extends Student implements Researcher {
    researchTopic: string;

    constructor(
        name: string,
        age: number,
        rollNo: number,
        researchTopic: string
    ) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }

    conductResearch(): void {
        console.log("Research Topic:", this.researchTopic);
    }

    submitThesis(): void {
        console.log("Research Thesis Submitted");
    }
}

// Creating Objects
console.log("UNIVERSITY MANAGEMENT SYSTEM");

let student = new Student("Sreeja", 21, 101);
student.displayDetails();
student.attendClass();

let teacher = new Teacher("Ravi", 40, "Computer Science");
teacher.displayDetails();
teacher.teach();

let researcher = new ResearchStudent(
    "Sreeja",
    21,
    101,
    "Artificial Intelligence"
);
researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();


// =====================================
// Example 2: E-Commerce Application
// =====================================

// Parent Class
class User {
    userId: number;
    name: string;

    constructor(userId: number, name: string) {
        this.userId = userId;
        this.name = name;
    }

    login(): void {
        console.log(this.name, "logged in");
    }

    logout(): void {
        console.log(this.name, "logged out");
    }
}

// Child Class 1
class Customer extends User {
    placeOrder(): void {
        console.log("Customer placed an order");
    }

    viewOrders(): void {
        console.log("Viewing customer orders");
    }
}

// Child Class 2
class Seller extends User {
    addProduct(): void {
        console.log("Seller added a product");
    }

    manageProducts(): void {
        console.log("Seller is managing products");
    }
}

// Child Class of Customer
class PremiumCustomer extends Customer {
    discount: number;

    constructor(userId: number, name: string, discount: number) {
        super(userId, name);
        this.discount = discount;
    }

    applyDiscount(): void {
        console.log("Discount:", this.discount, "%");
    }
}

// Interface
interface Payable {
    makePayment(): void;
}

// Hybrid Inheritance Class
class PremiumBuyer extends PremiumCustomer implements Payable {
    membership: string;

    constructor(
        userId: number,
        name: string,
        discount: number,
        membership: string
    ) {
        super(userId, name, discount);
        this.membership = membership;
    }

    buyProduct(): void {
        console.log("Premium Buyer purchased a product");
    }

    makePayment(): void {
        console.log("Payment completed successfully");
    }
}

// Creating Objects
console.log("\nE-COMMERCE APPLICATION");

let customer = new Customer(101, "Sreeja");
customer.login();
customer.placeOrder();
customer.viewOrders();
customer.logout();

let seller = new Seller(102, "Ravi");
seller.login();
seller.addProduct();
seller.manageProducts();
seller.logout();

let premiumBuyer = new PremiumBuyer(
    103,
    "Sreeja",
    20,
    "Gold Membership"
);

premiumBuyer.login();
premiumBuyer.placeOrder();
premiumBuyer.viewOrders();
premiumBuyer.applyDiscount();
console.log("Membership:", premiumBuyer.membership);
premiumBuyer.buyProduct();
premiumBuyer.makePayment();
premiumBuyer.logout();
export{}