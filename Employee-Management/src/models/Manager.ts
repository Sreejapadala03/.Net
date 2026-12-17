
import Employee from "./Employee";

// Default export
export default class Manager extends Employee {

    departmentName: string;

    constructor(
        employeeId: number,
        employeeName: string,
        email: string,
        salary: number,
        departmentName: string
    ) {

        super(
            employeeId,
            employeeName,
            email,
            salary,
            true,
            ["Management", "Leadership"],
            "Active"
        );

        this.departmentName = departmentName;
    }

    displayManagerDetails(): void {

        console.log("\nManager Details");
        console.log("Name:", this.employeeName);
        console.log("Department:", this.departmentName);
        console.log("Salary:", this.salary);
    }
}
