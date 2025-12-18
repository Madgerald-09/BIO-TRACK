// static/admin_login.js
document.addEventListener('DOMContentLoaded', function() {
    // Form elements
    const adminLoginForm = document.getElementById('adminLoginForm');
    const adminUsername = document.getElementById('adminUsername');
    const adminPassword = document.getElementById('adminPassword');
    const togglePasswordBtn = document.getElementById('toggleAdminPassword');
    const adminLgaSelect = document.getElementById('adminLGA');
    const adminMinistrySelect = document.getElementById('adminMinistry');
    const adminDepartmentSelect = document.getElementById('adminDepartment');
    const adminOfficeSelect = document.getElementById('adminOffice');
    const fingerprintToggle = document.getElementById('fingerprintToggle');
    const facialVerificationToggle = document.getElementById('facialVerificationToggle');
    const fingerprintOption = document.getElementById('fingerprintOption');
    const facialVerificationOption = document.getElementById('facialVerificationOption');
    const adminSignInBtn = document.getElementById('adminSignIn');
    const adminNotificationContainer = document.getElementById('adminNotificationContainer');

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', function() {
        const type = adminPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        adminPassword.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });

    // Show notification function
    function showAdminNotification(message, type = 'success') {
        // Clear previous notifications
        adminNotificationContainer.innerHTML = '';
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Set color based on type
        if (type === 'error') {
            notification.style.backgroundColor = '#e74c3c';
        } else if (type === 'warning') {
            notification.style.backgroundColor = '#f39c12';
        } else if (type === 'info') {
            notification.style.backgroundColor = '#3498db';
        } else {
            notification.style.backgroundColor = '#2ecc71';
        }
        
        // Add to container
        adminNotificationContainer.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Toggle verification options
    fingerprintOption.addEventListener('click', function() {
        fingerprintToggle.checked = !fingerprintToggle.checked;
        updateVerificationStatus();
    });

    facialVerificationOption.addEventListener('click', function() {
        facialVerificationToggle.checked = !facialVerificationToggle.checked;
        updateVerificationStatus();
    });

    function updateVerificationStatus() {
        if (fingerprintToggle.checked) {
            fingerprintOption.style.borderColor = '#2ecc71';
            fingerprintOption.style.backgroundColor = '#f8fff9';
        } else {
            fingerprintOption.style.borderColor = '#dfe6e9';
            fingerprintOption.style.backgroundColor = 'transparent';
        }
        
        if (facialVerificationToggle.checked) {
            facialVerificationOption.style.borderColor = '#2ecc71';
            facialVerificationOption.style.backgroundColor = '#f8fff9';
        } else {
            facialVerificationOption.style.borderColor = '#dfe6e9';
            facialVerificationOption.style.backgroundColor = 'transparent';
        }
    }

    // Simulate fingerprint verification
    function simulateFingerprintVerification() {
        return new Promise((resolve) => {
            showAdminNotification('Scanning fingerprint... Please place your finger on the scanner', 'info');
            
            setTimeout(() => {
                // Simulate success 80% of the time
                const success = Math.random() > 0.2;
                if (success) {
                    resolve(true);
                    showAdminNotification('Fingerprint verified successfully!', 'success');
                } else {
                    resolve(false);
                    showAdminNotification('Fingerprint verification failed. Please try again.', 'error');
                }
            }, 2000);
        });
    }

    // Simulate facial verification
    function simulateFacialVerification() {
        return new Promise((resolve) => {
            showAdminNotification('Starting facial recognition... Please look at the camera', 'info');
            
            setTimeout(() => {
                // Simulate success 85% of the time
                const success = Math.random() > 0.15;
                if (success) {
                    resolve(true);
                    showAdminNotification('Facial verification successful!', 'success');
                } else {
                    resolve(false);
                    showAdminNotification('Facial verification failed. Please try again.', 'error');
                }
            }, 3000);
        });
    }

    // Form validation
    function validateAdminForm() {
        let isValid = true;
        
        if (!adminUsername.value.trim()) {
            showAdminNotification('Please enter your admin username', 'error');
            isValid = false;
        }
        
        if (!adminPassword.value) {
            showAdminNotification('Please enter your admin password', 'error');
            isValid = false;
        }
        
        if (adminLgaSelect.value === '' || adminLgaSelect.value === null) {
            showAdminNotification('Please select your LGA', 'error');
            isValid = false;
        }
        
        if (adminMinistrySelect.value === '' || adminMinistrySelect.value === null) {
            showAdminNotification('Please select your Ministry', 'error');
            isValid = false;
        }
        
        if (adminDepartmentSelect.value === '' || adminDepartmentSelect.value === null) {
            showAdminNotification('Please select your Department', 'error');
            isValid = false;
        }
        
        if (adminOfficeSelect.value === '' || adminOfficeSelect.value === null) {
            showAdminNotification('Please select your Office', 'error');
            isValid = false;
        }
        
        // At least one verification method should be selected
        if (!fingerprintToggle.checked && !facialVerificationToggle.checked) {
            showAdminNotification('Please enable at least one verification method', 'error');
            isValid = false;
        }
        
        return isValid;
    }

    // Form submission
    adminLoginForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        if (validateAdminForm()) {
            // Show loading state
            adminSignInBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Verifying...';
            adminSignInBtn.disabled = true;
            
            try {
                let verificationPassed = false;
                
                // Perform verification based on selected methods
                if (fingerprintToggle.checked) {
                    const fingerprintResult = await simulateFingerprintVerification();
                    if (fingerprintResult) {
                        verificationPassed = true;
                    }
                }
                
                if (facialVerificationToggle.checked && !verificationPassed) {
                    const facialResult = await simulateFacialVerification();
                    if (facialResult) {
                        verificationPassed = true;
                    }
                }
                
                if (verificationPassed) {
                    // In a real application, you would make an API call to your Django backend
                    console.log('Admin Login Data:', {
                        username: adminUsername.value,
                        password: adminPassword.value,
                        lga: adminLgaSelect.value,
                        ministry: adminMinistrySelect.value,
                        department: adminDepartmentSelect.value,
                        office: adminOfficeSelect.value,
                        fingerprint: fingerprintToggle.checked,
                        facial: facialVerificationToggle.checked
                    });
                    
                    showAdminNotification('Admin verification complete! Redirecting to admin dashboard...', 'success');
                    
                    // In a real app, you would redirect to the admin dashboard
                    // setTimeout(() => {
                    //     window.location.href = '/admin-dashboard/';
                    // }, 2000);
                } else {
                    showAdminNotification('Admin verification failed. Please try again.', 'error');
                }
            } catch (error) {
                showAdminNotification('An error occurred during verification', 'error');
                console.error('Verification error:', error);
            } finally {
                // Reset button
                adminSignInBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign in';
                adminSignInBtn.disabled = false;
            }
        }
    });

    // Form field validation on blur
    const adminFormInputs = [adminUsername, adminPassword, adminLgaSelect, adminMinistrySelect, adminDepartmentSelect, adminOfficeSelect];
    
    adminFormInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '' && this.hasAttribute('required')) {
                this.style.borderColor = '#e74c3c';
            } else {
                this.style.borderColor = '#dfe6e9';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = '#2ecc71';
        });
    });

    // Initialize select styling
    const adminSelects = document.querySelectorAll('select');
    adminSelects.forEach(select => {
        select.addEventListener('change', function() {
            if (this.value) {
                this.style.color = '#2c3e50';
            }
        });
    });

    // Initialize verification status
    updateVerificationStatus();

    console.log('Admin Login Page Loaded');
});