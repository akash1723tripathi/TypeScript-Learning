//Function types
//How function is expressed in typescript

function abcd( a:number, calfun: (b:number)=> number):number{
      return a+calfun(10);
}

let result = abcd(100,(val:number)=>{
      return val;
})

console.log(result); //110


//Optional & deafult Parameters in Functions

function defa( a:number, b:number=10, c?:number):number{
      if(c){
            return a+b+c;
      }     
      return a+b;
}

let res1 = defa(200,30,50);
console.log(res1); 

//Rest Parameters --> spread operator
//if used in fucntion it will be treated as array , and called as rest parameters
//but if used in function call it will be treated as individual elements called spread operator -- used to spread array elements

function friends(...args:string[]){ //..args:type[]
}

//Function Overloading -- multiple function signatures for single function implementation

function abc(a:number):number;
function abc(a:number,b:string):string;

// second parameter is optional -- this will help in  avoiding error
function abc(a:any,b?:any):any{
      //Type-narrowing
      if(typeof a === "number" && b===undefined){
            return a*2;
      }
      if(typeof a === "number" && typeof b === "string"){
            return a + b;
      }
}

console.log(abc(10)); //20
console.log(abc(1,"akash")); //1 akash