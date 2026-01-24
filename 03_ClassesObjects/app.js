//Parameter properties in TypeScript Classes
// Instead of declaring properties and initializing them in the constructor, we can do both in the constructor itself
class BottleMaker {
    name;
    price;
    age;
    material = "plastic"; // default value -- can be overridden
    constructor(name, price, age = 0) {
        this.name = name;
        this.price = price;
        this.age = age;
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
class newItem {
    name;
    price;
    material;
    constructor(name, price, material) {
        this.name = name;
        this.price = price;
        this.material = material;
    }
    //Private members can be accessed only within the class- can be overwritten outside but shows error
    //Can`t be accessed in a inherited class 
    chnagePrice(newPrice) {
        this.price = newPrice;
    }
    //Protected members can be accessed within the class and its subclasses(child classes)
    showMaterial() {
        console.log(`The material of the item is ${this.material}`);
    }
}
class newItemChild extends newItem {
    constructor(name, price, material) {
        super(name, price, material);
    }
    changeMethod(name, price, material) {
        this.name = name; // public - accessible    
        //this.price=price; // private - not accessible
        this.material = material; // protected - accessible
    }
}
let item1 = new newItem("F-35", 1000000, "Titanium");
console.log(item1);
// item1.material ="Steel"; // shows error
// item1.price=800000; // shows error
// Constructor(public readonly ...) to make properties readonly -- can`t be modified outside the class 
//Getter/Setter
//Same word ke fucntion and property use kar sakte hai 
class name {
    _name;
    constructor(_name) {
        this._name = _name;
    }
    get name() {
        return this._name;
    }
    set name(newName) {
        this._name = newName;
    }
}
//static members --can be accessed without creating an instance of the class
class hero {
    static version = 1.0;
    static showVersion() {
        console.log(`The version is ${this.version}`);
    }
}
console.log(hero.version);
//abstract classes -- can`t be instantiated directly, meant to be inherited
class Animal {
    move() {
        console.log("Moving along...");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Bark bark");
    }
}
export {};
//# sourceMappingURL=app.js.map