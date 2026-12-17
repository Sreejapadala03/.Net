
import { LogClass } from "../decorators/LogClass";
import { Required, validateRequiredProperties } from "../decorators/Required";

// Type alias
export type EmployeeStatus = "Active" | "Inactive";

// Interface
export interface EmployeeInfo {
    city: string;
    state: string;
}

// Class decorator
@LogClass
export default class Employee {

    // Property decorators
    @Required
    employeeId!: number;

    @Required
    employeeName!: string;

    @Required
    email!: string;

    // Primitive types
    salary: number;
    isActive: boolean;

    // Array
    skills: string[];

    // Object and optional property
    address?: EmployeeInfo;

    status: EmployeeStatus;

    constructor(
        employeeId: number,
        employeeName: string,
        email: string,
        salary: number,
        isActive: boolean,
        skills: string[],
        status: EmployeeStatus,
        address?: EmployeeInfo
    ) {

        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.email = email;
        this.salary = salary;
        this.isActive = isActive;
        this.skills = skills;
        this.status = status;
        this.address = address;

        console.log("\nEmployee Property Validation:");

        validateRequiredProperties(this);
    }

    displayDetails(): void {

        console.log("\nEmployee Details");
        console.log("ID:", this.employeeId);
        console.log("Name:", this.employeeName);
        console.log("Email:", this.email);
        console.log("Salary:", this.salary);
        console.log("Active:", this.isActive);
        console.log("Skills:", this.skills.join(", "));
        console.log("Status:", this.status);
        console.log("Address:", this.address?.city || "Not provided");
    }
}
