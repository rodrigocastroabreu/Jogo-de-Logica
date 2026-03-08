import { useState, useEffect } from 'react';
import { Brain, Trophy, RefreshCw, CheckCircle, XCircle } from 'lucide-react';

interface Challenge {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const challenges: Challenge[] = [
  {
    question: "Complete a sequência: 2, 4, 6, 8, ?",
    options: ["9", "10", "12", "14"],
    correctAnswer: "10",
    explanation: "Sequência de números pares: +2 a cada passo"
  },
  {
    question: "Qual número vem a seguir? 1, 1, 2, 3, 5, 8, ?",
    options: ["11", "13", "15", "16"],
    correctAnswer: "13",
    explanation: "Sequência de Fibonacci: cada número é a soma dos dois anteriores"
  },
  {
    question: "Complete: 10, 20, 30, 40, ?",
    options: ["45", "50", "55", "60"],
    correctAnswer: "50",
    explanation: "Múltiplos de 10"
  },
  {
    question: "Qual padrão segue? A, C, E, G, ?",
    options: ["H", "I", "J", "K"],
    correctAnswer: "I",
    explanation: "Letras pulando uma posição no alfabeto"
  },
  {
    question: "Complete a sequência: 100, 90, 80, 70, ?",
    options: ["60", "65", "55", "50"],
    correctAnswer: "60",
    explanation: "Sequência decrescente: -10 a cada passo"
  },
  {
    question: "Qual o próximo número? 3, 6, 9, 12, ?",
    options: ["13", "14", "15", "16"],
    correctAnswer: "15",
    explanation: "Múltiplos de 3"
  },
  {
    question: "Complete: 1, 4, 9, 16, 25, ?",
    options: ["30", "32", "36", "40"],
    correctAnswer: "36",
    explanation: "Quadrados perfeitos: 1², 2², 3², 4², 5², 6²"
  },
  {
    question: "Qual número falta? 5, 10, 15, 20, ?",
    options: ["22", "24", "25", "30"],
    correctAnswer: "25",
    explanation: "Múltiplos de 5"
  }
];

function App() {
  const [currentChallenge, setCurrentChallenge] = useState<Challenge | null>(null);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [usedChallenges, setUsedChallenges] = useState<Set<number>>(new Set());

  useEffect(() => {
    loadNewChallenge();
  }, []);

  const loadNewChallenge = () => {
    setSelectedAnswer(null);
    setShowFeedback(false);

    let availableIndexes = challenges
      .map((_, index) => index)
      .filter(index => !usedChallenges.has(index));

    if (availableIndexes.length === 0) {
      setUsedChallenges(new Set());
      availableIndexes = challenges.map((_, index) => index);
    }

    const randomIndex = availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
    setCurrentChallenge(challenges[randomIndex]);
    setUsedChallenges(prev => new Set([...prev, randomIndex]));
  };

  const handleAnswer = (answer: string) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    const correct = answer === currentChallenge?.correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      setScore(prev => prev + 1);
      setTimeout(() => {
        loadNewChallenge();
      }, 2000);
    }
  };

  const handleNewChallenge = () => {
    loadNewChallenge();
  };

  if (!currentChallenge) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-800">
              Jogo de Lógica
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Treine seu raciocínio lógico resolvendo desafios e puzzles que estimulam o pensamento computacional
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2 bg-indigo-100 px-4 py-2 rounded-full">
              <Trophy className="w-5 h-5 text-indigo-600" />
              <span className="font-bold text-indigo-600">
                Pontos: {score}
              </span>
            </div>

            <button
              onClick={handleNewChallenge}
              className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-full transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="font-medium">Novo Desafio</span>
            </button>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
              {currentChallenge.question}
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {currentChallenge.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={showFeedback}
                  className={`
                    p-6 text-xl font-semibold rounded-xl border-2 transition-all transform hover:scale-105
                    ${selectedAnswer === option
                      ? showFeedback && isCorrect
                        ? 'bg-green-100 border-green-500 text-green-700'
                        : showFeedback && !isCorrect
                        ? 'bg-red-100 border-red-500 text-red-700'
                        : 'bg-indigo-100 border-indigo-500 text-indigo-700'
                      : selectedAnswer && showFeedback && option === currentChallenge.correctAnswer
                      ? 'bg-green-100 border-green-500 text-green-700'
                      : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-indigo-50 hover:border-indigo-300'
                    }
                    ${showFeedback ? 'cursor-not-allowed' : 'cursor-pointer'}
                  `}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {showFeedback && (
            <div
              className={`
                p-6 rounded-xl border-2 animate-fadeIn
                ${isCorrect
                  ? 'bg-green-50 border-green-300'
                  : 'bg-red-50 border-red-300'
                }
              `}
            >
              <div className="flex items-center gap-3 mb-3">
                {isCorrect ? (
                  <>
                    <CheckCircle className="w-6 h-6 text-green-600" />
                    <span className="text-xl font-bold text-green-700">
                      Parabéns! Você acertou! 🎉
                    </span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-6 h-6 text-red-600" />
                    <span className="text-xl font-bold text-red-700">
                      Ops! Resposta incorreta
                    </span>
                  </>
                )}
              </div>
              <p className="text-gray-700 leading-relaxed">
                <strong>Explicação:</strong> {currentChallenge.explanation}
              </p>
              {!isCorrect && (
                <p className="mt-2 text-gray-600">
                  Resposta correta: <strong>{currentChallenge.correctAnswer}</strong>
                </p>
              )}
            </div>
          )}
        </div>

        <div className="bg-white/80 backdrop-blur rounded-xl p-6 text-center">
          <h3 className="font-semibold text-gray-700 mb-2">
            Como jogar
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Analise a sequência lógica apresentada e escolha a resposta correta entre as opções.
            Cada acerto vale 1 ponto. Clique em "Novo Desafio" para mudar a questão a qualquer momento.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
