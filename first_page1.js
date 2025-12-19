// ===== BioTrack Staff Dashboard JavaScript =====

// Global variables
let currentUser = {
    name: "Madueke Gerald",
    id: "EMP-001234",
    department: "Research",
    position: "Senior Research Analyst",
    email: "gerald.madueke@ministry.gov",
    phone: "+234 801 234 5678"
};

let attendanceData = [];
let currentDate = new Date();
let weeklyChart, yearlyChart, performanceChart, monthlyBreakdownChart, attendanceDistributionChart, trendChart;

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('BioTrack Staff Dashboard Initialized');
    
    // Initialize all components
    initDashboard();
    initNavigation();
    initAttendanceViews();
    initCharts();
    initCalendar();
    initAttendanceSheet();
    initProfile();
    initSettings();
    initHelpCenter();
    
    // Populate sample data
    populateSampleData();
    populateAttendanceData();
    
    // Setup event listeners
    initEventListeners();
    setupAttendanceListeners();
    setupModalListeners();
    
    // Start live updates
    startLiveUpdates();
});

// ===== DASHBOARD FUNCTIONS =====

function initDashboard() {
    // Set current date
    updateDateTime();
    
    // Set user information
    document.getElementById('dynamicStaffName').textContent = currentUser.name.split(' ')[0];
    document.getElementById('fullStaffName').textContent = currentUser.name;
    document.getElementById('employeeID').textContent = currentUser.id;
    document.getElementById('staffName').textContent = currentUser.name;
    document.getElementById('staffID').textContent = currentUser.id;
    
    // Update current date display
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDate').textContent = currentDate.toLocaleDateString('en-US', dateOptions);
    
    // Start live time update
    setInterval(updateDateTime, 1000);
}

function updateDateTime() {
    const now = new Date();
    const dateOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    const timeOptions = { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    };
    
    const dateString = now.toLocaleDateString('en-US', dateOptions);
    const timeString = now.toLocaleTimeString('en-US', timeOptions);
    
    // Update last sync time in footer
    const lastSync = document.getElementById('lastSyncTime');
    if (lastSync) {
        lastSync.textContent = `${dateString}, ${timeString}`;
    }
    
    // Update check-in modal time
    const currentTimeDisplay = document.getElementById('currentTime');
    const currentDateDisplay = document.getElementById('currentDateDisplay');
    if (currentTimeDisplay) {
        currentTimeDisplay.textContent = now.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            second: '2-digit'
        });
    }
    if (currentDateDisplay) {
        currentDateDisplay.textContent = now.toLocaleDateString('en-US', dateOptions);
    }
}

// ===== NAVIGATION FUNCTIONS =====

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.welcome-section, .attendance-section, .attendance-sheet-section, .reports-section, .profile-section, .settings-section, .help-section');
    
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
            const sectionToShow = document.getElementById(sectionName + 'Section');
            if (sectionToShow) {
                sectionToShow.style.display = 'block';
                
                // Refresh charts if needed
                if (sectionName === 'dashboard') {
                    initPerformanceChart();
                } else if (sectionName === 'attendance') {
                    refreshAttendanceCharts();
                } else if (sectionName === 'reports') {
                    refreshReportCharts();
                }
            }
        });
    });
    
    // Profile dropdown items
    const dropdownItems = document.querySelectorAll('.dropdown-item[data-section]');
    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionName = this.getAttribute('data-section');
            
            // Find and click the corresponding nav item
            const correspondingNav = document.querySelector(`.nav-item[data-section="${sectionName}"]`);
            if (correspondingNav) {
                correspondingNav.click();
            }
        });
    });
}

// ===== ATTENDANCE FUNCTIONS =====

function initAttendanceViews() {
    // Initialize view buttons
    const viewButtons = document.querySelectorAll('.view-btn[data-view]');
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
                } else if (viewType === 'monthly') {
                    initMonthlyBreakdownChart();
                }
            }
        });
    });
    
    // Initialize date navigation
    initDateNavigation();
}

function initDateNavigation() {
    // Daily navigation
    document.getElementById('prevDay')?.addEventListener('click', () => navigateDay(-1));
    document.getElementById('nextDay')?.addEventListener('click', () => navigateDay(1));
    document.getElementById('datePicker')?.addEventListener('change', function() {
        const selectedDate = new Date(this.value);
        if (!isNaN(selectedDate)) {
            currentDate = selectedDate;
            updateDayDisplay();
        }
    });
    
    // Weekly navigation
    document.getElementById('prevWeek')?.addEventListener('click', () => navigateWeek(-1));
    document.getElementById('nextWeek')?.addEventListener('click', () => navigateWeek(1));
    
    // Monthly navigation
    document.getElementById('prevMonth')?.addEventListener('click', () => navigateMonth(-1));
    document.getElementById('nextMonth')?.addEventListener('click', () => navigateMonth(1));
    
    // Year selection
    document.getElementById('yearSelect')?.addEventListener('change', function() {
        initYearlyChart();
    });
}

function navigateDay(direction) {
    currentDate.setDate(currentDate.getDate() + direction);
    updateDayDisplay();
}

function navigateWeek(direction) {
    currentDate.setDate(currentDate.getDate() + (direction * 7));
    updateWeekDisplay();
}

function navigateMonth(direction) {
    currentDate.setMonth(currentDate.getMonth() + direction);
    updateMonthDisplay();
    updateCalendar(currentDate.getFullYear(), currentDate.getMonth());
}

function updateDayDisplay() {
    const dayOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('currentDay').textContent = currentDate.toLocaleDateString('en-US', dayOptions);
    document.getElementById('datePicker').value = currentDate.toISOString().split('T')[0];
}

function updateWeekDisplay() {
    const weekStart = new Date(currentDate);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekEnd.getDate() + 6);
    
    const weekNumber = getWeekNumber(currentDate);
    const startStr = weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const endStr = weekEnd.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    
    document.getElementById('currentWeek').textContent = `Week ${weekNumber}, ${startStr} - ${endStr}`;
}

function updateMonthDisplay() {
    const monthOptions = { month: 'long', year: 'numeric' };
    document.getElementById('currentMonth').textContent = currentDate.toLocaleDateString('en-US', monthOptions);
}

function getWeekNumber(date) {
    const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
    const pastDaysOfYear = (date - firstDayOfYear) / 86400000;
    return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
}

// ===== CHART FUNCTIONS =====

function initCharts() {
    initPerformanceChart();
    initWeeklyChart();
    initYearlyChart();
    initMonthlyBreakdownChart();
    initAttendanceDistributionChart();
    initTrendChart();
}

function initPerformanceChart() {
    const ctx = document.getElementById('performanceChart')?.getContext('2d');
    if (!ctx) return;
    
    if (performanceChart) {
        performanceChart.destroy();
    }
    
    performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Performance',
                data: [85, 88, 92, 94],
                borderColor: 'rgba(52, 152, 219, 1)',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: 'rgba(52, 152, 219, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6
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
                    beginAtZero: false,
                    min: 80,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function initWeeklyChart() {
    const ctx = document.getElementById('weeklyChart')?.getContext('2d');
    if (!ctx) return;
    
    if (weeklyChart) {
        weeklyChart.destroy();
    }
    
    weeklyChart = new Chart(ctx, {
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
                    cornerRadius: 8,
                    callbacks: {
                        label: function(context) {
                            return `Hours: ${context.parsed.y}`;
                        }
                    }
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
    const ctx = document.getElementById('yearlyChart')?.getContext('2d');
    if (!ctx) return;
    
    if (yearlyChart) {
        yearlyChart.destroy();
    }
    
    const selectedYear = document.getElementById('yearSelect')?.value || '2025';
    
    yearlyChart = new Chart(ctx, {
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

function initMonthlyBreakdownChart() {
    const ctx = document.getElementById('monthlyBreakdownChart')?.getContext('2d');
    if (!ctx) return;
    
    if (monthlyBreakdownChart) {
        monthlyBreakdownChart.destroy();
    }
    
    monthlyBreakdownChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Present', 'Late', 'Absent', 'Leave'],
            datasets: [{
                data: [22, 3, 1, 2],
                backgroundColor: [
                    'rgba(39, 174, 96, 0.8)',
                    'rgba(243, 156, 18, 0.8)',
                    'rgba(231, 76, 60, 0.8)',
                    'rgba(52, 152, 219, 0.8)'
                ],
                borderColor: [
                    'rgba(39, 174, 96, 1)',
                    'rgba(243, 156, 18, 1)',
                    'rgba(231, 76, 60, 1)',
                    'rgba(52, 152, 219, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = Math.round((context.parsed / total) * 100);
                            return `${context.label}: ${context.parsed} days (${percentage}%)`;
                        }
                    }
                }
            },
            cutout: '70%'
        }
    });
}

function initAttendanceDistributionChart() {
    const ctx = document.getElementById('attendanceDistributionChart')?.getContext('2d');
    if (!ctx) return;
    
    if (attendanceDistributionChart) {
        attendanceDistributionChart.destroy();
    }
    
    attendanceDistributionChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Present', 'Late', 'Absent', 'Leave'],
            datasets: [{
                data: [72, 15, 8, 5],
                backgroundColor: [
                    'rgba(39, 174, 96, 0.8)',
                    'rgba(243, 156, 18, 0.8)',
                    'rgba(231, 76, 60, 0.8)',
                    'rgba(52, 152, 219, 0.8)'
                ],
                borderColor: [
                    'rgba(39, 174, 96, 1)',
                    'rgba(243, 156, 18, 1)',
                    'rgba(231, 76, 60, 1)',
                    'rgba(52, 152, 219, 1)'
                ],
                borderWidth: 2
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
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed}%`;
                        }
                    }
                }
            }
        }
    });
}

function initTrendChart() {
    const ctx = document.getElementById('trendChart')?.getContext('2d');
    if (!ctx) return;
    
    if (trendChart) {
        trendChart.destroy();
    }
    
    trendChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: '2025',
                data: [91, 92, 93, 92, 94, 93, 94, 95, 94, 93, 94, 94],
                borderColor: 'rgba(52, 152, 219, 1)',
                backgroundColor: 'rgba(52, 152, 219, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            },
            {
                label: '2024',
                data: [89, 90, 91, 90, 92, 91, 92, 93, 92, 91, 92, 92],
                borderColor: 'rgba(155, 89, 182, 1)',
                backgroundColor: 'rgba(155, 89, 182, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        font: {
                            size: 12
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
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

function refreshAttendanceCharts() {
    initWeeklyChart();
    initYearlyChart();
    initMonthlyBreakdownChart();
}

function refreshReportCharts() {
    initAttendanceDistributionChart();
    initTrendChart();
}

// ===== CALENDAR FUNCTIONS =====

function initCalendar() {
    updateCalendar(currentDate.getFullYear(), currentDate.getMonth());
}

function updateCalendar(year, month) {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    // Update month display
    const currentMonthEl = document.getElementById('currentMonth');
    if (currentMonthEl) {
        currentMonthEl.textContent = `${monthNames[month]} ${year}`;
    }
    
    // Get first day of month and total days
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const totalDays = lastDay.getDate();
    const startingDay = firstDay.getDay();
    
    // Clear calendar
    const calendarBody = document.getElementById('calendarBody');
    if (!calendarBody) return;
    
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

// ===== ATTENDANCE SHEET FUNCTIONS =====

function initAttendanceSheet() {
    // Set default dates
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    
    if (startDate) startDate.value = formatDateForInput(firstDay);
    if (endDate) endDate.value = formatDateForInput(lastDay);
    
    // Update record count
    updateRecordCount();
}

function formatDateForInput(date) {
    return date.toISOString().split('T')[0];
}

function populateAttendanceData() {
    attendanceData = generateSampleAttendanceData();
    const tbody = document.getElementById('attendanceSheetBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    attendanceData.forEach((record, index) => {
        const row = document.createElement('tr');
        row.dataset.id = record.id;
        
        // Calculate day of week
        const date = new Date(record.date);
        const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });
        
        // Determine status class
        let statusClass = 'status-present';
        let statusIcon = 'fa-check-circle';
        
        switch(record.status) {
            case 'Late':
                statusClass = 'status-late';
                statusIcon = 'fa-clock';
                break;
            case 'Absent':
                statusClass = 'status-absent';
                statusIcon = 'fa-times-circle';
                break;
            case 'Half Day':
                statusClass = 'status-halfday';
                statusIcon = 'fa-calendar-minus';
                break;
            case 'Leave':
                statusClass = 'status-leave';
                statusIcon = 'fa-umbrella-beach';
                break;
        }
        
        row.innerHTML = `
            <td class="checkbox-col">
                <input type="checkbox" class="record-checkbox" data-id="${record.id}">
            </td>
            <td>${index + 1}</td>
            <td>
                <div class="employee-info">
                    <div class="employee-avatar-placeholder"></div>
                    <span>${record.name}</span>
                </div>
            </td>
            <td>${record.employeeId}</td>
            <td><span class="dept-badge dept-${record.department.toLowerCase()}">${record.department}</span></td>
            <td>${record.date}</td>
            <td>${dayOfWeek}</td>
            <td>${record.timeIn}</td>
            <td>${record.timeOut}</td>
            <td>${record.totalHours}</td>
            <td>
                <span class="status-badge ${statusClass}">
                    <i class="fas ${statusIcon}"></i> ${record.status}
                </span>
            </td>
            <td>${record.remarks}</td>
            <td class="actions-col">
                <button class="action-icon edit-btn" data-id="${record.id}" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-icon delete-btn" data-id="${record.id}" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
                <button class="action-icon view-btn" data-id="${record.id}" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    // Populate employee select in modal
    populateEmployeeSelect();
}

function generateSampleAttendanceData() {
    const employees = [
        { name: "John Smith", employeeId: "EMP-001234", department: "Research" },
        { name: "Sarah Johnson", employeeId: "EMP-001235", department: "Administration" },
        { name: "Michael Brown", employeeId: "EMP-001236", department: "Technical" },
        { name: "Emily Davis", employeeId: "EMP-001237", department: "Support" },
        { name: "Robert Wilson", employeeId: "EMP-001238", department: "Research" },
        { name: "Lisa Anderson", employeeId: "EMP-001239", department: "Administration" },
        { name: "David Thompson", employeeId: "EMP-001240", department: "Technical" },
        { name: "Jennifer Lee", employeeId: "EMP-001241", department: "Research" },
        { name: "James Miller", employeeId: "EMP-001242", department: "Support" },
        { name: "Patricia Taylor", employeeId: "EMP-001243", department: "Administration" }
    ];
    
    const statuses = ['Present', 'Late', 'Absent', 'Half Day', 'Leave'];
    const remarks = [
        'On time', 'Late due to traffic', 'Sick leave', 'Personal leave',
        'Half day - medical appointment', 'Working from home', 'Training session',
        'Conference attendance', 'Public holiday', 'Annual leave'
    ];
    
    const data = [];
    let id = 1;
    
    // Generate data for the current month
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    
    for (let i = 0; i < 50; i++) {
        const employee = employees[Math.floor(Math.random() * employees.length)];
        const day = Math.floor(Math.random() * 28) + 1;
        const date = new Date(year, month, day);
        
        // Skip weekends 30% of the time
        const dayOfWeek = date.getDay();
        let status = statuses[Math.floor(Math.random() * statuses.length)];
        
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            if (Math.random() > 0.7) {
                status = 'Weekend';
            } else {
                continue; // Skip adding this record
            }
        }
        
        // Generate time in/out based on status
        let timeIn = "08:45 AM";
        let timeOut = "05:30 PM";
        let totalHours = "8.75";
        
        if (status === 'Late') {
            timeIn = "09:30 AM";
            totalHours = "8.00";
        } else if (status === 'Half Day') {
            timeOut = "01:00 PM";
            totalHours = "4.25";
        } else if (status === 'Absent' || status === 'Leave') {
            timeIn = "--";
            timeOut = "--";
            totalHours = "0.00";
        }
        
        data.push({
            id: id++,
            name: employee.name,
            employeeId: employee.employeeId,
            department: employee.department,
            date: date.toISOString().split('T')[0],
            timeIn: timeIn,
            timeOut: timeOut,
            totalHours: totalHours,
            status: status,
            remarks: remarks[Math.floor(Math.random() * remarks.length)]
        });
    }
    
    // Sort by date
    return data.sort((a, b) => new Date(b.date) - new Date(a.date));
}

function populateEmployeeSelect() {
    const select = document.getElementById('employeeSelect');
    if (!select) return;
    
    const employees = [
        { name: "John Smith", id: "EMP-001234" },
        { name: "Sarah Johnson", id: "EMP-001235" },
        { name: "Michael Brown", id: "EMP-001236" },
        { name: "Emily Davis", id: "EMP-001237" },
        { name: "Robert Wilson", id: "EMP-001238" }
    ];
    
    select.innerHTML = '<option value="">Select Employee</option>';
    
    employees.forEach(emp => {
        const option = document.createElement('option');
        option.value = emp.id;
        option.textContent = `${emp.name} (${emp.id})`;
        select.appendChild(option);
    });
}

function setupAttendanceListeners() {
    // Add attendance button
    document.getElementById('addAttendanceBtn')?.addEventListener('click', function() {
        showModal('addAttendanceModal');
    });
    
    // Bulk upload
    document.getElementById('bulkUploadBtn')?.addEventListener('click', showBulkUpload);
    
    // Download sheet
    document.getElementById('downloadSheetBtn')?.addEventListener('click', downloadAttendanceSheet);
    
    // Sync data
    document.getElementById('syncDataBtn')?.addEventListener('click', syncData);
    
    // Time calculations
    const timeInInput = document.getElementById('timeInInput');
    const timeOutInput = document.getElementById('timeOutInput');
    if (timeInInput && timeOutInput) {
        timeInInput.addEventListener('change', calculateTotalHours);
        timeOutInput.addEventListener('change', calculateTotalHours);
    }
    
    // Select all checkbox
    const selectAll = document.getElementById('selectAll');
    if (selectAll) {
        selectAll.addEventListener('change', function() {
            const checkboxes = document.querySelectorAll('.record-checkbox');
            checkboxes.forEach(cb => cb.checked = this.checked);
            updateBulkActions();
        });
    }
    
    // Individual checkboxes
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('record-checkbox')) {
            updateBulkActions();
        }
    });
    
    // Apply filters
    document.getElementById('applyFilters')?.addEventListener('click', applyFilters);
    
    // Reset filters
    document.getElementById('resetFilters')?.addEventListener('click', resetFilters);
    
    // Bulk actions
    document.getElementById('bulkApprove')?.addEventListener('click', bulkMarkAsPresent);
    document.getElementById('bulkReject')?.addEventListener('click', bulkMarkAsAbsent);
    document.getElementById('bulkEdit')?.addEventListener('click', bulkEditRecords);
    document.getElementById('bulkDelete')?.addEventListener('click', bulkDeleteRecords);
    document.getElementById('clearSelection')?.addEventListener('click', clearSelection);
    
    // Sort headers
    document.querySelectorAll('.sort-header i').forEach(icon => {
        icon.addEventListener('click', function() {
            const sortBy = this.dataset.sort;
            sortTable(sortBy);
        });
    });
    
    // Pagination
    setupPagination();
}

function calculateTotalHours() {
    const timeIn = document.getElementById('timeInInput')?.value;
    const timeOut = document.getElementById('timeOutInput')?.value;
    const totalHoursInput = document.getElementById('totalHoursInput');
    
    if (timeIn && timeOut && totalHoursInput) {
        const [inHour, inMinute] = timeIn.split(':').map(Number);
        const [outHour, outMinute] = timeOut.split(':').map(Number);
        
        let totalMinutes = (outHour * 60 + outMinute) - (inHour * 60 + inMinute);
        
        // Subtract lunch break (assuming 1 hour)
        totalMinutes -= 60;
        
        const hours = Math.floor(totalMinutes / 60);
        const minutes = totalMinutes % 60;
        const totalHours = hours + (minutes / 60);
        
        totalHoursInput.value = totalHours.toFixed(2);
    }
}

function updateRecordCount() {
    const totalRecords = document.querySelectorAll('#attendanceSheetBody tr').length;
    const presentCount = document.querySelectorAll('.status-present').length;
    const absentCount = document.querySelectorAll('.status-absent').length;
    const lateCount = document.querySelectorAll('.status-late').length;
    
    const totalRecordsEl = document.getElementById('totalRecords');
    const totalPresentEl = document.getElementById('totalPresent');
    const totalAbsentEl = document.getElementById('totalAbsent');
    const totalLateEl = document.getElementById('totalLate');
    
    if (totalRecordsEl) totalRecordsEl.textContent = totalRecords;
    if (totalPresentEl) totalPresentEl.textContent = presentCount;
    if (totalAbsentEl) totalAbsentEl.textContent = absentCount;
    if (totalLateEl) totalLateEl.textContent = lateCount;
}

function updateBulkActions() {
    const selectedCount = document.querySelectorAll('.record-checkbox:checked').length;
    const bulkActions = document.getElementById('bulkActions');
    const selectedCountEl = document.getElementById('selectedCount');
    
    if (bulkActions && selectedCountEl) {
        if (selectedCount > 0) {
            bulkActions.style.display = 'block';
            selectedCountEl.textContent = selectedCount;
        } else {
            bulkActions.style.display = 'none';
        }
    }
}

function clearSelection() {
    document.querySelectorAll('.record-checkbox').forEach(cb => cb.checked = false);
    const selectAll = document.getElementById('selectAll');
    if (selectAll) selectAll.checked = false;
    updateBulkActions();
}

function getSelectedRecords() {
    const selected = [];
    document.querySelectorAll('.record-checkbox:checked').forEach(cb => {
        selected.push(cb.dataset.id);
    });
    return selected;
}

function bulkMarkAsPresent() {
    const selected = getSelectedRecords();
    if (selected.length > 0) {
        if (confirm(`Mark ${selected.length} record(s) as Present?`)) {
            showNotification(`${selected.length} record(s) marked as Present`, 'success');
            clearSelection();
        }
    }
}

function bulkMarkAsAbsent() {
    const selected = getSelectedRecords();
    if (selected.length > 0) {
        if (confirm(`Mark ${selected.length} record(s) as Absent?`)) {
            showNotification(`${selected.length} record(s) marked as Absent`, 'warning');
            clearSelection();
        }
    }
}

function bulkEditRecords() {
    const selected = getSelectedRecords();
    if (selected.length > 0) {
        showModal('addAttendanceModal');
        showNotification(`Editing ${selected.length} selected records`, 'info');
    }
}

function bulkDeleteRecords() {
    const selected = getSelectedRecords();
    if (selected.length > 0) {
        if (confirm(`Delete ${selected.length} record(s)? This action cannot be undone.`)) {
            showNotification(`${selected.length} record(s) deleted`, 'error');
            clearSelection();
        }
    }
}

function applyFilters() {
    const startDate = document.getElementById('startDate')?.value;
    const endDate = document.getElementById('endDate')?.value;
    const status = document.getElementById('statusFilter')?.value;
    const department = document.getElementById('departmentFilter')?.value;
    
    showNotification(`Filters applied: ${startDate} to ${endDate}, Status: ${status}, Department: ${department}`, 'info');
    updateRecordCount();
}

function resetFilters() {
    const today = new Date();
    const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
    const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
    
    const startDate = document.getElementById('startDate');
    const endDate = document.getElementById('endDate');
    const statusFilter = document.getElementById('statusFilter');
    const departmentFilter = document.getElementById('departmentFilter');
    
    if (startDate) startDate.value = formatDateForInput(firstDay);
    if (endDate) endDate.value = formatDateForInput(lastDay);
    if (statusFilter) statusFilter.value = 'all';
    if (departmentFilter) departmentFilter.value = 'all';
    
    showNotification('Filters reset to default', 'info');
    updateRecordCount();
}

function downloadAttendanceSheet() {
    const startDate = document.getElementById('startDate')?.value || '2025-12-01';
    const endDate = document.getElementById('endDate')?.value || '2025-12-31';
    
    // Show loading
    const btn = document.getElementById('downloadSheetBtn');
    if (btn) {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
        btn.disabled = true;
        
        // Simulate download
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.disabled = false;
            
            const filename = `BioTrack_Attendance_${startDate}_to_${endDate}.csv`;
            showNotification(`Attendance sheet downloaded as ${filename}`, 'success');
        }, 1500);
    }
}

function showBulkUpload() {
    showNotification('Bulk upload feature: This allows uploading Excel/CSV files with multiple attendance records.', 'info');
    
    // Create file input
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.csv,.xlsx,.xls';
    input.style.display = 'none';
    
    input.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            showNotification(`Selected file: ${file.name} (${(file.size / 1024).toFixed(2)} KB)`, 'info');
        }
    });
    
    document.body.appendChild(input);
    input.click();
    document.body.removeChild(input);
}

function syncData() {
    const btn = document.getElementById('syncDataBtn');
    if (btn) {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Syncing...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerHTML = originalHtml;
            btn.disabled = false;
            showNotification('Data synchronized successfully', 'success');
            updateConnectionStatus(true);
        }, 2000);
    }
}

function updateConnectionStatus(connected) {
    const statusEl = document.getElementById('connectionStatus');
    if (statusEl) {
        if (connected) {
            statusEl.className = 'connected';
            statusEl.innerHTML = '<i class="fas fa-wifi"></i> Connected';
        } else {
            statusEl.className = 'disconnected';
            statusEl.innerHTML = '<i class="fas fa-wifi-slash"></i> Disconnected';
        }
    }
}

function sortTable(sortBy) {
    const tbody = document.getElementById('attendanceSheetBody');
    if (!tbody) return;
    
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        const aValue = getCellValue(a, sortBy);
        const bValue = getCellValue(b, sortBy);
        
        if (sortBy === 'date') {
            return new Date(bValue) - new Date(aValue);
        } else if (sortBy === 'name') {
            return aValue.localeCompare(bValue);
        }
        
        return 0;
    });
    
    // Clear and re-add sorted rows
    tbody.innerHTML = '';
    rows.forEach((row, index) => {
        // Update the index number
        const cells = row.querySelectorAll('td');
        if (cells.length > 1) {
            cells[1].textContent = index + 1;
        }
        tbody.appendChild(row);
    });
    
    showNotification(`Table sorted by ${sortBy}`, 'info');
}

function getCellValue(row, sortBy) {
    const cells = row.querySelectorAll('td');
    
    switch(sortBy) {
        case 'name':
            return cells[2].textContent.trim();
        case 'date':
            return cells[5].textContent.trim();
        default:
            return '';
    }
}

function setupPagination() {
    const firstPage = document.getElementById('firstPage');
    const prevPage = document.getElementById('prevPage');
    const nextPage = document.getElementById('nextPage');
    const lastPage = document.getElementById('lastPage');
    const pageNumbers = document.querySelectorAll('.page-number');
    const itemsPerPage = document.getElementById('itemsPerPage');
    
    if (firstPage) firstPage.addEventListener('click', () => goToPage(1));
    if (prevPage) prevPage.addEventListener('click', () => goToPage('prev'));
    if (nextPage) nextPage.addEventListener('click', () => goToPage('next'));
    if (lastPage) lastPage.addEventListener('click', () => goToPage(5));
    
    pageNumbers.forEach(number => {
        number.addEventListener('click', function() {
            const page = parseInt(this.textContent);
            goToPage(page);
        });
    });
    
    if (itemsPerPage) {
        itemsPerPage.addEventListener('change', function() {
            showNotification(`Showing ${this.value} records per page`, 'info');
        });
    }
}

function goToPage(page) {
    if (page === 'prev') page = 1;
    if (page === 'next') page = 2;
    
    // Update active page
    document.querySelectorAll('.page-number').forEach(el => {
        el.classList.remove('active');
        if (parseInt(el.textContent) === page) {
            el.classList.add('active');
        }
    });
    
    showNotification(`Navigated to page ${page}`, 'info');
}

// ===== PROFILE FUNCTIONS =====

function initProfile() {
    // Profile tabs
    const profileTabs = document.querySelectorAll('.profile-tab');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    profileTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab
            profileTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding pane
            tabPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === tabName + 'Tab') {
                    pane.classList.add('active');
                }
            });
        });
    });
    
    // Edit profile button
    document.getElementById('editProfileBtn')?.addEventListener('click', function() {
        showNotification('Edit profile feature enabled', 'info');
        // In a real app, this would enable form editing
    });
    
    // Photo upload
    document.getElementById('uploadPhotoBtn')?.addEventListener('click', function() {
        document.getElementById('photoUpload')?.click();
    });
    
    document.getElementById('photoUpload')?.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.getElementById('profilePhotoLarge');
                    if (img) img.src = e.target.result;
                    showNotification('Profile photo updated successfully', 'success');
                };
                reader.readAsDataURL(file);
            } else {
                showNotification('Please select an image file', 'error');
            }
        }
    });
    
    // Document download buttons
    document.querySelectorAll('.document-action').forEach(btn => {
        btn.addEventListener('click', function() {
            const documentName = this.closest('.document-card').querySelector('h5').textContent;
            showNotification(`Downloading ${documentName}...`, 'info');
        });
    });
}

// ===== SETTINGS FUNCTIONS =====

function initSettings() {
    // Settings navigation
    const settingsNavItems = document.querySelectorAll('.settings-nav-item');
    const settingsPanes = document.querySelectorAll('.settings-pane');
    
    settingsNavItems.forEach(item => {
        item.addEventListener('click', function() {
            const settingsType = this.getAttribute('data-settings');
            
            // Update active nav item
            settingsNavItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Show corresponding pane
            settingsPanes.forEach(pane => {
                pane.classList.remove('active');
                if (pane.id === settingsType + 'Settings') {
                    pane.classList.add('active');
                }
            });
        });
    });
    
    // Account form
    document.getElementById('accountForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Account settings saved successfully', 'success');
    });
    
    // Password form
    document.getElementById('passwordForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        const currentPass = document.getElementById('currentPassword')?.value;
        const newPass = document.getElementById('newPassword')?.value;
        const confirmPass = document.getElementById('confirmPassword')?.value;
        
        if (newPass !== confirmPass) {
            showNotification('New passwords do not match', 'error');
            return;
        }
        
        if (newPass.length < 8) {
            showNotification('Password must be at least 8 characters', 'error');
            return;
        }
        
        showNotification('Password changed successfully', 'success');
        this.reset();
    });
    
    // Notification toggles
    document.querySelectorAll('.notification-settings .switch input').forEach(toggle => {
        toggle.addEventListener('change', function() {
            const settingName = this.closest('.setting-item').querySelector('h5').textContent;
            const status = this.checked ? 'enabled' : 'disabled';
            showNotification(`${settingName} ${status}`, 'info');
        });
    });
    
    // Two-factor authentication toggle
    document.querySelector('#securitySettings .switch input')?.addEventListener('change', function() {
        if (this.checked) {
            showNotification('Two-factor authentication enabled', 'success');
        } else {
            showNotification('Two-factor authentication disabled', 'warning');
        }
    });
}

// ===== HELP CENTER FUNCTIONS =====

function initHelpCenter() {
    // Help search
    const helpSearchBtn = document.querySelector('.help-search-btn');
    const helpSearchInput = document.querySelector('.help-search-input');
    
    if (helpSearchBtn && helpSearchInput) {
        helpSearchBtn.addEventListener('click', function() {
            const query = helpSearchInput.value.trim();
            if (query) {
                showNotification(`Searching for: "${query}"`, 'info');
                // In a real app, this would search the knowledge base
            }
        });
        
        helpSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                helpSearchBtn.click();
            }
        });
    }
    
    // Help categories
    document.querySelectorAll('.help-category').forEach(category => {
        category.addEventListener('click', function() {
            const categoryName = this.querySelector('h4').textContent;
            showNotification(`Opening ${categoryName} help section`, 'info');
        });
    });
}

// ===== MODAL FUNCTIONS =====

function setupModalListeners() {
    // Close modal buttons
    document.querySelectorAll('.modal-close, .btn-secondary[id^="cancel"]').forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                hideModal(modal.id);
            }
        });
    });
    
    // Attendance form submission
    document.getElementById('attendanceForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Attendance record saved successfully', 'success');
        hideModal('addAttendanceModal');
        this.reset();
    });
    
    // Leave form submission
    document.getElementById('leaveForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        showNotification('Leave request submitted successfully', 'success');
        hideModal('applyLeaveModal');
        this.reset();
    });
    
    // Check-in/out buttons
    document.getElementById('checkInBtn')?.addEventListener('click', function() {
        showModal('checkInModal');
    });
    
    document.getElementById('checkOutBtn')?.addEventListener('click', function() {
        if (confirm('Are you sure you want to check out?')) {
            showNotification('Checked out successfully', 'success');
        }
    });
    
    document.getElementById('applyLeaveBtn')?.addEventListener('click', function() {
        showModal('applyLeaveModal');
    });
    
    document.getElementById('viewReportBtn')?.addEventListener('click', function() {
        // Navigate to reports section
        const reportsNav = document.querySelector('.nav-item[data-section="reports"]');
        if (reportsNav) reportsNav.click();
    });
    
    // Check-in confirmation
    document.getElementById('confirmCheckIn')?.addEventListener('click', function() {
        showNotification('Checked in successfully', 'success');
        hideModal('checkInModal');
    });
    
    // Report buttons
    document.querySelectorAll('.report-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const reportType = this.getAttribute('data-report');
            if (reportType.includes('download')) {
                showNotification(`Downloading ${reportType.replace('-download', '')} report...`, 'info');
            } else {
                showNotification(`Opening ${reportType} report...`, 'info');
            }
        });
    });
    
    // Generate report button
    document.querySelector('.generate-report-btn')?.addEventListener('click', function() {
        const period = document.getElementById('reportPeriod')?.value || 'monthly';
        showNotification(`Generating ${period} report...`, 'info');
    });
}

function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        
        // Set current date in forms
        if (modalId === 'applyLeaveModal') {
            const today = new Date();
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            
            const startDate = document.getElementById('leaveStart');
            const endDate = document.getElementById('leaveEnd');
            
            if (startDate) startDate.value = today.toISOString().split('T')[0];
            if (endDate) endDate.value = tomorrow.toISOString().split('T')[0];
        }
    }
}

function hideModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

// ===== NOTIFICATION FUNCTIONS =====

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `global-notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add styles if not already added
    if (!document.getElementById('notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .global-notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                display: flex;
                align-items: center;
                gap: 12px;
                z-index: 9999;
                animation: slideInRight 0.3s ease;
                max-width: 400px;
                box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            }
            .global-notification.info {
                background: #3498db;
                color: white;
            }
            .global-notification.success {
                background: #27ae60;
                color: white;
            }
            .global-notification.warning {
                background: #f39c12;
                color: white;
            }
            .global-notification.error {
                background: #e74c3c;
                color: white;
            }
            .notification-close {
                background: none;
                border: none;
                color: inherit;
                cursor: pointer;
                margin-left: auto;
            }
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Add close functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
    
    document.body.appendChild(notification);
}

function getNotificationIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'warning': return 'fa-exclamation-triangle';
        case 'error': return 'fa-times-circle';
        default: return 'fa-info-circle';
    }
}

// ===== EVENT LISTENERS =====

function initEventListeners() {
    // Logout button
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                showNotification('Logging out...', 'info');
                setTimeout(() => {
                    window.location.href = this.href;
                }, 1000);
            }
        });
    }
    
    // Export report button
    const exportBtn = document.querySelector('.export-btn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            
            setTimeout(() => {
                this.innerHTML = originalText;
                showNotification('Report exported successfully', 'success');
            }, 2000);
        });
    }
    
    // Year selection
    const yearSelect = document.getElementById('yearSelect');
    if (yearSelect) {
        yearSelect.addEventListener('change', function() {
            showNotification(`Loading data for ${this.value}...`, 'info');
        });
    }
    
    // Notification bell
    const notificationBell = document.getElementById('notificationBell');
    if (notificationBell) {
        notificationBell.addEventListener('click', function(e) {
            if (!e.target.closest('.notification-dropdown')) {
                const dropdown = document.getElementById('notificationDropdown');
                if (dropdown) {
                    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
                }
            }
        });
    }
    
    // Mark all as read
    const markRead = document.querySelector('.mark-read');
    if (markRead) {
        markRead.addEventListener('click', function() {
            document.querySelectorAll('.notification-item.unread').forEach(item => {
                item.classList.remove('unread');
            });
            showNotification('All notifications marked as read', 'success');
        });
    }
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.notification-bell')) {
            const dropdown = document.getElementById('notificationDropdown');
            if (dropdown) dropdown.style.display = 'none';
        }
        
        if (!e.target.closest('.user-profile')) {
            const dropdown = document.getElementById('profileDropdown');
            if (dropdown) dropdown.style.display = 'none';
        }
    });
}

// ===== SAMPLE DATA =====

function populateSampleData() {
    // Populate weekly table
    const weeklyData = [
        { day: 'Monday', date: 'Dec 1', timeIn: '08:45 AM', timeOut: '05:30 PM', status: 'Present', hours: '8.75', remarks: 'On time' },
        { day: 'Tuesday', date: 'Dec 2', timeIn: '08:30 AM', timeOut: '05:45 PM', status: 'Present', hours: '9.25', remarks: 'Overtime' },
        { day: 'Wednesday', date: 'Dec 3', timeIn: '09:15 AM', timeOut: '05:30 PM', status: 'Late', hours: '8.25', remarks: 'Traffic delay' },
        { day: 'Thursday', date: 'Dec 4', timeIn: '08:45 AM', timeOut: '06:00 PM', status: 'Present', hours: '9.25', remarks: 'Meeting' },
        { day: 'Friday', date: 'Dec 5', timeIn: '08:50 AM', timeOut: '05:30 PM', status: 'Present', hours: '8.67', remarks: 'On time' },
        { day: 'Saturday', date: 'Dec 6', timeIn: '09:00 AM', timeOut: '02:00 PM', status: 'Present', hours: '5.00', remarks: 'Half day' },
        { day: 'Sunday', date: 'Dec 7', timeIn: '--', timeOut: '--', status: 'Weekend', hours: '0.00', remarks: 'Day off' }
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
                <td>${day.remarks}</td>
            `;
            
            weeklyTableBody.appendChild(row);
        });
    }
    
    // Update yearly stats
    const yearStats = {
        totalDays: 260,
        presentDays: 245,
        leave: 15,
        avgHours: 8.2,
        overtime: 45.5,
        attendanceRate: 94.2
    };
    
    document.getElementById('yearTotalDays')?.textContent = yearStats.totalDays;
    document.getElementById('yearPresentDays')?.textContent = yearStats.presentDays;
    document.getElementById('yearLeave')?.textContent = yearStats.leave;
    document.getElementById('yearAvgHours')?.textContent = yearStats.avgHours;
    document.getElementById('yearOvertime')?.textContent = yearStats.overtime + ' hrs';
    document.getElementById('yearAttendanceRate')?.textContent = yearStats.attendanceRate + '%';
}

// ===== UTILITY FUNCTIONS =====

function startLiveUpdates() {
    // Update connection status randomly (for demo)
    setInterval(() => {
        const isConnected = Math.random() > 0.1; // 90% chance of being connected
        updateConnectionStatus(isConnected);
    }, 30000);
    
    // Update live status
    setInterval(() => {
        const liveStatus = document.querySelector('.live-status');
        if (liveStatus) {
            const statusDot = liveStatus.querySelector('.status-dot');
            if (statusDot) {
                statusDot.classList.toggle('active');
            }
        }
    }, 5000);
}

// ===== INITIALIZATION =====

// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('BioTrack Staff Dashboard - Initialization Complete');
    
    // Show welcome notification
    setTimeout(() => {
        showNotification(`Welcome back, ${currentUser.name.split(' ')[0]}! Your dashboard is ready.`, 'success');
    }, 1000);
    
    // Simulate initial data load
    setTimeout(() => {
        updateConnectionStatus(true);
    }, 500);
});