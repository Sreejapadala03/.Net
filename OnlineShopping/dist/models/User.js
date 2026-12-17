"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(userId, name, email) {
        this.accountStatus = "Active";
        this.loginCount = 0;
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    login() {
        this.loginCount++;
        console.log(this.name + " logged in successfully.");
        console.log("Login count: " + this.loginCount);
    }
}
exports.User = User;
