/*let student=true;
if(student){
    console.log("yes, student");
}
else{
    console.log("not a student");
}  */


    /*  let x=18;
if(x>=18){
    console.log("eligible for voting");
}
else{
    console.log("not eligible for voting");
}  */


    //nested if
 /*let age=18;
 let haslicence=false;
 if(age >=18){
    console.log("have rights to drive");
 
 if(haslicence){
    console.log("have licence");
 }
  else{
    console.log("don't have licence");
  }
}
 else{
    console.log("don't have rights to drive");
 }*/



    //else if

   /* let age=100;
    if(age==18){
        console.log("eligible");
    }
      else if(age<=0){
        console.log("age can't be below 0");
      }
      else if(age==100){
        console.log("you are too old");
      }
    else{
        console.log("not eligible");
    } */


        const input=document.getElementById("input");
        const button=document.getElementById("button");
        const result=document.getElementById("result");
        let age;
         button.onclick = function(){
            age = input.value;
            age = Number(age);
          
            if(age<=0){
        result.textContent="age can't be below 0";
    }
      else if(age==100){
        result.textContent= "too old";
      }
      else if(age>=18){
        result.textContent="eligible";
      }
    else{
        result.textContent="not eligible";
    } 
         }