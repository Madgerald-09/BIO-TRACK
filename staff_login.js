// static/staff_login.js - Simplified version without strict validation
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
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Add to container
        notificationContainer.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Form validation - SIMPLIFIED
    function validateForm() {
        let isValid = true;
        let errorMessage = '';
        
        // Only check if fields are filled, no email format validation
        if (!staffUsername.value.trim()) {
            errorMessage = 'Please enter your username';
            isValid = false;
        }
        
        if (!staffPassword.value) {
            errorMessage = 'Please enter your password';
            isValid = false;
        }
        
        if (!lgaSelect.value) {
            errorMessage = 'Please select your LGA (Local Government Area)';
            isValid = false;
        }
        
        if (!ministrySelect.value) {
            errorMessage = 'Please select your Ministry';
            isValid = false;
        }
        
        if (!departmentSelect.value) {
            errorMessage = 'Please select your Department';
            isValid = false;
        }
        
        if (!officeSelect.value) {
            errorMessage = 'Please select your Office/Unit';
            isValid = false;
        }
        
        if (!isValid) {
            showNotification(errorMessage, 'error');
        }
        
        return isValid;
    }

    // Form submission - SIMPLIFIED
    staffLoginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        if (validateForm()) {
            // Show loading state
            staffSignInBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
            staffSignInBtn.disabled = true;
            staffSignInBtn.classList.add('loading');
            
            // Simulate API call delay
            setTimeout(() => {
                // Create user data object
                const userData = {
                    username: staffUsername.value.trim(),
                    lga: lgaSelect.options[lgaSelect.selectedIndex].text,
                    ministry: ministrySelect.options[ministrySelect.selectedIndex].text,
                    department: departmentSelect.options[departmentSelect.selectedIndex].text,
                    office: officeSelect.options[officeSelect.selectedIndex].text,
                    loginTime: new Date().toLocaleString(),
                    isAuthenticated: true
                };
                
                // Log the data (for debugging)
                console.log('Staff Login Data:', userData);
                
                // Store user data in localStorage for dashboard access
                localStorage.setItem('staffUserData', JSON.stringify(userData));
                
                // Show success message
                showNotification(`Welcome back, ${userData.username}!`, 'success');
                
                // Reset button
                setTimeout(() => {
                    staffSignInBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign In';
                    staffSignInBtn.disabled = false;
                    staffSignInBtn.classList.remove('loading');
                    
                    // REDIRECT TO STAFF DASHBOARD
                    window.location.href = 'staff_dashboard.html';
                }, 1500);
            }, 2000);
        }
    });

    // Forgot password functionality - SIMPLIFIED
    forgotPasswordLink.addEventListener('click', function(event) {
        event.preventDefault();
        
        if (staffUsername.value.trim()) {
            showNotification(`Password reset instructions sent to your registered email`, 'warning');
        } else {
            showNotification('Please enter your username first', 'error');
            staffUsername.focus();
        }
    });

    // Form field validation on blur - SIMPLIFIED
    const formInputs = [staffUsername, staffPassword, lgaSelect, ministrySelect, departmentSelect, officeSelect];
    
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '' && this.hasAttribute('required')) {
                this.style.borderColor = '#e74c3c';
                this.style.boxShadow = '0 0 0 2px rgba(231, 76, 60, 0.2)';
            } else {
                this.style.borderColor = '#e0e6ed';
                this.style.boxShadow = 'none';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = '#3498db';
            this.style.boxShadow = '0 0 0 2px rgba(52, 152, 219, 0.2)';
        });
    });

    // Initialize select styling
    const selects = document.querySelectorAll('select');
    selects.forEach(select => {
        select.addEventListener('change', function() {
            if (this.value) {
                this.style.color = '#2c3e50';
                this.style.borderColor = '#3498db';
            }
        });
        
        // Add hover effect
        select.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 0 0 2px rgba(52, 152, 219, 0.1)';
        });
        
        select.addEventListener('mouseleave', function() {
            if (!this.matches(':focus')) {
                this.style.boxShadow = 'none';
            }
        });
    });

    // Add shake animation for errors
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);

    // Demo credentials suggestion (optional, not strict)
    setTimeout(() => {
        // Optional: Show a demo suggestion (can be removed)
        if (!staffUsername.value && !staffPassword.value) {
            showNotification('Tip: Enter your username and password to login', 'warning');
        }
    }, 3000);

    // Auto-fill demo credentials on double-click for testing
    staffUsername.addEventListener('dblclick', function() {
        this.value = 'staff123';
        staffPassword.value = 'password123';
        lgaSelect.value = 'umuahia-north';
        ministrySelect.value = 'health';
        departmentSelect.value = 'public-health';
        officeSelect.value = 'lga-health-office';
        
        // Trigger change events
        lgaSelect.dispatchEvent(new Event('change'));
        ministrySelect.dispatchEvent(new Event('change'));
        departmentSelect.dispatchEvent(new Event('change'));
        officeSelect.dispatchEvent(new Event('change'));
        
        showNotification('Credentials filled. Click Sign In to continue.', 'success');
    });

    console.log('BioTrack Staff Login Page Loaded');
});