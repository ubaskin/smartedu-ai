// AI-authored (Claude) question bank for the AI Quiz Generator.
// Bundled so the cloud demo works with zero backend/key. A live backend
// (server/) can override generateQuiz() to call Claude in real time.
// difficulty: 1=Oson, 2=O'rta, 3=Qiyin

export const TOPICS = [
  'Fotosintez',
  'Nyuton qonunlari',
  'Kimyoviy reaksiyalar',
  'Suvning aylanishi',
  'Hujayra tuzilishi',
]

export const DIFFICULTIES = [
  { id: 1, label: 'Oson' },
  { id: 2, label: "O'rta" },
  { id: 3, label: 'Qiyin' },
]

// Each: { q, options:[4], correct:index, diff, explain }
export const QUIZ_BANK = {
  Fotosintez: [
    { q: 'Fotosintez jarayoni asosan o\'simlikning qaysi qismida sodir bo\'ladi?', options: ['Ildizda', 'Bargda', 'Gulda', 'Poyada'], correct: 1, diff: 1, explain: 'Fotosintez asosan barglardagi xloroplastlarda boradi, chunki ularda xlorofill pigmenti mavjud.' },
    { q: 'Fotosintez uchun zarur bo\'lgan gaz qaysi?', options: ['Kislorod (O₂)', 'Vodorod (H₂)', 'Karbonat angidrid (CO₂)', 'Azot (N₂)'], correct: 2, diff: 1, explain: 'O\'simlik CO₂ ni yutadi va undan glyukoza hosil qiladi; natijada kislorod ajraladi.' },
    { q: 'Fotosintez natijasida atmosferaga qaysi gaz chiqariladi?', options: ['CO₂', 'Kislorod', 'Metan', 'Ammiak'], correct: 1, diff: 1, explain: 'Suv molekulalari parchalanib, yon mahsulot sifatida kislorod ajralib chiqadi.' },
    { q: 'Yorug\'lik energiyasini yutuvchi yashil pigment nomi nima?', options: ['Gemoglobin', 'Xlorofill', 'Karotin', 'Melanin'], correct: 1, diff: 2, explain: 'Xlorofill ko\'k va qizil to\'lqinlarni yutib, yashil rangni qaytaradi — shuning uchun barglar yashil.' },
    { q: 'Fotosintezning umumiy tenglamasida hosil bo\'ladigan organik modda qaysi?', options: ['Kraxmal darhol', 'Glyukoza', 'Oqsil', 'Yog\''], correct: 1, diff: 2, explain: '6CO₂ + 6H₂O → C₆H₁₂O₆ (glyukoza) + 6O₂. Keyin glyukoza kraxmalga aylanishi mumkin.' },
    { q: 'Fotosintezning yorug\'lik bosqichi qaerda boradi?', options: ['Stromada', 'Tilakoid membranalarida', 'Yadroda', 'Mitoxondriyada'], correct: 1, diff: 3, explain: 'Yorug\'lik reaksiyalari tilakoid membranalarda, qorong\'i bosqich (Kalvin sikli) stromada boradi.' },
    { q: 'Kalvin siklida CO₂ ni biriktiruvchi ferment qaysi?', options: ['ATP-sintaza', 'RuBisCO', 'Amilaza', 'Katalaza'], correct: 1, diff: 3, explain: 'RuBisCO fermenti CO₂ ni RuBP ga biriktiradi — bu yerdagi eng ko\'p tarqalgan ferment.' },
  ],
  'Nyuton qonunlari': [
    { q: 'Nyutonning birinchi qonuni nima deb ataladi?', options: ['Tezlanish qonuni', 'Inersiya qonuni', 'Ta\'sir va aks ta\'sir', 'Tortishish qonuni'], correct: 1, diff: 1, explain: 'Tashqi kuch ta\'sir qilmasa, jism tinch yoki to\'g\'ri chiziqli tekis harakatda qoladi — inersiya qonuni.' },
    { q: 'F = m · a formulasi qaysi qonunni ifodalaydi?', options: ['1-qonun', '2-qonun', '3-qonun', 'Energiya saqlanishi'], correct: 1, diff: 1, explain: '2-qonun: jismga ta\'sir etuvchi kuch massa va tezlanish ko\'paytmasiga teng.' },
    { q: '2 kg massali jismga 10 N kuch ta\'sir qilsa, tezlanish qancha?', options: ['5 m/s²', '20 m/s²', '0.2 m/s²', '12 m/s²'], correct: 0, diff: 2, explain: 'a = F/m = 10/2 = 5 m/s².' },
    { q: '"Har bir ta\'sirga teng va qarama-qarshi aks ta\'sir mavjud" — bu qaysi qonun?', options: ['1-qonun', '2-qonun', '3-qonun', 'Guk qonuni'], correct: 2, diff: 1, explain: 'Nyutonning 3-qonuni: kuchlar juft-juft, teng kattalikda va qarama-qarshi yo\'nalishda.' },
    { q: 'Massasi 5 kg jismga 2 m/s² tezlanish berish uchun qancha kuch kerak?', options: ['2.5 N', '7 N', '10 N', '3 N'], correct: 2, diff: 2, explain: 'F = m·a = 5·2 = 10 N.' },
    { q: 'Inersiya qaysi kattalik bilan o\'lchanadi?', options: ['Tezlik', 'Massa', 'Kuch', 'Vaqt'], correct: 1, diff: 3, explain: 'Massa qancha katta bo\'lsa, jism harakat holatini o\'zgartirishga shuncha ko\'p qarshilik qiladi (inersiya).' },
  ],
  'Kimyoviy reaksiyalar': [
    { q: 'Kimyoviy reaksiyada nima o\'zgaradi?', options: ['Faqat agregat holat', 'Moddaning tarkibi va xossalari', 'Faqat rang', 'Hech narsa'], correct: 1, diff: 1, explain: 'Reaksiyada yangi moddalar hosil bo\'ladi — atomlar qayta birikadi.' },
    { q: 'H₂O molekulasida nechta vodorod atomi bor?', options: ['1', '2', '3', '4'], correct: 1, diff: 1, explain: 'Suv — H₂O: ikki vodorod va bitta kislorod atomi.' },
    { q: 'Yonish reaksiyasida modda nima bilan birikadi?', options: ['Azot', 'Kislorod', 'Vodorod', 'Geliy'], correct: 1, diff: 1, explain: 'Yonish — kislorod bilan tez kechadigan, issiqlik va yorug\'lik ajratuvchi oksidlanish reaksiyasi.' },
    { q: 'Reaksiya tezligini oshiruvchi, lekin o\'zi sarflanmaydigan modda?', options: ['Katalizator', 'Reagent', 'Cho\'kma', 'Erituvchi'], correct: 0, diff: 2, explain: 'Katalizator aktivlanish energiyasini kamaytiradi, reaksiyadan keyin o\'zgarmagan qoladi.' },
    { q: 'Quyidagilardan qaysi biri kislota?', options: ['NaOH', 'HCl', 'NaCl', 'CH₄'], correct: 1, diff: 2, explain: 'HCl — xlorid kislota; NaOH — ishqor; NaCl — tuz; CH₄ — metan.' },
    { q: 'Reaksiya tenglamasini tenglashtirishda nima saqlanishi kerak?', options: ['Faqat massa', 'Har element atomlari soni', 'Faqat zaryad', 'Hech narsa'], correct: 1, diff: 3, explain: 'Massa saqlanish qonuni: chap va o\'ng tomonda har bir elementning atomlari soni teng bo\'lishi shart.' },
  ],
  'Suvning aylanishi': [
    { q: 'Suvning bug\'ga aylanish jarayoni qanday ataladi?', options: ['Kondensatsiya', 'Bug\'lanish', 'Yog\'in', 'Muzlash'], correct: 1, diff: 1, explain: 'Quyosh issiqligida suv yuzasidan bug\'lanadi va atmosferaga ko\'tariladi.' },
    { q: 'Bug\' sovib yana suv tomchilariga aylanishi nima deb ataladi?', options: ['Bug\'lanish', 'Kondensatsiya', 'Infiltratsiya', 'Sublimatsiya'], correct: 1, diff: 2, explain: 'Yuqorida sovigan bug\' kondensatsiyalanib bulutlarni hosil qiladi.' },
    { q: 'Yomg\'ir, qor, do\'l — bular umumiy nomi bilan nima?', options: ['Bug\'', 'Yog\'inlar', 'Bulut', 'Shudring'], correct: 1, diff: 1, explain: 'Atmosferadan yer yuzasiga tushadigan suv — yog\'inlar deyiladi.' },
    { q: 'Suvning aylanishida asosiy energiya manbai nima?', options: ['Shamol', 'Quyosh', 'Yer ichi issiqligi', 'Oy'], correct: 1, diff: 2, explain: 'Quyosh energiyasi suvni bug\'latib, butun aylanishni harakatga keltiradi.' },
    { q: 'Yer ostiga singgan suv harakati qanday ataladi?', options: ['Infiltratsiya', 'Transpiratsiya', 'Kondensatsiya', 'Ablatsiya'], correct: 0, diff: 3, explain: 'Infiltratsiya — suvning tuproq orqali yer ostiga singishi; yer osti suvlarini to\'ldiradi.' },
  ],
  'Hujayra tuzilishi': [
    { q: 'Hujayraning "energiya stansiyasi" deb nima ataladi?', options: ['Yadro', 'Mitoxondriya', 'Ribosoma', 'Vakuola'], correct: 1, diff: 1, explain: 'Mitoxondriyada nafas olish orqali ATP (energiya) ishlab chiqariladi.' },
    { q: 'Hujayra irsiy axborotini qaysi organoid saqlaydi?', options: ['Yadro', 'Membrana', 'Sitoplazma', 'Lizosoma'], correct: 0, diff: 1, explain: 'Yadroda DNK joylashgan — u hujayra faoliyatini boshqaradi.' },
    { q: 'O\'simlik hujayrasida bor, lekin hayvon hujayrasida yo\'q tuzilma?', options: ['Yadro', 'Hujayra devori', 'Mitoxondriya', 'Membrana'], correct: 1, diff: 2, explain: 'O\'simlikda sellyulozadan iborat qattiq hujayra devori bor; hayvon hujayrasida faqat membrana.' },
    { q: 'Oqsil sintezi qaysi organoidda boradi?', options: ['Ribosoma', 'Vakuola', 'Yadrocha', 'Golji apparati'], correct: 0, diff: 2, explain: 'Ribosomalar aminokislotalardan oqsil zanjirini yig\'adi.' },
    { q: 'Fotosintez o\'simlik hujayrasining qaysi organoidida boradi?', options: ['Mitoxondriya', 'Xloroplast', 'Yadro', 'Lizosoma'], correct: 1, diff: 3, explain: 'Xloroplastlarda xlorofill bo\'lib, fotosintez aynan shu yerda amalga oshadi.' },
  ],
}

// Pick `count` questions for a topic at-or-near a difficulty, shuffled.
export function pickQuestions(topic, count, difficulty) {
  const pool = (QUIZ_BANK[topic] || []).slice()
  // prefer requested difficulty, then fill from neighbours
  const byDiff = (d) => pool.filter((x) => x.diff === d)
  const ordered = [
    ...shuffle(byDiff(difficulty)),
    ...shuffle(byDiff(difficulty === 3 ? 2 : difficulty + 1)),
    ...shuffle(byDiff(difficulty === 1 ? 2 : difficulty - 1)),
    ...shuffle(pool),
  ]
  const seen = new Set()
  const out = []
  for (const q of ordered) {
    if (seen.has(q.q)) continue
    seen.add(q.q)
    out.push(q)
    if (out.length >= count) break
  }
  return out
}

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
