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
    } else if (operator === ""){ // to fix bug 5 and 4
        return add(+num1, +num2);
    }
}

let display = document.querySelector(".display");
let numBtns = document.querySelectorAll(".num");
let oprBtns = document.querySelectorAll(".opr");
let equals = document.querySelector("#equals");
let oprClicked = false;
let clearBtn = document.querySelector("#clear");
let lastResult;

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
            if (operator === "") { // to fix bug 8
                operator = btn.textContent;
                num1 = lastResult;
            }
            if (num2 === "") { // to fix bug 2
                operator = btn.textContent;
            } else {
                // 78-2- => 76- => 76-4- => 72- (next num will always stuck being num2 btw)
                num1 = operate();
                operator = btn.textContent;
                num2 = "";
            }
        } else { 
            if (num1 === "") { // to fix bug 6 and 7
                num1 += btn.textContent;
            } else {
                // here next num will also stuck being num2, cuz nothing turns oprClicked to false
                operator = btn.textContent;
                oprClicked = true; 
            }
        }
        updateScreen();
    })
    
})

equals.addEventListener("click", () => {
    if (num2 === "") { // to fix bug 4
        return;
    }
    lastResult = operate();
    display.textContent = lastResult;
    clear();
    justEvaluated = true;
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
// solution: if oprClicked is true and if num2==="" (ex: 78** instead of 78*2*)
// => simply updates old operator to the current one
// current mechanism: 78* => + => 78+ => / => 78/

// bug 3
// 78// => Infinity/ (makes sense cuz num2="" or +num2 = 0)
// need to make it becomes 78/
// solved together with bug 2

// bug 4
// 78= => "" 
// need to make it becomes 78
// solved together with bug 5 (unintentional)
// new problem: 78 => = => 78 => = => 0 (cuz clear() after num1=operate())
// need to make it remains being 78
// solution: if num2==="", just let num1 be

// bug 5
// 78+2= => 80 => 3 => 78+23
// need to make it stays at 3
// solution: after clicking equals; reset num1, num2, operator to "" 
// (cant reset oprClicked to false cuz want to allow this: 78+2= => 80 => 80+)
// (so that any number stays being num2)
// new problem: 78+2= => 80 => 3 => 3+ => undefined+
// its cuz operator being "" isnt listed in operate() func
// solution: add else if (operator === "") in operate() func

// bug 6
// /78 => = => 0
// need to let it be 
// solution: if num1==="", operators are treated as num1

// bug 7
// /78 => / => 0/
// solved together with bug 6

// bug 8
// we've dealt with
// this: 5+5+ => 10+
// this: 5++ => 5+
// but not this: 1+4= => 5+ => + => +4= => 4 
// not the same as this btw: 5+ => 5+4= => 9 
// solution: if oprClicked = true and operator==="", operator = btn.textContent
// remember that since clear() happens after equals, we also need to set num1 = lastResult
// where we do lastResult = operate() so that we can set num1 = lastResult after clear()