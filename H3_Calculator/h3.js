const output = document.getElementById("cal-screen");

// SECTION-1: NUMBERS TO SCREEN - STOP AT 13 Integers ---> "[cal-screen]" and "[math]":
const numberButtons = document.querySelectorAll(".math"); /*NOTE: "math is for numbers" */

numberButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const clickCal = button.innerText;

    /* Only allow one decimal point. */
    if (clickCal === "." && output.innerText.includes(".")) {
      return;
    }
    // if (clickCal === "+/-") return;

    /* Replace the initial "0", otherwise append the new digit - Do not allow more than 13 numbers to screen - INPUT VALIDATION */
    if (output.innerText === "0") {
      output.innerText = clickCal;
    } 
    else if (output.innerText.length < 13) {
      output.innerText += clickCal; /* Append Numbers (Digits) */
    } 
  });
});




/// SECTION-2: MATH OPERATORS & PERFORM OPERATIONS --> "[data-operator]":
const operatorButtons = document.querySelectorAll(".data-operator");

operatorButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const clickCal = button.innerText;

    if (clickCal === "-") {
      output.innerText -= clickCal;
    } else if (clickCal === "+") {
      output.innerText += clickCal;
      return;
    } else if (clickCal === "÷") {
      output.innerText /= clickCal;
    } else if (clickCal === "x") {
      output.innerText *= clickCal;
    } else if (clickCal === "%") {
      output.innerText = String(Number(output.innerText) / 100);
      return;
      // Equals clickCal
    } else if (clickCal === "=") {
      output.innerText = clickCal;
    } 
  });
});

      //SECTION 2B: PERFORM MATH and OUTPUT RESULTS WHEN "=" is pressed:

//   compute() {
//     this.result = this.prev + this.current;
// }




//SECTION-3: BACKSPACE -- ⬅️ "[data-del]", onclick.replace('AC', '⬅️') and then delete(remove) last number, when no numbers -> return to 0 -> '[cal-screen]' and 'AC' -> 

let clearCal = document.getElementById("operatorBack");
let clickCount = 0
let operators = ['+', '-', '%', '*', '/', '÷']


clearCal.addEventListener("click", function () {
clickCount ++;

  /* RETURNS to AC (Clear) */
  if (clickCount === 0 || operatorButtons === '=') {
    clearCal.textContent = 'AC';
    clickCount = 0;
  } 
  else if (output.textContent.toString().length === 0) {
    output.textContent = 0;
    clearCal.textContent = 'AC';
    clickCount = 0;
  }
  /* Replaces AC with ⬅️, until textContent '0' or '=' operations */
  else if (clickCount > 0 && operators.includes(operatorButtons)) {
    clearCal.textContent = '⬅️'
    /* Remove Last Element - Add Code: */
    output.textContent.toString().slice(0, -1)
    }

  //   else if (operation === '⬅️') {
  //     operation.onclick.replace("AC", "⬅️");
  //   }
});




// CREATE VALUE FOR  +/-

let posNeg = document.getElementById("operatorPosNeg");

posNeg.addEventListener("click", function () {
  const number = document.getElementById("operatorPosNeg");
  if (clickCal === "-") {
    output.innerText = clickCal;
  } else if (clickCal === "+") {
    let parenthesisValue = (output.innerText = clickCal);
    return "(" + "-{clickCal}" + ")";
  }
});



// UNRELATED SURPRISE - 🧮 -  NOT XSS BUT KINDA FUN :) 
