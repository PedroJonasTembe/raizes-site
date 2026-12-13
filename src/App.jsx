import { useLang } from './i18n'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Services from './components/Services'
import Limintso from './components/Limintso'
import Photography from './components/Photography'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'

export default function App() {
  const { t } = useLang()
  return (
    <>
      <a href="#conteudo" className="skip">{t.skip}</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Limintso />
        <Photography />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  )
}
