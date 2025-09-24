# QuizQuest Pro

Take a look at Live Website : https://quiz-game-application-brown.vercel.app/

A modern, interactive quiz application built with React and TypeScript. Test your knowledge across various topics with an engaging user interface.

## Features

- **Interactive Quiz Experience**: Start with a welcome screen, answer questions, and view your results
- **Responsive Design**: Optimized for desktop and mobile devices
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **TypeScript**: Type-safe development for better code quality
- **Fast Development**: Powered by Vite for quick builds and hot reloading

## Technologies Used

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Package Manager**: npm / bun

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd quizquest-pro-main
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   bun install
   ```

3. Start the development server:
   ```bash
   npm run dev
   # or
   bun run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

1. Launch the application
2. Click "Start Quiz" on the welcome screen
3. Answer the questions by selecting your choices
4. View your results at the end of the quiz

## Project Structure

```
src/
├── components/
│   ├── QuizApp.tsx          # Main quiz application component
│   ├── QuizWelcome.tsx      # Welcome screen
│   ├── QuizGame.tsx         # Quiz gameplay component
│   ├── QuizResults.tsx      # Results display
│   └── ui/                  # Reusable UI components
├── data/
│   └── questions.ts         # Quiz questions data
├── hooks/                   # Custom React hooks
├── lib/
│   └── utils.ts             # Utility functions
├── pages/                   # Page components
└── types/                   # TypeScript type definitions
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
