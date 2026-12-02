const quizQuestions = [
    {
        question: "Which language is used to structure a web page?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: "HTML"
    },
    {
        question: "Which CSS property changes the text colour?",
        options: ["font-size", "background", "color", "margin"],
        answer: "color"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["let", "print", "display", "echo"],
        answer: "let"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style System",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which symbol is used for comments in JavaScript (single line)?",
        options: ["<!-- -->", "//", "##", "**"],
        answer: "//"
    }
];

// HTML elements
const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const questionText = document.getElementById("questionText");
const questionCounter = document.getElementById("questionCounter");
const questionNumber = document.getElementById("questionNumber");
const optionsContainer = document.getElementById("optionsContainer");
const progressFill = document.getElementById("progressFill");
const liveScore = document.getElementById("liveScore");
const feedback = document.getElementById("feedback");

const finalScore = document.getElementById("finalScore");
const resultHeading = document.getElementById("resultHeading");
const resultMessage = document.getElementById("resultMessage");

let currentQuestion = 0;
let score = 0;
let answered = false;

// Start the quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;

    welcomeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    liveScore.textContent = score;
    showQuestion();
}

// Display a question
function showQuestion() {
    answered = false;

    const current = quizQuestions[currentQuestion];

    questionText.textContent = current.question;
    questionCounter.textContent =
        `QUESTION ${currentQuestion + 1} / ${quizQuestions.length}`;

    questionNumber.textContent =
        String(currentQuestion + 1).padStart(2, "0");

    progressFill.style.width =
        `${(currentQuestion / quizQuestions.length) * 100}%`;

    optionsContainer.innerHTML = "";
    feedback.textContent = "";
    nextBtn.disabled = true;

    current.options.forEach((option) => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(button, option);
        });

        optionsContainer.appendChild(button);
    });
}

// Check selected answer
function checkAnswer(selectedButton, selectedAnswer) {
    if (answered) return;

    answered = true;

    const correctAnswer = quizQuestions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option-btn");

    allOptions.forEach((button) => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedAnswer.trim().toLowerCase() ===
        correctAnswer.toLowerCase()) {

        score++;
        feedback.textContent = "✓ Correct Answer! Well done!";
        feedback.style.color = "#48d9a0";

    } else {
        selectedButton.classList.add("wrong");
        feedback.textContent = `✗ Incorrect! Correct answer: ${correctAnswer}`;
        feedback.style.color = "#ff8ba8";
    }

    liveScore.textContent = score;
    nextBtn.disabled = false;
}

// Move to next question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// Show final result
function showResult() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    progressFill.style.width = "100%";

    finalScore.textContent = `${score}/${quizQuestions.length}`;

    if (score === quizQuestions.length) {
        resultHeading.textContent = "Perfect Score! 🎉";
        resultMessage.textContent = "Outstanding! You got every answer right.";
    } else if (score >= 3) {
        resultHeading.textContent = "Great Job! ✨";
        resultMessage.textContent = "Well done! Keep learning and improving.";
    } else {
        resultHeading.textContent = "Keep Practising! 💜";
        resultMessage.textContent = "Every attempt makes you better. Try again!";
    }
}

// Button events
startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);