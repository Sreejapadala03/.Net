
export function LogMethod(
    target: Object,
    propertyKey: string,
    descriptor: PropertyDescriptor
): void {

    const originalMethod = descriptor.value;

    descriptor.value = function (...args: unknown[]) {

        console.log("Method Decorator Executed");
        console.log("Method Name:", propertyKey);

        return originalMethod.apply(this, args);
    };
}
