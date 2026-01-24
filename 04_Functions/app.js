//Function types
//How function is expressed in typescript
function abcd(a, calfun) {
    return a + calfun(10);
}
let result = abcd(100, (val) => {
    return val;
});
console.log(result); //110
//Optional & deafult Parameters in Functions
function defa(a, b = 10, c) {
    if (c) {
        return a + b + c;
    }
    return a + b;
}
let res1 = defa(200, 30, 50);
console.log(res1);
//Rest Parameters --> spread operator
//if used in fucntion it will be treated as array , and called as rest parameters
//but if used in function call it will be treated as individual elements called spread operator -- used to spread array elements
function friends(...args) {
}
// second parameter is optional -- this will help in  avoiding error
function abc(a, b) {
    if (typeof a === "number" && b === undefined) {
        return a * 2;
    }
    if (typeof a === "number" && typeof b === "string") {
        return a + b;
    }
}
console.log(abc(10)); //20
console.log(abc(1, "akash")); //1 akash
export {};
//# sourceMappingURL=app.js.map