
window.QUIZZES = window.QUIZZES || {};

const STORAGE_PREFIX = "quizProgress:";

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const tag = document.createElement("script");
    tag.src = src;
    tag.onload = resolve;
    tag.onerror = () => reject(new Error("Could not load " + src));
    document.head.appendChild(tag);
  });
}

function loadQuiz(id) {
  if (!id || !/^[\w-]+$/.test(id)) {
    return Promise.reject(new Error("No quiz was selected. Pick one from the home page."));
  }
  if (window.QUIZZES[id]) return Promise.resolve(window.QUIZZES[id]);

  return loadScript("quizzes/" + id + ".js").then(() => {
    const quiz = window.QUIZZES[id];
    if (!quiz || !Array.isArray(quiz.questions) || quiz.questions.length === 0) {
      throw new Error('The file quizzes/' + id + '.js must define QUIZZES["' + id + '"] with a questions list.');
    }
    return quiz;
  }).catch((err) => {
    throw new Error('Quiz "' + id + '" was not found. ' + err.message);
  });
}

function readProgress(id) {
  try { return JSON.parse(localStorage.getItem(STORAGE_PREFIX + id)); }
  catch (e) { return null; }
}
