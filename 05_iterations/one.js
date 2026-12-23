// for loop

for (let index = 0; index < 10; index++) {
  const element = index;
  if(element == 5){
    console.log("5 is best number");
  }
  console.log("The element is " + element);
}

for (let i = 0; i <= 10; i++) {
 for (let j = 0; j <= 10; j++) {
  // console.log("The element is " + i + " and " + j);
  console.log(i+" * " + j + " = " + i*j);
 }
}

let myArray = ["apple", "banana", "cherry", "date"];
for (let i = 0; i < myArray.length; i++) {
 const element = myArray[i];
 console.log("The element is " + element);
}

// break and continue
for (let index = 0; index <= 10; index++) {
  if(index == 5){
    console.log("5 detected");
    break;
  } 
  console.log("The element is " + index);
} 

for (let index = 0; index <= 10; index++) {
  if(index == 5){
    console.log("5 continue");
    continue;
  }
  console.log("The element is " + index);
}

// while loop

let i = 0;
while (i <= 10) {
  console.log("Value of index is " + i);
  i = i + 3;
}

let myArray2 = ["apple", "banana", "cherry", "date"];
let arr = 0;
while (arr < myArray2.length) {
  console.log("Value is " + myArray2[arr]);
  arr = arr + 1;
}

// do while loop
let score = 11;
do {
  console.log("Value of index is " + score);
  score = score + 3;
} while (score <= 10);

// for of loop
const  myArray3 = ["1" , "2", "3", "4"];
for (const element of myArray3) {
  console.log("Value is " + element);
}

const myString = "Hello";
for (const char of myString) {
  console.log("Character is " + char);
}
