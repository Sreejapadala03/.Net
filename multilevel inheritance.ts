class Demo {
    title: string = "Demo Super class";

    display(): void {
        console.log("this is display method function in Demo class (parent class)");
    }
}

class Test extends Demo {
    testMethod(): void {
        console.log("this is subclass of Demo");
    }
}

class Project extends Test {
    projectProperties(): void {
        let p2 = new Project();

        p2.display();
        p2.testMethod();

        console.log("this is sub class of Test class");
    }
}

let p1 = new Project();
p1.projectProperties();
console.log(p1.title);