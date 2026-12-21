let num1 = 8;
let num2 = 2;

document.getElementById("n1-el").textContent = num1;
document.getElementById("n2-el").textContent = num2;

//Create four functions add(), subtract(), divide(), multiply()

// *** Create Sum Variable from ID --> use throughout for function output
let sumEl = document.getElementById("sum-el")

function add() {
    let totalSum =  num1 + num2;
    // *** Use Variable + DOM for function output
    sumEl.textContent = "Sum: " + totalSum
}

function subtract() {
  let totalSub = num1 - num2;
  // *** Use Variable + DOM for function output
  sumEl.textContent = "Sum: " + totalSub;
}

function divide() {
  let totalDiv = num1 / num2;
  // *** Use Variable + DOM for function output
  sumEl.textContent = "Sum: " + totalDiv;
}

function multiply() {
  let totalMul = num1 * num2;
  // *** Use Variable + DOM for function output
  sumEl.textContent = "Sum: " + totalMul;
}

