import React from 'react'
import ToshkentYuridik from '../universitetlar/yuridikuniversitet.jpg'
import GalwardUniversiteti from '../universitetlar/galvarduniversitet.webp'
import InhaUniversiteti from '../universitetlar/InhaUniversiteti.jpg'
import Massachustvetuniversity from '../universitetlar/Massachustvetuniversity.jpg'
import TDTU from '../universitetlar/TDTU.png'
import TechnischeUniversitätMünchen from '../universitetlar/TechnischeUniversitätMünchen.jpg'
import Dizayn from '../universitetlar/dizyn.jpg'
import ParsonsSchoolofDesigncampus from '../universitetlar/ParsonsSchoolofDesigncampus.jpg'
import toshkenttibboyot from '../universitetlar/toshkenttibboyot.jpg'
import oxfortmedical from '../universitetlar/oxfortmedical.webp'
import vidalsasson from '../universitetlar/vidalsasson.jpg'
import caltech from '../universitetlar/caltech.jpg'
import toshketntransport from '../universitetlar/toshketntransport.jpg'
import KuehneLogistics from '../universitetlar/KuehneLogistics.avif'
import toshkentarxitektura from '../universitetlar/toshkentarxitektura.jpg'
import zurich from '../universitetlar/zurich.jpg'
import lecordon from '../universitetlar/lecordon.jpg'
import davlatakademiya from '../universitetlar/davaltboshqaruv.jpg'
import harvardkennedy from '../universitetlar/harwardkennedy.jpg'
import tdpu from '../universitetlar/tdpu.jpg'
import ucl from '../universitetlar/ucl.jpg'
import harbiybilimyurti from '../universitetlar/harbiybilimyurti.png'
import embryRiddle from '../universitetlar/embryRiddle.avif'
import aveda from '../universitetlar/aveda.jpg'
import ToshkentCulinary from '../universitetlar/uzbtashkentcularina.jpg'

import Culinary from '../universitetlar/cularina.jpg'
import TATU from '../universitetlar/Tatu.png'
import './qoshimchacsslar/Universitetlar.css'
// Universitetlar ro'yxati


const Universitetlar = () => {
const today = new Date().toLocaleDateString('uz-UZ', {
  
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
});

<p className="text-muted text-end mt-3" style={{ fontSize: '14px' }}>
  Ma'lumotlar oxirgi marta yangilangan: {today}
</p>

  const universityData = [
  // --- Advokatlik: O‘zbekiston ---
  {
    title: 'Toshkent Davlat Yuridik Universiteti',
    category: 'advokatlik',
    description: `Toshkent Davlat Yuridik Universiteti (TDYuU) O‘zbekistonning yuridik sohasi bo‘yicha yetakchi oliy ta’lim muassasasi hisoblanadi.
    Universitet xalqaro huquq, advokatura, jinoyat va fuqarolik huquqi kabi yo‘nalishlarga ixtisoslashgan.
    Shu bilan birga, xalqaro hamkorlikda faol ishtirok etib, zamonaviy huquqshunoslarni yetishtirib beradi.`,
    image: ToshkentYuridik,
    alt: 'Toshkent Yuridik Universiteti'
  },

  // --- Advokatlik: Jahon ---
  {
    title: 'Harvard Law School',
    category: 'advokatlik',
    description: `Harvard Law School — AQShning eng nufuzli yuridik fakulteti bo‘lib, dunyodagi eng mashhur huquqshunoslik maktablaridan biridir.
    Ushbu universitet ko‘plab dunyo yetakchilarini, sudyalarini va advokatlarini tayyorlab bergan. Harvard’dagi ta’lim tizimi analitik fikrlash,
    murakkab huquqiy muammolarni hal qilish va global miqyosda yuridik yetakchilik ko‘nikmalarini rivojlantirishga yo‘naltirilgan.`,
    image: GalwardUniversiteti,
    alt: 'Harvard Law School'
  },

  // --- Sun’iy intellekt (AI) ---
 {
  title: 'Inha Universiteti Toshkent',
  category: 'ai',
  description: `Inha Universiteti Toshkent (IUT) — Janubiy Koreya hamkorligida ochilgan, O‘zbekistonda IT va sun’iy intellekt (AI) sohalariga ixtisoslashgan
  eng ilg‘or universitetlardan biri. Ta’lim ingliz tilida olib boriladi va o‘qituvchilarning aksariyati xorijlik mutaxassislar. 
  Asosiy yo‘nalishlar: Kompyuter muhandisligi, Dasturiy injiniring, Data Science, AI va kiberxavfsizlik. 
  Bitiruvchilarning katta qismi Google, EPAM, Amazon, va boshqa texnologik kompaniyalarda ishlamoqda.`,
  image: InhaUniversiteti,
  alt: 'Inha Universiteti Toshkent'
}
,
{
  title: 'Massachusetts Institute of Technology (MIT)',
  category: 'ai',
  description: `MIT — dunyodagi eng kuchli texnika va innovatsion tadqiqotlar markazi. Sun’iy intellekt bo‘yicha MITning CSAIL 
  (Computer Science and Artificial Intelligence Laboratory) laboratoriyasi global yetakchi hisoblanadi. 
  Universitetda AI, Deep Learning, Natural Language Processing va Robototexnika yo‘nalishlarida chuqur o‘qituv tizimi mavjud. 
  Bitiruvchilari orasida Nobel sovrindorlari, Google va Dropbox asoschilari, OpenAI asoschilari ham bor.`,
  image: Massachustvetuniversity,
  alt: 'MIT (Massachusetts Institute of Technology)'
}
,

  // --- Avtomobil va sanoat texnologiyalari ---
{
  title: 'Toshkent Davlat Texnika Universiteti (TDTU)',
  category: 'avtomobil',
  description: `TDTU — O‘zbekistonda mashinasozlik, elektrotexnika, avtomobilsozlik va energetika yo‘nalishlarida yetakchi texnika universiteti.
  Universitet zamonaviy laboratoriyalar, texnopark va ishlab chiqarish bazalariga ega. Talabalar yuk mashinalari, elektrotransport, mexanika,
  va sanoat ishlab chiqarish yo‘nalishlarida chuqur bilim va amaliy ko‘nikma oladi. Bitiruvchilari UzAuto Motors, MAN Uzbekistan, GM Powertrain
  kabi yirik korxonalarda ishlaydi.`,
  image: TDTU,
  alt: 'Toshkent Davlat Texnika Universiteti'
}
,
{
  title: 'Technische Universität München (TUM)',
  category: 'avtomobil',
  description: `TUM — Germaniyaning va Yevropaning eng kuchli texnika universitetlaridan biri bo‘lib, avtomobilsozlik, yuk mashinalari,
  elektrotransport va sanoat avtomatlashtirish sohalariga ixtisoslashgan. “Automotive Engineering”, “Heavy Vehicle Systems”, 
  “AI for Mobility”, va “Mechatronics” kabi zamonaviy o‘quv yo‘nalishlari mavjud. BMW, MAN, Mercedes-Benz, Siemens kabi yirik kompaniyalar 
  bilan doimiy hamkorlikda ishlab, talabalarni real loyihalarda ishtirok ettiradi. Bitiruvchilari Germaniya va Yevropadagi yetakchi ishlab chiqaruvchilarda 
  faoliyat yuritadi.`,
  image: TechnischeUniversitätMünchen,
  alt: 'Technische Universität München (TUM)'
},// --- Dizayn va moda bo‘yicha: O‘zbekiston ---
{
  title: 'Toshkent To‘qimachilik va Yengil Sanoat Instituti (TTYSI)',
  category: 'dizayn',
  description: `TTYSI — O‘zbekistonda moda dizayni, kiyim konstruksiyasi va yengil sanoat texnologiyalari bo‘yicha yetakchi oliygoh hisoblanadi. 
  “Kiyim dizayni”, “Moda sanoati”, “Tekstil injiniringi” yo‘nalishlari mavjud. Bitiruvchilari O‘zbekistondagi moda brendlari, tikuv fabrikalari va xalqaro ko‘rgazmalarda faol ishtirok etmoqda.`,
  image: Dizayn,
  alt: 'Toshkent To‘qimachilik va Yengil Sanoat Instituti'
},

// --- Dizayn va moda bo‘yicha: Jahon ---
{
  title: 'Parsons School of Design (Nyu-York, AQSh)',
  category: 'dizayn',
  description: `Parsons — dunyodagi eng mashhur moda dizayn maktablaridan biri bo‘lib, AQShdagi The New School universiteti tarkibiga kiradi. 
  Bu yerda “Fashion Design”, “Sustainable Fashion”, “Textile Innovation” kabi zamonaviy yo‘nalishlar mavjud.
  Parsons xalqaro miqyosda tan olingan bakalavr (BFA — Bachelor of Fine Arts) va magistratura (MFA — Master of Fine Arts) darajalarini beradi. 
  Bitiruvchilari: Donna Karan, Marc Jacobs, Tom Ford kabi mashhur dizaynerlar. 
  Talabalar global moda industriyasiga to‘g‘ridan-to‘g‘ri kirish imkoniyatiga ega, shuningdek, diplomlari AQSh va boshqa ko‘plab davlatlarda tan olinadi.`,
  image: ParsonsSchoolofDesigncampus,
  alt: 'Parsons School of Design'
},

// --- Tibbiyot: O‘zbekiston ---
{
  title: 'Toshkent Tibbiyot Akademiyasi (TTA)',
  category: 'tibbiyot',
  description: `TTA — O‘zbekistonda tibbiyot sohasidagi yetakchi oliy o‘quv yurti bo‘lib, “Davolash ishi”, “Pediatriya”, 
  “Stomatologiya”, “Farmatsiya”, va “Jarrohlik” yo‘nalishlarida mutaxassislar tayyorlaydi. 
  Bitiruvchilari klinik ordinatura, magistratura va PhD bosqichlariga o‘tib, respublika bo‘ylab shifokor bo‘lib ishlaydi.`,
  image: toshkenttibboyot,
  alt: 'Toshkent Tibbiyot Akademiyasi'
},

// --- Tibbiyot: Jahon ---
{
  title: 'University of Oxford – Medical Sciences Division',
  category: 'tibbiyot',
  description: `Oxford Universitetining Tibbiyot fakulteti dunyo miqyosida eng ilg‘orlaridan biri bo‘lib, 
  klinik tadqiqotlar, biologiya, genetika, va xalqaro sog‘liqni saqlash yo‘nalishlari bilan mashhur. 
  Bitiruvchilari xalqaro tibbiyot markazlarida, ilmiy laboratoriyalarda va xalqaro tashkilotlarda ishlamoqda.`,
  image: oxfortmedical,
  alt: 'University of Oxford Medical School'
},{
  title: 'Vidal Sassoon Academy',
  category: 'go‘zallik / soch stilistikasi',
  description: `Vidal Sassoon Academy — dunyo bo‘yicha eng nufuzli soch stilistikasi va go‘zallik san’ati maktablaridan biridir.
  Akademiya professional soch bo‘yash, kesish, model yaratish va innovatsion uslublarni o‘rgatadi.
  London, Los-Anjeles kabi shaharlarda filiallari mavjud bo‘lib, u yerda o‘qigan mutaxassislar xalqaro darajada tan olinadi.`,
  image: vidalsasson,
  alt: 'Vidal Sassoon Academy'
}
,
{
  title: 'Toshkent Davlat Texnika Universiteti',
  category: 'astronomiya / texnika',
  description: `Toshkent Davlat Texnika Universiteti (TDTU) O‘zbekistonda texnika, fizika, va muhandislik yo‘nalishlari bo‘yicha yetakchi oliy ta’lim muassasasidir.
  Astronomiyaga yaqin bo‘lgan yo‘nalishlar — aerokosmik muhandislik, fizika-texnika, va kvant texnologiyalari orqali talabalar koinotga oid fanlarga tayyorlanadi.
  TDTU mezunlari ilmiy-tadqiqot institutlari va xalqaro kosmik loyihalarda ishtirok etish imkoniyatiga ega.`,
  image: TDTU,
  alt: 'Toshkent Davlat Texnika Universiteti'
},
{
  title: 'California Institute of Technology (Caltech)',
  category: 'astronomiya / astrofizika',
  description: `Caltech — AQShning Kaliforniya shtatida joylashgan, dunyodagi eng nufuzli ilmiy-texnik universitetlardan biri.
  U astrofizika, astronomiya, kosmik muhandislik va nazariy fizika sohalarida ilg‘or tadqiqotlar olib boradi.
  Caltech NASA bilan bevosita hamkorlikda ishlaydi va talabalariga Jet Propulsion Laboratory (JPL) orqali kosmik loyihalarda ishtirok etish imkonini beradi.`,
  image: caltech,
  alt: 'California Institute of Technology (Caltech)'
},
{
  title: 'Toshkent Davlat Transport Universiteti',
  category: 'transport / logistika',
  description: `Toshkent Davlat Transport Universiteti — O‘zbekistonda transport, logistika va yo‘l muhandisligi sohalarida yetakchi oliy o‘quv yurti hisoblanadi.
  Bu yerda yuk tashish tizimlari, temir yo‘l va avtomobil transporti, logistika texnologiyalari, hamda transport menejmenti o‘qitiladi.
  Bitiruvchilar xalqaro yuk tashish, bojxona, aviatsiya va logistika kompaniyalarida faoliyat yuritishadi.`,
  image: toshketntransport,
  alt: 'Toshkent Davlat Transport Universiteti'
},
{
  title: 'Kühne Logistics University',
  category: 'logistika / yetkazib berish',
  description: `Kühne Logistics University — Germaniyaning Gamburg shahrida joylashgan va butunlay logistika, yetkazib berish zanjiri (supply chain) va transport menejmentiga ixtisoslashgan xususiy universitetdir.
  Bu universitet xalqaro yuk tashish, omborxona menejmenti, raqamli logistika va strategik ta’minot tizimlarini chuqur o‘rgatadi.
  KLU bitiruvchilari global kompaniyalar, portlar, aviakompaniyalar va multimodal tashish tizimlarida ishlashadi.`,
  image: KuehneLogistics,
  alt: 'Kühne Logistics University'
},
{
  title: 'Toshkent Arxitektura-Qurilish Instituti',
  category: 'arxitektura / shaharsozlik',
  description: `Toshkent Arxitektura-Qurilish Instituti (TAQI) — O‘zbekistonda arxitektura, qurilish muhandisligi va shaharsozlik bo‘yicha yetakchi oliy ta’lim muassasalaridan biridir.
  Institutda ko‘p qavatli binolar loyihalash, hududiy rejalashtirish, ekologik dizayn va zamonaviy arxitektura uslublari o‘rgatiladi.
  Bitiruvchilar arxitektor, loyiha muhandisi yoki shahar rejalashtirish bo‘yicha mutaxassis sifatida faoliyat yuritadilar.`,
  image: toshkentarxitektura,
  alt: 'Toshkent Arxitektura-Qurilish Instituti'
},{
  title: 'ETH Zurich',
  category: 'qurilish muhandisligi / arxitektura',
  description: `ETH Zurich — Shveytsariyaning eng yirik texnika universiteti bo‘lib, arxitektura va qurilish muhandisligi bo‘yicha dunyodagi eng ilg‘or oliygohlardan biridir.
  Universitet ekologik shaharlar, zamonaviy inshootlar, yer silkinishlariga bardoshli arxitektura va “smart city” loyihalari ustida ishlaydigan muhandislar va dizaynerlarni tayyorlaydi.
  Bitiruvchilari global miqyosda arxitektura kompaniyalari, hukumat loyihalari va ilmiy markazlarda ishlashadi.`,
  image: zurich,
  alt: 'ETH Zurich University'
},

{
  title: 'Aveda Institute',
  category: 'go‘zallik / xalqaro cosmetology',
  description: `Aveda Institute — go‘zallik va salon san’ati bo‘yicha dunyodagi eng nufuzli ta’lim tarmoqlaridan biri. 1977-yilda AQShda asos solingan bo‘lib, bugungi kunda Shimoliy Amerika, Yevropa, Osiyo va Avstraliyada o‘quv markazlari mavjud. 
  Aveda o‘quv dasturlari ekologik toza, tabiatga zarar yetkazmaydigan yondashuvlarga asoslangan. Talabalar soch kesish, rang berish, makiyaj, teri parvarishi, SPA texnikalari va mijoz bilan ishlash madaniyatini chuqur o‘rganadilar.
  Bitiruvchilari dunyodagi eng nufuzli salonlar, SPA markazlar va go‘zallik brendlarida faoliyat yuritishadi.`,
  image: aveda,
  alt: 'Aveda Institute – xalqaro go‘zallik akademiyasi'
}
,
{
  "title": "Le Cordon Bleu Toshkent",
  "category": "oshpazlik / xalqaro culinary",
  "description": "Le Cordon Bleu Toshkent — oshpazlik va gastronomiya san’ati bo‘yicha xalqaro miqyosdagi nufuzli ta’lim muassasasi. 2025-yilda Toshkentda ochilishi rejalashtirilgan. Ushbu maktab zamonaviy uskunalar, ilg‘or texnologiyalar va yuqori sifatli o‘quv dasturlari bilan jihozlangan.\nTalabalar oshpazlik san’ati, patisserie, desertlar tayyorlash va mehmonxona boshqaruvi bo‘yicha chuqur bilim olishadi. Amaliy mashg‘ulotlar va professional ustozlar qo‘llab-quvvatlashi bilan talabalar dunyo miqyosida raqobatbardosh oshpaz bo‘lib yetishadi.\nBitiruvchilari nafaqat O‘zbekistonda, balki xalqaro restoranlar va oshxonalarda muvaffaqiyat qozonish imkoniyatiga ega.",
  "image": ToshkentCulinary,
  "alt": "Le Cordon Bleu Toshkent – xalqaro oshpazlik akademiyasi"
}

,
{
  "title": "Culinary Institute of America (CIA), AQSh",
  "category": "oshpazlik / xalqaro culinary",
  "description": "Culinary Institute of America (CIA) — dunyoning eng nufuzli oshpazlik ta’lim muassasalaridan biri. 1946-yilda AQShda tashkil etilgan. Hozirda Nyu-York, Kaliforniya, Texas va Singapurda filiallari mavjud.\nTalabalar oshpazlik san’ati, patisserie, desertlar tayyorlash, professional oshxona boshqaruvi va restoran menejmenti bo‘yicha chuqur bilim oladilar. Amaliy mashg‘ulotlar va sanoat bilan hamkorlik orqali bitiruvchilar dunyo miqyosida raqobatbardosh oshpazlar bo‘lib yetishadi.\nBitiruvchilari Michelin yulduzli restoranlar va nufuzli oshxonalarda faoliyat yuritadi, oshpazlik san’atini yangi darajaga olib chiqadi.",
  "image": Culinary,
  "alt": "Culinary Institute of America (CIA) – xalqaro oshpazlik akademiyasi"
}

,
{
  title: 'Prezident huzuridagi Davlat boshqaruvi akademiyasi',
  category: 'davlat boshqaruvi / siyosat',
  description: `Ushbu akademiya O‘zbekistondagi yuqori martabali davlat xizmatchilarini tayyorlashga ixtisoslashgan muassasa hisoblanadi.
  Bu yerda vazirliklar, hokimliklar va davlat tashkilotlari uchun strategik rejalashtirish, boshqaruv, siyosiy kommunikatsiya va menejment bo‘yicha maxsus kurslar mavjud.
  Bitiruvchilar ko‘pincha davlatning rahbar lavozimlarida faoliyat yuritadilar.`,
  image: davlatakademiya, // rasm nomi kerak bo'ladi
  alt: 'Davlat boshqaruvi akademiyasi'
},
{
  title: 'Harvard Kennedy School',
  category: 'siyosat / davlat boshqaruvi',
  description: `Harvard Kennedy School — AQShdagi eng nufuzli davlat siyosati va boshqaruvi maktabi bo‘lib, dunyo bo‘ylab ko‘plab prezidentlar, bosh vazirlar va diplomatlarni tayyorlab bergan.
  Bu yerda davlat siyosati, iqtisodiy strategiya, xavfsizlik, global rahbarlik va demokratik boshqaruv yo‘nalishlari chuqur o‘rganiladi.
  Bitiruvchilari BMT, NATO, AQSh hukumati va boshqa xalqaro tashkilotlarda faoliyat yuritadilar.`,
  image: harvardkennedy, // kerakli rasm fayli
  alt: 'Harvard Kennedy School'
},
{
  title: 'Toshkent Davlat Pedagogika Universiteti (TDPU)',
  category: 'pedagogika / o‘qituvchilik',
  description: `TDPU — O‘zbekistonda o‘qituvchilar tayyorlaydigan eng yirik va qadimiy universitetlardan biri.
  Bu yerda matematika, fizika, biologiya, tarix, boshlang‘ich ta’lim, maktabgacha ta’lim, maxsus pedagogika, va psixologiya yo‘nalishlari bo‘yicha malakali pedagoglar yetishtiriladi.
  Amaliyot darslari maktab va litseylarda o‘tkaziladi.`,
  image: tdpu, // rasm nomini siz kiritasiz
  alt: 'Toshkent Davlat Pedagogika Universiteti'
},
{
  title: 'UCL – Institute of Education',
  category: 'ta’lim / pedagogika',
  description: `UCL Institute of Education — Buyuk Britaniyada joylashgan va pedagogika bo‘yicha dunyo reytingida birinchi o‘rinda turadi.
  Bu yerda maktab o‘qituvchilari, ta’lim sohasidagi tadqiqotchilar va rahbarlar tayyorlanadi.
  Innovatsion metodlar, sinf boshqaruvi, maxsus ehtiyojli o‘quvchilar bilan ishlash yo‘nalishlari mavjud.`,
  image: ucl, // rasm kerak bo'ladi
  alt: 'UCL Institute of Education'
},{
  title: "O‘zbekiston Respublikasi Oliy Harbiy Aviatsiya Bilim Yurti",
  category: "uchuvchilik / aviatsiya muhandisligi",
  description: `Avval Milliy aviatsiya instituti deb atalgan bu muassasa hozirda O‘zbekiston Respublikasi Oliy Harbiy Aviatsiya Bilim Yurti sifatida faoliyat yuritadi.
  Kursantlar samolyot va vertolyot uchuvchiligi, havo harakatini boshqarish, aviatsiya muhandisligi va texnik xizmat mutaxassisliklari bo‘yicha tayyorlanadi.
  Bilim yurti zamonaviy infratuzilma, trenajyorlar, amaliy poligon bilan jihozlangan, ilmiy va ta’lim metodik materiali rivojlangan.`,
  image: harbiybilimyurti, // sizda mavjud rasm fayli nomi
  alt: "Oliy Harbiy Aviatsiya Bilim Yurti"
}
 
,
{
  title: "Embry–Riddle Aeronautical University",
  category: "uchuvchilik / aviatsiya muhandisligi",
  description: `Embry–Riddle Aeronautical University (ERAU) dunyodagi eng nufuzli aviatsiya va aerokosmik universitetlardan biri hisoblanadi.
  Universitet pilotlik, havo harakatini boshqarish, aerokosmik muhandislik, aviatsiya xavfsizligi va texnik xizmat yo‘nalishlarida yetakchi hisoblanadi.
  ERAU zamonaviy trenajyorlar, aviatsion laboratoriyalar va ilmiy markazlarga ega.`,
  image: embryRiddle, // siz yuklagan rasm fayli nomi bo‘yicha
  alt: "Embry-Riddle Aeronautical University binosi"
},
{
  title: "Toshkent Axborot Texnologiyalari Universiteti",
  category: "IT ta’lim",
  description: `🎓 Toshkent Axborot Texnologiyalari Universiteti (TATU) — O‘zbekistonda IT sohasining yuragi hisoblanadi. 
Bu universitet nafaqat bilim, balki kelajakni yaratadigan kuchli dasturchilarni yetishtiruvchi maskandir.  

Nega TATU?  
- Bu yerda siz dasturlashning barcha yo‘nalishlarini — web, mobil, dasturiy injiniring, kiberxavfsizlik, sun’iy intellektni o‘rganasiz.  
- O‘quv jarayonida zamonaviy laboratoriyalar, amaliy mashg‘ulotlar va real loyihalar asosida bilim beriladi.  
- TATU bitiruvchilari bugun nafaqat O‘zbekistonda, balki dunyo bo‘ylab yirik kompaniyalarda (Google, Microsoft, EPAM, Yandex va boshqalar) ishlamoqda.  

 Agar sizning orzuyingiz — zamonaviy dasturchi bo‘lish, global IT bozorida o‘z o‘rningizni topish bo‘lsa, TATU siz uchun to‘g‘ri tanlovdir. 
Bu yerda boshlangan yo‘l sizni kuchli mutaxassis va kelajakning texnologiya yetakchisiga aylantiradi!`,
  image: TATU,
  alt: "Toshkent Axborot Texnologiyalari Universiteti logotipi"
}
,
{
  title: "Massachusetts Institute of Technology",
  category: "Dunyoning eng yaxshi IT universitetlari",
  description: `🌍 Massachusetts Institute of Technology (MIT) — dunyodagi eng nufuzli va innovatsion universitetlardan biridir. 
MIT kompyuter fanlari, dasturlash, sun’iy intellekt va texnologiyalar bo‘yicha **1-raqamli universitet** sifatida tan olingan.  

 MIT afzalliklari:  
- Bu yerda eng ilg‘or dasturlash yo‘nalishlari — AI, Big Data, Kiberxavfsizlik, Web va Mobil dasturlash o‘qitiladi.  
- Talabalarga nazariya bilan bir qatorda amaliyot, startap va global loyihalarda qatnashish imkoniyati beriladi.  
- MIT bitiruvchilari Google, Apple, Tesla, Microsoft kabi eng yirik texnologik kompaniyalarda ishlaydi yoki o‘z kompaniyasini yaratadi.  

 MIT — bu nafaqat universitet, balki **kelajakni yaratadigan markaz**. Agar siz orzuingizni cheksiz imkoniyatlarga aylantirmoqchi bo‘lsangiz, MIT — ideal manzildir. 
Bu yerda boshlanadigan ta’lim sizni dunyodagi eng kuchli dasturchilar safidan joy olishingizga yordam beradi.`,
  image: Massachustvetuniversity,
  alt: "Massachusetts Institute of Technology logotipi"
}
,















]

return (
  <div className="bg-light py-5 d-flex justify-content-center">
    <div
      className="bg-white rounded shadow p-4 overflow-auto custom-container"
      style={{
        width: '90%',
        height: '120vh',
      }}
    >
      <h2 className="text-center mb-4 fw-bold custom-title">
        Xar bir inson o'z baxtining memoridur
      </h2>

      {universityData.map((uni, index) => (
        <div
          key={index}
          className="rounded border mb-4 overflow-hidden shadow-sm custom-card"
          style={{ backgroundColor: '#fdfdfd' }}
        >
          <div className="row align-items-center g-0 custom-row">
            <div className="col-md-8 p-4 custom-text-col">
              <h2 className="fw-bold mb-2 fs-4 custom-card-title">{uni.title}</h2>
              <p className="text-muted fs-6 mb-0 custom-card-description">
                {uni.description}
              </p>
              <p
                className="text-muted text-end mt-3 custom-date"
                style={{ fontSize: '14px' }}
              >
                Ma'lumotlar yozilgan kun: {today}
              </p>
            </div>
            <div className="col-md-4 custom-image-col">
              <img
                src={uni.image}
                alt={uni.alt}
                className="img-fluid w-100 custom-card-image"
                style={{ height: '280px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);



}

export default Universitetlar
