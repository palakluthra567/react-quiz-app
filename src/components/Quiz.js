import React, { useState } from 'react';

function Quiz({ questionData, onQuizComplete }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questionData[currentQuestionIndex];

  const handleOptionClick = (option) => {
    if (isAnswered) return; // Prevent changing answer after validation
    setSelectedAnswer(option);
  };

  const handleValidateAnswer = () => {
    if (!selectedAnswer) return;

    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(prevScore => prevScore + 1);
    }
    setIsAnswered(true);
  };

  const handleNextQuestion = () => {
    // Reset individual question states
    setSelectedAnswer(null);
    setIsAnswered(false);

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < questionData.length) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      // Send final score back up to App component
      onQuizComplete(score + (selectedAnswer === currentQuestion.correctAnswer ? 1 : 0));
    }
  };

  return (
    <div className="quiz-card">
      <div className="quiz-header">
        <span className="category-badge">{currentQuestion.category}</span>
        <span className="progress-text">
          Question {currentQuestionIndex + 1} of {questionData.length}
        </span>
      </div>

      <h2 className="question-text">{currentQuestion.question}</h2>

      <div className="options-container">
        {currentQuestion.options.map((option, index) => {
          let optionClass = "option-btn";
          if (selectedAnswer === option) optionClass += " selected";
          
          // Apply feedback styles after validation
          if (isAnswered) {
            if (option === currentQuestion.correctAnswer) {
              optionClass += " correct";
            } else if (selectedAnswer === option) {
              optionClass += " incorrect";
            }
          }

          return (
            <button
              key={index}
              className={optionClass}
              onClick={() => handleOptionClick(option)}
              disabled={isAnswered}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="quiz-actions">
        {!isAnswered ? (
          <button 
            className="action-btn validate-btn" 
            onClick={handleValidateAnswer}
            disabled={!selectedAnswer}
          >
            Submit Answer
          </button>
        ) : (
          <button className="action-btn next-btn" onClick={handleNextQuestion}>
            {currentQuestionIndex + 1 === questionData.length ? "Finish Quiz" : "Next Question"}
          </button>
        )}
      </div>

      {isAnswered && (
        <div className={`feedback-alert ${selectedAnswer === currentQuestion.correctAnswer ? 'success' : 'danger'}`}>
          {selectedAnswer === currentQuestion.correctAnswer 
            ? "✨ Correct! Well done." 
            : `❌ Incorrect. The correct answer was: ${currentQuestion.correctAnswer}`}
        </div>
      )}
    </div>
  );
}

export default Quiz;