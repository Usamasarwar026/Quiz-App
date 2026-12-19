
let QUESTIONS = [];
let TOTAL_TIME = 0;
let STORAGE_KEY = "";

const state = {
  phase: "start",   // "start" | "quiz" | "result"
  current: 0,
  answers: [],
  deadline: 0,
  used: 0,
  timeUp: false,
  timerId: null
};

const $ = (id) => document.getElementById(id);
const els = {
  start: $("start"), quiz: $("quiz"), result: $("result"),
  qCount: $("qCount"), qAnswered: $("qAnswered"), qBody: $("qBody"), qText: $("qText"),
  options: $("options"), navGrid: $("navGrid"),
  prev: $("prevBtn"), next: $("nextBtn"), clear: $("clearBtn"),
  timer: $("timer"), timerText: $("timerText"), timerFill: $("timerFill"),
  modal: $("modal"), modalText: $("modalText")
};

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function showScreen(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.toggle("hidden", s.id !== name));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  state.phase = "quiz";
  state.current = 0;
  state.answers = QUESTIONS.map(() => null);
  state.deadline = Date.now() + TOTAL_TIME * 1000;
  state.used = 0;
  state.timeUp = false;
  resumeQuiz();
}

function resumeQuiz() {
  showScreen("quiz");
  renderQuestion(1);
  clearInterval(state.timerId);
  tick();
  state.timerId = setInterval(tick, 250);
}

function goHome() {
  clearInterval(state.timerId);
  clearSavedState();
  state.phase = "start";
  showScreen("start");
}


function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      phase: state.phase, current: state.current, answers: state.answers,
      deadline: state.deadline, used: state.used, timeUp: state.timeUp
    }));
  } catch (e) {
    console.warn("Could not save quiz state:", e);
  }
}

function clearSavedState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch (e) { }
}

function restoreState() {
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) { return false; }
  if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== QUESTIONS.length) return false;

  state.phase = saved.phase;
  state.current = Math.min(Math.max(0, saved.current || 0), QUESTIONS.length - 1);
  state.answers = saved.answers;
  state.deadline = saved.deadline;
  state.used = saved.used || 0;
  state.timeUp = !!saved.timeUp;

  if (state.phase === "result") { showResult(); return true; }
  if (state.phase === "quiz") {
    if (Date.now() >= state.deadline) submitQuiz(true);
    else resumeQuiz();
    return true;
  }
  return false;
}


function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function tick() {
  const left = Math.max(0, state.deadline - Date.now());
  const secs = Math.ceil(left / 1000);
  els.timerText.textContent = formatTime(secs);
  els.timerFill.style.width = (left / (TOTAL_TIME * 1000)) * 100 + "%";
  els.timer.classList.toggle("low", secs <= 60);
  if (left <= 0) submitQuiz(true);
}


function renderQuestion(direction) {
  const item = QUESTIONS[state.current];
  const last = state.current === QUESTIONS.length - 1;

  els.qCount.textContent = "Question " + (state.current + 1) + " of " + QUESTIONS.length;
  els.qText.textContent = item.q;

  els.options.textContent = "";
  item.o.forEach((text, n) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "opt" + (state.answers[state.current] === n ? " selected" : "");
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = LETTERS[n];
    const label = document.createElement("span");
    label.textContent = text;
    btn.append(badge, label);
    btn.addEventListener("click", () => selectOption(n));
    els.options.appendChild(btn);
  });

  els.qBody.classList.remove("from-right", "from-left");
  void els.qBody.offsetWidth;
  els.qBody.classList.add(direction >= 0 ? "from-right" : "from-left");

  els.prev.disabled = state.current === 0;
  els.next.textContent = last ? "Submit test" : "Next";
  els.next.classList.toggle("submit", last);
  updateStatus();
}

function updateStatus() {
  const done = state.answers.filter((a) => a !== null).length;
  els.qAnswered.textContent = done + " of " + QUESTIONS.length + " answered";
  els.clear.disabled = state.answers[state.current] === null;
  renderNavigator();
  saveState();
}

function renderNavigator() {
  els.navGrid.textContent = "";
  QUESTIONS.forEach((_, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = i + 1;
    btn.setAttribute("aria-label", "Go to question " + (i + 1));
    let cls = "nav-btn";
    if (state.answers[i] !== null) cls += " done";
    if (i === state.current) cls += " current";
    btn.className = cls;
    btn.addEventListener("click", () => goTo(i));
    els.navGrid.appendChild(btn);
  });
}


function selectOption(n) {
  state.answers[state.current] = n;
  [...els.options.children].forEach((btn, i) => btn.classList.toggle("selected", i === n));
  updateStatus();
}

function clearAnswer() {
  state.answers[state.current] = null;
  [...els.options.children].forEach((btn) => btn.classList.remove("selected"));
  updateStatus();
}

function goTo(index) {
  if (index === state.current) return;
  const direction = index > state.current ? 1 : -1;
  state.current = index;
  renderQuestion(direction);
}

function onNext() {
  if (state.current === QUESTIONS.length - 1) askToSubmit();
  else goTo(state.current + 1);
}

function askToSubmit() {
  const left = state.answers.filter((a) => a === null).length;
  els.modalText.textContent = left > 0
    ? "You have " + left + " unanswered question" + (left > 1 ? "s" : "") + ". You can't change answers after submitting."
    : "You answered every question. You can't change answers after submitting.";
  els.modal.classList.remove("hidden");
}

function submitQuiz(timeUp) {
  clearInterval(state.timerId);
  els.modal.classList.add("hidden");

  const left = Math.max(0, state.deadline - Date.now());
  state.used = timeUp ? TOTAL_TIME : Math.min(TOTAL_TIME, Math.round(TOTAL_TIME - left / 1000));
  state.timeUp = !!timeUp;
  state.phase = "result";
  saveState();
  showResult();
}

function showResult() {
  const timeUp = state.timeUp;
  const used = state.used;
  let correct = 0, wrong = 0, skipped = 0;
  state.answers.forEach((ans, i) => {
    if (ans === null) skipped++;
    else if (ans === QUESTIONS[i].a) correct++;
    else wrong++;
  });

  const total = QUESTIONS.length;
  const percent = Math.round((correct / total) * 100);

  showScreen("result");
  $("scoreText").textContent = correct + " / " + total;
  $("statCorrect").textContent = correct;
  $("statWrong").textContent = wrong;
  $("statSkipped").textContent = skipped;
  $("statTime").textContent = Math.floor(used / 60) + ":" + String(used % 60).padStart(2, "0");
  $("resultNote").textContent = (timeUp ? "Time was up, so your test was submitted automatically. " : "") + gradeMessage(percent);

  animateScore(percent);
  renderReview();
}

function gradeMessage(p) {
  if (p === 100) return "Perfect score. Outstanding work!";
  if (p >= 80) return "Excellent result. You know this material well.";
  if (p >= 60) return "Good job. A little more practice will get you to the top.";
  if (p >= 40) return "Fair attempt. Review the answers below and try again.";
  return "Keep practicing. The review below shows what to study next.";
}

function animateScore(percent) {
  const ring = $("ringFg");
  const label = $("percent");
  ring.style.strokeDashoffset = 326.7;
  label.textContent = "0%";
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.strokeDashoffset = 326.7 * (1 - percent / 100);
  }));
  // count the number up
  const start = performance.now();
  const duration = 1400;
  (function step(now) {
    const t = Math.min(1, (now - start) / duration);
    label.textContent = Math.round(percent * t) + "%";
    if (t < 1) requestAnimationFrame(step);
  })(start);
}

function renderReview() {
  const box = $("review");
  box.textContent = "";
  QUESTIONS.forEach((item, i) => {
    const ans = state.answers[i];
    const status = ans === null ? "skipped" : ans === item.a ? "correct" : "wrong";
    const label = { correct: "Correct", wrong: "Wrong", skipped: "Skipped" }[status];

    const card = document.createElement("div");
    card.className = "rv " + status;
    card.style.animationDelay = i * 60 + "ms";

    const q = document.createElement("div");
    q.className = "rv-q";
    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = label;
    q.append(tag, document.createTextNode((i + 1) + ". " + item.q));
    card.appendChild(q);

    const yours = document.createElement("p");
    yours.innerHTML = "<b>Your answer:</b> ";
    yours.append(ans === null ? "Not answered" : item.o[ans]);
    card.appendChild(yours);

    if (status !== "correct") {
      const right = document.createElement("p");
      right.innerHTML = "<b>Correct answer:</b> ";
      right.append(item.o[item.a]);
      card.appendChild(right);
    }

    const why = document.createElement("p");
    why.className = "why";
    why.textContent = item.why;
    card.appendChild(why);

    box.appendChild(card);
  });
}


$("startBtn").addEventListener("click", startQuiz);
$("retryBtn").addEventListener("click", goHome);
els.prev.addEventListener("click", () => goTo(state.current - 1));
els.next.addEventListener("click", onNext);
els.clear.addEventListener("click", clearAnswer);
$("submitNowBtn").addEventListener("click", askToSubmit);
$("modalCancel").addEventListener("click", () => els.modal.classList.add("hidden"));
$("modalConfirm").addEventListener("click", () => submitQuiz(false));

document.addEventListener("keydown", (e) => {
  if (els.quiz.classList.contains("hidden") || !els.modal.classList.contains("hidden")) return;
  const n = Number(e.key) - 1;
  if (n >= 0 && n < QUESTIONS[state.current].o.length) selectOption(n);
  if (e.key === "ArrowRight" && state.current < QUESTIONS.length - 1) goTo(state.current + 1);
  if (e.key === "ArrowLeft" && state.current > 0) goTo(state.current - 1);
});


function initQuiz(quiz) {
  QUESTIONS = quiz.questions;
  TOTAL_TIME = (quiz.time || 10) * 60;
  STORAGE_KEY = STORAGE_PREFIX + quizId;

  document.title = quiz.title;
  $("quizTitle").textContent = quiz.title;
  $("quizDesc").textContent = quiz.description || "";
  $("chipQuestions").textContent = QUESTIONS.length + " questions";
  $("chipTime").textContent = (quiz.time || 10) + " minutes total";

  if (!restoreState()) showScreen("start");
}

const quizId = new URLSearchParams(location.search).get("id");
loadQuiz(quizId)
  .then(initQuiz)
  .catch((err) => {
    $("errorText").textContent = err.message;
    showScreen("error");
  });
