import React, { useState } from 'react';
import Quiz from './components/Quiz';
import Result from './components/Result';
import { quizData } from './data/questions';
import './App.css';

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [finalScore, setFinalScore] = useState(0);

  // Simple shuffle function to meet "displaying random quiz questions" specification
  const [shuffledQuestions, setShuffledQuestions] = useState([]);

  const startQuiz = () => {
    const randomized = [...quizData].sort(() => 0.5 - Math.random());
    setShuffledQuestions(randomized);
    setQuizStarted(true);
    setQuizFinished(false);
    setFinalScore(0);
  };

  const handleQuizCompletion = (score) => {
    setFinalScore(score);
    setQuizFinished(true);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🧠 Elite Quiz Engine</h1>
      </header>

      <main className="main-content">
        {!quizStarted && !quizFinished && (
          <div className="welcome-card">
            <h2>Welcome to the Assessment Portal</h2>
            <p>Test your competencies in Web Development, Data Science, and core programming principles.</p>
            <button className="start-btn" onClick={startQuiz}>Start Assessment</button>
          </div>
        )}

        {quizStarted && !quizFinished && (
          <Quiz 
            questionData={shuffledQuestions} 
            onQuizComplete={handleQuizCompletion} 
          />
        )}

        {quizFinished && (
          <Result 
            score={finalScore} 
            totalQuestions={shuffledQuestions.length} 
            onRestart={startQuiz} 
          />
        )}
      </main>
    </div>
  );
}

export default App;