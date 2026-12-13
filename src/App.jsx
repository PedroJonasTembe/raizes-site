import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Ecosystem from './components/Ecosystem'
import Rsvp from './components/Rsvp'
import Process from './components/Process'
import Gallery from './components/Gallery'
import Advantages from './components/Advantages'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  return (
    <>
      <a href="#conteudo" className="skip">Saltar para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Ecosystem />
        <Rsvp />
        <Process />
        <Gallery />
        <Advantages />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
