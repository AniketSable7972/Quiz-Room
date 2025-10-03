// page.jsx
"use client";

import {
  ArrowLeft,
  Upload,
  Users,
  Target,
  Sparkles,
  FileText,
  Type,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Card } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Textarea } from "@/src/components/ui/textarea";
import { Slider } from "@/src/components/ui/slider";
import { Checkbox } from "@/src/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/src/components/ui/radio-group";
import { useState } from "react";
import QuizRoom from "@/src/components/quiz-room";

export default function CreateQuizRoom() {
  const [topic, setTopic] = useState("");
  const [description, setDescription] = useState("");
  const [uploadMethod, setUploadMethod] = useState("file"); // removed <"file" | "text">
  const [pastedContent, setPastedContent] = useState("");
  const [numQuestions, setNumQuestions] = useState(10);
  const [timePerQuestion, setTimePerQuestion] = useState(30);
  const [difficulty, setDifficulty] = useState("medium");
  const [questionTypes, setQuestionTypes] = useState({
    multipleChoice: true,
    trueFalse: false,
    matching: false,
    fillBlanks: false,
  });
  const [quizCreated, setQuizCreated] = useState(false);
  const [quizData, setQuizData] = useState(null); // removed <any>

  const handleCreateRoom = () => {
    if (!topic.trim()) {
      alert("Please enter a topic/chapter name");
      return;
    }

    const selectedQuestionTypes = Object.entries(questionTypes)
      .filter(([_, value]) => value)
      .map(([key]) => key);

    if (selectedQuestionTypes.length === 0) {
      alert("Please select at least one question type");
      return;
    }

    const data = {
      topic,
      description,
      numQuestions,
      timePerQuestion,
      difficulty,
      questionTypes: selectedQuestionTypes,
      supportingMaterial: uploadMethod === "text" ? pastedContent : "",
    };

    console.log("[v0] Creating quiz with data:", data);
    setQuizData(data);
    setQuizCreated(true);
  };

  const handleBackToForm = () => {
    setQuizCreated(false);
    setQuizData(null);
  };

  if (quizCreated && quizData) {
    return <QuizRoom quizData={quizData} onBack={handleBackToForm} />;
  }

  return (
    <div className="min-h-screen bg-[#e8f5e9] p-6">
      <div className="mx-auto max-w-7xl">
        {/* Back to Dashboard */}
        <button className="mb-8 flex items-center gap-2 text-gray-800 hover:text-gray-600 transition-colors">
          <ArrowLeft className="h-5 w-5" />
          <span className="text-lg font-medium">Back to Dashboard</span>
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Create Quiz Room
          </h1>
          <p className="text-gray-600 text-lg">
            Set up your quiz and let AI generate engaging questions
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Topic & Content Card */}
            <Card className="p-6 bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Target className="h-5 w-5" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Topic & Content
                </h2>
              </div>

              <div className="space-y-6">
                {/* Topic/Chapter Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Topic/Chapter Name
                  </label>
                  <Input
                    placeholder="e.g., Photosynthesis, World War 2, Algebra..."
                    className="bg-gray-50 border-gray-200"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Description (Optional)
                  </label>
                  <Textarea
                    placeholder="Provide additional context or specific areas to focus on..."
                    className="bg-gray-50 border-gray-200 min-h-[100px] resize-none"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {/* Upload Supporting Material */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Upload Supporting Material
                  </label>
                  <div className="flex gap-2 mb-4">
                    <button
                      onClick={() => setUploadMethod("file")}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                        uploadMethod === "file"
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <FileText className="h-4 w-4" />
                      Upload File
                    </button>
                    <button
                      onClick={() => setUploadMethod("text")}
                      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                        uploadMethod === "text"
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <Type className="h-4 w-4" />
                      Paste Text
                    </button>
                  </div>
                  {uploadMethod === "file" ? (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-gray-400 transition-colors cursor-pointer">
                      <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-700 font-medium mb-1">
                        Drag & drop files here or click to browse
                      </p>
                      <p className="text-gray-500 text-sm">
                        Supports PDF, DOC, TXT, PPT files
                      </p>
                    </div>
                  ) : (
                    <Textarea
                      placeholder="Paste your study material, notes, or content here..."
                      className="bg-gray-50 border-gray-200 min-h-[200px] resize-y"
                      value={pastedContent}
                      onChange={(e) => setPastedContent(e.target.value)}
                    />
                  )}
                </div>
              </div>
            </Card>

            {/* Quiz Settings Card */}
            <Card className="p-6 bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 1v6m0 6v6m5.2-13.2l-4.2 4.2m0 6l4.2 4.2M23 12h-6m-6 0H1m18.2 5.2l-4.2-4.2m0-6l4.2-4.2" />
                </svg>
                <h2 className="text-xl font-semibold text-gray-900">
                  Quiz Settings
                </h2>
              </div>

              <div className="space-y-8">
                {/* Number of Questions Slider */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-gray-900 font-medium">
                      Number of Questions: {numQuestions}
                    </label>
                  </div>
                  <Slider
                    value={[numQuestions]}
                    onValueChange={(value) => setNumQuestions(value[0])}
                    min={5}
                    max={50}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>5</span>
                    <span>50</span>
                  </div>
                </div>

                {/* Time per Question Slider */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-gray-900 font-medium">
                      Time per Question:{" "}
                      {timePerQuestion < 60
                        ? `${timePerQuestion}s`
                        : `${Math.floor(timePerQuestion / 60)}min`}
                    </label>
                  </div>
                  <Slider
                    value={[timePerQuestion]}
                    onValueChange={(value) => setTimePerQuestion(value[0])}
                    min={15}
                    max={120}
                    step={15}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>15s</span>
                    <span>2min</span>
                  </div>
                </div>

                {/* Difficulty Levels */}
                <div>
                  <label className="block text-gray-900 font-medium mb-4">
                    Difficulty Levels
                  </label>
                  <RadioGroup
                    value={difficulty}
                    onValueChange={setDifficulty}
                    className="flex gap-4"
                  >
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="easy" id="easy" />
                      <label
                        htmlFor="easy"
                        className="px-4 py-1.5 rounded-md bg-green-100 text-green-700 font-medium cursor-pointer"
                      >
                        Easy
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="medium" id="medium" />
                      <label
                        htmlFor="medium"
                        className="px-4 py-1.5 rounded-md bg-amber-100 text-amber-700 font-medium cursor-pointer"
                      >
                        Medium
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="hard" id="hard" />
                      <label
                        htmlFor="hard"
                        className="px-4 py-1.5 rounded-md bg-red-100 text-red-700 font-medium cursor-pointer"
                      >
                        Hard
                      </label>
                    </div>
                  </RadioGroup>
                </div>

                {/* Question Types */}
                <div>
                  <label className="block text-gray-900 font-medium mb-4">
                    Question Types
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="multipleChoice"
                        checked={questionTypes.multipleChoice}
                        onCheckedChange={(checked) =>
                          setQuestionTypes({
                            ...questionTypes,
                            multipleChoice: !!checked,
                          })
                        }
                      />
                      <label
                        htmlFor="multipleChoice"
                        className="text-gray-900 font-medium cursor-pointer"
                      >
                        Multiple Choice
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="trueFalse"
                        checked={questionTypes.trueFalse}
                        onCheckedChange={(checked) =>
                          setQuestionTypes({
                            ...questionTypes,
                            trueFalse: !!checked,
                          })
                        }
                      />
                      <label
                        htmlFor="trueFalse"
                        className="text-gray-900 font-medium cursor-pointer"
                      >
                        True/False
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="matching"
                        checked={questionTypes.matching}
                        onCheckedChange={(checked) =>
                          setQuestionTypes({
                            ...questionTypes,
                            matching: !!checked,
                          })
                        }
                      />
                      <label
                        htmlFor="matching"
                        className="text-gray-900 font-medium cursor-pointer"
                      >
                        Matching
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Checkbox
                        id="fillBlanks"
                        checked={questionTypes.fillBlanks}
                        onCheckedChange={(checked) =>
                          setQuestionTypes({
                            ...questionTypes,
                            fillBlanks: !!checked,
                          })
                        }
                      />
                      <label
                        htmlFor="fillBlanks"
                        className="text-gray-900 font-medium cursor-pointer"
                      >
                        Fill Blanks
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Quiz Preview Card */}
            <Card className="p-6 bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-6">
                <Target className="h-5 w-5" />
                <h2 className="text-xl font-semibold text-gray-900">
                  Quiz Preview
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Questions:</span>
                  <span className="bg-black text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {numQuestions}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">
                    Time/Question:
                  </span>
                  <span className="text-gray-900 font-semibold">
                    {timePerQuestion < 60
                      ? `${timePerQuestion}s`
                      : `${Math.floor(timePerQuestion / 60)}min`}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Difficulty:</span>
                  <span className="text-gray-900 font-semibold">
                    {difficulty}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">Types:</span>
                  <span className="text-gray-900 font-semibold">
                    {questionTypes.multipleChoice ? "MCQ" : ""}
                    {questionTypes.trueFalse ? " TF" : ""}
                    {questionTypes.matching ? " Matching" : ""}
                    {questionTypes.fillBlanks ? " FillBlanks" : ""}
                  </span>
                </div>
              </div>
            </Card>

            {/* AI Processing Card */}
            <Card className="p-6 bg-white shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5" />
                <h2 className="text-xl font-semibold text-gray-900">
                  AI Processing
                </h2>
              </div>

              <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                Our AI will analyze your content and generate personalized
                questions based on your settings.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-gray-700 text-sm">
                    Content analysis
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-gray-700 text-sm">
                    Question generation
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-green-500" />
                  <span className="text-gray-700 text-sm">
                    Difficulty balancing
                  </span>
                </div>
              </div>
            </Card>

            {/* Create Room Button */}
            <Button
              onClick={handleCreateRoom}
              className="w-full bg-[#66bb6a] hover:bg-[#57a85b] text-white py-6 text-lg font-semibold shadow-md"
            >
              <Users className="h-5 w-5 mr-2" />
              Create Room
            </Button>
          </div>
        </div>

        {/* Help Button */}
        <button className="fixed bottom-6 right-6 h-12 w-12 rounded-full bg-gray-900 text-white flex items-center justify-center shadow-lg hover:bg-gray-800 transition-colors">
          <span className="text-xl font-bold">?</span>
        </button>
      </div>
    </div>
  );
}
