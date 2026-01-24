//Generics in TypeScript allow you to create reusable components that can work with a variety of data types while maintaining type safety. They enable you to define functions, classes, and interfaces that can operate on different types without losing the information about those types.
function abcd(arg) {
    console.log(arg);
}
abcd("Hello");
abcd(17);
abcd(5); // TypeScript can infer the type if we don't provide it explicitly
export {};
//TypeGaurd with Generics -- type guards help to narrow down the type of a variable within a conditional block. When combined with generics, they can provide more precise type information.
//instanceof type guard with generics used for classes
//# sourceMappingURL=app.js.map