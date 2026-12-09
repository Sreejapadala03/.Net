interface Employee{
   id?:number;
   name?:string;
   salary?:number;
    displayDetails():void;
    calculateSalary():void;

}
interface Developer extends Employee{
    writeCode():void;
    debugCode():void;
}
interface Test extends Employee{
    manualTesting():void;
    findBugs():void;
}
interface SeniorDeveloper extends Developer{
    reviewCode():void;
    designSystem():void;

}
interface AutomationTester extends Test{
    writeTestScript():void;
    executeScript():void;
}
class ProjectLead implements SeniorDeveloper,AutomationTester{
    id:number;
   name:string;
   salary:number;
    constructor(id:number,name:string,salary:number){
        this.id=id;
        this.name=name;
        this.salary=salary;
    }
    
    assignTasks():void{};
    calculateSalary(): void {
        console.log("cal salary")
    }
    displayDetails(): void {
        console.log(`Name:${this.name},id:${this.id},salary:${this.salary}`)
    }
    debugCode(): void {
        console.log("debug code")
    }
    writeCode(): void {
        console.log("write code")
    }
    findBugs(): void {
        console.log("find bugs")
    }
    manualTesting(): void {
        console.log("manual testing")
    }
    reviewCode(): void {
        console.log("review code method")
    }
    designSystem(): void {
        console.log("design system method")
    }
    writeTestScript(): void {
        console.log("write test script method")
    }
    executeScript(): void {
        console.log("execute script method")
    }
    monitorProject():void{};
    generateReport():void{};
}
let p1=new ProjectLead(21,"sreeja",1500);
p1.displayDetails()
export {};