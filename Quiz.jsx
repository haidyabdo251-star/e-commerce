import { useState } from "react";
import { quizQuestions } from "../data/quizQuestions";

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState(null); // null, "scam" or "legit"
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[current];

  function chooseAnswer(choice) {
    // do nothing if the user already answered
    if (answer !== null) {
      return;
    }

    setAnswer(choice);

    const isRight = (choice === "scam") === question.scam;
    if (isRight) {
      setScore(score + 1);
    }
  }

  function nextQuestion() {
    if (current + 1 === quizQuestions.length) {
      setFinished(true);
    } else {
      setCurrent(current + 1);
      setAnswer(null);
    }
  }

  function restart() {
    setCurrent(0);
    setScore(0);
    setAnswer(null);
    setFinished(false);
  }

  // message at the end
  function getEndMessage() {
    if (score >= 7) {
      return "Scam hunter! Scammers would not get you easily.";
    } else if (score >= 4) {
      return "Not bad, but read the Learn page to catch the tricky ones.";
    }
    return "Don't worry, that is why we made this. Read the Learn page and try again.";
  }

  if (finished) {
    return (
      <div className="page narrow">
        <div className="card quiz-end">
          <h1>Your score</h1>
          <p className="big-score">{score} / {quizQuestions.length}</p>
          <p>{getEndMessage()}</p>
          <button className="btn btn-pink" onClick={restart}>Play again</button>
        </div>
      </div>
    );
  }

  const isRight = answer !== null && (answer === "scam") === question.scam;

  return (
    <div className="page narrow">
      <h1>Spot the scam</h1>
      <p className="page-sub">Question {current + 1} of {quizQuestions.length}. Is it a scam or is it real?</p>

      <div className="card">
        <p className="quiz-text">{question.text}</p>

        <div className="quiz-buttons">
          <button className="btn btn-pink" onClick={() => chooseAnswer("scam")}>It's a scam</button>
          <button className="btn btn-mint" onClick={() => chooseAnswer("legit")}>It's real</button>
        </div>

        {answer !== null && (
          <div className={isRight ? "quiz-answer right" : "quiz-answer wrong"}>
            <h3>{isRight ? "Correct!" : "Not this time."}</h3>
            <p>
              This one is {question.scam ? "a scam" : "real"}. {question.why}
            </p>
            <button className="btn btn-dark" onClick={nextQuestion}>
              {current + 1 === quizQuestions.length ? "See my score" : "Next question"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Quiz;
