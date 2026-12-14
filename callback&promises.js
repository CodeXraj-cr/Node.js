// A callback function is a function
//  that is passed as an argument to another function and executed later by that function.
console.log("Raj")



setTimeout(()=>{
    console.log("Print after some time ")
}, 3000);

console.log("End")
function hello(){
    console.log("Hi");
}

function greet(callback){
    setTimeout(callback,4000);
}

greet(hello);


//Promises

// Promises are one of the most important concepts in modern JavaScript, 
// especially for Frontend, Backend (Node.js), API calls and asynchronous programming.

// let myPromise = new Promise((resolve, reject) => {

//     // Asynchronous operation

// });

let pom1= new Promise((resolve, reject)=>{


    let sucess= true;

    if(sucess){
        resolve("Login ")
    }
    else{
        reject("Not Login")
    }
});

pom1.then((result)=>{
    console.log(result)
});
pom1.catch((error)=>{
    console.log(error)
});
pom1.finally(()=>{
    console.log("Finished")
});



// Promise with setTimeout()

let myPromise = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Hi");
    }, 2000);

});

myPromise.then((result) => {
    console.log(result);
});





