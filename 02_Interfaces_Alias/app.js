"use strict";
// interfaces -- defining the structure of an object
// Or the structure of the parameters of a function
Object.defineProperty(exports, "__esModule", { value: true });
function getUserInfo(obj) {
    return `Name: ${obj.name}, Age: ${obj.age}, Email: ${obj.email}`;
}
// While calling the function we need to pass an object which matches the structure of User interface
getUserInfo({ name: "akash", age: 23, email: "akash@gmail.com" });
function getEmployeeInfo(emp) {
    return `Name: ${emp.name}, Age: ${emp.age}, Email: ${emp.email}, EmpID: ${emp.empId}, Position: ${emp.position}`;
}
//Diferences between Interfaces and Type Aliases
// 1. Interfaces can be merged, Type Aliases cannot be merged
// 2. Type Aliases can represent primitive types, union types, and intersection types, Interfaces cannot
// 3. Interfaces can extend other interfaces or type aliases, Type Aliases can use intersection types to achieve similar functionality
// 4. Type Aliases can define tuples, Interfaces cannot
//# sourceMappingURL=app.js.map