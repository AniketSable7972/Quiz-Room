// quiz-room.jsx
"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Clock, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import { generateQuestions } from "@/app/actions/generate-questions";

export default function QuizRoom({ quizData, onBack }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(quizData.timePerQuestion);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);

  useEffect(() => {
    async function fetchQuestions() {
      setLoading(true);
      setError(null);

      console.log("[v0] Generating AI questions with data:", quizData);

      const result = await generateQuestions({
        topic: quizData.topic,
        description: quizData.description,
        supportingMaterial: quizData.supportingMaterial,
        numQuestions: quizData.numQuestions,
        difficulty: quizData.difficulty,
        questionTypes: quizData.questionTypes,
      });

      if (result.success && result.questions) {
        const questionsWithIds = result.questions.map((q, index) => ({
          ...q,
          id: index + 1,
        }));
        console.log("[v0] Generated questions:", questionsWithIds);
        setQuestions(questionsWithIds);
        setAnsweredQuestions(new Array(questionsWithIds.length).fill(false));
      } else {
        setError(result.error || "Failed to generate questions");
      }

      setLoading(false);
    }

    fetchQuestions();
  }, [quizData]);

  // Timer countdown
  useEffect(() => {
    if (showResult || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleNextQuestion();
          return quizData.timePerQuestion;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestionIndex, showResult, questions]);

  const handleAnswerSelect = (index) => {
    if (selectedAnswer === null) {
      setSelectedAnswer(index);
      const newAnsweredQuestions = [...answeredQuestions];
      newAnsweredQuestions[currentQuestionIndex] = true;
      setAnsweredQuestions(newAnsweredQuestions);

      if (index === questions[currentQuestionIndex].correctAnswer) {
        setScore(score + 1);
      }
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setTimeLeft(quizData.timePerQuestion);
    } else {
      setShowResult(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#e8f5e9] flex items-center justify-center">
        <Card className="p-8 bg-white text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#66bb6a] mx-auto mb-4" />
          <p className="text-lg font-medium text-gray-900">
            Analyzing your content...
          </p>
          <p className="text-sm text-gray-600 mt-2">
            AI is generating personalized quiz questions
          </p>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#e8f5e9] flex items-center justify-center p-6">
        <Card className="p-8 bg-white text-center max-w-md">
          <XCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-lg font-medium text-gray-900 mb-2">
            Failed to Generate Quiz
          </p>
          <p className="text-sm text-gray-600 mb-6">{error}</p>
          <Button
            onClick={onBack}
            className="bg-[#66bb6a] hover:bg-[#57a85b] text-white"
          >
            Back to Setup
          </Button>
        </Card>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#e8f5e9] flex items-center justify-center">
        <Card className="p-8 bg-white">
          <p className="text-lg">No questions generated. Please try again.</p>
        </Card>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="min-h-screen bg-[#e8f5e9] p-6">
        <div className="mx-auto max-w-3xl">
          <button
            onClick={onBack}
            className="mb-8 flex items-center gap-2 text-gray-800 hover:text-gray-600 transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="text-lg font-medium">Back to Setup</span>
          </button>

          <Card className="p-8 bg-white text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Quiz Complete!
            </h1>
            <div className="mb-8">
              <div className="text-6xl font-bold text-[#66bb6a] mb-2">
                {percentage}%
              </div>
              <p className="text-xl text-gray-600">
                You scored {score} out of {questions.length}
              </p>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Topic:</span>
                <span className="font-semibold text-gray-900">
                  {quizData.topic}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Total Questions:</span>
                <span className="font-semibold text-gray-900">
                  {questions.length}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Correct Answers:</span>
                <span className="font-semibold text-green-600">{score}</span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Incorrect Answers:</span>
                <span className="font-semibold text-red-600">
                  {questions.length - score}
                </span>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={onBack}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white py-6"
              >
                Create New Quiz
              </Button>
              <Button
                onClick={() => window.location.reload()}
                className="flex-1 bg-[#66bb6a] hover:bg-[#57a85b] text-white py-6"
              >
                Retake Quiz
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#e8f5e9] p-6">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={onBack}
          className="mb-8 flex items-center gap-2 text-gray-800 hover:text-gray-600 transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span className="text-lg font-medium">Back to Setup</span>
        </button>

        {/* Quiz Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-900">
              {quizData.topic}
            </h1>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm">
              <Clock className="h-5 w-5 text-gray-600" />
              <span className="text-xl font-bold text-gray-900">
                {timeLeft}s
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4 mb-2">
            <span className="text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-700 text-sm font-medium capitalize">
              {currentQuestion.difficulty}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card className="p-8 bg-white mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 leading-relaxed">
            {currentQuestion.question}
          </h2>

          <div className="space-y-4">
            {currentQuestion.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const isCorrect = index === currentQuestion.correctAnswer;
              const showCorrectAnswer = selectedAnswer !== null;

              let buttonClass =
                "w-full p-6 text-left rounded-lg border-2 transition-all font-medium text-lg ";

              if (showCorrectAnswer) {
                if (isCorrect) {
                  buttonClass += "border-green-500 bg-green-50 text-green-900";
                } else if (isSelected && !isCorrect) {
                  buttonClass += "border-red-500 bg-red-50 text-red-900";
                } else {
                  buttonClass += "border-gray-200 bg-gray-50 text-gray-500";
                }
              } else {
                buttonClass += isSelected
                  ? "border-[#66bb6a] bg-[#e8f5e9] text-gray-900"
                  : "border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-900";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={buttonClass}
                  disabled={selectedAnswer !== null}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showCorrectAnswer && isCorrect && (
                      <CheckCircle2 className="h-6 w-6 text-green-600" />
                    )}
                    {showCorrectAnswer && isSelected && !isCorrect && (
                      <XCircle className="h-6 w-6 text-red-600" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </Card>

        {/* Next Button */}
        {selectedAnswer !== null && (
          <Button
            onClick={handleNextQuestion}
            className="w-full bg-[#66bb6a] hover:bg-[#57a85b] text-white py-6 text-lg font-semibold"
          >
            {currentQuestionIndex < questions.length - 1
              ? "Next Question"
              : "Finish Quiz"}
          </Button>
        )}
      </div>
    </div>
  );
}
