export type Answer = {
  content: string;
  isCorrect: boolean;
};

export type Task = {
  question: string;
  answers: Answer[];
  /** Seconds allowed for this question. */
  duration: number;
};

export type TestSummary = {
  id: string;
  name: string;
  description: string;
  numberOfTasks: number;
  tasks: Task[];
};

export const TESTS: TestSummary[] = [
  {
    id: "js-basics",
    name: "Podstawy JavaScript",
    description: "Sprawdź swoją wiedzę z podstaw języka JavaScript.",
    numberOfTasks: 3,
    tasks: [
      {
        question: "Które słowo kluczowe służy do deklaracji stałej w JS?",
        duration: 15,
        answers: [
          { content: "var", isCorrect: false },
          { content: "let", isCorrect: false },
          { content: "const", isCorrect: true },
          { content: "static", isCorrect: false },
        ],
      },
      {
        question: "Jaki jest wynik wyrażenia typeof null?",
        duration: 20,
        answers: [
          { content: '"null"', isCorrect: false },
          { content: '"object"', isCorrect: true },
          { content: '"undefined"', isCorrect: false },
          { content: '"number"', isCorrect: false },
        ],
      },
      {
        question: "Która metoda tablicy tworzy nową tablicę z wynikami funkcji?",
        duration: 15,
        answers: [
          { content: "forEach()", isCorrect: false },
          { content: "filter()", isCorrect: false },
          { content: "map()", isCorrect: true },
          { content: "reduce()", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: "react-native",
    name: "React Native",
    description: "Pytania o komponenty, hooki i nawigację w React Native.",
    numberOfTasks: 3,
    tasks: [
      {
        question: "Który komponent służy do wyświetlania tekstu w React Native?",
        duration: 15,
        answers: [
          { content: "<p>", isCorrect: false },
          { content: "<Text>", isCorrect: true },
          { content: "<Label>", isCorrect: false },
          { content: "<span>", isCorrect: false },
        ],
      },
      {
        question: "Który hook służy do obsługi efektów ubocznych i timerów?",
        duration: 15,
        answers: [
          { content: "useState", isCorrect: false },
          { content: "useMemo", isCorrect: false },
          { content: "useEffect", isCorrect: true },
          { content: "useRef", isCorrect: false },
        ],
      },
      {
        question: "Który komponent obsługuje kliknięcia w nowoczesnym RN?",
        duration: 15,
        answers: [
          { content: "Pressable", isCorrect: true },
          { content: "Div", isCorrect: false },
          { content: "ClickArea", isCorrect: false },
          { content: "Anchor", isCorrect: false },
        ],
      },
    ],
  },
  {
    id: "history-pl",
    name: "Historia Polski",
    description: "Krótki test z najważniejszych dat w historii Polski.",
    numberOfTasks: 3,
    tasks: [
      {
        question: "W którym roku odbył się chrzest Polski?",
        duration: 15,
        answers: [
          { content: "966", isCorrect: true },
          { content: "1000", isCorrect: false },
          { content: "1025", isCorrect: false },
          { content: "1410", isCorrect: false },
        ],
      },
      {
        question: "W którym roku miała miejsce bitwa pod Grunwaldem?",
        duration: 15,
        answers: [
          { content: "1385", isCorrect: false },
          { content: "1410", isCorrect: true },
          { content: "1569", isCorrect: false },
          { content: "1683", isCorrect: false },
        ],
      },
      {
        question: "W którym roku uchwalono Konstytucję 3 maja?",
        duration: 15,
        answers: [
          { content: "1772", isCorrect: false },
          { content: "1791", isCorrect: true },
          { content: "1795", isCorrect: false },
          { content: "1807", isCorrect: false },
        ],
      },
    ],
  },
];

export function findTest(testId: string): TestSummary | undefined {
  return TESTS.find((test) => test.id === testId);
}
