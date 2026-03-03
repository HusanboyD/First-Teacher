// import { useEffect, useRef, useState } from "react";
// import "./qoshimchacsslar/Oquvchilar.css";
// import { kasbMedals, fanMedals } from "../helper/Medallartestdata";
// import SummaryApi from "../common";

// // Ramkalar
// import OgilBola from "../Logo/ramka4.png";
// import QizBola from "../Logo/ramka6.png";

// // Kasblar rasmlari
// import Kasb from "../Logo/advokat.jpg";
// import Kasb1 from "../Logo/aitechnology.jpg";
// import Kasb2 from "../Logo/automobile.jpg";
// import Kasb3 from "../Logo/chevar.jpg";
// import Kasb4 from "../Logo/cloud.jpg";
// import Kasb5 from "../Logo/doctor.jpg";
// import Kasb6 from "../Logo/hairbarber.jpg";
// import Kasb7 from "../Logo/hairderswoman.jpg";
// import Kasb8 from "../Logo/kosamonaftqiz.jpg";
// import Kasb9 from "../Logo/logostik.jpg";
// import Kasb10 from "../Logo/quruvchi.jpg";
// import Kasb11 from "../Logo/quruvchi2.jpg";
// import Kasb12 from "../Logo/restaurant.jpg";
// import Kasb14 from "../Logo/senat.jpg";
// import Kasb15 from "../Logo/shifokor.jpg";
// import Kasb16 from "../Logo/sudya.jpg";
// import Kasb17 from "../Logo/ustoz2.jpg";
// import Kasb18 from "../Logo/ustoz.jpg";
// import Kasb19 from "../Logo/tugduruvchi.jpg";
// import Kasb20 from "../Logo/uchuvchiqiz.jpg";
// import Kasb21 from "../Logo/uchuvchixarbiy.jpg";
// import Kasb22 from "../Logo/kosmonaftika.png";
// import Kasb23 from "../Logo/chevallar.jpg";
// import Kasb24 from "../Logo/quruvchiliklar.jpg";

// const kasbImages = [
//   Kasb,
//   Kasb1,
//   Kasb2,
//   Kasb3,
//   Kasb4,
//   Kasb5,
//   Kasb6,
//   Kasb7,
//   Kasb8,
//   Kasb9,
//   Kasb10,
//   Kasb11,
//   Kasb12,
//   Kasb14,
//   Kasb15,
//   Kasb16,
//   Kasb17,
//   Kasb18,
//   Kasb19,
//   Kasb20,
//   Kasb21,
//   Kasb22,
//   Kasb23,
//   Kasb24,
// ];

// const Oquvchilar = () => {
//   const orbitRef = useRef([]);
//   const containerRef = useRef(null);
//   const [students, setStudents] = useState([]);
//   const [rotateTrigger, setRotateTrigger] = useState(false);

//   // 🔹 Backenddan o‘quvchilarni olish
//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await fetch(SummaryApi.oquvchiGet.url, {
//           method: SummaryApi.oquvchiGet.method,
//         });
//         const data = await res.json();

//         if (data.success && data.data) {
//           setStudents(
//             data.data.map((item) => ({
//               id: item._id,
//               img: item.singleImage, // backenddagi rasm URL
//               gender: item.gender,
//               // fanMedals va kasbMedals struktura misol
// // fanMedals = { "Ingliz tili": [{ img: "...", title: "..."}, ...] }


// medals: Array.isArray(item.medallar)
//   ? item.medallar.flatMap((nom) => {
//       // Har bir medalni fanMedals va kasbMedals ichidan `title` orqali topamiz
//       const findInMedals = (medalsObj) => {
//         for (const key in medalsObj) {
//           const medalList = medalsObj[key];
//           const found = medalList.find((m) => m.title === nom);
//           if (found) return found;
//         }
//         return null;
//       };

//       const fanMedal = findInMedals(fanMedals);
//       const kasbMedal = findInMedals(kasbMedals);

//       return fanMedal ? [fanMedal] : kasbMedal ? [kasbMedal] : [];
//     })
//   : [],


// // agar medallar string bo‘lsa
//             }))
//           );
//         }
//       } catch (error) {
//         console.error("❌ O‘quvchilarni olishda xatolik:", error);
//       }
//     };

//     fetchStudents();
//   }, []);

//   // 🔥 rotate uchun
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setRotateTrigger((prev) => !prev);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   // 🔄 Orbit bo‘ylab harakat
//   useEffect(() => {
//     let t = 0;
//     const duration = 40000;
//     const imageWidth = 120;
//     const imageHeight = 180;
//     const medalMargin = 5;
//     const marginX = 10 + imageWidth / 1.2 + medalMargin;
//     const marginY = 10 + imageHeight / 1.7;

//     let animationFrameId;

//     const animate = () => {
//       const container = containerRef.current;
//       if (!container) return;

//       const rect = container.getBoundingClientRect();
//       const width = rect.width - 2 * marginX;
//       const height = rect.height - 2 * marginY;
//       const perimeter = 2 * (width + height);
//       const speed = perimeter / duration;

//       students.forEach((_, i) => {
//         const el = orbitRef.current[i];
//         if (!el) return;

//         const offset = (i * perimeter) / students.length;
//         let pos = (t * speed + offset) % perimeter;
//         let x = 0,
//           y = 0;

//         if (pos < width) {
//           x = pos;
//           y = 0;
//         } else if (pos < width + height) {
//           x = width;
//           y = pos - width;
//         } else if (pos < width + height + width) {
//           x = width - (pos - width - height);
//           y = height;
//         } else {
//           x = 0;
//           y = height - (pos - width - height - width);
//         }

//         el.style.transform = `translate3d(${x + 5}px, ${y}px, 0)`;
//       });

//       t += 16;
//       animationFrameId = requestAnimationFrame(animate);
//     };

//     animationFrameId = requestAnimationFrame(animate);
//     return () => cancelAnimationFrame(animationFrameId);
//   }, [students]);

//   return (
//     <div className="container-fluid d-flex justify-content-center">
//       <div className="rect-container" ref={containerRef}>
//         {students.map(({ id, img, gender, medals }, i) => {
//           const frame = gender === "girl" ? QizBola : OgilBola;

//           return (
//             <div
//               key={id}
//               ref={(el) => (orbitRef.current[i] = el)}
//               className="rect-image me-5"
//             >
//               <img src={img} className="student-img" alt={`O‘quvchi ${i + 1}`} />
//               <img src={frame} className="frame-img" alt="Ramka" />

//               {medals.length > 0 && (
//                 <>
//                   {medals.length <= 3 ? (
//                     // faqat o‘ng taraf
//                     <div className="medal-container right">
//                       <div className="medal-slider">
//                         {medals.map((medal, idx) => (
//                           <div key={idx} className="medal">
//                             <img
//                               src={medal.img}
//                               className={rotateTrigger ? "rotate-animation" : ""}
//                               alt={medal.title || "medal"}
//                             />
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ) : (
//                     <>
//                       {/* Chap taraf */}
//                       <div className="medal-container left">
//                         <div
//                           className={`medal-slider ${
//                             medals.length > 6 ? "scrolling" : ""
//                           }`}
//                         >
//                           {(
//                             medals.length > 6
//                               ? [
//                                   ...medals.slice(0, Math.ceil(medals.length / 2)),
//                                   ...medals.slice(0, Math.ceil(medals.length / 2)),
//                                 ]
//                               : medals.slice(0, Math.ceil(medals.length / 2))
//                           ).map((medal, idx) => (
//                             <div key={idx} className="medal">
//                               <img
//                                 src={medal.img}
//                                 className={rotateTrigger ? "rotate-animation" : ""}
//                                 alt={medal.title || "medal"}
//                               />
//                             </div>
//                           ))}
//                         </div>
//                       </div>

//                       {/* O‘ng taraf */}
//                       <div className="medal-container right">
//                         <div
//                           className={`medal-slider ${
//                             medals.length > 6 ? "scrolling" : ""
//                           }`}
//                         >
//                           {(
//                             medals.length > 6
//                               ? [
//                                   ...medals.slice(Math.ceil(medals.length / 2)),
//                                   ...medals.slice(Math.ceil(medals.length / 2)),
//                                 ]
//                               : medals.slice(Math.ceil(medals.length / 2))
//                           ).map((medal, idx) => (
//                             <div key={idx} className="medal">
//                               <img
//                                 src={medal.img}
//                                 className={rotateTrigger ? "rotate-animation" : ""}
//                                 alt={medal.title || "medal"}
//                               />
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </>
//                   )}
//                 </>
//               )}
//             </div>
//           );
//         })}

//         {/* Markazdagi kasb rasmlari */}
//         <div className="center-content">
//           {kasbImages.map((kasbImg, index) => (
//             <img
//               key={index}
//               src={kasbImg}
//               className="kasb-image"
//               alt={`Kasb ${index + 1}`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Oquvchilar;
// import { useEffect, useRef, useState } from "react";
// import "./qoshimchacsslar/Oquvchilar.css";
// import { kasbMedals, fanMedals } from "../helper/Medallartestdata";
// import SummaryApi from "../common";

// // Ramkalar
// import OgilBola from "../Logo/ramka4.png";
// import QizBola from "../Logo/ramka6.png";

// // Kasblar rasmlari
// import Kasb from "../Logo/advokat.jpg";
// import Kasb1 from "../Logo/aitechnology.jpg";
// import Kasb2 from "../Logo/automobile.jpg";
// import Kasb3 from "../Logo/chevar.jpg";
// import Kasb4 from "../Logo/cloud.jpg";
// import Kasb5 from "../Logo/doctor.jpg";
// import Kasb6 from "../Logo/hairbarber.jpg";
// import Kasb7 from "../Logo/hairderswoman.jpg";
// import Kasb8 from "../Logo/kosamonaftqiz.jpg";
// import Kasb9 from "../Logo/logostik.jpg";
// import Kasb10 from "../Logo/quruvchi.jpg";
// import Kasb11 from "../Logo/quruvchi2.jpg";
// import Kasb12 from "../Logo/restaurant.jpg";
// import Kasb14 from "../Logo/senat.jpg";
// import Kasb15 from "../Logo/shifokor.jpg";
// import Kasb16 from "../Logo/sudya.jpg";
// import Kasb17 from "../Logo/ustoz2.jpg";
// import Kasb18 from "../Logo/ustoz.jpg";
// import Kasb19 from "../Logo/tugduruvchi.jpg";
// import Kasb20 from "../Logo/uchuvchiqiz.jpg";
// import Kasb21 from "../Logo/uchuvchixarbiy.jpg";
// import Kasb22 from "../Logo/kosmonaftika.png";
// import Kasb23 from "../Logo/chevallar.jpg";
// import Kasb24 from "../Logo/quruvchiliklar.jpg";

// const kasbImages = [
//   Kasb, Kasb1, Kasb2, Kasb3, Kasb4, Kasb5, Kasb6, Kasb7, Kasb8, Kasb9,
//   Kasb10, Kasb11, Kasb12, Kasb14, Kasb15, Kasb16, Kasb17, Kasb18, Kasb19,
//   Kasb20, Kasb21, Kasb22, Kasb23, Kasb24,
// ];

// const Oquvchilar = () => {
//   const orbitRef = useRef([]);
//   const containerRef = useRef(null);
//   const [students, setStudents] = useState([]);
//   const [rotateTrigger, setRotateTrigger] = useState(false);

//   // 🔹 Backenddan o‘quvchilarni olish
//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await fetch(SummaryApi.oquvchiGet.url, {
//           method: SummaryApi.oquvchiGet.method,
//         });
//         const data = await res.json();

//         if (data.success && data.data) {
//           setStudents(
//             data.data.map((item) => ({
//               id: item._id,
//               img: item.singleImage,
//               gender: item.gender,
//               medals: Array.isArray(item.medallar)
//                 ? item.medallar.flatMap((nom) => {
//                     const findInMedals = (medalsObj) => {
//                       for (const key in medalsObj) {
//                         const medalList = medalsObj[key];
//                         const found = medalList.find((m) => m.title === nom);
//                         if (found) return found;
//                       }
//                       return null;
//                     };

//                     const fanMedal = findInMedals(fanMedals);
//                     const kasbMedal = findInMedals(kasbMedals);

//                     return fanMedal ? [fanMedal] : kasbMedal ? [kasbMedal] : [];
//                   })
//                 : [],
//             }))
//           );
//         }
//       } catch (error) {
//         console.error("❌ O‘quvchilarni olishda xatolik:", error);
//       }
//     };

//     fetchStudents();
//   }, []);

//   // 🔥 rotate uchun
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setRotateTrigger((prev) => !prev);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   // 🔄 Orbit bo‘ylab harakat – LAPTOP (asl kodingiz, o‘zgartirmadik)
//   useEffect(() => {
//     if (window.innerWidth <= 768) return; // faqat desktop uchun

//     let t = 0;
//     const duration = 40000;
//     const imageWidth = 120;
//     const imageHeight = 180;
//     const medalMargin = 5;
//     const marginX = 10 + imageWidth / 1.2 + medalMargin;
//     const marginY = 10 + imageHeight / 1.7;

//     let animationFrameId;

//     const animate = () => {
//       const container = containerRef.current;
//       if (!container) return;

//       const rect = container.getBoundingClientRect();
//       const width = rect.width - 2 * marginX;
//       const height = rect.height - 2 * marginY;
//       const perimeter = 2 * (width + height);
//       const speed = perimeter / duration;

//       students.forEach((_, i) => {
//         const el = orbitRef.current[i];
//         if (!el) return;

//         const offset = (i * perimeter) / students.length;
//         let pos = (t * speed + offset) % perimeter;
//         let x = 0, y = 0;

//         if (pos < width) {
//           x = pos; y = 0;
//         } else if (pos < width + height) {
//           x = width; y = pos - width;
//         } else if (pos < width + height + width) {
//           x = width - (pos - width - height); y = height;
//         } else {
//           x = 0; y = height - (pos - width - height - width);
//         }

//         el.style.transform = `translate3d(${x + 5}px, ${y}px, 0)`;
//       });

//       t += 16;
//       animationFrameId = requestAnimationFrame(animate);
//     };

//     animationFrameId = requestAnimationFrame(animate);
//     return () => cancelAnimationFrame(animationFrameId);
//   }, [students]);

//   // 🔄 Orbit bo‘ylab harakat – MOBILE (≤768px uchun)
// // 🔄 Orbit bo‘ylab harakat – MOBILE (≤768px uchun)
// useEffect(() => {
//   if (!students.length) return;

//   // 👉 faqat mobile uchun
//   if (window.innerWidth > 768) return;

//   let t = 0;
//   const duration = 25000; // tezlik (katta bo‘lsa sekinroq aylanadi)
//   const margin = 1;      // chetidan masofa (kasblarga tegmasin)

//   let animationFrameId;

//   const animate = () => {
//     const container = containerRef.current;
//     if (!container) return;

//     const rect = container.getBoundingClientRect();

//     // kvadrat orbit (markazdan tashqarida)
//     const width = rect.width - margin * 2;
//     const height = rect.height - margin * 2;

//     const perimeter = 1 * (width + height);
//     const speed = perimeter / duration;

//     students.forEach((_, i) => {
//       const el = orbitRef.current[i];
//       if (!el) return;

//       const offset = (i * perimeter) / students.length;
//       let pos = (t * speed + offset) % perimeter;

//       let x = margin, y = margin;

//       if (pos < width) {
//         // 🔼 yuqori chiziq
//         x += pos;
//         y = margin;
//       } else if (pos < width + height) {
//         // ▶️ o‘ng chiziq
//         x += width;
//         y += pos - width;
//       } else if (pos < width + height + width) {
//         // 🔽 pastki chiziq
//         x += width - (pos - width - height);
//         y += height;
//       } else {
//         // ◀️ chap chiziq
//         x = margin;
//         y += height - (pos - width - height - width);
//       }

//       // 🔥 markazlash – orbit chizig‘iga rasm o‘rtasi tushadi
//       const elWidth = el.offsetWidth;
//       const elHeight = el.offsetHeight;
//       el.style.transform = `translate3d(${x - elWidth / 2}px, ${y - elHeight / 2}px, 0)`;
//     });

//     t += 16;
//     animationFrameId = requestAnimationFrame(animate);
//   };

//   animationFrameId = requestAnimationFrame(animate);
//   return () => cancelAnimationFrame(animationFrameId);
// }, [students]);





//   return (
//     <div className="container-fluid d-flex justify-content-center">
//       <div className="rect-container" ref={containerRef}>
//         {students.map(({ id, img, gender, medals }, i) => {
//           const frame = gender === "girl" ? QizBola : OgilBola;

//           return (
//             <div
//               key={id}
//               ref={(el) => (orbitRef.current[i] = el)}
//               className="rect-image me-5"
//             >
//               <img src={img} className="student-img" alt={`O‘quvchi ${i + 1}`} />
//               <img src={frame} className="frame-img" alt="Ramka" />

//               {medals.length > 0 && (
//                 <>
//                   {medals.length <= 3 ? (
//                     <div className="medal-container right">
//                       <div className="medal-slider">
//                         {medals.map((medal, idx) => (
//                           <div key={idx} className="medal">
//                             <img
//                               src={medal.img}
//                               className={rotateTrigger ? "rotate-animation" : ""}
//                               alt={medal.title || "medal"}
//                             />
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ) : (
//                     <>
//                       <div className="medal-container left">
//                         <div className={`medal-slider ${medals.length > 6 ? "scrolling" : ""}`}>
//                           {(medals.length > 6
//                             ? [...medals.slice(0, Math.ceil(medals.length / 2)),
//                                ...medals.slice(0, Math.ceil(medals.length / 2))]
//                             : medals.slice(0, Math.ceil(medals.length / 2))
//                           ).map((medal, idx) => (
//                             <div key={idx} className="medal">
//                               <img
//                                 src={medal.img}
//                                 className={rotateTrigger ? "rotate-animation" : ""}
//                                 alt={medal.title || "medal"}
//                               />
//                             </div>
//                           ))}
//                         </div>
//                       </div>

//                       <div className="medal-container right">
//                         <div className={`medal-slider ${medals.length > 6 ? "scrolling" : ""}`}>
//                           {(medals.length > 6
//                             ? [...medals.slice(Math.ceil(medals.length / 2)),
//                                ...medals.slice(Math.ceil(medals.length / 2))]
//                             : medals.slice(Math.ceil(medals.length / 2))
//                           ).map((medal, idx) => (
//                             <div key={idx} className="medal">
//                               <img
//                                 src={medal.img}
//                                 className={rotateTrigger ? "rotate-animation" : ""}
//                                 alt={medal.title || "medal"}
//                               />
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </>
//                   )}
//                 </>
//               )}
//             </div>
//           );
//         })}

//         {/* Markazdagi kasb rasmlari */}
//         <div className="center-content">
//           {kasbImages.map((kasbImg, index) => (
//             <img key={index} src={kasbImg} className="kasb-image" alt={`Kasb ${index + 1}`} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Oquvchilar;
// import { useEffect, useRef, useState } from "react";
// import "./qoshimchacsslar/Oquvchilar.css";
// import { kasbMedals, fanMedals } from "../helper/Medallartestdata";
// import SummaryApi from "../common";

// // Ramkalar
// import OgilBola from "../Logo/ramka4.png";
// import QizBola from "../Logo/ramka6.png";

// // Kasblar rasmlari
// import Kasb from "../Logo/advokat.jpg";
// import Kasb1 from "../Logo/aitechnology.jpg";
// import Kasb2 from "../Logo/automobile.jpg";
// import Kasb3 from "../Logo/chevar.jpg";
// import Kasb4 from "../Logo/cloud.jpg";
// import Kasb5 from "../Logo/doctor.jpg";
// import Kasb6 from "../Logo/hairbarber.jpg";
// import Kasb7 from "../Logo/hairderswoman.jpg";
// import Kasb8 from "../Logo/kosamonaftqiz.jpg";
// import Kasb9 from "../Logo/logostik.jpg";
// import Kasb10 from "../Logo/quruvchi.jpg";
// import Kasb11 from "../Logo/quruvchi2.jpg";
// import Kasb12 from "../Logo/restaurant.jpg";
// import Kasb14 from "../Logo/senat.jpg";
// import Kasb15 from "../Logo/shifokor.jpg";
// import Kasb16 from "../Logo/sudya.jpg";
// import Kasb17 from "../Logo/ustoz2.jpg";
// import Kasb18 from "../Logo/ustoz.jpg";
// import Kasb19 from "../Logo/tugduruvchi.jpg";
// import Kasb20 from "../Logo/uchuvchiqiz.jpg";
// import Kasb21 from "../Logo/uchuvchixarbiy.jpg";
// import Kasb22 from "../Logo/kosmonaftika.png";
// import Kasb23 from "../Logo/chevallar.jpg";
// import Kasb24 from "../Logo/quruvchiliklar.jpg";

// const kasbImages = [
//   Kasb, Kasb1, Kasb2, Kasb3, Kasb4, Kasb5, Kasb6, Kasb7, Kasb8, Kasb9,
//   Kasb10, Kasb11, Kasb12, Kasb14, Kasb15, Kasb16, Kasb17, Kasb18, Kasb19,
//   Kasb20, Kasb21, Kasb22, Kasb23, Kasb24,
// ];

// const Oquvchilar = () => {
//   const orbitRef = useRef([]);
//   const containerRef = useRef(null);
//   const [students, setStudents] = useState([]);
//   const [rotateTrigger, setRotateTrigger] = useState(false);

//   // --- Yangi: ekran holatini kuzatuvchi state ---
//   const [isMobile, setIsMobile] = useState(() =>
//     typeof window !== "undefined" ? window.innerWidth <= 768 : false
//   );

//   // 🔹 Backenddan o‘quvchilarni olish
//   useEffect(() => {
//     const fetchStudents = async () => {
//       try {
//         const res = await fetch(SummaryApi.oquvchiGet.url, {
//           method: SummaryApi.oquvchiGet.method,
//         });
//         const data = await res.json();

//         if (data.success && data.data) {
//           setStudents(
//             data.data.map((item) => ({
//               id: item._id,
//               img: item.singleImage,
//               gender: item.gender,
//               medals: Array.isArray(item.medallar)
//                 ? item.medallar.flatMap((nom) => {
//                     const findInMedals = (medalsObj) => {
//                       for (const key in medalsObj) {
//                         const medalList = medalsObj[key];
//                         const found = medalList.find((m) => m.title === nom);
//                         if (found) return found;
//                       }
//                       return null;
//                     };

//                     const fanMedal = findInMedals(fanMedals);
//                     const kasbMedal = findInMedals(kasbMedals);

//                     return fanMedal ? [fanMedal] : kasbMedal ? [kasbMedal] : [];
//                   })
//                 : [],
//             }))
//           );
//         }
//       } catch (error) {
//         console.error("❌ O‘quvchilarni olishda xatolik:", error);
//       }
//     };

//     fetchStudents();
//   }, []);

//   // 🔥 rotate uchun
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setRotateTrigger((prev) => !prev);
//     }, 5000);

//     return () => clearInterval(interval);
//   }, []);

//   // --- Yangi: matchMedia yordamida ekran o'lchamini kuzatish ---
//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     const mq = window.matchMedia("(max-width: 768px)");
//     const handler = (e) => setIsMobile(e.matches);

//     // boshlang'ich holat
//     setIsMobile(mq.matches);

//     // zamonaviy brauzerlarda addEventListener mavjud
//     if (mq.addEventListener) mq.addEventListener("change", handler);
//     else mq.addListener(handler);

//     return () => {
//       if (mq.removeEventListener) mq.removeEventListener("change", handler);
//       else mq.removeListener(handler);
//     };
//   }, []);

//   // 💻 LAPTOP uchun (faqat isMobile === false)
//   useEffect(() => {
//     if (!students.length) return;
//     if (isMobile) return; // agar hozir mobil rejimda bo'lsa chiqib ket

//     let t = 0;
//     const duration = 40000;
//     const imageWidth = 120;
//     const imageHeight = 180;
//     const medalMargin = 5;
//     const marginX = 10 + imageWidth / 1.2 + medalMargin;
//     const marginY = 10 + imageHeight / 1.7;

//     let animationFrameId;

//     const animate = () => {
//       const container = containerRef.current;
//       if (!container) return;

//       const rect = container.getBoundingClientRect();
//       const width = rect.width - 2 * marginX;
//       const height = rect.height - 2 * marginY;
//       const perimeter = 2 * (width + height);
//       const speed = perimeter / duration;

//       students.forEach((_, i) => {
//         const el = orbitRef.current[i];
//         if (!el) return;

//         const offset = (i * perimeter) / students.length;
//         let pos = (t * speed + offset) % perimeter;
//         let x = 0, y = 0;

//         if (pos < width) {
//           x = pos; y = 0;
//         } else if (pos < width + height) {
//           x = width; y = pos - width;
//         } else if (pos < width + height + width) {
//           x = width - (pos - width - height); y = height;
//         } else {
//           x = 0; y = height - (pos - width - height - width);
//         }

//         // Eslatma: siz style ga tegmaslikni so'radingiz, shu sababli transform original tarzda qoldirildi
//         el.style.transform = `translate3d(${x + 5}px, ${y}px, 0)`;
//       });

//       t += 16;
//       animationFrameId = requestAnimationFrame(animate);
//     };

//     animationFrameId = requestAnimationFrame(animate);
//     return () => cancelAnimationFrame(animationFrameId);
//   }, [students, isMobile]); // isMobile qo'shildi: o'lcham o'zgarganda effekti qayta ishga tushadi

//   // 📱 MOBILE uchun (faqat isMobile === true)
//   useEffect(() => {
//     if (!students.length) return;
//     if (!isMobile) return; // agar hozir desktop rejimda bo'lsa chiqib ket

//     let t = 0;
//     const duration = 40000;
//     const imageWidth = 120;
//     const imageHeight = 180;
//     const medalMargin = 5;
//     const marginX = 10 + imageWidth / 2.5 + medalMargin;
//     const marginY = 10 + imageHeight / 2;

//     let animationFrameId;

//     const animate = () => {
//       const container = containerRef.current;
//       if (!container) return;
//       const rect = container.getBoundingClientRect();
//       const width = rect.width - 2 * marginX;
//       const height = rect.height - 2 * marginY;
//       const perimeter = 2 * (width + height);
//       const speed = perimeter / duration;

//       students.forEach((_, i) => {
//         const el = orbitRef.current[i];
//         if (!el) return;
//         const offset = (i * perimeter) / students.length;
//         let pos = (t * speed + offset) % perimeter;
//         let x = 0, y = 0;
//         if (pos < width) { x = pos; y = 0; }
//         else if (pos < width + height) { x = width; y = pos - width; }
//         else if (pos < width + height + width) { x = width - (pos - width - height); y = height; }
//         else { x = 0; y = height - (pos - width - height - width); }
//         el.style.transform = `translate3d(${x + 5}px, ${y}px, 0)`;
//       });

//       t += 16;
//       animationFrameId = requestAnimationFrame(animate);
//     };

//     animationFrameId = requestAnimationFrame(animate);
//     return () => cancelAnimationFrame(animationFrameId);
//   }, [students, isMobile]); // isMobile qo'shildi

//   return (
//     <div className="container-fluid d-flex justify-content-center">
//       <div className="rect-container" ref={containerRef}>
//         {students.map(({ id, img, gender, medals }, i) => {
//           const frame = gender === "girl" ? QizBola : OgilBola;

//           return (
//             <div
//               key={id}
//               ref={(el) => (orbitRef.current[i] = el)}
//               className="rect-image me-5"
//             >
//               <img src={img} className="student-img" alt={`O‘quvchi ${i + 1}`} />
//               <img src={frame} className="frame-img" alt="Ramka" />

//               {medals.length > 0 && (
//                 <>
//                   {medals.length <= 3 ? (
//                     <div className="medal-container right">
//                       <div className="medal-slider">
//                         {medals.map((medal, idx) => (
//                           <div key={idx} className="medal">
//                             <img
//                               src={medal.img}
//                               className={rotateTrigger ? "rotate-animation" : ""}
//                               alt={medal.title || "medal"}
//                             />
//                           </div>
//                         ))}
//                       </div>
//                     </div>
//                   ) : (
//                     <>
//                       <div className="medal-container left">
//                         <div className={`medal-slider ${medals.length > 6 ? "scrolling" : ""}`}>
//                           {(medals.length > 6
//                             ? [...medals.slice(0, Math.ceil(medals.length / 2)),
//                                ...medals.slice(0, Math.ceil(medals.length / 2))]
//                             : medals.slice(0, Math.ceil(medals.length / 2))
//                           ).map((medal, idx) => (
//                             <div key={idx} className="medal">
//                               <img
//                                 src={medal.img}
//                                 className={rotateTrigger ? "rotate-animation" : ""}
//                                 alt={medal.title || "medal"}
//                               />
//                             </div>
//                           ))}
//                         </div>
//                       </div>

//                       <div className="medal-container right">
//                         <div className={`medal-slider ${medals.length > 6 ? "scrolling" : ""}`}>
//                           {(medals.length > 6
//                             ? [...medals.slice(Math.ceil(medals.length / 2)),
//                                ...medals.slice(Math.ceil(medals.length / 2))]
//                             : medals.slice(Math.ceil(medals.length / 2))
//                           ).map((medal, idx) => (
//                             <div key={idx} className="medal">
//                               <img
//                                 src={medal.img}
//                                 className={rotateTrigger ? "rotate-animation" : ""}
//                                 alt={medal.title || "medal"}
//                               />
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </>
//                   )}
//                 </>
//               )}
//             </div>
//           );
//         })}

//         {/* Markazdagi kasb rasmlari */}
//         <div className="center-content">
//           {kasbImages.map((kasbImg, index) => (
//             <img key={index} src={kasbImg} className="kasb-image" alt={`Kasb ${index + 1}`} />
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Oquvchilar;
import { useEffect, useRef, useState } from "react";
import "./qoshimchacsslar/Oquvchilar.css";
import { kasbMedals, fanMedals } from "../helper/Medallartestdata";
import SummaryApi from "../common";

// Ramkalar
import OgilBola from "../Logo/ramka4.png";
import QizBola from "../Logo/ramka6.png";

// Kasblar rasmlari
import Kasb from "../Logo/advokat.jpg";
import Kasb1 from "../Logo/aitechnology.jpg";
import Kasb2 from "../Logo/automobile.jpg";
import Kasb3 from "../Logo/chevar.jpg";
import Kasb4 from "../Logo/cloud.jpg";
import Kasb5 from "../Logo/doctor.jpg";
import Kasb6 from "../Logo/hairbarber.jpg";
import Kasb7 from "../Logo/hairderswoman.jpg";
import Kasb8 from "../Logo/kosamonaftqiz.jpg";
import Kasb9 from "../Logo/logostik.jpg";
import Kasb10 from "../Logo/quruvchi.jpg";
import Kasb11 from "../Logo/quruvchi2.jpg";
import Kasb12 from "../Logo/restaurant.jpg";
import Kasb14 from "../Logo/senat.jpg";
import Kasb15 from "../Logo/shifokor.jpg";
import Kasb16 from "../Logo/sudya.jpg";
import Kasb17 from "../Logo/ustoz2.jpg";
import Kasb18 from "../Logo/ustoz.jpg";
import Kasb19 from "../Logo/tugduruvchi.jpg";
import Kasb20 from "../Logo/uchuvchiqiz.jpg";
import Kasb21 from "../Logo/uchuvchixarbiy.jpg";
import Kasb22 from "../Logo/kosmonaftika.png";
import Kasb23 from "../Logo/chevallar.jpg";
import Kasb24 from "../Logo/quruvchiliklar.jpg";

const kasbImages = [
  Kasb, Kasb1, Kasb2, Kasb3, Kasb4, Kasb5, Kasb6, Kasb7, Kasb8, Kasb9,
  Kasb10, Kasb11, Kasb12, Kasb14, Kasb15, Kasb16, Kasb17, Kasb18, Kasb19,
  Kasb20, Kasb21, Kasb22, Kasb23, Kasb24,
];

const Oquvchilar = () => {
  const orbitRef = useRef([]);
  const containerRef = useRef(null);
  const [students, setStudents] = useState([]);
  const [rotateTrigger, setRotateTrigger] = useState(false);

  // --- Yangi modal uchun state ---
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);

  // --- Yangi: ekran holatini kuzatuvchi state ---
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  // 🔹 Backenddan o‘quvchilarni olish
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch(SummaryApi.oquvchiGet.url, {
          method: SummaryApi.oquvchiGet.method,
        });
        const data = await res.json();

        if (data.success && data.data) {
          setStudents(
            data.data.map((item) => ({
              id: item._id,
              img: item.singleImage,
              gender: item.gender,
              medals: Array.isArray(item.medallar)
                ? item.medallar.flatMap((nom) => {
                    const findInMedals = (medalsObj) => {
                      for (const key in medalsObj) {
                        const medalList = medalsObj[key];
                        const found = medalList.find((m) => m.title === nom);
                        if (found) return found;
                      }
                      return null;
                    };

                    const fanMedal = findInMedals(fanMedals);
                    const kasbMedal = findInMedals(kasbMedals);

                    return fanMedal ? [fanMedal] : kasbMedal ? [kasbMedal] : [];
                  })
                : [],
            }))
          );
        }
      } catch (error) {
        console.error("❌ O‘quvchilarni olishda xatolik:", error);
      }
    };

    fetchStudents();
  }, []);

  // 🔥 rotate uchun
  useEffect(() => {
    const interval = setInterval(() => {
      setRotateTrigger((prev) => !prev);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // --- Yangi: matchMedia yordamida ekran o'lchamini kuzatish ---
  useEffect(() => {
    if (typeof window === "undefined") return;

    const mq = window.matchMedia("(max-width: 768px)");
    const handler = (e) => setIsMobile(e.matches);

    setIsMobile(mq.matches);

    if (mq.addEventListener) mq.addEventListener("change", handler);
    else mq.addListener(handler);

    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);
      else mq.removeListener(handler);
    };
  }, []);

  // 💻 LAPTOP uchun
  useEffect(() => {
    if (!students.length) return;
    if (isMobile) return;

    let t = 0;
    const duration = 40000;
    const imageWidth = 120;
    const imageHeight = 180;
    const medalMargin = 5;
    const marginX = 10 + imageWidth / 1.2 + medalMargin;
    const marginY = 10 + imageHeight / 1.7;
    let animationFrameId;

    const animate = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const width = rect.width - 2 * marginX;
      const height = rect.height - 2 * marginY;
      const perimeter = 2 * (width + height);
      const speed = perimeter / duration;

      students.forEach((_, i) => {
        const el = orbitRef.current[i];
        if (!el) return;
        const offset = (i * perimeter) / students.length;
        let pos = (t * speed + offset) % perimeter;
        let x = 0, y = 0;

        if (pos < width) x = pos;
        else if (pos < width + height) { x = width; y = pos - width; }
        else if (pos < width + height + width) { x = width - (pos - width - height); y = height; }
        else { x = 0; y = height - (pos - width - height - width); }

        el.style.transform = `translate3d(${x + 5}px, ${y}px, 0)`;
      });

      t += 16;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [students, isMobile]);

  // 📱 MOBILE uchun
  useEffect(() => {
    if (!students.length) return;
    if (!isMobile) return;

    let t = 0;
    const duration = 40000;
    const imageWidth = 120;
    const imageHeight = 180;
    const medalMargin = 5;
    const marginX = 10 + imageWidth / 2.5 + medalMargin;
    const marginY = 10 + imageHeight / 2;
    let animationFrameId;

    const animate = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const width = rect.width - 2 * marginX;
      const height = rect.height - 2 * marginY;
      const perimeter = 2 * (width + height);
      const speed = perimeter / duration;

      students.forEach((_, i) => {
        const el = orbitRef.current[i];
        if (!el) return;
        const offset = (i * perimeter) / students.length;
        let pos = (t * speed + offset) % perimeter;
        let x = 0, y = 0;
        if (pos < width) { x = pos; y = 0; }
        else if (pos < width + height) { x = width; y = pos - width; }
        else if (pos < width + height + width) { x = width - (pos - width - height); y = height; }
        else { x = 0; y = height - (pos - width - height - width); }
        el.style.transform = `translate3d(${x + 5}px, ${y}px, 0)`;
      });

      t += 16;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [students, isMobile]);

  // 🔹 MODAL funksiyalari
  const handleImageClick = (img, student = null) => {
    setSelectedImage(img);
    setSelectedStudent(student);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
    setSelectedStudent(null);
  };

  return (
    <div className="container-fluid d-flex justify-content-center">
      <div className="rect-container" ref={containerRef}>
        {students.map(({ id, img, gender, medals }, i) => {
          const frame = gender === "girl" ? QizBola : OgilBola;
          return (
            <div
              key={id}
              ref={(el) => (orbitRef.current[i] = el)}
              className="rect-image me-5"
              onClick={() => handleImageClick(img, { img, gender, medals })}
              style={{ cursor: "pointer" }}
            >
              <img src={img} className="student-img" alt={`O‘quvchi ${i + 1}`} />
              <img src={frame} className="frame-img" alt="Ramka" />
              {medals.length > 0 && (
                <>
                  {medals.length <= 3 ? (
                    <div className="medal-container right">
                      <div className="medal-slider">
                        {medals.map((medal, idx) => (
                          <div key={idx} className="medal">
                            <img
                              src={medal.img}
                              className={rotateTrigger ? "rotate-animation" : ""}
                              alt={medal.title || "medal"}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="medal-container left">
                        <div className={`medal-slider ${medals.length > 6 ? "scrolling" : ""}`}>
                          {(medals.length > 6
                            ? [...medals.slice(0, Math.ceil(medals.length / 2)),
                               ...medals.slice(0, Math.ceil(medals.length / 2))]
                            : medals.slice(0, Math.ceil(medals.length / 2))
                          ).map((medal, idx) => (
                            <div key={idx} className="medal">
                              <img
                                src={medal.img}
                                className={rotateTrigger ? "rotate-animation" : ""}
                                alt={medal.title || "medal"}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="medal-container right">
                        <div className={`medal-slider ${medals.length > 6 ? "scrolling" : ""}`}>
                          {(medals.length > 6
                            ? [...medals.slice(Math.ceil(medals.length / 2)),
                               ...medals.slice(Math.ceil(medals.length / 2))]
                            : medals.slice(Math.ceil(medals.length / 2))
                          ).map((medal, idx) => (
                            <div key={idx} className="medal">
                              <img
                                src={medal.img}
                                className={rotateTrigger ? "rotate-animation" : ""}
                                alt={medal.title || "medal"}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          );
        })}

        {/* Markazdagi kasb rasmlari */}
        <div className="center-content">
          {kasbImages.map((kasbImg, index) => (
            <img
              key={index}
              src={kasbImg}
              className="kasb-image"
              alt={`Kasb ${index + 1}`}
              onClick={() => handleImageClick(kasbImg)}
              style={{ cursor: "pointer" }}
            />
          ))}
        </div>
      </div>

      {/* MODAL QISMI */}
 {/* MODAL QISMI */}
{selectedImage && (
  <div className="modal-overlay" onClick={handleCloseModal}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <button className="close-btn" onClick={handleCloseModal}>✕</button>

      {/* Agar bu o‘quvchi bo‘lsa (medallari bor) */}
      {selectedStudent && selectedStudent.medals?.length > 0 ? (
        <div className="modal-student-view">
          <div className="modal-student-img-container">
            <img
              src={selectedStudent.img}
              alt="O‘quvchi"
              className="modal-student-img"
            />
          </div>
          <div className="modal-student-medals">
            {selectedStudent.medals.map((medal, idx) => (
              <div key={idx} className="modal-medal-item">
                <img src={medal.img} alt="medal" />
                <p>{medal.title}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Agar bu kasb rasm bo‘lsa
        <img src={selectedImage} alt="Kattalashtirilgan" className="modal-image" />
      )}
    </div>
  </div>
)}

    </div>
  );
};

export default Oquvchilar;
