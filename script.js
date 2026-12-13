// Quiz data - 15 anime questions with anime category
const quizData = [
    {
        question: "Who is the captain of the Straw Hat Pirates?",
        options: ["Roronoa Zoro", "Monkey D. Luffy", "Sanji", "Nami"],
        answer: "Monkey D. Luffy",
        anime: "One Piece"
    },
    {
        question: "Who was the first person to join Luffy's crew?",
        options: ["Nami", "Usopp", "Roronoa Zoro", "Sanji"],
        answer: "Roronoa Zoro",
        anime: "One Piece"
    },
    {
        question: "Who is Luffy's older brother who died at Marineford?",
        options: ["Sabo", "Portgas D. Ace", "Dragon", "Gol D. Roger"],
        answer: "Portgas D. Ace",
        anime: "One Piece"
    },
    {
        question: "What is Sanji's dream?",
        options: ["To find the One Piece", "To become the Pirate King", "To find the All Blue", "To draw a map of the world"],
        answer: "To find the All Blue",
        anime: "One Piece"
    },
    {
        question: "Which wall was breached first by the Titans?",
        options: ["Wall Rose", "Wall Sina", "Wall Maria", "Wall Eldia"],
        answer: "Wall Maria",
        anime: "Attack on Titan"
    },
    {
        question: "What is Eren Yeager's Titan form called?",
        options: ["Colossal Titan", "Armored Titan", "Beast Titan", "Attack Titan"],
        answer: "Attack Titan",
        anime: "Attack on Titan"
    },
    {
        question: "Who is known as humanity's strongest soldier?",
        options: ["Erwin Smith", "Levi Ackerman", "Mikasa Ackerman", "Armin Arlert"],
        answer: "Levi Ackerman",
        anime: "Attack on Titan"
    },
    {
        question: "Who led the Survey Corps at the start of Attack on Titan?",
        options: ["Erwin Smith", "Hange Zoe", "Pixis", "Keith Shadis"],
        answer: "Erwin Smith",
        anime: "Attack on Titan"
    },
    {
        question: "Which tailed beast is sealed inside Naruto?",
        options: ["One-Tail", "Four-Tail", "Eight-Tail", "Nine-Tails"],
        answer: "Nine-Tails",
        anime: "Naruto"
    },
    {
        question: "Who was Team 7's Jonin sensei?",
        options: ["Iruka Sensei", "Kakashi Hatake", "Jiraiya", "Guy Sensei"],
        answer: "Kakashi Hatake",
        anime: "Naruto"
    },
    {
        question: "Who is Tanjiro's sister who became a demon?",
        options: ["Nezuko Kamado", "Kanao Tsuyuri", "Shinobu Kocho", "Mitsuri Kanroji"],
        answer: "Nezuko Kamado",
        anime: "Demon Slayer"
    },
    {
        question: "What was Tanjiro's first breathing technique?",
        options: ["Flame Breathing", "Water Breathing", "Thunder Breathing", "Wind Breathing"],
        answer: "Water Breathing",
        anime: "Demon Slayer"
    },
    {
        question: "What is Gojo Satoru's Domain Expansion?",
        options: ["Malevolent Shrine", "Unlimited Void", "Chimera Shadow Garden", "Domain Adaptation"],
        answer: "Unlimited Void",
        anime: "Jujutsu Kaisen"
    },
    {
        question: "Which Shinigami dropped the Death Note in the human world?",
        options: ["Rem", "Misa Amane", "Ryuk", "Sidoh"],
        answer: "Ryuk",
        anime: "Death Note"
    },
    {
        question: "Why do Edward and Alphonse Elric search for the Philosopher's Stone?",
        options: ["To become rich", "To defeat the military", "To restore Alphonse's body", "To gain immortality"],
        answer: "To restore Alphonse's body",
        anime: "Fullmetal Alchemist"
    },
    {
        question: "What is Izuku Midoriya's quirk?",
        options: ["Explosion", "One For All", "Half-Cold Half-Hot", "Engine"],
        answer: "One For All",
        anime: "My Hero Academia"
    }
];

// DOM elements
const introScreen = document.getElementById('intro-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const timerEl = document.getElementById('timer');
const animeTagEl = document.getElementById('anime-category');
const progressEl = document.getElementById('progress-counter');

const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');

// State variables
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 10;
let timerInterval = null;
let shuffledQuestions = [];
let hasAnswered = false;

// Stats tracking
let correctCount = 0;
let incorrectCount = 0;
let unansweredCount = 0;

// Shuffle an array (Fisher-Yates)
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Show intro screen
function showIntro() {
    introScreen.classList.remove('hidden');
    quizScreen.classList.add('hidden');
    resultsScreen.classList.add('hidden');

    // Reset all state
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 10;
    timerInterval = null;
    hasAnswered = false;
    correctCount = 0;
    incorrectCount = 0;
    unansweredCount = 0;

    document.getElementById('score-value').textContent = '0';
    document.getElementById('total-questions').textContent = quizData.length;
}

// Start quiz from intro
function startQuiz() {
    shuffledQuestions = shuffleArray(quizData);

    introScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    resultsScreen.classList.add('hidden');

    showQuestion();

    timerEl.textContent = `Time: ${timeLeft}s`;
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            handleTimeUp();
        }
    }, 1000);
}

// Handle when timer runs out without answer
function handleTimeUp() {
    hasAnswered = true;
    unansweredCount++;

    // Skip showing the correct answer - just move to next question immediately
    setTimeout(() => {
        advanceToNext();
    }, 500);
}

// Show current question
function showQuestion() {
    optionsEl.innerHTML = '';
    hasAnswered = false;

    const currentQuestion = shuffledQuestions[currentQuestionIndex];

    // Show anime category above question
    animeTagEl.textContent = currentQuestion.anime;

    // Progress counter
    progressEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;

    // Update question text
    questionEl.textContent = currentQuestion.question;

    // Create option buttons
    currentQuestion.options.forEach(option => {
        const optionBtn = document.createElement('div');
        optionBtn.className = 'option-btn';
        optionBtn.textContent = option;
        optionBtn.addEventListener('click', () => selectAnswer(optionBtn));
        optionsEl.appendChild(optionBtn);
    });

    // Reset timer
    timeLeft = 10;
    timerEl.textContent = `Time: ${timeLeft}s`;
}

// Handle answer selection
function selectAnswer(button) {
    // Prevent multiple clicks / double-click speeding up the quiz
    if (hasAnswered) return;

    hasAnswered = true;
    clearInterval(timerInterval);
    timerInterval = null;

    // Disable all option buttons so no further clicks register
    const buttons = optionsEl.children;
    for (let btn of buttons) {
        btn.style.pointerEvents = 'none';
        btn.classList.add('disabled');
    }

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const isCorrect = button.textContent === currentQuestion.answer;

    if (isCorrect) {
        score++;
        correctCount++;
        button.classList.add('correct');
    } else {
        incorrectCount++;
        button.classList.add('wrong');

        // Highlight correct answer
        for (let opt of optionsEl.children) {
            if (opt.textContent === currentQuestion.answer) {
                opt.classList.add('correct');
            }
        }
    }

    // Move to next question after 1 second
    setTimeout(() => {
        advanceToNext();
    }, 1000);
}

// Advance to next question or show results
function advanceToNext() {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion();
        timerInterval = setInterval(() => {
            timeLeft--;
            timerEl.textContent = `Time: ${timeLeft}s`;

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                timerInterval = null;
                handleTimeUp();
            }
        }, 1000);
    } else {
        showResults();
    }
}

// Show results screen
function showResults() {
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');

    const previousHighScore = localStorage.getItem('animeHighScore') || 0;
    const isNewHighScore = score > previousHighScore;

    if (isNewHighScore) {
        localStorage.setItem('animeHighScore', score);
    }

    const total = shuffledQuestions.length;
    const accuracy = Math.round((score / total) * 100);
    const highScore = Math.max(score, previousHighScore);

    // Score value
    document.getElementById('score-value').textContent = score;
    document.getElementById('total-questions').textContent = total;
    document.getElementById('accuracy-value').textContent = `${accuracy}%`;
    document.getElementById('high-score-value').textContent = highScore;

    // New stats
    document.getElementById('correct-count').textContent = correctCount;
    document.getElementById('incorrect-count').textContent = incorrectCount;
    document.getElementById('unanswered-count').textContent = unansweredCount;

    // Score badge color based on accuracy
    const scoreBadge = document.getElementById('score-badge');
    scoreBadge.innerHTML = `<span>${score}</span>`;
    scoreBadge.className = 'score-badge';

    if (accuracy === 100) {
        scoreBadge.classList.add('perfect');
        document.getElementById('performance-message').textContent = "🌟 Perfect Score! Anime Master! 🌟";
    } else if (accuracy >= 75) {
        scoreBadge.classList.add('great');
        document.getElementById('performance-message').textContent = "🔥 Great job! You're a true otaku!";
    } else if (accuracy >= 50) {
        scoreBadge.classList.add('good');
        document.getElementById('performance-message').textContent = "👍 Not bad! Keep watching more anime!";
    } else {
        scoreBadge.classList.add('needs-work');
        document.getElementById('performance-message').textContent = "📚 Time to binge-watch some more anime!";
    }

    // High score message
    const highScoreMsg = document.getElementById('high-score-message');
    if (isNewHighScore) {
        highScoreMsg.textContent = "🎉 New High Score! Congratulations!";
        highScoreMsg.className = 'new-high-score';
    } else {
        highScoreMsg.textContent = `Your best score so far: ${previousHighScore}`;
        highScoreMsg.className = '';
    }
}

// Restart quiz
function restartQuiz() {
    showIntro();
}

// Event listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);

// Initialize
window.addEventListener('load', showIntro);