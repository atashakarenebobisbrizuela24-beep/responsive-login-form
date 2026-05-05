const loginForm = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const rememberMeCheckbox = document.getElementById('rememberMe');

const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formError = document.getElementById('formError');
const successMessage = document.getElementById('successMessage');

/* Email validation regex pattern */
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates email format
 * @param {string} email - The email to validate
 * @returns {boolean} - True if valid, false otherwise
 */
function validateEmail(email) {
    // Control Structure: if/else
    if (email.trim() === '') {
        return { valid: false, message: 'Email is required' };
    }
    
    if (!emailPattern.test(email)) {
        return { valid: false, message: 'Please enter a valid email address' };
    }
    
    return { valid: true, message: '' };
}

/**
 * Validates password strength
 * @param {string} password - The password to validate
 * @returns {object} - Object with valid flag and message
 */
function validatePassword(password) {
    // Data Type: String
    const passwordLength = password.length;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    
    if (password.trim() === '') {
        return { valid: false, message: 'Password is required' };
    }

    if (passwordLength < 8) {
        return { valid: false, message: 'Password must be at least 8 characters long' };
    }

    // At this point password meets the minimum requirement (length >= 8).
    // Character variety is optional, but if the password only contains one
    // character type it's considered weak — show a warning but allow submission.
    const categoryCount = [hasUpperCase, hasLowerCase, hasNumber, hasSpecial].filter(Boolean).length;
    if (categoryCount <= 1) {
        return { valid: true, warning: 'Password is weak, try another', message: '' };
    }

    return { valid: true, message: '' };
}

/**
 * Displays error message for a field
 * @param {HTMLElement} errorElement - The error message element
 * @param {string} message - The error message
 */
function showError(errorElement, message) {
    // DOM Manipulation
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

/**
 * Hides error message for a field
 * @param {HTMLElement} errorElement - The error message element
 */
function hideError(errorElement) {
    // DOM Manipulation
    errorElement.textContent = '';
    errorElement.classList.remove('show');
}

/**
 * Clears all error and success messages
 */
function clearMessages() {
    hideError(emailError);
    hideError(passwordError);
    formError.textContent = '';
    formError.classList.remove('show');
    successMessage.classList.remove('show');
}

/**
 * Saves login credentials to localStorage
 * @param {string} email - User email
 * @param {boolean} rememberMe - Remember me flag
 */
function saveCredentials(email, rememberMe) {
    // LocalStorage: Storing data in browser
    if (rememberMe) {
        localStorage.setItem('savedEmail', email);
        localStorage.setItem('rememberMe', 'true');
    } else {
        localStorage.removeItem('savedEmail');
        localStorage.setItem('rememberMe', 'false');
    }
}

/**
 * Loads saved credentials from localStorage
 */
function loadCredentials() {
    // LocalStorage: Retrieving data from browser
    const savedEmail = localStorage.getItem('savedEmail');
    const rememberMe = localStorage.getItem('rememberMe') === 'true';
    
    // Data Type: Boolean
    if (savedEmail && rememberMe) {
        emailInput.value = savedEmail;
        rememberMeCheckbox.checked = true;
    }
}

/**
 * Simulates successful form submission
 */
function handleSuccessfulLogin() {
    // DOM Manipulation: Show success message
    successMessage.classList.add('show');
    
    // Clear form fields
    loginForm.reset();
    
    // Save credentials if "Remember me" is checked
    saveCredentials(
        emailInput.value,
        rememberMeCheckbox.checked
    );
    
    // Asynchronous: Simulate sending data to server
    setTimeout(() => {
        // Data Type: Object - Simulating API response
        const loginData = {
            email: emailInput.value,
            timestamp: new Date().toISOString(),
            success: true
        };
        
        console.log('Login data:', loginData);
        
        // Hide success message after delay
        successMessage.classList.remove('show');
    }, 2000); // 2000 milliseconds
}

emailInput.addEventListener('blur', function() {
    // Event: blur - When user leaves the field
    const result = validateEmail(this.value);
    
    // Control Structure: if/else
    if (!result.valid) {
        showError(emailError, result.message);
    } else {
        hideError(emailError);
    }
});


emailInput.addEventListener('focus', function() {
    // Event: focus - When user enters the field
    hideError(emailError);
});

passwordInput.addEventListener('blur', function() {
    // Event: blur
    const result = validatePassword(this.value);

    if (!result.valid) {
        showError(passwordError, result.message);
    } else if (result.warning) {
        // Show warning but do not block submission
        showError(passwordError, result.warning);
    } else {
        hideError(passwordError);
    }
});

passwordInput.addEventListener('focus', function() {
    // Event: focus
    hideError(passwordError);
});


loginForm.addEventListener('submit', function(e) {
    // Event: submit - When user clicks submit button
    e.preventDefault(); // Prevent default form submission
    
    // Clear previous messages
    clearMessages();
    
    // Validate email
    const emailResult = validateEmail(emailInput.value);
    
    // Validate password
    const passwordResult = validatePassword(passwordInput.value);
    
    // Control Structure: Check validation results
    let hasError = false;
    
    if (!emailResult.valid) {
        showError(emailError, emailResult.message);
        hasError = true;
    }
    
    if (!passwordResult.valid) {
        showError(passwordError, passwordResult.message);
        hasError = true;
    } else if (passwordResult.warning) {
        // Show weak password warning but allow submission
        showError(passwordError, passwordResult.warning);
    }
    
    // If there are errors, display form error and stop
    if (hasError) {
        formError.textContent = 'Please fix the errors above before submitting';
        formError.classList.add('show');
        return; // Exit function
    }
    
    // Array: Simulating user data
    const userData = [
        {
            email: emailInput.value,
            password: passwordInput.value,
            rememberMe: rememberMeCheckbox.checked
        }
    ];
    
    console.log('User attempting login:', userData[0]);
    
    // Disable submit button during submission
    loginForm.querySelector('.submit-btn').disabled = true;
    
    // Asynchronous: Simulate server request
    setTimeout(() => {
        handleSuccessfulLogin();
        // Re-enable submit button
        loginForm.querySelector('.submit-btn').disabled = false;
    }, 1000); // 1000 milliseconds delay
});

document.addEventListener('DOMContentLoaded', function() {
    // Event: DOMContentLoaded - When DOM is ready
    console.log('Page loaded - Checking for saved credentials');
    loadCredentials();
});

passwordInput.addEventListener('keypress', function(e) {
    // Event: keypress
    if (e.key === 'Enter') {
        loginForm.dispatchEvent(new Event('submit'));
    }
});

console.log('Login form script loaded successfully');
console.log('Variables initialized:', {
    form: loginForm,
    email: emailInput,
    password: passwordInput
});

/* ===== Password show/hide toggle (uses Unicons classes) ===== */
const toggleIcon = document.querySelector('.toggle');
const passwordField = document.querySelector('.input-box input');
if (toggleIcon && passwordField) {
    toggleIcon.addEventListener('click', () => {
        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            toggleIcon.classList.remove('uil-eye-slash');
            toggleIcon.classList.add('uil-eye');
            toggleIcon.setAttribute('aria-label', 'Hide password');
        } else {
            passwordField.type = 'password';
            toggleIcon.classList.remove('uil-eye');
            toggleIcon.classList.add('uil-eye-slash');
            toggleIcon.setAttribute('aria-label', 'Show password');
        }
    });
}