import { Outlet } from 'react-router-dom'
import Navigation from './Navigation.jsx'
import Footer from './Footer.jsx'
import FloatingDecor from './FloatingDecor.jsx'
import ThemePicker from './ThemePicker.jsx'
import useReveal from '../hooks/useReveal.js'

export default function Layout() {
  useReveal()
  return (
    <>
      <FloatingDecor />
      <Navigation />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
      <ThemePicker />
    </>
  )
}
