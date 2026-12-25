let firstNumber
let operation
let lastNumber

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


// Numbers  - Class - ".numbers":
elNumber.forEach((number, index) => {
    console.log(index + " : " + number)
    number.addEventListener('click', () => {
        // console.log(number.innerText)
        elDisplay.innerText = number.innerText

    })
})


// Operators - Class - ".operators":
elOperator.forEach((operator, index) => {
    console.log(index + " : " + operator)
    operator.addEventListener('click', () => {
        // console.log(operator.innerText)
        elDisplay.innerText = operator.innerText
    })
})


// Equal Sign- ID - "equals":
const equal = elEqual.textContent
console.log(equal)
    

// Clear (AC) - ID - "clear":
const ac = elClear.textContent
console.log(ac)



