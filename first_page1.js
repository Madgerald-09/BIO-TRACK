// static/lba_app/js/staff_page1.js
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the dashboard
    initDashboard();
    
    // Navigation between sections
    initNavigation();
    
    // Initialize attendance views
    initAttendanceViews();
    
    // Initialize charts
    initCharts();
    
    // Initialize calendar
    initCalendar();
    
    // Populate sample data
    populateSampleData();
    
    // Event listeners for user interactions
    initEventListeners();
});

function initDashboard() {
    console.log('BioTrack Staff Dashboard Initialized');
    
    // Set current date and time
    updateDateTime();
    
    // Start live time update
    setInterval(updateDateTime, 60000); // Update every minute
}

function updateDateTime() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const dateString = now.toLocaleDateString('en-US', options);
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    // Update last sync time in footer
    const lastSync = document.getElementById('lastSyncTime');
    if (lastSync) {
        lastSync.textContent = `${dateString}, ${timeString}`;
    }
}

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.attendance-section, .reports-section, #dashboardSection');
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked nav item
            this.classList.add('active');
            
            const sectionName = this.getAttribute('data-section');
            
            // Hide all sections
            sections.forEach(section => {
                section.style.display = 'none';
            });
            
            // Show selected section
            if (sectionName === 'dashboard') {
                document.getElementById('dashboardSection').style.display = 'block';
            } else if (sectionName === 'attendance') {
                document.getElementById('attendanceSection').style.display = 'block';
            } else if (sectionName === 'reports') {
                document.getElementById('reportsSection').style.display = 'block';
            }
        });
    });
}

function initAttendanceViews() {
    const viewButtons = document.querySelectorAll('.view-btn');
    const views = document.querySelectorAll('.attendance-view');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const viewType = this.getAttribute('data-view');
            
            // Update active button
            viewButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Hide all views
            views.forEach(view => {
                view.classList.remove('active-view');
            });
            
            // Show selected view
            const targetView = document.querySelector(`.${viewType}-view`);
            if (targetView) {
                targetView.classList.add('active-view');
                
                // Refresh chart if needed
                if (viewType === 'weekly') {
                    initWeeklyChart();
                } else if (viewType === 'yearly') {
                    initYearlyChart();
                }
            }
        });
    });
}

function initCharts() {
    // Initialize weekly chart
    initWeeklyChart();
    
    // Initialize yearly chart
    initYearlyChart();
}

function initWeeklyChart() {
    const ctx = document.getElementById('weeklyChart').getContext('2d');
    
    // Check if chart already exists
    if (window.weeklyChart) {
        window.weeklyChart.destroy();
    }
    
    window.weeklyChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Hours Worked',
                data: [8.5, 9, 8.25, 8.75, 8, 5, 0],
                backgroundColor: [
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(52, 152, 219, 0.6)',
                    'rgba(52, 152, 219, 0.3)'
                ],
                borderColor: [
                    'rgba(52, 152, 219, 1)',
                    'rgba(52, 152, 219, 1)',
                    'rgba(52, 152, 219, 1)',
                    'rgba(52, 152, 219, 1)',
                    'rgba(52, 152, 219, 1)',
                    'rgba(52, 152, 219, 0.8)',
                    'rgba(52, 152, 219, 0.5)'
                ],
                borderWidth: 2,
                borderRadius: 8,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(44, 82, 130, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 12,
                    cornerRadius: 8
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 10,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        font: {
                            size: 12
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 13,
                            weight: 'bold'
                        }
                    }
                }
            }
        }
    });
}

function initYearlyChart() {
    const ctx = document.getElementById('yearlyChart').getContext('2d');
    
    // Check if chart already exists
    if (window.yearlyChart) {
        window.yearlyChart.destroy();
    }
    
    window.yearlyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Attendance Rate (%)',
                data: [92, 94, 95, 93, 96, 94, 93, 95, 96, 94, 93, 94],
                borderColor: 'rgba(52, 152, 219, 1)',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: 'rgba(52, 152, 219, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(44, 82, 130, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    padding: 12,
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return `Attendance: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: false,
                    min: 85,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        font: {
                            size: 12
                        },
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        font: {
                            size: 13,
                            weight: 'bold'
                        }
                    }
                }
            }
        }
    });
}

function initCalendar() {
    const currentDate = new Date();
    updateCalendar(currentDate.getFullYear(), currentDate.getMonth());
    
    // Previous month button
    document.getElementById('prevMonth').addEventListener('click', function() {
        const currentMonthText = document.getElementById('currentMonth').textContent;
        const [month, year] = currentMonthText.split(' ');
        const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
        const prevMonth = new Date(year, monthIndex - 1, 1);
        updateCalendar(prevMonth.getFullYear(), prevMonth.getMonth());
    });
    
    // Next month button
    document.getElementById('nextMonth').addEventListener('click', function() {
        const currentMonthText = document.getElementById('currentMonth').textContent;
        const [month, year] = currentMonthText.split(' ');
        const monthIndex = new Date(`${month} 1, ${year}`).getMonth();
        const nextMonth = new Date(year, monthIndex + 1, 1);
        updateCalendar(nextMonth.getFullYear(), nextMonth.getMonth());
    });
}

function updateCalendar(year, month) {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    // Update month display
    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;
    
    // Get first day of month and total days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const totalDays = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    // Clear calendar
    const calendarBody = document.getElementById('calendarBody');
    calendarBody.innerHTML = '';
    
    // Add empty cells for days before the first day of month
    for (let i = 0; i < startingDay; i++) {
        const emptyDay = document.createElement('div');
        emptyDay.className = 'calendar-day empty';
        calendarBody.appendChild(emptyDay);
    }
    
    // Add days of the month with sample attendance data
    for (let day = 1; day <= totalDays; day++) {
        const dayElement = document.createElement('div');
        dayElement.className = 'calendar-day';
        
        // Sample attendance status (for demonstration)
        let status = 'present';
        let statusClass = 'present';
        let statusText = 'Present';
        
        // Randomize status for demonstration
        const random = Math.random();
        if (random < 0.7) {
            status = 'present';
            statusClass = 'present';
            statusText = 'Present';
        } else if (random < 0.85) {
            status = 'late';
            statusClass = 'late';
            statusText = 'Late';
        } else if (random < 0.95) {
            status = 'absent';
            statusClass = 'absent';
            statusText = 'Absent';
        } else {
            status = 'weekend';
            statusClass = '';
            statusText = 'Weekend';
        }
        
        // Add weekend styling
        const currentDate = new Date(year, month, day);
        if (currentDate.getDay() === 0 || currentDate.getDay() === 6) {
            status = 'weekend';
            statusClass = 'weekend';
            statusText = 'Weekend';
        }
        
        if (statusClass) {
            dayElement.classList.add(statusClass);
        }
        
        dayElement.innerHTML = `
            <div class="day-number">${day}</div>
            <div class="day-status">${statusText}</div>
        `;
        
        // Add click event to show details
        dayElement.addEventListener('click', function() {
            showDayDetails(year, month + 1, day, statusText);
        });
        
        calendarBody.appendChild(dayElement);
    }
}

function showDayDetails(year, month, day, status) {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    // Create a notification/modal with day details
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <h4>Attendance Details</h4>
        <p><strong>Date:</strong> ${monthNames[month - 1]} ${day}, ${year}</p>
        <p><strong>Status:</strong> ${status}</p>
        <p><strong>Time In:</strong> 08:45 AM</p>
        <p><strong>Time Out:</strong> 05:30 PM</p>
        <p><strong>Total Hours:</strong> 8.75 hours</p>
        <button class="close-btn">Close</button>
    `;
    
    notification.style.position = 'fixed';
    notification.style.top = '50%';
    notification.style.left = '50%';
    notification.style.transform = 'translate(-50%, -50%)';
    notification.style.background = 'white';
    notification.style.padding = '25px';
    notification.style.borderRadius = '15px';
    notification.style.boxShadow = '0 10px 40px rgba(0, 0, 0, 0.2)';
    notification.style.zIndex = '1000';
    notification.style.minWidth = '300px';
    
    const closeBtn = notification.querySelector('.close-btn');
    closeBtn.addEventListener('click', function() {
        document.body.removeChild(notification);
    });
    
    document.body.appendChild(notification);
}

function populateSampleData() {
    // Populate weekly table
    const weeklyData = [
        { day: 'Monday', date: 'Dec 1', timeIn: '08:45 AM', timeOut: '05:30 PM', status: 'Present', hours: '8.75' },
        { day: 'Tuesday', date: 'Dec 2', timeIn: '08:30 AM', timeOut: '05:45 PM', status: 'Present', hours: '9.25' },
        { day: 'Wednesday', date: 'Dec 3', timeIn: '09:15 AM', timeOut: '05:30 PM', status: 'Late', hours: '8.25' },
        { day: 'Thursday', date: 'Dec 4', timeIn: '08:45 AM', timeOut: '06:00 PM', status: 'Present', hours: '9.25' },
        { day: 'Friday', date: 'Dec 5', timeIn: '08:50 AM', timeOut: '05:30 PM', status: 'Present', hours: '8.67' },
        { day: 'Saturday', date: 'Dec 6', timeIn: '09:00 AM', timeOut: '02:00 PM', status: 'Present', hours: '5.00' },
        { day: 'Sunday', date: 'Dec 7', timeIn: '--', timeOut: '--', status: 'Weekend', hours: '0.00' }
    ];
    
    const weeklyTableBody = document.getElementById('weeklyTableBody');
    if (weeklyTableBody) {
        weeklyTableBody.innerHTML = '';
        
        weeklyData.forEach(day => {
            const row = document.createElement('tr');
            
            let statusClass = 'status-present';
            if (day.status === 'Late') {
                statusClass = 'status-late';
            } else if (day.status === 'Weekend') {
                statusClass = 'status-weekend';
            }
            
            row.innerHTML = `
                <td>${day.day}</td>
                <td>${day.date}</td>
                <td>${day.timeIn}</td>
                <td>${day.timeOut}</td>
                <td><span class="status-badge ${statusClass}">${day.status}</span></td>
                <td>${day.hours}</td>
            `;
            
            weeklyTableBody.appendChild(row);
        });
    }
    
    // Update yearly stats
    document.getElementById('yearTotalDays').textContent = '260';
    document.getElementById('yearPresentDays').textContent = '245';
    document.getElementById('yearLeave').textContent = '15';
    document.getElementById('yearAvgHours').textContent = '8.2';
    document.getElementById('yearAttendanceRate').textContent = '94.2%';
}

function initEventListeners() {
    // Logout button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                window.location.href = this.href;
            }
        });
    }
    
    // Export report button
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            // Show loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating Report...';
            this.classList.add('loading');
            
            // Simulate report generation
            setTimeout(() => {
                this.innerHTML = originalText;
                this.classList.remove('loading');
                
                // Create download link (in real app, this would be a server request)
                const link = document.createElement('a');
                link.href = '#';
                link.download = `BioTrack_Report_${new Date().toISOString().split('T')[0]}.pdf`;
                link.textContent = 'Report generated. Click to download (simulated)';
                link.style.display = 'block';
                link.style.marginTop = '10px';
                link.style.padding = '10px';
                link.style.background = '#f8f9fa';
                link.style.borderRadius = '5px';
                link.style.color = '#3498db';
                link.style.textDecoration = 'none';
                
                // Add and then remove the link
                this.parentNode.appendChild(link);
                setTimeout(() => {
                    this.parentNode.removeChild(link);
                }, 5000);
                
                alert('Report generated successfully! (This is a simulation)');
            }, 2000);
        });
    }
    
    // View report buttons
    const reportBtns = document.querySelectorAll('.report-btn');
    reportBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const reportType = this.getAttribute('data-report');
            alert(`${reportType.charAt(0).toUpperCase() + reportType.slice(1)} report would open here. This is a simulation.`);
        });
    });
    
    // Year selection
    const yearSelect = document.getElementById('yearSelect');
    if (yearSelect) {
        yearSelect.addEventListener('change', function() {
            // In a real app, this would fetch new data for the selected year
            alert(`Loading data for ${this.value}... This is a simulation.`);
        });
    }
    
    // Notification bell
    const notificationBell = document.querySelector('.notification-bell');
    if (notificationBell) {
        notificationBell.addEventListener('click', function() {
            alert('You have 3 notifications:\n1. New attendance report available\n2. System maintenance scheduled\n3. Holiday schedule updated');
        });
    }
    
    // User profile dropdown (simplified)
    const userProfile = document.querySelector('.user-profile');
    if (userProfile) {
        userProfile.addEventListener('click', function() {
            alert('Profile menu would open here. This is a simulation.');
        });
    }
}

// Utility function to format dates
function formatDate(date) {
    return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}