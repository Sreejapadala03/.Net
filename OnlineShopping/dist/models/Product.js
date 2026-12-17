"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.price = 0;
        this.productId = productId;
        this.productName = productName;
        this.setPrice(price);
    }
    getProductId() {
        return this.productId;
    }
    getProductName() {
        return this.productName;
    }
    setProductName(name) {
        this.productName = name;
    }
    getPrice() {
        return this.price;
    }
    setPrice(price) {
        if (price < 0) {
            throw new Error("Price cannot be negative!");
        }
        this.price = price;
    }
    displayProduct() {
        console.log(`ID: ${this.productId}, Name: ${this.productName}, Price: ₹${this.price}`);
    }
}
exports.Product = Product;
