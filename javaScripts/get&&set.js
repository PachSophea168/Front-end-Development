// getter = special method that makes a property readable
// setter = special method that makes a property writeable

// validate and modify a value when reading/writing a property

class Ractangle{

    constructor(weight, height){
        this.weight = weight;
        this.height = height;
    }

    set weight(newWeight){
        if(newWeight > 0 && typeof newWeight === "number"){
            this._weight = newWeight;
        }
        else{
            console.error("Weight must be the positive number");
        }
    }
    set height(newHeight){
        if(newHeight > 0 && typeof newHeight === "number"){
            this._height = newHeight;
        }
        else{
            console.error("Height must be the positive number");
        }
    }

    get weight(){
        return this._weight;
    }

    get height(){
        return this._height;
    }
}

const ractangle = new Ractangle(10, 10);

console.log(ractangle.weight);
console.log(ractangle.height);

class Person{
    
    constructor(firstName, lastName, age){
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }

    set firstName(newFirstName){
        if(typeof newFirstName === "string" && newFirstName.length > 0){
            this._firstName = newFirstName;
        }
        else{
            console.error("First name must be a non-empty string");
        }
    }
    set lastName(newLastName){
        if(typeof newLastName === "string" && newLastName.length > 0){
            this._lastName = newLastName;
        }
        else{
            console.error("Last name must be a non-empty string");
        }
    }

    set age(newAge){
        if(typeof newAge === "number" && newAge > 0){
            this._age = newAge;
        }
        else{
            console.error("Age must be a positive number");
        }
    }

    get firstName(){
        return this._firstName;
    }

    get lastName(){
        return this._lastName;
    }
    
    get fullName(){
        return this._firstName + this._lastName;
    }

    get age(){
        return this._age;
    }

}

const person = new Person("Pach", "Sophea" , 19);

console.log(person.firstName);
console.log(person.lastName);
console.log(person.fullName);
console.log(person.age);