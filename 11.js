const checkbox = document.getElementById("checkbox");
const visa = document.getElementById("visa");
const mastercard = document.getElementById("mastercard");
const paypal = document.getElementById("paypal");
const submit = document.getElementById("submit");
const result = document.getElementById("result");
const payresult = document.getElementById("payresult");
submit.onclick=function(){
    if(checkbox.checked){
        result.textContent="your subscribed";
    }
    else{
         result.textContent="your not subscribed";
    }

    if(visa.checked){
         payresult.textContent="you are paying with visa";
    }
    else if(mastercard.checked){
        payresult.textContent="you are paying with mastercard";
    }
    else if(paypal.checked){
        payresult.textContent="you are paying with paypal";
    }
    else{
        payresult.textContent="you must select one paymentOPTION";
    }
}
