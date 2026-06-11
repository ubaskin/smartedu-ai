// AI client. Prefers a live backend (Claude via server/) when VITE_AI_API is set;
// otherwise falls back to bundled Claude-authored content so the cloud demo
// always works (no API key, no server required).
import { offlineTutor, LESSONS } from '../data/lessons.js'
import { pickQuestions } from '../data/quizBank.js'

const API = import.meta.env.VITE_AI_API || '' // e.g. https://host/api

export const LIVE_AI = Boolean(API)

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Ask the AI Teacher. history: [{role:'user'|'assistant', content}]
export async function askTeacher({ question, lessonId, history = [] }) {
  if (API) {
    try {
      const res = await fetch(`${API}/teacher`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, lessonId, history }),
      })
      if (res.ok) {
        const data = await res.json()
        if (data && data.answer) return data.answer
      }
    } catch (e) {
      /* fall through to offline */
    }
  }
  await sleep(450 + Math.random() * 500) // simulate thinking
  const lesson = LESSONS.find((l) => l.id === lessonId) || null
  return offlineTutor(question, lesson)
}

// Generate a quiz. Returns [{q, options[4], correct, explain}]
export async function generateQuiz({ topic, count, difficulty }) {
  if (API) {
    try {
      const res = await fetch(`${API}/quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, count, difficulty }),
      })
      if (res.ok) {
        const data = await res.json()
        if (data && Array.isArray(data.questions) && data.questions.length) {
          return data.questions
        }
      }
    } catch (e) {
      /* fall through to offline */
    }
  }
  await sleep(700 + Math.random() * 700)
  return pickQuestions(topic, count, difficulty)
}
