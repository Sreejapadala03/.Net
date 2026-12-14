
// Multiple Inheritance using Interfaces

// Interface 1
interface Camera {
    takePhoto(): void;
    recordVideo(): void;
}

// Interface 2
interface MusicPlayer {
    playMusic(): void;
    stopMusic(): void;
}

// Class implementing two interfaces
class SmartPhone implements Camera, MusicPlayer {
    brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }

    makeCall(): void {
        console.log("Making a call...");
    }

    takePhoto(): void {
        console.log("Taking a photo...");
    }

    recordVideo(): void {
        console.log("Recording a video...");
    }

    playMusic(): void {
        console.log("Playing music...");
    }

    stopMusic(): void {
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


// ----------------------------------
// Second Example: Payment
// ----------------------------------

// Interface 1
interface Printable {
    printReceipt(): void;
}

// Interface 2
interface Refundable {
    processRefund(): void;
}

// Class implementing two interfaces
class Payment implements Printable, Refundable {
    amount: number;
    transactionId: string;

    constructor(amount: number, transactionId: string) {
        this.amount = amount;
        this.transactionId = transactionId;
    }

    makePayment(): void {
        console.log("Payment Successful");
        console.log("Amount:", this.amount);
        console.log("Transaction ID:", this.transactionId);
    }

    printReceipt(): void {
        console.log("Payment Receipt Printed");
    }

    processRefund(): void {
        console.log("Refund Processed Successfully");
    }
}

// Creating Payment Object
let payment = new Payment(5000, "TXN101");

// Calling Methods
payment.makePayment();
payment.printReceipt();
payment.processRefund();
