import { typo } from "@/lib/typography";

/**
 * Herr va Frau Streng — ovozli AI imtihonchi (ilova: Gapirish bo'limi). Matnlar ilovadagi tavsiflarga mos.
 * Kunlik limit soni yozilmaydi; ballar taxminiy va Goethe/telc bilan bog'liq emasligi doim aytiladi.
 */
export const strengIntro = typo({
  eyebrow: "Yangi · AI imtihonchi",
  title: "Herr va Frau Streng: javobingizni ovozdan eshitadigan qattiqqoʻl imtihonchi.",
  lead: "Nemischa gapirasiz — imtihonchi eshitadi, xatolaringiz ustidan oʻzbekcha hazil qiladi (sizning ustingizdan emas) va toʻgʻri variantni koʻrsatadi. Ustozni oʻzingiz tanlaysiz: Frau Streng yoki Herr Streng.",
  moodsTitle: "Kayfiyatini ham siz belgilaysiz",
  moods: [
    { title: "Muloyim", text: "Yengil hazil, «siz» deb murojaat." },
    { title: "Qattiq", text: "Quruq hazil, «sen» deb murojaat." },
    { title: "Jahldor", text: "Keskin hazil — faqat xatolar ustidan. Bir necha mashgʻulotdan keyin ochiladi." },
  ],
  modesTitle: "Besh xil mashq",
  modes: [
    { title: "Mashq", text: "Har javobdan keyin hazil, tuzatish va ball." },
    { title: "Imtihon", text: "Haqiqiy imtihondek: izohsiz va yordamsiz, baho oxirida." },
    { title: "Rolli oʻyin", text: "Hayotiy vaziyat: idora, shifokor, ish suhbati." },
    { title: "Blits", text: "60 soniya, tez savollar." },
    { title: "Talaffuz", text: "Gapni ovoz chiqarib oʻqiysiz — soʻzma-soʻz tahlil." },
  ],
  points: [
    { title: "Daraja va imtihon", text: "A1 dan C1 gacha, Goethe yoki telc formatida. Mashqda qismni oʻzingiz tanlaysiz, imtihonda hamma qismlar ketma-ket." },
    { title: "Olti mezon boʻyicha ball", text: "Vazifa, izchillik, soʻz boyligi, grammatika, talaffuz (taxminiy) va muloqot." },
    { title: "Yakuniy xulosa", text: "Kuchli tomonlaringiz, asosiy xatolar va keyingi qadamlar." },
    { title: "Ovoz yoki matn", text: "Gapirish noqulay joyda javobni yozib yuborasiz." },
  ],
  note: "Premium · kunlik limit bilan · 18 yoshdan. Javobingiz ovozi baholash uchun Google Gemini xizmatiga yuboriladi va saqlanmaydi. Ballar taxminiy: imtihonchi Goethe-Institut va telc bilan bogʻliq emas.",
  /** Maket — namuna suhbat (illyustratsiya): ekran o'quvchilar uchun bitta tavsif. */
  mock: {
    label:
      "Frau Streng bilan mashq namunasi: imtihonchi «Was haben Sie am Wochenende gemacht?» deb soʻraydi, foydalanuvchi «Ich habe ins Kino gegangen» deb javob beradi; imtihonchi «habe gegangen» xatosi ustidan hazil qiladi va «Ich bin ins Kino gegangen» deb tuzatadi. Pastda olti mezon boʻyicha namuna ballar.",
    tutor: "Frau Streng",
    session: "Qattiq · A2 · Mashq",
    question: "Was haben Sie am Wochenende gemacht?",
    answer: "Ich habe ins Kino gegangen.",
    roast: "«Habe gegangen»? Kinoga-ku yetib boribsan, lekin «sein» yoʻlda qolib ketibdi.",
    fixLabel: "Toʻgʻrisi",
    fix: { before: "Ich", wrong: "habe", right: "bin", after: "ins Kino gegangen." },
    rule: "gehen — harakat feʼli: Perfekt «sein» bilan yasaladi.",
    scoresTitle: "Ballar",
    scoresCaption: "Raqamlar — namuna.",
    overallLabel: "Umumiy ball",
    scores: [
      { label: "Vazifa", value: 82 },
      { label: "Izchillik", value: 74 },
      { label: "Soʻz boyligi", value: 68 },
      { label: "Grammatika", value: 55 },
      { label: "Talaffuz", value: 79 },
      { label: "Muloqot", value: 76 },
    ],
    overall: 72,
  },
} as const);
