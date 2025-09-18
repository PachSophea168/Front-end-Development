// forEach 

const fruits = ["apple", "orange", "mango", "banana"];

fruits.forEach(capitalize);
fruits.forEach(display);

function display(element){
    console.log(element);
}

function toUpperCase(element, index, array){
    array[index] = element.toUpperCase();
}

function toLowerCase(element, index, array){
    array[index] = element.toLowerCase();
}

function capitalize(element, index, array){
    array[index] = element.charAt(0).toUpperCase() + element.slice(1);
}