//let randomnum =Math.floor( Math.random()*6);
//console.log(randomnum);
//let max=100;
//let min=50;
//let randomnum =Math.floor( Math.random()* (max - min)) + min;
//console.log(randomnum);

const button = document.getElementById("button");
const lable1 = document.getElementById("lable1");
const lable2 = document.getElementById("lable2");
const lable3 = document.getElementById("lable3");
const min = 1;
const max=6;
let randomnum1;
let randomnum2;
let randomnum3;
button.onclick = function(){
    randomnum1 = Math.floor(Math.random()*max)+min;
     randomnum2 = Math.floor(Math.random()*max)+min;
      randomnum3 = Math.floor(Math.random()*max)+min;
    lable1.textContent = randomnum1;
     lable2.textContent = randomnum2;
      lable3.textContent = randomnum3;
}



