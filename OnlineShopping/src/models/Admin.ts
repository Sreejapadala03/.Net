
import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {

    private products: Product[] = [];

    constructor(userId: number, name: string, email: string) {
        super(userId, name, email);
    }

    displayRole(): void {
        console.log(this.name + " is an Admin.");
        console.log("Account Status: " + this.accountStatus);
    }

    addProduct(product: Product): void {
        this.products.push(product);
        console.log("Product added successfully.");
    }

    updateProduct(id: number, name: string, price: number): void {
        const product = this.products.find(
            p => p.getProductId() === id
        );

        if (product) {
            product.setProductName(name);
            product.setPrice(price);
            console.log("Product updated successfully.");
        } else {
            console.log("Product not found.");
        }
    }

    deleteProduct(id: number): void {
        const index = this.products.findIndex(
            p => p.getProductId() === id
        );

        if (index !== -1) {
            this.products.splice(index, 1);
            console.log("Product deleted successfully.");
        } else {
            console.log("Product not found.");
        }
    }

    getProducts(): Product[] {
        return this.products;
    }
}
