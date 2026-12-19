
QUIZZES["css-basics"] = {
  title: "CSS Basics",
  description: "Colors, units, positioning and states: the building blocks of styling a web page.",
  time: 5,
  questions: [
    {
      q: "Which property changes the color of text?",
      o: ["font-color", "text-color", "color", "foreground"], a: 2,
      why: "color sets the text color. background-color sets the background."
    },
    {
      q: "Which unit is relative to the root element’s font size?",
      o: ["em", "rem", "px", "pt"], a: 1,
      why: "rem is based on the root (html) font size, while em depends on the parent element."
    },
    {
      q: "An element with position: absolute is placed relative to what?",
      o: ["Its nearest positioned ancestor", "Always the browser window", "Its previous sibling", "Its parent’s padding only"], a: 0,
      why: "It looks for the closest ancestor with a position other than static."
    },
    {
      q: "Which property controls the stacking order of positioned elements?",
      o: ["order", "z-index", "stack", "layer"], a: 1,
      why: "A higher z-index is drawn on top of a lower one."
    },
    {
      q: "Which pseudo-class styles an element while the pointer is over it?",
      o: [":active", ":focus", ":hover", ":visited"], a: 2,
      why: ":hover applies while the mouse pointer rests over the element."
    }
  ]
};
