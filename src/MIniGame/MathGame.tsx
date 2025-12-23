import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

import { Trophy, Heart, Zap, RotateCcw } from "lucide-react";

type Operation = "+" | "-" | "×" | "÷";

interface Question {
  num1: number;
  num2: number;
  operation: Operation;
  correctAnswer: number;
  options: number[];
}

const MathGame = () => {
  const [question, setQuestion] = useState<Question | null>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  useEffect(() => {
    const savedHighScore = localStorage.getItem("mathGameHighScore");
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore));
    }
    generateQuestion();
  }, []);

  const generateQuestion = () => {
    const operations: Operation[] = ["+", "-", "×", "÷"];
    const operation = operations[Math.floor(Math.random() * operations.length)];

    let num1: number, num2: number, correctAnswer: number;

    switch (operation) {
      case "+":
        num1 = Math.floor(Math.random() * 50) + 1;
        num2 = Math.floor(Math.random() * 50) + 1;
        correctAnswer = num1 + num2;
        break;
      case "-":
        num1 = Math.floor(Math.random() * 50) + 20;
        num2 = Math.floor(Math.random() * (num1 - 1)) + 1;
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

    const options = generateOptions(correctAnswer);
    setQuestion({ num1, num2, operation, correctAnswer, options });
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  const generateOptions = (correct: number): number[] => {
    const options = new Set<number>([correct]);

    while (options.size < 4) {
      const offset = Math.floor(Math.random() * 20) - 10;
      const wrongAnswer = correct + offset;
      if (wrongAnswer > 0 && wrongAnswer !== correct) {
        options.add(wrongAnswer);
      }
    }

    return Array.from(options).sort(() => Math.random() - 0.5);
  };

  const handleAnswer = (answer: number) => {
    if (!question || selectedAnswer !== null) return;

    setSelectedAnswer(answer);
    const correct = answer === question.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      const newScore = score + 10 + streak * 5;
      const newStreak = streak + 1;
      setScore(newScore);
      setStreak(newStreak);

      if (newScore > highScore) {
        setHighScore(newScore);
        localStorage.setItem("mathGameHighScore", newScore.toString());
      }

      setTimeout(() => generateQuestion(), 1000);
    } else {
      const newLives = lives - 1;
      setLives(newLives);
      setStreak(0);

      if (newLives === 0) {
        setGameOver(true);
      } else {
        setTimeout(() => generateQuestion(), 1500);
      }
    }
  };

  const resetGame = () => {
    setScore(0);
    setLives(3);
    setStreak(0);
    setGameOver(false);
    generateQuestion();
  };

  if (!question) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6 animate-in fade-in duration-500">
        {/* Header Stats */}
        <div className="flex justify-between items-center gap-4">
          <Card className="flex items-center gap-2 px-4 py-3 bg-card/80 backdrop-blur border-2">
            <Trophy className="w-5 h-5 text-accent" />
            <div className="text-sm">
              <div className="text-muted-foreground text-xs">High Score</div>
              <div className="font-bold text-lg">{highScore}</div>
            </div>
          </Card>

          <Card className="flex items-center gap-2 px-4 py-3 bg-card/80 backdrop-blur border-2">
            <Zap className="w-5 h-5 text-primary" />
            <div className="text-sm">
              <div className="text-muted-foreground text-xs">Score</div>
              <div className="font-bold text-lg text-primary">{score}</div>
            </div>
          </Card>

          <Card className="flex items-center gap-2 px-4 py-3 bg-card/80 backdrop-blur border-2">
            <Heart className="w-5 h-5 text-destructive" />
            <div className="text-sm">
              <div className="text-muted-foreground text-xs">Lives</div>
              <div className="font-bold text-lg">{lives}</div>
            </div>
          </Card>
        </div>

        {streak > 1 && (
          <Card className="bg-gradient-to-r from-accent to-primary text-white px-4 py-3 text-center border-0 animate-in slide-in-from-top duration-300">
            <div className="font-bold text-lg">
              🔥 {streak}× Streak! Keep going!
            </div>
          </Card>
        )}

        {/* Game Over or Question */}
        {gameOver ? (
          <Card className="p-12 text-center space-y-6 bg-card/80 backdrop-blur border-2">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold text-foreground">Game Over!</h2>
              <p className="text-xl text-muted-foreground">
                Final Score: {score}
              </p>
              {score === highScore && score > 0 && (
                <p className="text-lg text-accent font-semibold">
                  🎉 New High Score!
                </p>
              )}
            </div>
            <Button onClick={resetGame} size="lg" className="gap-2">
              <RotateCcw className="w-5 h-5" />
              Play Again
            </Button>
          </Card>
        ) : (
          <Card className="p-8 md:p-12 space-y-8 bg-card/80 backdrop-blur border-2">
            {/* Question */}
            <div className="text-center space-y-4">
              <h2 className="text-2xl md:text-4xl font-bold text-foreground">
                {question.num1} {question.operation} {question.num2} = ?
              </h2>
            </div>

            {/* Answer Options */}
            <div className="grid grid-cols-2 gap-4">
              {question.options.map((option, index) => (
                <Button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={selectedAnswer !== null}
                  variant={
                    selectedAnswer === option
                      ? isCorrect
                        ? "default"
                        : "destructive"
                      : "outline"
                  }
                  size="lg"
                  className={`text-2xl md:text-3xl h-20 md:h-24 font-bold transition-all ${
                    selectedAnswer === option && isCorrect
                      ? "bg-success hover:bg-success"
                      : ""
                  }`}
                >
                  {option}
                </Button>
              ))}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MathGame;
