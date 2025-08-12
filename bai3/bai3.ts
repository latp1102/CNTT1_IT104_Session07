abstract class Animal {
    name: string;
    constructor(name: string){
        this.name = name;
    }
    printName(): void {
        console.log(`ten: ${this.name}`);
    }
    abstract makeNoise(): void;
}

class Cat extends Animal {
    makeNoise(): void {
        console.log("meo meo");
    }
}

class Dog extends Animal {
    makeNoise(): void {
        console.log("gâu gâu");   
    }
}

const cat = new Cat("mèo lu");
const dog = new Dog("lu lu");
cat.printName();
cat.makeNoise();
dog.printName();
dog.makeNoise();

