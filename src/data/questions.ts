import { Question } from '@/types/quiz';

export const questionBank: Question[] = [
  // Science Questions
  {
    id: 'sci-1',
    type: 'single-choice',
    category: 'Science',
    difficulty: 'easy',
    question: 'What is the chemical symbol for water?',
    options: ['H2O', 'CO2', 'NaCl', 'O2'],
    correctAnswer: 'H2O',
    explanation: 'Water is composed of two hydrogen atoms and one oxygen atom, hence H2O.',
    timeLimit: 30
  },
  {
    id: 'sci-2',
    type: 'single-choice',
    category: 'Science',
    difficulty: 'medium',
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Mercury'],
    correctAnswer: 'Mars',
    explanation: 'Mars appears red due to iron oxide (rust) on its surface.',
    timeLimit: 30
  },
  {
    id: 'sci-3',
    type: 'true-false',
    category: 'Science',
    difficulty: 'easy',
    question: 'The speed of light is faster than the speed of sound.',
    options: ['True', 'False'],
    correctAnswer: 'True',
    explanation: 'Light travels at approximately 300,000 km/s while sound travels at about 343 m/s.',
    timeLimit: 20
  },
  
  // History Questions
  {
    id: 'hist-1',
    type: 'single-choice',
    category: 'History',
    difficulty: 'medium',
    question: 'In which year did World War II end?',
    options: ['1944', '1945', '1946', '1943'],
    correctAnswer: '1945',
    explanation: 'World War II officially ended on September 2, 1945.',
    timeLimit: 30
  },
  {
    id: 'hist-2',
    type: 'single-choice',
    category: 'History',
    difficulty: 'hard',
    question: 'Who was the first President of the United States?',
    options: ['John Adams', 'Thomas Jefferson', 'George Washington', 'Benjamin Franklin'],
    correctAnswer: 'George Washington',
    explanation: 'George Washington served as the first President from 1789 to 1797.',
    timeLimit: 25
  },
  
  // Math Questions
  {
    id: 'math-1',
    type: 'single-choice',
    category: 'Math',
    difficulty: 'easy',
    question: 'What is 7 × 8?',
    options: ['54', '56', '64', '48'],
    correctAnswer: '56',
    explanation: '7 multiplied by 8 equals 56.',
    timeLimit: 20
  },
  {
    id: 'math-2',
    type: 'single-choice',
    category: 'Math',
    difficulty: 'medium',
    question: 'What is the square root of 144?',
    options: ['12', '14', '16', '10'],
    correctAnswer: '12',
    explanation: '12 × 12 = 144, so the square root of 144 is 12.',
    timeLimit: 25
  },
  
  // Technology Questions
  {
    id: 'tech-1',
    type: 'single-choice',
    category: 'Technology',
    difficulty: 'easy',
    question: 'What does "WWW" stand for?',
    options: ['World Wide Web', 'World Wide Wire', 'Web Wide World', 'Wide World Web'],
    correctAnswer: 'World Wide Web',
    explanation: 'WWW stands for World Wide Web, the information system on the Internet.',
    timeLimit: 25
  },
  {
    id: 'tech-2',
    type: 'single-choice',
    category: 'Technology',
    difficulty: 'medium',
    question: 'Which programming language is known as the "language of the web"?',
    options: ['Python', 'Java', 'JavaScript', 'C++'],
    correctAnswer: 'JavaScript',
    explanation: 'JavaScript is primarily used for web development and runs in web browsers.',
    timeLimit: 30
  },
  
  // General Knowledge
  {
    id: 'gk-1',
    type: 'single-choice',
    category: 'General Knowledge',
    difficulty: 'easy',
    question: 'What is the largest ocean on Earth?',
    options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
    correctAnswer: 'Pacific Ocean',
    explanation: 'The Pacific Ocean covers about 46% of the Earth\'s water surface.',
    timeLimit: 30
  },
  {
    id: 'gk-2',
    type: 'true-false',
    category: 'General Knowledge',
    difficulty: 'easy',
    question: 'The Great Wall of China is visible from space.',
    options: ['True', 'False'],
    correctAnswer: 'False',
    explanation: 'This is a common myth. The Great Wall is not visible from space with the naked eye.',
    timeLimit: 25
  }
];

export const categories = [
  { id: 'science', name: 'Science', icon: '🧪', color: 'bg-gradient-primary' },
  { id: 'history', name: 'History', icon: '📚', color: 'bg-gradient-secondary' },
  { id: 'math', name: 'Math', icon: '🔢', color: 'bg-gradient-success' },
  { id: 'technology', name: 'Technology', icon: '💻', color: 'bg-gradient-error' },
  { id: 'general-knowledge', name: 'General Knowledge', icon: '🌍', color: 'bg-gradient-background' }
];

export function getQuestionsByCategory(category: string, limit: number = 5): Question[] {
  const categoryQuestions = questionBank.filter(q => 
    q.category.toLowerCase().replace(' ', '-') === category.toLowerCase()
  );
  
  // Shuffle and return limited number of questions
  const shuffled = [...categoryQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, limit);
}