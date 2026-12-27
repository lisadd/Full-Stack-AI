//Output
let output = document.getElementById('output')



// CountUp Button
let countUp = document.getElementById('count-up');

countUp.addEventListener('click', function() {
    const number = document.getElementById('output')
    const val = parseInt(number.innerText);  // Converts text to number
    number.innerText = val + 1;
})



// CountDown Button
let countDown = document.getElementById('count-down');

countDown.addEventListener("click", function () {
  const number = document.getElementById('output');
  const val = parseInt(number.innerText); // Converts text to number
  number.innerText = val - 1;
});



// Clear Button
let clearButton = document.getElementById('clear-button')
clearButton.addEventListener('click', function() {
    output.innerText = 0;
})