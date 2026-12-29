
const categoryCards = document.querySelectorAll(".category-card");

const categoryScreen = document.getElementById("category-screen");
const quizScreen = document.getElementById("quiz-screen");

const quizTitle = document.getElementById("quiz-title");
const backButton = document.getElementById("back-btn");

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const feedback = document.getElementById("feedback");
const timerElement = document.getElementById("timer");
const progressBar = document.getElementById("progress-bar");

let currentCategory = "";
let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];

let timeLeft = 15 * 60;
let timerInterval = null;
let quizFinished = false;

// Select a category
categoryCards.forEach((card) => {
    card.addEventListener("click", () => {

        currentCategory = card.dataset.category;

        if (currentCategory === "HTML") {
            selectedQuestions = htmlQuestions;
        } else if (currentCategory === "CSS") {
            selectedQuestions = cssQuestions;
        } else if (currentCategory === "JavaScript") {
            selectedQuestions = javascriptQuestions;
        } else if (currentCategory === "Node.js") {
            selectedQuestions = nodejsQuestions;
        } else if (currentCategory === "React.js") {
            selectedQuestions = reactQuestions;
        } else if (currentCategory === "MongoDB") {
            selectedQuestions = mongodbQuestions;
        } else if (currentCategory === "Express.js") {
            selectedQuestions = expressQuestions;
        } else if (currentCategory === "SQL") {
            selectedQuestions = sqlQuestions;
        } else if (currentCategory === "TypeScript") {
            selectedQuestions = typescriptQuestions;
        } else {
            alert("This quiz is not connected yet!");
            return;
        }

        currentQuestionIndex = 0;
        score = 0;
        quizFinished = false;

        categoryScreen.style.display = "none";
        quizScreen.style.display = "block";

        quizTitle.textContent = `${currentCategory} Quiz`;

        startTimer();
        showQuestion();
    });
});

// Timer
function startTimer() {
    clearInterval(timerInterval);

    timeLeft = 15 * 60;
    updateTimer();

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimer();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showResult(true);
        }
    }, 1000);
}

// Update timer display
function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerElement.textContent =
        `⏱ ${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    if (timeLeft <= 60) {
        timerElement.classList.add("warning");
    } else {
        timerElement.classList.remove("warning");
    }
}

// Display question
function showQuestion() {
    const currentQuestion = selectedQuestions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${selectedQuestions.length}`;
    
    const progress =
    ((currentQuestionIndex + 1) / selectedQuestions.length) * 100;

    progressBar.style.width = `${progress}%`;


    questionText.textContent = currentQuestion.question;

    answerOptions.innerHTML = "";
    feedback.textContent = "";

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answerOptions.appendChild(button);
    });
}

// Check answer
function checkAnswer(selectedIndex) {
    if (quizFinished) return;

    const currentQuestion = selectedQuestions[currentQuestionIndex];

    const buttons = answerOptions.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === currentQuestion.correct) {
            button.classList.add("correct");
        }

        console.log("Correct answer index:", currentQuestion.correct);
        console.log("Button index:", index);
        console.log("Button classes:", button.className);

        if (
            index === selectedIndex &&
            selectedIndex !== currentQuestion.correct
        ) {
            button.classList.add("incorrect");
        }
    });

    if (selectedIndex === currentQuestion.correct) {
        feedback.textContent = "Correct answer!";
        feedback.style.color = "green";
        score++;
    } else {
        feedback.textContent =
            `Incorrect! Correct answer: ${currentQuestion.options[currentQuestion.correct]}`;
        feedback.style.color = "red";
    }

    const nextButton = document.createElement("button");

    nextButton.textContent =
        currentQuestionIndex === selectedQuestions.length - 1
            ? "Finish Quiz"
            : "Next Question";

    nextButton.id = "next-btn";

    nextButton.addEventListener("click", () => {
        currentQuestionIndex++;

        if (currentQuestionIndex < selectedQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    });

    answerOptions.appendChild(nextButton);
}

// Show final result
function showResult(timeUp = false) {
    if (quizFinished) return;

    quizFinished = true;
    progressBar.style.width = "100%";
    clearInterval(timerInterval);

    questionNumber.textContent = "Quiz Completed!";

    questionText.textContent =
        `Your Score: ${score} / ${selectedQuestions.length}`;

    answerOptions.innerHTML = "";

    feedback.textContent = timeUp
        ? "Time is up! Keep practising."
        : "Well done! Keep practising.";

    feedback.style.color = timeUp ? "red" : "green";
}

// Back to categories
backButton.addEventListener("click", () => {
    clearInterval(timerInterval);

    quizFinished = true;

    quizScreen.style.display = "none";
    categoryScreen.style.display = "block";
    progressBar.style.width = "0%";

    timeLeft = 15 * 60;
    updateTimer();
});
