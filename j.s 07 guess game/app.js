// Guess Game //

let secretnumber = 7;
let userguess = +prompt("Guess The Correct Number (1 to 10)")

if (userguess === 7) {
    alert("Bingo! Correcr answer.")
} else if (userguess + 1 === secretnumber) {
    alert("Ops! Close Enoghe To The Correct Answer")
}
else if (userguess - 1 === secretnumber) {
    alert("Ops! Close Enoghe To The Correct Answer")
}

else {
    alert("Wrong Guess, Try Agin")
}
