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
    const adminSignInBtn = document.getElementById('adminSignIn');
    const adminNotificationContainer = document.getElementById('adminNotificationContainer');
    const testLoginBtn = document.getElementById('testLoginBtn');
    
    // Biometric elements
    const startFaceVerification = document.getElementById('startFaceVerification');
    const startFingerprintVerification = document.getElementById('startFingerprintVerification');
    const faceScannerModal = document.getElementById('faceScannerModal');
    const successModal = document.getElementById('successModal');
    const closeScannerButtons = document.querySelectorAll('.close-scanner');
    const startFaceScan = document.getElementById('startFaceScan');
    const cancelFaceScan = document.getElementById('cancelFaceScan');
    
    // Status elements
    const fingerprintStatus = document.getElementById('fingerprintStatus');
    const facialStatus = document.getElementById('facialStatus');
    
    // Verification states
    let biometricVerified = false;
    let selectedBiometricType = null; // 'face' or 'fingerprint'
    let currentScanActive = false;
    
    // Ministry-Department mapping for Abia State
    const ministryDepartments = {
        'Health': [
            'Public Health Department',
            'Hospital Services',
            'Medical Research & Training',
            'Primary Healthcare',
            'Disease Control'
        ],
        'Agriculture': [
            'Extension Services',
            'Agro-Processing',
            'Fisheries Department',
            'Livestock Development',
            'Crop Production'
        ],
        'Education': [
            'Primary Education',
            'Secondary Education',
            'Tertiary Education',
            'Quality Assurance',
            'Educational Planning'
        ],
        'Works': [
            'Road Construction',
            'Building Maintenance',
            'Urban Planning',
            'Project Monitoring',
            'Infrastructure Development'
        ],
        'Finance': [
            'Budget Department',
            'Treasury',
            'Audit Department',
            'Revenue Generation',
            'Accounts'
        ],
        'Justice': [
            'Legal Services',
            'Public Prosecution',
            'Judicial Support',
            'Legal Drafting',
            'ADR Department'
        ],
        'Environment': [
            'Environmental Protection',
            'Waste Management',
            'Forestry Department',
            'Climate Change',
            'Sanitation'
        ],
        'Women Affairs': [
            'Women Empowerment',
            'Child Development',
            'Social Welfare',
            'Gender Affairs',
            'Community Development'
        ]
    };
    
    // Office locations for Abia State
    const officeLocations = {
        'Head Office': 'Head Office, Government House, Umuahia',
        'Zonal Office': 'Zonal Office, Aba',
        'LGA Office': 'Local Government Secretariat',
        'Field Office': 'Field Operations Office',
        'Monitoring Office': 'Monitoring & Evaluation Office'
    };
    
    // Initialize ministry-department relationship
    adminMinistrySelect.addEventListener('change', function() {
        const selectedMinistry = this.value;
        const deptSelect = document.getElementById('adminDepartment');
        
        if (selectedMinistry && ministryDepartments[selectedMinistry]) {
            deptSelect.innerHTML = '<option value="" disabled selected>Select Department</option>';
            
            ministryDepartments[selectedMinistry].forEach(dept => {
                const option = document.createElement('option');
                option.value = dept.toLowerCase().replace(/\s+/g, '-');
                option.textContent = dept;
                deptSelect.appendChild(option);
            });
            
            deptSelect.disabled = false;
            deptSelect.style.borderColor = '#bbdefb';
        } else {
            deptSelect.innerHTML = '<option value="" selected>First select Ministry</option>';
            deptSelect.disabled = true;
        }
        
        updateSignInButton();
    });
    
    // Update office description on selection
    adminOfficeSelect.addEventListener('change', function() {
        const selectedOffice = this.value;
        if (officeLocations[selectedOffice]) {
            // Could add a tooltip or description here
            console.log(`Selected: ${officeLocations[selectedOffice]}`);
        }
    });
    
    // Toggle password visibility
    togglePasswordBtn.addEventListener('click', function() {
        const type = adminPassword.getAttribute('type') === 'password' ? 'text' : 'password';
        adminPassword.setAttribute('type', type);
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    });
    
    // Enhanced notification function
    function showAdminNotification(message, type = 'info', duration = 5000) {
        adminNotificationContainer.innerHTML = '';
        
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        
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
        
        adminNotificationContainer.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, duration);
    }
    
    // Update sign in button state
    function updateSignInButton() {
        const formValid = validateBasicForm();
        const biometricValid = biometricVerified;
        
        if (formValid && biometricValid) {
            adminSignInBtn.disabled = false;
            adminSignInBtn.innerHTML = '<i class="fas fa-sign-in-alt"></i> Sign in to Admin Dashboard';
        } else {
            adminSignInBtn.disabled = true;
            if (!formValid) {
                adminSignInBtn.innerHTML = '<i class="fas fa-lock"></i> Complete Form to Sign In';
            } else {
                adminSignInBtn.innerHTML = '<i class="fas fa-fingerprint"></i> Biometric Verification Required';
            }
        }
    }
    
    // Basic form validation (without biometric)
    function validateBasicForm() {
        if (!adminUsername.value.trim()) return false;
        if (!adminPassword.value) return false;
        if (!adminLgaSelect.value) return false;
        if (!adminMinistrySelect.value) return false;
        if (!adminDepartmentSelect.value || adminDepartmentSelect.disabled) return false;
        if (!adminOfficeSelect.value) return false;
        
        return true;
    }
    
    // Full form validation
    function validateAdminForm() {
        if (!validateBasicForm()) {
            showAdminNotification('Please complete all form fields', 'error');
            return false;
        }
        
        if (!biometricVerified) {
            showAdminNotification('Please complete biometric verification', 'error');
            return false;
        }
        
        return true;
    }
    
    // Face verification handler
// Face verification handler - UPDATED WITH event.preventDefault()
startFaceVerification.addEventListener('click', function(event) {
    // PREVENT FORM SUBMISSION - This is the key fix!
    event.preventDefault();
    
    if (!validateBasicForm()) {
        showAdminNotification('Please complete the form first', 'warning');
        return;
    }
    
    selectedBiometricType = 'face';
    openFaceScanner();
});
        
        selectedBiometricType = 'face';
        openFaceScanner();
    });
    
    // Fingerprint verification handler
    startFingerprintVerification.addEventListener('click', async function() {
        if (!validateBasicForm()) {
            showAdminNotification('Please complete the form first', 'warning');
            return;
        }
        
        selectedBiometricType = 'fingerprint';
        await verifyFingerprint();
    });
    
    // Open face scanner modal
    function openFaceScanner() {
        if (currentScanActive) return;
        
        faceScannerModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        // Reset scanner state
        const progressFill = faceScannerModal.querySelector('.progress-fill');
        const progressText = faceScannerModal.querySelector('.progress-text span');
        const instructionSteps = faceScannerModal.querySelectorAll('.instruction-step');
        
        if (progressFill) progressFill.style.width = '0%';
        if (progressText) progressText.textContent = '0%';
        
        instructionSteps.forEach(step => step.classList.remove('active'));
        if (instructionSteps[0]) instructionSteps[0].classList.add('active');
    }
    
    // Close scanner modal
    function closeFaceScanner() {
        faceScannerModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        currentScanActive = false;
    }
    
    // Close scanner buttons
    closeScannerButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            closeFaceScanner();
        });
    });
    
    // Cancel face scan
    cancelFaceScan.addEventListener('click', function() {
        currentScanActive = false;
        showAdminNotification('Face scan cancelled', 'warning');
        closeFaceScanner();
    });
    
    // Start face scan simulation
    startFaceScan.addEventListener('click', async function() {
        if (currentScanActive) return;
        currentScanActive = true;
        
        const progressFill = faceScannerModal.querySelector('.progress-fill');
        const progressText = faceScannerModal.querySelector('.progress-text span');
        const instructionSteps = faceScannerModal.querySelectorAll('.instruction-step');
        
        this.disabled = true;
        cancelFaceScan.disabled = true;
        
        showAdminNotification('Starting face verification...', 'info', 2000);
        
        // Step 1: Look straight
        await simulateScanStep(0, 30, progressFill, progressText);
        instructionSteps[0].classList.remove('active');
        instructionSteps[1].classList.add('active');
        
        // Step 2: Turn right
        await simulateScanStep(30, 60, progressFill, progressText);
        instructionSteps[1].classList.remove('active');
        instructionSteps[2].classList.add('active');
        
        // Step 3: Turn left
        await simulateScanStep(60, 90, progressFill, progressText);
        instructionSteps[2].classList.remove('active');
        
        // Step 4: Verification
        await simulateScanStep(90, 100, progressFill, progressText);
        
        // Scan complete
        setTimeout(() => {
            biometricVerified = true;
            selectedBiometricType = 'face';
            
            // Update UI
            facialStatus.className = 'verification-status status-success';
            facialStatus.innerHTML = '<i class="fas fa-check"></i> Face Verified Successfully';
            facialStatus.style.display = 'block';
            
            document.getElementById('facialVerificationOption').classList.add('active');
            
            showAdminNotification('Face verification successful!', 'success');
            
            closeFaceScanner();
            showSuccessModal();
            
            this.disabled = false;
            cancelFaceScan.disabled = false;
        }, 500);
    });
    
    // Simulate scan progress
    async function simulateScanStep(start, end, progressFill, progressText) {
        for (let i = start; i <= end; i++) {
            if (!currentScanActive) break;
            
            await new Promise(resolve => setTimeout(resolve, 30));
            if (progressFill) progressFill.style.width = `${i}%`;
            if (progressText) progressText.textContent = `${i}%`;
        }
    }
    
    // Fingerprint verification using WebAuthn
    async function verifyFingerprint() {
        if (!window.PublicKeyCredential) {
            showAdminNotification('Fingerprint not supported in this browser', 'error');
            return false;
        }
        
        try {
            showAdminNotification('Touch your fingerprint sensor...', 'info', 3000);
            
            // Simulate fingerprint verification (in real app, use WebAuthn API)
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // For demo purposes, always succeed
            biometricVerified = true;
            selectedBiometricType = 'fingerprint';
            
            // Update UI
            fingerprintStatus.className = 'verification-status status-success';
            fingerprintStatus.innerHTML = '<i class="fas fa-check"></i> Fingerprint Verified';
            fingerprintStatus.style.display = 'block';
            
            document.getElementById('fingerprintOption').classList.add('active');
            
            showAdminNotification('Fingerprint verification successful!', 'success');
            showSuccessModal();
            
            return true;
            
        } catch (error) {
            console.error('Fingerprint error:', error);
            showAdminNotification('Fingerprint verification failed', 'error');
            return false;
        }
    }
    
    // Show success modal
    function showSuccessModal() {
        successModal.style.display = 'flex';
        updateSignInButton();
        
        // Auto-submit after 3 seconds
        setTimeout(() => {
            if (validateAdminForm()) {
                processLogin();
            }
        }, 3000);
    }
    
    // Process login
    async function processLogin() {
        const originalText = adminSignInBtn.innerHTML;
        adminSignInBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Finalizing Login...';
        adminSignInBtn.disabled = true;
        
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            showAdminNotification('Login successful! Redirecting to dashboard...', 'success');
            
            // Store login session
            const loginData = {
                username: adminUsername.value,
                ministry: adminMinistrySelect.value,
                department: adminDepartmentSelect.value,
                lga: adminLgaSelect.value,
                office: adminOfficeSelect.value,
                biometricType: selectedBiometricType,
                timestamp: new Date().toISOString()
            };
            
            localStorage.setItem('bioTrackAdminSession', JSON.stringify(loginData));
            
            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'admin_dashboard.html';
            }, 2000);
            
        } catch (error) {
            showAdminNotification('Login failed. Please try again.', 'error');
            adminSignInBtn.innerHTML = originalText;
            adminSignInBtn.disabled = false;
            console.error('Login error:', error);
        }
    }
    
    // Test login button
    testLoginBtn.addEventListener('click', function() {
        // Fill form with test data
        adminUsername.value = 'admin@abiastate.gov.ng';
        adminPassword.value = 'SecurePass123';
        adminLgaSelect.value = 'Umuahia North';
        adminMinistrySelect.value = 'Health';
        
        // Trigger department population
        adminMinistrySelect.dispatchEvent(new Event('change'));
        
        setTimeout(() => {
            adminDepartmentSelect.value = 'public-health-department';
            adminOfficeSelect.value = 'Head Office';
        }, 100);
        
        showAdminNotification('Test credentials loaded. Complete biometric verification.', 'info');
    });
    
    // Form submission
    adminLoginForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        if (validateAdminForm()) {
            await processLogin();
        }
    });
    
    // Real-time form validation
    const adminFormInputs = [adminUsername, adminPassword, adminLgaSelect, adminMinistrySelect, adminDepartmentSelect, adminOfficeSelect];
    
    adminFormInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.style.borderColor = '#2ecc71';
            }
            updateSignInButton();
        });
        
        input.addEventListener('change', function() {
            updateSignInButton();
        });
        
        input.addEventListener('focus', function() {
            this.style.boxShadow = '0 0 0 3px rgba(46, 204, 113, 0.1)';
        });
        
        input.addEventListener('blur', function() {
            this.style.boxShadow = 'none';
        });
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === faceScannerModal) {
            closeFaceScanner();
        }
        if (event.target === successModal) {
            successModal.style.display = 'none';
        }
    });
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            if (faceScannerModal.style.display === 'flex') {
                closeFaceScanner();
            }
            if (successModal.style.display === 'flex') {
                successModal.style.display = 'none';
            }
        }
    });
    
    // Initialize
    updateSignInButton();
    console.log('BioTrack Admin Login Page Loaded - Abia State Government');
});