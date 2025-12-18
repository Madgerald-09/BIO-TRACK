// static/staff_login.js
document.addEventListener('DOMContentLoaded', function() {
    // Form elements
    const staffLoginForm = document.getElementById('staffLoginForm');
    const staffUsername = document.getElementById('staffUsername');
    const staffPassword = document.getElementById('staffPassword');
    const togglePasswordBtn = document.getElementById('toggleStaffPassword');
    const lgaSelect = document.getElementById('lga');
    const ministrySelect = document.getElementById('ministry');
    const departmentSelect = document.getElementById('department');
    const officeSelect = document.getElementById('office');
    const staffSignInBtn = document.getElementById('staffSignIn');
    const forgotPasswordLink = document.getElementById('forgotPassword');
    const notificationContainer = document.getElementById('notificationContainer');

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', function() {
        const type = staffPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        staffPassword.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });

    // Show notification function
    function showNotification(message, type = 'success') {
        // Clear previous notifications
        notificationContainer.innerHTML = '';
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Set color based on type
        if (type === 'error') {
            notification.style.backgroundColor = '#e74c3c';
        } else if (type === 'warning') {
            notification.style.backgroundColor = '#f39c12';
        } else {
            notification.style.backgroundColor = '#2ecc71';
        }
        
        // Add to container
        notificationContainer.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Form validation
    function validateForm() {
        let isValid = true;
        
        if (!staffUsername.value.trim()) {
            showNotification('Please enter your username', 'error');
            isValid = false;
        }
        
        if (!staffPassword.value) {
            showNotification('Please enter your password', 'error');
            isValid = false;
        }
        
        if (lgaSelect.value === '' || lgaSelect.value === null) {
            showNotification('Please select your LGA', 'error');
            isValid = false;
        }
        
        if (ministrySelect.value === '' || ministrySelect.value === null) {
            showNotification('Please select your Ministry', 'error');
            isValid = false;
        }
        
        if (departmentSelect.value === '' || departmentSelect.value === null) {
            showNotification('Please select your Department', 'error');
            isValid = false;
        }
        
        if (officeSelect.value === '' || officeSelect.value === null) {
            showNotification('Please select your Office', 'error');
            isValid = false;
        }
        
        return isValid;
    }

    // Form submission
    staffLoginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        if (validateForm()) {
            // Show loading state
            staffSignInBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
            staffSignInBtn.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                // In a real application, you would make an API call to your Django backend
                console.log('Staff Login Data:', {
                    username: staffUsername.value,
                    password: staffPassword.value,
                    lga: lgaSelect.value,
                    ministry: ministrySelect.value,
                    department: departmentSelect.value,
                    office: officeSelect.value
                });
                
                showNotification('Login successful! Redirecting to dashboard...');

                // Reset button
                staffSignInBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In';
                staffSignInBtn.disabled = false;

                // Redirect to staff dashboard after 1.5 seconds
                setTimeout(() => {
                    window.location.href = 'staff_dashboard.html';
                }, 1500);
            }, 2000);
        }
    });

    // Forgot password functionality
    forgotPasswordLink.addEventListener('click', function(event) {
        event.preventDefault();
        
        if (staffUsername.value.trim()) {
            showNotification(`Password reset link sent to ${staffUsername.value}@biotrack.org`, 'warning');
        } else {
            showNotification('Please enter your username first', 'error');
            staffUsername.focus();
        }
    });

    // Form field validation on blur
    const formInputs = [staffUsername, staffPassword, lgaSelect, ministrySelect, departmentSelect, officeSelect];
    
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '' && this.hasAttribute('required')) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#e0e6ed';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = '#3498db';
        });
    });

    // Initialize select styling
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
        select.addEventListener('change', function() {
            if (this.value) {
                this.style.color = '#2c3e50';
            }
        });
    });

    console.log('Staff Login Page Loaded');
});