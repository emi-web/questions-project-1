document.addEventListener("DOMContentLoaded", () => {
  const startButton = document.getElementById("Play-btn");
  const nextButton = document.getElementById("next-btn");
  const questionContainer = document.getElementById("question-container");
  const questionElement = document.getElementById("question");
  const answerButtons = document.getElementById("answer-buttons");
  const scoreArea = document.getElementById("scorearea");

  const openButton = document.querySelector("[data-open-modal]");
  const closeButton = document.querySelector("[data-close-modal]");
  const modal = document.querySelector("[data-modal]");

  let shuffledQuestions;
  let currentQuestionIndex = 0;
  let score = 0;
  let totalQuestions = 10;

  /* MODAL */
  openButton.addEventListener("click", () => modal.showModal());
  closeButton.addEventListener("click", () => modal.close());

  startButton.addEventListener("click", startGame);
  nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    setNextQuestion();
  });

  function startGame() {
    score = 0;
    totalQuestions = 10;

    startButton.classList.add("hide");
    scoreArea.classList.remove("hide");
    questionContainer.classList.remove("hide");

    document.getElementById("score").innerText = "Score: 0";
    document.getElementById("question-count").innerText = "Questions left: 10";

    shuffledQuestions = questions.sort(() => Math.random() - 0.5);
    currentQuestionIndex = 0;
    setNextQuestion();
  }

  function setNextQuestion() {
    resetState();
    showQuestion(shuffledQuestions[currentQuestionIndex]);
  }

  function showQuestion(question) {
    questionElement.innerText = question.question;

    question.answers.forEach((answer) => {
      const button = document.createElement("button");
      button.innerText = answer.text;
      button.classList.add("btn");
      button.dataset.correct = answer.correct;
      button.addEventListener("click", selectAnswer);
      answerButtons.appendChild(button);
    });
  }

  function resetState() {
    nextButton.classList.add("hide");
    answerButtons.innerHTML = "";
  }

  function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === "true";

    totalQuestions--;
    document.getElementById("question-count").innerText =
      "Questions left: " + totalQuestions;

    if (correct) {
      score++;
      document.getElementById("score").innerText = "Score: " + score + "/10";
    }

    Array.from(answerButtons.children).forEach(
      (button) => (button.disabled = true)
    );

    if (shuffledQuestions.length > currentQuestionIndex + 1) {
      nextButton.classList.remove("hide");
    } else {
      alert("Game finished! Your score: " + score + "/10");
      startButton.innerText = "Restart";
      startButton.classList.remove("hide");
    }
  }
});

//All questions game
let questions = [
  {
    question: "Who released the album “…Baby One More Time” in 1999?",
    answers: [
      {
        text: "Britney Spears",
        correct: "true",
      },
      {
        text: "Christina Aguilera",
        correct: "False",
      },
      {
        text: "Madonna",
        correct: "False",
      },
      {
        text: "Mariah Carey",
        correct: "False",
      },
    ],
  },
  {
    question: "Which British pop group sang “Wannabe” in the 1990s?",
    answers: [
      {
        text: "Spice Girls",
        correct: "true",
      },
      {
        text: "Backstreet Boys",
        correct: "false",
      },
      {
        text: "Destiny’s Child",
        correct: "false",
      },
      {
        text: "Take That",
        correct: "false",
      },
    ],
  },
  {
    question:
      "Who performed the hit song “Billie Jean”, which remained very popular during the 1990s?",
    answers: [
      {
        text: "Michael Jackson",
        correct: "true",
      },
      {
        text: "Prince",
        correct: "false",
      },
      {
        text: "Lionel Richie",
        correct: "false",
      },
      {
        text: "George Michael",
        correct: "false",
      },
    ],
  },
  {
    question: "Which artist released “Umbrella” in 2007 featuring Jay-Z?",
    answers: [
      {
        text: "Rihanna",
        correct: "true",
      },
      {
        text: "Beyoncé",
        correct: "false",
      },
      {
        text: "Alicia Keys",
        correct: "false",
      },
      {
        text: "Pink",
        correct: "false",
      },
    ],
  },
  {
    question:
      "Which Canadian singer became famous worldwide with “Baby” in 2010?",
    answers: [
      {
        text: "Justin Bieber",
        correct: "true",
      },
      {
        text: "Shawn Mendes",
        correct: "false",
      },
      {
        text: "Drake",
        correct: "false",
      },
      {
        text: "the Weeknd",
        correct: "false",
      },
    ],
  },
  {
    question:
      "Who released the album 1989 in 2014, marking a shift to pop music?",
    answers: [
      {
        text: "Taylor Swift",
        correct: "true",
      },
      {
        text: "Katy Perry",
        correct: "false",
      },
      {
        text: "Lady Gaga",
        correct: "false",
      },
      {
        text: "Ariana Grande",
        correct: "false",
      },
    ],
  },
  {
    question: "Which Dua Lipa song was one of the biggest pop hits of 2020?",
    answers: [
      {
        text: "Don’t Start Now",
        correct: "true",
      },
      {
        text: "Levitating",
        correct: "false",
      },
      {
        text: "Physical",
        correct: "false",
      },
      {
        text: "New Rules",
        correct: "false",
      },
    ],
  },
  {
    question:
      "Which female artist dominated the charts in 2023–2024 with the song “Flowers”?",
    answers: [
      {
        text: "Miley Cyrus",
        correct: "true",
      },
      {
        text: "Selena Gomez",
        correct: "false",
      },
      {
        text: "Olivia Rodrigo",
        correct: "false",
      },
      {
        text: "Dua Lipa",
        correct: "false",
      },
    ],
  },
  {
    question: "Who released the album HIT ME HARD AND SOFT in 2024–2025?",
    answers: [
      {
        text: "Billie Eilish",
        correct: "true",
      },
      {
        text: "ana Del Rey",
        correct: "false",
      },
      {
        text: "Lorde",
        correct: "false",
      },
      {
        text: "Halsey",
        correct: "false",
      },
    ],
  },
  {
    question: "who is the best singer in this world",
    answers: [
      {
        text: "Axl Rose",
        correct: "true",
      },
      {
        text: "Lorde",
        correct: "false",
      },
      {
        text: "justin bibe",
        correct: "false",
      },
      {
        text: "Miley Cyrus",
        correct: "false",
      },
    ],
  },
];
