function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

let num1 = "";
let num2 = "";
let operator = "";

function operate() {
    if (operator === "+"){
        return add(+num1, +num2);
    } else if (operator === "-"){
        return subtract(+num1, +num2);
    } else if (operator === "*"){
        return multiply(+num1, +num2);
    } else if (operator === "/"){
        return divide(+num1, +num2);
    }
}

let display = document.querySelector(".display");
let numBtns = document.querySelectorAll(".num");
let oprBtns = document.querySelectorAll(".opr");
let equals = document.querySelector("#equals");
let oprClicked = false;
let clear = document.querySelector("#clear");

function updateScreen() {
    display.textContent = num1 + operator + num2;
}

numBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (!oprClicked) {
            num1 += btn.textContent;
        } else { 
            num2 += btn.textContent;
        }
        updateScreen();
    })
})

oprBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        if (oprClicked) { 
            // 78-2- => 76- => 76-4- => 72- (next num will always stuck being num2 btw)
            num1 = operate();
            operator = btn.textContent;
            num2 = ""; 
        } else { 
            // here next num will also stuck being num2, cuz nothing turns oprClicked to false
            operator = btn.textContent;
            oprClicked = true; 
        }
        updateScreen();
    })
    
})

equals.addEventListener("click", () => {
    display.textContent = operate();
})
    
clear.addEventListener("click", () => {
    num1 = "";
    num2 = "";
    operator = "";
    updateScreen();
})