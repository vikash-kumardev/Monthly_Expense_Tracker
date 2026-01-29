let questions = [
  {
    q: "HTML stands for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Language", "None"],
    ans: 0
  },
  {
    q: "CSS is used for?",
    options: ["Logic", "Database", "Styling", "Server"],
    ans: 2
  },
  {
    q: "JavaScript is?",
    options: ["Markup", "Styling", "Programming", "None"],
    ans: 2
  }
];

let index = 0;
let score = 0;

function loadQuestion() {
  let q = questions[index];
  document.getElementById("question").innerText = q.q;

  q.options.forEach((opt, i) => {
    document.getElementById("opt"+i).innerText = opt;
  });

  document.getElementById("count").innerText =
    `Question ${index+1} of ${questions.length}`;
}

function checkAnswer(i) {
  if (i === questions[index].ans) {
    score++;
  }

  index++;

  if (index < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-box").innerHTML =
      `<h2>Quiz Completed</h2>
       <h3>Your Score: ${score}/${questions.length}</h3>`;
  }
}

loadQuestion();
