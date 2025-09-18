const checkBoxBtn = document.getElementById("checkBoxBtn");
const vasaBtn = document.getElementById("vasaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const paypalBtn = document.getElementById("paypalBtn");
const mySubmit = document.getElementById("mySubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mySubmit.onclick = function(){

    if(checkBoxBtn.checked){
        subResult.textContent = `You are Subscript!`;
    }else{
        subResult.textContent = `You are NOT Subscript!`;
    }

    if(vasaBtn.checked){
        paymentResult.textContent = `You are paying with Vasa`;
    }else if(masterCardBtn.checked){
        paymentResult.textContent = `You are paying with MasterCard`;
    }else if(paypalBtn.checked){
        paymentResult.textContent = `You are paying with Paypal`;
    }else{
        paymentResult.textContent = `Please select your payment.`;
    }
}