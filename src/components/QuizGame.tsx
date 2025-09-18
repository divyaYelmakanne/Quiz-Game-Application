import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { Question, QuizState } from '@/types/quiz';
import { Clock, Target, Trophy } from 'lucide-react';

interface QuizGameProps {
  questions: Question[];
  category: string;
  onQuizComplete: (score: number, timeSpent: number) => void;
  onQuit: () => void;
}

export function QuizGame({ questions, category, onQuizComplete, onQuit }: QuizGameProps) {
  const [quizState, setQuizState] = useState<QuizState>({
    questions,
    currentQuestionIndex: 0,
    selectedAnswers: {},
    score: 0,
    timeRemaining: questions[0]?.timeLimit || 30,
    isActive: true,
    isCompleted: false,
    category
  });

  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [startTime] = useState(Date.now());

  const currentQuestion = questions[quizState.currentQuestionIndex];
  const progress = ((quizState.currentQuestionIndex + 1) / questions.length) * 100;

  // Timer effect
  useEffect(() => {
    if (!quizState.isActive || showFeedback) return;

    const timer = setInterval(() => {
      setQuizState(prev => {
        if (prev.timeRemaining <= 1) {
          // Time's up - auto submit
          handleAnswerSubmit();
          return prev;
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizState.isActive, showFeedback, quizState.currentQuestionIndex]);

  const handleAnswerSelect = (answer: string) => {
    if (showFeedback) return;
    setSelectedAnswer(answer);
  };

  const handleAnswerSubmit = () => {
    if (showFeedback) return;

    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
    
    setQuizState(prev => ({
      ...prev,
      selectedAnswers: {
        ...prev.selectedAnswers,
        [currentQuestion.id]: selectedAnswer
      },
      score: isCorrect ? prev.score + 1 : prev.score
    }));

    setShowFeedback(true);

    // Auto advance after showing feedback
    setTimeout(() => {
      handleNextQuestion();
    }, 2000);
  };

  const handleNextQuestion = () => {
    const nextIndex = quizState.currentQuestionIndex + 1;
    
    if (nextIndex >= questions.length) {
      // Quiz completed
      const timeSpent = Math.floor((Date.now() - startTime) / 1000);
      onQuizComplete(quizState.score, timeSpent);
      return;
    }

    setQuizState(prev => ({
      ...prev,
      currentQuestionIndex: nextIndex,
      timeRemaining: questions[nextIndex].timeLimit || 30
    }));
    
    setSelectedAnswer('');
    setShowFeedback(false);
  };

  const getAnswerVariant = (option: string) => {
    if (!showFeedback) {
      return selectedAnswer === option ? 'default' : 'answer';
    }
    
    if (option === currentQuestion.correctAnswer) {
      return 'answer-correct';
    }
    
    if (selectedAnswer === option && option !== currentQuestion.correctAnswer) {
      return 'answer-incorrect';
    }
    
    return 'answer';
  };

  const getTimerColor = () => {
    if (quizState.timeRemaining > 15) return 'text-success';
    if (quizState.timeRemaining > 5) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="min-h-screen bg-gradient-background p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-foreground capitalize">{category} Quiz</h2>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Target className="w-4 h-4" />
              <span>{quizState.currentQuestionIndex + 1} / {questions.length}</span>
            </div>
          </div>
          <Button variant="outline" onClick={onQuit}>
            Quit Quiz
          </Button>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-semibold">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Question Card */}
        <Card className="p-8 bg-card shadow-quiz-card">
          <div className="space-y-6">
            {/* Timer and Score */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Clock className={`w-5 h-5 ${getTimerColor()}`} />
                <span className={`text-lg font-bold ${getTimerColor()}`}>
                  {quizState.timeRemaining}s
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-primary" />
                <span className="text-lg font-bold text-primary">{quizState.score}</span>
              </div>
            </div>

            {/* Question */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-foreground leading-relaxed">
                {currentQuestion.question}
              </h3>
              
              {currentQuestion.type === 'single-choice' && (
                <div className="grid gap-3">
                  {currentQuestion.options?.map((option, index) => (
                    <Button
                      key={index}
                      variant={getAnswerVariant(option)}
                      size="lg"
                      onClick={() => handleAnswerSelect(option)}
                      disabled={showFeedback}
                      className="h-auto p-4 text-base"
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center">
                          {String.fromCharCode(65 + index)}
                        </span>
                        {option}
                      </span>
                    </Button>
                  ))}
                </div>
              )}

              {currentQuestion.type === 'true-false' && (
                <div className="grid grid-cols-2 gap-4">
                  {currentQuestion.options?.map((option) => (
                    <Button
                      key={option}
                      variant={getAnswerVariant(option)}
                      size="lg"
                      onClick={() => handleAnswerSelect(option)}
                      disabled={showFeedback}
                      className="h-auto p-6 text-lg"
                    >
                      {option}
                    </Button>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            {selectedAnswer && !showFeedback && (
              <div className="flex justify-center pt-4">
                <Button
                  variant="quiz"
                  size="lg"
                  onClick={handleAnswerSubmit}
                  className="px-8"
                >
                  Submit Answer
                </Button>
              </div>
            )}

            {/* Feedback */}
            {showFeedback && (
              <div className="space-y-4 p-4 rounded-lg bg-muted/50 border-l-4 border-l-primary">
                <div className="flex items-center gap-2">
                  {selectedAnswer === currentQuestion.correctAnswer ? (
                    <>
                      <span className="text-2xl">✅</span>
                      <span className="text-success font-semibold">Correct!</span>
                    </>
                  ) : (
                    <>
                      <span className="text-2xl">❌</span>
                      <span className="text-error font-semibold">Incorrect</span>
                      <span className="text-muted-foreground">
                        - Correct answer: {currentQuestion.correctAnswer}
                      </span>
                    </>
                  )}
                </div>
                {currentQuestion.explanation && (
                  <p className="text-muted-foreground text-sm">
                    {currentQuestion.explanation}
                  </p>
                )}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}