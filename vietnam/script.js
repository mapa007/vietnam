const tripDate = new Date("Apr 28, 2026 00:00:00").getTime();

setInterval(function(){

let now = new Date().getTime();

let distance = tripDate-now;

let days = Math.floor(distance/(1000*60*60*24));

document.getElementById("countdown").innerHTML =
"Trip starts in "+days+" days";

},1000);


function split(){

let amount=document.getElementById("amount").value;

let people=document.getElementById("people").value;

let share=amount/people;

document.getElementById("result").innerHTML="Each person pays: "+share;

}