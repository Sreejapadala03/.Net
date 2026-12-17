
import { Admin } from "./models/Admin";
import { Customer, Order } from "./models/Customer";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

// Create Admin
const admin = new Admin(
    1,
    "Sreeja",
    "sreeja@gmail.com"
);

// Create Customer
const customer = new Customer(
    2,
    "Priya",
    "priya@gmail.com"
);

// Display user roles
console.log("===== USER DETAILS =====");

admin.displayRole();
customer.displayRole();

// Login
admin.login();
customer.login();

// Create Products
console.log("\n===== PRODUCT MANAGEMENT =====");

const product1 = new Product(101, "Laptop", 50000);
const product2 = new Product(102, "Mobile", 20000);
const product3 = new Product(103, "Headphones", 2000);

// Admin adds products
admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);

// Update Product
admin.updateProduct(102, "Smartphone", 25000);

// Display products
customer.viewProducts(admin.getProducts());

// Delete Product
admin.deleteProduct(103);

// Display products after deletion
console.log("\n===== UPDATED PRODUCT LIST =====");
customer.viewProducts(admin.getProducts());

// Method Overloading
console.log("\n===== PLACE ORDERS =====");

// One argument
customer.placeOrder("Laptop");

// Two arguments
customer.placeOrder("Mobile", 2);

// Three arguments
customer.placeOrder("Headphones", 3, "SAVE10");

// Generic Storage
console.log("\n===== GENERIC STORAGE =====");

const productStorage = new Storage<Product>();
productStorage.addItem(product1);
productStorage.addItem(product2);

console.log("Stored Products:");
productStorage.getAllItems().forEach(p => p.displayProduct());

const customerStorage = new Storage<Customer>();
customerStorage.addItem(customer);

console.log("Stored Customers:", customerStorage.getAllItems());

const orderStorage = new Storage<Order>();

customer.getOrders().forEach(order => {
    orderStorage.addItem(order);
});

console.log("Stored Orders:", orderStorage.getAllItems());

// Namespace Utilities
console.log("\n===== SHOPPING UTILITIES =====");

const discount = ShoppingUtils.calculateDiscount(5000, 10);
const total = ShoppingUtils.calculateTotal(5000, 2);

console.log("Discount: ₹" + discount);
console.log("Total: ₹" + total);
console.log("Generated Order ID: " + ShoppingUtils.generateOrderId());
