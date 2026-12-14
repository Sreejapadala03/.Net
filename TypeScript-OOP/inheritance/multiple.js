"use strict";
// Multiple Inheritance using Interfaces
// Class implementing two interfaces
class SmartPhone {
    brand;
    constructor(brand) {
        this.brand = brand;
    }
    makeCall() {
        console.log("Making a call...");
    }
    takePhoto() {
        console.log("Taking a photo...");
    }
    recordVideo() {
        console.log("Recording a video...");
    }
    playMusic() {
        console.log("Playing music...");
    }
    stopMusic() {
        console.log("Music stopped.");
    }
}
// Creating Smartphone Object
let phone = new SmartPhone("Samsung");
// Calling Methods
console.log("SmartPhone Brand:", phone.brand);
phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();
// Class implementing two interfaces
class Payment {
    amount;
    transactionId;
    constructor(amount, transactionId) {
        this.amount = amount;
        this.transactionId = transactionId;
    }
    makePayment() {
        console.log("Payment Successful");
        console.log("Amount:", this.amount);
        console.log("Transaction ID:", this.transactionId);
    }
    printReceipt() {
        console.log("Payment Receipt Printed");
    }
    processRefund() {
        console.log("Refund Processed Successfully");
    }
}
// Creating Payment Object
let payment = new Payment(5000, "TXN101");
// Calling Methods
payment.makePayment();
payment.printReceipt();
payment.processRefund();
