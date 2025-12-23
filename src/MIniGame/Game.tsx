import React, { useState, useEffect } from "react";

type Operation = "+" | "-" | "×" | "÷";

interface Question {
  num1: number;
  num2: number;
  operation: Operation;
  correctAnswer: number;
}

const Game = () => {
  const [question, setQuestion] = useState<Question | null>(null);
  const [Answer, setAnswer] = useState<number | null>(null);
  const [correct, setCorrect] = useState<boolean | null>(null);
  const [highScore, setHighScore] = useState<number>(0);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const highScore = localStorage.getItem("mathGameHighScore");
    if (highScore) {
      setHighScore(parseInt(highScore));
    }
    generateQuestion();
  }, []);

  const generateQuestion = () => {
    const operations: Operation[] = ["+", "-", "×", "÷"];
    const operation = operations[Math.floor(Math.random() * operations.length)];
    let num1: number,
      num2: number,
      correctAnswer: number = 0;

    switch (operation) {
      case "+":
        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;
        correctAnswer = num1 + num2;

        break;

      case "-":
        num1 = Math.floor(Math.random() * 50) + 20;
        num2 = Math.floor(Math.random() * 50) + 1;
        correctAnswer = num1 - num2;

        break;

      case "×":
        num1 = Math.floor(Math.random() * 12) + 1;
        num2 = Math.floor(Math.random() * 12) + 1;
        correctAnswer = num1 * num2;

        break;

      case "÷":
        num2 = Math.floor(Math.random() * 10) + 1;
        correctAnswer = Math.floor(Math.random() * 10) + 1;
        num1 = num2 * correctAnswer;

        break;
    }

    setQuestion({ num1, num2, operation, correctAnswer });
  };

  const handleSubmit = (answer: number) => {
    if (!question || Answer === null) return;
    setAnswer(answer);
    const correct = answer === question?.correctAnswer;
    setCorrect(correct);

    if (!correct) {
      alert(
        `wrong answer , please try again. the correct answer is : ${question.correctAnswer}`
      );
      setAnswer(null);
      setCorrect(null);
      setScore(0);

      if (highScore < score) {
        setHighScore(score);
        localStorage.setItem("mathGameHighScore", score.toString());
      }
      setTimeout(() => {
        generateQuestion();
      }, 100);
    } else if (correct) {
      alert("correct answer , well done!");
      setAnswer(null);
      setCorrect(null);
      setScore(score + 1);

      setTimeout(() => {
        generateQuestion();
      }, 1000);
    }
  };

  const reset = () => {
    setAnswer(null);
    setCorrect(null);
    generateQuestion();
  };

  // generateQuestion is already called on mount above (to load high score)
  // no need to call it again here.

  if (!question) return null;
  return (
    <>
      <div className="w-full h-[100vh] flex justify-center items-center flex-col">
        <h2 className=" text-4xl">Simple Math Games</h2>
        <h2>Your High Score : {highScore}</h2>
        <h2>Your Score Till Now : {score}</h2>
        <div className="w-80 border p-3 ">
          <h2 className="text-center">Write the answer in the Input box</h2>

          <p className="text-6xl text-center">
            <span>
              {question.num1}
              {question.operation}
              {question.num2}
            </span>{" "}
            =?
          </p>
          <div className="text-center mt-5 flex flex-col justify-center items-center ">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit(Answer!);
              }}
            >
              <input
                type="number"
                placeholder="Please enter your answer here"
                className="border rounded-2xl pt-1 pb-1 w-60 pl-2 pr-2"
                onChange={(e) => setAnswer(Number(e.target.value))}
                value={Answer ?? ""}
              />
              <button
                className="rounded-2xl pl-3 pr-3 pt-1 pb-1 mt-5  border "
                onClick={() => handleSubmit(Answer!)}
              >
                Submit
              </button>
            </form>
          </div>

          <div>
            <button
              className="rounded-2xl pl-3 pr-3 pt-1 pb-1 mt-5  border "
              onClick={reset}
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Game;
