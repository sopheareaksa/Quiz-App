// 1. Question Data Set Array
const questions = [
    {
        question: "What is HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Markup Language", correct: false },
            { text: "Huge Text Markup Language", correct: false },
            { text: "Hidden Text Markup Language", correct: false }
        ]
    },
    {
        question: "What is CSS stand for?",
        answers: [
            { text: "Cascading Style Sheets", correct: true },
            { text: "Computer Style Sheets", correct: false },
            { text: "Colorful Style Sheets", correct: false },
            { text: "Complete Style Sheets", correct: false }
        ]
    },
    {
        question: "What is API stand for?",
        answers: [
            { text: "Application Programming Interface", correct: true },
            { text: "Advanced Programming Interface", correct: false },
            { text: "Automated Program Interface", correct: false },
            { text: "Integrated Program Interface", correct: false }
        ]
    },
    {
        question: "What is JS stand for?",
        answers: [
            { text: "JavaScript", correct: true },
            { text: "Java Source", correct: false },
            { text: "JQuery", correct: false },
            { text: "Join Script", correct: false }
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const currentQElement = document.getElementById("current-q");
const totalQElement = document.getElementById("total-q");
const scoreElement = document.getElementById("score");
const progressFill = document.getElementById("progress-fill");


let currentQuestionIndex = 0;
let score = 0;


function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    totalQElement.innerHTML = questions.length;
    scoreElement.innerHTML = score;
    nextButton.innerHTML = "Next";
    showQuestion();
}


function showQuestion() {
    resetState();
    questionElement.classList.remove("result-message");
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
    currentQElement.innerHTML = questionNo;
    progressFill.style.width = (questionNo / questions.length * 100) + "%";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}


function resetState() {
    nextButton.style.display = "none";
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}


function selectAnswer(option) {
    const selectedBtn = option.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
        scoreElement.innerHTML = score;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetState();
    progressFill.style.width = "100%";
    questionElement.innerHTML = `🎉 You scored ${score} out of ${questions.length}!`;
    questionElement.classList.add("result-message");
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();