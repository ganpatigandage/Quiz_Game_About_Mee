// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");


const quizQuestions = [
    {
        question: "Which is my Favorite Location?",
        answers: [
            { text: "Lonavla", correct: false },
            { text: "Birla Ganpati", correct: false },
            { text: "All Fort's", correct: true },
            { text: "Dagduseth Ganpati", correct: false },
        ],
    },
    {
        question: "Which is My Favorite Fort?",
        answers: [
            { text: "Tikona", correct: false },
            { text: "Rajgad", correct: true },
            { text: "Torna", correct: false },
            { text: "Lohagad", correct: false },
        ],
    },
    {
        question: "When I'm bored, where do I usually goo?",
        answers: [
            { text: "Millennium Mall", correct: false },
            { text: "Long Drive", correct: false },
            { text: "Kundmala", correct: false },
            { text: "In Sahyadri", correct: true },
        ],
    },
    {
        question: "What is My Favorite Sport?",
        answers: [
            { text: "Cricket", correct: false },
            { text: "Kabaddi", correct: false },
            { text: "Badminton", correct: true },
            { text: "Volley Ball", correct: false },
        ],
    },
    {
        question: "Which place is my dream travel destination??",
        answers: [
            { text: "Gao", correct: false },
            { text: "Manali", correct: false },
            { text: "Dubai", correct: true },
            { text: "Canada", correct: false },
        ],
    },
    {
        question: "Who is my Favorite Person?",
        answers: [
            { text: "Male Friends", correct: false },
            { text: "Girl Friend", correct: false },
            { text: "Sister", correct: true },
            { text: "Father", correct: false },
        ],
    },
    {
        question: "Which drink do I love the most?",
        answers: [
            { text: "Coffee", correct: false },
            { text: "Soft Drink", correct: false },
            { text: "Chai", correct: true },
            { text: "Soft-Beer", correct: false },
        ],
    },
    {
        question: "What’s my ideal weekend activity?",
        answers: [
            { text: "Watching Movies", correct: false },
            { text: "Shopping", correct: false },
            { text: "Trekking", correct: true },
            { text: "Hanging out with friends", correct: false },
        ],
    },
    {
        question: "Which is my favorite food?",
        answers: [
            { text: "Puran Poli", correct: true },
            { text: "Pav Bhaji", correct: false },
            { text: "Misal Pav", correct: false },
            { text: "Vada pav", correct: false },
        ],
    },
    {
        question: "What do I usually prefer for breakfast?",
        answers: [
            { text: "Poha + Chai", correct: true },
            { text: "Idli-Sambar", correct: false },
            { text: "Paratha", correct: false },
            { text: "Bread-Butter", correct: false },
        ],
    },
    
];

// Quiz state vars

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

//event Listeners

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    console.log(Array.from(answersContainer.children).forEach((el) => console.log(el)));
    //reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion() {
    //reset state
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;

    //todo: Explain this in a second

    answersContainer.innerHTML = " ";

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");

        // what is dataset?
        // It's a property of the button element that allows you to store custom data associated with the element.
        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answersContainer.appendChild(button);
    });
}

function selectAnswer(event) {
    // optimizations check
    if (answersDisabled) return;

    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;

        //check if there are more questions or if the quiz is over
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    // hide the quiz
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "🏆 Legend! You could write my biography!";
        } else if (percentage >= 90) {
            resultMessage.textContent = "💯 Almost perfect! Just one tiny detail missing.";
            } else if (percentage >= 80) {
            resultMessage.textContent = "🔥 Superstar! You definitely pay attention.";
                } else if (percentage >= 70) {
                resultMessage.textContent = "😎 Impressive! You know me better than most.";
                    } else if (percentage >= 60) {
                    resultMessage.textContent = "😊 Not bad! You’re on the right track.";
                        } else if (percentage >= 50) {
                        resultMessage.textContent = "🤝 We’re friends, but there’s still more to discover!";
                            } else if (percentage >= 40) {
                            resultMessage.textContent = "🤔 You know a little, but I’m still a mystery to you.";
                                } else if (percentage >= 30) {
                                resultMessage.textContent = "😅 Oops! You might need to stalk my Instagram.";
                                    } else if (percentage >= 20) {
                                    resultMessage.textContent = "🙈 Barely know me... are we even friends?";
                                        } else {
                                        resultMessage.textContent = "😂 Who are you again?! Time to hang out more!";
                                        }

}

function restartQuiz() {
    resultScreen.classList.remove("active");

    startQuiz();
}