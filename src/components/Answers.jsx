import { useState, useEffect } from 'react';

export default function Answers({
  answers,
  selectedAnswer,
  answerState,
  onSelect,
}) {
  const [shuffledAnswers, setShuffledAnswers] = useState([]);

  useEffect(() => {
    const shuffleAnswers = async () => {
      const shuffled = [...answers];
      shuffled.sort(() => Math.random() - 0.5);
      setShuffledAnswers(shuffled);
    };

    shuffleAnswers();
  }, [answers]);

  return (
    <ul id="answers">
      {shuffledAnswers.map((answer) => {
        const isSelected = selectedAnswer === answer;
        let cssClass = '';

        if (answerState === 'answered' && isSelected) {
          cssClass = 'selected';
        }

        if (
          (answerState === 'correct' || answerState === 'wrong') &&
          isSelected
        ) {
          cssClass = answerState;
        }

        return (
          <li key={answer} className="answer">
            <button
              onClick={() => onSelect(answer)}
              className={cssClass}
              disabled={selectedAnswer !== ''}
            >
              {answer}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
