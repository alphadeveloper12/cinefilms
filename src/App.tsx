import { Background } from './components/Background'
import { Spotlight } from './components/ui/Spotlight'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { Marquee } from './components/ui/Marquee'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Stats } from './components/Stats'
import { Services } from './components/Services'
import { Works } from './components/Works'
import { Process } from './components/Process'
import { WhyChoose } from './components/WhyChoose'
import { Testimonials } from './components/Testimonials'
import { CTA } from './components/CTA'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Background />
      <Spotlight />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Marquee />
        <Services />
        <Works />
        <Process />
        <WhyChoose />
        <Testimonials />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
