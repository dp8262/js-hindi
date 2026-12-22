// if statement
// < , > , <= , >= , == , != , === , !==
// 

let x = 10;
if (x > 5) {
    console.log("x is greater than 5");
}else {
    console.log("x is less than or equal to 5");
}

const score = 85;
if (score >= 90) {
    console.log("Grade: A");  
}else if (score >= 80) {
    console.log("Grade: B");
}

const balance = 1000;
if (balance < 0) {
    console.log("Your account is overdrawn.");
}else if (balance < 100) {
    console.log("Your account balance is low.");
}else {
    console.log("Your account balance is sufficient.");
}


const userLoggedIn = true;
const debitCardLinked = true;


if (userLoggedIn && debitCardLinked) {
    console.log("You can make a purchase.");
} else {
    console.log("Please log in and link your debit card to make a purchase.");
}

const loggedInFromGoogle = false;
const loggedInFromFacebook = true;
if (loggedInFromGoogle || loggedInFromFacebook) {
    console.log("You can access your account.");
} else {
    console.log("Please log in to access your account.");
}