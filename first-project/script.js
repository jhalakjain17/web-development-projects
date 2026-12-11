//dom element

const startScreen=document.getElementById("start-screen");
const quizScreen=document.getElementById("quiz-screen");
const resultScreen=document.getElementById("result-screen");
const startButton=document.getElementById("start-btn");
const questionText=document.getElementById("question-text");
const answerContainer=document.getElementById("answers-container");
const currentQuestionSpan=document.getElementById("current-question");
const totalQuestionSpan=document.getElementById("total-question");
const scoreSpan=document.getElementById("score");
const finalScoreSpan=document.getElementById("final-score");
const maxScoreSpan=document.getElementById("max-score");
const resultMessage=document.getElementById("result-message");
const restartButton=document.getElementById("restart-btn");
const progressBar=document.getElementById("progress");

const quizQuestions=[
    {
        question:"what is the capital of france?",
        answers:[
            {text:"london",correct:false},
            {text:"Berlin",correct:false},
            {text:"Paris",correct:true},
            {text:"Madrid",correct:false},
        ],
    },
    {
        question:"which planet is known as the red planet?",
        answers:[
            {text:"venus",correct:false},
            {text:"mars",correct:true},
            {text:"jupiter",correct:false},
            {text:"saturn",correct:false},
        ],
    },
    {
        question:"what is the largest ocean on Earth?",
        answers:[
            {text:"atlantic ocean",correct:false},
            {text:"indian ocean",correct:false},
            {text:"arctic ocean",correct:false},
            {text:"pacific ocean",correct:true},
        ],
    },
    {
        question:"which of these is not a programming language?",
        answers:[
            {text:"java",correct:false},
            {text:"python",correct:false},
            {text:"banana",correct:true},
            {text:"javascipt",correct:false},
        ],
    },
    {
        question:"what is the chemical symbol for gold?",
        answers:[
            {text:"go",correct:false},
            {text:"gd",correct:false},
            {text:"au",correct:true},
            {text:"ag",correct:false},
        ],
    },
];


//quiz state vars
let currentQuestionIndex=0;
let score=0
let answersDisabled=false

totalQuestionSpan.textContent=quizQuestions.length;
maxScoreSpan.textContent=quizQuestions.length

//event listeners
startButton.addEventListener("click",startQuiz);
restartButton.addEventListener("click",restartQuiz);

function startQuiz(){
    //reset vars
    currentQuestionIndex=0;
    score=0;
    scoreSpan.textContent=0;
    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion()
}

function showQuestion(){
    //reset state
    answersDisabled=false
    const currentQuestion=quizQuestions[currentQuestionIndex]

    currentQuestionSpan.textContent=currentQuestionIndex + 1

    const progressPercent=(currentQuestionIndex/quizQuestions.length)*100;

    questionText.textContent=currentQuestion.question

    // expain 
    answerContainer.innerHTML="";
    currentQuestion.answers.forEach(answer=>{
        const button=document.createElement("button")
        button.textContent=answer.text
        button.classList.add("answer-btn")
        button.dataset.correct=answer.correct//daataset

        button.addEventListener("click",selectAnswer);
        answerContainer.appendChild(button);

    });
}
function selectAnswer(event){
    //optimization check
    if (answersDisabled) return

    answersDisabled=true

    const selectedButton=event.target;
    const isCorrect=selectedButton.dataset.correct==="true"
    //todo

    Array.from(answerContainer.children).forEach(button=> {
        if(button.dataset.correct==="true"){
            button.classList.add("correct");
        }else if(button ===selectedButton){
            button.classList.add("incorrect");
        }
    });
    if(isCorrect){
        score++;
        scoreSpan.textContent=score
    }
    setTimeout(()=>{
        currentQuestionIndex++;
        //check if there are more qustion or if the quiz is over
        if(currentQuestionIndex<quizQuestions.length){
            showQuestion()
        }else{
            showResults()
        }
    },1000)
}

function showResults(){
    quizScreen.classList.remove("active")
    resultScreen.classList.add("active")

    finalScoreSpan.textContent=score;

    const percentage=(score/quizQuestions.length)*100

    if(percentage===100){
        resultMessage.textContent="perfect!you're a genius!";
    }else if (percentage>=80){
        resultMessage.textContent="greate jb! you know your stuff!"
    }else if (percentage>=60){
        resultMessage.textContent="good effort! keep learning!!"
    }else if (percentage>=40){
        resultMessage.textContent="not bad! try again to improve!!"
    }else {
        resultMessage.textContent="keep studying !you'll get better!"
    }
}
function restartQuiz(){
    resultScreen.classList.remove("active");

    startQuiz();
    
}
