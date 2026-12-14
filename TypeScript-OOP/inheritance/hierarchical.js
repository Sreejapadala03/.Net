"use strict";
// Hierarchical Inheritance
// Parent Class
class BankAccount {
    accountNumber;
    balance;
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit(amount) {
        this.balance += amount;
        console.log("Deposited Amount:", amount);
        console.log("Updated Balance:", this.balance);
    }
    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn Amount:", amount);
            console.log("Remaining Balance:", this.balance);
        }
        else {
            console.log("Insufficient Balance");
        }
    }
}
// Child Class 1
class SavingsAccount extends BankAccount {
    interestRate;
    constructor(accountNumber, balance, interestRate) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    calculateInterest() {
        let interest = (this.balance * this.interestRate) / 100;
        console.log("Savings Account Number:", this.accountNumber);
        console.log("Interest Rate:", this.interestRate, "%");
        console.log("Calculated Interest:", interest);
    }
}
// Child Class 2
class CurrentAccount extends BankAccount {
    overdraftLimit;
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    checkOverdraft() {
        console.log("Current Account Number:", this.accountNumber);
        console.log("Overdraft Limit:", this.overdraftLimit);
        if (this.balance < this.overdraftLimit) {
            console.log("Overdraft facility available");
        }
        else {
            console.log("Balance is sufficient");
        }
    }
}
// Creating Savings Account Object
console.log("SAVINGS ACCOUNT");
let savings = new SavingsAccount(1001, 20000, 5);
savings.deposit(5000);
savings.withdraw(2000);
savings.calculateInterest();
// Creating Current Account Object
console.log("\nCURRENT ACCOUNT");
let current = new CurrentAccount(2001, 10000, 5000);
current.deposit(3000);
current.withdraw(2000);
current.checkOverdraft();
