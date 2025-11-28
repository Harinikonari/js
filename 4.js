/*there are 2 ways
  1.easy way = window prompt
  2.professional way = html text box */
    
  //easy way

     /* let username;
  username = window.prompt("what's your user name");
  console.log(username); */

//professional way
let username;
 document.getElementById("submit").onclick = function(){
     username = document.getElementById("input").value;
     document.getElementById("h1").textContent= `hello ${username}`;
 }
