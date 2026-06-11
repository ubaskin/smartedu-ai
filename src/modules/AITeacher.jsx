import { useState, useRef, useEffect } from 'react'
import ReactMarkdown from 'react-markdown'
import { LESSONS } from '../data/lessons.js'
import { askTeacher, LIVE_AI } from '../lib/ai.js'

export default function AITeacher() {
  const [lesson, setLesson] = useState(LESSONS[0])
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const scroller = useRef(null)

  // load lesson intro as first assistant message
  useEffect(() => {
    setMessages([{ role: 'assistant', content: lesson.intro }])
  }, [lesson])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy])

  async function send(text) {
    const q = (text ?? input).trim()
    if (!q || busy) return
    setInput('')
    const next = [...messages, { role: 'user', content: q }]
    setMessages(next)
    setBusy(true)
    const answer = await askTeacher({
      question: q,
      lessonId: lesson.id,
      history: next.slice(-6),
    })
    setMessages((m) => [...m, { role: 'assistant', content: answer }])
    setBusy(false)
  }

  const suggestions = {
    fotosintez: ['Xlorofill nima vazifa bajaradi?', 'Qorong\'ida fotosintez bo\'ladimi?'],
    nyuton: ['F = m·a qanday ishlaydi?', '3-qonunni misol bilan tushuntir'],
    reaksiya: ['Katalizator nima?', 'Tenglamani qanday tenglashtiraman?'],
  }[lesson.id] || []

  return (
    <div className="flex h-full gap-4">
      {/* lessons list */}
      <aside className="hidden md:flex w-64 flex-col gap-2 rounded-2xl bg-panel p-3">
        <div className="px-2 py-1 text-xs font-bold uppercase tracking-wider text-white/40">Darslar</div>
        {LESSONS.map((l) => (
          <button
            key={l.id}
            onClick={() => setLesson(l)}
            className={`flex items-center gap-3 rounded-xl p-3 text-left transition ${
              l.id === lesson.id ? 'bg-brand text-white' : 'bg-card text-white/80 hover:bg-card/70'
            }`}
          >
            <span className="text-xl">{l.icon}</span>
            <span>
              <span className="block text-sm font-semibold">{l.title}</span>
              <span className="block text-xs opacity-70">{l.subject}</span>
            </span>
          </button>
        ))}
        <div className="mt-auto rounded-xl bg-card p-3 text-xs text-white/50">
          {LIVE_AI ? '🟢 Jonli Claude AI' : '🔵 Claude tayyorlagan mazmun (demo)'}
        </div>
      </aside>

      {/* chat */}
      <section className="flex min-w-0 flex-1 flex-col rounded-2xl bg-panel">
        <header className="flex items-center gap-3 border-b border-white/10 p-4">
          <span className="text-2xl">{lesson.icon}</span>
          <div>
            <div className="font-bold">{lesson.title}</div>
            <div className="text-xs text-white/50">Virtual AI o'qituvchi · {lesson.subject}</div>
          </div>
        </header>

        <div ref={scroller} className="flex-1 space-y-4 overflow-y-auto p-4">
          {messages.map((m, i) => (
            <Bubble key={i} role={m.role} content={m.content} />
          ))}
          {busy && <Typing />}
        </div>

        {suggestions.length > 0 && (
          <div className="flex flex-wrap gap-2 px-4">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => send(s)}
                className="rounded-full border border-brand/40 bg-brand/10 px-3 py-1 text-xs text-brand-light hover:bg-brand/20"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <form
          onSubmit={(e) => { e.preventDefault(); send() }}
          className="flex items-center gap-2 p-4"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="O'qituvchiga savol bering…"
            className="flex-1 rounded-xl bg-card px-4 py-3 text-sm outline-none placeholder:text-white/30 focus:ring-2 focus:ring-brand"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="rounded-xl bg-brand px-5 py-3 text-sm font-semibold disabled:opacity-40"
          >
            Yuborish
          </button>
        </form>
      </section>
    </div>
  )
}

function Bubble({ role, content }) {
  const me = role === 'user'
  return (
    <div className={`flex ${me ? 'justify-end' : 'justify-start'}`}>
      {!me && <div className="mr-2 mt-1 text-xl">👩‍🏫</div>}
      <div
        className={`md max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
          me ? 'bg-brand text-white' : 'bg-card text-white/90'
        }`}
      >
        <ReactMarkdown>{content}</ReactMarkdown>
      </div>
    </div>
  )
}

function Typing() {
  return (
    <div className="flex items-center gap-2">
      <div className="text-xl">👩‍🏫</div>
      <div className="flex gap-1 rounded-2xl bg-card px-4 py-3">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="h-2 w-2 animate-bounce rounded-full bg-brand-light"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  )
}
