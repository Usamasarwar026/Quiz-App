QUIZZES["javascript-basics"] = {
  title: "JavaScript Basics",
  description: "Variables, arrays, JSON and promises: the core ideas every JavaScript developer uses daily.",
  time: 5,
  questions: [
    {
      q: "Which keyword declares a block-scoped variable that can be reassigned?",
      o: ["var", "let", "const", "static"], a: 1,
      why: "let is block-scoped and reassignable. const is block-scoped but cannot be reassigned."
    },
    {
      q: "What does Array.prototype.map() return?",
      o: ["A new array with transformed items", "The original array, changed", "A single combined value", "undefined"], a: 0,
      why: "map() builds a new array from the results of your callback and leaves the original alone."
    },
    {
      q: "What does console.log(2 + \"2\") print?",
      o: ["4", "22", "NaN", "An error"], a: 1,
      why: "When one side is a string, + joins the values as text."
    },
    {
      q: "Which method turns a JSON string into a JavaScript object?",
      o: ["JSON.stringify()", "JSON.parse()", "JSON.object()", "JSON.convert()"], a: 1,
      why: "parse() reads JSON text. stringify() does the opposite."
    },
    {
      q: "What does a Promise represent?",
      o: ["A value that may be available later", "A loop that never ends", "A CSS animation", "A global variable"], a: 0,
      why: "A Promise stands for the eventual result (or failure) of an asynchronous operation."
    }
  ]
};
