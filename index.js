const readline = require("readline");

// create CLI interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// trivia questions
const questions = [
  { question: "What is the greatest video game of all time?", answer: "halo 3" },
  { question: "What is 2 + 2?", answer: "4" },
  { question: "Who painted the Mona Lisa?", answer: "leonardo da vinci" },
  { question: "What is the capital of Michigan?", answer: "lansing" }
];

let currentQuestion = 0;
let score = 0;
let startTime;

// start the quiz
function startQuiz() {
  console.log("\nWelcome to the Trivia CLI Game!");

  console.log("\nHere are the questions in this quiz:");

  // array iteration method
  questions.map((q, index) => {
    console.log(`${index + 1}. ${q.question}`);
  });

  console.log("\nPress Enter to start the quiz.");

  rl.question("", () => {
    startTime = Date.now();
    askQuestion();
  });
}

// ask the current question
function askQuestion() {
  if (currentQuestion < questions.length) {
    const q = questions[currentQuestion];

    rl.question(
      `\nQuestion ${currentQuestion + 1}: ${q.question}\nYour answer: `,
      (userAnswer) => {
        checkAnswer(userAnswer);
      }
    );
  } else {
    endQuiz();
  }
}

// check the user's answer
function checkAnswer(userAnswer) {
  const correctAnswer = questions[currentQuestion].answer;

  // clean the user input
  const cleanedAnswer = userAnswer.trim().toLowerCase();

  if (cleanedAnswer === correctAnswer) {
    console.log("Correct!");
    score++;
  } else {
    console.log(`Incorrect. The correct answer was: ${correctAnswer}`);
  }

  console.log(`Current score: ${score}/${questions.length}`);

  currentQuestion++;
  askQuestion();
}

// end the quiz
function endQuiz() {
  const endTime = Date.now();
  const totalTime = ((endTime - startTime) / 1000).toFixed(2);

  console.log("\nQuiz Finished!");
  console.log(`Final Score: ${score}/${questions.length}`);
  console.log(`Time Taken: ${totalTime} seconds`);

  rl.close();
}

// run the program
startQuiz();