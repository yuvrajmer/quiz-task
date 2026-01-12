const quizBody = document.getElementById("quizBody");
const nextBtn = document.getElementById("nextBtn");
const questionCounter = document.getElementById("questionCounter");
const progressBar = document.getElementById("progressBar");
const timerEl = document.getElementById("timer");

const resultsContainer = document.getElementById("resultsContainer");
const finalScore = document.getElementById("finalScore");
const correctCountEl = document.getElementById("correctCount");
const incorrectCountEl = document.getElementById("incorrectCount");
const totalQuestionsEl = document.getElementById("totalQuestions");
const timeTakenEl = document.getElementById("timeTaken");
const restartBtn = document.getElementById("restartBtn");

/* ===== QUESTIONS ===== */
const questions = [
  {
    question: "JavaScript kis type ki language hai?",
    options: ["Markup", "Styling", "Programming", "Database"],
    answer: 2,
  },
  {
    question: "JavaScript me variable declare karne ke liye kaunsa keyword use hota hai?",
    options: ["int", "var", "define", "string"],
    answer: 1,
  },
  {
    question: "DOM ka full form kya hai?",
    options: [
      "Document Object Model",
      "Data Object Method",
      "Digital Order Model",
      "Desktop Oriented Mode",
    ],
    answer: 0,
  },
  {
    question: "Kaunsa keyword constant value ke liye use hota hai?",
    options: ["let", "var", "const", "static"],
    answer: 2,
  },
  {
    question: "JavaScript browser me kaise run hoti hai?",
    options: ["Compiler se", "Interpreter se", "Browser engine se", "Server se"],
    answer: 2,
  },
];

let currentIndex = 0;
let score = 0;
let selected = false;
let timer = 0;
let interval;

/* ===== TIMER ===== */
function startTimer() {
  interval = setInterval(() => {
    timer++;
    const min = Math.floor(timer / 60);
    const sec = timer % 60;
    timerEl.textContent = `${min}:${sec < 10 ? "0" + sec : sec}`;
  }, 1000);
}

/* ===== LOAD QUESTION ===== */
function loadQuestion() {
  selected = false;
  nextBtn.disabled = true;

  const q = questions[currentIndex];
  questionCounter.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  progressBar.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;

  quizBody.innerHTML = `
    <div class="question">${q.question}</div>
    ${q.options
      .map(
        (opt, i) =>
          `<div class="option" data-index="${i}">${opt}</div>`
      )
      .join("")}
  `;

  document.querySelectorAll(".option").forEach((option) => {
    option.addEventListener("click", () => selectAnswer(option));
  });
}

/* ===== SELECT ANSWER ===== */
function selectAnswer(option) {
  if (selected) return;
  selected = true;

  const index = Number(option.dataset.index);
  const correct = questions[currentIndex].answer;

  if (index === correct) {
    option.classList.add("correct");
    score++;
  } else {
    option.classList.add("wrong");
    document
      .querySelector(`.option[data-index="${correct}"]`)
      .classList.add("correct");
  }

  nextBtn.disabled = false;
}

/* ===== NEXT ===== */
nextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

/* ===== RESULTS ===== */
function showResults() {
  clearInterval(interval);
  document.querySelector(".quiz-body").style.display = "none";
  document.querySelector(".quiz-footer").style.display = "none";
  resultsContainer.style.display = "block";

  const percent = Math.round((score / questions.length) * 100);

  finalScore.textContent = percent + "%";
  correctCountEl.textContent = score;
  incorrectCountEl.textContent = questions.length - score;
  totalQuestionsEl.textContent = questions.length;
  timeTakenEl.textContent = timerEl.textContent;
}

/* ===== RESTART ===== */
restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  timer = 0;
  resultsContainer.style.display = "none";
  document.querySelector(".quiz-body").style.display = "block";
  document.querySelector(".quiz-footer").style.display = "flex";
  timerEl.textContent = "0:00";
  startTimer();
  loadQuestion();
});

/* INIT */
startTimer();
loadQuestion();