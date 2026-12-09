class ProjectLead {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    assignTasks() { }
    ;
    calculateSalary() {
        console.log("cal salary");
    }
    displayDetails() {
        console.log(`Name:${this.name},id:${this.id},salary:${this.salary}`);
    }
    debugCode() {
        console.log("debug code");
    }
    writeCode() {
        console.log("write code");
    }
    findBugs() {
        console.log("find bugs");
    }
    manualTesting() {
        console.log("manual testing");
    }
    reviewCode() {
        console.log("review code method");
    }
    designSystem() {
        console.log("design system method");
    }
    writeTestScript() {
        console.log("write test script method");
    }
    executeScript() {
        console.log("execute script method");
    }
    monitorProject() { }
    ;
    generateReport() { }
    ;
}
let p1 = new ProjectLead(21, "sreeja", 1500);
p1.displayDetails();
export {};
