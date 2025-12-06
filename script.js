// Game State
let gameState = {
    currentLevel: 0,
    triviaIndex: 0,
    triviaScore: 0,
    puzzleSolved: false,
    matchScore: 0,
    totalPuzzles: 3,
    triviaCompleted: false,
    puzzleCompleted: false,
    matchCompleted: false
};

// Trivia Questions - CUSTOMIZE THESE WITH YOUR MEMORIES
const triviaQuestions = [
    {
        question: "Where did we first kiss?",
        options: ["Next to ПГПЧЕ", "Next to New Theater", "Next to Tabacco", "Next to TMarket"],
        correct: 0,
        message: "💕 You remember!"
    },
    {
        question: "Where did we hug for the first time?",
        options: ["Next to Your House", "Next to New Theater", "Next to Old Theater", "Next to Kaufland"],
        correct: 2,
        message: "🌟 That day was magical, and every day with you since has been even better."
    },
    {
        question: "On which date did we get into a relationship?",
        options: ["13-08-2025", "10-06-2025", "21-07-2025", "13-07-2025"],
        correct: 3,
        message: "💖 You're absolutely right."
    },
    {
        question: "When is My Birthday?",
        options: ["13-08-2006", "13-07-2006", "21-07-2006", "13-06-2006"],
        correct: 2,
        message: "💖 Correct!"
    },
    {
        question: "What's My favorite Color?",
        options: ["Red", "Blue", "Green", "Purple"],
        correct: 0,
        message: "💖 Correct!"
    },
    {
        question: "What's My favorite thing about You?",
        options: ["Eyes", "Height", "Ass :>", "Everything"],
        correct: 3,
        message: "💖 Correct!"
    }
];

// Memory Match Game Data - CUSTOMIZE WITH YOUR MEMORIES
const matchPairs = [
    { id: 1, emoji: "🌹", category: "roses" },
    { id: 2, emoji: "🌹", category: "roses" },
    { id: 3, emoji: "✈️", category: "travel" },
    { id: 4, emoji: "✈️", category: "travel" },
    { id: 5, emoji: "🎵", category: "music" },
    { id: 6, emoji: "🎵", category: "music" }
];

// Puzzle Image - Replace with your own image URL
const puzzleImageUrl = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Crect fill='%23ff69b4' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' font-size='60' fill='white' text-anchor='middle' dy='.3em'%3E💑%3C/text%3E%3Ctext x='50%25' y='70%25' font-size='24' fill='white' text-anchor='middle'%3EUs Together%3C/text%3E%3C/svg%3E";

// DOM Elements
const startBtn = document.getElementById('startBtn');
const levelCards = document.querySelectorAll('.level-card');
const nextTriviaBtn = document.getElementById('nextTriviaBtn');
const continueBtn = document.getElementById('continueBtn');
const solvePuzzleBtn = document.getElementById('solvePuzzleBtn');
const restartBtn = document.getElementById('restartBtn');
const finalRestartBtn = document.getElementById('finalRestartBtn');

// Event Listeners
startBtn.addEventListener('click', () => showScreen('levelScreen'));
levelCards.forEach(card => {
    card.addEventListener('click', () => {
        const level = card.dataset.level;
        if (level === '1') startTrivia();
        else if (level === '2') startPuzzle();
        else if (level === '3') startMatch();
    });
});
nextTriviaBtn.addEventListener('click', nextTrivia);
continueBtn.addEventListener('click', () => {
    startPuzzle();
});
if (finalRestartBtn) {
    finalRestartBtn.addEventListener('click', () => {
        showFinalMessage();
    });
}

// Screen Management
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// ==================== TRIVIA GAME ====================
function startTrivia() {
    gameState.triviaIndex = 0;
    gameState.triviaScore = 0;
    showScreen('level1Screen');
    loadTriviaQuestion();
}

function loadTriviaQuestion() {
    const question = triviaQuestions[gameState.triviaIndex];
    document.getElementById('trivia-question').textContent = question.question;
    
    const optionsContainer = document.getElementById('trivia-options');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => checkAnswer(index, question.correct));
        optionsContainer.appendChild(optionElement);
    });
    
    const progress = ((gameState.triviaIndex + 1) / triviaQuestions.length) * 100;
    document.getElementById('trivia-progress').style.width = progress + '%';
    document.getElementById('trivia-counter').textContent = `Question ${gameState.triviaIndex + 1} of ${triviaQuestions.length}`;
    
    document.getElementById('trivia-message').classList.remove('show');
    nextTriviaBtn.style.display = 'none';
}

function checkAnswer(selected, correct) {
    const options = document.querySelectorAll('.option');
    options.forEach(opt => opt.style.pointerEvents = 'none');
    
    if (selected === correct) {
        options[selected].classList.add('correct');
        gameState.triviaScore++;
        const message = triviaQuestions[gameState.triviaIndex].message;
        showMessage(message, 'trivia-message');
    } else {
        options[selected].classList.add('incorrect');
        options[correct].classList.add('correct');
        showMessage("That's not quite right, but don't worry! 💪", 'trivia-message');
    }
    
    nextTriviaBtn.style.display = 'block';
}

function nextTrivia() {
    gameState.triviaIndex++;
    if (gameState.triviaIndex < triviaQuestions.length) {
        loadTriviaQuestion();
    } else {
        showTriviaScore();
    }
}

function showTriviaScore() {
    const score = gameState.triviaScore;
    const total = triviaQuestions.length;
    
    // Update score display
    document.getElementById('scoreDisplay').textContent = `${score}/${total}`;
    
    // Generate personalized message based on score
    let scoreMessage = '';
    if (score === total) {
        scoreMessage = "🌟 Perfect Score! You know our love story perfectly! 🌟";
    } else if (score === total - 1) {
        scoreMessage = "💕 Excellent! You really do know me so well!";
    } else if (score >= total - 2) {
        scoreMessage = "❤️ Great job! You know so much about us!";
    } else if (score >= Math.ceil(total / 2)) {
        scoreMessage = "💖 That's good! But our love story is still being written!";
    } else {
        scoreMessage = "😊 Don't worry! This is just the beginning of our journey!";
    }
    
    document.getElementById('scoreMessage').textContent = scoreMessage;
    showScreen('scoreScreen');
    // Mark trivia as completed
    gameState.triviaCompleted = true;
}

// ==================== PUZZLE GAME ====================
function startPuzzle() {
    gameState.puzzleSolved = false;
    showScreen('level2Screen');
    createWordPuzzle();
}

function createWordPuzzle() {
    // Love-themed word puzzle (expanded list)
    const words = [
        "LOVE",
        "FOREVER",
        "HEARTS",
        "KISS",
        "ROMANCE",
        "TOGETHER",
        "SOULMATE",
        "HUGS",
        "ADORE",
        "DARLING",
        "PARTNER",
        "MEMORIES",
        "DATE",
        "LOVING",
        "COMPANION",
        "BELOVED"
    ];
    const selectedWord = words[Math.floor(Math.random() * words.length)];
    const shuffledLetters = selectedWord.split('').sort(() => Math.random() - 0.5).join('');
    
    // Display scrambled letters
    document.getElementById('scrambledDisplay').textContent = shuffledLetters;
    
    // Get input box and set up listener
    const puzzleInput = document.getElementById('puzzleInput');
    puzzleInput.value = '';
    puzzleInput.focus();
    
    puzzleInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkPuzzleAnswer(puzzleInput.value.toUpperCase(), selectedWord);
        }
    });
    
    puzzleInput.addEventListener('input', (e) => {
        e.target.value = e.target.value.toUpperCase();
    });
}

function checkPuzzleAnswer(userInput, correctWord) {
    if (userInput === correctWord) {
        showMessage("🎉 Perfect! You spelled our love! 💕", 'puzzle-message');
        document.getElementById('puzzleInput').disabled = true;
        setTimeout(() => {
            gameState.puzzleCompleted = true;
            completePuzzle();
        }, 1500);
    } else {
        showMessage("❌ Not quite! Try again! 💪", 'puzzle-message');
        document.getElementById('puzzleInput').value = '';
    }
}

// ==================== MEMORY MATCH GAME ====================
function startMatch() {
    gameState.matchScore = 0;
    showScreen('level3Screen');
    document.getElementById('matchCount').textContent = '0';
    createMatchGame();
}

function createMatchGame() {
    const matchGrid = document.getElementById('matchGrid');
    matchGrid.innerHTML = '';
    
    // Enhanced memory pairs with more variety
    const enhancedPairs = [
        { emoji: "💕", name: "Hearts" },
        { emoji: "💕", name: "Hearts" },
        { emoji: "🌹", name: "Roses" },
        { emoji: "🌹", name: "Roses" },
        { emoji: "✨", name: "Sparkle" },
        { emoji: "✨", name: "Sparkle" },
        { emoji: "💑", name: "Couple" },
        { emoji: "💑", name: "Couple" },
        { emoji: "🎵", name: "Music" },
        { emoji: "🎵", name: "Music" },
        { emoji: "🌟", name: "Star" },
        { emoji: "🌟", name: "Star" }
    ];
    
    // Shuffle pairs
    const shuffled = [...enhancedPairs].sort(() => Math.random() - 0.5);
    let selectedCards = [];
    let matchedPairs = 0;
    const totalPairs = enhancedPairs.length / 2;
    let moves = 0;
    
    // Add moves counter
    const movesDisplay = document.createElement('div');
    movesDisplay.style.cssText = 'text-align: center; margin-bottom: 15px; color: var(--text-color); font-weight: bold;';
    movesDisplay.textContent = `Moves: 0`;
    movesDisplay.id = 'movesDisplay';
    matchGrid.parentElement.insertBefore(movesDisplay, matchGrid);
    
    matchGrid.style.gridTemplateColumns = 'repeat(4, 1fr)';
    
    shuffled.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'match-card';
        card.textContent = '?';
        card.dataset.emoji = item.emoji;
        card.dataset.name = item.name;
        card.style.transition = 'all 0.3s ease';
        
        card.addEventListener('click', () => {
            if (card.classList.contains('matched') || card.classList.contains('flipped') || selectedCards.includes(card)) return;
            
            card.textContent = card.dataset.emoji;
            card.classList.add('flipped');
            selectedCards.push(card);
            
            if (selectedCards.length === 2) {
                moves++;
                document.getElementById('movesDisplay').textContent = `Moves: ${moves}`;
                
                const [card1, card2] = selectedCards;
                
                if (card1.dataset.emoji === card2.dataset.emoji) {
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    matchedPairs++;
                    gameState.matchScore = matchedPairs;
                    document.getElementById('matchCount').textContent = matchedPairs;
                    selectedCards = [];
                    
                    if (matchedPairs === totalPairs) {
                        const message = moves <= totalPairs + 2 ? "🌟 Excellent memory! Perfect moves!" : "💖 You matched them all!";
                        showMessage(message, 'match-message');
                        gameState.matchCompleted = true;
                        setTimeout(completePuzzle, 1500);
                    }
                } else {
                    setTimeout(() => {
                        card1.textContent = '?';
                        card2.textContent = '?';
                        card1.classList.remove('flipped');
                        card2.classList.remove('flipped');
                        selectedCards = [];
                    }, 800);
                }
            }
        });
        
        matchGrid.appendChild(card);
    });
}

// ==================== UTILITY FUNCTIONS ====================
function showMessage(text, elementId) {
    const messageEl = document.getElementById(elementId);
    messageEl.textContent = text;
    messageEl.classList.add('show');
}

function completePuzzle() {
    // Check if all games are completed
    if (gameState.triviaCompleted && gameState.puzzleCompleted && gameState.matchCompleted) {
        showAllGamesCompleted();
    } else {
        showScreen('levelScreen');
    }
}

function showAllGamesCompleted() {
    // Update the recap screen with scores
    document.getElementById('recapTrivia').textContent = `${gameState.triviaScore}/6`;
    document.getElementById('finalRestartBtn').addEventListener('click', () => {
        showFinalMessage();
    });
    
    showScreen('allGamesScreen');
}

function showFinalMessage() {
    showScreen('finalScreen');
    playEnvelopeAnimation();
}

function playEnvelopeAnimation() {
    const envelope = document.querySelector('.envelope');
    envelope.style.animation = 'none';
    setTimeout(() => {
        envelope.style.animation = 'openEnvelope 1.5s ease forwards';
    }, 10);
}

function restartGame() {
    gameState = {
        currentLevel: 0,
        triviaIndex: 0,
        triviaScore: 0,
        puzzleSolved: false,
        matchScore: 0,
        totalPuzzles: 3,
        triviaCompleted: false,
        puzzleCompleted: false,
        matchCompleted: false
    };
    showScreen('welcomeScreen');
}

// Personalization Function - CUSTOMIZE YOUR MESSAGE HERE
document.addEventListener('DOMContentLoaded', () => {
    // Initialize floating hearts
    initializeHearts();
    
    // You can customize the final message by changing the content
    const loveLetter = document.getElementById('loveLetter');
    
    // Option: Replace with your custom message
    // Uncomment and modify the lines below:
    /*
    loveLetter.innerHTML = `
        <p>My Dearest [Her Name],</p>
        <p>You did it! You completed every challenge with the grace and beauty that defines who you are.</p>
        <p>[Custom message about specific memories]</p>
        <p>Forever yours,<br><span id="senderName">Your Love 💕</span></p>
    `;
    */
});

// Toast Notifications
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Copy gift code to clipboard
document.addEventListener('click', (e) => {
    if (e.target.id === 'giftCode') {
        const code = e.target.textContent;
        navigator.clipboard.writeText(code);
        showToast('Gift code copied! 📋');
    }
});

// Floating Hearts Animation System
function initializeHearts() {
    // Create hearts periodically
    setInterval(createHeartParticle, 400);
}

function createHeartParticle() {
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    heart.textContent = '❤️';
    
    // Random horizontal position across the screen
    const randomX = Math.random() * window.innerWidth;
    const randomDuration = 3 + Math.random() * 2; // 3-5 seconds
    
    heart.style.left = randomX + 'px';
    heart.style.bottom = '-30px';
    heart.style.animation = `heartFloat ${randomDuration}s ease-in forwards`;
    
    document.body.appendChild(heart);
    
    // Remove heart element after animation completes
    setTimeout(() => {
        heart.remove();
    }, randomDuration * 1000);
}
