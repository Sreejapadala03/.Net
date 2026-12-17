
import Employee from "./Employee";

// Named export
export class Department {

    departmentId: number;
    departmentName: string;
    employees: Employee[];

    constructor(
        departmentId: number,
        departmentName: string
    ) {
        this.departmentId = departmentId;
        this.departmentName = departmentName;
        this.employees = [];
    }

    addEmployee(employee: Employee): void {

        this.employees.push(employee);

        console.log(
            employee.employeeName +
            " added to " +
            this.departmentName
        );
    }

    displayDepartment(): void {

        console.log("\nDepartment Details");
        console.log("Department ID:", this.departmentId);
        console.log("Department Name:", this.departmentName);

        console.log("Total Employees:", this.employees.length);
    }
}
