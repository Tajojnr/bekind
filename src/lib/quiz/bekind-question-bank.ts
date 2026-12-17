// src/lib/quiz/bekind-question-bank.ts

export interface QuizQuestion {
  id: number;
  category: "Alphabet & Sounds" | "Vocabulary" | "Grammar & Sentences" | "Conversation";
  question: string;
  hint?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const BEKIND_PLACEMENT_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    category: "Alphabet & Sounds",
    question: "Which of the following groups contains ONLY English vowel letters?",
    options: ["B, C, D, F, G", "A, E, I, O, U", "M, N, P, Q, R", "W, X, Y, Z, A"],
    correctIndex: 1,
    explanation: "English has 5 primary vowel letters: A, E, I, O, and U. All other 21 letters are consonants.",
  },
  {
    id: 2,
    category: "Alphabet & Sounds",
    question: "What is the small (lowercase) letter for capital 'G'?",
    options: ["q", "d", "g", "b"],
    correctIndex: 2,
    explanation: "'g' is the lowercase form of capital 'G'.",
  },
  {
    id: 3,
    category: "Alphabet & Sounds",
    question: "When blending the sounds /c/ + /a/ + /t/, what word do you get?",
    options: ["Cot", "Cut", "Cat", "Cap"],
    correctIndex: 2,
    explanation: "/c/ (k) + /a/ (æ) + /t/ = CAT.",
  },
  {
    id: 4,
    category: "Vocabulary",
    question: "Which word correctly fills in the blank? 'This is ___ apple on the table.'",
    options: ["a", "an", "the two", "one of"],
    correctIndex: 1,
    explanation: "We use 'an' before words that start with a vowel sound (e.g., an apple, an egg, an orange).",
  },
  {
    id: 5,
    category: "Vocabulary",
    question: "What is the female parent called in English?",
    options: ["Brother", "Uncle", "Mother", "Father"],
    correctIndex: 2,
    explanation: "'Mother' is the female parent; 'Father' is the male parent.",
  },
  {
    id: 6,
    category: "Grammar & Sentences",
    question: "Which sentence has the correct word order and capitalization?",
    options: [
      "am I student a.",
      "I am a student.",
      "student a am I.",
      "i am Student A.",
    ],
    correctIndex: 1,
    explanation: "English simple sentences follow Subject (I) + Verb (am) + Object/Complement (a student). Always capitalize 'I'.",
  },
  {
    id: 7,
    category: "Grammar & Sentences",
    question: "Choose the correct pronoun: '___ is reading a book.' (referring to a boy)",
    options: ["She", "He", "They", "We"],
    correctIndex: 1,
    explanation: "'He' is the singular pronoun used for a boy or man.",
  },
  {
    id: 8,
    category: "Conversation",
    question: "If someone greets you with: 'Good morning! How are you?', what is the most polite response?",
    options: [
      "No, I don't want.",
      "I am fine, thank you. And you?",
      "My name is John.",
      "Goodbye!",
    ],
    correctIndex: 1,
    explanation: "'I am fine, thank you. And you?' is the standard polite reply to 'How are you?'.",
  },
  {
    id: 9,
    category: "Conversation",
    question: "How do you politely ask for water?",
    options: [
      "Give me water now.",
      "Water is here.",
      "Please, may I have some water?",
      "I want to drink.",
    ],
    correctIndex: 2,
    explanation: "Adding 'Please' and using 'May I have...' creates a respectful, polite request.",
  },
  {
    id: 10,
    category: "Conversation",
    question: "When meeting someone for the first time, what is the best introductory phrase?",
    options: [
      "Nice to meet you.",
      "See you tomorrow.",
      "Excuse me, bye.",
      "What do you want?",
    ],
    correctIndex: 0,
    explanation: "'Nice to meet you' is the standard polite phrase after exchanging names.",
  },
];