// Truthy and Falsy Values
// falsy values :- false, 0, "", null, undefined, NaN,BigInt(0), -0
// truthy values :- "0", "false", true, 1, " ", [], {}, function(){}, any non-zero number


const userEmail = "dp573211@gmail.com";

if (userEmail) {
  console.log("You have an email address");
}else {
  console.log("You do not have an email address");
}

const emptyString = {};
if(Object.  keys(emptyString).length === 0) {
  console.log("The string is empty");
}else {
  console.log("The string is not empty");
} 

//Nullish Coalescing Operator (??)
// The nullish coalescing operator (??) is a logical operator that returns its right-hand side operand when its left-hand side operand is null or undefined, and otherwise returns its left-hand side operand.

const userAge = null;
const defaultAge = 25;
const age = userAge ?? defaultAge; 
console.log(age); // Output: 25

let name = null;
let text = "missing";
let result = name ?? text;
console.log("The name is " + result); // Output: missing

// Ternary Operator
// The ternary operator is a shorthand way of writing an if-else statement. It takes three operands: a condition, an expression to execute if the condition is true, and an expression to execute if the condition is false.  
// condition ? expressionIfTrue : expressionIfFalse

const iceTeaPrice = 100;
const iceTeaMessage = iceTeaPrice > 50 ? "Ice tea is expensive." : "Ice tea is affordable.";
console.log(iceTeaMessage); // Output: Ice tea is expensive.

const isLoggedIn = true;
const message = isLoggedIn ? "Welcome back!" : "Please log in.";
console.log(message); // Output: Welcome back!
