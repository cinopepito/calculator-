let num1 = 5;
let num2 = 4;
document.getElementById("numel-1").textContent = num1;
document.getElementById("numel-2").textContent = num2;
let result = document.getElementById("result");
console.log(result)
function addition(){
    result.textContent = ("addition:") + (num1 + num2)
}
function substract(){
    result.textContent = ("Substraction:") + (num1 - num2)
}
function multiplication(){
    result.textContent = ("Multiplication:") + (num1 * num2)
}
function division(){
    result.textContent = ("Division:") + (num1 / num2)
}