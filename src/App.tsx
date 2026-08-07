import { useState } from "react";
import { questions } from "./data/questions";
import type { Answers, Question } from "./data/types";
import { computeResult, type QuizResult } from "./lib/scoring";
import { shuffleQuiz } from "./lib/shuffle";
import { Intro } from "./components/Intro";
import { QuizCard } from "./components/QuizCard";
import { ResultScreen } from "./components/ResultScreen";
import { MatchScreen } from "./components/MatchScreen";
import { DogGallery } from "./components/DogGallery";

type Stage = "intro" | "quiz" | "result" | "bestMatch" | "worstMatch" | "gallery";

function App() {
  const [stage, setStage] = useState<Stage>("intro");
  const [quizQuestions, setQuizQuestions] = useState<Question[]>(() => shuffleQuiz(questions));
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [result, setResult] = useState<QuizResult | null>(null);

  function handleStart() {
    setQuizQuestions(shuffleQuiz(questions));
    setStage("quiz");
  }

  function handleAnswer(choice: "A" | "B") {
    const question = quizQuestions[index];
    const nextAnswers = { ...answers, [question.id]: choice };
    setAnswers(nextAnswers);

    if (index + 1 < quizQuestions.length) {
      setIndex(index + 1);
    } else {
      setResult(computeResult(quizQuestions, nextAnswers));
      setStage("result");
    }
  }

  function handleBack() {
    if (index > 0) setIndex(index - 1);
  }

  function handleRetake() {
    setAnswers({});
    setResult(null);
    setIndex(0);
    setStage("intro");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blush/25 via-cream to-sky/50 flex items-center justify-center p-6">
      <div className="w-full py-10">
        {stage === "intro" && <Intro questionCount={quizQuestions.length} onStart={handleStart} />}
        {stage === "quiz" && (
          <QuizCard
            question={quizQuestions[index]}
            index={index}
            total={quizQuestions.length}
            onAnswer={handleAnswer}
            onBack={handleBack}
            canGoBack={index > 0}
          />
        )}
        {stage === "result" && result && (
          <ResultScreen
            result={result}
            onRetake={handleRetake}
            onSeeBest={() => setStage("bestMatch")}
            onSeeWorst={() => setStage("worstMatch")}
            onSeeGallery={() => setStage("gallery")}
          />
        )}
        {stage === "bestMatch" && result && (
          <MatchScreen
            kind="best"
            type={result.type}
            onBack={() => setStage("result")}
            onSwitch={() => setStage("worstMatch")}
            onRetake={handleRetake}
          />
        )}
        {stage === "worstMatch" && result && (
          <MatchScreen
            kind="worst"
            type={result.type}
            onBack={() => setStage("result")}
            onSwitch={() => setStage("bestMatch")}
            onRetake={handleRetake}
          />
        )}
        {stage === "gallery" && (
          <DogGallery
            yourType={result?.type}
            onBack={() => setStage("result")}
            onRetake={handleRetake}
          />
        )}
      </div>
    </div>
  );
}

export default App;
