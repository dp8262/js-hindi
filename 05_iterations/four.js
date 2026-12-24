//map method
const myNumber=[1,2,3,4,5,6,7,8,9,10];
const newNumber=myNumber.map((num)=>{
  return num+10;
});
console.log(newNumber);// [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]

//map method with chaining
const newNumber2= myNumber.map((num)=>{
  
    return num*10;
 
  }).map((num)=>{
    return num+10;
  }).filter((num)=>{
    return num>=40;
  });
console.log(newNumber2);// [40, 50, 60, 70, 80, 90, 100, 110]

//Reduce method
const myNumbers=[1,2,3,4,5,6,7,8,9,10];
const sum=myNumbers.reduce((acc,num)=>{
  return acc+num;
},0);
console.log(sum);// 55

//Reduce method with arrow function
const sum2=myNumbers.reduce((acc,num)=>
   acc+num
,2);
console.log(sum2);// 57

//Reduce method with objects
const shoppingCart=[{item: "item 1", price: 10}, {item: "item 2", price: 20}, {item: "item 3", price: 30}, {item: "item 4", price: 40}, {item: "item 5", price: 50}];
const totalPrice=shoppingCart.reduce((acc,item)=>{
  return acc+item.price;
},0);
console.log(totalPrice);// 150