// interfaces -- defining the structure of an object
// Or the structure of the parameters of a function

interface User{
      name: string;
      age:number;
      email:string;
      gender?:string; // optional property 
}


function getUserInfo(obj : User):string {
      return `Name: ${obj.name}, Age: ${obj.age}, Email: ${obj.email}`;
}
// While calling the function we need to pass an object which matches the structure of User interface
getUserInfo({ name :"akash",age:23,email:"akash@gmail.com"});


//extending interfaces
interface Employee extends User{
      empId:number;
      position:string;
}

function getEmployeeInfo(emp: Employee):string {
      return `Name: ${emp.name}, Age: ${emp.age}, Email: ${emp.email}, EmpID: ${emp.empId}, Position: ${emp.position}`;
}

// If we create two interfaces with same name, TS will merge them
// If we try to merge two interfaces in one file, it will give an error
// But if they are in separate files, TS will merge them without error



//Type Aliases -- used to create a new name for a type -- for user defined types

type Product = {
      id:number;
      name:string;
      price:number;
      description?:string; // optional property
}

// Union Types with Type Aliases
type ID = number | string;

//Intersection Types with Type Aliases
type Admin = User & {
      getDetails(user:string):string
}

//Diferences between Interfaces and Type Aliases
// 1. Interfaces can be merged, Type Aliases cannot be merged
// 2. Type Aliases can represent primitive types, union types, and intersection types, Interfaces cannot
// 3. Interfaces can extend other interfaces or type aliases, Type Aliases can use intersection types to achieve similar functionality
// 4. Type Aliases can define tuples, Interfaces cannot