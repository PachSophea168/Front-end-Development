//Promise = An Object that manages asynchronous operations.
//          Wrap a Promise Object around {asynchronous code}
//          "I promise to return a value"
//          PENDING -> RESOLVED or REJECTED
//          new Promise((resolve, reject) => {asynchronous code})

function walkDog(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const dogWalked = true;

            if(dogWalked){
                resolve("You walk the dog 🐕");
            }
            else{
                reject("You DIDN'T walk the dog");
            }

        }, 1500);
    })
}

function takeOutTrash(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const trashTaken = true;

            if(trashTaken){
                resolve("You take out the trash ♻️");
            }
            else{
                reject("You DIDN'T take out the trash");
            }

        }, 2500);
    })
}

function cleanChicken(){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const chickenCleaned = true;

            if(chickenCleaned){
                resolve("You clean the chicken 🧹");
            }
            else{
                reject("You DIDN'T clean the chicken");
            }

        }, 1000);
    })
}

walkDog().then(value => {console.log(value); return cleanChicken()})
         .then(value => {console.log(value); return takeOutTrash()})
         .then(value => {console.log(value); console.log("You finished all the chored")})
         .catch(error => console.error(error));