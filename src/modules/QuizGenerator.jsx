import { useState, useEffect, useRef } from 'react'
import { TOPICS, DIFFICULTIES } from '../data/quizBank.js'
import { generateQuiz, LIVE_AI } from '../lib/ai.js'

export default function QuizGenerator() {
  const [stage, setStage] = useState('setup') // setup|loading|quiz|result
  const [topic, setTopic] = useState(TOPICS[0])
  const [count, setCount] = useState(5)
  const [difficulty, setDifficulty] = useState(2)
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState([])
  const [current, setCurrent] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const timer = useRef(null)

  useEffect(() => () => clearInterval(timer.current), [])

  async function start() {
    setStage('loading')
    const qs = await generateQuiz({ topic, count, difficulty })
    setQuestions(qs)
    setAnswers(Array(qs.length).fill(null))
    setCurrent(0)
    setSeconds(0)
    setStage('quiz')
    clearInterval(timer.current)
    timer.current = setInterval(() => setSeconds((s) => s + 1), 1000)
  }

  function choose(i) {
    setAnswers((a) => { const n = [...a]; n[current] = i; return n })
  }
  function next() {
    if (current < questions.length - 1) setCurrent((c) => c + 1)
    else finish()
  }
  function finish() {
    clearInterval(timer.current)
    setStage('result')
  }

  const score = questions.reduce((s, q, i) => s + (answers[i] === q.correct ? 1 : 0), 0)
  const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`

  /* ── SETUP ── */
  if (stage === 'setup') {
    return (
      <div className="mx-auto flex h-full max-w-2xl flex-col justify-center">
        <div className="rounded-2xl bg-panel p-7">
          <h3 className="text-2xl font-bold">🧠 AI Test Generator</h3>
          <p className="mt-1 text-sm text-white/60">
            {LIVE_AI ? 'Jonli Claude AI savollarni real vaqtda yaratadi' : 'Claude tayyorlagan savollar bankidan dinamik test'}
          </p>

          <label className="mt-6 block text-sm font-semibold text-white/70">Mavzu</label>
          <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {TOPICS.map((t) => (
              <button key={t} onClick={() => setTopic(t)}
                className={`rounded-xl px-3 py-3 text-sm transition ${topic === t ? 'bg-brand text-white' : 'bg-card text-white/80 hover:bg-card/70'}`}>
                {t}
              </button>
            ))}
          </div>

          <label className="mt-6 block text-sm font-semibold text-white/70">Savollar soni: <span className="text-brand-light">{count}</span></label>
          <input type="range" min="3" max="7" value={count} onChange={(e) => setCount(+e.target.value)}
            className="mt-2 w-full accent-brand" />

          <label className="mt-6 block text-sm font-semibold text-white/70">Qiyinchilik</label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {DIFFICULTIES.map((d) => (
              <button key={d.id} onClick={() => setDifficulty(d.id)}
                className={`rounded-xl px-3 py-3 text-sm transition ${difficulty === d.id ? 'bg-brand text-white' : 'bg-card text-white/80 hover:bg-card/70'}`}>
                {d.label}
              </button>
            ))}
          </div>

          <button onClick={start} className="mt-7 w-full rounded-xl bg-brand py-4 text-lg font-bold hover:bg-brand-dark">
            Test yaratish →
          </button>
        </div>
      </div>
    )
  }

  /* ── LOADING ── */
  if (stage === 'loading') {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4">
        <div className="h-14 w-14 animate-spin rounded-full border-4 border-card border-t-brand" />
        <div className="text-white/70">🤖 AI «{topic}» mavzusida {count} ta savol yaratmoqda…</div>
      </div>
    )
  }

  /* ── RESULT ── */
  if (stage === 'result') {
    const pct = Math.round((score / questions.length) * 100)
    return (
      <div className="mx-auto h-full max-w-2xl overflow-y-auto">
        <div className="rounded-2xl bg-gradient-to-br from-brand to-brand-dark p-7 text-center">
          <div className="text-sm font-semibold uppercase tracking-wider text-white/70">Natija</div>
          <div className="my-2 text-5xl font-extrabold">{score} / {questions.length}</div>
          <div className="text-xl font-bold">{pct}%</div>
          <div className="mt-2 inline-block rounded-full bg-white/20 px-4 py-1 text-sm">⏱ {fmt(seconds)} · {topic}</div>
        </div>

        <div className="mt-4 space-y-3">
          {questions.map((q, i) => {
            const ok = answers[i] === q.correct
            return (
              <div key={i} className={`rounded-xl bg-panel p-4 border-l-4 ${ok ? 'border-green-500' : 'border-red-500'}`}>
                <div className="text-sm font-semibold">{i + 1}. {q.q}</div>
                <div className="mt-2 text-xs">
                  {ok
                    ? <span className="text-green-400">✓ To'g'ri: {q.options[q.correct]}</span>
                    : <span><span className="text-red-400">✗ Sizniki: {answers[i] != null ? q.options[answers[i]] : '—'}</span>{'  '}<span className="text-green-400">· To'g'ri: {q.options[q.correct]}</span></span>}
                </div>
                {q.explain && <div className="mt-2 rounded-lg bg-card p-2 text-xs text-white/70">💡 {q.explain}</div>}
              </div>
            )
          })}
        </div>

        <button onClick={() => setStage('setup')} className="my-4 w-full rounded-xl bg-card py-3 font-semibold hover:bg-card/70">
          ↻ Yangi test
        </button>
      </div>
    )
  }

  /* ── QUIZ ── */
  const q = questions[current]
  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div className="text-sm text-white/60">Savol {current + 1} / {questions.length}</div>
        <div className="rounded-full bg-panel px-4 py-1 font-mono text-sm">⏱ {fmt(seconds)}</div>
      </div>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-panel">
        <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${((current) / questions.length) * 100}%` }} />
      </div>

      <div className="flex-1 rounded-2xl bg-panel p-6">
        <div className="text-xl font-bold leading-snug">{q.q}</div>
        <div className="mt-5 space-y-3">
          {q.options.map((opt, i) => (
            <button key={i} onClick={() => choose(i)}
              className={`flex w-full items-center gap-3 rounded-xl p-4 text-left transition ${
                answers[current] === i ? 'bg-brand text-white ring-2 ring-brand-light' : 'bg-card text-white/85 hover:bg-card/70'}`}>
              <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm font-bold ${answers[current] === i ? 'bg-white/25' : 'bg-brand/20 text-brand-light'}`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span>{opt}</span>
            </button>
          ))}
        </div>
      </div>

      <button onClick={next} disabled={answers[current] == null}
        className="mt-4 w-full rounded-xl bg-brand py-4 text-lg font-bold hover:bg-brand-dark disabled:opacity-40">
        {current < questions.length - 1 ? 'Keyingi →' : 'Yakunlash ✓'}
      </button>
    </div>
  )
}
