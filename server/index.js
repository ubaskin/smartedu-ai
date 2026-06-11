// SmartEdu AI backend — proxies AI Teacher & Quiz Generator to Claude.
// Uses the local `claude` CLI (Claude Max) by default; no API key needed.
// Set AI_CMD env to override the model command.
//
//   npm install && npm start            # http://localhost:8787
// Point the frontend at it:  VITE_AI_API=http://localhost:8787 npm run build
import express from 'express'
import cors from 'cors'
import { execFile } from 'node:child_process'

const app = express()
app.use(cors())
app.use(express.json({ limit: '1mb' }))

const MODEL = process.env.AI_MODEL || 'sonnet'

function claude(prompt) {
  return new Promise((resolve, reject) => {
    execFile('claude', ['-p', prompt, '--model', MODEL, '--max-turns', '1'],
      { timeout: 60000, maxBuffer: 4 * 1024 * 1024 },
      (err, stdout) => (err ? reject(err) : resolve(stdout.trim())))
  })
}

app.post('/teacher', async (req, res) => {
  const { question, lessonId, history = [] } = req.body || {}
  const ctx = history.map((m) => `${m.role}: ${m.content}`).join('\n')
  const prompt = `Sen mehribon, tajribali maktab o'qituvchisisan. O'quvchiga mavzuni BOSQICHMA-BOSQICH (Guided Learning) tushuntir, oxirida yetaklovchi savol ber. Markdown ishlat. Mavzu konteksti: ${lessonId || 'umumiy'}.
Suhbat tarixi:
${ctx}
O'quvchi savoli: ${question}
O'zbek tilida, qisqa va aniq javob ber:`
  try {
    const answer = await claude(prompt)
    res.json({ answer })
  } catch (e) {
    res.status(500).json({ error: String(e) })
  }
})

app.post('/quiz', async (req, res) => {
  const { topic, count = 5, difficulty = 2 } = req.body || {}
  const lvl = { 1: 'oson', 2: "o'rta", 3: 'qiyin' }[difficulty] || "o'rta"
  const prompt = `«${topic}» mavzusida ${count} ta ${lvl} darajadagi test savoli yarat. FAQAT JSON massiv qaytar, boshqa matn yo'q. Har element:
{"q":"savol","options":["A","B","C","D"],"correct":<0-3>,"explain":"qisqa izoh"}
O'zbek tilida.`
  try {
    const raw = await claude(prompt)
    const json = raw.slice(raw.indexOf('['), raw.lastIndexOf(']') + 1)
    res.json({ questions: JSON.parse(json) })
  } catch (e) {
    res.status(500).json({ error: String(e) })
  }
})

app.get('/', (_, res) => res.send('SmartEdu AI backend OK'))
const PORT = process.env.PORT || 8787
app.listen(PORT, () => console.log(`SmartEdu AI backend on :${PORT} (model: ${MODEL})`))
