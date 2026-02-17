// Animated stars
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starCount = 100;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.width = Math.random() * 3 + 'px';
        star.style.height = star.style.width;
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
}

// Ramadan 2026 dates
const ramadanStart = new Date('2026-02-18T00:00:00-06:00');
const eidDate = new Date('2026-03-20T00:00:00-06:00');

// Suhoor and Iftar times
const mealTimes = [
    { suhoor: "5:26 AM", iftar: "5:27 PM" }, // Day 1 - Feb 18
    { suhoor: "5:25 AM", iftar: "5:28 PM" }, // Day 2
    { suhoor: "5:24 AM", iftar: "5:29 PM" }, // Day 3
    { suhoor: "5:23 AM", iftar: "5:30 PM" }, // Day 4
    { suhoor: "5:22 AM", iftar: "5:31 PM" }, // Day 5
    { suhoor: "5:21 AM", iftar: "5:32 PM" }, // Day 6
    { suhoor: "5:20 AM", iftar: "5:33 PM" }, // Day 7
    { suhoor: "5:19 AM", iftar: "5:34 PM" }, // Day 8
    { suhoor: "5:17 AM", iftar: "5:35 PM" }, // Day 9
    { suhoor: "5:16 AM", iftar: "5:36 PM" }, // Day 10
    { suhoor: "5:15 AM", iftar: "5:37 PM" }, // Day 11
    { suhoor: "5:14 AM", iftar: "5:38 PM" }, // Day 12
    { suhoor: "5:13 AM", iftar: "5:39 PM" }, // Day 13
    { suhoor: "5:12 AM", iftar: "5:40 PM" }, // Day 14
    { suhoor: "5:11 AM", iftar: "5:41 PM" }, // Day 15
    { suhoor: "5:10 AM", iftar: "5:42 PM" }, // Day 16
    { suhoor: "5:09 AM", iftar: "5:43 PM" }, // Day 17
    { suhoor: "5:08 AM", iftar: "5:44 PM" }, // Day 18
    { suhoor: "5:06 AM", iftar: "5:45 PM" }, // Day 19
    { suhoor: "5:05 AM", iftar: "5:46 PM" }, // Day 20
    { suhoor: "5:04 AM", iftar: "5:47 PM" }, // Day 21
    { suhoor: "5:03 AM", iftar: "5:48 PM" }, // Day 22
    { suhoor: "5:02 AM", iftar: "5:49 PM" }, // Day 23
    { suhoor: "5:01 AM", iftar: "5:50 PM" }, // Day 24
    { suhoor: "5:00 AM", iftar: "5:51 PM" }, // Day 25
    { suhoor: "4:59 AM", iftar: "5:52 PM" }, // Day 26
    { suhoor: "4:58 AM", iftar: "5:53 PM" }, // Day 27
    { suhoor: "4:56 AM", iftar: "5:54 PM" }, // Day 28
    { suhoor: "4:55 AM", iftar: "5:55 PM" }, // Day 29
    { suhoor: "4:54 AM", iftar: "5:56 PM" }  // Day 30
];

// Countdown timer
function updateCountdown() {
    const now = new Date();
    const diff = eidDate - now;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Calculate current day of Ramadan
function getCurrentRamadanDay() {
    const now = new Date();
    const diff = now - ramadanStart;
    const day = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, Math.min(30, day));
}

// Generate tracker for current 10-day period
function generateTracker() {
    const currentDay = getCurrentRamadanDay();
    let startDay, endDay;
    
    // Determine which 10-day period we're in
    if (currentDay <= 10) {
        startDay = 1;
        endDay = 10;
    } else if (currentDay <= 20) {
        startDay = 11;
        endDay = 20;
    } else {
        startDay = 21;
        endDay = 30;
    }

    const trackerContent = document.getElementById('trackerContent');
    
    // Build the day numbers row
    let dayNumbersHTML = '<div class="tracker-grid"><div class="tracker-label-cell">Day</div>';
    for (let i = startDay; i <= endDay; i++) {
        dayNumbersHTML += `<div class="day-number">${i}</div>`;
    }
    dayNumbersHTML += '</div>';

    // Build Suhoor row
    let suhoorHTML = '<div class="tracker-grid suhoor-row"><div class="tracker-label"> Suhoor ☕ </div>';
    for (let i = startDay; i <= endDay; i++) {
        suhoorHTML += `<div class="tracker-circle" data-day="${i}" data-type="suhoor"></div>`;
    }
    suhoorHTML += '</div>';

    // Build Iftar row
    let iftarHTML = '<div class="tracker-grid iftar-row"><div class="tracker-label"> Iftar 🍢 </div>';
    for (let i = startDay; i <= endDay; i++) {
        iftarHTML += `<div class="tracker-circle" data-day="${i}" data-type="iftar"></div>`;
    }
    iftarHTML += '</div>';

    trackerContent.innerHTML = dayNumbersHTML + suhoorHTML + iftarHTML;
    
    // Now initialize the click handlers
    initTracker();
}

// Tracker functionality
function initTracker() {
    const circles = document.querySelectorAll('.tracker-circle');
    
    // Load saved data
    const savedData = JSON.parse(localStorage.getItem('ramadanTracker') || '{}');
    
    circles.forEach(circle => {
        const day = circle.dataset.day;
        const type = circle.dataset.type;
        const key = `${day}-${type}`;
        
        if (savedData[key]) {
            circle.classList.add('checked');
        }
        
        circle.addEventListener('click', function() {
            this.classList.toggle('checked');
            
            // Save to localStorage
            const data = JSON.parse(localStorage.getItem('ramadanTracker') || '{}');
            if (this.classList.contains('checked')) {
                data[key] = true;
            } else {
                delete data[key];
            }
            localStorage.setItem('ramadanTracker', JSON.stringify(data));
        });
    });
}

// Initialize
createStars();
updateCountdown();
setInterval(updateCountdown, 1000);

// Generate the tracker on page load
generateTracker();

// Check every hour if we need to update the tracker to a new 10-day period
setInterval(() => {
    generateTracker();
}, 3600000); // Check every hour