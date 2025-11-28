let PI=3.14;
let radius;
let circumference;
//radius=window.prompt("enter the radius");
//radius=Number(radius);

//console.log(circumference);
//document.getElementById("h1").textContent = `the radius is ${radius}`;
document.getElementById("submit").onclick = function(){
    radius=document.getElementById("input").value;
    radius=Number(radius);
circumference=2*PI*radius;
document.getElementById("h3").textContent= ` the circumference is ${circumference} cm`;
}