// A string in JavaScript is a data type used to store and represent a sequence of characters,
//  such as letters, numbers, symbols, and spaces.

// In simple words: Anything written inside quotation marks (" ", ' ', or backticks) is generally treated as a strin

let Name = "Raj";
let college = 'Techno College';
let message = `Hello World`;

console.log(Nameame);
console.log(college);
console.log(message);

// Backticks allow us to insert variables directly into a string.

let name = "Raj";
let age = 19;

console.log(`My name is ${name} and I am ${age} years old.`);

// My name is Raj and I am 19 years old.

// The length property returns the total number of characters in a string, including spaces.

let yame = "JavaScript";

console.log(yameame.length);

// Accessing Characters
// We can access individual characters using their index.

// Remember: String indexing starts from 0.

let hame = "Raj";

console.log(hameame[0]);
console.log(hame[1]);
console.log(hameame[2]);

// Important String Methods

// toUpperCase()
// toLowerCase()
// slice()
// Extracts a part of a string.
// substring()
// replace()
// Replaces a specified part of a string.

// trim()
// Removes whitespace from the beginning and end of a string.

// includes()
// Checks whether a string contains a particular word or character.

// It returns true or false.

// indexOf()
// Returns the index of the first occurrence of a specified character or word.

// . concat()
// Joins two or more strings.

// charAt()
// Returns the character at a specified index.

// String Concatenation
// Concatenation means joining two or more strings together.





// Strings Are Immutable
// In JavaScript, strings are immutable. 
// This means we cannot directly change an individual character of an existing string.


let namee = "Raj";

name[0] = "B";

console.log(namee);