// Calculatore //

let num1 = +prompt("Enter first Number");
let num2 = +prompt("Enter second Number");

let opraters = prompt("Enter a oprater('+', '-', '*', '%', '/',)");
let result ;

if (opraters === "+") {
    result = num1 + num2;
} else if (opraters === "-") {
    result = num1 - num2;
} else if (opraters === "*") {
    result = num1 * num2;
} else if (opraters === "/") {
    result = num1 / num2;
} else if (opraters === "%") {
    result = num1 % num2;
} else {
   result = "invalid oprater"
} alert ("Result :" + result);
