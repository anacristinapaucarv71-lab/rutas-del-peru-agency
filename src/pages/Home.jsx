import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [count1, setCount1] = useState(0)
  const [count2, setCount2] = useState(0)
  const [count3, setCount3] = useState(0)
  const navigate = useNavigate()

  useEffect(() => {
    const interval1 = setInterval(() => setCount1(c => c < 500 ? c + 5 : 500), 20)
    const interval2 = setInterval(() => setCount2(c => c < 12 ? c + 1 : 12), 100)
    const interval3 = setInterval(() => setCount3(c => c < 98 ? c + 1 : 98), 30)
    return () => { clearInterval(interval1); clearInterval(interval2); clearInterval(interval3) }
  }, [])

  return (
    <div>
      <div style={{ background: 'linear-gradient(135deg, #1a472a, #2d6a4f)', color: 'white', padding: '80px 40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '48px', marginBottom: '16px' }}>Descubre el Perú y el Mundo</h1>
        <p style={{ fontSize: '20px', marginBottom: '32px' }}>Agencia de turismo con destinos nacionales e internacionales</p>
        <button onClick={() => navigate('/destinos')} style={{ background: '#f0c040', color: '#1a472a', border: 'none', padding: '14px 32px', fontSize: '16px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', marginRight: '12px' }}>Ver Destinos</button>
        <button onClick={() => navigate('/reservas')} style={{ background: 'transparent', color: 'white', border: '2px solid white', padding: '14px 32px', fontSize: '16px', borderRadius: '8px', cursor: 'pointer' }}>Reservar Ahora</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', padding: '40px', background: '#f9f9f9', textAlign: 'center' }}>
        <div style={{ background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '48px', color: '#1a472a' }}>{count1}+</h2>
          <p style={{ color: '#666' }}>Viajes realizados</p>
        </div>
        <div style={{ background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '48px', color: '#1a472a' }}>{count2}</h2>
          <p style={{ color: '#666' }}>Países disponibles</p>
        </div>
        <div style={{ background: 'white', padding: '30px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '48px', color: '#1a472a' }}>{count3}%</h2>
          <p style={{ color: '#666' }}>Clientes satisfechos</p>
        </div>
      </div>

      <div style={{ padding: '40px' }}>
        <h2 style={{ textAlign: 'center', color: '#1a472a', marginBottom: '30px' }}>Destinos Destacados</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {[
            { nombre: 'Machu Picchu', desc: 'La ciudad perdida de los Incas', img: '/src/assets/imagenes/cusco.jpg' },
            { nombre: 'Lago Titicaca', desc: 'El lago navegable más alto del mundo', img: '/src/assets/imagenes/city-tour.jpg' },
            { nombre: 'Arequipa', desc: 'La Ciudad Blanca del Perú', img: '/src/assets/imagenes/arequipa.jpg' }
          ].map((d, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <img src={d.img} alt={d.nombre} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
              <div style={{ padding: '16px' }}>
                <h3 style={{ color: '#1a472a', marginBottom: '8px' }}>{d.nombre}</h3>
                <p style={{ color: '#666', fontSize: '14px', marginBottom: '12px' }}>{d.desc}</p>
                <button onClick={() => navigate('/destinos')} style={{ background: '#1a472a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', width: '100%' }}>Ver más</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '40px', background: '#f9f9f9' }}>
        <h2 style={{ textAlign: 'center', color: '#1a472a', marginBottom: '30px' }}>Tours Populares</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {[
            { nombre: 'Trekking Machu Picchu', precio: '$299', img: '/src/assets/imagenes/cusco.jpg' },
            { nombre: 'Rafting Urubamba', precio: '$89', img: '/src/assets/imagenes/rafting.jpg' },
            { nombre: 'Camping Colca', precio: '$399', img: '/src/assets/imagenes/camping.jpg' }
          ].map((t, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <img src={t.img} alt={t.nombre} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
              <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: '#1a472a', fontSize: '15px' }}>{t.nombre}</h3>
                <span style={{ color: '#1a472a', fontWeight: 'bold' }}>{t.precio}</span>
              </div>
              <div style={{ padding: '0 16px 16px' }}>
                <button onClick={() => navigate('/tours')} style={{ background: '#1a472a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', width: '100%' }}>Ver tour</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home