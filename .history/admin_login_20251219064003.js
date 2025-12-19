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
    const testLoginBtn = document.getElementById('testLoginBtn');
    
    // Scanner elements
    const fingerprintScanner = document.getElementById('fingerprintScanner');
    const facialScanner = document.getElementById('facialScanner');
    const startFingerprintScan = document.getElementById('startFingerprintScan');
    const cancelFingerprintScan = document.getElementById('cancelFingerprintScan');
    const startFacialScan = document.getElementById('startFacialScan');
    const cancelFacialScan = document.getElementById('cancelFacialScan');
    const closeScannerButtons = document.querySelectorAll('.close-scanner');
    
    // Status elements
    const fingerprintStatus = document.getElementById('fingerprintStatus');
    const facialStatus = document.getElementById('facialStatus');
    
    // Verification states
    let fingerprintVerified = false;
    let facialVerified = false;
    let currentScanActive = false;

    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', function() {
        const type = adminPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        adminPassword.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });

    // Enhanced notification function
    function showAdminNotification(message, type = 'success', duration = 5000) {
        // Clear previous notifications
        adminNotificationContainer.innerHTML = '';
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
        // Add icon based on type
        let icon = '';
        switch(type) {
            case 'success': icon = 'check-circle'; break;
            case 'error': icon = 'exclamation-circle'; break;
            case 'warning': icon = 'exclamation-triangle'; break;
            case 'info': icon = 'info-circle'; break;
        }
        
        notification.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
        `;
        
        // Add to container
        adminNotificationContainer.appendChild(notification);
        
        // Remove after duration
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }

    // Scanner functions
    function openScanner(scannerType) {
        if (currentScanActive) return;
        
        const scanner = scannerType === 'fingerprint' ? fingerprintScanner : facialScanner;
        scanner.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeScanner(scannerType) {
        const scanner = scannerType === 'fingerprint' ? fingerprintScanner : facialScanner;
        scanner.style.display = 'none';
        document.body.style.overflow = 'auto';
        currentScanActive = false;
        
        // Reset progress
        const progressFill = scanner.querySelector('.progress-fill');
        const progressText = scanner.querySelector('.progress-text span');
        if (progressFill) progressFill.style.width = '0%';
        if (progressText) progressText.textContent = '0%';
    }

    // Toggle verification options with scanner opening
    fingerprintOption.addEventListener('click', function() {
        if (!fingerprintToggle.checked) {
            openScanner('fingerprint');
        } else {
            fingerprintToggle.checked = false;
            fingerprintVerified = false;
            updateVerificationStatus();
        }
    });

    facialVerificationOption.addEventListener('click', function() {
        if (!facialVerificationToggle.checked) {
            openScanner('facial');
        } else {
            facialVerificationToggle.checked = false;
            facialVerified = false;
            updateVerificationStatus();
        }
    });

    fingerprintToggle.addEventListener('change', function() {
        if (this.checked && !fingerprintVerified) {
            openScanner('fingerprint');
        }
    });

    facialVerificationToggle.addEventListener('change', function() {
        if (this.checked && !facialVerified) {
            openScanner('facial');
        }
    });

    // Close scanner buttons
    closeScannerButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const scanner = this.closest('.scanner-modal');
            const scannerType = scanner.id === 'fingerprintScanner' ? 'fingerprint' : 'facial';
            closeScanner(scannerType);
        });
    });

    // Start fingerprint scan
    startFingerprintScan.addEventListener('click', async function() {
        if (currentScanActive) return;
        currentScanActive = true;
        
        const progressFill = fingerprintScanner.querySelector('.progress-fill');
        const progressText = fingerprintScanner.querySelector('.progress-text span');
        const fingerprintSensor = fingerprintScanner.querySelector('.fingerprint-sensor');
        
        fingerprintSensor.classList.add('scanner-active');
        this.disabled = true;
        cancelFingerprintScan.disabled = true;
        
        showAdminNotification('Starting fingerprint scan...', 'info', 2000);
        
        // Simulate scanning progress
        for (let i = 0; i <= 100; i += 2) {
            if (!currentScanActive) break;
            
            await new Promise(resolve => setTimeout(resolve, 50));
            progressFill.style.width = `${i}%`;
            progressText.textContent = `${i}%`;
            
            if (i === 100) {
                // Scan complete
                setTimeout(() => {
                    fingerprintVerified = true;
                    fingerprintToggle.checked = true;
                    updateVerificationStatus();
                    
                    showAdminNotification('Fingerprint verified successfully!', 'success');
                    
                    // Show success animation
                    fingerprintStatus.className = 'verification-status status-success';
                    fingerprintStatus.innerHTML = '<i class="fas fa-check"></i> Verified';
                    
                    closeScanner('fingerprint');
                    fingerprintSensor.classList.remove('scanner-active');
                }, 500);
            }
        }
        
        this.disabled = false;
        cancelFingerprintScan.disabled = false;
    });

    // Start facial scan
    startFacialScan.addEventListener('click', async function() {
        if (currentScanActive) return;
        currentScanActive = true;
        
        const progressFill = facialScanner.querySelector('.progress-fill');
        const progressText = facialScanner.querySelector('.progress-text span');
        
        this.disabled = true;
        cancelFacialScan.disabled = true;
        
        showAdminNotification('Initializing facial recognition...', 'info', 2000);
        
        // Simulate scanning progress
        for (let i = 0; i <= 100; i += 1) {
            if (!currentScanActive) break;
            
            await new Promise(resolve => setTimeout(resolve, 60));
            progressFill.style.width = `${i}%`;
            progressText.textContent = `${i}%`;
            
            if (i === 100) {
                // Scan complete
                setTimeout(() => {
                    facialVerified = true;
                    facialVerificationToggle.checked = true;
                    updateVerificationStatus();
                    
                    showAdminNotification('Facial recognition successful!', 'success');
                    
                    // Show success animation
                    facialStatus.className = 'verification-status status-success';
                    facialStatus.innerHTML = '<i class="fas fa-check"></i> Verified';
                    
                    closeScanner('facial');
                }, 500);
            }
        }
        
        this.disabled = false;
        cancelFacialScan.disabled = false;
    });

    // Cancel scans
    cancelFingerprintScan.addEventListener('click', function() {
        currentScanActive = false;
        showAdminNotification('Fingerprint scan cancelled', 'warning');
        closeScanner('fingerprint');
    });

    cancelFacialScan.addEventListener('click', function() {
        currentScanActive = false;
        showAdminNotification('Facial scan cancelled', 'warning');
        closeScanner('facial');
    });

    function updateVerificationStatus() {
        // Update fingerprint option
        if (fingerprintToggle.checked && fingerprintVerified) {
            fingerprintOption.style.borderColor = '#27ae60';
            fingerprintOption.style.backgroundColor = 'rgba(39, 174, 96, 0.05)';
        } else if (fingerprintToggle.checked && !fingerprintVerified) {
            fingerprintOption.style.borderColor = '#f39c12';
            fingerprintOption.style.backgroundColor = 'rgba(243, 156, 18, 0.05)';
        } else {
            fingerprintOption.style.borderColor = '#dfe6e9';
            fingerprintOption.style.backgroundColor = 'transparent';
        }
        
        // Update facial verification option
        if (facialVerificationToggle.checked && facialVerified) {
            facialVerificationOption.style.borderColor = '#27ae60';
            facialVerificationOption.style.backgroundColor = 'rgba(39, 174, 96, 0.05)';
        } else if (facialVerificationToggle.checked && !facialVerified) {
            facialVerificationOption.style.borderColor = '#f39c12';
            facialVerificationOption.style.backgroundColor = 'rgba(243, 156, 18, 0.05)';
        } else {
            facialVerificationOption.style.borderColor = '#dfe6e9';
            facialVerificationOption.style.backgroundColor = 'transparent';
        }
    }

    // Form validation
    function validateAdminForm() {
        let isValid = true;
        const errors = [];
        
        if (!adminUsername.value.trim()) {
            errors.push('Please enter your admin username');
            adminUsername.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            adminUsername.style.borderColor = '#2ecc71';
        }
        
        if (!adminPassword.value) {
            errors.push('Please enter your admin password');
            adminPassword.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            adminPassword.style.borderColor = '#2ecc71';
        }
        
        const selects = [adminLgaSelect, adminMinistrySelect, adminDepartmentSelect, adminOfficeSelect];
        const selectLabels = ['LGA', 'Ministry', 'Department', 'Office'];
        
        selects.forEach((select, index) => {
            if (!select.value) {
                errors.push(`Please select your ${selectLabels[index]}`);
                select.style.borderColor = '#e74c3c';
                isValid = false;
            } else {
                select.style.borderColor = '#2ecc71';
            }
        });
        
        // Check if at least one verification method is selected AND verified
        const fingerprintEnabled = fingerprintToggle.checked && fingerprintVerified;
        const facialEnabled = facialVerificationToggle.checked && facialVerified;
        
        if (!fingerprintEnabled && !facialEnabled) {
            errors.push('Please complete at least one identity verification method');
            isValid = false;
        }
        
        if (errors.length > 0) {
            showAdminNotification(errors[0], 'error');
        }
        
        return isValid;
    }

    // Simulate login process
    async function processAdminLogin() {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Simulate API call
                const mockUsers = [
                    { username: 'admin', password: 'password123', name: 'Super Admin' },
                    { username: 'john.doe', password: 'admin123', name: 'John Doe' },
                    { username: 'jane.smith', password: 'secure456', name: 'Jane Smith' }
                ];
                
                const user = mockUsers.find(u => 
                    u.username === adminUsername.value && 
                    u.password === adminPassword.value
                );
                
                if (user) {
                    resolve({
                        success: true,
                        user: user,
                        message: `Welcome back, ${user.name}!`
                    });
                } else {
                    resolve({
                        success: false,
                        message: 'Invalid username or password'
                    });
                }
            }, 1500);
        });
    }

    // Form submission
    adminLoginForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        if (validateAdminForm()) {
            // Show loading state
            const originalText = adminSignInBtn.innerHTML;
            adminSignInBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
            adminSignInBtn.disabled = true;
            
            try {
                // Process login
                const result = await processAdminLogin();
                
                if (result.success) {
                    showAdminNotification(result.message, 'success');
                    
                    // Success animation
                    adminSignInBtn.innerHTML = '<i class="fas fa-check"></i> Login Successful!';
                    adminSignInBtn.style.background = 'linear-gradient(135deg, #4caf50 0%, #2e7d32 100%)';
                    
                    // Redirect to admin dashboard after 2 seconds
                    setTimeout(() => {
                        window.location.href = 'admin_dashboard.html';
                    }, 2000);
                    
                } else {
                    showAdminNotification(result.message, 'error');
                    adminSignInBtn.innerHTML = originalText;
                    adminSignInBtn.disabled = false;
                }
                
            } catch (error) {
                showAdminNotification('Login failed. Please try again.', 'error');
                adminSignInBtn.innerHTML = originalText;
                adminSignInBtn.disabled = false;
                console.error('Login error:', error);
            }
        }
    });

    // Test login button
    testLoginBtn.addEventListener('click', function() {
        // Fill form with test data
        adminUsername.value = 'admin';
        adminPassword.value = 'password123';
        adminLgaSelect.value = 'admin-lga1';
        adminMinistrySelect.value = 'admin-health';
        adminDepartmentSelect.value = 'admin-research';
        adminOfficeSelect.value = 'admin-main';
        
        // Auto-verify biometrics for testing
        fingerprintVerified = true;
        facialVerified = true;
        fingerprintToggle.checked = true;
        facialVerificationToggle.checked = true;
        
        updateVerificationStatus();
        
        showAdminNotification('Test credentials loaded. Click "Sign in" to proceed.', 'info');
    });

    // Real-time form validation
    const adminFormInputs = [adminUsername, adminPassword, adminLgaSelect, adminMinistrySelect, adminDepartmentSelect, adminOfficeSelect];
    
    adminFormInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.style.borderColor = '#2ecc71';
            }
        });
        
        input.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.style.boxShadow = 'none';
        });
    });

    // Initialize select styling
    const adminSelects = document.querySelectorAll('select');
    adminSelects.forEach(select => {
        select.addEventListener('change', function() {
            if (this.value) {
                this.style.color = '#2c3e50';
                this.style.borderColor = '#2ecc71';
            }
        });
    });

    // Close scanner when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('scanner-modal')) {
            const scannerType = event.target.id === 'fingerprintScanner' ? 'fingerprint' : 'facial';
            closeScanner(scannerType);
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        // ESC key closes scanner
        if (event.key === 'Escape') {
            if (fingerprintScanner.style.display === 'flex') {
                closeScanner('fingerprint');
            }
            if (facialScanner.style.display === 'flex') {
                closeScanner('facial');
            }
        }
        
        // Enter key submits form when focus is on submit button
        if (event.key === 'Enter' && document.activeElement === adminSignInBtn) {
            adminLoginForm.dispatchEvent(new Event('submit'));
        }
    });

    // Initialize
    updateVerificationStatus();
    console.log('BioTrack Admin Login Page Loaded');
});