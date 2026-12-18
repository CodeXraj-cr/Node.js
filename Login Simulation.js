// Login

let username= prompt("Enter Usernme")

let password= prompt("Enter Password")

function login(username,password){
    return new Promise((resolve, reject)=>{
        if(username==="Raj8" && password==="Raj123"){
            resolve("Login Done!")
        }else{
            reject("Not Allowed")
        }
    });
} 

login(username,password)
.then((result)=>{
    console.log(result)
});
login(username,password)
 .catch((error)=>{
    console.log(error)
 });
