// static/lba_app/js/welcome.js
document.addEventListener('DOMContentLoaded', function() {
    // Get all login links
    const staffLoginLink = document.getElementById('staffLogin');
    const adminLoginLink = document.getElementById('adminLogin');
    const exploreOptionsLink = document.getElementById('exploreOptions');
    
    // Function to handle login link clicks
    function handleLoginClick(event, userType) {
        event.preventDefault();
        const href = event.currentTarget.href;
        
        // Show a message (in a real app, this would redirect to login page)
        const message = `Redirecting to ${userType} login...`;
        console.log(message);
        
        // Create a temporary notification
        showNotification(`Redirecting to ${userType} login portal`);
        
        // Add a click effect to the button
        event.currentTarget.style.transform = 'scale(0.98)';
        setTimeout(() => {
            event.currentTarget.style.transform = '';
        }, 200);
        
        // Navigate to the href after a short delay
        if (href && href !== '#') {
            setTimeout(() => {
                window.location.href = href;
            }, 400);
        }
    }
    
    // Function to show a temporary notification
    function showNotification(message) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #2c5282;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.15);
            z-index: 1000;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
        `;
        
        // Add animation keyframes
        const styleSheet = document.createElement('style');
        styleSheet.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(styleSheet);
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // Add event listeners to login links
    if (staffLoginLink) {
        staffLoginLink.addEventListener('click', (event) => {
            handleLoginClick(event, 'Staff');
        });
    }
    
    if (adminLoginLink) {
        adminLoginLink.addEventListener('click', (event) => {
            handleLoginClick(event, 'Admin');
        });
    }
    
    if (exploreOptionsLink) {
        exploreOptionsLink.addEventListener('click', (event) => {
            event.preventDefault();
            showNotification('Exploring other login options...');
            console.log('Redirecting to explore other login options');
            
            // Simulate a delay before redirecting
            setTimeout(() => {
                // In a real app, you would redirect to another page
                // window.location.href = '/other-login-options';
                alert('Other login options feature would open here.');
            }, 400);
        });
    }
    
    // Add hover effects to cards
    const loginCards = document.querySelectorAll('.login-card');
    
    loginCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effect to secondary link
    if (exploreOptionsLink) {
        exploreOptionsLink.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        exploreOptionsLink.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Console log on page load
    console.log('BioTrack Welcome Page Loaded - Two Column Layout');
    console.log('Left Column: Brand messaging and value proposition');
    console.log('Right Column: Role-based login cards');
    console.log('Color Scheme: Professional blue palette for biotech credibility');
});// static/lba_app/js/welcome.js
document.addEventListener('DOMContentLoaded', function() {
    // Get all login links
    const staffLoginLink = document.getElementById('staffLogin');
    const adminLoginLink = document.getElementById('adminLogin');
    const exploreOptionsLink = document.getElementById('exploreOptions');
    
    // Function to handle login link clicks
    function handleLoginClick(event, userType) {
        event.preventDefault();
        const href = event.currentTarget.href;
        
        // Show a message (in a real app, this would redirect to login page)
        const message = `Redirecting to ${userType} login...`;
        console.log(message);
        
        // Create a temporary notification
        showNotification(`Redirecting to ${userType} login portal`);
        
        // Add a click effect to the button
        event.currentTarget.style.transform = 'scale(0.98)';
        setTimeout(() => {
            event.currentTarget.style.transform = '';
        }, 200);
        
        // Navigate to the href after a short delay
        if (href && href !== '#') {
            setTimeout(() => {
                window.location.href = href;
            }, 400);
        }
    }
    
    // Function to show a temporary notification
    function showNotification(message) {
        // Remove existing notification if any
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #2c5282;
            color: white;
            padding: 15px 25px;
            border-radius: 8px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.15);
            z-index: 1000;
            font-weight: 500;
            animation: slideIn 0.3s ease-out;
        `;
        
        // Add animation keyframes
        const styleSheet = document.createElement('style');
        styleSheet.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(styleSheet);
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
    
    // Add event listeners to login links
    if (staffLoginLink) {
        staffLoginLink.addEventListener('click', (event) => {
            handleLoginClick(event, 'Staff');
        });
    }
    
    if (adminLoginLink) {
        adminLoginLink.addEventListener('click', (event) => {
            handleLoginClick(event, 'Admin');
        });
    }
    
    // if (exploreOptionsLink) {
    //     exploreOptionsLink.addEventListener('click', (event) => {
    //         event.preventDefault();
    //         showNotification('Exploring other login options...');
    //         console.log('Redirecting to explore other login options');
            
    //         // Simulate a delay before redirecting
    //         setTimeout(() => {
    //             // In a real app, you would redirect to another page
    //             // window.location.href = '/other-login-options';
    //             alert('Other login options feature would open here.');
    //         }, 400);
    //     });
    }
    
    // Add hover effects to cards
    const loginCards = document.querySelectorAll('.login-card');
    
    loginCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add hover effect to secondary link
    if (exploreOptionsLink) {
        exploreOptionsLink.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        exploreOptionsLink.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
    
    // Console log on page load
    console.log('BioTrack Welcome Page Loaded - Two Column Layout');
    console.log('Left Column: Brand messaging and value proposition');
    console.log('Right Column: Role-based login cards');
    console.log('Color Scheme: Professional blue palette for biotech credibility');
});