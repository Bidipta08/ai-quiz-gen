"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const questions = [
  { question: "What is the capital of France?", answer: "Paris" },
  { question: "Who developed the theory of relativity?", answer: "Albert Einstein" },
  { question: "What is the largest mammal?", answer: "Blue Whale" },
  { question: "What is the boiling point of water?", answer: "100°C" },
  { question: "Which planet is known as the Red Planet?", answer: "Mars" },
  { question: "Who painted the Mona Lisa?", answer: "Leonardo da Vinci" },
  { question: "What is the fastest land animal?", answer: "Cheetah" },
  { question: "What is the currency of Japan?", answer: "Yen" },
  { question: "Which gas do plants absorb for photosynthesis?", answer: "Carbon Dioxide" },
  { question: "In which year did India get Independence?", answer: "1947" },
  { question: "Who is known as the Father of Computers?", answer: "Charles Babbage" },
  { question: "Which element has the chemical symbol 'O'?", answer: "Oxygen" },
  { question: "What is the hardest natural substance?", answer: "Diamond" },
  { question: "Which ocean is the largest?", answer: "Pacific Ocean" },
  { question: "What is the national flower of India?", answer: "Lotus" },
];

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const handleCorrect = () => {
    confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    setShowAnswer(true);
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300 p-6">
      {/* Header */}
      <motion.h1
        className="text-5xl font-extrabold text-pink-700 mb-6 flex items-center gap-2 drop-shadow-lg"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        💖 Quiz Game
      </motion.h1>

      {/* Card */}
      <motion.div
        key={current}
        className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 w-full max-w-2xl text-center border border-pink-200"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Progress bar */}
        <div className="w-full bg-pink-200 rounded-full h-3 mb-6">
          <div
            className="bg-pink-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <h2 className="text-lg text-pink-700 font-semibold mb-3">
          Question {current + 1} of {questions.length}
        </h2>

        <h3 className="text-2xl font-bold text-gray-900 mb-6 flex justify-center gap-2">
          {questions[current].question} <span>❓</span>
        </h3>

        <AnimatePresence>
          {showAnswer && (
            <motion.p
              className="text-lg font-medium text-green-700 bg-green-100 px-5 py-3 rounded-xl inline-block mb-4 shadow-sm"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              ✅ {questions[current].answer}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="flex flex-col gap-3">
          <button
            onClick={handleCorrect}
            className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white rounded-xl font-semibold transition shadow-md"
          >
            🎯 I guessed it right!
          </button>
          <button
            onClick={() => setShowAnswer(!showAnswer)}
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-xl font-semibold transition shadow-md"
          >
            Show Answer
          </button>
          <button
            onClick={() => {
              setCurrent((prev) => (prev + 1) % questions.length);
              setShowAnswer(false);
            }}
            className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition shadow-md"
          >
            Next ➡️
          </button>
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="mt-6 text-sm text-pink-700 opacity-80">
        Made with 💖 by Your Quiz App
      </footer>
    </div>
  );
}
