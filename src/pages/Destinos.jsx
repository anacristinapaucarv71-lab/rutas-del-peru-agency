import { useState } from 'react'

const destinos = [
  { nombre: 'Cusco', pais: 'Perú', tipo: 'nacional', img: '/src/assets/imagenes/cusco.jpg', desc: 'Capital del Imperio Inca' },
  { nombre: 'Lima', pais: 'Perú', tipo: 'nacional', img: '/src/assets/imagenes/city-tour.jpg', desc: 'Ciudad de los Reyes' },
  { nombre: 'Arequipa', pais: 'Perú', tipo: 'nacional', img: '/src/assets/imagenes/arequipa.jpg', desc: 'La Ciudad Blanca' },
  { nombre: 'París', pais: 'Francia', tipo: 'internacional', img: '/src/assets/imagenes/paris.jpg', desc: 'La Ciudad de la Luz' },
  { nombre: 'Roma', pais: 'Italia', tipo: 'internacional', img: '/src/assets/imagenes/nasca.jpg', desc: 'La Ciudad Eterna' },
  { nombre: 'Nueva York', pais: 'EEUU', tipo: 'internacional', img: '/src/assets/imagenes/nueva-york.jpg', desc: 'La Gran Manzana' },
]

function Destinos() {
  const [filtro, setFiltro] = useState('todos')
  const [busqueda, setBusqueda] = useState('')

  const filtrados = destinos.filter(d => {
    const coincideFiltro = filtro === 'todos' || d.tipo === filtro
    const coincideBusqueda = d.nombre.toLowerCase().includes(busqueda.toLowerCase())
    return coincideFiltro && coincideBusqueda
  })

  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ color: '#1a472a', textAlign: 'center', marginBottom: '30px' }}>Nuestros Destinos</h1>

      <input
        type="text"
        placeholder="Buscar destino..."
        value={busqueda}
        onChange={e => setBusqueda(e.target.value)}
        style={{ width: '100%', padding: '12px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ccc', marginBottom: '16px' }}
      />

      <div style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
        {['todos', 'nacional', 'internacional'].map(f => (
          <button key={f} onClick={() => setFiltro(f)}
            style={{ padding: '8px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer', background: filtro === f ? '#1a472a' : '#ddd', color: filtro === f ? 'white' : '#333', fontWeight: 'bold' }}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        {filtrados.map((d, i) => (
          <div key={i} style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
            <img src={d.img} alt={d.nombre} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
            <div style={{ padding: '16px' }}>
              <h3 style={{ color: '#1a472a', marginBottom: '4px' }}>{d.nombre}</h3>
              <p style={{ color: '#888', fontSize: '13px', marginBottom: '8px' }}>{d.pais}</p>
              <p style={{ color: '#555', fontSize: '14px', marginBottom: '12px' }}>{d.desc}</p>
              <span style={{ background: '#e8f5e9', color: '#1a472a', padding: '4px 10px', borderRadius: '10px', fontSize: '12px' }}>{d.tipo}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Destinos