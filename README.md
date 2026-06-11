# SmartEdu AI — Innovatsion ta'lim platformasi (MVP)

3 ta AI-modul: **AI O'qituvchi**, **3D Virtual Laboratoriya**, **AI Test Generator**.

🌐 **Jonli demo:** https://ubaskin.github.io/smartedu-ai/

## Modullar
| Modul | Nima qiladi | Texnologiya |
|---|---|---|
| 👩‍🏫 **AI O'qituvchi** | Chap tomonda darslar ro'yxati, markazda Markdown chat. AI bosqichma-bosqich (Guided Learning) tushuntiradi. | React + Markdown |
| ⚗️ **3D Laboratoriya** | Interaktiv 3D sahna: 2 kolba, suyuqlikni quyish → reaksiya → rang o'zgaradi (ko'k+sariq→yashil). Sichqoncha bilan aylantirish. | Three.js / R3F |
| 🧠 **AI Test** | Mavzu/son/qiyinchilik tanlab dinamik test. Taymer, natija paneli, izohlar. | React |

## Stek
- Frontend: React 18 + Vite, Tailwind CSS, React Three Fiber, react-markdown.
- Backend (ixtiyoriy): Node.js + Express → Claude (`server/`).
- AI: Claude. Demo'da Claude tayyorlagan mazmun bundle — internet/kalit shart emas. Backend ulansa real vaqtda AI.

## Ishga tushirish
```
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```
Jonli AI: `cd server && npm install && npm start`, so'ng `VITE_AI_API=http://localhost:8787 npm run build`.

Claude (Anthropic) yordamida qurilgan · 2026-06-11
