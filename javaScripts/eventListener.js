// const myBox = document.getElementById("myBox");
// const moveaAmount = 10
// let x = 0;
// let y = 0;

// document.addEventListener("keydown", event => {
//     if(event.key.startsWith("Arrow")){

//         event.preventDefault();

//         switch(event.key){
//             case "ArrowUp":
//                 y -= moveaAmount;
//                 break;
//             case "ArrowDown":
//                 y += moveaAmount;
//                 break;
//             case "ArrowLeft":
//                 x -= moveaAmount;
//                 break;
//             case "ArrowRight":
//                 x += moveaAmount;
//                 break;
//         }
//         myBox.style.top = `${y}px`;
//         myBox.style.top = `${x}px`;
//     }
// });
const myBtn = document.getElementById("myBtn");
const myImg = document.getElementById("myImg");

myBtn.addEventListener("click", event => {

    if(myImg.style.visibility === "hidden"){
        myImg.style.visibility = "visible";
        myBtn.textContent = "Hide";
    }
    else{
        myImg.style.visibility = "hidden";
        myBtn.textContent = "Show";
    }
});