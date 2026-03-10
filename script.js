const form = document.getElementById("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");

const strength = document.getElementById("strength");
const togglePassword = document.getElementById("togglePassword");


// Name validation
nameInput.addEventListener("input", () => {

if(nameInput.value.length < 3){
nameError.textContent="Name must be at least 3 characters";
}else{
nameError.textContent="";
}

});


// Email validation
emailInput.addEventListener("input", () => {

const pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!pattern.test(emailInput.value)){
emailError.textContent="Invalid email";
}else{
emailError.textContent="";
}

});


// Phone validation
phoneInput.addEventListener("input", () => {

const phonePattern=/^[0-9]{10}$/;

if(!phonePattern.test(phoneInput.value)){
phoneError.textContent="Enter 10 digit phone";
}else{
phoneError.textContent="";
}

});


// Password strength
passwordInput.addEventListener("input", () => {

let val=passwordInput.value;

if(val.length < 6){
strength.textContent="Weak Password";
strength.style.color="red";
}

else if(val.match(/[A-Z]/) && val.match(/[0-9]/)){
strength.textContent="Strong Password";
strength.style.color="green";
}

else{
strength.textContent="Medium Password";
strength.style.color="orange";
}

});


// show hide password
togglePassword.addEventListener("click", () => {

if(passwordInput.type==="password"){
passwordInput.type="text";
togglePassword.textContent="Hide";
}else{
passwordInput.type="password";
togglePassword.textContent="Show";
}

});


// submit form
form.addEventListener("submit", (e)=>{

e.preventDefault();

const data={
name:nameInput.value,
email:emailInput.value,
phone:phoneInput.value,
password:passwordInput.value
};

let submissions=JSON.parse(localStorage.getItem("submissions")) || [];

submissions.push(data);

localStorage.setItem("submissions", JSON.stringify(submissions));

alert("Form submitted!");

form.reset();

});