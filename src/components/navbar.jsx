import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">🌍 Rutas del Perú Agency</div>
      <ul className="navbar-links">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/destinos">Destinos</Link></li>
        <li><Link to="/tours">Tours</Link></li>
        <li><Link to="/reservas">Reservas</Link></li>
        <li><Link to="/contacto">Nosotros</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar