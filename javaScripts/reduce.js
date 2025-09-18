// reduce = reduce the element of an array to a
//            single value

const numbers = [1, 2, 10, 20, 15];
const totals = numbers.reduce(sum);

console.log(`$${totals}`);

function sum(accumulator, element){
    return accumulator + element;
}

const scores = [50,60,70,80,90];
const maxiMum = scores.reduce(maximum);
const miniMum = scores.reduce(minimum);

console.log(miniMum);
console.log(maxiMum);

function maximum(accumulator, element){
    return Math.max(accumulator, element);
}

function minimum(accumulator, element){
    return Math.min(accumulator, element);
}