"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
        this.products = [];
    }
    displayRole() {
        console.log(this.name + " is an Admin.");
        console.log("Account Status: " + this.accountStatus);
    }
    addProduct(product) {
        this.products.push(product);
        console.log("Product added successfully.");
    }
    updateProduct(id, name, price) {
        const product = this.products.find(p => p.getProductId() === id);
        if (product) {
            product.setProductName(name);
            product.setPrice(price);
            console.log("Product updated successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    deleteProduct(id) {
        const index = this.products.findIndex(p => p.getProductId() === id);
        if (index !== -1) {
            this.products.splice(index, 1);
            console.log("Product deleted successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    getProducts() {
        return this.products;
    }
}
exports.Admin = Admin;
