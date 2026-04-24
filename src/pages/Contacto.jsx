import { useState } from 'react'

function Contacto() {
  const [enviado, setEnviado] = useState(false)
  const [form, setForm] = useState({ nombre: '', email: '', asunto: '', mensaje: '' })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div>
      <div style={{ background: '#1a472a', color: 'white', padding: '50px 40px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '40px', marginBottom: '12px' }}>Nosotros / Contacto</h1>
        <p style={{ fontSize: '18px', opacity: 0.85 }}>Conoce a nuestro equipo y contáctanos</p>
      </div>

      <div style={{ padding: '40px' }}>
        <h2 style={{ color: '#1a472a', marginBottom: '16px' }}>¿Quiénes somos?</h2>
        <p style={{ color: '#555', lineHeight: '1.8', marginBottom: '40px', fontSize: '16px' }}>
          Rutas del Perú Agency es una agencia de turismo comprometida con ofrecer experiencias únicas e inolvidables. 
          Nos especializamos en destinos nacionales e internacionales, conectando a los viajeros con la riqueza cultural, 
          natural y gastronómica del Perú y el mundo. Nuestro equipo trabaja con pasión para hacer realidad el viaje de tus sueños.
        </p>

        <h2 style={{ color: '#1a472a', marginBottom: '20px' }}>Nuestros Valores</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
          {[
            { icono: '🌿', titulo: 'Sostenibilidad', desc: 'Promovemos el turismo responsable con el medio ambiente' },
            { icono: '🤝', titulo: 'Compromiso', desc: 'Nos dedicamos a superar las expectativas de cada viajero' },
            { icono: '🌍', titulo: 'Diversidad', desc: 'Celebramos la riqueza cultural de cada destino' },
          ].map((v, i) => (
            <div key={i} style={{ background: '#f9f9f9', borderRadius: '12px', padding: '24px', textAlign: 'center' }}>
              <div style={{ fontSize: '40px', marginBottom: '12px' }}>{v.icono}</div>
              <h3 style={{ color: '#1a472a', marginBottom: '8px' }}>{v.titulo}</h3>
              <p style={{ color: '#666', fontSize: '14px' }}>{v.desc}</p>
            </div>
          ))}
        </div>

        <h2 style={{ color: '#1a472a', marginBottom: '20px' }}>Nuestro Equipo</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
          {[
            { nombre: 'Diego Paredes', rol: 'Coordinador' },
            { nombre: 'Ana Paucar', rol: 'Desarrolladora' },
            { nombre: 'David Condori', rol: 'Desarrollador' },
            { nombre: 'Rómulo Peirano', rol: 'Desarrollador' },
          ].map((m, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '12px', padding: '20px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
              <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: '#2d6a4f', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 'bold', margin: '0 auto 12px' }}>
                {m.nombre.charAt(0)}
              </div>
              <h4 style={{ color: '#1a472a', marginBottom: '4px', fontSize: '14px' }}>{m.nombre}</h4>
              <p style={{ color: '#888', fontSize: '12px' }}>{m.rol}</p>
            </div>
          ))}
        </div>

        <h2 style={{ color: '#1a472a', marginBottom: '20px' }}>Contáctanos</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
          <div>
            {[
              { icono: '📍', titulo: 'Dirección', info: 'Lima, Perú' },
              { icono: '📞', titulo: 'Teléfono', info: '+51 999 000 111' },
              { icono: '✉️', titulo: 'Email', info: 'contacto@rutasdelperu.pe' },
            ].map((c, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', background: '#f9f9f9', borderRadius: '10px', padding: '16px', marginBottom: '12px' }}>
                <span style={{ fontSize: '28px' }}>{c.icono}</span>
                <div>
                  <p style={{ fontWeight: 'bold', color: '#1a472a', marginBottom: '2px' }}>{c.titulo}</p>
                  <p style={{ color: '#555', fontSize: '14px' }}>{c.info}</p>
                </div>
              </div>
            ))}
          </div>

          <div>
            {enviado ? (
              <div style={{ textAlign: 'center', padding: '40px' }}>
                <div style={{ fontSize: '60px', marginBottom: '16px' }}>✅</div>
                <h3 style={{ color: '#1a472a' }}>¡Mensaje enviado!</h3>
                <p style={{ color: '#555' }}>Nos contactaremos contigo pronto.</p>
                <button onClick={() => { setEnviado(false); setForm({ nombre: '', email: '', asunto: '', mensaje: '' }) }}
                  style={{ marginTop: '16px', background: '#1a472a', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '6px', cursor: 'pointer' }}>
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { label: 'Nombre', name: 'nombre', type: 'text', placeholder: 'Tu nombre completo' },
                  { label: 'Email', name: 'email', type: 'email', placeholder: 'tu@correo.com' },
                  { label: 'Asunto', name: 'asunto', type: 'text', placeholder: 'Asunto del mensaje' },
                ].map(f => (
                  <div key={f.name}>
                    <label style={{ display: 'block', marginBottom: '4px', color: '#555', fontSize: '14px' }}>{f.label}</label>
                    <input name={f.name} type={f.type} placeholder={f.placeholder} value={form[f.name]} onChange={handleChange}
                      style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px' }} />
                  </div>
                ))}
                <div>
                  <label style={{ display: 'block', marginBottom: '4px', color: '#555', fontSize: '14px' }}>Mensaje</label>
                  <textarea name="mensaje" placeholder="Escribe tu mensaje aquí..." value={form.mensaje} onChange={handleChange} rows={4}
                    style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc', fontSize: '14px', resize: 'none' }} />
                </div>
                <button onClick={() => setEnviado(true)}
                  style={{ background: '#1a472a', color: 'white', border: 'none', padding: '14px', borderRadius: '8px', fontSize: '16px', cursor: 'pointer' }}>
                  Enviar Mensaje
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contacto