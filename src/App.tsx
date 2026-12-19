import { useState } from "react";
import { sampleWords } from "./data/sampleWords";
import { pickFive } from "./quiz/quiz";
import { Question } from "./quiz/Question";
import { Result } from "./quiz/Result";

export default function App() {
  const [questionIndex, setQuestionIndex] = useState<number | null>(null);
  const [quizWords, setQuizWords] = useState<string[]>([]);

  function startQuiz() {
    setQuizWords(pickFive(sampleWords));
    setQuestionIndex(0);
  }

  if (questionIndex === null) {
    return (
      <main>
        <h1>Vocaburary Check</h1>
        <button type="button" onClick={startQuiz}>
          5問テストを始める
        </button>
      </main>
    );
  }

  const word = quizWords[questionIndex];

  if (word === undefined) {
    return <Result onRestart={startQuiz} />;
  }

  return (
    <Question
      word={word}
      number={questionIndex + 1}
      total={quizWords.length}
      onNext={() => setQuestionIndex(questionIndex + 1)}
    />
  );
}
