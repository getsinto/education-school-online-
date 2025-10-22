import { GoogleGenerativeAI } from '@google/generative-ai'

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is not set in environment variables')
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY)

// Get the generative model
const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

export interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface ChatbotResponse {
  success: boolean
  response?: string
  error?: string
}

export async function generateChatResponse(
  message: string,
  context?: string
): Promise<ChatbotResponse> {
  try {
    // Prepare the prompt with context if provided
    let prompt = message
    
    if (context) {
      prompt = `Context: ${context}\n\nUser Question: ${message}\n\nPlease provide a helpful response based on the context provided. If the question is not related to the context, politely redirect the user to ask questions about the school platform, courses, or educational content.`
    } else {
      prompt = `You are an AI assistant for St Haroon Online School Platform. Help users with questions about:
- Course enrollment and information
- Platform navigation and features
- Assignment submissions and deadlines
- Payment and billing inquiries
- Technical support for the learning platform
- General educational guidance

User Question: ${message}

Please provide a helpful and friendly response. If the question is outside your scope, politely explain what you can help with.`
    }

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return {
      success: true,
      response: text,
    }
  } catch (error) {
    console.error('Gemini AI response generation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'AI response generation failed',
    }
  }
}

export async function generateCourseDescription(
  title: string,
  topics: string[],
  level: string
): Promise<ChatbotResponse> {
  try {
    const prompt = `Generate a compelling course description for an online course with the following details:

Title: ${title}
Topics covered: ${topics.join(', ')}
Level: ${level}

Please create a professional, engaging description that includes:
- A brief overview of what students will learn
- Key benefits and outcomes
- Who this course is suitable for
- What makes this course valuable

Keep it concise but informative (2-3 paragraphs).`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return {
      success: true,
      response: text,
    }
  } catch (error) {
    console.error('Course description generation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Course description generation failed',
    }
  }
}

export async function generateQuizQuestions(
  topic: string,
  difficulty: string,
  count: number = 5
): Promise<ChatbotResponse> {
  try {
    const prompt = `Generate ${count} multiple-choice quiz questions about "${topic}" at ${difficulty} level.

Format each question as:
Question: [question text]
A) [option A]
B) [option B]
C) [option C]
D) [option D]
Correct Answer: [A/B/C/D]
Explanation: [brief explanation of why this is correct]

Make sure questions are educational, clear, and appropriate for the specified difficulty level.`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return {
      success: true,
      response: text,
    }
  } catch (error) {
    console.error('Quiz questions generation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Quiz questions generation failed',
    }
  }
}

export async function provideFeedback(
  assignment: string,
  studentAnswer: string,
  rubric?: string
): Promise<ChatbotResponse> {
  try {
    let prompt = `Please provide constructive feedback on this student's assignment submission:

Assignment: ${assignment}
Student's Answer: ${studentAnswer}`

    if (rubric) {
      prompt += `\nGrading Rubric: ${rubric}`
    }

    prompt += `\n\nPlease provide:
1. Strengths in the submission
2. Areas for improvement
3. Specific suggestions for enhancement
4. Encouragement and next steps

Keep the feedback constructive, supportive, and educational.`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    return {
      success: true,
      response: text,
    }
  } catch (error) {
    console.error('Feedback generation failed:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Feedback generation failed',
    }
  }
}