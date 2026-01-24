// use tsc -init to create a tsconfig.json file with default values
// primitive & reference types--that use brackets

let a:number = 10

let arr = [1,2,"akash"] 
let arr1 : number[] =[1,2,3] 

//tuple
let tuple:[number,string] = [1,"akash"]  // order should be maintained

//enum -- enumerations  -- //used most in backends to define such properties under a same name
enum UserRoles{
      ADMIN = "admin",
      USER = "user" 
}

UserRoles.ADMIN


// Any type -- to avoid type checking || default when you declare a variable but don`t assign a value or a type
// No type checking will be done with any type
let variableName:any  

//unknown type -- safer version of any -- -- type checking will be done before performing any operation
// type narrowing should be done in order to use it better 
let varName : unknown

// void -- if there`s no return statement in a function-- we use void else boolean / string /number etc
function newFun():void {}  

//union types -- when a variable can hold multiple types
let unionType : number | string | null


//type inference -- typescript automatically infers the type based on the assigned value
let inferredType = 25  // inferred as number

// annotation -- to create a new name for a type 
let c:number;


//Type assertion -- to override the inferred type
let someValue: unknown = "this is a string"
someValue as string  // asserting as string
(<string>someValue)  // another way of asserting as string

//Non-null assertion operator -- to tell typescript that the value is not null or undefined
let someValue1 : string | null = "hello"
// someValue1!  // using ! to assert that it is not null