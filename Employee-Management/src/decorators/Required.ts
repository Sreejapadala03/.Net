
// Store required property names for each class
const requiredProperties = new WeakMap<Function, string[]>();

// Property Decorator
export function Required(
    target: Object,
    propertyKey: string
): void {

    const constructor = target.constructor;

    const properties =
        requiredProperties.get(constructor) || [];

    properties.push(propertyKey);

    requiredProperties.set(constructor, properties);
}

// Property Validation Function
export function validateRequiredProperties(
    employee: object
): void {

    let current = Object.getPrototypeOf(employee);

    const properties = new Set<string>();

    // Check current class and parent classes
    while (current) {

        const constructor = current.constructor;

        const registered =
            requiredProperties.get(constructor) || [];

        registered.forEach(property => {
            properties.add(property);
        });

        current = Object.getPrototypeOf(current);
    }

    // Validate required properties
    for (const property of properties) {

        const value =
            (employee as Record<string, unknown>)[property];

        if (
            typeof value !== "string" ||
            value.trim() === ""
        ) {

            console.log(property + " is required!");

        } else {

            console.log(property + " validation successful");
        }
    }
}
