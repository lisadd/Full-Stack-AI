//When the user clicks the purchase button, renders out an error message: "Something went wrong, please try again"

let errorPara = document.getElementById("error");
// console.log(errorPara)

function purchase() {
    console.log("button clicked")
    // errorMessage = console.log("Something went wrong, please try again")
    errorPara.textContent = "Something went wrong, please try again";

}