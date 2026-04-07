// Logout Functionality
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear session data
        sessionStorage.removeItem('userRole');
        sessionStorage.removeItem('userId');
        window.location.href = 'index.html';
    }
}

// Check user role on page load
function checkUserRole() {
    const userRole = sessionStorage.getItem('userRole');
    if (!userRole) {
        window.location.href = 'index.html';
    }
    return userRole;
}

// Performance Analysis Logic
function analyzePerformance() {
    const attendanceInput = document.getElementById('attendance');
    const marksInput = document.getElementById('marks');
    const alertBox = document.getElementById('alertBox');
    const alertContent = document.getElementById('alertContent');

    // Get input values
    const attendance = parseFloat(attendanceInput.value);
    const marks = parseFloat(marksInput.value);

    // Validation
    if (isNaN(attendance) || isNaN(marks)) {
        showAlert('Please enter both attendance and marks values.', 'warning');
        return;
    }

    if (attendance < 0 || attendance > 100 || marks < 0 || marks > 100) {
        showAlert('Please enter values between 0 and 100.', 'warning');
        return;
    }

    // Update attendance display
    updateAttendanceDisplay(attendance);

    // Analysis Logic
    const lowAttendance = attendance < 75;
    const lowMarks = marks < 60;

    let message = '';
    let alertType = 'success';

    if (lowAttendance && lowMarks) {
        // Both low
        message = `<strong>⚠️ Combined Warning</strong><br><br>Your attendance (${attendance}%) and marks (${marks}/100) are both below acceptable levels.<br><br>• <strong>Low attendance:</strong> Attend classes regularly to maintain at least 75% attendance.<br>• <strong>Low marks:</strong> Revise subjects thoroughly and complete all assignments on time.<br><br>We recommend you to speak with your instructors for additional support.`;
        alertType = 'danger';
    } else if (lowAttendance) {
        // Only attendance low
        message = `<strong>📋 Attendance Alert</strong><br><br>Your current attendance is ${attendance}%, which is below the required 75% threshold.<br><br>Please attend classes regularly to maintain good academic standing. Missing more classes may affect your overall performance and grades.`;
        alertType = 'warning';
    } else if (lowMarks) {
        // Only marks low
        message = `<strong>📚 Academic Alert</strong><br><br>Your current marks are ${marks}/100, which indicates you need improvement.<br><br>We recommend to:<br>• Review course materials and concepts<br>• Complete all assignments on time<br>• Seek help from instructors or tutors<br>• Practice problem-solving regularly`;
        alertType = 'warning';
    } else {
        // Both good
        message = `<strong>✅ Excellent Performance!</strong><br><br>Great job! Your attendance is ${attendance}% and marks are ${marks}/100.<br><br>Keep up the excellent work! You're maintaining strong academic standards. Continue with your consistent effort and dedication.`;
        alertType = 'success';
    }

    showAlert(message, alertType);

    // Generate personalized plan
    generateDistinctionPlan(attendance, marks);
}

// Generate Personalized Distinction Plan
function generateDistinctionPlan(attendance, marks) {
    const planCard = document.getElementById('planCard');
    const planList = document.getElementById('planList');
    const motivationBox = document.getElementById('motivationBox');
    const currentMarksTarget = document.getElementById('currentMarksTarget');
    const improvementTarget = document.getElementById('improvementTarget');

    // Show plan card
    planCard.classList.remove('hidden');

    // Update target box
    currentMarksTarget.textContent = Math.round(marks);
    const improvement = Math.max(0, 75 - marks);
    improvementTarget.textContent = improvement > 0 ? '+' + Math.round(improvement) : 'Achieved! 🎯';

    // Clear previous plan
    planList.innerHTML = '';
    motivationBox.innerHTML = '';

    // Generate plan based on conditions
    const intentions = [];
    const lowAttendance = attendance < 75;
    const lowMarks = marks < 60;
    const mediumMarks = marks >= 60 && marks < 75;
    const excellentPerformance = attendance > 85 && marks > 75;

    // Attendance < 75%
    if (lowAttendance) {
        intentions.push(
            'Attend all classes for the next 2 weeks without fail',
            'Schedule a meeting with your mentor to discuss attendance issues',
            'Create a calendar reminder for all upcoming classes',
            'Avoid any unplanned absences and maintain consistency'
        );
    }

    // Marks < 60
    if (lowMarks) {
        intentions.push(
            'Dedicate 2 hours daily for subject revision and practice',
            'Solve previous year question papers to understand exam patterns',
            'Complete all pending assignments and submissions immediately',
            'Form a study group with classmates for collaborative learning',
            'Reach out to instructors during office hours for clarification'
        );
    }
    // Marks 60-75
    else if (mediumMarks) {
        intentions.push(
            'Practice important questions and focus on weak topics',
            'Improve your writing speed and time management during exams',
            'Take weekly mock tests to assess your progress',
            'Review previous papers and focus on frequently asked questions',
            'Create detailed notes and revise them daily'
        );
    }

    // Both excellent
    if (excellentPerformance) {
        intentions.push(
            'Maintain your current consistent effort and dedication',
            'Help peers in their studies to reinforce your own concepts',
            'Focus on advanced topics and competitive edge',
            'Continue attending classes regularly without compromise'
        );
    }

    // If nothing is low (but not excellent), general recommendations
    if (intentions.length === 0) {
        intentions.push(
            'Maintain your current attendance and study schedule',
            'Continue working towards improvement',
            'Set weekly learning goals and track your progress',
            'Participate actively in class discussions and assignments'
        );
    }

    // Populate plan list
    intentions.forEach(intention => {
        const li = document.createElement('li');
        li.textContent = intention;
        planList.appendChild(li);
    });

    // Generate motivation message
    let motivationMessage = '';

    if (excellentPerformance) {
        motivationMessage = '🌟 You are on track for Distinction! Maintain your consistency and dedication. Your hard work is paying off!';
    } else if (lowAttendance && lowMarks) {
        motivationMessage = '💪 Don\'t worry! Challenges are temporary. Follow this plan, stay focused, and you\'ll see remarkable improvement. Every small step counts!';
    } else if (lowAttendance) {
        motivationMessage = '📚 Your marks are good! Just focus on improving your attendance. Consistent class participation will further boost your performance.';
    } else if (lowMarks) {
        motivationMessage = '✨ Your attendance is excellent! Now put in focused effort on studies, and you\'ll reach your distinction goal soon!';
    } else if (mediumMarks) {
        motivationMessage = '🎯 You\'re almost there! A little more effort in studies and consistent practice will help you achieve distinction. Keep going!';
    } else {
        motivationMessage = '🌈 You\'re doing well! Follow this plan and stay committed to your goals. Success is within your reach!';
    }

    motivationBox.textContent = motivationMessage;

    // Generate suggestions and tips
    generateSuggestionsAndTips(attendance, marks);
}

// Generate Suggestions and Tips
function generateSuggestionsAndTips(attendance, marks) {
    const suggestionsCard = document.getElementById('suggestionsCard');
    const attendanceSuggestions = document.getElementById('attendanceSuggestions');
    const marksSuggestions = document.getElementById('marksSuggestions');
    const statsSummary = document.getElementById('statsSummary');

    // Show suggestions card
    suggestionsCard.classList.remove('hidden');

    // Clear previous suggestions
    attendanceSuggestions.innerHTML = '';
    marksSuggestions.innerHTML = '';
    statsSummary.innerHTML = '';

    // ATTENDANCE SUGGESTIONS
    const attendanceTips = [];

    if (attendance < 50) {
        attendanceTips.push(
            'Critical: Your attendance is very low. Immediate action required!',
            'Attend every single class for the next 2 weeks without exception',
            'Inform your mentor about any personal issues affecting attendance',
            'Set daily phone reminders for all your classes',
            'Consider adjusting your schedule to accommodate all classes'
        );
    } else if (attendance < 75) {
        attendanceTips.push(
            'Your attendance is below the required 75% threshold',
            'Plan to attend at least 3-4 classes per week consistently',
            'Identify classes you are missing and prioritize attending them',
            'Speak with your mentor about any challenges in attending classes',
            'Create a calendar with all class timings and set reminders'
        );
    } else if (attendance < 85) {
        attendanceTips.push(
            'Good attendance! Aim to maintain or improve it further',
            'Continue with your current attendance pattern',
            'Try to attend at least 90% of all classes for better understanding',
            'If you have to miss, inform your instructor in advance',
            'Make up missed classes by reviewing notes or asking classmates'
        );
    } else {
        attendanceTips.push(
            'Excellent attendance! Keep up this consistent performance',
            'Your regular class attendance is a key factor in your success',
            'Continue maintaining this commitment throughout the semester',
            'Help classmates who are struggling with attendance',
            'Use class time wisely to maximize learning outcomes'
        );
    }

    // Populate attendance suggestions
    attendanceTips.forEach(tip => {
        const li = document.createElement('li');
        li.textContent = tip;
        attendanceSuggestions.appendChild(li);
    });

    // ACADEMIC PERFORMANCE SUGGESTIONS
    const marksTips = [];

    if (marks < 40) {
        marksTips.push(
            'Your marks indicate you need urgent academic support',
            'Schedule a meeting with your instructor to understand weak areas',
            'Join a tutoring program or study group immediately',
            'Dedicate 3-4 hours daily to revision and practice',
            'Solve past exam papers and practice with answer keys',
            'Complete all pending assignments and submissions',
            'Use online resources and video tutorials for difficult concepts'
        );
    } else if (marks < 60) {
        marksTips.push(
            'Your marks are below satisfactory level. Focus on improvement',
            'Dedicate at least 2 hours daily for subject revision',
            'Solve previous year question papers to understand patterns',
            'Complete all pending assignments and submit on time',
            'Form a study group with classmates for collaborative learning',
            'Visit instructors during office hours for one-on-one help',
            'Practice regularly and take self-assessments'
        );
    } else if (marks < 75) {
        marksTips.push(
            'You\'re on the right track! A little more effort will get you to distinction',
            'Focus on strengthening weak topics in each subject',
            'Practice important and frequently asked questions',
            'Improve your time management during exams',
            'Take weekly mock tests and analyze your performance',
            'Review previous papers and focus on improved writing',
            'Maintain consistent daily study habits'
        );
    } else {
        marksTips.push(
            'Excellent academic performance! You\'re on track for distinction',
            'Continue with your current study and practice routine',
            'Focus on maintaining or improving consistency across all subjects',
            'Help peers in subjects where you are strong',
            'Solve advanced problems to deepen your understanding',
            'Stay updated with latest developments in your subjects',
            'Maintain your high standards throughout the academic year'
        );
    }

    // Populate marks suggestions
    marksTips.forEach(tip => {
        const li = document.createElement('li');
        li.textContent = tip;
        marksSuggestions.appendChild(li);
    });

    // STATS SUMMARY
    let statsHTML = '<div class="stats-summary-title">📊 Your Performance Snapshot</div><div class="stats-grid">';

    // Attendance status
    let attendanceStatus = 'low';
    if (attendance >= 85) attendanceStatus = 'high';
    else if (attendance >= 75) attendanceStatus = 'medium';

    // Marks status
    let marksStatus = 'low';
    if (marks >= 75) marksStatus = 'high';
    else if (marks >= 60) marksStatus = 'medium';

    statsHTML += `
        <div class="stats-item ${attendanceStatus}">
            <div class="stats-item-label">Attendance</div>
            <div class="stats-item-value">${Math.round(attendance)}%</div>
        </div>
        <div class="stats-item ${marksStatus}">
            <div class="stats-item-label">Current Marks</div>
            <div class="stats-item-value">${Math.round(marks)}/100</div>
        </div>
        <div class="stats-item ${marksStatus}">
            <div class="stats-item-label">Target Marks</div>
            <div class="stats-item-value">75+</div>
        </div>
    `;

    statsHTML += '</div>';
    statsSummary.innerHTML = statsHTML;
}

// Update Attendance Display
function updateAttendanceDisplay(attendancePercent) {
    // Total working days in April (sample)
    const totalDays = 24;
    
    // Calculate present and absent days
    const presentDays = Math.round((attendancePercent / 100) * totalDays);
    const absentDays = totalDays - presentDays;

    // Update DOM elements
    document.getElementById('attendancePercent').textContent = Math.round(attendancePercent) + '%';
    document.getElementById('presentDays').textContent = presentDays;
    document.getElementById('absentDays').textContent = absentDays;
    document.getElementById('totalDays').textContent = totalDays;

    // Update status bar
    const statusBar = document.getElementById('statusBar');
    statusBar.style.width = attendancePercent + '%';

    // Update status legend
    const absentPercent = 100 - attendancePercent;
    document.querySelector('.status-legend').innerHTML = `
        <span class="legend-item">
            <span class="legend-color present-color"></span>
            <span>${Math.round(attendancePercent)}% Present</span>
        </span>
        <span class="legend-item">
            <span class="legend-color absent-color"></span>
            <span>${Math.round(absentPercent)}% Absent</span>
        </span>
    `;

    // Update circle progress
    const circumference = 282.74;
    const offset = circumference - (attendancePercent / 100) * circumference;
    const circleProgress = document.querySelector('.circle-progress');
    if (circleProgress) {
        circleProgress.style.strokeDashoffset = offset;
    }
}

// Show Alert Function
function showAlert(message, type) {
    const alertBox = document.getElementById('alertBox');
    const alertContent = document.getElementById('alertContent');

    // Remove all type classes
    alertBox.classList.remove('success', 'warning', 'danger', 'hidden');

    // Add appropriate type class
    if (type) {
        alertBox.classList.add(type);
    }

    // Set message
    alertContent.innerHTML = message;

    // Show alert
    alertBox.classList.remove('hidden');

    // Scroll to alert
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set student details (optional - can be dynamic)
    console.log('Dashboard loaded successfully');

    // Add enter key support for form
    const attendanceInput = document.getElementById('attendance');
    const marksInput = document.getElementById('marks');

    if (marksInput) {
        marksInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                analyzePerformance();
            }
        });
    }

    // Initialize attendance with sample data
    updateAttendanceDisplay(87);
});
