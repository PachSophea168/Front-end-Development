/* factorial
function factorial(n){
    let result = 1;
    for(let i = 2; i <= n; i++){
        result *= i;
    }
    return result;
}
console.log(factorial(2)); */

/* reverseString
function reverseString(str){
    return str.split('').reverse().join();
}
console.log(reverseString('Pach Sophea')); */

/*max number
let numbers = [12, 34, 56, 32];

let max = Math.max(12, 23, 54, 76);

console.log(max); */

/* Check for Palindrome 
function isPalindrome(str){
    str = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return str.split('').reverse().join();
}
console.log(isPalindrome('Lambogini')); */

/* Fibonacci Sequence
function fibonacci(n){
    let sequence = [0 , 1];
    for(let i = 2; i < n; i++){
        sequence[i] = sequence[i - 1] + sequence[i - 2];
    }
    return sequence;
}
console.log(fibonacci(10)); */

/* Todo list Manager (Object + Array)
let todos= [];

function addTodo(task){
    todos.push({task, done: false});
}

function markDone(index){
    if(todos[index]){
        todos[index].done = true;
    }
}
addTodo('Pach Sophea');
addTodo('Ei Nimol');
markDone(1);
console.log(todos); */
