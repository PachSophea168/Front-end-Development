// object = A collection of related properties and/or method
//          Can represent real world objects (people, products, places)
//          object = {key:value
//                    function()}

// this = reference to the onject where THIS is used
//          (the object depends on the imediate context)
//          person.name = this.name
// this key word cann't display in arrow function

// const person1 = {
//     firstName: "Sophea",
//     lastName: "Pach",
//     favFood: "Pizza",
//     age: 19,
//     isEmployed: false,
//     sayHello: function(){console.log(`Hello I'm ${this.lastName} ${this.firstName}`)},
//     eat: function(){console.log(`I'm eating a ${this.favFood}`)}
// }

// const person2 = {
//     firstName: "Nimol",
//     lastName: "Ei",
//     favFood: "Boklhung",
//     age: 19,
//     isEmployed: false,
//     sayHello: function(){console.log(`Hello I'm ${this.lastName} ${this.firstName}`)},
//     eat: function(){console.log(`I'm eating a ${this.favFood}`)}
// }

// person1.sayHello();
// person1.eat();
// person2.sayHello();
// person2.eat();

// --------New Object in Object---------
const fruits = [{name: "Apple", color: "red", caloried: 102},
                {name: "Orange", color: "orange", caloried: 86},
                {name: "Pinapple", color: "yellow", caloried: 47},
                {name: "Watermelon", color: "red", caloried: 122}
];

// Map
const fruitName = fruits.map(fruit => fruit.name);
const fruitColor = fruits.map(fruit => fruit.color);
const fruitCalories = fruits.map(fruit => fruit.caloried);

console.log(fruitName);
console.log(fruitColor);
console.log(fruitCalories);

// filter
const yelloFruits = fruits.filter(fruit => fruit.color === "yellow");
const lowCaloried = fruits.filter(fruit => fruit.caloried < 100);
const highCaloried = fruits.filter(fruit => fruit.caloried > 100);

console.log(yelloFruits);
console.log(lowCaloried);
console.log(highCaloried);

// Reduce
const maxFruit = fruits.reduce((max, fruit) => fruit.caloried > max.caloried ?
                                               fruit : max
);

const minFruit = fruits.reduce((min, fruit) => fruit.caloried < min.caloried ?
                                               fruit : min
);

console.log(maxFruit);
console.log(minFruit);