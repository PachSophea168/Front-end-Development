// nested objects = Objects inside of other objects.
//                  Allows you to represent more complex data strutures
//                  Chile Object is enclosed by a Parent Object

//                  Person{Address{}, contactInfo{}}
//                  ShoppingCart{Keyboard{}, Mouse{}, Monitor{}}

const person = {
    fullName: "Pach Sophea",
    age: 19,
    isStudent: true,
    hobbies: ["Play game", "Volleyball", "write code"],
    address: {
        street: "2004 road",
        city: "Phnom Penh",
        country: "Cambodia",
    }
}

console.log(person.address.street);
console.log(person.address.city);
console.log(person.address.country);

for(const property in person.address){
    console.log(person.address[property])
}

class Person{

    constructor(name, age, ...address){
        this.name = name;
        this.age = age;
        this.address  = new Address(...address);
    }
}

class Address{

    constructor(street, city, country){
        this.street = street;
        this.city = city,
        this.country = country;
    }
}

const person1 = new Person("Sophea", 19, "2004 road", 
                                         "Phnom Penh", 
                                         "Cambodia");
const person2 = new Person("Nimol", 19, "2004 road", 
                                         "Kompong Speo", 
                                         "Cambodia");
const person3 = new Person("Makhon", 19, "2004 road", 
                                         "Takev", 
                                         "Cambodia");

console.log(person1.name);
console.log(person1.age);
console.log(person1.address.street);
console.log(person1.address.city);
console.log(person1.address.country);