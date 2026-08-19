import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid" />
      <div className="fixed inset-0 z-0 pointer-events-none bg-aura" />
      <Nav />
      <Hero />
      <main>
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
