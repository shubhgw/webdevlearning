// let obj = {
//   name: "Shubham",
//   age: 20,
//   role: "FSWD",
// };

// console.log(obj);

// ---------------------------------------------------------------------------

// let animal = {
//   eat: true,
// };

// let rabbit = {
//   jumps: true,
// };

// rabbit.__proto__ = animal; // sets rabbit.[[prototype]] = animal

// --------------------------------------------------------------------------

class Animal {
  constructor(name) {
    this.name = name;
    console.log("Object is created .........");
  }
  eats() {
    console.log("kha rha hu : ");
  }
  jumps() {
    console.log("kud rha hu");
  }
}

let rabbit = new Animal("bunny");

class Lion extends Animal {
  constructor(name, beard) {
    super(name); //  calls the parent constructor
    this.beard = beard;
  }
  roars() {
    console.log("roaring ......");
  }
  eats() {
    super.eats();
    console.log("kha rha hu meat: ");
  }
}

let lion = new Lion("Sheru", true); // lion.name works btw ......
