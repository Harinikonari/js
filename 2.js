/* variables
   1. declaration let x;
   2.assignment x=100; */
   
   /* integers
   let x;
   x=100;
   console.log(x);
   console.log(`the x value is ${x}`);
   console.log(typeof x);

   //strings
   let name="harini";
   console.log(name);
   console.log(typeof name);

   //boolean
   let online=true;
   console.log(online);
   console.log(typeof online);  */

let name="harini";
let age=20;
let btech=true;
let email="harinikonari@gmail.com";
/*console.log(`my name is ${name}`);
console.log(`i am ${age} years old`);
console.log(`harini parsuing btech: ${btech}`);
console.log(`my email is ${email}`); */

document.getElementById("p1").textContent= `my name is ${name}`;
document.getElementById("p2").textContent= `i am ${age} years old`;
document.getElementById("p3").textContent= `she is parsuing btech:${btech}`;
document.getElementById("p4").textContent= `my email is: ${email}`;
