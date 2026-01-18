const { text } = require("express");

const questions = [
  {
    Question: "Who released the album “…Baby One More Time” in 1999?",
    answers: [
      { text: "Christina Aguilera", correct: false },
      { text: " Britney Spears", correct: true },
      { text: "Madonna", correct: false },
      { text: "Mariah Carey", correct: false },
    ],
  },
  {
    Question: "Which British pop group sang “Wannabe” in the 1990s?",
    answers: [
      { text: " Backstreet Boys", correct: false },
      { text: "Destiny’s Child", correct: false },
      { text: "Spice Girls ", correct: true },
      { text: "Take That ", correct: false },
    ],
  },

  {
    Question:
      "Who performed the hit song “Billie Jean”, which remained very popular during the 1990s?",
    answers: [
      { text: "Prince", correct: false },
      { text: "Michael Jackson ", correct: true },
      { text: "Lionel Richie ", correct: false },
      { text: "George Michael", correct: false },
    ],
  },

  {
    Question: ":Which artist released “Umbrella” in 2007 featuring Jay-Z?",
    answers: [
      { text: "Beyoncé", correct: false },
      { text: "Rihanna", correct: true },
      { text: " Alicia Keys", correct: false },
      { text: "Pink", correct: false },
    ],
  },

  {
    Question:
      "Which Canadian singer became famous worldwide with “Baby” in 2010?",
    answers: [
      { text: "Shawn Mendes", correct: false },
      { text: "Drake", correct: false },
      { text: "Justin Bieber", correct: true },
      { text: "the Weeknd", correct: false },
    ],
  },

  {
    Question:
      "Who released the album 1989 in 2014, marking a shift to pop music?",
    answers: [
      { text: " Katy Perry", correct: false },
      { text: "Taylor Swift", correct: true },
      { text: "Lady Gaga", correct: false },
      { text: " Ariana Grande", correct: false },
    ],
  },

  {
    Question: "Which Dua Lipa song was one of the biggest pop hits of 2020?",
    answers: [
      { text: "Levitating", correct: false },
      { text: "Physical", correct: false },
      { text: "Don’t Start Now ", correct: true },
      { text: "New Rules", correct: false },
    ],
  },

  {
    Question:
      "Which female artist dominated the charts in 2023–2024 with the song “Flowers”?",
    answers: [
      { text: "Selena Gomez", correct: false },
      { text: " Olivia Rodrigo", correct: false },
      { text: "Miley Cyrus ", correct: true },
      { text: "Dua Lipa", correct: false },
    ],
  },

  {
    Question: "Who released the album HIT ME HARD AND SOFT in 2024–2025?",
    answers: [
      { text: " Lana Del Rey", correct: false },
      { text: "Billie Eilish", correct: true },
      { text: "Lorde", correct: false },
      { text: "Halsey", correct: false },
    ],
  },
];
