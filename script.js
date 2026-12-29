
const categoryCards = document.querySelectorAll(".category-card");

const categoryScreen = document.getElementById("category-screen");
const quizScreen = document.getElementById("quiz-screen");

const quizTitle = document.getElementById("quiz-title");
const backButton = document.getElementById("back-btn");

const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const feedback = document.getElementById("feedback");

let currentCategory = "";
let currentQuestionIndex = 0;
let score = 0;
let selectedQuestions = [];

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

        } else {
            alert("This quiz is not connected yet!");
            return;
        }

        currentQuestionIndex = 0;
        score = 0;

        categoryScreen.style.display = "none";
        quizScreen.style.display = "block";

        quizTitle.textContent = `${currentCategory} Quiz`;

        showQuestion();
    });
});

// Display question
function showQuestion() {
    const currentQuestion = selectedQuestions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${selectedQuestions.length}`;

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
    const currentQuestion = selectedQuestions[currentQuestionIndex];

    const buttons = answerOptions.querySelectorAll(".answer-btn");

    buttons.forEach((button) => {
        button.disabled = true;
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
function showResult() {
    questionNumber.textContent = "Quiz Completed!";
    questionText.textContent =
        `Your Score: ${score} / ${selectedQuestions.length}`;

    answerOptions.innerHTML = "";

    feedback.textContent = "Well done! Keep practising.";
    feedback.style.color = "green";
}

// Back to categories
backButton.addEventListener("click", () => {
    quizScreen.style.display = "none";
    categoryScreen.style.display = "block";
});
