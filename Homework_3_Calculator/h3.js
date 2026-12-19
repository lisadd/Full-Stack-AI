const output = document.getElementById("cal-screen");

// SECTION --> NUMBERS TO SCREEN - STOP AT 13 Integers ("cal-screen")
const numberButtons = document.querySelectorAll(".math");

numberButtons.forEach((button) => {
  button.addEventListener("click", function () {
    const clickCal = button.innerText;

    // Ignore the "+/-" button since it also has the "math" class
    if (clickCal === "+/-") return;

    // Replace the initial "0", otherwise append the new digit - Do not allow more than 13 numbers to screen
    if (output.innerText === "0") {
      output.innerText = clickCal;
    } else if (output.innerText.length < 13) {
      output.innerText += clickCal;
    }
  });
});

/// SECTION ---> CONVERT OPERATORS & PERFORM OPERATIONS:
const operatorButtons = document.querySelectorAll(".operator");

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
      // Only allow one . point.
    } else if (clickCal === "." && output.innerText.includes(".")) {
      return;
    }
  });
});

// Backspace -- ⬅️ Use -- Once Length = 0 and Return "output" to O.

let cleCal = document.getElementById("operatorBack");

posNeg.addEventListener("click", function () {
  const number = document.getElementById("operatorBack");
  if (clickCal === "-") {
    output.innerText = clickCal;
  } else if (clickCal === "AC") {
    output.innerText = "0";
    return;
  }
});

// Create a value for +/-

let posNeg = document.getElementById("operatorPosNeg");

posNeg.addEventListener("click", function () {
  const number = document.getElementById("operatorPosNeg");
  if (clickCal === "-") {
    output.innerText = clickCal;
  } else if (clickCal === "+") {
    let parenValue = (output.innerText = clickCal);
    return "(" + "-{clickCal}" + ")";
  }
});

/// SECTION ---> MATH OPERATORS:

// const operatorButtons2 = document.querySelectorAll(".operator");

// operatorButtons.forEach((button) => {
//   button.addEventListener("click", function () {
//     const clickedValue = button.innerText;

//   });
// });
