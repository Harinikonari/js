let isstudent=false;
let result=isstudent? "you are a student" : "you are not a student";
console.log(result);


let amount=200;
let discount=amount>=100? 10:0;
//console.log(`your total is ${amount-amount*(discount/100)}`);
document.getElementById("amount").textContent=`your total is ${amount-amount*(discount/100)}`;