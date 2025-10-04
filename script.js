
const quizData = [
  {
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correct: 2
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct: 1
  },
  {
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correct: 1
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correct: 2
  },
  {
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correct: 3
  }
];


let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let startTime = 0;
let timerInterval = null;


const homeScreenEl = document.getElementById('homeScreen');
const startBtn = document.getElementById('startBtn');
const quizHeaderEl = document.getElementById('quizHeader');
const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('nextBtn');
const progressEl = document.getElementById('progress');
const timerEl = document.getElementById('timer');
const quizBodyEl = document.getElementById('quizBody');
const resultsEl = document.getElementById('results');
const scoreTextEl = document.getElementById('scoreText');
const timeTakenEl = document.getElementById('timeTaken');
const accuracyEl = document.getElementById('accuracy');
const restartBtn = document.getElementById('restartBtn');


function startQuiz() {
  homeScreenEl.style.display = 'none';
  quizHeaderEl.style.display = 'block';
  quizBodyEl.style.display = 'block';

  currentQuestionIndex = 0;
  score = 0;
  answered = false;


  startTime = Date.now();
  timerInterval = setInterval(updateTimer, 100);

  showQuestion();
}


function updateTimer() {
  const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
  timerEl.textContent = `Time: ${elapsedSeconds}s`;
}


function showQuestion() {
  answered = false;
  nextBtn.style.display = 'none';

  const currentQuestion = quizData[currentQuestionIndex];

  
  progressEl.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;

  
  questionEl.textContent = currentQuestion.question;

  
  const optionButtons = optionsEl.querySelectorAll('.option');

  
  optionButtons.forEach((button, index) => {
    button.textContent = currentQuestion.options[index];
    button.disabled = false;
    button.classList.remove('correct', 'wrong');

    
    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);

    
    newButton.addEventListener('click', () => selectAnswer(index));
  });
}


function selectAnswer(selectedIndex) {
  
  if (answered) return;

  answered = true;
  const currentQuestion = quizData[currentQuestionIndex];
  const optionButtons = optionsEl.querySelectorAll('.option');

  
  if (selectedIndex === currentQuestion.correct) {
    optionButtons[selectedIndex].classList.add('correct');
    score++;
  } else {
    optionButtons[selectedIndex].classList.add('wrong');
    optionButtons[currentQuestion.correct].classList.add('correct');
  }

  
  optionButtons.forEach(button => {
    button.disabled = true;
  });

  
  nextBtn.style.display = 'block';
}


function nextQuestion() {
  currentQuestionIndex++;

  
  if (currentQuestionIndex < quizData.length) {
    showQuestion();
  } else {
    showResults();
  }
}


function showResults() {
  
  clearInterval(timerInterval);
  const totalTime = Math.floor((Date.now() - startTime) / 1000);

  
  quizHeaderEl.style.display = 'none';
  quizBodyEl.style.display = 'none';
  resultsEl.style.display = 'block';

  
  const accuracy = Math.round((score / quizData.length) * 100);

  
  scoreTextEl.textContent = `You got ${score} out of ${quizData.length} correct!`;
  timeTakenEl.textContent = `Time taken: ${totalTime} seconds`;
  accuracyEl.textContent = `Accuracy: ${accuracy}%`;
}


function restartQuiz() {
  
  if (timerInterval) {
    clearInterval(timerInterval);
  }

  
  resultsEl.style.display = 'none';
  homeScreenEl.style.display = 'block';
}


startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
