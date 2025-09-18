import { Button } from '@/components/ui/button';
import { categories } from '@/data/questions';

interface QuizWelcomeProps {
  onStartQuiz: (category: string) => void;
}

export function QuizWelcome({ onStartQuiz }: QuizWelcomeProps) {
  return (
    <div className="min-h-screen bg-gradient-background flex items-center justify-center p-4">
      <div className="max-w-4xl w-full text-center space-y-8">
        {/* Hero Section */}
        <div className="space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent animate-quiz-bounce">
            🧠 Quiz Master
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Test your knowledge across different categories and challenge yourself 
            with our interactive quiz game!
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <div className="bg-card p-6 rounded-2xl shadow-answer-card">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-semibold mb-1">Fast & Fun</h3>
            <p className="text-sm text-muted-foreground">Quick questions with instant feedback</p>
          </div>
          <div className="bg-card p-6 rounded-2xl shadow-answer-card">
            <div className="text-3xl mb-2">🎯</div>
            <h3 className="font-semibold mb-1">Multiple Categories</h3>
            <p className="text-sm text-muted-foreground">Science, Math, History & more</p>
          </div>
          <div className="bg-card p-6 rounded-2xl shadow-answer-card">
            <div className="text-3xl mb-2">🏆</div>
            <h3 className="font-semibold mb-1">Track Progress</h3>
            <p className="text-sm text-muted-foreground">See your scores and improve</p>
          </div>
        </div>

        {/* Category Selection */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-foreground">Choose Your Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="category"
                size="lg"
                onClick={() => onStartQuiz(category.id)}
                className="h-24"
              >
                <span className="text-3xl">{category.icon}</span>
                <span className="font-semibold text-sm">{category.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Start Random Quiz */}
        <div className="pt-4">
          <Button
            variant="quiz"
            size="lg"
            onClick={() => onStartQuiz('random')}
            className="text-lg px-8 py-4 h-auto"
          >
            🎲 Start Random Quiz
          </Button>
        </div>
      </div>
    </div>
  );
}