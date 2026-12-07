console.log("Helo")

// A variable is like a container that stores data.
// var is the older way of declaring variables in JavaScript.
// You can change its value and redeclare it.

var a=2;
var b=9;

console.log(a+b)

// let is used when you want to create a 
// variable whose value can change.
// But you cannot declare the same variable twice in the same scope.

// const means constant.

// It is used when you don't want to reassign a variable after declaring it.

const country = "India";

console.log(country);

// Scope means where a variable can be accessed in your code.

{
    let x = 10;
    const y = 20;
    var z = 30;
}

console.log(z); // 30

// console.log(x); // Error
// console.log(y); // Error

let list ={
    "name":"Raj",
    "Age":19
};

console.log(list);