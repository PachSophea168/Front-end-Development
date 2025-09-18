// function expression = a way to define function
//                      value or variable

/*
1. Callback in asynchronous operations
2. Higher-Order Function
3. Closures
4. Event Listeners
*/

const numbers = [1, 3, 5, 2, 7, 8];

const squares = numbers.map(function(element){
    return Math.pow(element, 2);
}); 

const cube = numbers.map(function(element){
    return Math.pow(element, 3);
});

const total = numbers.reduce(function(accumulator, element){
    return accumulator + element;
});

const isEven = numbers.filter(function(element){
    return element % 2 === 0;
});

const isOdd = numbers.filter(function(element){
    return element % 2 !== 0;
});

console.log(isOdd);