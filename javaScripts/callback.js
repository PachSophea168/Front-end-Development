sum(displayPage, 1, 3)

function sum(callback, x, y){
    let result = x + y;
    callback(result);
}

function displayResult(result){
    console.log(result);
}

function displayPage(result){
    document.getElementById("myH1").textContent = result;
}

hello(goodBye);
function hello(callback){
    setTimeout(function(){
        console.log("Hello!");
    }, 3000);
    callback();
}

function goodBye(){
    console.log("Goodbye!");
}