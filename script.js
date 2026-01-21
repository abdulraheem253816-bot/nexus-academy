// script.js – ab full working version

console.log("JavaScript successfully connected! 🚀 Abdul bhai");

// Particles background (pehle wala code yahan paste kar sakte ho agar chaaho)

// 1. Quick Notes auto-save
const notesArea = document.getElementById('quickNotes');
if (notesArea) {
    // Purane notes load karo
    notesArea.value = localStorage.getItem('quickNotes') || '';
    // Auto-resize textarea
notesArea.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = (this.scrollHeight) + 'px';
    
    // Optional: Save indicator
    const indicator = document.createElement('small');
    indicator.textContent = 'Saving...';
    indicator.style.color = 'var(--accent)';
    this.parentNode.appendChild(indicator);
    setTimeout(() => indicator.remove(), 1500);
});

    // Har change pe save
    notesArea.addEventListener('input', () => {
        localStorage.setItem('quickNotes', notesArea.value);
        console.log("Notes saved!");  // test ke liye
    });
}

// 2. Streak button
const streakEl = document.getElementById('streakCount');
let streak = parseInt(localStorage.getItem('streak') || '17');
if (streakEl) {
    streakEl.textContent = streak;
}

function updateStreak() {
    streak++;
    streakEl.textContent = streak;
    localStorage.setItem('streak', streak);
    alert('Streak badh gaya! 🔥 Ab ' + streak + ' days');
    streakEl.style.animation = 'streakJump 0.5s';
setTimeout(() => streakEl.style.animation = '', 500);
}

// 3. Flashcard flip (CSS already hai, yahan extra control)
const flashcard = document.getElementById('flashcard');
if (flashcard) {
    flashcard.addEventListener('mouseenter', () => {
        flashcard.style.transform = 'rotateY(180deg)';
    });
    flashcard.addEventListener('mouseleave', () => {
        flashcard.style.transform = 'rotateY(0deg)';
    });
}

// 4. Hero button pe scroll
const startBtn = document.getElementById('startBtn');
if (startBtn) {
    startBtn.addEventListener('click', () => {
        document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
        console.log("Scrolling to dashboard...");
    });
}
// Quiz Logic
const quizData = [
    {
        question: "What is the capital of Pakistan?",
        options: ["Karachi", "Lahore", "Islamabad", "Peshawar"],
        correct: 2  // index 2 = Islamabad
    },
    {
        question: "2 + 2 × 2 = ?",
        options: ["6", "8", "4", "10"],
        correct: 0  // 6 (BODMAS rule)
    },
    {
        question: "JavaScript is a _____ language.",
        options: ["Compiled", "Interpreted", "Assembly", "Machine"],
        correct: 1
    }
    // Aur questions add kar sakte ho
];

let currentQuestion = 0;
let score = 0;

const questionText = document.getElementById('questionText');
const optionsDiv = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const scoreText = document.getElementById('scoreText');

function loadQuestion() {
    if (currentQuestion >= quizData.length) {
        // Quiz end
        questionText.textContent = "Quiz Completed!";
        optionsDiv.innerHTML = "";
        nextBtn.style.display = 'none';
        scoreText.textContent = `Your Score: ${score} / ${quizData.length}`;
        return;
    }

    const q = quizData[currentQuestion];
    questionText.textContent = q.question;
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.textContent = opt;
        btn.style.display = 'block';
        btn.style.margin = '10px 0';
        btn.style.padding = '10px';
        btn.style.width = '100%';
        btn.style.background = 'rgba(255,255,255,0.1)';
        btn.style.border = '1px solid var(--accent)';
        btn.style.color = 'white';
        btn.style.borderRadius = '8px';
        btn.style.cursor = 'pointer';

        btn.onclick = () => checkAnswer(index, btn);
        optionsDiv.appendChild(btn);
    });

    nextBtn.style.display = 'none';
    scoreText.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
}

function checkAnswer(selectedIndex, selectedBtn) {
    const correctIndex = quizData[currentQuestion].correct;

    // Disable all buttons
    Array.from(optionsDiv.children).forEach(btn => btn.disabled = true);

    // Highlight correct & wrong
    Array.from(optionsDiv.children).forEach((btn, i) => {
        if (i === correctIndex) {
            btn.style.background = 'green';
        }
        if (i === selectedIndex && i !== correctIndex) {
            btn.style.background = 'red';
        }
    });

    if (selectedIndex === correctIndex) {
        score++;
    }

    nextBtn.style.display = 'block';
}

nextBtn.onclick = () => {
    currentQuestion++;
    loadQuestion();
};

// Quiz start karo (page load pe ya button se)
loadQuestion();
// Chart.js Setup
const ctx = document.getElementById('progressChart')?.getContext('2d');
if (ctx) {
    new Chart(ctx, {
        type: 'bar',  // ya 'line', 'pie' etc.
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Study Hours',
                data: [4, 6, 3, 8, 5, 7, 2],
                backgroundColor: 'rgba(0, 240, 255, 0.6)',
                borderColor: 'rgba(0, 240, 255, 1)',
                borderWidth: 1
            }]
        },
        options: {
            scales: { y: { beginAtZero: true } },
            plugins: { legend: { labels: { color: 'white' } } }
        }
    });
}