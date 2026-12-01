import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import TechStack from './components/TechStack'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

const pages = {
  '/contact': <Contact />,
}

export default function App({ path }) {
  // Ik haal een eventuele slash aan het eind weg: /contact/ wordt /contact.
  const page = path.replace(/(.)\/$/, '$1')

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      <Navbar page={page} />

      <main id="main">
        {pages[page] ?? (
          <>
            <Hero />
            <Projects />
            <TechStack />
            <About />
          </>
        )}
      </main>

      <Footer page={page} />
    </>
  )
}
