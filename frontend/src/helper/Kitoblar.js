import React, { useEffect, useState } from 'react'
import axios from 'axios'
import data from './data'
import Qogoz from '../medaltransparent/qog.png'
import { useLocation } from 'react-router-dom'
import SummaryApi from '../common/index'
import './qoshimchacsslar/kitoblar.css'
const Kitoblar = () => {
  const location = useLocation()
  const queryParams = new URLSearchParams(location.search)
  const name = queryParams.get('name') || 'Advokat'

  const [backendData, setBackendData] = useState([])
  const [combinedData, setCombinedData] = useState([])
  const [selectedId, setSelectedId] = useState('')

  // ===========================
  // Backenddan ma'lumot olish
  // ===========================
  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        let res = { data: { data: [] } }

        // Fan nomiga qarab API tanlash
        if (name.toLowerCase() === 'matematika') {
          res = await axios.get(SummaryApi.matematikaKitobget.url)
        } else if (name.toLowerCase() === 'ona tili') {
          res = await axios.get(SummaryApi.OnaTiliKitobget.url)
        } else if (name.toLowerCase() === 'o`qish' || name.toLowerCase() === 'oqish') {
          res = await axios.get(SummaryApi.oqishKitobget.url)
        }

        setBackendData(res.data.data || [])
        console.log('Backendga kelayotgan data:', res.data.data)
      } catch (err) {
        console.error('Backend data fetch error:', err)
        setBackendData([]) // Xatolik bo‘lsa bo‘sh array
      }
    }

    fetchBackendData()
  }, [name])

  // ===========================
  // Frontend va backendni birlashtirish
  // ===========================
  useEffect(() => {
    let finalData = []

    if (backendData.length > 0) {
      // Agar backenddan data kelsa → faqat backend ishlaydi
      finalData = backendData
    } else {
      // Agar backend bo‘sh bo‘lsa → frontend static data ishlaydi
      finalData = data.filter(item =>
        item.id.toLowerCase().startsWith(name.toLowerCase())
      )
    }

    setCombinedData(finalData)

    // selectedId tanlash
    if (!selectedId || !selectedId.toLowerCase().startsWith(name.toLowerCase())) {
      const firstItemOfCurrentFan = finalData.find(item =>
        item.id.toLowerCase().startsWith(name.toLowerCase())
      )
      setSelectedId(firstItemOfCurrentFan?.id || '')
    }
  }, [backendData, name])

  // ===========================
  // Scroll reset
  // ===========================
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [selectedId])

  const normalizeId = id => id.toLowerCase().replace(/[-]/g, '')

  const currentData = combinedData.find(
    item => normalizeId(item.id) === normalizeId(selectedId)
  )

  // ===========================
  // LevelButtons
  // ===========================
  const LevelButtons = ({ level, count }) => {
    const rimNumbers = ['I', 'II', 'III', 'IV', 'V']

    const levelData = combinedData.filter(
      item =>
        item.id.toLowerCase().includes(level.toLowerCase()) &&
        item.id.toLowerCase().startsWith(name.toLowerCase())
    )

    if (!levelData.length) return null

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {levelData.map((item, index) => (
          <button
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            style={{
              padding: '8px 16px',
              border: '1px solid #999',
              borderRadius: '8px',
              backgroundColor: selectedId === item.id ? '#007BFF' : '#fff',
              color: selectedId === item.id ? '#fff' : '#333',
              fontWeight: selectedId === item.id ? 'bold' : 'normal',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            {rimNumbers[index] || index + 1}
          </button>
        ))}
      </div>
    )
  }

  // ===========================
  // JSX
  // ===========================
  return (
    <div
      style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}
      className="bg-dark"
    >
      <img
        src={Qogoz}
        alt="Qogoz"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 1,
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '2rem',
          maxWidth: '1000px',
          margin: '0 auto',
          color: '#000',
        }}
      >
        <div style={{ display: 'flex', gap: '1rem', marginTop: '12vh' }}>
          <button onClick={() => setSelectedId(`${name}boshlangich`)} className="btn fade-left raze">
            <span className="text text-1 ">Boshlang‘ich Bilim</span>
            <span className="text text-2 " aria-hidden="true">
              Boshlang‘ich Qismi
            </span>
          </button>
          <button onClick={() => setSelectedId(`${name}orta-1`)} className="btn fade-left raze">
            <span className="text text-1">O‘rta Ta’lim</span>
            <span className="text text-2" aria-hidden="true">
              O‘rta Qismi
            </span>
          </button>
          <button onClick={() => setSelectedId(`${name}yuqori-1`)} className="btn fade-left raze">
            <span className="text text-1">Yuqori Ta’lim</span>
            <span className="text text-2" aria-hidden="true">
              Yuqori Qismi
            </span>
          </button>
        </div>

        {currentData ? (
          <>
            <h2 className="mt-3 ozito">{currentData.title}</h2>
            <p style={{ whiteSpace: 'pre-line', fontSize: '20px' }} className='ozitot'>{currentData.content}</p>
            <h5 className="mb-4 pb-4 ozito">{currentData.note}</h5>
            {currentData.summary && (
              <p style={{ fontStyle: 'italic', marginTop: '1rem' }}>
                Summary: {currentData.summary}
              </p>
            )}
          </>
        ) : (
          <p>Ma’lumot topilmadi.</p>
        )}

        {selectedId && (
          <div
            style={{
              
              position: 'absolute',
              top: '140px',
              left: '-4rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '2rem',
              zIndex: 3,
              padding: 0 ,
            }}
            className='ongas'
          >
            {selectedId.toLowerCase().includes('orta') && <LevelButtons level="orta" count={3} />}
            {selectedId.toLowerCase().includes('yuqori') && <LevelButtons level="yuqori" count={5} />}
          </div>
        )}
      </div>
    </div>
  )
}

export default Kitoblar
