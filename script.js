"use strict";

// Edit this array to update the content. correct is the zero-based answer index.
// Sources: MedlinePlus Genetics (ML) and Newborn Screening Ontario (NSO).
// All educational text is draft content requiring CanPKU+ approval.
const questions = [
  {
    question: "What does PKU stand for?",
    options: ["Phenylketonuria", "Phenylalanine kinase uptake", "Protein ketone utilization"],
    correct: 0,
    explanation: "PKU is short for phenylketonuria, an inherited metabolic disorder.",
    source: "ML"
  },
  {
    question: "Which amino acid can build up in the blood of someone with PKU?",
    options: ["Glycine", "Phenylalanine", "Alanine"],
    correct: 1,
    explanation: "Phenylalanine, also called Phe, is a building block of protein. In PKU, the body has difficulty processing it.",
    source: "ML"
  },
  {
    question: "How is PKU usually first detected in newborns?",
    options: ["A hearing test", "An eye examination", "A newborn blood spot screening test"],
    correct: 2,
    explanation: "Newborn blood spot screening can identify babies who may have PKU, often before symptoms appear. Follow-up testing is needed to confirm the diagnosis.",
    source: "NSO"
  },
  {
    question: "Why is early identification of PKU important?",
    options: ["It means no further care is needed", "It allows care to begin early and reduce the risk of harm to brain development", "It changes the genes a baby inherits"],
    correct: 1,
    explanation: "Early care can help prevent serious effects of untreated PKU on brain development. Healthcare teams guide ongoing care.",
    source: "ML / NSO"
  },
  {
    question: "When someone has PKU, how long is ongoing management generally needed?",
    options: ["Only during the newborn period", "Only until adulthood", "Throughout life"],
    correct: 2,
    explanation: "PKU needs lifelong management. A specialist healthcare team can help people decide which approaches are appropriate for them.",
    source: "NSO"
  }
];

// State stays in this browser page only. No database, cookies or saved scores.
let current = 0;
let score = 0;
let answers = [];
let answered = false;
const byId = id => document.getElementById(id);
const welcome = byId("welcome");
const quiz = byId("quiz");
const results = byId("results");
const form = byId("quiz-form");
const options = byId("options");
const check = byId("check");
const next = byId("next");
const feedback = byId("feedback");
const error = byId("error");
byId("question-count").textContent = `${questions.length} questions`;

function showScreen(screen) {
  [welcome, quiz, results].forEach(section => { section.hidden = section !== screen; });
}

function updateProgress() {
  const completed = answers.length;
  byId("counter").textContent = `Question ${current + 1} of ${questions.length}`;
  byId("progress-text").textContent = `${completed} answered`;
  byId("progress").max = questions.length;
  byId("progress").value = completed;
  byId("progress").setAttribute("aria-valuetext", `${completed} of ${questions.length} questions answered`);
}

function renderQuestion() {
  answered = false;
  feedback.hidden = true;
  next.hidden = true;
  check.hidden = false;
  error.hidden = true;
  const item = questions[current];
  byId("question-title").textContent = item.question;
  options.replaceChildren();
  item.options.forEach((answer, index) => {
    const label = document.createElement("label");
    label.className = "option";
    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = index;
    const text = document.createElement("span");
    text.textContent = answer;
    label.append(radio, text);
    options.append(label);
  });
  updateProgress();
  byId("question-title").focus();
}

function startQuiz() {
  current = 0;
  score = 0;
  answers = [];
  showScreen(quiz);
  renderQuestion();
}

function checkAnswer(event) {
  event.preventDefault();
  if (answered) return; // prevents duplicate scoring
  const chosen = options.querySelector("input:checked");
  if (!chosen) {
    error.hidden = false;
    options.querySelector("input").focus();
    return;
  }
  error.hidden = true;
  answered = true;
  const selected = Number(chosen.value);
  const item = questions[current];
  const correct = selected === item.correct;
  answers.push(selected);
  if (correct) score++;
  options.querySelectorAll("input").forEach((radio, index) => {
    radio.disabled = true;
    const label = radio.closest("label");
    label.classList.add("locked");
    if (index === item.correct || index === selected) {
      const status = document.createElement("small");
      status.className = "answer-status";
      status.textContent = index === item.correct ? "Correct answer" : "Your answer";
      label.querySelector("span").append(status);
      label.classList.add(index === item.correct ? "correct" : "incorrect");
    }
  });
  byId("feedback-title").textContent = correct ? "That's right!" : "Here's something new to learn.";
  byId("explanation").textContent = item.explanation;
  feedback.hidden = false;
  check.hidden = true;
  next.textContent = current === questions.length - 1 ? "Finish quiz" : "Next question";
  next.hidden = false;
  updateProgress();
  byId("feedback-title").focus();
}

function showResults() {
  showScreen(results);
  byId("score").textContent = `${score} / ${questions.length}`;
  byId("result-message").textContent = `You completed all ${questions.length} questions! Your score shows how many answers you got right on this try.`;
  const list = byId("review-list");
  list.replaceChildren();
  questions.forEach((item, index) => {
    const li = document.createElement("li");
    const title = document.createElement("strong");
    title.textContent = item.question;
    const detail = document.createElement("p");
    detail.textContent = `Your answer: ${item.options[answers[index]]}. Correct answer: ${item.options[item.correct]}. ${item.explanation}`;
    li.append(title, detail);
    list.append(li);
  });
  byId("review").open = false;
  byId("results-title").focus();
}

function advance() {
  if (!answered) return;
  if (current === questions.length - 1) showResults();
  else { current++; renderQuestion(); }
}

byId("start").addEventListener("click", startQuiz);
byId("retry").addEventListener("click", startQuiz);
byId("restart").addEventListener("click", () => {
  current = 0;
  score = 0;
  answers = [];
  answered = false;
  showScreen(welcome);
  byId("start").focus();
});
form.addEventListener("submit", checkAnswer);
options.addEventListener("change", () => { error.hidden = true; });
next.addEventListener("click", advance);
