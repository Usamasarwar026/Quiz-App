
const grid = document.getElementById("quizGrid");

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function getStatus(id, quiz) {
  const total = quiz.questions.length;
  const saved = readProgress(id);
  const fresh = { text: "Not started", cta: "Start quiz", cls: "" };

  if (!saved || !Array.isArray(saved.answers) || saved.answers.length !== total) return fresh;

  if (saved.phase === "result") {
    const correct = saved.answers.filter((a, i) => a === quiz.questions[i].a).length;
    return { text: "Completed: " + Math.round((correct / total) * 100) + "%", cta: "View result", cls: "done" };
  }
  if (saved.phase === "quiz") {
    const answered = saved.answers.filter((a) => a !== null).length;
    return { text: "In progress: " + answered + " of " + total + " answered", cta: "Continue", cls: "going" };
  }
  return fresh;
}

function makeCard(id, quiz, index) {
  const status = getStatus(id, quiz);

  const card = make("a", "quiz-card");
  card.href = "quiz.html?id=" + encodeURIComponent(id);
  card.style.animationDelay = index * 80 + "ms";

  const meta = make("div", "meta");
  meta.append(
    make("span", "", quiz.questions.length + " questions"),
    make("span", "", (quiz.time || 10) + " min")
  );

  card.append(
    make("h2", "", quiz.title),
    make("p", "", quiz.description || ""),
    meta,
    make("div", "status " + status.cls, status.text),
    make("span", "btn primary", status.cta)
  );
  return card;
}

function render() {
  Promise.allSettled(QUIZ_LIST.map(loadQuiz)).then((results) => {
    grid.textContent = "";
    const failed = [];

    results.forEach((result, i) => {
      if (result.status === "fulfilled") grid.appendChild(makeCard(QUIZ_LIST[i], result.value, i));
      else failed.push(QUIZ_LIST[i]);
    });

    if (failed.length) {
      grid.appendChild(make("p", "note",
        "Could not load: " + failed.join(", ") + ". Check the file names in quizzes/quizzes.js."));
    }
    if (!QUIZ_LIST.length) grid.appendChild(make("p", "note", "No quizzes yet. Add one to quizzes/quizzes.js."));
  });
}

render();

window.addEventListener("pageshow", (e) => { if (e.persisted) render(); });
