//Parameter properties in TypeScript Classes
// Instead of declaring properties and initializing them in the constructor, we can do both in the constructor itself

class BottleMaker{
      material:string = "plastic" // default value -- can be overridden
      constructor(public name:string, public price:number, public age:number= 0){
            this.name = name;
            this.price = price;
      }  
}
// Class can e written in expanded form but perfer to initialize them in con
// structor

let bottle1 = new BottleMaker("CocaCola", 150);
bottle1.material = "glass"; 
console.log(bottle1);  


//access modifiers : public, private, protected

class newItem{
      constructor(public name:string, private price:number, protected material:string){}

      //Private members can be accessed only within the class- can be overwritten outside but shows error
      //Can`t be accessed in a inherited class 
      chnagePrice(newPrice:number){
            this.price=newPrice;
      }

      //Protected members can be accessed within the class and its subclasses(child classes)
      showMaterial(){
            console.log(`The material of the item is ${this.material}`);
      }
}

class newItemChild extends newItem{
      constructor(name:string, price:number, material:string){
            super(name, price, material);
      }

      changeMethod(name:string, price:number, material:string){
            this.name=name; // public - accessible    
            //this.price=price; // private - not accessible
            this.material=material; // protected - accessible
      }
}

let item1 = new newItem("F-35",1000000,"Titanium");
console.log(item1);
// item1.material ="Steel"; // shows error
// item1.price=800000; // shows error


// Constructor(public readonly ...) to make properties readonly -- can`t be modified outside the class 




//Getter/Setter
//Same word ke fucntion and property use kar sakte hai 
class name{
      constructor(public _name:string){}

      get name(){
            return this._name;
      }

      set name(newName:string){
            this._name=newName;
      }
}

//static members --can be accessed without creating an instance of the class
class hero{
      static version:number = 1.0;

      static showVersion(){
            console.log(`The version is ${this.version}`);
      }
}

console.log(hero.version);


//abstract classes -- can`t be instantiated directly, meant to be inherited
abstract class Animal{
      abstract makeSound():void; //abstract method -- no implementation

      move():void{
            console.log("Moving along...");
      }    
}

class Dog extends Animal{
      makeSound():void{
            console.log("Bark bark");
      }
}