let welcomeEL = document.getElementById("welcome-el");

let fName = "Lisa, ";
let greeting = "Welcome to the FS Home Page";

let fullGreeting = fName + greeting;

// welcomeEL.innerText = fullGreeting;

welcomeEL.innerText = fullGreeting;

// welcomeEL.innerText = fName + greeting;

fullGreeting += " 👋";

welcomeEL.innerText = fullGreeting;