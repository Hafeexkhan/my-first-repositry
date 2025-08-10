// program 05 //

let a = 4;
if (++a === 5) {
    alert("given condition for variable a is true")
}

let b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true")
}

let c = 12;
if (c++ === 13) {
    alert("condtion 1 is true")
}
if (c === 13) {
    alert("condition 2 is true")
}
if (++c < 14) {
    alert("condition 3 is true")
}
if (c === 14) {
    alert("condition 4 is true")
}

// program d.//

let materialCost = 20000;
let laborCost = 2000;
let totalCost = materialCost + laborCost;

if (totalCost === materialCost + laborCost) {
    alert("The Both costs are Equal")
}

// program e.//

let num1 = +prompt("enter first number");
let num2 = +prompt("enter secondl number");

if (num1 === num2) {
    alert("True")
} else {
    alert("false")
}

