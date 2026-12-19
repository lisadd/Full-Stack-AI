// document.getElementById("count").innerHTML = 5

// START HERE:
// Puts "countTotal" value into a reusable variable 'countEL'
let countEl = document.getElementById("countTotal");

let count = 0;

// count = count + console.log(count);

function increment() {
  count += 1;
  // --> print to screen "countTotal"
  //   console.log(count);
  //   countEl.textContent = count;
  countEl.innerText = count; /*changes what is displayed on webpage per "countTotal" */
};


function decrement() {
//   count -= 1;
  // --> print to screen "countTotal"
  if (count > 0) {
    count -= 1;
    //  console.log(count);
    // countEl.textContent = count;
    countEl.innerText = count; /*changes what is displayed on webpage per "countTotal" */
  }
}

function save() {
//Logs to developer console
  console.log("Saved count:", count);

}












// let lapsCompleted = 0;
// function incLaps() {
//     lapsCompleted += 1;
//     return lapsCompleted;
// }

// console.log(incLaps())
// console.log(incLaps());
// console.log(incLaps());