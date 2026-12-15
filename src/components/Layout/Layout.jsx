// Molde de todas las páginas: Header arriba, la página en el medio (<Outlet />) y Footer abajo.
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from '../Header/Header.jsx'
import Footer from '../Footer/Footer.jsx'

export default function Layout() {
  const { pathname, search } = useLocation()

  // Cada vez que cambia la página:
  // - si la dirección trae "?seccion=algo", baja hasta el elemento con id="algo"
  // - si no, vuelve arriba de todo
  useEffect(() => {
    const seccion = new URLSearchParams(search).get('seccion')
    if (seccion) {
      document.getElementById(seccion)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, search])

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
