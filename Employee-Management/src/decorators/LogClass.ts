
export function LogClass(target: Function): void {
    console.log("Class Decorator Executed");
    console.log("Class Name:", target.name);
}
