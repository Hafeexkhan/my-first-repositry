var Qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "M-PHILL", "PHD"]

var listDiv = document.getElementById("Qulification-list");

for (let i = 0; i < Qualifications.length; i++) {
    listDiv.innerHTML += (i + 1) + ") " + Qualifications[i] + "</br>"
    
    
}