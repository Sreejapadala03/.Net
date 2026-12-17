
import Employee from "./models/Employee";
import { Department } from "./models/Department";
import Manager from "./models/Manager";
import { EmployeeService } from "./services/EmployeeService";

// Create Employee Service
const employeeService = new EmployeeService();

// Create Department
const department = new Department(101, "IT Department");

// Create Employees
const employee1 = new Employee(
    1,
    "Sreeja",
    "sreeja@gmail.com",
    35000,
    true,
    ["TypeScript", "JavaScript", "HTML"],
    "Active",
    {
        city: "Vijayawada",
        state: "Andhra Pradesh"
    }
);

const employee2 = new Employee(
    2,
    "Priya",
    "priya@gmail.com",
    40000,
    true,
    ["Angular", "CSS", "TypeScript"],
    "Active"
);

// Create Manager
const manager = new Manager(
    3,
    "Rahul",
    "rahul@gmail.com",
    60000,
    "IT Department"
);

// Add employees
console.log("\n===== ADD EMPLOYEES =====");

employeeService.addEmployee(employee1);
employeeService.addEmployee(employee2);
employeeService.addEmployee(manager);

// Add employees to department
department.addEmployee(employee1);
department.addEmployee(employee2);
department.addEmployee(manager);

// Display department
department.displayDepartment();

// Display all employees
console.log("\n===== EMPLOYEE LIST =====");

employeeService.displayAllEmployees();

// Update employee salary
console.log("\n===== UPDATE SALARY =====");

employeeService.updateSalary(1, 45000);

// Display updated employee
console.log("\n===== UPDATED EMPLOYEE =====");

const updatedEmployee = employeeService.getEmployee(1);

if (updatedEmployee) {
    updatedEmployee.displayDetails();
}

// Display manager details
manager.displayManagerDetails();
