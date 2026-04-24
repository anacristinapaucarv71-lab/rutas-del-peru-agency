import { useState } from 'react'

function Reservas() {
  const [paso, setPaso] = useState(1)
  const [destino, setDestino] = useState('')
  const [fecha, setFecha] = useState('')
  const [personas, setPersonas] = useState(1)
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [confirmado, setConfirmado] = useState(false)

  const destinos = ['Machu Picchu', 'Lago Titicaca', 'Arequipa', 'París', 'Roma', 'Nueva York']

  const handleConfirmar = () => {
    setConfirmado(true)
  }

  if (confirmado) {
    return (
      <div style={{ padding: '80px 40px', textAlign: 'center' }}>
        <div style={{ fontSize: '80px', marginBottom: '20px' }}>🎉</div>
        <h1 style={{ color: '#1a472a', marginBottom: '16px' }}>¡Reserva Confirmada!</h1>
        <p style={{ fontSize: '18px', color: '#555', marginBottom: '8px' }}>Destino: <strong>{destino}</strong></p>
        <p style={{ fontSize: '18px', color: '#555', marginBottom: '8px' }}>Fecha: <strong>{fecha}</strong></p>
        <p style={{ fontSize: '18px', color: '#555', marginBottom: '8px' }}>Personas: <strong>{personas}</strong></p>
        <p style={{ fontSize: '18px', color: '#555', marginBottom: '32px' }}>Nombre: <strong>{nombre}</strong></p>
        <button onClick={() => { setConfirmado(false); setPaso(1); setDestino(''); setFecha(''); setNombre(''); setEmail('') }}
          style={{ background: '#1a472a', color: 'white', border: 'none', padding: '14px 32px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>
          Nueva Reserva
        </button>
      </div>
    )
  }

  return (
    <div style={{ padding: '40px', maxWidth: '700px', margin: '0 auto' }}>
      <h1 style={{ color: '#1a472a', textAlign: 'center', marginBottom: '30px' }}>Reservar Viaje</h1>

      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '40px' }}>
        {[1, 2, 3].map((n) => (
          <div key={n} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: paso >= n ? '#1a472a' : '#ddd', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '16px' }}>{n}</div>
            {n < 3 && <div style={{ flex: 1, height: '3px', background: paso > n ? '#1a472a' : '#ddd' }}></div>}
          </div>
        ))}
      </div>

      {paso === 1 && (
        <div>
          <h2 style={{ color: '#2d6a4f', marginBottom: '20px' }}>Paso 1 — Elige tu destino</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '30px' }}>
            {destinos.map((d, i) => (
              <div key={i} onClick={() => setDestino(d)}
                style={{ padding: '16px', borderRadius: '10px', border: destino === d ? '2px solid #1a472a' : '1px solid #ddd', background: destino === d ? '#e8f5e9' : 'white', cursor: 'pointer', textAlign: 'center', fontWeight: destino === d ? 'bold' : 'normal', color: '#1a472a' }}>
                {d}
              </div>
            ))}
          </div>
          <button disabled={!destino} onClick={() => setPaso(2)}
            style={{ width: '100%', padding: '14px', background: destino ? '#1a472a' : '#ccc', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: destino ? 'pointer' : 'not-allowed' }}>
            Siguiente →
          </button>
        </div>
      )}

      {paso === 2 && (
        <div>
          <h2 style={{ color: '#2d6a4f', marginBottom: '20px' }}>Paso 2 — Fechas y personas</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '30px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', color: '#555' }}>Nombre completo</label>
              <input value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Tu nombre" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', color: '#555' }}>Correo electrónico</label>
              <input value={email} onChange={e => setEmail(e.target.value)} placeholder="tu@correo.com" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', color: '#555' }}>Fecha de viaje</label>
              <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px' }} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', color: '#555' }}>Número de personas</label>
              <input type="number" min="1" max="20" value={personas} onChange={e => setPersonas(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '15px' }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => setPaso(1)} style={{ flex: 1, padding: '14px', background: '#ddd', color: '#333', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>← Atrás</button>
            <button disabled={!nombre || !fecha} onClick={() => setPaso(3)} style={{ flex: 2, padding: '14px', background: nombre && fecha ? '#1a472a' : '#ccc', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: nombre && fecha ? 'pointer' : 'not-allowed' }}>Siguiente →</button>
          </div>
        </div>
      )}

      {paso === 3 && (
        <div>
          <h2 style={{ color: '#2d6a4f', marginBottom: '20px' }}>Paso 3 — Confirmar reserva</h2>
          <div style={{ background: '#f9f9f9', borderRadius: '12px', padding: '24px', marginBottom: '30px' }}>
            {[['Destino', destino], ['Fecha', fecha], ['Personas', personas], ['Nombre', nombre], ['Email', email]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
                <span style={{ color: '#888' }}>{k}</span>
                <span style={{ fontWeight: 'bold', color: '#1a472a' }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => setPaso(2)} style={{ flex: 1, padding: '14px', background: '#ddd', color: '#333', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>← Atrás</button>
            <button onClick={handleConfirmar} style={{ flex: 2, padding: '14px', background: '#1a472a', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>✓ Confirmar Reserva</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Reservas