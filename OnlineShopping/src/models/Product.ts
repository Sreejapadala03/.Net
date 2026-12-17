
export class Product {
    private productId: number;
    private productName: string;
    private price: number = 0;

    constructor(productId: number, productName: string, price: number) {
        this.productId = productId;
        this.productName = productName;
        this.setPrice(price);
    }

    public getProductId(): number {
        return this.productId;
    }

    public getProductName(): string {
        return this.productName;
    }

    public setProductName(name: string): void {
        this.productName = name;
    }

    public getPrice(): number {
        return this.price;
    }

    public setPrice(price: number): void {
        if (price < 0) {
            throw new Error("Price cannot be negative!");
        }
        this.price = price;
    }

    public displayProduct(): void {
        console.log(
            `ID: ${this.productId}, Name: ${this.productName}, Price: ₹${this.price}`
        );
    }
}
