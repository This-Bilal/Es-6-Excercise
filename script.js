import random, {favFn} from "./function.js"
let fisrtName = "Faruq"
let lastName = "Azeez"
let course = "Radiography"

console.log(`My name is ${lastName} ${fisrtName}, i study ${course} at the University of Osun state.`);

let x = 15
let y = 2

console.log(`${x} divided by ${y} is ${15 / 2}`);

console.log(`
Heard Tola said she was going to kill my cat.
Magically, cat got killed today.
Who you think killed it?`);

// Modules
random('Johndoe@gmail.com')
favFn();


// Class
// 1.

class Device {
    constructor(brand, chipset) {
        this.brand = brand
        this.chipset = chipset
    }

    combine() {
        return `Shola wants a ${this.brand} with ${this.chipset} chipset`
    }
}

const nDevice = new Device("ROG", "Snapdragon-8th-gen")
console.log(nDevice);
console.log(nDevice.combine());


// 2.

class Animal {
    constructor(water, land) {
        this.water = water
        this.land = land
    }
}

class New extends Animal {
    constructor(water, land, tree) {
        super(water, land)
        this.tree = tree
    }

    habitat() {
        return `${this.water} animals lives in water, ${this.land} animals lives on land while ${this.tree} animal lives in/on trees`
    }
}

const newAnimal = new New("aquatic", "terrestial", "arboreal")
console.log(newAnimal.habitat());