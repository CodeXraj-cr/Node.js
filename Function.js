// A function in JavaScript is a block of reusable code that performs
//  a specific task. It executes when it is called or invoked.

// For example, suppose you want to print "Hello Raj" five times. Instead of writing the same 
//  code five times, you can create one function and call it five times.



function addition() {
    let a = 10;
    let b = 20;

    console.log(a + b);
}

addition();

// An arrow function is a shorter way to write a function in JavaScript.

// It uses the => symbol.

// const functionName = (parameters) => {
//     // Code
// };

const add = (a, b) => {
    return a + b;
};

console.log(add(10, 20));