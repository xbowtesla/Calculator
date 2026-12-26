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
    } else if (operator === ""){ // to fix bug 5
        return add(+num1, +num2);
    }
}

let display = document.querySelector(".display");
let numBtns = document.querySelectorAll(".num");
let oprBtns = document.querySelectorAll(".opr");
let equals = document.querySelector("#equals");
let oprClicked = false;
let clearBtn = document.querySelector("#clear");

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
            if (typeof num2 !== Number) { // to fix bug 2
                num2 = btn.textContent
            } else {
                // 78-2- => 76- => 76-4- => 72- (next num will always stuck being num2 btw)
                num1 = operate();
                operator = btn.textContent;
                num2 = "";
            }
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
    clear();
})

function clear() {
    num1 = "";
    num2 = "";
    operator = "";
}

clearBtn.addEventListener("click", () => {
    clear();
    oprClicked = false;
    updateScreen();
})


// bugs: 

// bug 1
// 78-2= => 76 => clear => 78/ => undefined/ 
// solved by setting oprClicked to false in clear's eventListener

// bug 2
// 78** => 0* (makes sense cuz num2="" or +num2 = 0)
// need to make it becomes 78*
// or even better, just let it still be 78**, cuz theres backspace
// solution: if oprClicked is true AND if (num2===""), dont operate and just let it be
// (aka, let the other * to be num2's value)
// but then 78** => * => NaN* (its cuz num2 is no more "")
// updated solution: change from (num2==="") to (typeof num2!==Number) to allow all operators
// current mechanism: 78** => * ==> 78** => + => 78*+ 


// bug 3
// 78// => Infinity/ (makes sense cuz num2="" or +num2 = 0)
// need to make it becomes 78/
// or even better, just let it be 78//, cuz theres backspace

// bug 4
// 78= => "" 
// need to let it be, to give the user a chance to fix it by typing an opr, say, 78=+ => 78+
// or typing a num, say, 78=0 => 780
// or even better, just let it be 78//, cuz theres backspace

// bug 5
// 78+2= => 80 => 3 => 78+23
// need to make it stays at 3
// solution: after clicking equals; reset num1, num2, operator to "" 
// (cant reset oprClicked to false cuz want to allow this: 78+2 => 80 => 80+)
// (so that any number stays being num2)
// new problem: 78+2= => 80 => 3 => 3+ => undefined+
// its cuz operator being "" isnt listed in operate() func
// solution: add else if (operator === "") in operate() func