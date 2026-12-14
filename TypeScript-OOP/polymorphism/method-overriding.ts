
// Runtime Polymorphism - Method Overriding

// =====================================
// Example 1: Online Payment Application
// =====================================

namespace OnlinePaymentApp {

// Parent Class
class Payment {
    amount: number;

    constructor(amount: number) {
        this.amount = amount;
    }

    pay(): void {
        console.log("Making a payment...");
    }
}

// Child Class 1
class UPI extends Payment {
    upiId: string;

    constructor(amount: number, upiId: string) {
        super(amount);
        this.upiId = upiId;
    }

    pay(): void {
        console.log("UPI Payment Successful");
        console.log("UPI ID:", this.upiId);
        console.log("Amount:", this.amount);
    }
}

// Child Class 2
class CreditCard extends Payment {
    cardNumber: number;

    constructor(amount: number, cardNumber: number) {
        super(amount);
        this.cardNumber = cardNumber;
    }

    pay(): void {
        console.log("Credit Card Payment Successful");
        console.log("Card Number:", this.cardNumber);
        console.log("Amount:", this.amount);
    }
}

// Child Class 3
class NetBanking extends Payment {
    bankName: string;

    constructor(amount: number, bankName: string) {
        super(amount);
        this.bankName = bankName;
    }

    pay(): void {
        console.log("Net Banking Payment Successful");
        console.log("Bank Name:", this.bankName);
        console.log("Amount:", this.amount);
    }
}

// Customer Class
class Customer {
    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    makePayment(payment: Payment): void {
        console.log("\nCustomer:", this.name);
        payment.pay();
    }
}

// Creating Objects
console.log("ONLINE PAYMENT APPLICATION");

let customer = new Customer(101, "Sreeja");

let upi = new UPI(500, "sreeja@upi");
let card = new CreditCard(1000, 123456789);
let bank = new NetBanking(2000, "SBI");

// Calling Methods
customer.makePayment(upi);
customer.makePayment(card);
customer.makePayment(bank);

}


// =====================================
// Example 2: Food Delivery Application
// =====================================

namespace FoodDeliveryApp {

// Parent Class
class Restaurant {
    restaurantName: string;

    constructor(restaurantName: string) {
        this.restaurantName = restaurantName;
    }

    prepareFood(): void {
        console.log("Preparing food...");
    }
}

// Child Class 1
class PizzaRestaurant extends Restaurant {
    pizzaType: string;

    constructor(restaurantName: string, pizzaType: string) {
        super(restaurantName);
        this.pizzaType = pizzaType;
    }

    prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Pizza:", this.pizzaType);
    }
}

// Child Class 2
class BiryaniRestaurant extends Restaurant {
    biryaniType: string;

    constructor(restaurantName: string, biryaniType: string) {
        super(restaurantName);
        this.biryaniType = biryaniType;
    }

    prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Biryani:", this.biryaniType);
    }
}

// Child Class 3
class BurgerRestaurant extends Restaurant {
    burgerType: string;

    constructor(restaurantName: string, burgerType: string) {
        super(restaurantName);
        this.burgerType = burgerType;
    }

    prepareFood(): void {
        console.log("Restaurant:", this.restaurantName);
        console.log("Preparing Burger:", this.burgerType);
    }
}

// Customer Class
class Customer {
    customerId: number;
    name: string;

    constructor(customerId: number, name: string) {
        this.customerId = customerId;
        this.name = name;
    }

    placeOrder(restaurant: Restaurant): void {
        console.log("\nCustomer:", this.name);
        restaurant.prepareFood();
    }
}

// Creating Objects
console.log("\nFOOD DELIVERY APPLICATION");

let customer = new Customer(201, "Sreeja");

let pizza = new PizzaRestaurant("Dominos", "Margherita");
let biryani = new BiryaniRestaurant("Paradise", "Chicken Biryani");
let burger = new BurgerRestaurant("Burger King", "Cheese Burger");

// Calling Methods
customer.placeOrder(pizza);
customer.placeOrder(biryani);
customer.placeOrder(burger);

}
