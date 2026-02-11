document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassword = document.getElementById('togglePassword');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');

    // Toggle Password Visibility
    if (togglePassword) {
        togglePassword.addEventListener('click', function () {
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);

            // Toggle classes
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }

    // Email Validation (Google style)
    const validateEmail = (email) => {
        const regex = /^[a-z0-9]+[\._]?[a-z0-9]+[@]\w+[.]\w{2,3}$/;
        return regex.test(email);
    };

    // Password Validation
    const validatePassword = (password) => {
        // Min 8 chars, 1 upper, 1 lower, 1 number, 1 special
        const minLength = /.{8,}/;
        const upper = /[A-Z]/;
        const lower = /[a-z]/;
        const number = /[0-9]/;
        const special = /[ !@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/;

        return minLength.test(password) &&
            upper.test(password) &&
            lower.test(password) &&
            number.test(password) &&
            special.test(password);
    };

    // Real-time validation
    emailInput.addEventListener('input', () => {
        if (validateEmail(emailInput.value)) {
            emailError.style.display = 'none';
            emailInput.style.borderColor = '#10b981'; // Green for valid
        } else {
            // Only show error on blur or submit usually, but real-time feedback asked?
            // "Show error message if email is invalid" -> let's show on blur to avoid annoyance while typing
            // But let's reset border color on input
            emailInput.style.borderColor = '#d1d5db';
        }
    });

    emailInput.addEventListener('blur', () => {
        if (!validateEmail(emailInput.value) && emailInput.value !== '') {
            emailError.style.display = 'block';
            emailInput.style.borderColor = '#dc2626';
        }
    });

    passwordInput.addEventListener('input', () => {
        // Real-time feedback for password complexity?
        // Requirement: "Show proper validation message if incorrect."
        if (validatePassword(passwordInput.value)) {
            passwordError.style.display = 'none';
            passwordInput.style.borderColor = '#10b981';
        } else {
            // Ideally show what's missing, but for now simple error msg on submit/blur
            passwordInput.style.borderColor = '#d1d5db';
        }
    });

    // Form Submission
    loginForm.addEventListener('submit', (e) => {
        let valid = true;

        if (!validateEmail(emailInput.value)) {
            e.preventDefault(); // Prevent submission
            emailError.style.display = 'block';
            emailInput.style.borderColor = '#dc2626';
            valid = false;
        } else {
            emailError.style.display = 'none';
        }

        if (!validatePassword(passwordInput.value)) {
            e.preventDefault(); // Prevent submission
            passwordError.style.display = 'block';
            passwordInput.style.borderColor = '#dc2626';
            valid = false;
        } else {
            passwordError.style.display = 'none';
        }

        if (!valid) {
            // Stop here
        }
    });
});
