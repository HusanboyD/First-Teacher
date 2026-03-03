// import React, { useEffect, useState } from 'react';
// import { Link } from 'react-router-dom';
// import 'bootstrap/dist/css/bootstrap.min.css';

// // Logos
// import Onavabolar from '../Logo/onabolar22Photoroom.png';
// import OtavaQiz from '../Logo/otavaqiz2Photoroom.png';
// import Usa from '../Logo/usa.png';

// // ---------------- FAN MEDALLAR ----------------
// import Math from '../medaltransparent/sss42.png';
// import Math1 from '../medaltransparent/sss41.png';
// import Math2 from '../medaltransparent/sss40.png';

// import Motherlanguage from '../medaltransparent/sss43.png';
// import Motherlanguage1 from '../medaltransparent/sss45.png';
// import Motherlanguage2 from '../medaltransparent/sss44.png';

// import Literature from '../medaltransparent/sss46.png';
// import Literature1 from '../medaltransparent/sss47.png';
// import Literature2 from '../medaltransparent/sss48.png';

// import EnglishLanguage from '../medaltransparent/sss49.png';
// import EnglishLanguage1 from '../medaltransparent/sss50.png';
// import EnglishLanguage2 from '../medaltransparent/sss51.png';

// // ---------------- KASB MEDALLAR ----------------
// import SunniyIntelek from '../medaltransparent/aisese.jpg';
// import SunniyIntelek1 from '../medaltransparent/aise.webp';
// import SunniyIntelek2 from '../medaltransparent/aisPhotoroom.png';

// import lawyer from '../medaltransparent/Photoroom.png';
// import lawye1 from '../medaltransparent/sss1.png';
// import lawye2 from '../medaltransparent/sss2.png';

// import Judge from '../medaltransparent/sss3.png';
// import Judge1 from '../medaltransparent/sss4.png';
// import Judge2 from '../medaltransparent/sss5.png';

// import Carmaker from '../medaltransparent/car.png';
// import Carmaker1 from '../medaltransparent/car1.png';
// import Carmaker2 from '../medaltransparent/car2.png';

// import hairdress from '../medaltransparent/sss8.png';
// import hairdress1 from '../medaltransparent/sss9.png';
// import hairdress2 from '../medaltransparent/sss11.png';

// import doctor from '../medaltransparent/sss12.png';
// import doctor1 from '../medaltransparent/sss14.png';
// import doctor2 from '../medaltransparent/sss15.png';

// import dressmaker from '../medaltransparent/sss16.png';
// import dressmaker1 from '../medaltransparent/sss17.png';
// import dressmaker2 from '../medaltransparent/sss18.png';

// import Kostmonaft from '../medaltransparent/sss19.png';
// import Kostmonaft1 from '../medaltransparent/sss20.png';
// import Kostmonaft2 from '../medaltransparent/sss21.png';

// import Logisticscompany from '../medaltransparent/sss22.png';
// import Logisticscompany1 from '../medaltransparent/sss23.png';
// import Logisticscompany2 from '../medaltransparent/sss24.png';

// import BuildCompany from '../medaltransparent/sss25.png';
// import BuildCompany1 from '../medaltransparent/sss26.png';
// import BuildCompany2 from '../medaltransparent/sss27.png';

// import Headchef from '../medaltransparent/sss28.png';
// import Headchef1 from '../medaltransparent/sss29.png';
// import Headchef2 from '../medaltransparent/sss30.png';

// import Lidership from '../medaltransparent/sss31.png';
// import Lidership1 from '../medaltransparent/sss32.png';
// import Lidership2 from '../medaltransparent/sss33.png';

// import Teacher from '../medaltransparent/sss34.png';
// import Teacher1 from '../medaltransparent/sss35.png';
// import Teacher2 from '../medaltransparent/sss36.png';

// import Thepilot from '../medaltransparent/sss37.png';
// import Thepilot1 from '../medaltransparent/sss38.png';
// import Thepilot2 from '../medaltransparent/sss39.png';

// // FANLAR
// const fanlar = ['Matematika', 'Ona tili', "O`qish", 'Ingliz tili'];

// const fanMedals = {
//   Matematika: [
//     { img: Math, title: 'Hisob Dahosi' },
//     { img: Math1, title: 'Raqamlar Sehrgari' },
//     { img: Math2, title: 'Formulalar Qirollari' }
//   ],
//   'Ona tili': [
//     { img: Motherlanguage, title: 'So‘z Sehrgari' },
//     { img: Motherlanguage1, title: 'Lug‘at Boyligi G‘olibi' },
//     { img: Motherlanguage2, title: 'Asliyatni Asrovchi' }
//   ],
//   "O`qish": [
//     { img: Literature, title: 'Bayon Ustasi' },
//     { img: Literature1, title: 'Badiiy Musavvir' },
//     { img: Literature2, title: 'She’riyat Sehrgari' }
//   ],
//   'Ingliz tili': [
//     { img: EnglishLanguage, title: 'Language Explorer' },
//     { img: EnglishLanguage1, title: 'Grammar Genius' },
//     { img: EnglishLanguage2, title: 'Fluency Master' }
//   ]
// };

// // KASBLAR
// const kasblar = [
//   'Advokat', 'Sudya', 'Avtomobil ishlab chiqarish Biznesi',
//   'Shifokor', 'Moda dizayneri', 'Kosmonavt', 'Logistika Biznesi',
//   'Qurilish Biznesi', 'Salon Biznesi', 'Bosh oshpaz',
//   'Senator', 'Ustoz', 'Uchuvchi', 'Developer'
// ];

// const kasbMedals = {
//   Developer: [
//     { img: SunniyIntelek, title: 'Intellekt Muxandisi' },
//     { img: SunniyIntelek1, title: 'Kodli Dunyoga Nishoni' },
//     { img: SunniyIntelek2, title: 'Kod Sehrgari' }
//   ],
//   Advokat: [
//     { img: lawyer, title: 'Adolat himoyachisi' },
//     { img: lawye1, title: 'Sud zali sardori' },
//     { img: lawye2, title: 'Kasbiy halollik Nishoni' }
//   ],
//   Sudya: [
//     { img: Judge, title: 'Adolatli Nishoni' },
//     { img: Judge1, title: 'Qonun Bilindoni' },
//     { img: Judge2, title: 'Adolat eshigi' }
//   ],
//   'Avtomobil ishlab chiqarish Biznesi': [
//     { img: Carmaker, title: 'Tezlik Injeneri' },
//     { img: Carmaker1, title: 'Innovatsion Yaratuvchi' },
//     { img: Carmaker2, title: 'Ovozsiz Harakat Ustasi' }
//   ],
//   'Salon Biznesi': [
//     { img: hairdress, title: 'Mijozni yangilovchi' },
//     { img: hairdress1, title: 'Go‘zallik ilhomi' },
//     { img: hairdress2, title: 'Arxitektura Fantastika' }
//   ],
//   Shifokor: [
//     { img: doctor, title: 'Vijdonli shifokor' },
//     { img: doctor1, title: 'Tashxis ustasi' },
//     { img: doctor2, title: 'Kasbining Fidoyisi' }
//   ],
//   'Moda dizayneri': [
//     { img: dressmaker, title: 'Trendlar Egasi' },
//     { img: dressmaker1, title: 'Liboslar sehrgari' },
//     { img: dressmaker2, title: 'Mijozning orzusi' }
//   ],
//   Kosmonavt: [
//     { img: Kostmonaft, title: 'Yulduzlar orasida' },
//     { img: Kostmonaft1, title: 'Fazoviy lider' },
//     { img: Kostmonaft2, title: 'Sayyoralar Egalovchisi' }
//   ],
//   'Logistika Biznesi': [
//     { img: Logisticscompany, title: 'Yo‘nalishlar donishmandi' },
//     { img: Logisticscompany1, title: 'Dunyoning jon tomiri' },
//     { img: Logisticscompany2, title: 'Ishonchli Hamkor' }
//   ],
//   'Qurilish Biznesi': [
//     { img: BuildCompany, title: 'Poytaxtlar Quruvchisi' },
//     { img: BuildCompany1, title: 'Xalq Parvar Kampaniya' },
//     { img: BuildCompany2, title: 'Ishonchli Quruvchi' }
//   ],
//   'Bosh oshpaz': [
//     { img: Headchef, title: 'Ta’m ustasi' },
//     { img: Headchef1, title: 'Dekoratsiya ustasi' },
//     { img: Headchef2, title: 'Zamonasining Povuri' }
//   ],
//   Senator: [
//     { img: Lidership, title: 'Xalq Ovozi' },
//     { img: Lidership1, title: 'Murosa Ustasi' },
//     { img: Lidership2, title: 'Millat Nuri' }
//   ],
//   Ustoz: [
//     { img: Teacher, title: 'Kelajak Me’mori' },
//     { img: Teacher1, title: 'Nutq Sehrgari' },
//     { img: Teacher2, title: 'Dono Yo‘lko‘rsatuvchi' }
//   ],
//   Uchuvchi: [
//     { img: Thepilot, title: 'Yulduzli Yo‘nalish' },
//     { img: Thepilot1, title: 'Samoviy Afsona' },
//     { img: Thepilot2, title: 'Osmon Texnologi' }
//   ]
// };

// const TestPage = () => {
//   const [isRotating, setIsRotating] = useState(false);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setIsRotating(true);
//       setTimeout(() => setIsRotating(false), 1000);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   const renderButtons = (type, name) => (
//     <div className="d-flex gap-2 mb-2">
//       <Link to={`/kitobpage?type=${type}&name=${encodeURIComponent(name)}`} className="btn btn-sm btn-outline-primary">
//         📄 Kitob
//       </Link>
//       <Link to={`/testlar?type=${type}&name=${encodeURIComponent(name)}`} className="btn btn-sm btn-outline-success">
//         📝 Test
//       </Link>
//     </div>
//   );

//   const renderMedals = (medals) => (
//     <div className="d-flex flex-wrap mt-1">
//       {medals.map((medal, i) => (
//         <div key={i} className="text-center" style={{ width: '33.33%', padding: '10px', color: "#FFB606", fontSize: "18px" }}>
//           <img src={medal.img} alt={medal.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} className={isRotating ? 'rotating' : ''} />
//           <div className="small mt-1 d-flex justify-content-center">
//             {medal.title.split('').map((harf, idx) => (
//               <span key={idx} className={isRotating ? 'rotating-letter' : ''} style={{ display: 'inline-block', marginRight: '2px' }}>
//                 {harf}
//               </span>
//             ))}
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <div className="container-fluid vh-100 mt-5">
//       <div className="row h-100">
//         {/* Sidebar */}
//         <div className="col-md-2 bg-primary text-white p-3" style={{ overflowY: 'auto', height: '100vh' }}>
//           <h4 className="fw-bold">Fanlar</h4>
//           <ul className="list-unstyled mt-4">
//             {fanlar.map((fan, index) => (
//               <li key={index} className="fs-5 mb-2 fan-item">
//                 <a
//                   href="#"
//                   className="text-white text-decoration-none d-block"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     const id = `fan-${fan.replace(/\s+/g, '-')}`;
//                     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' , block: 'center'});
//                   }}
//                 >
//                   {fan === 'Ingliz tili' ? (
//                     <span className="d-flex align-items-center gap-2">
//                       <img src={Usa} alt="USA" style={{ width: '24px', height: '24px' }} />
//                       {fan}
//                     </span>
//                   ) : fan}
//                 </a>
//               </li>
//             ))}

//             <li className="fs-5 mt-3 fw-bold">🛠 Kasb ko'nikmalar</li>
//             {kasblar.map((kasb, index) => (
//               <li key={index} className="fs-5 mb-2">
//                 <a
//                   href="#"
//                   className="text-white text-decoration-none d-block kasb-link"
//                   onClick={(e) => {
//                     e.preventDefault();
//                     const id = `kasb-${kasb.replace(/\s+/g, '-')}`;
//                     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
//                   }}
//                 >
//                   {kasb}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* Main */}
//         <div className="col-md-10 bg-light p-4" style={{ height: '100vh', overflowY: 'auto' }}>
//           <div className="d-flex justify-content-between align-items-center mb-4">
//             <img src={Onavabolar} style={{ width: '400px', height: '200px', objectFit: 'cover' }} alt="Ona va bola" />
//             <div className="text-center px-4" style={{ maxWidth: '800px' }}>
//               <h1 className="fw-bold mb-3 textgold">🎓 Bilim bo‘stoni</h1>
//               <p className=" text-muted w-100 text-center">
//                 Har bir bola — kelajak poydevori. "Bilim bo‘stoni" esa ularning orzulariga qanot bag‘ishlaydi. Har bir o‘qilgan sahifa — kelajakka qadam, har bir test — o‘ziga ishonch, har bir medal — mehnat mevasi!
//               </p>
//             </div>
//             <img src={OtavaQiz} style={{ width: '300px', height: '150px', objectFit: 'cover' }} alt="Ota va qiz" />
//           </div>

//           <div className="row">
//             {/* FANLAR */}
//             <div className="col-md-6">
//               <h4 className="mb-3 fw-bold">📘 Fanlar</h4>
//               <p>Kitobni o‘qing, testni bajaring va medalga ega bo‘ling</p>
//               {fanlar.map((fan, idx) => (
//                 <div key={idx} id={`fan-${fan.replace(/\s+/g, '-')}`} className="card mb-3 shadow-sm">
//                   <div className="card-body">
//                     <h5>{fan}</h5>
//                     {renderButtons("fan", fan)}
//                     <strong>🎖 Medallar:</strong>
//                     {renderMedals(fanMedals[fan] || [])}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* KASBLAR */}
//             <div className="col-md-6">
//               <h4 className="mb-3 fw-bold">🛠 Kasblar</h4>
//               <p>Kitobni o‘qing, testni bajaring va medalga ega bo‘ling</p>
//               {kasblar.map((kasb, idx) => (
//                 <div key={idx} id={`kasb-${kasb.replace(/\s+/g, '-')}`} className="card mb-3 shadow-sm">
//                   <div className="card-body">
//                     <h5>{kasb}</h5>
//                     {renderButtons("kasb", kasb)}
//                     <strong>🎖 Medallar:</strong>
//                     {renderMedals(kasbMedals[kasb] || [])}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TestPage;
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './qoshimchacsslar/TestPage.css';

// Logos
import Onavabolar from '../Logo/onabolar22Photoroom.png';
import OtavaQiz from '../Logo/otavaqiz2Photoroom.png';
import Usa from '../Logo/usa.png';

// ---------------- FAN MEDALLAR ----------------
import Math from '../medaltransparent/sss42.png';
import Math1 from '../medaltransparent/sss41.png';
import Math2 from '../medaltransparent/sss40.png';

import Motherlanguage from '../medaltransparent/sss43.png';
import Motherlanguage1 from '../medaltransparent/sss45.png';
import Motherlanguage2 from '../medaltransparent/sss44.png';

import Literature from '../medaltransparent/sss46.png';
import Literature1 from '../medaltransparent/sss47.png';
import Literature2 from '../medaltransparent/sss48.png';

import EnglishLanguage from '../medaltransparent/sss49.png';
import EnglishLanguage1 from '../medaltransparent/sss50.png';
import EnglishLanguage2 from '../medaltransparent/sss51.png';

// ---------------- KASB MEDALLAR ----------------
import SunniyIntelek from '../medaltransparent/aisese.jpg';
import SunniyIntelek1 from '../medaltransparent/aise.webp';
import SunniyIntelek2 from '../medaltransparent/aisPhotoroom.png';

import lawyer from '../medaltransparent/Photoroom.png';
import lawye1 from '../medaltransparent/sss1.png';
import lawye2 from '../medaltransparent/sss2.png';

import Judge from '../medaltransparent/sss3.png';
import Judge1 from '../medaltransparent/sss4.png';
import Judge2 from '../medaltransparent/sss5.png';

import Carmaker from '../medaltransparent/car.png';
import Carmaker1 from '../medaltransparent/car1.png';
import Carmaker2 from '../medaltransparent/car2.png';

import hairdress from '../medaltransparent/sss8.png';
import hairdress1 from '../medaltransparent/sss9.png';
import hairdress2 from '../medaltransparent/sss11.png';

import doctor from '../medaltransparent/sss12.png';
import doctor1 from '../medaltransparent/sss14.png';
import doctor2 from '../medaltransparent/sss15.png';

import dressmaker from '../medaltransparent/sss16.png';
import dressmaker1 from '../medaltransparent/sss17.png';
import dressmaker2 from '../medaltransparent/sss18.png';

import Kostmonaft from '../medaltransparent/sss19.png';
import Kostmonaft1 from '../medaltransparent/sss20.png';
import Kostmonaft2 from '../medaltransparent/sss21.png';

import Logisticscompany from '../medaltransparent/sss22.png';
import Logisticscompany1 from '../medaltransparent/sss23.png';
import Logisticscompany2 from '../medaltransparent/sss24.png';

import BuildCompany from '../medaltransparent/sss25.png';
import BuildCompany1 from '../medaltransparent/sss26.png';
import BuildCompany2 from '../medaltransparent/sss27.png';

import Headchef from '../medaltransparent/sss28.png';
import Headchef1 from '../medaltransparent/sss29.png';
import Headchef2 from '../medaltransparent/sss30.png';

import Lidership from '../medaltransparent/sss31.png';
import Lidership1 from '../medaltransparent/sss32.png';
import Lidership2 from '../medaltransparent/sss33.png';

import Teacher from '../medaltransparent/sss34.png';
import Teacher1 from '../medaltransparent/sss35.png';
import Teacher2 from '../medaltransparent/sss36.png';

import Thepilot from '../medaltransparent/sss37.png';
import Thepilot1 from '../medaltransparent/sss38.png';
import Thepilot2 from '../medaltransparent/sss39.png';

// FANLAR
const fanlar = ['Matematika', 'Ona tili', "O`qish", 'Ingliz tili'];

const fanMedals = {
  Matematika: [
    { img: Math, title: 'Hisob Dahosi' },
    { img: Math1, title: 'Raqamlar Sehrgari' },
    { img: Math2, title: 'Formulalar Qirollari' }
  ],
  'Ona tili': [
    { img: Motherlanguage, title: 'So‘z Sehrgari' },
    { img: Motherlanguage1, title: 'Lug‘at Boyligi G‘olibi' },
    { img: Motherlanguage2, title: 'Asliyatni Asrovchi' }
  ],
  "O`qish": [
    { img: Literature, title: 'Bayon Ustasi' },
    { img: Literature1, title: 'Badiiy Musavvir' },
    { img: Literature2, title: 'She’riyat Sehrgari' }
  ],
  'Ingliz tili': [
    { img: EnglishLanguage, title: 'Language Explorer' },
    { img: EnglishLanguage1, title: 'Grammar Genius' },
    { img: EnglishLanguage2, title: 'Fluency Master' }
  ]
};

// KASBLAR
const kasblar = [
  'Advokat', 'Sudya', 'Avtomobil ishlab chiqarish Biznesi',
  'Shifokor', 'Moda dizayneri', 'Kosmonavt', 'Logistika Biznesi',
  'Qurilish Biznesi', 'Salon Biznesi', 'Bosh oshpaz',
  'Senator', 'Ustoz', 'Uchuvchi', 'Developer'
];

const kasbMedals = {
  Developer: [
    { img: SunniyIntelek, title: 'Intellekt Muxandisi' },
    { img: SunniyIntelek1, title: 'Kodli Dunyoga Nishoni' },
    { img: SunniyIntelek2, title: 'Kod Sehrgari' }
  ],
  Advokat: [
    { img: lawyer, title: 'Adolat himoyachisi' },
    { img: lawye1, title: 'Sud zali sardori' },
    { img: lawye2, title: 'Kasbiy halollik Nishoni' }
  ],
  Sudya: [
    { img: Judge, title: 'Adolatli Nishoni' },
    { img: Judge1, title: 'Qonun Bilindoni' },
    { img: Judge2, title: 'Adolat eshigi' }
  ],
  'Avtomobil ishlab chiqarish Biznesi': [
    { img: Carmaker, title: 'Tezlik Injeneri' },
    { img: Carmaker1, title: 'Innovatsion Yaratuvchi' },
    { img: Carmaker2, title: 'Ovozsiz Harakat Ustasi' }
  ],
  'Salon Biznesi': [
    { img: hairdress, title: 'Mijozni yangilovchi' },
    { img: hairdress1, title: 'Go‘zallik ilhomi' },
    { img: hairdress2, title: 'Arxitektura Fantastika' }
  ],
  Shifokor: [
    { img: doctor, title: 'Vijdonli shifokor' },
    { img: doctor1, title: 'Tashxis ustasi' },
    { img: doctor2, title: 'Kasbining Fidoyisi' }
  ],
  'Moda dizayneri': [
    { img: dressmaker, title: 'Trendlar Egasi' },
    { img: dressmaker1, title: 'Liboslar sehrgari' },
    { img: dressmaker2, title: 'Mijozning orzusi' }
  ],
  Kosmonavt: [
    { img: Kostmonaft, title: 'Yulduzlar orasida' },
    { img: Kostmonaft1, title: 'Fazoviy lider' },
    { img: Kostmonaft2, title: 'Sayyoralar Egalovchisi' }
  ],
  'Logistika Biznesi': [
    { img: Logisticscompany, title: 'Yo‘nalishlar donishmandi' },
    { img: Logisticscompany1, title: 'Dunyoning jon tomiri' },
    { img: Logisticscompany2, title: 'Ishonchli Hamkor' }
  ],
  'Qurilish Biznesi': [
    { img: BuildCompany, title: 'Poytaxtlar Quruvchisi' },
    { img: BuildCompany1, title: 'Xalq Parvar Kampaniya' },
    { img: BuildCompany2, title: 'Ishonchli Quruvchi' }
  ],
  'Bosh oshpaz': [
    { img: Headchef, title: 'Ta’m ustasi' },
    { img: Headchef1, title: 'Dekoratsiya ustasi' },
    { img: Headchef2, title: 'Zamonasining Povuri' }
  ],
  Senator: [
    { img: Lidership, title: 'Xalq Ovozi' },
    { img: Lidership1, title: 'Murosa Ustasi' },
    { img: Lidership2, title: 'Millat Nuri' }
  ],
  Ustoz: [
    { img: Teacher, title: 'Kelajak Me’mori' },
    { img: Teacher1, title: 'Nutq Sehrgari' },
    { img: Teacher2, title: 'Dono Yo‘lko‘rsatuvchi' }
  ],
  Uchuvchi: [
    { img: Thepilot, title: 'Yulduzli Yo‘nalish' },
    { img: Thepilot1, title: 'Samoviy Afsona' },
    { img: Thepilot2, title: 'Osmon Texnologi' }
  ]
};

const TestPage = () => {
  const [isRotating, setIsRotating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsRotating(true);
      setTimeout(() => setIsRotating(false), 1000);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const renderButtons = (type, name) => (
    <div className="d-flex gap-2 mb-2">
      <Link to={`/kitobpage?type=${type}&name=${encodeURIComponent(name)}`} className="btn btn-sm btn-outline-primary">
        📄 Kitob
      </Link>
      <Link to={`/testlar?type=${type}&name=${encodeURIComponent(name)}`} className="btn btn-sm btn-outline-success">
        📝 Test
      </Link>
    </div>
  );

  const renderMedals = (medals) => (
    <div className="d-flex flex-wrap mt-1">
      {medals.map((medal, i) => (
        <div key={i} className="text-center" style={{ width: '33.33%', padding: '10px', color: "#FFB606", fontSize: "18px" }}>
          <img src={medal.img} alt={medal.title} style={{ width: '100px', height: '100px', objectFit: 'contain' }} className={isRotating ? 'rotating' : ''} />
          <div className="small mt-1 d-flex justify-content-center">
            {medal.title.split('').map((harf, idx) => (
              <span key={idx} className={isRotating ? 'rotating-letter' : ''} style={{ display: 'inline-block', marginRight: '2px' }}>
                {harf}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="container-fluid vh-100 mt-5">
      <div className="row h-100">
        {/* Sidebar */}
        <div className="col-md-2 bg-primary text-white p-3" style={{ overflowY: 'auto', height: '100vh' }}>
          <h4 className="fw-bold mobi">Fanlar</h4>
          <ul className="list-unstyled mt-4">
            {fanlar.map((fan, index) => (
              <li key={index} className="fs-5 mb-2 fan-item sitir">
                <a
                  href="#"
                  className="text-white text-decoration-none d-block"
                  onClick={(e) => {
                    e.preventDefault();
                    const id = `fan-${fan.replace(/\s+/g, '-')}`;
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' , block: 'center'});
                  }}
                >
                  {fan === 'Ingliz tili' ? (
                    <span className="d-flex align-items-center gap-2">
                      <img src={Usa} alt="USA" style={{ width: '24px', height: '24px' }} />
                      {fan}
                    </span>
                  ) : fan}
                </a>
              </li>
            ))}

            <li className="fs-5 mt-3 fw-bold mobi">🛠 Kasb ko'nikmalar</li>
            {kasblar.map((kasb, index) => (
              <li key={index} className="fs-5 mb-2 sitir">
                <a
                  href="#"
                  className="text-white text-decoration-none d-block kasb-link"
                  onClick={(e) => {
                    e.preventDefault();
                    const id = `kasb-${kasb.replace(/\s+/g, '-')}`;
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  {kasb}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Main */}
        <div className="col-md-10 bg-light p-4" style={{ height: '100vh', overflowY: 'auto' }}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <img src={Onavabolar} style={{ width: '400px', height: '200px', objectFit: 'cover' }} alt="Ona va bola" />
            <div className="text-center px-4" style={{ maxWidth: '800px' }}>
              <h1 className="fw-bold mb-3 textgold">🎓 Bilim bo‘stoni</h1>
              <p className=" text-muted w-100 text-center">
                Har bir bola — kelajak poydevori. "Bilim bo‘stoni" esa ularning orzulariga qanot bag‘ishlaydi. Har bir o‘qilgan sahifa — kelajakka qadam, har bir test — o‘ziga ishonch, har bir medal — mehnat mevasi!
              </p>
            </div>
            <img src={OtavaQiz} style={{ width: '300px', height: '150px', objectFit: 'cover' }} alt="Ota va qiz" />
          </div>

          <div className="row">
            {/* FANLAR */}
            <div className="col-md-6">
              <h4 className="mb-3 fw-bold">📘 Fanlar</h4>
              <p>Kitobni o‘qing, testni bajaring va medalga ega bo‘ling</p>
              {fanlar.map((fan, idx) => (
                <div key={idx} id={`fan-${fan.replace(/\s+/g, '-')}`} className="card mb-3 shadow-sm">
                  <div className="card-body">
                    <h5>{fan}</h5>
                    {renderButtons("fan", fan)}
                    <strong className='struy' >🎖 Medallar:</strong>
                    {renderMedals(fanMedals[fan] || [])}
                  </div>
                </div>
              ))}
            </div>

            {/* KASBLAR */}
            <div className="col-md-6">
              <h4 className="mb-3 fw-bold">🛠 Kasblar</h4>
              <p>Kitobni o‘qing, testni bajaring va medalga ega bo‘ling</p>
              {kasblar.map((kasb, idx) => (
                <div key={idx} id={`kasb-${kasb.replace(/\s+/g, '-')}`} className="card mb-3 shadow-sm">
                  <div className="card-body">
                    <h5>{kasb}</h5>
                    {renderButtons("kasb", kasb)}
                    <strong className='struy'>🎖 Medallar:</strong>
                    {renderMedals(kasbMedals[kasb] || [])}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestPage;
