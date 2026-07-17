console.log("ZeroWaste Connect Loaded Successfully");
function calculateImpact(){

let meals = document.getElementById("mealInput").value;

if(meals==="" || meals<=0){

document.getElementById("result").innerHTML="⚠ Please enter a valid number.";

return;

}

document.getElementById("result").innerHTML=

`🍽 Your donation can feed approximately <b>${meals}</b> people.<br><br>

🌍 Together we can reduce food waste and build a better community. ❤️`;

}
const donationForm = document.getElementById("donationForm");

if(donationForm){

donationForm.addEventListener("submit",function(e){

e.preventDefault();

let donor=document.getElementById("donor").value;

let location=document.getElementById("location").value;

let category=document.getElementById("category").value;

let quantity=document.getElementById("quantity").value;

let expiry=document.getElementById("expiry").value;

let notes=document.getElementById("notes").value;

let donation={

donor,
location,
category,
quantity,
expiry,
notes

};

let donations=JSON.parse(localStorage.getItem("donations")) || [];

donations.push(donation);

localStorage.setItem("donations",JSON.stringify(donations));

document.getElementById("message").innerHTML="✅ Food Donation Submitted Successfully!";

donationForm.reset();

});

}
const foodContainer=document.getElementById("foodContainer");

if(foodContainer){

let donations=JSON.parse(localStorage.getItem("donations")) || [];

displayDonations(donations);

function displayDonations(data){

foodContainer.innerHTML="";

if(data.length===0){

foodContainer.innerHTML="<h2>No Food Donations Available</h2>";

return;

}

data.forEach(food=>{

foodContainer.innerHTML+=`

<div class="food-card">

<h3>${food.category}</h3>

<p><b>Donor:</b> ${food.donor}</p>

<p><b>Location:</b> ${food.location}</p>

<p><b>Meal Boxes:</b> ${food.quantity}</p>

<p><b>Expiry:</b> ${food.expiry}</p>

<p>${food.notes}</p>

</div>

`;

});

}

document.getElementById("searchFood").addEventListener("keyup",function(){

let value=this.value.toLowerCase();

let filtered=donations.filter(food=>

food.category.toLowerCase().includes(value) ||

food.location.toLowerCase().includes(value)

);

displayDonations(filtered);

});

}
const volunteerForm=document.getElementById("volunteerForm");

if(volunteerForm){

volunteerForm.addEventListener("submit",function(e){

e.preventDefault();

let volunteers=JSON.parse(localStorage.getItem("volunteers")) || [];

volunteers.push({

name:volName.value,

phone:volPhone.value,

city:volCity.value,

availability:availability.value,

reason:reason.value

});

localStorage.setItem("volunteers",JSON.stringify(volunteers));

volunteerMessage.innerHTML="🎉 Thank you for joining ZeroWaste Connect!";

volunteerForm.reset();

});

}
const donationCount=document.getElementById("donationCount");

if(donationCount){

let donations=JSON.parse(localStorage.getItem("donations")) || [];

let volunteers=JSON.parse(localStorage.getItem("volunteers")) || [];

let totalMeals=0;

donations.forEach(item=>{

totalMeals+=Number(item.quantity);

});

donationCount.innerHTML=donations.length;

document.getElementById("volunteerCountPage").innerHTML=volunteers.length;

document.getElementById("mealCountPage").innerHTML=totalMeals;

}
const contactForm=document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",function(e){

e.preventDefault();

document.getElementById("contactSuccess").innerHTML=

"✅ Thank you! Your message has been sent successfully.";

contactForm.reset();

});

}
const themeBtn=document.getElementById("themeToggle");

if(themeBtn){

themeBtn.onclick=function(){

document.body.classList.toggle("dark-mode");

themeBtn.innerHTML=
document.body.classList.contains("dark-mode")?"☀":"🌙";

}

}