// destructuring = extract value from arrays and objects,
//                 then assign them to varibles in a convenient way
//                 [] = to perform array destructuring
//                 {} = to perform object destructuring

// Example 1
let a = 2;
let b = 1;

[a, b] = [b, a];

console.log(a);
console.log(b);
 
// Example 2
const colours = ["red", "blue", "black", "white"];

[colours[0], colours[3]] = [colours[3], colours[0]];

console.log(colours);

// Example 3
const colors = ["red", "blue", "black", "white", "orange"];

const [firstColor, secondColor, ThirdColor, ...extraColor] = colors;

console.log(firstColor);
console.log(secondColor);
console.log(ThirdColor);
console.log(extraColor);

// Example 4
const person1 = {
    firstName : "Sophea",
    lastName : "Pach",
    age : 19,
    job : "IT",
}

const person2 = {
    firstName : "Nimol",
    lastName : "Ei",
    age : 19,
}

const {firstName, lastName, age, job="Umemployed"} = person2;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);

// Example 5
function displayPerson({firstName, lastName, age, job="Unemployed"}){
    console.log(`Name: ${firstName} ${lastName}`);
    console.log(`Age: ${age}`);
    console.log(`Job: ${job}`);
}

const person3 = {
    firstName : "Sopheak",
    lastName : "Bun",
    age : 20,
    job : "IT",
}

const person4 = {
    firstName : "Tep",
    lastName : "Makhon",
    age : 21,
}

displayPerson(person3);

displayPerson(person4);