"use strict";
// Runtime Polymorphism - Method Overriding
// =====================================
// Example 1: Online Payment Application
// =====================================
var OnlinePaymentApp;
(function (OnlinePaymentApp) {
    // Parent Class
    class Payment {
        amount;
        constructor(amount) {
            this.amount = amount;
        }
        pay() {
            console.log("Making a payment...");
        }
    }
    // Child Class 1
    class UPI extends Payment {
        upiId;
        constructor(amount, upiId) {
            super(amount);
            this.upiId = upiId;
        }
        pay() {
            console.log("UPI Payment Successful");
            console.log("UPI ID:", this.upiId);
            console.log("Amount:", this.amount);
        }
    }
    // Child Class 2
    class CreditCard extends Payment {
        cardNumber;
        constructor(amount, cardNumber) {
            super(amount);
            this.cardNumber = cardNumber;
        }
        pay() {
            console.log("Credit Card Payment Successful");
            console.log("Card Number:", this.cardNumber);
            console.log("Amount:", this.amount);
        }
    }
    // Child Class 3
    class NetBanking extends Payment {
        bankName;
        constructor(amount, bankName) {
            super(amount);
            this.bankName = bankName;
        }
        pay() {
            console.log("Net Banking Payment Successful");
            console.log("Bank Name:", this.bankName);
            console.log("Amount:", this.amount);
        }
    }
    // Customer Class
    class Customer {
        customerId;
        name;
        constructor(customerId, name) {
            this.customerId = customerId;
            this.name = name;
        }
        makePayment(payment) {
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
})(OnlinePaymentApp || (OnlinePaymentApp = {}));
// =====================================
// Example 2: Food Delivery Application
// =====================================
var FoodDeliveryApp;
(function (FoodDeliveryApp) {
    // Parent Class
    class Restaurant {
        restaurantName;
        constructor(restaurantName) {
            this.restaurantName = restaurantName;
        }
        prepareFood() {
            console.log("Preparing food...");
        }
    }
    // Child Class 1
    class PizzaRestaurant extends Restaurant {
        pizzaType;
        constructor(restaurantName, pizzaType) {
            super(restaurantName);
            this.pizzaType = pizzaType;
        }
        prepareFood() {
            console.log("Restaurant:", this.restaurantName);
            console.log("Preparing Pizza:", this.pizzaType);
        }
    }
    // Child Class 2
    class BiryaniRestaurant extends Restaurant {
        biryaniType;
        constructor(restaurantName, biryaniType) {
            super(restaurantName);
            this.biryaniType = biryaniType;
        }
        prepareFood() {
            console.log("Restaurant:", this.restaurantName);
            console.log("Preparing Biryani:", this.biryaniType);
        }
    }
    // Child Class 3
    class BurgerRestaurant extends Restaurant {
        burgerType;
        constructor(restaurantName, burgerType) {
            super(restaurantName);
            this.burgerType = burgerType;
        }
        prepareFood() {
            console.log("Restaurant:", this.restaurantName);
            console.log("Preparing Burger:", this.burgerType);
        }
    }
    // Customer Class
    class Customer {
        customerId;
        name;
        constructor(customerId, name) {
            this.customerId = customerId;
            this.name = name;
        }
        placeOrder(restaurant) {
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
})(FoodDeliveryApp || (FoodDeliveryApp = {}));
