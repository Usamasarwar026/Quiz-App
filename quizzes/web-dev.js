QUIZZES["web-dev"] = {
  title: "Web Dev Quiz",
  description: "Test your HTML, CSS and JavaScript knowledge. Answer in any order and submit when you are ready.",
  time: 10,
  questions: [
    {
      q: "Which HTML element holds the main, unique content of a page?",
      o: ["<section>", "<main>", "<article>", "<div>"], a: 1,
      why: "<main> marks the dominant content, and a page should have only one."
    },
    {
      q: "What does the CSS rule “box-sizing: border-box” change?",
      o: ["Width and height include padding and border", "Margins collapse between elements", "Borders become rounded", "Elements become flex containers"], a: 0,
      why: "Padding and border are counted inside the width and height you set."
    },
    {
      q: "Which array method adds an item to the end of an array?",
      o: ["shift()", "unshift()", "push()", "concat()"], a: 2,
      why: "push() appends to the end and returns the new length."
    },
    {
      q: "What does “===” check in JavaScript?",
      o: ["Value only", "Type only", "Value after type conversion", "Value and type, with no conversion"], a: 3,
      why: "Strict equality compares both value and type without coercion."
    },
    {
      q: "Which function runs code repeatedly at a fixed interval?",
      o: ["setTimeout()", "setInterval()", "requestIdle()", "repeat()"], a: 1,
      why: "setInterval() repeats until you stop it with clearInterval()."
    },
    {
      q: "Which CSS selector targets an element with the id “menu”?",
      o: [".menu", "menu", "#menu", "*menu"], a: 2,
      why: "# selects by id, while . selects by class."
    },
    {
      q: "What does document.querySelector(\".card\") return?",
      o: ["All elements with class card", "The first element with class card", "An array of strings", "The class name"], a: 1,
      why: "It returns the first match, or null. querySelectorAll returns every match."
    },
    {
      q: "Which event fires when a user clicks a button?",
      o: ["press", "tap", "click", "select"], a: 2,
      why: "The click event also fires when a button is activated with the keyboard."
    },
    {
      q: "What is the result of typeof null in JavaScript?",
      o: ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""], a: 2,
      why: "It is a long-standing quirk of the language."
    },
    {
      q: "Which CSS declaration lays out children in a flexible row or column?",
      o: ["display: flex", "display: block", "position: flex", "float: flex"], a: 0,
      why: "display: flex turns on the flexbox layout model for the children."
    }
  ]
};
