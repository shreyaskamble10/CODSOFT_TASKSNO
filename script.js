
/* =====================================
   BYTEQUIZ - MAIN JAVASCRIPT
   ===================================== */

// DOM Elements
const categoryCards = document.querySelectorAll(".category-card");

const categoryScreen = document.getElementById("category-screen");
const quizScreen = document.getElementById("quiz-screen");

const quizTitle = document.getElementById("quiz-title");
const backButton = document.getElementById("back-btn");

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const feedback = document.getElementById("feedback");

const timerDisplay = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

const attemptedCount = document.getElementById("attempted-count");
const remainingCount = document.getElementById("remaining-count");
const questionTracker = document.getElementById("question-tracker");

const submitButton = document.getElementById("submit-btn");
const nextButton = document.getElementById("next-btn");
const skipButton = document.getElementById("skip-btn");
const resetButton = document.getElementById("reset-btn");

// Question Banks
const questionBanks = {
    "HTML": htmlQuestions,
    "CSS": cssQuestions,
    "JavaScript": javascriptQuestions,
    "Node.js": nodejsQuestions,
    "React.js": reactQuestions,
    "MongoDB": mongodbQuestions,
    "Express.js": expressQuestions,
    "TypeScript": typescriptQuestions,
    "SQL": sqlQuestions
};

// Quiz Variables
let selectedQuestions = [];
let selectedCategory = "";

let currentQuestionIndex = 0;
let answers = [];

let timeLeft = 15 * 60;
let timerInterval = null;

let quizFinished = false;


// =====================================
// START / RESTART QUIZ
// =====================================

categoryCards.forEach(card => {
    card.addEventListener("click", () => {
        const category = card.dataset.category;

        if (!questionBanks[category]) {
            alert("Questions for this category are not available.");
            return;
        }

        startQuiz(category);
    });
});

function startQuiz(category) {
    clearInterval(timerInterval);

    selectedCategory = category;
    selectedQuestions = [...questionBanks[category]];

    if (selectedQuestions.length === 0) {
        alert("No questions available.");
        return;
    }

    // Reset quiz data
    currentQuestionIndex = 0;
    answers = Array(selectedQuestions.length).fill(null);
    timeLeft = 15 * 60;
    quizFinished = false;

    // Show quiz screen
    categoryScreen.style.display = "none";
    quizScreen.style.display = "block";

    // Restore all quiz elements
    questionNumber.style.display = "block";
    questionText.style.display = "block";
    answerOptions.style.display = "block";
    questionTracker.style.display = "grid";
    feedback.style.display = "block";

    submitButton.style.display = "block";
    nextButton.style.display = "block";
    skipButton.style.display = "block";
    resetButton.style.display = "block";

    // Restore button labels and states
    submitButton.textContent = "Submit Quiz";
    nextButton.textContent = "Next Question";

    nextButton.disabled = false;
    submitButton.disabled = false;
    skipButton.disabled = false;
    resetButton.disabled = false;

    // Clear previous result
    answerOptions.innerHTML = "";
    feedback.textContent = "";

    // Restore timer and progress
    timerDisplay.classList.remove("warning");
    updateTimer();
    updateStats();
    updateProgress();

    quizTitle.textContent = category + " Interview Quiz";

    // Render quiz
    renderQuestionTracker();
    showQuestion();

    // Start fresh timer
    startTimer();
}


// =====================================
// SHOW QUESTION
// =====================================

function showQuestion() {
    if (quizFinished || selectedQuestions.length === 0) return;

    const question = selectedQuestions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${selectedQuestions.length}`;

    questionText.textContent = question.question;

    answerOptions.innerHTML = "";
    feedback.textContent = "";
    feedback.style.color = "#94a3b8";

    const savedAnswer = answers[currentQuestionIndex];

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = option;
        button.type = "button";

        if (savedAnswer !== null) {
            button.disabled = true;

            if (index === question.correct) {
                button.classList.add("correct");
            }

            if (index === savedAnswer && savedAnswer !== question.correct) {
                button.classList.add("incorrect");
            }
        } else {
            button.addEventListener("click", () => {
                selectAnswer(index);
            });
        }

        answerOptions.appendChild(button);
    });

    if (savedAnswer !== null) {
        showFeedback(savedAnswer);
    }

    nextButton.disabled =
        currentQuestionIndex === selectedQuestions.length - 1;

    updateStats();
    updateProgress();
    updateQuestionTracker();
}


// =====================================
// SELECT ANSWER
// =====================================

function selectAnswer(selectedIndex) {
    if (quizFinished) return;
    if (answers[currentQuestionIndex] !== null) return;

    answers[currentQuestionIndex] = selectedIndex;

    const question = selectedQuestions[currentQuestionIndex];
    const optionButtons = answerOptions.querySelectorAll(".answer-btn");

    optionButtons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== question.correct) {
            button.classList.add("incorrect");
        }
    });

    showFeedback(selectedIndex);

    updateStats();
    updateProgress();
    updateQuestionTracker();
}


// =====================================
// ANSWER FEEDBACK
// =====================================

function showFeedback(selectedIndex) {
    const question = selectedQuestions[currentQuestionIndex];

    if (selectedIndex === question.correct) {
        feedback.textContent = "Correct answer!";
        feedback.style.color = "#22c55e";
    } else {
        feedback.textContent =
            "Incorrect! The correct answer is: " +
            question.options[question.correct];

        feedback.style.color = "#ef4444";
    }
}


// =====================================
// NEXT QUESTION
// =====================================

nextButton.addEventListener("click", () => {
    if (quizFinished) return;

    if (currentQuestionIndex < selectedQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    }
});


// =====================================
// SKIP QUESTION
// =====================================

skipButton.addEventListener("click", () => {
    if (quizFinished) return;

    if (currentQuestionIndex < selectedQuestions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        const nextUnanswered = answers.findIndex(answer => answer === null);

        if (nextUnanswered !== -1) {
            currentQuestionIndex = nextUnanswered;
            showQuestion();
        }
    }
});


// =====================================
// QUESTION TRACKER
// =====================================

function renderQuestionTracker() {
    questionTracker.innerHTML = "";

    selectedQuestions.forEach((question, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "tracker-btn";
        button.textContent = index + 1;

        button.addEventListener("click", () => {
            if (quizFinished) return;

            currentQuestionIndex = index;
            showQuestion();
        });

        questionTracker.appendChild(button);
    });
}

function updateQuestionTracker() {
    const buttons = questionTracker.querySelectorAll(".tracker-btn");

    buttons.forEach((button, index) => {
        button.classList.remove("current", "attempted", "unanswered");

        if (answers[index] !== null) {
            button.classList.add("attempted");
        } else {
            button.classList.add("unanswered");
        }

        if (index === currentQuestionIndex) {
            button.classList.add("current");
        }
    });
}


// =====================================
// STATISTICS
// =====================================

function updateStats() {
    const attempted = answers.filter(answer => answer !== null).length;
    const remaining = selectedQuestions.length - attempted;

    attemptedCount.textContent = attempted;
    remainingCount.textContent = remaining;
}


// =====================================
// PROGRESS BAR
// =====================================

function updateProgress() {
    if (selectedQuestions.length === 0) return;

    const attempted = answers.filter(answer => answer !== null).length;
    const percentage = (attempted / selectedQuestions.length) * 100;

    progressBar.style.width = percentage + "%";
}


// =====================================
// TIMER
// =====================================

function startTimer() {
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        if (quizFinished) {
            clearInterval(timerInterval);
            return;
        }

        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert("Time is over! Your quiz has been submitted.");
            finishQuiz();
        }
    }, 1000);
}

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 60) {
        timerDisplay.classList.add("warning");
    } else {
        timerDisplay.classList.remove("warning");
    }
}


// =====================================
// SUBMIT QUIZ
// =====================================

submitButton.addEventListener("click", () => {
    if (quizFinished) return;

    const unanswered = answers.filter(answer => answer === null).length;

    if (unanswered > 0) {
        const confirmSubmit = confirm(
            `You have ${unanswered} unanswered questions. Submit the entire quiz anyway?`
        );

        if (!confirmSubmit) return;
    }

    finishQuiz();
});


// =====================================
// FINISH QUIZ
// =====================================

function finishQuiz() {
    if (quizFinished) return;

    quizFinished = true;
    clearInterval(timerInterval);

    const totalQuestions = selectedQuestions.length;

    let correctAnswers = 0;

    answers.forEach((answer, index) => {
        if (
            answer !== null &&
            answer === selectedQuestions[index].correct
        ) {
            correctAnswers++;
        }
    });

    const attempted = answers.filter(answer => answer !== null).length;
    const skipped = totalQuestions - attempted;
    const wrongAnswers = attempted - correctAnswers;

    const accuracy = attempted > 0
        ? ((correctAnswers / attempted) * 100).toFixed(1)
        : "0.0";

    // Hide quiz interface
    questionNumber.style.display = "none";
    questionText.style.display = "none";
    questionTracker.style.display = "none";
    feedback.style.display = "none";

    submitButton.style.display = "none";
    nextButton.style.display = "none";
    skipButton.style.display = "none";
    resetButton.style.display = "none";

    // Keep answerOptions visible for the result
    answerOptions.style.display = "block";

    answerOptions.innerHTML = `
        <div class="quiz-result">
            <h2>Quiz Completed!</h2>

            <p class="result-message">
                You have completed the ${selectedCategory} quiz.
            </p>

            <div class="score-circle">
                <span>${correctAnswers}/${totalQuestions}</span>
                <small>Your Score</small>
            </div>

            <div class="result-details">
                <div class="result-item">
                    <span>Total Questions</span>
                    <strong>${totalQuestions}</strong>
                </div>

                <div class="result-item">
                    <span>Attempted</span>
                    <strong>${attempted}</strong>
                </div>

                <div class="result-item">
                    <span>Correct Answers</span>
                    <strong class="correct-text">${correctAnswers}</strong>
                </div>

                <div class="result-item">
                    <span>Wrong Answers</span>
                    <strong class="wrong-text">${wrongAnswers}</strong>
                </div>

                <div class="result-item">
                    <span>Skipped</span>
                    <strong>${skipped}</strong>
                </div>

                <div class="result-item">
                    <span>Accuracy</span>
                    <strong>${accuracy}%</strong>
                </div>
            </div>

            <button id="restart-btn" type="button">
                Restart Quiz
            </button>

            <button id="result-home-btn" type="button">
                Back to Categories
            </button>
        </div>
    `;

    document.getElementById("restart-btn").addEventListener("click", () => {
        startQuiz(selectedCategory);
    });

    document.getElementById("result-home-btn").addEventListener("click", () => {
        goBackToCategories();
    });
}


// =====================================
// RESET QUIZ
// =====================================

resetButton.addEventListener("click", () => {
    if (quizFinished) return;

    const confirmReset = confirm(
        "Are you sure you want to restart this quiz?"
    );

    if (confirmReset) {
        startQuiz(selectedCategory);
    }
});


// =====================================
// BACK TO CATEGORIES
// =====================================

backButton.addEventListener("click", goBackToCategories);

function goBackToCategories() {
    clearInterval(timerInterval);

    quizFinished = true;

    quizScreen.style.display = "none";
    categoryScreen.style.display = "block";

    // Clear previous quiz content
    answerOptions.innerHTML = "";
    feedback.textContent = "";

    // Restore elements for the next quiz
    questionNumber.style.display = "block";
    questionText.style.display = "block";
    answerOptions.style.display = "block";
    questionTracker.style.display = "grid";
    feedback.style.display = "block";

    submitButton.style.display = "block";
    nextButton.style.display = "block";
    skipButton.style.display = "block";
    resetButton.style.display = "block";

    timerDisplay.classList.remove("warning");
}
