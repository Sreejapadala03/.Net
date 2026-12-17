"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.orders = [];
    }
    displayRole() {
        console.log(this.name + " is a Customer.");
    }
    viewProducts(products) {
        console.log("\nAvailable Products:");
        products.forEach(product => {
            product.displayProduct();
        });
    }
    placeOrder(productName, quantity = 1, couponCode) {
        let price = 1000;
        let total = ShoppingUtils_1.ShoppingUtils.calculateTotal(price, quantity);
        if (couponCode) {
            const discount = ShoppingUtils_1.ShoppingUtils.calculateDiscount(total, 10);
            total = total - discount;
        }
        const order = {
            orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
            productName: productName,
            quantity: quantity,
            total: total
        };
        this.orders.push(order);
        console.log("\nOrder Placed Successfully!");
        console.log("Order ID: " + order.orderId);
        console.log("Product: " + productName);
        console.log("Quantity: " + quantity);
        console.log("Coupon: " + (couponCode || "Not Applied"));
        console.log("Total Amount: ₹" + total);
    }
    getOrders() {
        return this.orders;
    }
}
exports.Customer = Customer;
