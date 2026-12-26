// HEADER: logo + menú + redes.
// En computador: menú horizontal con submenú desplegable.
// En celular: botón hamburguesa que abre el menú a pantalla completa.
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaTimes, FaChevronDown } from 'react-icons/fa'
import { menu } from '../../data/menu.js'
import { sitio } from '../../data/sitio.js'
import EnlaceMenu from './EnlaceMenu.jsx'
import RedesSociales from '../RedesSociales/RedesSociales.jsx'
import logoHorizontal from '../../assets/logo-horizontal.webp'
import './Header.css'

// Dibuja una lista del submenú. Si un elemento tiene "children"
// (como Departamentos), se llama a sí misma para dibujar el siguiente nivel.
function ListaSubmenu({ items, nivel = 1 }) {
  return (
    <ul className={`submenu__lista submenu__lista--nivel-${nivel}`}>
      {items.map((item) => (
        <li key={item.label}>
          <EnlaceMenu item={item} className="submenu__enlace" />
          {item.children && <ListaSubmenu items={item.children} nivel={nivel + 1} />}
        </li>
      ))}
    </ul>
  )
}

export default function Header() {
  const location = useLocation()
  // "estado": valores que, al cambiar, hacen que React vuelva a dibujar el componente
  const [estadoMenu, setEstadoMenu] = useState(() => ({
    locationKey: location.key,
    menuAbierto: false,
    submenuAbierto: null,
  }))
  const menuAbierto = estadoMenu.locationKey === location.key && estadoMenu.menuAbierto
  const submenuAbierto = estadoMenu.locationKey === location.key
    ? estadoMenu.submenuAbierto
    : null
  const [bajo, setBajo] = useState(false) // true cuando ya bajaste un poco en la página

  // Mientras estás arriba, el header es transparente y flota sobre la foto
  // (el banner en Inicio, la cabecera en las demás páginas)
  const transparente = !bajo

  // Detecta si la página bajó más de 40px
  useEffect(() => {
    const revisar = () => setBajo(window.scrollY > 40)
    revisar()
    window.addEventListener('scroll', revisar, { passive: true })
    return () => window.removeEventListener('scroll', revisar)
  }, [])

  // Con el menú del celular abierto, bloquea el scroll de la página de fondo
  useEffect(() => {
    document.body.style.overflow = menuAbierto ? 'hidden' : ''
  }, [menuAbierto])

  const actualizarEstadoMenu = (cambios) => {
    setEstadoMenu((anterior) => {
      const mismaRuta = anterior.locationKey === location.key
      return {
        locationKey: location.key,
        menuAbierto: mismaRuta ? anterior.menuAbierto : false,
        submenuAbierto: mismaRuta ? anterior.submenuAbierto : null,
        ...cambios,
      }
    })
  }

  const alternarSubmenu = (label) => {
    actualizarEstadoMenu({ submenuAbierto: submenuAbierto === label ? null : label })
  }

  return (
    <header className={`header ${transparente ? 'header--transparente' : ''} ${menuAbierto ? 'header--menu-abierto' : ''}`}>
      <div className="header__contenido contenedor">
        <Link to="/" className="header__logo" aria-label={`${sitio.nombre} - Inicio`}>
          <img src={logoHorizontal} alt={sitio.nombre} />
        </Link>

        <nav className={`nav ${menuAbierto ? 'nav--abierto' : ''}`} aria-label="Menú principal">
          <ul className="nav__lista">
            {menu.map((item) => {
              const abierto = submenuAbierto === item.label
              return (
                <li
                  key={item.label}
                  className={`nav__item ${item.children ? 'nav__item--con-submenu' : ''} ${abierto ? 'nav__item--abierto' : ''}`}
                  onMouseLeave={() => abierto && actualizarEstadoMenu({ submenuAbierto: null })}
                >
                  {item.children ? (
                    <>
                      <button
                        type="button"
                        className="nav__enlace nav__boton"
                        aria-expanded={abierto}
                        onClick={() => alternarSubmenu(item.label)}
                      >
                        {item.label} <FaChevronDown className="nav__flecha" aria-hidden="true" />
                      </button>
                      <div className="submenu">
                        {item.children.map((grupo) => (
                          <div className="submenu__grupo" key={grupo.label}>
                            <p className="submenu__titulo">{grupo.label}</p>
                            <ListaSubmenu items={grupo.children} />
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <EnlaceMenu item={item} className="nav__enlace" />
                  )}
                </li>
              )
            })}
          </ul>
          <RedesSociales className="nav__redes" />
        </nav>

        <button
          type="button"
          className="header__hamburguesa"
          aria-label={menuAbierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuAbierto}
          onClick={() => actualizarEstadoMenu({ menuAbierto: !menuAbierto })}
        >
          {menuAbierto ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </header>
  )
}
