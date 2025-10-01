const quizData = [
  {
    question: "What is the correct way to declare a variable in JavaScript?",
    answer: "let myVariable = 5;",
    options: [
      "var myVariable = 5;",
      "variable myVariable = 5;",
      "let myVariable = 5;",
      "declare myVariable = 5;",
    ],
  },
  {
    question: "Which method is used to add an element to the end of an array?",
    answer: "push()",
    options: ["append()", "add()", "push()", "insert()"],
  },
  {
    question: "What does the '===' operator do in JavaScript?",
    answer: "Checks for both value and type equality",
    options: [
      "Checks for value equality only",
      "Checks for type equality only",
      "Checks for both value and type equality",
      "Assigns a value to a variable",
    ],
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    answer: "float",
    options: ["string", "boolean", "float", "number"],
  },
  {
    question: "What is the output of: console.log(typeof null)?",
    answer: "object",
    options: ["null", "undefined", "object", "boolean"],
  },
];

const body = document.querySelector("body");

function loadQuiz() {
  body.innerHTML = `<ul id="myList"></ul><button id="submit-btn">Submit</button>`;
  const list = document.querySelector("#myList");

  quizData.map((item, index) => {
    let q = item.question;
    let o = item.options;
    let li = document.createElement("li");
    let questionName = `question-${index}`;

    li.innerHTML = `<div><strong>Q:</strong> ${q}</div> <div id='options-${index}'></div>`;
    list.appendChild(li);
    let optionsDiv = li.querySelector(`#options-${index}`);
    o.map((option, optionIndex) => {
      let optionDiv = document.createElement("div");
      optionDiv.innerHTML = `<input type='radio' name='${questionName}' value='${option}' id='${questionName}-${optionIndex}'><label for='${questionName}-${optionIndex}'>${option}</label>`;
      optionsDiv.appendChild(optionDiv);
    });
  });

  const submitButton = document.querySelector("#submit-btn");
  submitButton.addEventListener("click", handleSubmit);
}

function handleSubmit() {
  let tempScore = 0;

  quizData.forEach((questionObj, index) => {
    let questionName = `question-${index}`;
    const selectedOption = document.querySelector(
      `input[name="${questionName}"]:checked`
    );

    if (selectedOption && selectedOption.value === questionObj.answer) {
      tempScore++;
    }
  });

  body.innerHTML = `<h2>Your Score is ${tempScore} out of ${quizData.length}</h2><br><button id='reload-btn'>Reload</button>`;

  const reloadButton = document.querySelector("#reload-btn");
  if (reloadButton) {
    reloadButton.addEventListener("click", loadQuiz);
  }
}

loadQuiz();
