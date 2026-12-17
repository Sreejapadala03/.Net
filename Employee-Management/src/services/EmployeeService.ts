
import Employee from "../models/Employee";
import { LogMethod } from "../decorators/LogMethod";

export class EmployeeService {

    employees: Employee[] = [];

    // Method decorator
    @LogMethod
    addEmployee(employee: Employee): void {

        this.employees.push(employee);

        console.log(
            employee.employeeName + " added successfully!"
        );
    }

    // Method decorator
    @LogMethod
    updateSalary(
        employeeId: number,
        newSalary: number
    ): void {

        const employee = this.employees.find(
            emp => emp.employeeId === employeeId
        );

        if (employee) {

            employee.salary = newSalary;

            console.log(
                "Salary updated successfully for " +
                employee.employeeName
            );

        } else {

            console.log("Employee not found!");
        }
    }

    // Function parameter and return types
    getEmployee(employeeId: number): Employee | undefined {

        return this.employees.find(
            emp => emp.employeeId === employeeId
        );
    }

    displayAllEmployees(): void {

        console.log("\nAll Employee Records");

        this.employees.forEach(employee => {
            employee.displayDetails();
        });
    }
}
