/* ---------- 1. QUESTIONS (add more here anytime) ---------- */
const questions = [
  {
    question: "Which language adds interactivity to web pages?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: 2
  },
  {
    question: "What does CSS stand for?",
    options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Syntax", "Colorful Style Sheets"],
    answer: 1
  },
  {
    question: "Which tag creates a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: 1
  },
  {
    question: "How do you write a comment in JavaScript?",
    options: ["<!-- comment -->", "# comment", "// comment", "** comment **"],
    answer: 2
  },
  {
    question: "Which method adds an item to the end of an array?",
    options: ["push()", "pop()", "shift()", "add()"],
    answer: 0
  },
  {
    question: "Which symbol is used for an ID selector in CSS?",
    options: [".", "#", "*", "&"],
    answer: 1
  },
  {
    question: "Which keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: 2
  },
  {
    question: "Which HTML tag is used for the largest heading?",
    options: ["<h6>", "<head>", "<h1>", "<heading>"],
    answer: 2
  },
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Mode", "Display Output Method", "Document Order Map"],
    answer: 0
  },
  {
    question: "Which CSS property changes the text color?",
    options: ["font-color", "text-color", "color", "foreground"],
    answer: 2
  },
  {
    question: "Which HTML tag is used to show an image?",
    options: ["<image>", "<img>", "<pic>", "<src>"],
    answer: 1
  },
  {
    question: "Which operator checks both value and type in JavaScript?",
    options: ["==", "=", "===", "!="],
    answer: 2
  },
  {
    question: "Which CSS property controls the space inside an element's border?",
    options: ["margin", "padding", "spacing", "gap"],
    answer: 1
  },
  {
    question: "Which function runs code repeatedly after a fixed delay?",
    options: ["setTimeout()", "setInterval()", "repeat()", "loop()"],
    answer: 1
  },
  {
    question: "Which HTML tag creates an unordered (bullet) list?",
    options: ["<ol>", "<li>", "<ul>", "<list>"],
    answer: 2
  }
];

/* ---------- 2. SHUFFLE FUNCTION ---------- */
function shuffle(array) {
  const copy = [...array]; // work on a copy so the original stays unchanged
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ---------- 3. ELEMENTS AND GAME STATE ---------- */
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const progressEl = document.getElementById("progress");
const timerEl = document.getElementById("timer");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");

const QUESTIONS_PER_GAME = 5;

let quizQuestions = []; // the questions chosen for this game
let current = 0;        // index of the current question
let score = 0;
let timeLeft = 15;
let timerId = null;

// Show one screen and hide the others
function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(s => s.hidden = (s !== screen));
}

/* ---------- 4. START AND SHOW QUESTIONS ---------- */
function startQuiz() {
  quizQuestions = shuffle(questions).slice(0, QUESTIONS_PER_GAME);
  current = 0;
  score = 0;
  showScreen(quizScreen);
  showQuestion();
}

function showQuestion() {
  nextBtn.hidden = true;
  const q = quizQuestions[current];

  // remember the correct answer's text, shuffle options, find its new position
  const correctText = q.options[q.answer];
  const mixed = shuffle(q.options);
  q.answer = mixed.indexOf(correctText);
  q.options = mixed;

  progressEl.textContent = `Question ${current + 1} of ${quizQuestions.length}`;
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";

  q.options.forEach((text, index) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsEl.append(btn);
  });

  startTimer();
}

/* ---------- 5. TIMER ---------- */
function startTimer() {
  clearInterval(timerId);
  timeLeft = 15;
  timerEl.textContent = `${timeLeft}s`;

  timerId = setInterval(() => {
    timeLeft--;
    timerEl.textContent = `${timeLeft}s`;
    if (timeLeft === 0) selectAnswer(-1); // -1 means "no answer"
  }, 1000);
}

/* ---------- 6. CHECK ANSWER ---------- */
function selectAnswer(selectedIndex) {
  clearInterval(timerId);
  const correctIndex = quizQuestions[current].answer;

  [...optionsEl.children].forEach((btn, i) => {
    btn.disabled = true;
    if (i === correctIndex) btn.classList.add("correct");
    else if (i === selectedIndex) btn.classList.add("wrong");
  });

  if (selectedIndex === correctIndex) score++;

  nextBtn.textContent = current === quizQuestions.length - 1 ? "See result" : "Next";
  nextBtn.hidden = false;
}

/* ---------- 7. NEXT QUESTION AND RESULT ---------- */
function nextQuestion() {
  current++;
  if (current < quizQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  scoreEl.textContent = `${score} / ${quizQuestions.length}`;
  showScreen(resultScreen);
}

/* ---------- 8. BUTTONS ---------- */
document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("restart-btn").addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);