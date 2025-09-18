//filter = create a new array by filtering out element

const numbers = [1,2,3,4,5,6,7,8,9];
const evenNums = numbers.filter(isEven);
const oddNums = numbers.filter(isOdd);

console.log(oddNums);

function isEven(element){
    return element % 2 === 0;
}

function isOdd(element){
    return element % 2 !== 0;
}

const ages = [16, 17, 18, 19, 19, 20, 21, 60];
const Adult = ages.filter(isAdult);
const chileDren = ages.filter(isChile);

console.log(chileDren);

function isAdult(element){
    return element >= 18;
}

function isChile(element){
    return element < 18;
}

const fruits = ["Apple", "Orange", "Banana",
                "Mango", "Pineapple", "Kiwi"
                ];
const shortWords = fruits.filter(getShortWords);
const longWords = fruits.filter(getLongWords);

console.log(longWords);

function getShortWords(element){
    return element.length <= 6;
}

function getLongWords(element){
    return element.length > 6;
}

