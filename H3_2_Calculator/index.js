let firstNumber = '';
let operation = '';
let lastNumber = '';

// DOM VARIABLES
const elDisplay = document.getElementById('display')
const elNumber = document.querySelectorAll('.numbers')
const elOperator = document.querySelectorAll('.operators')
const elEqual = document.getElementById('equals')
const elClear = document.getElementById('clear')


// ID - "display"
// const screen = elDisplay.textContent
// const screen = elDisplay.innerHTML
const screen = elDisplay.innerText
console.log(screen)


// Numbers - Class - ".numbers"
elNumber.forEach((number) => {
  // console.log(index + " : " + number)
  number.addEventListener("click", () => {
    // console.log(number.innerText)
    // elDisplay.innerText = firstNumber.innerText
    if (operation === '') {
      firstNumber += number.innerText;
      elDisplay.innerText = firstNumber;
    } 
    else if (operation !== '') {
      lastNumber += number.innerText;
      elDisplay.innerText = lastNumber;
    }
  });
});


// Operators - Class - ".operators"
elOperator.forEach((operator) => {
  // console.log(index + " : " + operator)
  operator.addEventListener("click", () => {
    // console.log(operator.innerText)
    // elDisplay.innerText = operator.innerText
    // if (firstNumber !== '' && operation === null) {
    operation = operator.innerText;
    elDisplay.innerText = operation;
    // }
  });
});


// Equal Sign- ID - "equals":
const equal = elEqual.textContent
console.log(equal)
    

// Clear (AC) - ID - "clear":
// const ac = elClear.textContent
// console.log(ac)

elClear.addEventListener('click', () => {
  const firstNumber = '';
  let operation;
  const lastNumber = '';
  elDisplay.innerText = 0;
})

