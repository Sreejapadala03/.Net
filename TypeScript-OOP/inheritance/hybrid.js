"use strict";
// Hybrid Inheritance
// =====================================
// Example 1: University Management System
// =====================================
// Parent Class
class Person {
    name;
    age;
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    displayDetails() {
        console.log("Person Name:", this.name);
        console.log("Age:", this.age);
    }
}
// Child Class 1
class Student extends Person {
    rollNo;
    constructor(name, age, rollNo) {
        super(name, age);
        this.rollNo = rollNo;
    }
    attendClass() {
        console.log("Roll Number:", this.rollNo);
        console.log("Student is attending class");
    }
}
// Child Class 2
class Teacher extends Person {
    subject;
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }
    teach() {
        console.log("Teaching Subject:", this.subject);
    }
}
// Hybrid Inheritance Class
class ResearchStudent extends Student {
    researchTopic;
    constructor(name, age, rollNo, researchTopic) {
        super(name, age, rollNo);
        this.researchTopic = researchTopic;
    }
    conductResearch() {
        console.log("Research Topic:", this.researchTopic);
    }
    submitThesis() {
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
let researcher = new ResearchStudent("Sreeja", 21, 101, "Artificial Intelligence");
researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();
// =====================================
// Example 2: E-Commerce Application
// =====================================
// Parent Class
class User {
    userId;
    name;
    constructor(userId, name) {
        this.userId = userId;
        this.name = name;
    }
    login() {
        console.log(this.name, "logged in");
    }
    logout() {
        console.log(this.name, "logged out");
    }
}
// Child Class 1
class Customer extends User {
    placeOrder() {
        console.log("Customer placed an order");
    }
    viewOrders() {
        console.log("Viewing customer orders");
    }
}
// Child Class 2
class Seller extends User {
    addProduct() {
        console.log("Seller added a product");
    }
    manageProducts() {
        console.log("Seller is managing products");
    }
}
// Child Class of Customer
class PremiumCustomer extends Customer {
    discount;
    constructor(userId, name, discount) {
        super(userId, name);
        this.discount = discount;
    }
    applyDiscount() {
        console.log("Discount:", this.discount, "%");
    }
}
// Hybrid Inheritance Class
class PremiumBuyer extends PremiumCustomer {
    membership;
    constructor(userId, name, discount, membership) {
        super(userId, name, discount);
        this.membership = membership;
    }
    buyProduct() {
        console.log("Premium Buyer purchased a product");
    }
    makePayment() {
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
let premiumBuyer = new PremiumBuyer(103, "Sreeja", 20, "Gold Membership");
premiumBuyer.login();
premiumBuyer.placeOrder();
premiumBuyer.viewOrders();
premiumBuyer.applyDiscount();
console.log("Membership:", premiumBuyer.membership);
premiumBuyer.buyProduct();
premiumBuyer.makePayment();
premiumBuyer.logout();
