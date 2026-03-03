// import React, { useState } from 'react';
// import { GrUserAdmin } from "react-icons/gr";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import SummaryApi from "../common";

// const OqtuvvchiXaqida = () => {
//   const navigate = useNavigate();
//   const [showModal, setShowModal] = useState(false);
//   const [inputId, setInputId] = useState("");
//   const [serverMsg, setServerMsg] = useState(""); // backend xabarini ko'rsatish uchun
//   const [loading, setLoading] = useState(false);

//   const handleAdminClick = () => {
//     setServerMsg("");
//     setInputId("");
//     setShowModal(true);
//   };

//   const handleSubmit = async () => {
//     if (!inputId) {
//       setServerMsg("Iltimos, ID kiriting");
//       return;
//     }

//     try {
//       setLoading(true);
//       const response = await axios.get(SummaryApi.Ustozid.url, {
//         params: { id: inputId },
//       });

//       // Agar backend success true qaytsa — kirish
//       if (response.data && response.data.success) {
//         setShowModal(false);
//         navigate("/AdminPanel");
//       } else {
//         // Backend tomonidan yuborilgan umumiy xabarni ko'rsatamiz (yoki default)
//         const msg = (response.data && response.data.message) ? response.data.message : "Bu xizmat xali ishga tushmadi";
//         setServerMsg(msg);
//       }
//     } catch (error) {
//       console.error(error);
//       // Serverga bog'lanishda ham umumiy xabar ko'rsatish mumkin
//       setServerMsg("Bu xizmat xali ishga tushmadi");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className='mt-5 text-white text-center pb-5' style={{ backgroundColor: '#111', position: 'relative' }}>
      
//       <button 
//         onClick={handleAdminClick} 
//         className="absolute top-4 left-3 text-white hover:text-gray-400"
//         style={{ position: "absolute", top: "15px", left: "20px", fontSize: "28px", background:"none", border:"none", cursor:"pointer" }}
//       >
//         <GrUserAdmin />
//       </button>

//       <h3 className="mb-3 pt-5">Ustoz Haqida</h3>
//       <p className='w-100'>
//         Ishonchli va malakali mutaxassis. Bir nechta tillarda erkin so‘zlasha oladi. 
//         Har bir darsni yuksak mas’uliyat va mehr bilan olib boradi. 
//       </p>

//       <div 
//         className="row mt-4 mx-auto p-4 w-75 pe-3 text-start "
//         style={{
//           backgroundColor: '#111',
//           border: '1px solid white',
//           borderRadius: '15px',
//         }}
//       >
//         <InfoRow label="Toliq Ismi" value="Dadaboyeva Nafisahon " />
//         <InfoRow label="Ish Tajribasi" value="21 yil" />
//         <InfoRow label="Oliygoh" value="Andijon Davlat Univarsiteti " />
//         <InfoRow label="Til" value="Uzb, Rus" />
//         <InfoRow label="Malumoti" value="Oliy " />
//         <InfoRow label="Ish Joyi" value="32 Umum Talim Maktabi " />
//         <InfoRow label="Mutaxassislik" value="Boshlangich Talim" />
//         <InfoRow label="Millati" value="Uzbek" />
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <div className="modal fade show d-block" tabIndex="-1" style={{ background: "rgba(0,0,0,0.7)" }}>
//           <div className="modal-dialog modal-dialog-centered">
//             <div className="modal-content bg-dark text-white">
//               <div className="modal-header border-0">
//                 <h5 className="modal-title">🔑 Admin ID kiriting</h5>
//                 <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
//               </div>
//               <div className="modal-body">
//                 <input 
//                   type="text" 
//                   className="form-control bg-secondary text-white" 
//                   placeholder="Masalan: Password"
//                   value={inputId}
//                   onChange={(e) => setInputId(e.target.value)}
//                 />
//                 {/* serverMsg ni shu yerda ko'rsatamiz */}
//                 {serverMsg && (
//                   <div className="mt-3 alert alert-warning" role="alert">
//                     {serverMsg}
//                   </div>
//                 )}
//               </div>
//               <div className="modal-footer border-0">
//                 <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>❌ Bekor qilish</button>
//                 <button 
//                   type="button" 
//                   className="btn btn-primary" 
//                   onClick={handleSubmit}
//                   disabled={loading}
//                 >
//                   {loading ? "Tekshirilmoqda..." : "✅ Kirish"}
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const InfoRow = ({ label, value }) => (
//   <div className="col-md-6 d-flex mb-3">
//     <div className="me-3 text-secondary" style={{ minWidth: "100px" }}>{label}</div>
//     <div className="fw-bold">{value}</div>
//   </div>
// );

// export default OqtuvvchiXaqida;
import React, { useState } from 'react';
import { GrUserAdmin } from "react-icons/gr";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SummaryApi from "../common";
import "./qoshimchacsslar/OqtuvvchiXaqida.css"; // CSS faylini import qilamiz

const OqtuvvchiXaqida = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [inputId, setInputId] = useState("");
  const [serverMsg, setServerMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAdminClick = () => {
    setServerMsg("");
    setInputId("");
    setShowModal(true);
  };

  const handleSubmit = async () => {
    if (!inputId) {
      setServerMsg("Iltimos, ID kiriting");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.get(SummaryApi.Ustozid.url, {
        params: { id: inputId },
      });

      if (response.data && response.data.success) {
        setShowModal(false);
        navigate("/AdminPanel");
      } else {
        const msg = (response.data && response.data.message) ? response.data.message : "Bu xizmat xali ishga tushmadi";
        setServerMsg(msg);
      }
    } catch (error) {
      console.error(error);
      setServerMsg("Bu xizmat xali ishga tushmadi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='oqtuvvchi-container mt-5 text-white text-center pb-5'>
      <div className='iture'>
      <button 
        onClick={handleAdminClick} 
        className="admin-button"
      >
        <GrUserAdmin />
      </button>

      <h3 className="oqtuvvchi-title mb-3 pt-5">Ustoz Haqida</h3>
      <p className='oqtuvvchi-text w-100'>
        Ishonchli va malakali mutaxassis. Bir nechta tillarda erkin so‘zlasha oladi. 
        Har bir darsni yuksak mas’uliyat va mehr bilan olib boradi. 
      </p>

      <div className="info-container row mt-4 mx-auto p-4 w-75 pe-3 text-start">
        <InfoRow label="Toliq Ismi" value="Dadaboyeva Nafisahon" />
        <InfoRow label="Ish Tajribasi" value="21 yil" />
        <InfoRow label="Oliygoh" value="Andijon Davlat Univarsiteti" />
        <InfoRow label="Til" value="Uzb, Rus" />
        <InfoRow label="Malumoti" value="Oliy" />
        <InfoRow label="Ish Joyi" value="32 Umum Talim Maktabi" />
        <InfoRow label="Mutaxassislik" value="Boshlangich Talim" />
        <InfoRow label="Millati" value="Uzbek" />
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex="-1">
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content bg-dark text-white">
              <div className="modal-header border-0">
                <h5 className="modal-title">🔑 Admin ID kiriting</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <input 
                  type="text" 
                  className="form-control bg-secondary text-white" 
                  placeholder="Masalan: Password"
                  value={inputId}
                  onChange={(e) => setInputId(e.target.value)}
                />
                {serverMsg && (
                  <div className="mt-3 alert alert-warning" role="alert">
                    {serverMsg}
                  </div>
                )}
              </div>
              <div className="modal-footer border-0">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>❌ Bekor qilish</button>
                <button 
                  type="button" 
                  className="btn btn-primary" 
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? "Tekshirilmoqda..." : "✅ Kirish"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </div>
  );
};

const InfoRow = ({ label, value }) => (
  <div className="col-md-6 d-flex mb-3">
    <div className="me-3 text-secondary info-label">{label}</div>
    <div className="fw-bold info-value">{value}</div>
    
  </div>
);

export default OqtuvvchiXaqida;
