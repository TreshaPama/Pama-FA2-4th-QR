function calculateSubtotal(service, sessions) {
let price = 0;

switch(service) {
case "Dental Check-up":
price = 850;
break;
case "Eye Check-up":
price = 900;
break;
case "Physical Exam":
price = 800;
break;
default:
return "Service not found";
}

return price * sessions;
}

function calculateDiscount(total, type) {
if (type == "PWD/Senior") {
return total * 0.15;
} else {
return 0;
}
}

function printSummary() {

let name = document.getElementById("name").value;
let idnum = document.getElementById("idnum").value;
let service = document.getElementById("service").value;
let sessions = Number(document.getElementById("sessions").value);
let type = document.getElementById("type").value;

let subtotal = calculateSubtotal(service, sessions);
let discount = calculateDiscount(subtotal, type);
let total = subtotal - discount;

let serviceLabel = "";

switch(service) {
case "Dental Check-up":
serviceLabel = "Dental Check-up (PHP 850)";
break;
case "Eye Check-up":
serviceLabel = "Eye Check-up (PHP 900)";
break;
case "Physical Exam":
serviceLabel = "Physical Exam (PHP 800)";
break;
}

document.getElementById("output").innerHTML =
"Name: " + name + "<br>" +
"Grade & Section: " + idnum + "<br>" +
"Order: " + serviceLabel + "<br>" +
"Quantity: " + sessions + "<br>" +
"Subtotal: PHP " + subtotal + "<br>" +
"Discount: PHP " + discount + "<br>" +
"Total: PHP " + total + "<br><br>" +
"Thank you for booking with us!";

return false;
}
