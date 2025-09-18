import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { QuizResult } from '@/types/quiz';
import { Trophy, Clock, Target, RotateCcw, Home, Share2 } from 'lucide-react';

interface QuizResultsProps {
  result: QuizResult;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export function QuizResults({ result, onPlayAgain, onGoHome }: QuizResultsProps) {
  const getScoreMessage = () => {
    if (result.percentage >= 90) return { message: "Outstanding! 🏆", color: "text-success" };
    if (result.percentage >= 70) return { message: "Great Job! 🎉", color: "text-primary" };
    if (result.percentage >= 50) return { message: "Good Effort! 👍", color: "text-warning" };
    return { message: "Keep Practicing! 💪", color: "text-error" };
  };

  const scoreMessage = getScoreMessage();

  const handleShare = () => {
    const shareText = `I just scored ${result.score}/${result.totalQuestions} (${result.percentage}%) on the ${result.category} quiz! 🧠✨`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Quiz Master Results',
        text: shareText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(shareText);
      // You could add a toast notification here
    }
  };

  return (
    <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
      <div className="max-w-2xl w-full space-y-8">
        {/* Celebration Animation */}
        <div className="text-center animate-quiz-celebration">
          <div className="text-8xl mb-4">
            {result.percentage >= 90 ? '🏆' : 
             result.percentage >= 70 ? '🎉' : 
             result.percentage >= 50 ? '👍' : '💪'}
          </div>
          <h1 className={`text-4xl font-bold mb-2 ${scoreMessage.color}`}>
            {scoreMessage.message}
          </h1>
          <p className="text-xl text-muted-foreground capitalize">
            {result.category} Quiz Complete
          </p>
        </div>

        {/* Results Card */}
        <Card className="p-8 bg-card shadow-floating">
          <div className="space-y-6">
            {/* Main Score */}
            <div className="text-center space-y-2">
              <div className="text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                {result.score}/{result.totalQuestions}
              </div>
              <div className="text-2xl font-semibold text-muted-foreground">
                {result.percentage}% Score
              </div>
            </div>

            {/* Detailed Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-success-light p-4 rounded-lg text-center">
                <Target className="w-6 h-6 mx-auto mb-2 text-success" />
                <div className="text-2xl font-bold text-success">{result.correctAnswers}</div>
                <div className="text-sm text-success">Correct</div>
              </div>
              
              <div className="bg-error-light p-4 rounded-lg text-center">
                <div className="w-6 h-6 mx-auto mb-2 text-error">❌</div>
                <div className="text-2xl font-bold text-error">{result.incorrectAnswers}</div>
                <div className="text-sm text-error">Incorrect</div>
              </div>
              
              <div className="bg-warning-light p-4 rounded-lg text-center">
                <Clock className="w-6 h-6 mx-auto mb-2 text-warning" />
                <div className="text-2xl font-bold text-warning">{result.timeSpent}s</div>
                <div className="text-sm text-warning">Time Spent</div>
              </div>
            </div>

            {/* Performance Feedback */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Performance Analysis</h3>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Accuracy Rate:</span>
                  <span className="font-semibold">{result.percentage}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Average Time per Question:</span>
                  <span className="font-semibold">{Math.round(result.timeSpent / result.totalQuestions)}s</span>
                </div>
                <div className="flex justify-between">
                  <span>Questions Attempted:</span>
                  <span className="font-semibold">{result.totalQuestions}</span>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            variant="quiz"
            size="lg"
            onClick={onPlayAgain}
            className="flex-1 sm:flex-none"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Play Again
          </Button>
          
          <Button
            variant="secondary"
            size="lg"
            onClick={handleShare}
            className="flex-1 sm:flex-none"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share Results
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            onClick={onGoHome}
            className="flex-1 sm:flex-none"
          >
            <Home className="w-4 h-4 mr-2" />
            Home
          </Button>
        </div>

        {/* Motivational Message */}
        <div className="text-center text-muted-foreground">
          {result.percentage >= 90 ? 
            "You're a quiz master! Try other categories to test your knowledge further." :
            "Keep practicing to improve your score. Every attempt makes you smarter!"
          }
        </div>
      </div>
    </div>
  );
}