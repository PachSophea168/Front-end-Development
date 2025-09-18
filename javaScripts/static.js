// static = keyword that defines properties or methods that belong
//          to a class itself rather that the objects created 
//          from that class (class owns anything static, not the objects)

class Pi{
    static PI = 3.14;

    static getRiduis(redius){
        return redius * 2;
    }

    static getCicle(redius){
        return 2 * redius * this.PI.toFixed(1);
    }
}

console.log(Pi.PI);
console.log(Pi.getRiduis(10));
console.log(Pi.getCicle(10));

class User{

    static userCount = 0;

    constructor(userName){
        this.userName = userName;
        User.userCount++;
    }

    static getUserCount(){
        console.log(`There are ${User.userCount} users online`);
    }

    sayHello(){
        console.log(`Hello I am ${this.userName}`);
    }

}

const user1 = new User("Sophea");
const user2 = new User("Nimol");
const user3 = new User("Rithik");

user1.sayHello();
user2.sayHello();
user3.sayHello();
User.getUserCount();
