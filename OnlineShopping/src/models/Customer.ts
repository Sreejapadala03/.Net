
import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export interface Order {
    orderId: string;
    productName: string;
    quantity: number;
    total: number;
}

export class Customer extends User {

    private orders: Order[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log(this.name + " is a Customer.");
    }

    viewProducts(products: Product[]): void {
        console.log("\nAvailable Products:");

        products.forEach(product => {
            product.displayProduct();
        });
    }

    // Method overloading
    placeOrder(productName: string): void;

    placeOrder(productName: string, quantity: number): void;

    placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode?: string
    ): void {

        let price = 1000;

        let total = ShoppingUtils.calculateTotal(price, quantity);

        if (couponCode) {
            const discount = ShoppingUtils.calculateDiscount(
                total,
                10
            );

            total = total - discount;
        }

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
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

    getOrders(): Order[] {
        return this.orders;
    }
}
