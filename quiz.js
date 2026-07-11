// =============================
// QUIZ QUESTIONS
// =============================

const quizData = [

{
    question: "You receive an email from your bank asking you to click a link immediately. What should you do?",

    options: [
        "Click the link immediately",
        "Visit the bank's official website",
        "Reply to the email",
        "Ignore all bank emails"
    ],

    answer: 1
},

{
    question: "Which URL is more trustworthy?",

    options: [
        "http://amaz0n-security.xyz",
        "https://amazon.in",
        "http://amazon-login.net",
        "http://amaz0nverify.com"
    ],

    answer: 1
},

{
    question: "What does HTTPS provide?",

    options: [
        "Encryption",
        "Virus Protection",
        "Unlimited Security",
        "Government Approval"
    ],

    answer: 0
},

{
    question: "Should you share your OTP with customer support?",

    options: [
        "Yes",
        "No",
        "Only if they ask twice",
        "Only by email"
    ],

    answer: 1
},

{
    question: "What is Smishing?",

    options: [
        "SMS Phishing",
        "Voice Phishing",
        "Email Phishing",
        "QR Phishing"
    ],

    answer: 0
}

];

// =============================
// VARIABLES
// =============================

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

// =============================
// HTML ELEMENTS
// =============================

const startScreen = document.getElementById("startScreen");
const quizContainer = document.getElementById("quizContainer");
const resultBox = document.getElementById("resultBox");

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");

const question = document.getElementById("question");
const optionList = document.querySelector(".option-list");

const questionCount = document.getElementById("questionCount");
const scoreCount = document.getElementById("scoreCount");

const progress = document.querySelector(".progress");

const finalScore = document.getElementById("finalScore");
const resultMessage = document.getElementById("resultMessage");

// =============================
// START QUIZ
// =============================

startBtn.addEventListener("click", () => {

    startScreen.style.display = "none";

    quizContainer.style.display = "block";

    loadQuestion();

});

// =============================
// LOAD QUESTION
// =============================

function loadQuestion(){

    selectedAnswer = null;

    nextBtn.disabled = true;

    optionList.innerHTML = "";

    const q = quizData[currentQuestion];

    question.innerHTML = q.question;

    questionCount.innerHTML =
    `Question ${currentQuestion + 1} / ${quizData.length}`;

    scoreCount.innerHTML =
    `Score : ${score}`;

    progress.style.width =
    ((currentQuestion) / quizData.length) * 100 + "%";

    q.options.forEach((option,index)=>{

        const div = document.createElement("div");

        div.classList.add("option");

        div.innerHTML = option;

        div.addEventListener("click",()=>{

            document.querySelectorAll(".option").forEach(opt=>{

                opt.classList.remove("correct","wrong");

            });

            selectedAnswer = index;

            if(index === q.answer){

                div.classList.add("correct");

            }

            else{

                div.classList.add("wrong");

            }

            nextBtn.disabled = false;

        });

        optionList.appendChild(div);

    });

}

// =============================
// NEXT BUTTON
// =============================

nextBtn.addEventListener("click",()=>{

    if(selectedAnswer === quizData[currentQuestion].answer){

        score++;

    }

    currentQuestion++;

    if(currentQuestion < quizData.length){

        loadQuestion();

    }

    else{

        showResult();

    }

});

// =============================
// RESULT
// =============================

function showResult(){

    quizContainer.style.display = "none";

    resultBox.style.display = "block";

    progress.style.width = "100%";

    finalScore.innerHTML =
    `${score} / ${quizData.length}`;

    let percentage =
    (score / quizData.length) * 100;

    if(percentage >= 80){

        resultMessage.innerHTML =
        "🟢 Congratulations! You Passed with Excellent Cybersecurity Awareness.";

    }

    else if(percentage >= 60){

        resultMessage.innerHTML =
        "🟡 You Passed! Good job, but continue improving your cybersecurity skills.";

    }

    else{

        resultMessage.innerHTML =
        "🔴 You Did Not Pass. Learn more about phishing attacks and try again.";

    }

}

// =============================
// RESTART
// =============================

restartBtn.addEventListener("click",()=>{

    currentQuestion = 0;

    score = 0;

    resultBox.style.display = "none";

    startScreen.style.display = "block";

});