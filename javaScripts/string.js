// let nameFirst = "Sophea";

// let result = nameFirst.endsWith(" ");

// if(result){
//     console.log("You can't not end with ' '");
// }else{
//     console.log(nameFirst);
// }

let email = "Sophea1@gmail.com";

let userName = email.slice(0, email.indexOf("@"));
let extension = email.slice(email.indexOf("@") + 1);

console.log("Extension: " + extension);
console.log("UserName: " + userName);