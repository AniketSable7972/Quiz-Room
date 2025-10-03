// generate-questions.js
"use server"

import { generateText } from "ai"

export async function generateQuestions(settings) {
  const { topic, description, supportingMaterial, numQuestions, difficulty, questionTypes } = settings

  // Build the prompt for AI
  const questionTypesList = questionTypes
    .map((type) => {
      switch (type) {
        case "multipleChoice":
          return "Multiple Choice (4 options)"
        case "trueFalse":
          return "True/False"
        case "matching":
          return "Matching"
        case "fillBlanks":
          return "Fill in the Blanks"
        default:
          return type
      }
    })
    .join(", ")

  const prompt = `You are an expert quiz creator. Generate ${numQuestions} ${difficulty} difficulty quiz questions about "${topic}".

${description ? `Additional context: ${description}` : ""}

${supportingMaterial ? `Study Material:\n${supportingMaterial}\n\nBase your questions on this material.` : ""}

Question types to include: ${questionTypesList}

For each question, provide:
1. The question text
2. Four answer options (labeled A, B, C, D)
3. The correct answer (specify which letter)
4. Question type

Format your response as a JSON array with this structure:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "type": "multipleChoice",
    "difficulty": "${difficulty}"
  }
]

Make sure questions are relevant, clear, and test understanding of the material. The correctAnswer should be the index (0-3) of the correct option.`

  try {
    const { text } = await generateText({
      model: "openai/gpt-4o-mini",
      prompt,
      temperature: 0.7,
    })

    // Extract JSON from the response
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    if (!jsonMatch) {
      throw new Error("Failed to parse AI response")
    }

    const questions = JSON.parse(jsonMatch[0])
    return { success: true, questions }
  } catch (error) {
    console.error("[v0] Error generating questions:", error)
    return {
      success: false,
      error: "Failed to generate questions. Please try again.",
    }
  }
}
