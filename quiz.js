// Web Development I - Lab Assignment 4
// Project: Prompt Quizzer - A Quiz Game

// Step 1: Create Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// Step 2: Function to Run the Quiz
function runQuiz() {

    // Step 3: Initialize Score
    let score = 0;

    alert("Welcome to Prompt Quizzer!\nAnswer all 5 questions.");

    // Step 4: Loop Through Questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Step 5: Take User Input
        let userAnswer = prompt(
            "Question " + (i + 1) + ":\n" +
            quizQuestions[i].question
        );

        // Check if user cancels
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        // Step 6: Normalize User Input
        userAnswer = userAnswer.toLowerCase().trim();

        // Step 7: Check the Answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // Step 8: Correct Answer Feedback
            alert("Correct Answer! Well done!");

        } else {

            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // Step 9: Display Final Score
    alert(
        "Quiz Completed!\n" +
        "Your Final Score: " +
        score + " / " + quizQuestions.length
    );
}

// Step 10: Start the Quiz
runQuiz();