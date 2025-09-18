import { useState } from 'react';
import { QuizWelcome } from './QuizWelcome';
import { QuizGame } from './QuizGame';
import { QuizResults } from './QuizResults';
import { Question, QuizResult } from '@/types/quiz';
import { getQuestionsByCategory, questionBank } from '@/data/questions';

type GameState = 'welcome' | 'playing' | 'results';

export function QuizApp() {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [currentCategory, setCurrentCategory] = useState<string>('');
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  const handleStartQuiz = (category: string) => {
    let questions: Question[];
    
    if (category === 'random') {
      // Get random questions from all categories
      const shuffled = [...questionBank].sort(() => Math.random() - 0.5);
      questions = shuffled.slice(0, 5);
      setCurrentCategory('Mixed Categories');
    } else {
      questions = getQuestionsByCategory(category, 5);
      setCurrentCategory(category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' '));
    }
    
    setCurrentQuestions(questions);
    setGameState('playing');
  };

  const handleQuizComplete = (score: number, timeSpent: number) => {
    const result: QuizResult = {
      score,
      totalQuestions: currentQuestions.length,
      percentage: Math.round((score / currentQuestions.length) * 100),
      timeSpent,
      category: currentCategory,
      correctAnswers: score,
      incorrectAnswers: currentQuestions.length - score
    };
    
    setQuizResult(result);
    setGameState('results');
  };

  const handlePlayAgain = () => {
    // Restart with same category
    const lastCategory = currentCategory.toLowerCase().replace(' ', '-');
    if (lastCategory === 'mixed categories') {
      handleStartQuiz('random');
    } else {
      handleStartQuiz(lastCategory);
    }
  };

  const handleGoHome = () => {
    setGameState('welcome');
    setCurrentQuestions([]);
    setCurrentCategory('');
    setQuizResult(null);
  };

  const handleQuitQuiz = () => {
    setGameState('welcome');
  };

  return (
    <div className="min-h-screen">
      {gameState === 'welcome' && (
        <QuizWelcome onStartQuiz={handleStartQuiz} />
      )}
      
      {gameState === 'playing' && (
        <QuizGame
          questions={currentQuestions}
          category={currentCategory}
          onQuizComplete={handleQuizComplete}
          onQuit={handleQuitQuiz}
        />
      )}
      
      {gameState === 'results' && quizResult && (
        <QuizResults
          result={quizResult}
          onPlayAgain={handlePlayAgain}
          onGoHome={handleGoHome}
        />
      )}
    </div>
  );
}