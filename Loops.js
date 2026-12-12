// In simple words: A loop helps us repeat the same
//  task multiple times without writing the same code
//   again and again.

//   Types of loops in JavaScript
// JavaScript mainly provides these loops:
// 1. for loop
// 2. while loop
// 3. do-while loop
// 4. for...of loop
// 5. for...in loop


for(let i=0;i<10;i++){
    console.log(i)
}


let obj= {
    "Name": "Raj",
    "age":19
}

for(const key in obj){
    const element = obj[key];
    console.log(key)
    console.log(key,element)

}

i=0;
 while(i<6){
    console.log(i);
    i++;
 }


i=0;
 do{
    console.log(i)
    i++
 }while(i<8);


 // Factorial

 let n = 5;
let fact = 1;

for (let i = 1; i <= n; i++) {
    fact = fact * i;
}

console.log("Factorial =", fact);