import { useState } from 'react'
import AITeacher from './modules/AITeacher.jsx'
import Lab3D from './modules/Lab3D.jsx'
import QuizGenerator from './modules/QuizGenerator.jsx'
import { LIVE_AI } from './lib/ai.js'

const MODULES = [
  { id: 'teacher', label: "AI O'qituvchi", icon: '👩‍🏫', el: AITeacher },
  { id: 'lab', label: '3D Laboratoriya', icon: '⚗️', el: Lab3D },
  { id: 'quiz', label: 'AI Test', icon: '🧠', el: QuizGenerator },
]

export default function App() {
  const [active, setActive] = useState('teacher')
  const Active = MODULES.find((m) => m.id === active).el

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-dark text-xl font-black">S</div>
          <div>
            <div className="text-lg font-extrabold leading-none">SmartEdu <span className="text-brand-light">AI</span></div>
            <div className="text-[11px] text-white/40">Innovatsion ta'lim platformasi</div>
          </div>
        </div>
        <div className="hidden items-center gap-2 rounded-full bg-panel px-3 py-1 text-xs text-white/60 sm:flex">
          <span className={`h-2 w-2 rounded-full ${LIVE_AI ? 'bg-green-400' : 'bg-brand-light'}`} />
          {LIVE_AI ? 'Jonli Claude AI' : 'Claude · demo rejim'}
        </div>
      </header>

      <nav className="flex gap-2 px-4 pt-3 sm:px-6">
        {MODULES.map((m) => (
          <button
            key={m.id}
            onClick={() => setActive(m.id)}
            className={`flex items-center gap-2 rounded-t-xl px-4 py-2.5 text-sm font-semibold transition ${
              active === m.id ? 'bg-panel text-white' : 'bg-transparent text-white/50 hover:text-white/80'
            }`}
          >
            <span>{m.icon}</span>
            <span className="hidden sm:inline">{m.label}</span>
          </button>
        ))}
      </nav>

      <main className="min-h-0 flex-1 p-4 sm:p-6 sm:pt-4">
        <div className="h-full">
          <Active />
        </div>
      </main>
    </div>
  )
}
