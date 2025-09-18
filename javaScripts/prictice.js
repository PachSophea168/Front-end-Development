const PI = 3.14;
let redius;
let cicumference;

document.getElementById("mySubmit").onclick = function(){
    redius = document.getElementById("myText").value;
    redius = Number(redius);
    cicumference = 2 * PI * redius;
    document.getElementById("myH3").textContent = cicumference + "cm";
}