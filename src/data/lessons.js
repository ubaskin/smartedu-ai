// AI-authored (Claude) guided lessons for the AI Teacher module.
// Each lesson carries a step-by-step "Guided Learning" explanation and a small
// Q&A knowledge base used by the offline tutor fallback. With a live backend
// (server/), askTeacher() in lib/ai.js streams real Claude answers instead.

export const LESSONS = [
  {
    id: 'fotosintez',
    title: 'Fotosintez',
    subject: 'Biologiya',
    icon: '🌿',
    intro: `## Fotosintez — qadam-baqadam

Keling, birga o'ylab ko'ramiz. **Fotosintez** — bu o'simliklar quyosh nuridan foydalanib **o'zi uchun oziq tayyorlaydigan** jarayon.

**1-qadam.** O'simlik nimani yutadi?
- Bargdagi teshikchalar (ustyuca) orqali **karbonat angidrid (CO₂)**ni,
- ildizi orqali **suv (H₂O)**ni oladi.

**2-qadam.** Energiya qayerdan?
- **Quyosh nuri**ni bargdagi yashil pigment — **xlorofill** yutadi.

**3-qadam.** Natijada nima hosil bo'ladi?

> 6CO₂ + 6H₂O + nur → **C₆H₁₂O₆ (glyukoza)** + 6O₂

Ya'ni o'simlik o'zi uchun **shakar (oziq)** tayyorlaydi va biz nafas oladigan **kislorod**ni chiqaradi.

❓ O'ylab ko'ring: agar o'simlikni qorong'i xonaga qo'ysak, fotosintez davom etadimi? Nega?`,
    keywords: ['fotosintez', 'xlorofill', 'barg', 'kislorod', 'co2', 'glyukoza', 'quyosh', 'photosintez'],
    qa: [
      { k: ['xlorofill', 'yashil', 'rang'], a: '**Xlorofill** — bargdagi yashil pigment. U quyoshning ko\'k va qizil nurlarini yutadi, yashil nurni esa qaytaradi — shuning uchun barglar bizga yashil ko\'rinadi. Aynan shu pigment nur energiyasini "tutib oladi". \n\n❓ Sizningcha, kuzda barglar nega sarg\'ayadi?' },
      { k: ['kislorod', 'o2', 'nafas'], a: 'Fotosintezda **suv molekulasi** parchalanadi va yon mahsulot sifatida **kislorod (O₂)** ajraladi. Bu — biz va hayvonlar nafas oladigan kislorodning asosiy manbai. \n\nDemak o\'simliklar — sayyoramizning "o\'pkasi". ❓ Bir kunda bitta daraxt qancha kislorod beradi deb o\'ylaysiz?' },
      { k: ['qorong', 'tun', 'nur yo'], a: 'Juda yaxshi savol! Qorong\'ida **nur yo\'q**, demak xlorofill energiya yuta olmaydi va fotosintez **to\'xtaydi**. Lekin o\'simlik baribir **nafas oladi** (kislorod yutib, CO₂ chiqaradi). \n\nShuning uchun fotosintez faqat yorug\'da, nafas olish esa doimo boradi.' },
    ],
  },
  {
    id: 'nyuton',
    title: 'Nyuton qonunlari',
    subject: 'Fizika',
    icon: '🍎',
    intro: `## Nyutonning 3 qonuni

Birga tahlil qilamiz — bu qonunlar **harakat**ni tushuntiradi.

**1-qonun (Inersiya).** Jismga kuch ta'sir qilmasa, u **holatini saqlaydi**: tinch tursa — tinch, harakatda bo'lsa — to'g'ri chiziqli tekis harakatda qoladi.
> Misol: avtobus to'satdan to'xtasa, biz oldinga intilamiz.

**2-qonun.** Kuch jismni tezlatadi:
> **F = m · a**  (kuch = massa × tezlanish)

**3-qodun.** Har **ta'sirga** teng va qarama-qarshi **aks ta'sir** bor.
> Misol: raketa gazni pastga otadi — gaz raketani yuqoriga itaradi.

❓ Sinab ko'ramiz: 2 kg jismga 6 N kuch ta'sir qilsa, tezlanish qancha bo'ladi?`,
    keywords: ['nyuton', 'newton', 'kuch', 'massa', 'tezlanish', 'inersiya', 'qonun', 'f=ma', 'harakat'],
    qa: [
      { k: ['inersiya', '1-qonun', 'birinchi'], a: '**Inersiya qonuni**: jism o\'z harakat holatini o\'zgartirishga qarshilik qiladi. Massa qancha katta bo\'lsa, uni harakatga keltirish yoki to\'xtatish shuncha qiyin. \n\n❓ Nega xavfsizlik kamari kerak deb o\'ylaysiz? (1-qonun bilan bog\'lang)' },
      { k: ['f=ma', '2-qonun', 'tezlanish', 'hisob'], a: 'Ikkinchi qonun: **F = m · a**. Bundan tezlanishni topamiz: **a = F / m**. \n\nMasalan 2 kg jismga 6 N kuch ta\'sir qilsa: a = 6 / 2 = **3 m/s²**. \n\nO\'zingiz sinab ko\'ring: 4 kg jismga 20 N kuch ta\'sir qilsa, a nechaga teng?' },
      { k: ['3-qonun', 'aks', 'raketa', 'uchinchi'], a: 'Uchinchi qonun: **har ta\'sirga teng va qarama-qarshi aks ta\'sir bor**. Raketa, suzish, yurish — hammasi shunga asoslangan. \n\n❓ Siz devorni itarsangiz, devor sizni itaradimi? Qancha kuch bilan?' },
    ],
  },
  {
    id: 'reaksiya',
    title: 'Kimyoviy reaksiyalar',
    subject: 'Kimyo',
    icon: '⚗️',
    intro: `## Kimyoviy reaksiyalar

**Kimyoviy reaksiya** — atomlar qayta birikib **yangi modda** hosil bo'lishi.

**Belgilari:**
- rang o'zgaradi 🎨
- gaz (pufakcha) chiqadi 💨
- cho'kma tushadi yoki issiqlik ajraladi 🔥

**Massa saqlanishi:** reaksiyada atomlar **yo'qolmaydi** — faqat qayta joylashadi. Shuning uchun tenglamani **tenglashtiramiz**:
> 2H₂ + O₂ → 2H₂O

Chap va o'ng tomonda vodorod (4) va kislorod (2) atomlari **teng**.

❓ 3D laboratoriya modulida ikki kolbani aralashtirib, rang o'zgarishini o'z ko'zingiz bilan ko'ring!`,
    keywords: ['reaksiya', 'kimyo', 'modda', 'tenglama', 'katalizator', 'kislota', 'massa saqlan', 'oksidlanish'],
    qa: [
      { k: ['katalizator'], a: '**Katalizator** — reaksiyani **tezlatadigan**, lekin o\'zi sarflanmaydigan modda. U "yo\'lni qisqartiradi" (aktivlanish energiyasini kamaytiradi). \n\nMisol: organizmda **fermentlar** katalizator vazifasini bajaradi. ❓ Tuprik tarkibidagi amilaza nimani parchalaydi?' },
      { k: ['tenglashtir', 'tenglama', 'koeffitsiyent'], a: 'Tenglamani tenglashtirish — **har element atomlari soni** chap va o\'ngda teng bo\'lishini ta\'minlash. Buni koeffitsiyentlar (oldidagi raqamlar) bilan qilamiz, indekslarni o\'zgartirmaymiz. \n\nSinab ko\'ring: H₂ + O₂ → H₂O ni tenglashtiring (javob: 2H₂ + O₂ → 2H₂O).' },
      { k: ['kislota', 'ishqor', 'ph'], a: '**Kislotalar** (HCl, H₂SO₄) — pH < 7, **ishqorlar** (NaOH) — pH > 7, neytral suv — pH = 7. Indikatorlar (masalan lakmus) rang bilan ko\'rsatadi. \n\n❓ Limon sharbati kislotami yoki ishqormi deb o\'ylaysiz?' },
    ],
  },
]

// Offline guided tutor: choose the best matching answer for a free-text question.
export function offlineTutor(question, lesson) {
  const text = (question || '').toLowerCase()
  const pools = lesson ? [lesson, ...LESSONS.filter((l) => l.id !== lesson.id)] : LESSONS
  for (const l of pools) {
    for (const item of l.qa) {
      if (item.k.some((kw) => text.includes(kw))) return item.a
    }
  }
  // keyword hit on a whole lesson → give its intro summary
  for (const l of pools) {
    if (l.keywords.some((kw) => text.includes(kw))) {
      return `Bu **${l.title}** mavzusiga tegishli. Keling, asosini ko'rib chiqaylik:\n\n${l.intro}`
    }
  }
  // Socratic fallback — still behaves like a patient teacher
  return `Yaxshi savol! Keling, birga fikrlaymiz 🤔\n\nMen quyidagi mavzular bo'yicha bosqichma-bosqich yordam bera olaman: **Fotosintez**, **Nyuton qonunlari**, **Kimyoviy reaksiyalar**.\n\nSavolingizni biroz aniqlashtiring — masalan "xlorofill nima vazifa bajaradi?" yoki "F = m·a qanday ishlaydi?" — shunda sizga qadam-baqadam tushuntirib beraman.`
}
