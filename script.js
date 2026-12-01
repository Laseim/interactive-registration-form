// input elements
const form = document.getElementById("registrationForm");

const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Error message
const usernameError =  document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

// passing reqierments 
username.required = true;
username.minLength = 3;


email.required = true; 

password.required = true; 
password.minLength = 8;
password.pattern = "(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9]).*";

confirmPassword.required = true;


// validity
window.addEventListener("DOMContentLoaded", () => {
    const savedUsername = localStorage.getItem("username");

    if (savedUsername) {
        username.value = savedUsername;
    }
});

function validateUsername() {
    if (username.validity.valueMissing) {
        usernameError.textContent = "Username is required.";
    } else if (username.validity.tooShort) {
        usernameError.textContent = "Username must be at least 3 characters.";
    } else {
        usernameError.textContent = "";
    }

    return username.validity.valid;
}


function validateEmail() {
    if (email.validity.valueMissing) {
        emailError.textContent = "Email is required.";
    } else if (email.validity.typeMismatch) {
        emailError.textContent = "Please enter a valid email address.";
    } else {
        emailError.textContent = "";
    }

    return email.validity.valid;
}


function validatePassword() {
    if (password.validity.valueMissing) {
        passwordError.textContent = "Password is required.";
    } else if (password.validity.tooShort) {
        passwordError.textContent = "Password must be at least 8 characters.";
    } else if (password.validity.patternMismatch) {
        passwordError.textContent =
            "Password must include an uppercase letter, lowercase letter, and number.";
    } else {
        passwordError.textContent = "";
    }

    return password.validity.valid;
}


function validateConfirmPassword() {
    // Clear any previous custom error
    confirmPassword.setCustomValidity("");

    if (confirmPassword.validity.valueMissing) {
        confirmPasswordError.textContent = "Please confirm your password.";
    } else if (confirmPassword.value !== password.value) {
        confirmPassword.setCustomValidity("Passwords do not match.");
        confirmPasswordError.textContent = "Passwords do not match.";
    } else {
        confirmPasswordError.textContent = "";
    }

    return confirmPassword.validity.valid;
}


// Event listener
username.addEventListener("input", validateUsername);

email.addEventListener("input", validateEmail);

password.addEventListener("input", () => {
    validatePassword();
    validateConfirmPassword();
});

confirmPassword.addEventListener("input", validateConfirmPassword);


// Form submission 
form.addEventListener("submit", (event) => {
    event.preventDefault();

// Perform final validation on all fields
    const isUsernameValid = validateUsername();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmPasswordValid = validateConfirmPassword();


// check fields are valid
    if (
        isUsernameValid &&
        isEmailValid &&
        isPasswordValid &&
        isConfirmPasswordValid
    ) {


// Display success message
    alert("Registration successful!");

// Save username to localStorage
    localStorage.setItem("username", username.value);

// Reset the form
    form.reset(); 

// Clear error messages
    usernameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    confirmPasswordError.textContent = "";

} else {
// Find and focus on the first invalid field
    const fields = [
    [username, isUsernameValid],
    [email, isEmailValid],
    [password, isPasswordValid],
    [confirmPassword, isConfirmPasswordValid]
];

const firstInvalidField = fields.find(field => !field[1]);

        if (firstInvalidField) {
            firstInvalidField[0].focus();
        }
    }
});

function updateInputStyle(input, isValid) {
    if (isValid) {
        input.classList.add("valid");
        input.classList.remove("invalid");
    } else {
        input.classList.add("invalid");
        input.classList.remove("valid");
    }
}


