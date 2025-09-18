//Spread = expands an array into seperate elements
//Rest operator = bundles seperate elements into an array

function sum(...numbers){
    let result = 0;
    for(let number of numbers){
        result += number;
    }
    return result;
}

const total = sum(1,2,3,4,5);

console.log(`Totale is $${total}`);

function getAverage(...numbers){
    let result = 0;
    for(let number of numbers){
        result += number;
    }
    return result / numbers.length;
}

const Average = getAverage(70,90,80,40,50);

console.log(Average);

function comBineStrings(...strings){
    return strings.join(" ");
}

const fullName = comBineStrings("Mrs", "Pach", "Sophea", "I");

console.log(fullName);