
let freeThrow = null;
let twoPointer = null;
let threePointer = null;

// Create Point Add Functions, free-throw, two-pointer, three-pointer

let homeScore = document.getElementById("score-home")
let guestScore = document.getElementById("score-guest")

homeTeam = 0;
guestTeam = 0;

function addOne(){
    if (guestScore === true && freeThrow === true) {
        guestTeam += 1;
        guestScore.textContent = guestTeam;
    }
    else if (homeScore === true && twoPointer === true) {
        homeTeam += 1;
        homeTeam.textContent = homeTeam;

    }

}

function addTwo() {
   if (guestScore === true && twoPointer === true) {
        guestTeam += 2;
        guestScore.textContent = guestTeam;
    }
    else if (homeScore === true && twoPointer === true) {
        homeTeam += 2;
        homeTeam.textContent = homeTeam;
    }
}

function addThree() {
    if (guestScore === true && threePointer === true) {
        guestTeam += 3;
        guestScore.textContent = guestTeam;
    }
    else if (homeScore === true && threePointer === true) {
        homeTeam += 3;
        homeTeam.textContent = homeTeam;
    }
}