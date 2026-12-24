//filter method
 const mynums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
 const newnums=mynums.filter((num)=>{
   return num>4;
 })
 console.log(newnums);

 const newnums2 =[];

 //forEach method 
 mynums.forEach((num)=>{
   if(num>4){
     newnums2.push(num);
   }
});
console.log(newnums2);

//filter method with objects
const books =[{title: "Book 1", author: "Author 1", year: 2001,genre: "Fiction"}, {title: "Book 2", author: "Author 2", year: 2005,genre: "Non-Fiction"}, {title: "Book 3", author: "Author 3", year: 2010,genre: "Fiction"}, {title: "Book 4", author: "Author 4", year: 2015,genre: "Non-Fiction"}, {title: "Book 5", author: "Author 5", year: 2020,genre: "Fiction"}, {title: "Book 6", author: "Author 6", year: 2025,genre: "Non-Fiction"}, {title: "Book 7", author: "Author 7", year: 2030,genre: "Fiction"}];
const newbooks=books.filter((book)=>{
  return book.year>2010;
});
console.log(newbooks);

//filter method with objects and multiple conditions

const newbooks2=books.filter((book)=>{
  return book.year>2010 && book.genre==="Fiction";
});
console.log(newbooks2);