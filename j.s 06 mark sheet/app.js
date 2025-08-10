// Student Mark Sheet //

let English = +prompt("Enter your Marks of English subject");
let urdu = +prompt("Enter your Marks of Urdu subject");
let  islamiyat= +prompt("Enter your Marks of islamiyat subject");
let physics = +prompt("Enter your Marks of physics subject");
let maths = +prompt("Enter your Marks of maths subject");
let islamicstudy= +prompt("Enter your Marks of islamicstudy subject");

let totalmarks = +prompt("Enter Total Marks")

let obtaindmarks = English + urdu + islamiyat + physics + maths + islamicstudy;
let percentage = (obtaindmarks / totalmarks )* 100 ;

if (percentage >= 80) { grad = "A One"
    remarks = "Excellent"
} else if (percentage <= 70) {
    grad = "A"
    remarks = "Good"
} else if (percentage >= 60) {
    gard = "B"
    remarks = "You need to improve"
} else if (percentage < 50 ) {
    grad = "Fail"
    remarks = "Sorry"
} 

document.write ("<h2>Mark Sheet</h2>");
document.write ("Total marks: " + totalmarks + "</br>");
document.write ("Mraks Obtaind: " + obtaindmarks + "</br>");
document.write("Percentage: " + percentage + "</br>");
document.write ("Garde: " + grad + "</br>");
document.write ("Remarks: " + remarks + "</br>");
