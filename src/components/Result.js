import React from 'react';

function Result({ score, totalQuestions, onRestart }) {
  const percentage = (score / totalQuestions) * 100;

  const getPerformanceMessage = () => {
    if (percentage === 100) return "👑 Perfect Score! You're an absolute expert.";
    if (percentage >= 70) return "🎉 Great Job! Solid understanding of the material.";
    return "📚 Keep studying and try again to improve your score!";
  };

  return (
    <div className="result-card">
      <h2>Quiz Results Completed!</h2>
      <div className="score-display">
        <span className="score-number">{score}</span> / {totalQuestions}
      </div>
      <p className="percentage-text">Total Score: **{percentage}%**</p>
      <p className="message-text">{getPerformanceMessage()}</p>
      <button className="restart-btn" onClick={onRestart}>Take Quiz Again</button>
    </div>
  );
}

export default Result;