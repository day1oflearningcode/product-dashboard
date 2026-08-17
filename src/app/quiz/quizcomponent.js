"use client";

import { useState } from "react";
import { questions } from "./questions";

export default function QuizComponent() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Програмчлалын асуулт хариулт</h2>

      <div className="mb-6 p-4 border rounded-lg shadow-sm bg-white">
        <h3 className="font-semibold text-lg mb-3">
          {currentIndex + 1}. {currentQuestion.question}
        </h3>

        <ul className="space-y-2 mb-4">
          {currentQuestion.answers.map((answer, ansIndex) => (
            <li
              key={ansIndex}
              className="p-2 border rounded hover:bg-gray-100 cursor-pointer transition-colors"
            >
              {answer}
            </li>
          ))}
        </ul>

        <button
         onClick={handleNext}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400"
          disabled={currentIndex >= questions.length - 1}
        >
          {currentIndex < questions.length - 1 ? "NEXT" : "Finished"}
        </button>
      </div>
    </div>
  );
}