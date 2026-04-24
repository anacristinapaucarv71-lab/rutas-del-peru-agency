function Tours() {
  const tours = [
    { nombre: 'Trekking Machu Picchu', tipo: 'Aventura', duracion: '3 días', precio: '$299', img: '/src/assets/imagenes/cusco.jpg' },
    { nombre: 'Rafting en el Urubamba', tipo: 'Aventura', duracion: '1 día', precio: '$89', img: '/src/assets/imagenes/rafting.jpg' },
    { nombre: 'Tour Lago Titicaca', tipo: 'Cultural', duracion: '2 días', precio: '$149', img: '/src/assets/imagenes/city-tour.jpg' },
    { nombre: 'City Tour Lima', tipo: 'Cultural', duracion: '1 día', precio: '$45', img: '/src/assets/imagenes/arequipa.jpg' },
    { nombre: 'Camping Colca', tipo: 'Aventura', duracion: '4 días', precio: '$399', img: '/src/assets/imagenes/camping.jpg' },
    { nombre: 'Tour Nasca', tipo: 'Cultural', duracion: '1 día', precio: '$120', img: '/src/assets/imagenes/nasca.jpg' },
  ]

  const hoteles = [
    { nombre: 'Hotel Libertador Cusco', estrellas: 5, precio: '$180/noche', img: '/src/assets/imagenes/hotel1.jpg' },
    { nombre: 'Casa Andina Lima', estrellas: 4, precio: '$90/noche', img: '/src/assets/imagenes/hotel2.jpg' },
    { nombre: 'Hostal Arequipa Inn', estrellas: 3, precio: '$45/noche', img: '/src/assets/imagenes/hotel3.jpg' },
  ]

  return (
    <div style={{ padding: '40px' }}>
      <h1 style={{ color: '#1a472a', textAlign: 'center', marginBottom: '30px' }}>Tours y Hospedaje</h1>

      <h2 style={{ color: '#2d6a4f', marginBottom: '20px' }}>Tours de Aventura</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', marginBottom: '40px' }}>
        {tours.map((t, i) => (
          <div key={i} style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
            <img src={t.img} alt={t.nombre} style={{ width: '100%', height: '140px', objectFit: 'cover' }} />
            <div style={{ padding: '16px' }}>
              <h3 style={{ color: '#1a472a', marginBottom: '6px' }}>{t.nombre}</h3>
              <p style={{ color: '#888', fontSize: '13px' }}>Duración: {t.duracion}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                <span style={{ background: '#e8f5e9', color: '#1a472a', padding: '4px 10px', borderRadius: '10px', fontSize: '12px' }}>{t.tipo}</span>
                <span style={{ color: '#1a472a', fontWeight: 'bold', fontSize: '16px' }}>{t.precio}</span>
              </div>
              <button style={{ width: '100%', marginTop: '12px', background: '#1a472a', color: 'white', border: 'none', padding: '8px', borderRadius: '6px', cursor: 'pointer' }}>Reservar</button>
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ color: '#2d6a4f', marginBottom: '20px' }}>Hospedaje Recomendado</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {hoteles.map((h, i) => (
          <div key={i} style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', overflow: 'hidden', display: 'flex' }}>
            <img src={h.img} alt={h.nombre} style={{ width: '160px', height: '110px', objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ padding: '16px', flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ color: '#1a472a', marginBottom: '4px' }}>{h.nombre}</h3>
                <p style={{ color: '#f0c040' }}>{'⭐'.repeat(h.estrellas)}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ color: '#1a472a', fontWeight: 'bold', fontSize: '18px' }}>{h.precio}</p>
                <button style={{ marginTop: '8px', background: '#1a472a', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>Reservar</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Tours