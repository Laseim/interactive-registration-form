const form = document.getElementById("registrationform");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmpassword");

const usernameError =  document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPassword = document.getElementById("confirmPasswordError");


username.required = true;
username.minLength = 3;


email.required= = true; 

password.required = true; 
password.minLength = 8;
password.pattern = "(?=.*[a-z])(?=.*[A-Z](?=.*[0-9].*";


confirmPassword.required = true;