const myText = document.getElementById("myText");
const mySubmit = document.getElementById("mySubmit");
const resultElement = document.getElementById("resultElement");
let age;

mySubmit.onclick = function(){
    age = myText.value;
    age = Number(age);

    if(age >= 100){
        resultElement.textContent = `You are to OLD to enter this site`;
    }else if(age == 0){
        resultElement.textContent = `You were just born.`;
    }else if(age >= 18){
        resultElement.textContent = `You are old enough to enter this site`;
    }
    else if(age < 0){
        resultElement.textContent = `You can't not below 0`;
    }else{
        resultElement.textContent = `You must 18+ to enter this site`;
    }
}