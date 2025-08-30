const quizData = [
  {
    question: "1. HTML stands for?",
    options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "Hyper Text Marketing Language", "None of these"],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "2. Which tag is used for inserting a line break?",
    options: ["<br>", "<lb>", "<break>", "<line>"],
    answer: "<br>"
  },
  {
    question: "3. CSS is used for?",
    options: ["Styling web pages", "Database storage", "Server-side logic", "None"],
    answer: "Styling web pages"
  }
];

let question_index = 0;
let player_score = 0;

let question_container = document.querySelector("#question");
let options_container = document.querySelector("#options");
let next_btn = document.querySelector("#next-btn");
let result = document.querySelector("#result");

function load_Question() {
  question_container.innerText = quizData[question_index].question;
  options_container.innerHTML = "";

  quizData[question_index].options.forEach(val => {
    let button = document.createElement("button");
    button.innerText = val;
    button.classList.add("option_btn");

    button.addEventListener("click", () => {
      checkAnswer(val, button);
    });

    options_container.appendChild(button);
  });

  next_btn.style.display = "none"; 
}

function checkAnswer(selected, button) {
  let correctAnswer = quizData[question_index].answer;

  
  if (selected === correctAnswer) {
    player_score++;
    button.style.backgroundColor = "green";
  } else {
    button.style.backgroundColor = "red";
  }

  
  Array.from(options_container.children).forEach(btn => {
    btn.disabled = true; 
    if (btn.innerText === correctAnswer) {
      btn.style.backgroundColor = "green";
    }
  });

  next_btn.style.display = "block"; 
}

next_btn.addEventListener("click", () => {
  question_index++;
  if (question_index < quizData.length) {
    load_Question();
  } else {
    show_result();
  }
});

function show_result() {
  question_container.style.display = "none";
  options_container.style.display = "none";
  next_btn.style.display = "none";

  result.style.display = "block";
  result.textContent = ` You scored ${player_score} out of ${quizData.length}`;
}

load_Question();
