//map function
const map=new Map();
map.set("name", "John");
map.set("age", 30);
map.set("city", "New York");
console.log("Map size is " + map.size);
for (const [key, value] of map) {
  console.log(key + " = " + value);
}

const myObject = { name: "John", age: 30, city: "New York" };
for (const key in myObject) {
  if (myObject.hasOwnProperty(key)) {
    console.log(key + " = " + myObject[key]);
  }
}

// object iteration

const myObject2 = {
  name: "John",
  age: 30,
  city: "New York"
};
for (const key in myObject2) {
  if (myObject2.hasOwnProperty(key)) {
    console.log(key + " = " + myObject2[key]);
  }
}

// array iteration
const programmingLanguages = ["JavaScript", "Python", "Java", "C++"];
for(const key in programmingLanguages){
  console.log("Index is " + key + " and value is " + programmingLanguages[key]);
}

// forEach function
const codingLanguages = ["JavaScript", "Python", "Java", "C++"];
codingLanguages.forEach((item) => {
  console.log("Value is " + item);
});

// forEach function with index and array
codingLanguages.forEach((item, index, array) => {
console.log("Value is " + item + " and index is " + index + " and array is " + array);
});

// function to print array values
function printArray(arr){
  arr.forEach((item) => {
    console.log("Value is " + item);
  });
}

// forEach function with object
const mycoding=[{language: "JavaScript", level: "Intermediate"}, {language: "Python", level: "Beginner"}, {language: "Java", level: "Advanced"}];
mycoding.forEach((item) => {
  console.log("Language is " + item.language + " and level is " + item.level);
});

