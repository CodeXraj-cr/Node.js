// // An Array in JavaScript is a special variable that is used to store multiple values in a single variable.

// let students = ["Raj", "Amit", "Rahul"];


let fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log(fruits[0]); 
console.log(fruits[1]);
console.log(fruits[2]);


// Updating Array Elements

let fruitss = ["Apple", "Banana", "Mango"];

fruits[1] = "Orange";

console.log(fruitss);


// Methods

// Method	Description
// length	Returns the total number of elements
// push()	Adds an element at the end
// pop()	Removes the last element
// shift()	Removes the first element
// unshift()	Adds an element at the beginning
// indexOf()	Returns the index of an element
// includes()	Checks whether an element exists
// slice()	Returns a portion of an array
// splice()	Adds or removes elements
// join()	Converts array elements into a string
// reverse()	Reverses the array
// sort()	Sorts the array


// Looping Through an Array

let courses= [ "B.Tech", "BBA","BCA","M.Tech", "MCA"]


for( let i=0;i<courses.length;i++){
    console.log(courses[i])
}

